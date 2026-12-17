{id:'p_grat5',subj:'phys',name:'Diffraction 5',sub:'Diffraction through gaps: radio, sound and harbours',gen(){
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

  const ctx=RI(0,2);let q,a1,a2;
  if(ctx===0){const f1=Pick(198,225,252)*1e3,f2=Pick(88,95,100,105)*1e6,l1=3e8/f1,l2=3e8/f2;q=`A town in a valley between hills about 500 m apart receives long-wave radio (${f1/1e3} kHz) well but FM radio (${f2/1e6} MHz) poorly.`;a1=[`Long wave: $\\lambda = \\dfrac{3.00\\times 10^{8}}{${L(f1,3)}} = ${L(l1,3)}\\text{ m}$ (1)`,`FM: $\\lambda = ${L(l2,3)}\\text{ m}$ (1)`];a2=['Diffraction is greatest when the wavelength is similar to the size of the gap or obstacle (1)','Long-wave wavelengths are comparable to the hills, so they diffract into the valley; FM wavelengths are far smaller, so they barely diffract (1)']}
  else if(ctx===1){const f1=Pick(100,200,250),f2=Pick(4000,5000,8000),l1=340/f1,l2=340/f2,w=RS(0.8,1.0,0.1);q=`Music plays in a room. Through an open doorway ${F(w,1)} m wide, people outside the line of sight hear the bass (${f1} Hz) clearly but not the high notes (${f2} Hz). (speed of sound = 340 m s⁻¹)`;a1=[`Bass: $\\lambda = \\dfrac{340}{${f1}} = ${L(l1,3)}\\text{ m}$ (1)`,`High notes: $\\lambda = ${L(l2,3)}\\text{ m}$ (1)`];a2=['Diffraction is greatest when the wavelength is similar to the gap width (1)',`The bass wavelength is comparable to the ${F(w,1)} m doorway, so it spreads widely; the high notes have much shorter wavelengths and spread little (1)`]}
  else{const g=RS(10,40,5),l=RS(5,40,5);q=`Sea waves of wavelength ${l} m approach a harbour entrance ${g} m wide.`;a1=[`Ratio λ/gap $= \\dfrac{${l}}{${g}} = ${F(l/g,2)}$ (1)`,`${l/g>0.5?'The wavelength is comparable to the gap':'The wavelength is much smaller than the gap'} (1)`];a2=['Diffraction is greatest when the wavelength is similar to the gap width (1)',l/g>0.5?'So the waves spread widely inside the harbour, reaching boats behind the walls (1)':'So the waves pass through with little spreading, and boats to the sides are sheltered (1)']}
  return{q:[q,
   {t:'a) Calculate the wavelengths involved (or compare wavelength with gap).',m:2},
   {t:'b) Explain the observation in terms of diffraction.',m:2},
   {t:'c) State what is unchanged when a wave diffracts.',m:1}],
  p:[['A','Wavelengths',a1],['B','Explanation',a2],['C','Unchanged',['The wavelength, frequency and speed are unchanged (only the direction spreads) (1)']],
     ['X','Mistakes and misconceptions',['Thinking diffraction needs the gap to be exactly one wavelength. It is most noticeable when they are similar.','Thinking the wavelength changes when a wave diffracts.','Confusing diffraction (spreading at a gap) with refraction (change of speed between media).']]]};
}}
