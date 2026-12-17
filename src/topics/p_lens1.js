{id:'p_lens1',subj:'phys',name:'Refraction and Lenses 1',sub:"Snell's law: angle, speed and wavelength in a material",gen(){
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

  const [mat,n]=Pick(['glass',1.50],['water',1.33],['Perspex',1.49],['diamond',2.42],['crown glass',1.52]),i=Pick(20,30,35,40,45,50,60),r=Math.asin(Math.sin(i*Math.PI/180)/n)*180/Math.PI,v=3e8/n,l0=Pick(450,500,550,589,633),lm=l0/n;
  return{q:[`Light of wavelength ${l0} nm in air enters ${mat} (refractive index ${n}) at an angle of incidence of ${i}°. (c = 3.00 × 10⁸ m s⁻¹, refractive index of air = 1.00)`,
   {t:'a) Calculate the angle of refraction.',m:2},
   {t:`b) Calculate the speed of light in ${mat}.`,m:1},
   {t:`c) Calculate the wavelength of the light in ${mat}.`,m:1},
   {t:'d) State what happens to the frequency of the light as it enters the material.',m:1}],
  p:[['A','Angle of refraction',['$n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ (1)',`$\\sin\\theta_2 = \\dfrac{\\sin ${i}°}{${n}}$, so $\\theta_2 = ${F(r,1)}°$ (1)`]],
     ['B','Speed',[`$v = \\dfrac{c}{n} = \\dfrac{3.00\\times 10^{8}}{${n}} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['C','Wavelength',[`$\\lambda = \\dfrac{${l0}}{${n}} = ${Sig(lm,3)}\\text{ nm}$ (frequency unchanged, so λ falls with v) (1)`]],
     ['D','Frequency',['It stays the same (it is set by the source) (1)']],
     ['X','Mistakes and misconceptions',['Measuring angles from the surface instead of from the normal.','Thinking the frequency changes on refraction. Speed and wavelength change; frequency does not.','Thinking light bends away from the normal when entering a denser material. It bends towards the normal.']]]};
}}
