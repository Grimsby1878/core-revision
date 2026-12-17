{id:'p_unit7',subj:'phys',name:'Units and Uncertainties 7',sub:'Estimation',gen(){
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

  const E=[['the kinetic energy of a sprinter at top speed','m ≈ 70 kg, v ≈ 10 m s⁻¹','½ × 70 × 10² ≈ 3500 J (accept 2000–6000 J)'],
   ['the power of a student running up a flight of stairs','m ≈ 60 kg, height ≈ 3 m, time ≈ 4 s','60 × 9.81 × 3 ÷ 4 ≈ 450 W (accept 200–1000 W)'],
   ['the mass of air in a classroom','room ≈ 8 m × 6 m × 3 m = 144 m³, density of air ≈ 1.3 kg m⁻³','144 × 1.3 ≈ 190 kg (accept 100–300 kg)'],
   ['the pressure under a person standing on one foot','weight ≈ 700 N, area of a foot ≈ 0.015 m²','700 ÷ 0.015 ≈ 5 × 10⁴ Pa (accept 2 × 10⁴ – 10⁵ Pa)'],
   ['the energy needed to boil a full kettle of water from room temperature','m ≈ 1.5 kg, ΔT ≈ 80 K, c = 4200 J kg⁻¹ K⁻¹','1.5 × 4200 × 80 ≈ 5 × 10⁵ J (accept 2 × 10⁵ – 10⁶ J)'],
   ['the momentum of a car on a motorway','m ≈ 1200 kg, v ≈ 30 m s⁻¹','1200 × 30 ≈ 4 × 10⁴ kg m s⁻¹ (accept 2 × 10⁴ – 6 × 10⁴)'],
   ['the gravitational potential energy gained by a person climbing to the top floor of a 4-storey building','m ≈ 70 kg, height ≈ 12 m','70 × 9.81 × 12 ≈ 8 × 10³ J (accept 5 × 10³ – 1.5 × 10⁴ J)'],
   ['the number of times a heart beats in a lifetime','about 70 beats per minute, lifetime ≈ 80 years','70 × 60 × 24 × 365 × 80 ≈ 3 × 10⁹ (accept 10⁹ – 5 × 10⁹)']].sort(()=>Math.random()-0.5).slice(0,3);
  return{q:['Make a sensible estimate of each quantity. State the values you assume.',
   ...E.map((e,i)=>({t:`${'abc'[i]}) Estimate ${e[0]}.`,m:2})),
   {t:'d) Explain why an estimate is usually given to only one significant figure.',m:1}],
  p:[...E.map((e,i)=>['ABC'[i],'Estimate',[`Assume ${e[1]} (1)`,e[2]+' (1)']]),
     ['D','One significant figure',['The assumed values are only rough, so more figures would suggest a precision the estimate does not have; the order of magnitude is what matters (1)']],
     ['X','Mistakes and misconceptions',['Not stating the assumed values, so the examiner cannot give credit for the method.','Using unrealistic values, such as a 10 kg adult or a 100 m s⁻¹ car.','Giving the answer to many significant figures.']]]};
}}
