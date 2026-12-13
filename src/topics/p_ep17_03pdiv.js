{id:'p_ep17_pdiv',subj:'phys',name:'Year 13 June 2017 P1: Potential dividers (Q6, Q10)',sub:'LDR in series with a fixed resistor, light and dark',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const E=Pick(6,9,12),R1=Pick(1,2.2,3.3,4.7,10),RL=RS(0.5,5,0.1),RDk=RS(50,500,10),Rt=R1+RL,i=E/Rt,VL=i*RL,VD=E*RDk/(R1+RDk);
  return{q:[`A fixed resistor of ${F(R1,1)} kΩ and an LDR are connected in series with a ${N(E)} V battery of negligible internal resistance. A voltmeter is connected across the LDR. In daylight the LDR has a resistance of ${F(RL,1)} kΩ; in darkness its resistance is ${N(RDk)} kΩ.`,'(a) Find the current in daylight.','(b) Find the voltmeter reading in daylight.','(c) Find the voltmeter reading in darkness.'],
  p:[['A','Current in daylight',[`Series: total resistance = ${F(R1,1)} + ${F(RL,1)} = ${F(Rt,1)} kΩ`,`I = V ÷ R = ${N(E)} ÷ ${F(Rt,1)} kΩ = ${Sig(i,3)} mA`]],
     ['B','Voltmeter in daylight',[`V(LDR) = I × R = ${Sig(i,3)} mA × ${F(RL,1)} kΩ = ${F(VL,2)} V`,`Check: p.d. across the fixed resistor = ${F(E-VL,2)} V, and ${F(VL,2)} + ${F(E-VL,2)} = ${N(E)} V`]],
     ['C','Voltmeter in darkness',[`V(LDR) = ${N(E)} × ${N(RDk)} ÷ (${F(R1,1)} + ${N(RDk)}) = ${F(VD,2)} V`,`Darker → bigger LDR resistance → bigger share of the ${N(E)} V (just below ${N(E)} V)`]]]};
}}
