{id:'p_x22_1_12',subj:'phys',name:'Forces (Edexcel 2022 P1 Q12)',sub:'Based on Edexcel June 2022 Paper 1 Q12',gen(){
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

  const t=RS(4,7,0.1),s=RS(6,12,0.05),m=RS(70,95,0.5),u=2*s/t,a=u/t,Fr=m*a;
  return{q:['A cyclist rides at constant velocity on horizontal ground. Treat the bicycle and cyclist as a single object.',
   {t:'a) Describe the four forces acting on the bicycle and cyclist and how they compare in size.',m:3},
   `The cyclist stops pedalling and comes to rest in ${F(t,1)} s, travelling ${F(s,2)} m. Assume the deceleration is constant. The mass of the cyclist and bicycle is ${F(m,1)} kg.`,
   {t:'b) Describe the velocity-time graph for this time.',m:2},
   {t:'c) Calculate the average resistive force on the cyclist and bicycle.',m:4}],
  p:[['A','Forces',['Weight downwards and normal contact (reaction) force from the ground upwards, equal in size (1)','Forward friction force on the rear wheel (driving force) (1)','Backward air resistance / drag, equal in size to the driving force because the velocity is constant (1)']],
     ['B','Graph',['A straight line with negative gradient (1)',`Starting at the initial speed and reaching zero at ${F(t,1)} s (1)`]],
     ['C','Resistive force',[`$s = \\dfrac{(u + v)}{2}t$, so $u = \\dfrac{2\\times ${F(s,2)}}{${F(t,1)}} = ${F(u,2)}$ m s⁻¹ (1)`,`$a = \\dfrac{${F(u,2)}}{${F(t,1)}} = ${F(a,3)}$ m s⁻² (1)`,`$F = ma = ${F(m,1)}\\times ${F(a,3)}$ (1)`,`$F = ${Sig(Fr,3)}$ N (1)`]],
     ['X','Mistakes and misconceptions',['Thinking a forward force is needed to keep moving at constant velocity without balancing forces.','Using $u = s/t$ (the mean speed) as the initial speed.','Drawing the normal force on the wheels as two separate forces when asked for four in total.']]]};
}}
