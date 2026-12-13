{id:'func1',name:'Functions 1',sub:'Modulus inequality',gen(){
  let a1,a2=0,a3=0;while(!(a3>a2)){a1=R(4)+3;a2=R(7)+8;a3=R(17)+8}
  const b1=a1+1,b2=a3-a2,c1=a1-1,c2=a3+a2,x1=b2/b1,x2=-c2/c1,lo=Math.min(x2,-a2/a1)-2,hi=Math.max(x1,2)+2;
  const Y1=Math.max(a3-lo,ab(a1*lo+a2))*1.05,fig=graph({x:[lo,hi],y:[-3,Y1],fns:[x=>ab(a1*x+a2),x=>a3-x],txt:[[lo+1,ab(a1*(lo+1)+a2),`y = |${a1}x + ${a2}|`,'start'],[hi-0.3,a3-hi+0.3-Y1*0.1,`y = ${a3} − x`,'end']]});
  return{q:['Solve the inequality',{t:`$$|${a1}x + ${a2}| < ${a3} - x$$`,m:4}],
  p:[['A','Solution',[{html:fig},'To find the key points:',`$$(${a1}x + ${a2}) = ${a3} - x \\Rightarrow ${b1}x = ${b2} \\Rightarrow x = ${fr(b2,b1)}$$`,
    `$$-(${a1}x + ${a2}) = ${a3} - x \\Rightarrow ${c1===1?'':c1}x = -${c2} \\Rightarrow x = ${fr(-c2,c1)}$$`,'The modulus graph is below the line between these points:',`$$${fr(-c2,c1)} < x < ${fr(b2,b1)}$$`]]]};
}}
