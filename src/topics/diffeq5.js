{id:'diffeq5',name:'Differential Equations 5',sub:'Separate variables: y² and 1/y solutions',gen(){
  if(R(2)===0){let a,b,x0,y0,C;do{a=RI(1,6);b=RI(1,4);x0=RI(-3,3);y0=RI(1,6);C=b*y0*y0-a*x0*x0}while(!(a!==b&&C!==0));
    const rhs=poly([[a,'x^2'],[C,'']]),g=gcd(gcd(a,C),b);
    return{q:['Find the particular solution of the differential equation',`$$\\frac{dy}{dx} = \\frac{${a===1?'':a}x}{${b===1?'':b}y},\\quad y > 0$$`,{t:`for which $y = ${y0}$ when $x = ${x0}$. Give your answer in the form $y = f(x)$.`,m:5}],
    p:[['A','Solve',['Separate the variables:',`$$\\int ${b===1?'':b}y\\,dy = \\int ${a===1?'':a}x\\,dx$$`,`$$${poly([[[b,2],'y^2']])} = ${poly([[[a,2],'x^2']])} + c$$`,`Multiply by 2: $${b===1?'':b}y^2 = ${a===1?'':a}x^2 + C$`,
      `Use $(${x0}, ${y0})$: $${b*y0*y0} = ${a*x0*x0} + C \\Rightarrow C = ${C}$`,`$$${b===1?'':b}y^2 = ${rhs}$$`,`$$y = \\sqrt{${g===b?poly([[a/g,'x^2'],[C/g,'']]):`\\frac{${poly([[a/g,'x^2'],[C/g,'']])}}{${b/g}}`}}$$`]]]}}
  let a,x0,y0;do{a=RI(1,6)*(R(2)?1:-1);x0=RI(0,3);y0=[1,2,-1,-2,4][R(5)]}while(!(true));
  const c=fAdd(frc(-1,y0),frc(-a*x0*x0,2)),L=2*c[1]/gcd(2,c[1]);
  return{q:['Find the particular solution of the differential equation',`$$\\frac{dy}{dx} = ${a===1?'':a===-1?'-':a}xy^2$$`,{t:`for which $y = ${y0}$ when $x = ${x0}$. Give your answer in the form $y = f(x)$.`,m:5}],
  p:[['A','Solve',['Separate the variables:',`$$\\int y^{-2}\\,dy = \\int ${a===1?'':a===-1?'-':a}x\\,dx$$`,`$$-\\frac{1}{y} = ${poly([[[a,2],'x^2']])} + c$$`,`Use $(${x0}, ${y0})$: $${fTx(frc(-1,y0))} = ${fTx(frc(a*x0*x0,2))} + c \\Rightarrow c = ${fTx(c)}$`,
    `$$-\\frac{1}{y} = ${poly([[[a,2],'x^2'],[c,'']])}$$`,`Multiply both sides by $-${L}$ to clear the fractions:`,`$$\\frac{${L}}{y} = ${poly([[-L*a/2,'x^2'],[-L*c[0]/c[1],'']])}$$`,`$$y = \\frac{${L}}{${poly([[-L*a/2,'x^2'],[-L*c[0]/c[1],'']])}}$$`]]]};
}}
