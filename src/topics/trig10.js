{id:'trig10',name:'Trigonometry 10',sub:'Quadratics in sec, cosec and tan',gen(){
  const r1=R(3)+1,dg=x=>x*180/Math.PI;let a1,a2,a3,a4,b5,b6,B5,B6,L;
  const roots=()=>{const b2=Math.sqrt(a2*a2+4*a3*a4);B5=(a2+b2)/(2*a3);B6=(a2-b2)/(2*a3);b5=rd(B5,2);b6=rd(B6,2)},qf=()=>`$$u = \\frac{${a2} \\pm \\sqrt{(-${a2})^2 - 4 \\times ${a3} \\times (-${a4})}}{2 \\times ${a3}}$$`;
  if(r1===1){a1=R(8)+5;a2=R(3)+2;a3=R(3)+2;a4=a1-a3;roots();const c1=rd(dg(Math.atan(B5)),1),c3=rd(dg(Math.atan(B6))+180,1);
    L={E:`${a3}\\sec^2 x = ${a1} + ${a2}\\tan x`,w:[`${a3}(\\tan^2 x + 1) = ${a1} + ${a2}\\tan x`,`${a3}\\tan^2 x - ${a2}\\tan x - ${a4} = 0`],f:'\\tan',
      s:[`\\tan x = ${b5},\\quad \\tan x = ${b6}`,`x = ${c1}^\\circ,\\ ${rd(c1+180,1)}^\\circ`,`x = ${c3}^\\circ,\\ ${rd(c3+180,1)}^\\circ`]}}
  if(r1===2){do{a1=R(12)+5;a2=R(5)+2;a3=R(3)+2;a4=a3+a1;roots()}while(!(ab(b5)>1&&ab(b6)>1));
    const c3=rd(dg(Math.asin(1/B5)),1),c2=dg(Math.asin(1/B6));
    L={E:`${a3}\\cot^2 x - ${a2}\\operatorname{cosec} x = ${a1}`,w:[`${a3}(\\operatorname{cosec}^2 x - 1) - ${a2}\\operatorname{cosec} x = ${a1}`,`${a3}\\operatorname{cosec}^2 x - ${a2}\\operatorname{cosec} x - ${a4} = 0`],f:'\\operatorname{cosec}',
      s:[`\\operatorname{cosec} x = ${b5},\\quad \\operatorname{cosec} x = ${b6}`,`\\sin x = \\frac{1}{${b5}},\\quad \\sin x = \\frac{1}{${b6}}`,`x = ${c3}^\\circ,\\ ${rd(180-c3,1)}^\\circ`,`x = ${rd(180-c2,1)}^\\circ,\\ ${rd(360+c2,1)}^\\circ`]}}
  if(r1===3){do{a1=R(8)+3;a2=R(8)+3;a3=R(8)+3;a4=a1+a3;roots()}while(!(a1<a3&&ab(b5)>1&&ab(b6)>1));
    const c3=rd(dg(Math.acos(1/B5)),1),c5=rd(dg(Math.acos(1/B6)),1);
    L={E:`${a3}\\tan^2 x - ${a2}\\sec x = ${a1}`,w:[`${a3}(\\sec^2 x - 1) - ${a2}\\sec x = ${a1}`,`${a3}\\sec^2 x - ${a2}\\sec x - ${a4} = 0`],f:'\\sec',
      s:[`\\sec x = ${b5},\\quad \\sec x = ${b6}`,`\\cos x = \\frac{1}{${b5}},\\quad \\cos x = \\frac{1}{${b6}}`,`x = ${c3}^\\circ,\\ ${rd(360-c3,1)}^\\circ`,`x = ${c5}^\\circ,\\ ${rd(360-c5,1)}^\\circ`]}}
  return{q:['Solve, for $0^\\circ \\le x \\le 360^\\circ$,',{t:`$$${L.E}$$`,m:4}],
  p:[['A','Solutions',[...L.w.map(s=>`$$${s}$$`),`Let $u = ${L.f} x$`,`$$${a3}u^2 - ${a2}u - ${a4} = 0$$`,qf(),`$$u = ${b5},\\quad u = ${b6}$$`,...L.s.map(s=>`$$${s}$$`)]]]};
}}
