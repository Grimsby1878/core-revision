{id:'p_ep17p3_donow',subj:'phys',name:"Year 13 June 2017 P3: Do Now",sub:'Five warm-up questions',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const L=RS(0.2,2,0.05),m=RS(50,500,50),k=RI(10,60),pend=Pick(true,false);
  const q1=pend?[`1. Find the period of a simple pendulum of length ${F(L,2)} m.`,`T = 2π√(l/g) = 2π√(${F(L,2)} ÷ 9.81) = ${Sig(2*Math.PI*Math.sqrt(L/G),3)} s`]:[`1. Find the period of a ${N(m)} g mass on a spring with k = ${k} N m⁻¹.`,`T = 2π√(m/k) = 2π√(${F(m/1000,3)} ÷ ${k}) = ${Sig(2*Math.PI*Math.sqrt(m/1000/k),3)} s`];
  const d=RS(0.15,0.95,0.01),dd=Pick(0.01,0.02);
  const q3=Pick(['y = axⁿ','Plot log y against log x; gradient = n, intercept = log a'],['y = a eᵏˣ','Plot ln y against x; gradient = k, intercept = ln a'],['L = L₀Mᵖ','Plot log L against log M; gradient = p, intercept = log L₀']);
  const q4=Pick(["State Newton's first law.",'An object stays at rest or moves at constant velocity unless a resultant force acts on it'],["State Newton's second law.",'The resultant force is proportional to the rate of change of momentum (F = ma for constant mass)'],["State Newton's third law.",'If A exerts a force on B, B exerts an equal and opposite force of the same type on A']);
  const u=Pick(34.97,36.97,19.99,21.99,23.99,25.98,10.01,11.01,4.00,12.00);
  return{q:["Answer in silence in your book. 5 minutes.",q1[0],`2. A diameter is ${F(d,2)} mm ± ${N(dd)} mm. Find its percentage uncertainty.`,`3. If ${q3[0]}, what should you plot to get a straight line? What is the gradient?`,'4. '+q4[0],`5. Convert ${F(u,2)} u into kg. (1 u = 1.66 × 10⁻²⁷ kg)`],
  p:[["A","Question 1",[q1[1]]],["B","Question 2",[`${N(dd)} ÷ ${F(d,2)} × 100 = ${Sig(dd/d*100,2)}%`]],["C","Question 3",[q3[1]]],["D","Question 4",[q4[1]]],["E","Question 5",[`${F(u,2)} × 1.66 × 10⁻²⁷ = ${Sci(u*1.66e-27,3)} kg`]]]};
}}
