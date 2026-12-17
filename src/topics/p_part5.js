{id:'p_part5',subj:'phys',name:'Particle Physics 5',sub:'Pair production and annihilation',gen(){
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

  const [nm,anti,mMeV]=Pick(['electron','positron',0.511],['muon','antimuon',105.7],['proton','antiproton',938.3]),Emin=2*mMeV,EJ=Emin*1.6e-13,f=EJ/6.63e-34,lam=3e8/f,ex=RS(0.1,2.0,0.1)*mMeV;
  return{q:[`A ${nm} has a rest mass of ${mMeV} MeV/c². (h = 6.63 × 10⁻³⁴ J s, c = 3.00 × 10⁸ m s⁻¹, 1 MeV = 1.60 × 10⁻¹³ J)`,
   {t:`a) Calculate the minimum energy of a photon that can produce a ${nm}–${anti} pair.`,m:2},
   {t:'b) Calculate the frequency and wavelength of this photon.',m:2},
   {t:'c) Explain why pair production must happen near a nucleus.',m:1},
   {t:`d) A ${nm} and an ${anti} at rest annihilate. State the energy of each photon produced and explain why two photons are needed.`,m:2}],
  p:[['A','Minimum energy',[`The photon must supply the rest energy of both particles: $2\\times ${mMeV} = ${Sig(Emin,4)}\\text{ MeV}$ (1)`,`$= ${L(EJ,3)}\\text{ J}$ (1)`]],
     ['B','Frequency and wavelength',[`$f = \\dfrac{E}{h} = ${L(f,3)}\\text{ Hz}$ (1)`,`$\\lambda = \\dfrac{c}{f} = ${L(lam,3)}\\text{ m}$ (1)`]],
     ['C','Near a nucleus',['The nucleus takes some momentum, so that both energy and momentum can be conserved (1)']],
     ['D','Annihilation',[`Each photon has energy ${mMeV} MeV (1)`,'The total momentum before is zero, so two photons moving in opposite directions are needed to conserve momentum (1)']],
     ['X','Mistakes and misconceptions',['Using only one particle\'s rest energy for pair production.','Thinking the antiparticle has opposite mass. It has the same mass and opposite charge.','Thinking annihilation destroys energy. The mass is converted to photon energy.']]]};
}}
