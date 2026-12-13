{id:'p_impulse5',subj:'phys',name:'Impulse 5',sub:'Mallet and tent peg: momentum change and average force',gen(){
  const aa1=(R(4)+7)/10,aa2=(R(50)+145)/100,aa3=(R(20)+65)*10,aa4=(R(10)+40)/10,aa5=(R(20)+40)/100,aa6=(R(5)+11)/1000,aa7=nf(aa1/2);
  const b1=rd(Math.PI*aa7*aa7*aa2,4),b2=Math.floor(b1*aa3+0.5),b3=rd(b2*aa4,3),b4=rd(b2*aa5,3),b5=nf(b3+b4),b6=rd(b5/aa6,3);
  return{q:['A wooden mallet is being used to hammer a tent peg into the ground.',`The head of the mallet is a cylinder of diameter ${aa1} m and length ${aa2} m.`,`The density of the wood is ${aa3} kg m⁻³.`,{t:'a) Calculate the mass of the head.',m:3},
    {t:`b) The mallet strikes the tent peg at a speed of ${aa4} m s⁻¹ and rebounds at ${aa5} m s⁻¹. Calculate the magnitude of its momentum change in the collision.`,m:3},{t:`c) The head is in contact with the peg for ${aa6} s. Estimate the average force exerted on the peg by the head during this period.`,m:2},{t:'d) Give a reason why your value for the force will only be approximate.',m:1},
    {t:'e) With reference to your calculations above, discuss whether a mallet with a rubber head of the same mass would be more or less effective for hammering in tent pegs.',m:2}],
  p:[['A','Mass of the head',['mass = density × volume',`radius $= ${aa7}$ m`,`$$V = \\pi \\times ${aa7}^2 \\times ${aa2} = ${b1}\\text{ m}^3$$`,`$$m = ${b1} \\times ${aa3} = ${b2}\\text{ kg}$$`]],
     ['B','Momentum change',[`$$p_{\\text{before}} = ${b2} \\times ${aa4} = ${b3}\\text{ N s}$$`,`$$p_{\\text{after}} = ${b2} \\times (-${aa5}) = -${b4}\\text{ N s}$$`,`$$\\Delta p = ${b3} - (-${b4}) = ${b5}\\text{ N s}$$`]],
     ['C','Average force',['force = change in momentum ÷ time',`$$F = ${b5} \\div ${aa6} = ${b6}\\text{ N}$$`]],
     ['D','Why approximate',['It does not take into account any force applied by the person holding the mallet (or the weight of the mallet), and the contact time is only an estimate.']],
     ['E','Rubber head',['Rubber is more elastic, so the time in contact with the peg increases.','Force = change in momentum ÷ time, so a longer time gives a smaller force.','So a rubber mallet would be less effective.']]]};
}}
