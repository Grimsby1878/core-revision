{id:'mkin3',name:'Kinematics 3',sub:'Closest approach of two ships',gen(){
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

  let Wx,Wy;do{Wx=RS(-5,5,1);Wy=RS(-5,5,1)}while(Wx===0||Wy===0);const ts=RS(1,4,1),k=Pick(1,-1),Dx=-ts*Wx-k*Wy,Dy=-ts*Wy+k*Wx,ax=RS(-5,5,1),ay=RS(-5,5,1),vAx=RS(-6,6,1),vAy=RS(-6,6,1),
   bx=ax+Dx,by=ay+Dy,vBx=vAx+Wx,vBy=vAy+Wy,J=(a,b)=>`${a}\\mathbf{i} ${b<0?'-':'+'} ${Math.abs(b)}\\mathbf{j}`,c2=Wx*Wx+Wy*Wy,c1=2*(Dx*Wx+Dy*Wy),c0=Dx*Dx+Dy*Dy,pm=(v,t)=>v===0?'':`${v<0?'-':'+'} ${Math.abs(v)===1&&t?'':Math.abs(v)}${t}`;
  return Tidy({q:['Two ships A and B move with constant velocities. Distances are in km and time $t$ is in hours after noon. $\\mathbf{i}$ is due east and $\\mathbf{j}$ is due north.',
   `At noon A is at $(${J(ax,ay)})$ and B is at $(${J(bx,by)})$. A has velocity $(${J(vAx,vAy)})$ km h$^{-1}$ and B has velocity $(${J(vBx,vBy)})$ km h$^{-1}$.`,
   {t:'a) Find the position vector of B relative to A at time $t$.',m:3},
   {t:'b) Show that the square of the distance between the ships is $AB^2 = ' + `${c2}t^2 ${pm(c1,'t')} ${pm(c0,'')}`.replace(/^ +/,'') + '$.',m:2},
   {t:'c) Find the time at which the ships are closest together, and the least distance between them.',m:4}],
  p:[['A','Relative position',[`$\\mathbf{r}_A = (${ax} ${pm(vAx,'t')})\\mathbf{i} + (${ay} ${pm(vAy,'t')})\\mathbf{j}$, $\\mathbf{r}_B = (${bx} ${pm(vBx,'t')})\\mathbf{i} + (${by} ${pm(vBy,'t')})\\mathbf{j}$ M1 A1`,`$\\overrightarrow{AB} = (${Dx} ${pm(Wx,'t')})\\mathbf{i} + (${Dy} ${pm(Wy,'t')})\\mathbf{j}$ A1`]],
     ['B','Distance squared',[`$AB^2 = (${Dx} ${pm(Wx,'t')})^2 + (${Dy} ${pm(Wy,'t')})^2$ M1`,`$= ${c2}t^2 ${pm(c1,'t')} ${pm(c0,'')}$ A1`]],
     ['C','Closest approach',[`$\\dfrac{d}{dt}(AB^2) = ${2*c2}t ${pm(c1,'')} = 0$ M1`,`$t = ${ts}$, so at ${ts}:00 pm A1`,`$AB^2 = ${c2*ts*ts+c1*ts+c0}$ M1`,`least distance $= ${Sig(Math.sqrt(c2*ts*ts+c1*ts+c0),3)}\\text{ km}$ A1`]],
     ['X','Mistakes and misconceptions',['Finding $\\mathbf{r}_A - \\mathbf{r}_B$ and then mixing signs later. Either is fine if used consistently.','Minimising the distance without squaring and getting stuck with a square root. Minimise $AB^2$ instead.','Giving the least value of $AB^2$ instead of $AB$.']]]});
}}
