{id:'p_ep17p3_sprs',subj:'phys',name:'Year 13 June 2017 P3: Springs in series (Q11)',sub:'Spring constant and oscillation frequency',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const Fm=RS(1,2,0.1),x=RS(4,8,0.5),k=RI(15,40),nn=Pick(2,3),m=RS(80,300,10),kk=Fm/(x/100),Kt=k/nn,T=2*Math.PI*Math.sqrt(m/1000/Kt);
  return{q:[`The best-fit line on a force–extension graph for a spring passes through the origin and the point (${F(x,1)} cm, ${F(Fm,1)} N). Separately, ${nn} identical springs, each of spring constant ${k} N m⁻¹, are joined in series and a ${N(m)} g magnet hangs from them.`,'(a) Find the spring constant from the graph.','(b) Find the spring constant of the series combination.','(c) Find the frequency of vertical oscillations of the magnet.'],
  p:[['A','From the graph',[`k = gradient = ${F(Fm,1)} N ÷ ${F(x/100,3)} m = ${Sig(kk,3)} N m⁻¹ (convert cm to m!)`]],
     ['B','In series',[`In series each spring carries the full load, so the total extension is ${nn} times larger`,`k(total) = ${k} ÷ ${nn} = ${Sig(Kt,3)} N m⁻¹`]],
     ['C','Frequency',[`T = 2π√(m/k) = 2π√(${F(m/1000,3)} ÷ ${Sig(Kt,3)}) = ${Sig(T,3)} s`,`f = 1/T = ${Sig(1/T,2)} Hz`]]]};
}}
