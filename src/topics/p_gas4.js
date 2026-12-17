{id:'p_gas4',subj:'phys',name:'Gas Laws 4',sub:'R.m.s. speed of gas molecules',gen(){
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

  const [gas,Mm]=Pick(['helium',4.0],['oxygen',32],['nitrogen',28],['carbon dioxide',44],['hydrogen',2.0]),T=RS(250,400,10),m=Mm*1e-3/6.02e23,kB=1.38e-23,Ek=1.5*kB*T,c=Math.sqrt(3*kB*T/m);
  return{q:[`A sample of ${gas} is at ${T} K. The molar mass of ${gas} is ${Mm} g mol⁻¹. (k = 1.38 × 10⁻²³ J K⁻¹, N_A = 6.02 × 10²³ mol⁻¹)`,
   {t:'a) Calculate the mass of one molecule.',m:1},
   {t:'b) Calculate the mean kinetic energy of a molecule.',m:2},
   {t:'c) Calculate the r.m.s. speed of the molecules.',m:2},
   {t:'d) Calculate the temperature at which the r.m.s. speed is twice as large.',m:1},
   {t:'e) Explain why the molecules in a gas do not all have the same speed.',m:1}],
  p:[['A','Mass of a molecule',[`$m = \\dfrac{${Mm}\\times 10^{-3}}{6.02\\times 10^{23}} = ${L(m,3)}\\text{ kg}$ (1)`]],
     ['B','Mean kinetic energy',['$\\tfrac12m\\langle c^2\\rangle = \\tfrac32kT$ (1)',`$= 1.5\\times 1.38\\times 10^{-23}\\times ${T} = ${L(Ek,3)}\\text{ J}$ (1)`]],
     ['C','r.m.s. speed',[`$\\langle c^2\\rangle = \\dfrac{2\\times ${L(Ek,3)}}{${L(m,3)}}$ (1)`,`$c_{rms} = ${L(c,3)}\\text{ m s}^{-1}$ (1)`]],
     ['D','Twice the speed',[`$c_{rms} \\propto \\sqrt T$, so T must be 4 times larger: $${4*T}\\text{ K}$ (1)`]],
     ['E','Range of speeds',['Molecules collide randomly with each other and the walls, exchanging energy, so there is a spread (distribution) of speeds (1)']],
     ['X','Mistakes and misconceptions',['Using the molar mass in g instead of kg, or forgetting to divide by Avogadro\'s number.','Thinking doubling T doubles the speed. Speed goes as √T.','Thinking heavier molecules have more kinetic energy at the same temperature. Mean kinetic energy depends only on T.']]]};
}}
