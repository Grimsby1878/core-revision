{id:'int21',name:'Integration 21',sub:'Integrating powers including a half',gen(){
  let a1,a2;do{a1=(R(5)+2)*3;a2=R(7)+2}while(a1===a2);const b1=a1*2/3;
  return{q:['Find',`$$\\int \\left(x^4 - ${a1}x^{\\frac{1}{2}} - ${a2}\\right)dx$$`,{t:'giving your answer in its simplest form.',m:4}],
  p:[['A','Integral',[`$$\\int \\left(x^4 - ${a1}x^{\\frac{1}{2}} - ${a2}\\right)dx = \\tfrac{1}{5}x^5 - ${b1}x^{\\frac{3}{2}} - ${a2}x + c$$`]]]};
}}
