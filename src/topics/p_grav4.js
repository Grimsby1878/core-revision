{id:'p_grav4',subj:'phys',name:'Gravitational Fields 4',sub:'Gravitational potential and the energy to lift a satellite',gen(){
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

  const [pl,M,R]=Pick(['Earth',5.97e24,6.37e6],['Mars',6.42e23,3.39e6],['Venus',4.87e24,6.05e6]),h=RS(300,2000,100)*1e3,m=RS(200,2000,100),V0=-GG*M/R,V1=-GG*M/(R+h),dE=m*(V1-V0),mgh=m*GG*M/(R*R)*h;
  return{q:[`A satellite of mass ${m} kg is lifted from the surface of ${pl} to a height of ${Sig(h/1000,3)} km. The planet has mass ${Sci(M,3)} kg and radius ${Sci(R,3)} m. (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`,
   {t:'a) Calculate the gravitational potential at the surface.',m:2},
   {t:`b) Calculate the gravitational potential at a height of ${Sig(h/1000,3)} km.`,m:1},
   {t:'c) Calculate the gain in gravitational potential energy of the satellite.',m:2},
   {t:'d) Explain why gravitational potential is always negative.',m:2},
   {t:'e) A student uses ΔE = mgh with the surface value of g. Explain why this gives a larger answer than in (c).',m:1}],
  p:[['A','Potential at the surface',['$V = -\\dfrac{GM}{r}$ (1)',`$V = -\\dfrac{6.67\\times 10^{-11}\\times ${L(M,3)}}{${L(R,3)}} = ${L(V0,3)}\\text{ J kg}^{-1}$ (1)`]],
     ['B','Potential at height',[`$V = -\\dfrac{GM}{${L(R+h,3)}} = ${L(V1,3)}\\text{ J kg}^{-1}$ (1)`]],
     ['C','Gain in energy',['$\\Delta E = m\\Delta V$ (1)',`$\\Delta E = ${m}\\times (${L(V1,3)} - (${L(V0,3)})) = ${L(dE,3)}\\text{ J}$ (1)`]],
     ['D','Negative potential',['Potential is zero at infinity (1)','Gravity is attractive, so work must be done on a mass to move it away to infinity; it has less energy anywhere closer, so the potential is negative (1)']],
     ['E','Why mgh is too big',[`$mgh = ${L(mgh,3)}$ J. g gets smaller with height, so using the surface value overestimates the work done (1)`]],
     ['X','Mistakes and misconceptions',['Losing the minus signs: ΔV = V(final) − V(initial), which is positive when moving away from the planet.','Using mgh over large heights. It only works where g is roughly constant.','Thinking potential is zero at the surface. For these calculations it is zero at infinity.','Using 1/r² for potential. Potential goes as 1/r; field strength goes as 1/r².']]]};
}}
