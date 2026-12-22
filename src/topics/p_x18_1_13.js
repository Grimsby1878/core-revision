{id:'p_x18_1_13',subj:'phys',name:'Moments (Edexcel 2018 P1 Q13)',sub:'Based on Edexcel June 2018 Paper 1 Q13',gen(){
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

  const M=RS(2.5,3.5,0.05)*1e4,Lb=RS(10,12,0.5),dp=+(Lb/2+RS(0.5,1.5,0.5)).toFixed(1),th=RS(15,25,1),T=M*g*(dp-Lb/2)/dp,mw=RS(2000,3000,100),hw=RS(10,15,1),coal=RS(1000,1400,50),Ec=22.3e6,Pout=mw*g*hw/60,Pin=coal*Ec/86400,eff=Pout/Pin*100,claim=Pick(1,10);
  return{q:[`A beam engine has a uniform beam of mass $${L(M,3)}$ kg and length ${F(Lb,1)} m that rocks about a pivot P, ${F(dp,1)} m from the steam-cylinder end. At rest, the beam is at ${th}° to the horizontal and the steam-cylinder rod pushes vertically up on that end of the beam with a force $T$. The force from the pump rod can be neglected.`,
   {t:'a) Calculate the force $T$.',m:4},
   `The engine runs continuously and lifts ${mw} kg of water through ${hw} m each minute. It uses ${coal} kg of coal a day; 1 kg of coal releases 22.3 MJ.`,
   {t:`b) Deduce whether a claim that the engine has an efficiency of ${claim}% is correct.`,m:5}],
  p:[['A','Force T',[`The centre of mass is ${F(dp-Lb/2,1)} m from P (1)`,`Both forces are vertical, so both perpendicular distances contain $\\cos ${th}°$, which cancels (1)`,`$T\\times ${F(dp,1)}\\cos ${th}° = ${L(M,3)}\\times 9.81\\times ${F(dp-Lb/2,1)}\\cos ${th}°$ (1)`,`$T = ${L(T,3)}$ N (1)`]],
     ['B','Efficiency',[`Useful output power $= \\dfrac{${mw}\\times9.81\\times${hw}}{60} = ${Sig(Pout,3)}$ W (1)(1)`,`Input power $= \\dfrac{${coal}\\times22.3\\times10^6}{24\\times3600} = ${L(Pin,3)}$ W (1)(1)`,`Efficiency $= ${Sig(eff,2)}\\%$, so the claim of ${claim}% is ${Math.abs(eff-claim)<0.6?'about right':'not correct'} (1)`]],
     ['X','Mistakes and misconceptions',['Using the distance along the beam to the end instead of to the centre of mass for the weight.','Forgetting to convert a day into seconds.','Comparing energies over different times.']]]};
}}
