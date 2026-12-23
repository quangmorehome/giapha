#!/usr/bin/env python3
"""Kiểm tra trước khi đẩy: python3 tools/check.py  (thoát mã 1 nếu có lỗi)"""
import re, subprocess, sys, os, tempfile
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
err = []
s = open(os.path.join(R, "index.html"), encoding="utf-8").read()
w = open(os.path.join(R, "sw.js"), encoding="utf-8").read()
if len(w.strip()) < 300: err.append("sw.js rỗng/quá ngắn (%d byte)" % len(w))
v = re.search(r'GP\.VERSION="([^"]+)"', s)
c = re.search(r'const V = "gp-([^"]+)"', w)
if not v: err.append("không thấy GP.VERSION")
if not c: err.append("sw.js thiếu const V")
if v and c and v.group(1) != c.group(1): err.append("lệch phiên bản: index %s ≠ sw %s" % (v.group(1), c.group(1)))
for f in ("manifest.webmanifest", "apple-touch-icon.png", "icon-192.png"):
    if not os.path.exists(os.path.join(R, f)): err.append("thiếu " + f)
if len(s) < 1_000_000: err.append("index.html nhỏ bất thường (%d)" % len(s))
if "</html>" not in s[-200:]: err.append("index.html bị cắt cuối")
# cú pháp JS
for i, m in enumerate(re.finditer(r'<script(?![^>]*src)[^>]*>(.*?)</script>', s, re.S)):
    code = m.group(1)
    if not code.strip(): continue
    with tempfile.NamedTemporaryFile("w", suffix=".js", delete=False, encoding="utf-8") as t: t.write(code)
    r = subprocess.run(["node", "--check", t.name], capture_output=True, text=True); os.unlink(t.name)
    if r.returncode: err.append("lỗi cú pháp script #%d: %s" % (i, r.stderr.strip()[:300]))
sw = subprocess.run(["node", "--check", os.path.join(R, "sw.js")], capture_output=True, text=True)
if sw.returncode: err.append("sw.js lỗi cú pháp: " + sw.stderr[:300])
# smoke test
if "--no-browser" not in sys.argv:
    try:
        from playwright.sync_api import sync_playwright
        srv = subprocess.Popen([sys.executable, "-m", "http.server", "8097", "-d", R], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        import time; time.sleep(1.5)
        try:
            with sync_playwright() as p:
                b = p.chromium.launch(); pg = b.new_page(viewport={"width": 390, "height": 800}); errs = []
                pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
                pg.goto("http://localhost:8097/index.html"); pg.wait_for_timeout(1500)
                for h in ["trang-chu", "so-do", "tho-ca", "tap-cd", "tap-qh", "tap-vua", "tap-dm", "lich", "ban-do", "anh-hung", "tap-ah-hoanghoatham"]:
                    pg.evaluate("h=>{location.hash=h}", h); pg.wait_for_timeout(500)
                    if pg.evaluate("document.querySelector('main')?.innerText.length||0") < 20: err.append("trang trống: #" + h)
                thieu = pg.evaluate("['coi-nguon','danh-xung','lang-ho','tim-ho-hang','bia-mo','noi-guong'].filter(k=>!GP.ui.pages[k])")
                if thieu: err.append("Thiếu trang của mods (chạy tools/build.sh): " + ", ".join(thieu))
                for e in errs: err.append("pageerror: " + e)
                b.close()
        finally: srv.terminate()
    except ImportError: print("(bỏ qua smoke test: chưa có playwright)")
print("\n".join("LỖI: " + e for e in err) or "OK: mọi kiểm tra đạt")
sys.exit(1 if err else 0)
