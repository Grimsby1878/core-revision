{id:'p_grav2',subj:'phys',name:'Gravitational Fields 2',sub:"Weighing a planet from its moon's orbit",gen(){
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

  let sys=Pick(['Jupiter','Io',4.22e8,1.77,6.99e7],['Jupiter','Europa',6.71e8,3.55,6.99e7],['Saturn','Titan',1.22e9,15.9,5.82e7],['Earth','the Moon',3.84e8,27.3,6.37e6],['Uranus','Titania',4.36e8,8.71,2.54e7],['an exoplanet','its moon',0,0,0]);
  if(!sys[2])sys=['an exoplanet','its moon',RS(1.5,6.0,0.1)*1e8,RS(2.0,20.0,0.5),RS(2,8,0.5)*1e7];
  const [pl,mo,r,Td,R]=sys,T=Td*86400,M=4*Math.PI**2*r**3/(GG*T*T),rho=M/(4/3*Math.PI*R**3),v=2*Math.PI*r/T;
  return{q:[`${mo[0].toUpperCase()+mo.slice(1)} orbits ${pl} in a circular orbit of radius ${Sci(r,3)} m with a period of ${Td} days. The radius of ${pl} is ${Sci(R,3)} m. (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`,
   {t:`a) Show that the mass M of the planet is given by M = 4π²r³/(GT²).`,m:2},
   {t:`b) Calculate the mass of ${pl}.`,m:2},
   {t:`c) Calculate the mean density of ${pl}.`,m:2},
   {t:`d) Calculate the orbital speed of ${mo}.`,m:1}],
  p:[['A','Show that',['Gravity provides the centripetal force: $\\dfrac{GMm}{r^2} = mr\\omega^2 = mr\\left(\\dfrac{2\\pi}{T}\\right)^2$ (1)','The mass of the moon cancels, giving $M = \\dfrac{4\\pi^2r^3}{GT^2}$ (1)']],
     ['B','Mass',[`$T = ${Td}\\times 24\\times 3600 = ${L(T,3)}\\text{ s}$ (1)`,`$M = \\dfrac{4\\pi^2\\times (${L(r,3)})^3}{6.67\\times 10^{-11}\\times (${L(T,3)})^2} = ${L(M,3)}\\text{ kg}$ (1)`]],
     ['C','Density',[`$V = \\tfrac43\\pi R^3 = ${L(4/3*Math.PI*R**3,3)}\\text{ m}^3$ (1)`,`$\\rho = \\dfrac{M}{V} = ${L(rho,3)}\\text{ kg m}^{-3}$ (1)`]],
     ['D','Orbital speed',[`$v = \\dfrac{2\\pi r}{T} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['X','Mistakes and misconceptions',['Leaving the period in days (or hours). Convert to seconds first.','Using the radius of the planet instead of the radius of the orbit in the orbit equation.','Thinking the mass of the moon matters. It cancels, which is why this method only finds the mass of the central body.','Forgetting to cube r or square T.']]]};
}}
