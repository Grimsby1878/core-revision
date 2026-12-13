{id:'p_circular5',subj:'phys',name:'Circular Motion 5',sub:'Orbit of the Hubble Space Telescope',gen(){
  const a1=R(10)+90,a2=(R(10)+10)/10;
  const b1=rd(2*Math.PI/(60*a1),5),G=6.67e-11,M=5.9722e24,b5=Math.round(Math.cbrt(G*M/(b1*b1))),b7=Math.round(a2*1e4*b5*b1*b1);
  const sci=(x,d)=>{const e=Math.floor(Math.log10(x));return `${rd(x/10**e,d).toFixed(d)}\\times 10^{${e}}`};
  return{q:[`The Hubble Space Telescope was launched in 1990 into a circular orbit near the Earth. In this question it travels around the Earth once every ${a1} minutes (a made-up value).`,'a) Calculate the angular speed of the telescope, stating an appropriate unit. (3 marks)','b) Calculate the radius of the orbit of the telescope. (3 marks)',`c) The mass of the telescope is ${a2} × 10⁴ kg. Calculate the magnitude of the centripetal force that acts on it. (2 marks)`,'Mass of the Earth = 5.9722 × 10²⁴ kg; G = 6.67 × 10⁻¹¹ N m² kg⁻²'],
  p:[['A','Angular speed',['$\\omega = \\dfrac{2\\pi}{T}$, where T is the time for one orbit in seconds',`$$\\omega = \\frac{2\\pi}{${a1} \\times 60} = ${b1}\\text{ rad s}^{-1}$$`]],
     ['B','Radius of orbit',['Gravitational force = centripetal force','$$\\frac{GMm}{r^2} = mr\\omega^2 \\;\\Rightarrow\\; r^3 = \\frac{GM}{\\omega^2}$$','(G = gravitational constant, M = mass of the Earth, m = mass of the telescope)',`$$r^3 = \\frac{6.67\\times 10^{-11} \\times 5.9722\\times 10^{24}}{${b1}^2}$$`,`$$r = ${sci(b5,3)}\\text{ m}$$`]],
     ['C','Centripetal force',['$$F = mr\\omega^2$$',`$$F = ${a2}\\times 10^4 \\times ${sci(b5,3)} \\times ${b1}^2 = ${sci(b7,3)}\\text{ N}$$`]]]};
}}
