import os, time, requests, sys
from dotenv import load_dotenv
load_dotenv("/app/backend/.env")
KEY = os.environ["EMERGENT_LLM_KEY"]
BASE = os.environ.get("INTEGRATION_PROXY_URL", "https://integrations.emergentagent.com").rstrip("/") + "/api/v1/fal"
EP = "fal-ai/kling-video/v2.5-turbo/pro/image-to-video"
IMG = "https://static.prod-images.emergentagent.com/jobs/de5d23a6-9792-4f18-b740-b2998b732d7b/images/f2f9ea9e06921be4a408d8d97529173531e661e313f7656b593f1b66a4a42c81.jpeg"
H = {"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"}
payload = {
    "image_url": IMG,
    "tail_image_url": IMG,
    "prompt": "Cinematic luxury high jewelry commercial. Very slow, smooth camera dolly-in and gentle orbit around the diamond and emerald tiara resting on violet velvet. A soft spotlight sweeps across, diamonds sparkle and glint with realistic light refraction, the emerald glows. Subtle floating dust particles in the light beam. Static object, no hands, no people, premium macro lens, shallow depth of field, smooth motion.",
    "negative_prompt": "blur, distort, low quality, morphing, text, watermark, hands, people, fast motion, shaky camera",
    "duration": "10",
    "cfg_scale": 0.5,
}
r = requests.post(f"{BASE}/proxy", headers={**H, "X-Fal-Target-Url": f"https://queue.fal.run/{EP}"}, json=payload, timeout=60)
print("submit", r.status_code, r.text[:300], flush=True)
r.raise_for_status()
s = r.json()
deadline = time.time() + 900
while time.time() < deadline:
    st = requests.get(s["status_url"], headers=H, timeout=30).json()
    status = (st.get("status") or "").upper()
    print(status, flush=True)
    if status in {"COMPLETED", "OK"}:
        res = requests.get(s["response_url"], headers=H, timeout=60).json()
        url = res["video"]["url"]
        open("/app/scripts/hero_raw.mp4", "wb").write(requests.get(url, timeout=120).content)
        print("DONE", url, flush=True)
        sys.exit(0)
    if status in {"FAILED", "ERROR", "CANCELLED"}:
        print("FAIL", st, flush=True)
        sys.exit(1)
    time.sleep(5)
