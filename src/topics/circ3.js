{id:'circ3',name:'Circles 3',sub:'Shortest distance from a circle to a line',gen(){
  let a1,a2,a5,a7,a3,a4,a6,b1,b2,b3,b4,b5,b15,b6,b7,b8,b9,b12,b13;
  do{a1=R(3)+3;a2=R(3)+3;a5=R(10)+15;a7=R(3)+2;a6=a7*2;a3=a1*2;a4=a2*2;b1=a1**2;b2=a2**2;b3=b1+b2-a5;b4=a2-2*a1;b5=-a7-b4;
    b6=rd(b5/2.5,2);b7=rd(2*b6+b4,2);b8=rd(a1-b6,2);b9=rd(a2-b7,2);b12=rd(b8**2+b9**2,4);b13=rd(Math.sqrt(b12),2);b15=rd(b13-Math.sqrt(Math.max(b3,0)),2);
  }while(!(a1!==a2&&![4,9,25,36,49,64,81].includes(b3)&&b5!==0&&b3>0&&b15>0));
  const r=Math.sqrt(b3),G=sg=>geo({x:[Math.min(b6,-a6)-3,a1+r+2],y:[Math.min(b7,-a7)-3,a2+r+1.5],circles:[[a1,a2,r]],lines:[[-0.5,-a7,'l']],segs:sg?[[a1,a2,b6,b7,1]]:[],pts:[[a1,a2,`(${a1}, ${a2})`,6,-6]].concat(sg?[[b6,b7,`(${b6}, ${b7})`,8,12]]:[])});
  return{q:['The figure shows a circle $C$ with equation',`$$x^2 + y^2 - ${a3}x - ${a4}y + ${a5} = 0$$`,'and the line $l$ with equation',`$$2y + x + ${a6} = 0$$`,
    {html:G(0)},'a) Find','(i) the coordinates of the centre of $C$',{t:'(ii) the radius of $C$.',m:3},{t:'b) Find the shortest distance between $C$ and $l$.',m:5}],
  p:[['A','Centre and radius',[`$$x^2 - ${a3}x + y^2 - ${a4}y + ${a5} = 0$$`,`$$(x - ${a1})^2 - ${b1} + (y - ${a2})^2 - ${b2} + ${a5} = 0$$`,`$$(x - ${a1})^2 + (y - ${a2})^2 = ${b3}$$`,
    `Centre $= (${a1},\\,${a2})$`,`Radius $= \\sqrt{${b3}}$`]],
   ['B','Shortest distance',[{html:G(1)},'Shortest distance = perpendicular distance from the centre to the line, minus the radius.',`$$2y + x + ${a6} = 0 \\Rightarrow y = -\\tfrac{1}{2}x - ${a7}$$`,
    'Line through the centre, perpendicular to $l$: gradient $= 2$','$$y - y_1 = m(x - x_1)$$',`$$y - ${a2} = 2(x - ${a1})$$`,`$$y = ${poly([[2,'x'],[b4,'']])}$$`,
    'Find where this line meets $l$:',`$$-\\tfrac{1}{2}x - ${a7} = ${poly([[2,'x'],[b4,'']])}$$`,`$$2.5x = ${b5}$$`,`$$x = ${b6},\\quad y = ${b7}$$`,
    'Distance from the centre to this point, using Pythagoras:',`$$\\text{Distance} = \\sqrt{${neg(b8)}^2 + ${neg(b9)}^2} = ${b13}$$`,
    `$$\\text{Shortest distance} = ${b13} - \\sqrt{${b3}} = ${b15}$$`]]]};
}}
