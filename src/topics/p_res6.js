{id:'p_res6',subj:'phys',name:'Potential Dividers 3',sub:'LDR light sensor: choosing the fixed resistor',gen(){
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

  const Vin=Pick(5,6,9),Rd=Pick(200,500,1000)*1e3,Rb=Pick(0.5,1,2,5)*1e3,Rx=Rb*Pick(2,3,4,5),Vt=Pick(2,2.5,3).toString()*1,Rf=Rx*(Vin-Vt)/Vt,Vd=Vin*Rd/(Rd+Rf),Vb=Vin*Rb/(Rb+Rf);
  return{q:[`A light-dependent resistor (LDR) is used with a fixed resistor R in a potential divider across a ${Vin} V supply. The output is taken across the LDR and switches on a lamp when it rises above ${Vt} V. The LDR's resistance is ${Sig(Rd/1000,3)} kΩ in the dark, ${Sig(Rb/1000,3)} kΩ in bright light, and ${Sig(Rx/1000,3)} kΩ at dusk.`,
   {t:'a) Calculate the value of R so that the lamp switches on at dusk.',m:3},
   {t:'b) Calculate the output p.d. in the dark and in bright light with this R.',m:2},
   {t:'c) Suggest how the circuit could be changed so that the switching light level can be adjusted.',m:1}],
  p:[['A','Fixed resistor',[`At dusk $V_{LDR} = ${Vt}$ V, so $V_R = ${Vin-Vt}$ V (1)`,'Same current, so $\\dfrac{R}{R_{LDR}} = \\dfrac{V_R}{V_{LDR}}$ (1)',`$R = ${Sig(Rx/1000,3)}\\times\\dfrac{${Vin-Vt}}{${Vt}} = ${L(Rf/1000,3)}\\text{ k}\\Omega$ (1)`]],
     ['B','Outputs',[`Dark: $${L(Vd,3)}$ V (lamp on) (1)`,`Bright: $${L(Vb,3)}$ V (lamp off) (1)`]],
     ['C','Adjustable',['Replace the fixed resistor with a variable resistor (1)']],
     ['X','Mistakes and misconceptions',['Thinking an LDR\'s resistance rises in the light. It falls in bright light.','Forgetting that the two p.d.s add up to the supply p.d.','Thinking the larger resistor gets the smaller p.d. In series, the larger resistance takes the larger share.']]]};
}}
