{id:'p_impulse1',subj:'phys',name:'Impulse 1',sub:'Carts collide: speed after, kinetic energy, elastic or not',gen(){
  let a1,a2,a3,a4,b1,b2,b3,b4,b5,b6,c1,c2,c3,c4,c5=0;
  while(!(c5>0&&b6>=a4)){
    do{a1=R(15)+40;a2=R(20)+55}while(!(a2>a1));
    a3=R(15)+15;a4=(R(50)+70)/10;b1=a1/1000;b2=a2/1000;b3=rd(b1*a3,3);b4=rd(b1*a4,3);b5=nf(b3-b4);b6=rd(b5/b2,3);
    c1=rd(0.5*b1*a3*a3,2);c2=rd(0.5*b1*a4*a4,2);c3=rd(0.5*b2*b6*b6,2);c4=rd(c2+c3,2);c5=c1-c4;
  }
  const cart=(x,l)=>`<rect x="${x}" y="30" width="60" height="28" fill="currentColor" opacity=".2" stroke="currentColor"/><circle cx="${x+14}" cy="64" r="6" fill="none" stroke="currentColor"/><circle cx="${x+46}" cy="64" r="6" fill="none" stroke="currentColor"/><text x="${x+30}" y="49" text-anchor="middle" font-size="12">${l}</text>`;
  const pic=svgWrap([0,0,320,80],`<line x1="5" y1="70" x2="315" y2="70" stroke="currentColor"/>${cart(30,b1+' kg')}${cart(200,b2+' kg')}<line x1="96" y1="20" x2="140" y2="20" stroke="currentColor" stroke-width="2"/><path d="M140 14 l10 6 l-10 6 Z" fill="currentColor"/><text x="118" y="12" text-anchor="middle">${a3} m/s</text><text x="230" y="14" text-anchor="middle" font-size="12">at rest</text>`);
  return{q:[{html:pic},`A cart of mass ${a1} g moves at ${a3} m s⁻¹ towards a stationary cart of mass ${a2} g.`,'After the collision, both carts move forwards in the same direction.',`a) If the first cart moves forwards at ${a4} m s⁻¹ after the collision, calculate the speed of the second cart.`,'b) Calculate the total kinetic energy before and after the collision.','c) State whether the collision is elastic or inelastic, giving a reason for your answer.'],
  p:[['A','Speed of the second cart',[`$$(${b1} \\times ${a3}) + (${b2} \\times 0) = (${b1} \\times ${a4}) + (${b2} \\times v)$$`,`$$${b3} = ${b4} + ${b2}v$$`,`$$${b2}v = ${b5}$$`,`$$v = ${b6}\\text{ m s}^{-1}$$`]],
     ['B','Kinetic energy',['$$E_k = \\tfrac{1}{2}mv^2$$',`$$\\text{Before: } E_k = \\tfrac{1}{2} \\times ${b1} \\times ${a3}^2 = ${c1}\\text{ J}$$`,`$$\\text{After: } E_k = \\tfrac{1}{2} \\times ${b1} \\times ${a4}^2 + \\tfrac{1}{2} \\times ${b2} \\times ${b6}^2 = ${c2} + ${c3} = ${c4}\\text{ J}$$`]],
     ['C','Elastic or inelastic',['The collision is inelastic, because the total kinetic energy has decreased in the collision.']]]};
}}
