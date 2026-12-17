{id:'p_shm6',subj:'phys',name:'SHM 6',sub:'Using x = A cos ωt: displacement, velocity and acceleration',gen(){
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

  const A=RS(2,10,1),f=RS(0.5,4.0,0.5),w=2*Math.PI*f,T=1/f,t=P(T*RS(0.05,0.45,0.05)*(Math.random()<0.5?1:1),2),ph=w*t,x=A*Math.cos(ph),v=-A*w*Math.sin(ph),a=-w*w*x,xq=RS(1,A-1,1),vq=w*Math.sqrt(A*A-xq*xq);
  return{q:[`A point on a vibrating machine moves with simple harmonic motion of amplitude ${A} cm and frequency ${F(f,1)} Hz. Its displacement is x = A cos ωt, so it is at maximum displacement when t = 0.`,
   {t:'a) Calculate ω.',m:1},
   {t:`b) Calculate the displacement, velocity and acceleration at t = ${t} s.`,m:4},
   {t:`c) Calculate the speed when the displacement is ${xq} cm.`,m:2},
   {t:'d) State the condition for a motion to be simple harmonic.',m:2}],
  p:[['A','ω',[`$\\omega = 2\\pi f = 2\\pi\\times ${F(f,1)} = ${L(w,3)}\\text{ rad s}^{-1}$ (1)`]],
     ['B','At t = '+t+' s',[`$\\omega t = ${L(w,3)}\\times ${t} = ${F(ph,3)}$ rad (calculator in radians) (1)`,`$x = ${A}\\cos(${F(ph,3)}) = ${L(x,3)}\\text{ cm}$ (1)`,`$v = -A\\omega\\sin\\omega t = ${L(v,3)}\\text{ cm s}^{-1}$ (1)`,`$a = -\\omega^2 x = ${L(a,3)}\\text{ cm s}^{-2}$ (1)`]],
     ['C','Speed at x = '+xq+' cm',['$v = \\omega\\sqrt{A^2 - x^2}$ (1)',`$v = ${L(w,3)}\\sqrt{${A}^2 - ${xq}^2} = ${L(vq,3)}\\text{ cm s}^{-1}$ (1)`]],
     ['D','Condition for SHM',['The acceleration is proportional to the displacement from the equilibrium position (1)','and always directed towards the equilibrium position: $a = -\\omega^2 x$ (1)']],
     ['X','Mistakes and misconceptions',['Leaving the calculator in degrees. ωt is in radians.','Forgetting the minus sign in a = −ω²x: the acceleration is always back towards the centre.','Using sin instead of cos when the motion starts at maximum displacement.','Mixing up f and ω: ω = 2πf.']]]};
}}
