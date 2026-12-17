{id:'p_photo5',subj:'phys',name:'Photoelectric Effect 5',sub:'Why the wave model fails',gen(){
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

  const h=6.63e-34,c=3e8,[met,phi]=Pick(['zinc',4.30],['copper',4.70],['sodium',2.28],['potassium',2.30]),lam=Pick(250,350,450,550,650)*1e-9,E=h*c/lam/QE,yes=E>phi;
  return{q:[`A clean ${met} plate (work function ${phi} eV) is illuminated with light of wavelength ${F(lam*1e9,0)} nm. (h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Determine whether photoelectrons are emitted.',m:2},
   {t:'b) The light is made much brighter. State what happens and explain using the photon model.',m:2},
   {t:'c) Give two observations of the photoelectric effect that the wave model of light cannot explain.',m:2}],
  p:[['A','Emission?',[`$E = \\dfrac{hc}{\\lambda} = ${F(E,2)}\\text{ eV}$ (1)`,yes?`This is more than the work function, so photoelectrons are emitted (1)`:`This is less than the work function, so no photoelectrons are emitted (1)`]],
     ['B','Brighter light',[yes?'More photons per second, so more electrons per second; their maximum kinetic energy does not change (1)':'Still no emission: each photon still has too little energy (1)','Each electron absorbs one photon; brightness changes the number of photons, not their energy (1)']],
     ['C','Wave model fails',['There is a threshold frequency below which no electrons are emitted, however bright the light (1)','Emission is instantaneous, even in dim light; and the maximum kinetic energy depends on frequency, not intensity (1)']],
     ['X','Mistakes and misconceptions',['Thinking enough dim light, given time, will eventually release electrons.','Thinking an electron can absorb energy from several photons.']]]};
}}
