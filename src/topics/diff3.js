{id:'diff3',name:'Differentiation 3',sub:'Chain rule',gen(){
  const r1=R(9)+1,F=(n,d)=>`\\frac{${n}}{${d}}`,cr='$$\\frac{dy}{dx} = \\frac{dy}{du} \\times \\frac{du}{dx}$$';
  let Q,u,y,du,dy,w;
  if(r1===1){const a1=R(6)+3,a2=R(8)+1,a3=R(6)+3,a4=a3-1,a5=a1*a3;Q=`(${a1}x + ${a2})^{${a3}}`;u=`${a1}x + ${a2}`;y=`u^{${a3}}`;du=a1;dy=`${a3}u^{${a4}}`;
    w=[`${a1} \\times ${a3}u^{${a4}}`,`${a5}u^{${a4}}`,`${a5}(${a1}x + ${a2})^{${a4}}`]}
  if(r1===2){const a1=R(6)+3,a2=R(8)+1,a3=R(6)+3,a4=a3-1,a5=a1*a3;Q=F(`(${a2} - ${a1}x)^{${a3}}`,a5);u=`${a2} - ${a1}x`;y=`${F(1,a5)}u^{${a3}}`;du=-a1;dy=`${F(1,a1)}u^{${a4}}`;
    w=[`-${a1} \\times ${F(1,a1)}u^{${a4}}`,`-u^{${a4}}`,`-(${a2} - ${a1}x)^{${a4}}`]}
  if(r1===3){const a1=R(6)+2,a2=R(7)+2,a3=R(7)+2,a4=a1*a2;Q=`${a1}\\ln(${a2}x + ${a3})`;u=`${a2}x + ${a3}`;y=`${a1}\\ln u`;du=a2;dy=F(a1,'u');
    w=[F(a4,'u'),F(a4,`${a2}x + ${a3}`)]}
  if(r1===4){const a1=R(6)+3,a2=R(5)+4,a3=R(6)+3,a4=a2-1,a5=a1*a2;Q=`${a1}\\ln(x^{${a2}} - ${a3})`;u=`x^{${a2}} - ${a3}`;y=`${a1}\\ln u`;du=`${a2}x^{${a4}}`;dy=F(a1,'u');
    w=[F(`${a5}x^{${a4}}`,'u'),F(`${a5}x^{${a4}}`,`x^{${a2}} - ${a3}`)]}
  if(r1===5){const a1=R(6)+2,a2=R(6)+3,a3=R(7)+2,a4=a1*a3,a5=a3+1;Q=F(a1,`(e^x + ${a2})^{${a3}}`);u=`e^x + ${a2}`;y=`${a1}u^{-${a3}}`;du='e^x';dy=`-${a4}u^{-${a5}}`;
    w=[`e^x \\times -${a4}u^{-${a5}}`,F(`-${a4}e^x`,`(e^x + ${a2})^{${a5}}`)]}
  if(r1===6){const a1=R(6)+2,a2=R(6)+3,a3=R(7)+2,a4=a3*a1;Q=`${a1}e^{${a2} - ${a3}x}`;u=`${a2} - ${a3}x`;y=`${a1}e^u`;du=-a3;dy=`${a1}e^u`;
    w=[`-${a3} \\times ${a1}e^u`,`-${a4}e^u`,`-${a4}e^{${a2} - ${a3}x}`]}
  if(r1===7||r1===8){const a1=R(6)+2,a2=R(6)+3,a3=R(7)+2,a4=a2*a1,s=r1===7;Q=`${a1}\\${s?'sin':'cos'}(${a2}x - ${a3})`;u=`${a2}x - ${a3}`;y=`${a1}\\${s?'sin':'cos'} u`;du=a2;
    dy=s?`${a1}\\cos u`:`-${a1}\\sin u`;w=s?[`${a2} \\times ${a1}\\cos u`,`${a4}\\cos u`,`${a4}\\cos(${a2}x - ${a3})`]:[`${a2} \\times -${a1}\\sin u`,`-${a4}\\sin u`,`-${a4}\\sin(${a2}x - ${a3})`]}
  if(r1===9){const a1=R(6)+3,a2=R(8)+1,a3=R(6)+3,a5=a1*a3;Q=F(a3,`${a2} + ${a1}x`);u=`${a2} + ${a1}x`;y=`${a3}u^{-1}`;du=a1;dy=`-${a3}u^{-2}`;
    w=[`${a1} \\times -${a3}u^{-2}`,`-${a5}u^{-2}`,F(`-${a5}`,`(${a2} + ${a1}x)^2`)]}
  return{q:['Differentiate with respect to $x$',{t:`$$y = ${Q}$$`,m:2}],
  p:[['A','Chain rule',[`$$u = ${u}\\qquad \\frac{du}{dx} = ${du}$$`,`$$y = ${y}\\qquad \\frac{dy}{du} = ${dy}$$`,cr,...w.map(s=>`$$\\frac{dy}{dx} = ${s}$$`)]]]};
}}
