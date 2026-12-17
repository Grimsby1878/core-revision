{id:'n22h1_06',subj:'y11',cls:true,qn:6,name:'Q6: Grouped data, true or not?',sub:'Deciding what a grouped frequency table can tell you (3 marks)',gen(){
  const [ctx,unit,g1,g2,verb,s0,w]=[['time spent gaming','hours','boys','girls','spent',1,3],['time spent exercising','hours','adults','teenagers','spent',2,2],['distance walked','km','nurses','drivers','walked',4,5],['time spent revising','hours','Year 10 students','Year 11 students','spent',2,4],['time spent reading','hours','parents','students','spent',0,3]][R(5)];
  const N=[30,40,50][R(3)],e=[0,1,2,3,4,5].map(i=>s0+i*w);
  const mk=()=>{let f,m1,m2;const cl=(f,k)=>{let c=0;for(let i=0;i<5;i++){c+=f[i];if(k<=c)return i}};
    do{const u=[6,9,8,3,1].map(x=>x*(0.35+Math.random()));const s=u.reduce((a,b)=>a+b);f=u.map(x=>Math.round(x/s*N));f[4]=R(3);f[1]+=N-f.reduce((a,b)=>a+b);m1=cl(f,N/2);m2=cl(f,N/2+1)}while(f.some((x,i)=>i<4&&x<1)||m1!==m2);return{f,med:m1}};
  let A,B;const want=R(3);let k=0;do{A=mk();B=mk()}while(k++<500&&(want===0?A.med!==B.med:want===1?A.med<=B.med:A.med>=B.med));
  const V=['Definitely true','Might be true','Cannot be true'];
  const c=R(2)+2,ta=R(2),Gx=ta?[g1,A]:[g2,B],n1=Gx[1].f.slice(c+1).reduce((a,b)=>a+b,0),okA=R(2),kk=okA?n1:n1+R(2)+1;
  const s1=[`${kk} of the ${Gx[0]} ${verb} more than ${e[c+1]} ${unit}.`,okA?0:2,`Classes above ${e[c+1]} ${unit} have total frequency ${n1}, so this is ${okA?'definitely true':'not possible'}.`];
  const H=R(2)?[g1,A]:[g2,B],last=H[1].f[4]?4:3,hi=e[last+1]-e[0],lo=e[last]-e[1],mr=R(2),r=mr?lo+1+R(hi-lo-1):hi+R(2)*w;
  const s2=[`The range for the ${H[0]} is ${r} ${unit}.`,mr?1:2,`All the ${H[0]} are between ${e[0]} and ${e[last+1]} ${unit}, and the exact values are not known. The range must be more than ${lo} and less than ${hi}, so ${r} ${mr?'is possible':'is not possible'}.`];
  const s3=[`The ${g1} have a higher median than the ${g2}.`,A.med===B.med?1:A.med>B.med?0:2,`Median class for the ${g1}: ${e[A.med]} to ${e[A.med+1]}. Median class for the ${g2}: ${e[B.med]} to ${e[B.med+1]}. ${A.med===B.med?'They are in the same class, so either could be higher.':'They are in different classes, so the order is certain.'}`];
  const S=shuf([s1,s2,s3]),le=i=>`$${e[i]} < x \\leqslant ${e[i+1]}$`;
  return{q:[`The table shows the ${ctx} last week by ${N} ${g1} and ${N} ${g2}.`,{html:tbl([[`$x$ (${unit})`,`Number of ${g1}`,`Number of ${g2}`],...[0,1,2,3,4].map(i=>[le(i),A.f[i],B.f[i]])])},{t:'For each statement, choose: definitely true, might be true or cannot be true.',m:3},...S.map((s,i)=>`${i+1}) ${s[0]}`)],
  p:[...S.map((s,i)=>['ABC'[i],`Statement ${i+1}`,[s[2],`${V[s[1]]} B1`]]),
     ['X','Mistakes and misconceptions',['Treating class limits as actual data values. Grouped data only tells you which class each value is in.',`Finding the median class by looking at the middle row. Count along the frequencies to the ${N/2}th and ${N/2+1}${N/2+1===21||N/2+1===31?'st':'th'} values.`]]]};
}}
