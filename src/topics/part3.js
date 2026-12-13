{id:'part3',name:'Partial Fractions 3',sub:'Improper fraction: A + B/(x − a) + C/(1 − 2x)',gen(){
  let a=0,b=0,c=0;while(!(a!==b&&a!==c&&b!==c)){a=R(6)+2;b=R(6)+2;c=R(6)+2}
  const a1=R(5)+2,b1=2*a,b2=c-2*b+2*a1*a+a,b3=b-a1*a-a1*c,c1=b3+b2*a1-b1*a1*a1,c2=0.5-a1,c3=b3+b2*0.5-b1*0.25,c4=-a1*c,c5=b3-c4-b;
  const N=poly([[-b1,'x^2'],[b2,'x'],[b3,'']]);
  return{q:['Given that',`$$\\frac{${N}}{(x - ${a1})(1 - 2x)} \\equiv A + \\frac{B}{x - ${a1}} + \\frac{C}{1 - 2x}$$`,{t:'find the values of $A$, $B$ and $C$.',m:4}],
  p:[['A','A, B and C',[`$$A(x - ${a1})(1 - 2x) + B(1 - 2x) + C(x - ${a1}) \\equiv ${N}$$`,`Let $x = ${a1}$:`,`$$${1-2*a1}B = ${c1}$$`,`$$B = ${b}$$`,
    'Let $x = \\tfrac{1}{2}$:',`$$${c2}C = ${c3}$$`,`$$C = ${c}$$`,'Let $x = 0$:',`$$-${a1}A + B - ${a1}C = ${b3}$$`,`$$-${a1}A + ${b} - ${ab(c4)} = ${b3}$$`,`$$-${a1}A = ${c5}$$`,`$$A = ${a}$$`]]]};
}}
