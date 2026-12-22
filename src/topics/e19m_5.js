{id:'e19m_5',name:'Projectiles (Edexcel 2019 P3 Q5)',sub:'Based on Edexcel June 2019 Paper 3 (Mechanics) Q5',gen(){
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

  const G=9.8;let vp,al,t,Dd,vx,vy,ux,uy,ok=false;
  while(!ok){vp=Pick(15,20,25);al=Pick(30,40,45,50,60);t=Pick(1.5,2,2.5);Dd=Pick(40,50,60,70,80);const r=al*Math.PI/180;vx=vp*Math.cos(r);vy=vp*Math.sin(r)-G*t;ux=Dd/t-vx;uy=vp*Math.sin(r);ok=ux>2&&vp*Math.sin(r)*t-4.9*t*t>0}
  const sp=Math.hypot(vx,vy),dir=Math.atan2(Math.abs(vy),vx)*180/Math.PI,th=Math.atan2(uy,ux)*180/Math.PI,u=Math.hypot(ux,uy);
  const d=`<line x1="20" y1="110" x2="320" y2="110"/><line x1="40" y1="110" x2="80" y2="${(110-40*Math.tan(al*Math.PI/180)).toFixed(1)}"/><line x1="290" y1="110" x2="255" y2="70"/>`+TX(38,124,'A',1)+TX(292,124,'B',1)+TX(165,124,Dd+' m')+TX(90,60,'P, '+vp+' m s⁻¹')+TX(245,60,'Q, u m s⁻¹')+TX(70,104,al+'°')+TX(272,100,'θ',1);
  return{q:[`Points $A$ and $B$ lie ${Dd} m apart on horizontal ground. At time $t = 0$ two small balls, $P$ and $Q$, are projected in the vertical plane containing $AB$. $P$ is projected from $A$ with speed ${vp} m s⁻¹ at ${al}° to $AB$. $Q$ is projected from $B$ with speed $u$ m s⁻¹ at angle $\\theta$ to $BA$. At time $t = ${t}$ seconds, $P$ and $Q$ collide. Until then, the balls move freely under gravity.`,SV(340,130,d),
   {t:'a) Find the velocity of $P$ just before it collides with $Q$.',m:6},
   {t:'b) Find (i) the size of angle $\\theta$, (ii) the value of $u$.',m:6},
   {t:'c) State one limitation of the model, other than air resistance, that could affect your answers.',m:1}],
  p:[['A','Velocity of P',[`Horizontal: $${vp}\\cos ${al}° = ${F(vx,2)}$ m s⁻¹ B1`,`Vertical: $${vp}\\sin ${al}° - 9.8\\times${t} = ${F(vy,2)}$ m s⁻¹ M1 A1`,`Speed $= \\sqrt{${F(vx,2)}^2 + (${F(vy,2)})^2} = ${Sig(sp,3)}$ m s⁻¹ M1 A1`,`Direction ${F(dir,1)}° ${vy<0?'below':'above'} the horizontal A1`]],
     ['B','θ and u',[`Same height at $t = ${t}$, so the vertical components are equal: $u\\sin\\theta = ${vp}\\sin ${al}° = ${F(uy,2)}$ M1 A1`,`Horizontal distances add to ${Dd}: $${t}(${F(vx,2)}) + ${t}u\\cos\\theta = ${Dd}$, so $u\\cos\\theta = ${F(ux,2)}$ M1 A1`,`(i) $\\tan\\theta = \\dfrac{${F(uy,2)}}{${F(ux,2)}}$, $\\theta = ${F(th,1)}°$ A1`,`(ii) $u = ${Sig(u,3)}$ A1`]],
     ['C','Limitation',['For example: the balls have size, so they collide slightly earlier; $g$ is not exactly 9.8; spin B1']],
     ['X','Mistakes and misconceptions',['Giving only the speed when a velocity (speed and direction) is asked for.','Forgetting that both balls are at the same height when they collide.','Using the same horizontal velocity for both balls.']]]};
}}
