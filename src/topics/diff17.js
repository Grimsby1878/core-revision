{id:'diff17',name:'Differentiation 17',sub:'Stationary points of a cubic and their nature',gen(){
  let a,p,q,d;do{a=RI(1,3)*(R(3)?1:-1);p=RI(-4,3);q=RI(-2,5);d=RI(-10,10)}while(!(p<q&&(p+q)%2===0));
  const b=-3*a*(p+q)/2,c=3*a*p*q,f=x=>a*x**3+b*x*x+c*x+d,fx=poly([[a,'x^3'],[b,'x^2'],[c,'x'],[d,'']]),fp=poly([[3*a,'x^2'],[2*b,'x'],[c,'']]),fpp=poly([[6*a,'x'],[2*b,'']]),s=x=>6*a*x+2*b;
  const nat=x=>s(x)<0?'maximum':'minimum';
  return{q:['A curve has equation',`$$y = ${fx}$$`,{t:'a) Find $\\frac{dy}{dx}$ and $\\frac{d^2y}{dx^2}$.',m:2},{t:'b) Find the coordinates of the stationary points of the curve.',m:4},{t:'c) Determine the nature of each stationary point.',m:2},
    {t:'d) State the set of values of $x$ for which the curve is decreasing.',m:1}],
  p:[['A','Derivatives',[`$$\\frac{dy}{dx} = ${fp}$$`,`$$\\frac{d^2y}{dx^2} = ${fpp}$$`]],
   ['B','Stationary points',[`$$${fp} = 0$$`,`$$${3*a}${[p,q].map(v=>v===0?'x':`(${poly([[1,'x'],[-v,'']])})`).join('')} = 0$$`,`$x = ${p}$: $y = ${f(p)}$, so $(${p}, ${f(p)})$`,`$x = ${q}$: $y = ${f(q)}$, so $(${q}, ${f(q)})$`]],
   ['C','Nature',[`At $x = ${p}$: $\\frac{d^2y}{dx^2} = ${s(p)}$, ${s(p)<0?'negative':'positive'}, so a ${nat(p)}`,`At $x = ${q}$: $\\frac{d^2y}{dx^2} = ${s(q)}$, ${s(q)<0?'negative':'positive'}, so a ${nat(q)}`]],
   ['D','Decreasing',[`$\\frac{dy}{dx} < 0$ ${a>0?'between':'outside'} the stationary points:`,a>0?`$$\\{x : ${p} < x < ${q}\\}$$`:`$$\\{x : x < ${p}\\} \\cup \\{x : x > ${q}\\}$$`]]]};
}}
