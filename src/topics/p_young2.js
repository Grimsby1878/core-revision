{id:'p_young2',subj:'phys',name:"Young's Modulus 2",sub:'Concrete column under a load',gen(){
  const aa1=(R(4)+3)*1000,aa2=R(6)+17,aa3=R(10)+10,aa4=R(6)+17,aa5=aa3/200;
  const b1=rd(aa1*9.8,1),b3=rd(Math.PI*aa5*aa5,6),b4=Math.floor(b1/b3+0.5),b7=String(b4).length-1,b9=rd(b4/10**b7,2),c1=b9*10**b7,c3=rd(c1/(aa2*1e9),6),c4=rd(aa4*1e6*b3,6),c5=Math.floor(c4/9.8+0.5);
  const sci=x=>{const e=Math.floor(Math.log10(x));return `${nf(rd(x/10**e,2))}\\times 10^{${e}}`};
  return{q:[`A ${aa1} kg block rests on a concrete column (E = ${aa2} × 10⁹ N m⁻²) with a diameter of ${aa3} cm.`,'a) What is the compressive stress on the column?','b) Calculate the compressive strain of the column.',`c) The ultimate compressive strength of the column is ${aa4} × 10⁶ N m⁻². What is the maximum force that can be applied without it breaking?`,'d) What is the maximum mass the column can support?'],
  p:[['A','Stress',[`$$F = ${aa1}g = ${b1}\\text{ N},\\quad r = ${aa5}\\text{ m}$$`,`$$A = \\pi\\times${aa5}^2 = ${b3}\\text{ m}^2$$`,`$$\\text{stress} = \\frac{F}{A} = \\frac{${b1}}{${b3}} = ${b4}\\text{ N m}^{-2} \\approx ${b9}\\times 10^{${b7}}\\text{ N m}^{-2}$$`]],
     ['B','Strain',[`$$\\text{strain} = \\frac{\\text{stress}}{E} = \\frac{${b9}\\times 10^{${b7}}}{${aa2}\\times 10^9} = ${sci(c3)}$$`]],
     ['C','Maximum force',['Compressive strength = maximum force ÷ area, so',`$$F_{max} = ${aa4}\\times 10^6\\times${b3} = ${c4}\\text{ N}$$`]],
     ['D','Maximum mass',[`$$m = ${c4}\\div 9.8 = ${c5}\\text{ kg}$$`]]]};
}}
