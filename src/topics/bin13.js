{id:'bin13',name:'Binomial 13',sub:'A single coefficient, then a product',gen(){
  const n=RI(7,10),r=RI(3,5),p=RI(1,3);let q,m;do{q=RI(1,3)*(R(2)?1:-1);m=RI(1,5)*(R(2)?1:-1)}while(!q);const C=(n,r)=>{let v=1;for(let i=1;i<=r;i++)v=v*(n-i+1)/i;return Math.round(v)};
  const c=k=>C(n,k)*p**(n-k)*q**k,base=poly([[p,''],[q,'x']]);
  return{q:[{t:`a) Find the coefficient of $x^${r}$ in the expansion of $(${base})^{${n}}$.`,m:2},{t:`b) Hence find the coefficient of $x^${r}$ in the expansion of $(${poly([[1,''],[m,'x']])})(${base})^{${n}}$.`,m:3}],
  p:[['A',`Coefficient of x^${r}`,[`$$\\binom{${n}}{${r}}(${p})^{${n-r}}(${q})^{${r}}x^${r}$$`,`$$= ${C(n,r)} \\times ${p**(n-r)} \\times ${neg(q**r)} = ${c(r)}$$`]],
   ['B','Product',[`$x^${r}$ terms come from $1 \\times (x^${r}\\text{ term})$ and $${poly([[m,'x']])} \\times (x^${r-1}\\text{ term})$`,`Coefficient of $x^${r-1}$: $\\binom{${n}}{${r-1}}(${p})^{${n-r+1}}(${q})^{${r-1}} = ${c(r-1)}$`,
    `$$${c(r)} + ${neg(m)} \\times ${neg(c(r-1))} = ${c(r)+m*c(r-1)}$$`]]]};
}}
