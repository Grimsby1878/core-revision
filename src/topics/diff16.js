{id:'diff16',name:'Differentiation 16',sub:'Concave and convex, points of inflection',gen(){
  let m=0,n=0;while(m===n){m=RI(-4,4);n=RI(-4,4)}if(m>n)[m,n]=[n,m];
  const p=-2*(m+n),qC=6*m*n,r=RI(-9,9),s=RI(-9,9),f=x=>x**4+p*x**3+qC*x*x+r*x+s,ym=f(m),yn=f(n);
  const fS=poly([[1,'x^4'],[p,'x^3'],[qC,'x^2'],[r,'x'],[s,'']]),f1=poly([[4,'x^3'],[3*p,'x^2'],[2*qC,'x'],[r,'']]),f2=poly([[12,'x^2'],[6*p,'x'],[2*qC,'']]);
  const fac=v=>v===0?'x':`(${poly([[1,'x'],[-v,'']])})`,FF=m===0||n===0?(m===0?`x${fac(n)}`:`x${fac(m)}`):`${fac(m)}${fac(n)}`;
  return{q:['The curve $C$ has equation $y = f(x)$, where',`$$f(x) = ${fS}$$`,{t:"a) Find $f'(x)$ and $f''(x)$.",m:3},{t:'b) Find the set of values of $x$ for which $C$ is concave.',m:3},
    {t:'c) Find the coordinates of the points of inflection of $C$, giving a reason for your answer.',m:4}],
  p:[['A',"f'(x) and f''(x)",[`$$f'(x) = ${f1}$$`,`$$f''(x) = ${f2}$$`]],
   ['B','Concave',["$C$ is concave when $f''(x) < 0$",`$$${f2} < 0$$`,'Divide by 12:',`$$${poly([[1,'x^2'],[-(m+n),'x'],[m*n,'']])} < 0$$`,`$$${FF} < 0$$`,
    `Critical values $x = ${m}$, $x = ${n}$`,`$$${m} < x < ${n}$$`,`$$\\{x : ${m} < x < ${n}\\}$$`]],
   ['C','Points of inflection',[`$$f''(x) = 12${FF}$$`,`$f''(x) = 0$ when $x = ${m}$ and $x = ${n}$`,`$f''(x) > 0$ for $x < ${m}$ (convex)`,`$f''(x) < 0$ for $${m} < x < ${n}$ (concave)`,
    `$f''(x) > 0$ for $x > ${n}$ (convex)`,"$f''(x)$ changes sign at both values, so both are points of inflection.",`$f(${m}) = ${ym}$, $f(${n}) = ${yn}$`,`$$(${m}, ${ym})\\ \\text{and}\\ (${n}, ${yn})$$`]]]};
}}
