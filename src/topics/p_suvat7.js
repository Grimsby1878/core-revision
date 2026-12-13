{id:'p_suvat7',subj:'phys',name:'SUVAT 7',sub:'Time spent above a given height',gen(){
  let aa1,aa2,b2=0,b3=0;
  while(!(b2>0&&b3>0)){aa1=R(5)+13;aa2=R(6)+5;const d=aa1*aa1-19.6*aa2;if(d<0)continue;const b1=Math.sqrt(d);b2=rd((aa1+b1)/9.8,2);b3=rd((aa1-b1)/9.8,2)}
  const b4=rd(b2-b3,2);
  return{q:[`A particle is projected vertically upwards with a speed of ${aa1} m s⁻¹.`,{t:`Find the total time for which the particle is ${aa2} m or more above the point of projection.`,m:4}],
  p:[['A','Time above the height',[suv(aa2,aa1,'\\text{not needed}',-9.8,'?'),'$$s = ut + \\tfrac{1}{2}at^2$$',`$$${aa2} = ${aa1}t + \\tfrac{1}{2} \\times (-9.8) \\times t^2$$`,`$$4.9t^2 - ${aa1}t + ${aa2} = 0$$`,`$$t = ${b3},\\quad t = ${b2}$$`,`$$\\text{Time above } ${aa2}\\text{ m} = ${b2} - ${b3} = ${b4}\\text{ s}$$`]]]};
}}
