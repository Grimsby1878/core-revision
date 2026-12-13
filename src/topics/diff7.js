{id:'diff7',name:'Differentiation 7',sub:'Quotient rule',gen(){
  const r1=R(3)+1,F=(n,d)=>`\\frac{${n}}{${d}}`;let N,D,u,v,du,dv,w;
  if(r1===3){const a1=R(6)+3,a2=R(6)+3,a3=a1*a2,a4=a2-1,b1=gcd(a1,a3),b2=a3/b1,b3=a1/b1;N=`${a1}x^{${a2}}`;D='\\cos x';u=N;v=D;du=`${a3}x^{${a4}}`;dv='-\\sin x';
    w=[F(`${a3}x^{${a4}}\\cos x + ${a1}x^{${a2}}\\sin x`,'\\cos^2 x'),F(`${b1}x^{${a4}}(${b2}\\cos x + ${b3===1?'':b3}x\\sin x)`,'\\cos^2 x')]}
  if(r1===2){const a1=R(5)+2,a2=R(3)+2,a3=R(7)+1,a4=R(4)+2,b1=a4*2,c1=a2*a4,c2=b1*a3+a2*a1,U=`(${a4}x + ${a1})`,V=`(${a2}x - ${a3})`;
    N=`${U}^2`;D=`${a2}x - ${a3}`;u=N;v=D;du=`${b1}${U}`;dv=a2;
    w=[F(`${b1}${U}${V} - ${a2}${U}^2`,`${V}^2`),F(`${U}[${b1}${V} - ${a2}${U}]`,`${V}^2`),F(`${U}(${c1}x - ${c2})`,`${V}^2`)]}
  if(r1===1){const a1=R(5)+2,a2=a1*2,a3=a1*a1;N='\\ln x';D=`${a1}x^2`;u=N;v=D;du='\\frac{1}{x}';dv=`${a2}x`;
    w=[F(`${a1}x^2 \\times \\frac{1}{x} - ${a2}x\\ln x`,`${a3}x^4`),F(`${a1}x - ${a2}x\\ln x`,`${a3}x^4`),F('1 - 2\\ln x',`${a1}x^3`)]}
  return{q:['Differentiate',{t:`$$y = \\frac{${N}}{${D}}$$`,m:3}],
  p:[['A','Quotient rule',[gridHtml([[`u = ${u}`,`u' = ${du}`],[`v = ${v}`,`v' = ${dv}`]]),"$$\\frac{dy}{dx} = \\frac{vu' - uv'}{v^2}$$",...w.map(s=>`$$\\frac{dy}{dx} = ${s}$$`)]]]};
}}
