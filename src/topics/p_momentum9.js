{id:'p_momentum9',subj:'phys',name:'Momentum 9 (2D)',sub:'Two cars collide at a junction and move off together',gen(){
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

  const mA=RS(900,1500,50),mB=RS(900,2000,50),vA=RS(8,20,1),vB=RS(8,20,1),px=mA*vA,py=mB*vB,p=Math.hypot(px,py),V=p/(mA+mB),ang=Math.atan2(py,px)*180/Math.PI,K0=0.5*mA*vA*vA+0.5*mB*vB*vB,K1=0.5*(mA+mB)*V*V;
  return{q:[`Car A (mass ${mA} kg) travels due east at ${vA} m s⁻¹. Car B (mass ${mB} kg) travels due north at ${vB} m s⁻¹. They collide at a junction and lock together.`,
   {t:'a) Calculate the speed of the wreckage just after the collision.',m:3},
   {t:'b) Calculate the direction in which the wreckage moves.',m:2},
   {t:'c) Calculate the percentage of the kinetic energy that is lost in the collision.',m:3},
   {t:'d) Explain how momentum can be conserved when kinetic energy is not.',m:1}],
  p:[['A','Speed',[`East: $p_x = ${mA}\\times ${vA} = ${L(px,3)}$; north: $p_y = ${mB}\\times ${vB} = ${L(py,3)}\\text{ kg m s}^{-1}$ (1)`,`$p = \\sqrt{p_x^2 + p_y^2} = ${L(p,3)}\\text{ kg m s}^{-1}$ (1)`,`$v = \\dfrac{${L(p,3)}}{${mA+mB}} = ${L(V,3)}\\text{ m s}^{-1}$ (1)`]],
     ['B','Direction',[`$\\tan\\theta = \\dfrac{p_y}{p_x} = \\dfrac{${L(py,3)}}{${L(px,3)}}$ (1)`,`$\\theta = ${F(ang,1)}°$ north of east (1)`]],
     ['C','Kinetic energy lost',[`Before: $${L(K0,3)}\\text{ J}$ (1)`,`After: $\\tfrac12\\times ${mA+mB}\\times ${L(V,3)}^2 = ${L(K1,3)}\\text{ J}$ (1)`,`Lost: $\\dfrac{${L(K0-K1,3)}}{${L(K0,3)}}\\times 100 = ${F((K0-K1)/K0*100,0)}\\%$ (1)`]],
     ['D','Momentum and energy',['Momentum is always conserved when no external force acts; kinetic energy is transferred to other stores (heat, sound, deformation) in an inelastic collision (1)']],
     ['X','Mistakes and misconceptions',['Adding the two momenta as numbers (they are at right angles).','Finding the angle from the speeds instead of the momenta.','Dividing by one car\'s mass instead of the total mass of the wreckage.','"Energy is lost." The total energy is conserved; it is the kinetic energy that decreases.']]]};
}}
