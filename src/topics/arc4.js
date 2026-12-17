{id:'arc4',name:'Arcs and Sectors 4',sub:'Perimeter and area given: form and solve a quadratic',gen(){
  const t1=[0.4,0.5,0.8,1,1.25,1.6,2.5,3.2][R(8)],r1=RI(2,10)*(t1===1.25||t1===3.2?2:1),P=+(r1*(2+t1)).toFixed(4),A=+(r1*r1*t1/2).toFixed(4);
  const r2=+(r1*t1/2).toFixed(4),t2=+(4/t1).toFixed(4),sol=[[r1,t1],[r2,t2]].sort((a,b)=>a[0]-b[0]),D=+(P*P-16*A).toFixed(4),sq=+Math.sqrt(D).toFixed(4);
  const chk=([r,t])=>t>2*Math.PI?`$r = ${r}$: $\\theta = \\frac{${P} - 2(${r})}{${r}} = ${t}$, which is more than $2\\pi$, so reject`:`$r = ${r}$: $\\theta = \\frac{${P} - 2(${r})}{${r}} = ${t}$ radians ✓`;
  const ok=sol.filter(s=>s[1]<=2*Math.PI);
  return{q:['A sector of a circle has radius $r$ cm and angle $\\theta$ radians.',`The perimeter of the sector is ${P} cm and its area is ${A} cm$^2$.`,
    {t:`a) Show that $2r^2 - ${P}r + ${+(2*A).toFixed(4)} = 0$`,m:3},{t:'b) Hence find all possible values of $r$ and $\\theta$.',m:4}],
  p:[['A','Form the quadratic',['Perimeter:',`$$2r + r\\theta = ${P} \\;\\Rightarrow\\; r\\theta = ${P} - 2r$$`,'Area:',`$$\\tfrac{1}{2}r^2\\theta = ${A} \\;\\Rightarrow\\; \\tfrac{1}{2}r(r\\theta) = ${A}$$`,
    'Substitute for $r\\theta$:',`$$\\tfrac{1}{2}r(${P} - 2r) = ${A}$$`,`$$${P}r - 2r^2 = ${+(2*A).toFixed(4)}$$`,`$$2r^2 - ${P}r + ${+(2*A).toFixed(4)} = 0$$`]],
   ['B','Solve',['Quadratic formula:',`$$r = \\frac{${P} \\pm \\sqrt{${P}^2 - 4 \\times 2 \\times ${+(2*A).toFixed(4)}}}{4} = \\frac{${P} \\pm ${sq}}{4}$$`,`$$r = ${sol[0][0]}\\quad\\text{or}\\quad r = ${sol[1][0]}$$`,
    'Find $\\theta$ for each, using $\\theta = \\frac{P - 2r}{r}$:',chk(sol[0]),chk(sol[1]),
    ok.length===2?`So $r = ${ok[0][0]},\\ \\theta = ${ok[0][1]}$ or $r = ${ok[1][0]},\\ \\theta = ${ok[1][1]}$`:`So $r = ${ok[0][0]}$ cm and $\\theta = ${ok[0][1]}$`]]]};
}}
