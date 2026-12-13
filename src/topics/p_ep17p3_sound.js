{id:'p_ep17p3_sound',subj:'phys',name:'Year 13 June 2017 P3: Pulse in a rod (Q7)',sub:'Speed of sound and the Young modulus',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const [nm,rho,E]=Pick(['steel',7850,2.7e11],['aluminium',2700,7e10],['brass',8500,1e11],['copper',8960,1.2e11]);
  const L=RS(0.8,1.6,0.02),v0=Math.sqrt(E/rho),t1=RI(5,15)*100,T2=t1+Math.floor(2*L/v0*1e6/10+0.5)*10;
  const T=(T2-t1)*1e-6,v=2*L/T,Ey=v*v*rho;
  return{q:[`A ${nm} rod of length ${F(L,2)} m is tapped at one end. A data logger shows the hammer is in contact from ${t1} μs to ${T2} μs: the time for the pulse to travel to the far end and back. Density of ${nm} = ${N(rho)} kg m⁻³.`,'(a) Find the speed of the pulse.','(b) Use v = √(E/ρ) to find the Young modulus.'],
  p:[['A','Speed',[`t = ${T2} − ${t1} = ${T2-t1} μs = ${Sci(T,3)} s`,`Distance = there and back = 2 × ${F(L,2)} = ${F(2*L,2)} m`,`v = ${F(2*L,2)} ÷ ${Sci(T,3)} = ${Sig(v,3)} m s⁻¹`]],
     ['B','Young modulus',[`v = √(E/ρ), so E = v²ρ`,`E = ${Sig(v,3)}² × ${N(rho)} = ${Sci(Ey,2)} Pa`]]]};
}}
