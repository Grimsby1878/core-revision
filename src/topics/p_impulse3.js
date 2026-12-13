{id:'p_impulse3',subj:'phys',name:'Impulse 3',sub:'Cricket ball caught: find its mass',gen(){
  const a1=R(15)+25,a2=(R(20)+40)/100,a3=(R(40)+80)/10,a5=rd(a3*a2,3),a7=rd(a5/a1,3);
  return{q:[`A cricket ball travelling at ${a1} m s⁻¹ is caught by a fielder and brought to a stop over a period of ${a2} s.`,`Given that the average force exerted on the ball by the fielder is ${a3} N, calculate the mass of the ball.`],
  p:[['A','Mass of the ball',['Impulse = change in momentum: $F\\Delta t = \\Delta p$',`$$${a3} \\times ${a2} = m \\times ${a1}$$`,`$$${a1}m = ${a5}$$`,`$$m = ${a7}\\text{ kg}$$`]]]};
}}
