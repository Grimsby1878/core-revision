{id:'o21s_4',name:'Probability (Edexcel Oct 2021 P3 Q4)',sub:'Based on Edexcel October 2021 Paper 3 (Statistics) Q4',gen(){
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

  let g1,ge,e1,s1,PG,q,r,t,kn,kd,ok=false;const r2=x=>Math.round(x*100)/100;
  while(!ok){g1=RS(0.05,0.12,0.01);ge=RS(0.03,0.08,0.01);e1=RS(0.05,0.12,0.01);s1=RS(0.25,0.4,0.01);PG=RS(0.2,0.32,0.01);q=r2(PG-g1-ge);[kn,kd]=Pick([5,12],[1,3],[2,5],[3,8],[1,4]);r=r2(kn*(ge+e1)/(kd-kn));t=r2(1-g1-ge-e1-q-r-s1);ok=q>0.02&&t>0.05&&Math.abs(kn*(ge+e1)/(kd-kn)-r)<1e-9}
  const SnE=r2(q+s1),ind=Math.abs(q-SnE*PG)<1e-9,[ga,ea,sa]=Pick(['green issues','equality','sports'],['music','film','gaming'],['science','history','fashion']);
  const d=`<rect x="10" y="10" width="340" height="200"/><ellipse cx="130" cy="80" rx="85" ry="50"/><ellipse cx="220" cy="80" rx="85" ry="50"/><ellipse cx="175" cy="140" rx="90" ry="50"/>`+TX(60,30,'G',1)+TX(290,30,'E',1)+TX(250,195,'S',1)+TX(95,65,g1)+TX(175,55,ge)+TX(255,65,e1)+TX(175,100,'p',1)+TX(130,115,'q',1)+TX(220,115,'r',1)+TX(175,160,s1)+TX(310,150,'t',1);
  return{q:[`A college produces three magazines, about ${ga}, ${ea} and ${sa}. A student is chosen at random. $G$, $E$ and $S$ are the events that the student reads the ${ga}, ${ea} and ${sa} magazines. The Venn diagram, where $p$, $q$, $r$ and $t$ are probabilities, shows the probabilities.`,SV(360,220,d),
   {t:'a) Find the proportion of students who read exactly one of these magazines.',m:1},
   `No students read all three magazines and $P(G) = ${PG}$.`,
   {t:'b) Find (i) the value of $p$, (ii) the value of $q$.',m:2},
   `Given that $P(S \\mid E) = \\tfrac{${kn}}{${kd}}$,`,
   {t:'c) find (i) the value of $r$, (ii) the value of $t$.',m:4},
   {t:'d) Determine whether the events $(S \\cap E\')$ and $G$ are independent.',m:3}],
  p:[['A','Exactly one',[`$${g1} + ${e1} + ${s1} = ${r2(g1+e1+s1)}$ B1`]],
     ['B','p and q',['(i) $p = 0$ B1',`(ii) $q = ${PG} - ${g1} - ${ge} = ${q}$ B1`]],
     ['C','r and t',[`$\\dfrac{r}{${ge} + ${e1} + r} = \\dfrac{${kn}}{${kd}}$ M1`,`$${kd}r = ${kn}(${r2(ge+e1)} + r)$, so $r = ${r}$ A1`,`$t = 1 - (${g1} + ${ge} + ${e1} + ${q} + ${r} + ${s1})$ M1`,`$t = ${t}$ A1`]],
     ['D','Independence',[`$P(S \\cap E') = ${q} + ${s1} = ${SnE}$ and $P((S \\cap E') \\cap G) = q = ${q}$ M1`,`$P(S \\cap E') \\times P(G) = ${SnE}\\times ${PG} = ${F(SnE*PG,4)}$ M1`,ind?'These are equal, so the events are independent A1':`$${q} \\ne ${F(SnE*PG,4)}$, so the events are not independent A1`]],
     ['X','Mistakes and misconceptions',['Including overlap regions when counting "exactly one".','Using $P(S)$ instead of $P(E)$ as the denominator of $P(S \\mid E)$.','Checking independence by seeing whether the events overlap.']]]};
}}
