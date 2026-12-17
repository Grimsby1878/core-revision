{id:'p_lens3',subj:'phys',name:'Refraction and Lenses 3',sub:'Optical fibre: cladding and multipath dispersion',gen(){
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

  const n1=RS(1.46,1.52,0.01),n2=RDv(n1-RS(0.01,0.04,0.01),2),C=Math.asin(n2/n1),Lk=RS(1,20,1),Lm=Lk*1000,t1=Lm*n1/3e8,t2=t1/Math.sin(C),dt=t2-t1;
  return{q:[`An optical fibre has a core of refractive index ${n1} and cladding of refractive index ${n2}. It is ${Lk} km long. (c = 3.00 × 10⁸ m s⁻¹)`,
   {t:'a) Calculate the critical angle at the core–cladding boundary.',m:2},
   {t:'b) Calculate the time taken by light travelling straight along the axis.',m:2},
   {t:'c) A ray that reflects at exactly the critical angle travels a path 1/sin C times longer. Calculate the difference in arrival times.',m:2},
   {t:'d) Explain why this time difference limits the rate at which data can be sent, and how a narrower core helps.',m:2}],
  p:[['A','Critical angle',[`$\\sin C = \\dfrac{${n2}}{${n1}}$ (1)`,`$C = ${F(C*180/Math.PI,1)}°$ (1)`]],
     ['B','Axial time',[`$v = \\dfrac{c}{n} = ${L(3e8/n1,3)}\\text{ m s}^{-1}$ (1)`,`$t = \\dfrac{${L(Lm,3)}}{${L(3e8/n1,3)}} = ${L(t1,3)}\\text{ s}$ (1)`]],
     ['C','Difference',[`Longest path time $= \\dfrac{${L(t1,3)}}{\\sin C} = ${L(t2,3)}\\text{ s}$ (1)`,`$\\Delta t = ${L(dt,3)}\\text{ s}$ (1)`]],
     ['D','Data rate',['Pulses spread out (multipath dispersion), so pulses sent too close together overlap and cannot be told apart (1)','A narrow (monomode) core allows only near-axial paths, reducing the spread (1)']],
     ['X','Mistakes and misconceptions',['Thinking the cladding is there only for protection. It gives a lower index so TIR happens, and stops signals leaking between fibres.','Using the speed of light in a vacuum for travel inside the fibre.']]]};
}}
