{id:'dirt12_q7',subj:'maths',name:'Year 12 Test DIRT: Area under a curve (Q7)',sub:'Definite integrals, area above and below the x-axis',gen(){
  const p=R(4)+1,a=[1,1,2,3][R(4)],q=2*p;
  const c=[a,-3*a*p,2*a*p*p],cub=poly([[c[0],'x^3'],[c[1],'x^2'],[c[2],'x']]);
  const F=x=>frc(a*x**4,4),I1=F(p)[0]===0?[0,1]:frc(a*p**4,4),f=v=>v[1]===1?`${v[0]}`:`\\frac{${v[0]}}{${v[1]}}`;
  const tot=frc(a*p**4,2);
  const anti=poly([[[c[0],4],'x^4'],[[c[1],3],'x^3'],[[c[2],2],'x^2']]);
  const sub=x=>`${poly([[[c[0]*x**4,4],''],[[c[1]*x**3,3],''],[[c[2]*x*x,2],'']]).replace(/ /g,'\\,')}`;
  return{q:[`The curve $C$ has equation $y = ${cub}$. $C$ crosses the $x$-axis at the origin and at $x = ${p}$ and $x = ${q}$.`,
    {t:`a) Find the exact value of $\\displaystyle\\int_0^{${p}} (${cub})\\,dx$.`,m:3},
    {t:`b) Find the total area of the regions enclosed by $C$ and the $x$-axis between $x = 0$ and $x = ${q}$.`,m:3},
    {t:`c) Explain why $\\displaystyle\\int_0^{${q}} (${cub})\\,dx = 0$.`,m:1}],
  p:[['A','Definite integral',[
    `$$\\int_0^{${p}} (${cub})\\,dx = \\left[${anti}\\right]_0^{${p}}$$`,
    `$$= \\left(${sub(p)}\\right) - 0 = ${f(I1)}$$`]],
   ['B','Total area',[
    `$$\\int_{${p}}^{${q}} (${cub})\\,dx = \\left[${anti}\\right]_{${p}}^{${q}} $$`,
    `$$= (${f(frc(a*q**4/4-a*p*q**3+a*p*p*q*q,1))}) - \\left(${f(I1)}\\right) = -${f(I1)}$$`,
    `This region is below the $x$-axis, so its area is $${f(I1)}$.`,
    `Total area $= ${f(I1)} + ${f(I1)} = ${f(tot)}$`]],
   ['C','Why the integral is zero',[
    `The region from $0$ to $${p}$ is above the $x$-axis and the region from $${p}$ to $${q}$ is below it. They have the same area, so the positive and negative parts cancel and the integral is $0$.`]]]};
}}
