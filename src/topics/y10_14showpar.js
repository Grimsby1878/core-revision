{id:'y10_showpar',subj:'y10',name:'Showing lines are parallel',sub:'Rearrange both equations and compare gradients',gen(){
  const m=(R(5)+1)*(R(3)?1:-1),c=(R(9)+1)*(R(2)?1:-1),k=R(3)+2,d=(R(9)+1)*(R(2)?1:-1);
  const t=(v,x)=>v===0?'':(v>0?' + ':' - ')+(Math.abs(v)===1&&x?'':Math.abs(v))+x;
  const eq1=`y = ${m===1?'':m===-1?'-':m}x${t(c,'')}`;
  const eq2=`${k}y${t(-k*m,'x')}${t(d,'')} = 0`;
  return{q:[`The equation of the line L₁ is $${eq1}$.`,`The equation of the line L₂ is $${eq2}$.`,'Show that these two lines are parallel. (2 marks)'],
  p:[['A','Compare gradients',[`L₁ is already in the form y = mx + c, so its gradient is ${m}.`,'Rearrange L₂:',`$$${k}y = ${k*m}x${t(-d,'')}$$`,`$$y = ${m}x${-d%k===0?t(-d/k,''):(-d<0?' - ':' + ')+fr(Math.abs(d),k)}$$`,`L₂ has gradient ${m}. Both lines have gradient ${m}, so they are parallel.`]]]};
}}
