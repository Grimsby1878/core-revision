{id:'p_therm5',subj:'phys',name:'Thermal Physics 5',sub:'Kelvin scale, absolute zero and molecular kinetic energy',gen(){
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

  const T1=RS(-50,50,5),C1=T1<0?'−'+(-T1):String(T1),T2=T1+RS(50,300,10),K1=T1+273,K2=T2+273,kB=1.38e-23,E1=1.5*kB*K1,r=Math.sqrt(K2/K1);
  return{q:[`A sample of gas is heated from ${C1} °C to ${T2} °C. (Boltzmann constant k = 1.38 × 10⁻²³ J K⁻¹)`,
   {t:'a) Convert both temperatures to kelvin.',m:1},
   {t:`b) Calculate the mean kinetic energy of a molecule at ${C1} °C.`,m:2},
   {t:'c) Calculate the ratio of the r.m.s. speed of the molecules at the higher temperature to that at the lower temperature.',m:2},
   {t:'d) A student says that doubling the Celsius temperature doubles the mean kinetic energy. Explain why this is wrong.',m:1},
   {t:'e) State what is meant by absolute zero.',m:1}],
  p:[['A','Kelvin',[`${C1} °C = ${K1} K and ${T2} °C = ${K2} K (1)`]],
     ['B','Mean kinetic energy',['$\\tfrac12m\\langle c^2\\rangle = \\tfrac32kT$ (1)',`$= 1.5\\times 1.38\\times 10^{-23}\\times ${K1} = ${L(E1,3)}\\text{ J}$ (1)`]],
     ['C','Ratio of r.m.s. speeds',['$\\langle c^2\\rangle \\propto T$, so $c_{rms} \\propto \\sqrt T$ (1)',`ratio $= \\sqrt{\\dfrac{${K2}}{${K1}}} = ${F(r,3)}$ (1)`]],
     ['D','Celsius',['Mean kinetic energy is proportional to the absolute (kelvin) temperature; doubling the Celsius value does not double the kelvin value (1)']],
     ['E','Absolute zero',['0 K (−273 °C): the temperature at which the particles have minimum kinetic energy (the lowest possible temperature) (1)']],
     ['X','Mistakes and misconceptions',['Using °C in kinetic theory or gas law equations. Always convert to kelvin.','Thinking the speed is proportional to T. It is proportional to √T.','"At absolute zero all motion stops." It is the minimum possible energy, not literally zero.']]]};
}}
