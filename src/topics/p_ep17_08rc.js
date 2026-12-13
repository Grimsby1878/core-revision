{id:'p_ep17_rc',subj:'phys',name:'Year 13 June 2017 P1: Charging a capacitor (Q15)',sub:'Time constant, p.d.s while charging, square waves',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const r=Pick(100,220,470,1000),C=Pick(10,22,47,100),E=Pick(5,6,9,12),fr=Pick(5,10,20,50,100),RCm=r*C/1000,t=RDv(RCm*Pick(0.5,1,1.5,2,3),1);
  const VC=E*(1-Math.exp(-t/RCm)),VR=E-VC,Tp=1000/fr,half=Tp/2,nn=half/RCm;
  const verdict=nn>=5?'≥ 5, so YES, it fully charges each half-cycle':'< 5, so NO, it never reaches the full p.d.';
  return{q:[`A ${N(r)} Ω resistor and an uncharged ${N(C)} μF capacitor are connected in series with a ${N(E)} V supply and a switch.`,'(a) Find the time constant.',`(b) Find the p.d. across the capacitor and across the resistor ${N(t)} ms after the switch is closed.`,`(c) The supply is replaced by a ${N(fr)} Hz square wave (0 to ${N(E)} V). Does the capacitor fully charge in each half-cycle?`],
  p:[['A','Time constant',[`RC = ${N(r)} × ${N(C)} × 10⁻⁶ = ${Sig(RCm/1000,3)} s = ${Sig(RCm,3)} ms`]],
     ['B','p.d.s after '+N(t)+' ms',['Charging: V(C) = V₀(1 − e^(−t/RC)), and V(R) + V(C) = supply p.d.',`V(C) = ${N(E)}(1 − e^(−${N(t)}/${Sig(RCm,3)})) = ${F(VC,2)} V`,`V(R) = ${N(E)} − ${F(VC,2)} = ${F(VR,2)} V`]],
     ['C','Square wave',[`T = 1 ÷ ${N(fr)} = ${Sig(Tp,3)} ms, so each half-cycle lasts ${Sig(half,3)} ms = ${Sig(nn,3)} time constants`,`Full charge needs about 5RC: ${Sig(nn,3)} ${verdict}`]]]};
}}
