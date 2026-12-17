{id:'p_elec7',subj:'phys',name:'Circuits 7',sub:'I–V characteristics: filament lamp and LED',gen(){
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

  const V1=RS(0.5,1.5,0.1),I1=RS(0.10,0.25,0.01),V2=RS(6,12,1),I2=RS(0.30,0.60,0.05),R1=V1/I1,R2=V2/I2,Vs=Pick(5,6,9,12),Vf=Pick(1.8,2.0,2.2,3.2),Il=Pick(10,15,20,25)/1000,Rs=(Vs-Vf)/Il;
  return{q:[`A filament lamp carries ${F(I1,2)} A at ${F(V1,1)} V and ${F(I2,2)} A at ${V2} V. An LED needs ${Il*1000} mA and has ${F(Vf,1)} V across it when lit.`,
   {t:'a) Calculate the resistance of the lamp at each p.d.',m:2},
   {t:'b) Explain why the resistance of the lamp changes.',m:2},
   {t:`c) Calculate the resistance needed in series with the LED so that it works correctly from a ${Vs} V supply.`,m:2},
   {t:'d) Describe the I–V graph of a diode, and how it differs from a fixed resistor.',m:2}],
  p:[['A','Lamp resistance',[`$R = \\dfrac{${F(V1,1)}}{${F(I1,2)}} = ${L(R1,3)}\\ \\Omega$ (1)`,`$R = \\dfrac{${V2}}{${F(I2,2)}} = ${L(R2,3)}\\ \\Omega$ (1)`]],
     ['B','Why it changes',['A larger current heats the filament, so the metal ions vibrate more (1)','The electrons collide with the ions more often, so the resistance increases (1)']],
     ['C','Series resistor',[`p.d. across the resistor $= ${Vs} - ${F(Vf,1)} = ${F(Vs-Vf,1)}\\text{ V}$ (1)`,`$R = \\dfrac{${F(Vs-Vf,1)}}{${Il}} = ${L(Rs,3)}\\ \\Omega$ (1)`]],
     ['D','Diode graph',['Almost no current in reverse bias, and almost none forward until a threshold p.d. (about 0.6 V for silicon, more for LEDs) (1)','Then the current rises steeply; a fixed resistor gives a straight line through the origin (1)']],
     ['X','Mistakes and misconceptions',['Finding resistance from the gradient of an I–V graph. R = V/I at that point, not 1/gradient (unless the graph is a straight line through the origin).','Thinking a lamp is ohmic. Its resistance rises with temperature.','Connecting an LED without a series resistor: the current would be far too large.']]]};
}}
