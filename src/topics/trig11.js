{id:'trig11',name:'Trigonometry 11',sub:'Prove an identity, then solve with sec x',gen(){
  const a1=R(8)+2,a2=(R(5)+1)*10,a3=a1+1,s=Math.sqrt(1+a3),b3=1+s,b4=1-s,F=(n,d)=>`\\frac{${n}}{${d}}`,dg=x=>x*180/Math.PI;
  const cosSols=(c,lo,hi)=>{const b=dg(Math.acos(c)),o=[];for(let n=-2;n<=3;n++)for(const v of [b+360*n,-b+360*n])if(v>=lo-1e-9&&v<=hi+1e-9&&!o.some(w=>ab(w-v)<1e-6))o.push(v);return o.sort((x,y)=>x-y)};
  const xs=[...cosSols(1/b3,0,360),...cosSols(1/b4,0,360)].sort((x,y)=>x-y).map(v=>rd(v,1));
  const Xs=[...cosSols(1/b3,-a2,360-a2),...cosSols(1/b4,-a2,360-a2)].sort((x,y)=>x-y),ths=Xs.map(X=>rd((X+a2)/2,1));
  const E=(x)=>`${F(`1 - \\sin ${x}`,`\\cos ${x}`)} + ${F(`\\cos ${x}`,`1 - \\sin ${x}`)}`,A=`(2\\theta - ${a2}^\\circ)`;
  return{q:['a) Show that the expression',`$$${E('x')}$$`,{t:'can be written as $2\\sec x$.',m:4},'b) Hence solve, in the region $0^\\circ \\le x \\le 360^\\circ$, the equation',{t:`$$${E('x')} = \\tan^2 x - ${a1}$$`,m:6},
    'c) Hence solve, for $0^\\circ \\le \\theta \\le 180^\\circ$, the equation',`$$${E(A)}$$`,{t:`$$= \\tan^2${A} - ${a1}$$`,m:2}],
  p:[['A','Show that',['Add the fractions:',...['(1 - \\sin x)(1 - \\sin x) + \\cos^2 x','1 - 2\\sin x + \\sin^2 x + \\cos^2 x','1 - 2\\sin x + 1','2 - 2\\sin x','2(1 - \\sin x)'].map(n=>`$$= ${F(n,'(1 - \\sin x)\\cos x')}$$`),'$$= \\frac{2}{\\cos x} = 2\\sec x$$']],
   ['B','Solve',[`$$2\\sec x = \\tan^2 x - ${a1}$$`,`$$2\\sec x = (\\sec^2 x - 1) - ${a1}$$`,`$$\\sec^2 x - 2\\sec x - ${a3} = 0$$`,'Let $u = \\sec x$',`$$u^2 - 2u - ${a3} = 0$$`,
    `$$u = \\frac{2 \\pm \\sqrt{(-2)^2 - 4 \\times 1 \\times (-${a3})}}{2} = 1 \\pm ${surd(a3+1)}$$`,`$$\\sec x = ${rd(b3,3)},\\quad \\sec x = ${rd(b4,3)}$$`,`$$\\cos x = ${rd(1/b3,4)},\\quad \\cos x = ${rd(1/b4,4)}$$`,`$$x = ${xs.map(v=>v+'^\\circ').join(',\\ ')}$$`]],
   ['C','Solve',[`$2\\theta - ${a2}$ takes the same values as $x$, in the range $-${a2}^\\circ \\le 2\\theta - ${a2} \\le ${360-a2}^\\circ$:`,`$$2\\theta - ${a2} = ${Xs.map(v=>rd(v,1)).join(',\\ ')}$$`,
    `$$2\\theta = ${Xs.map(v=>rd(v+a2,1)).join(',\\ ')}$$`,`$$\\theta = ${ths.map(v=>v.toFixed(1)+'^\\circ').join(',\\ ')}$$`]]]};
}}
