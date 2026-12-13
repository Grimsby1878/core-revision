{id:'p_power8',subj:'phys',name:'Work and Power 8',sub:'Efficiency of a motor lifting a block',gen(){
  let aa1,aa2,aa3,aa4,b2,b3,b4;
  do{aa1=(R(4)+4)/100;aa2=(R(4)+4)/10;aa3=R(20)+80;aa4=(R(15)+45)/10;b2=rd(aa3/1000*aa4,3);b3=rd(aa1*9.81*aa2,5);b4=rd(b3/b2,2)}while(b4>=1);
  return{q:[`A motor lifts a block of mass ${aa1} kg at a constant velocity of ${aa2} m s⁻¹.`,`The current in the motor is ${aa3} mA and the potential difference across it is ${aa4} V.`,'Calculate the efficiency of the motor. (3 marks)'],
  p:[['A','Efficiency',['Power input to the motor:',`$$P = VI = ${aa3}\\times 10^{-3}\\times${aa4} = ${b2}\\text{ W}$$`,'Useful power output (rate of gain of GPE):',`$$P = mg\\frac{\\Delta h}{\\Delta t} = mgv = ${aa1}\\times 9.81\\times${aa2} = ${b3}\\text{ W}$$`,'Efficiency = useful power output ÷ total power input',`$$\\text{efficiency} = ${b3}\\div${b2} = ${b4}\\;(${nf(rd(b4*100,0))}\\%)$$`]]]};
}}
