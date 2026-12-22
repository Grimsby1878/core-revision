{id:'p_x18_2_13',subj:'phys',name:'Fluids (Edexcel 2018 P2 Q13)',sub:'Based on Edexcel June 2018 Paper 2 Q13',gen(){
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

  const ds=[RS(0.4,0.6,0.1),RS(1.5,2.5,0.5),RS(4,6,0.5)],vm=[RS(1.8,2.4,0.1),RS(6,7,0.1),RS(8.5,9.5,0.1)],k=Pick(0,1,2),nm=['small','medium','large'][k],eta=1.8e-5,rr=ds[k]/2000,vs=2*g*1000*rr*rr/(9*eta);
  return{q:['Raindrops of different sizes fall with different terminal velocities through air.',
   TB(['Raindrop','Diameter / mm','Terminal velocity / m s⁻¹'],[['small',F(ds[0],1),F(vm[0],1)],['medium',F(ds[1],1),F(vm[1],1)],['large',F(ds[2],1),F(vm[2],1)]]),
   {t:'a) Using Stokes\' law and ignoring upthrust, derive $v = \\dfrac{2g\\rho r^2}{9\\eta}$ for a spherical drop of density $\\rho$ in air of viscosity $\\eta$.',m:2},
   {t:`b) Calculate the terminal velocity this predicts for the ${nm} raindrop. ($\\rho = 1.0\\times10^3$ kg m⁻³, $\\eta = 1.8\\times10^{-5}$ Pa s)`,m:2},
   {t:'c) Explain whether Stokes\' law is suitable for raindrops.',m:3}],
  p:[['A','Derivation',['At terminal velocity weight = drag: $\\tfrac43\\pi r^3\\rho g = 6\\pi\\eta rv$ (1)','So $v = \\dfrac{2\\rho gr^2}{9\\eta}$ (1)']],
     ['B','Prediction',[`$r = ${L(rr,3)}$ m (1)`,`$v = ${Sig(vs,2)}$ m s⁻¹ (1)`]],
     ['C','Suitable?',[`The prediction (${Sig(vs,2)} m s⁻¹) is ${vs>vm[k]*1.3?'much bigger than':'close to'} the measured ${F(vm[k],1)} m s⁻¹ (1)`,'Stokes\' law only applies to small spheres moving slowly with laminar (non-turbulent) flow (1)','Larger raindrops fall fast, the flow is turbulent and drops are not spherical, so Stokes\' law is only suitable for very small drops (1)']],
     ['X','Mistakes and misconceptions',['Using the diameter instead of the radius.','Applying Stokes\' law when the flow is turbulent.','Forgetting to convert mm to m.']]]};
}}
