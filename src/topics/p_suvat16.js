{id:'p_suvat16',subj:'phys',name:'SUVAT 16',sub:'Vectors: acceleration from O to A, then time until moving north-east',gen(){
  let aa1,aa2,aa3,aa4,aa5,aa7,aa8,b1,b2,b3,b4,b5,c1,c2,c3;
  do{
    do{aa1=R(3)+2;aa2=R(3)+2}while(aa1===aa2);
    do{aa3=R(5)+7;aa4=R(10)+7}while(aa3===aa4);
    aa5=R(3)+2;aa7=(R(15)+20)/10;aa8=(R(10)+70)/10;
    b1=aa1*aa5;b2=rd(aa5*aa5/2,2);b3=rd((aa3-b1)/b2,2);b4=aa2*aa5;b5=rd((aa4-b4)/b2,2);
    c1=+nf(aa1+aa5*b3);c2=+nf(aa2+aa5*b5);c3=rd((c1+c2)/(aa8-aa7),1);
  }while(!(c3>0&&c1+aa7*c3>0));
  const b7=rd(Math.sqrt(b3*b3+b5*b5),2),cv=nf(c1+aa7*c3);
  return{q:['[In this question $\\mathbf{i}$ and $\\mathbf{j}$ are horizontal unit vectors due east and due north respectively, and position vectors are given relative to the fixed point O.]',
    `A particle P moves with constant acceleration. At time $t = 0$, the particle is at O and is moving with velocity $(${vec(aa1,-aa2)})$ m s⁻¹. At time $t = ${aa5}$ seconds, P is at the point A with position vector $(${vec(aa3,-aa4)})$ m.`,
    {t:'a) Find the magnitude of the acceleration of P.',m:4},`At the instant when P leaves the point A, the acceleration of P changes so that P now moves with constant acceleration $(${vec(aa7,aa8)})$ m s⁻².`,'At the instant when P reaches the point B, the direction of motion of P is north-east.',{t:'b) Find the time it takes for P to travel from A to B.',m:4}],
  p:[['A','Magnitude of the acceleration',['Let the acceleration be $(a\\mathbf{i} + b\\mathbf{j})$ m s⁻².',`$$\\mathbf{s} = ${vec(aa3,-aa4)},\\quad \\mathbf{u} = ${vec(aa1,-aa2)},\\quad t = ${aa5}$$`,'$$\\mathbf{s} = \\mathbf{u}t + \\tfrac{1}{2}\\mathbf{a}t^2$$',
      `$$\\mathbf{i}:\\; ${aa3} = ${aa1} \\times ${aa5} + \\tfrac{1}{2}a \\times ${aa5}^2 \\;\\Rightarrow\\; ${aa3} = ${b1} + ${b2}a \\;\\Rightarrow\\; a = ${b3}$$`,
      `$$\\mathbf{j}:\\; -${aa4} = -${aa2} \\times ${aa5} + \\tfrac{1}{2}b \\times ${aa5}^2 \\;\\Rightarrow\\; -${aa4} = -${b4} + ${b2}b \\;\\Rightarrow\\; b = ${nf(-b5)}$$`,
      `$$|\\mathbf{a}| = \\sqrt{(${nf(b3)})^2 + (${nf(-b5)})^2} = ${b7}\\text{ m s}^{-2}$$`]],
     ['B','Time from A to B',['Velocity at A:','$$\\mathbf{v} = \\mathbf{u} + \\mathbf{a}t$$',`$$\\mathbf{v} = (${vec(aa1,-aa2)}) + ${aa5}(${vec(b3,-b5)}) = ${vec(c1,-c2)}$$`,'This is the initial velocity for the motion from A to B.',
      'At B the direction is north-east, so the $\\mathbf{i}$ and $\\mathbf{j}$ components of the velocity are equal.',`$$\\mathbf{v} = (${vec(c1,-c2)}) + (${vec(aa7,aa8)})t$$`,
      `$$${nf(c1)} + ${aa7}t = ${nf(-c2)} + ${aa8}t$$`,`$$t = ${c3}\\text{ s}$$`,`(Check: both components are then about ${cv}, which is positive, so P is heading north-east.)`]]]};
}}
