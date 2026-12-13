{id:'p_suvat17',subj:'phys',name:'SUVAT 17',sub:'Vectors: when is P moving parallel to a given direction?',gen(){
  let aa1,aa2,aa3,aa4,aa5,aa6,aa7,b1,b2,b3,b4,b5,b6,b7=0,b8=0;
  while(!(b7>0&&b8>0)){
    do{aa1=R(4)+2;aa2=R(4)+2}while(aa1===aa2);
    do{aa3=R(4)+2;aa4=R(4)+2}while(aa3===aa4);
    do{aa5=R(5)+2;aa6=R(5)+2}while(aa5===aa6);
    aa7=R(5)+4;b1=aa3*aa6;b2=aa1*aa6;b3=aa4*aa5;b4=aa2*aa5;b5=b3-b1;b6=b4-b2;
    b7=b6===0?0:rd(b5/b6,2);b8=rd((aa1*b7-aa3)/aa5,2);
  }
  const c3=nf(aa7*aa7/2*aa1-aa3*aa7),c4=nf(aa4*aa7-aa7*aa7/2*aa2),c5=nf(c3*c3+c4*c4),c6=rd(Math.sqrt(c5),2);
  return{q:[`A particle P moves with constant acceleration $(${vec(aa1,-aa2)})$ m s⁻².`,`At time $t = 0$, the particle is at the point A and is moving with velocity $(${vec(-aa3,aa4)})$ m s⁻¹.`,`At time $t = T$ seconds, P is moving in the direction of $(${vec(aa5,-aa6)})$.`,{t:'a) Find the value of $T$.',m:4},`At time $t = ${aa7}$ seconds, P is at the point B.`,{t:'b) Find the distance AB.',m:4}],
  p:[['A','Value of T',[`P moves in the direction of $(${vec(aa5,-aa6)})$, so $\\mathbf{v} = k(${vec(aa5,-aa6)})$ with $k > 0$.`,'$$\\mathbf{v} = \\mathbf{u} + \\mathbf{a}t$$',`$$\\mathbf{i}:\\; ${aa5}k = -${aa3} + ${aa1}T$$`,`$$\\mathbf{j}:\\; -${aa6}k = ${aa4} - ${aa2}T$$`,
      `Multiply the first by ${aa6}, the second by ${aa5}, and add:`,`$$0 = ${b5} ${sg(-b6)}T$$`,`$$T = ${b7}$$`,`(Then $k = ${b8}$, which is positive, so P really is moving in that direction.)`]],
     ['B','Distance AB',['$$\\mathbf{s} = \\mathbf{u}t + \\tfrac{1}{2}\\mathbf{a}t^2$$',`$$\\mathbf{s} = (${vec(-aa3,aa4)}) \\times ${aa7} + \\tfrac{1}{2}(${vec(aa1,-aa2)}) \\times ${aa7}^2$$`,`$$\\mathbf{s} = ${vec(c3,c4)}$$`,`$$|\\mathbf{s}| = \\sqrt{(${c3})^2 + (${c4})^2} = \\sqrt{${c5}}$$`,`$$|\\mathbf{s}| = ${c6}\\text{ m}$$`]]]};
}}
