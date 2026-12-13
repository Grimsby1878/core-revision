{id:'y10_rightangle',subj:'y10',name:'Right angles using gradients',sub:'Perpendicular gradients multiply to −1',gen(){
  const Q=[R(9)+2,R(9)+4];let a,b,P,Rp,right=R(2)===0;
  do{a=(R(4)+1)*(R(2)?1:-1);b=(R(4)+1)*(R(2)?1:-1);const k=R(2)+1;P=[Q[0]+a,Q[1]+b];
    Rp=right?[Q[0]-b*k,Q[1]+a*k]:[Q[0]-b*k+(R(3)+1)*(R(2)?1:-1),Q[1]+a*k];}while(P[0]===Q[0]||Rp[0]===Q[0]||P[1]===Q[1]||Rp[1]===Q[1]);
  const m1n=P[1]-Q[1],m1d=P[0]-Q[0],m2n=Rp[1]-Q[1],m2d=Rp[0]-Q[0],pn=m1n*m2n,pd=m1d*m2d,isR=pn===-pd;
  const g=(n,d)=>fr(n,d);
  return{q:[`P is the point (${P[0]}, ${P[1]}), Q is the point (${Q[0]}, ${Q[1]}) and R is the point (${Rp[0]}, ${Rp[1]}).`,'Use gradients to decide whether angle PQR is a right angle. (3 marks)'],
  p:[['A','Gradients',[`$$\\text{gradient of } PQ = \\frac{${P[1]} - ${Q[1]<0?'('+Q[1]+')':Q[1]}}{${P[0]} - ${Q[0]}} = ${g(m1n,m1d)}$$`,`$$\\text{gradient of } QR = \\frac{${Rp[1]} - ${Q[1]<0?'('+Q[1]+')':Q[1]}}{${Rp[0]} - ${Q[0]}} = ${g(m2n,m2d)}$$`,`$$${g(m1n,m1d)} \\times ${m2n*m2d<0?'\\left('+g(m2n,m2d)+'\\right)':g(m2n,m2d)} = ${g(pn,pd)}$$`,isR?'The product is −1, so PQ and QR are perpendicular: angle PQR is a right angle.':'The product is not −1, so PQ and QR are not perpendicular: angle PQR is not a right angle.']]]};
}}
