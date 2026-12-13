{id:'p_friction7',subj:'phys',name:'Friction 7',sub:'Block held by a horizontal force, then released',gen(){
  const slope=(deg,arr,alab)=>{const t=deg*Math.PI/180,L=230,x0=40,y0=200,xt=x0+L*Math.cos(t),yt=y0-L*Math.sin(t),f=v=>v.toFixed(1);
    const mx=x0+0.55*L*Math.cos(t),my=y0-0.55*L*Math.sin(t),cx=mx-13*Math.sin(t),cy=my-13*Math.cos(t);
    let b=`<path d="M${x0} ${y0} H${f(xt)} V${f(yt)} Z" fill="currentColor" fill-opacity=".08" stroke="currentColor" stroke-width="1.6"/><rect x="${f(cx-12)}" y="${f(cy-12)}" width="24" height="24" fill="currentColor" opacity=".55" transform="rotate(${-deg} ${f(cx)} ${f(cy)})"/><path d="M${x0+34} ${y0} A34 34 0 0 0 ${f(x0+34*Math.cos(t))} ${f(y0-34*Math.sin(t))}" fill="none" stroke="currentColor"/><text x="${x0+40}" y="${y0-6}" font-size="12">${alab||deg+'°'}</text>`;
    let X0=0,X1=xt+20,Y0=Math.min(yt,0)-10,Y1=y0+12;
    for(const a of arr){const u=a[0]*Math.PI/180,dx=Math.cos(u),dy=-Math.sin(u),l=a[1]||50,k=a[3]?-1:1,sx=a[3]?cx-(16+l)*dx:cx+16*dx,sy=a[3]?cy-(16+l)*dy:cy+16*dy,ex=a[3]?cx-16*dx:cx+(16+l)*dx,ey=a[3]?cy-16*dy:cy+(16+l)*dy,lx=a[3]?sx-14*dx:ex+14*dx,ly=(a[3]?sy-14*dy:ey+14*dy)+4;
      b+=`<line x1="${f(sx)}" y1="${f(sy)}" x2="${f(ex)}" y2="${f(ey)}" stroke="currentColor" stroke-width="1.6"/><path d="M${f(ex)} ${f(ey)} l${f(-8*dx-4*dy)} ${f(-8*dy+4*dx)} l${f(8*dy)} ${f(-8*dx)}z" fill="currentColor"/><text x="${f(lx)}" y="${f(ly)}" font-size="12" text-anchor="middle">${a[2]}</text>`;
      X0=Math.min(X0,lx-40);X1=Math.max(X1,lx+40);Y0=Math.min(Y0,ly-14);Y1=Math.max(Y1,ly+6);}
    return svgWrap([f(X0),f(Y0),f(X1-X0),f(Y1-Y0)],b)};
  let a1,a2,a3,a4,t,b1,b2,b4,b5,b6,b7,b8;
  do{a1=R(15)+25;a2=(R(20)+45)/10;a3=R(20)+60;a4=(R(300)+350)/1000;t=a1*Math.PI/180;
    b1=rd((a3-a2*9.8*Math.cos(t))/Math.sin(t),1);b2=a2*9.8*Math.sin(t);b4=rd(b2-b1*Math.cos(t),1);
    b5=rd(a2*9.8*Math.cos(t),1);b6=rd(b5*a4,1);b2=rd(b2,1);b7=rd(b2-b6,1);b8=rd(b7/a2,2);}while(!(b4<0&&b8>0.1&&b1>0));
  const pic=slope(a1,[[270,45,`${a2}g`],[90+a1,40,`R = ${a3} N`],[0,50,'X',1]],'α');
  return{q:[{html:pic},`A rough plane is inclined to the horizontal at an angle α, where α = ${a1}°.`,`A small block B of mass ${a2} kg is held in equilibrium on the plane by a horizontal force of magnitude X newtons, as shown in the diagram. The block is modelled as a particle.`,`The magnitude of the normal reaction of the plane on B is ${a3} N.`,'a) Find the magnitude of the frictional force acting on B. (3 marks)','b) State the direction of the frictional force acting on B. (1 mark)',`The horizontal force is now removed and B slides down the plane. The coefficient of friction between B and the plane is ${a4}.`,'c) Find the acceleration of B down the plane. (6 marks)'],
  p:[['A','Frictional force',['Resolving perpendicular to the slope:',`$$R = ${a2}g\\cos ${a1}^\\circ + X\\sin ${a1}^\\circ$$`,`$$${a3} = ${a2}g\\cos ${a1}^\\circ + X\\sin ${a1}^\\circ$$`,`$$X = \\frac{${a3} - ${a2}g\\cos ${a1}^\\circ}{\\sin ${a1}^\\circ} = ${b1}\\text{ N}$$`,'Resolving parallel to the slope, assuming friction F acts up the slope:',`$$${a2}g\\sin ${a1}^\\circ = F + ${b1}\\cos ${a1}^\\circ$$`,`$$F = ${a2}g\\sin ${a1}^\\circ - ${b1}\\cos ${a1}^\\circ = ${b4}\\text{ N}$$`,`So the magnitude of the friction is ${nf(Math.abs(b4))} N.`]],
     ['B','Direction',['F came out negative, so it acts opposite to the direction assumed: friction acts down the slope.']],
     ['C','Acceleration',['With X removed, the normal reaction and friction change:',`$$R = ${a2}g\\cos ${a1}^\\circ = ${b5}\\text{ N}$$`,`$$F = \\mu R = ${a4} \\times ${b5} = ${b6}\\text{ N}$$`,'Resolving parallel to the slope (down positive), F = ma:',`$$${a2}g\\sin ${a1}^\\circ - ${b6} = ${a2}a$$`,`$$${a2}a = ${b2} - ${b6} = ${b7}$$`,`$$a = ${b8}\\text{ m s}^{-2}$$`]]]};
}}
