{id:'diff13',name:'Differentiation 13',sub:'Quotient, product and chain rules together',gen(){
  let a1=0,a2=0,a3=0;while(!(a1!==a2&&a1!==a3&&a2!==a3)){a1=R(7)+2;a2=(R(2)+2)*2+1;a3=R(7)+2}
  const b1=a1*a2,b2=a2+1,b3=a1*2,b4=b3*a3,b5=b3-b1,F=(n,d)=>`\\frac{${n}}{${d}}`,E=`e^{${a2}x}`,S=`\\sqrt{${E} - ${a3}}`,P=`(${E} - ${a3})^{\\frac{3}{2}}`;
  const ans=F(`${a1}e^x\\left[${E}(2 - ${a2-2}x) - ${2*a3}(x + 1)\\right]`,`2${P}`);
  return{q:['A curve has equation $y = f(x)$, where',`$$f(x) = ${F(`${a1}xe^x`,S)}$$`,'Show that',`$$f'(x) = ${ans}$$`,{t:'',m:5}],
  p:[['A','Show that',['Using the quotient rule:',`$u = ${a1}xe^x$`,`Product rule: $u' = ${a1}xe^x + ${a1}e^x = ${a1}e^x(x + 1)$`,`$v = ${S} = (${E} - ${a3})^{\\frac{1}{2}}$`,
    `Chain rule: $v' = \\tfrac{1}{2}(${E} - ${a3})^{-\\frac{1}{2}} \\times ${a2}${E} = ${F(`${a2}${E}`,`2${S}`)}$`,
    `$$f'(x) = ${F(`${a1}e^x(x + 1)${S} - ${F(`${b1}xe^{${b2}x}`,`2${S}`)}`,`${E} - ${a3}`)}$$`,`$$f'(x) = ${F(`${b3}e^x(x + 1)(${E} - ${a3}) - ${b1}xe^{${b2}x}`,`2${P}`)}$$`,
    'Consider the numerator:',`$$${b3}xe^{${b2}x} + ${b3}e^{${b2}x} - ${b4}xe^x - ${b4}e^x - ${b1}xe^{${b2}x}$$`,`$$= ${poly([[b5,`xe^{${b2}x}`]])} + ${b3}e^{${b2}x} - ${b4}xe^x - ${b4}e^x$$`,
    `$$= ${a1}e^x\\left[${E}(2 - ${a2-2}x) - ${2*a3}(x + 1)\\right]$$`,`$$f'(x) = ${ans}$$`]]]};
}}
