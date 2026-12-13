{id:'p_ep17_pump',subj:'phys',name:'Year 13 June 2017 P1: Magnetic pump (Q14)',sub:'Resistivity of salt water and F = BIl',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const rho=RS(0.8,2.4,0.1),d=RS(0.4,1,0.05),W=RS(0.3,0.8,0.05),L=RI(20,40),V=Pick(1.5,3,4.5),B=RS(0.2,0.6,0.05);
  const Am=W*L,a=Am*1e-6,ll=d*1e-3,r=rho*ll/a,i=V/r,Fo=B*i*ll;
  return{q:[`Salt water of resistivity ${F(rho,1)} Ω m fills the gap between two electrodes ${F(d,2)} mm apart. Each electrode measures ${F(W,2)} mm × ${L} mm. The electrodes are connected to a ${F(V,1)} V cell. A magnetic field of ${F(B,2)} T acts at right angles to the current.`,'(a) Find the resistance of the salt water.','(b) Find the current.','(c) Find the force on the salt water.'],
  p:[['A','Resistance',[`Current crosses the gap, so length l = ${F(d,2)} mm = ${Sci(ll,2)} m`,`Area A = ${F(W,2)} × ${L} = ${Sig(Am,3)} mm² = ${Sci(a,3)} m²`,`R = ρl ÷ A = ${F(rho,1)} × ${Sci(ll,2)} ÷ ${Sci(a,3)} = ${Sig(r,3)} Ω`]],
     ['B','Current',[`I = V ÷ R = ${F(V,1)} ÷ ${Sig(r,3)} = ${Sci(i,3)} A = ${Sig(i*1000,3)} mA`]],
     ['C','Force',[`F = BIl sin θ, with θ = 90° and l = the gap, ${F(d,2)} mm`,`F = ${F(B,2)} × ${Sci(i,3)} × ${Sci(ll,2)} = ${Sci(Fo,3)} N`]]]};
}}
