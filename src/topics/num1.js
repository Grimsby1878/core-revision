{id:'num1',name:'Numerical 1',sub:'Trapezium rule with unknown table values',gen(){
  const a1=R(4)+3,a2=R(4)+3,a3=(R(20)+150)/10,a4=R(5)+18,a5=(R(20)+150)/10,a6=(R(20)+120)/10,a7=(R(20)+80)/10;
  const b3=rd(0.1*(a2+a7+2*(a3+a4+a5+a6)),4),b4=a2+2*a4,b5=rd(a2+a3+a4+a5+a6+a7,4),c1=rd(a3+a5+a6,4),c2=rd(2*c1+a7,4),c3=rd(10*b3,4),c4=rd(a3+a5+a6+a7,4),c5=rd(b5-c4,4);
  const xs=[0,0.2,0.4,0.6,0.8,1].map(d=>rd(a1+d,1)),ys=['a',a3,'b',a5,a6,a7];
  return{q:['A continuous curve has equation $y = f(x)$.','The table shows corresponding $x$ and $y$ values for this curve, where $a$ and $b$ are constants.',
    {html:'<div class="scroll"><table class="gm"><tr><td>'+math('$x$')+'</td>'+xs.map(x=>'<td>'+math(`$${x}$`)+'</td>').join('')+'</tr><tr><td>'+math('$y$')+'</td>'+ys.map(y=>'<td>'+math(`$${y}$`)+'</td>').join('')+'</tr></table></div>'},
    `The trapezium rule is used with all the values in the table to find an approximate area under the curve between $x = ${a1}$ and $x = ${a1+1}$.`,`Given that this area is ${b3},`,{t:`a) show that $a + 2b = ${b4}$`,m:3},
    `Given also that the sum of all the $y$ values in the table is ${b5},`,{t:'b) find the value of $a$ and the value of $b$.',m:3}],
  p:[['A','Show that',['$h = 0.2$',`$$\\tfrac{1}{2} \\times 0.2 \\times (a + ${a7} + 2(${a3} + b + ${a5} + ${a6})) = ${b3}$$`,`$$0.1 \\times (a + ${a7} + 2(b + ${c1})) = ${b3}$$`,`$$a + 2b + ${c2} = ${c3}$$`,`$$a + 2b = ${b4}$$`]],
   ['B','a and b',[`$$a + ${a3} + b + ${a5} + ${a6} + ${a7} = ${b5}$$`,`$$a + b + ${c4} = ${b5}$$`,`$$a + b = ${c5}$$`,'Solving simultaneously:',`$$a + 2b = ${b4},\\quad a + b = ${c5}$$`,`$$a = ${a2},\\quad b = ${a4}$$`]]]};
}}
