{id:'trig25',name:'Trigonometry 25',sub:'tan(A + B): exact values and an equation',gen(){
  let p,q,r,s;do{p=RI(1,5);q=RI(1,6);r=RI(1,5);s=RI(1,6)}while(!(gcd(p,q)===1&&gcd(r,s)===1&&p*r!==q*s&&!(p===r&&q===s)));
  const tA=frc(p,q),tB=frc(r,s),num=fAdd(tA,tB),den=fAdd([1,1],fMul(fMul(tA,tB),[-1,1])),res=frc(num[0]*den[1],num[1]*den[0]);
  const t1=RI(2,5),t2=frc(1-t1,1+t1),k=frc(1+t1,t1*(1-t1)),x1=Math.atan(t1)*180/Math.PI,x2=180+Math.atan(t2[0]/t2[1])*180/Math.PI;
  return{q:[`Given that $\\tan A = ${fTx(tA)}$ and $\\tan B = ${fTx(tB)}$,`,{t:'a) find the exact value of $\\tan(A + B)$.',m:2},{t:`b) Solve $\\tan(x + 45^\\circ) = ${fTx(k)}\\tan x$ for $0 < x < 180^\\circ$, giving answers to 1 decimal place.`,m:5}],
  p:[['A','tan(A + B)',['$$\\tan(A + B) = \\frac{\\tan A + \\tan B}{1 - \\tan A\\tan B}$$',`$$= \\frac{${fTx(tA)} + ${fTx(tB)}}{1 - ${fTx(tA)} \\times ${fTx(tB)}} = \\frac{${fTx(num)}}{${fTx(den)}} = ${fTx(res)}$$`]],
   ['B','Solve',['Use $\\tan 45^\\circ = 1$ and let $t = \\tan x$:',`$$\\frac{t + 1}{1 - t} = ${fTx(k)}t$$`,`$$${k[1]}(t + 1) = ${k[0]}t(1 - t)$$`,`$$${poly([[k[0],'t^2'],[k[1]-k[0],'t'],[k[1],'']])} = 0$$`,
    `$$t = ${t1}\\quad\\text{or}\\quad t = ${fTx(t2)}$$`,`$\\tan x = ${t1}$: $x = ${fmtD(x1,1)}^\\circ$`,`$\\tan x = ${fTx(t2)}$: $x = 180^\\circ - ${fmtD(180-x2,1)}^\\circ = ${fmtD(x2,1)}^\\circ$`]]]};
}}
