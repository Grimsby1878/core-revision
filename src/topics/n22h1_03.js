{id:'n22h1_03',subj:'y11',cls:true,qn:3,name:'Q3: Decimals, fractions and place value',sub:'Finding the missing fraction in a sum (1 mark)',gen(){
  const [n,d]=[[1,5],[1,4],[1,2],[3,4],[2,5],[3,5],[1,10],[3,10],[4,5],[7,10]][R(10)],k=[3,7,9][R(3)],P=d===4?1000:[100,1000][R(2)];
  const tot=nf(n/d+k/P),L=R(2),o=mcq(`$\\dfrac{${k}}{${P}}$`,[`$\\dfrac{${k}}{${P===100?1000:100}}$`,`$\\dfrac{1}{${k}00}$`,`$\\dfrac{1}{${k}000}$`]);
  return{q:[L?`$${tot} = \\dfrac{${n}}{${d}} + x$`:`$\\dfrac{${n}}{${d}} + x = ${tot}$`,{t:'Choose the value of $x$.',m:1},{html:o.html}],
  p:[['A','Answer',[`$\\dfrac{${n}}{${d}} = ${nf(n/d)}$`,`$x = ${tot} - ${nf(n/d)} = ${nf(k/P)}$`,`The ${k} is in the ${P===100?'hundredths':'thousandths'} column, so $x = \\dfrac{${k}}{${P}}$`,`Answer: ${o.l} (B1)`]],
     ['X','Mistakes and misconceptions',[`Misreading the place value: $${nf(k/100)} = \\dfrac{${k}}{100}$ but $${nf(k/1000)} = \\dfrac{${k}}{1000}$.`,`Putting the digit in the denominator. $\\dfrac{1}{${k}00}$ is not ${k} hundredths.`]]]};
}}
