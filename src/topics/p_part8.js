{id:'p_part8',subj:'phys',name:'Particle Physics 8',sub:'Collider energies: MeV/c², TeV and colliding beams',gen(){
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

  const E=Pick(3.5,4,6.5,6.8,7),mp=938.3,KEJ=E*1e12*QE,ratio=E*1e6/mp,[nm,mG]=Pick(['Higgs boson',125],['Z boson',91.2],['W boson',80.4],['top quark',173]),mkg=mG*1e9*QE/9e16;
  return{q:[`In a collider, two beams of protons travel in opposite directions, each proton with kinetic energy ${E} TeV. The rest energy of a proton is 938.3 MeV. (c = 3.00 × 10⁸ m s⁻¹, e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Calculate the kinetic energy of one proton in joules.',m:1},
   {t:'b) Calculate how many times greater this is than the proton\'s rest energy.',m:1},
   {t:`c) The ${nm} has a mass of ${mG} GeV/c². Convert this to kg.`,m:2},
   {t:'d) Explain why colliding two beams head-on makes more energy available for creating new particles than firing one beam at a stationary target.',m:2}],
  p:[['A','Energy in J',[`$E = ${E}\\times 10^{12}\\times 1.60\\times 10^{-19} = ${L(KEJ,3)}\\text{ J}$ (1)`]],
     ['B','Ratio',[`$\\dfrac{${E}\\times 10^{6}\\text{ MeV}}{938.3\\text{ MeV}} = ${L(ratio,3)}$ (1)`]],
     ['C','Mass in kg',[`$E = ${mG}\\times 10^{9}\\times 1.60\\times 10^{-19} = ${L(mG*1e9*QE,3)}\\text{ J}$ (1)`,`$m = \\dfrac{E}{c^2} = ${L(mkg,3)}\\text{ kg}$ (1)`]],
     ['D','Colliding beams',['In a head-on collision of equal beams the total momentum is zero, so the products can be at rest and all the kinetic energy is available to make new particles (1)','With a fixed target, momentum must be conserved, so the products must keep moving and much of the energy stays as their kinetic energy (1)']],
     ['X','Mistakes and misconceptions',['Mixing up MeV, GeV and TeV (each is 1000 times the last).','Thinking a mass in GeV/c² is an energy. Multiply by c² (or use E = mc²) to switch between them.','Thinking energy is "used up" in creating particles. It becomes the rest energy of the new particles.']]]};
}}
