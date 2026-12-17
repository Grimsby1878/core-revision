{id:'fact5',name:'Factor Theorem 5',sub:'Factorise, then solve an equation in a power',gen(){
  const b=[2,3][R(2)],pw=[1,b,b*b,b**3];let r1,i2,i3;do{r1=-RI(1,5);i2=R(4);i3=R(4)}while(!(i2<i3));const r2=pw[i2],r3=pw[i3];
  const A=-(r1+r2+r3),B=r1*r2+r1*r3+r2*r3,C=-r1*r2*r3,f=x=>x**3+A*x*x+B*x+C,lx=v=>poly([[1,'x'],[-v,'']]),fx=poly([[1,'x^3'],[A,'x^2'],[B,'x'],[C,'']]);
  const tm=(c,v)=>c===0?'':c===1?v:c===-1?'-'+v:`${c}(${v})`,fy=joinT([`${b}^{3y}`,tm(A,`${b}^{2y}`),tm(B,`${b}^y`),`${C}`]);
  return{q:[`$$f(x) = ${fx}$$`,{t:`a) Use the factor theorem to show that $(${lx(r2)})$ is a factor of $f(x)$.`,m:2},{t:'b) Factorise $f(x)$ completely.',m:3},{t:`c) Hence solve $${fy} = 0$`,m:3}],
  p:[['A','Factor theorem',[`$$f(${r2}) = ${joinT([`${r2}^3`,A?`${A}(${r2})^2`:'',B?`${B}(${r2})`:'',`${C}`])} = 0$$`,`So $(${lx(r2)})$ is a factor.`]],
   ['B','Factorise',[`$$f(x) = (${lx(r2)})(${poly([[1,'x^2'],[-(r1+r3),'x'],[r1*r3,'']])})$$`,`$$f(x) = (${lx(r1)})(${lx(r2)})(${lx(r3)})$$`]],
   ['C','Solve',[`Let $x = ${b}^y$. Then $${b}^{2y} = x^2$ and $${b}^{3y} = x^3$, so the equation is $f(x) = 0$.`,`$$${b}^y = ${r1},\\quad ${b}^y = ${r2},\\quad ${b}^y = ${r3}$$`,
    `$${b}^y = ${r1}$ has no solution, since $${b}^y > 0$`,`$$y = ${i2}\\quad\\text{or}\\quad y = ${i3}$$`]]]};
}}
