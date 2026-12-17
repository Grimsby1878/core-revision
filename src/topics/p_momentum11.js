{id:'p_momentum11',subj:'phys',name:'Momentum 11 (2D)',sub:'Ball bounces off a wall at an angle: change in momentum',gen(){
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

  const m=RS(0.05,0.60,0.05),u=RS(5,20,1),th=Pick(30,35,40,45,50,55,60),k=RS(0.5,0.9,0.1),dt=RS(5,30,5)*1e-3,s=Math.PI/180;
  const up=u*Math.sin(th*s),ua=u*Math.cos(th*s),wp=k*up,v=Math.hypot(ua,wp),ph=Math.atan2(wp,ua)/s,dp=m*(up+wp),Fo=dp/dt;
  return{q:[`A ball of mass ${F(m,2)} kg hits a smooth vertical wall at ${u} m s⁻¹, travelling at ${th}° to the wall. The wall exerts no force along its surface. The component of the velocity at right angles to the wall is reduced to ${F(k*100,0)}% of its value by the bounce. The ball is in contact with the wall for ${Sig(dt*1000,2)} ms.`,
   {t:'a) Calculate the components of the velocity parallel and perpendicular to the wall before the impact.',m:2},
   {t:'b) Calculate the speed of the ball after the bounce and the angle its path makes with the wall.',m:3},
   {t:'c) Calculate the change in momentum of the ball.',m:2},
   {t:'d) Calculate the average force exerted by the wall on the ball.',m:1}],
  p:[['A','Components before',[`Parallel: $${u}\\cos ${th}° = ${L(ua,3)}\\text{ m s}^{-1}$ (1)`,`Perpendicular: $${u}\\sin ${th}° = ${L(up,3)}\\text{ m s}^{-1}$ (1)`]],
     ['B','After the bounce',[`Parallel component unchanged (no force along the wall); perpendicular $= ${F(k,1)}\\times ${L(up,3)} = ${L(wp,3)}\\text{ m s}^{-1}$ (1)`,`$v = \\sqrt{${L(ua,3)}^2 + ${L(wp,3)}^2} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`,`$\\tan\\phi = \\dfrac{${L(wp,3)}}{${L(ua,3)}}$, so $\\phi = ${F(ph,1)}°$ to the wall (1)`]],
     ['C','Change in momentum',['Only the perpendicular component changes, and it reverses: $\\Delta p = m(v_\\perp + u_\\perp)$ (1)',`$\\Delta p = ${F(m,2)}\\times (${L(wp,3)} + ${L(up,3)}) = ${L(dp,3)}\\text{ kg m s}^{-1}$, directed away from the wall (1)`]],
     ['D','Average force',[`$F = \\dfrac{\\Delta p}{\\Delta t} = \\dfrac{${L(dp,3)}}{${L(dt,2)}} = ${L(Fo,3)}\\text{ N}$ (1)`]],
     ['X','Mistakes and misconceptions',['Subtracting the speeds instead of adding: the perpendicular velocity reverses direction, so the change is (v + u), not (v − u).','Thinking the parallel component changes. A smooth wall exerts no force along its surface.','Mixing up the angle with the wall and the angle with the normal (sin and cos swap).']]]};
}}
