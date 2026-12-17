{id:'int28',name:'Integration 28',sub:'Find f(x) from f′(x) and a point',gen(){
  const a=3*RI(1,4)*(R(3)?1:-1),b=RI(1,9)*(R(2)?1:-1),c=RI(-6,6),s=[1,2,3][R(3)],x0=s*s,F=x=>(2*a/3)*x**1.5-b/x+c*x,y0=RI(-10,30);
  const Kc=fAdd([y0,1],fMul([-1,1],fAdd(frc((2*a/3)*s**3*x0+c*x0*x0,x0),frc(-b,x0))));
  return{q:['A curve has equation $y = f(x)$, $x > 0$, and passes through the point $('+x0+', '+y0+')$.',`$$f'(x) = ${joinT([`${a}\\sqrt{x}`,`\\frac{${b}}{x^2}`,c?`${c}`:''])}$$`.replace('\\frac{-','-\\frac{'),{t:'Find $f(x)$.',m:5}],
  p:[['A','Integrate',[`Write with powers: $f'(x) = ${poly([[a,'x^{\\frac{1}{2}}'],[b,'x^{-2}'],[c,'']])}$`,`$$f(x) = \\frac{${a}x^{\\frac{3}{2}}}{\\frac{3}{2}} + \\frac{${b}x^{-1}}{-1}${c?` ${c<0?'-':'+'} ${ab(c)}x`:''} + k$$`,
    `$$f(x) = ${poly([[2*a/3,'x^{\\frac{3}{2}}'],[-b,'x^{-1}'],[c,'x']])} + k$$`,`Substitute $(${x0}, ${y0})$: $${y0} = ${2*a/3} \\times ${s**3} ${-b<0?'-':'+'} ${fTx(frc(ab(b),x0))} ${c*x0<0?'-':'+'} ${ab(c*x0)} + k$`,
    `$$k = ${fTx(Kc)}$$`,`$$f(x) = ${poly([[2*a/3,'x^{\\frac{3}{2}}'],[-b,'x^{-1}'],[c,'x'],[Kc,'']])}$$`]]]};
}}
