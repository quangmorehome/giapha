# Sinh ban.js: đúng bộ bàn thờ của trang thắp hương (main.js), dựng vào một nhóm để đặt trong hậu cung
s = open("main.js").read()
def cut(a, b): return s[s.index(a):s.index(b)]
mats = cut("/* ---------- vật liệu ---------- */", "/* ---------- chạm nổi")
carve = cut("function plaque(", "function blur(") + cut("function buildCarvings()", "new FontFace(")
tables = cut("function table(", 'document.fonts.load("20px Tho")')
bronze = cut("/* ---------- bộ đồ đồng 7 món ---------- */", "/* ---------- lễ vật ---------- */")
offers = cut("/* ---------- lễ vật ---------- */", "/* ---------- hương và khói ---------- */")
out = '''// TỆP SINH TỰ ĐỘNG bởi gen_ban.py — sửa main.js rồi chạy lại
import * as T from "three";
import { batHuongDong } from "./bathuong.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { FONT, relief, gv, spiral, petal, lotus, vine, beads, border, han } from "./chung.js";
export function buildAltar(S, { le = true } = {}) {
''' + mats + carve + tables + "tables(); buildCarvings();\n" + bronze + offers + '''for (const k in O) if (le) O[k].g.visible = true; else S.remove(O[k].g);
mesh(rbox(2.3, 0.84, 0.5), wood, 0, 0.42, -0.98); mesh(rbox(2.32, 0.03, 0.52), gold, 0, 0.83, -0.98);
return { flames };
}
'''
open("ban.js", "w").write(out)
