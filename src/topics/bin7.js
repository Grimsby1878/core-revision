{id:'bin7',name:'Binomial 7',sub:'Partial fractions, then expand and state validity',gen(){
  let a,b,c,A,B,n0,n1;do{a=RI(1,3)*(R(2)?1:-1);c=RI(1,3);b=RI(1,4)*(R(2)?1:-1);A=RI(1,5)*(R(3)?1:-1);B=RI(1,5)*(R(3)?1:-1);n0=A*c+B;n1=A*b+B*a}
  while(!(b!==a*c&&gcd(c,b)===1&&n0!==0&&n1!==0));
  const d1=poly([[1,''],[a,'x']]),d2=poly([[c,''],[b,'x']]),nm=poly([[n0,''],[n1,'x']]),cf=k=>fAdd([A*(-a)**k,1],[B*(-b)**k,c**(k+1)]);
  const e1=poly([[A,''],[-A*a,'x'],[A*a*a,'x^2']]),e2=poly([[[B,c],''],[[-B*b,c*c],'x'],[[B*b*b,c**3],'x^2']]),tot=poly([[cf(0),''],[cf(1),'x'],[cf(2),'x^2']]);
  const v1=[1,ab(a)],v2=[c,ab(b)],sm=v1[0]*v2[1]<=v2[0]*v1[1]?v1:v2,bc=poly([[1,''],[[b,c],'x']]);
  return{q:['$$f(x) = \\frac{'+nm+'}{('+d1+')('+d2+')}$$',{t:'a) Express $f(x)$ in partial fractions.',m:3},{t:'b) Hence find the series expansion of $f(x)$ in ascending powers of $x$, up to and including the term in $x^2$, giving each coefficient in its simplest form.',m:5},
    {t:'c) State, with a reason, the values of $x$ for which the expansion is valid.',m:1}],
  p:[['A','Partial fractions',[`$$\\frac{${nm}}{(${d1})(${d2})} \\equiv \\frac{A}{${d1}} + \\frac{B}{${d2}}$$`,`$$${nm} \\equiv A(${d2}) + B(${d1})$$`,
    `Let $x = ${fr(-1,a)}$: $\\; ${fTx(frc(A*(a*c-b),a))} = ${fTx(frc(a*c-b,a))}A \\Rightarrow A = ${A}$`,`Let $x = ${fr(-c,b)}$: $\\; ${fTx(frc(B*(b-a*c),b))} = ${fTx(frc(b-a*c,b))}B \\Rightarrow B = ${B}$`,
    `$$f(x) = \\frac{${A}}{${d1}} + \\frac{${B}}{${d2}}$$`.replace('+ \\frac{-','- \\frac{')]],
   ['B','Expansion',[`$$\\frac{${A}}{${d1}} = ${A}(${d1})^{-1} = ${A}(1 ${a<0?'+':'-'} ${ab(a)===1?'':ab(a)}x + ${a*a===1?'':a*a}x^2 + \\dots) = ${e1}$$`,
    `$$\\frac{${B}}{${d2}} = ${fr(B,c)}\\left(${bc}\\right)^{-1} = ${e2}$$`,'Add the two series:',`$$f(x) = ${tot} + \\dots$$`]],
   ['C','Validity',[`First expansion valid for $|x| < ${fTx(v1)}$, second for $|x| < ${fTx(v2)}$`,'Both must be valid, so take the smaller:',`$$|x| < ${fTx(sm)}$$`]]]};
}}
