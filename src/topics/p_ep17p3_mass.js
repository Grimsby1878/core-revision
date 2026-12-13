{id:'p_ep17p3_mass',subj:'phys',name:'Year 13 June 2017 P3: Mass spectrometer (Q13)',sub:'Velocity selector and path radius',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const RSg=(x,n)=>{const k=10**(Ex(x)-n+1);return Math.floor(x/k+0.5)*k};
  const [n1,u1,n2,u2]=Pick(['chlorine-35',34.97,'chlorine-37',36.97],['neon-20',19.99,'neon-22',21.99],['magnesium-24',23.99,'magnesium-26',25.98],['boron-10',10.01,'boron-11',11.01]);
  const kV=RS(2,10,0.5),ds=RS(1,5,0.5),Vp=RI(50,300),Bf=RS(0.2,0.6,0.05);
  const m=u1*1.66e-27,v=Math.sqrt(2*1.6e-19*kV*1000/m),E=Vp/(ds/100),Bs=RSg(E/v*Pick(1,1,0.8,1.25)*1000,3),vsel=E/(Bs/1000),ok=Math.abs(vsel-v)/v<0.05;
  const r1=m*v/(Bf*1.6e-19),r2=u2*1.66e-27*v/(Bf*1.6e-19);
  return{q:[`Singly charged ${n1} ions (${N(u1)} u) are accelerated through ${F(kV,2)} kV. A velocity selector has plates ${F(ds,1)} cm apart with ${Vp} V across them and a magnetic field of ${Sig(Bs,3)} mT. The ions then enter a uniform field of ${F(Bf,2)} T. (1 u = 1.66 × 10⁻²⁷ kg)`,'(a) Find the speed of the ions.','(b) Is the selector set correctly for this speed?',`(c) Find the radius of their path, and of ${n2} ions (${N(u2)} u) at the same speed.`],
  p:[['A','Speed',[`m = ${N(u1)} × 1.66 × 10⁻²⁷ = ${Sci(m,3)} kg; ½mv² = QV`,`v = √(2QV/m) = √(2 × 1.6 × 10⁻¹⁹ × ${N(kV*1000)} ÷ ${Sci(m,3)}) = ${Sci(v,3)} m s⁻¹`]],
     ['B','Velocity selector',[`Selector: EQ = BQv, so it passes v = E/B; E = V/d = ${Vp} ÷ ${F(ds/100,3)} = ${Sig(E,3)} V m⁻¹`,`E/B = ${Sig(E,3)} ÷ ${Sci(Bs/1000,3)} = ${Sci(vsel,3)} m s⁻¹: ${ok?'matches, so it IS suitable':'does not match, so it is NOT suitable'}`]],
     ['C','Radius',[`r = mv/BQ = ${Sci(m,3)} × ${Sci(v,3)} ÷ (${F(Bf,2)} × 1.6 × 10⁻¹⁹) = ${Sig(r1,3)} m`,`${n2}: r = ${Sig(r2,3)} m (more mass, same charge and speed → larger radius, less curved)`]]]};
}}
