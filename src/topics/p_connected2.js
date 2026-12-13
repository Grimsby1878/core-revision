{id:'p_connected2',subj:'phys',name:'Connected 2',sub:'Man in a lift',gen(){
  let a1,a2,a3,b1,b6,b10;
  do{a1=(R(6)+8)*10;a2=(R(8)+16)*100;a3=(R(10)+15)*1000;b1=a1+a2;b6=rd((a3-b1*9.81)/b1,2);b10=rd(a1*b6+a1*9.81,1)}while(b6<=0);
  const pic=svgWrap([-40,0,320,190],`<line x1="120" y1="5" x2="120" y2="40" stroke="currentColor" stroke-width="2"/><rect x="60" y="40" width="120" height="120" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="128" y="25" font-size="12">${a3} N</text>
  <circle cx="120" cy="80" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M120 88 L120 125 M105 100 L135 100 M120 125 L110 158 M120 125 L130 158" stroke="currentColor" stroke-width="1.6" fill="none"/>
  <g stroke="currentColor" stroke-width="2" fill="currentColor"><line x1="150" y1="120" x2="150" y2="150"/><path d="M146 144 L150 154 L154 144 Z"/><line x1="90" y1="165" x2="90" y2="185"/><path d="M86 179 L90 189 L94 179 Z"/></g><text x="156" y="140" font-size="12">${a1}g</text><text x="96" y="184" font-size="12">${a2}g</text>`);
  return{q:[{html:pic},`A man of mass ${a1} kg is in a lift of mass ${a2} kg. The rope supporting the lift exerts an upward force of ${a3} N.`,'a) Find the acceleration of the lift and man.','b) Find the force the lift exerts on the man.'],
  p:[['A','Acceleration',['Take upwards as positive. Let F be the force between the lift floor and the man.','Man: $F - ' + a1 + 'g = ' + a1 + 'a$','Lift: $' + a3 + ' - F - ' + a2 + 'g = ' + a2 + 'a$','Adding the equations:',`$$${a3} - ${b1}g = ${b1}a$$`,`$$a = (${a3} - ${b1}g)\\div${b1} = ${b6}\\text{ m s}^{-2}$$`]],
     ['B','Force on the man',['Man: F − mg = ma',`$$F = ${a1}\\times${b6} + ${a1}\\times 9.81 = ${b10}\\text{ N}$$`]]]};
}}
