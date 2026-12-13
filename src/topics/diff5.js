{id:'diff5',name:'Differentiation 5',sub:'Product rule',gen(){
  const r1=R(8)+1;let Q,u,v,du,dv,w;
  if(r1===8){const a1=R(5)+3,a2=R(7)+2,a3=a1-1,a4=a1+1;Q=`x^{${a1}}\\ln(x^2 + ${a2})`;u=`x^{${a1}}`;du=`${a1}x^{${a3===1?'':a3}}`.replace('x^{}','x');v=`\\ln(x^2 + ${a2})`;dv=`\\frac{2x}{x^2 + ${a2}}`;
    w=[`\\frac{2x^{${a4}}}{x^2 + ${a2}} + ${a1}x^{${a3}}\\ln(x^2 + ${a2})`]}
  if(r1===7){const a1=R(7)+2,a2=R(7)+2;Q=`(x^2 + ${a1}x - ${a2})\\cos x`;u=`x^2 + ${a1}x - ${a2}`;du=`2x + ${a1}`;v='\\cos x';dv='-\\sin x';
    w=[`-(x^2 + ${a1}x - ${a2})\\sin x + (2x + ${a1})\\cos x`]}
  if(r1===6){const a1=R(6)+4;Q=`e^{${a1}x}\\ln x`;u=`e^{${a1}x}`;du=`${a1}e^{${a1}x}`;v='\\ln x';dv='\\frac{1}{x}';
    w=[`\\frac{e^{${a1}x}}{x} + ${a1}e^{${a1}x}\\ln x`,`e^{${a1}x}\\left(\\frac{1}{x} + ${a1}\\ln x\\right)`]}
  if(r1===5){Q='\\sin x\\cos x';u='\\sin x';du='\\cos x';v='\\cos x';dv='-\\sin x';w=['-\\sin^2 x + \\cos^2 x']}
  if(r1===4){const a1=R(7)+2,a2=R(5)+4,a3=a1*a2,a4=a2-1,b1=gcd(a1,a3),b2=a1/b1,b3=a3/b1;Q=`${a1}x^{${a2}}e^x`;u=`${a1}x^{${a2}}`;du=`${a3}x^{${a4}}`;v='e^x';dv='e^x';
    w=[`${a1}x^{${a2}}e^x + ${a3}x^{${a4}}e^x`,`${b1}x^{${a4}}e^x(${b2===1?'':b2}x + ${b3})`]}
  if(r1===3){const a1=R(6)+3;Q=`e^x\\cos ${a1}x`;u='e^x';du='e^x';v=`\\cos ${a1}x`;dv=`-${a1}\\sin ${a1}x`;
    w=[`-${a1}e^x\\sin ${a1}x + e^x\\cos ${a1}x`,`e^x(\\cos ${a1}x - ${a1}\\sin ${a1}x)`]}
  if(r1===2){const a2=R(3)+2,a1=a2*2;Q=`${a1}\\sqrt{x}\\sin x`;u=`${a1}\\sqrt{x}`;du=`${a2}x^{-\\frac{1}{2}}`;v='\\sin x';dv='\\cos x';
    w=[`${a1}\\sqrt{x}\\cos x + ${a2}x^{-\\frac{1}{2}}\\sin x`]}
  if(r1===1){let a1=0,a2=0,a3=0,a4=0;while(new Set([a1,a2,a3,a4]).size<4){a1=R(7)+2;a2=R(7)+2;a3=R(7)+2;a4=R(7)+2}
    const a5=R(5)+5,b1=a3*a5,b2=a5-1,b3=b1*a1,b4=b1*a2,b5=a2*a3,b6=a2*a4,b7=b3-b6,b8=b4+b5,V=`(${a3}x + ${a4})`;
    Q=`(${a1} - ${a2}x)${V}^{${a5}}`;u=`${a1} - ${a2}x`;du=`-${a2}`;v=`${V}^{${a5}}`;dv=`${b1}${V}^{${b2}}`;
    w=[`${b1}${V}^{${b2}}(${a1} - ${a2}x) - ${a2}${V}^{${a5}}`,`${V}^{${b2}}[${b1}(${a1} - ${a2}x) - ${a2}${V}]`,`${V}^{${b2}}[${b3} - ${b4}x - ${b5}x - ${b6}]`,
      `${V}^{${b2}}(${poly([[b7,''],[-b8,'x']])})`]}
  return{q:['Differentiate with respect to $x$',{t:`$$y = ${Q}$$`,m:3}],
  p:[['A','Product rule',[gridHtml([[`u = ${u}`,`u' = ${du}`],[`v = ${v}`,`v' = ${dv}`]]),"$$\\frac{dy}{dx} = uv' + vu'$$",...w.map(s=>`$$\\frac{dy}{dx} = ${s}$$`)]]]};
}}
