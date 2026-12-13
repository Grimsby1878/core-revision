{id:'seq2',name:'Sequences 2',sub:'Arithmetic series: simultaneous equations',gen(){
  const a1=(R(5)+12)*2+1,a2=a1-1,a=R(15)+23,d=R(3)+2,b1=a1/2*(2*a+(a1-1)*d),b2=b1*2/a1,b3=gcd(gcd(2,a2),b2),b4=a+d,b5=a+2*d,b6=b4+b5,b7=a+b6,b8=b1-b7,c1=2/b3,c2=a2/b3,c3=b2/b3,d1=a+11*d;
  const v1=`${c1===1?'':c1}a + ${c2}d = ${c3}`;
  return{q:['An arithmetic series has first term $a$ and common difference $d$.',`The sum of the first ${a1} terms is ${b1}.`,{t:`a) Show that $${v1}$`,m:2},`The sum of the second and third terms is ${b6}.`,
    {t:'b) Find the value of $u_{12}$.',m:4},{t:`c) Find the value of $\\displaystyle\\sum_{n=4}^{${a1}} u_n$`,m:2}],
  p:[['A','Show that',[`$$\\tfrac{1}{2} \\times ${a1}(2a + ${a2}d) = ${b1}$$`,`$$2a + ${a2}d = ${b2}$$`,...(b3>1?[`$$${v1}$$`]:[])]],
   ['B','Twelfth term',['Second term $= a + d$, third term $= a + 2d$',`$$a + d + a + 2d = ${b6}$$`,`$$2a + 3d = ${b6}$$`,'Solving simultaneously:',`$$2a + 3d = ${b6}$$`,`$$${v1}$$`,`$$a = ${a},\\quad d = ${d}$$`,
    'The twelfth term $= a + 11d$',`$$u_{12} = ${a} + 11 \\times ${d} = ${d1}$$`]],
   ['C','Sum of terms 4 onwards',[`Sum of first ${a1} terms $= ${b1}$ (from the question)`,`Sum of first three terms $= ${a} + ${b6} = ${b7}$`,`Sum of terms 4 to ${a1} $= ${b1} - ${b7} = ${b8}$`]]]};
}}
