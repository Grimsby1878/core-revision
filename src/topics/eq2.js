{id:'eq2',name:'Equations 2',sub:'Linear model for car emissions',gen(){
  const a1=R(20)+180,a2=R(20)+150,a3=R(5)+4,a5=R(7)+17,a4=1997+a3,a6=1997+a5,a9=1-(R(10)+10)/100;
  const b1=a1-a2,b3=gcd(b1,a3),b4=b1/b3,b5=a3/b3,valid=R(5)===0;
  const a8=Math.floor((valid?a1-(b4/b5)*a5:a1-(b4/b5)*a5*a9)+0.5),a10=rd(a1-(b4/b5)*a5,2);
  const g=b5===1?`${b4}`:`\\frac{${b4}}{${b5}}`;
  return{q:[`In 1997, the average CO₂ emissions of new cars in the UK was ${a1} g/km.`,
    `In ${a4}, the average CO₂ emissions of new cars in the UK had fallen to ${a2} g/km.`,
    'Given that $A$ g/km is the average CO₂ emissions of new cars in the UK $n$ years after 1997, and using a linear model,',
    {t:'a) form an equation linking $A$ with $n$.',m:3},
    `In ${a6}, the average CO₂ emissions of new cars in the UK was ${a8} g/km.`,
    {t:'b) Comment on the suitability of your model in light of this information.',m:3}],
  p:[['A','Linear model',['Linear model: $A = a + bn$, where $a$ is the initial value and $b$ is the rate of change per year.',
    `$$\\text{Gradient} = \\frac{\\text{change in CO}_2}{\\text{years}} = \\frac{${a2} - ${a1}}{${a4} - 1997} = -${g}$$`,`$$A = ${a1} - ${g}n$$`]],
   ['B','Suitability',[`$$n = ${a5}$$`,`$$A = ${a1} - ${g}\\times ${a5}$$`,`$$A = ${a10}$$`,
    valid?'The model has predicted the CO₂ level well, so it is valid.':`The model has predicted a lower CO₂ level than the actual ${a8} g/km, so it is not valid.`]]]};
}}
