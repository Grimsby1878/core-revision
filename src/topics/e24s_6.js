{id:'e24s_6',name:'Probability (Edexcel 2024 P3 Q6)',sub:'Based on Edexcel June 2024 Paper 3 (Statistics) Q6',gen(){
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

  let PB,PC,BC,ab,pp,dd,co,q,rr,k,Rm,ok=false;const r2=x=>Math.round(x*100)/100;
  for(let t=0;t<5000&&!ok;t++){PC=Pick(0.4,0.5,0.6);PB=Pick(0.3,0.4,0.5,0.6,0.7);BC=r2(PB*PC);ab=RS(0.03,0.10,0.01);pp=r2(PB-ab-BC);dd=RS(0.04,0.12,0.01);co=r2(PC-BC-dd);Rm=r2(1-ab-pp-BC-dd-co);if(pp<=0.02||co<=0.05||Rm<0.1)continue;k=Pick(0.5,0.4,0.6,0.8);const pa=1-(pp+BC)/k;q=r2(pa-ab);rr=r2(Rm-q);ok=Math.abs(pa-r2(pa))<1e-9&&q>0.02&&rr>0.02}
  const d=`<rect x="10" y="10" width="380" height="200"/><circle cx="110" cy="105" r="80"/><circle cx="210" cy="105" r="80"/><circle cx="305" cy="105" r="75"/><circle cx="325" cy="130" r="24"/>`+TX(110,18,'A',1)+TX(210,18,'B',1)+TX(305,22,'C',1)+TX(325,100,'D',1)+TX(80,105,'q',1)+TX(160,105,ab)+TX(220,95,'p',1)+TX(265,105,BC)+TX(325,132,dd)+TX(300,172,co)+TX(40,190,'r',1);
  return{q:['The Venn diagram, where $p$, $q$ and $r$ are probabilities, shows the events $A$, $B$, $C$ and $D$.',SV(400,220,d),
   {t:'a) State a pair of mutually exclusive events from $A$, $B$, $C$ and $D$.',m:1},
   'The events $B$ and $C$ are independent.',
   {t:'b) Find the value of $p$.',m:2},
   {t:'c) Find the greatest possible value of $P(A \\mid B\')$.',m:3},
   `Given that $P(B \\mid A') = ${k}$,`,
   {t:'d) find the value of $q$ and the value of $r$.',m:3},
   {t:'e) Find $P([A \\cup B]\' \\cap C)$.',m:1},
   {t:'f) Use set notation to write an expression for the event with probability $p$.',m:1}],
  p:[['A','Mutually exclusive',[`For example $A$ and $C$ (also $A$ and $D$, or $B$ and $D$) B1`]],
     ['B','Independence',[`$P(C) = ${BC} + ${co} + ${dd} = ${PC}$, so $P(B) \\times ${PC} = ${BC}$ M1`,`$P(B) = ${PB}$, so $p = ${PB} - ${ab} - ${BC} = ${pp}$ A1`]],
     ['C','Greatest value',[`$P(A \\cap B') = q$ and $P(B') = ${r2(1-PB)}$ M1`,`$q + r = 1 - ${r2(1-Rm)} = ${Rm}$, so the greatest $q$ is ${Rm} (when $r = 0$) M1`,`$P(A \\mid B') = \\dfrac{${Rm}}{${r2(1-PB)}} = ${F(Rm/(1-PB),3)}$ A1`]],
     ['D','Find q and r',[`$\\dfrac{P(B \\cap A')}{P(A')} = \\dfrac{${pp} + ${BC}}{P(A')} = ${k}$ M1`,`$P(A') = ${r2((pp+BC)/k)}$, so $P(A) = ${r2(1-(pp+BC)/k)}$ and $q = ${q}$ A1`,`$r = ${Rm} - ${q} = ${rr}$ A1`]],
     ['E','Probability',[`$${co} + ${dd} = ${r2(co+dd)}$ B1`]],
     ['F','Set notation',[`$A' \\cap B \\cap C'$ (or $B \\cap [A \\cup C]'$) B1`]],
     ['X','Mistakes and misconceptions',['Thinking independent means mutually exclusive: independent events can overlap.','Using $P(B \\cap C) = P(B) + P(C)$.','Dividing by $P(B)$ instead of $P(A\')$ for $P(B \\mid A\')$.','Forgetting that $D$ is inside $C$, so $D$ counts towards $P(C)$.']]]};
}}
