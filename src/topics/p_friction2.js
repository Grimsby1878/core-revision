{id:'p_friction2',subj:'phys',name:'Friction 2',sub:'Force P up a slope while sliding down',gen(){
  const slope=(deg,arr,alab)=>{const t=deg*Math.PI/180,L=230,x0=40,y0=200,xt=x0+L*Math.cos(t),yt=y0-L*Math.sin(t),f=v=>v.toFixed(1);
    const mx=x0+0.55*L*Math.cos(t),my=y0-0.55*L*Math.sin(t),cx=mx-13*Math.sin(t),cy=my-13*Math.cos(t);
    let b=`<path d="M${x0} ${y0} H${f(xt)} V${f(yt)} Z" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-width="1.6"/><rect x="${f(cx-12)}" y="${f(cy-12)}" width="24" height="24" fill="currentColor" opacity=".55" transform="rotate(${-deg} ${f(cx)} ${f(cy)})"/><path d="M${x0+34} ${y0} A34 34 0 0 0 ${f(x0+34*Math.cos(t))} ${f(y0-34*Math.sin(t))}" fill="none" stroke="currentColor"/><text x="${x0+40}" y="${y0-6}" font-size="12">${alab||deg+'°'}</text>`;
    let X0=0,X1=xt+20,Y0=Math.min(yt,0)-10,Y1=y0+12;
    for(const a of arr){const u=a[0]*Math.PI/180,dx=Math.cos(u),dy=-Math.sin(u),l=a[1]||50,k=a[3]?-1:1,sx=a[3]?cx-(16+l)*dx:cx+16*dx,sy=a[3]?cy-(16+l)*dy:cy+16*dy,ex=a[3]?cx-16*dx:cx+(16+l)*dx,ey=a[3]?cy-16*dy:cy+(16+l)*dy,lx=a[3]?sx-14*dx:ex+14*dx,ly=(a[3]?sy-14*dy:ey+14*dy)+4;
      b+=`<line x1="${f(sx)}" y1="${f(sy)}" x2="${f(ex)}" y2="${f(ey)}" stroke="currentColor" stroke-width="1.6"/><path d="M${f(ex)} ${f(ey)} l${f(-8*dx-4*dy)} ${f(-8*dy+4*dx)} l${f(8*dy)} ${f(-8*dx)}z" fill="currentColor"/><text x="${f(lx)}" y="${f(ly)}" font-size="12" text-anchor="middle">${a[2]}</text>`;
      X0=Math.min(X0,lx-40);X1=Math.max(X1,lx+40);Y0=Math.min(Y0,ly-14);Y1=Math.max(Y1,ly+6);}
    return svgWrap([f(X0),f(Y0),f(X1-X0),f(Y1-Y0)],b)};
  let a1,a2,a3,a5,t,b1,b2,b3;
  do{a1=(R(15)+11)/10;a2=R(15)+15;a3=(R(10)+15)/100;a5=(R(300)+100)/1000;t=a2*Math.PI/180;
    b2=rd(a1*9.8*Math.cos(t),1);b3=rd(a5*b2,2);b1=rd(a1*9.8*Math.sin(t)-a1*a3-b3,2);}while(b1<0.5);
  const pic=slope(a2,[[270,50,`${a1}g`],[90+a2,45,'R'],[a2,50,'P'],[a2+150,0,''],[180+a2,40,`a = ${a3}`]].filter(x=>x[1]));
  return{q:[{html:pic},`A particle of mass ${a1} kg is sliding down a rough slope that is inclined at ${a2}° to the horizontal.`,'A force of magnitude P N acts parallel to the slope, pulling the particle up the slope.',`The acceleration of the particle is ${a3} m s⁻² down the slope, and the coefficient of friction between the particle and the slope is ${a5}.`,'Find the value of P. (4 marks)'],
  p:[['A','Normal reaction and friction',['Resolving perpendicular to the slope:',`$$R = ${a1}g\\cos ${a2}^\\circ = ${b2}\\text{ N}$$`,'The particle slides down, so friction is limiting and acts up the slope:',`$$F = \\mu R = ${a5} \\times ${b2} = ${b3}\\text{ N}$$`]],
     ['B','Value of P',['Resolving parallel to the slope (down positive), F = ma:',`$$${a1}g\\sin ${a2}^\\circ - ${b3} - P = ${a1} \\times ${a3}$$`,`$$P = ${a1}g\\sin ${a2}^\\circ - ${b3} - ${nf(a1*a3)} = ${b1}\\text{ N}$$`]]]};
}}
