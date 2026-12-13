{id:'p_suvat12',subj:'phys',name:'SUVAT 12',sub:'Train passing O, P and Q: speed at Q and distance PQ',gen(){
  const aa1=R(6)+14,aa3=R(6)+10,aa4=R(6)+18,aa5=(R(4)+4)/10,aa6=aa4-aa3,aa2=nf(aa1+aa3*aa5),b1=rd(aa1+aa5*aa4,2),b2=rd((+aa2+b1)/2*aa6,2);
  return{q:['A train is travelling with constant acceleration along a straight track.',`At time $t = 0$, the train passes point O with velocity ${aa1} m s⁻¹.`,`At time $t = ${aa3}$ s, the train passes point P with velocity ${aa2} m s⁻¹.`,`At time $t = ${aa4}$ s, the train passes point Q. Find`,{t:'a) the speed of the train at Q',m:5},{t:'b) the distance from P to Q.',m:2}],
  p:[['A','Speed at Q',['First find the acceleration.',suv('\\text{not needed}',aa1,aa2,'?',aa3),'$$v = u + at$$',`$$${aa2} = ${aa1} + ${aa3}a$$`,`$$a = ${aa5}\\text{ m s}^{-2}$$`,'$$v = u + at$$',`$$v = ${aa1} + ${aa5} \\times ${aa4}$$`,`$$v = ${b1}\\text{ m s}^{-1}$$`]],
     ['B','Distance PQ',[suv('?',aa2,b1,aa5,aa6),'$$s = \\tfrac{1}{2}(u + v)t$$',`$$s = \\tfrac{1}{2}(${aa2} + ${b1}) \\times ${aa6}$$`,`$$s = ${b2}\\text{ m}$$`]]]};
}}
