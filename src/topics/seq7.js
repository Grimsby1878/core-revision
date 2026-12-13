{id:'seq7',name:'Sequences 7',sub:'Geometric sequence with k: which value converges?',gen(){
  let a1,a2,a3,k,r,a4,b1,b2,b3,c1,c2,c3,c4,c5,c6,c7,c8,c9,k2,r2;
  for(;;){a3=R(5)+2;a2=R(5)+4;a1=R(5)+6;k=R(5)+3;r=(R(8)+1)/10;a4=R(200)+100;
    const t2=a4*r,t3=t2*r;if(!(a1!==a2&&a1!==a3&&a2!==a3&&Number.isInteger(+t2.toFixed(9))&&Number.isInteger(+t3.toFixed(9))))continue;
    b1=a4-a3*k;b2=Math.round(t2)-a2*k;b3=Math.round(t3)-a1*k;if(!(b1>0&&b2>0&&b3>0))continue;
    c1=a2*a2;c2=2*a2*b2;c3=b2*b2;c4=a1*a3;c5=b1*a1+b3*a3;c6=b1*b3;c7=c1-c4;c8=c2-c5;c9=c3-c6;if(!(c7>0&&c8&&c9))continue;
    k2=[c9,c7*k];const den=a3*c9+b1*c7*k;if(!den)continue;r2=[a2*c9+b2*c7*k,den];if(ab(r2[0])>=ab(r2[1])&&r2[0]!==r2[1])break}
  const K2=fr(k2[0],k2[1]),u=v=>[a3*v+b1,a2*v+b2,a1*v+b3],T=u(k),R2=fr(r2[0],r2[1]),Sinf=rd(a4/(1-r),4);
  return{q:['The first three terms of a geometric sequence are',`$$${a3}k + ${b1},\\ ${a2}k + ${b2},\\ ${a1}k + ${b3}$$`,'where $k$ is a constant.','a) Show that $k$ satisfies the equation',{t:`$$${poly([[c7,'k^2'],[c8,'k'],[c9,'']])} = 0$$`,m:2},
    'Given that the sequence converges,',{t:'b) find the value of $k$, giving a reason for your answer,',m:3},{t:'c) find the value of $S_\\infty$.',m:2}],
  p:[['A','Show that',[`$$\\frac{${a2}k + ${b2}}{${a3}k + ${b1}} = \\frac{${a1}k + ${b3}}{${a2}k + ${b2}}$$`,`$$(${a2}k + ${b2})^2 = (${a1}k + ${b3})(${a3}k + ${b1})$$`,
    `$$${c1}k^2 + ${c2}k + ${c3} = ${c4}k^2 + ${c5}k + ${c6}$$`,`$$${poly([[c7,'k^2'],[c8,'k'],[c9,'']])} = 0$$`]],
   ['B','Value of k',[`$$k = ${k},\\quad k = ${K2}$$`,`When $k = ${k}$, the sequence is ${T.join(', ')}, and $r = ${r}$`,`When $k = ${K2}$, $r = ${R2}$`,`$k = ${k}$, as $|r| < 1$ for the sequence to converge`]],
   ['C','Sum to infinity',['$$S_\\infty = \\frac{a}{1 - r}$$',`$$S_\\infty = \\frac{${a4}}{1 - ${r}} = ${Sinf}$$`]]]};
}}
