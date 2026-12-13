{id:'par2',name:'Parametric Equations 2',sub:'Parametric differentiation and the normal',gen(){
  const p=RI(1,4),qC=RI(-5,5),r=RI(1,3),kk=RI(1,2),s=3*r*kk*kk;let t0=0;while(!(t0!==0&&ab(t0)!==kk))t0=RI(-3,3);
  const xt=poly([[p,'t^2'],[qC,'']]),yt=poly([[r,'t^3'],[-s,'t']]),x0=p*t0*t0+qC,y0=r*t0**3-s*t0,nm=3*r*t0*t0-s,dm=2*p*t0,dy=poly([[3*r,'t^2'],[-s,'']]);
  let g=gcd(3*r,2*p);const dy2=g>1?`\\frac{${poly([[3*r/g,'t^2'],[-s/g,'']])}}{${2*p/g===1?'':2*p/g}t}`:'';
  let la=dm,lb=nm,lc=-(dm*x0+nm*y0);g=gcd(gcd(la,lb),lc);la/=g;lb/=g;lc/=g;if(la<0){la=-la;lb=-lb;lc=-lc}
  const gx=p*kk*kk+qC,yy=2*r*kk**3,sh=v=>v===0?'':v>0?` - ${v}`:` + ${-v}`;
  return{q:['The curve $C$ has parametric equations',`$$x = ${xt},\\quad y = ${yt},\\quad t \\in \\mathbb{R}$$`,{t:'a) Find $\\dfrac{dy}{dx}$ in terms of $t$.',m:2},`The point $P$ lies on $C$ where $t = ${t0}$.`,
    {t:'b) Find an equation of the normal to $C$ at $P$, giving your answer in the form $ax + by + c = 0$, where $a$, $b$ and $c$ are integers.',m:5},{t:'c) Find the coordinates of the points on $C$ where $\\dfrac{dy}{dx} = 0$.',m:3}],
  p:[['A','dy/dx',[`$$\\frac{dx}{dt} = ${2*p}t\\qquad \\frac{dy}{dt} = ${dy}$$`,'$$\\frac{dy}{dx} = \\frac{dy}{dt} \\div \\frac{dx}{dt}$$',`$$\\frac{dy}{dx} = \\frac{${dy}}{${2*p}t}${dy2?` = ${dy2}`:''}$$`]],
   ['B','Normal',[`When $t = ${t0}$:`,`$$x = ${p===1?'':p}(${t0})^2${qC?(qC>0?` + ${qC}`:` - ${-qC}`):''} = ${x0}$$`,`$$y = ${r===1?'':r}(${t0})^3 - ${s}(${t0}) = ${y0}$$`,
    `Gradient of tangent $= \\dfrac{${nm}}{${dm}} = ${fr(nm,dm)}$`,`Gradient of normal $= ${fr(-dm,nm)}$`,`$$y${sh(y0)} = ${fr(-dm,nm)}(x${sh(x0)})$$`,`$$${poly([[la,'x'],[lb,'y'],[lc,'']])} = 0$$`]],
   ['C','Stationary points',['$\\dfrac{dy}{dx} = 0$ when the numerator is 0',`$$${dy} = 0$$`,`$$t^2 = ${kk*kk}$$`,`$t = \\pm${kk}$ ($\\dfrac{dx}{dt} \\ne 0$ here)`,`$t = ${kk}$: $x = ${gx}$, $y = ${-yy}$`,`$t = -${kk}$: $x = ${gx}$, $y = ${yy}$`,
    `$$(${gx}, ${-yy})\\ \\text{and}\\ (${gx}, ${yy})$$`]]]};
}}
