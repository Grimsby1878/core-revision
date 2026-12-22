{id:'p_x24_1_18b',subj:'phys',name:'Circular Motion (Edexcel 2024 P1 Q18)',sub:'Based on Edexcel June 2024 Paper 1 Q18',gen(){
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

  const v1=Pick(150,180,200,220),r1=RS(1200,2000,100),v2=Pick(300,320,360),m=RS(300,500,20)*1000,r2=r1*(v2/v1)**2,Fc=m*(v2/3.6)**2/r2;
  return{q:['On a curved track there is a maximum safe speed for a train.',
   {t:'a) Explain why there is a maximum safe speed for a train on a curved track.',m:4},
   `At ${v1} km h⁻¹ the minimum safe radius of curvature is ${r1} m.`,
   {t:`b) Calculate the minimum safe radius of curvature for a speed of ${v2} km h⁻¹.`,m:2},
   {t:`c) The train has a mass of ${Sci(m,2)} kg. Calculate the centripetal force needed at ${v2} km h⁻¹ on the curve in (b).`,m:2}],
  p:[['A','Explain',['A resultant (centripetal) force towards the centre of the curve is needed (1)','It is provided by the rails pushing sideways on the wheels (the flanges) (1)','$F = \\dfrac{mv^2}{r}$, so a greater speed needs a greater force (1)','The rails/wheels can only provide a limited force, so above a certain speed the train cannot follow the curve and may derail or topple (1)']],
     ['B','Radius',[`The maximum force is the same, so $\\dfrac{v^2}{r}$ is constant: $r \\propto v^2$ (1)`,`$r = ${r1}\\times\\left(\\dfrac{${v2}}{${v1}}\\right)^2 = ${Sig(r2,3)}$ m (1)`]],
     ['C','Force',[`$v = ${F(v2/3.6,1)}$ m s⁻¹, $F = \\dfrac{mv^2}{r}$ (1)`,`$F = ${L(Fc,2)}$ N (1)`]],
     ['X','Mistakes and misconceptions',['Talking about a "centrifugal force" pushing outwards: the resultant force acts towards the centre.','Thinking $r \\propto v$: the radius scales with $v^2$.','Leaving the speeds in km h⁻¹ when calculating the force.']]]};
}}
