{id:'p_x21_1_11',subj:'phys',name:'Circular Motion (Edexcel 2021 P1 Q11)',sub:'Based on Edexcel June 2021 Paper 1 Q11',gen(){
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

  const T=RS(88,96,1),r=RS(6700,6900,10),w=2*Math.PI/(T*60),a=w*w*r*1000,v=w*r*1000;
  return{q:['The International Space Station (ISS) orbits the Earth at constant speed in a circle.',
   {t:'a) Explain, using a vector diagram of the velocity at two points on the orbit, why the acceleration is towards the centre.',m:2},
   {t:`b) The ISS completes one orbit in ${T} minutes at a radius of ${r} km. Calculate (i) its speed, (ii) its centripetal acceleration.`,m:4},
   {t:'c) Astronauts in the ISS are often described as "weightless". Discuss whether this is true.',m:4}],
  p:[['A','Vector diagram',['Draw $v_A$ and $v_B$ (same length, different directions); the change $\\Delta v = v_B - v_A$ points towards the centre (1)','Acceleration is in the direction of $\\Delta v$, so it is towards the centre (1)']],
     ['B','Speed and acceleration',[`$\\omega = \\dfrac{2\\pi}{T} = \\dfrac{2\\pi}{${T*60}} = ${L(w,3)}$ rad s⁻¹ (1)`,`(i) $v = \\omega r = ${Sig(v,3)}$ m s⁻¹ (1)`,`(ii) $a = \\omega^2 r = (${L(w,3)})^2\\times ${L(r*1000,3)}$ (1)`,`$a = ${Sig(a,3)}$ m s⁻² (1)`]],
     ['C','Weightless?',['The astronauts are not weightless: gravity still acts on them (1)',`The gravitational field at the ISS is about ${Sig(a,2)} N kg⁻¹, close to 9.81 (1)`,'The astronauts and the ISS are both in free fall with the same acceleration (1)','So there is no contact (normal) force between them and the floor, which is why they feel weightless (1)']],
     ['X','Mistakes and misconceptions',['Saying there is no gravity in space.','Forgetting to convert minutes to seconds and km to m.','Thinking constant speed means zero acceleration.']]]};
}}
