{id:'int14',name:'Integration 14',sub:'Integration by parts twice, with limits',gen(){
  const a1=R(3)+2,a2=a1*2;
  return{q:['Find the exact value of',{t:`$$\\int_0^1 ${a1}x^2e^x\\,dx$$`,m:5}],
  p:[['A','By parts twice',["$$\\int uv'\\,dx = uv - \\int vu'\\,dx$$",gridHtml([[`u = ${a1}x^2`,"v' = e^x"],[`u' = ${a2}x`,'v = e^x']]),`$$I = ${a1}x^2e^x - \\int ${a2}xe^x\\,dx$$`,
    gridHtml([[`u = ${a2}x`,"v' = e^x"],[`u' = ${a2}`,'v = e^x']]),`$$I = ${a1}x^2e^x - ${a2}xe^x + \\int ${a2}e^x\\,dx$$`,`$$I = ${a1}x^2e^x - ${a2}xe^x + ${a2}e^x + c$$`,`$$I = ${a1}e^x(x^2 - 2x + 2) + c$$`,
    `$$\\Big[${a1}e^x(x^2 - 2x + 2)\\Big]_0^1 = ${a1}e(1 - 2 + 2) - ${a1}(0 - 0 + 2)$$`,`$$= ${a1}e - ${2*a1}$$`]]]};
}}
