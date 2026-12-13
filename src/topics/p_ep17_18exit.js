{id:'p_ep17_exit',subj:'phys',name:'Year 13 June 2017 P1: Exit ticket',sub:'Three quick questions: momentum, capacitor energy, potential divider',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  let m1,u1,m2,u2;do{m1=RS(0.4,2,0.1);u1=RS(1,4,0.5);m2=RS(0.4,2,0.1);u2=RS(1,4,0.5);}while(Math.abs(m1*u1-m2*u2)<=0.05);
  const tot=m1*u1-m2*u2,big=tot>0?m1:m2,k=Pick(2,3,4,0.5),E=Pick(6,9,12),R1=RS(1,10,0.5),R2=RS(1,10,0.5);
  return{q:[`1. A ${F(m1,2)} kg trolley moving at ${F(u1,1)} m s⁻¹ collides head-on with a ${F(m2,2)} kg trolley moving at ${F(u2,1)} m s⁻¹ in the opposite direction. What is the total momentum after the collision?`,`2. The p.d. across a charged capacitor is multiplied by ${N(k)}. By what factor does the energy stored change?`,`3. A ${F(R1,1)} Ω resistor and a ${F(R2,1)} Ω resistor are in series with a ${N(E)} V battery. Find the p.d. across the ${F(R2,1)} Ω resistor.`],
  p:[['A','Momentum',[`${F(m1,2)} × ${F(u1,1)} − ${F(m2,2)} × ${F(u2,1)} = ${F(Math.abs(tot),2)} kg m s⁻¹ (in the direction of the ${F(big,2)} kg trolley)`]],
     ['B','Energy factor',[`W = ½CV², so energy × ${N(k)}² = × ${N(k*k)}`]],
     ['C','Potential divider',[`V = ${N(E)} × ${F(R2,1)} ÷ (${F(R1,1)} + ${F(R2,1)}) = ${F(E*R2/(R1+R2),2)} V`]]]};
}}
