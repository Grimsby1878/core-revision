{id:'func11',name:'Functions 11',sub:'Where f and its inverse meet',gen(){
  const p=RI(-3,4),t=RI(2,4),rr=p+t,q=rr-t*t,r2=p+1-t,s=p+RI(1,5),fs=(s-p)**2+q;
  const xp=poly([[1,'x'],[-p,'']]),yp=poly([[1,'y'],[-p,'']]),qS=q===0?'':(q<0?' - ':' + ')+ab(q),xq=poly([[1,'x'],[-q,'']]);
  return{q:['The function f is defined by',`$$f(x) = (${xp})^2${qS},\\quad x \\ge ${p}$$`,{t:'a) Find $f^{-1}(x)$ and state its domain.',m:3},
    {t:'b) The graphs of $y = f(x)$ and $y = f^{-1}(x)$ meet at the point P. Explain why P lies on the line $y = x$, and find the coordinates of P.',m:4},{t:`c) Solve $f^{-1}(x) = ${s}$`,m:2}],
  p:[['A','Inverse',['Swap $x$ and $y$:',`$$x = (${yp})^2${qS}$$`,`$$(${yp})^2 = ${xq}$$`,`$$${yp} = \\sqrt{${xq}}\\quad(\\text{positive root since }y \\ge ${p})$$`,
    `$$f^{-1}(x) = ${p===0?'':p+' + '}\\sqrt{${xq}}$$`.replace('+ -','- '),`Domain: $x \\ge ${q}$ (the range of f, as the minimum value of f is $${q}$)`]],
   ['B','Point P',['The graph of $f^{-1}$ is the reflection of $f$ in $y = x$, so they meet on $y = x$ (f is increasing).','Solve $f(x) = x$:',`$$(${xp})^2${qS} = x$$`,
    `$$${poly([[1,'x^2'],[-(2*p+1),'x'],[p*p+q,'']])} = 0$$`,`$$(${poly([[1,'x'],[-rr,'']])})(${poly([[1,'x'],[-r2,'']])}) = 0$$`,`$x = ${rr}$, or $x = ${r2}$ which is rejected since $x \\ge ${p}$`,`$$P = (${rr}, ${rr})$$`]],
   ['C','Solve',[`$f^{-1}(x) = ${s}$ means $x = f(${s})$`,`$$x = (${s} ${p<0?'+':'-'} ${ab(p)})^2${qS} = ${fs}$$`.replace(' - 0)',')').replace(' + 0)',')')]]]};
}}
