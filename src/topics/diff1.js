{id:'diff1',name:'Differentiation 1',sub:'Tangent to a cubic',gen(){
  let a1,a2,a3;do{a1=R(3)+3;a2=R(3)+4;a3=R(4)+5}while(!(a1!==a2&&a1!==a3&&a2!==a3));
  const a4=R(4)+2,a5=a1*a4**3-a2*a4+a3,b1=a1*3,b2=b1*a4**2-a2,b3=-b2*a4+a5;
  return{q:['A curve has equation',`$$y = ${poly([[a1,'x^3'],[-a2,'x'],[a3,'']])}$$`,
    {t:`Find the equation of the tangent to the curve at the point $(${a4},\\,${a5})$.`,m:5}],
  p:[['A','Tangent',[
    'To find the gradient of a tangent to the curve, differentiate.',
    `$$\\frac{dy}{dx} = ${poly([[b1,'x^2'],[-a2,'']])}$$`,
    `To find the gradient when $x = ${a4}$, substitute into $\\dfrac{dy}{dx}$.`,
    `$$\\frac{dy}{dx} = ${b1}\\times ${a4}^2 - ${a2} = ${b2}$$`,
    'To find the equation of a line: $y - y_1 = m(x - x_1)$',
    `$$y - ${a5} = ${b2}(x - ${a4})$$`,
    `$$y = ${poly([[b2,'x'],[b3,'']])}$$`]]]};
}}
