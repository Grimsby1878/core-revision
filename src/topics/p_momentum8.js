{id:'p_momentum8',subj:'phys',name:'Momentum 8 (2D)',sub:'Firework shell explodes into three pieces',gen(){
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

  let M,m1,m2,m3;do{M=RS(0.6,1.5,0.1);m1=RS(0.1,0.3,0.05);m2=RS(0.1,0.3,0.05);m3=RDv(M-m1-m2,2)}while(m3<0.15);
  const v1=RS(20,60,5),v2=RS(20,60,5),p1=m1*v1,p2=m2*v2,p3=Math.hypot(p1,p2),v3=p3/m3,ang=Math.atan2(p2,p1)*180/Math.PI,KE=0.5*m1*v1*v1+0.5*m2*v2*v2+0.5*m3*v3*v3;
  return{q:[`A firework shell of mass ${F(M,1)} kg is momentarily at rest at the top of its flight when it explodes into three pieces that move horizontally. A ${F(m1,2)} kg piece moves due east at ${v1} m s⁻¹ and a ${F(m2,2)} kg piece moves due north at ${v2} m s⁻¹.`,
   {t:'a) Explain why the total momentum of the pieces just after the explosion is zero.',m:1},
   {t:'b) Calculate the magnitude of the momentum of the third piece.',m:3},
   {t:'c) Calculate the speed of the third piece and the direction it moves in.',m:3},
   {t:'d) Calculate the total kinetic energy produced in the explosion.',m:2}],
  p:[['A','Total momentum zero',['The shell was at rest, so its momentum was zero, and momentum is conserved because the explosion forces are internal (1)']],
     ['B','Third piece momentum',[`East piece: $p = ${F(m1,2)}\\times ${v1} = ${L(p1,3)}\\text{ kg m s}^{-1}$; north piece: $p = ${F(m2,2)}\\times ${v2} = ${L(p2,3)}\\text{ kg m s}^{-1}$ (1)`,'The third momentum must cancel their resultant (1)',`$p_3 = \\sqrt{${L(p1,3)}^2 + ${L(p2,3)}^2} = ${L(p3,3)}\\text{ kg m s}^{-1}$ (1)`]],
     ['C','Speed and direction',[`Mass of third piece $= ${F(M,1)} - ${F(m1,2)} - ${F(m2,2)} = ${F(m3,2)}\\text{ kg}$, so $v = \\dfrac{${L(p3,3)}}{${F(m3,2)}} = ${L(v3,3)}\\text{ m s}^{-1}$ (1)`,`$\\tan\\theta = \\dfrac{${L(p2,3)}}{${L(p1,3)}}$, so $\\theta = ${F(ang,1)}°$ (1)`,`Direction: ${F(ang,1)}° south of west (bearing ${F(270-ang,0)}°) (1)`]],
     ['D','Kinetic energy',['$E_k = \\tfrac12mv^2$ for each piece, added (1)',`$E_k = ${L(0.5*m1*v1*v1,3)} + ${L(0.5*m2*v2*v2,3)} + ${L(0.5*m3*v3*v3,3)} = ${L(KE,3)}\\text{ J}$ (1)`]],
     ['X','Mistakes and misconceptions',['Adding the momenta as numbers instead of as vectors (use Pythagoras for perpendicular momenta).','Giving the direction of the resultant of the first two pieces instead of the opposite direction.','Thinking kinetic energy is conserved in an explosion. Chemical energy is transferred to kinetic energy, so it increases.','Using the speeds instead of the momenta to find the angle (only works if the masses are equal).']]]};
}}
