{id:'int7',name:'Integration 7',sub:'Substitution u = cos x',gen(){
  return{q:['Use the substitution $u = \\cos x$ to find',{t:'$$\\int \\cos^2 x\\sin^3 x\\,dx$$',m:5}],
  p:[['A','Substitution',['$$\\frac{du}{dx} = -\\sin x\\qquad du = -\\sin x\\,dx$$','$u^2 = \\cos^2 x$','$\\sin^2 x = 1 - u^2$, so $-\\sin^2 x = u^2 - 1$',
    '$$\\int \\cos^2 x\\sin^2 x \\times \\sin x\\,dx = \\int u^2(u^2 - 1)\\,du$$','$$= \\int (u^4 - u^2)\\,du$$','$$I = \\frac{u^5}{5} - \\frac{u^3}{3} + c$$','$$I = \\frac{\\cos^5 x}{5} - \\frac{\\cos^3 x}{3} + c$$']]]};
}}
