{id:'int1',name:'Integration 1',sub:'Factor theorem and area',gen(){
  const a1=R(5)+2,a3=-(R(3)+1),a2=-(R(4)+3+0.5);
  const b1=-a1,b2=-a2*2,b3=-a3,d1=2,d2=b1*2+b2+b3*2,d3=b1*b2+2*b1*b3+b2*b3,d4=b1*b2*b3;
  const e6=2*b3+b2,e7=b3*b2,e9=e6*b1;
  const G=x=>0.5*x**4+(d2/3)*x**3+(d3/2)*x**2+d4*x;
  const g1=rd(G(a1),2),g2=rd(G(a3),2),g3r=G(a1)-G(a3),g3=rd(g3r,2),g4=rd(ab(g3r),2);
  const gx=poly([[d1,'x^3'],[d2,'x^2'],[d3,'x'],[d4,'']]);
  const sub=[[d1,`\\times ${a1}^3`],[d2,`\\times ${a1}^2`],[d3,`\\times ${a1}`],[d4,'']].filter(t=>t[0]).map((t,i)=>(i?(t[0]<0?' - ':' + '):(t[0]<0?'-':''))+ab(t[0])+t[1]).join('');
  const val=[d1*a1**3,d2*a1**2,d3*a1,d4].filter(Boolean).map((v,i)=>(i?(v<0?' - ':' + '):(v<0?'-':''))+ab(v)).join('');
  const cell=s=>`$${s}$`;
  const grid=[['\\times','2x^2',poly([[e6,'x']]),poly([[e7,'']])],
    ['x','2x^3',poly([[e6,'x^2']]),poly([[e7,'x']])],
    [`-${a1}`,poly([[-2*a1,'x^2']]),poly([[e9,'x']]),poly([[d4,'']])]];
  return{q:[`$$g(x) = ${gx}$$`,
    {t:`a) Use the factor theorem to show that $g(x)$ is divisible by $(x - ${a1})$.`,m:2},
    {t:'b) Hence, showing all your working, write $g(x)$ as a product of three linear factors.',m:4},
    'The finite region $R$ is bounded by the curve with equation $y = g(x)$ and the $x$-axis, and lies below the $x$-axis.',
    {t:'c) Find, using algebraic integration, the area of $R$.',m:5}],
  p:[['A','Factor theorem',[
    `$$g(${a1}) = ${sub}$$`,`$$g(${a1}) = ${val} = ${d1*a1**3+d2*a1**2+d3*a1+d4}$$`,
    `$g(${a1}) = 0$, hence $(x - ${a1})$ is a factor of $g(x)$ and $g(x)$ is divisible by $(x - ${a1})$.`]],
   ['B','Three linear factors',[
    'Divide by $(x - '+a1+')$ using the grid method:',
    {html:'<div class="scroll"><table class="gm">'+grid.map(r=>'<tr>'+r.map(c=>'<td>'+math(cell(c))+'</td>').join('')+'</tr>').join('')+'</table></div>'},
    `$$g(x) = (x - ${a1})(${poly([[2,'x^2'],[e6,'x'],[e7,'']])})$$`,
    `$$g(x) = (x - ${a1})(2x + ${b2})(x + ${b3})$$`]],
   ['C','Area of R',[
    `The area between $g(x)$ and the $x$-axis means we integrate between the two roots we have just found: $x = ${a3}$ and $x = ${a1}$.`,
    `$$\\int_{${a3}}^{${a1}} \\left(${gx}\\right)dx$$`,
    `$$= \\left[${poly([[[1,2],'x^4'],[[d2,3],'x^3'],[[d3,2],'x^2'],[d4,'x']])}\\right]_{${a3}}^{${a1}}$$`,
    `$$= ${g1} - ${neg(g2)}$$`,`$$= ${g3}$$`,`$$\\text{Area} = ${g4}$$`]]]};
}}
