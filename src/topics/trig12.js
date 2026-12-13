{id:'trig12',name:'Trigonometry 12',sub:'Identity in k, then solve a transformed equation',gen(){
  const a1=R(6)+4,a2=a1-1,a3=a1+1,a4=(R(6)+2)*5,dg=x=>x*180/Math.PI,F=(n,d)=>`\\frac{${n}}{${d}}`;
  const sol=(c,lo,hi)=>{const b=dg(Math.acos(c)),o=[];for(let n=-1;n<=2;n++)for(const v of [b+360*n,-b+360*n])if(v>=lo-1e-9&&v<=hi+1e-9&&!o.some(w=>ab(w-v)<1e-6))o.push(v);return o.sort((x,y)=>x-y)};
  const c=1/Math.sqrt(a1),X=[...sol(c,a4,360+a4),...sol(-c,a4,360+a4)].sort((x,y)=>x-y),th=X.map(v=>rd((v-a4)/2,1));
  return{q:[`Show that the equation $${a1}\\operatorname{cosec}^2 x - \\cot^2 x = k$, where $k \\ne ${a1}$, can be written in the form`,{t:`$$\\sec^2 x = \\frac{k - 1}{k - ${a1}}$$`,m:5},
    'Hence, or otherwise, solve the equation',`$$${a1}\\operatorname{cosec}^2(2\\theta + ${a4}^\\circ) - \\cot^2(2\\theta + ${a4}^\\circ) = ${a3}$$`,{t:'giving all the values of $\\theta$ in the interval $0^\\circ \\le \\theta \\le 180^\\circ$.',m:5}],
  p:[['A','Show that',[`$$${a1}(1 + \\cot^2 x) - \\cot^2 x = k$$`,`$$${a2}\\cot^2 x + ${a1} = k$$`,`$$\\cot^2 x = ${F(`k - ${a1}`,a2)}$$`,`$$\\tan^2 x = ${F(a2,`k - ${a1}`)}$$`,`$$\\sec^2 x - 1 = ${F(a2,`k - ${a1}`)}$$`,
    `$$\\sec^2 x = ${F(`k - ${a1}`,`k - ${a1}`)} + ${F(a2,`k - ${a1}`)} = ${F(`k - ${a1} + ${a2}`,`k - ${a1}`)} = ${F('k - 1',`k - ${a1}`)}$$`]],
   ['B','Solve',[`$k = ${a3}$`,`$$\\sec^2 x = ${F(`${a3} - 1`,`${a3} - ${a1}`)} = ${a1}$$`,`$$\\sec x = \\pm${surd(a1)}\\qquad \\cos x = \\pm\\frac{1}{${surd(a1)}}$$`,
    `With $x = 2\\theta + ${a4}$ and $${a4}^\\circ \\le x \\le ${360+a4}^\\circ$:`,`$$2\\theta + ${a4} = ${X.map(v=>rd(v,1)).join(',\\ ')}$$`,`$$\\theta = ${th.map(v=>v+'^\\circ').join(',\\ ')}$$`]]]};
}}
