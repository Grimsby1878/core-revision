{id:'int26',name:'Integration 26',sub:'Integration by parts with trig',gen(){
  const kA=RI(2,6),aA=RI(1,9),kB=RI(2,5),aB=RI(1,6),kC=RI(1,3),useCos=Math.random()<0.5,fC=useCos?'cos':'sin',gC=useCos?'sin':'cos';
  const cf=(n,d)=>{const s=fr(n,d);return s==='1'?'':s},Tr=(f,k)=>`\\${f} ${k===1?'':k}x`,ci=a=>a===1?'':a,pf=(n,d)=>{const g=gcd(n,d);n/=g;d/=g;return d===1?`${n===1?'':n}\\pi`:`\\frac{${n===1?'':n}\\pi}{${d}}`};
  const sgn=(n,d,body,first)=>{const s=n<0?'-':first?'':'+';return `${first?s:` ${s} `}${cf(ab(n),d)}${body}`};
  let step1,step2,res;
  if(useCos){step1=`${cf(1,kC)}x^2${Tr('sin',kC)} - \\int ${cf(2,kC)}x${Tr('sin',kC)}\\,dx`;step2=`\\int x${Tr('sin',kC)}\\,dx = -${cf(1,kC)}x${Tr('cos',kC)} + ${cf(1,kC*kC)}${Tr('sin',kC)}`;
    res=`${cf(1,kC)}x^2${Tr('sin',kC)} + ${cf(2,kC*kC)}x${Tr('cos',kC)} - ${cf(2,kC**3)}${Tr('sin',kC)}`}
  else{step1=`-${cf(1,kC)}x^2${Tr('cos',kC)} + \\int ${cf(2,kC)}x${Tr('cos',kC)}\\,dx`;step2=`\\int x${Tr('cos',kC)}\\,dx = ${cf(1,kC)}x${Tr('sin',kC)} + ${cf(1,kC*kC)}${Tr('cos',kC)}`;
    res=`-${cf(1,kC)}x^2${Tr('cos',kC)} + ${cf(2,kC*kC)}x${Tr('sin',kC)} + ${cf(2,kC**3)}${Tr('cos',kC)}`}
  return{q:['a) Find the exact value of',{t:`$$\\int_0^{\\frac{\\pi}{${2*kA}}} ${ci(aA)}x${Tr('cos',kA)}\\,dx$$`,m:5},
    `b) The region $R$ is bounded by the curve $y = ${ci(aB)}x${Tr('sin',kB)}$ and the $x$-axis for $0 \\le x \\le \\frac{\\pi}{${kB}}$.`,{t:'Find the exact area of $R$.',m:5},
    'c) Use integration by parts twice to find',{t:`$$\\int x^2${Tr(fC,kC)}\\,dx$$`,m:5}],
  p:[['A','Exact value',[`$u = x$, $\\dfrac{dv}{dx} = ${Tr('cos',kA)}$, $\\dfrac{du}{dx} = 1$, $v = ${cf(1,kA)}${Tr('sin',kA)}$`,
    `$$\\int x${Tr('cos',kA)}\\,dx = ${cf(1,kA)}x${Tr('sin',kA)} - \\int ${cf(1,kA)}${Tr('sin',kA)}\\,dx = ${cf(1,kA)}x${Tr('sin',kA)} + ${cf(1,kA*kA)}${Tr('cos',kA)}$$`,
    `Between $0$ and $\\frac{\\pi}{${2*kA}}$:`,`$$= \\left(${cf(1,kA)} \\times \\frac{\\pi}{${2*kA}} \\times 1 + 0\\right) - \\left(0 + ${fr(1,kA*kA)}\\right)$$`,
    `$$= \\frac{\\pi}{${2*kA*kA}} - ${fr(1,kA*kA)} = \\frac{\\pi - 2}{${2*kA*kA}}$$`,...(aA!==1?[`Multiply by ${aA}:`,`$$= ${cf(aA,2*kA*kA)}(\\pi - 2)$$`]:[])]],
   ['B','Area',[`$$\\text{Area} = \\int_0^{\\frac{\\pi}{${kB}}} ${ci(aB)}x${Tr('sin',kB)}\\,dx$$`,`$u = x$, $\\dfrac{dv}{dx} = ${Tr('sin',kB)}$, $\\dfrac{du}{dx} = 1$, $v = -${cf(1,kB)}${Tr('cos',kB)}$`,
    `$$\\int x${Tr('sin',kB)}\\,dx = -${cf(1,kB)}x${Tr('cos',kB)} + \\int ${cf(1,kB)}${Tr('cos',kB)}\\,dx = -${cf(1,kB)}x${Tr('cos',kB)} + ${cf(1,kB*kB)}${Tr('sin',kB)}$$`,
    `At $x = \\frac{\\pi}{${kB}}$: $-${cf(1,kB)} \\times \\frac{\\pi}{${kB}} \\times (-1) + 0 = ${pf(1,kB*kB)}$`,'At $x = 0$: $0$',`$$\\text{Area} = ${aB===1?'':`${aB} \\times ${pf(1,kB*kB)} = `}${pf(aB,kB*kB)}$$`]],
   ['C','By parts twice',[`First: $u = x^2$, $\\dfrac{dv}{dx} = ${Tr(fC,kC)}$, $\\dfrac{du}{dx} = 2x$, $v = ${useCos?'':'-'}${cf(1,kC)}${Tr(gC,kC)}$`,`$$I = ${step1}$$`,
    `Second: $u = x$, $\\dfrac{dv}{dx} = ${Tr(gC,kC)}$`,`$$${step2}$$`,'Put it together:',`$$I = ${res} + c$$`]]]};
}}
