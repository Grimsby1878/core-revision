{id:'p_mag4',subj:'phys',name:'Magnetic Fields 4',sub:'Mass spectrometer: velocity selector and isotopes',gen(){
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

  const [el,a1,a2]=Pick(['neon',20,22],['chlorine',35,37],['magnesium',24,26],['lithium',6,7],['boron',10,11]),u=1.66e-27;
  let Vp,dmm,B1,E,v,B2,r1;do{Vp=RS(200,1500,50);dmm=RI(5,20);B1=RS(0.05,0.30,0.01);E=Vp/(dmm/1000);v=E/B1;B2=RS(0.10,0.60,0.05);r1=a1*u*v/(B2*QE)}while(r1<0.03||r1>0.4);
  const r2=a2*u*v/(B2*QE),sep=2*(r2-r1);
  return{q:[`In a mass spectrometer, singly charged positive ions of ${el} pass through a velocity selector. This has parallel plates ${dmm} mm apart with a p.d. of ${Vp} V, and a magnetic field of ${F(B1,2)} T at right angles to the electric field. Ions that pass straight through enter a region with a magnetic field of ${F(B2,2)} T, where they travel in semicircles before hitting a detector. (1 u = 1.66 × 10⁻²⁷ kg)`,
   {t:'a) Show that the speed of the ions that pass straight through the velocity selector is v = E/B, and calculate it.',m:3},
   {t:`b) Calculate the radius of the path of ${el}-${a1} ions (mass ${a1} u).`,m:2},
   {t:`c) Calculate the distance between the points where ${el}-${a1} and ${el}-${a2} ions hit the detector.`,m:2}],
  p:[['A','Velocity selector',['No deflection, so electric force = magnetic force: $qE = Bqv$, so $v = \\dfrac{E}{B}$ (1)',`$E = \\dfrac{${Vp}}{${dmm}\\times 10^{-3}} = ${L(E,3)}\\text{ V m}^{-1}$ (1)`,`$v = \\dfrac{${L(E,3)}}{${F(B1,2)}} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['B','Radius',['$r = \\dfrac{mv}{Bq}$ (1)',`$r = \\dfrac{${a1}\\times 1.66\\times 10^{-27}\\times ${L(v,3)}}{${F(B2,2)}\\times 1.60\\times 10^{-19}} = ${L(r1,3)}\\text{ m}$ (1)`]],
     ['C','Separation',[`$r_{${a2}} = \\dfrac{${a2}}{${a1}}\\times ${L(r1,3)} = ${L(r2,3)}\\text{ m}$ (1)`,`They hit the detector a diameter from the entry point, so the separation is $2(${L(r2,3)} - ${L(r1,3)}) = ${L(sep,3)}\\text{ m}$ (1)`]],
     ['X','Mistakes and misconceptions',['Using the radius instead of the diameter for where the ions land after a semicircle.','Mixing up the two magnetic fields: the selector field sets the speed, the second field sets the radius.','Thinking heavier ions are deflected more. At the same speed and charge, heavier ions follow a larger radius (they are deflected less).','Forgetting to convert atomic mass units to kg.']]]};
}}
