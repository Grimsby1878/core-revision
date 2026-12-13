{id:'int8',name:'Integration 8',sub:'Substitution x = sin θ',gen(){
  const t='\\theta';
  return{q:[`Use the substitution $x = \\sin${t}$ to find`,{t:'$$\\int \\frac{1}{(1 - x^2)^{\\frac{3}{2}}}\\,dx$$',m:5}],
  p:[['A','Substitution',[`$$\\frac{dx}{d${t}} = \\cos${t}\\qquad dx = \\cos${t}\\,d${t}$$`,`$$\\int \\frac{\\cos${t}}{(1 - \\sin^2${t})^{\\frac{3}{2}}}\\,d${t}$$`,`$$= \\int \\frac{\\cos${t}}{(\\cos^2${t})^{\\frac{3}{2}}}\\,d${t}$$`,
    `$$= \\int \\frac{\\cos${t}}{\\cos^3${t}}\\,d${t} = \\int \\frac{1}{\\cos^2${t}}\\,d${t}$$`,`$$= \\int \\sec^2${t}\\,d${t}$$`,`$$I = \\tan${t} + c$$`,
    `Since $\\sin${t} = x$, $\\cos${t} = \\sqrt{1 - x^2}$:`,'$$I = \\frac{x}{\\sqrt{1 - x^2}} + c$$']]]};
}}
