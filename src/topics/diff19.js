{id:'diff19',name:'Differentiation 19',sub:'Normal to a curve with fractional powers',gen(){
  let p,q,s;do{p=RI(1,8)*(R(3)?1:-1);s=[1,2,3][R(3)];q=s*s*RI(1,4)*(R(2)?1:-1)}while(!(true));
  const x0=s*s,y0=frc(p*s**3*x0+q,x0),m=fAdd(frc(3*p*s,2),frc(-q,x0*x0)),mN=m[0]===0?null:frc(-m[1],m[0]);
  if(!mN)return this.gen();
  const c=fAdd(y0,fMul(fMul(mN,[-1,1]),[x0,1])),Lc=mN[1]*c[1]/gcd(mN[1],c[1]),A=Lc*mN[0]/mN[1],C=Lc*c[0]/c[1];
  const sg=A<0?-1:1,eqn=`${poly([[sg*A,'x'],[-sg*Lc,'y'],[sg*C,'']])} = 0`;
  return{q:['A curve has equation',`$$y = ${p===1?'':p===-1?'-':p}x^{\\frac{3}{2}} ${q<0?'-':'+'} \\frac{${ab(q)}}{x},\\quad x > 0$$`,{t:'a) Find $\\frac{dy}{dx}$.',m:3},
    {t:`b) Find the equation of the normal to the curve at the point where $x = ${x0}$, in the form $ax + by + c = 0$ where $a$, $b$ and $c$ are integers.`,m:5}],
  p:[['A','Differentiate',[`$$y = ${p===1?'':p===-1?'-':p}x^{\\frac{3}{2}} ${q<0?'-':'+'} ${ab(q)}x^{-1}$$`,`$$\\frac{dy}{dx} = ${poly([[frc(3*p,2),'x^{\\frac{1}{2}}'],[-q,'x^{-2}']])}$$`]],
   ['B','Normal',[`When $x = ${x0}$: $y = ${fTx(y0)}$`,`$$\\frac{dy}{dx} = ${fTx(frc(3*p,2))} \\times ${s} ${-q<0?'-':'+'} \\frac{${ab(q)}}{${x0*x0}} = ${fTx(m)}$$`,`Normal gradient $= -\\frac{1}{${fTx(m)}} = ${fTx(mN)}$`,
    `$$y - ${fTx(y0).replace(/^-.*/,'($&)')} = ${fTx(mN)}(x - ${x0})$$`,`$$${eqn}$$`]]]};
}}
