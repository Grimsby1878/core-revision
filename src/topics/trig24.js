{id:'trig24',name:'Trigonometry 24',sub:'R sin(θ + α) in a model: maximum and when',gen(){
  const P=[[3,4],[5,12],[8,15],[7,24],[1,2],[2,3],[1,3]][R(7)],sw=R(2),a=P[sw],b=P[1-sw],R2=a*a+b*b,Rv=Math.sqrt(R2),al=Math.atan(b/a),M=RI(10,30),per=[12,24][R(2)],w=per===12?'\\frac{\\pi t}{6}':'\\frac{\\pi t}{12}';
  const th=Math.PI/2-al,tmax=th*per/(2*Math.PI),thm=3*Math.PI/2-al,tmin=thm*per/(2*Math.PI),RS=sqS(R2)[1]===1?`${Math.round(Rv)}`:surdTx(R2);
  return{q:[{t:`a) Write $${a}\\sin\\theta + ${b}\\cos\\theta$ in the form $R\\sin(\\theta + \\alpha)$, where $R > 0$ and $0 < \\alpha < \\frac{\\pi}{2}$. Give $\\alpha$ in radians to 4 decimal places.`,m:3},
    `The temperature, $T$°C, in a greenhouse $t$ hours after midnight is modelled by`,`$$T = ${M} + ${a}\\sin\\left(${w}\\right) + ${b}\\cos\\left(${w}\\right),\\quad 0 \\le t < ${per}$$`,
    {t:'b) Find the maximum temperature predicted by the model.',m:1},{t:'c) Find the value of $t$ when the maximum first occurs, to 2 decimal places.',m:2},{t:'d) Find the minimum temperature and when it occurs.',m:2}],
  p:[['A','Harmonic form',['$$R\\sin(\\theta + \\alpha) = R\\sin\\theta\\cos\\alpha + R\\cos\\theta\\sin\\alpha$$',`$$R\\cos\\alpha = ${a},\\quad R\\sin\\alpha = ${b}$$`,`$$R = \\sqrt{${a}^2 + ${b}^2} = ${RS}$$`,`$$\\tan\\alpha = \\frac{${b}}{${a}} \\;\\Rightarrow\\; \\alpha = ${fmtD(al,4)}$$`,
    `$$${a}\\sin\\theta + ${b}\\cos\\theta = ${RS}\\sin(\\theta + ${fmtD(al,4)})$$`]],
   ['B','Maximum',[`$$T = ${M} + ${RS}\\sin\\left(${w} + ${fmtD(al,4)}\\right)$$`,`Maximum when the sine is 1: $T_{max} = ${M} + ${RS}${sqS(R2)[1]===1?` = ${M+Math.round(Rv)}`:` = ${fmtD(M+Rv,2)}`}$°C`]],
   ['C','When',[`$$${w} + ${fmtD(al,4)} = \\frac{\\pi}{2}$$`,`$$${w} = ${fmtD(th,4)} \\;\\Rightarrow\\; t = ${fmtD(tmax,2)}$$`,`(about ${Math.floor(tmax)}:${String(Math.round((tmax%1)*60)).padStart(2,'0')} am)`.replace(':60',':59')]],
   ['D','Minimum',[`Minimum when the sine is $-1$: $T_{min} = ${M} - ${RS}${sqS(R2)[1]===1?` = ${M-Math.round(Rv)}`:` = ${fmtD(M-Rv,2)}`}$°C`,`$$${w} + ${fmtD(al,4)} = \\frac{3\\pi}{2} \\;\\Rightarrow\\; t = ${fmtD(tmin,2)}$$`]]]};
}}
