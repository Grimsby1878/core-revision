{id:'logs11',name:'Logs 11',sub:'Different bases; then a hidden quadratic',gen(){
  let a,b,p,q,r,s;do{a=[2,3,5,7][R(4)];b=[2,3,5,7,10][R(5)];p=RI(1,3);q=RI(-3,3);r=RI(1,3);s=RI(-3,3)}while(!(a!==b&&ab(p*Math.log(a)-r*Math.log(b))>0.05&&(q||s)));
  const x=(s*Math.log(b)-q*Math.log(a))/(p*Math.log(a)-r*Math.log(b)),e=(c,v)=>poly([[c,v]]),L=poly([[p,'x'],[q,'']]),Rr=poly([[r,'x'],[s,'']]);
  let t1,t2,B;do{t1=RI(1,9);t2=RI(2,12);B=[2,3][R(2)]}while(!(t1<t2&&!(Math.log(t1)/Math.log(B)%1===0&&Math.log(t2)/Math.log(B)%1===0)));
  const sol=[t1,t2].map(t=>t===1?'x = 0':Number.isInteger(+(Math.log(t)/Math.log(B)).toFixed(9))?`x = ${Math.round(Math.log(t)/Math.log(B))}`:`x = \\frac{\\ln ${t}}{\\ln ${B}} = ${fmtD(Math.log(t)/Math.log(B),3)}`);
  return{q:[{t:`a) Solve $${a}^{${L}} = ${b}^{${Rr}}$, giving your answer to 3 significant figures.`,m:4},{t:`b) Solve $${B}^{2x} - ${t1+t2}(${B}^x) + ${t1*t2} = 0$, giving exact answers.`,m:4}],
  p:[['A','Take logs',['Take ln of both sides:',`$$(${L})\\ln ${a} = (${Rr})\\ln ${b}$$`,`$$${e(p,'x\\ln '+a)} ${q<0?'-':'+'} ${ab(q)}\\ln ${a} = ${e(r,'x\\ln '+b)} ${s<0?'-':'+'} ${ab(s)}\\ln ${b}$$`.replace(/ [+-] 0\\ln \d+/g,''),
    `$$x(${p===1?'':p}\\ln ${a} - ${r===1?'':r}\\ln ${b}) = ${joinT([s?`${s===1?'':s===-1?'-':s}\\ln ${b}`:'',q?`${-q===1?'':-q===-1?'-':-q}\\ln ${a}`:''])}$$`,`$$x = ${Number(x.toPrecision(3))}$$`]],
   ['B','Hidden quadratic',[`Let $y = ${B}^x$, so $${B}^{2x} = y^2$:`,`$$y^2 - ${t1+t2}y + ${t1*t2} = 0 \\;\\Rightarrow\\; (y - ${t1})(y - ${t2}) = 0$$`,`$${B}^x = ${t1}$: $\\;${sol[0]}$`,`$${B}^x = ${t2}$: $\\;${sol[1]}$`]]]};
}}
