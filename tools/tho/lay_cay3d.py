#!/usr/bin/env python3
# Chép NGUYÊN mã của Cây 3D (hoa đào rơi, bướm, chim, âm thanh, lớp mưa/sương, thanh giờ) sang nhà thờ.
# Chạy lại mỗi khi sửa tools/cay3d_gl.js hoặc tools/cay3d.js:  python3 tools/tho/lay_cay3d.py
import re, pathlib
R = pathlib.Path(__file__).resolve().parents[2]
gl = (R/'tools/cay3d_gl.js').read_text(); ui = (R/'tools/cay3d.js').read_text(); idx = (R/'index.html').read_text()
def doan(s, a, b, gom=False):
    i = s.index(a); j = s.index(b, i + len(a)); return s[i: j + (len(b) if gom else 0)]
def dong(s, a):
    i = s.index(a); return s[s.rfind('\n', 0, i) + 1: s.index('\n', i)]
sh = ''.join(doan(gl, f'SRC.{a} =', f'SRC.{b} =') for a, b in [('peVS','peFS'),('peFS','bfVS'),('bfVS','bfFS'),('bfFS','bdVS'),('bdVS','bdFS'),('bdFS','kcVS')])
hinh = doan(gl, 'var pe = [], rpe', 'vbo(new Float32Array(bdi)); attr(1, 4, 8, 0, 1); attr(2, 4, 8, 4, 1);', True)
tieng = gl[gl.index("function sndBuild()"):gl.index("\n", gl.index("function sndStop()"))] + "\n    "
mua = doan(ui, 'var WXS = ', 'function troiVe(k)')
gio = gl[gl.index('var KF = ['):gl.index('function hsh(')].replace('azM = 2.16 +', 'azM = -1.9 +')  # trăng đặt phía sau nhà thờ
troiFS = doan(gl, 'var SKYFN =', 'var SRC = {};') + 'var SRC = {};\n' + doan(gl, 'SRC.skyFS =', 'SRC.ptVS =')
la = doan(gl, 'function leafAtlas()', 'function Tube(')
thanh = re.search(r"'<div class=\"c3-tod\".*?</b></div>'", ui).group(0)
css = '\n'.join(re.findall(r'^(?:\.c3-tod|#c3-tod|\.c3-todp|\.c3-todr|\.c3-todi|\.c3-wxc|\.c3-fog|@keyframes c3fog)[^\n]*$', idx, re.M))
out = f'''// TỆP SINH TỰ ĐỘNG bởi tools/tho/lay_cay3d.py từ mã Cây 3D. Đừng sửa tay.
/* eslint-disable */
export function shaderCay3d() {{ var SRC = {{}};
{sh}return SRC; }}
var V3 = {{ norm: function (a) {{ var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }} }};
{gio}export {{ todCalc }};
export function troiCay3d() {{ {troiFS} return SRC.skyFS; }}
{dong(gl, 'function rnd(seed)')}
{la}export {{ leafAtlas }};
export function hinhCay3d(gl, vbo, attr, M, B, TR, rtT) {{
    {hinh}
}}
export function tiengCay3d(G, SND, TD) {{
    {tieng}return {{ sndOn: sndOn, sndLevel: sndLevel, sndStop: sndStop }};
}}
export function muaCay3d(G, ST, SC) {{
  {mua}return {{ wxApply: wxApply, wxStop: wxStop, WXS: WXS, WXI: WXI }};
}}
{dong(ui, 'function todFmt(h)').strip().replace('function', 'export function', 1)}
export function thanhGio(T3, todNow, sndPref) {{ return {thanh}; }}
export const CSS_CAY3D = {css!r};
'''
(R/'tools/tho/cay3d_lay.js').write_text(out)
print(len(out), css.count('\n') + 1, 'dòng css')
