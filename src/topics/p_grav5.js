{id:'p_grav5',subj:'phys',name:'Gravitational Fields 5',sub:'Escape velocity and orbital speed',gen(){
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

  const [pl,M,R]=Pick(['Earth',5.97e24,6.37e6],['Mars',6.42e23,3.39e6],['the Moon',7.35e22,1.74e6],['Mercury',3.30e23,2.44e6],['Venus',4.87e24,6.05e6]),ve=Math.sqrt(2*GG*M/R),vo=Math.sqrt(GG*M/R),m=RS(100,5000,100),E=GG*M*m/R;
  return{q:[`${pl[0].toUpperCase()+pl.slice(1)} has mass ${Sci(M,3)} kg and radius ${Sci(R,3)} m. Ignore air resistance and the rotation of the planet. (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`,
   {t:`a) Calculate the minimum energy needed for a ${m} kg probe on the surface to escape completely from the gravitational field of ${pl}.`,m:2},
   {t:'b) Show that the escape speed is v = √(2GM/R), and calculate it.',m:3},
   {t:'c) Calculate the speed needed for a circular orbit just above the surface.',m:2},
   {t:'d) Explain why the escape speed does not depend on the mass of the probe.',m:1}],
  p:[['A','Energy to escape',['Energy needed = $m\\times$ (rise in potential from $-\\dfrac{GM}{R}$ to 0) $= \\dfrac{GMm}{R}$ (1)',`$E = \\dfrac{6.67\\times 10^{-11}\\times ${L(M,3)}\\times ${m}}{${L(R,3)}} = ${L(E,3)}\\text{ J}$ (1)`]],
     ['B','Escape speed',['$\\tfrac12mv^2 = \\dfrac{GMm}{R}$ (1)','$v = \\sqrt{\\dfrac{2GM}{R}}$ (1)',`$v = ${L(ve,3)}\\text{ m s}^{-1}$ (1)`]],
     ['C','Orbital speed',['$\\dfrac{GMm}{R^2} = \\dfrac{mv^2}{R}$, so $v = \\sqrt{\\dfrac{GM}{R}}$ (1)',`$v = ${L(vo,3)}\\text{ m s}^{-1}$ (escape speed is $\\sqrt2$ times larger) (1)`]],
     ['D','No mass dependence',['Both the kinetic energy and the energy needed are proportional to m, so m cancels (1)']],
     ['X','Mistakes and misconceptions',['Thinking a rocket must reach escape speed to leave the planet. Escape speed is for an object with no further thrust; a rocket keeps firing.','Mixing up escape speed and orbital speed (they differ by a factor of √2).','Thinking heavier objects need a higher escape speed. They need more energy, but the same speed.','Using E = mgh with the surface value of g. g falls with height, so the energy needed is GMm/R, not mg × (a huge height).']]]};
}}
