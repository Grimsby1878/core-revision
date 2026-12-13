{id:'int5',name:'Integration 5',sub:'Integrate by reverse chain rule',gen(){
  const r1=R(7)+1,a1b=R(6)+3,a2=R(6)+3,a1=a1b===a2?a1b+1:a1b,a3=R(4)+5,a4=a3+1,a5=a4*a1;let I,Y,u,du,y,dy,d,k,ans;
  if(r1===7){I=`\\cos ${a1}x\\sin^{${a3}}${a1}x`;Y=`\\sin^{${a4}}${a1}x`;u=`\\sin ${a1}x`;du=`${a1}\\cos ${a1}x`;y=`u^{${a4}}`;dy=`${a4}u^{${a3}}`;d=`${a5}\\cos ${a1}x\\sin^{${a3}}${a1}x`;k=a5;ans=Y}
  if(r1===6){const B=`(${a2} + \\sin ${a1}x)`;I=`\\cos ${a1}x${B}^{${a3}}`;Y=`${B}^{${a4}}`;u=`${a2} + \\sin ${a1}x`;du=`${a1}\\cos ${a1}x`;y=`u^{${a4}}`;dy=`${a4}u^{${a3}}`;d=`${a5}\\cos ${a1}x${B}^{${a3}}`;k=a5;ans=Y}
  if(r1===5){const B=`(${a1}x + ${a2})`;I=`${B}^{${a3}}`;Y=`${B}^{${a4}}`;u=`${a1}x + ${a2}`;du=a1;y=`u^{${a4}}`;dy=`${a4}u^{${a3}}`;d=`${a5}${B}^{${a3}}`;k=a5;ans=Y}
  if(r1===4){I=`\\sec^2 ${a1}x`;Y=`\\tan ${a1}x`;u=`${a1}x`;du=a1;y='\\tan u';dy='\\sec^2 u';d=`${a1}\\sec^2 ${a1}x`;k=a1;ans=Y}
  if(r1===3){I=`e^{${a1}x + ${a2}}`;Y=I;u=`${a1}x + ${a2}`;du=a1;y='e^u';dy='e^u';d=`${a1}e^{${a1}x + ${a2}}`;k=a1;ans=Y}
  if(r1===1){I=`\\cos(${a1}x - ${a2})`;Y=`\\sin(${a1}x - ${a2})`;u=`${a1}x - ${a2}`;du=a1;y='\\sin u';dy='\\cos u';d=`${a1}\\cos(${a1}x - ${a2})`;k=a1;ans=Y}
  if(r1===2){I=`\\sin(${a1}x - ${a2})`;Y=`-\\cos(${a1}x - ${a2})`;u=`${a1}x - ${a2}`;du=a1;y='-\\cos u';dy='\\sin u';d=`${a1}\\sin(${a1}x - ${a2})`;k=a1;ans=`\\cos(${a1}x - ${a2})`}
  return{q:['Find',{t:`$$I = \\int ${I}\\,dx$$`,m:3}],
  p:[['A','Integral',[`Consider $y = ${Y}$ and differentiate:`,gridHtml([[`u = ${u}`,`y = ${y}`],[`u' = ${du}`,`y' = ${dy}`]]),`$$\\frac{dy}{dx} = ${d}$$`,`$$\\text{Therefore }I = ${r1===2?'-':''}\\frac{1}{${k}}${ans} + c$$`]]]};
}}
