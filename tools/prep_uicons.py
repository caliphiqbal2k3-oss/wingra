import sys,os,base64,io
from PIL import Image
SRC=sys.argv[1]; OUT=sys.argv[2]; SRC2=sys.argv[3] if len(sys.argv)>3 else None
NEW={'result':'Result icon','video':'Vedio','compare':'Compare','camera':'camra','day':'Day','main':'ACC main icon'}
MONO={'home':'Home icon','airline':'Airline','learn':'learn','video':'Video','videos':'Videos','result':'Result','setting':'Setting','bell':'Notificasion',
 'readeng':'Read English','book':'Book','read':'Read','grammar':'Grammar','numerical':'Numerical','rec':'Record Now','sound':'Sound','listening':'listening','write':'Write','mock':'Airline style mocks text'}
COLOR={'exam':'Exam or test','day':'Day','streak':'Streak','main':'ACC main app icon','airarabia':'Air Arabia','etihad':'Ethihad','emirates':'Emirats','flydubai':'Fly Dubai'}
def load(n):
    base=SRC2 if (SRC2 and os.path.exists(os.path.join(SRC2,n+'.png')) and n in NEW.values()) else SRC
    im=Image.open(os.path.join(base,n+'.png')).convert('RGBA')
    if n!='ACC main app icon':
        bb=im.getbbox(); im=im.crop(bb)
    w,h=im.size;s=max(w,h);c=Image.new('RGBA',(s,s),(0,0,0,0));c.paste(im,((s-w)//2,(s-h)//2));return c
def b64(im,fmt='PNG'):
    bio=io.BytesIO();im.save(bio,fmt,optimize=True);return base64.b64encode(bio.getvalue()).decode()
css=['.pi{display:inline-block;width:1.25em;height:1.25em;flex:none;background:currentColor;-webkit-mask:var(--m) center/contain no-repeat;mask:var(--m) center/contain no-repeat;vertical-align:middle}',
     '.pc{display:inline-block;width:1.25em;height:1.25em;flex:none;background:var(--m) center/contain no-repeat;vertical-align:middle}']
tot=0
MONO.update({k:v for k,v in NEW.items() if k in('result','video','compare','camera')})
COLOR.update({k:v for k,v in NEW.items() if k in('day','main')})
for k,n in MONO.items():
    big=load(n)
    a=big.split()[3]; L=big.convert('L')
    # ink = opaque and not near-white; keep red dot of REC as ink too
    px=[ (al if lum<200 or k=='rec' else 0) for al,lum in zip(a.getdata(),L.getdata())]
    m=Image.new('L',big.size);m.putdata(px)
    from PIL import ImageFilter
    if k not in ('grammar','numerical','videos','rec','video','compare'):
        kz=max(3,int(big.size[0]*0.022))|1
        m=m.filter(ImageFilter.MaxFilter(kz))
    m=m.resize((112,112),Image.LANCZOS)
    im=m
    out=Image.new('RGBA',im.size,(0,0,0,0));out.putalpha(m)
    d=b64(out);tot+=len(d)
    css.append(f'.pi-{k}{{--m:url(data:image/png;base64,{d})}}')
for k,n in COLOR.items():
    im=load(n).resize((160,160) if k=='main' else (112,112),Image.LANCZOS)
    if k=='main' and n=='ACC main app icon':
        r=Image.new('L',im.size,0)
        from PIL import ImageDraw
        ImageDraw.Draw(r).rounded_rectangle((0,0,159,159),radius=36,fill=255)
        im.putalpha(r)
    q=im.quantize(colors=128,method=Image.FASTOCTREE,dither=Image.NONE).convert('RGBA') if k not in('main',) else im
    d=b64(q);tot+=len(d)
    css.append(f'.pc-{k}{{--m:url(data:image/png;base64,{d})}}')
open(OUT,'w').write('\n'.join(css)+'\n')
print('css bytes',tot)
