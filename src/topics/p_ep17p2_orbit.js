{id:'p_ep17p2_orbit',subj:'phys',name:'Year 13 June 2017 P2: Black hole orbits (Q12)',sub:'Gravitation and circular orbits',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const mA=RI(15,40),mB=RI(10,35),d0=RS(3,9,0.5),rA=RDv(d0*mB/(mA+mB),1),rB=RDv(d0-rA,1),d=rA+rB,MAk=mA*1.99e30,MBk=mB*1.99e30;
  const Fo=6.67e-11*MAk*MBk/(d*1e10)**2,Tsq=4*Math.PI**2*MBk*rB*1e10/Fo,t=Math.sqrt(Tsq);
  return{q:[`Two black holes orbit their common centre of mass. Black hole A (${mA} solar masses) has an orbit radius of ${F(rA,1)} × 10¹⁰ m; black hole B (${mB} solar masses) has an orbit radius of ${F(rB,1)} × 10¹⁰ m. Mass of the Sun = 1.99 × 10³⁰ kg.`,'(a) Calculate the force between the black holes.','(b) By considering the orbit of B, find the period of the orbit.'],
  p:[['A','Force',[`Separation = ${F(rA,1)} + ${F(rB,1)} = ${F(d,1)} × 10¹⁰ m; m(A) = ${Sci(MAk,3)} kg, m(B) = ${Sci(MBk,3)} kg`,`F = Gm₁m₂ ÷ r² = 6.67 × 10⁻¹¹ × ${Sci(MAk,3)} × ${Sci(MBk,3)} ÷ (${F(d,1)} × 10¹⁰)² = ${Sci(Fo,2)} N`]],
     ['B','Period',[`For B, gravity is the centripetal force: F = mω²r with r = B's own orbit radius, ${F(rB,1)} × 10¹⁰ m`,`ω = 2π/T, so T² = 4π²m(B)r(B) ÷ F = ${Sci(Tsq,3)} s²`,`T = ${Sci(t,2)} s = ${Sig(t/86400,3)} days`]]]};
}}
