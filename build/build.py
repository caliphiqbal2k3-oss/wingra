import re,io,os
HERE=os.path.dirname(os.path.abspath(__file__))
R=lambda p:open(os.path.join(HERE,'src',p),encoding='utf-8').read()
css=R('fonts.css')+'\n'+R('styles.css')+'\n'+R('uicons.css')+'\n'+R('theme2.css')
js='\n'.join(R(f) for f in ['media.js','core.js','airlines.js','airlines2.js','english-data.js','english-advanced.js','english-when.js','english-passages.js','english.js','cabin.js','cabin2.js','listening.js','numbers.js','video.js','writing.js','assess.js','career.js','home.js'])
icon=re.search(r"const LOGO='([^']+)'",R('media.js')).group(1)
html=f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, interactive-widget=resizes-content">
<meta name="theme-color" media="(prefers-color-scheme: light)" content="#E9F2EB">
<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#0A1710">
<meta name="color-scheme" content="light dark">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="WINGRA">
<title>WINGRA · Earn your wings</title>
<link rel="icon" href="{icon}">
<style>
{css}
</style>
</head>
<body>
{R('icons.svg')}
<div class="app">
  <nav class="nav nav--side" id="nav-side" aria-label="Sections"></nav>
  <div class="col">
    <header class="top" id="top"></header>
    <main class="main" id="main"><div id="view"></div></main>
    <nav class="nav nav--bottom" id="nav-bottom" aria-label="Sections"></nav>
  </div>
</div>
<div id="sheet"></div>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
<script>
{js}
</script>
</body>
</html>
'''
assert '</script>' not in js
os.makedirs(os.path.join(HERE,'out'),exist_ok=True)
VER=open(os.path.join(HERE,'..','VERSION')).read().strip()
html=html.replace('__ACC_VERSION__',VER)
import json as _j
CFG=_j.load(open(os.path.join(HERE,'..','config.json')))
html=html.replace('__SB_URL__',CFG['supabase_url']).replace('__SB_KEY__',CFG['supabase_key'])
open(os.path.join(HERE,'out','index.html'),'w',encoding='utf-8').write(html)
SITE=os.path.join(HERE,'..','docs');os.makedirs(SITE,exist_ok=True)
open(os.path.join(SITE,'index.html'),'w',encoding='utf-8').write(html)
sw=R('../sw.js').replace('__ACC_VERSION__',VER)
open(os.path.join(SITE,'sw.js'),'w',encoding='utf-8').write(sw)
print('bytes',len(html.encode()),'js',len(js),'css',len(css))
