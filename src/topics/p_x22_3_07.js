{id:'p_x22_3_07',subj:'phys',name:'Momentum (Edexcel 2022 P3 Q7)',sub:'Based on Edexcel June 2022 Paper 3 Q7',gen(){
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

  const mp=RS(40,80,1)/1000,mb=RS(1.5,3,0.1),h=RS(0.3,0.8,0.01),V=Math.sqrt(2*g*h),u=(mp+mb)*V/mp,Ed=0.5*mp*u*u-0.5*(mp+mb)*V*V;
  return{q:[`A projectile of mass ${mp*1000} g is fired vertically upwards into a stationary wooden block of mass ${F(mb,3)} kg. The projectile becomes embedded in the block, and both rise ${Math.round(h*100)} cm before momentarily coming to rest.`,
   {t:'a) Calculate the energy dissipated as the projectile hits the block.',m:6},
   {t:'b) Explain how the principle of conservation of energy applies to this collision.',m:2}],
  p:[['A','Energy dissipated',[`Speed just after impact: $\\tfrac12 V^2 = gh$, $V = \\sqrt{2\\times9.81\\times${F(h,2)}} = ${F(V,2)}$ m s⁻¹ (1)(1)`,`Momentum: $${F(mp,3)}u = ${F(mp+mb,3)}\\times${F(V,2)}$ (1)`,`$u = ${Sig(u,3)}$ m s⁻¹ (1)`,`KE before $= ${Sig(0.5*mp*u*u,3)}$ J, KE after $= ${Sig(0.5*(mp+mb)*V*V,3)}$ J (1)`,`Energy dissipated $= ${Sig(Ed,3)}$ J (1)`]],
     ['B','Energy conservation',['Total energy is conserved (1)','The lost kinetic energy is transferred to thermal energy (and sound, and work done deforming the wood) (1)']],
     ['X','Mistakes and misconceptions',['Using conservation of kinetic energy across the collision.','Using the projectile mass alone after it is embedded.','Using the rise height with the projectile\'s initial speed.']]]};
}}
