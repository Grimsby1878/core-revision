{id:'func10',name:'Functions 10',sub:'Composite exponential and log functions',gen(){
  let k,p,b,m;do{k=RI(1,3);p=RI(-6,6);b=RI(-5,6);m=p+b+RI(2,9)}while(!(p!==0&&b!==0&&m>0&&m!==1));
  const kx=poly([[k,'x']]),pS=(p<0?'-':'+')+' '+ab(p),xb=poly([[1,'x'],[b,'']]),inn=m-p-b,ik=k===1?'':`\\frac{1}{${k}}`;
  return{q:['The functions f and g are defined by',`$$f(x) = e^{${kx}} ${pS},\\quad x \\in \\mathbb{R}$$`,`$$g(x) = \\ln(${xb}),\\quad x > ${-b}$$`,
    {t:'a) State the range of f.',m:1},{t:'b) Find $fg(x)$, giving your answer in its simplest form.',m:2},{t:`c) Find the exact solution of $gf(x) = \\ln ${m}$`,m:3}],
  p:[['A','Range',[`$e^{${kx}} > 0$, so`,`$$f(x) > ${p}$$`]],
   ['B','fg(x)',['Apply g first, then f:',`$$fg(x) = e^{${k===1?'':k}\\ln(${xb})} ${pS}$$`,...(k===1?[]:[`$$= e^{\\ln(${xb})^{${k}}} ${pS}$$`]),'Since $e^{\\ln u} = u$:',(k===1?`$$fg(x) = ${xb} ${pS} = ${poly([[1,'x'],[b+p,'']])}$$`:`$$fg(x) = (${xb})^${k} ${pS}$$`)]],
   ['C','Solve',[`$$gf(x) = \\ln(e^{${kx}} ${pS} ${b<0?'-':'+'} ${ab(b)}) = \\ln(e^{${kx}} ${(p+b)<0?'-':'+'} ${ab(p+b)})$$`.replace(/ [+-] 0\)/,')'),`$$e^{${kx}} ${(p+b)<0?'-':'+'} ${ab(p+b)} = ${m}$$`.replace(/ [+-] 0 =/,' ='),
    `$$e^{${kx}} = ${inn}$$`,...(k===1?[]:[`$$${kx} = \\ln ${inn}$$`]),`$$x = ${ik}\\ln ${inn}$$`]]]};
}}
