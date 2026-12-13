{id:'p_ep17p2_gw',subj:'phys',name:'Year 13 June 2017 P2: Gravitational waves (Q20)',sub:'Wavelength and strain',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const nw=Pick(1.5,2,2.5,3),dt=RS(0.03,0.08,0.01),st=RS(0.5,2,0.1);
  const t=dt/nw,fr=1/t,lam=3e8/fr,dl=st*1e-21*4000,fp=dl/8.8e-16,rat=fp/0.001,ok=rat>=0.5&&rat<=2;
  return{q:[`A gravitational-wave signal shows ${N(nw)} complete waves in ${F(dt,2)} s. Its maximum strain is ${F(st,1)} × 10⁻²¹. The waves travel at 3.00 × 10⁸ m s⁻¹ and each LIGO arm is 4.0 km long. Diameter of a proton = 8.8 × 10⁻¹⁶ m.`,'(a) Find the mean wavelength.','(b) Find the maximum change in arm length.','(c) An article says the change is about 0.001 proton diameters. Does that apply here?'],
  p:[['A','Wavelength',[`T = ${F(dt,2)} ÷ ${N(nw)} = ${Sig(t,3)} s; f = 1/T = ${Sig(fr,3)} Hz`,`λ = v/f = 3.00 × 10⁸ ÷ ${Sig(fr,3)} = ${Sci(lam,2)} m`]],
     ['B','Change in length',[`Strain = ΔL/L, so ΔL = ${F(st,1)} × 10⁻²¹ × 4000 = ${Sci(dl,2)} m`]],
     ['C','The article',[`ΔL ÷ proton diameter = ${Sci(dl,2)} ÷ 8.8 × 10⁻¹⁶ = ${Sig(fp,2)}`,`${Sig(fp,2)} is about ${Sig(rat,2)} times 0.001, so the statement ${ok?'roughly applies':'does NOT apply'}`]]]};
}}
