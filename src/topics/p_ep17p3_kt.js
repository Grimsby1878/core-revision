{id:'p_ep17p3_kt',subj:'phys',name:'Year 13 June 2017 P3: Atoms in a star (Q12c)',sub:'Mean kinetic energy and r.m.s. speed',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const T=RI(25,100)*100,E=1.5*1.38e-23*T;
  return{q:[`Hydrogen and helium atoms in a star's photosphere are at ${T} K. Mass of a hydrogen atom = 1.67 × 10⁻²⁷ kg; mass of a helium atom = 6.64 × 10⁻²⁷ kg.`,'(a) Calculate the mean kinetic energy of an atom.','(b) Find the root-mean-square speed of each type of atom.','(c) Describe how the atoms emit visible light.'],
  p:[['A','Mean KE',[`½m⟨c²⟩ = 3/2 kT = 1.5 × 1.38 × 10⁻²³ × ${T} = ${Sci(E,2)} J`,'The SAME for hydrogen and helium: mean KE depends only on temperature']],
     ['B','r.m.s. speeds',[`H: c(rms) = √(2E/m) = √(2 × ${Sci(E,2)} ÷ 1.67 × 10⁻²⁷) = ${Sci(Math.sqrt(2*E/1.67e-27),2)} m s⁻¹`,`He: c(rms) = √(2 × ${Sci(E,2)} ÷ 6.64 × 10⁻²⁷) = ${Sci(Math.sqrt(2*E/6.64e-27),2)} m s⁻¹ (4 times the mass → half the speed)`]],
     ['C','Emitting light',['Electrons in the atoms drop to lower energy levels, emitting photons with hf = ΔE']]]};
}}
