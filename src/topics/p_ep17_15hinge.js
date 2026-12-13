{id:'p_ep17_hinge',subj:'phys',name:'Year 13 June 2017 P1: Hinge questions',sub:'Multiple choice on units, work, capacitors, coils, nucleus, particles',gen(){
  const Q=[['A volt can be defined as a',['coulomb per joule','coulomb per second','joule per coulomb','joule per second'],'C','V = W/Q: energy transferred per unit charge.','Q1'],
   ['An object of mass m is moved from the ground onto a bench of height h, along a slope at angle θ. The work done against gravity is',['mgh ÷ sin θ','mgh ÷ cos θ','mgh','mgh sin θ'],'C','Only the vertical height matters (ΔE = mgΔh).','Q4'],
   ['A capacitor charged to p.d. V stores energy W. What is the energy stored if the p.d. is 2V?',['W/4','W/2','2W','4W'],'D','W = ½CV², so doubling V gives 2² = 4 times the energy.','Q5'],
   ['Identical lamps X and Y are in parallel branches: X with a resistor, Y with a coil on a soft iron core of equal resistance. The switch is closed and X lights instantly. Lamp Y',['lights after a delay, finally dimmer than X','lights after a delay, finally as bright as X','lights instantly, dimmer than X','lights instantly, as bright as X'],'B',"The changing current induces a back e.m.f. (Lenz's law) that delays Y; when the current is steady, the coil acts only as its resistance.",'Q7'],
   ['Which is a correct observation and conclusion from alpha scattering?',['Most come straight back → nucleus is charged','Most come straight back → atom is mainly empty space','Most go straight through → atom is mainly empty space','Most go straight through → nucleus is charged'],'C','Most pass straight through, so the atom is mostly empty space.','Q8'],
   ['The Λ⁰ particle (uds, 1116 MeV/c²) decays. Which decay is possible?',['Λ⁰ → p + π⁰','Λ⁰ → e⁺ + e⁻','Λ⁰ → n + π⁰','Λ⁰ → n'],'C','Charge (0 → 0) and baryon number (1 → 1) are conserved, and 1116 > 940 + 135.','Q16(c)']];
  const [s,o,a,w,src]=Q[R(Q.length)];
  const ok=o['ABCD'.indexOf(a)],o2=o.slice();for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o2[i],o2[j]]=[o2[j],o2[i]]}
  const a2='ABCD'[o2.indexOf(ok)];
  return{q:[`June 2017 Paper 1, ${src}. Write A, B, C or D.`,s,...o2.map((x,i)=>'ABCD'[i]+'   '+x)],p:[['A','Answer',[`Answer ${a2}: ${ok}`,w]]]};
}}
