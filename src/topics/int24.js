{id:'int24',name:'Integration 24',sub:'Integration by substitution (three types)',gen(){
  const cA=RI(2,9),kA=RI(1,9),nA=RI(3,6),pB=RI(1,3),qB=pB+RI(1,3),kB=pB*pB,mB=qB*qB-kB,aC=RI(2,8),nC=RI(2,5),In=`x^2 + ${kA}`;
  const cf=(n,d)=>{const s=fr(n,d);return s==='1'?'':s},vN=2*(qB**3-pB**3)-6*kB*(qB-pB),tw=2**(nC+1);
  return{q:[`a) Use the substitution $u = ${In}$ to find`,{t:`$$\\int ${cA}x(${In})^{${nA}}\\,dx$$`,m:3},
    `b) Use the substitution $u = x + ${kB}$ to find the exact value of`,{t:`$$\\int_0^{${mB}} \\frac{x}{\\sqrt{x + ${kB}}}\\,dx$$`,m:5},
    'c) Use the substitution $u = \\cos x$ to find the exact value of',{t:`$$\\int_0^{\\frac{\\pi}{3}} ${aC}\\sin x\\cos^{${nC}}x\\,dx$$`,m:5}],
  p:[['A','Substitution',[`$u = ${In}$, $\\dfrac{du}{dx} = 2x$, so $x\\,dx = \\tfrac{1}{2}\\,du$`,`$$\\int ${cA}x(${In})^{${nA}}\\,dx = \\int ${cf(cA,2)}u^{${nA}}\\,du$$`,
    `$$= ${cf(cA,2*(nA+1))}u^{${nA+1}} + c = ${cf(cA,2*(nA+1))}(${In})^{${nA+1}} + c$$`]],
   ['B','Exact value',[`$u = x + ${kB}$, so $dx = du$ and $x = u - ${kB}$`,`$x = 0 \\to u = ${kB}$, $x = ${mB} \\to u = ${qB*qB}$`,`$$I = \\int_{${kB}}^{${qB*qB}} \\frac{u - ${kB}}{\\sqrt{u}}\\,du = \\int_{${kB}}^{${qB*qB}} \\left(u^{\\frac{1}{2}} - ${kB===1?'':kB}u^{-\\frac{1}{2}}\\right)du$$`,
    `$$= \\left[\\tfrac{2}{3}u^{\\frac{3}{2}} - ${2*kB}u^{\\frac{1}{2}}\\right]_{${kB}}^{${qB*qB}}$$`,`$$= \\left(\\tfrac{2}{3} \\times ${qB**3} - ${2*kB} \\times ${qB}\\right) - \\left(\\tfrac{2}{3} \\times ${pB**3} - ${2*kB} \\times ${pB}\\right)$$`,`$$= ${fr(vN,3)}$$`]],
   ['C','Exact value',['$u = \\cos x$, so $\\dfrac{du}{dx} = -\\sin x$ and $\\sin x\\,dx = -du$','$x = 0 \\to u = 1$, $x = \\frac{\\pi}{3} \\to u = \\frac{1}{2}$',
    `$$I = \\int_1^{\\frac{1}{2}} -${aC}u^{${nC}}\\,du$$`,'Swap the limits to remove the minus sign:',`$$I = \\int_{\\frac{1}{2}}^1 ${aC}u^{${nC}}\\,du = \\left[${cf(aC,nC+1)}u^{${nC+1}}\\right]_{\\frac{1}{2}}^1$$`,
    `$$= ${cf(aC,nC+1)}\\left(1 - \\frac{1}{${tw}}\\right) = ${fr(aC*(tw-1),(nC+1)*tw)}$$`]]]};
}}
