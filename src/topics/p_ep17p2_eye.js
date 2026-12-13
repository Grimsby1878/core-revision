{id:'p_ep17p2_eye',subj:'phys',name:'Year 13 June 2017 P2: The eye (Q18)',sub:'Lens power and refraction',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const fc=RS(2,2.6,0.01),fl=RS(4,7,0.01),claim=Pick(65,70,75,80),fs=RS(1.5,1.8,0.1),vr=RS(2.2,2.6,0.1),ang=RI(10,40),vc=RS(2.1,2.25,0.01);
  const pc=100/fc,Pl=100/fl,Pt=pc+Pl,pc2=pc/Pt*100,uo=1/(1/fs-1/vr),Nn=3/vc,th=Math.asin(Math.sin(rad(ang))/Nn)*180/Math.PI,ok=Math.abs(pc2-claim)<=2;
  return{q:[`The cornea has focal length ${F(fc,2)} cm and the eye lens ${F(fl,2)} cm. It is claimed the cornea provides ${claim}% of the eye's focusing power. Together they act as one lens of focal length ${F(fs,1)} cm, ${F(vr,1)} cm from the retina. Light travels at 3.00 × 10⁸ m s⁻¹ in air and ${F(vc,2)} × 10⁸ m s⁻¹ in the cornea.`,'(a) Is the claim correct?','(b) Find the object distance for a focused image.',`(c) A ray hits the cornea at ${ang}° to the normal. Find its angle in the cornea.`],
  p:[['A','The claim',[`P = 1/f (f in m): P(cornea) = 1 ÷ ${F(fc/100,4)} = ${F(pc,1)} D; P(lens) = 1 ÷ ${F(fl/100,4)} = ${F(Pl,1)} D`,`Total power = ${F(pc,1)} + ${F(Pl,1)} = ${F(Pt,1)} D; cornea = ${F(pc,1)} ÷ ${F(Pt,1)} = ${F(pc2,0)}%`,`${F(pc2,0)}% ${ok?'≈ '+claim+'%, so the claim is correct':'is not '+claim+'%, so the claim is NOT correct'}`]],
     ['B','Object distance',[`1/u = 1/f − 1/v = 1/${F(fs,1)} − 1/${F(vr,1)}, so u = ${Sig(uo,2)} cm`]],
     ['C','Angle in the cornea',[`n = c(air) ÷ c(cornea) = 3.00 ÷ ${F(vc,2)} = ${F(Nn,3)}`,`1 × sin ${ang}° = ${F(Nn,3)} × sin θ, so θ = ${F(th,1)}°`]]]};
}}
