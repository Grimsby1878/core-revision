{id:'part6',name:'Partial Fractions 6',sub:'Non-unit coefficient: partial fractions and integrate',gen(){
  let m,n,r,A,B;do{m=RI(2,3);n=RI(-5,5);r=RI(-5,5);A=RI(-6,6);B=RI(-4,4)}while(!(n!==0&&r!==0&&gcd(m,n)===1&&m*r!==n&&A&&B&&A+B*m!==0));
  const p=A+B*m,q=A*r+B*n,mx=poly([[m,'x'],[n,'']]),xr=poly([[1,'x'],[r,'']]),num=poly([[p,'x'],[q,'']]),Am=frc(A,m);
  return{q:[`$$f(x) = \\frac{${num}}{(${mx})(${xr})}$$`,{t:'a) Express $f(x)$ in partial fractions.',m:3},{t:'b) Hence find $\\displaystyle\\int f(x)\\,dx$.',m:3}],
  p:[['A','Partial fractions',[`$$${num} \\equiv A(${xr}) + B(${mx})$$`,`$x = ${-r}$: $\\; ${-p*r+q} = ${n-m*r}B \\Rightarrow B = ${B}$`,`$x = ${fr(-n,m)}$: $\\; ${fTx(frc(-p*n+q*m,m))} = ${fTx(frc(r*m-n,m))}A \\Rightarrow A = ${A}$`,
    `$$f(x) = \\frac{${A}}{${mx}} + \\frac{${B}}{${xr}}$$`.replace('+ \\frac{-','- \\frac{')]],
   ['B','Integrate',[`$\\int \\frac{1}{${mx}}\\,dx = \\frac{1}{${m}}\\ln|${mx}|$ (divide by the coefficient of $x$)`,`$$\\int f(x)\\,dx = ${poly([[Am,`\\ln|${mx}|`],[B,`\\ln|${xr}|`]])} + c$$`]]]};
}}
