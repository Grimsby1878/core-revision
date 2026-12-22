{id:'indices3',name:'Indices 3',sub:'Fractional powers and splitting a fraction',gen(){
  const [pp,rt,dn]=[[8,2,3],[27,3,3],[64,4,3],[16,2,4],[81,3,4],[4,2,2],[9,3,2],[25,5,2],[32,2,5]][R(9)],nu=dn===2?[1,3][R(2)]:dn===4?[1,3][R(2)]:RI(1,dn-1),sg=R(2)?1:-1,e=dn*RI(1,3);
  const pw=frc(sg*nu,dn),cN=rt**nu,co=sg>0?`${cN}`:`\\frac{1}{${cN}}`,xe=e*sg*nu/dn,ans=sg>0?`${cN}${xpow(xe)}`:`\\frac{1}{${cN}${xpow(-xe)}}`;
  const ms=[[2,1],[3,1],[5,2]],hs=[[1,2],[3,2]],rs=[[1,2],[1,1],[2,1]];let a,b,c,m,h,r;do{a=RI(1,9);b=RI(1,9)*(R(2)?1:-1);c=RI(2,5);m=ms[R(3)];h=hs[R(2)];r=rs[R(3)]}while(!(m[0]*h[1]!==h[0]*m[1]));
  const top=joinT([`${a===1?'':a}${xpow(...m)}`,`${b===1?'':b===-1?'-':b}${xpow(...h)}`]),bot=`${c}${xpow(...r)}`.replace('x^{\\frac{1}{2}}','\\sqrt{x}'),
    e1=fAdd(frc(...m),frc(-r[0],r[1])),e2=fAdd(frc(...h),frc(-r[0],r[1])),res=poly([[frc(a,c),xpow(...e1)||''],[frc(b,c),xpow(...e2)||'']]);
  return{q:[{t:`a) Simplify $\\left(${pp}x^{${e}}\\right)^{${fTx(pw)}}$`,m:2},{t:`b) Write $\\dfrac{${top}}{${bot}}$ in the form $Ax^p + Bx^q$, where $A$, $B$, $p$ and $q$ are constants.`,m:3}],
  p:[['A','Power of a product',['Apply the power to both parts:',`$$${pp}^{${fTx(pw)}} = ${sg<0?`\\frac{1}{${pp}^{${fr(nu,dn)}}}`:''}${sg<0?' = ':''}${sg<0?`\\frac{1}{(\\sqrt[${dn===2?'':dn}]{${pp}})^{${nu}}}`:`(\\sqrt[${dn===2?'':dn}]{${pp}})^{${nu}}`} = ${co}$$`.replace('\\sqrt[]','\\sqrt'),
    `$$\\left(x^{${e}}\\right)^{${fTx(pw)}} = x^{${e} \\times ${fTx(pw)}} = ${xpow(xe)||'1'}$$`,`$$\\left(${pp}x^{${e}}\\right)^{${fTx(pw)}} = ${ans}$$`]],
   ['B','Split the fraction',[`$$\\frac{${top}}{${bot}} = \\frac{${a}${xpow(...m)}}{${bot}} ${b<0?'-':'+'} \\frac{${ab(b)}${xpow(...h)}}{${bot}}$$`,r[1]===2?`Write $${bot}$ as $${c}${xpow(...r)}$ and subtract powers:`:'Divide the numbers and subtract the powers:',
    `$$= ${res}$$`]]]};
}}
