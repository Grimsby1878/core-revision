{id:'eq11',name:'Equations 11',sub:'Distance between points with unknown k',gen(){
  let a1,a2,a3,a4,b3,c4,d1;
  do{a1=R(8)+2;a2=R(8)+2;a3=R(8)+2;a4=R(8)+2;b3=(a3-a1)**2+(a4+a2)**2;c4=a1**2+(a4+a2)**2-b3;d1=(2*a1)**2-4*c4}
  while(!(a1!==a2&&a1!==a3&&a1!==a4&&a2!==a3&&a2!==a4&&a3!==a4&&!Number.isInteger(Math.sqrt(b3))&&c4>0&&d1>0));
  const c1=2*a1,c2=a1**2,c3=(a4+a2)**2,r=[a3,2*a1-a3].sort((x,y)=>x-y);
  return{q:[`The point $P$ has coordinates $(${a1},\\,-${a2})$.`,`The distance from $P$ to the point $R(k,\\,${a4})$ is $\\sqrt{${b3}}$.`,{t:'Find the two possible values of $k$.',m:6}],
  p:[['A','Values of k',[`$P = (${a1},\\,-${a2})$, $R = (k,\\,${a4})$`,"Using Pythagoras' theorem:",`$$(k - ${a1})^2 + (${a4} + ${a2})^2 = \\left(\\sqrt{${b3}}\\right)^2$$`,
    `$$k^2 - ${c1}k + ${c2} + ${c3} = ${b3}$$`,`$$k^2 - ${c1}k + ${c4} = 0$$`,`$$(k - ${r[0]})(k - ${r[1]}) = 0$$`,`$$k = ${r[0]},\\quad k = ${r[1]}$$`]]]};
}}
