import re,base64,sys
k='/tmp/katex/package/dist/'
css=open(k+'katex.min.css').read()
def rep(m):
    f=m.group(1)
    b=base64.b64encode(open(k+'fonts/'+f+'.woff2','rb').read()).decode()
    return f'src:url(data:font/woff2;base64,{b}) format("woff2")'
css=re.sub(r'src:url\(fonts/([^)]+)\.woff2\)[^}]*?truetype"\)',rep,css)
assert 'fonts/' not in css
js=open(k+'katex.min.js').read()
h=open('/tmp/build/app.html').read()
h=h.replace('/*KATEX_CSS*/',css).replace('/*KATEX_JS*/',js)
h=h.replace('</title>','</title>',1)
h=h.replace('<style>','<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap">\n<style>',1)
open(sys.argv[1],'w').write(h)
print(len(h))
