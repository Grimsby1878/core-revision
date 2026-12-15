{id:'dirt13_q1',subj:'maths',name:'Year 13 Test DIRT: Small angle approximations (Q1)',sub:'Use cos θ ≈ 1 − θ²/2, sin θ ≈ θ, tan θ ≈ θ',gen(){
  const a=[2,3,4,6][R(4)],b=R(4)+1,v=R(2),f=x=>x[1]===1?`${x[0]}`:`\\frac{${x[0]}}{${x[1]}}`;
  const tb=v?'\\sin':'\\tan',K=frc(a*a,2*b),num=`1 - \\cos ${a}\\theta`,den=`\\theta ${tb} ${b===1?'':b}\\theta`;
  return{q:[{t:`Given that $\\theta$ is small and measured in radians, use small angle approximations to show that $$\\frac{${num}}{${den}} \\approx ${f(K)}$$`,m:3}],
  p:[['A','Small angle approximations',[
    `$$\\cos ${a}\\theta \\approx 1 - \\frac{(${a}\\theta)^2}{2} = 1 - ${f(frc(a*a,2))}\\theta^2$$`,
    `$$${tb} ${b===1?'':b}\\theta \\approx ${b===1?'':b}\\theta$$`,
    `$$\\frac{${num}}{${den}} \\approx \\frac{1 - \\left(1 - ${f(frc(a*a,2))}\\theta^2\\right)}{\\theta \\times ${b===1?'':b}\\theta} = \\frac{${f(frc(a*a,2))}\\theta^2}{${b===1?'':b}\\theta^2} = ${f(K)}$$`]]]};
}}
