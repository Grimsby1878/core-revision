{id:'indices5',name:'Indices 5',sub:'Evaluate and solve with fractional indices',gen(){
  const n=[2,3][R(2)];let a,b;do{a=RI(2,n===2?9:5);b=RI(2,n===2?9:5)}while(!(a!==b&&gcd(a,b)===1));const m=[1,2,3].filter(v=>v!==n)[R(2)],P=a**n,Q=b**n,neg=R(2)===0;
  const res=neg?fr(b**m,a**m):fr(a**m,b**m),pw=`${neg?'-':''}\\frac{${m}}{${n}}`.replace(`\\frac{${n}}{${n}}`,'1');
  const [k1,k2]=[[3,2],[5,2],[2,3],[4,3],[3,4]][R(5)],r=RI(2,k2===2?6:3),X=r**k2,K=r**k1;
  return{q:[{t:`a) Find the exact value of $\\left(\\dfrac{${P}}{${Q}}\\right)^{${pw}}$`,m:2},{t:`b) Solve $x^{\\frac{${k1}}{${k2}}} = ${K}$`,m:2}],
  p:[['A','Evaluate',[...(neg?['A negative power means flip the fraction:',`$$\\left(\\frac{${P}}{${Q}}\\right)^{${pw}} = \\left(${fr(Q,P)}\\right)^{\\frac{${m}}{${n}}}$$`]:[]),
    `Take the ${n===2?'square':'cube'} root first: $\\${n===2?'sqrt':'sqrt[3]'}{\\frac{${neg?Q:P}}{${neg?P:Q}}} = ${fr(neg?b:a,neg?a:b)}$`,`$$\\left(${fr(neg?b:a,neg?a:b)}\\right)^{${m}} = ${res}$$`]],
   ['B','Solve',[`Raise both sides to the power $\\frac{${k2}}{${k1}}$:`,`$$x = ${K}^{\\frac{${k2}}{${k1}}} = \\left(\\sqrt[${k1===2?'':k1}]{${K}}\\right)^{${k2}} = ${r}^{${k2}}$$`.replace('\\sqrt[]','\\sqrt'),
    k1%2===0?`$$x = \\pm ${X}$$`:`$$x = ${X}$$`,...(k1%2===0?[`(both work, since $x^{\\frac{${k1}}{${k2}}} = \\left(\\sqrt[${k2}]{x}\\right)^{${k1}}$ and an even power removes the sign)`]:[])]]]};
}}
