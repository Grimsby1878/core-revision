{id:'e22m_4',name:'Moments (Edexcel 2022 P3 Q4)',sub:'Based on Edexcel June 2022 Paper 3 (Mechanics) Q4',gen(){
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

  let k,cn,ct,st,h,ok=false;while(!ok){k=Pick(1,2,3);cn=Pick(1,2,3);[ct,st,h]=Pick([3,4,5],[4,3,5],[5,12,13],[12,5,13],[8,15,17]);ok=(1+k)*4*h*h-(2+k*cn)*ct*ct>0}
  const Tn=(2+k*cn)*ct,Td=4*h,Rn=(1+k)*4*h*h-(2+k*cn)*ct*ct,Rd=4*h*h,Fn=(2+k*cn)*ct*st,mn2=Fn,md2=Rn,cc=cn===2?'a':`${Fq(cn,2)}a`,kM=k===1?'M':`${k}M`;
  const co=x=>x==='1'?'':x,ax=40,ay=160,RL=180,bx=ax+RL*ct/h,by=ay-RL*st/h,cx=ax+RL*cn/4*ct/h,cy=ay-RL*cn/4*st/h,ux=-st/h,uy=-ct/h;
  const d=`<line x1="10" y1="${ay}" x2="${Math.round(bx+40)}" y2="${ay}"/><line x1="${ax}" y1="${ay}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}" stroke-width="4"/><line x1="${bx.toFixed(1)}" y1="${by.toFixed(1)}" x2="${(bx+50*ux).toFixed(1)}" y2="${(by+50*uy).toFixed(1)}"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="5" fill="currentColor"/>`+TX(ax-8,ay+12,'A',1)+TX((bx+10).toFixed(1),(by+4).toFixed(1),'B',1)+TX((cx+12).toFixed(1),(cy+8).toFixed(1),'C',1)+TX(ax+36,ay-8,'θ',1);
  return{q:[`A uniform rod $AB$ has mass $M$ and length $2a$. A particle of mass $${kM}$ is attached at $C$, where $AC = ${cc}$. The rod rests with $A$ on rough horizontal ground, held at an angle $\\theta$ to the ground by a light string attached at $B$. The string is perpendicular to the rod.`,SV(Math.round(Math.max(bx+50,250)),ay+20,d),
   {t:'a) Explain why the friction on the rod at $A$ acts horizontally to the right on the diagram.',m:1},
   {t:`b) Show that the tension is $T = ${co(Fq(2+k*cn,4))}Mg\\cos\\theta$.`,m:3},
   `Given that $\\cos\\theta = \\tfrac{${ct}}{${h}}$,`,
   {t:`c) show that the vertical force exerted by the ground on the rod at $A$ is $${Fq(Rn,Rd)}Mg$.`,m:3},
   'The rod is in limiting equilibrium.',
   {t:'d) Find the coefficient of friction $\\mu$.',m:4}],
  p:[['A','Friction direction',['The tension has a horizontal component away from the right (towards the left), so friction must act to the right to balance it B1']],
     ['B','Moments about A',[`$T\\times 2a = Mg\\times a\\cos\\theta + ${kM}g\\times ${cc}\\cos\\theta$ M1 A1`,`$T = ${co(Fq(2+k*cn,4))}Mg\\cos\\theta$ * A1`]],
     ['C','Vertical force',[`$R + T\\cos\\theta = ${1+k}Mg$ M1`,`$R = ${1+k}Mg - ${co(Fq(2+k*cn,4))}Mg\\times${Fq(ct*ct,h*h)}$ A1`,`$R = ${Fq(Rn,Rd)}Mg$ * A1`]],
     ['D','Coefficient of friction',[`$F = T\\sin\\theta = ${Fq(Fn,Rd)}Mg$ M1 A1`,`$\\mu = \\dfrac{F}{R} = ${Fq(mn2,md2)}$ M1 A1`]],
     ['X','Mistakes and misconceptions',['Taking the tension as vertical: it is perpendicular to the rod.','Forgetting the weight of the attached particle.','Using $\\sin\\theta$ where $\\cos\\theta$ gives the perpendicular distance.']]]};
}}
