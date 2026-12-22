{id:'p_x23_1_mc',subj:'phys',name:'Mechanics Multiple Choice (Edexcel 2023 P1)',sub:'Based on Edexcel June 2023 Paper 1 Q5, Q6 and Q7',gen(){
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

  const shf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},AB='ABCD',mc=o0=>{const o=shf(o0);return{lines:o.map((x,i)=>`${AB[i]}  ${x[0]}`),ans:AB[o.findIndex(x=>x[1])]}};
  const q1=mc([['The centripetal force acts away from the centre of the bend.',0],['The centripetal force acts towards the centre of the bend.',0],['The frictional force is equal to the centripetal force needed.',0],['The maximum frictional force is not large enough.',1]]);
  let Pu,Pl,ef,o2;do{Pu=RS(20,60,2);Pl=RS(2,8,0.5);ef=Pu/(Pu+Pl);o2=[[F(Pl/Pu,2),0],[F(Pl/(Pu+Pl),2),0],[F(1-Pl/Pu,2),0],[F(ef,2),1]]}while(new Set(o2.map(x=>x[0])).size<4);
  const q2=mc(o2);
  const [obj,stop]=Pick(['airbag inflates','the car stops suddenly'],['crumple zone collapses','the car hits a wall'],['crash mat is used','a gymnast lands']);
  const q3=mc([['the change in momentum of the person',0],['the change in velocity of the person',0],['the force on the person',0],['the time the person takes to stop',1]]);
  return{q:[{t:'1) A model racing car moves at constant speed round a bend on a flat track. Friction acts between the car and the track. At one point the car slides off the track. Which is the reason?',m:1},...q1.lines,
   {t:`2) In a boiler, energy is transferred to the water at a rate of ${Pu} kW, and power is lost to the surroundings at ${F(Pl,1)} kW. What is the efficiency of the boiler?`,m:1},...q2.lines,
   {t:`3) A ${obj} when ${stop}. Which of these is increased?`,m:1},...q3.lines],
  p:[['A','Question 1',[`${q1.ans} (1)`,'Friction provides the centripetal force; when the force needed ($mv^2/r$) is more than the maximum friction, the car cannot follow the bend.']],
     ['B','Question 2',[`${q2.ans} (1)`,`Total input $= ${Pu} + ${F(Pl,1)} = ${F(Pu+Pl,1)}$ kW; efficiency $= \\dfrac{${Pu}}{${F(Pu+Pl,1)}} = ${F(ef,2)}$`]],
     ['C','Question 3',[`${q3.ans} (1)`,'The change in momentum is fixed; increasing the stopping time reduces the force ($F = \\Delta p/\\Delta t$).']],
     ['X','Mistakes and misconceptions',['Thinking a centrifugal force throws the car outwards.','Dividing the useful power by the useful power plus loss incorrectly: the input is the sum of the two.','Saying an airbag reduces the change in momentum.']]]};
}}
