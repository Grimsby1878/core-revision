{id:'fact3',name:'Factor Theorem 3',sub:'Two unknown coefficients from a factor and a remainder',gen(){
  let k,p,r2,r3,q;do{k=RI(1,3);p=RI(-4,4);r2=RI(-5,5);r3=RI(-5,5);q=RI(-3,3)}while(!(p!==0&&q!==0&&p!==q&&new Set([p,r2,r3]).size===3&&r2!==0&&r3!==0&&q!==r2&&q!==r3));
  const A=-k*(p+r2+r3),B=k*(p*r2+p*r3+r2*r3),C0=-k*p*r2*r3,f=x=>k*x**3+A*x*x+B*x+C0,Rq=f(q),lx=v=>poly([[1,'x'],[-v,'']]);
  const e1=[p*p,p,-(k*p**3+C0)],e2=[q*q,q,Rq-(k*q**3+C0)];
  return{q:[`$$f(x) = ${poly([[k,'x^3']])} + ax^2 + bx ${C0<0?'-':'+'} ${ab(C0)}$$`,'where $a$ and $b$ are constants.',`Given that $(${lx(p)})$ is a factor of $f(x)$, and that when $f(x)$ is divided by $(${lx(q)})$ the remainder is $${Rq}$,`,
    {t:'a) find the values of $a$ and $b$.',m:5},{t:'b) Hence factorise $f(x)$ completely.',m:3}],
  p:[['A','Find a and b',[`Factor theorem: $f(${p}) = 0$`,`$$${joinT([`${k*p**3}`,poly([[p*p,'a']]),poly([[p,'b']]),`${C0}`])} = 0 \\;\\Rightarrow\\; ${poly([[e1[0],'a'],[e1[1],'b']])} = ${e1[2]}$$`,
    `Remainder theorem: $f(${q}) = ${Rq}$`,`$$${joinT([`${k*q**3}`,poly([[q*q,'a']]),poly([[q,'b']]),`${C0}`])} = ${Rq} \\;\\Rightarrow\\; ${poly([[e2[0],'a'],[e2[1],'b']])} = ${e2[2]}$$`,
    'Solve simultaneously:',`$$a = ${A},\\quad b = ${B}$$`]],
   ['B','Factorise',[`$$f(x) = ${poly([[k,'x^3'],[A,'x^2'],[B,'x'],[C0,'']])}$$`,`Divide by $(${lx(p)})$:`,`$$f(x) = (${lx(p)})(${poly([[k,'x^2'],[-k*(r2+r3),'x'],[k*r2*r3,'']])})$$`,
    `$$f(x) = ${k===1?'':k}(${lx(p)})(${lx(r2)})(${lx(r3)})$$`]]]};
}}
