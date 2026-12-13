{id:'p_ep17_mom',subj:'phys',name:'Year 13 June 2017 P1: Momentum (Q2)',sub:'Trolleys colliding and sticking together',gen(){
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
  const pA=m1*u1,pB=-m2*u2,tot=pA+pB,m=m1+m2,V=tot/m,keb=0.5*m1*u1**2+0.5*m2*u2**2,kea=0.5*m*V**2,d=V>0?'to the right':'to the left';
  return{q:[`Trolley A (mass ${F(m1,2)} kg) moves to the right at ${F(u1,1)} m s⁻¹. Trolley B (mass ${F(m2,2)} kg) moves to the left at ${F(u2,1)} m s⁻¹. They collide and stick together.`,'(a) Find the total momentum after the collision.','(b) Find their velocity after the collision.','(c) Find the kinetic energy lost.'],
  p:[['A','Total momentum',[`Take right as positive. p(A) = ${F(m1,2)} × ${F(u1,1)} = ${F(pA,2)} kg m s⁻¹`,`p(B) = ${F(m2,2)} × (−${F(u2,1)}) = ${F(pB,2)} kg m s⁻¹`,`Total = ${F(tot,2)} kg m s⁻¹ (momentum is conserved, so this is also the total after)`]],
     ['B','Velocity after',[`v = total momentum ÷ total mass = ${F(tot,2)} ÷ ${F(m,2)} = ${F(Math.abs(V),2)} m s⁻¹ ${d}`]],
     ['C','Kinetic energy lost',[`KE before = ½(${F(m1,2)})(${F(u1,1)})² + ½(${F(m2,2)})(${F(u2,1)})² = ${F(keb,2)} J`,`KE after = ½(${F(m,2)})(${F(Math.abs(V),2)})² = ${F(kea,2)} J`,`KE lost = ${F(keb-kea,2)} J`]]]};
}}
