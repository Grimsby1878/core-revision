{id:'g_rpc1',subj:'gcse',name:'Repeated Percentage Change',sub:'Growth, decay, overall change and finding the rate',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const P0=RI(12,90)*100,r=Pick(1.5,2,2.5,3,4,5,6),n=RI(3,8),Pn=P0*(1+r/100)**n,[who,u]=Pick(['The population of a town','people'],['The number of members of a club','members'],['The number of fish in a lake','fish']);
  const a=Pick(10,20,25,30,40,50),b=Pick(10,20,25,30,40,50),ov=(1+a/100)*(1-b/100);
  const A=RI(20,80)*100,rr=Pick(2,3,4,5,6,8),nn=RI(2,5),Bv=Math.round(A*(1+rr/100)**nn);
  return{q:['Show your working for each part.',
   {t:`a) ${who} is ${Nc(P0)}. It increases by ${r}% each year. Work out the number after ${n} years.`,m:3},
   {t:`b) The price of a ticket is increased by ${a}%. The new price is then reduced by ${b}%. Work out the overall percentage change.`,m:2},
   {t:`c) An investment of £${Nt(A)} grows to £${Nt(Bv)} after ${nn} years of compound interest. Work out the annual interest rate.`,m:3}],
  p:[['A','Growth',[`Multiplier $${Fx(1+r/100)}$ M1`,`$${P0}\\times ${Fx(1+r/100)}^{${n}} = ${F(Pn,1)}$ M1`,`${Nt(Math.floor(Pn))} ${u} (round down: you cannot have part of one) A1`]],
     ['B','Overall change',[`$${Fx(1+a/100)}\\times ${Fx(1-b/100)} = ${Fx(ov)}$ M1`,`${ov>=1?'An increase':'A decrease'} of ${Fx(Math.abs(ov-1)*100)}%${ov===1?' (no change)':''} A1`]],
     ['C','Finding the rate',[`$${A}\\times m^{${nn}} = ${Bv}$, so $m^{${nn}} = ${F(Bv/A,4)}$ M1`,`$m = \\sqrt${nn===2?'':`[${nn}]`}{${F(Bv/A,4)}} = ${F((Bv/A)**(1/nn),4)}$ M1`,`Rate $= ${rr}\\%$ A1`]],
     ['X','Mistakes and misconceptions',['Adding the percentages: +20% then −20% is not 0%. It is a 4% decrease ($1.2\\times 0.8 = 0.96$).','Multiplying by $r\\times n$ (simple interest) instead of raising the multiplier to the power $n$.','In part c, dividing the total growth by the number of years instead of taking the $n$th root.']]]};
}}
