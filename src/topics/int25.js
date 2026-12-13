{id:'int25',name:'Integration 25',sub:'Integration by parts with ln x',gen(){
  const nA=RI(1,4),aA=RI(1,6),mB=RI(2,9),d1=nA+1,d2=d1*d1,cf=(n,d)=>{const s=fr(n,d);return s==='1'?'':s};
  const xp=nA===1?'x':`x^{${nA}}`,xq=`x^{${d1}}`,ee=`e^{${d1}}`,c0=aA===1?'':aA,res=`${cf(aA,d1)}${xq}\\ln x - ${cf(aA,d2)}${xq}`;
  return{q:['a) Use integration by parts to find',{t:`$$\\int ${c0}${xp}\\ln x\\,dx$$`,m:4},'b) Find the exact value of',`$$\\int_1^{${mB}} \\ln x\\,dx$$`,
    {t:'giving your answer in the form $a\\ln b + c$, where $a$, $b$ and $c$ are integers.',m:4},'c) Hence find the exact value of',`$$\\int_1^e ${c0}${xp}\\ln x\\,dx$$`,
    {t:`giving your answer in the form $p${ee} + q$, where $p$ and $q$ are rational.`,m:3}],
  p:[['A','By parts',[`Let $u = \\ln x$, $\\dfrac{dv}{dx} = ${xp}$`,`$\\dfrac{du}{dx} = \\dfrac{1}{x}$, $v = ${cf(1,d1)}${xq}$`,'$$\\int u\\frac{dv}{dx}\\,dx = uv - \\int v\\frac{du}{dx}\\,dx$$',
    `$$\\int ${xp}\\ln x\\,dx = ${cf(1,d1)}${xq}\\ln x - \\int ${cf(1,d1)}${xp}\\,dx$$`,`$$= ${cf(1,d1)}${xq}\\ln x - ${cf(1,d2)}${xq} + c$$`,...(aA!==1?[`Multiply by ${aA}:`,`$$= ${res} + c$$`]:[])]],
   ['B','Exact value',['Write $\\ln x$ as $(1)(\\ln x)$:','$u = \\ln x$, $\\dfrac{dv}{dx} = 1$, $\\dfrac{du}{dx} = \\dfrac{1}{x}$, $v = x$','$$\\int \\ln x\\,dx = x\\ln x - \\int x \\times \\frac{1}{x}\\,dx = x\\ln x - x$$',
    `$$\\Big[x\\ln x - x\\Big]_1^{${mB}} = (${mB}\\ln ${mB} - ${mB}) - (1\\ln 1 - 1)$$`,`$$= (${mB}\\ln ${mB} - ${mB}) - (0 - 1) = ${mB}\\ln ${mB} - ${mB-1}$$`]],
   ['C','Exact value',['Use the answer to part a) with $\\ln e = 1$ and $\\ln 1 = 0$:',`$$\\Big[${res}\\Big]_1^e$$`,`$$= \\left(${cf(aA,d1)}${ee} - ${cf(aA,d2)}${ee}\\right) - \\left(0 - ${fr(aA,d2)}\\right)$$`,
    `$$= ${cf(aA*nA,d2)}${ee} + ${fr(aA,d2)}$$`]]]};
}}
