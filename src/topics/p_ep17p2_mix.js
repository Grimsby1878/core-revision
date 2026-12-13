{id:'p_ep17p2_mix',subj:'phys',name:'Year 13 June 2017 P2: Independent practice',sub:'Six mixed questions from the paper',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const Nn=RI(5,40),t=Pick(10,20,30,60);
  const E=RS(100,2000,5),L=Pick(838,2260,334,109);
  const a=Pick(0.5,2,3,4),k=Pick(0.5,2,3);
  const uo=RS(4,20,0.1),v=RS(4,30,0.1);
  const Ng=Pick(100,300,500,600),lam=Pick(405,532,633,650),sn=lam*1e-6*Ng,th=Math.asin(sn)*180/Math.PI;
  const lam2=Pick(200,250,300,400,500,600),phi=Pick(2.3,3.6,4.3,5.1),EJ=6.63e-34*3e8/(lam2*1e-9),Eph=EJ/1.6e-19;
  return{q:[`a) A swing completes ${Nn} oscillations in ${t} s. Find the frequency and the period.`,`b) ${N(E)} J is transferred when a vapour condenses. Its specific latent heat of vaporisation is ${N(L)} kJ kg⁻¹. Find the mass that condenses.`,`c) A black body's surface area is multiplied by ${N(a)} and its temperature by ${N(k)}. By what factor does its luminosity change?`,`d) An object is ${F(uo,1)} cm from a lens and its image is ${F(v,1)} cm from the lens. Find the magnification.`,`e) Light of wavelength ${lam} nm passes through a grating with ${Ng} lines per mm. Find the angle of the first-order maximum.`,`f) Light of wavelength ${lam2} nm falls on a metal of work function ${N(phi)} eV. Are electrons emitted?`],
  p:[['A','Frequency and period',[`f = ${Nn} ÷ ${t} = ${Sig(Nn/t,2)} Hz; T = 1/f = ${Sig(t/Nn,2)} s`]],
     ['B','Latent heat',[`Δm = ΔE ÷ L = ${N(E)} ÷ ${N(L*1000)} = ${Sci(E/(L*1000),2)} kg`]],
     ['C','Luminosity factor',[`L = σAT⁴: factor = ${N(a)} × ${N(k)}⁴ = ${N(a*k**4)}`]],
     ['D','Magnification',[`m = v/u = ${F(v,1)} ÷ ${F(uo,1)} = ${Sig(v/uo,2)}`]],
     ['E','Grating angle',[`d = 1 ÷ (${Ng} × 10³) = ${Sci(1/(Ng*1000),3)} m; sin θ = λ/d = ${F(sn,3)}; θ = ${F(th,1)}°`]],
     ['F','Photoelectric effect',[`E = hc/λ = ${Sci(EJ,3)} J = ${F(Eph,2)} eV; ${Eph>phi?'> '+N(phi)+' eV, so YES':'< '+N(phi)+' eV, so NO'}`]]]};
}}
