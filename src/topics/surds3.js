{id:'surds3',name:'Surds 3',sub:'Rationalise (a + √n)/(c − √n)',gen(){
  let n,a,c;do{n=[2,3,5,6,7,10,11][R(7)];a=RI(-6,6);c=RI(1,5)}while(!(a!==0&&c*c!==n&&a!==-c));
  const s=`\\sqrt{${n}}`,D=c*c-n,p=frc(a*c+n,D),q=frc(a+c,D),top=poly([[a,''],[1,s]]),bot=poly([[c,''],[-1,s]]),cj=poly([[c,''],[1,s]]);
  return{q:[{t:`Write $\\dfrac{${top}}{${bot}}$ in the form $p + q\\sqrt{${n}}$, where $p$ and $q$ are rational numbers.`,m:4}],
  p:[['A','Rationalise',[`Multiply top and bottom by the conjugate $${cj}$:`,`$$\\frac{(${top})(${cj})}{(${bot})(${cj})}$$`,
    `Top: $${joinT([`${a*c}`,poly([[a,s]]),poly([[c,s]]),`${n}`])} = ${poly([[a*c+n,''],[a+c,s]])}$`,
    `Bottom: $${c}^2 - (${s})^2 = ${c*c} - ${n} = ${D}$`,`$$\\frac{${poly([[a*c+n,''],[a+c,s]])}}{${D}} = ${poly([[p,''],[q,s]])}$$`,`$p = ${fTx(p)}$, $q = ${fTx(q)}$`]]]};
}}
