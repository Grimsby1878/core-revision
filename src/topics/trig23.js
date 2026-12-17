{id:'trig23',name:'Trigonometry 23',sub:'a sin x = b cos x, then a transformed angle',gen(){
  let a,b,c,k;do{a=RI(1,7)*(R(3)?1:-1);b=RI(1,7);c=[10,15,20,30,40,45,50,60][R(8)];k=RI(1,5)*(R(2)?1:-1)}while(!(ab(a)!==b));
  const t=b/a,x1=Math.atan(t)*180/Math.PI,b1=(x1+180)%180,s1=[b1,b1+180];
  const u0=Math.atan(k)*180/Math.PI,us=[];for(let n=-2;n<5;n++){const u=u0+180*n;if(u>=c&&u<360+c)us.push(u)}const xs=us.map(u=>(u-c)/2).filter(x=>x>=0&&x<180).sort((p,q)=>p-q);
  return{q:[{t:`a) Solve $${a===1?'':a===-1?'-':a}\\sin x = ${b===1?'':b}\\cos x$ for $0 \\le x < 360^\\circ$, giving answers to 1 decimal place.`,m:3},{t:`b) Solve $\\tan(2\\theta + ${c}^\\circ) = ${k}$ for $0 \\le \\theta < 180^\\circ$, giving answers to 1 decimal place.`,m:4}],
  p:[['A','Use tan',['Divide both sides by $\\cos x$:',`$$\\tan x = ${fr(b,a)}$$`,`$$x = \\tan^{-1}\\left(${fr(b,a)}\\right) = ${fmtD(x1,1)}^\\circ$$`,'tan repeats every 180°:',`$$x = ${fmtD(s1[0],1)}^\\circ,\\ ${fmtD(s1[1],1)}^\\circ$$`]],
   ['B','Transformed angle',[`Let $u = 2\\theta + ${c}^\\circ$. Since $0 \\le \\theta < 180^\\circ$, $\\; ${c}^\\circ \\le u < ${360+c}^\\circ$`,`$$\\tan u = ${k} \\;\\Rightarrow\\; u = ${fmtD(u0,1)}^\\circ + 180^\\circ n$$`,`In range: $u = ${us.map(u=>fmtD(u,1)+'^\\circ').join(',\\ ')}$`,
    `$$\\theta = \\frac{u - ${c}}{2} = ${xs.map(x=>fmtD(x,1)+'^\\circ').join(',\\ ')}$$`]]]};
}}
