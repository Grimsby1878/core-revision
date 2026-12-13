{id:'p_ep17p3_mix',subj:'phys',name:'Year 13 June 2017 P3: Independent practice',sub:'Six mixed questions from the paper',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const T=RS(0.8,3,0.05),Lp=G*T*T/(4*Math.PI**2);
  const [v,rho]=Pick([5100,2700],[5900,7850],[3400,8500],[3700,8960]);
  const d=RS(0.2,0.9,0.01),dd=Pick(0.01,0.02);
  const T2=RI(20,100)*100;
  const lab=656.2,obs=RDv(lab+RS(0.1,0.6,0.1)*Pick(1,-1),1),vv=Math.abs(obs-lab)/lab*3e8;
  const k=RI(15,40),nn=Pick(2,3),m=RS(80,300,10),Tm=2*Math.PI*Math.sqrt(m/1000/(k/nn));
  return{q:[`a) Find the length of a simple pendulum with a period of ${F(T,2)} s.`,`b) Sound travels at ${N(v)} m s⁻¹ in a rod of density ${N(rho)} kg m⁻³. Find the Young modulus (v = √(E/ρ)).`,`c) A wire's diameter is ${F(d,2)} mm ± ${N(dd)} mm. Find the percentage uncertainty in its cross-sectional area.`,`d) Find the mean kinetic energy of a gas atom at ${T2} K.`,`e) A line of lab wavelength ${F(lab,1)} nm is measured at ${F(obs,1)} nm in a star's spectrum. Find the star's speed and direction.`,`f) ${nn} identical springs (k = ${k} N m⁻¹ each) are joined in series and a ${N(m)} g mass hangs from them. Find the frequency of oscillation.`],
  p:[['A','Pendulum length',[`L = gT²/4π² = 9.81 × ${F(T,2)}² ÷ 4π² = ${Sig(Lp,3)} m`]],
     ['B','Young modulus',[`E = v²ρ = ${N(v)}² × ${N(rho)} = ${Sci(v*v*rho,2)} Pa`]],
     ['C','Area uncertainty',[`% in d = ${Sig(dd/d*100,2)}%; A ∝ d², so % in A = ${Sig(2*dd/d*100,2)}%`]],
     ['D','Mean KE',[`3/2 kT = 1.5 × 1.38 × 10⁻²³ × ${T2} = ${Sci(1.5*1.38e-23*T2,2)} J`]],
     ['E','Doppler shift',[`v = ${F(Math.abs(obs-lab),1)} ÷ ${F(lab,1)} × 3.00 × 10⁸ = ${Sci(vv,2)} m s⁻¹, ${obs<lab?'towards us':'away from us'}`]],
     ['F','Springs in series',[`k = ${k}/${nn} = ${Sig(k/nn,3)} N m⁻¹; T = 2π√(m/k) = ${Sig(Tm,3)} s; f = ${Sig(1/Tm,2)} Hz`]]]};
}}
