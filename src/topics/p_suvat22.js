{id:'p_suvat22',subj:'phys',name:'SUVAT 22',sub:'Practical: two groups measure g by dropping a ball',gen(){
  const F=(x,d)=>rd(x,d).toFixed(d);
  const a1=(R(151)+400)/100,tt=Math.sqrt(2*a1/9.81),oA=(R(3)-1)/100,oB=(R(3)+3)/100;
  const tA=[1,-1,1,-1].map(s=>rd(tt+oA+s*(R(7)+4)/100,2)),tB=[1,-1,1,-1].map(s=>rd(tt+oB+s*R(3)/100,2));
  const mA=rd(tA.reduce((a,b)=>a+b)/4,2),mB=rd(tB.reduce((a,b)=>a+b)/4,2),gA=2*a1/mA**2,gB=2*a1/mB**2,pA=Math.abs(gA-9.81)/9.81*100,pB=Math.abs(gB-9.81)/9.81*100;
  const ra=(Math.max(...tA)-Math.min(...tA))/2,rb=(Math.max(...tB)-Math.min(...tB))/2;
  const a2=(R(11)+10)*10,mk=a2/1000,gpe=mk*9.81*a1,a3=rd(gpe*(R(11)+85)/100,1),wd=gpe-a3,b1=wd/a1;
  const c1=pB<pA?'Group B is more accurate (closer to 9.81 m s⁻²).':'Group A is more accurate (closer to 9.81 m s⁻²), so B is not more accurate.';
  const c2=rb<ra?'Group B is more precise (smaller spread of results).':'Group A is more precise (smaller spread), so B is not more precise.';
  return{q:['Two groups of students were challenged to find a value for the acceleration of free fall, $g$. Each group released a ball from rest out of a window and timed how long it took to reach the ground.',
    'a) The students found the drop height by counting the number of bricks from the window to the ground. They used a metre rule to measure the height $h$ of ONE brick plus one line of mortar, and used: drop height = $h$ × number of bricks.',{t:'Explain how this method could be modified to reduce the percentage uncertainty in the drop height.',m:2},
    `b) Drop height = ${F(a1,3)} m`,gridHtml([['\\text{Group A times / s}',...tA.map(t=>F(t,2))],['\\text{Group B times / s}',...tB.map(t=>F(t,2))]]),{t:"Group B claimed that their results were both more accurate and more precise than Group A's results. Assess the claim made by Group B. Your answer should include calculations.",m:4},
    {t:`c) In one drop, the ball had a kinetic energy of ${F(a3,1)} J just before it hit the ground. Calculate the average resistive force acting on the ball as it fell. Mass of ball = ${a2} g.`,m:3},{t:"d) Suggest why all of Group B's times are longer than expected, and state the type of error this causes.",m:2}],
  p:[['A','Reducing the uncertainty',['Measure the height of several bricks at once (e.g. 10 bricks and their mortar) and divide by the number of bricks.','Or measure the whole drop height directly with a tape measure.','The uncertainty in the reading stays the same (±1 mm) but the measured length is much larger, so the percentage uncertainty is smaller.']],
     ['B','Assessing the claim',['$s = ut + \\tfrac{1}{2}at^2$ with $u = 0$, so $g = \\dfrac{2s}{t^2}$',`A: mean $t = ${F(mA,2)}$ s, $g = \\dfrac{2 \\times ${F(a1,3)}}{${F(mA,2)}^2} = ${F(gA,2)}$ m s⁻² (${F(pA,1)}% from 9.81)`,`B: mean $t = ${F(mB,2)}$ s, $g = \\dfrac{2 \\times ${F(a1,3)}}{${F(mB,2)}^2} = ${F(gB,2)}$ m s⁻² (${F(pB,1)}% from 9.81)`,`Half range: A = ±${F(ra,3)} s, B = ±${F(rb,3)} s`,c1+' '+c2]],
     ['C','Average resistive force',[`Loss of GPE $= mgh = ${mk} \\times 9.81 \\times ${F(a1,3)} = ${F(gpe,2)}$ J`,`Work done against resistance $= ${F(gpe,2)} - ${F(a3,1)} = ${F(wd,2)}$ J`,`Work done = force × distance, so $F = ${F(wd,2)} \\div ${F(a1,3)}$`,`Average resistive force $= ${F(b1,3)}$ N`]],
     ['D','Why B\'s times are long',['Reaction time: the stopwatch is stopped late (after the ball lands) every time.','This is a systematic error: it shifts every reading in the same direction, so repeating and averaging does not remove it.','Improvement: use light gates or a data logger, or video the fall.']]]};
}}
