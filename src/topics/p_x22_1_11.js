{id:'p_x22_1_11',subj:'phys',name:'Work and Power (Edexcel 2022 P1 Q11)',sub:'Based on Edexcel June 2022 Paper 1 Q11',gen(){
  const RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);let E=Ex(x);if(Math.abs(RDv(x,sf-1-E))>=10**(E+1))E++;const dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const L=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000){let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1).replace(mn,'-')+'\\times 10^{'+E+'}'}return Sig(x,sf).replace(mn,'-')};
  const P=(x,s)=>+(+x).toPrecision(s);
  const RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const KC=8.99e9,QE=1.60e-19,ME=9.11e-31,MP=1.67e-27,GG=6.67e-11,g=9.81;
  const TB=(head,rows)=>({html:'<table style="border-collapse:collapse;margin:6px 0;font-size:15px">'+'<tr>'+head.map(h=>'<th style="border:1px solid currentColor;padding:4px 10px">'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td style="border:1px solid currentColor;padding:4px 10px;text-align:center">'+c+'</td>').join('')+'</tr>').join('')+'</table>'});

  const th=RS(3,9,0.1),v=RS(2,4,0.1),m=RS(55,90,1),Fr=RS(12,30,1),r=th*Math.PI/180,Fc=m*g*Math.sin(r),Pw=(Fc+Fr)*v,Ph=RS(40,70,1),I=RS(15,30,1);
  return{q:[`A student drives a go-kart up a slope at ${F(th,1)}° to the horizontal, at a constant velocity of ${F(v,1)} m s⁻¹. The mass of the go-kart and driver is ${m} kg and the resistive force on the go-kart is ${Fr} N.`,
   {t:'a) Calculate the power output of the go-kart.',m:4},
   `The go-kart is powered by a battery and motor. Thermal energy is transferred in the motor wiring at ${Ph} W when the current is ${I} A.`,
   {t:'b) Calculate the resistance of the motor wiring.',m:2}],
  p:[['A','Power',[`Component of weight down the slope $= ${m}\\times 9.81\\times\\sin ${F(th,1)}° = ${Sig(Fc,3)}$ N (1)`,`Driving force $= ${Sig(Fc,3)} + ${Fr} = ${Sig(Fc+Fr,3)}$ N (constant velocity) (1)`,`$P = Fv = ${Sig(Fc+Fr,3)}\\times ${F(v,1)}$ (1)`,`$P = ${Sig(Pw,3)}$ W (1)`]],
     ['B','Resistance',[`$P = I^2R$, so $R = \\dfrac{${Ph}}{${I}^2}$ (1)`,`$R = ${Sig(Ph/(I*I),2)}$ Ω (1)`]],
     ['X','Mistakes and misconceptions',['Using $\\cos\\theta$ for the component of weight along the slope.','Forgetting the resistive force: at constant velocity the driving force balances both.','Using $P = VI$ without knowing $V$.']]]};
}}
