import re
s=open('index.html',encoding='utf-8').read()
js=open('tools/cay3d.js',encoding='utf-8').read().replace('/*__GL__*/',open('tools/cay3d_gl.js',encoding='utf-8').read())
css='''
.c3-wrap{position:relative;border-radius:18px;overflow:hidden;border:2px solid var(--vang,#c9a24a);background:#1a0f14;height:min(76vh,760px);min-height:440px;box-shadow:0 14px 40px rgba(40,10,20,.35);isolation:isolate;-webkit-user-select:none;user-select:none}
.c3-wrap canvas{position:absolute;left:0;top:0;display:block;width:100%;height:100%;touch-action:none;cursor:grab;outline:none;-webkit-tap-highlight-color:transparent}
.c3-wrap #c3-gl{pointer-events:none}
.c3-wrap canvas:focus-visible{box-shadow:inset 0 0 0 3px rgba(255,214,120,.7)}
.c3-bar{position:absolute;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:center;flex-wrap:wrap;pointer-events:none;z-index:2}
.c3-bar>*{pointer-events:auto}
.c3-seg{display:inline-flex;padding:3px;border-radius:999px;background:rgba(20,10,22,.62);border:1px solid rgba(255,214,120,.35);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}
.c3-seg button{min-height:38px;padding:0 14px;border:0;border-radius:999px;background:transparent;color:#f5e3b8;font:inherit;font-weight:600;font-size:.88rem;cursor:pointer;transition:background .25s,color .25s}
.c3-seg button.on{background:linear-gradient(180deg,#f6d27a,#c9972e);color:#2a1408}
.c3-sel{min-height:38px;max-width:46vw;border-radius:999px;border:1px solid rgba(255,214,120,.35);background:rgba(20,10,22,.62);color:#f5e3b8;padding:0 12px;font:inherit;font-size:.85rem}
.c3-tools{position:absolute;right:10px;top:62px;display:flex;flex-direction:column;gap:6px;z-index:2}
.c3-tools button{width:42px;height:42px;border-radius:50%;border:1px solid rgba(255,214,120,.35);background:rgba(20,10,22,.62);color:#f5e3b8;font-size:1.15rem;cursor:pointer;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);transition:transform .15s,background .2s}
.c3-tools button.on{background:linear-gradient(180deg,#f6d27a,#c9972e);color:#7a1a2c}
.c3-tools button:active{transform:scale(.92)}
.c3-me{position:absolute;left:10px;right:62px;top:58px;opacity:0;transform:translateY(-6px);pointer-events:none;transition:opacity .3s,transform .3s;z-index:2}
.c3-me.on{opacity:1;transform:none;pointer-events:auto}
.c3-me label{display:inline-flex;gap:8px;align-items:center;padding:6px 10px;border-radius:14px;background:rgba(20,10,22,.7);border:1px solid rgba(255,214,120,.35);color:#f5e3b8;font-size:.85rem;max-width:100%}
.c3-me select{min-height:34px;max-width:52vw;border-radius:10px;border:1px solid rgba(255,214,120,.35);background:#1a0f1d;color:#ffe9b8;font:inherit}
.c3-card{position:absolute;left:10px;right:10px;bottom:10px;display:flex;flex-direction:column;gap:3px;padding:12px 14px;border-radius:16px;background:rgba(22,10,20,.78);border:1px solid rgba(255,214,120,.4);color:#fbeed0;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);opacity:0;transform:translateY(14px);pointer-events:none;transition:opacity .35s,transform .45s cubic-bezier(.2,.9,.3,1.2);max-width:460px;z-index:2}
.c3-card.on{opacity:1;transform:none;pointer-events:auto}
.c3-card .c3-n{font-size:1.1rem;color:#ffe39a}.c3-card small{color:#e9cfa0}
.c3-bt{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}.c3-bt .btn{min-height:40px;padding:6px 12px;font-size:.85rem}
.c3-wrap.full{position:fixed;inset:0;z-index:90;height:auto;min-height:0;border-radius:0;border:0}
html.c3-lock,html.c3-lock body{overflow:hidden}
.c3-leg{margin-top:8px}
@media(max-width:560px){.c3-wrap{height:calc(100vh - 260px);height:calc(100dvh - 260px);min-height:430px}.c3-intro{display:none}.c3-seg button{padding:0 11px;font-size:.82rem}}
.c3-tod{position:absolute;left:10px;right:10px;bottom:10px;display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:16px;background:rgba(16,10,24,.62);border:1px solid rgba(255,214,120,.32);color:#fbeed0;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);z-index:3}
.c3-todp{flex:none;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,214,120,.45);background:rgba(20,10,22,.7);color:#f5e3b8;font-size:1rem;cursor:pointer}
.c3-todr{flex:1;min-width:0;position:relative}
.c3-todi{display:flex;justify-content:space-between;font-size:.8rem;margin-top:2px;opacity:.9;line-height:1}
#c3-tod{-webkit-appearance:none;appearance:none;width:100%;height:12px;border-radius:8px;border:1px solid rgba(255,255,255,.25);outline:none;margin:0;background:linear-gradient(90deg,#070a22 0%,#0b1233 14%,#e89452 25%,#7cc6ff 37%,#9fd8ff 50%,#9fd0f0 62%,#f0a05a 72%,#b6475a 78%,#0b1233 87%,#070a22 100%)}
#c3-tod::-webkit-slider-thumb{-webkit-appearance:none;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7d8,#f3c35a 60%,#b9801a);border:2px solid #fff3c4;box-shadow:0 2px 8px rgba(0,0,0,.55);cursor:grab}
#c3-tod::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7d8,#f3c35a 60%,#b9801a);border:2px solid #fff3c4;cursor:grab}
.c3-tod b{flex:none;font-variant-numeric:tabular-nums;min-width:3.2em;text-align:right;color:#ffe39a}
.c3-card{top:52px;bottom:auto!important;right:60px;padding:8px 10px;gap:1px}.c3-card .c3-bt{flex-wrap:nowrap;gap:6px}.c3-card .c3-bt .btn{padding:6px 9px;font-size:13px;min-height:36px;white-space:nowrap}
.c3-wrap.c3-2d .c3-tod{display:none}
@media(max-width:560px){.c3-tod{left:6px;right:6px;bottom:6px;padding:6px 10px;gap:8px}.c3-card{top:52px;bottom:auto!important;right:60px;padding:8px 10px;gap:1px}.c3-card .c3-bt{flex-wrap:nowrap;gap:6px}.c3-card .c3-bt .btn{padding:6px 9px;font-size:13px;min-height:36px;white-space:nowrap}}
@media(prefers-reduced-motion:reduce){.c3-card,.c3-me{transition:none}}
'''
a=s.index('.c3-wrap{position:relative'); e=s.index('@media(prefers-reduced-motion:reduce){.c3-card,.c3-me{transition:none}}')+len('@media(prefers-reduced-motion:reduce){.c3-card,.c3-me{transition:none}}')
s=s[:a]+css.strip()+s[e:]
a=s.index('/* ---- cay3d.js'); b=s.index(';(function(){var go=function(){GP.ui.start();};')
s=s[:a]+js+'\n'+s[b:]
s=s.replace('GP.VERSION="1.191.0"','GP.VERSION="1.192.0"')
open('index.html','w',encoding='utf-8').write(s)

# điện thoại: nút công cụ nhỏ hơn để không bị thanh ngày đêm che
s2=open('index.html',encoding='utf-8').read()
r='@media(max-width:560px){.c3-tools{top:58px!important;gap:4px}.c3-tools button{width:36px!important;height:36px!important}}'
if r not in s2: open('index.html','w',encoding='utf-8').write(s2.replace('.c3-card .c3-bt .btn{padding:6px 9px;',r+'.c3-card .c3-bt .btn{padding:6px 9px;',1))
