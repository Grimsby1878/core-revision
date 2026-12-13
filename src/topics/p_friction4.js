{id:'p_friction4',subj:'phys',name:'Friction 4',sub:'Horizontal force: constant velocity down a slope',gen(){
  const slope=(deg,arr,alab)=>{const t=deg*Math.PI/180,L=230,x0=40,y0=200,xt=x0+L*Math.cos(t),yt=y0-L*Math.sin(t),f=v=>v.toFixed(1);
    const mx=x0+0.55*L*Math.cos(t),my=y0-0.55*L*Math.sin(t),cx=mx-13*Math.sin(t),cy=my-13*Math.cos(t);
    let b=`<path d="M${x0} ${y0} H${f(xt)} V${f(yt)} Z" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-width="1.6"/><rect x="${f(cx-12)}" y="${f(cy-12)}" width="24" height="24" fill="currentColor" opacity=".55" transform="rotate(${-deg} ${f(cx)} ${f(cy)})"/><path d="M${x0+34} ${y0} A34 34 0 0 0 ${f(x0+34*Math.cos(t))} ${f(y0-34*Math.sin(t))}" fill="none" stroke="currentColor"/><text x="${x0+40}" y="${y0-6}" font-size="12">${alab||deg+'°'}</text>`;
    let X0=0,X1=xt+20,Y0=Math.min(yt,0)-10,Y1=y0+12;
    for(const a of arr){const u=a[0]*Math.PI/180,dx=Math.cos(u),dy=-Math.sin(u),l=a[1]||50,k=a[3]?-1:1,sx=a[3]?cx-(16+l)*dx:cx+16*dx,sy=a[3]?cy-(16+l)*dy:cy+16*dy,ex=a[3]?cx-16*dx:cx+(16+l)*dx,ey=a[3]?cy-16*dy:cy+(16+l)*dy,lx=a[3]?sx-14*dx:ex+14*dx,ly=(a[3]?sy-14*dy:ey+14*dy)+4;
      b+=`<line x1="${f(sx)}" y1="${f(sy)}" x2="${f(ex)}" y2="${f(ey)}" stroke="currentColor" stroke-width="1.6"/><path d="M${f(ex)} ${f(ey)} l${f(-8*dx-4*dy)} ${f(-8*dy+4*dx)} l${f(8*dy)} ${f(-8*dx)}z" fill="currentColor"/><text x="${f(lx)}" y="${f(ly)}" font-size="12" text-anchor="middle">${a[2]}</text>`;
      X0=Math.min(X0,lx-40);X1=Math.max(X1,lx+40);Y0=Math.min(Y0,ly-14);Y1=Math.max(Y1,ly+6);}
    return svgWrap([f(X0),f(Y0),f(X1-X0),f(Y1-Y0)],b)};
  let a1,a3,a6,a7;
  do{a1=(R(15)+20)/10;a3=(R(300)+100)/1000;a6=R(5)+1;a7=R(7)+3;}while(!(a7>a6&&a6/a7>a3+0.05));
  const g=gcd(a6,a7),c2=Math.atan(a6/a7),c3=rd(c2*180/Math.PI,1);
  const b1=rd(Math.sin(c2),4),b2=rd(a1*9.8*Math.cos(c2),4),b3=rd(Math.sin(c2)*a3,4),b4=rd(b2*a3,4);
  const b5=a1*9.8*Math.sin(c2)-b4,b6=Math.cos(c2)+b3,b7=rd(b5/b6,1);
  const pic=slope(c3,[[270,50,`${a1}g`],[90+c3,45,'R'],[c3,45,'F'],[0,50,'P',1]],'α');
  return{q:[{html:pic},`A particle of mass ${a1} kg is moving down a rough plane inclined at α to the horizontal, where $\\tan\\alpha = ${fr(a6,a7)}$.`,'A horizontal force of magnitude P N acts on the particle towards the plane, as shown.',`Given that the coefficient of friction is ${a3} and that the particle moves at constant velocity, calculate the value of P. (7 marks)`],
  p:[['A','Normal reaction and friction',[`$\\tan\\alpha = ${fr(a6,a7)}$, so $\\alpha = ${c3}^\\circ$`,'Resolving perpendicular to the slope:',`$$R = P\\sin\\alpha + ${a1}g\\cos\\alpha = ${b1}P + ${b2}$$`,'The particle is sliding, so $F = \\mu R$:',`$$F = ${a3}(${b1}P + ${b2}) = ${b3}P + ${b4}$$`]],
     ['B','Value of P',['Constant velocity, so a = 0. The weight component acts down the slope; the component of P and the friction act up the slope:',`$$${a1}g\\sin\\alpha - P\\cos\\alpha - (${b3}P + ${b4}) = 0$$`,`$$P(\\cos\\alpha + ${b3}) = ${a1}g\\sin\\alpha - ${b4}$$`,`$$P = \\frac{${a1}g\\sin\\alpha - ${b4}}{\\cos\\alpha + ${b3}} = ${b7}\\text{ N}$$`]]]};
}}
