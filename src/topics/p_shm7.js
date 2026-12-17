{id:'p_shm7',subj:'phys',name:'SHM 7',sub:'Energy in simple harmonic motion',gen(){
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

  const m=RS(0.2,2.0,0.1),k=RS(20,200,10),A=RS(2,10,1)/100,w=Math.sqrt(k/m),Et=0.5*k*A*A,fr=Pick(0.25,0.5,0.6,0.8),x=fr*A,Ep=0.5*k*x*x,Ek=Et-Ep,v=Math.sqrt(2*Ek/m);
  return{q:[`A trolley of mass ${F(m,1)} kg is held between two springs on a horizontal track. The combined stiffness of the springs is ${k} N m⁻¹. It is displaced by ${F(A*100,0)} cm and released, and oscillates with simple harmonic motion. Ignore friction.`,
   {t:'a) Calculate the total energy of the oscillation.',m:2},
   {t:`b) Calculate the potential energy and the kinetic energy when the displacement is ${F(x*100,1)} cm.`,m:2},
   {t:'c) Calculate the speed of the trolley at this displacement.',m:2},
   {t:'d) Describe how the kinetic energy and the potential energy change during one complete oscillation.',m:2},
   {t:'e) Friction is now present. Describe and explain how the motion changes.',m:2}],
  p:[['A','Total energy',['Total energy = elastic energy at maximum displacement: $E = \\tfrac12kA^2$ (1)',`$E = \\tfrac12\\times ${k}\\times ${F(A,2)}^2 = ${L(Et,3)}\\text{ J}$ (1)`]],
     ['B','Energies at x = '+F(x*100,1)+' cm',[`$E_p = \\tfrac12kx^2 = \\tfrac12\\times ${k}\\times ${F(x,3)}^2 = ${L(Ep,3)}\\text{ J}$ (1)`,`$E_k = ${L(Et,3)} - ${L(Ep,3)} = ${L(Ek,3)}\\text{ J}$ (1)`]],
     ['C','Speed',['$E_k = \\tfrac12mv^2$ (1)',`$v = \\sqrt{\\dfrac{2\\times ${L(Ek,3)}}{${F(m,1)}}} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['D','Energy changes',['Kinetic energy is maximum at the equilibrium position and zero at maximum displacement; potential energy is the opposite (1)','The total stays constant, and each energy reaches its maximum twice per oscillation (1)']],
     ['E','With friction',['The motion is damped: the amplitude decreases over time (1)','Work is done against friction, so energy is transferred from the oscillator to the surroundings (thermal energy) (1)']],
     ['X','Mistakes and misconceptions',['Thinking energy goes from KE to PE once per oscillation. It changes back and forth twice each cycle.','Using x instead of A for the total energy.','Thinking damping changes the period a lot. Light damping hardly changes it; it reduces the amplitude.','Forgetting to convert cm to m before squaring.']]]};
}}
