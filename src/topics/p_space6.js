{id:'p_space6',subj:'phys',name:'Space 6',sub:'Age of the Universe from the Hubble constant',gen(){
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

  const H0=RS(60,80,1),Hs=H0*1e3/3.09e22,t=1/Hs,ty=t/3.156e7;
  return{q:[`Measurements give the Hubble constant as ${H0} km s⁻¹ Mpc⁻¹. (1 Mpc = 3.09 × 10²² m, 1 year = 3.156 × 10⁷ s)`,
   {t:'a) Convert the Hubble constant to s⁻¹.',m:2},
   {t:'b) Estimate the age of the Universe in years.',m:2},
   {t:'c) State the assumption made in this estimate.',m:1},
   {t:'d) Explain why there is uncertainty in the value of the Hubble constant.',m:2}],
  p:[['A','H₀ in s⁻¹',[`$H_0 = \\dfrac{${H0}\\times 10^{3}\\text{ m s}^{-1}}{3.09\\times 10^{22}\\text{ m}}$ (1)`,`$H_0 = ${L(Hs,3)}\\text{ s}^{-1}$ (1)`]],
     ['B','Age',[`$t = \\dfrac{1}{H_0} = ${L(t,3)}\\text{ s}$ (1)`,`$= ${L(ty,3)}\\text{ years}$ (1)`]],
     ['C','Assumption',['The galaxies have been moving apart at a constant speed since the Big Bang (1)']],
     ['D','Uncertainty',['Distances to distant galaxies are hard to measure (they rely on standard candles whose luminosities are uncertain) (1)','Galaxies also have their own motion, and the expansion rate may have changed over time (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to convert km to m.','Thinking the Big Bang happened at a point in space. It happened everywhere; space itself expanded.','Thinking 1/H₀ is the exact age. It is an estimate assuming constant expansion.']]]};
}}
