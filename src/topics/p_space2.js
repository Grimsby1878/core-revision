{id:'p_space2',subj:'phys',name:'Space 2',sub:"Wien's law: temperature and size from a spectrum",gen(){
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

  const lam=RS(150,1000,10)*1e-9,T=2.898e-3/lam,Lum=Pick(0.01,0.1,1,10,100,1000)*3.83e26*RS(1,9,1),r=Math.sqrt(Lum/(4*Math.PI*5.67e-8*T**4)),col=lam<400e-9?'ultraviolet':lam<500e-9?'blue/violet':lam<600e-9?'green/yellow':lam<750e-9?'red':'infrared';
  return{q:[`The spectrum of a star has its peak intensity at a wavelength of ${Sig(lam*1e9,3)} nm. Its luminosity is ${Sci(Lum,2)} W. (Wien constant = 2.898 × 10⁻³ m K, σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴)`,
   {t:'a) Calculate the surface temperature of the star.',m:2},
   {t:'b) State the region of the spectrum in which the peak lies.',m:1},
   {t:'c) Calculate the radius of the star.',m:3},
   {t:'d) Describe how the peak wavelength and the area under the intensity–wavelength graph change for a hotter star of the same size.',m:2}],
  p:[['A','Temperature',['$\\lambda_{max}T = 2.898\\times 10^{-3}$ (1)',`$T = \\dfrac{2.898\\times 10^{-3}}{${L(lam,3)}} = ${L(T,3)}\\text{ K}$ (1)`]],
     ['B','Region',[`${col} (1)`]],
     ['C','Radius',['$L = 4\\pi r^2\\sigma T^4$ (1)',`$r = \\sqrt{\\dfrac{${L(Lum,2)}}{4\\pi\\times 5.67\\times 10^{-8}\\times(${L(T,3)})^4}}$ (1)`,`$r = ${L(r,3)}\\text{ m}$ (1)`]],
     ['D','Hotter star',['The peak moves to a shorter wavelength (1)','The area under the curve (total power) is much greater, since it depends on T⁴ (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to convert nm to m.','Thinking a red star is hotter than a blue one. Shorter peak wavelength means a higher temperature.','Thinking the star only emits at the peak wavelength. It emits a continuous spectrum.']]]};
}}
