{id:'p_fluid3',subj:'phys',name:'Fluids 3',sub:'Floating objects',gen(){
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

  const rw=RS(500,800,20),a=RS(8,20,1),as=a/100,V=as**3,fr=rw/1000,h=fr*a,h2=rw/1030*a,mx=(1000-rw)*V;
  return{q:[`A solid wooden cube of side ${a} cm and density ${rw} kg m⁻³ floats upright in fresh water of density 1000 kg m⁻³.`,
   {t:'a) State the condition for an object to float.',m:1},
   {t:'b) Show that the fraction of the cube below the surface equals the ratio of the densities, and calculate the depth of cube below the water.',m:3},
   {t:'c) The cube is moved to sea water of density 1030 kg m⁻³. Calculate the new depth below the surface.',m:1},
   {t:'d) Calculate the smallest mass that must be placed on top of the cube to make it float with its top level with the water surface.',m:2}],
  p:[['A','Condition',['Upthrust = weight of the object (it displaces its own weight of fluid) (1)']],
     ['B','Fraction submerged',['$\\rho_{water}V_{sub}g = \\rho_{wood}Vg$ (1)',`$\\dfrac{V_{sub}}{V} = \\dfrac{${rw}}{1000} = ${F(fr,2)}$ (1)`,`depth $= ${F(fr,2)}\\times ${a} = ${Sig(h,3)}\\text{ cm}$ (1)`]],
     ['C','Sea water',[`depth $= \\dfrac{${rw}}{1030}\\times ${a} = ${Sig(h2,3)}\\text{ cm}$ (floats higher) (1)`]],
     ['D','Extra mass',['Fully submerged: $(m_{cube} + m)g = 1000\\,Vg$ (1)',`$m = (1000 - ${rw})\\times ${L(V,3)} = ${Sig(mx,3)}\\text{ kg}$ (1)`]],
     ['X','Mistakes and misconceptions',['Thinking objects float because they are light. It is density compared with the fluid that matters.','Forgetting to convert cm to m before cubing.','Thinking the upthrust on a floating object is bigger than its weight. It is equal.']]]};
}}
