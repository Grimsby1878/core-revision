{id:'trig17',name:'Trigonometry 17',sub:'Triangle with algebraic sides: sine then cosine rule',gen(){
  const D=Math.PI/180;let a1,a2,a3=0,a4=0,b7=0,x=0;
  while(!(b7>a4)){a1=R(20)+120;a2=R(10)+25;a3=0;a4=0;while(a3===a4){a3=R(4)+2;a4=R(4)+2}
    x=Math.sin(a2*D)*a3/(Math.sin(a1*D)-Math.sin(a2*D));b7=rd(x,1)}
  const b3=rd(Math.sin(a1*D),3),b4=rd(Math.sin(a2*D),3),b5=rd(Math.sin(a2*D)*a3,3),b6=rd(Math.sin(a1*D)-Math.sin(a2*D),3);
  const c1=180-a2,c2=rd(b7+a3,1),c3=rd(b7-a4,1),c5=rd(c2*c2+c3*c3,3),c6=rd(2*c2*c3*Math.cos(c1*D),3),c8=rd(Math.sqrt(c2*c2+c3*c3-2*c2*c3*Math.cos(c1*D)),1);
  const DC=x*Math.sin((180-a1-a2)*D)/Math.sin(a2*D),Bx=x*Math.cos((180-a1)*D),By=x*Math.sin((180-a1)*D),Ax=-DC-(x-a4),m=(Bx-Ax)*0.04;
  const fig=geo({axes:false,x:[Ax-m*2,Bx+m*2],y:[-m*3,By+m*2],segs:[[Ax,0,0,0],[Ax,0,Bx,By],[-DC,0,Bx,By],[0,0,Bx,By]],
    pts:[[Ax,0,'A',-6,6,'end'],[-DC,0,'D',0,18,'middle'],[0,0,'C',0,18,'middle'],[Bx,By,'B',6,0]],
    txt:[[(Ax-DC)/2,-m*2.5,`(x − ${a4}) cm`],[-DC+0.45*(Bx+DC)+m*0.4,0.45*By-m*1.3,`(x + ${a3}) cm`,'start'],[Bx/2+m*1.2,By/2-m*0.5,'x cm','start'],[-DC+m*2.5,m*0.6,`${a2}°`,'start'],[-m*0.5,m*1.6,`${a1}°`,'end']]});
  return{q:['The figure shows triangle ABC. The point D lies on AC.',{html:fig},
    `BC = $x$ cm, BD = $(x + ${a3})$ cm, AD = $(x - ${a4})$ cm, angle BCD = ${a1}° and angle BDC = ${a2}°.`,
    {t:`a) Show that the value of $x$ is ${b7}.`,m:3},{t:'b) Find the length of AB.',m:2}],
  p:[['A','Value of x',['Using the sine rule in triangle BCD:',`$$\\frac{x}{\\sin ${a2}^\\circ} = \\frac{x + ${a3}}{\\sin ${a1}^\\circ}$$`,
    `$$x\\sin ${a1}^\\circ = (x + ${a3})\\sin ${a2}^\\circ$$`,`$$${b3}x = (x + ${a3}) \\times ${b4}$$`,`$$${b3}x = ${b4}x + ${b5}$$`,`$$${b6}x = ${b5}$$`,`$$x = ${b7}$$`]],
   ['B','Length of AB',[`Angle ADB $= ${c1}^\\circ$`,`BD $= ${c2}$`,`AD $= ${c3}$`,'Using the cosine rule: $a^2 = b^2 + c^2 - 2bc\\cos A$',
    `$$AB^2 = ${c2}^2 + ${c3}^2 - 2 \\times ${c2} \\times ${c3} \\times \\cos ${c1}^\\circ$$`,`$$AB^2 = ${c5} - (${c6})$$`,`$$AB^2 = ${rd(c5-c6,3)}$$`,`$$AB = ${c8}\\text{ cm}$$`]]]};
}}
