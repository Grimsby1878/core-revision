{id:'num3',name:'Numerical 3',sub:'Sign change, iteration and Newton-Raphson',gen(){
  const f=(x,a,b)=>x**3+a*x-b;let aA,bA,rt,nN,fl,fh;
  for(;;){aA=RI(2,9);bA=RI(5,70);let lo=0,hi=10;for(let j=0;j<60;j++){const m=(lo+hi)/2;if(f(m,aA,bA)<0)lo=m;else hi=m}rt=(lo+hi)/2;nN=Math.floor(rt);
    if(nN>=1){fl=f(nN,aA,bA);fh=f(nN+1,aA,bA);if(aA<2*rt*rt&&ab(fl)>=0.5&&ab(fh)>=0.5&&rt-nN>0.15&&rt-nN<0.85)break}}
  const it=[nN];for(let j=1;j<4;j++)it.push(Math.cbrt(bA-aA*it[j-1]));const x1=nN+0.5,fx=f(x1,aA,bA),dfx=3*x1*x1+aA,xn=x1-fx/dfx,F4=v=>v.toFixed(4),fS=`x^3 + ${aA}x - ${bA}`,cr=v=>`\\sqrt[3]{${bA} - ${aA}${v}}`;
  return{q:[`$$f(x) = ${fS}$$`,{t:`a) Show that the equation $f(x) = 0$ has a root $\\alpha$ in the interval $[${nN}, ${nN+1}]$.`,m:2},
    `b) Show that $f(x) = 0$ can be written as $x = ${cr('x')}$.`,'Using the iteration formula',`$$x_{n+1} = ${cr('x_n')},\\quad x_1 = ${nN}$$`,{t:'find $x_2$, $x_3$ and $x_4$, giving each to 4 decimal places.',m:4},
    {t:`c) Taking ${x1} as a first approximation to $\\alpha$, apply the Newton-Raphson method once to $f(x)$ to find a second approximation to $\\alpha$. Give your answer to 3 decimal places.`,m:4}],
  p:[['A','Sign change',[`$$f(${nN}) = ${nN}^3 + ${aA} \\times ${nN} - ${bA} = ${fl}$$`,`$$f(${nN+1}) = ${nN+1}^3 + ${aA} \\times ${nN+1} - ${bA} = ${fh}$$`,`$f(${nN}) < 0$ and $f(${nN+1}) > 0$`,
    `There is a change of sign and $f(x)$ is continuous, so there is a root $\\alpha$ in $[${nN}, ${nN+1}]$.`]],
   ['B','Iteration',[`$$${fS} = 0$$`,`$$x^3 = ${bA} - ${aA}x$$`,`$$x = ${cr('x')}$$`,`$$x_2 = \\sqrt[3]{${bA} - ${aA} \\times ${nN}} = ${F4(it[1])}$$`,`$$x_3 = \\sqrt[3]{${bA} - ${aA} \\times ${F4(it[1])}\\ldots} = ${F4(it[2])}$$`,
    `$$x_4 = \\sqrt[3]{${bA} - ${aA} \\times ${F4(it[2])}\\ldots} = ${F4(it[3])}$$`,'(use the full calculator value each time)']],
   ['C','Newton-Raphson',[`$$f'(x) = 3x^2 + ${aA}$$`,`$$x_1 = ${x1}$$`,`$$f(${x1}) = ${x1}^3 + ${aA} \\times ${x1} - ${bA} = ${+fx.toFixed(4)}$$`,`$$f'(${x1}) = 3 \\times ${x1}^2 + ${aA} = ${dfx}$$`,
    "$$x_2 = x_1 - \\frac{f(x_1)}{f'(x_1)}$$",`$$x_2 = ${x1} - \\frac{${+fx.toFixed(4)}}{${dfx}} = ${xn.toFixed(3)}$$`]]]};
}}
