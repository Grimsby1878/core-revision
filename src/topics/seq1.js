{id:'seq1',name:'Sequences 1',sub:'Geometric series from its sum to infinity',gen(){
  const a=(R(5)+7)*100,a2=(R(3)+7)/10,r=rd((R(5)+4)/100+a2,2),s=rd(a/(1-r),2),s1=rd(1-r,2),b1=rd(a*r**4,3),b5=rd(a*(1-r**12)/(1-r),4);
  return{q:[`A geometric series with common ratio $r = ${r}$ has sum to infinity of ${s}.`,{t:'a) Find the first term.',m:2},{t:'b) Find the fifth term.',m:2},{t:'c) Find the sum of the first twelve terms.',m:2}],
  p:[['A','First term',[`$$\\frac{a}{1 - ${r}} = ${s}$$`,`$$\\frac{a}{${s1}} = ${s}$$`,`$$a = ${s} \\times ${s1} = ${a}$$`]],
   ['B','Fifth term',['Fifth term $= ar^4$',`$$= ${a} \\times ${r}^4 = ${b1}$$`]],
   ['C','Sum of 12 terms',[`$$S_{12} = \\frac{${a}(1 - ${r}^{12})}{1 - ${r}}$$`,`$$S_{12} = ${b5}$$`]]]};
}}
