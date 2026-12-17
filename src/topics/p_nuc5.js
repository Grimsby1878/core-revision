{id:'p_nuc5',subj:'phys',name:'Nuclear Energy 5',sub:'The binding energy per nucleon curve: fission and fusion',gen(){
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

  const L1=Pick(['²H',2,1.11],['³H',3,2.83],['⁶Li',6,5.33]),L2=Pick(['⁴He',4,7.07],['⁷Li',7,5.61]),Hv=Pick(['²³⁵U',235,7.59],['²³⁹Pu',239,7.56]),Md=Pick(['⁵⁶Fe',56,8.79],['⁶²Ni',62,8.79],['⁹⁰Sr',90,8.70]);
  return{q:[`Binding energies per nucleon (MeV): ${L1[0]} ${L1[2]}, ${L2[0]} ${L2[2]}, ${Md[0]} ${Md[2]}, ${Hv[0]} ${Hv[2]}.`,
   {t:'a) State which of these nuclei is the most stable. Give a reason.',m:1},
   {t:`b) Calculate the total binding energy of ${Hv[0]}.`,m:1},
   {t:'c) Explain why energy can be released by the fission of heavy nuclei and by the fusion of light nuclei.',m:3},
   {t:`d) Describe the shape of the graph of binding energy per nucleon against nucleon number.`,m:2}],
  p:[['A','Most stable',[`${Md[0]}: it has the highest binding energy per nucleon (1)`]],
     ['B','Total binding energy',[`$${Hv[1]}\\times ${Hv[2]} = ${Sig(Hv[1]*Hv[2],4)}\\text{ MeV}$ (1)`]],
     ['C','Why energy is released',['Energy is released when the products have a greater total binding energy than the reactants (a greater mass defect) (1)','Splitting a heavy nucleus gives medium-sized nuclei with higher binding energy per nucleon (1)','Joining light nuclei gives a nucleus with higher binding energy per nucleon; the graph rises steeply for light nuclei (1)']],
     ['D','Shape',['Rises steeply from hydrogen to a peak near iron/nickel (A ≈ 56–62, about 8.8 MeV) (1)','Then falls slowly for heavier nuclei (about 7.6 MeV for uranium) (1)']],
     ['X','Mistakes and misconceptions',['Thinking a nucleus with a larger total binding energy is always more stable. Compare the binding energy per nucleon.','Thinking energy is released by breaking bonds. Energy is released because the products are more tightly bound.','Thinking iron could release energy by fission or fusion. It is at the peak, so neither releases energy.']]]};
}}
