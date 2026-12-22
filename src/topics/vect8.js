{id:'vect8',name:'Vectors 8',sub:'Moving objects: position after time t',gen(){const R=n=>Math.floor(Math.random()*n);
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
  let r0,v,T;do{r0=[RI(-20,20),RI(-20,20)];v=[nz(-6,6),nz(-6,6)];T=RI(2,6)}while(r0[0]+v[0]*T===0);
  const tN=frc(-r0[0],v[0]),pos=t=>[r0[0]+v[0]*t,r0[1]+v[1]*t],P=pos(T),sp2=v[0]**2+v[1]**2,ok=tN[0]/tN[1]>0;
  return{q:[`A boat moves with constant velocity $(${vec(...v)})$ km h⁻¹. At noon it is at the point with position vector $(${vec(...r0)})$ km relative to a harbour O. $\\mathbf{i}$ points east and $\\mathbf{j}$ points north.`,
   {t:'a) Find the speed of the boat.',m:2},{t:`b) Find the position vector of the boat $t$ hours after noon, and its position at ${T} pm.`,m:3},
   {t:'c) Find the distance of the boat from O at '+T+' pm.',m:2},{t:'d) Find the time at which the boat is due north or due south of O.',m:2}],
  p:[['A','Speed',[`$\\displaystyle |\\mathbf{v}| = \\sqrt{${neg(v[0])}^2 + ${neg(v[1])}^2} = \\sqrt{${sp2}} = ${fmtD(Math.sqrt(sp2),2)}\\text{ km h}^{-1}$ M1 A1`]],
   ['B','Position',[`$\\displaystyle \\mathbf{r} = (${vec(...r0)}) + t(${vec(...v)})$ M1`,`$\\displaystyle \\mathbf{r} = (${r0[0]} ${v[0]<0?'-':'+'} ${ab(v[0])===1?'':ab(v[0])}t)\\mathbf{i} + (${r0[1]} ${v[1]<0?'-':'+'} ${ab(v[1])===1?'':ab(v[1])}t)\\mathbf{j}$ A1`,`At $t = ${T}$: $${vec(...P)}$ A1`]],
   ['C','Distance',[`$\\displaystyle \\sqrt{${neg(P[0])}^2 + ${neg(P[1])}^2} = ${fmtD(Math.hypot(...P),2)}\\text{ km}$ M1 A1`]],
   ['D','Due north or south',['The $\\mathbf{i}$ component is zero M1',ok?`$\\displaystyle ${r0[0]} ${v[0]<0?'-':'+'} ${ab(v[0])===1?'':ab(v[0])}t = 0 \\Rightarrow t = ${fr(tN[0],tN[1])}\\text{ hours after noon}$ A1`:`$\\displaystyle t = ${fr(tN[0],tN[1])}$, which is negative, so this happened before noon; after noon it is never due north or south A1`]],
   ['X','Mistakes and misconceptions',['Using the position vector instead of the velocity vector to find the speed.','Setting the $\\mathbf{j}$ component to zero for "due north".','Forgetting that $t$ counts hours after noon, not the clock time.']]]};
})())}}
