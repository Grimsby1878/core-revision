{id:'p_part7',subj:'phys',name:'Particle Physics 7',sub:'Quarks: charge and type of hadrons',gen(){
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

  const Q={u:[2,1],d:[-1,1],s:[-1,1],U:[-2,-1],D:[1,-1],S:[1,-1]},nmq={u:'u',d:'d',s:'s',U:'ū',D:'d̄',S:'s̄'};
  const [nm,qs]=Pick(['proton','uud'],['neutron','udd'],['Λ⁰ (lambda)','uds'],['Σ⁺ (sigma-plus)','uus'],['Ξ⁰ (xi-zero)','uss'],['Ω⁻ (omega-minus)','sss'],['π⁺ (pion)','uD'],['π⁻ (pion)','dU'],['K⁺ (kaon)','uS'],['K⁰ (kaon)','dS']);
  const ch=[...qs].reduce((a,c)=>a+Q[c][0],0)/3,B=[...qs].reduce((a,c)=>a+Q[c][1],0)/3,ty=qs.length===3?'baryon':'meson',anti=[...qs].map(c=>nmq[c===c.toLowerCase()?c.toUpperCase():c.toLowerCase()]).join(''),qn=[...qs].map(c=>nmq[c]).join('');
  const fr=x=>x===2?'+⅔':x===-1?'−⅓':x===-2?'−⅔':'+⅓';
  return{q:[`The ${nm} has quark composition ${qn}. (Quark charges: u +⅔e, d −⅓e, s −⅓e; antiquarks have the opposite charge.)`,
   {t:'a) Calculate the charge of the particle.',m:2},
   {t:'b) State its baryon number and whether it is a baryon or a meson.',m:2},
   {t:'c) Give the quark composition of its antiparticle.',m:1},
   {t:'d) State why a particle cannot be made of exactly two quarks (rather than a quark and an antiquark).',m:1}],
  p:[['A','Charge',[`${[...qs].map(c=>fr(Q[c][0])).join(' ')} (1)`,`Total charge $= ${ch===0?"0":(ch>0?"+":"-")+(Math.abs(ch)===1?"":Math.abs(ch))+"e"}$ (1)`]],
     ['B','Type',[`Baryon number $= ${B}$ (each quark ⅓, each antiquark −⅓) (1)`,`It is a ${ty}: ${ty==='baryon'?'three quarks':'a quark and an antiquark'} (1)`]],
     ['C','Antiparticle',[`${anti} (1)`]],
     ['D','Two quarks',['Its charge would not be a whole number of e (and its baryon number would be ⅔), so it is not allowed (1)']],
     ['X','Mistakes and misconceptions',['Forgetting that antiquarks have the opposite charge (ū is −⅔e, d̄ is +⅓e).','Thinking mesons are made of two quarks. They are a quark–antiquark pair.','Thinking the neutron has no quarks with charge. It has charged quarks whose charges add to zero.']]]};
}}
