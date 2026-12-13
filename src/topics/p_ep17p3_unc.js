{id:'p_ep17p3_unc',subj:'phys',name:'Year 13 June 2017 P3: Resistivity uncertainties (Q6)',sub:'Percentage uncertainties and the minimum value',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const r=RS(5,30,0.1),d=RS(0.2,0.5,0.01),L=RS(0.5,1.5,0.05),dR=0.1,dd=Pick(0.01,0.005),dl=Pick(0.05,0.01,0.005);
  const pR=dR/r*100,pd=dd/d*100,pL=dl/L*100;
  let big='R';if(pL>pR)big='L';if(2*pd>pR&&2*pd>pL)big='d (doubled)';
  const a=Math.PI*(d/2*0.001)**2,rho=r*a/L,Amin=Math.PI*((d-dd)/2*0.001)**2,rmin=(r-dR)*Amin/(L+dl);
  return{q:[`A student measures a resistance wire: R = ${F(r,1)} Ω ± ${N(dR)} Ω, diameter d = ${F(d,2)} mm ± ${N(dd)} mm, length L = ${F(L,2)} m ± ${N(dl)} m. Resistivity ρ = RA/L, with A = πd²/4.`,'(a) Which measurement contributes the greatest uncertainty to ρ?','(b) Calculate ρ.','(c) Calculate the minimum possible value of ρ.'],
  p:[['A','Largest uncertainty',[`% uncertainties: R ${Sig(pR,2)}%, L ${Sig(pL,2)}%, d ${Sig(pd,2)}%`,`A ∝ d², so d contributes 2 × ${Sig(pd,2)} = ${Sig(2*pd,2)}%`,`Largest contribution: ${big}`]],
     ['B','Resistivity',[`A = π × (${F(d/2,3)} × 10⁻³)² = ${Sci(a,3)} m²`,`ρ = ${F(r,1)} × ${Sci(a,3)} ÷ ${F(L,2)} = ${Sci(rho,3)} Ω m`]],
     ['C','Minimum ρ',[`Minimum: smallest R and d, LARGEST L: R = ${F(r-dR,1)} Ω, d = ${F(d-dd,3)} mm, L = ${F(L+dl,3)} m`,`ρ(min) = ${F(r-dR,1)} × ${Sci(Amin,3)} ÷ ${F(L+dl,3)} = ${Sci(rmin,3)} Ω m`]]]};
}}
