{id:'p_young1',subj:'phys',name:"Young's Modulus 1",sub:'Rod stretched by a hanging block',gen(){
  const sf=(x,s)=>{const e=Math.floor(Math.log10(Math.abs(x)));return `${nf(rd(x/10**e,s-1))}\\times 10^{${e}}`};
  const aa1=R(200)+150,aa2=(R(20)+15)/10,aa3=(R(20)+5)/100,aa4=R(10)+60,aa6=(R(35)+45)*10,aa5=aa3/200;
  const b1=rd(aa1*9.8,2),b3=rd(Math.PI*aa5*aa5,11),b6=rd(b1*aa2/(aa4*1e9*b3),8),b7=rd(b6/aa2,8),b8=rd(b6/aa2*100,3),b9=Math.floor(b1/b3+0.5),c1=Math.floor(b9/1e7+0.5),brk=c1>aa6;
  return{q:[`A ${aa1} kg block hangs from a cylindrical rod ${aa2} m long with a diameter of ${aa3} cm. The Young modulus of the rod's material is ${aa4} × 10⁹ Pa.`,'a) What is the change in length of the rod?','b) Calculate the tensile strain of the rod.','c) What tensile stress is applied to the rod?',`d) The tensile strength of the material is ${aa6} × 10⁷ Pa. Does the rod break?`],
  p:[['A','Extension',[`$$F = ${aa1}g = ${b1}\\text{ N},\\quad r = ${aa5}\\text{ m}$$`,`$$A = \\pi\\times${aa5}^2 = ${sf(b3,4)}\\text{ m}^2$$`,'$$E = \\frac{FL}{Ax} \\;\\Rightarrow\\; x = \\frac{FL}{EA}$$',`$$x = \\frac{${b1}\\times${aa2}}{${aa4}\\times 10^9\\times ${sf(b3,4)}} = ${sf(b6,4)}\\text{ m}$$`]],
     ['B','Strain',[`$$\\text{strain} = \\frac{x}{L} = \\frac{${sf(b6,4)}}{${aa2}} = ${sf(b7,4)}\\;(${b8}\\%)$$`]],
     ['C','Stress',[`$$\\text{stress} = \\frac{F}{A} = \\frac{${b1}}{${sf(b3,4)}} = ${sf(b9,3)}\\text{ Pa}$$`]],
     ['D','Does it break?',[`Stress ≈ ${c1} × 10⁷ Pa; tensile strength = ${aa6} × 10⁷ Pa.`,brk?'Yes, the rod will break, because the stress is greater than the tensile strength.':'No, the rod will not break, because the stress is less than the tensile strength.']]]};
}}
