{id:'dirt13_q6',subj:'maths',name:'Year 13 Test DIRT: Integration by parts and substitution (Q6)',sub:'∫ x cos kx dx by parts, then a definite integral with u = eˣ + c',gen(){
  const k=R(4)+2,sn=R(2)===1,f=x=>x[1]===1?`${x[0]}`:`${x[0]<0?'-':''}\\frac{${ab(x[0])}}{${x[1]}}`;
  let a,c;do{a=R(8)+2;c=R(3)+1}while(a===c);
  const fn=sn?'\\sin':'\\cos',gn=sn?'\\cos':'\\sin';
  const v=sn?`-\\frac{1}{${k}}\\cos ${k}x`:`\\frac{1}{${k}}\\sin ${k}x`;
  const ans=sn?`-\\frac{1}{${k}}x\\cos ${k}x + \\frac{1}{${k*k}}\\sin ${k}x + C`:`\\frac{1}{${k}}x\\sin ${k}x + \\frac{1}{${k*k}}\\cos ${k}x + C`;
  const lo=1+c,hi=a+c,val=frc(hi-lo,lo*hi);
  return{q:[{t:`a) Find $\\displaystyle\\int x ${fn} ${k}x\\,dx$`,m:3},
    {t:`b) Use the substitution $u = e^x + ${c}$ to find the exact value of $$\\int_0^{\\ln ${a}} \\frac{e^x}{(e^x + ${c})^2}\\,dx$$`,m:4}],
  p:[['A','Integration by parts',[
    `$u = x$, $\\dfrac{dv}{dx} = ${fn} ${k}x$, so $\\dfrac{du}{dx} = 1$, $v = ${v}$`,
    `$$\\int x ${fn} ${k}x\\,dx = ${sn?`-\\frac{1}{${k}}x\\cos ${k}x + \\int \\frac{1}{${k}}\\cos ${k}x\\,dx`:`\\frac{1}{${k}}x\\sin ${k}x - \\int \\frac{1}{${k}}\\sin ${k}x\\,dx`}$$`,
    `$$= ${ans}$$`]],
   ['B','Substitution',[
    `$u = e^x + ${c}$, so $\\dfrac{du}{dx} = e^x$ and $e^x\\,dx = du$`,
    `Limits: $x = 0 \\Rightarrow u = ${lo}$; $\\ x = \\ln ${a} \\Rightarrow u = ${hi}$`,
    `$$\\int_{${lo}}^{${hi}} \\frac{1}{u^2}\\,du = \\left[-\\frac{1}{u}\\right]_{${lo}}^{${hi}}$$`,
    `$$= -\\frac{1}{${hi}} + \\frac{1}{${lo}} = ${f(val)}$$`]]]};
}}
