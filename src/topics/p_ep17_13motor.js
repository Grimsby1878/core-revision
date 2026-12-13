{id:'p_ep17_motor',subj:'phys',name:'Year 13 June 2017 P1: Electrostatic motor (Q18)',sub:"Coulomb's law, moments and power",gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const qq=RS(0.05,0.2,0.01),r=RS(3,8,0.5),L=RI(6,12),W=RS(100,400,10),Fo=8.99e9*(qq*1e-6)**2/(r/100)**2,d=L/200,Mo=2*Fo*d,P=Mo*W;
  const Pn=+(P*Pick(0.6,0.8,1.25,1.6)).toPrecision(2),ok=P>=Pn;
  return{q:[`In an electrostatic motor, a rod of length ${L} cm pivots about its centre, with a charged sphere at each end. Each end sphere is attracted by a fixed sphere ${F(r,1)} cm away (centre to centre). Every sphere carries a charge of ${F(qq,2)} μC.`,'(a) Find the force between one pair of spheres.','(b) Find the total moment about the pivot.',`(c) Could this motor run a pump needing ${Sig(Pn,2)} W at ${N(W)} rad s⁻¹?`],
  p:[['A','Force',[`F = kQ₁Q₂ ÷ r² = 8.99 × 10⁹ × (${F(qq,2)} × 10⁻⁶)² ÷ ${F(r/100,3)}² = ${Sig(Fo,3)} N`]],
     ['B','Moment',[`Each sphere is ${N(L/2)} cm = ${F(d,3)} m from the pivot`,`Two forces turn the rod the same way: moment = 2 × ${Sig(Fo,3)} × ${F(d,3)} = ${Sci(Mo,3)} N m`]],
     ['C','Power',['Power = moment × angular velocity (P = W/t = F(rθ)/t = Fr × ω)',`P = ${Sci(Mo,3)} × ${N(W)} = ${Sig(P,3)} W`,`${Sig(P,3)} W ${ok?'≥ '+Sig(Pn,2)+' W, so YES in principle':'< '+Sig(Pn,2)+' W, so NO'}`]]]};
}}
