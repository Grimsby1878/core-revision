{id:'n22h1_15',subj:'y11',cls:true,qn:15,name:'Q15: Show it simplifies to an integer',sub:'Expanding brackets and collecting terms (4 marks)',gen(){
  const nz=n=>(R(n)+1)*(R(2)?1:-1);let a,b,c,d,e,f,g,h,k,M;
  do{a=R(4)+1;b=nz(6);c=R(3)+1;d=nz(6);f=nz(5);g=R(6)+2;e=a*c+g;M=a*d+b*c;h=-(M+e*f)/g;k=nz(6)}while(a*c===1||!Number.isInteger(h)||h===0||ab(h)>9||b*d+g*k===0||M===0||(b>0&&d>0&&f<0&&h>0)||ab(e*f)>60);
  const ans=b*d+g*k,A=poly([[a,'x'],[b,'']]),C=poly([[c,'x'],[d,'']]),F0=poly([[1,'x'],[-f,'']]),G=poly([[1,'x^2'],[h,'x'],[k,'']]);
  const t1=poly([[a*c,'x^2'],[a*d,'x'],[b*c,'x'],[b*d,'']]),t2=poly([[-e,'x^2'],[e*f,'x']]),t3=poly([[g,'x^2'],[g*h,'x'],[g*k,'']]);
  const xs=[a*d,b*c,e*f,g*h];
  return{q:[{t:`Show that $\\;(${A})(${C}) - ${e}x(${F0}) + ${g}(${G})\\;$ simplifies to an integer.`,m:4}],
  p:[['A','Answer',[`$(${A})(${C}) = ${t1}$ M1`,`$-${e}x(${F0}) = ${t2}$`,`$${g}(${G}) = ${t3}$ M1 (both expansions)`,`All terms correct A1`,`$x^2$ terms: $${poly([[a*c,''],[-e,''],[g,'']])} = 0$`,`$x$ terms: $${poly(xs.map(v=>[v,'']))} = 0$`,`Numbers: $${poly([[b*d,''],[g*k,'']])} = ${ans}$`,`The expression equals $${ans}$, which is an integer. A1`]],
     ['X','Mistakes and misconceptions',[`Sign errors with $-${e}x$: it multiplies both terms in the bracket, so $-${e}x \\times ${neg(-f)} = ${poly([[e*f,'x']])}$.`,'Missing one of the four terms when expanding the double brackets.','Jumping to the answer. "Show that" needs every step written down.']]]};
}}
