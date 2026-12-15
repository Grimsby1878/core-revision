{id:'dirt13_q4',subj:'maths',name:'Year 13 Test DIRT: Trigonometric equation (Q4)',sub:'Use a double angle formula to make a quadratic, then solve for 0° ≤ x < 360°',gen(){
  const RS=[[1,2],[-1,2],[1,3],[-1,3],[2,3],[-2,3],[1,4],[-1,4],[3,4],[-3,4],[2,5],[-2,5],[3,2],[-3,2],[2,1],[-2,1]];
  let r1,r2,a,b,c,useSin;
  do{r1=RS[R(12)];r2=RS[R(RS.length)];useSin=R(2)===1;
    a=r1[1]*r2[1]/2;b=-(r1[1]*r2[0]+r2[1]*r1[0]);c=r1[0]*r2[0]}while(r1===r2||!Number.isInteger(a)||a>6||ab(r1[0]*r2[1]-r2[0]*r1[1])===0||b===0);
  // cos: 2a C^2 + bC + (c' - a)=0 with a cos2x + b cos x + c' = 0 => c' = c + a ; sin: -2a S^2 + b S + (c'+a) = 0 => multiply by -1: 2aS^2 - bS -(c'+a)=0 so b'=-b, c'=-c-a
  const T=useSin?'\\sin':'\\cos',B=useSin?-b:b,Cc=useSin?-c-a:c+a;
  const eq=`${a===1?'':a}\\cos 2x ${B<0?'-':'+'} ${ab(B)===1?'':ab(B)}${T} x ${Cc<0?'-':'+'} ${ab(Cc)} = 0`;
  const f=x=>x[1]===1?`${x[0]}`:`${x[0]<0?'-':''}\\frac{${ab(x[0])}}{${x[1]}}`,dg=v=>{const r=Math.round(v*10)/10;return Number.isInteger(r)?`${r}`:r.toFixed(1)};
  const sols=[],lines=[];
  for(const r of [r1,r2]){const v=r[0]/r[1];if(ab(v)>1){lines.push(`$${T} x = ${f(r)}$ has no solutions (it is outside $-1 \\le ${T} x \\le 1$)`);continue}
    const al=(useSin?Math.asin(v):Math.acos(v))*180/Math.PI;let xs;
    if(useSin){xs=[al<0?al+360:al,180-al]}else{xs=[al,360-al]}
    xs=[...new Set(xs.map(x=>Math.round(((x%360)+360)%360*10)/10))].filter(x=>x<360);
    lines.push(`$${T} x = ${f(r)}$: $x = ${xs.map(dg).join('^\\circ,\\ ')}^\\circ$`);sols.push(...xs)}
  sols.sort((x,y)=>x-y);
  const id=useSin?'\\cos 2x = 1 - 2\\sin^2 x':'\\cos 2x = 2\\cos^2 x - 1';
  const quad=useSin?`${2*a}\\sin^2 x ${b<0?'-':'+'} ${ab(b)===1?'':ab(b)}\\sin x ${c<0?'-':'+'} ${ab(c)} = 0`:`${2*a}\\cos^2 x ${b<0?'-':'+'} ${ab(b)===1?'':ab(b)}\\cos x ${c<0?'-':'+'} ${ab(c)} = 0`;
  const fac=r=>`(${r[1]===1?'':r[1]}${T} x ${r[0]<0?'+':'-'} ${ab(r[0])})`;
  return{q:[{t:`Solve, for $0^\\circ \\le x < 360^\\circ$, $$${eq}$$ giving your answers to one decimal place where appropriate.`,m:5}],
  p:[['A','Make a quadratic and solve',[
    `Use $${id}$:`,
    `$$${a===1?'':a}(${useSin?'1 - 2\\sin^2 x':'2\\cos^2 x - 1'}) ${B<0?'-':'+'} ${ab(B)===1?'':ab(B)}${T} x ${Cc<0?'-':'+'} ${ab(Cc)} = 0$$`,
    ...(useSin?['Multiply by $-1$ and collect terms:']:[]),
    `$$${quad}$$`,`$$${fac(r1)}${fac(r2)} = 0$$`,...lines,
    `$$x = ${sols.map(dg).join('^\\circ,\\ ')}^\\circ$$`]]]};
}}
