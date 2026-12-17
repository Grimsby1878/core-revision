{id:'func6',name:'Functions 6',sub:'Composite of a linear and a reciprocal function',gen(){
  let a,b,k,c;do{a=RI(2,5)*(R(3)?1:-1);b=RI(-7,7);k=RI(2,12)*(R(3)?1:-1);c=RI(-5,5)}while(!(b!==0&&c!==0&&b!==c));
  const ak=a*k,dv=[];for(let i=1;i<=ab(ak);i++)if(ak%i===0){dv.push(i,-i)}const dd=dv[R(dv.length)],x0=c+dd,t=b+ak/dd;
  const dX=poly([[1,'x'],[-c,'']]);
  return{q:['The functions f and g are defined by',`$$f(x) = ${poly([[a,'x'],[b,'']])},\\quad x \\in \\mathbb{R}$$`,`$$g(x) = \\frac{${k}}{${dX}},\\quad x \\in \\mathbb{R},\\ x \\ne ${c}$$`,
    {t:'a) Find $fg(x)$, giving your answer as a single fraction.',m:3},{t:`b) Solve $fg(x) = ${t}$`,m:3},{t:'c) Find $gf(x)$ and state the value of $x$ for which $gf(x)$ is not defined.',m:2}],
  p:[['A','fg(x)',['$fg(x)$ means apply g first, then f.',`$$fg(x) = f\\left(\\frac{${k}}{${dX}}\\right) = ${a} \\times \\frac{${k}}{${dX}} ${b<0?'-':'+'} ${ab(b)}$$`,
    `$$= \\frac{${ak}}{${dX}} ${b<0?'-':'+'} \\frac{${ab(b)}(${dX})}{${dX}}$$`,`$$fg(x) = \\frac{${poly([[b,'x'],[ak-b*c,'']])}}{${dX}}$$`]],
   ['B','Solve',[`$$\\frac{${ak}}{${dX}} ${b<0?'-':'+'} ${ab(b)} = ${t}$$`,`$$\\frac{${ak}}{${dX}} = ${t-b}$$`,`$$${dX} = \\frac{${ak}}{${t-b}} = ${ak/(t-b)}$$`,`$$x = ${x0}$$`]],
   ['C','gf(x)',[`$$gf(x) = g(${poly([[a,'x'],[b,'']])}) = \\frac{${k}}{${poly([[a,'x'],[b,'']])} ${c<0?'+':'-'} ${ab(c)}} = \\frac{${k}}{${poly([[a,'x'],[b-c,'']])}}$$`,
    'Not defined when the denominator is zero:',`$$${poly([[a,'x'],[b-c,'']])} = 0 \\;\\Rightarrow\\; x = ${fr(c-b,a)}$$`]]]};
}}
