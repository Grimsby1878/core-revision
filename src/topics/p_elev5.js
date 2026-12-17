{id:'p_elev5',subj:'phys',name:'Energy Levels 5',sub:'Fluorescent lamp: ultraviolet to visible',gen(){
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

  const h=6.63e-34,c=3e8,Euv=Pick(4.89,6.70),lam=h*c/(Euv*QE),vis=Pick(430,545,610)*1e-9,Ev=h*c/vis/QE,lost=Euv-Ev;
  return{q:[`In a fluorescent tube, mercury atoms emit photons of energy ${Euv} eV. The coating on the tube absorbs these and emits visible light of wavelength ${F(vis*1e9,0)} nm. (h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Calculate the wavelength of the mercury photons and state the region of the spectrum.',m:2},
   {t:'b) Calculate the energy of a visible photon in eV.',m:1},
   {t:'c) Explain how the coating can emit lower-energy photons, and what happens to the rest of the energy.',m:2},
   {t:'d) Explain how the mercury atoms are excited in the first place.',m:1}],
  p:[['A','Mercury photons',[`$\\lambda = \\dfrac{hc}{E} = ${L(lam,3)}\\text{ m}$ (1)`,'Ultraviolet (1)']],
     ['B','Visible photon',[`$E = ${F(Ev,2)}\\text{ eV}$ (1)`]],
     ['C','Coating',['The coating atoms are excited to a high level and fall back in several smaller steps, one of which gives the visible photon (1)',`The remaining ${F(lost,2)} eV is emitted as other (e.g. infrared) photons or heats the coating (1)`]],
     ['D','Excitation',['Electrons accelerated through the gas collide with mercury atoms, giving them energy to excite their electrons (1)']],
     ['X','Mistakes and misconceptions',['Thinking the coating "slows down" UV light into visible light.','Thinking one UV photon makes several visible photons each with the full energy.']]]};
}}
