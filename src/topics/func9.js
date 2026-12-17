{id:'func9',name:'Functions 9',sub:'Graph of y = a|x − b| − c: vertex, intercepts, inequality',gen(){
  const a=RI(2,5),b=RI(-5,5)||3,c=RI(1,12),k=RI(-c+1,c+8),yi=a*ab(b)-c,f=x=>a*ab(x-b)-c;
  const xl=frc(a*b-c,a),xr=frc(a*b+c,a),il=frc(a*b-(c+k),a),ir=frc(a*b+c+k,a),s=Math.max(c/a*1.8,2,(c+k)/a*1.2),x0=Math.min(b-s,-1),x1=Math.max(b+s,1);
  const top=Math.max(f(x0),f(x1),yi+1,k+1),fig=graph({x:[x0,x1],y:[-c-top*0.15-1,top],fns:[f],pts:[[b,-c,`(${b}, ${-c})`,0,16,'middle'],[0,yi,`(0, ${yi})`,6,yi>0?-6:16],
    [xl[0]/xl[1],0,'',0,0],[xr[0]/xr[1],0,'',0,0]]});
  const bx=poly([[1,'x'],[-b,'']]);
  return{q:['The function f is defined by',`$$f(x) = ${a}|${bx}| - ${c},\\quad x \\in \\mathbb{R}$$`,{t:'a) Sketch the graph of $y = f(x)$, showing the coordinates of the vertex and of the points where the graph meets the axes.',m:4},
    {t:'b) State the range of f.',m:1},{t:`c) Solve $f(x) < ${k}$`,m:3},{t:'d) Find the values of the constant $m$ for which the equation $f(x) = m$ has exactly two solutions.',m:1}],
  p:[['A','Sketch',['A V shape with its vertex where the inside of the modulus is zero.',`Vertex: $(${b}, ${-c})$`,`$y$-intercept: $f(0) = ${a} \\times ${ab(b)} - ${c} = ${yi}$, so $(0, ${yi})$`,
    `$x$-intercepts: $|${bx}| = ${fr(c,a)}$`,`$$x = ${fTx(xl)}\\quad\\text{and}\\quad x = ${fTx(xr)}$$`,{html:fig}]],
   ['B','Range',[`$$f(x) \\ge ${-c}$$`]],
   ['C','Inequality',[`$$${a}|${bx}| - ${c} < ${k}$$`,`$$|${bx}| < ${fr(c+k,a)}$$`,`$$-${fr(c+k,a)} < ${bx} < ${fr(c+k,a)}$$`,`$$${fTx(il)} < x < ${fTx(ir)}$$`]],
   ['D','Two solutions',['A horizontal line $y = m$ crosses the V twice when it is above the vertex.',`$$m > ${-c}$$`]]]};
}}
