{id:'p_var3',subj:'phys',name:'Variable Acceleration 3',sub:'Velocity vector with powers of t: speed, acceleration, position',gen(){
  const a1=rd((R(10)+90)/10*3,1),a2=rd((R(40)+120)/10*1.5,1),a3=(R(3)+2)**2,a4=nf(a1*2),a5=nf(a2/2),a6=rd(a1/3,1),a7=rd(a2/1.5,1),a9=4;
  let a10=R(5)+2,a11=R(5)+2;if(a10===a11)a10++;
  const b1=rd(a3*a3*a1,2),b2=rd(Math.sqrt(a3)*a2,2),b4=rd(Math.sqrt(b1*b1+b2*b2),2);
  const c1=nf(a6*64+a10),c2=nf(a7*8+a11),c3=nf(a6+a10),c4=nf(a7+a11);
  return{q:['At time $t$ seconds, where $t > 0$, a particle P has velocity $\\mathbf{v}$ m s⁻¹ where',`$$\\mathbf{v} = ${a1}t^2\\,\\mathbf{i} - ${a2}t^{0.5}\\,\\mathbf{j}$$`,{t:`a) Find the speed of P at $t = ${a3}$ seconds.`,m:2},{t:'b) Find an expression in terms of $t$, $\\mathbf{i}$ and $\\mathbf{j}$ for the acceleration of P at time $t$ seconds, where $t > 0$.',m:2},
    `At time $t = ${a9}$ seconds, the position vector of P is $(${vec(c1,-c2)})$ m.`,{t:'c) Find the position vector of P at time $t = 1$ second.',m:4}],
  p:[['A','Speed',[`$$t = ${a3}:\\quad \\mathbf{v} = ${a1} \\times ${a3}^2\\,\\mathbf{i} - ${a2} \\times ${a3}^{0.5}\\,\\mathbf{j} = ${vec(b1,-b2)}$$`,`$$\\text{speed} = \\sqrt{${b1}^2 + ${b2}^2} = ${b4}\\text{ m s}^{-1}$$`]],
     ['B','Acceleration',['$$\\mathbf{a} = \\frac{d\\mathbf{v}}{dt}$$',`$$\\mathbf{a} = ${a4}t\\,\\mathbf{i} - ${a5}t^{-0.5}\\,\\mathbf{j}$$`]],
     ['C','Position at t = 1',['$$\\mathbf{r} = \\int \\mathbf{v}\\,dt$$',`$$\\mathbf{r} = (${a6}t^3 + c)\\,\\mathbf{i} - (${a7}t^{1.5} + k)\\,\\mathbf{j}$$`,`At $t = ${a9}$: $\\mathbf{r} = ${vec(c1,-c2)}$. Equating coefficients:`,`$$${a6} \\times ${a9}^3 + c = ${c1} \\;\\Rightarrow\\; c = ${a10}$$`,`$$${a7} \\times ${a9}^{1.5} + k = ${c2} \\;\\Rightarrow\\; k = ${a11}$$`,
      `$$\\mathbf{r} = (${a6}t^3 + ${a10})\\,\\mathbf{i} - (${a7}t^{1.5} + ${a11})\\,\\mathbf{j}$$`,`$$t = 1:\\quad \\mathbf{r} = (${vec(c3,-c4)})\\text{ m}$$`]]]};
}}
