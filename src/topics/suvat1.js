{id:'suvat1',name:'SUVAT 1',sub:'Ball thrown upwards: time to hit the ground',gen(){
  const a1=(R(10)+20)/10,a2=R(5)+8,b2=Math.sqrt(a2*a2+20*a1),b3=rd((a2-b2)/10,1),b4=rd((a2+b2)/10,1);
  return{q:[`A man throws a tennis ball into the air so that, at the instant the ball leaves his hand, the ball is ${a1} m above the ground and is moving vertically upwards with speed ${a2} m s⁻¹.`,
    'The motion of the ball is modelled as that of a particle moving freely under gravity, and the acceleration due to gravity is modelled as being of constant magnitude 10 m s⁻².',
    'The ball hits the ground $T$ seconds after leaving the man\'s hand.',{t:'Using the model, find the value of $T$.',m:4}],
  p:[['A','Value of T',[gridHtml([[`s = -${a1}`],[`u = ${a2}`],['v = \\text{ not needed}'],['a = -10'],['t = T']]),'$$s = ut + \\tfrac{1}{2}at^2$$',
    `$$-${a1} = ${a2}T - 5T^2$$`,`$$5T^2 - ${a2}T - ${a1} = 0$$`,`$$T \\ne ${b3},\\quad T = ${b4}$$`]]]};
}}
