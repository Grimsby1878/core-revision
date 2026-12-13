{id:'par3',name:'Parametric Equations 3',sub:'Area under a parametric curve',gen(){
  const pA=RI(1,4),qA=RI(1,4),mA=RI(2,5),kk=2*pA*qA,ci=a=>a===1?'':a,xS=`${ci(pA)}t^2`,yS=`${ci(qA)}t(${mA} - t)`,X=pA*mA*mA;
  const fig=(()=>{const pts=[];for(let i=0;i<=60;i++){const t=mA*i/60;pts.push([pA*t*t,qA*t*(mA-t)])}const Ym=qA*mA*mA/4,segs=[];for(let i=0;i<60;i++)segs.push([...pts[i],...pts[i+1]]);
    return geo({x:[-X*0.08,X*1.1],y:[-Ym*0.25,Ym*1.3],segs:segs,pts:[[X,0,`(${X}, 0)`,0,16,'middle']],txt:[[X*0.55,Ym*0.4,'R']]})})();
  return{q:['The curve $C$ has parametric equations',`$$x = ${xS},\\quad y = ${yS},\\quad t \\ge 0$$`,{html:fig},'The finite region $R$ is bounded by $C$ and the $x$-axis.',
    {t:'a) Find the coordinates of the points where $C$ meets the $x$-axis.',m:3},'b) Show that the area of $R$ is given by',`$$\\int_0^{${mA}} K(${mA}t^2 - t^3)\\,dt$$`,{t:'where $K$ is a constant to be found.',m:4},{t:'c) Hence find the exact area of $R$.',m:3}],
  p:[['A','Meets the x-axis',['$C$ meets the $x$-axis when $y = 0$',`$$${yS} = 0$$`,`$t = 0$ or $t = ${mA}$`,'$t = 0$: $x = 0$',`$t = ${mA}$: $x = ${pA===1?'':pA+' \\times '}${mA}^2 = ${X}$`,`$$(0, 0)\\ \\text{and}\\ (${X}, 0)$$`]],
   ['B','Show that',['$$\\text{Area} = \\int y\\frac{dx}{dt}\\,dt$$',`$$\\frac{dx}{dt} = ${2*pA}t$$`,`$$y\\frac{dx}{dt} = ${yS} \\times ${2*pA}t = ${kk}t^2(${mA} - t) = ${kk}(${mA}t^2 - t^3)$$`,`$x$ goes from 0 to ${X} as $t$ goes from 0 to ${mA}`,
    `$$\\text{Area} = \\int_0^{${mA}} ${kk}(${mA}t^2 - t^3)\\,dt,\\quad K = ${kk}$$`]],
   ['C','Exact area',[`$$${kk}\\left[${fr(mA,3)}t^3 - \\tfrac{1}{4}t^4\\right]_0^{${mA}}$$`,`$$= ${kk}\\left(${fr(mA**4,3)} - ${fr(mA**4,4)}\\right) - 0$$`,`$$= ${kk} \\times ${fr(mA**4,12)}$$`,`$$\\text{Area} = ${fr(pA*qA*mA**4,6)}$$`]]]};
}}
