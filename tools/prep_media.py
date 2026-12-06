import sys,os,base64,io
from PIL import Image,ImageOps
SRC=sys.argv[1];OUT=sys.argv[2];MED=sys.argv[3]
P={ # key: (file, width, height, focus-x, focus-y)
 'today':('pexels-andromeda99-33623992.jpg',720,900,.5,.55),
 'english':('pexels-frdsmu-32829123.jpg',720,540,.5,.5),
 'listening':('pexels-cihat-dede-677909449-33404489.jpg',720,540,.5,.5),
 'numbers':('david-syphers-cATWJwsZWc8-unsplash.jpg',720,540,.5,.5),
 'video':('pexels-alejandro-quinonez-391112437-16691890.jpg',720,760,.5,.35),
 'writing':('pexels-tiagoalvar-4401167.jpg',720,600,.5,.5),
 'airlines':('pexels-kelly-16562841.jpg',720,600,.5,.5),
 'results':('artturi-jalli-WUYFbcqrtiw-unsplash.jpg',720,540,.5,.5),
 'emirates':('pexels-ivan-grachev-189555042-11359869.jpg',640,800,.5,.5),
 'etihad':('pexels-gabriele-niek-688131453-34235066.jpg',640,800,.55,.5),
 'flydubai':('ahmed-aldaie-aKj9uDanF18-unsplash.jpg',640,800,.5,.5),
 'airarabia':('ahmed-alghali-pzl-cVaY5Lc-unsplash.jpg',640,800,.5,.5),
 'cabin':('pexels-andromeda99-35220411.jpg',720,540,.5,.5),
}
lines=[];tot=0
for k,(f,w,h,fx,fy) in P.items():
    im=ImageOps.exif_transpose(Image.open(os.path.join(SRC,f))).convert('RGB')
    im=ImageOps.fit(im,(w,h),Image.LANCZOS,centering=(fx,fy))
    b=io.BytesIO();im.save(b,'JPEG',quality=72,optimize=True,progressive=True);d=base64.b64encode(b.getvalue()).decode();tot+=len(d)
    lines.append(f"  {k}:'data:image/jpeg;base64,{d}'")
v=base64.b64encode(open(os.path.join(MED,'welcome.mp4'),'rb').read()).decode()
po=base64.b64encode(open(os.path.join(MED,'poster.jpg'),'rb').read()).decode()
open(OUT,'w').write("/* photos and the welcome video, chosen from the owner's folder (Unsplash, Pexels and Mixkit free licences) */\nconst IMG={\n"+",\n".join(lines)+"\n};\nconst WELCOME_VIDEO='data:video/mp4;base64,"+v+"';\nconst WELCOME_POSTER='data:image/jpeg;base64,"+po+"';\n")
print('photos b64',tot,'video b64',len(v))
