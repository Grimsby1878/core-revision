{id:'p_grav1',subj:'phys',name:'Gravitational Fields 1',sub:'Field strength at the surface and above a planet',gen(){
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

  const [pl,M,R]=Pick(['Earth',5.97e24,6.37e6],['Mars',6.42e23,3.39e6],['Venus',4.87e24,6.05e6],['Mercury',3.30e23,2.44e6],['the Moon',7.35e22,1.74e6]);
  const h=RS(200,2000,100)*1e3,g0=GG*M/(R*R),r=R+h,gh=GG*M/(r*r),r2=R*Math.SQRT2;
  return{q:[`${pl[0].toUpperCase()+pl.slice(1)} has mass ${Sci(M,3)} kg and radius ${Sci(R,3)} m. (G = 6.67 × 10⁻¹¹ N m² kg⁻²)`,
   {t:`a) Calculate the gravitational field strength at the surface of ${pl}.`,m:2},
   {t:`b) Calculate the gravitational field strength at a height of ${Sig(h/1000,3)} km above the surface.`,m:2},
   {t:'c) Calculate the height above the surface at which the field strength is half its surface value.',m:2},
   {t:`d) A student says that an astronaut orbiting ${pl} at a height of ${Sig(h/1000,3)} km is weightless because there is no gravity there. Explain why the student is wrong.`,m:2}],
  p:[['A','Surface',['$g = \\dfrac{GM}{r^2}$ (1)',`$g = \\dfrac{6.67\\times 10^{-11}\\times ${L(M,3)}}{(${L(R,3)})^2} = ${L(g0,3)}\\text{ N kg}^{-1}$ (1)`]],
     ['B','At height',[`$r = ${L(R,3)} + ${L(h,3)} = ${L(r,3)}\\text{ m}$ (from the centre) (1)`,`$g = \\dfrac{6.67\\times 10^{-11}\\times ${L(M,3)}}{(${L(r,3)})^2} = ${L(gh,3)}\\text{ N kg}^{-1}$ (1)`]],
     ['C','Half the surface value',['$g \\propto \\dfrac1{r^2}$, so half the field strength needs $r = \\sqrt2\\,R$ (1)',`$r = ${L(r2,3)}\\text{ m}$, so the height is $${L(r2-R,3)}\\text{ m}$ (1)`]],
     ['D','Weightless?',[`The field strength there is still about ${F(gh/g0*100,0)}% of its surface value, so there is a large gravitational force (1)`,'The astronaut and the craft are both in free fall (the gravitational force provides the centripetal force), so there is no contact force and they feel weightless (1)']],
     ['X','Mistakes and misconceptions',['Using the height above the surface as r. Always measure r from the centre of the planet.','Thinking g halves when the distance doubles. It is inverse square, so it falls to a quarter.','"There is no gravity in space." Gravity reaches everywhere; astronauts feel weightless because they are in free fall.','Forgetting to convert km to m.']]]};
}}
