{id:'logs10',name:'Logs 10',sub:'Exact value of x/y from a^x = b^y',gen(){
  let a1=0,a2=0;while(!(a1!==a2&&gcd(a1,a2)===1)){a1=R(6)+2;a2=R(6)+2}
  return{q:['Given that',`$$${a1}^x = ${a2}^y$$`,{t:'find the exact value of $\\dfrac{x}{y}$',m:2}],
  p:[['A','Exact value',['Taking logs of both sides:',`$$\\log ${a1}^x = \\log ${a2}^y$$`,`$$x\\log ${a1} = y\\log ${a2}$$`,`$$\\frac{x}{y} = \\frac{\\log ${a2}}{\\log ${a1}}\\;\\left(= \\log_{${a1}}${a2}\\right)$$`]]]};
}}
