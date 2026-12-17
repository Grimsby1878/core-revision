{id:'int30',name:'Integration 30',sub:'Exact integrals of 1/(ax + b) and e^(ax)',gen(){
  let a,b,c,x1,x2;do{a=RI(1,4);b=RI(-3,6);c=RI(1,9);x1=RI(0,2);x2=x1+RI(1,4)}while(!(a*x1+b>0&&b!==0));
  const m=RI(1,3),Mv=RI(2,12),lin=poly([[a,'x'],[b,'']]),r=frc(a*x2+b,a*x1+b),co=frc(c,a),lnr=r[1]===1?`\\ln ${r[0]}`:`\\ln\\left(${fTx(r)}\\right)`;
  return{q:[{t:`a) Find the exact value of $\\displaystyle\\int_{${x1}}^{${x2}} \\frac{${c}}{${lin}}\\,dx$`,m:3},{t:`b) Find the exact value of $p$ such that $\\displaystyle\\int_0^{p} e^{${m===1?'':m}x}\\,dx = ${Mv}$`,m:4}],
  p:[['A','Log integral',[`$$\\int \\frac{${c}}{${lin}}\\,dx = ${co[0]===co[1]?"":fTx(co)}\\ln|${lin}| + C$$`,`$$= ${co[0]===co[1]?"":fTx(co)}\\left[\\ln(${a*x2+b}) - \\ln(${a*x1+b})\\right] = ${co[0]===co[1]?'':fTx(co)}${lnr}$$`]],
   ['B','Exponential',[`$$\\int_0^{p} e^{${m===1?'':m}x}\\,dx = \\left[${m===1?'':`\\tfrac{1}{${m}}`}e^{${m===1?'':m}x}\\right]_0^{p} = ${m===1?'':`\\tfrac{1}{${m}}`}(e^{${m===1?'':m}p} - 1)$$`,
    `$$${m===1?'':`\\tfrac{1}{${m}}`}(e^{${m===1?'':m}p} - 1) = ${Mv} \\;\\Rightarrow\\; e^{${m===1?'':m}p} = ${m*Mv+1}$$`,`$$p = ${m===1?'':`\\frac{1}{${m}}`}\\ln ${m*Mv+1}$$`]]]};
}}
