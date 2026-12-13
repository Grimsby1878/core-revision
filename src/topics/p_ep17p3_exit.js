{id:'p_ep17p3_exit',subj:'phys',name:'Year 13 June 2017 P3: Exit ticket',sub:'Three quick questions',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const d=RS(0.2,0.9,0.01),dd=Pick(0.01,0.02),k=RI(15,40),nn=Pick(2,3,4);
  const [u1,u2]=Pick([34.97,36.97],[19.99,21.99],[23.99,25.98]),r=RS(0.1,0.4,0.01);
  return{q:[`a) A diameter is measured as ${F(d,2)} mm ± ${N(dd)} mm. What is the percentage uncertainty in the cross-sectional area?`,`b) ${nn} identical springs, each with k = ${k} N m⁻¹, are joined in series. What is the spring constant of the combination?`,`c) Ions of mass ${N(u1)} u follow a circle of radius ${F(r,3)} m in a magnetic field. Find the radius for ions of mass ${N(u2)} u with the same charge and speed.`],
  p:[['A','Area uncertainty',[`2 × (${N(dd)} ÷ ${F(d,2)} × 100) = ${Sig(2*dd/d*100,2)}%`]],
     ['B','Springs in series',[`k(total) = ${k} ÷ ${nn} = ${Sig(k/nn,3)} N m⁻¹ (each spring carries the full load)`]],
     ['C','Radius',[`r = mv/BQ, so r ∝ m: r = ${F(r,3)} × ${N(u2)} ÷ ${N(u1)} = ${Sig(r*u2/u1,3)} m`]]]};
}}
