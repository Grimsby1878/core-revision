{id:'p_shm5',subj:'phys',name:'SHM 5',sub:'Mass on a spring: stiffness, period, maximum speed and acceleration',gen(){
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

  const m=RS(0.10,0.80,0.05),ext=RS(2.0,12.0,0.5),k=m*g/(ext/100),T=2*Math.PI*Math.sqrt(m/k),w=2*Math.PI/T,A=RS(1.0,Math.min(5,ext*0.8),0.5)/100,vm=w*A,am=w*w*A;
  return{q:[`A mass of ${F(m,2)} kg hangs from a spring, which stretches by ${F(ext,1)} cm. The mass is pulled down a further ${F(A*100,1)} cm and released, so that it oscillates with simple harmonic motion.`,
   {t:'a) Calculate the stiffness k of the spring.',m:2},
   {t:'b) Calculate the period of the oscillations.',m:2},
   {t:'c) Calculate the maximum speed of the mass.',m:2},
   {t:'d) Calculate the maximum acceleration of the mass, and state where it occurs.',m:2}],
  p:[['A','Stiffness',['At equilibrium $k\\Delta x = mg$ (1)',`$k = \\dfrac{${F(m,2)}\\times 9.81}{${F(ext/100,3)}} = ${L(k,3)}\\text{ N m}^{-1}$ (1)`]],
     ['B','Period',['$T = 2\\pi\\sqrt{\\dfrac{m}{k}}$ (1)',`$T = 2\\pi\\sqrt{\\dfrac{${F(m,2)}}{${L(k,3)}}} = ${L(T,3)}\\text{ s}$ (1)`]],
     ['C','Maximum speed',[`$\\omega = \\dfrac{2\\pi}{T} = ${L(w,3)}\\text{ rad s}^{-1}$ (1)`,`$v_{max} = \\omega A = ${L(w,3)}\\times ${F(A,3)} = ${L(vm,3)}\\text{ m s}^{-1}$ (1)`]],
     ['D','Maximum acceleration',[`$a_{max} = \\omega^2 A = ${L(am,3)}\\text{ m s}^{-2}$ (1)`,'At the top and bottom of the oscillation (maximum displacement), where the speed is zero (1)']],
     ['X','Mistakes and misconceptions',['Using the total stretch as the amplitude. The amplitude is measured from the equilibrium position.','Thinking the period depends on the amplitude. For SHM it does not.','Thinking the acceleration is greatest where the speed is greatest. It is greatest at the ends, where the mass is momentarily at rest.','Using g in the period formula: a mass–spring period does not depend on g.']]]};
}}
