{id:'p_work2',subj:'phys',name:'Work and Power 2',sub:"Builder's hoist: power and efficiency",gen(){
  const aa1=(R(16)+32)*10,aa2=(R(30)+105)/10,aa3=(R(20)+70)/10,aa4=(R(10)+66)/10,b2=rd(aa2/aa3,1),b3=aa1*9.81*aa2,b4=rd(b3,1),b5=Math.floor(b3/1000+0.5),b6=Math.floor(b4/aa3+0.5),b7=aa4*1000,b9=Math.floor(b6/b7*100+0.5);
  return{q:[`A builder's hoist raises a total mass of ${aa1} kg using an electric motor. Travelling at constant speed, the load rises ${aa2} m in ${aa3} s.`,'a) Calculate the constant speed at which the load rises.',`b) What is the gain in potential energy of the load when it rises ${aa2} m?`,'c) How much mechanical power does the motor develop while raising the load at this speed?',`d) The motor draws ${aa4} kW of electrical power while raising the load at this speed. What is the efficiency of the system?`],
  p:[['A','Speed',[`$$\\text{speed} = ${aa2}\\div${aa3} = ${b2}\\text{ m s}^{-1}$$`]],
     ['B','Gain in GPE',[`$$\\Delta\\text{GPE} = mgh = ${aa1}\\times 9.81\\times${aa2} = ${b4}\\text{ J} \\approx ${b5}\\text{ kJ}$$`]],
     ['C','Mechanical power',['Power = work done (energy transferred) ÷ time',`$$P = ${b4}\\div${aa3} = ${b6}\\text{ W}$$`]],
     ['D','Efficiency',['Efficiency = useful power output ÷ power input',`$$\\text{efficiency} = ${b6}\\div${b7} = ${b9}\\%$$`]]]};
}}
