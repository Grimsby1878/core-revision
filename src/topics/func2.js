{id:'func2',name:'Functions 2',sub:'Range and inverse of a quadratic function',gen(){
  let a1,a2,a3,b2=0;while(b2===0){a1=R(3)+2;a2=a1*2;a3=R(5)+2;b2=a3-a1*a1}
  const sq=v=>`(${v} - ${a1})^2 ${b2>0?'+':'-'} ${ab(b2)}`,inv=`x ${b2>0?'-':'+'} ${ab(b2)}`;
  return{q:['The function f is defined by',`$$f(x) = x^2 - ${a2}x + ${a3},\\quad x \\in \\mathbb{R},\\ x \\ge ${a1}$$`,{t:'a) State the range of f.',m:1},{t:'b) Find an expression for $f^{-1}(x)$ and state its domain.',m:4}],
  p:[['A','Range',['Complete the square to find the minimum point:',`$$f(x) = ${sq('x')}$$`,`Minimum point $= (${a1}, ${b2})$`,`Range: $f(x) \\ge ${b2}$`]],
   ['B','Inverse',['Complete the square to have one occurrence of $x$:',`$$f(x) = ${sq('x')}$$`,'Step 1: change $f(x)$ to $y$',`$$y = ${sq('x')}$$`,'Step 2: swap $x$ and $y$',`$$x = ${sq('y')}$$`,
    'Step 3: make $y$ the subject',`$$${inv} = (y - ${a1})^2$$`,`$$\\sqrt{${inv}} = y - ${a1}\\quad(\\text{positive root, as }y \\ge ${a1})$$`,`$$y = ${a1} + \\sqrt{${inv}}$$`,
    'Step 4: change $y$ back to $f^{-1}(x)$',`$$f^{-1}(x) = ${a1} + \\sqrt{${inv}}$$`,`Domain: $x \\ge ${b2}$ (the range of f)`]]]};
}}
