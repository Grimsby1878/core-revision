{id:'n22h1_21',subj:'y11',cls:true,qn:21,name:'Q21: Recurring decimal to fraction',sub:'Using algebra to convert a recurring decimal (3 marks)',gen(){
  const t=[0,0,0,1,2][R(5)];let a,b,c;do{a=R(9)+1;b=R(8)+1;c=R(8)+1}while(a===b||b===c||a===c);
  const D=`\\ldots`;let show,x1,x2,p1,p2,n,d;
  if(t===0){show=`0.${a}\\dot{${b}}`;p1=100;p2=10;x1=`${a}${b}.${b}${b}${b}${D}`;x2=`${a}.${b}${b}${b}${D}`;n=10*a+b-a;d=90}
  else if(t===1){show=`0.\\dot{${a}}\\dot{${b}}`;p1=100;p2=1;x1=`${a}${b}.${a}${b}${a}${b}${D}`;x2=`0.${a}${b}${a}${b}${D}`;n=10*a+b;d=99}
  else{show=`0.${a}\\dot{${b}}\\dot{${c}}`;p1=1000;p2=10;x1=`${a}${b}${c}.${b}${c}${b}${c}${D}`;x2=`${a}.${b}${c}${b}${c}${D}`;n=100*a+10*b+c-a;d=990}
  const e=t===2?`0.${a}${b}${c}${b}${c}${D}`:t===1?`0.${a}${b}${a}${b}${D}`:`0.${a}${b}${b}${b}${D}`,s=fr(n,d);
  return{q:[{t:`Convert $\\;${show}\\;$ to a fraction.${t===0&&R(2)?' Show your working.':''}`,m:3}],
  p:[['A','Answer',[`Let $x = ${e}$`,`$${p1}x = ${x1}$ ${p2===1?'':`and $${p2}x = ${x2}$`} M1`,`Subtract: $${d}x = ${n}$ M1`,`$x = \\dfrac{${n}}{${d}}${gcd(n,d)>1?` = ${s}`:''}$ A1`]],
     ['X','Mistakes and misconceptions',[`Treating it as a terminating decimal. The dot${t?'s mean the digits repeat':' means the '+b+' repeats'} for ever.`,'Choosing multiples whose decimal parts do not match, so the recurring part does not cancel.',t===0?`Writing $\\dfrac{${a}${b}}{99}$. Only the ${b} recurs, so the denominator is 90.`:'Giving up on the simplifying step: look for common factors of 3, 9 and 11.']]]};
}}
