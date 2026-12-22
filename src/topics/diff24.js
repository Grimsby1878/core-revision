{id:'diff24',name:'Differentiation 24',sub:'Product and quotient rules with a tangent',gen(){const R=n=>Math.floor(Math.random()*n);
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
  const ty=pk(['prod','quot']),a=pk([2,3,-2]),b=nz(-4,4),k=pk([2,3,-1]);
  if(ty==='prod'){// y = (a x + b) e^{k x}; dy/dx = e^{kx}(a + k(ax+b)) ; at x=0: y=b, m=a+kb
    const m0=a+k*b;
    return{q:[`A curve has equation $y = (${poly([[a,'x'],[b,'']])})e^{${k===1?'':k===-1?'-':k}x}$.`,{t:'a) Find $\\dfrac{dy}{dx}$, simplifying your answer.',m:3},{t:'b) Find the equation of the tangent to the curve where it crosses the $y$-axis.',m:3},{t:'c) Find the exact $x$-coordinate of the stationary point.',m:2}],
    p:[['A','Product rule',[`$u = ${poly([[a,'x'],[b,'']])}$, $v = e^{${k}x}$, $u' = ${a}$, $v' = ${k}e^{${k}x}$ M1`,`$\\dfrac{dy}{dx} = ${a}e^{${k}x} + ${neg(k)}(${poly([[a,'x'],[b,'']])})e^{${k}x}$ M1`,`$= e^{${k}x}(${poly([[k*a,'x'],[a+k*b,'']])})$ A1`]],
     ['B','Tangent',[`At $x = 0$: $y = ${b}$, gradient $= ${m0}$ M1 A1`,`$y = ${poly([[m0,'x'],[b,'']])}$ A1`]],
     ['C','Stationary point',[`$e^{${k}x} > 0$, so $${poly([[k*a,'x'],[a+k*b,'']])} = 0$ M1`,`$x = ${fr(-(a+k*b),k*a)}$ A1`]],
     ['X','Mistakes and misconceptions',['Differentiating $e^{kx}$ as $e^{kx}$ without the factor $k$.','Multiplying the derivatives together instead of using the product rule.','Trying to solve $e^{kx} = 0$.']]]};}
  // quotient: y = (a x + b)/(x^2 + c) at x = 1
  const c=RI(1,5),X=pk([0,1,2]),N=a*X+b,D=X*X+c,num=a*D-N*2*X,m=frc(num,D*D),Y=frc(N,D);
  return{q:[`A curve has equation $y = \\dfrac{${poly([[a,'x'],[b,'']])}}{x^2 + ${c}}$.`,{t:'a) Use the quotient rule to find $\\dfrac{dy}{dx}$.',m:3},{t:`b) Find the gradient of the curve at the point where $x = ${X}$.`,m:2},{t:'c) Find the equation of the normal at this point.',m:2}],
  p:[['A','Quotient rule',[`$\\displaystyle \\frac{dy}{dx} = \\frac{${a}(x^2 + ${c}) - 2x(${poly([[a,'x'],[b,'']])})}{(x^2 + ${c})^2}$ M1 A1`,`$\\displaystyle = \\frac{${poly([[-a,'x^2'],[-2*b,'x'],[a*c,'']])}}{(x^2 + ${c})^2}$ A1`]],
   ['B','Gradient',[`$\\displaystyle \\frac{${num}}{${D*D}} = ${fr(m[0],m[1])}$ M1 A1`]],
   ['C','Normal',m[0]===0?['The tangent is horizontal, so the normal is the vertical line $x = '+X+'$ M1 A1']:[`Normal gradient $= ${fr(-m[1],m[0])}$, through $(${X}, ${fr(Y[0],Y[1])})$ M1`,`$y - ${neg(fr(Y[0],Y[1]))} = ${fr(-m[1],m[0])}(x - ${X})$ A1`]],
   ['X','Mistakes and misconceptions',['Getting the numerator of the quotient rule the wrong way round.','Forgetting to square the denominator.','Using the tangent gradient for the normal.']]]};
})())}}
