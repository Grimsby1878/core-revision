{id:'p_elec8',subj:'phys',name:'Circuits 8',sub:'Voltmeter resistance: why meters affect readings',gen(){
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

  const E=Pick(6,9,12),R=Pick(10,20,47,100)*1e3,Rv=Pick(100,200,470,1000)*1e3,Rp=R*Rv/(R+Rv),Vr=E*Rp/(R+Rp),Vt=E/2;
  return{q:[`Two ${Sig(R/1000,3)} kΩ resistors are in series with a ${E} V supply of negligible internal resistance. A voltmeter of resistance ${Sig(Rv/1000,3)} kΩ is connected across one of the resistors.`,
   {t:'a) State the p.d. across each resistor before the voltmeter is connected.',m:1},
   {t:'b) Calculate the reading on the voltmeter.',m:3},
   {t:'c) Explain why a voltmeter should have a very high resistance and an ammeter a very low resistance.',m:2}],
  p:[['A','Before',[`Equal resistors share the p.d. equally: ${Vt} V each (1)`]],
     ['B','Reading',[`Resistor and voltmeter in parallel: $R = \\dfrac{${Sig(R/1000,3)}\\times ${Sig(Rv/1000,3)}}{${Sig(R/1000,3)} + ${Sig(Rv/1000,3)}} = ${L(Rp/1000,3)}\\text{ k}\\Omega$ (1)`,`$V = ${E}\\times\\dfrac{${L(Rp/1000,3)}}{${Sig(R/1000,3)} + ${L(Rp/1000,3)}}$ (1)`,`$V = ${L(Vr,3)}\\text{ V}$ (1)`]],
     ['C','Ideal meters',['A voltmeter is in parallel: a high resistance draws very little current, so it barely changes the circuit (1)','An ammeter is in series: a low resistance means it barely changes the current (1)']],
     ['X','Mistakes and misconceptions',['Assuming meters never change the circuit. Real meters do, especially with high-resistance circuits.','Connecting a voltmeter in series or an ammeter in parallel.','Forgetting that the voltmeter and the resistor it is across form a parallel combination.']]]};
}}
