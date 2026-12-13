{id:'int23',name:'Integration 23',sub:'Partial fractions, then integrate to ln k',gen(){
  let p,pq,al,be,L,u,v,nN,dD;
  for(;;){p=RI(1,6);pq=RI(1,6);al=RI(-3,3);be=RI(-3,3);L=RI(1,4);u=al+be;v=al*pq+be*p;
    if(!(p<pq&&al&&be&&u&&v))continue;nN=1;dD=1;
    if(al>0){nN*=(L+p)**al;dD*=p**al}else{nN*=p**-al;dD*=(L+p)**-al}
    if(be>0){nN*=(L+pq)**be;dD*=pq**be}else{nN*=pq**-be;dD*=(L+pq)**-be}
    const g=gcd(nN,dD);nN/=g;dD/=g;if(nN!==dD&&nN<1e5&&dD<1e5)break}
  const N=poly([[u,'x'],[v,'']]),pf=(a,k,s)=>`${a<0?'-':s?'+':''} \\frac{${ab(a)}}{x + ${k}}`,PF=`${pf(al,p,0)} ${pf(be,pq,1)}`;
  const lnT=(a,arg,s)=>`${a<0?'-':s?'+':''} ${ab(a)===1?'':ab(a)}\\ln ${arg}`,INT=`${lnT(al,`|x + ${p}|`,0)} ${lnT(be,`|x + ${pq}|`,1)}`;
  const pw=n=>n===1?'':`^{${n}}`,f1=fr(L+p,p),f2=fr(L+pq,pq),K=fr(nN,dD);
  return{q:[`$$f(x) = \\frac{${N}}{(x + ${p})(x + ${pq})},\\quad x > 0$$`,{t:'a) Express $f(x)$ in partial fractions.',m:3},{t:'b) Hence find $\\displaystyle\\int f(x)\\,dx$',m:2},
    'c) Find the exact value of',`$$\\int_0^{${L}} f(x)\\,dx$$`,{t:'giving your answer in the form $\\ln k$, where $k$ is a rational number.',m:4}],
  p:[['A','Partial fractions',[`$$${N} \\equiv A(x + ${pq}) + B(x + ${p})$$`,`Let $x = -${p}$: $${-u*p+v} = ${pq-p}A$, so $A = ${al}$`,`Let $x = -${pq}$: $${-u*pq+v} = ${p-pq}B$, so $B = ${be}$`,`$$f(x) = ${PF}$$`]],
   ['B','Integral',[`$$\\int \\left(${PF}\\right)dx = ${INT} + c$$`]],
   ['C','Exact value',[`$$\\Big[${INT}\\Big]_0^{${L}}$$`,`$$= \\left(${lnT(al,L+p,0)} ${lnT(be,L+pq,1)}\\right) - \\left(${lnT(al,p,0)} ${lnT(be,pq,1)}\\right)$$`,
    `$$= ${lnT(al,`\\left(${f1}\\right)`,0)} ${lnT(be,`\\left(${f2}\\right)`,1)}$$`,`$$= \\ln\\left[\\left(${f1}\\right)${al<0?`^{${al}}`:pw(al)} \\times \\left(${f2}\\right)${be<0?`^{${be}}`:pw(be)}\\right] = \\ln\\left(${K}\\right)$$`,`$$k = ${K}$$`]]]};
}}
