{id:'int9',name:'Integration 9',sub:'Substitution u = a + b tan x',gen(){
  const a1=R(5)+2,b=R(5)+2,a2=a1===b?b+1:b,U=`${a2} + ${a1}\\tan x`;
  return{q:[`Use the substitution $u = ${U}$ to find`,{t:`$$\\int \\frac{1}{\\cos^2 x\\,(${U})^2}\\,dx$$`,m:5}],
  p:[['A','Substitution',[`$$\\frac{du}{dx} = ${a1}\\sec^2 x\\qquad \\frac{1}{\\cos^2 x} = \\sec^2 x$$`,`$$\\frac{1}{${a1}}\\,du = \\sec^2 x\\,dx$$`,`$$\\frac{1}{${a1}}\\int \\frac{1}{u^2}\\,du = \\frac{1}{${a1}}\\int u^{-2}\\,du$$`,
    `$$I = -\\frac{1}{${a1}u} + c$$`,`$$I = -\\frac{1}{${a1}(${U})} + c$$`]]]};
}}
