{id:'p_circular6',subj:'phys',name:'Circular Motion 6',sub:'Vertical circle: bucket or ball on a string',gen(){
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

  const [obj,m]=Pick(['a bucket of water',RS(1.5,4.0,0.5)],['a ball',RS(0.10,0.50,0.05)]),r=RS(0.5,1.2,0.1),vmin=Math.sqrt(g*r),vt=P(vmin*RS(1.2,1.8,0.1),2),Tt=m*vt*vt/r-m*g,vb=Math.sqrt(vt*vt+4*g*r),Tb=m*g+m*vb*vb/r;
  return{q:[`A student whirls ${obj} of mass ${F(m,2)} kg in a vertical circle of radius ${F(r,1)} m on a light rope. At the top of the circle its speed is ${vt} m s⁻¹.`,
   {t:'a) Calculate the minimum speed at the top for the rope to stay taut.',m:2},
   {t:'b) Calculate the tension in the rope at the top of the circle.',m:2},
   {t:'c) Use conservation of energy to calculate the speed at the bottom of the circle.',m:2},
   {t:'d) Calculate the tension in the rope at the bottom of the circle.',m:2}],
  p:[['A','Minimum speed',['At the minimum speed the weight alone provides the centripetal force: $mg = \\dfrac{mv^2}{r}$ (1)',`$v = \\sqrt{gr} = \\sqrt{9.81\\times ${F(r,1)}} = ${L(vmin,3)}\\text{ m s}^{-1}$ (1)`]],
     ['B','Tension at the top',['Both act downwards (towards the centre): $T + mg = \\dfrac{mv^2}{r}$ (1)',`$T = \\dfrac{${F(m,2)}\\times ${vt}^2}{${F(r,1)}} - ${F(m,2)}\\times 9.81 = ${L(Tt,3)}\\text{ N}$ (1)`]],
     ['C','Speed at the bottom',['$\\tfrac12mv_b^2 = \\tfrac12mv_t^2 + mg(2r)$ (1)',`$v_b = \\sqrt{${vt}^2 + 4\\times 9.81\\times ${F(r,1)}} = ${L(vb,3)}\\text{ m s}^{-1}$ (1)`]],
     ['D','Tension at the bottom',['Tension up, weight down: $T - mg = \\dfrac{mv^2}{r}$ (1)',`$T = ${F(m,2)}\\times 9.81 + \\dfrac{${F(m,2)}\\times ${L(vb,3)}^2}{${F(r,1)}} = ${L(Tb,3)}\\text{ N}$ (1)`]],
     ['X','Mistakes and misconceptions',['Adding a "centripetal force" as an extra force on the diagram. It is the resultant of the real forces (tension and weight).','Getting the signs wrong: at the top the weight helps, at the bottom it opposes, so the tension is largest at the bottom.','Using a height of r instead of 2r between the top and the bottom.','"The water stays in because of a force pushing outwards." There is no outward force: the water is accelerating towards the centre.']]]};
}}
