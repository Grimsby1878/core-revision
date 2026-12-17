{id:'p_part2',subj:'phys',name:'Particle Physics 2',sub:'Linear accelerator: drift tubes and alternating p.d.',gen(){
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

  const f=RS(5,50,5)*1e6,V0=RS(50,300,10)*1e3,KE1=RS(0.5,3.0,0.5)*1e6*QE,v=Math.sqrt(2*KE1/MP),Lt=v/(2*f),n=RI(5,20),KEn=KE1/QE/1e6+n*V0/1e6;
  return{q:[`In a linear accelerator, protons travel through a line of metal drift tubes connected to an alternating p.d. of frequency ${Sig(f/1e6,3)} MHz and peak value ${Sig(V0/1000,3)} kV. A proton enters one tube with kinetic energy ${F(KE1/QE/1e6,1)} MeV. (proton mass 1.67 × 10⁻²⁷ kg)`,
   {t:'a) Calculate the speed of the proton.',m:2},
   {t:'b) Explain why the proton must spend half a period of the alternating p.d. inside each tube, and calculate the length of this tube.',m:3},
   {t:`c) Calculate the maximum kinetic energy of the proton, in MeV, after it crosses ${n} more gaps.`,m:2},
   {t:'d) Explain why the tubes get longer along the accelerator.',m:1}],
  p:[['A','Speed',[`$E_k = ${F(KE1/QE/1e6,1)}\\times 1.60\\times 10^{-13} = ${L(KE1,3)}\\text{ J}$ (1)`,`$v = \\sqrt{\\dfrac{2E_k}{m}} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['B','Tube length',['Inside a tube there is no field; while the proton is inside, the p.d. reverses so that it is accelerated at the next gap (1)',`Time $= \\dfrac{1}{2f} = ${L(1/(2*f),3)}\\text{ s}$ (1)`,`$L = v\\times\\dfrac{1}{2f} = ${L(Lt,3)}\\text{ m}$ (1)`]],
     ['C','Energy',[`Each gap adds up to ${Sig(V0/1000,3)} keV $= ${F(V0/1e6,3)}$ MeV (1)`,`$E_k = ${F(KE1/QE/1e6,1)} + ${n}\\times ${F(V0/1e6,3)} = ${F(KEn,2)}\\text{ MeV}$ (1)`]],
     ['D','Longer tubes',['The protons go faster after each gap, but the time in each tube must stay at half a period, so each tube must be longer (1)']],
     ['X','Mistakes and misconceptions',['Thinking the protons are accelerated inside the tubes. They are accelerated only in the gaps.','Using the whole period instead of half a period.','Forgetting that the energy gained per gap is eV in electronvolts: 1 V across a gap gives 1 eV.']]]};
}}
