{id:'p_efield4',subj:'phys',name:'Electric Fields 4',sub:'Electric force compared with gravitational force',gen(){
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

  const c=RI(0,2);let nm,q1,q2,m1,m2,r,rt,note;
  if(c===0){nm='the electron and the proton in a hydrogen atom';q1=q2=QE;m1=ME;m2=MP;r=5.3e-11;rt='5.3 × 10⁻¹¹ m';note='so gravity plays no part in holding the atom together.'}
  else if(c===1){const f=RS(1.5,3.0,0.1);nm='two protons in a nucleus';q1=q2=QE;m1=m2=MP;r=f*1e-15;rt=F(f,1)+' × 10⁻¹⁵ m';note='The electric force is repulsive, so another force (the strong nuclear force) must hold the nucleus together; gravity is far too weak.'}
  else{const f=RS(30,60,5);nm='an alpha particle and a gold nucleus';q1=2*QE;q2=79*QE;m1=6.64e-27;m2=3.27e-25;r=f*1e-15;rt=f+' × 10⁻¹⁵ m';note='so gravity can be ignored in alpha-particle scattering.'}
  const Fe=KC*q1*q2/(r*r),Fg=GG*m1*m2/(r*r),ra=Fe/Fg;
  const data=c===2?'alpha: charge +2e, mass 6.64 × 10⁻²⁷ kg; gold nucleus: charge +79e, mass 3.27 × 10⁻²⁵ kg':c===1?'proton: charge +e, mass 1.67 × 10⁻²⁷ kg':'electron mass 9.11 × 10⁻³¹ kg, proton mass 1.67 × 10⁻²⁷ kg, charge e for each';
  return{q:[`This question is about ${nm}, separated by ${rt}. (${data}; e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Calculate the size of the electric force between them.',m:2},
   {t:'b) Calculate the size of the gravitational force between them.',m:2},
   {t:'c) Calculate the ratio of the electric force to the gravitational force and comment on your answer.',m:2}],
  p:[['A','Electric force',['$F = \\dfrac{kQ_1Q_2}{r^2}$ (1)',`$F = \\dfrac{8.99\\times 10^{9}\\times ${L(q1,3)}\\times ${L(q2,3)}}{(${L(r,2)})^2} = ${L(Fe,3)}\\text{ N}$ (1)`]],
     ['B','Gravitational force',['$F = \\dfrac{Gm_1m_2}{r^2}$ (1)',`$F = \\dfrac{6.67\\times 10^{-11}\\times ${L(m1,3)}\\times ${L(m2,3)}}{(${L(r,2)})^2} = ${L(Fg,3)}\\text{ N}$ (1)`]],
     ['C','Ratio',[`$\\dfrac{F_E}{F_G} = ${L(ra,3)}$ (1)`,'The gravitational force is negligible compared with the electric force, '+note+' (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to square the separation, or squaring only the number and not the power of ten.','Using charge e for an alpha particle (it is 2e) or for a nucleus (it is Ze).','Thinking gravity holds atoms or nuclei together. Between these particles gravity is more than 10³⁵ times weaker.','Mixing up the constants: k = 8.99 × 10⁹ N m² C⁻² goes with charges, G = 6.67 × 10⁻¹¹ N m² kg⁻² goes with masses.']]]};
}}
