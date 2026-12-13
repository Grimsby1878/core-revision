{id:'circ5',name:'Circles 5',sub:'Circle in terms of k meets a line',gen(){
  let a1,a2,a3,a4,a5,a6,a7,c1,c2,c3,c4,c5,d1,d2,d3,e1,e2,e3,e4,e5,e6,e7,f1;
  do{a1=R(10)+2;a2=R(10)+2;a3=a1*2;a4=a2*2;a5=(R(4)+1)*2+1;a6=R(3)+2;a7=R(3)+1;
    c1=a6**2;c2=2*a6*a7;c3=a7**2;c4=a4*a6;c5=a4*a7;d1=c1+1;d2=a3-c4;d3=c3+a5;
    e1=d2**2;e2=2*c2*d2;e3=c2**2;e4=4*d1*d3;e5=4*d1*c5;e6=e2+e5;e7=e3-e4;f1=e6**2-4*e1*e7;
  }while(!(a1!==a2&&a6!==a7&&d2>0&&f1>0));
  const b1=a1**2,b2=a2**2,b3=b1+b2,f2=2*e1,s=Math.sqrt(f1),k1=rd((e6-s)/f2,3),k2=rd((e6+s)/f2,3);
  return{q:['A circle $C$ has equation',`$$x^2 + y^2 + ${a3}kx - ${a4}ky + ${a5} = 0$$`,'where $k$ is a constant.',
    {t:'a) Find, in terms of $k$, the coordinates of the centre of $C$ and the radius of $C$.',m:3},
    `A line with equation $y = ${a6}x - ${a7}$ intersects $C$ at two distinct points.`,{t:'b) Find the range of possible values of $k$.',m:6}],
  p:[['A','Centre and radius',[`$$x^2 + ${a3}kx + y^2 - ${a4}ky + ${a5} = 0$$`,`$$(x + ${a1}k)^2 - ${b1}k^2 + (y - ${a2}k)^2 - ${b2}k^2 + ${a5} = 0$$`,
    `$$(x + ${a1}k)^2 + (y - ${a2}k)^2 = ${b3}k^2 - ${a5}$$`,`Centre $= (-${a1}k,\\,${a2}k)$`,`Radius $= \\sqrt{${b3}k^2 - ${a5}}$`]],
   ['B','Range of k',['Substitute the line into the circle; two distinct points means $b^2 - 4ac > 0$.',
    `$$x^2 + (${a6}x - ${a7})^2 + ${a3}kx - ${a4}k(${a6}x - ${a7}) + ${a5} = 0$$`,
    `$$x^2 + ${c1}x^2 - ${c2}x + ${c3} + ${a3}kx - ${c4}kx + ${c5}k + ${a5} = 0$$`,
    `$$${d1}x^2 + (${d2}k - ${c2})x + ${d3} + ${c5}k = 0$$`,`$$a = ${d1},\\quad b = ${d2}k - ${c2},\\quad c = ${d3} + ${c5}k$$`,
    `$$(${d2}k - ${c2})^2 - 4\\times ${d1}\\times (${d3} + ${c5}k) > 0$$`,`$$${e1}k^2 - ${e2}k + ${e3} - ${e4} - ${e5}k > 0$$`,
    `$$${poly([[e1,'k^2'],[-e6,'k'],[e7,'']])} > 0$$`,`$$\\text{Critical values: } k = \\frac{${e6} \\pm \\sqrt{${f1}}}{${f2}}$$`,
    `$$k < \\frac{${e6} - \\sqrt{${f1}}}{${f2}} \\quad\\text{or}\\quad k > \\frac{${e6} + \\sqrt{${f1}}}{${f2}}$$`,`$$k < ${k1} \\quad\\text{or}\\quad k > ${k2}$$`]]]};
}}
