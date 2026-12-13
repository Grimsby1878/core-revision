{id:'y10_scale',subj:'y10',name:'Scale and ratio',sub:'Model to real size and back',gen(){
  const n=[24,32,43,48,76,87,100,148,160][R(9)],up=R(2)===0;
  if(up){const m=(R(40)+10)/2,real=m*n/1000;
    return{q:[`A model railway is built using the scale 1 : ${n}.`,`On the model, the distance between the rails is ${nf(m)} mm.`,'Calculate, in metres, the distance between the rails for the full-size train. (2 marks)'],
    p:[['A','Full-size distance',[`Real distance $= ${nf(m)} \\times ${n} = ${nf(m*n)}$ mm`,`$$${nf(m*n)} \\div 1000 = ${nf(real)}\\text{ m}$$`]]]};}
  const real=(R(21)+30)/10;
  return{q:[`A model car is built using the scale 1 : ${n}.`,`The real car is ${nf(real)} m long.`,'Calculate the length of the model car in centimetres. Give your answer to 1 decimal place. (2 marks)'],
  p:[['A','Model length',[`$${nf(real)}\\text{ m} = ${nf(real*100)}\\text{ cm}$`,`$$${nf(real*100)} \\div ${n} = ${(real*100/n).toFixed(4)}\\ldots$$`,`Model length = ${(real*100/n).toFixed(1)} cm`]]]};
}}
