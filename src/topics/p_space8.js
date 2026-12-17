{id:'p_space8',subj:'phys',name:'Space 8',sub:'Galaxy rotation and dark matter',gen(){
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

  const rk=RS(20,60,5),r=rk*3.09e19,v=RS(180,260,10)*1e3,M=v*v*r/GG,Ms=1.99e30,vis=RS(0.1,0.3,0.05)*M,vk=Math.sqrt(GG*vis/r);
  return{q:[`A star orbits the centre of a spiral galaxy at a distance of ${rk} kpc, with an orbital speed of ${v/1000} km s⁻¹. (1 kpc = 3.09 × 10¹⁹ m, G = 6.67 × 10⁻¹¹ N m² kg⁻², solar mass = 1.99 × 10³⁰ kg)`,
   {t:'a) Calculate the mass of the galaxy inside this orbit.',m:3},
   {t:`b) The mass of the visible stars and gas inside the orbit is estimated as ${Sci(vis,2)} kg. Calculate the orbital speed this mass alone would produce.`,m:2},
   {t:'c) Explain how these results support the idea of dark matter.',m:2}],
  p:[['A','Mass',['$\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$, so $M = \\dfrac{v^2r}{G}$ (1)',`$M = \\dfrac{(${L(v,3)})^2\\times ${L(r,3)}}{6.67\\times 10^{-11}}$ (1)`,`$M = ${L(M,3)}\\text{ kg}$ ($${L(M/Ms,3)}$ solar masses) (1)`]],
     ['B','Speed from visible mass',['$v = \\sqrt{\\dfrac{GM}{r}}$ (1)',`$v = ${L(vk,3)}\\text{ m s}^{-1}$ (1)`]],
     ['C','Dark matter',[`The measured speed needs about ${F(M/vis,0)} times more mass than we can see (1)`,'So there must be extra mass that does not emit light: dark matter (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to convert kpc and km s⁻¹ to SI units.','Thinking dark matter is just dust or dark gas clouds. Those would absorb or emit radiation we can detect.','Expecting all stars to orbit at the same speed as in a solar system. In galaxies the rotation curves stay flat far out.']]]};
}}
