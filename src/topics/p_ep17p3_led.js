{id:'p_ep17p3_led',subj:'phys',name:'Year 13 June 2017 P3: LED circuit (Q8)',sub:'Series resistor for an LED',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const Vs=Pick(3,5,6,9,12),VL=Pick(1.8,2,2.2),I=RI(10,30),VR=Vs-VL,r=VR/(I/1000),P=(I/1000)**2*r;
  return{q:[`An LED needs a current of ${I} mA for normal brightness; at that current the p.d. across it (read from its I–V graph) is ${F(VL,1)} V. It is connected in series with a resistor to a ${N(Vs)} V supply.`,'(a) Find the p.d. across the resistor.','(b) Find the resistance needed.','(c) Find the power dissipated in the resistor.'],
  p:[['A','P.d. across R',[`Series circuit: the p.d.s add up to the supply, V(LED) + V(R) = ${N(Vs)} V`,`V(R) = ${N(Vs)} − ${F(VL,1)} = ${F(VR,1)} V`]],
     ['B','Resistance',[`R = V ÷ I = ${F(VR,1)} ÷ ${Sci(I/1000,2)} = ${Sig(r,3)} Ω (≈ ${Sig(r,2)} Ω)`]],
     ['C','Power',[`P = I²R = (${Sci(I/1000,2)})² × ${Sig(r,3)} = ${Sig(P,2)} W`,'Reminder: an ohmic conductor has a straight I–V line THROUGH THE ORIGIN; an LED does not']]]};
}}
