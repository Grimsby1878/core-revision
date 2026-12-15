{id:'dirt12_q5',subj:'maths',name:'Year 12 Test DIRT: Circle and line (Q5)',sub:'Where a line meets a circle, and whether the chord is a diameter',gen(){
  const RR=[5,10,13,25],ok=[];
  for(const r of RR){const pts=[];for(let u=-r;u<=r;u++){const v=Math.sqrt(r*r-u*u);if(Number.isInteger(v)){pts.push([u,v]);if(v)pts.push([u,-v])}}
    for(const P1 of pts)for(const P2 of pts){if(P1[0]>=P2[0])continue;const m=(P2[1]-P1[1])/(P2[0]-P1[0]);
      if(![1,-1,2,-2,3,-3].includes(m))continue;if(P1[0]===-P2[0]&&P1[1]===-P2[1])continue;ok.push([r,P1,P2,m])}}
  const [r,P1,P2,m]=ok[R(ok.length)];let a,b;do{a=R(9)-4;b=R(9)-4}while(!a||!b);
  const A=[a+P1[0],b+P1[1]],B=[a+P2[0],b+P2[1]],c=A[1]-m*A[0];
  const sq=(v,s)=>`(${v} ${s<0?'+':'-'} ${ab(s)})^2`,line=poly([[m,'x'],[c,'']]);
  // (x-a)^2 + (mx + c - b)^2 = r^2
  const k=c-b,qa=1+m*m,qb=-2*a+2*m*k,qc=a*a+k*k-r*r,g=gcd(gcd(qa,ab(qb)),ab(qc));
  const mid=[(A[0]+B[0])/2,(A[1]+B[1])/2];
  return{q:[`The circle $C$ has equation $${sq('x',a)} + ${sq('y',b)} = ${r*r}$. The line $l$ has equation $y = ${line}$. The line $l$ meets $C$ at the points $A$ and $B$.`,
    {t:'a) Find the coordinates of $A$ and $B$.',m:4},{t:'b) Show that $AB$ is not a diameter of $C$.',m:2}],
  p:[['A','Substitute the line into the circle',[
    `$$${sq('x',a)} + (${poly([[m,'x'],[k,'']])})^2 = ${r*r}$$`,
    `$$${poly([[qa,'x^2'],[qb,'x'],[qc,'']])} = 0$$`,
    ...(g>1?[`$$${poly([[qa/g,'x^2'],[qb/g,'x'],[qc/g,'']])} = 0$$`]:[]),
    `$$x = ${A[0]}\\quad\\text{or}\\quad x = ${B[0]}$$`,
    `Using $y = ${line}$: $A(${A[0]},\\ ${A[1]})$ and $B(${B[0]},\\ ${B[1]})$`]],
   ['B','Not a diameter',[
    `The centre of $C$ is $(${a},\\ ${b})$.`,
    `If $AB$ were a diameter, the centre would lie on $l$. At $x = ${a}$: $y = ${m*a+c} \\ne ${b}$, so the centre is not on $l$.`,
    `(Or: the midpoint of $AB$ is $(${mid[0]},\\ ${mid[1]})$, which is not the centre; or $AB = \\sqrt{${(B[0]-A[0])**2+(B[1]-A[1])**2}} \\ne ${2*r}$.)`,
    'So $AB$ is not a diameter.']]]};
}}
