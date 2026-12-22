{id:'indices7',name:'Indices 7',sub:'Writing expressions as sums of powers of x',gen(){const R=n=>Math.floor(Math.random()*n);
const rd=(x,dp)=>{const f=10**dp;return Math.floor(x*f+0.5)/f;}; // VBA Int(x*f+0.5)/f
const ab=Math.abs;
const gcd=(a,b)=>{a=ab(a);b=ab(b);while(b){[a,b]=[b,a%b]}return a||1};
const neg=n=>n<0?`(${n})`:`${n}`;
function poly(ts){let s='';for(const [c,v] of ts){
  let n=Array.isArray(c)?c[0]:c,d=Array.isArray(c)?c[1]:1;if(!n)continue;
  const g=gcd(n,d);n/=g;d/=g;if(d<0){n=-n;d=-d}
  const sg=n<0?'-':(s?'+':'');const m=ab(n);
  let body=d!==1?`\\frac{${m}}{${d}}`:(m===1&&v?'':`${m}`);
  s+=(s?` ${sg} `:sg)+body+v;}
  return s||'0';}
const frc=(n,d=1)=>{if(d<0){n=-n;d=-d}const g=gcd(n,d);return[n/g,d/g]}; // reduced fraction [num,den]
const fAdd=(a,b)=>frc(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),fMul=(a,b)=>frc(a[0]*b[0],a[1]*b[1]),fTx=a=>fr(a[0],a[1]); // fraction sum, product, LaTeX
function sqS(N){let k=1;for(let i=2;i*i<=N;i++)while(N%(i*i)===0){N/=i*i;k*=i}return[k,N]} // sqrt N = k sqrt r -> [k,r]
const surdTx=N=>{const[k,r]=sqS(N);return r===1?`${k}`:`${k===1?'':k}\\sqrt{${r}}`};
const xpow=(n,d=1,v='x')=>{[n,d]=frc(n,d);return n===0?'':n===1&&d===1?v:`${v}^{${d===1?n:(n<0?'-':'')+`\\frac{${ab(n)}}{${d}}`}}`}; // x^(n/d)
const joinT=arr=>arr.filter(t=>t&&t!=='0').reduce((acc,t,i)=>!acc?t:acc+(t.startsWith('-')?' - '+t.slice(1):' + '+t),'')||'0'; // join signed terms
const fmtD=(x,n=2)=>{const v=rd(x,n);return(Object.is(v,-0)?0:v).toFixed(n)}; // fixed decimals
const piFr=(n,d)=>{[n,d]=frc(n,d);const t=(n===1?'':n===-1?'-':n)+'\\pi';return d===1?t:`\\frac{${t}}{${d}}`}; // n pi / d
function svgWrap(vb,body){return`<svg class="fig" viewBox="${vb.join(' ')}" role="img" aria-label="Sketch">${body}</svg>`}
const fr=(n,d)=>{const k=gcd(n,d);n/=k;d/=k;if(d<0){n=-n;d=-d}return d===1?`${n}`:(n<0?'-':'')+`\\frac{${ab(n)}}{${d}}`};
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const nf=x=>String(+(+x).toFixed(9)); // tidy float noise for display
const sg=x=>x<0?`- ${nf(-x)}`:`+ ${nf(x)}`; // signed term
const RI=(lo,hi)=>Math.floor(Math.random()*(hi-lo+1))+lo;
function graph(o){
  const W=320,H=240,[x0,x1]=o.x,[y0,y1]=o.y,P=X=>+((X-x0)/(x1-x0)*W).toFixed(1),Q=Y=>+((y1-Y)/(y1-y0)*H).toFixed(1);
  const id='g'+Math.random().toString(36).slice(2,8);
  let b=`<defs><clipPath id="${id}"><rect width="${W}" height="${H}"/></clipPath></defs>`;
  if(o.shade){const [lo,hi,xa,xb]=o.shade,u=[],d=[];for(let i=0;i<=60;i++){const x=xa+(xb-xa)*i/60;u.push(P(x)+','+Q(hi(x)));d.unshift(P(x)+','+Q(lo(x)))}
    b+=`<polygon points="${u.concat(d).join(' ')}" fill="currentColor" opacity=".18" clip-path="url(#${id})"/>`}
  b+=`<g stroke="currentColor" fill="none">`;
  if(y0<0&&y1>0)b+=`<line x1="0" y1="${Q(0)}" x2="${W}" y2="${Q(0)}" opacity=".45"/>`;
  if(x0<0&&x1>0)b+=`<line x1="${P(0)}" y1="0" x2="${P(0)}" y2="${H}" opacity=".45"/>`;
  for(const f of o.fns||[]){const pts=[];for(let i=0;i<=120;i++){const x=x0+(x1-x0)*i/120,y=f(x);if(isFinite(y))pts.push(P(x)+','+Q(Math.max(y0-(y1-y0),Math.min(y1+(y1-y0),y))))}
    b+=`<polyline points="${pts.join(' ')}" stroke-width="2.2" clip-path="url(#${id})"/>`}
  b+='</g>';
  if(y0<0&&y1>0)b+=`<text x="${W-4}" y="${Q(0)-6}" font-size="13" text-anchor="end" font-style="italic">${o.xl||'x'}</text>`;
  if(x0<0&&x1>0)b+=`<text x="${P(0)+6}" y="13" font-size="13" font-style="italic">${o.yl||'y'}</text>`;
  for(const [x,y,t,dx=6,dy=-6,a='start'] of o.pts||[])b+=`<circle cx="${P(x)}" cy="${Q(y)}" r="3.5" fill="currentColor"/><text x="${P(x)+dx}" y="${Q(y)+dy}" font-size="13" text-anchor="${a}">${t}</text>`;
  for(const [x,y,t,a='middle'] of o.txt||[])b+=`<text x="${P(x)}" y="${Q(y)}" font-size="14" font-style="italic" text-anchor="${a}">${t}</text>`;
  return svgWrap([-10,-10,W+20,H+20],b);
}
const pk=a=>a[R(a.length)],nz=(lo,hi)=>{let v;do{v=RI(lo,hi)}while(!v);return v},sgnT=(c,v='')=>c===0?'':(c<0?'- ':'+ ')+(ab(c)===1&&v?'':ab(c))+v,cf=(c,v)=>c===0?'0':(c===1&&v?'':c===-1&&v?'-':c)+v;
const vec=(p,q)=>{p=+nf(p);q=+nf(q);const I=p===0?'':`${p===1?'':p===-1?'-':p}\\mathbf{i}`;if(q===0)return I||'0';const J=`${Math.abs(q)===1?'':Math.abs(q)}\\mathbf{j}`;return I?`${I} ${q<0?'-':'+'} ${J}`:(q<0?'-':'')+J}; // p i + q j for KaTeX
const TD=o=>{const f=s=>typeof s!=='string'?s:s.replace(/\((x|y) [-+] 0\)/g,'$1').replace(/(^|[=\s(\-{$])1\((?!\))/g,'$1(').replace(/([=\s(\-])1(?=[a-z]|\\(?:sin|cos|tan|sec|cosec|cot|ln|mathbf|sqrt|pi)\b)/g,'$1').replace(/\+ -\s?/g,'- ').replace(/- -\s?/g,'+ ');
 const g=x=>Array.isArray(x)?x.map(g):x&&typeof x==='object'&&!x.html?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,g(v)])):f(x);return g(o)};
return TD((()=>{
  const a=nz(-6,6),b=nz(-8,8),c=RI(2,5),p=pk([2,3]),r=pk([2,3]);
  // (a x^p + b)/(c x^(1/r))  = (a/c) x^(p-1/r) + (b/c) x^(-1/r)
  const e1=frc(p*r-1,r),e2=frc(-1,r),X=RI(2,4)**r,v=a/c*Math.pow(X,e1[0]/e1[1])+b/c*Math.pow(X,e2[0]/e2[1]);
  const root=r===2?'\\sqrt{x}':'\\sqrt[3]{x}';
  return{q:[{t:`Write $\\dfrac{${poly([[a,`x^{${p}}`],[b,'']])}}{${c}${root}}$ in the form $Ax^m + Bx^n$, where $A$, $B$, $m$ and $n$ are constants.`,m:3},{t:`Hence find the exact value of the expression when $x = ${X}$.`,m:2}],
  p:[['A','Powers of x',[`$\\displaystyle ${root} = x^{\\frac{1}{${r}}}$ B1`,`$\\displaystyle \\frac{${a}x^{${p}}}{${c}x^{\\frac{1}{${r}}}} + \\frac{${b}}{${c}x^{\\frac{1}{${r}}}}$ M1`,`$\\displaystyle = ${fr(a,c)==='1'?'':fr(a,c)==='-1'?'-':fr(a,c)}${xpow(e1[0],e1[1])} ${b*c<0?'-':'+'} ${fr(ab(b),c)}${xpow(e2[0],e2[1])}$ A1`]],
   ['B','Value',[`Substitute $x = ${X}$, using $${X}^{\\frac{1}{${r}}} = ${Math.round(Math.pow(X,1/r))}$ M1`,`$= ${(()=>{const t=Math.round(Math.pow(X,1/r)),w=frc(a*t**(p*r)+b,c*t);return fr(w[0],w[1])})()}$ A1`]],
   ['X','Mistakes and misconceptions',['Subtracting the powers the wrong way round when dividing.','Writing $\\dfrac{1}{\\sqrt{x}}$ as $x^{\\frac12}$ instead of $x^{-\\frac12}$.','Dividing only the first term of the numerator by the denominator.']]]};
})())}}
