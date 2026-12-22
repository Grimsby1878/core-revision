{id:'p_x19_1_14',subj:'phys',name:'Momentum in 2D (Edexcel 2019 P1 Q14)',sub:'Based on Edexcel June 2019 Paper 1 Q14',gen(){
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

  let mA,mB,vB,a,b,vA,u,ke1,ke2,n=0;
  do{mA=RS(6.5,7.5,0.1);mB=RS(3.2,3.9,0.1);vB=RS(1.2,1.6,0.1);a=RS(50,65,1);b=RS(20,35,1);
   const r=Math.PI/180;vA=mB*vB*Math.sin(a*r)/(mA*Math.sin(b*r));vA=+vA.toFixed(2);u=(mB*vB*Math.cos(a*r)+mA*vA*Math.cos(b*r))/mA;
   ke1=0.5*mA*u*u/1000;ke2=(0.5*mA*vA*vA+0.5*mB*vB*vB)/1000;n++}while((ke2/ke1>0.92||vA<0.5)&&n<200);
  return{q:['A student slides a coin across a horizontal table. It slows to rest after a distance $s$.',
   {t:'a) She reads that the friction force on an object is proportional to its mass. She suggests the initial speed $u$ is proportional to $\\sqrt{s}$ and does not depend on the mass of the coin. Discuss whether this is valid.',m:4},
   `A coin A (mass ${F(mA,1)} g) hits a stationary coin B (mass ${F(mB,1)} g). After the collision B moves at ${F(vB,1)} m s⁻¹ at ${a}° to A's original direction, and A moves at ${F(vA,2)} m s⁻¹ at ${b}° on the other side of that direction.`,
   {t:'b) Show that the speed of A just before the collision was about '+F(u,1)+' m s⁻¹.',m:4},
   {t:'c) Show that the collision was inelastic.',m:2}],
  p:[['A','Validity',['Friction is proportional to mass, so the deceleration $a = F/m$ is the same for any coin (1)','$v^2 = u^2 + 2as$ with $v = 0$ gives $u^2 = 2|a|s$ (1)','So $u \\propto \\sqrt{s}$ and is independent of mass (1)','Valid only if both coins and the surface give the same constant friction per unit mass (same surface, no air resistance) (1)']],
     ['B','Initial speed',['Momentum is conserved along the original direction (1)',`$${F(mA,1)}u = ${F(mB,1)}\\times${F(vB,1)}\\cos${a}° + ${F(mA,1)}\\times${F(vA,2)}\\cos${b}°$ (1)(1)`,`$u = ${F(u,2)}$ m s⁻¹ (1)`]],
     ['C','Inelastic',[`KE before $= \\tfrac12\\times${L(mA/1000,2)}\\times${F(u,2)}^2 = ${L(ke1,2)}$ J (1)`,`KE after $= ${L(ke2,2)}$ J, which is less, so kinetic energy is not conserved and the collision is inelastic (1)`]],
     ['X','Mistakes and misconceptions',['Adding the speeds after the collision without resolving them.','Forgetting to convert grams to kilograms for kinetic energy.','Thinking momentum is lost in an inelastic collision (it is kinetic energy that is lost).']]]};
}}
