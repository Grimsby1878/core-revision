{id:'int13',name:'Integration 13',sub:'Trapezium rule: √(e^(kx) + b)',gen(){
  const h=(R(2)+1)/20,a1=R(5)/10,a2=rd(4*h+a1,2),b1=R(5)+4,b=R(5)+4,b2=b===b1?b-1:b,xs=[0,1,2,3,4].map(i=>rd(a1+i*h,2)),ys=xs.map(x=>rd(Math.sqrt(Math.exp(b1*x)+b2),4));
  const e1=rd(ys[0]+ys[4],4),e2=rd(ys[1]+ys[2]+ys[3],4),e3=rd(0.5*h*(e1+2*e2),3);
  return{q:['Use the trapezium rule with 5 ordinates (4 strips) to find an approximate value for',{t:`$$\\int_{${a1}}^{${a2}} \\sqrt{e^{${b1}x} + ${b2}}\\,dx$$`,m:4}],
  p:[['A','Trapezium rule',[`$$h = \\frac{${a2} - ${a1}}{4} = ${h}$$`,gridHtml([['x','f(x)'],...xs.map((x,i)=>[x,ys[i]])]),`Ends: $${ys[0]} + ${ys[4]} = ${e1}$`,`Middle: $${ys[1]} + ${ys[2]} + ${ys[3]} = ${e2}$`,
    `$$I \\approx \\tfrac{1}{2} \\times ${h} \\times (${e1} + 2 \\times ${e2})$$`,`$$I \\approx ${e3}$$`]]]};
}}
