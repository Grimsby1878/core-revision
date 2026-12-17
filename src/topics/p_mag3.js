{id:'p_mag3',subj:'phys',name:'Magnetic Fields 3',sub:'Charged particle moving in a magnetic field',gen(){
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

  const [nm,m,q,sh,md]=Pick(['An electron',ME,QE,'electron','9.11 × 10⁻³¹ kg, charge −1.60 × 10⁻¹⁹ C'],['A proton',MP,QE,'proton','1.67 × 10⁻²⁷ kg, charge +1.60 × 10⁻¹⁹ C'],['An alpha particle',6.64e-27,2*QE,'alpha particle','6.64 × 10⁻²⁷ kg, charge +3.20 × 10⁻¹⁹ C']);
  const v=P(sh==='electron'?RS(1,9,1)*1e6:RS(1,9,1)*1e5,1),B=sh==='electron'?RS(1,9,1)*1e-4:RS(0.05,0.50,0.05),Fo=B*q*v,r=m*v/(B*q),T=2*Math.PI*m/(B*q);
  return{q:[`${nm} (mass ${md}) moves at ${Sci(v,1)} m s⁻¹ at right angles to a uniform magnetic field of flux density ${sh==='electron'?Sci(B,1):F(B,2)} T.`,
   {t:`a) Calculate the magnetic force on the ${sh}.`,m:2},
   {t:`b) Explain why the ${sh} moves in a circle.`,m:2},
   {t:'c) Calculate the radius of the circle.',m:2},
   {t:'d) Show that the time for one revolution does not depend on the speed, and calculate it.',m:3}],
  p:[['A','Force',['$F = Bqv$ (1)',`$F = ${L(B,2)}\\times ${L(q,3)}\\times ${L(v,1)} = ${L(Fo,3)}\\text{ N}$ (1)`]],
     ['B','Circular path',['The force is always at right angles to the velocity, so it changes the direction but not the speed (1)','A force of constant size perpendicular to the velocity is a centripetal force, giving circular motion (1)']],
     ['C','Radius',['$Bqv = \\dfrac{mv^2}{r}$, so $r = \\dfrac{mv}{Bq} = \\dfrac{p}{Bq}$ (1)',`$r = \\dfrac{${L(m,3)}\\times ${L(v,1)}}{${L(B,2)}\\times ${L(q,3)}} = ${L(r,3)}\\text{ m}$ (1)`]],
     ['D','Period',['$T = \\dfrac{2\\pi r}{v} = \\dfrac{2\\pi m}{Bq}$ (1)','v cancels, so T does not depend on the speed (a faster particle moves in a bigger circle) (1)',`$T = \\dfrac{2\\pi\\times ${L(m,3)}}{${L(B,2)}\\times ${L(q,3)}} = ${L(T,3)}\\text{ s}$ (1)`]],
     ['X','Mistakes and misconceptions',['Thinking the magnetic force speeds the particle up. It does no work, because it is perpendicular to the motion.','Using the charge of an electron for an alpha particle (it is 2e).',"Using the left-hand rule for an electron without reversing the current direction: conventional current is opposite to the electron's motion.",'Thinking a faster particle goes round in less time. It goes in a larger circle in the same time.']]]};
}}
