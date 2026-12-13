{id:'p_ep17_mix',subj:'phys',name:'Year 13 June 2017 P1: Independent practice',sub:'Six mixed questions from the paper',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const R1=RI(2,20),R2=RI(2,20),m=RS(2,20,0.5),h=RS(0.5,2,0.1),th=RI(15,40),q1=RS(10,90,5),q2=RS(10,90,5),r=RS(2,10,0.5),Fo=8.99e9*q1*q2*1e-18/(r/100)**2;
  const sp=RS(8,20,0.5),a=RI(20,60),t=RS(1,3,0.05),ux=RDv(sp*Math.cos(rad(a)),2),C=Pick(10,22,47,100,220,470),V=RI(3,12),W=0.5*C*1e-6*V*V,E=RI(2,250);
  return{q:[`a) Resistors of ${R1} Ω and ${R2} Ω are connected in parallel. Find the total resistance.`,`b) A ${F(m,1)} kg box is pushed up a smooth ramp at ${th}° onto a bench ${F(h,2)} m high. Find the work done against gravity.`,`c) Two point charges of ${N(q1)} nC and ${N(q2)} nC are ${F(r,1)} cm apart. Find the force between them.`,`d) A ball is launched at ${F(sp,1)} m s⁻¹ at ${a}° above the horizontal and lands ${F(t,2)} s later. Find the horizontal distance travelled.`,`e) A ${N(C)} μF capacitor is charged to ${V} V. Find the energy stored.`,`f) A proton beam has an energy of ${E} MeV. Convert this energy to joules.`],
  p:[['A','Parallel resistors',[`1/R = 1/${R1} + 1/${R2} → R = ${Sig(R1*R2/(R1+R2),3)} Ω`]],
     ['B','Work against gravity',[`W = mgh = ${F(m,1)} × 9.81 × ${F(h,2)} = ${Sig(m*G*h,3)} J (the angle is not needed)`]],
     ['C','Coulomb force',[`F = kQ₁Q₂ ÷ r² = 8.99 × 10⁹ × ${N(q1)} × 10⁻⁹ × ${N(q2)} × 10⁻⁹ ÷ ${F(r/100,3)}² = ${Sci(Fo,3)} N`]],
     ['D','Range',[`u(x) = ${F(sp,1)} cos ${a}° = ${F(ux,2)} m s⁻¹; R = ${F(ux,2)} × ${F(t,2)} = ${F(ux*t,1)} m`]],
     ['E','Energy stored',[`W = ½CV² = ½ × ${N(C)} × 10⁻⁶ × ${V}² = ${Sci(W,3)} J`]],
     ['F','MeV to J',[`${E} × 10⁶ × 1.60 × 10⁻¹⁹ = ${Sci(E*1.6e-13,3)} J`]]]};
}}
