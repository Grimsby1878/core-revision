{id:'trig3',name:'Trigonometry 3',sub:'Roof structure: sine and cosine rules',gen(){
  const D=Math.PI/180;let a1,a2,a3,b4,b5=0,b6;
  while(!(b5>100)){a1=R(6)+11;a2=R(4)+5;a3=R(8)+20;const s=a1*Math.sin(a3*D)/a2;if(s>1)continue;b4=rd(Math.asin(s)/D,1);b5=rd(180-b4,1);b6=rd(180-(a3+b5),1)}
  const c2=a1*a1+a2*a2-2*a1*a2*Math.cos(b6*D),c3=rd(c2,3),c5=rd(Math.sqrt(c2),1),c6=rd(180-2*b4,1),c8=2*a2*a2-2*a2*a2*Math.cos(c6*D),c9=rd(c8,3),c11=rd(Math.sqrt(c8),1);
  const c12=rd(a1+2*a2+c5+c11,1),c13=Math.ceil(c12-1e-9);
  const Bx=a1*Math.cos(a3*D),By=a1*Math.sin(a3*D),Dx=c5+c11,m=Dx*0.06;
  const fig=geo({axes:false,x:[-m*2,Dx+m*2],y:[-m*3,By+m*3],segs:[[0,0,Dx,0],[0,0,Bx,By],[Bx,By,c5,0],[Bx,By,Dx,0]],
    pts:[[0,0,'A',-6,6,'end'],[Bx,By,'B',0,-10,'middle'],[c5,0,'C',0,18,'middle'],[Dx,0,'D',6,6,'start']],
    txt:[[Bx/2-m,By/2+m,`${a1} m`,'end'],[(Bx+c5)/2-m*0.5,By/2,`${a2} m`,'end'],[(Bx+Dx)/2+m,By/2,`${a2} m`,'start'],[m*5,m*0.9,`${a3}°`,'start']]});
  return{q:['The figure shows the design for a structure to support a roof.','The structure consists of four steel beams, AB, BD, BC and AD.',{html:fig},
    `Given that AB = ${a1} m, BC = BD = ${a2} m and angle BAC = ${a3}°,`,{t:'a) find, to one decimal place, the size of the angle ACB.',m:3},
    'The steel beams can only be bought in whole metre lengths.',{t:'b) Find the minimum length of steel that needs to be bought to make the complete structure.',m:3}],
  p:[['A','Angle ACB',['Using the sine rule in triangle ABD, with $\\theta$ = angle ADB:',`$$\\frac{\\sin\\theta}{${a1}} = \\frac{\\sin ${a3}^\\circ}{${a2}}$$`,
    `$$\\sin\\theta = \\frac{${a1}\\sin ${a3}^\\circ}{${a2}}$$`,`$$\\theta = ${b4}^\\circ$$`,'Angle ACB is obtuse',`$$ACB = 180^\\circ - ${b4}^\\circ = ${b5}^\\circ$$`]],
   ['B','Length of steel',[`Angle ABC $= 180^\\circ - (${a3}^\\circ + ${b5}^\\circ) = ${b6}^\\circ$`,'Using the cosine rule to find length AC:',
    `$$AC^2 = ${a1}^2 + ${a2}^2 - 2 \\times ${a1} \\times ${a2} \\times \\cos ${b6}^\\circ$$`,`$$AC^2 = ${c3}$$`,`$$AC = ${c5}\\text{ m}$$`,
    `Angle DCB = angle CDB = ${b4}°`,`Angle CBD = ${c6}°`,'Using the cosine rule to find length CD:',
    `$$CD^2 = ${a2}^2 + ${a2}^2 - 2 \\times ${a2} \\times ${a2} \\times \\cos ${c6}^\\circ$$`,`$$CD^2 = ${c9}$$`,`$$CD = ${c11}\\text{ m}$$`,
    `Total length $= ${a1} + ${a2} + ${a2} + ${c5} + ${c11} = ${c12}$ m`,`Need to buy ${c13} m`]]]};
}}
