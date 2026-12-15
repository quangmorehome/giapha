import re
s=open('index.html',encoding='utf-8').read()
js=open('tools/cay3d.js',encoding='utf-8').read()
css='''
.c3-wrap{position:relative;border-radius:18px;overflow:hidden;border:2px solid var(--vang,#c9a24a);background:#0e0a1a;height:min(74vh,720px);min-height:420px;box-shadow:0 14px 40px rgba(40,10,20,.35);isolation:isolate;-webkit-user-select:none;user-select:none}
.c3-wrap canvas{display:block;width:100%;height:100%;touch-action:none;cursor:grab;outline:none;-webkit-tap-highlight-color:transparent}
.c3-wrap canvas:focus-visible{box-shadow:inset 0 0 0 3px rgba(255,214,120,.7)}
.c3-bar{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;pointer-events:none}
.c3-bar>*{pointer-events:auto}
.c3-seg{display:inline-flex;padding:3px;border-radius:999px;background:rgba(20,10,22,.62);border:1px solid rgba(255,214,120,.35);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.c3-seg button{min-height:38px;padding:0 14px;border:0;border-radius:999px;background:transparent;color:#f5e3b8;font:inherit;font-weight:600;font-size:.88rem;cursor:pointer;transition:background .25s,color .25s}
.c3-seg button.on{background:linear-gradient(180deg,#f6d27a,#c9972e);color:#2a1408}
.c3-sel{min-height:38px;max-width:46vw;border-radius:999px;border:1px solid rgba(255,214,120,.35);background:rgba(20,10,22,.62);color:#f5e3b8;padding:0 12px;font:inherit;font-size:.85rem}
.c3-tools{position:absolute;right:10px;top:62px;display:flex;flex-direction:column;gap:6px}
.c3-tools button{width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,214,120,.35);background:rgba(20,10,22,.62);color:#f5e3b8;font-size:1.15rem;cursor:pointer;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:transform .15s,background .2s}
.c3-tools button:active{transform:scale(.92)}
.c3-me{position:absolute;left:10px;right:62px;top:58px;opacity:0;transform:translateY(-6px);pointer-events:none;transition:opacity .3s,transform .3s}
.c3-me.on{opacity:1;transform:none;pointer-events:auto}
.c3-me label{display:inline-flex;gap:8px;align-items:center;padding:6px 10px;border-radius:14px;background:rgba(20,10,22,.7);border:1px solid rgba(255,214,120,.35);color:#f5e3b8;font-size:.85rem;max-width:100%}
.c3-me select{min-height:34px;max-width:52vw;border-radius:10px;border:1px solid rgba(255,214,120,.35);background:#1a0f1d;color:#ffe9b8;font:inherit}
.c3-card{position:absolute;left:10px;right:10px;bottom:10px;display:flex;flex-direction:column;gap:3px;padding:12px 14px;border-radius:16px;background:rgba(22,10,20,.78);border:1px solid rgba(255,214,120,.4);color:#fbeed0;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);opacity:0;transform:translateY(14px);pointer-events:none;transition:opacity .35s,transform .45s cubic-bezier(.2,.9,.3,1.2);max-width:460px}
.c3-card.on{opacity:1;transform:none;pointer-events:auto}
.c3-card .c3-n{font-size:1.1rem;color:#ffe39a}.c3-card small{color:#e9cfa0}
.c3-bt{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.c3-bt .btn{min-height:40px;padding:6px 12px;font-size:.85rem}
.c3-wrap.full{position:fixed;inset:0;z-index:90;height:auto;min-height:0;border-radius:0;border:0}
html.c3-lock,html.c3-lock body{overflow:hidden}
.c3-leg{margin-top:8px}
@media(max-width:560px){.c3-wrap{height:calc(100vh - 260px);height:calc(100dvh - 260px);min-height:430px}.c3-intro{display:none}.c3-seg button{padding:0 11px;font-size:.82rem}}
@media(prefers-reduced-motion:reduce){.c3-card,.c3-me{transition:none}}
'''
# 1. CSS trong stylesheet thật
sc=s.index('<script'); i=s.rindex('</style>',0,sc); s=s[:i]+css+s[i:]
# 2. điều hướng
s=s.replace('["cay-song", "nav.cay_song"], ["mindmap", "vt.mindmap"], ["bong-bong", "vt.bong_bong"], ["danh-xung"','["cay-song", "nav.cay_song"], ["cay-3d", "nav.cay_3d"], ["mindmap", "vt.mindmap"], ["bong-bong", "vt.bong_bong"], ["danh-xung"',1)
s=s.replace('    "nav.cay_song": ["Cây sống", "Living tree", "生命树"],\n','    "nav.cay_song": ["Cây sống", "Living tree", "生命树"],\n    "nav.cay_3d": ["Cây 3D", "3D tree", "3D树"],\n',1)
s=s.replace('"cay-song": 1, "cay-gia-pha": 1, sach: 1','"cay-song": 1, "cay-3d": 1, "cay-gia-pha": 1, sach: 1',1)
s=s.replace('members: [["so-do", "vt.so_do"], ["cay-song", "nav.cay_song"], ["mindmap"','members: [["so-do", "vt.so_do"], ["cay-song", "nav.cay_song"], ["cay-3d", "nav.cay_3d"], ["mindmap"',1)
s=s.replace('"cay-song": "🌳", mindmap','"cay-song": "🌳", "cay-3d": "🌌", mindmap',1)
# 3. module (trước dòng khởi động)
b=s.index(';(function(){var go=function(){GP.ui.start();};')
s=s[:b]+js+'\n'+s[b:]
s=s.replace('GP.VERSION="1.190.0"','GP.VERSION="1.191.0"')
open('index.html','w',encoding='utf-8').write(s)
