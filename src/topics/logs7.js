{id:'logs7',name:'Logs 7',sub:'Write logs in terms of p and q',gen(){
  let a1=0,a2=0,a3,a4,a5,a6,a7,a8=0.001;
  while(!(a1<a2&&Math.abs(Math.round(a8*100)-a8*100)<1e-9&&a2!==a3)){a1=R(6)+2;a2=R(6)+3;a3=a1*a1;a4=a2*a2;a5=a3*a3;a6=a1*a4;a7=a3*a2;a8=rd(a3/a4*a2,4)}
  const L=n=>`\\log_a ${n}`,h='\\tfrac{1}{2}';
  return{q:[`$$p = ${L(a3)}$$`,`$$q = ${L(a4)}$$`,'where $a$ is a constant.','Find, in terms of $p$ and/or $q:$',
    {t:`a) $${L(a5)}$`,m:1},{t:`b) $${L(a6)}$`,m:2},{t:`c) $${L(a7)} \\times ${L(a8)}$`,m:2}],
  p:[['A','Part a',[`$$${L(a5)} = ${L(a3+'^2')} = 2${L(a3)} = 2p$$`]],
   ['B','Part b',[`$$${L(a6)} = ${L(a4)} + ${L(a1)}$$`,`$$= ${L(a4)} + ${L(a3+'^{1/2}')}$$`,`$$= ${L(a4)} + ${h}${L(a3)}$$`,`$$= q + ${h}p$$`]],
   ['C','Product',[`$$${L(a7)} = ${L(a3)} + ${L(a2)} = ${L(a3)} + ${h}${L(a4)} = p + ${h}q$$`,
    `$$${L(a8)} = ${L(a3)} - ${L(a2)} = ${L(a3)} - ${h}${L(a4)} = p - ${h}q$$`,`$$(p + ${h}q)(p - ${h}q) = p^2 - \\tfrac{1}{4}q^2$$`]]]};
}}
