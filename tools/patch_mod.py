import re,glob,os,sys
H='index.html'; s=open(H,encoding='utf-8').read()
for f in sorted(glob.glob('tools/mods/*.js')):
    code=open(f,encoding='utf-8').read().strip(); name=re.search(r'/\*MOD:(\w+)\*/',code).group(1)
    pat=re.compile(r'/\*MOD:%s\*/.*?/\*END:%s\*/'%(name,name),re.S)
    if pat.search(s): s=pat.sub(lambda m:code,s,1)
    else:
        k=";(function(){var go=function(){GP.ui.start();};"
        assert s.count(k)==1; s=s.replace(k,code+"\n\n"+k,1)
for f in sorted(glob.glob('tools/mods/*.css')):
    css=open(f,encoding='utf-8').read().strip(); name=re.search(r'/\*MODCSS:(\w+)\*/',css).group(1)
    pat=re.compile(r'/\*MODCSS:%s\*/.*?/\*ENDCSS:%s\*/'%(name,name),re.S)
    if pat.search(s): s=pat.sub(lambda m:css,s,1)
    else:
        k="</style><title>Gia phả Họ Tống</title>"; assert s.count(k)==1; s=s.replace(k,css+"\n"+k,1)
open(H,'w',encoding='utf-8').write(s); print("mods ok")
