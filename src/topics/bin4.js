{id:'bin4',name:'Binomial 4',sub:'Binomial expansion for negative and fractional n',gen(){
  const typ=RI(0,4),[nN,nd]=[[-1,1],[-2,1],[-3,1],[1,2],[-1,2]][typ],vV=nd===2?[1,4,9]:[1,2,3];let c,d;
  do{c=vV[R(3)];d=RI(-5,5)}while(!(d!==0&&!(c===1&&ab(d)===1)&&gcd(c,d)===1));
  const red=(n,dd)=>{const g=gcd(n,dd);n/=g;dd/=g;if(dd<0){n=-n;dd=-dd}return[n,dd]};
  let preN,preD;if(nd===1){preN=1;preD=c**ab(nN)}else{const s=Math.sqrt(c);if(nN===1){preN=s;preD=1}else{preN=1;preD=s}}
  const gN=[1],gD=[1];for(let k=1;k<=3;k++){[gN[k],gD[k]]=red(gN[k-1]*(nN-(k-1)*nd),gD[k-1]*nd*k)}
  const h=[],a=[];for(let k=0;k<=3;k++){h[k]=red(gN[k]*d**k,gD[k]*c**k);a[k]=red(h[k][0]*preN,h[k][1]*preD)}
  let pp,qv,cN;do{pp=RI(1,5);qv=RI(-5,5);cN=pp*a[3][0]*a[2][1]+qv*a[2][0]*a[3][1]}while(!(qv!==0&&cN!==0));const cD=a[3][1]*a[2][1];
  const nS=nd===1?`${nN}`:nN===1?'\\frac{1}{2}':'-\\frac{1}{2}',base=`(${poly([[c,''],[d,'x']])})^{${nS}}`,yS=c===1?`${d}x`:`\\left(${fr(d,c)}\\right)x`,yP=c===1?`${d}x`:`${fr(d,c)}x`;
  const ser=(arr,v)=>poly(arr.map((q,k)=>[q,k===0?'':k===1?v:`${v}^${k}`])),e1=ser(gN.map((n,k)=>[n,gD[k]]),'y'),e2=ser(h,'x'),e3=ser(a,'x'),pre=fr(preN,preD);
  const preS=nd===1?`${c}^{${nS}}`:nN===1?`\\sqrt{${c}}`:`${c}^{${nS}}`,lin=poly([[pp,''],[qv,'x']]),term=(q,v)=>poly([[q,v]]);
  return{q:['a) Find the first four terms, in ascending powers of $x$, of the binomial expansion of',`$$${base}$$`,{t:'giving each coefficient in its simplest form.',m:5},
    {t:'b) State the range of values of $x$ for which the expansion is valid.',m:1},'c) Hence find the coefficient of $x^3$ in the expansion of',{t:`$$(${lin})${base}$$`,m:3}],
  p:[['A','Expansion',[...(c!==1?[`Take out a factor of ${c}:`,`$$${base} = ${preS}\\left(1 + ${yP}\\right)^{${nS}}$$`,`$$${preS} = ${pre}$$`]:[]),
    '$$(1 + y)^n = 1 + ny + \\frac{n(n-1)}{2!}y^2 + \\frac{n(n-1)(n-2)}{3!}y^3 + \\dots$$',`$n = ${nS}$, $y = ${yS}$`,`$$= ${e1}$$`,`Replace $y$ with $${yS}$:`,`$$= ${e2}$$`,
    ...(c!==1?[`Multiply by $${pre}$:`]:[]),`$$${base} = ${e3} + \\dots$$`]],
   ['B','Validity',[`Valid when $\\left|${yP}\\right| < 1$`,`$$|x| < ${fr(c,ab(d))}$$`,`$$-${fr(c,ab(d))} < x < ${fr(c,ab(d))}$$`]],
   ['C','Coefficient of x³',[`$$(${lin})(${e3} + \\dots)$$`,'$x^3$ terms come from:',`$$${pp} \\times ${term(a[3],'x^3')}\\quad\\text{and}\\quad ${term(qv,'x')} \\times ${term(a[2],'x^2')}$$`,
    `$$\\text{Coefficient} = ${pp} \\times ${fr(...a[3])} + ${neg(qv)} \\times ${fr(...a[2]).replace(/^-(.*)$/,'($&)')}$$`,`$$\\text{Coefficient} = ${fr(cN,cD)}$$`]]]};
}}
