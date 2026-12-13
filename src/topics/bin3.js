{id:'bin3',name:'Binomial 3',sub:'Coefficients and a product of expansions',gen(){
  const a1=R(3)+2,a2=R(3)+2,C5=[1,5,10,10,5,1],f=C5.map((c,r)=>c*a1**r);
  const g1=f[3],g2=f[4]*7*a2,g3=f[5]*21*a2**2,g4=g2-g1-g3;
  return{q:[{t:`a) The expression $(1 - ${a1}x)^5$ can be written in the form $$1 + px + qx^2 + rx^3 + ${f[4]}x^4 - ${f[5]}x^5$$ Using the binomial expansion, find the values of the coefficients $p$, $q$ and $r$.`,m:3},
    {t:`b) Find the coefficient of $x^{10}$ in the expansion of $(1 - ${a1}x)^5(${a2} + x)^7$.`,m:3}],
  p:[['A','p, q and r',[{html:'<div class="terms">'+[0,1,2,3].map(r=>math(`$\\dbinom{5}{${r}}1^{${5-r}}(-${a1}x)^{${r}}$`)).join('<span>+</span>')+'</div>'},
    `$$1 - ${f[1]}x + ${f[2]}x^2 - ${f[3]}x^3 + \\dots$$`,`$$p = -${f[1]},\\quad q = ${f[2]},\\quad r = -${f[3]}$$`]],
   ['B','Coefficient of x¹⁰',[`In $(${a2} + x)^7$ the terms needed are $x^7$ (coefficient 1), $\\binom{7}{6}${a2}x^6 = ${7*a2}x^6$ and $\\binom{7}{5}${a2}^2x^5 = ${21*a2**2}x^5$.`,
    `$x^3 \\times x^7$: $-${f[3]}\\times 1 = -${g1}$`,`$x^4 \\times x^6$: $${f[4]}\\times 7\\times ${a2} = ${g2}$`,`$x^5 \\times x^5$: $-${f[5]}\\times 21\\times ${a2}^2 = -${g3}$`,
    `$$\\text{Coefficient} = -${g1} + ${g2} - ${g3} = ${g4}$$`]]]};
}}
