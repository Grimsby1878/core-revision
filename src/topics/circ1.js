{id:'circ1',name:'Circles 1',sub:'Tangent to a circle',gen(){
  let a1,a2,a4,a5,b1,b2,d1,d2,g,a3;
  do{a1=(R(6)+1)*2;a2=(R(6)+1)*2;a4=R(7)+2;a5=R(7)+2;if(a4===a5)a4++;
    b1=a1/2;b2=a2/2;if(a4-b1===0)a4++;if(b2-a5===0)a5++;
    d1=b2-a5;d2=a4-b1;g=gcd(d1,d2);
    a3=(a4-b1)**2+(a5-b2)**2-b1*b1-b2*b2;
  }while(!(ab(d1/g)>1&&a3>0));
  const c1=b1*b1,c2=b2*b2,r2=a3+c1+c2;
  // tangent gradient p/q = -d2/d1, q>0
  const fr=(n,d)=>{const k=gcd(n,d);n/=k;d/=k;if(d<0){n=-n;d=-d}return d===1?`${n}`:(n<0?'-':'')+`\\frac{${ab(n)}}{${d}}`};
  const raw=`\\frac{${d1}}{${d2}}`,rad=fr(d1,d2),mt=fr(-d2,d1);
  let p=-d2/g,q=d1/g;if(q<0){p=-p;q=-q}
  let A=-p,B=q,C=-q*a5-p*a4;if(A<0){A=-A;B=-B;C=-C}
  const ls=['Draw a sketch. To find the equation of the line we need its gradient and a point on it.',
    'The tangent is perpendicular to the radius, so first find the centre of the circle.',
    {html:circSvg(-b1,b2,Math.sqrt(r2),-a4,a5)},
    `$$(x + ${b1})^2 - ${c1} + (y - ${b2})^2 - ${c2} - ${a3} = 0$$`,
    `$$(x + ${b1})^2 + (y - ${b2})^2 = ${r2}$$`,
    `Centre $= (-${b1},\\,${b2})$`,
    '$$\\text{Gradient of radius} = \\frac{\\Delta y}{\\Delta x}$$',`$$= \\frac{${b2} - ${a5}}{-${b1} - (-${a4})} = ${raw}${raw!==rad?' = '+rad:''}$$`,
    `The gradient of the tangent is the negative reciprocal: $m = ${mt}$`,
    '$$y - y_1 = m(x - x_1)$$',
    `$$y - ${a5} = ${mt}(x + ${a4})$$`];
  if(q!==1)ls.push(`$$${q}(y - ${a5}) = ${p===1?'':p===-1?'-':p}(x + ${a4})$$`);
  ls.push(`$$${poly([[q,'y'],[-q*a5,'']])} = ${poly([[p,'x'],[p*a4,'']])}$$`,`$$${poly([[A,'x'],[B,'y'],[C,'']])} = 0$$`);
  return{q:[`A circle $C_1$ has equation $$x^2 + y^2 + ${a1}x - ${a2}y - ${a3} = 0$$`,
    `A line $l$ is a tangent to $C_1$ at the point $(-${a4},\\,${a5})$.`,
    {t:'Find the equation of the line $l$ in the form $ax + by + c = 0$.',m:5}],
  p:[['A','Equation of the tangent',ls]]};
}}
