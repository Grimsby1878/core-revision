{id:'diff15',name:'Differentiation 15',sub:'Connected rates of change',gen(){
  const sph=Math.random()<0.5,k=RI(2,20)*10,r0=RI(2,12);let r1=r0;while(r1===r0)r1=RI(2,12);
  const sf=x=>+x.toPrecision(3),red=(n,d)=>{const g=gcd(n,d);return[n/g,d/g]},pf=(n,d)=>{[n,d]=red(n,d);return d===1?`\\frac{${n}}{\\pi}`:`\\frac{${n}}{${d}\\pi}`},F=(n,d)=>fr(n,d),u='\\text{ cm s}^{-1}';
  if(sph){const ex=pf(k,4*r0*r0),[mN,mD]=red(k,4*r1*r1),mS=pf(k,4*r1*r1);
    return{q:['A spherical balloon is being inflated.',`The volume of the balloon increases at a constant rate of ${k} cm³ s⁻¹.`,'$$V = \\tfrac{4}{3}\\pi r^3,\\qquad S = 4\\pi r^2$$',
      {t:`a) Find the rate at which the radius is increasing when the radius is ${r0} cm.`,m:4},{t:'b) Find the rate at which the surface area is increasing at this instant.',m:2},
      {t:`c) Find the radius at the instant when the radius is increasing at $${mS}$ cm s⁻¹.`,m:3}],
    p:[['A','dr/dt',['$V = \\tfrac{4}{3}\\pi r^3$, so $\\dfrac{dV}{dr} = 4\\pi r^2$','$$\\frac{dV}{dt} = \\frac{dV}{dr} \\times \\frac{dr}{dt}$$',`$$${k} = 4\\pi r^2 \\times \\frac{dr}{dt}$$`,
      `$$\\frac{dr}{dt} = \\frac{${k}}{4\\pi r^2}$$`,`$r = ${r0}$: $\\dfrac{dr}{dt} = \\dfrac{${k}}{4\\pi \\times ${r0*r0}}$`,`$$= ${ex} = ${sf(k/(4*Math.PI*r0*r0))}${u}$$`]],
     ['B','dS/dt',['$S = 4\\pi r^2$, so $\\dfrac{dS}{dr} = 8\\pi r$','$$\\frac{dS}{dt} = \\frac{dS}{dr} \\times \\frac{dr}{dt}$$',`$$= 8\\pi \\times ${r0} \\times ${ex}$$`,
      `$$= ${F(2*k,r0)}\\text{ cm}^2\\text{ s}^{-1}${(2*k)%r0?`\\ (${sf(2*k/r0)})`:''}$$`]],
     ['C','Radius',[`$$\\frac{dr}{dt} = \\frac{${k}}{4\\pi r^2} = ${mS}$$`,`Cancel $\\pi$: $\\dfrac{${k}}{4r^2} = ${F(mN,mD)}$`,`$$r^2 = \\frac{${k} \\times ${mD}}{4 \\times ${mN}} = ${r1*r1}$$`,`$$r = ${r1}\\text{ cm}$$`]]]}}
  const [mN,mD]=red(k,3*r1*r1),mS=F(k,3*r1*r1);
  return{q:['A metal cube is being heated so that it expands.','The length of each edge is $x$ cm.',`The volume of the cube increases at a constant rate of ${k} cm³ s⁻¹.`,
    {t:`a) Find the rate at which $x$ is increasing when $x = ${r0}$.`,m:4},{t:'b) Find the rate at which the surface area is increasing at this instant.',m:2},
    {t:`c) Find the value of $x$ at the instant when $x$ is increasing at $${mS}$ cm s⁻¹.`,m:3}],
  p:[['A','dx/dt',['$V = x^3$, so $\\dfrac{dV}{dx} = 3x^2$','$$\\frac{dV}{dt} = \\frac{dV}{dx} \\times \\frac{dx}{dt}$$',`$$${k} = 3x^2 \\times \\frac{dx}{dt}$$`,`$$\\frac{dx}{dt} = \\frac{${k}}{3x^2}$$`,
    `$x = ${r0}$: $\\dfrac{dx}{dt} = \\dfrac{${k}}{3 \\times ${r0*r0}}$`,`$$= ${F(k,3*r0*r0)} = ${sf(k/(3*r0*r0))}${u}$$`]],
   ['B','dS/dt',['$S = 6x^2$, so $\\dfrac{dS}{dx} = 12x$','$$\\frac{dS}{dt} = \\frac{dS}{dx} \\times \\frac{dx}{dt}$$',`$$= 12 \\times ${r0} \\times ${F(k,3*r0*r0)}$$`,
    `$$= ${F(4*k,r0)}\\text{ cm}^2\\text{ s}^{-1}${(4*k)%r0?`\\ (${sf(4*k/r0)})`:''}$$`]],
   ['C','Value of x',[`$$\\frac{dx}{dt} = \\frac{${k}}{3x^2} = ${mS}$$`,`$$x^2 = \\frac{${k} \\times ${mD}}{3 \\times ${mN}} = ${r1*r1}$$`,`$$x = ${r1}\\text{ cm}$$`]]]};
}}
