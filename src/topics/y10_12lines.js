{id:'y10_gradient',subj:'y10',name:'Gradient from an equation',sub:'Rearranging ay + bx = c into y = mx + c',gen(){
  let a,b,c;do{a=R(6)+2;b=(R(9)+1)*(R(2)?1:-1);c=R(21)-10;}while(b%a===0||c===0);
  const sb=b<0?`- ${-b}x`:`+ ${b}x`,lhs=R(2)?`${a}y ${sb}`:`${b}x + ${a}y`;
  return{q:[`The straight line L has equation $${lhs} = ${c}$.`,'Find the gradient of L. (2 marks)'],
  p:[['A','Gradient',['Rearrange into the form y = mx + c:',`$$${a}y = ${c} ${b<0?'+ '+(-b):'- '+b}x$$`,`$$y = ${fr(-b,a)}x ${c*a>0?'+':'-'} ${fr(Math.abs(c),a)}$$`,`Gradient $= ${fr(-b,a)}$`]]]};
}}
