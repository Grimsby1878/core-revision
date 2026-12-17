{id:'func5',name:'Functions 5',sub:'Inverse and range of a rational function',gen(){
  let a,b,c,k;do{a=RI(1,5)*(R(4)?1:-1);b=RI(-9,9);c=RI(-6,6);k=RI(-8,8)}while(!(c!==0&&b!==0&&b!==a*c&&k!==a));
  const P=(t,v)=>poly(t.map(([q,w])=>[q,w.replace('#',v)])),num=v=>P([[a,'#'],[b,'']],v),den=v=>P([[1,'#'],[c,'']],v),rest=b-a*c;
  return{q:['The function f is defined by',`$$f(x) = \\frac{${num('x')}}{${den('x')}},\\quad x \\in \\mathbb{R},\\ x \\ne ${-c}$$`,
    {t:'a) Find $f^{-1}(x)$.',m:3},{t:'b) State the domain of $f^{-1}$.',m:1},{t:`c) Solve the equation $f(x) = ${k}$`,m:2}],
  p:[['A','Inverse',['Step 1: write $y = f(x)$ and swap $x$ and $y$',`$$x = \\frac{${num('y')}}{${den('y')}}$$`,'Step 2: multiply up and collect the $y$ terms',
    `$$${P([[1,'x#'],[c,'x']],'y')} = ${num('y')}$$`,`$$${P([[1,'x#'],[-a,'#']],'y')} = ${P([[-c,'x'],[b,'']],'')}$$`,`$$y(${P([[1,'x'],[-a,'']],'')}) = ${P([[-c,'x'],[b,'']],'')}$$`,
    `$$f^{-1}(x) = \\frac{${P([[-c,'x'],[b,'']],'')}}{${P([[1,'x'],[-a,'']],'')}}$$`]],
   ['B','Domain',['The domain of $f^{-1}$ is the range of $f$.','Divide to see the range:',`$$f(x) = ${a} + \\frac{${rest}}{${den('x')}}$$`,`The fraction is never zero, so $f(x) \\ne ${a}$`,
    `Domain of $f^{-1}$: $x \\in \\mathbb{R},\\ x \\ne ${a}$`]],
   ['C','Solve',[`$$\\frac{${num('x')}}{${den('x')}} = ${k}$$`,`$$${num('x')} = ${k===-1?'-':k===1?'':k}(${den('x')})$$`,`$$${num('x')} = ${P([[k,'x'],[k*c,'']],'')}$$`,
    `$$${P([[a-k,'x']],'')} = ${k*c-b}$$`,`$$x = ${fr(k*c-b,a-k)}$$`]]]};
}}
