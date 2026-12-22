{id:'p_nuc1',subj:'phys',name:'Nuclear Energy 1',sub:'Mass defect and binding energy per nucleon',gen(){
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

  const [nm,A,Z,mnuc]=Pick(['helium-4',4,2,4.001506],['carbon-12',12,6,11.996709],['oxygen-16',16,8,15.990526],['iron-56',56,26,55.920663],['uranium-235',235,92,234.993422]),mp=1.007276,mnn=1.008665,N=A-Z,tot=Z*mp+N*mnn,dm=tot-mnuc,BE=dm*931.5,be=BE/A;
  return{q:[`The mass of ${/^[aeiou]/.test(nm)?'an':'a'} ${nm} nucleus is ${mnuc} u. (proton mass = 1.007276 u, neutron mass = 1.008665 u, 1 u = 931.5 MeV/c² = 1.66 × 10⁻²⁷ kg)`,
   {t:'a) State the numbers of protons and neutrons in the nucleus.',m:1},
   {t:'b) Calculate the mass defect.',m:2},
   {t:'c) Calculate the binding energy in MeV and in joules.',m:2},
   {t:'d) Calculate the binding energy per nucleon.',m:1},
   {t:'e) Explain what is meant by binding energy.',m:1}],
  p:[['A','Nucleons',[`${Z} protons and ${N} neutrons (1)`]],
     ['B','Mass defect',[`Mass of separate nucleons $= ${Z}\\times 1.007276 + ${N}\\times 1.008665 = ${F(tot,6)}\\text{ u}$ (1)`,`$\\Delta m = ${F(tot,6)} - ${mnuc} = ${F(dm,6)}\\text{ u}$ (1)`]],
     ['C','Binding energy',[`$${F(dm,6)}\\times 931.5 = ${Sig(BE,4)}\\text{ MeV}$ (1)`,`$= ${Sig(BE,4)}\\times 1.60\\times 10^{-13} = ${L(BE*1.6e-13,3)}\\text{ J}$ (1)`]],
     ['D','Per nucleon',[`$\\dfrac{${Sig(BE,4)}}{${A}} = ${F(be,2)}\\text{ MeV per nucleon}$ (1)`]],
     ['E','Meaning',['The energy needed to separate a nucleus completely into its individual protons and neutrons (1)']],
     ['X','Mistakes and misconceptions',['Thinking binding energy is energy stored in the nucleus that it gives out. It is the energy needed to pull it apart.','Rounding the masses too early: the mass defect is a small difference of large numbers, so keep all the decimal places.','Using atomic masses (with electrons) when the question gives nuclear masses.']]]};
}}
