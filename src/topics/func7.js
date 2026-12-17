{id:'func7',name:'Functions 7',sub:'Exponential and log functions: range and inverse',gen(){
  if(R(2)===0){let p,k,q,v;do{p=RI(2,6);k=RI(1,4);q=RI(-9,9);v=q+RI(1,20)}while(!(q!==0&&v-q!==p&&v!==0));
    const kx=poly([[k,'x']]),ky=poly([[k,'y']]),ik=k===1?'':`\\frac{1}{${k}}`,qS=(q<0?'-':'+')+' '+ab(q),iq=(q<0?'+':'-')+' '+ab(q),w=fr(v-q,p);
    return{q:['The function f is defined by',`$$f(x) = ${p}e^{${kx}} ${qS},\\quad x \\in \\mathbb{R}$$`,{t:'a) State the range of f.',m:1},{t:'b) Find $f^{-1}(x)$ and state its domain.',m:3},
      {t:`c) Solve $f(x) = ${v}$, giving the exact answer.`,m:2}],
    p:[['A','Range',[`$e^{${kx}} > 0$ for all $x$, so $${p}e^{${kx}} > 0$`,`Range: $f(x) > ${q}$`]],
     ['B','Inverse',['Swap $x$ and $y$:',`$$x = ${p}e^{${ky}} ${qS}$$`,`$$e^{${ky}} = \\frac{x ${iq}}{${p}}$$`,`$$${ky} = \\ln\\left(\\frac{x ${iq}}{${p}}\\right)$$`,
      `$$f^{-1}(x) = ${ik}\\ln\\left(\\frac{x ${iq}}{${p}}\\right)$$`,`Domain: $x > ${q}$ (the range of f)`]],
     ['C','Solve',[`$$${p}e^{${kx}} ${qS} = ${v}$$`,`$$e^{${kx}} = ${w}$$`,`$$x = ${ik}\\ln ${w.includes('frac')?`\\left(${w}\\right)`:w}$$`,`$$x = ${fmtD(Math.log((v-q)/p)/k,4)}\\text{ (4 d.p.)}$$`]]]}}
  let a,b,c,m;do{a=RI(1,5);b=RI(-9,9);c=RI(-6,6);m=RI(-4,6)}while(!(b!==0&&c!==0&&m!==c));
  const lin=v=>poly([[a,v],[b,'']]),cS=(c<0?'-':'+')+' '+ab(c),e=m-c,eS=e===1?'e':`e^{${e}}`,xv=(Math.exp(e)-b)/a;
  return{q:['The function f is defined by',`$$f(x) = \\ln(${lin('x')}) ${cS},\\quad x \\in \\mathbb{R},\\ x > ${fr(-b,a)}$$`,{t:'a) State the range of f.',m:1},{t:'b) Find $f^{-1}(x)$ and state its domain.',m:3},
    {t:`c) Solve $f(x) = ${m}$, giving the exact answer.`,m:2}],
  p:[['A','Range',['$\\ln$ takes every real value as its input runs over all positive numbers.','Range: $f(x) \\in \\mathbb{R}$ (all real numbers)']],
   ['B','Inverse',['Swap $x$ and $y$:',`$$x = \\ln(${lin('y')}) ${cS}$$`,`$$\\ln(${lin('y')}) = ${poly([[1,'x'],[-c,'']])}$$`,`$$${lin('y')} = e^{${poly([[1,'x'],[-c,'']])}}$$`,
    `$$f^{-1}(x) = ${a===1?`e^{${poly([[1,'x'],[-c,'']])}} ${b<0?'+':'-'} ${ab(b)}`:`\\frac{e^{${poly([[1,'x'],[-c,'']])}} ${b<0?'+':'-'} ${ab(b)}}{${a}}`}$$`,'Domain: $x \\in \\mathbb{R}$ (the range of f)']],
   ['C','Solve',[`$$\\ln(${lin('x')}) = ${e}$$`,`$$${lin('x')} = ${eS}$$`,`$$x = ${a===1?`${eS} ${b<0?'+':'-'} ${ab(b)}`:`\\frac{${eS} ${b<0?'+':'-'} ${ab(b)}}{${a}}`}$$`,
    `$$x = ${fmtD(xv,4)}\\text{ (4 d.p.)}$$`]]]};
}}
