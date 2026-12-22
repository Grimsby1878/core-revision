{id:'logs14',name:'Logs 14',sub:'Exponential models: growth and decay',gen(){const R=n=>Math.floor(Math.random()*n);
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
  const ctx=pk([['the temperature of a cup of tea, $\\theta$ °C, $t$ minutes after it is made','$\\theta = 20 + Ae^{-kt}$',20],['the value of a car, £$V$, $t$ years after it is bought','$V = Ae^{-kt}$',0]]);
  const A=ctx[2]?RI(60,75):RI(15,30)*1000,T=ctx[2]?RI(4,10):RI(2,4),frac=pk([0.6,0.7,0.75,0.8]),y1=ctx[2]?20+A*frac:A*frac,k=-Math.log(frac)/T,goal=ctx[2]?RI(30,45):Math.round(A*0.3/100)*100,tg=Math.log((ctx[2]?goal-20:goal)/A)/(-k);
  return{q:[`A model for ${ctx[0]} is ${ctx[1]}, where $A$ and $k$ are positive constants.`,{t:`a) Initially the value is ${ctx[2]?A+20+' °C':'£'+A}. Find $A$.`,m:1},{t:`b) After ${T} ${ctx[2]?'minutes':'years'} the value is ${ctx[2]?fmtD(y1,1)+' °C':'£'+fmtD(y1,0)}. Show that $k = ${fmtD(k,4)}$ to 4 decimal places.`,m:3},{t:`c) Find when the value first falls to ${ctx[2]?goal+' °C':'£'+goal}.`,m:3},{t:'d) Interpret the meaning of '+(ctx[2]?'the 20':'$A$')+' in the model.',m:1}],
  p:[['A','A',[`At $t = 0$: ${ctx[2]?`$20 + A = ${A+20}$, so $A = ${A}$`:`$A = ${A}$`} B1`]],
   ['B','k',[`$$${ctx[2]?`20 + ${A}e^{-${T}k} = ${fmtD(y1,1)}`:`${A}e^{-${T}k} = ${fmtD(y1,0)}`}$$ M1`,`$\\displaystyle e^{-${T}k} = ${frac}$ M1`,`$\\displaystyle k = -\\tfrac{1}{${T}}\\ln ${frac} = ${fmtD(k,4)}$ A1`]],
   ['C','Time',[`$$${ctx[2]?`20 + ${A}e^{-kt} = ${goal}`:`${A}e^{-kt} = ${goal}`}$$ M1`,`$\\displaystyle t = -\\frac{1}{k}\\ln\\left(\\frac{${ctx[2]?goal-20:goal}}{${A}}\\right)$ M1`,`$\\displaystyle t = ${fmtD(tg,1)}\\ \\text{${ctx[2]?'minutes':'years'}}$ A1`]],
   ['D','Interpret',[ctx[2]?'20 °C is the room temperature that the tea cools towards B1':'$A$ is the value of the car when new B1']],
   ['X','Mistakes and misconceptions',[ctx[2]?'Forgetting to subtract the 20 before taking logs.':'Using a negative value of $k$ for a decreasing model.','Taking logs of each term separately.','Giving the answer to too few significant figures when the question asks for a decimal place accuracy.']]]};
})())}}
