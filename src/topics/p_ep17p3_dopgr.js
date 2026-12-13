{id:'p_ep17p3_dopgr',subj:'phys',name:'Year 13 June 2017 P3: Doppler and the grating (Q12)',sub:'Star velocity and grating angles',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const lab=Pick(656.2,486.1,589.0),obs=RDv(lab+RS(0.1,0.6,0.1)*Pick(1,-1),1),dg=RS(1,3,0.2);
  const dl=RDv(obs-lab,1),v=Math.abs(dl)/lab*3e8,way=dl<0?'TOWARDS Earth (blueshift)':'AWAY from Earth (redshift)';
  const t1=Math.asin(lab*1e-9/(dg*1e-6))*180/Math.PI,t2=Math.asin(obs*1e-9/(dg*1e-6))*180/Math.PI;
  return{q:[`A spectral line has a laboratory wavelength of ${F(lab,1)} nm. In the light from a nearby star it is measured at ${F(obs,1)} nm. A diffraction grating of spacing ${F(dg,1)} × 10⁻⁶ m is suggested for measuring the difference.`,'(a) Find the star\'s velocity relative to Earth and its direction.','(b) Find the first-order angles for both wavelengths.','(c) Comment on whether the grating is suitable.'],
  p:[['A','Velocity',[`Δλ = ${F(obs,1)} − ${F(lab,1)} = ${F(dl,1)} nm`,`v = (Δλ/λ)c = ${F(Math.abs(dl),1)} ÷ ${F(lab,1)} × 3.00 × 10⁸ = ${Sci(v,2)} m s⁻¹, ${way}`]],
     ['B','Grating angles',[`d sin θ = nλ with n = 1: sin θ = λ ÷ (${F(dg,1)} × 10⁻⁶)`,`θ = ${F(t1,3)}° for ${F(lab,1)} nm and ${F(t2,3)}° for ${F(obs,1)} nm`]],
     ['C','Suitable?',[`Difference = ${F(Math.abs(t2-t1),3)}°`,'Far too small to measure with school equipment, so the grating is NOT suitable']]]};
}}
