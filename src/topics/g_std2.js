{id:'g_std2',subj:'gcse',name:'Standard Form 2',sub:'Calculating with numbers in standard form',gen(){  const RI=(a,b)=>a+Math.floor((b-a+1)*Math.random()),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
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

  const norm=(m,e)=>{m=RDv(m,10);while(m>=10){m/=10;e++}while(m<1){m*=10;e--}return[RDv(m,10),e]};
  const a=RI(2,9),b=RI(2,9)+Pick(0,0.5),ea=RI(3,8),eb=RI(-6,5),[pm,pe]=norm(a*b,ea+eb);
  const d=Pick(2,4,5,8),qv=RI(2,9)/Pick(1,10),cm=d*qv,ec=RI(4,9),ed=Pick(-5,-4,-3,-2,-1,1,2,3);const [cmn,cen]=norm(cm,ec),[dq,dqe]=norm(cmn/d,cen-ed);
  const [ctx,mass,cnt,u]=Pick(['One grain of sand',[RI(11,99)/10,-RI(4,6)],[RI(11,99)/10,RI(5,8)],'grams'],['One drop of water',[RI(11,99)/10,-RI(2,3)],[RI(11,99)/10,RI(6,9)],'grams'],['One bacterium',[RI(11,99)/10,-RI(11,13)],[RI(11,99)/10,RI(7,10)],'grams']);
  let tot=mass[0]*10**mass[1]*cnt[0]*10**cnt[1];while(tot>=1&&tot<10){cnt[1]++;tot*=10}
  return{q:['Give each answer in standard form.',
   {t:`a) Work out $(${Sci(a,ea)}) \\times (${Sci(Fx(b),eb)})$ without a calculator.`,m:2},
   {t:`b) Work out $(${Sci(Fx(cmn),cen)}) \\div (${Sci(d,ed)})$ without a calculator.`,m:2},
   {t:`c) ${ctx} has a mass of $${Sci(Fx(mass[0]),mass[1])}$ ${u}. Work out the mass of $${Sci(Fx(cnt[0]),cnt[1])}$ of them, correct to 3 significant figures.`,m:2}],
  p:[['A','Multiplying',[`$${a}\\times ${Fx(b)} = ${Fx(a*b)}$ and $10^{${ea}}\\times 10^{${eb}} = 10^{${ea+eb}}$ M1`,`$${Fx(a*b)}\\times 10^{${ea+eb}} = ${Sci(Fx(pm),pe)}$ A1`]],
     ['B','Dividing',[`$${Fx(cmn)}\\div ${d} = ${Fx(cmn/d)}$ and $10^{${cen}}\\div 10^{${ed}} = 10^{${cen-ed}}$ M1`,`$${Sci(Fx(dq),dqe)}$ A1`]],
     ['C','In context',[`$${Sci(Fx(mass[0]),mass[1])}\\times ${Sci(Fx(cnt[0]),cnt[1])}$ M1`,`$= ${SciX(tot,3)}$ ${u} A1`]],
     ['X','Mistakes and misconceptions',['Multiplying the powers of 10 instead of adding them (or subtracting when dividing).','Leaving an answer like $42\\times 10^5$ instead of $4.2\\times 10^6$.','Subtracting a negative power wrongly: $10^{4}\\div 10^{-3} = 10^{7}$.']]]};
}}
