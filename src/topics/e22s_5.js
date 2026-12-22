{id:'e22s_5',name:'Probability (Edexcel 2022 P3 Q5)',sub:'Based on Edexcel June 2022 Paper 3 (Statistics) Q5',gen(){
  const RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);let E=Ex(x);if(Math.abs(RDv(x,sf-1-E))>=10**(E+1))E++;const dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const L=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000){let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1).replace(mn,'-')+'\\times 10^{'+E+'}'}return Sig(x,sf).replace(mn,'-')};
  const P=(x,s)=>+(+x).toPrecision(s);
  const RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const KC=8.99e9,QE=1.60e-19,ME=9.11e-31,MP=1.67e-27,GG=6.67e-11,g=9.81;
  const TB=(head,rows)=>({html:'<table style="border-collapse:collapse;margin:6px 0;font-size:15px">'+'<tr>'+head.map(h=>'<th style="border:1px solid currentColor;padding:4px 10px">'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td style="border:1px solid currentColor;padding:4px 10px;text-align:center">'+c+'</td>').join('')+'</tr>').join('')+'</table>'});
  const Phi=z=>{const t=1/(1+0.2316419*Math.abs(z)),d=0.3989422804014327*Math.exp(-z*z/2),q=d*t*(0.319381530+t*(-0.356563782+t*(1.781477937+t*(-1.821255978+t*1.330274429))));return z>=0?1-q:q};
  const invN=p=>{let lo=-9,hi=9;for(let j=0;j<70;j++){const m=(lo+hi)/2;if(Phi(m)<p)lo=m;else hi=m}return (lo+hi)/2};
  const lnC=(n,r)=>{let s=0;for(let i=1;i<=r;i++)s+=Math.log(n-r+i)-Math.log(i);return s};
  const binP=(n,p,x)=>x<0||x>n?0:Math.exp(lnC(n,x)+x*Math.log(p)+(n-x)*Math.log(1-p)),binC=(n,p,x)=>{let s=0;for(let i=0;i<=x;i++)s+=binP(n,p,i);return Math.min(1,s)};
  const rcrit=(n,al)=>{const k=(n-4)/2,f=r=>Math.pow(Math.max(0,1-r*r),k),I=(a,b)=>{const N=2000,h=(b-a)/N;let s=f(a)+f(b);for(let i=1;i<N;i++)s+=(i%2?4:2)*f(a+i*h);return s*h/3},tot=I(0,1);let lo=0,hi=1;for(let j=0;j<40;j++){const m=(lo+hi)/2;if(I(m,1)/tot>2*al)lo=m;else hi=m}return (lo+hi)/2};
  const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),Fq=(n,d)=>{const k=gcd(n,d);return d/k===1?String(n/k):`\\dfrac{${n/k}}{${d/k}}`};
  const D4=x=>F(x,4),Lm=s=>String(s).split(mn).join('-');
  const SV=(w,h,body)=>({html:`<svg viewBox="0 0 ${w} ${h}" style="width:${w}px;max-width:100%;display:block;margin:6px 0" fill="none" stroke="currentColor" stroke-width="1.6" font-family="inherit" font-size="16">${body}</svg>`});
  const TX=(x,y,s,o)=>`<text x="${x}" y="${y}" fill="currentColor" stroke="none" text-anchor="middle" dominant-baseline="middle"${o?' font-style="italic"':''}>${s}</text>`;
  const venn2=(la,lb,v)=>SV(400,220,`<rect x="10" y="10" width="380" height="200"/><circle cx="150" cy="112" r="82"/><circle cx="245" cy="112" r="82"/>${TX(70,30,la,1)}${TX(325,30,lb,1)}${TX(110,112,v[0])}${TX(197,112,v[1])}${TX(285,112,v[2])}${TX(360,190,v[3])}`);
  const venn3=(la,lb,lc,v)=>SV(400,290,`<rect x="10" y="10" width="380" height="270"/><circle cx="150" cy="110" r="78"/><circle cx="245" cy="110" r="78"/><circle cx="197" cy="185" r="78"/>${TX(70,30,la,1)}${TX(325,30,lb,1)}${TX(300,262,lc,1)}${TX(118,90,v[0])}${TX(277,90,v[1])}${TX(197,225,v[2])}${TX(197,80,v[3])}${TX(150,160,v[4])}${TX(245,160,v[5])}${TX(197,135,v[6])}${TX(360,262,v[7])}`);
  const Tidy=o=>{const f=x=>typeof x==='string'?x.replace(/(^|[^\d.])1(\\mathbf|t\b)/g,'$1$2'):Array.isArray(x)?x.map(f):x&&typeof x==='object'?Object.fromEntries(Object.entries(x).map(([k,v])=>[k,f(v)])):x;return f(o)};

  const pa=RS(500,800,5),pb=RS(250,450,5),sa=RS(200,320,5),sb=RS(60,140,5),ea=RS(200,320,5),eb=RS(50,120,5),N=pa+pb+sa+sb+ea+eb,hp=Pick(0.6,0.65,0.7),hs=Pick(0.3,0.4,0.45),he=Pick(0.05,0.1);
  const H=hp*(pa+pb)+hs*(sa+sb)+he*(ea+eb),HorR=pa+sa+ea+hp*pb+hs*sb+he*eb;
  return{q:[`A company has ${N} employees, classified as professional, skilled or elementary, living in area A or area B.`,TB(['','A','B'],[['Professional',pa,pb],['Skilled',sa,sb],['Elementary',ea,eb]]),
   'An employee is chosen at random. Find the probability that the employee',
   {t:'a) is skilled,',m:1},{t:'b) lives in area B and is not a professional.',m:1},
   `In both areas, ${Math.round(hp*100)}% of professional, ${Math.round(hs*100)}% of skilled and ${Math.round(he*100)}% of elementary employees work from home. $F$ is the event that the employee is a professional, $H$ that they work from home and $R$ that they live in area A.`,
   {t:'c) Find $P(R\' \\cap F)$.',m:1},
   {t:'d) Find $P([H \\cup R]\')$.',m:2},
   {t:'e) Find $P(F \\mid H)$.',m:3}],
  p:[['A','Skilled',[`$\\dfrac{${sa+sb}}{${N}} = ${F((sa+sb)/N,4)}$ B1`]],
     ['B','Area B, not professional',[`$\\dfrac{${sb} + ${eb}}{${N}} = ${F((sb+eb)/N,4)}$ B1`]],
     ['C','P(R′ ∩ F)',[`Professional in area B: $\\dfrac{${pb}}{${N}} = ${F(pb/N,4)}$ B1`]],
     ['D','Neither H nor R',[`Area B and not at home: $${pb}\\times${1-hp} + ${sb}\\times${Sig(1-hs,2)} + ${eb}\\times${Sig(1-he,2)} = ${Sig(N-HorR,4)}$ M1`,`$P([H \\cup R]') = \\dfrac{${Sig(N-HorR,4)}}{${N}} = ${F((N-HorR)/N,4)}$ A1`]],
     ['E','Conditional',[`Number working from home: $${hp}\\times${pa+pb} + ${hs}\\times${sa+sb} + ${he}\\times${ea+eb} = ${Sig(H,5)}$ M1`,`$P(F \\cap H) = \\dfrac{${Sig(hp*(pa+pb),5)}}{${N}}$ M1`,`$P(F \\mid H) = \\dfrac{${Sig(hp*(pa+pb),5)}}{${Sig(H,5)}} = ${F(hp*(pa+pb)/H,4)}$ A1`]],
     ['X','Mistakes and misconceptions',['Dividing by the wrong total for a conditional probability.','Thinking $[H \\cup R]\'$ means "not H or not R": it means neither.','Applying the percentage to the whole company instead of to each group.']]]};
}}
