{id:'int29',name:'Integration 29',sub:'Integrating sin², cos² and tan²',gen(){
  const typ=R(3),k=RI(1,4),A=RI(1,6),kx=k===1?'x':`${k}x`,ub=k===1?'\\frac{\\pi}{4}':`\\frac{\\pi}{${4*k}}`;
  const T=[['\\sin^2','\\cos 2A = 1 - 2\\sin^2 A','\\sin^2 A = \\tfrac{1}{2}(1 - \\cos 2A)',`\\tfrac{1}{2}x - \\frac{\\sin ${2*k===1?'':2*k}x}{${4*k}}`,`\\frac{\\pi}{${8*k}} - \\frac{1}{${4*k}}`,Math.PI/(8*k)-1/(4*k)],
    ['\\cos^2','\\cos 2A = 2\\cos^2 A - 1','\\cos^2 A = \\tfrac{1}{2}(1 + \\cos 2A)',`\\tfrac{1}{2}x + \\frac{\\sin ${2*k}x}{${4*k}}`,`\\frac{\\pi}{${8*k}} + \\frac{1}{${4*k}}`,Math.PI/(8*k)+1/(4*k)],
    ['\\tan^2','\\sec^2 A = 1 + \\tan^2 A','\\tan^2 A = \\sec^2 A - 1',`${k===1?'':`\\frac{1}{${k}}`}\\tan ${kx} - x`,`${fr(1,k)} - \\frac{\\pi}{${4*k}}`,1/k-Math.PI/(4*k)]][typ];
  return{q:[{t:`a) Use the identity $${T[1]}$ to find $\\displaystyle\\int ${A===1?'':A}${T[0]} ${kx}\\,dx$.`,m:3},{t:`b) Hence find the exact value of $\\displaystyle\\int_0^{${ub}} ${A===1?'':A}${T[0]} ${kx}\\,dx$.`,m:2}],
  p:[['A','Use the identity',[`$$${T[2]}$$`,`With $A = ${kx}$, integrate term by term:`,`$$\\int ${A===1?'':A}${T[0]} ${kx}\\,dx = ${A===1?'':A}\\left(${T[3]}\\right) + c$$`]],
   ['B','Limits',[`At $x = ${ub}$: ${typ===2?`$\\tan\\frac{\\pi}{4} = 1$`:`$\\sin\\frac{\\pi}{2} = 1$`}; at $x = 0$ everything is 0.`,`$$${A===1?'':A}\\left(${T[4]}\\right)${A===1?'':` = ${typ===2?`${fr(A,k)} - ${piFr(A,4*k)}`:`${piFr(A,8*k)} ${typ===0?'-':'+'} ${fr(A,4*k)}`}`}$$`,`$$\\approx ${fmtD(A*T[5],4)}$$`]]]};
}}
