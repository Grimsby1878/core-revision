{id:'p_ep17p2_diver',subj:'phys',name:"Year 13 June 2017 P2: Cartesian diver (Q16)",sub:"Upthrust and Boyle's law",gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const v=RS(6,10,0.5),m=RDv(v*0.001*RS(0.6,0.85,0.01),4),Vm=v*1e-6,Up=Vm*1000*G,W=m*G,Lf=Up-W,Va=m/1000,p2=101000*Vm/Va;
  return{q:[`A Cartesian diver of volume ${F(v,1)} × 10⁻⁶ m³ and mass ${F(m,4)} kg floats up and is held against the lid of a bottle full of water (density 1.0 × 10³ kg m⁻³). The air inside it is at 1.01 × 10⁵ Pa.`,'(a) Find the downward force of the lid on the diver.','(b) The bottle is squeezed until the diver hangs at rest mid-water. Find the new volume of air in it.','(c) Find the new air pressure.'],
  p:[['A','Force of the lid',[`Upthrust = Vρg = ${Sci(Vm,2)} × 1000 × 9.81 = ${Sig(Up,3)} N`,`Weight = mg = ${F(m,4)} × 9.81 = ${Sig(W,3)} N`,`Equilibrium: upthrust = weight + lid force, so lid force = ${Sig(Up,3)} − ${Sig(W,3)} = ${Sig(Lf,2)} N`]],
     ['B','New volume',['At rest mid-water: upthrust = weight, so displaced volume = m ÷ ρ',`V(air) = ${F(m,4)} ÷ 1000 = ${Sci(Va,2)} m³`]],
     ['C','New pressure',[`Boyle's law p₁V₁ = p₂V₂: p₂ = 1.01 × 10⁵ × ${F(v,1)} ÷ ${F(Va*1e6,2)} = ${Sci(p2,3)} Pa`]]]};
}}
