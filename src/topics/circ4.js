{id:'circ4',name:'Circles 4',sub:'Is the origin inside the circle?',gen(){
  let a1,a2;do{a1=R(8)+2;a2=R(8)+2}while(a1===a2);
  const b1=a1**2+a2**2,b3=Math.floor(b1/10)*10;
  const v=b1<b3?'Yes, the origin lies inside the circle $C$, as the distance from the centre to the origin is less than the radius.'
    :b1===b3?'The origin lies exactly on the circle $C$, as the distance from the centre to the origin is equal to the radius.'
    :'No, the origin does not lie inside the circle $C$, as the distance from the centre to the origin is greater than the radius.';
  return{q:['The circle $C$ has equation',`$$(x - ${a1})^2 + (y + ${a2})^2 = ${b3}$$`,'a) (i) State the coordinates of the centre of $C$.',{t:'(ii) Find the radius of $C$.',m:3},
    {t:'b) Determine, giving a reason, whether or not the origin lies inside the circle $C$.',m:2}],
  p:[['A','Centre and radius',[`Centre $= (${a1},\\,-${a2})$`,`Radius $= ${surd(b3)}$`]],
   ['B','Origin',['Use Pythagoras to find the distance $D$ from the centre to the origin $(0,\\,0)$.',`$$D^2 = ${a1}^2 + ${a2}^2$$`,`$$D^2 = ${b1}$$`,
    `Compare with $r^2 = ${b3}$.`,v]]]};
}}
