{id:'p_shm8',subj:'phys',name:'SHM 8',sub:'Resonance and damping: car suspension over speed bumps',gen(){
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

  const M=RS(800,1600,50),k=RS(40,120,5)*1e3,f0=Math.sqrt(4*k/M)/(2*Math.PI),d=RS(4,15,1),v=d*f0;
  return{q:[`A car of mass ${M} kg is supported by four identical springs, each of stiffness ${Sig(k,3)} N m⁻¹. It drives over a long row of evenly spaced speed bumps, ${d} m apart.`,
   {t:'a) Show that the natural frequency of the car on its springs is about '+Sig(f0,2)+' Hz.',m:3},
   {t:'b) Calculate the speed at which the car bounces with the greatest amplitude.',m:2},
   {t:'c) Explain why the car bounces with a large amplitude at this speed.',m:2},
   {t:'d) Car suspensions include shock absorbers. Explain how they change the resonance, and why heavy (critical) damping is used.',m:2}],
  p:[['A','Natural frequency',['Four springs side by side: total stiffness $= 4k = '+L(4*k,3)+'\\text{ N m}^{-1}$ (1)',`$T = 2\\pi\\sqrt{\\dfrac{m}{k_{total}}} = 2\\pi\\sqrt{\\dfrac{${M}}{${L(4*k,3)}}} = ${L(1/f0,3)}\\text{ s}$ (1)`,`$f_0 = \\dfrac1T = ${L(f0,3)}\\text{ Hz}$ (1)`]],
     ['B','Resonant speed',['Resonance when the bumps are hit at the natural frequency: $f = \\dfrac{v}{d}$ (1)',`$v = f_0 d = ${L(f0,3)}\\times ${d} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['C','Why large amplitude',['The driving frequency (bumps per second) equals the natural frequency: this is resonance (1)','Energy is transferred to the oscillation most efficiently, so the amplitude builds up (1)']],
     ['D','Damping',['Damping reduces the amplitude at resonance (and makes the resonance peak broader and slightly lower in frequency) (1)','Critical damping returns the car to equilibrium in the shortest time without oscillating, so the ride is comfortable and the tyres stay in contact with the road (1)']],
     ['X','Mistakes and misconceptions',['Thinking resonance happens at any high frequency. It happens when the driving frequency equals the natural frequency.','Using the stiffness of one spring when four springs share the load.','"Damping stops resonance." Damping reduces the peak amplitude; resonance can still occur.','Mixing up natural frequency (free oscillation) and driving frequency (forced oscillation).']]]};
}}
