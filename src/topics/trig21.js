{id:'trig21',name:'Trigonometry 21',sub:'Sine rule: the ambiguous case',gen(){
  let al,c,a,sC;do{al=RI(25,55);c=RI(8,16);a=RI(4,15);sC=c*Math.sin(al*Math.PI/180)/a}while(!(a<c&&sC<0.97&&sC>0.3));
  const C1=Math.asin(sC)*180/Math.PI,C2=180-C1,B1=180-al-C1,B2=180-al-C2,b1=a*Math.sin(B1*Math.PI/180)/Math.sin(al*Math.PI/180),b2=a*Math.sin(B2*Math.PI/180)/Math.sin(al*Math.PI/180);
  return{q:[`In triangle ABC, AB = ${c} cm, BC = ${a} cm and angle BAC = ${al}°.`,{t:'a) Find the two possible sizes of angle ACB, to 1 decimal place.',m:3},{t:'b) Given that angle ACB is obtuse, find the length of AC.',m:3},{t:'c) Explain why there are two possible triangles.',m:1}],
  p:[['A','Two angles',['Sine rule:',`$$\\frac{\\sin C}{${c}} = \\frac{\\sin ${al}^\\circ}{${a}}$$`,`$$\\sin C = \\frac{${c}\\sin ${al}^\\circ}{${a}} = ${fmtD(sC,4)}$$`,`$$C = ${fmtD(C1,1)}^\\circ\\quad\\text{or}\\quad C = 180^\\circ - ${fmtD(C1,1)}^\\circ = ${fmtD(C2,1)}^\\circ$$`]],
   ['B','AC when C is obtuse',[`$$B = 180^\\circ - ${al}^\\circ - ${fmtD(C2,1)}^\\circ = ${fmtD(B2,1)}^\\circ$$`,`$$\\frac{AC}{\\sin B} = \\frac{${a}}{\\sin ${al}^\\circ}$$`,`$$AC = \\frac{${a}\\sin ${fmtD(B2,1)}^\\circ}{\\sin ${al}^\\circ} = ${fmtD(b2,2)}\\text{ cm}$$`,`(With the acute angle, AC would be ${fmtD(b1,2)} cm.)`]],
   ['C','Why two triangles',[`BC (${a} cm) is shorter than AB (${c} cm), so with the angle at A fixed, the side BC can swing to meet the line AC at two different points.`,'Both values of C give angle sums under 180°.']]]};
}}
