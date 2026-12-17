{id:'p_gas5',subj:'phys',name:'Gas Laws 5',sub:'pV = ⅓Nm⟨c²⟩ and the assumptions of kinetic theory',gen(){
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

  const p=RS(0.8,2.0,0.1)*1e5,rho=RS(0.15,1.9,0.05),c=Math.sqrt(3*p/rho);
  return{q:[`A gas has a density of ${F(rho,2)} kg m⁻³ at a pressure of ${Sci(p,2)} Pa.`,
   {t:'a) Show that pV = ⅓Nm⟨c²⟩ can be written as p = ⅓ρ⟨c²⟩.',m:1},
   {t:'b) Calculate the r.m.s. speed of the molecules.',m:2},
   {t:'c) State three assumptions of the kinetic theory of an ideal gas.',m:3},
   {t:'d) State what happens to the pressure if the r.m.s. speed doubles at constant density.',m:1}],
  p:[['A','Show that',['$Nm$ is the total mass, and $\\rho = \\dfrac{Nm}{V}$, so $p = \\tfrac13\\dfrac{Nm}{V}\\langle c^2\\rangle = \\tfrac13\\rho\\langle c^2\\rangle$ (1)']],
     ['B','r.m.s. speed',['$c_{rms} = \\sqrt{\\dfrac{3p}{\\rho}}$ (1)',`$c_{rms} = \\sqrt{\\dfrac{3\\times ${L(p,2)}}{${F(rho,2)}}} = ${L(c,3)}\\text{ m s}^{-1}$ (1)`]],
     ['C','Assumptions',['Any three: molecules move randomly; collisions are elastic; the volume of the molecules is negligible compared with the volume of gas; no forces between molecules except during collisions; collisions take negligible time; there are very many molecules (1)(1)(1)']],
     ['D','Doubling speed',['⟨c²⟩ increases by 4, so the pressure increases by a factor of 4 (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to square root at the end.','Thinking ⟨c²⟩ is the same as ⟨c⟩². The mean of the squares is not the square of the mean.','Writing "molecules have no volume" instead of "negligible volume compared with the container".']]]};
}}
