{id:'trig19',name:'Trigonometry 19',sub:'Triangle with a 60° angle: cosine rule quadratic',gen(){
  const D=Math.PI/180;let a1,a2,a3,a4,b1,b2,b3,b4,b5,b6,b7,b10,b11,b12,c2,c3,ok=false;
  while(!ok){a1=R(8)+2;a2=R(8)+2;a3=R(8)+2;a4=R(8)+2;
    if(!(a1!==a2&&a1!==a3&&a1!==a4&&a2<a3&&a2!==a4&&a3!==a4))continue;
    b1=a2*a2;b2=2*a2*a3;b3=a3*a3;b4=2*a1;b5=a1*a1;b6=a4*a4;b7=a4*a1;
    b10=b1-b6-1+a4;b11=b2-b4+b7;b12=b3-b5;if(b10<0){b10=-b10;b11=-b11;b12=-b12}
    const c1=b11*b11-4*b10*b12;if(!b10||!b11||!b12||c1<=0)continue;
    const r1=(-b11+Math.sqrt(c1))/(2*b10),r2=(-b11-Math.sqrt(c1))/(2*b10);c2=rd(Math.max(r1,r2),1);c3=rd(Math.min(r1,r2),1);
    ok=c2>0&&Math.min(r1,r2)<0&&c2+a1<a2*c2+a3}
  const d1=rd(c2+a1,1),d2=rd(a2*c2+a3,1),d4=rd(d1*Math.sin(60*D)/d2,4),d6=rd(Math.asin(d1*Math.sin(60*D)/d2)/D,1),eq=poly([[b10,'x^2'],[b11,'x'],[b12,'']]);
  const AC=a4*c2,Bx=d1*Math.cos(60*D),By=d1*Math.sin(60*D),m=AC*0.05;
  const fig=geo({axes:false,x:[-m*3,AC+m*3],y:[-m*3,By+m*2],segs:[[0,0,AC,0],[0,0,Bx,By],[Bx,By,AC,0]],pts:[[0,0,'A',-6,6,'end'],[AC,0,'C',6,6],[Bx,By,'B',0,-10,'middle']],
    txt:[[AC/2,-m*1.8,`${a4}x cm`],[Bx/2-m,By/2+m,`(x + ${a1}) cm`,'end'],[(Bx+AC)/2+m,By/2+m,`(${a2}x + ${a3}) cm`,'start'],[m*3.2,m*1,'60°','start'],[AC-m*3,m*1,'θ°','end']]});
  return{q:[`The figure shows a sketch of a triangle ABC with AB = $(x + ${a1})$ cm, BC = $(${a2}x + ${a3})$ cm and AC = $${a4}x$ cm.`,{html:fig},'Angle BAC = 60° and angle ACB = θ°.',
    {t:`a) Show that $${eq} = 0$`,m:3},{t:'b) Hence find the value of $x$ to 1 d.p.',m:1},{t:'c) Hence find the value of $\\theta$, giving your answer to 1 d.p.',m:2}],
  p:[['A','Show that',['Using the cosine rule:',`$$(${a2}x + ${a3})^2 = (x + ${a1})^2 + (${a4}x)^2 - 2(x + ${a1})(${a4}x)\\cos 60^\\circ$$`,
    `$$${b1}x^2 + ${b2}x + ${b3} = x^2 + ${b4}x + ${b5} + ${b6}x^2 - (${a4}x^2 + ${b7}x)$$`,`$$${eq} = 0$$`]],
   ['B','Value of x',['Solving using the quadratic formula (or a calculator):',`$$x = ${c2.toFixed(1)},\\quad x \\ne ${c3.toFixed(1)}\\text{ (a length cannot be negative)}$$`]],
   ['C','Value of θ',[`Length of AB $= ${c2} + ${a1} = ${d1}$`,`Length of BC $= ${a2} \\times ${c2} + ${a3} = ${d2}$`,'Using the sine rule:',
    `$$\\frac{\\sin\\theta}{${d1}} = \\frac{\\sin 60^\\circ}{${d2}}$$`,`$$\\sin\\theta = \\frac{${d1}\\sin 60^\\circ}{${d2}} = ${d4}$$`,`$$\\theta = ${d6.toFixed(1)}^\\circ$$`]]]};
}}
