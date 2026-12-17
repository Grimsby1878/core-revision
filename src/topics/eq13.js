{id:'eq13',name:'Equations 13',sub:'Graph transformations of a maximum point',gen(){
  const px=RI(-5,5),py=RI(-6,8)||3,T=[['f(x + #)',(x,y,k)=>[x-k,y],'Translation by $\\begin{pmatrix} -#\\\\ 0 \\end{pmatrix}$: subtract # from $x$'],['f(x) + #',(x,y,k)=>[x,y+k],'Translation by $\\begin{pmatrix} 0\\\\ # \\end{pmatrix}$: add # to $y$'],
    ['#f(x)',(x,y,k)=>[x,y*k],'Vertical stretch, scale factor #: multiply $y$ by #'],['f(#x)',(x,y,k)=>[frc(x,k),y],'Horizontal stretch, scale factor $\\frac{1}{#}$: divide $x$ by #'],['-f(x)',(x,y)=>[x,-y],'Reflection in the $x$-axis: change the sign of $y$'],['f(-x)',(x,y)=>[-x,y],'Reflection in the $y$-axis: change the sign of $x$']];
  const pick=[];while(pick.length<4){const i=R(6);if(!pick.includes(i))pick.push(i)}
  const rows=pick.map(i=>{const [lab,fn,ex]=T[i],k=i===3?RI(2,4):RI(2,5),res=fn(px,py,k),f=v=>Array.isArray(v)?fTx(v):`${v}`;
    const nm=(i===4?'a maximum':i===2||i===3||i===0||i===1||i===5?'a maximum':'');return{lab:lab.replace('#',k),ex:ex.replace(/#/g,k),pt:`(${f(res[0])}, ${f(res[1])})`,mm:i===4?'minimum':'maximum'}});
  return{q:[`The curve $y = f(x)$ has a maximum point at $(${px}, ${py})$.`,'Write down the coordinates of the turning point, and state whether it is a maximum or minimum, on each curve:',
    ...rows.map((r,j)=>({t:`${'abcd'[j]}) $y = ${r.lab}$`,m:2}))],
  p:rows.map((r,j)=>['ABCD'[j],`y = ${r.lab}`,[r.ex,`$$${r.pt}\\text{, a ${r.mm}}$$`]])};
}}
