{id:'num6',name:'Numerical 6',sub:'Rearrange, iterate and confirm a root',gen(){
  let a,b,r;do{a=RI(1,6);b=RI(2,15);r=3;for(let i=0;i<80;i++)r=Math.cbrt(a*r+b)}while(!(ab(r-Math.round(r))>0.08));
  const f=x=>x**3-a*x-b,g=x=>Math.cbrt(a*x+b),x0=Math.round(r),it=[x0];for(let i=0;i<3;i++)it.push(rd(g(it[i]),4));const lo=Math.floor(r),r3=rd(r,3),aS=a===1?'':a;
  return{q:[`$$f(x) = x^3 - ${aS}x - ${b}$$`,{t:`a) Show that $f(x) = 0$ has a root $\\alpha$ between $x = ${lo}$ and $x = ${lo+1}$.`,m:2},{t:`b) Show that $f(x) = 0$ can be written as $x = \\sqrt[3]{${aS}x + ${b}}$`,m:1},
    {t:`c) Using $x_{n+1} = \\sqrt[3]{${aS}x_n + ${b}}$ with $x_0 = ${x0}$, find $x_1$, $x_2$ and $x_3$ to 4 decimal places.`,m:3},{t:`d) Show that $\\alpha = ${fmtD(r3,3)}$ to 3 decimal places.`,m:2}],
  p:[['A','Sign change',[`$$f(${lo}) = ${f(lo)},\\quad f(${lo+1}) = ${f(lo+1)}$$`,'Change of sign and $f$ is continuous, so there is a root between them.']],
   ['B','Rearrange',[`$$x^3 = ${aS}x + ${b} \\;\\Rightarrow\\; x = \\sqrt[3]{${aS}x + ${b}}$$`]],
   ['C','Iterate',[`$$x_1 = \\sqrt[3]{${a===1?'':a+' \\times '}${x0} + ${b}} = ${fmtD(it[1],4)}$$`,`$$x_2 = ${fmtD(it[2],4)},\\quad x_3 = ${fmtD(it[3],4)}$$`]],
   ['D','Confirm',[`$$f(${fmtD(r3-0.0005,4)}) = ${fmtD(f(r3-0.0005),5)},\\quad f(${fmtD(r3+0.0005,4)}) = ${fmtD(f(r3+0.0005),5)}$$`,`Change of sign, so $\\alpha = ${fmtD(r3,3)}$ (3 d.p.)`]]]};
}}
