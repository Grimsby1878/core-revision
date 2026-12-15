{id:'dirt12_q3',subj:'maths',name:'Year 12 Test DIRT: Simultaneous equations (Q3)',sub:'One linear and one quadratic equation, solved by substitution',gen(){
  let m,c,a,b,A,x1,s,k;
  do{m=R(4)+1;a=R(2)+1;b=R(2)+1;A=a+b*m;x1=(R(4)+1)*(R(2)?1:-1);s=(R(5)+1)*(R(2)?1:-1);
    // (x - x1)(A x - s) = A x^2 - (s + A x1) x + s x1 ; equation a x^2 + b x (m x + c) = k  ->  A x^2 + b c x - k = 0
    c=-(s+A*x1)/b;k=-s*x1}while(!Number.isInteger(c)||c===0||gcd(ab(s),A)!==1||ab(s)%A===0||k===0||ab(c)>12);
  const x2=[s,A],y1=m*x1+c,y2=frc(m*s+c*A,A);
  const lin=poly([[m,'x'],[c,'']]),q2=poly([[a,'x^2'],[b,'xy']]);
  const f=v=>Array.isArray(v)?(v[1]===1?`${v[0]}`:`${v[0]<0?'-':''}\\frac{${ab(v[0])}}{${v[1]}}`):`${v}`;
  return{q:['Solve the simultaneous equations',`$$y = ${lin}$$`,`$$${q2} = ${k}$$`,{t:'',m:5}],
  p:[['A','Substitute and solve',[
    `Substitute $y = ${lin}$ into the second equation:`,
    `$$${a===1?'':a}x^2 + ${b===1?'':b}x(${lin}) = ${k}$$`,
    `$$${poly([[a,'x^2'],[b*m,'x^2'],[b*c,'x']])} = ${k}$$`,
    `$$${poly([[A,'x^2'],[b*c,'x'],[-k,'']])} = 0$$`,
    `$$(x ${x1<0?'+':'-'} ${ab(x1)})(${A}x ${s<0?'+':'-'} ${ab(s)}) = 0$$`,
    `$$x = ${x1}\\quad\\text{or}\\quad x = ${f(frc(s,A))}$$`,
    `Find $y$ from $y = ${lin}$:`,
    `$$x = ${x1}:\\ y = ${y1}\\qquad x = ${f(frc(s,A))}:\\ y = ${f(y2)}$$`,
    `Solutions: $(${x1},\\ ${y1})$ and $\\left(${f(frc(s,A))},\\ ${f(y2)}\\right)$`]]]};
}}
