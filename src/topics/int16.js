{id:'int16',name:'Integration 16',sub:'Integrating with fractional powers',gen(){
  let a1,a2;do{a1=R(8)+2;a2=R(8)+2}while(a1===a2);const c1=a1*2;
  return{q:['Find',`$$\\int \\frac{${a1}\\sqrt{x} - ${a2}}{x^2}\\,dx$$`,{t:'giving your answer in its simplest form.',m:4}],
  p:[['A','Integral',[`$$${a1}\\sqrt{x} \\div x^2 = ${a1}x^{-\\frac{3}{2}}$$`,`$$${a2} \\div x^2 = ${a2}x^{-2}$$`,`$$\\int \\left(${a1}x^{-\\frac{3}{2}} - ${a2}x^{-2}\\right)dx$$`,
    `$$= -${c1}x^{-\\frac{1}{2}} + ${a2}x^{-1} + c$$`,`$$= -\\frac{${c1}}{\\sqrt{x}} + \\frac{${a2}}{x} + c$$`]]]};
}}
