{id:'circ7',name:'Circles 7',sub:'Complete the square; when is it a circle?',gen(){
  let h,k,r2;do{h=RI(-6,6);k=RI(-6,6);r2=RI(2,40)}while(!(h&&k&&h*h+k*k-r2!==0));
  const p=-2*h,q=-2*k,c=h*h+k*k-r2,eq=poly([[1,'x^2'],[1,'y^2'],[p,'x'],[q,'y'],[c,'']]),xh=poly([[1,'x'],[-h,'']]),yk=poly([[1,'y'],[-k,'']]);
  return{q:['The circle C has equation',`$$${eq} = 0$$`,{t:'a) Find the centre and the exact radius of C.',m:3},
    `The equation $${poly([[1,'x^2'],[1,'y^2'],[p,'x'],[q,'y']])} + m = 0$ represents a circle for some values of the constant $m$.`,{t:'b) Find the range of possible values of $m$.',m:2},
    {t:'c) Find the value of $m$ for which the circle touches the $x$-axis.',m:2}],
  p:[['A','Complete the square',[`$$(${xh})^2 - ${h*h} + (${yk})^2 - ${k*k} ${c<0?'-':'+'} ${ab(c)} = 0$$`,`$$(${xh})^2 + (${yk})^2 = ${r2}$$`,`Centre $(${h}, ${k})$, radius $${surdTx(r2)}$`]],
   ['B','Range of m',[`$$(${xh})^2 + (${yk})^2 = ${h*h+k*k} - m$$`,'The right-hand side is $r^2$, which must be positive:',`$$${h*h+k*k} - m > 0 \\;\\Rightarrow\\; m < ${h*h+k*k}$$`]],
   ['C','Touches the x-axis',[`The centre is $(${h}, ${k})$, so touching the $x$-axis means $r = ${ab(k)}$.`,`$$${h*h+k*k} - m = ${k*k} \\;\\Rightarrow\\; m = ${h*h}$$`]]]};
}}
