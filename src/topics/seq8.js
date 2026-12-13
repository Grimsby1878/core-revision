{id:'seq8',name:'Sequences 8',sub:'Recurrence relations and periodic sequences',gen(){
  let aA,bA,k1,cK;do{aA=RI(2,5);bA=RI(-6,6);k1=RI(-4,4);cK=bA+aA*k1}while(!(bA&&k1&&cK&&cK!==-aA*k1));
  const vV=aA*k1*k1+bA*k1+bA;let pC=0,rC=0;while(pC===rC){pC=RI(2,6);rC=RI(2,6)}
  const qC=pC*rC,mC=RI(15,60),h=Math.floor(mC/2),tot=h*(pC+rC)+(mC%2)*pC,u2=poly([[aA,'k'],[bA,'']]),u3=poly([[aA,'k^2'],[bA,'k'],[bA,'']]),sc=bA<0?`- ${-bA}`:`+ ${bA}`;
  return{q:['A sequence is defined by',`$$u_1 = ${aA},\\quad u_{n+1} = ku_n ${sc}$$`,'where $k$ is a constant.',{t:'a) Find $u_2$ and $u_3$ in terms of $k$.',m:2},{t:`b) Given that $u_3 = ${vV}$, find the possible values of $k$.`,m:4},
    'A second sequence is defined by',`$$w_1 = ${pC},\\quad w_{n+1} = \\frac{${qC}}{w_n}$$`,{t:`c) Describe the behaviour of this sequence and find the sum of the first ${mC} terms.`,m:4}],
  p:[['A','u₂ and u₃',[`$$u_2 = k \\times ${aA} ${sc} = ${u2}$$`,`$$u_3 = k(${u2}) ${sc} = ${u3}$$`]],
   ['B','Values of k',[`$$${u3} = ${vV}$$`,`$$${poly([[aA,'k^2'],[bA,'k'],[bA-vV,'']])} = 0$$`,`$$(${poly([[1,'k'],[-k1,'']])})(${poly([[aA,'k'],[cK,'']])}) = 0$$`,`$$k = ${k1}\\quad\\text{or}\\quad k = ${fr(-cK,aA)}$$`]],
   ['C','Periodic sequence',[`$$w_1 = ${pC},\\ w_2 = \\frac{${qC}}{${pC}} = ${rC},\\ w_3 = \\frac{${qC}}{${rC}} = ${pC},\\ w_4 = ${rC}$$`,`The sequence is periodic with order 2: ${pC}, ${rC}, ${pC}, ${rC}, …`,
    `Each pair adds to ${pC} + ${rC} = ${pC+rC}`,mC%2===0?`${mC} terms = ${h} pairs, so sum $= ${h} \\times ${pC+rC} = ${tot}$`:`${mC} terms = ${h} pairs + one extra term (${pC}), so sum $= ${h} \\times ${pC+rC} + ${pC} = ${tot}$`]]]};
}}
