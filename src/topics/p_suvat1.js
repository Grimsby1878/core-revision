{id:'p_suvat1',subj:'phys',name:'SUVAT 1',sub:'Cyclist speeding up: distance and acceleration',gen(){
  let a1=0,a2=0;while(!(a2>a1)){a1=R(20)+10;a2=R(20)+30}
  const a3=R(20)+30,a6=nf(0.5*(a1+a2)*a3),a9=rd((a2-a1)/a3,4);
  return{q:[`A cyclist is travelling along a straight road. She accelerates uniformly from ${a1} m s⁻¹ to ${a2} m s⁻¹ in ${a3} seconds.`,
    `a) Find the distance travelled in these ${a3} seconds.`,`b) Find her acceleration in these ${a3} seconds.`,suv('?',a1,a2,'?',a3)],
  p:[['A','Distance',['$$s = \\tfrac{1}{2}(u + v)t$$',`$$s = \\tfrac{1}{2}(${a1} + ${a2}) \\times ${a3}$$`,`$$s = ${a6}\\text{ m}$$`]],
     ['B','Acceleration',['$$v = u + at \\;\\Rightarrow\\; a = \\frac{v - u}{t}$$',`$$a = \\frac{${a2} - ${a1}}{${a3}}$$`,`$$a = ${a9}\\text{ m s}^{-2}$$`]]]};
}}
