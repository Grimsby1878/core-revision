{id:'int27',name:'Integration 27',sub:'Substitution: exponential, root and tan',gen(){
  const kA=RI(1,5),mA=RI(2,6),pB=RI(1,3),qB=pB+RI(1,4),kB=RI(1,5),cB=RI(1,4),aC=RI(2,6),cC=RI(1,9),third=Math.random()<0.5;
  const up=third?`${aC}\\sqrt{3}`:`${aC}`,th=third?'\\frac{\\pi}{3}':'\\frac{\\pi}{4}',dn=third?3:4,ci=a=>a===1?'':a,cf=(n,d)=>{const s=fr(n,d);return s==='1'?'':s};
  const pf=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?`${n===1?'':n}\\pi`:`\\frac{${n===1?'':n}\\pi}{${d}}`},T='\\theta';
  return{q:[`a) Use the substitution $u = e^x + ${kA}$ to find the exact value of`,`$$\\int_0^{\\ln ${mA}} \\frac{e^{2x}}{e^x + ${kA}}\\,dx$$`,{t:'giving your answer in the form $a - b\\ln c$, where $a$, $b$ and $c$ are rational.',m:6},
    'b) Use the substitution $u = \\sqrt{x}$ to find the exact value of',{t:`$$\\int_{${pB*pB}}^{${qB*qB}} \\frac{${cB}}{\\sqrt{x}(${kB} + \\sqrt{x})}\\,dx$$`,m:5},
    `c) Use the substitution $x = ${aC}\\tan${T}$ to find the exact value of`,{t:`$$\\int_0^{${up}} \\frac{${cC}}{${aC*aC} + x^2}\\,dx$$`,m:5}],
  p:[['A','Exact value',[`$u = e^x + ${kA}$, so $\\dfrac{du}{dx} = e^x$, $dx = \\dfrac{du}{e^x}$`,'$e^{2x} = e^x \\times e^x$, so',`$$\\frac{e^{2x}}{e^x + ${kA}}\\,dx = e^x \\times \\frac{du}{u}$$`,
    `$e^x = u - ${kA}$, so the integral is`,`$$\\int \\frac{u - ${kA}}{u}\\,du = \\int \\left(1 - \\frac{${kA}}{u}\\right)du$$`,`$x = 0 \\to u = ${1+kA}$, $x = \\ln ${mA} \\to u = ${mA+kA}$`,
    `$$= \\Big[u - ${ci(kA)}\\ln u\\Big]_{${1+kA}}^{${mA+kA}}$$`,`$$= (${mA+kA} - ${ci(kA)}\\ln ${mA+kA}) - (${1+kA} - ${ci(kA)}\\ln ${1+kA})$$`,`$$= ${mA-1} - ${ci(kA)}\\ln\\left(${fr(mA+kA,1+kA)}\\right)$$`]],
   ['B','Exact value',['$u = \\sqrt{x}$, so $x = u^2$, $dx = 2u\\,du$',`$x = ${pB*pB} \\to u = ${pB}$, $x = ${qB*qB} \\to u = ${qB}$`,`$$\\frac{${cB}}{u(${kB} + u)} \\times 2u\\,du = \\frac{${2*cB}}{${kB} + u}\\,du$$`,
    `$$= \\Big[${2*cB}\\ln(${kB} + u)\\Big]_{${pB}}^{${qB}}$$`,`$$= ${2*cB}\\ln ${kB+qB} - ${2*cB}\\ln ${kB+pB} = ${2*cB}\\ln\\left(${fr(kB+qB,kB+pB)}\\right)$$`]],
   ['C','Exact value',[`$x = ${aC}\\tan${T}$, so $dx = ${aC}\\sec^2${T}\\,d${T}$`,`$$${aC*aC} + x^2 = ${aC*aC} + ${aC*aC}\\tan^2${T} = ${aC*aC}\\sec^2${T}$$`,
    `$$\\frac{${cC}}{${aC*aC}\\sec^2${T}} \\times ${aC}\\sec^2${T}\\,d${T} = ${fr(cC,aC)}\\,d${T}$$`,`$x = 0 \\to ${T} = 0$, $x = ${up} \\to \\tan${T} = ${third?'\\sqrt{3}':'1'}$, $${T} = ${th}$`,
    `$$= \\Big[${cf(cC,aC)}${T}\\Big]_0^{${th}} = ${fr(cC,aC)} \\times ${th} = ${pf(cC,aC*dn)}$$`]]]};
}}
