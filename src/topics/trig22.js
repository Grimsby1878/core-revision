{id:'trig22',name:'Trigonometry 22',sub:'Area of a triangle gives two angles',gen(){
  let a,b,C;do{a=RI(5,14);b=RI(5,14);C=RI(20,70)}while(!(a!==b));
  const sC=Math.sin(C*Math.PI/180),A=rd(0.5*a*b*sC,1),s=2*A/(a*b),C1=Math.asin(s)*180/Math.PI,C2=180-C1,c2=Math.sqrt(a*a+b*b-2*a*b*Math.cos(C2*Math.PI/180));
  return{q:[`Triangle PQR has PQ = ${a} cm, QR = ${b} cm and area ${A} cm².`,{t:'a) Find the two possible sizes of angle PQR, to 1 decimal place.',m:3},{t:'b) Given that angle PQR is obtuse, find the length of PR.',m:2},
    {t:'c) Find the perimeter of the triangle in this case.',m:1}],
  p:[['A','Angles',['$$\\text{Area} = \\tfrac{1}{2}ab\\sin Q$$',`$$${A} = \\tfrac{1}{2} \\times ${a} \\times ${b} \\times \\sin Q$$`,`$$\\sin Q = \\frac{${A}}{${a*b/2}} = ${fmtD(s,4)}$$`,`$$Q = ${fmtD(C1,1)}^\\circ\\quad\\text{or}\\quad Q = ${fmtD(C2,1)}^\\circ$$`]],
   ['B','Length PR',['Cosine rule with the obtuse angle:',`$$PR^2 = ${a}^2 + ${b}^2 - 2 \\times ${a} \\times ${b}\\cos ${fmtD(C2,1)}^\\circ = ${fmtD(c2*c2,2)}$$`,`$$PR = ${fmtD(c2,2)}\\text{ cm}$$`]],
   ['C','Perimeter',[`$$${a} + ${b} + ${fmtD(c2,2)} = ${fmtD(a+b+c2,2)}\\text{ cm}$$`]]]};
}}
