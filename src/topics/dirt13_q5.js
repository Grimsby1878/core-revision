{id:'dirt13_q5',subj:'maths',name:'Year 13 Test DIRT: Implicit differentiation, normal (Q5)',sub:'Differentiate implicitly, then find the normal as ax + by + c = 0',gen(){
  let k,p,q,form,N,num,den;
  do{k=R(3)+1;p=(R(3)+1)*(R(2)?1:-1);q=R(3)+1;form=R(2);
    if(form===0){N=q**3+k*p*p*q;num=-2*k*p*q;den=3*q*q+k*p*p}else{N=p**3+k*p*q*q;num=-(3*p*p+k*q*q);den=2*k*p*q}}while(den===0||N===0||ab(N)>150);
  const eq=form===0?`y^3 + ${k===1?'':k}x^2y = ${N}`:`x^3 + ${k===1?'':k}xy^2 = ${N}`;
  const g0=frc(num,den),f=x=>x[1]===1?`${x[0]}`:`${x[0]<0?'-':''}\\frac{${ab(x[0])}}{${x[1]}}`;
  // normal gradient -den/num: line: num(y - q) = -den(x - p)  ->  den x + num y - (den p + num q) = 0
  let A=den,Bv=num,C=-(den*p+num*q);const g=gcd(gcd(ab(A),ab(Bv)),ab(C)||ab(A));A/=g;Bv/=g;C/=g;if(A<0){A=-A;Bv=-Bv;C=-C}
  const diff=form===0?[`$$3y^2\\frac{dy}{dx} + ${k===1?'':k}\\left(2xy + x^2\\frac{dy}{dx}\\right) = 0$$`,`$$\\frac{dy}{dx} = \\frac{-${2*k===1?'':2*k}xy}{3y^2 + ${k===1?'':k}x^2}$$`]
    :[`$$3x^2 + ${k===1?'':k}\\left(y^2 + 2xy\\frac{dy}{dx}\\right) = 0$$`,`$$\\frac{dy}{dx} = -\\frac{3x^2 + ${k===1?'':k}y^2}{${2*k}xy}$$`];
  return{q:['A curve has equation',`$$${eq}$$`,{t:`Find the equation of the normal to the curve at the point $(${p},\\ ${q})$, giving your answer in the form $ax + by + c = 0$ where $a$, $b$ and $c$ are integers.`,m:5}],
  p:[['A','Differentiate implicitly',[...diff,
    `At $(${p},\\ ${q})$: $\\dfrac{dy}{dx} = ${f(g0)}$`]],
   ['B','Normal',[
    `Gradient of the normal $= -\\dfrac{1}{${f(g0)}} = ${f(frc(-den,num))}$`,
    `$$y - ${q} = ${f(frc(-den,num)).replace(/^(-?)1$/,'$1')}(x ${p<0?'+':'-'} ${ab(p)})$$`,
    `$$${poly([[A,'x'],[Bv,'y'],[C,'']])} = 0$$`]]]};
}}
