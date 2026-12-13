{id:'int11',name:'Integration 11',sub:'Integration by parts: x e^(kx)',gen(){
  const a1=R(5)+4,a2=a1*a1;
  return{q:['Find',{t:`$$\\int xe^{${a1}x}\\,dx$$`,m:4}],
  p:[['A','By parts',["$$\\int uv'\\,dx = uv - \\int vu'\\,dx$$",gridHtml([['u = x',`v' = e^{${a1}x}`],["u' = 1",`v = \\frac{1}{${a1}}e^{${a1}x}`]]),
    `$$I = \\frac{1}{${a1}}xe^{${a1}x} - \\frac{1}{${a1}}\\int e^{${a1}x}\\,dx$$`,`$$I = \\frac{1}{${a1}}xe^{${a1}x} - \\frac{1}{${a2}}e^{${a1}x} + c$$`,`$$I = \\frac{1}{${a2}}e^{${a1}x}(${a1}x - 1) + c$$`]]]};
}}
