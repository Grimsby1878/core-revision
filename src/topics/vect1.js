{id:'vect1',name:'Vectors 1',sub:'Bearing and speed of a boat',gen(){
  const a1=R(5)+3,a2=R(3)+2,a3=R(5)+3,a4=R(4)+5,r1=R(6);
  const b2=a1+a3,b1=a4-a2,c1r=Math.sqrt(b2**2+b1**2);
  const c3=rd(Math.asin(b2/c1r)*180/Math.PI,1),c4=rd(180+c3,1),c1=rd(c1r,2);
  const [w1,a5]=[['12:15',2.25],['12:30',2.5],['12:45',2.75],['13:15',3.25],['13:30',3.5],['13:45',3.75]][r1];
  const d1=rd(c1r/a5,2);
  return{q:['[In this question, the unit vectors $\\mathbf{i}$ and $\\mathbf{j}$ are due east and due north respectively.]',
    'A coastguard station $O$ monitors the movements of a small boat.',
    `At 10:00 the boat is at the point $(${a1}\\mathbf{i} - ${a2}\\mathbf{j})$ km relative to $O$.`,
    `At ${w1} the boat is at the point $(-${a3}\\mathbf{i} - ${a4}\\mathbf{j})$ km relative to $O$.`,
    'The motion of the boat is modelled as a particle moving in a straight line at constant speed.',
    {t:'a) Calculate the bearing on which the boat is moving, giving your answer in degrees.',m:3},
    {t:'b) Calculate the speed of the boat, giving your answer in $\\text{km h}^{-1}$.',m:3}],
  p:[['A','Bearing',[{html:boatSvg(a1,-a2,-a3,-a4,b1,b2,w1)},
    `$$\\theta = \\tan^{-1}\\left(\\frac{${b2}}{${b1}}\\right)$$`,`$$\\theta = ${c3}^\\circ$$`,`$$\\text{Bearing} = 180^\\circ + ${c3}^\\circ = ${c4}^\\circ$$`]],
   ['B','Speed',[`$$\\text{Distance} = \\sqrt{${b1}^2 + ${b2}^2}$$`,`$$\\text{Distance} = ${c1}\\text{ km}$$`,
    '$$\\text{Speed} = \\text{distance} \\div \\text{time}$$',`$$\\text{Speed} = ${c1} \\div ${a5}$$`,`$$\\text{Speed} = ${d1}\\text{ km h}^{-1}$$`]]]};
}}
