{id:'p_elev3',subj:'phys',name:'Energy Levels 3',sub:'Excitation by electron collision',gen(){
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

  const Es=[-13.6,-3.40,-1.51,-0.85],K=RS(10.5,13.5,0.1),ex=Es.filter(e=>e-Es[0]<=K),top=ex[ex.length-1],left=K-(top-Es[0]);
  return{q:[`Hydrogen atoms in the ground state (−13.6 eV) are bombarded by electrons with kinetic energy ${F(K,1)} eV. Other levels: −3.40 eV, −1.51 eV, −0.85 eV.`,
   {t:'a) Determine the highest level to which a hydrogen atom can be excited.',m:2},
   {t:'b) Calculate the minimum kinetic energy the electron has left after exciting the atom to this level.',m:1},
   {t:'c) Explain why an electron can excite an atom with part of its energy, but a photon cannot.',m:2}],
  p:[['A','Highest level',[`Energy needed to reach each level: ${Es.slice(1).map(e=>F(e-Es[0],2)).join(', ')} eV (1)`,`Highest reachable: ${F(top,2)} eV (1)`]],
     ['B','Energy left',[`$${F(K,1)} - ${F(top-Es[0],2)} = ${F(left,2)}\\text{ eV}$ (1)`]],
     ['C','Electron vs photon',['An electron can give up any part of its kinetic energy in a collision and keep the rest (1)','A photon is absorbed whole, so its energy must exactly match an energy gap (1)']],
     ['X','Mistakes and misconceptions',['Using the level energy (e.g. 3.40 eV) instead of the gap from the ground state.','Thinking photons with slightly more energy than a gap are absorbed.']]]};
}}
