{id:'p_friction1',subj:'phys',name:'Friction 1',sub:'Particle accelerating down a rough slope',gen(){
  const slope=(deg,arr,alab)=>{const t=deg*Math.PI/180,L=230,x0=40,y0=200,xt=x0+L*Math.cos(t),yt=y0-L*Math.sin(t),f=v=>v.toFixed(1);
    const mx=x0+0.55*L*Math.cos(t),my=y0-0.55*L*Math.sin(t),cx=mx-13*Math.sin(t),cy=my-13*Math.cos(t);
    let b=`<path d="M${x0} ${y0} H${f(xt)} V${f(yt)} Z" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-width="1.6"/><rect x="${f(cx-12)}" y="${f(cy-12)}" width="24" height="24" fill="currentColor" opacity=".55" transform="rotate(${-deg} ${f(cx)} ${f(cy)})"/><path d="M${x0+34} ${y0} A34 34 0 0 0 ${f(x0+34*Math.cos(t))} ${f(y0-34*Math.sin(t))}" fill="none" stroke="currentColor"/><text x="${x0+40}" y="${y0-6}" font-size="12">${alab||deg+'°'}</text>`;
    let X0=0,X1=xt+20,Y0=Math.min(yt,0)-10,Y1=y0+12;
    for(const a of arr){const u=a[0]*Math.PI/180,dx=Math.cos(u),dy=-Math.sin(u),l=a[1]||50,k=a[3]?-1:1,sx=a[3]?cx-(16+l)*dx:cx+16*dx,sy=a[3]?cy-(16+l)*dy:cy+16*dy,ex=a[3]?cx-16*dx:cx+(16+l)*dx,ey=a[3]?cy-16*dy:cy+(16+l)*dy,lx=a[3]?sx-14*dx:ex+14*dx,ly=(a[3]?sy-14*dy:ey+14*dy)+4;
      b+=`<line x1="${f(sx)}" y1="${f(sy)}" x2="${f(ex)}" y2="${f(ey)}" stroke="currentColor" stroke-width="1.6"/><path d="M${f(ex)} ${f(ey)} l${f(-8*dx-4*dy)} ${f(-8*dy+4*dx)} l${f(8*dy)} ${f(-8*dx)}z" fill="currentColor"/><text x="${f(lx)}" y="${f(ly)}" font-size="12" text-anchor="middle">${a[2]}</text>`;
      X0=Math.min(X0,lx-40);X1=Math.max(X1,lx+40);Y0=Math.min(Y0,ly-14);Y1=Math.max(Y1,ly+6);}
    return svgWrap([f(X0),f(Y0),f(X1-X0),f(Y1-Y0)],b)};
  const a1=(R(15)+11)/10,a2=R(15)+25,a3=(R(10)+5)/10,t=a2*Math.PI/180;
  const b1=rd(a1*9.8*Math.sin(t)-a1*a3,1),b2=rd(a1*9.8*Math.cos(t),1),b3=rd((a1*9.8*Math.sin(t)-a1*a3)/(a1*9.8*Math.cos(t)),3);
  const pic=slope(a2,[[270,50,`${a1}g`],[90+a2,45,'R'],[a2,45,'F'],[180+a2,40,`a = ${a3}`]]);
  return{q:[{html:pic},`A particle of mass ${a1} kg is sliding down a rough slope that is inclined at ${a2}° to the horizontal.`,`Given that the acceleration of the particle is ${a3} m s⁻², find the coefficient of friction between the particle and the slope. (6 marks)`],
  p:[['A','Friction',['Resolving parallel to the slope (down the slope positive), F = ma:',`$$${a1}g\\sin ${a2}^\\circ - F = ${a1} \\times ${a3}$$`,`$$F = ${a1}g\\sin ${a2}^\\circ - ${nf(a1*a3)} = ${b1}\\text{ N}$$`]],
     ['B','Coefficient of friction',['Resolving perpendicular to the slope:',`$$R = ${a1}g\\cos ${a2}^\\circ = ${b2}\\text{ N}$$`,'Sliding, so friction is limiting: $F = \\mu R$',`$$\\mu = \\frac{F}{R} = \\frac{${b1}}{${b2}} = ${b3}$$`]]]};
}}
