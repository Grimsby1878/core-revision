{id:'trig26',name:'Trigonometry 26',sub:'Nasty proof questions: prove the identity, then use it',gen(){
  const D=x=>fmtD(x,1)+'^\\circ',dg=Math.PI/180,asd=v=>Math.asin(v)/dg,acd=v=>Math.acos(v)/dg,atd=v=>Math.atan(v)/dg,list=a=>a.map(D).join(',\\ ');
  const sgn=()=>R(2)?1:-1,pick=a=>a[R(a.length)];
  const Q=[
  ()=>{const k=pick([3,4,5,6,8])*sgn(),s=frc(2,k),al=asd(ab(2/k)),u=k>0?[al,180-al]:[180+al,360-al];
    return{id:'\\tan\\theta + \\cot\\theta \\equiv 2\\operatorname{cosec} 2\\theta',cond:'\\theta \\ne \\frac{n\\pi}{2},\\ n \\in \\mathbb{Z}',
      pf:['$$\\text{LHS} = \\frac{\\sin\\theta}{\\cos\\theta} + \\frac{\\cos\\theta}{\\sin\\theta}$$','$$= \\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin\\theta\\cos\\theta} = \\frac{1}{\\sin\\theta\\cos\\theta}$$',
        '$$= \\frac{2}{2\\sin\\theta\\cos\\theta} = \\frac{2}{\\sin 2\\theta}$$','$$= 2\\operatorname{cosec} 2\\theta = \\text{RHS}\\quad\\blacksquare$$'],
      hq:`b) Hence solve $\\tan\\theta + \\cot\\theta = ${k}$ for $0^\\circ < \\theta < 180^\\circ$, giving answers to 1 decimal place.`,
      hs:[`$$2\\operatorname{cosec} 2\\theta = ${k} \\;\\Rightarrow\\; \\sin 2\\theta = ${fTx(s)}$$`,`$0^\\circ < 2\\theta < 360^\\circ$: $\\; 2\\theta = ${list(u)}$`,`$$\\theta = ${list(u.map(v=>v/2))}$$`]}},
  ()=>{const k=pick([1,3,4,5,6])*sgn(),b=atd(2/k),u=[(b+180)%180,(b+180)%180+180];
    return{id:'\\cot\\theta - \\tan\\theta \\equiv 2\\cot 2\\theta',cond:'\\theta \\ne \\frac{n\\pi}{2},\\ n \\in \\mathbb{Z}',
      pf:['$$\\text{LHS} = \\frac{\\cos\\theta}{\\sin\\theta} - \\frac{\\sin\\theta}{\\cos\\theta} = \\frac{\\cos^2\\theta - \\sin^2\\theta}{\\sin\\theta\\cos\\theta}$$','Use $\\cos 2\\theta = \\cos^2\\theta - \\sin^2\\theta$ and $\\sin\\theta\\cos\\theta = \\tfrac{1}{2}\\sin 2\\theta$:',
        '$$= \\frac{\\cos 2\\theta}{\\tfrac{1}{2}\\sin 2\\theta} = 2\\cot 2\\theta = \\text{RHS}\\quad\\blacksquare$$'],
      hq:`b) Hence solve $\\cot\\theta - \\tan\\theta = ${k}$ for $0^\\circ < \\theta < 180^\\circ$, giving answers to 1 decimal place.`,
      hs:[`$$2\\cot 2\\theta = ${k} \\;\\Rightarrow\\; \\tan 2\\theta = ${fTx(frc(2,k))}$$`,`$0^\\circ < 2\\theta < 360^\\circ$: $\\; 2\\theta = ${list(u)}$`,`$$\\theta = ${list(u.map(v=>v/2))}$$`]}},
  ()=>{const c=pick([0.5,-0.5,0.2,0.6,-0.3,0.8,-0.7]),g=acd(c),u=[g,360-g,360+g];
    return{id:'\\cos 3A \\equiv 4\\cos^3 A - 3\\cos A',cond:'',
      pf:['$$\\cos 3A = \\cos(2A + A) = \\cos 2A\\cos A - \\sin 2A\\sin A$$','$$= (2\\cos^2 A - 1)\\cos A - (2\\sin A\\cos A)\\sin A$$','$$= 2\\cos^3 A - \\cos A - 2\\cos A\\sin^2 A$$',
        'Use $\\sin^2 A = 1 - \\cos^2 A$:','$$= 2\\cos^3 A - \\cos A - 2\\cos A(1 - \\cos^2 A)$$','$$= 4\\cos^3 A - 3\\cos A\\quad\\blacksquare$$'],
      hq:`b) Hence solve $4\\cos^3 x - 3\\cos x = ${c}$ for $0^\\circ \\le x \\le 180^\\circ$, giving answers to 1 decimal place.`,
      hs:[`$$\\cos 3x = ${c}$$`,`$0^\\circ \\le 3x \\le 540^\\circ$: $\\; 3x = ${list(u)}$`,`$$x = ${list(u.map(v=>v/3))}$$`]}},
  ()=>{const s=pick([0.5,0.3,0.8,0.6,-0.5,-0.4]),d=asd(ab(s)),u=s>0?[d,180-d,360+d,540-d]:[180+d,360-d];
    return{id:'\\sin 3A \\equiv 3\\sin A - 4\\sin^3 A',cond:'',
      pf:['$$\\sin 3A = \\sin(2A + A) = \\sin 2A\\cos A + \\cos 2A\\sin A$$','$$= (2\\sin A\\cos A)\\cos A + (1 - 2\\sin^2 A)\\sin A$$','$$= 2\\sin A\\cos^2 A + \\sin A - 2\\sin^3 A$$',
        'Use $\\cos^2 A = 1 - \\sin^2 A$:','$$= 2\\sin A(1 - \\sin^2 A) + \\sin A - 2\\sin^3 A$$','$$= 3\\sin A - 4\\sin^3 A\\quad\\blacksquare$$'],
      hq:`b) Hence solve $3\\sin x - 4\\sin^3 x = ${s}$ for $0^\\circ \\le x \\le 180^\\circ$, giving answers to 1 decimal place.`,
      hs:[`$$\\sin 3x = ${s}$$`,`$0^\\circ \\le 3x \\le 540^\\circ$: $\\; 3x = ${list(u)}$`,`$$x = ${list(u.map(v=>v/3))}$$`]}},
  ()=>{const k=pick([2,3,4,0.5,-2,-3,-0.5]),a=atd(k),u=[(a+180)%180,(a+180)%180+180];
    return{id:'\\frac{1 - \\cos 2\\theta + \\sin 2\\theta}{1 + \\cos 2\\theta + \\sin 2\\theta} \\equiv \\tan\\theta',cond:'\\text{given } 1 + \\cos 2\\theta + \\sin 2\\theta \\ne 0',
      pf:['Use $1 - \\cos 2\\theta = 2\\sin^2\\theta$, $\\;1 + \\cos 2\\theta = 2\\cos^2\\theta$, $\\;\\sin 2\\theta = 2\\sin\\theta\\cos\\theta$:','$$\\text{LHS} = \\frac{2\\sin^2\\theta + 2\\sin\\theta\\cos\\theta}{2\\cos^2\\theta + 2\\sin\\theta\\cos\\theta}$$',
        '$$= \\frac{2\\sin\\theta(\\sin\\theta + \\cos\\theta)}{2\\cos\\theta(\\cos\\theta + \\sin\\theta)}$$','$$= \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta = \\text{RHS}\\quad\\blacksquare$$'],
      hq:`b) Hence solve $\\dfrac{1 - \\cos 2\\theta + \\sin 2\\theta}{1 + \\cos 2\\theta + \\sin 2\\theta} = ${k}$ for $0^\\circ \\le \\theta < 360^\\circ$, giving answers to 1 decimal place.`,
      hs:[`$$\\tan\\theta = ${k}$$`,`$$\\theta = ${list(u)}$$`,`Check: neither makes $1 + \\cos 2\\theta + \\sin 2\\theta = 0$ (that needs $\\cos\\theta = 0$ or $\\tan\\theta = -1$).`]}},
  ()=>{const k=pick([1,3,4,5,6])*sgn(),b=atd(2/k),u=[(b+180)%180,(b+180)%180+180];
    return{id:'\\frac{\\cos 3\\theta}{\\sin\\theta} + \\frac{\\sin 3\\theta}{\\cos\\theta} \\equiv 2\\cot 2\\theta',cond:'\\theta \\ne (90n)^\\circ,\\ n \\in \\mathbb{Z}',
      pf:['Combine over a common denominator:','$$\\text{LHS} = \\frac{\\cos 3\\theta\\cos\\theta + \\sin 3\\theta\\sin\\theta}{\\sin\\theta\\cos\\theta}$$','The top is $\\cos(3\\theta - \\theta)$:',
        '$$= \\frac{\\cos 2\\theta}{\\tfrac{1}{2}\\sin 2\\theta} = 2\\cot 2\\theta = \\text{RHS}\\quad\\blacksquare$$','(You can also expand $\\cos(2\\theta + \\theta)$ and $\\sin(2\\theta + \\theta)$ fully, but it takes much longer.)'],
      hq:`b) Hence solve $\\dfrac{\\cos 3\\theta}{\\sin\\theta} + \\dfrac{\\sin 3\\theta}{\\cos\\theta} = ${k}$ for $0^\\circ < \\theta < 180^\\circ$, giving answers to 1 decimal place.`,
      hs:[`$$2\\cot 2\\theta = ${k} \\;\\Rightarrow\\; \\tan 2\\theta = ${fTx(frc(2,k))}$$`,`$0^\\circ < 2\\theta < 360^\\circ$: $\\; 2\\theta = ${list(u)}$`,`$$\\theta = ${list(u.map(v=>v/2))}$$`,'Neither is a multiple of 90°, so both are valid.']}},
  ()=>{const k=pick([1,3,4,-1,5,0]);
    return{id:'\\frac{\\sin 3\\theta}{\\sin\\theta} - \\frac{\\cos 3\\theta}{\\cos\\theta} \\equiv 2',cond:'\\theta \\ne (90n)^\\circ,\\ n \\in \\mathbb{Z}',
      pf:['Combine over a common denominator:','$$\\text{LHS} = \\frac{\\sin 3\\theta\\cos\\theta - \\cos 3\\theta\\sin\\theta}{\\sin\\theta\\cos\\theta}$$','The top is $\\sin(3\\theta - \\theta)$:',
        '$$= \\frac{\\sin 2\\theta}{\\tfrac{1}{2}\\sin 2\\theta} = 2 = \\text{RHS}\\quad\\blacksquare$$'],
      hq:`b) Explain why the equation $\\dfrac{\\sin 3\\theta}{\\sin\\theta} - \\dfrac{\\cos 3\\theta}{\\cos\\theta} = ${k}$ has no solutions, and show that $\\dfrac{\\sin 3\\theta}{\\sin\\theta} - \\dfrac{\\cos 3\\theta}{\\cos\\theta} = 2\\sin\\theta$ has no solutions either.`,
      hs:[`The left-hand side always equals 2 (where it is defined), and $2 \\ne ${k}$, so there are no solutions.`,'For the second: $2 = 2\\sin\\theta \\Rightarrow \\sin\\theta = 1 \\Rightarrow \\theta = 90^\\circ + 360^\\circ n$.',
        'But then $\\cos\\theta = 0$, which is excluded, so there are no solutions.']}},
  ()=>{const T=pick([['\\frac{\\pi}{6}','\\frac{\\pi}{3}','\\frac{1}{\\sqrt{3}}','\\frac{2}{\\sqrt{3}}','-\\frac{128}{9}'],['\\frac{\\pi}{8}','\\frac{\\pi}{4}','1','\\sqrt{2}','-32\\sqrt{2}'],['\\frac{\\pi}{12}','\\frac{\\pi}{6}','\\sqrt{3}','2','-128\\sqrt{3}'],['\\frac{\\pi}{3}','\\frac{2\\pi}{3}','-\\frac{1}{\\sqrt{3}}','\\frac{2}{\\sqrt{3}}','\\frac{128}{9}']]);
    return{id:'-16\\cot 2\\theta\\operatorname{cosec}^3 2\\theta \\equiv \\sec^4\\theta - \\operatorname{cosec}^4\\theta',cond:'\\theta \\ne \\frac{n\\pi}{2},\\ n \\in \\mathbb{Z}',
      pf:['Start from the right and use the difference of two squares:','$$\\sec^4\\theta - \\operatorname{cosec}^4\\theta = (\\sec^2\\theta + \\operatorname{cosec}^2\\theta)(\\sec^2\\theta - \\operatorname{cosec}^2\\theta)$$',
        '$$= \\left(\\frac{1}{\\cos^2\\theta} + \\frac{1}{\\sin^2\\theta}\\right)\\left(\\frac{1}{\\cos^2\\theta} - \\frac{1}{\\sin^2\\theta}\\right)$$','$$= \\frac{\\sin^2\\theta + \\cos^2\\theta}{\\sin^2\\theta\\cos^2\\theta} \\times \\frac{\\sin^2\\theta - \\cos^2\\theta}{\\sin^2\\theta\\cos^2\\theta}$$',
        'Use $\\sin^2\\theta + \\cos^2\\theta = 1$ and $\\sin^2\\theta - \\cos^2\\theta = -\\cos 2\\theta$:','$$= \\frac{-\\cos 2\\theta}{(\\sin\\theta\\cos\\theta)^4}$$','$\\sin\\theta\\cos\\theta = \\tfrac{1}{2}\\sin 2\\theta$, so $(\\sin\\theta\\cos\\theta)^4 = \\tfrac{1}{16}\\sin^4 2\\theta$:',
        '$$= \\frac{-16\\cos 2\\theta}{\\sin^4 2\\theta} = -16 \\times \\frac{\\cos 2\\theta}{\\sin 2\\theta} \\times \\frac{1}{\\sin^3 2\\theta}$$','$$= -16\\cot 2\\theta\\operatorname{cosec}^3 2\\theta = \\text{LHS}\\quad\\blacksquare$$'],
      hq:`b) Hence find the exact value of $\\sec^4\\theta - \\operatorname{cosec}^4\\theta$ when $\\theta = ${T[0]}$.`,
      hs:[`$2\\theta = ${T[1]}$: $\\cot 2\\theta = ${T[2]}$, $\\operatorname{cosec} 2\\theta = ${T[3]}$`,`$$-16 \\times ${T[2]} \\times \\left(${T[3]}\\right)^3 = ${T[4]}$$`]}},
  ()=>{const k=RI(2,9),t=Math.sqrt((k-1)/2),a=atd(t);
    return{id:'\\sec^4\\theta - \\tan^4\\theta \\equiv \\sec^2\\theta + \\tan^2\\theta',cond:'',
      pf:['Difference of two squares:','$$\\sec^4\\theta - \\tan^4\\theta = (\\sec^2\\theta - \\tan^2\\theta)(\\sec^2\\theta + \\tan^2\\theta)$$','Since $\\sec^2\\theta = 1 + \\tan^2\\theta$, the first bracket is 1:','$$= \\sec^2\\theta + \\tan^2\\theta\\quad\\blacksquare$$'],
      hq:`b) Hence solve $\\sec^4\\theta - \\tan^4\\theta = ${k}$ for $0^\\circ \\le \\theta < 180^\\circ$, giving answers to 1 decimal place.`,
      hs:[`$$\\sec^2\\theta + \\tan^2\\theta = ${k} \\;\\Rightarrow\\; 1 + 2\\tan^2\\theta = ${k}$$`,`$$\\tan^2\\theta = ${fTx(frc(k-1,2))} \\;\\Rightarrow\\; \\tan\\theta = \\pm ${fmtD(t,4)}$$`,`$$\\theta = ${list([a,180-a])}$$`]}},
  ()=>{const k=RI(2,9),t=Math.sqrt(2/(k-1)),a=atd(t);
    return{id:'\\operatorname{cosec}^4\\theta - \\cot^4\\theta \\equiv \\operatorname{cosec}^2\\theta + \\cot^2\\theta',cond:'\\theta \\ne (180n)^\\circ,\\ n \\in \\mathbb{Z}',
      pf:['Difference of two squares:','$$\\operatorname{cosec}^4\\theta - \\cot^4\\theta = (\\operatorname{cosec}^2\\theta - \\cot^2\\theta)(\\operatorname{cosec}^2\\theta + \\cot^2\\theta)$$','Since $\\operatorname{cosec}^2\\theta = 1 + \\cot^2\\theta$, the first bracket is 1:','$$= \\operatorname{cosec}^2\\theta + \\cot^2\\theta\\quad\\blacksquare$$'],
      hq:`b) Hence solve $\\operatorname{cosec}^4\\theta - \\cot^4\\theta = ${k}$ for $0^\\circ < \\theta < 180^\\circ$, giving answers to 1 decimal place.`,
      hs:[`$$1 + 2\\cot^2\\theta = ${k} \\;\\Rightarrow\\; \\cot^2\\theta = ${fTx(frc(k-1,2))}$$`,`$$\\tan^2\\theta = ${fTx(frc(2,k-1))} \\;\\Rightarrow\\; \\tan\\theta = \\pm ${fmtD(t,4)}$$`,`$$\\theta = ${list([a,180-a])}$$`]}}];
  const z=Q[R(Q.length)]();
  return{q:[{t:'a) Prove that',m:4},`$$${z.id}${z.cond?`,\\quad ${z.cond}`:''}$$`,{t:z.hq,m:z.id.includes('-16')?2:4},'Press New question for a different identity.'],
  p:[['A','Proof',z.pf],['B','Hence',z.hs]]};
}}
