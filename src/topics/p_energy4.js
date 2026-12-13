{id:'p_energy4',subj:'phys',name:'Energy 4',sub:'Work done pushing a box up a slope',gen(){
  const aa1=R(30)+40,aa2=(R(6)+2)*50,aa3=(R(5)+2)*5,s=Math.sin(aa3*Math.PI/180),b3=rd(aa2*s,2),b4=rd(aa1*9.81*b3,2),b5=Math.floor(b4/1000+0.5),b6=rd(aa1*s*9.81,2),b7=rd(b4/aa2,2);
  return{q:[`a) How much work is needed to push a ${aa1} kg box ${aa2} m up a frictionless slope inclined at ${aa3}° to the horizontal?`,'b) What is the minimum force a person must exert along the slope to do this?'],
  p:[['A','Work done',['The slope is frictionless, so the only work done is against gravity: work done = mgh.',`$$\\sin ${aa3}^\\circ = \\frac{h}{${aa2}} \\;\\Rightarrow\\; h = ${aa2}\\sin ${aa3}^\\circ = ${b3}\\text{ m}$$`,`$$W = ${aa1}\\times 9.81\\times${b3} = ${b4}\\text{ J} \\approx ${b5}\\text{ kJ}$$`]],
     ['B','Minimum force',['The only force resisting the motion is the component of the weight along the slope, so the push must be at least this.',`$$F = mg\\sin\\theta = ${aa1}\\times 9.81\\times\\sin ${aa3}^\\circ = ${b6}\\text{ N}$$`,'Alternatively, F = work done ÷ distance:',`$$F = ${b4}\\div${aa2} = ${b7}\\text{ N}$$`]]]};
}}
