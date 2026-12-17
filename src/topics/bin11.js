{id:'bin11',name:'Binomial 11',sub:'Term independent of x',gen(){
  const sq=R(2)===0,n=sq?[3,6,9][R(3)]:[4,6,8,10][R(4)],a=RI(1,3),b=RI(1,3)*(R(2)?1:-1),C=(n,r)=>{let v=1;for(let i=1;i<=r;i++)v=v*(n-i+1)/i;return Math.round(v)};
  const k0=sq?2*n/3:n/2,k2=sq?2*n/3-1:n/2-1,T=k=>C(n,k)*a**(n-k)*b**k,first=sq?`${a===1?'':a}x^2`:`${a===1?'':a}x`,sec=`\\frac{${ab(b)}}{x}`,pw=k=>sq?2*(n-k)-k:n-2*k;
  return{q:[`$$\\left(${first} ${b<0?'-':'+'} ${sec}\\right)^{${n}}$$`,{t:'a) Find the term independent of $x$ in the expansion.',m:3},{t:'b) Find the coefficient of $x^'+(sq?3:2)+'$.',m:3}],
  p:[['A','Independent term',['General term:',`$$\\binom{${n}}{r}(${first})^{${n}-r}\\left(${b<0?'-':''}${sec}\\right)^r$$`,`Power of $x$: $${sq?`2(${n} - r) - r = ${2*n} - 3r`:`(${n} - r) - r = ${n} - 2r`}$`,
    `Independent of $x$ when the power is 0: $r = ${k0}$`,`$$\\binom{${n}}{${k0}} \\times ${a}^{${n-k0}} \\times ${neg(b)}^{${k0}} = ${C(n,k0)} \\times ${a**(n-k0)} \\times ${b**k0<0?'('+b**k0+')':b**k0} = ${T(k0)}$$`]],
   ['B',`Coefficient of x^${sq?3:2}`,[`Power ${sq?3:2}: $${sq?`${2*n} - 3r = 3`:`${n} - 2r = 2`} \\Rightarrow r = ${k2}$`,`$$\\binom{${n}}{${k2}} \\times ${a}^{${n-k2}} \\times ${neg(b)}^{${k2}} = ${C(n,k2)} \\times ${a**(n-k2)} \\times ${b**k2<0?'('+b**k2+')':b**k2} = ${T(k2)}$$`]]]};
}}
