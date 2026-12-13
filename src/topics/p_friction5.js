{id:'p_friction5',subj:'phys',name:'Friction 5',sub:'Pulled up a rough slope at an angle',gen(){
  const slope=(deg,arr,alab)=>{const t=deg*Math.PI/180,L=230,x0=40,y0=200,xt=x0+L*Math.cos(t),yt=y0-L*Math.sin(t),f=v=>v.toFixed(1);
    const mx=x0+0.55*L*Math.cos(t),my=y0-0.55*L*Math.sin(t),cx=mx-13*Math.sin(t),cy=my-13*Math.cos(t);
    let b=`<path d="M${x0} ${y0} H${f(xt)} V${f(yt)} Z" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-width="1.6"/><rect x="${f(cx-12)}" y="${f(cy-12)}" width="24" height="24" fill="currentColor" opacity=".55" transform="rotate(${-deg} ${f(cx)} ${f(cy)})"/><path d="M${x0+34} ${y0} A34 34 0 0 0 ${f(x0+34*Math.cos(t))} ${f(y0-34*Math.sin(t))}" fill="none" stroke="currentColor"/><text x="${x0+40}" y="${y0-6}" font-size="12">${alab||deg+'°'}</text>`;
    let X0=0,X1=xt+20,Y0=Math.min(yt,0)-10,Y1=y0+12;
    for(const a of arr){const u=a[0]*Math.PI/180,dx=Math.cos(u),dy=-Math.sin(u),l=a[1]||50,k=a[3]?-1:1,sx=a[3]?cx-(16+l)*dx:cx+16*dx,sy=a[3]?cy-(16+l)*dy:cy+16*dy,ex=a[3]?cx-16*dx:cx+(16+l)*dx,ey=a[3]?cy-16*dy:cy+(16+l)*dy,lx=a[3]?sx-14*dx:ex+14*dx,ly=(a[3]?sy-14*dy:ey+14*dy)+4;
      b+=`<line x1="${f(sx)}" y1="${f(sy)}" x2="${f(ex)}" y2="${f(ey)}" stroke="currentColor" stroke-width="1.6"/><path d="M${f(ex)} ${f(ey)} l${f(-8*dx-4*dy)} ${f(-8*dy+4*dx)} l${f(8*dy)} ${f(-8*dx)}z" fill="currentColor"/><text x="${f(lx)}" y="${f(ly)}" font-size="12" text-anchor="middle">${a[2]}</text>`;
      X0=Math.min(X0,lx-40);X1=Math.max(X1,lx+40);Y0=Math.min(Y0,ly-14);Y1=Math.max(Y1,ly+6);}
    return svgWrap([f(X0),f(Y0),f(X1-X0),f(Y1-Y0)],b)};
  let a1,a2,a3,a4,a5,b1,b2,b6;
  do{a1=(R(20)+50)/100;a2=R(15)+20;a3=(R(30)+50)/10;a4=R(15)+20;a5=(R(300)+100)/1000;const t=a2*Math.PI/180,u=a4*Math.PI/180;
    b1=rd(a1*9.8*Math.cos(t)-a3*Math.sin(u),1);b2=rd(a5*b1,2);b6=rd((a3*Math.cos(u)-a1*9.8*Math.sin(t)-b2)/a1,2);}while(!(b6>0&&b1>0));
  const pic=slope(a2,[[270,45,`${a1}g`],[90+a2,40,'R'],[180+a2,40,'F'],[a2+a4,55,`${a3} N`]]);
  return{q:[{html:pic},`A particle of mass ${a1} kg is pulled up a rough slope inclined at ${a2}° to the horizontal by a force of ${a3} N.`,`The force acts at an angle of ${a4}° to the slope, as shown.`,`Given that the coefficient of friction is ${a5}, calculate the acceleration of the particle. (7 marks)`],
  p:[['A','Normal reaction',['Resolving perpendicular to the slope:',`$$R + ${a3}\\sin ${a4}^\\circ = ${a1}g\\cos ${a2}^\\circ$$`,`$$R = ${a1}g\\cos ${a2}^\\circ - ${a3}\\sin ${a4}^\\circ = ${b1}\\text{ N}$$`]],
     ['B','Acceleration',['$$F = \\mu R$$',`$$F = ${a5} \\times ${b1} = ${b2}\\text{ N}$$`,'Resolving parallel to the slope (up positive), F = ma:',`$$${a3}\\cos ${a4}^\\circ - ${a1}g\\sin ${a2}^\\circ - ${b2} = ${a1}a$$`,`$$a = ${b6}\\text{ m s}^{-2}$$`]]]};
}}
