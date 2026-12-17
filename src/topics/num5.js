{id:'num5',name:'Numerical 5',sub:'Trapezium rule, then use the answer',gen(){
  const F=[[x=>Math.sqrt(1+x**3),'\\sqrt{1 + x^3}'],[x=>Math.log(1+x*x),'\\ln(1 + x^2)'],[x=>x*Math.exp(-x/2),'xe^{-\\frac{x}{2}}'],[x=>1/(1+Math.sqrt(x)),'\\frac{1}{1 + \\sqrt{x}}'],[x=>Math.sqrt(x)*Math.log(x+1),'\\sqrt{x}\\ln(x + 1)']],[f,fs]=F[R(5)];
  const n=[4,5,6][R(3)],h=[0.5,0.25][R(2)],b=n*h,xs=Array.from({length:n+1},(_,i)=>+(i*h).toFixed(2)),ys=xs.map(x=>rd(f(x),4)),I=h/2*(ys[0]+ys[n]+2*ys.slice(1,n).reduce((s,v)=>s+v,0));
  const k=RI(2,5),c=RI(1,6),cell='style="border:1px solid currentColor;padding:4px 8px;text-align:center"';
  const tb=full=>`<table style="border-collapse:collapse;margin:6px auto"><tr><td ${cell}><i>x</i></td>${xs.map(x=>`<td ${cell}>${x}</td>`).join('')}</tr><tr><td ${cell}><i>y</i></td>${ys.map((y,i)=>`<td ${cell}>${!full&&i%2===1&&i<n?'':fmtD(y,4)}</td>`).join('')}</tr></table>`;
  return{q:['The table shows values of',`$$y = ${fs}$$`,'for some values of $x$, rounded to 4 decimal places.',{html:tb(false)},{t:'a) Complete the table.',m:1},
    {t:`b) Use the trapezium rule with all the values in the table to find an estimate for $\\displaystyle\\int_0^{${b}} ${fs}\\,dx$, to 3 decimal places.`,m:3},
    {t:'c) Explain how the estimate could be made more accurate.',m:1},{t:`d) Using your answer to b), estimate $\\displaystyle\\int_0^{${b}} \\left(${k} \\times ${fs} + ${c}\\right)dx$`,m:2}],
  p:[['A','Table',[{html:tb(true)}]],
   ['B','Trapezium rule',[`$h = ${h}$`,'$$\\int \\approx \\frac{h}{2}\\left[y_0 + y_n + 2(y_1 + \\dots + y_{n-1})\\right]$$',`$$= \\frac{${h}}{2}\\left[${fmtD(ys[0],4)} + ${fmtD(ys[n],4)} + 2(${ys.slice(1,n).map(y=>fmtD(y,4)).join(' + ')})\\right]$$`,`$$= ${fmtD(I,3)}$$`]],
   ['C','Improve',['Use more strips (a smaller value of $h$).']],
   ['D','Use the answer',[`$$${k} \\times ${fmtD(I,3)} + ${c} \\times ${b} = ${fmtD(k*rd(I,3)+c*b,3)}$$`,`(The integral of the constant ${c} from 0 to ${b} is $${c} \\times ${b}$.)`]]]};
}}
