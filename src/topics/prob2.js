{id:'prob2',name:'Probability 2',sub:'Two-way tables and independence',gen(){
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

  const [rows,cols,who]=Pick([['Year 12','Year 13'],['Bus','Car','Walk'],'students at a sixth form were asked how they travel to college'],[['Under 30','30 and over'],['Tea','Coffee','Neither'],'adults at a conference were asked what hot drink they prefer'],[['Junior','Senior'],['Football','Hockey','Rugby'],'members of a sports club were asked their main sport']);
  const pr=Pick([0.2,0.3,0.5],[0.25,0.35,0.4],[0.3,0.3,0.4],[0.15,0.45,0.4],[0.35,0.25,0.4]),R=[Pick(60,80,100),Pick(60,80,100,120)],t=R.map(r=>pr.map(p=>Math.round(r*p))),ind=Math.random()<0.5;
  if(!ind){const d=RS(3,8,1);t[0][0]+=d;t[0][1]-=d;t[1][0]-=d;t[1][1]+=d}
  const N=R[0]+R[1],C=[0,1,2].map(j=>t[0][j]+t[1][j]);
  return{q:[`Some ${who}. The results are shown in the table.`,TB(['',...cols,'Total'],[[rows[0],...t[0],R[0]],[rows[1],...t[1],R[1]],['Total',...C,N]]),
   'One person is chosen at random.',
   {t:`a) Find the probability that the person chose ${cols[2]}.`,m:1},
   {t:`b) Find $P(\\text{${rows[1]}} \\cap \\text{${cols[1]}})$.`,m:1},
   {t:`c) Given that the person is ${rows[0]}, find the probability that they chose ${cols[0]}.`,m:2},
   {t:`d) Given that the person did not choose ${cols[2]}, find the probability that they are ${rows[1]}.`,m:2},
   {t:`e) Determine whether the events "${rows[0]}" and "${cols[0]}" are independent. Show your working.`,m:2}],
  p:[['A','Single event',[`$\\dfrac{${C[2]}}{${N}} = ${Fq(C[2],N)}$ B1`]],
     ['B','Intersection',[`$\\dfrac{${t[1][1]}}{${N}}${gcd(t[1][1],N)===1?'':` = ${Fq(t[1][1],N)}`}$ B1`]],
     ['C','Conditional',[`$\\dfrac{${t[0][0]}}{${R[0]}}$ M1`,`$= ${Fq(t[0][0],R[0])}$ A1`]],
     ['D','Conditional',[`Not ${cols[2]}: $${C[0]+C[1]}$ people, of whom $${t[1][0]+t[1][1]}$ are ${rows[1]} M1`,`$${Fq(t[1][0]+t[1][1],C[0]+C[1])}$ A1`]],
     ['E','Independence',[`$P(\\text{${rows[0]}})\\times P(\\text{${cols[0]}}) = \\dfrac{${R[0]}}{${N}}\\times\\dfrac{${C[0]}}{${N}} = ${F(R[0]*C[0]/N/N,4)}$; $P(\\text{both}) = \\dfrac{${t[0][0]}}{${N}} = ${F(t[0][0]/N,4)}$ M1`,ind?'Equal, so the events are independent A1':'Not equal, so the events are not independent A1']],
     ['X','Mistakes and misconceptions',['Dividing by the grand total in a conditional probability.','Swapping $P(A \\mid B)$ and $P(B \\mid A)$.','Checking independence with rounded decimals that hide a small difference. Use fractions or 4 decimal places.']]]};
}}
