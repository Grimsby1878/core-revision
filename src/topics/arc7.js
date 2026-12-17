{id:'arc7',name:'Arcs and Sectors 7',sub:'Sector with fixed perimeter or area: optimise with calculus',gen(){
  const typ=R(2),fig=secFig(5,1.6,{rTxt:'r',tTxt:'θ'});
  if(typ===0){const P=RI(8,40)*2,u=['cm','m'][R(2)],Pq=fr(P,4),Am=fr(P*P,16);
    return{q:[`A piece of wire of length ${P} ${u} is bent to form the perimeter of a sector of a circle of radius $r$ ${u} and angle $\\theta$ radians.`,{html:fig},
      {t:`a) Show that the area of the sector, $A$ ${u}$^2$, is given by $A = ${P/2}r - r^2$`,m:3},{t:'b) Use calculus to find the value of $r$ for which $A$ is a maximum, and find this maximum area.',m:4},
      {t:'c) Justify that this value gives a maximum.',m:1},{t:'d) Find the angle $\\theta$ for the maximum area.',m:1}],
    p:[['A','Area formula',['Perimeter:',`$$2r + r\\theta = ${P} \\;\\Rightarrow\\; \\theta = \\frac{${P} - 2r}{r}$$`,'$$A = \\tfrac{1}{2}r^2\\theta$$',`$$A = \\tfrac{1}{2}r^2 \\times \\frac{${P} - 2r}{r} = \\tfrac{1}{2}r(${P} - 2r)$$`,`$$A = ${P/2}r - r^2$$`]],
     ['B','Maximum',[`$$\\frac{dA}{dr} = ${P/2} - 2r$$`,`$$${P/2} - 2r = 0 \\;\\Rightarrow\\; r = ${Pq}$$`,`$$A = ${P/2} \\times ${Pq} - \\left(${Pq}\\right)^2 = ${Am}\\text{ ${u}}^2$$`]],
     ['C','Justify',['$$\\frac{d^2A}{dr^2} = -2 < 0$$','So this is a maximum.']],
     ['D','Angle',[`$$\\theta = \\frac{${P} - 2 \\times ${Pq}}{${Pq}} = 2\\text{ radians}$$`]]]}}
  const s=RI(3,12),A=s*s;
  return{q:[`A sector of a circle has radius $r$ cm and angle $\\theta$ radians. The area of the sector is ${A} cm$^2$.`,{html:fig},
    {t:`a) Show that the perimeter of the sector, $P$ cm, is given by $P = 2r + \\frac{${2*A}}{r}$`,m:3},{t:'b) Use calculus to find the minimum value of $P$.',m:4},
    {t:'c) Justify that this is a minimum.',m:1},{t:'d) Find $\\theta$ when $P$ is a minimum.',m:1}],
  p:[['A','Perimeter formula',['Area:',`$$\\tfrac{1}{2}r^2\\theta = ${A} \\;\\Rightarrow\\; \\theta = \\frac{${2*A}}{r^2}$$`,'$$P = 2r + r\\theta$$',`$$P = 2r + r \\times \\frac{${2*A}}{r^2} = 2r + \\frac{${2*A}}{r}$$`]],
   ['B','Minimum',[`$$P = 2r + ${2*A}r^{-1}$$`,`$$\\frac{dP}{dr} = 2 - ${2*A}r^{-2}$$`,`$$2 - \\frac{${2*A}}{r^2} = 0 \\;\\Rightarrow\\; r^2 = ${A} \\;\\Rightarrow\\; r = ${s}$$`,`$$P = 2 \\times ${s} + \\frac{${2*A}}{${s}} = ${4*s}\\text{ cm}$$`]],
   ['C','Justify',[`$$\\frac{d^2P}{dr^2} = ${4*A}r^{-3}$$`,`When $r = ${s}$: $\\frac{d^2P}{dr^2} = \\frac{${4*A}}{${s**3}} > 0$`,'So this is a minimum.']],
   ['D','Angle',[`$$\\theta = \\frac{${2*A}}{${s}^2} = 2\\text{ radians}$$`]]]};
}}
