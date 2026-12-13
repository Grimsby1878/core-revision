{id:'diff8',name:'Differentiation 8',sub:'Differentiation from first principles: sin and cos',gen(){
  const s=R(2)===0,f=s?'\\sin':'\\cos',th='\\theta',lim='$$\\frac{\\sin h}{h} \\to 1\\quad\\text{and}\\quad\\frac{\\cos h - 1}{h} \\to 0$$';
  const exp=s?`${f}${th}\\cos h + \\cos${th}\\sin h - ${f}${th}`:`${f}${th}\\cos h - \\sin${th}\\sin h - ${f}${th}`,
    grp=s?`${f}${th}(\\cos h - 1) + \\cos${th}\\sin h`:`${f}${th}(\\cos h - 1) - \\sin${th}\\sin h`,
    spl=s?`${f}${th}\\left(\\frac{\\cos h - 1}{h}\\right) + \\cos${th}\\left(\\frac{\\sin h}{h}\\right)`:`${f}${th}\\left(\\frac{\\cos h - 1}{h}\\right) - \\sin${th}\\left(\\frac{\\sin h}{h}\\right)`,
    ans=s?`\\cos${th}`:`-\\sin${th}`;
  return{q:[{t:`Given that $${th}$ is measured in radians, prove from first principles that the derivative of $${f}${th}$ is $${ans}$.`,m:5},'You may assume that, as $h \\to 0$,',lim],
  p:[['A','Proof',[`Let $P = (${th}, ${f}${th})$ and $Q = (${th} + h, ${f}(${th} + h))$`,`$$\\text{Gradient of }PQ = \\frac{\\delta y}{\\delta${th}} = \\frac{${f}(${th} + h) - ${f}${th}}{${th} + h - ${th}}$$`,
    `$$\\frac{\\delta y}{\\delta${th}} = \\frac{${exp}}{h}$$`,`$$\\frac{\\delta y}{\\delta${th}} = \\frac{${grp}}{h}$$`,`$$\\frac{\\delta y}{\\delta${th}} = ${spl}$$`,'As $h \\to 0$:',
    `$$\\frac{\\delta y}{\\delta${th}} \\to ${s?`${f}${th} \\times 0 + \\cos${th} \\times 1`:`${f}${th} \\times 0 - \\sin${th} \\times 1`}$$`,`$$\\frac{dy}{d${th}} = \\lim_{h \\to 0}\\frac{\\delta y}{\\delta${th}} = ${ans}$$`]]]};
}}
