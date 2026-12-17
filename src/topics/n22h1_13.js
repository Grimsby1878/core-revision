{id:'n22h1_13',subj:'y11',cls:true,qn:13,name:'Q13: Adding a recurring decimal',sub:'A recurring decimal plus a terminating decimal (1 mark)',gen(){
  let a,b,c;do{a=R(6)+1;b=R(8)+1;c=[R(4)+1,R(8)+1,R(8)+1]}while(a===b||a+c[0]>9||b+c[1]>9||b+c[2]>9||c[1]===c[2]||b+c[2]===b);
  const x=a+c[0],y=b+c[1],z=b+c[2],C=`0.${x}${y}${z}\\dot{${b}}`,o=mcq(`$${C}$`,[`$0.${x}${y}${c[2]}$`,`$0.${x}${y}${z}$`,`$0.${x}\\dot{${y}}\\dot{${z}}$`]);
  return{q:[`Work out $\\quad 0.${a}\\dot{${b}} + 0.${c.join('')}$`,{t:'Choose the correct answer.',m:1},{html:o.html}],
  p:[['A','Answer',['Write out enough decimal places and line up the decimal points:',`$$\\begin{array}{r}0.${a}${b}${b}${b}${b}\\ldots\\\\ +\\ 0.${c.join('')}00\\phantom{\\ldots}\\\\ \\hline 0.${x}${y}${z}${b}${b}\\ldots\\end{array}$$`,`$= ${C}$`,`Answer: ${o.l} (B1)`]],
     ['X','Mistakes and misconceptions',[`Treating $0.${a}\\dot{${b}}$ as $0.${a}${b}$. The ${b} carries on for ever.`,'Stopping after three decimal places, so the recurring part is lost.','Putting a dot on digits that do not repeat.']]]};
}}
