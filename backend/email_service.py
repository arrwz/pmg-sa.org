import os
import re
import ipaddress
import logging
from html import escape
from html.parser import HTMLParser
from urllib.parse import urlparse

import httpx

logger = logging.getLogger(__name__)

EMAIL_BASE_URL = "https://integrations.emergentagent.com"

_SHORTENERS = ("bit.ly", "tinyurl.com", "t.co", "is.gd", "cutt.ly", "goo.gl", "rebrand.ly")
_CRED_ASK = ("reply with your password", "reply with the code", "send your password", "cvv",
             "send us your password", "enter your password below", "confirm your card number",
             "your full card number", "seed phrase", "recovery phrase", "verify your card",
             "social security number", "confirm your bank details")
_HOSTISH = re.compile(r"\b(?:https?://)?((?:[a-z0-9-]+\.)+[a-z]{2,})", re.I)


def _host_ok(host: str) -> bool:
    if not host or "xn--" in host:
        return False
    try:
        ipaddress.ip_address(host)
        return False
    except ValueError:
        pass
    return not any(host == s or host.endswith("." + s) for s in _SHORTENERS)


def _same_site(shown: str, real: str) -> bool:
    return shown == real or real.endswith("." + shown) or shown.endswith("." + real)


class _EmailScan(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags, self.urls, self.anchors = set(), [], []
        self._href, self._text = None, []

    def handle_starttag(self, tag, attrs):
        self.tags.add(tag.lower())
        self.urls += [v for k, v in attrs if k.lower() in ("href", "src") and v]
        if tag.lower() == "a":
            self._href = dict((k.lower(), v) for k, v in attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag.lower() == "a" and self._href is not None:
            self.anchors.append((self._href, "".join(self._text)))
            self._href, self._text = None, []


def _assert_safe_email(subject: str, html: str) -> None:
    scan = _EmailScan()
    scan.feed(html)
    if scan.tags & {"form", "input", "textarea", "select"}:
        raise ValueError("No forms or input fields in email (G2)")
    body = f"{subject}\n{html}".lower()
    for p in _CRED_ASK:
        if p in body:
            raise ValueError(f"Email asks the recipient for credentials: {p!r} (G2)")
    for url in scan.urls:
        low = url.strip().lower()
        if low.startswith(("mailto:", "tel:", "cid:", "#")):
            continue
        if not low.startswith("https://"):
            raise ValueError(f"Email links/assets must be absolute https: {url!r} (G3)")
        host = urlparse(low).hostname or ""
        if not _host_ok(host) or urlparse(low).username is not None:
            raise ValueError(f"Shortened, numeric-host or credential-bearing URL: {url!r} (G3)")
    for href, text in scan.anchors:
        real = urlparse(href.strip().lower()).hostname or ""
        if not real:
            continue
        for m in _HOSTISH.finditer(text):
            if not _same_site(m.group(1).lower(), real):
                raise ValueError(f"Anchor text {m.group(1)!r} != real link host {real!r} (G3)")


async def send_email(*, to: str, subject: str, html: str, reply_to: str | None = None) -> str | None:
    _assert_safe_email(subject, html)
    payload = {"to": [to], "subject": subject, "html": html, "from_name": os.environ["EMAIL_FROM_NAME"]}
    if reply_to:
        payload["contact_email"] = reply_to
    async with httpx.AsyncClient(timeout=30) as client:
        resp = await client.post(f"{EMAIL_BASE_URL}/api/v1/email/send", headers={"X-Email-Key": os.environ["EMERGENT_EMAIL_KEY"]}, json=payload)
    if resp.status_code >= 400:
        try:
            info = resp.json()
        except ValueError:
            info = {}
        if info.get("code") in ("insufficient_credits", "integration_disabled", "daily_limit_reached"):
            logger.warning("Email paused: %s (%s): %s", info.get("code"), resp.status_code, info.get("message", ""))
        else:
            logger.error("Email send failed: %s %s", resp.status_code, resp.text)
        return None
    return resp.json().get("id")


def _rows(fields: list[tuple[str, str]]) -> str:
    return "".join(
        f'<tr><td style="padding:8px 0;color:#5E5472;font-size:13px;width:140px;vertical-align:top">{escape(k)}</td>'
        f'<td style="padding:8px 0;color:#1A1226;font-size:14px;white-space:pre-wrap">{escape(v or "—")}</td></tr>'
        for k, v in fields
    )


def notification_html(title: str, fields: list[tuple[str, str]]) -> str:
    brand = escape(os.environ["EMAIL_FROM_NAME"])
    return (
        '<table role="presentation" width="100%" style="background:#F1EAF9;padding:24px 0" dir="rtl"><tr><td align="center">'
        '<table role="presentation" width="600" style="background:#ffffff;font-family:Tahoma,Arial,sans-serif;border-top:4px solid #E0A526">'
        f'<tr><td style="background:#3D2178;color:#ffffff;padding:24px 28px;font-size:18px;font-weight:bold">{brand}</td></tr>'
        f'<tr><td style="padding:28px"><p style="margin:0 0 16px;color:#3D2178;font-size:20px;font-weight:bold">{escape(title)}</p>'
        f'<table role="presentation" width="100%">{_rows(fields)}</table>'
        '<p style="margin:24px 0 0;color:#5E5472;font-size:13px">سجّل الدخول إلى لوحة الإدارة في الموقع لعرضها والرد عليها.</p></td></tr>'
        f'<tr><td style="padding:16px 28px;color:#8A7FA0;font-size:11px;border-top:1px solid #EEE">تنبيه آلي من موقع {brand}.</td></tr>'
        '</table></td></tr></table>'
    )


def confirmation_html(name: str, category: str) -> str:
    brand = escape(os.environ["EMAIL_FROM_NAME"])
    return (
        '<table role="presentation" width="100%" style="background:#1C0D38;padding:32px 0" dir="rtl"><tr><td align="center">'
        '<table role="presentation" width="600" style="background:#FBF8FD;font-family:Tahoma,Arial,sans-serif">'
        f'<tr><td style="background:#3D2178;padding:36px 32px;text-align:center;border-bottom:3px solid #E0A526">'
        f'<p style="margin:0;color:#F3CD6E;font-size:12px;letter-spacing:3px">&#10022; &#10022; &#10022;</p>'
        f'<p style="margin:12px 0 0;color:#ffffff;font-size:20px;font-weight:bold">{brand}</p></td></tr>'
        '<tr><td style="padding:40px 36px;color:#2E2442;font-size:15px;line-height:1.9">'
        f'<p style="margin:0 0 20px;color:#3D2178;font-size:22px;font-weight:bold">شكرًا لك، {escape(name)}</p>'
        f'<p style="margin:0 0 16px">استلمنا طلب انضمامك المبدئي إلى الجمعية ضمن فئة <strong style="color:#94650A">{escape(category)}</strong>.</p>'
        '<p style="margin:0 0 16px">سيقوم فريق الجمعية بمراجعة طلبك، والتواصل معك لاستكمال إجراءات العضوية والمستندات المطلوبة.</p>'
        '<p style="margin:0">يسعدنا اهتمامك بقطاع المعادن الثمينة والأحجار الكريمة، ونتطلع إلى انضمامك.</p>'
        '<table role="presentation" width="100%" style="margin-top:32px"><tr><td style="border-top:1px solid #E0A526;width:60px"></td><td></td></tr></table>'
        f'<p style="margin:16px 0 0;color:#5E5472;font-size:13px">مع خالص التحية،<br>{brand}</p></td></tr>'
        f'<tr><td style="padding:16px 32px;color:#8A7FA0;font-size:11px;background:#F1EAF9">هذه رسالة تأكيد آلية من {brand}. لا نطلب منك أبدًا كلمات مرور أو بيانات بنكية عبر البريد.</td></tr>'
        '</table></td></tr></table>'
    )


def card_html(card: dict) -> str:
    logo = f'<img src="{escape(card["base"])}/media/pmg-widelogow.png" alt="" width="170" style="display:block;border:0">' if card.get("base") else ""
    link = (f'<p style="margin:20px 0 0;text-align:center"><a href="{escape(card["url"])}" style="display:inline-block;background:#E0A526;color:#1C0D38;padding:12px 28px;text-decoration:none;font-weight:bold;font-size:14px">عرض بطاقتك الرقمية</a></p>') if card.get("url") else ""
    return (
        '<table role="presentation" width="100%" style="margin:28px 0 0"><tr><td align="center">'
        '<table role="presentation" width="460" style="background:#2A1550;border:1px solid #E0A526;border-radius:14px" dir="rtl">'
        f'<tr><td style="padding:22px 26px 0">{logo}</td></tr>'
        '<tr><td style="padding:26px 26px 4px;color:#F3CD6E;font-size:11px;letter-spacing:2px">بطاقة عضوية</td></tr>'
        f'<tr><td style="padding:0 26px;color:#ffffff;font-size:24px;font-weight:bold">{escape(card["name"])}</td></tr>'
        f'<tr><td style="padding:6px 26px 0;color:#D2C6E6;font-size:13px">{escape(card["category"])}</td></tr>'
        '<tr><td style="padding:22px 26px 24px"><table role="presentation" width="100%"><tr>'
        f'<td style="color:#BBADD6;font-size:10px">رقم العضوية<br><span dir="ltr" style="color:#F3CD6E;font-size:17px;font-weight:bold;letter-spacing:2px">{escape(card["member_no"])}</span></td>'
        f'<td style="color:#BBADD6;font-size:10px;text-align:left">عضو منذ<br><span style="color:#ffffff;font-size:15px">{escape(card["since"])}</span></td>'
        '</tr></table></td></tr>'
        + (f'<tr><td style="padding:0 26px 22px" align="left"><img src="{escape(card["qr"])}" alt="QR" width="84" height="84" style="display:block;border:4px solid #ffffff;border-radius:6px"><p style="margin:6px 0 0;color:#BBADD6;font-size:10px">امسح للتحقق من العضوية</p></td></tr>' if card.get("qr") else "")
        + '</table>'
        f'{link}</td></tr></table>'
    )


def decision_html(name: str, category: str, accepted: bool, card: dict | None = None) -> str:
    brand = escape(os.environ["EMAIL_FROM_NAME"])
    if accepted:
        title = f"مبارك، {escape(name)}"
        body = (f'<p style="margin:0 0 16px">يسعدنا إبلاغك بقبول طلب انضمامك إلى الجمعية ضمن فئة <strong style="color:#94650A">{escape(category)}</strong>.</p>'
                '<p style="margin:0 0 16px">سيتواصل معك فريق الجمعية قريبًا لإكمال الإجراءات النهائية للعضوية.</p>'
                '<p style="margin:0">أهلًا بك عضوًا في منظومة تطوير قطاع المعادن الثمينة والأحجار الكريمة، وهذه بطاقة عضويتك الرقمية:</p>'
                + (card_html(card) if card else ""))
    else:
        title = f"عزيزنا {escape(name)}"
        body = (f'<p style="margin:0 0 16px">نشكرك على اهتمامك بالانضمام إلى الجمعية ضمن فئة <strong style="color:#94650A">{escape(category)}</strong>.</p>'
                '<p style="margin:0 0 16px">بعد مراجعة طلبك، نعتذر عن عدم إمكانية قبوله في الوقت الحالي.</p>'
                '<p style="margin:0">يسعدنا استقبال طلبك مجددًا مستقبلًا، ولأي استفسار يمكنك الرد على هذه الرسالة.</p>')
    return (
        '<table role="presentation" width="100%" style="background:#1C0D38;padding:32px 0" dir="rtl"><tr><td align="center">'
        '<table role="presentation" width="600" style="background:#FBF8FD;font-family:Tahoma,Arial,sans-serif">'
        '<tr><td style="background:#3D2178;padding:36px 32px;text-align:center;border-bottom:3px solid #E0A526">'
        '<p style="margin:0;color:#F3CD6E;font-size:12px;letter-spacing:3px">&#10022; &#10022; &#10022;</p>'
        f'<p style="margin:12px 0 0;color:#ffffff;font-size:20px;font-weight:bold">{brand}</p></td></tr>'
        '<tr><td style="padding:40px 36px;color:#2E2442;font-size:15px;line-height:1.9">'
        f'<p style="margin:0 0 20px;color:#3D2178;font-size:22px;font-weight:bold">{title}</p>{body}'
        f'<p style="margin:28px 0 0;color:#5E5472;font-size:13px">مع خالص التحية،<br>{brand}</p></td></tr>'
        f'<tr><td style="padding:16px 32px;color:#8A7FA0;font-size:11px;background:#F1EAF9">رسالة آلية من {brand}. لا نطلب منك أبدًا كلمات مرور أو بيانات بنكية عبر البريد.</td></tr>'
        '</table></td></tr></table>'
    )


async def send_decision(to: str, name: str, category: str, accepted: bool, card: dict | None = None) -> bool:
    subject = "تم قبول طلب عضويتك — بطاقة عضويتك الرقمية" if accepted else "بخصوص طلب عضويتك"
    try:
        return bool(await send_email(to=to, subject=subject, html=decision_html(name, category, accepted, card), reply_to=os.environ["NOTIFY_EMAIL"]))
    except Exception as exc:
        logger.error("send_decision failed: %s", exc)
        return False


async def notify_applicant(to: str, name: str, category: str) -> None:
    try:
        await send_email(to=to, subject="استلمنا طلب عضويتك المبدئي", html=confirmation_html(name, category), reply_to=os.environ["NOTIFY_EMAIL"])
    except Exception as exc:
        logger.error("notify_applicant failed: %s", exc)


async def notify_admin(title: str, fields: list[tuple[str, str]], reply_to: str | None) -> None:
    try:
        await send_email(to=os.environ["NOTIFY_EMAIL"], subject=title, html=notification_html(title, fields), reply_to=reply_to)
    except Exception as exc:
        logger.error("notify_admin failed: %s", exc)
