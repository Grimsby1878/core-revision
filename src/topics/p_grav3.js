{id:'p_grav3',subj:'phys',name:'Gravitational Fields 3',sub:'Kepler: T² ∝ r³ and the "stationary" orbit',gen(){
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

  const [pl,M,R,Th]=Pick(['Earth',5.97e24,6.37e6,23.9],['Mars',6.42e23,3.39e6,24.6],['Jupiter',1.90e27,6.99e7,9.93],['Saturn',5.68e26,5.82e7,10.7]);
  const T=Th*3600,r=Math.cbrt(GG*M*T*T/(4*Math.PI**2)),h=r-R,v=2*Math.PI*r/T,T2=Pick(2,3,4,8),rr=Math.cbrt(T2*T2);
  return{q:[`${pl} has mass ${Sci(M,3)} kg and radius ${Sci(R,3)} m, and it spins once on its axis every ${Th} hours. A satellite is to be placed in an orbit in which it stays above the same point on the planet's surface. (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`,
   {t:'a) Show that for a circular orbit T² ∝ r³.',m:3},
   {t:'b) Calculate the height of the orbit above the surface.',m:3},
   {t:'c) Calculate the orbital speed of the satellite.',m:1},
   {t:'d) State two other conditions, besides the period, that the orbit must meet.',m:2},
   {t:`e) Another satellite has a period ${T2} times as long. Calculate how many times larger its orbital radius is.`,m:1}],
  p:[['A','Show that',['$\\dfrac{GMm}{r^2} = \\dfrac{mv^2}{r}$ (1)','$v = \\dfrac{2\\pi r}{T}$, so $\\dfrac{GM}{r^2} = \\dfrac{4\\pi^2 r}{T^2}$ (1)','$T^2 = \\dfrac{4\\pi^2}{GM}r^3$, and $\\dfrac{4\\pi^2}{GM}$ is constant, so $T^2 \\propto r^3$ (1)']],
     ['B','Height',[`$T = ${Th}\\times 3600 = ${L(T,3)}\\text{ s}$ (1)`,`$r = \\sqrt[3]{\\dfrac{GMT^2}{4\\pi^2}} = ${L(r,3)}\\text{ m}$ (1)`,`$h = r - R = ${L(h,3)}\\text{ m}$ (1)`]],
     ['C','Speed',[`$v = \\dfrac{2\\pi r}{T} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['D','Other conditions',['The orbit must be above the equator (in the equatorial plane) (1)','It must go round in the same direction as the planet spins (1)']],
     ['E','Longer period',[`$r \\propto T^{2/3}$, so $r$ is $${T2}^{2/3} = ${F(rr,2)}$ times larger (1)`]],
     ['X','Mistakes and misconceptions',['Giving r (from the centre) as the height above the surface.','Leaving T in hours.','Thinking a stationary satellite is not moving. It moves at high speed; it just keeps pace with the planet\'s rotation.','Thinking heavier satellites need a different orbit. The satellite\'s mass cancels.']]]};
}}
