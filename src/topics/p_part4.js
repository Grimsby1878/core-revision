{id:'p_part4',subj:'phys',name:'Particle Physics 4',sub:'Tracks in a detector: momentum from curvature',gen(){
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

  const pG=RS(0.1,2.0,0.1),B=RS(0.5,3.0,0.5),p=pG*1e9*QE/3e8,r=p/(B*QE),sign=Pick('clockwise','anticlockwise'),fd=Pick('into','out of'),pos=(sign==='anticlockwise')===(fd==='into');
  return{q:[`A charged particle with momentum ${F(pG,1)} GeV/c and charge of magnitude e moves at right angles to a magnetic field of ${F(B,1)} T in a detector. The field points ${fd} the page and the track curves ${sign} as seen from the front. (c = 3.00 × 10⁸ m s⁻¹, e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Convert the momentum to kg m s⁻¹.',m:2},
   {t:'b) Calculate the radius of the track.',m:2},
   {t:'c) Deduce the sign of the charge.',m:1},
   {t:'d) The track is a spiral with decreasing radius. Explain why.',m:2},
   {t:'e) Explain why neutral particles leave no tracks, and how their presence can be deduced.',m:2}],
  p:[['A','Momentum in SI',[`1 GeV/c $= \\dfrac{1.60\\times 10^{-10}\\text{ J}}{3.00\\times 10^{8}} = 5.33\\times 10^{-19}\\text{ kg m s}^{-1}$ (1)`,`$p = ${F(pG,1)}\\times 5.33\\times 10^{-19} = ${L(p,3)}\\text{ kg m s}^{-1}$ (1)`]],
     ['B','Radius',['$r = \\dfrac{p}{BQ}$ (1)',`$r = \\dfrac{${L(p,3)}}{${F(B,1)}\\times 1.60\\times 10^{-19}} = ${L(r,3)}\\text{ m}$ (1)`]],
     ['C','Sign',[`${pos?'Positive':'Negative'}: Fleming's left-hand rule gives the force towards the centre of the curve for a ${pos?'positive':'negative'} charge moving this way (1)`]],
     ['D','Spiral',['The particle loses kinetic energy (momentum) by ionising the material it passes through (1)','r = p/BQ, so as p decreases the radius decreases (1)']],
     ['E','Neutral particles',['They do not ionise the material, so they leave no track (1)','They are inferred from conservation of momentum/charge, e.g. a V-shaped pair of tracks appearing from nowhere, or a gap between tracks (1)']],
     ['X','Mistakes and misconceptions',['Treating GeV/c as an energy, or forgetting to divide by c.','Thinking a tighter curve means a faster particle. Tighter curves mean lower momentum.','Applying Fleming\'s rule to a negative particle without reversing the current direction.']]]};
}}
