{id:'logs1',name:'Logs 1',sub:'Exponential model of advert views',gen(){
  let a1=0,a2=0,a3=0;
  do{a1=R(9)+1;a2=R(9)+1;a3=R(9)+1}while(!(a1!==a2&&a1!==a3&&a2!==a3));
  const b1=a1/100+a2/1000+a3/10000,c1=`0.0${a1}${a2}${a3}`;
  do{a1=R(2)+1;a2=R(9)+1;a3=R(9)+1}while(!(a1!==a2&&a1!==a3&&a2!==a3));
  const b2=a1+a2/10+a3/100,c2=`${a1}.${a2}${a3}`;
  const d1=R(6)+14,d2=Math.floor(10**b2+0.5),d3=rd(10**b1,3),d4=rd(d2*d3**d1,4),d5=Math.floor(d4);
  return{q:['An advertising agency is monitoring the views of an online advert. The equation',
    `$$\\log_{10} V = ${c1}t + ${c2}$$`,
    'is used to model the total number of views of the advert, $V$, in the first $t$ days after the advert went live.',
    {t:'a) Show that $V = ab^t$, where $a$ and $b$ are constants to be found.',m:4},
    {t:'b) Interpret, with reference to the model, the value of $ab$.',m:1},
    {t:`c) Using the model, calculate the number of views of the advert in the first ${d1} days after the advert went live.`,m:2}],
  p:[['A','Find a and b',[
    'Reminder: $\\log_{10}100 = 2$, therefore $10^2 = 100$',
    `$$\\log_{10} V = ${c1}t + ${c2}$$`,`$$V = 10^{${c1}t + ${c2}}$$`,`$$V = 10^{${c1}t}\\times 10^{${c2}}$$`,
    `$$a = 10^{${c2}} \\text{ therefore } a = ${d2}$$`,`$$b = 10^{${c1}} \\text{ therefore } b = ${d3}$$`]],
   ['B','Interpret ab',['$V = ab^t$, so if $V = ab$, then $t = 1$.','$ab$ is the number of views of the advert 1 day after it went live.']],
   ['C',`Views after ${d1} days`,[`$$V = 10^{${c1}t + ${c2}}$$`,`$$t = ${d1}$$`,`$$V = 10^{${c1}\\times ${d1} + ${c2}} = ${rd(10**(b1*d1+b2),2)}$$`,`$$V \\approx ${Math.round(10**(b1*d1+b2))}\\text{ views}$$`,`(Using the rounded values $V = ${d2}\\times ${d3}^{${d1}}$ gives ${d4}: keep full accuracy until the end.)`]]]};
}}
