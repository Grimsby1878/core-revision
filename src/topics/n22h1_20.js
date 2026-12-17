{id:'n22h1_20',subj:'y11',cls:true,qn:20,name:'Q20: Quadratic with one solution',sub:'Working backwards from a repeated root (3 marks)',gen(){
  const s=(R(13)+3)*(R(2)?1:-1),[b,c]=[['b','c'],['p','q'],['m','n']][R(3)],fz=`x ${s<0?'+':'-'} ${ab(s)}`,w=R(2);
  return{q:[w?`The only solution to $\\;x^2 + ${b}x + ${c} = 0\\;$ is $\\;x = ${s}$`:`The equation $\\;x^2 + ${b}x + ${c} = 0\\;$ has exactly one solution, $x = ${s}$`,{t:`Work out the values of $${b}$ and $${c}$.`,m:3}],
  p:[['A','Answer',[`One solution means a repeated factor: $(${fz})(${fz}) = 0$ M1`,`Expand: $x^2 ${s<0?'+':'-'} ${ab(s)}x ${s<0?'+':'-'} ${ab(s)}x + ${s*s}$ M1`,`$= x^2 ${s<0?'+':'-'} ${2*ab(s)}x + ${s*s}$`,`$${b} = ${-2*s},\\quad ${c} = ${s*s}$ A1`]],
     ['X','Mistakes and misconceptions',[`Using $(x ${s<0?'-':'+'} ${ab(s)})$. If $x = ${s}$ then $${fz} = 0$, so the sign changes.`,`Squaring each term to get $x^2 + ${s*s}$. Expand the double bracket to get the $x$ term.`,`Substituting $x = ${s}$ only. One equation is not enough to find two unknowns.`]]]};
}}
