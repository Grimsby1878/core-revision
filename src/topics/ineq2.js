{id:'ineq2',name:'Inequalities 2',sub:'Range of k from the discriminant',gen(){
  const p=RI(1,3),t=RI(2,4),c=p*(t*t-1),lo=2*p*(1-t),hi=2*p*(1+t),none=R(2)===0;
  const eq=`${p===1?'':p}x^2 + kx + (k + ${c}) = 0`;
  return{q:['The equation',`$$${eq}$$`,`where $k$ is a constant, has ${none?'no real roots':'two distinct real roots'}.`,{t:`a) Show that $k^2 - ${4*p}k - ${4*p*c} ${none?'<':'>'} 0$`,m:2},{t:'b) Hence find the set of possible values of $k$, using set notation.',m:3}],
  p:[['A','Discriminant',[`${none?'No real roots':'Two distinct real roots'} means $b^2 - 4ac ${none?'<':'>'} 0$`,`$a = ${p}$, $b = k$, $c = k + ${c}$`,`$$k^2 - 4(${p})(k + ${c}) ${none?'<':'>'} 0$$`,`$$k^2 - ${4*p}k - ${4*p*c} ${none?'<':'>'} 0$$`]],
   ['B','Solve',['Critical values:',`$$k^2 - ${4*p}k - ${4*p*c} = 0 \\;\\Rightarrow\\; (${poly([[1,'k'],[-lo,'']])})(${poly([[1,'k'],[-hi,'']])}) = 0$$`,`$$k = ${lo}\\quad\\text{or}\\quad k = ${hi}$$`,
    `The graph of $y = k^2 - ${4*p}k - ${4*p*c}$ is a U shape, so it is ${none?'below the axis between':'above the axis outside'} the roots.`,
    none?`$$\\{k : ${lo} < k < ${hi}\\}$$`:`$$\\{k : k < ${lo}\\} \\cup \\{k : k > ${hi}\\}$$`]]]};
}}
