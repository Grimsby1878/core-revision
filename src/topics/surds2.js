{id:'surds2',name:'Surds 2',sub:'Simplify and expand surds',gen(){
  const n=[2,3,5,6,7][R(5)];let k1,k2,k3;do{k1=RI(2,6);k2=RI(2,6);k3=RI(2,7)}while(!(k1!==k2&&k3!==k1&&k3!==k2&&k1+k2-k3!==0));
  let a,b,c,d;do{a=RI(1,7);b=RI(1,5)*(R(2)?1:-1);c=RI(1,7);d=RI(1,5)}while(!(b*c-a*d!==0));
  let e,f;do{e=RI(1,6);f=RI(1,4)*(R(2)?1:-1)}while(!(e!==0));
  const s=`\\sqrt{${n}}`,S=(p,q)=>poly([[p,''],[q,s]]),tot=k1+k2-k3;
  return{q:['Simplify, writing each answer in the form $a + b\\sqrt{'+n+'}$ or $k\\sqrt{'+n+'}$ where $a$, $b$ and $k$ are integers.',
    {t:`a) $\\sqrt{${k1*k1*n}} + \\sqrt{${k2*k2*n}} - \\sqrt{${k3*k3*n}}$`,m:2},{t:`b) $(${S(a,b)})(${S(c,-d)})$`,m:2},{t:`c) $(${S(e,f)})^2$`,m:2}],
  p:[['A','Simplify',['Take out square factors:',`$$\\sqrt{${k1*k1*n}} = \\sqrt{${k1*k1}}\\sqrt{${n}} = ${k1}${s}$$`,`$$\\sqrt{${k2*k2*n}} = ${k2}${s},\\quad \\sqrt{${k3*k3*n}} = ${k3}${s}$$`,
    `$$${k1}${s} + ${k2}${s} - ${k3}${s} = ${poly([[tot,s]])}$$`]],
   ['B','Expand',[`$$(${S(a,b)})(${S(c,-d)}) = ${joinT([`${a*c}`,poly([[-a*d,s]]),poly([[b*c,s]]),`${-b*d}(${n})`])}$$`,
    `$$= ${S(a*c-b*d*n,b*c-a*d)}$$`]],
   ['C','Square',[`$$(${S(e,f)})^2 = ${e}^2 + 2(${e})(${poly([[f,s]])}) + (${poly([[f,s]])})^2$$`,`$$= ${joinT([`${e*e}`,poly([[2*e*f,s]]),`${f*f*n}`])}$$`,`$$= ${S(e*e+f*f*n,2*e*f)}$$`]]]};
}}
