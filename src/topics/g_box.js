{id:'g_box',subj:'gcse',name:'Box Plots',sub:'Reading and comparing box plots',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const Shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
  const RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5+1e-9)/10**d;
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?'-':'')+Math.abs(v).toFixed(d)};
  const Fx=(x,d=6)=>{let s=F(x,d);if(s.includes('.'))s=s.replace(/0+$/,'').replace(/\.$/,'');return s==='-0'?'0':s};
  const Nc=x=>{const s=String(x),[i,f]=s.split('.');return (i.replace(/^-/,'').length<5?i:i.replace(/\B(?=(\d{3})+(?!\d))/g,'{,}'))+(f!==undefined?'.'+f:'')};
  const Nt=x=>Nc(x).replace(/\{,\}/g,','),Mo=x=>'£'+Nt(F(x,2));
  const PF=n=>{const f={};for(let p=2;p*p<=n;p++)while(n%p===0){f[p]=(f[p]||0)+1;n/=p}if(n>1)f[n]=(f[n]||0)+1;return f};
  const PFs=f=>Object.keys(f).map(Number).sort((a,b)=>a-b).filter(p=>f[p]>0).map(p=>f[p]>1?`${p}^{${f[p]}}`:`${p}`).join(' \\times ');
  const PFv=f=>Object.keys(f).reduce((s,p)=>s*Number(p)**f[p],1);
  const Fn=(n,d)=>{if(d<0){n=-n;d=-d}const k=gcd(n,d)||1;return[n/k,d/k]};
  const Fa=(a,b)=>Fn(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),Fs=(a,b)=>Fn(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),Fm=(a,b)=>Fn(a[0]*b[0],a[1]*b[1]),Fd=(a,b)=>Fn(a[0]*b[1],a[1]*b[0]);
  const Fr=(n,d)=>{[n,d]=Fn(n,d);return d===1?`${n}`:(n<0?'-':'')+`\\dfrac{${Math.abs(n)}}{${d}}`},Fl=a=>Fr(a[0],a[1]);
  const Mx=a=>{let [n,d]=Fn(a[0],a[1]);if(d===1)return`${n}`;const s=n<0?'-':'';n=Math.abs(n);const w=Math.floor(n/d);return s+(w?w:'')+`\\dfrac{${n%d}}{${d}}`};
  const Sci=(m,e)=>`${m}\\times 10^{${e}}`;
  const SciX=(x,sf)=>{let e=Math.floor(Math.log10(Math.abs(x))+1e-9),m=RDv(x/10**e,sf-1);if(Math.abs(m)>=10){m/=10;e++}return Sci(Fx(m,sf-1),e)};
  const SigN=(x,sf)=>{if(x===0)return 0;const e=Math.floor(Math.log10(Math.abs(x))+1e-9),k=10**(e-sf+1);return RDv(Math.round(x/k)*k,Math.max(0,sf-1-e))};
  const Sig=(x,sf)=>{const v=SigN(x,sf),e=Math.floor(Math.log10(Math.abs(v||1))+1e-9);return Nc(F(v,Math.max(0,sf-1-e)))};
  const TB=(head,rows)=>({html:'<table style="border-collapse:collapse;margin:6px 0;font-size:15px">'+(head?'<tr>'+head.map(h=>'<th style="border:1px solid currentColor;padding:4px 10px">'+h+'</th>').join('')+'</tr>':'')+rows.map(r=>'<tr>'+r.map(c=>'<td style="border:1px solid currentColor;padding:4px 10px;text-align:center">'+c+'</td>').join('')+'</tr>').join('')+'</table>'});
  const SV=(w,h,body)=>({html:`<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;max-width:100%;display:block;margin:6px 0" fill="none" stroke="currentColor" stroke-width="1.6" font-family="inherit" font-size="16">${body}</svg>`});
  const TX=(x,y,s,o='middle')=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none" text-anchor="${o}">${s}</text>`;
  const Pl=(...ts)=>{let s='';for(const [c,v] of ts){if(c===0)continue;const a=Math.abs(c),co=(a===1&&v)?'':Fx(a);s+=(s?(c<0?' - ':' + '):(c<0?'-':''))+co+v}return s||'0'};
  const Sg=v=>v<0?`- ${-v}`:`+ ${v}`,Bk=(a,b,v='x')=>`(${Pl([a,v],[b,''])})`,NZ=(a,b)=>{let v;do{v=RI(a,b)}while(v===0);return v};
  const Od=n=>n+((n%100>=11&&n%100<=13)?'th':({1:'st',2:'nd',3:'rd'}[n%10]||'th'));
  const PG=(pts,o={})=>{const n=pts.length,cx=pts.reduce((s,p)=>s+p[0],0)/n,cy=pts.reduce((s,p)=>s+p[1],0)/n,out=(x,y,d)=>{const dx=x-cx,dy=y-cy,L=Math.hypot(dx,dy)||1;return[x+dx/L*d,y+dy/L*d]};let b=`<polygon points="${pts.map(p=>p.join(',')).join(' ')}"/>`;
   (o.v||[]).forEach((t,i)=>{if(!t)return;const [x,y]=out(pts[i][0],pts[i][1],14);b+=TX(x,y+5,t)});
   (o.s||[]).forEach((t,i)=>{if(!t)return;const p=pts[i],q=pts[(i+1)%n],mx=(p[0]+q[0])/2,my=(p[1]+q[1])/2;let nx=-(q[1]-p[1]),ny=q[0]-p[0];const L=Math.hypot(nx,ny);nx/=L;ny/=L;if((mx-cx)*nx+(my-cy)*ny<0){nx=-nx;ny=-ny}b+=Math.abs(nx)>0.7?TX(mx+nx*7,my+ny*7+5,t,nx>0?'start':'end'):TX(mx+nx*16,my+ny*16+5,t)});
   (o.a||[]).forEach((t,i)=>{if(!t)return;const [x,y]=out(pts[i][0],pts[i][1],-30);b+=TX(x,y+5,t)});
   if(o.ra!==undefined){const i=o.ra,p=pts[i],a=pts[(i+n-1)%n],c=pts[(i+1)%n],u=(q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);return[dx/L*12,dy/L*12]},[ax,ay]=u(a),[cx2,cy2]=u(c);b+=`<polyline points="${p[0]+ax},${p[1]+ay} ${p[0]+ax+cx2},${p[1]+ay+cy2} ${p[0]+cx2},${p[1]+cy2}"/>`}
   return b};
  const NDA={html:'<p class="ln" style="font-size:13px;opacity:.75">Diagram not drawn accurately</p>'};
  const R2D=Math.PI/180,sinD=x=>Math.sin(x*R2D),cosD=x=>Math.cos(x*R2D),tanD=x=>Math.tan(x*R2D),asinD=x=>Math.asin(x)/R2D,acosD=x=>Math.acos(x)/R2D,atanD=x=>Math.atan(x)/R2D;
  const ORI=(pts,pad=45)=>{const k=RI(0,7),m=pts.map(([x,y])=>{let a=x,b=y;if(k&1)a=-a;if(k&2)b=-b;if(k&4)[a,b]=[b,a];return[a,b]}),mx=Math.min(...m.map(p=>p[0])),my=Math.min(...m.map(p=>p[1])),r=m.map(([a,b])=>[a-mx+pad+30,b-my+pad]);r.w=Math.max(...r.map(p=>p[0]))+pad+50;r.h=Math.max(...r.map(p=>p[1]))+pad;return r};

  const mk=()=>{const a=RI(5,20),b=a+RI(3,12),c=b+RI(2,10),d=c+RI(2,10),e=d+RI(3,15);return[a,b,c,d,e]},A=mk(),B=mk();const sc=x=>20+x*4;
  const bp=(v,y)=>`<line x1="${sc(v[0])}" y1="${y}" x2="${sc(v[1])}" y2="${y}"/><rect x="${sc(v[1])}" y="${y-12}" width="${sc(v[3])-sc(v[1])}" height="24"/><line x1="${sc(v[2])}" y1="${y-12}" x2="${sc(v[2])}" y2="${y+12}"/><line x1="${sc(v[3])}" y1="${y}" x2="${sc(v[4])}" y2="${y}"/><line x1="${sc(v[0])}" y1="${y-6}" x2="${sc(v[0])}" y2="${y+6}"/><line x1="${sc(v[4])}" y1="${y-6}" x2="${sc(v[4])}" y2="${y+6}"/>`;
  const svg=SV(360,140,`${bp(A,30)}${bp(B,80)}${TX(8,35,'A','start')}${TX(8,85,'B','start')}<line x1="20" y1="115" x2="${sc(80)}" y2="115"/>${[0,10,20,30,40,50,60,70,80].map(t=>`<line x1="${sc(t)}" y1="112" x2="${sc(t)}" y2="118"/>${TX(sc(t),133,t)}`).join('')}`);
  const [ctx]=Pick(['times in minutes for two groups to finish a puzzle'],['marks out of 80 for two classes'],['ages of people at two clubs']);
  return{q:[`The box plots show the ${ctx}.`,svg,
   {t:'a) Write down the median and the interquartile range for A.',m:2},
   {t:'b) Compare the distributions of A and B.',m:2},
   {t:'c) What fraction of the values for B are greater than its upper quartile?',m:1}],
  p:[['A','Reading A',[`Median ${A[2]} B1`,`IQR $= ${A[3]} - ${A[1]} = ${A[3]-A[1]}$ B1`]],
     ['B','Comparing',[`Medians: A ${A[2]}, B ${B[2]}, so ${A[2]===B[2]?'they have the same average':(A[2]>B[2]?'A':'B')+' is higher on average'} C1`,`IQRs: A ${A[3]-A[1]}, B ${B[3]-B[1]}, so ${A[3]-A[1]===B[3]-B[1]?'the spreads are the same':(A[3]-A[1]<B[3]-B[1]?'A':'B')+' is more consistent'} C1`]],
     ['C','Upper quarter',['$\\tfrac{1}{4}$ B1']],
     ['X','Mistakes and misconceptions',['Reading the box ends as the minimum and maximum. The box is the quartiles.','Comparing only the highest values, not the medians and IQRs.','Thinking a longer whisker means more data. Each quarter holds the same number of values.']]]};
}}
