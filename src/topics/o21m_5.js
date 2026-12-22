{id:'o21m_5',name:'Kinematics (Edexcel Oct 2021 P3 Q5)',sub:'Based on Edexcel October 2021 Paper 3 (Mechanics) Q5',gen(){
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

  const p=Pick(1,2,4),q=Pick(3,5,7),t1=Pick(2,3),S2=p*p*t1**4+q*q*t1*t1,sq=m=>{let n=m,o=1;for(let f=2;f*f<=n;f++)while(n%(f*f)===0){n/=f*f;o*=f}return n===1?`${o}`:`${o===1?'':o}\\sqrt{${n}}`},S=sq(S2),X6=2*p*t1**3-2*p,Y6=-3*q*t1*t1+3*q-6;let n=X6*X6+Y6*Y6,o=1;for(let f=2;f*f<=n;f++)while(n%(f*f)===0){n/=f*f;o*=f}const g6=gcd(o,6),num=o/g6,dn=6/g6,dist=n===1?(dn===1?`${num}`:`\\dfrac{${num}}{${dn}}`):(dn===1?`${num===1?'':num}\\sqrt{${n}}`:`\\dfrac{${num===1?'':num}\\sqrt{${n}}}{${dn}}`);
  const td=q/p;
  return{q:[`At time $t$ seconds, a particle $P$ has velocity $\\mathbf{v} = ${p===1?'':p}t^2\\mathbf{i} - ${q}t\\mathbf{j}$ m s⁻¹, $t > 0$.`,
   {t:'a) Find the acceleration of $P$ at time $t$.',m:2},
   {t:'b) Find the value of $t$ when $P$ is moving in the direction of $\\mathbf{i} - \\mathbf{j}$.',m:2},
   'The position vector of $P$ relative to a fixed origin $O$ is $\\mathbf{r}$ metres. When $t = 1$, $\\mathbf{r} = -\\mathbf{j}$.',
   {t:'c) Find an expression for $\\mathbf{r}$ in terms of $t$.',m:4},
   {t:`d) Find the exact distance of $P$ from $O$ when $P$ is moving with speed $${S}$ m s⁻¹.`,m:4}],
  p:[['A','Acceleration',[`$\\mathbf{a} = ${2*p}t\\mathbf{i} - ${q}\\mathbf{j}$ M1 A1`]],
     ['B','Direction i − j',[`$${p}t^2 = ${q}t$ M1`,`$t = ${Fq(q,p)}$ A1`]],
     ['C','Position',[`$\\mathbf{r} = ${Fq(p,3)}t^3\\mathbf{i} - ${Fq(q,2)}t^2\\mathbf{j} + \\mathbf{c}$ M1 A1`,`At $t = 1$: $${Fq(p,3)}\\mathbf{i} - ${Fq(q,2)}\\mathbf{j} + \\mathbf{c} = -\\mathbf{j}$ M1`,`$\\mathbf{r} = \\left(${Fq(p,3)}t^3 - ${Fq(p,3)}\\right)\\mathbf{i} + \\left(${Fq(q-2,2)} - ${Fq(q,2)}t^2\\right)\\mathbf{j}$ A1`]],
     ['D','Distance',[`$(${p}t^2)^2 + (${q}t)^2 = ${S2}$, a quadratic in $t^2$, gives $t = ${t1}$ M1 A1`,`$\\mathbf{r} = ${Fq(X6,6)}\\mathbf{i} ${Y6<0?'-':'+'} ${Fq(Math.abs(Y6),6)}\\mathbf{j}$ M1`,`Distance $= ${dist}$ m A1`]],
     ['X','Mistakes and misconceptions',['Forgetting the constant of integration.','Setting the components equal instead of equal and opposite for $\\mathbf{i} - \\mathbf{j}$.','Giving a decimal when the exact distance is asked for.']]]};
}}
