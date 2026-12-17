{id:'p_fluid1',subj:'phys',name:'Fluids 1',sub:'Density by displacement',gen(){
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

  const [mat,rho]=Pick(['aluminium',2.70],['titanium',4.51],['steel',7.85],['lead',11.3]),V=RS(16,40,1),m=RDv(rho*V,1),V1=RS(40,60,2),V2=V1+V,den=m/V,pc=2/V*100;
  return{q:[`A student finds the density of a small irregular metal object. Its mass on a top-pan balance is ${F(m,1)} g. When it is lowered into a measuring cylinder of water, the level rises from ${V1} cm³ to ${V2} cm³. Each reading of the cylinder has an uncertainty of ±1 cm³.`,
   TB(['Metal','aluminium','titanium','steel','lead'],[['Density / g cm⁻³','2.70','4.51','7.85','11.3']]),
   {t:'a) Calculate the volume of the object.',m:1},
   {t:'b) Calculate the density of the object in g cm⁻³ and in kg m⁻³.',m:2},
   {t:'c) Calculate the percentage uncertainty in the volume.',m:2},
   {t:'d) Use the table to identify the metal.',m:1},
   {t:'e) Suggest one way to reduce the uncertainty in the volume.',m:1}],
  p:[['A','Volume',[`$V = ${V2} - ${V1} = ${V}\\text{ cm}^3$ (1)`]],
     ['B','Density',[`$\\rho = \\dfrac{m}{V} = \\dfrac{${F(m,1)}}{${V}} = ${Sig(den,3)}\\text{ g cm}^{-3}$ (1)`,`$= ${Sig(den*1000,3)}\\text{ kg m}^{-3}$ (multiply by 1000) (1)`]],
     ['C','Uncertainty',['Two readings, so the uncertainty in the volume is ±2 cm³ (1)',`$\\dfrac{2}{${V}}\\times 100 = ${F(pc,1)}\\%$ (1)`]],
     ['D','Identify',[`${mat}: the value is closest to ${Sig(rho,3)} g cm⁻³ and well within the uncertainty (1)`]],
     ['E','Improvement',['Use a narrower measuring cylinder with a finer scale, or a larger object so the volume change is bigger. Read the bottom of the meniscus at eye level. (1)']],
     ['X','Mistakes and misconceptions',['Using the final water level as the volume of the object.','Forgetting that 1 g cm⁻³ = 1000 kg m⁻³ (not 100 or 10⁶).','Counting the ±1 cm³ only once when the volume comes from two readings.']]]};
}}
