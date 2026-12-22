{id:'arc1',name:'Arcs and Sectors 1',sub:'Triangle containing a sector: cosine rule and area',gen(){
  let a1,a2,a3;do{a1=(R(10)+60)/10;a2=(R(30)+115)/10;a3=(R(20)+70)/10}while(!(a1+a3>a2+0.5));
  const b3=(a2*a2+a3*a3-a1*a1)/(2*a2*a3),b4=rd(Math.acos(b3),3),bA=Math.acos(b3),b5=rd(0.5*a2*a3*Math.sin(bA),3),b6=rd(0.5*a3*a3*bA,3),b7=rd(0.5*a2*a3*Math.sin(bA)-0.5*a3*a3*bA,3);
  const Ax=a3*Math.cos(b4),Ay=a3*Math.sin(b4),arc=[];for(let i=0;i<24;i++){const t1=b4*i/24,t2=b4*(i+1)/24;arc.push([a3*Math.cos(t1),a3*Math.sin(t1),a3*Math.cos(t2),a3*Math.sin(t2)])}
  const m=a2*0.05,fig=geo({axes:false,x:[-m*2,a2+m*2],y:[-m*3,Ay+m*3],segs:[[0,0,a2,0],[0,0,Ax,Ay],[Ax,Ay,a2,0],...arc],
    pts:[[0,0,'B',-6,6,'end'],[a3,0,'C',0,18,'middle'],[a2,0,'D',6,6],[Ax,Ay,'A',0,-10,'middle']],txt:[[(Ax+a2)/2+m*0.6,(Ay)/2+m*0.6,`${a1} cm`,'start'],[(a3+a2)/2,-m*1.8,`${a2} cm`],[Ax/2-m*0.6,Ay/2+m*0.4,`${a3} cm`,'end'],[(a3+a2)/2-m*1.5,Ay*0.22,'R']]});
  return{q:['The shape ABCD consists of a triangle ABD containing a sector ABC of a circle with centre B.',{html:fig},'Given that:',`AD = ${a1} cm, BD = ${a2} cm, BA = BC = ${a3} cm`,{t:'a) Work out the angle ABC in radians.',m:2},
    'The region $R$ is bounded by the line CD, the line DA and the arc AC.',{t:'b) Find the area of $R$.',m:3}],
  p:[['A','Angle ABC',['Using the cosine rule:',`$$\\cos(ABC) = \\frac{${a2}^2 + ${a3}^2 - ${a1}^2}{2 \\times ${a2} \\times ${a3}} = ${rd(b3,3)}$$`,`$$ABC = ${b4}\\text{ radians}$$`]],
   ['B','Area of R',['Shaded area = area of triangle − area of sector',`$$\\text{Triangle} = \\tfrac{1}{2} \\times ${a2} \\times ${a3} \\times \\sin ${b4} = ${b5}\\text{ cm}^2$$`,`$$\\text{Sector} = \\tfrac{1}{2} \\times ${a3}^2 \\times ${b4} = ${b6}\\text{ cm}^2$$`,
    `$$\\text{Shaded area} = ${b5} - ${b6} = ${b7}\\text{ cm}^2$$`]]]};
}}
