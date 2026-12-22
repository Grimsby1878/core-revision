{id:'part5',name:'Partial Fractions 5',sub:'Three distinct linear factors',gen(){
  let a,b,c,A,B,C;do{a=RI(-4,4);b=RI(-4,4);c=RI(-4,4);A=RI(-5,5);B=RI(-5,5);C=RI(-5,5)}while(!(new Set([a,b,c]).size===3&&A&&B&&C&&A+B+C!==0));
  const n2=A+B+C,n1=-(A*(b+c)+B*(a+c)+C*(a+b)),n0=A*b*c+B*a*c+C*a*b,N=x=>n2*x*x+n1*x+n0,lx=v=>poly([[1,'x'],[-v,'']]),px=v=>v===0?'x':`(${lx(v)})`,num=poly([[n2,'x^2'],[n1,'x'],[n0,'']]);
  const cov=(v,o1,o2,K,L)=>`$x = ${v}$: $\\; ${N(v)} = ${L}(${v-o1})(${v-o2}) \\Rightarrow ${L} = ${K}$`;
  return{q:[{t:`Express $\\dfrac{${num}}{${px(a)}${px(b)}${px(c)}}$ in partial fractions.`,m:4}],
  p:[['A','Partial fractions',[`$$\\frac{${num}}{${px(a)}${px(b)}${px(c)}} \\equiv \\frac{A}{${lx(a)}} + \\frac{B}{${lx(b)}} + \\frac{C}{${lx(c)}}$$`,
    `$$${num} \\equiv A${px(b)}${px(c)} + B${px(a)}${px(c)} + C${px(a)}${px(b)}$$`,cov(a,b,c,A,'A'),cov(b,a,c,B,'B'),cov(c,a,b,C,'C'),
    `$$= ${joinT([`\\frac{${A}}{${lx(a)}}`,`\\frac{${B}}{${lx(b)}}`,`\\frac{${C}}{${lx(c)}}`]).replace(/\\frac\{-/g,'-\\frac{').replace(/\+ -\\frac/g,'- \\frac').replace(/- -\\frac/g,'+ \\frac')}$$`]]]};
}}
