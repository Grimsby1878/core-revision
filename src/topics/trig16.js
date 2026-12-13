{id:'trig16',name:'Trigonometry 16',sub:'Phone masts: bearings and the cosine rule',gen(){
  const D=Math.PI/180,a1=(R(20)+70)/10,a2=(R(20)+150)/10,a3=R(10)+65,a4=R(10)+35,a5=a3-a4;
  const b1=a1*a1+a2*a2,b2=2*a1*a2*Math.cos(a5*D),b4=rd(Math.sqrt(b1-b2),2);
  const Ax=a1*Math.sin(a3*D),Ay=a1*Math.cos(a3*D),Bx=a2*Math.sin(a4*D),By=a2*Math.cos(a4*D),m=a2*0.08;
  const fig=geo({axes:false,x:[-m*2,Math.max(Ax,Bx)+m*3],y:[-m*1.5,By+m*2],segs:[[0,0,0,By+m],[0,0,Ax,Ay],[0,0,Bx,By],[Ax,Ay,Bx,By,1]],
    pts:[[0,0,'C',-6,14,'end'],[Ax,Ay,'A',8,4],[Bx,By,'B',8,-4]],txt:[[0,By+m*1.5,'N'],[Ax/2+m*0.4,Ay/2-m*0.8,`${a1} km`,'start'],[Bx/2-m*0.6,By/2+m*0.2,`${a2} km`,'end']]});
  return{q:['The figure is a sketch showing the position of three phone masts A, B and C.','The masts are identical and their bases are assumed to lie in the same horizontal plane.',{html:fig},
    'From mast C:',`• mast A is ${a1} km away on a bearing of 0${a3}°`,`• mast B is ${a2} km away on a bearing of 0${a4}°`,
    {t:'Find the distance between masts A and B, giving your answer in km to one decimal place.',m:3}],
  p:[['A','Distance AB',[`Angle BCA $= ${a3}^\\circ - ${a4}^\\circ = ${a5}^\\circ$`,'Using the cosine rule:',`$$AB^2 = ${a1}^2 + ${a2}^2 - 2 \\times ${a1} \\times ${a2} \\times \\cos ${a5}^\\circ$$`,
    `$$AB^2 = ${rd(b1,2)} - ${rd(b2,2)}$$`,`$$AB^2 = ${rd(b1-b2,2)}$$`,`$$AB = ${b4} = ${rd(b4,1)}\\text{ km (1 d.p.)}$$`]]]};
}}
