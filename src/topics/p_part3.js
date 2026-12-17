{id:'p_part3',subj:'phys',name:'Particle Physics 3',sub:'Cyclotron: frequency and maximum energy',gen(){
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

  const [nm,m,q]=Pick(['protons',MP,QE],['deuterons',3.34e-27,QE],['alpha particles',6.64e-27,2*QE]),B=RS(0.5,1.8,0.1),R=RS(0.3,1.0,0.1),f=B*q/(2*Math.PI*m),p=B*q*R,KE=p*p/(2*m);
  return{q:[`A cyclotron accelerates ${nm} (mass ${Sci(m,3)} kg, charge ${Sci(q,3)} C). The magnetic flux density is ${F(B,1)} T and the radius of the dees is ${F(R,1)} m.`,
   {t:'a) Show that the time for one revolution does not depend on the speed.',m:2},
   {t:'b) Calculate the frequency of the alternating p.d. needed.',m:2},
   {t:'c) Calculate the maximum kinetic energy of the particles, in MeV.',m:3},
   {t:'d) Explain why a cyclotron cannot accelerate particles to speeds close to the speed of light.',m:1}],
  p:[['A','Period',['$Bqv = \\dfrac{mv^2}{r}$ gives $r = \\dfrac{mv}{Bq}$ (1)','$T = \\dfrac{2\\pi r}{v} = \\dfrac{2\\pi m}{Bq}$, which does not contain v (1)']],
     ['B','Frequency',[`$f = \\dfrac{Bq}{2\\pi m} = \\dfrac{${F(B,1)}\\times ${L(q,3)}}{2\\pi\\times ${L(m,3)}}$ (1)`,`$f = ${L(f,3)}\\text{ Hz}$ (1)`]],
     ['C','Maximum energy',[`At the edge $p = BqR = ${F(B,1)}\\times ${L(q,3)}\\times ${F(R,1)} = ${L(p,3)}\\text{ kg m s}^{-1}$ (1)`,`$E_k = \\dfrac{p^2}{2m} = ${L(KE,3)}\\text{ J}$ (1)`,`$= ${F(KE/1.6e-13,1)}\\text{ MeV}$ (1)`]],
     ['D','Limit',['At high speeds the mass increases (relativistic effects), so the period increases and the particles get out of step with the fixed-frequency p.d. (1)']],
     ['X','Mistakes and misconceptions',['Thinking the magnetic field speeds the particles up. The electric field across the gap does that; the magnetic field only bends the path.','Forgetting that an alpha particle has charge 2e.','Using E = ½mv² with v from v = fR instead of v = 2πfR.']]]};
}}
