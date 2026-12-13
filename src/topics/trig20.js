{id:'trig20',name:'Trigonometry 20',sub:'R cos(θ − α): max/min and solving',gen(){
  let a=0,b=0;while(a===b){a=RI(1,9);b=RI(1,9)}
  const r2=a*a+b*b,r=Math.sqrt(r2),alD=Math.atan(b/a)*180/Math.PI,qq=Math.floor(r)+RI(1,4),p=RI(2,20);let kmax=Math.floor(r);if(kmax===r)kmax--;
  let k=RI(1,kmax);if(Math.random()<0.4)k=-k;const beta=Math.acos(k/r)*180/Math.PI,sol=[];
  for(const s of [-1,1])for(const n of [-1,0,1]){let t=alD+s*beta+360*n;if(ab(t)<1e-7)t=0;if(t>=0&&t<359.9999999)sol.push(t)}sol.sort((x,y)=>x-y);
  const f2=x=>x.toFixed(2),t='\\theta',al=f2(alD),rS=surd(r2)===`\\sqrt{${r2}}`?`\\sqrt{${r2}}`:`\\sqrt{${r2}} = ${surd(r2)}`,ex=poly([[a,'\\cos\\theta'],[b,'\\sin\\theta']]),C=`\\cos(${t} - ${al}^\\circ)`;
  return{q:[`a) Express $${ex}$ in the form $R\\cos(${t} - \\alpha)$, where $R > 0$ and $0 < \\alpha < 90^\\circ$.`,{t:'Give the exact value of $R$ and the value of $\\alpha$ to 2 decimal places.',m:3},
    'b) Hence find the maximum value of',`$$\\frac{${p}}{${qq} + ${ex}}$$`,{t:`and the value of $${t}$, $0 \\le ${t} < 360^\\circ$, at which it occurs.`,m:3},
    `c) Solve, for $0 \\le ${t} < 360^\\circ$,`,`$$${ex} = ${k}$$`,{t:'giving your answers to 1 decimal place.',m:4}],
  p:[['A','R and α',[`$$R\\cos(${t} - \\alpha) = R\\cos${t}\\cos\\alpha + R\\sin${t}\\sin\\alpha$$`,`$$R\\cos\\alpha = ${a},\\quad R\\sin\\alpha = ${b}$$`,`$$R^2 = ${a}^2 + ${b}^2 = ${r2}$$`,`$$R = ${rS}$$`,
    `$$\\tan\\alpha = \\frac{${b}}{${a}},\\quad \\alpha = ${al}^\\circ$$`,`$$${ex} = \\sqrt{${r2}}${C}$$`]],
   ['B','Maximum',[`$$\\frac{${p}}{${qq} + \\sqrt{${r2}}${C}}$$`,'Maximum when the denominator is as SMALL as possible,',`so when $${C} = -1$`,`$$\\text{Max} = \\frac{${p}}{${qq} - \\sqrt{${r2}}} = ${+(p/(qq-r)).toPrecision(3)}$$`,
    `$$${t} - ${al} = 180 \\Rightarrow ${t} = ${f2(alD+180)}^\\circ$$`]],
   ['C','Solve',[`$$\\sqrt{${r2}}${C} = ${k}$$`,`$$${C} = \\frac{${k}}{\\sqrt{${r2}}}$$`,`Principal value: $\\cos^{-1}\\left(\\dfrac{${k}}{\\sqrt{${r2}}}\\right) = ${f2(beta)}^\\circ$`,
    `Range: $${f2(-alD)} \\le ${t} - \\alpha < ${f2(360-alD)}$`,`$$${t} - ${al} = ${sol.map(s=>f2(s-alD)).join(',\\ ')}$$`,`$$${t} = ${sol.map(s=>s.toFixed(1)+'^\\circ').join(',\\ ')}$$`]]]};
}}
