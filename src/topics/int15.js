{id:'int15',name:'Integration 15',sub:'Exact area between a curve and a line',gen(){
  let a1,a2,a3,b1,b2,c1;
  do{a1=R(5)+3;a2=R(5)+2;a3=R(15)+20;b1=a3-a2;b2=b1/a1;c1=b2*a1+a2*3}
  while(!(a1!==a2&&a1%3!==0&&Number.isInteger(b2)&&![4,9,16,25,36,49].includes(b2)&&c1%3!==0));
  const c2=a3*3-c1,r=Math.sqrt(b2),C=x=>a1*x*x+a2;
  const fig=graph({x:[-1.2,r*1.6],y:[-3,a3*1.25],fns:[C,()=>a3],shade:[C,()=>a3,0,r],pts:[[0,a3,`${a3}`,-6,-6,'end']],txt:[[r*0.35,a3*0.8,'R'],[r*1.45,C(r*1.25),`y = ${a1}x² + ${a2}`,'end']]});
  return{q:[`The finite region $R$, shown shaded, is bounded by the curve with equation $y = ${a1}x^2 + ${a2}$, the $y$-axis and the line with equation $y = ${a3}$.`,{html:fig},
    {t:`Show that the exact area of $R$ is $k\\sqrt{${b2}}$, where $k$ is a rational constant to be found.`,m:5}],
  p:[['A','Exact area',[`Point of intersection: $${a1}x^2 + ${a2} = ${a3}$`,`$$${a1}x^2 = ${b1}$$`,`$$x^2 = ${b2}$$`,`$$x = \\pm\\sqrt{${b2}}$$`,`Positive point of intersection: $x = \\sqrt{${b2}}$`,
    `$$\\int_0^{\\sqrt{${b2}}} (${a1}x^2 + ${a2})\\,dx = \\left[\\frac{${a1}}{3}x^3 + ${a2}x\\right]_0^{\\sqrt{${b2}}} = \\frac{${c1}}{3}\\sqrt{${b2}}$$`,'This is the area under the curve.',
    `$$\\text{Area of rectangle} = ${a3}\\times \\sqrt{${b2}} = ${a3}\\sqrt{${b2}}$$`,`$$\\text{Area of } R = ${a3}\\sqrt{${b2}} - \\frac{${c1}}{3}\\sqrt{${b2}} = \\frac{${c2}}{3}\\sqrt{${b2}}$$`,`$$k = \\frac{${c2}}{3}$$`]]]};
}}
