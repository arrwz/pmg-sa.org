from dotenv import load_dotenv
from pathlib import Path
load_dotenv(Path(__file__).parent / '.env')

import asyncio
from contextlib import suppress
from typing import Annotated, Any, Literal, Optional
from datetime import timedelta
import bcrypt
import jwt
from fastapi import FastAPI, APIRouter, Depends, HTTPException, Request, Response
from pymongo import ReturnDocument
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import DESCENDING, IndexModel
from bson import ObjectId
import os
import logging
from pathlib import Path
from pydantic import BaseModel, BeforeValidator, ConfigDict, EmailStr, Field, field_serializer, field_validator
from datetime import datetime, timezone, date
from fastapi import BackgroundTasks
import secrets
from email_service import notify_admin, notify_applicant, send_decision
import io
from fastapi.responses import StreamingResponse
import qrcode
from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

client = AsyncIOMotorClient(os.environ['MONGO_URL'])
db = client[os.environ['DB_NAME']]

INDEXES: dict[str, list[IndexModel]] = {
    "contact_messages": [IndexModel([("created_at", DESCENDING)], name="created_at_desc")],
    "users": [IndexModel([("email", 1)], name="email_unique", unique=True)],
    "login_attempts": [IndexModel([("identifier", 1)], name="identifier")],
    "membership_applications": [IndexModel([("card_token", 1)], name="card_token", sparse=True)],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)

PyObjectId = Annotated[str, BeforeValidator(lambda v: str(v) if isinstance(v, ObjectId) else v)]


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True)
    id: Optional[PyObjectId] = Field(default=None, alias="_id")

    def to_mongo(self) -> dict[str, Any]:
        return self.model_dump(by_alias=True, exclude={"id"})

    @classmethod
    def from_mongo(cls, doc: dict[str, Any]):
        return cls.model_validate(doc)


class ContactIn(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    email: EmailStr
    phone: str = Field(default="", max_length=40)
    subject: str = Field(default="", max_length=200)
    message: str = Field(min_length=1, max_length=5000)


class ContactMessage(BaseDocument, ContactIn):
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    status: Literal["new", "read", "replied"] = "new"
    reply: str = ""
    replied_at: Optional[str] = None


class LoginIn(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=200)


class MessageUpdate(BaseModel):
    status: Literal["new", "read", "replied"]
    reply: Optional[str] = Field(default=None, max_length=10000)


CATEGORY_AR = {"regular": "عضوية عادية", "affiliate": "عضوية منتسبة"}


class MembershipIn(BaseModel):
    name: str = Field(min_length=3, max_length=120)
    national_id: str = Field(pattern=r"^[12]\d{9}$")
    birth_date: date
    gender: Literal["male", "female"]
    nationality: str = Field(min_length=2, max_length=60)
    email: EmailStr
    phone: str = Field(pattern=r"^(05\d{8}|\+?9665\d{8})$")
    city: str = Field(min_length=2, max_length=80)
    organization: str = Field(min_length=2, max_length=160)
    job_title: str = Field(default="", max_length=120)
    education: str = Field(default="", max_length=120)
    experience: str = Field(default="", max_length=40)
    activity: str = Field(default="", max_length=160)
    category: Literal["regular", "affiliate"]
    notes: str = Field(default="", max_length=3000)

    @field_validator("birth_date")
    @classmethod
    def adult(cls, v: date) -> date:
        today = date.today()
        age = today.year - v.year - ((today.month, today.day) < (v.month, v.day))
        if age < 18 or age > 110:
            raise ValueError("Applicant must be 18 or older")
        return v

    @field_serializer("birth_date")
    def ser_date(self, v: date) -> str:
        return v.isoformat()


class MembershipApplication(BaseDocument, MembershipIn):
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    status: Literal["new", "reviewing", "accepted", "rejected"] = "new"
    decision_email_sent: Optional[bool] = None
    decided_at: Optional[str] = None
    member_no: Optional[str] = None
    card_token: Optional[str] = None
    member_since: Optional[str] = None


class LegacyApplication(BaseDocument):
    model_config = ConfigDict(populate_by_name=True, extra="ignore")
    name: str
    email: str
    phone: str = ""
    national_id: str = ""
    birth_date: str = ""
    gender: str = ""
    nationality: str = ""
    city: str = ""
    organization: str = ""
    job_title: str = ""
    education: str = ""
    experience: str = ""
    activity: str = ""
    category: Literal["regular", "affiliate"]
    notes: str = ""
    created_at: str
    status: Literal["new", "reviewing", "accepted", "rejected"] = "new"
    decision_email_sent: Optional[bool] = None
    decided_at: Optional[str] = None
    member_no: Optional[str] = None
    card_token: Optional[str] = None
    member_since: Optional[str] = None


GENDER_AR = {"male": "ذكر", "female": "أنثى"}


class ApplicationUpdate(BaseModel):
    status: Literal["new", "reviewing", "accepted", "rejected"]


JWT_ALG = "HS256"


def hash_password(p: str) -> str:
    return bcrypt.hashpw(p.encode(), bcrypt.gensalt()).decode()


def verify_password(p: str, h: str) -> bool:
    return bcrypt.checkpw(p.encode(), h.encode())


def make_token(uid: str, kind: str, delta: timedelta) -> str:
    payload = {"sub": uid, "type": kind, "exp": datetime.now(timezone.utc) + delta}
    return jwt.encode(payload, os.environ["JWT_SECRET"], algorithm=JWT_ALG)


def set_cookie(response: Response, name: str, value: str, max_age: int):
    response.set_cookie(name, value, httponly=True, secure=True, samesite="lax", max_age=max_age, path="/")


def decode(token: str, kind: str) -> dict:
    try:
        payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[JWT_ALG])
    except jwt.InvalidTokenError:
        raise HTTPException(401, "Invalid token")
    if payload.get("type") != kind:
        raise HTTPException(401, "Invalid token type")
    return payload


def public_user(u: dict) -> dict:
    return {"id": str(u["_id"]), "email": u["email"], "name": u.get("name", ""), "role": u["role"]}


async def current_admin(request: Request) -> dict:
    token = request.cookies.get("access_token")
    auth = request.headers.get("Authorization", "")
    if not token and auth.startswith("Bearer "):
        token = auth[7:]
    if not token:
        raise HTTPException(401, "Not authenticated")
    payload = decode(token, "access")
    user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
    if not user:
        raise HTTPException(401, "User not found")
    if user.get("role") not in ("admin", "staff"):
        raise HTTPException(403, "Forbidden")
    return public_user(user)


async def super_admin(admin: dict = Depends(current_admin)) -> dict:
    if admin["role"] != "admin":
        raise HTTPException(403, "Only the main administrator can do this")
    return admin


async def seed_admin():
    email = os.environ["ADMIN_EMAIL"].lower()
    if await db.users.find_one({"email": email}) is None:
        await db.users.insert_one({"email": email, "password_hash": hash_password(os.environ["ADMIN_PASSWORD"]), "name": "Admin", "role": "admin", "created_at": datetime.now(timezone.utc).isoformat()})


app = FastAPI()
api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def root():
    return {"message": "ok"}


@api_router.post("/contact")
async def create_contact(payload: ContactIn, tasks: BackgroundTasks):
    msg = ContactMessage(**payload.model_dump())
    res = await db.contact_messages.insert_one(msg.to_mongo())
    msg.id = str(res.inserted_id)
    tasks.add_task(notify_admin, "رسالة جديدة من نموذج راسلنا", [
        ("الاسم", msg.name), ("البريد", msg.email), ("الجوال", msg.phone), ("الموضوع", msg.subject), ("الرسالة", msg.message),
    ], msg.email)
    return {"ok": True, "id": msg.id}


@api_router.post("/membership")
async def create_membership(payload: MembershipIn, tasks: BackgroundTasks):
    app_doc = MembershipApplication(**payload.model_dump())
    since = (datetime.now(timezone.utc) - timedelta(hours=1)).isoformat()
    recent = await db.membership_applications.count_documents({"email": app_doc.email, "created_at": {"$gte": since}})
    res = await db.membership_applications.insert_one(app_doc.to_mongo())
    if recent < 3:
        tasks.add_task(notify_applicant, app_doc.email, app_doc.name, CATEGORY_AR[app_doc.category])
    tasks.add_task(notify_admin, f"طلب عضوية جديد: {CATEGORY_AR[app_doc.category]}", [
        ("الاسم", app_doc.name), ("البريد", app_doc.email), ("الجوال", app_doc.phone), ("المدينة", app_doc.city),
        ("الهوية", "••••••" + app_doc.national_id[-4:]), ("تاريخ الميلاد", app_doc.birth_date.isoformat()), ("الجنسية", app_doc.nationality), ("المسمى الوظيفي", app_doc.job_title),
        ("جهة العمل", app_doc.organization), ("النشاط", app_doc.activity), ("الفئة", CATEGORY_AR[app_doc.category]), ("ملاحظات", app_doc.notes),
    ], app_doc.email)
    return {"ok": True, "id": str(res.inserted_id)}


@api_router.get("/admin/applications")
async def list_applications(admin: dict = Depends(current_admin)):
    docs = await db.membership_applications.find().sort("created_at", DESCENDING).to_list(1000)
    return [LegacyApplication.from_mongo(d).model_dump() for d in docs]


STATUS_AR = {"new": "جديدة", "reviewing": "قيد المراجعة", "accepted": "مقبول", "rejected": "مرفوض"}


@api_router.get("/admin/applications/export")
async def export_applications(admin: dict = Depends(current_admin)):
    docs = await db.membership_applications.find().sort("created_at", DESCENDING).to_list(10000)
    wb = Workbook()
    ws = wb.active
    ws.title = "طلبات العضوية"
    ws.sheet_view.rightToLeft = True
    ws.append(["التاريخ", "الاسم", "رقم الهوية", "تاريخ الميلاد", "الجنس", "الجنسية", "البريد", "الجوال", "المدينة", "جهة العمل", "المسمى الوظيفي", "المؤهل", "سنوات الخبرة", "مجال النشاط", "الفئة", "الحالة", "رقم العضوية", "ملاحظات"])
    for cell in ws[1]:
        cell.font = Font(bold=True, color="FFFFFF")
        cell.fill = PatternFill("solid", fgColor="3D2178")
        cell.alignment = Alignment(horizontal="center")
    for d in docs:
        a = LegacyApplication.from_mongo(d)
        ws.append([a.created_at[:16].replace("T", " "), a.name, a.national_id, a.birth_date, GENDER_AR.get(a.gender, ""), a.nationality, a.email, a.phone, a.city, a.organization, a.job_title, a.education, a.experience, a.activity, CATEGORY_AR[a.category], STATUS_AR[a.status], a.member_no or "", a.notes])
    for col, width in zip("ABCDEFGHIJKLMNOPQR", [18, 24, 14, 14, 8, 12, 30, 16, 14, 26, 20, 18, 10, 22, 16, 14, 16, 40]):
        ws.column_dimensions[col].width = width
    buf = io.BytesIO()
    wb.save(buf)
    buf.seek(0)
    return StreamingResponse(buf, media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", headers={"Content-Disposition": "attachment; filename=membership-applications.xlsx"})


@api_router.patch("/admin/applications/{aid}")
async def update_application(aid: str, body: ApplicationUpdate, request: Request, admin: dict = Depends(current_admin)):
    if not ObjectId.is_valid(aid):
        raise HTTPException(404, "Not found")
    if body.status in ("accepted", "rejected") and admin["role"] != "admin":
        raise HTTPException(403, "Only the main administrator can accept or reject")
    doc = await db.membership_applications.find_one_and_update({"_id": ObjectId(aid)}, {"$set": {"status": body.status}}, return_document=ReturnDocument.BEFORE)
    if not doc:
        raise HTTPException(404, "Not found")
    prev = doc["status"]
    doc["status"] = body.status
    app_doc = LegacyApplication.from_mongo(doc)
    email_sent = None
    card = None
    if body.status == "accepted" and prev != "accepted":
        if not app_doc.member_no:
            now = datetime.now(timezone.utc)
            seq = (await db.counters.find_one_and_update({"_id": "member_no"}, {"$inc": {"seq": 1}}, upsert=True, return_document=ReturnDocument.AFTER))["seq"]
            app_doc.member_no = f"PMG-{now.year}-{seq:04d}"
            app_doc.card_token = secrets.token_urlsafe(16)
            app_doc.member_since = now.strftime("%Y/%m/%d")
            await db.membership_applications.update_one({"_id": ObjectId(aid)}, {"$set": {"member_no": app_doc.member_no, "card_token": app_doc.card_token, "member_since": app_doc.member_since}})
        origin = request.headers.get("origin", "")
        base = origin.rstrip("/") if origin.startswith("https://") else ""
        card = {"name": app_doc.name, "category": CATEGORY_AR[app_doc.category], "member_no": app_doc.member_no, "since": app_doc.member_since,
                "base": base, "url": f"{base}/card/{app_doc.card_token}" if base else "", "qr": f"{base}/api/cards/{app_doc.card_token}/qr.png" if base else ""}
    if body.status in ("accepted", "rejected") and prev != body.status:
        email_sent = await send_decision(app_doc.email, app_doc.name, CATEGORY_AR[app_doc.category], body.status == "accepted", card)
        await db.membership_applications.update_one({"_id": ObjectId(aid)}, {"$set": {"decision_email_sent": email_sent, "decided_at": datetime.now(timezone.utc).isoformat()}})
    return {**app_doc.model_dump(), "email_sent": email_sent}


def public_base(request: Request) -> str:
    host = request.headers.get("x-forwarded-host") or request.headers.get("host", "")
    return f"https://{host.split(',')[0].strip()}"


@api_router.get("/cards/{token}/qr.png")
async def card_qr(token: str, request: Request):
    if not await db.membership_applications.find_one({"card_token": token}, {"_id": 1}):
        raise HTTPException(404, "Card not found")
    img = qrcode.make(f"{public_base(request)}/verify/{token}", box_size=10, border=2, image_factory=None)
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    buf.seek(0)
    return StreamingResponse(buf, media_type="image/png", headers={"Cache-Control": "public, max-age=86400"})


@api_router.get("/verify/{token}")
async def verify_card(token: str):
    doc = await db.membership_applications.find_one({"card_token": token})
    if not doc:
        raise HTTPException(404, "Card not found")
    a = LegacyApplication.from_mongo(doc)
    return {"valid": a.status == "accepted", "name": a.name, "category": a.category, "member_no": a.member_no, "member_since": a.member_since, "checked_at": datetime.now(timezone.utc).isoformat()}


class StaffIn(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    role: Literal["admin", "staff"]


@api_router.get("/admin/users")
async def list_users(admin: dict = Depends(super_admin)):
    docs = await db.users.find({}, {"password_hash": 0}).sort("created_at", 1).to_list(200)
    return [public_user(u) for u in docs]


@api_router.post("/admin/users")
async def create_user(body: StaffIn, admin: dict = Depends(super_admin)):
    email = body.email.lower()
    if await db.users.find_one({"email": email}):
        raise HTTPException(409, "Email already exists")
    res = await db.users.insert_one({"email": email, "password_hash": hash_password(body.password), "name": body.name, "role": body.role, "created_at": datetime.now(timezone.utc).isoformat()})
    return {"id": str(res.inserted_id), "email": email, "name": body.name, "role": body.role}


@api_router.delete("/admin/users/{uid}")
async def delete_user(uid: str, admin: dict = Depends(super_admin)):
    if not ObjectId.is_valid(uid) or uid == admin["id"]:
        raise HTTPException(400, "Cannot delete this user")
    if (await db.users.delete_one({"_id": ObjectId(uid)})).deleted_count == 0:
        raise HTTPException(404, "Not found")
    return {"ok": True}


@api_router.get("/cards/{token}")
async def get_card(token: str):
    doc = await db.membership_applications.find_one({"card_token": token, "status": "accepted"})
    if not doc:
        raise HTTPException(404, "Card not found")
    a = LegacyApplication.from_mongo(doc)
    return {"name": a.name, "category": a.category, "member_no": a.member_no, "member_since": a.member_since}


@api_router.get("/admin/stats")
async def admin_stats(admin: dict = Depends(current_admin)):
    since = (datetime.now(timezone.utc) - timedelta(days=7)).isoformat()
    week = {"created_at": {"$gte": since}}
    return {
        "applications_week": await db.membership_applications.count_documents(week),
        "applications_pending": await db.membership_applications.count_documents({"status": {"$in": ["new", "reviewing"]}}),
        "messages_week": await db.contact_messages.count_documents(week),
        "messages_unread": await db.contact_messages.count_documents({"status": "new"}),
    }


@api_router.delete("/admin/applications/{aid}")
async def delete_application(aid: str, admin: dict = Depends(super_admin)):
    if not ObjectId.is_valid(aid) or (await db.membership_applications.delete_one({"_id": ObjectId(aid)})).deleted_count == 0:
        raise HTTPException(404, "Not found")
    return {"ok": True}


@api_router.post("/auth/login")
async def login(body: LoginIn, request: Request, response: Response):
    email = body.email.lower()
    ip = request.headers.get("x-forwarded-for", request.client.host if request.client else "").split(",")[0].strip()
    ident = f"{ip}:{email}"
    now = datetime.now(timezone.utc)
    att = await db.login_attempts.find_one({"identifier": ident})
    if att and att.get("locked_until") and datetime.fromisoformat(att["locked_until"]) > now:
        raise HTTPException(429, "Too many attempts. Try again in 15 minutes.")
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(body.password, user["password_hash"]):
        count = (att or {}).get("count", 0) + 1
        upd = {"count": 0, "locked_until": (now + timedelta(minutes=15)).isoformat()} if count >= 5 else {"count": count, "locked_until": None}
        await db.login_attempts.update_one({"identifier": ident}, {"$set": upd}, upsert=True)
        raise HTTPException(401, "Invalid email or password")
    await db.login_attempts.delete_one({"identifier": ident})
    uid = str(user["_id"])
    set_cookie(response, "access_token", make_token(uid, "access", timedelta(minutes=15)), 900)
    set_cookie(response, "refresh_token", make_token(uid, "refresh", timedelta(days=7)), 604800)
    return public_user(user)


@api_router.post("/auth/refresh")
async def refresh(request: Request, response: Response):
    token = request.cookies.get("refresh_token")
    if not token:
        raise HTTPException(401, "Not authenticated")
    payload = decode(token, "refresh")
    user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
    if not user:
        raise HTTPException(401, "User not found")
    set_cookie(response, "access_token", make_token(payload["sub"], "access", timedelta(minutes=15)), 900)
    return public_user(user)


@api_router.post("/auth/logout")
async def logout(response: Response):
    response.delete_cookie("access_token", path="/")
    response.delete_cookie("refresh_token", path="/")
    return {"ok": True}


@api_router.get("/auth/me")
async def me(admin: dict = Depends(current_admin)):
    return admin


@api_router.get("/admin/messages")
async def list_messages(admin: dict = Depends(current_admin)):
    docs = await db.contact_messages.find().sort("created_at", DESCENDING).to_list(1000)
    return [ContactMessage.from_mongo(d).model_dump() for d in docs]


@api_router.patch("/admin/messages/{mid}")
async def update_message(mid: str, body: MessageUpdate, admin: dict = Depends(current_admin)):
    if not ObjectId.is_valid(mid):
        raise HTTPException(404, "Not found")
    upd: dict[str, Any] = {"status": body.status}
    if body.reply is not None:
        upd |= {"reply": body.reply, "replied_at": datetime.now(timezone.utc).isoformat()}
    doc = await db.contact_messages.find_one_and_update({"_id": ObjectId(mid)}, {"$set": upd}, return_document=ReturnDocument.AFTER)
    if not doc:
        raise HTTPException(404, "Not found")
    return ContactMessage.from_mongo(doc).model_dump()


@api_router.delete("/admin/messages/{mid}")
async def delete_message(mid: str, admin: dict = Depends(super_admin)):
    if not ObjectId.is_valid(mid) or (await db.contact_messages.delete_one({"_id": ObjectId(mid)})).deleted_count == 0:
        raise HTTPException(404, "Not found")
    return {"ok": True}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())
    await seed_admin()


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
