{id:'int20',name:'Integration 20',sub:'Definite integral by substitution',gen(){
  let a1=0,a2=0,a3=0,a4=0;while(!(a1>a2&&a3!==a4&&a2*a3+a4>0)){a1=R(5)-1;a2=R(5)-2;a3=R(3)+2;a4=R(5)+1}
  const a5=R(2)+3,b1=a1*a3+a4,b2=a2*a3+a4,b3=a3*a3,b5=a5-2,b6=a5-1;
  const add=([p,q],[r,s])=>{const n=p*s+r*q,d=q*s,g=gcd(n,d);return[n/g,d/g]},F=u=>add([-1,b5*u**b5],[a4,b6*u**b6]);
  let v=add(F(b1),F(b2).map((x,i)=>i?x:-x));v=[v[0],v[1]*b3];const g=gcd(v[0],v[1]);v=[v[0]/g,v[1]/g];
  const pw=(n)=>n===1?'':`^{${n}}`,T=(u)=>`-\\frac{1}{${b5===1?u:`${b5}(${u})`}} + \\frac{${a4}}{${b6}(${u})${pw(b6)}}`,c1=a4===1?'':a4,h=b5===1?'':`\\frac{1}{${b5}}`;
  return{q:['Show that',`$$\\int_{${a2}}^{${a1}} \\frac{x}{(${a3}x + ${a4})^{${a5}}}\\,dx = ${fr(v[0],v[1])}$$`,{t:'',m:5}],
  p:[['A','Substitution',['Solve by substitution (other methods are available).',`$$u = ${a3}x + ${a4}\\qquad \\frac{du}{dx} = ${a3}\\qquad dx = \\frac{1}{${a3}}\\,du$$`,`$$x = \\frac{u - ${a4}}{${a3}}$$`,
    `When $x = ${a1}$, $u = ${b1}$; when $x = ${a2}$, $u = ${b2}$`,`$$I = \\int_{${b2}}^{${b1}} \\frac{u - ${a4}}{${a3}} \\times u^{-${a5}} \\times \\frac{1}{${a3}}\\,du$$`,
    `$$I = \\frac{1}{${b3}}\\int_{${b2}}^{${b1}} (u^{-${b6}} - ${c1}u^{-${a5}})\\,du$$`,`$$I = \\frac{1}{${b3}}\\left[-${h}u^{-${b5}} + \\frac{${a4}}{${b6}}u^{-${b6}}\\right]_{${b2}}^{${b1}}$$`,
    `$$I = \\frac{1}{${b3}}\\left[\\left(${T(b1)}\\right) - \\left(${T(b2)}\\right)\\right]$$`,`$$I = ${fr(v[0],v[1])}$$`]]]};
}}
