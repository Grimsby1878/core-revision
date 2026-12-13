{id:'p_suvat9',subj:'phys',name:'SUVAT 9',sub:'Ball thrown up lands with speed 2u: find u and the flight time',gen(){
  const aa1=R(10)+7,b1=nf(19.6*aa1),b3r=Math.sqrt(19.6*aa1/3),b2=rd(19.6*aa1/3,2),b3=rd(b3r,2);
  const b4r=b3r/9.8,b6r=2*b3r/9.8,b4=rd(b4r,2),b5=rd(2*b3r,2),b6=rd(b6r,2),b7=rd(b4r+b6r,2);
  return{q:[`A ball is thrown vertically upwards, with speed $u$ m s⁻¹, from a point which is ${aa1} m above the ground. The ball hits the ground with speed $2u$ m s⁻¹.`,'Find:','a) the value of $u$','b) the time of flight of the ball.','(8 marks)'],
  p:[['A','Value of u',[suv('-'+aa1,'u','2u',-9.8,'\\text{not needed}'),'$$v^2 = u^2 + 2as$$',`$$4u^2 = u^2 + 2 \\times (-9.8) \\times (-${aa1})$$`,`$$3u^2 = ${b1}$$`,`$$u^2 = ${b2}$$`,`$$u = ${b3}\\text{ m s}^{-1}$$`]],
     ['B','Time of flight',['Upward motion: $u = '+b3+',\\ v = 0,\\ a = -9.8$','$$v = u + at$$',`$$0 = ${b3} - 9.8t$$`,`$$t = ${b4}\\text{ s}$$`,
      'Downward motion (from the top): $u = 0,\\ v = '+b5+',\\ a = 9.8$','$$v = u + at$$',`$$${b5} = 9.8t$$`,`$$t = ${b6}\\text{ s}$$`,`$$\\text{Total time} = ${b4} + ${b6} = ${b7}\\text{ s}$$`]]]};
}}
