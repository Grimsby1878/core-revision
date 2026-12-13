{id:'p_suvat10',subj:'phys',name:'SUVAT 10',sub:'Stone dropped and stone thrown up: when do they collide?',gen(){
  const aa1=(R(10)+7)*10,aa2=R(10)+30,b2=rd(aa1/aa2,1);
  return{q:[`A stone A falls vertically from rest from the top of a tower ${aa1} m high. At the same time as A begins to fall, another stone B is projected vertically upwards from the bottom of the tower with speed ${aa2} m s⁻¹.`,'The stones collide.',{t:'Find the time that passes until the collision.',m:5}],
  p:[['A','Time to collision',['Stone A (downwards positive):',suv('s_A',0,'\\text{not needed}',9.8,'t'),'$$s_A = ut + \\tfrac{1}{2}at^2 = 4.9t^2$$',
      'Stone B (upwards positive):',suv('s_B',aa2,'\\text{not needed}',-9.8,'t'),`$$s_B = ${aa2}t - 4.9t^2$$`,
      `The distances travelled by A and B must add up to ${aa1} m:`,`$$4.9t^2 + ${aa2}t - 4.9t^2 = ${aa1}$$`,`$$${aa2}t = ${aa1}$$`,`$$t = ${b2}\\text{ s}$$`]]]};
}}
