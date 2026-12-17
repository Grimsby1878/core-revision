{id:'p_circular9',subj:'phys',name:'Circular Motion 9',sub:'Washing machine spin: rpm, angular speed and why water leaves',gen(){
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

  const rpm=Pick(800,1000,1200,1400,1600),r=RS(0.20,0.30,0.01),m=RS(0.2,1.5,0.1),w=rpm*2*Math.PI/60,v=w*r,a=w*w*r,Fc=m*a;
  return{q:[`The drum of a washing machine has a radius of ${F(r,2)} m and spins at ${rpm} revolutions per minute. A wet towel of mass ${F(m,1)} kg is pressed against the inside of the drum.`,
   {t:'a) Calculate the angular velocity of the drum in rad s⁻¹.',m:2},
   {t:'b) Calculate the speed of the towel.',m:1},
   {t:'c) Calculate the centripetal acceleration of the towel, and express it as a multiple of g.',m:2},
   {t:'d) Calculate the resultant force on the towel.',m:1},
   {t:'e) Explain why water leaves the towel through the holes in the drum.',m:2}],
  p:[['A','Angular velocity',['$\\omega = \\dfrac{2\\pi\\times\\text{rev per min}}{60}$ (1)',`$\\omega = \\dfrac{2\\pi\\times ${rpm}}{60} = ${L(w,3)}\\text{ rad s}^{-1}$ (1)`]],
     ['B','Speed',[`$v = \\omega r = ${L(w,3)}\\times ${F(r,2)} = ${L(v,3)}\\text{ m s}^{-1}$ (1)`]],
     ['C','Acceleration',[`$a = \\omega^2 r = ${L(w,3)}^2\\times ${F(r,2)} = ${L(a,3)}\\text{ m s}^{-2}$ (1)`,`$\\dfrac{a}{g} = ${L(a/g,3)}$, so about ${Sig(a/g,2)} g (1)`]],
     ['D','Resultant force',[`$F = ma = ${F(m,1)}\\times ${L(a,3)} = ${L(Fc,3)}\\text{ N}$, towards the centre (1)`]],
     ['E','Water leaving',['The drum wall pushes the towel towards the centre, providing the centripetal force; at a hole there is nothing to push on the water (1)','With no centripetal force, the water carries on in a straight line at a tangent to the circle, through the hole (1)']],
     ['X','Mistakes and misconceptions',['Using rpm as ω. Convert: × 2π ÷ 60.','"Water is flung outwards by centrifugal force." No outward force acts: the water just keeps moving in a straight line when nothing pulls it round.','Thinking the resultant force on an object moving at constant speed in a circle is zero. It is accelerating, so there is a resultant force towards the centre.']]]};
}}
