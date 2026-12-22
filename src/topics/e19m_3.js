{id:'e19m_3',name:'Forces (Edexcel 2019 P3 Q3)',sub:'Based on Edexcel June 2019 Paper 3 (Mechanics) Q3',gen(){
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

  let s,c,h,kA,kB,mu0,md,num,ok=false;
  while(!ok){[s,c,h]=Pick([5,12,13],[3,4,5],[7,24,25],[8,15,17]);kA=Pick(1,2,3);kB=Pick(2,3,4,5);[mu0,md]=Pick([2,3],[1,2],[1,3],[3,4],[1,4],[2,5]);num=kB*h*md-kA*s*md-kA*mu0*c;ok=num>0&&kB>kA*0+1}
  const den=(kA+kB)*h*md,Tn=kB*(den-num),Td=den,stays=mu0*c>=s*md,fn=x=>x===1?'':x;
  const d=`<line x1="20" y1="150" x2="290" y2="150"/><line x1="20" y1="150" x2="250" y2="${(150-230*s/c).toFixed(1)}"/>`;
  return{q:[`Two blocks, $A$ and $B$, of masses $${fn(kA)}m$ and $${fn(kB)}m$, are attached to the ends of a light inextensible string. $A$ is held at rest on a fixed rough plane inclined at $\\alpha$ to the horizontal, where $\\tan\\alpha = \\tfrac{${s}}{${c}}$. The string passes over a small smooth pulley $P$ at the top of the plane; the part $AP$ is parallel to a line of greatest slope and $B$ hangs freely below $P$. The coefficient of friction between $A$ and the plane is $\\tfrac{${mu0}}{${md}}$.`,
   'The blocks are released from rest and $A$ moves up the plane. The tension in the string just after release is $T$. The blocks are modelled as particles.',
   {t:`a) Show that $T = ${Fq(Tn,Td)}mg$.`,m:8},
   'After $B$ hits the ground, $A$ continues up the plane until it comes to rest before reaching $P$.',
   {t:'b) Determine whether $A$ will remain at rest, justifying your answer.',m:2},
   {t:'c) Suggest two refinements to the model that would make it more realistic.',m:2}],
  p:[['A','Tension',[`$\\sin\\alpha = ${Fq(s,h)}$, $\\cos\\alpha = ${Fq(c,h)}$ B1`,`$R = ${fn(kA)}mg\\times${Fq(c,h)}$, $F = ${Fq(mu0,md)}R = ${Fq(kA*mu0*c,md*h)}mg$ M1 A1`,`For $A$: $T - ${Fq(kA*s,h)}mg - ${Fq(kA*mu0*c,md*h)}mg = ${fn(kA)}ma$ M1 A1`,`For $B$: $${fn(kB)}mg - T = ${fn(kB)}ma$ M1`,`Add: $a = ${Fq(num,den)}g$ M1`,`$T = ${fn(kB)}mg - ${fn(kB)}m\\times${Fq(num,den)}g = ${Fq(Tn,Td)}mg$ * A1`]],
     ['B','Stay at rest?',[`Compare $\\mu = ${Fq(mu0,md)}$ with $\\tan\\alpha = ${Fq(s,c)}$ M1`,stays?`$\\mu \\ge \\tan\\alpha$: maximum friction $${Fq(kA*mu0*c,md*h)}mg \\ge ${Fq(kA*s,h)}mg$, so $A$ remains at rest A1`:`$\\mu < \\tan\\alpha$: maximum friction $${Fq(kA*mu0*c,md*h)}mg < ${Fq(kA*s,h)}mg$, so $A$ slides back down A1`]],
     ['C','Refinements',['Any two of: include the mass of the string; the string may stretch; the pulley is not smooth; the blocks have size (they may rotate); air resistance B1 B1']],
     ['X','Mistakes and misconceptions',['Making friction act up the plane when $A$ moves up it.','Using $T = '+kB+'mg$: $B$ is accelerating, so the tension is less than its weight.','Saying $A$ stays at rest just because it stopped: compare $\\mu$ with $\\tan\\alpha$.']]]};
}}
