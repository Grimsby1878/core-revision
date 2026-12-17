{id:'surds4',name:'Surds 4',sub:'Solve a linear equation with surds',gen(){
  let n,m,k;do{n=[2,3,5,6,7,10,11][R(7)];m=RI(1,4);k=RI(2,12)*(R(4)?1:-1)}while(!(m*m!==n));
  const s=`\\sqrt{${n}}`,D=m*m-n,p=frc(k*m,D),q=frc(k,D);
  return{q:[{t:`Solve $${joinT([`x${s}`,`${k}`])} = ${m===1?'':m}x$`,m:4},'Give your answer in the form $p + q\\sqrt{'+n+'}$, where $p$ and $q$ are rational.'],
  p:[['A','Solve',['Collect the $x$ terms on one side:',`$$${k} = ${m===1?'':m}x - x${s}$$`,`$$${k} = x(${m} - ${s})$$`,`$$x = \\frac{${k}}{${m} - ${s}}$$`,
    `Multiply top and bottom by $${m} + ${s}$:`,`$$x = \\frac{${k}(${m} + ${s})}{${m*m} - ${n}} = \\frac{${poly([[k*m,''],[k,s]])}}{${D}}$$`,`$$x = ${poly([[p,''],[q,s]])}$$`]]]};
}}
