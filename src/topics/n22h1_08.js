{id:'n22h1_08',subj:'y11',cls:true,qn:8,name:'Q8: Fraction calculation',sub:'Adding or subtracting in a bracket, then dividing (3 marks)',gen(){
  let a,b,c,d,s,e,f,r,ans,L;do{[b,d]=[[10,15],[6,4],[8,12],[6,9],[12,18],[10,4],[15,6],[4,6],[9,12],[5,4],[20,15]][R(11)];a=R(b-1)+1;c=R(d-1)+1;s=R(3)?-1:1;[e,f]=[[2,3],[3,4],[2,5],[3,5],[4,5],[5,6],[5,2],[3,2],[4,3]][R(9)];L=b*d/gcd(b,d);r=a*L/b+s*c*L/d;ans=frc(r*f,L*e)}while(gcd(a,b)>1||gcd(c,d)>1||r<=0||ans[1]===1||ans[1]>60||ans[0]>60);
  const n1=a*L/b,n2=c*L/d,fx=(n,m)=>`\\dfrac{${n}}{${m}}`,raw=fx(r*f,L*e);
  return{q:[`Work out $\\quad \\left(${fx(a,b)} ${s<0?'-':'+'} ${fx(c,d)}\\right) \\div ${fx(e,f)}$`,{t:'Give your answer as a fraction.',m:3}],
  p:[['A','Answer',[`Common denominator ${L}: $\\;${fx(n1,L)} ${s<0?'-':'+'} ${fx(n2,L)} = ${fx(r,L)}$ M1`,`Multiply by the reciprocal: $\\;${fx(r,L)} \\times ${fx(f,e)}$ M1`,`$= ${raw}${raw===fx(...ans)?'':` = ${fx(...ans)}`}$ A1`]],
     ['X','Mistakes and misconceptions',[`${s<0?'Subtracting':'Adding'} the numerators and the denominators. You need a common denominator first.`,`Turning the wrong fraction over. Only the fraction after the $\\div$ is flipped.`,'Changing the denominators but forgetting to change the numerators.']]]};
}}
