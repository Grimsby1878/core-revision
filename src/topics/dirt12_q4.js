{id:'dirt12_q4',subj:'maths',name:'Year 12 Test DIRT: Discriminant inequality (Q4)',sub:'Use b² − 4ac to find the set of values of k',gen(){
  const P=[[-1,4],[-4,1],[-1,9],[-9,1],[-2,8],[-8,2],[-1,16],[-16,1],[-3,12],[-12,3],[-2,18],[-18,2],[-4,9],[-9,4],[-1,25],[-25,1]];
  const [r1,r2]=P[R(P.length)],b=2*Math.sqrt(-r1*r2),c=-(r1+r2),dist=R(3)>0;
  const ineq=dist?'<':'>',qx=`kx^2 + ${b}x + (k ${c<0?'-':'+'} ${ab(c)}) = 0`;
  const kq=poly([[1,'k^2'],[c,'k'],[r1*r2,'']]);
  const set=dist?`\\{k : ${r1} < k < ${r2},\\ k \\ne 0\\}`:`\\{k : k < ${r1}\\} \\cup \\{k : k > ${r2}\\}`;
  return{q:[`The equation $${qx}$, where $k$ is a constant, ${dist?'has two distinct real roots':'has no real roots'}.`,
    {t:`a) Show that $${kq} ${ineq} 0$.`,m:2},{t:'b) Hence find the set of possible values of $k$.',m:3}],
  p:[['A','Use the discriminant',[
    dist?'Two distinct real roots: $b^2 - 4ac > 0$':'No real roots: $b^2 - 4ac < 0$',
    `$$${b}^2 - 4k(k ${c<0?'-':'+'} ${ab(c)}) ${dist?'>':'<'} 0$$`,
    `$$${b*b} - 4k^2 ${-4*c<0?'-':'+'} ${ab(4*c)}k ${dist?'>':'<'} 0$$`,
    'Divide by $-4$ and reverse the inequality:',
    `$$${kq} ${ineq} 0$$`]],
   ['B','Solve the quadratic inequality',[
    `$$(k ${r1<0?'+':'-'} ${ab(r1)})(k ${r2<0?'+':'-'} ${ab(r2)}) ${ineq} 0$$`,
    `Critical values $k = ${r1}$ and $k = ${r2}$`,
    dist?'The graph is U-shaped, so it is below zero between the roots.':'The graph is U-shaped, so it is above zero outside the roots.',
    dist?`$$${r1} < k < ${r2}$$`:`$$k < ${r1}\\quad\\text{or}\\quad k > ${r2}$$`,
    ...(dist?['Also $k \\ne 0$, or the equation would not be a quadratic (it would have only one root).']:[]),
    `$$${set}$$`]]]};
}}
