{id:'diff4',name:'Differentiation 4',sub:'Chain rule with three links',gen(){
  const r1=R(6)+1,F=(n,d)=>`\\frac{${n}}{${d}}`;let Q,L,w;
  if(r1===6){let a1=0,a2=0,a3=0;while(!(a1!==a2&&a1!==a3&&a2!==a3)){a1=R(7)+3;a2=R(7)+3;a3=R(7)+3}const a4=a3-1,a5=a1*a3;
    Q=`(e^{${a1}x} - ${a2})^{${a3}}`;L=[[`u = e^{${a1}x} - ${a2}`,`u' = ${a1}e^{${a1}x}`],[`y = u^{${a3}}`,`y' = ${a3}u^{${a4}}`]];
    w=[`${a1}e^{${a1}x} \\times ${a3}u^{${a4}}`,`${a5}e^{${a1}x}(e^{${a1}x} - ${a2})^{${a4}}`]}
  if(r1===5||r1===1){const s=r1===5,a1=R(6)+3;let a2=R(6)+3;if(s&&a1===a2)a2--;const a3=a1-1,a4=a1*a2,f=s?'sin':'cos',g=s?'cos':'sin';
    Q=`\\${f}^{${a1}}(${a2}x)`;L=[[`u = ${a2}x`,`u' = ${a2}`],[`v = \\${f} u`,`v' = ${s?'':'-'}\\${g} u`],[`y = v^{${a1}}`,`y' = ${a1}v^{${a3}}`]];
    w=[`${a2} \\times ${s?'':'-'}\\${g} u \\times ${a1}v^{${a3}}`,`${s?'':'-'}${a4}\\${g}(${a2}x)\\${f}^{${a3===1?'':a3}}(${a2}x)`]}
  if(r1===4){const a1=R(6)+3;Q=`\\ln(\\sin ${a1}x)`;L=[[`u = ${a1}x`,`u' = ${a1}`],['v = \\sin u',"v' = \\cos u"],['y = \\ln v',"y' = \\frac{1}{v}"]];
    w=[`${a1} \\times \\cos u \\times \\frac{1}{v}`,F(`${a1}\\cos ${a1}x`,`\\sin ${a1}x`),`${a1}\\cot ${a1}x`]}
  if(r1===3){const a1=R(6)+3;let a2=R(6)+3;if(a1===a2)a2++;const a3=a1*a2,a4=a2-1;
    Q=`\\cos(\\ln ${a1}x^{${a2}})`;L=[[`u = ${a1}x^{${a2}}`,`u' = ${a3}x^{${a4}}`],['v = \\ln u',"v' = \\frac{1}{u}"],['y = \\cos v',"y' = -\\sin v"]];
    w=[`${a3}x^{${a4}} \\times \\frac{1}{u} \\times -\\sin v`,F(`-${a3}x^{${a4}}\\sin(\\ln ${a1}x^{${a2}})`,`${a1}x^{${a2}}`),F(`-${a2}\\sin(\\ln ${a1}x^{${a2}})`,'x')]}
  if(r1===2){const a1=R(6)+3;let a2=R(15)+3;if(a1===a2)a2++;
    Q=`\\sin\\sqrt{${a1}x + ${a2}}`;L=[[`u = ${a1}x + ${a2}`,`u' = ${a1}`],['v = u^{\\frac{1}{2}}',"v' = \\tfrac{1}{2}u^{-\\frac{1}{2}}"],['y = \\sin v',"y' = \\cos v"]];
    const top=`${a1%2?a1:a1/2===1?'':a1/2}\\cos\\sqrt{${a1}x + ${a2}}`,bot=a1%2?`2\\sqrt{${a1}x + ${a2}}`:`\\sqrt{${a1}x + ${a2}}`;
    w=[`${a1} \\times \\tfrac{1}{2}u^{-\\frac{1}{2}} \\times \\cos v`,F(top,bot)]}
  return{q:['Differentiate:',{t:`$$y = ${Q}$$`,m:3}],
  p:[['A','Chain rule',[gridHtml(L),...w.map(s=>`$$\\frac{dy}{dx} = ${s}$$`)]]]};
}}
