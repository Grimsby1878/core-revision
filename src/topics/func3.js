{id:'func3',name:'Functions 3',sub:'Composite function and modulus graph',gen(){
  let a1=0,a2=0;while(a1===a2){a1=R(5)+3;a2=R(5)+3}
  const b1=R(3)+4,a3=b1*a2,a4=R(3)+1,b2=a1-a4,b3=a1+a4;
  const fig=graph({x:[-2,2*a1+2],y:[-1.5,a1+2.5],fns:[x=>ab(a1-x)],pts:[[0,a1,`${a1}`,8,4],[a1,0,`${a1}`,0,18,'middle']],txt:[[2*a1-0.5,a1+1.3,'y = |f(x)|','end']]});
  return{q:['Functions f and g are defined by',`$$f : x \\mapsto ${a1} - x,\\quad x \\in \\mathbb{R}$$`,`$$g : x \\mapsto ${a2}x^2,\\quad x \\in \\mathbb{R}$$`,{t:'a) Write down the range of g.',m:1},
    {t:`b) Solve $gf(x) = ${a3}$`,m:4},{t:`c) Sketch the graph of $y = |f(x)|$ and hence find the values of $x$ for which $|f(x)| = ${a4}$`,m:4}],
  p:[['A','Range of g',['Range: $g(x) \\ge 0$']],
   ['B','Solve gf(x)',[`$$gf(x) = ${a2}(${a1} - x)^2$$`,`$$${a2}(${a1} - x)^2 = ${a3}$$`,`$$(${a1} - x)^2 = ${b1}$$`,`$$${a1} - x = \\pm\\sqrt{${b1}}$$`,`$$x = ${a1} \\pm ${surd(b1)}$$`]],
   ['C','Modulus',[{html:fig},`$$${a1} - x = ${a4} \\Rightarrow x = ${b2}$$`,`$$-(${a1} - x) = ${a4} \\Rightarrow x = ${b3}$$`]]]};
}}
