{id:'int10',name:'Integration 10',sub:'Integration by parts: x cos kx',gen(){
  const a1=R(5)+2,a2=a1*a1;
  return{q:['Find',{t:`$$\\int x\\cos ${a1}x\\,dx$$`,m:4}],
  p:[['A','By parts',["$$\\int uv'\\,dx = uv - \\int vu'\\,dx$$",gridHtml([['u = x',`v' = \\cos ${a1}x`],["u' = 1",`v = \\frac{1}{${a1}}\\sin ${a1}x`]]),
    `$$I = \\frac{1}{${a1}}x\\sin ${a1}x - \\frac{1}{${a1}}\\int \\sin ${a1}x\\,dx$$`,`$$I = \\frac{1}{${a1}}x\\sin ${a1}x + \\frac{1}{${a2}}\\cos ${a1}x + c$$`,`$$I = \\frac{1}{${a2}}(${a1}x\\sin ${a1}x + \\cos ${a1}x) + c$$`]]]};
}}
