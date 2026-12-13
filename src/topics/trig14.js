{id:'trig14',name:'Trigonometry 14',sub:'Exact values of sin, cos and cot of A − B',gen(){
  let a1=R(5)+3,a2=R(8)+9;while(gcd(a1,a2)>1)a2=R(8)+9;const a3=R(3)+3,a4=R(4)+7,b1=a2*a2-a1*a1,b2=a3*a3,b3=a4*a4,b4=b3-b2,c1=a2*a4,c2=a1*a3,F=(n,d)=>`\\frac{${n}}{${d}}`;
  const sA=surd(b1),sB=surd(b4),sAB=surd(b1*b4);
  const sinN=/^\d+$/.test(sAB)?`-${c2+(+sAB)}`:`-${c2} - ${sAB}`,cosN=`-${surd(a3*a3*b1)} + ${surd(a1*a1*b4)}`;
  return{q:[`Given that $\\sin A = ${F(a1,a2)}$, where $A$ is acute, and that $\\cos B = -${F(a3,a4)}$, where $B$ is obtuse, calculate the exact value of`,'a) $\\sin(A - B)$','b) $\\cos(A - B)$',{t:'c) $\\cot(A - B)$',m:7}],
  p:[['A','sin(A − B)',['Using Pythagoras to find the missing side of the triangle for $A$:',`$$x = \\sqrt{${a2}^2 - ${a1}^2} = \\sqrt{${b1}}${sA!==`\\sqrt{${b1}}`?` = ${sA}`:''}$$`,`$$\\cos A = ${F(sA,a2)}$$`,
    '$$\\sin^2 B = 1 - \\cos^2 B$$',`$$\\sin^2 B = 1 - ${F(b2,b3)} = ${F(b4,b3)}$$`,`$$\\sin B = \\pm${F(sB,a4)}$$`,`$B$ is obtuse, so $\\sin B > 0$: $\\sin B = ${F(sB,a4)}$`,
    '$$\\sin(A - B) = \\sin A\\cos B - \\cos A\\sin B$$',`$$= ${F(a1,a2)} \\times \\left(-${F(a3,a4)}\\right) - ${F(sA,a2)} \\times ${F(sB,a4)}$$`,`$$\\sin(A - B) = ${F(sinN,c1)}$$`]],
   ['B','cos(A − B)',['$$\\cos(A - B) = \\cos A\\cos B + \\sin A\\sin B$$',`$$= ${F(sA,a2)} \\times \\left(-${F(a3,a4)}\\right) + ${F(a1,a2)} \\times ${F(sB,a4)}$$`,`$$\\cos(A - B) = ${F(cosN,c1)}$$`]],
   ['C','cot(A − B)',['$$\\cot(A - B) = \\frac{\\cos(A - B)}{\\sin(A - B)}$$',`$$= ${F(cosN,sinN)}$$`]]]};
}}
