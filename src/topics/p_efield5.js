{id:'p_efield5',subj:'phys',name:'Electric Fields 5',sub:'Alpha particle: distance of closest approach to a nucleus',gen(){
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

  const [el,Z]=Pick(['gold',79],['silver',47],['platinum',78],['lead',82],['copper',29],['tin',50]),K=RS(3.0,8.0,0.1),KJ=K*1.60e-13,rr=KC*2*QE*Z*QE/KJ,E=KC*Z*QE/(rr*rr),Fo=2*QE*E;
  return{q:[`An alpha particle with kinetic energy ${F(K,1)} MeV travels directly towards a ${el} nucleus (proton number ${Z}). Assume the nucleus does not move. (1 MeV = 1.60 × 10⁻¹³ J, e = 1.60 × 10⁻¹⁹ C)`,
   {t:'a) Convert the kinetic energy of the alpha particle to joules.',m:1},
   {t:'b) Calculate the distance of closest approach to the centre of the nucleus.',m:3},
   {t:'c) Calculate the electric field strength due to the nucleus at this distance.',m:2},
   {t:'d) Calculate the force on the alpha particle at the point of closest approach.',m:1},
   {t:'e) Explain why this distance is an upper limit for the radius of the nucleus.',m:1}],
  p:[['A','Energy in joules',[`$${F(K,1)}\\times 1.60\\times 10^{-13} = ${L(KJ,3)}\\text{ J}$ (1)`]],
     ['B','Closest approach',['At closest approach all the kinetic energy has become electric potential energy: $E_k = \\dfrac{kQq}{r}$ (1)',`$Q = ${Z}e$ and $q = 2e$ (1)`,`$r = \\dfrac{8.99\\times 10^{9}\\times ${Z}\\times 2\\times (1.60\\times 10^{-19})^2}{${L(KJ,3)}} = ${L(rr,3)}\\text{ m}$ (1)`]],
     ['C','Field strength',['$E = \\dfrac{kQ}{r^2}$ (1)',`$E = \\dfrac{8.99\\times 10^{9}\\times ${Z}\\times 1.60\\times 10^{-19}}{(${L(rr,3)})^2} = ${L(E,3)}\\text{ N C}^{-1}$ (1)`]],
     ['D','Force',[`$F = EQ = ${L(E,3)}\\times 3.20\\times 10^{-19} = ${L(Fo,3)}\\text{ N}$ (1)`]],
     ['E','Upper limit',['The alpha particle is turned back before it touches the nucleus, so the nuclear radius must be smaller than (or at most equal to) this distance (1)']],
     ['X','Mistakes and misconceptions',['Using charge e for the alpha particle. It has two protons, so its charge is +2e.','Forgetting to convert MeV to J.','Thinking the alpha particle still has kinetic energy at closest approach. In a head-on approach it stops for an instant.','Using the 1/r² formula for energy. Potential energy goes as 1/r; force and field go as 1/r².']]]};
}}
