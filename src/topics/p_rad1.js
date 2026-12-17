{id:'p_rad1',subj:'phys',name:'Radioactivity 1',sub:'Decay equations: alpha, beta-minus, beta-plus',gen(){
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

  const [X,A,Z,ty,Y,A2,Z2]=Pick(['U',238,92,'α','Th',234,90],['Ra',226,88,'α','Rn',222,86],['Po',210,84,'α','Pb',206,82],['Am',241,95,'α','Np',237,93],['C',14,6,'β⁻','N',14,7],['Sr',90,38,'β⁻','Y',90,39],['K',40,19,'β⁻','Ca',40,20],['I',131,53,'β⁻','Xe',131,54],['Na',22,11,'β⁺','Ne',22,10],['F',18,9,'β⁺','O',18,8]);
  const nu=s=>`{}^{${A}}_{${Z}}\\text{${X}}`,em=ty==='α'?'{}^{4}_{2}\\alpha':ty==='β⁻'?'{}^{0}_{-1}\\beta + \\bar{\\nu}_e':'{}^{0}_{+1}\\beta + \\nu_e';
  return{q:[`The nucleus ${X}-${A} (proton number ${Z}) decays by ${ty} emission to form an isotope of ${Y}.`,
   {t:'a) Write a balanced nuclear equation for the decay.',m:3},
   {t:'b) State the changes in the nucleon number and the proton number.',m:1},
   {t:`c) State what happens inside the nucleus during ${ty} decay.`,m:1},
   {t:'d) Explain why the emitted particles have '+(ty==='α'?'a single kinetic energy (a line spectrum)':'a continuous range of kinetic energies')+'.',m:1}],
  p:[['A','Equation',[`$$${nu()} \\rightarrow {}^{${A2}}_{${Z2}}\\text{${Y}} + ${em}$$`,'Correct daughter nucleus (1); correct emitted particle (1); '+(ty==='α'?'nucleon and proton numbers balance (1)':'(anti)neutrino included and numbers balance (1)')]],
     ['B','Changes',[ty==='α'?'Nucleon number falls by 4 and proton number falls by 2 (1)':ty==='β⁻'?'Nucleon number unchanged; proton number rises by 1 (1)':'Nucleon number unchanged; proton number falls by 1 (1)']],
     ['C','Inside the nucleus',[ty==='α'?'Two protons and two neutrons leave together as a helium nucleus (1)':ty==='β⁻'?'A neutron changes into a proton, emitting an electron and an electron antineutrino (a down quark changes to an up quark) (1)':'A proton changes into a neutron, emitting a positron and an electron neutrino (an up quark changes to a down quark) (1)']],
     ['D','Energies',[ty==='α'?'Only two products share the energy, so momentum conservation fixes the share each gets (1)':'The energy is shared between three particles (β, (anti)neutrino and nucleus) in varying proportions (1)']],
     ['X','Mistakes and misconceptions',['Thinking a beta particle is an electron from the electron shells. It is created in the nucleus.','Forgetting the neutrino or antineutrino in beta decay (beta-minus emits an antineutrino, beta-plus a neutrino).','Getting the beta particle\'s proton number wrong: −1 for β⁻, +1 for β⁺.','Thinking gamma emission changes the element. It changes neither A nor Z.']]]};
}}
