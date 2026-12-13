{id:'p_ep17_donow',subj:'phys',name:'Year 13 June 2017 P1: Do Now',sub:'Five warm-up questions (components, momentum, units, forces, MeV)',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const v=RS(8,20,0.5),a=Pick(20,25,30,35,40,45,50,55,60),m=RS(0.5,5,0.5),u=RS(1,6,0.5),mm=RI(2,99),E=RI(2,250);
  return{q:['Answer in silence in your book. 5 minutes.',`1. A ball is thrown at ${F(v,1)} m s⁻¹ at ${a}° above the horizontal. Find the horizontal and vertical components of its velocity.`,`2. A ${F(m,1)} kg trolley moves at ${F(u,1)} m s⁻¹. Find its momentum and its kinetic energy.`,`3. Convert ${mm} mm² into m².`,'4. A mass on a string moves in a horizontal circle (a conical pendulum). Name the forces acting on the mass.',`5. Convert ${E} MeV into joules. (1 eV = 1.60 × 10⁻¹⁹ J)`],
  p:[['A','Components',[`u(x) = ${F(v,1)} cos ${a}° = ${Sig(v*Math.cos(rad(a)),3)} m s⁻¹; u(y) = ${F(v,1)} sin ${a}° = ${Sig(v*Math.sin(rad(a)),3)} m s⁻¹`]],
     ['B','Momentum and KE',[`p = mv = ${Sig(m*u,3)} kg m s⁻¹; E(k) = ½mv² = ${Sig(0.5*m*u*u,3)} J`]],
     ['C','Units',[`1 mm² = 10⁻⁶ m², so ${mm} mm² = ${Sci(mm*1e-6,2)} m²`]],
     ['D','Forces',['Tension and weight only. The horizontal component of the tension is the centripetal force.']],
     ['E','MeV to J',[`${E} × 10⁶ × 1.60 × 10⁻¹⁹ = ${Sci(E*1.6e-13,3)} J`]]]};
}}
