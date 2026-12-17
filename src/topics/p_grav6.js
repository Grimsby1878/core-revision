{id:'p_grav6',subj:'phys',name:'Gravitational Fields 6',sub:'Moving a satellite to a higher orbit: energy changes',gen(){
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

  const M=5.97e24,R=6.37e6,h1=RS(300,1000,50)*1e3,h2=h1+RS(500,5000,250)*1e3,m=RS(200,2000,100),r1=R+h1,r2=R+h2;
  const K1=GG*M*m/(2*r1),K2=GG*M*m/(2*r2),U1=-GG*M*m/r1,U2=-GG*M*m/r2,E1=K1+U1,E2=K2+U2;
  return{q:[`A satellite of mass ${m} kg is in a circular orbit ${Sig(h1/1000,3)} km above the Earth. It is moved to a circular orbit ${Sig(h2/1000,3)} km above the Earth. (Earth: mass 5.97 × 10²⁴ kg, radius 6.37 × 10⁶ m; G = 6.67 × 10⁻¹¹ N m² kg⁻²)`,
   {t:'a) Show that the kinetic energy of a satellite in a circular orbit of radius r is GMm/(2r).',m:2},
   {t:'b) Calculate the change in kinetic energy of the satellite.',m:2},
   {t:'c) Calculate the change in gravitational potential energy of the satellite.',m:2},
   {t:'d) Hence calculate the minimum energy that must be supplied by the rocket motors.',m:1},
   {t:'e) A student says the satellite will go faster in the higher orbit because energy was added. Comment on this.',m:1}],
  p:[['A','Show that',['$\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$, so $mv^2 = \\dfrac{GMm}{r}$ (1)','$E_k = \\tfrac12mv^2 = \\dfrac{GMm}{2r}$ (1)']],
     ['B','Change in kinetic energy',[`$E_k$: $${L(K1,3)}$ J at $r = ${L(r1,3)}$ m, $${L(K2,3)}$ J at $r = ${L(r2,3)}$ m (1)`,`Change $= ${L(K2-K1,3)}\\text{ J}$ (a decrease) (1)`]],
     ['C','Change in potential energy',[`$E_p = -\\dfrac{GMm}{r}$: $${L(U1,3)}$ J to $${L(U2,3)}$ J (1)`,`Change $= +${L(U2-U1,3)}\\text{ J}$ (1)`]],
     ['D','Energy supplied',[`$\\Delta E = ${L(U2-U1,3)} + (${L(K2-K1,3)}) = ${L(E2-E1,3)}\\text{ J}$ (1)`]],
     ['E','Faster?',['Wrong: the satellite moves more slowly in the higher orbit. The energy supplied goes into potential energy, which rises by twice as much as the kinetic energy falls (1)']],
     ['X','Mistakes and misconceptions',['Using the height instead of the orbit radius (add the Earth\'s radius).','Thinking a higher orbit means a higher speed. Higher orbits are slower.','Sign errors with negative potential energy: going up, Eₚ becomes less negative, so it increases.']]]};
}}
