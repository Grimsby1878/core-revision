{id:'ineq3',name:'Inequalities 3',sub:'Inequality with x in the denominator',gen(){
  const a=RI(2,12),b=RI(1,4),c=RI(-4,4),gt=R(2)===0,r2=frc(a+b*c,b),xc=poly([[1,'x'],[-c,'']]),sym=gt?'>':'<';
  return{q:[{t:`Solve $\\dfrac{${a}}{${xc}} ${sym} ${b}$, giving your answer in set notation.`,m:4}],
  p:[['A','Solve',[`$${c===0?'x':`(${xc})`}$ could be negative, so multiply both sides by $${c===0?'x^2':`(${xc})^2`}$, which is positive:`,`$$${a}(${xc}) ${sym} ${b}(${xc})^2$$`,
    `$$0 ${sym} ${b}(${xc})^2 - ${a}(${xc})$$`,`$$0 ${sym} (${xc})(${poly([[b,'x'],[-(b*c+a),'']])})$$`,`Critical values: $x = ${c}$ and $x = ${fTx(r2)}$`,
    `The quadratic is a U shape, so it is ${gt?'negative between':'positive outside'} the critical values.`,gt?`$$\\{x : ${c} < x < ${fTx(r2)}\\}$$`:`$$\\{x : x < ${c}\\} \\cup \\{x : x > ${fTx(r2)}\\}$$`,
    `($x = ${c}$ is excluded because the fraction is not defined there.)`]]]};
}}
