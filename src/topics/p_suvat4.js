{id:'p_suvat4',subj:'phys',name:'SUVAT 4',sub:'Thinking and braking distance: does the car stop in time?',gen(){
  const aa1=(R(5)+2)*10,aa2=R(2)+2,aa3=(R(20)+30)/10,b1=aa1/5,b2=b1*8,b3=b2*1000,b4=rd(b3/3600,2),b5=rd(aa2*b4,1),b6=rd(b4*b4/(2*aa3),1),b7=rd(b5+b6,1),c1=Math.floor(b7/10+0.5)*10;
  const hit=b7>c1;
  return{q:[`Mr Allen is driving his car at ${aa1} mph.`,`He notices a pesky sixth-form student step out into the road ${c1} m in front of him.`,`It takes Mr Allen ${aa2} seconds to apply the brakes, and he then decelerates at ${aa3} m s⁻².`,'Did Mr Allen hit the pesky sixth-form student?'],
  p:[['A','Distance to stop',['Change mph to km/h: divide by 5, multiply by 8.',`$$${aa1} \\div 5 = ${b1},\\quad ${b1} \\times 8 = ${b2}\\text{ km/h}$$`,`$$${b2}\\text{ km/h} = ${b3}\\text{ m/h} = ${b4}\\text{ m s}^{-1}$$`,
      `In the first ${aa2} seconds he travels ${b5} m.`,suv('?',b4,0,'-'+aa3,'\\text{not needed}'),'$$v^2 = u^2 + 2as \\;\\Rightarrow\\; s = \\frac{v^2 - u^2}{2a}$$',`$$s = \\frac{0 - ${b4}^2}{2 \\times (-${aa3})} = ${b6}\\text{ m}$$`,
      `$$\\text{Total distance} = ${b5} + ${b6} = ${b7}\\text{ m}$$`,hit?`Yes: ${b7} m is more than ${c1} m, so Mr Allen hits the pesky student.`:`No: ${b7} m is less than ${c1} m, so Mr Allen stops in time and the pesky student lives for another day!`]]]};
}}
