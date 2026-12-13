{id:'logs3',name:'Logs 3',sub:'Solve a log equation, rejecting invalid roots',gen(){
  let a1,a2,a3,b1,b2,b3,b4,b5=0,c2,c3,c4=0;
  while(!(b5>0&&c4>0)){a1=R(5)+3;a2=R(3)+2;a3=R(4)+5;b1=a2*a2;b2=2*a2;b3=a1*a3;b4=b2+a1;b5=b3-b1;
    const d=b4*b4+4*b5;c2=rd((b4+Math.sqrt(d))/2,2);c3=rd((b4-Math.sqrt(d))/2,2);c4=a3-c3}
  const L=`\\log_{${a1}}`;
  return{q:['Find any real values of $x$ such that',`$$2${L}(${a2} - x) - ${L}(x + ${a3}) = 1$$`,{t:'',m:6}],
  p:[['A','Solution',[`$$${L}(${a2} - x)^2 - ${L}(x + ${a3}) = ${L}${a1}$$`,`$$${L}\\frac{(${a2} - x)^2}{x + ${a3}} = ${L}${a1}$$`,
    `$$\\frac{(${a2} - x)^2}{x + ${a3}} = ${a1}$$`,`$$(${a2} - x)^2 = ${a1}(x + ${a3})$$`,`$$${b1} - ${b2}x + x^2 = ${a1}x + ${b3}$$`,
    `$$x^2 - ${b4}x - ${b5} = 0$$`,`$$x = \\frac{${b4} \\pm \\sqrt{(-${b4})^2 - 4 \\times 1 \\times (-${b5})}}{2 \\times 1}$$`,
    `$$x = ${c2},\\quad x = ${c3}$$`,`$x \\ne ${c2}$ as $${L}(${a2} - ${c2})$ is not valid`,`$$x = ${c3}$$`]]]};
}}
