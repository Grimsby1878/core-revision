"""Build the site: python3 src/build.py  (from the repo root or src/)
Joins src/topics/*.js into src/app.html, inlines KaTeX 0.16.11 (fonts as woff2 data URIs),
writes index.html (GitHub Pages, with manifest + service worker) and core-revision-offline.html
(a single file that opens with no internet), and bumps the cache name in sw.js."""
import re, json, base64, glob, os, subprocess, time, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src = os.path.join(root, 'src')
kdir = os.environ.get('KATEX_DIR', '/tmp/katex/package/dist/')
if not os.path.exists(kdir + 'katex.min.js'):
    os.makedirs('/tmp/katex', exist_ok=True)
    subprocess.run(['npm', 'pack', 'katex@0.16.11'], cwd='/tmp/katex', check=True, capture_output=True)
    subprocess.run(['tar', 'xzf', 'katex-0.16.11.tgz'], cwd='/tmp/katex', check=True)
    kdir = '/tmp/katex/package/dist/'
css = open(kdir + 'katex.min.css').read()
css = re.sub(r'src:url\(fonts/([^)]+)\.woff2\)[^}]*?truetype"\)',
             lambda m: 'src:url(data:font/woff2;base64,%s) format("woff2")' % base64.b64encode(open(kdir + 'fonts/' + m.group(1) + '.woff2', 'rb').read()).decode(), css)
assert 'fonts/' not in css
js = open(kdir + 'katex.min.js').read()
topics = ',\n'.join(open(f).read().strip().rstrip(',') for f in sorted(glob.glob(os.path.join(src, 'topics', '*.js'))))
h = open(os.path.join(src, 'app.html')).read()
h = h.replace('/*MIS*/', open(os.path.join(src, 'mis.json')).read().strip()).replace('/*TOPICS*/', topics).replace('/*MKA_DATA*/', open(os.path.join(src, 'mka', 'payload.js')).read()).replace('/*Y11_ENGINE*/', open(os.path.join(src, 'y11', 'split.js')).read()).replace('/*Y11B_ENGINE*/', open(os.path.join(src, 'y11', 'boost.js')).read()).replace('/*Y10R_ENGINE*/', open(os.path.join(src, 'y10r', 'recap.js')).read()).replace('/*EP_ENGINE*/', open(os.path.join(src, 'ep', 'engine.js')).read()).replace('/*MP_ENGINE*/', open(os.path.join(src, 'mp', 'engine.js')).read()).replace('/*KATEX_CSS*/', css).replace('/*KATEX_JS*/', js)
h = h.replace('<style>', '<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap">\n<style>', 1)
rlroot = os.path.join(root, 'revision-lessons')
rl = []
for d, ds, fs in sorted(os.walk(rlroot)):
    ds.sort()
    fs = [f for f in sorted(fs) if not f.startswith('.') and not f.lower().endswith('.bas')]
    rel = os.path.relpath(d, rlroot).replace(os.sep, '/')
    if fs and rel != '.':
        rl.append([rel, [[f, os.path.getsize(os.path.join(d, f))] for f in fs]])
h = h.replace('const RL=[]; /*RL_DATA*/', 'const RL=%s;' % json.dumps(rl, ensure_ascii=False), 1)
mfiles = sorted(glob.glob(os.path.join(root, 'mcq', 'q*.webp')), key=lambda f: int(os.path.basename(f)[1:-5]))
mdata = ','.join('%s:"data:image/webp;base64,%s"' % (os.path.basename(f)[1:-5], base64.b64encode(open(f, 'rb').read()).decode()) for f in mfiles)
rfiles = sorted(glob.glob(os.path.join(root, 'y10recap', '*.webp')))
rdata = ','.join('"%s":"data:image/webp;base64,%s"' % (os.path.basename(f), base64.b64encode(open(f, 'rb').read()).decode()) for f in rfiles)
open(os.path.join(root, 'core-revision-offline.html'), 'w').write(h.replace('const MCQ={}; /*MCQ_DATA*/', 'const MCQ={%s};' % mdata, 1).replace('const Y10RIMG={}; /*Y10R_IMG*/', 'const Y10RIMG={%s};' % rdata, 1))
p = h.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<link rel="manifest" href="manifest.webmanifest"><meta name="theme-color" content="#0f4c5c"><link rel="apple-touch-icon" href="icon-192.png">', 1)
p = p.replace('</body>', "<script>if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))</script>\n</body>")
open(os.path.join(root, 'index.html'), 'w').write(p)
sw = os.path.join(root, 'sw.js')
s = open(sw).read()
s = re.sub(r"const C='core-revision-[^']*'", "const C='core-revision-%d'" % int(time.time()), s)
s = re.sub(r"'icon-512.png'(,'(mcq|y10recap)/[^\]]*)?\]", "'icon-512.png'" + ''.join(",'mcq/%s'" % os.path.basename(f) for f in mfiles) + ''.join(",'y10recap/%s'" % os.path.basename(f) for f in rfiles) + "]", s)
open(sw, 'w').write(s)
print('topics:', len(glob.glob(os.path.join(src, 'topics', '*.js'))), 'bytes:', len(p))
