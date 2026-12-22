{id:'p_x21_3_06',subj:'phys',name:'Circular Motion (Edexcel 2021 P3 Q6)',sub:'Based on Edexcel June 2021 Paper 3 Q6',gen(){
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

  const r=RS(7,9,0.5),T=RS(3.5,+(0.9*2*Math.PI*Math.sqrt(r/g)).toFixed(1),0.1),m=RS(55,80,5),w=2*Math.PI/T,c=m*w*w*r,Pt=c-m*g,Pb=c+m*g;
  return{q:[`On the "Enterprise" ride, riders sit in cars that move in a vertical circle of radius ${F(r,1)} m, completing one revolution every ${F(T,1)} s. A rider has mass ${m} kg. At the top the rider is upside down, pressed against the seat.`,
   {t:'a) Explain how the apparent weight experienced by the rider changes from the bottom to the top of the circle.',m:6},
   {t:'b) Calculate the force from the seat on the rider at the top and at the bottom.',m:4},
   'The ride\'s website says: "Centrifugal force keeps riders in their seats at all stages of the ride."',
   {t:'c) Assess the validity of this statement.',m:3}],
  p:[['A','Apparent weight',['Apparent weight is the contact force from the seat, $P$ (1)','A resultant force $mr\\omega^2$ towards the centre is needed at all points (1)','At the bottom: $P - W = mr\\omega^2$, so $P = W + mr\\omega^2$: the rider feels heavier (1)','At the top: $P + W = mr\\omega^2$, so $P = mr\\omega^2 - W$: the rider feels lighter (1)','The resultant force is the same size everywhere at constant speed, so $P$ decreases from bottom to top (1)','At the top, weight provides part of the centripetal force (1)']],
     ['B','Seat force',[`$\\omega = \\dfrac{2\\pi}{${F(T,1)}} = ${F(w,3)}$ rad s⁻¹; $mr\\omega^2 = ${Sig(c,3)}$ N (1)`,`Top: $P = ${Sig(c,3)} - ${Sig(m*g,3)} = ${Sig(Pt,3)}$ N (1)`,`Bottom: $P = ${Sig(c,3)} + ${Sig(m*g,3)} = ${Sig(Pb,3)}$ N (1)(1)`]],
     ['C','Assess',['There is no centrifugal force; the resultant force is towards the centre (1)',Pt>0?'At the top the required centripetal force is greater than the weight, so the seat must push and the rider stays in contact (1)':'At the top the required centripetal force is less than the weight, so the rider would fall out of the seat (1)',`The statement is ${Pt>0?'correct in its conclusion but wrong in its physics':'wrong: safety harnesses are needed'} (1)`]],
     ['X','Mistakes and misconceptions',['Adding a "centrifugal force" outwards on the force diagram.','Thinking the seat force is the same everywhere in the circle.','Getting the signs wrong at the top, where both forces point down.']]]};
}}
