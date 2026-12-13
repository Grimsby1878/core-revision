{id:'p_ep17p2_dopp',subj:'phys',name:'Year 13 June 2017 P2: Redshift (Q8 and Q13)',sub:'Doppler shift and Hubble\'s law',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const [nm,lab]=Pick(['hydrogen-alpha',656.3],['hydrogen-beta',486.1],['hydrogen-gamma',434.0],['calcium K',393.4]);
  const z0=RS(0.002,0.05,0.001),obs=RDv(lab*(1+z0),1),dl=RDv(obs-lab,1),z=dl/lab,v=z*3e8,d=v/2.2e-18;
  return{q:[`The ${nm} line has a laboratory wavelength of ${F(lab,1)} nm. In the spectrum of a distant galaxy it is observed at ${F(obs,1)} nm. Take the Hubble constant H₀ = 2.2 × 10⁻¹⁸ s⁻¹.`,'(a) Find the redshift z.','(b) Find the galaxy\'s velocity relative to Earth and say whether it is approaching or receding.','(c) Estimate the galaxy\'s distance.'],
  p:[['A','Redshift',[`Δλ = ${F(obs,1)} − ${F(lab,1)} = ${F(dl,1)} nm`,`z = Δλ/λ = ${F(dl,1)} ÷ ${F(lab,1)} = ${Sci(z,3)} (λ is the LAB wavelength)`]],
     ['B','Velocity',[`v = zc = ${Sci(z,3)} × 3.00 × 10⁸ = ${Sci(v,3)} m s⁻¹`,'The wavelength is longer (redshift), so the galaxy is moving AWAY from us (receding)']],
     ['C','Distance',[`Hubble's law: v = H₀d, so d = v/H₀`,`d = ${Sci(v,3)} ÷ 2.2 × 10⁻¹⁸ = ${Sci(d,2)} m = ${Sci(d/9.46e15,2)} light-years`]]]};
}}
