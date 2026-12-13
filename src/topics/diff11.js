{id:'diff11',name:'Differentiation 11',sub:'Minimising the perimeter of a pool',gen(){
  const n=R(12)+6,a2=n*5,a1=n*10,a3=4*a2,a4=a3/2,a5=rd(Math.sqrt(a4),2),a6=a3*2,a7=rd(a6/a5**3,2);
  const b3=rd(a2/a5-Math.PI*a5/8,3),ok=b3>=1;
  const fig=`<svg class="fig" viewBox="-60 -60 270 270" role="img" aria-label="Pool plan"><g stroke="currentColor" fill="none" stroke-width="2">
<path d="M0 0 L150 0 A150 150 0 0 1 0 150 Z" transform="translate(0 0)" opacity=".9"/><rect x="0" y="-45" width="150" height="45"/><rect x="-45" y="0" width="45" height="150"/></g>
<g font-size="15" fill="currentColor" font-style="italic"><text x="70" y="-52">x</text><text x="158" y="-18">y</text><text x="-62" y="80">x</text><text x="-30" y="168">y</text><text x="60" y="60">x</text>
<text x="-55" y="-8" font-style="normal">A</text><text x="-58" y="10" font-style="normal"></text><text x="-8" y="-50" font-style="normal">B</text></g>
<line x1="0" y1="0" x2="106" y2="106" stroke="currentColor" stroke-dasharray="5 4"/></svg>`;
  return{q:['The figure shows the plan view for the design of a swimming pool.','The pool is modelled as a quarter of a circle joined to two equal-sized rectangles, as shown.',{html:fig},'Given that',
    '• the quarter circle has radius $x$ m','• the rectangles have length $x$ m and width $y$ m',`• the total surface area of the swimming pool is ${a1} m²`,
    {t:`a) show that, according to the model, the perimeter of the swimming pool is given by $$P = 2x + \\frac{${a3}}{x}$$`,m:5},
    {t:'b) Use calculus to find the value of $x$ for which $P$ has a stationary value.',m:4},{t:'c) Prove, by further calculus, that this value of $x$ gives a minimum value of $P$.',m:2},
    'Access to the pool is by the side $AB$ shown in the figure. Given that $AB$ must be at least 1 metre,',
    {t:'d) determine whether, according to the model, the swimming pool with the minimum perimeter would be suitable.',m:2}],
  p:[['A','Perimeter',['$$\\text{Surface area} = \\tfrac{1}{4}\\pi x^2 + 2xy$$',`$$\\tfrac{1}{4}\\pi x^2 + 2xy = ${a1}$$`,`$$2xy = ${a1} - \\tfrac{1}{4}\\pi x^2$$`,`$$y = \\frac{${a2}}{x} - \\tfrac{1}{8}\\pi x$$`,
    '$$P = 2x + 4y + \\tfrac{1}{2}\\pi x$$',`$$P = 2x + 4\\left(\\frac{${a2}}{x} - \\tfrac{1}{8}\\pi x\\right) + \\tfrac{1}{2}\\pi x$$`,`$$P = 2x + \\frac{${a3}}{x} - \\tfrac{1}{2}\\pi x + \\tfrac{1}{2}\\pi x$$`,`$$P = 2x + \\frac{${a3}}{x}$$`]],
   ['B','Stationary value',['$$\\frac{dP}{dx} = 0$$',`$$2 - \\frac{${a3}}{x^2} = 0$$`,`$$2x^2 = ${a3}$$`,`$$x^2 = ${a4}$$`,`$$x = ${a5}$$`]],
   ['C','Minimum',[`$$\\frac{d^2P}{dx^2} = \\frac{${a6}}{x^3}$$`,`When $x = ${a5}$:`,`$$\\frac{d^2P}{dx^2} = \\frac{${a6}}{${a5}^3} = ${a7}$$`,'As $\\dfrac{d^2P}{dx^2} > 0$, $P$ is a minimum.']],
   ['D','Suitable?',[`$$y = \\frac{${a2}}{x} - \\tfrac{1}{8}\\pi x$$`,`$x = ${a5}$`,`$$y = \\frac{${a2}}{${a5}} - \\tfrac{1}{8}\\pi\\times ${a5} = ${b3}$$`,
    `$AB = ${b3}$ m. ${ok?'As $AB \\ge 1$ m, the pool with the minimum perimeter is suitable.':'As $AB < 1$ m, the pool with the minimum perimeter is not suitable.'}`]]]};
}}
