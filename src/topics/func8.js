{id:'func8',name:'Functions 8',sub:'Modulus equations',gen(){
  let a,b,c,d,s1,s2,v1,v2;do{a=RI(2,6);b=RI(-9,9);c=RI(-4,4);d=RI(-9,12);
    s1=frc(d-b,a-c);s2=frc(-(b+d),a+c);v1=fAdd(fMul([c,1],s1),[d,1]);v2=fAdd(fMul([c,1],s2),[d,1])}while(!(b!==0&&c!==0&&ab(c)!==a&&(v1[0]>=0||v2[0]>=0)&&(s1[0]*s2[1]!==s2[0]*s1[1])));
  let e,g;do{e=RI(-5,5);g=RI(-9,9)}while(!(e!==0&&ab(e)!==a&&g!==b));
  const L=poly([[a,'x'],[b,'']]),Rt=poly([[c,'x'],[d,'']]),E=poly([[e,'x'],[g,'']]),ok=[v1[0]>=0,v2[0]>=0],sol=[s1,s2].filter((_,i)=>ok[i]).map(fTx);
  const chk=(s,v,o)=>`When $x = ${fTx(s)}$: $${Rt} = ${fTx(v)}$${o?' ✓ valid':', which is negative, so reject'}`;
  const t1=frc(g-b,a-e),t2=frc(-(b+g),a+e);
  return{q:[{t:`a) Solve $|${L}| = ${Rt}$`,m:4},{t:`b) Solve $|${L}| = |${E}|$`,m:3}],
  p:[['A','|ax + b| = cx + d',['Case 1: the inside is positive',`$$${L} = ${Rt} ${(a-c)===1?'':`\\;\\Rightarrow\\; ${poly([[a-c,'x']])} = ${d-b}`} \\;\\Rightarrow\\; x = ${fTx(s1)}$$`,
    'Case 2: the inside is negative',`$$-(${L}) = ${Rt} ${(-(a+c))===1?'':`\\;\\Rightarrow\\; ${poly([[-(a+c),'x']])} = ${b+d}`} \\;\\Rightarrow\\; x = ${fTx(s2)}$$`,'Check: a modulus is never negative, so the right-hand side must be $\\ge 0$',
    chk(s1,v1,ok[0]),chk(s2,v2,ok[1]),sol.length===2?`$$x = ${sol[0]}\\quad\\text{or}\\quad x = ${sol[1]}$$`:`$$x = ${sol[0]}$$`]],
   ['B','|ax + b| = |ex + g|',['Either the insides are equal, or one is the negative of the other.',`$$${L} = ${E} ${(a-e)===1?'':`\\;\\Rightarrow\\; ${poly([[a-e,'x']])} = ${g-b}`} \\;\\Rightarrow\\; x = ${fTx(t1)}$$`,
    `$$${L} = -(${E}) ${(a+e)===1?'':`\\;\\Rightarrow\\; ${poly([[a+e,'x']])} = ${-(b+g)}`} \\;\\Rightarrow\\; x = ${fTx(t2)}$$`,'Both sides are moduli, so both solutions are valid.',`$$x = ${fTx(t1)}\\quad\\text{or}\\quad x = ${fTx(t2)}$$`]]]};
}}
