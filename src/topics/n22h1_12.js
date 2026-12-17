{id:'n22h1_12',subj:'y11',cls:true,qn:12,name:'Q12: Percentage change as a ratio',sub:'Turning "p% more" or "p% less" into a ratio (1 mark)',gen(){
  const rt=(x,y)=>{const g=gcd(x,y);return`$${x/g} : ${y/g}$`};let p,s,W;const [a,b]=[['a','b'],['p','q'],['x','y'],['m','n']][R(4)];
  do{p=[5,10,20,25,30,40,50,60,75][R(9)];s=R(3)?1:-1;W=[rt(100+s*p,100),rt(100,100+s*p),rt(100,p),rt(p,100)]}while(new Set(W).size<4);
  const o=mcq(W[0],W.slice(1));
  return{q:[`$${a}$ is ${p}% ${s>0?'more':'less'} than $${b}$.`,{t:`Choose the ratio $${a} : ${b}$`,m:1},{html:o.html}],
  p:[['A','Answer',[`Let $${b} = 100$. Then $${a} = ${100+s*p}$.`,`$${a} : ${b} = ${100+s*p} : 100$, which simplifies to ${W[0]}`,`Answer: ${o.l} (B1)`]],
     ['X','Mistakes and misconceptions',[`Writing the ratio in the wrong order. $${a}$ is the ${s>0?'bigger':'smaller'} number and it comes first.`,`Comparing ${p} with 100. That compares the change with $${b}$, not $${a}$ with $${b}$.`]]]};
}}
