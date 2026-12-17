{id:'p_part6',subj:'phys',name:'Particle Physics 6',sub:'Conservation laws: is this interaction possible?',gen(){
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

  const P_={'p':['p',1,1,0,0],'n':['n',0,1,0,0],'pi+':['π⁺',1,0,0,0],'pi-':['π⁻',-1,0,0,0],'pi0':['π⁰',0,0,0,0],'e-':['e⁻',-1,0,1,0],'e+':['e⁺',1,0,-1,0],'ve':['νₑ',0,0,1,0],'vbe':['ν̄ₑ',0,0,-1,0],'mu-':['μ⁻',-1,0,0,1],'mu+':['μ⁺',1,0,0,-1],'vm':['ν_μ',0,0,0,1],'vbm':['ν̄_μ',0,0,0,-1]};
  const R=Pick([['n'],['p','e-','vbe']],[['p','p'],['p','p','pi0']],[['pi+'],['mu+','vm']],[['p','pi-'],['n','pi0']],[['n'],['p','e-']],[['p'],['pi+','pi0']],[['mu-'],['e-','vbe','vm']],[['p','p'],['p','n','pi+']],[['p','e-'],['n','ve']],[['pi-','p'],['n','e+']],[['mu-'],['e-','ve']]);
  const sum=(s,k)=>s.reduce((a,x)=>a+P_[x][k],0),nm=s=>s.map(x=>P_[x][0]).join(' + '),lab=['charge','baryon number','electron lepton number','muon lepton number'];
  const rows=[1,2,3,4].map(k=>[lab[k-1],sum(R[0],k),sum(R[1],k)]),ok=rows.every(r=>r[1]===r[2]),bad=rows.filter(r=>r[1]!==r[2]).map(r=>r[0]);
  const f=x=>x>0?'+'+x:x<0?'−'+(-x):'0';
  return{q:[`Consider the interaction: ${nm(R[0])} → ${nm(R[1])}`,
   {t:'a) Show whether charge is conserved.',m:1},
   {t:'b) Show whether baryon number is conserved.',m:1},
   {t:'c) Show whether lepton number is conserved.',m:2},
   {t:'d) State whether the interaction is possible, and give a reason.',m:1}],
  p:[['A','Charge',[`Before ${f(rows[0][1])}, after ${f(rows[0][2])}: ${rows[0][1]===rows[0][2]?'conserved':'not conserved'} (1)`]],
     ['B','Baryon number',[`Before ${f(rows[1][1])}, after ${f(rows[1][2])}: ${rows[1][1]===rows[1][2]?'conserved':'not conserved'} (1)`]],
     ['C','Lepton number',[`Electron lepton number: before ${f(rows[2][1])}, after ${f(rows[2][2])} (1)`,`Muon lepton number: before ${f(rows[3][1])}, after ${f(rows[3][2])}; ${rows[2][1]===rows[2][2]&&rows[3][1]===rows[3][2]?'both conserved':'not conserved'} (1)`]],
     ['D','Possible?',[ok?'Possible: charge, baryon number and lepton number are all conserved (1)':`Not possible: ${bad.join(' and ')} ${bad.length>1?'are':'is'} not conserved (1)`]],
     ['X','Mistakes and misconceptions',['Giving antiparticles the same numbers as particles. Antiparticles have opposite charge, baryon number and lepton number.','Treating mesons as baryons: mesons (like pions) have baryon number 0.','Mixing electron and muon lepton numbers: each must be conserved separately.','Thinking a reaction is possible just because charge balances.']]]};
}}
