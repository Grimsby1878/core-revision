{id:'dirt12_q6',subj:'maths',name:'Year 12 Test DIRT: Stationary points (Q6)',sub:'Find and classify the stationary points of a cubic',gen(){
  let a,p,q,b,c,d;
  do{a=R(2)+1;p=R(7)-3;q=p+R(4)+1;b=-3*a*(p+q)/2;c=3*a*p*q;d=R(11)-5}while(!Number.isInteger(b)||ab(b)>30||ab(c)>40);
  const y=x=>a*x**3+b*x*x+c*x+d,f2=x=>6*a*x+2*b,cub=poly([[a,'x^3'],[b,'x^2'],[c,'x'],[d,'']]);
  const d1=poly([[3*a,'x^2'],[2*b,'x'],[c,'']]),cl=v=>v>0?'minimum':'maximum';
  const br=v=>`(x ${v<0?'+':'-'} ${ab(v)})`.replace('(x - 0)','x');
  return{q:[`A curve has equation $y = ${cub}$.`,{t:'a) Find the coordinates of the stationary points of the curve.',m:4},
    {t:'b) Determine the nature of each stationary point, justifying your answer.',m:2}],
  p:[['A','Stationary points',[
    `$$\\frac{dy}{dx} = ${d1}$$`,'At a stationary point $\\dfrac{dy}{dx} = 0$:',
    `$$${d1} = ${3*a}${br(p)}${br(q)} = 0$$`,
    `$$x = ${p}\\quad\\text{or}\\quad x = ${q}$$`,
    `$$y(${p}) = ${y(p)},\\qquad y(${q}) = ${y(q)}$$`,
    `Stationary points: $(${p},\\ ${y(p)})$ and $(${q},\\ ${y(q)})$`]],
   ['B','Nature',[
    `$$\\frac{d^2y}{dx^2} = ${poly([[6*a,'x'],[2*b,'']])}$$`,
    `At $x = ${p}$: $\\dfrac{d^2y}{dx^2} = ${f2(p)} ${f2(p)>0?'> 0':'< 0'}$, so $(${p},\\ ${y(p)})$ is a ${cl(f2(p))}.`,
    `At $x = ${q}$: $\\dfrac{d^2y}{dx^2} = ${f2(q)} ${f2(q)>0?'> 0':'< 0'}$, so $(${q},\\ ${y(q)})$ is a ${cl(f2(q))}.`]]]};
}}
