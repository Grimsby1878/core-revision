{id:'p_ep17p2_donow',subj:'phys',name:"Year 13 June 2017 P2: Do Now",sub:'Five warm-up questions',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const m=RS(0.2,1.5,0.05),r=RS(0.4,1.5,0.05),v=RS(2,8,0.5),Fc=m*v*v/r;
  const Fs=RS(1,6,0.5),x=RS(2,10,0.5);
  const law=Pick(['Newton\'s law of gravitation','F = Gm₁m₂/r², where r is the distance between the CENTRES of the masses'],['Coulomb\'s law','F = Q₁Q₂/4πε₀r², where r is the distance between the CENTRES of the charges']);
  const mw=RS(100,500,50),t1=RI(10,25),t2=t1+RI(3,8)*10,c=Pick([4200,'water'],[900,'aluminium'],[390,'copper']),Eh=mw/1000*c[0]*(t2-t1);
  const [yr,yl]=Pick([1.25e9,'1.25 × 10⁹'],[4.5e9,'4.5 × 10⁹'],[5730,'5730'],[29,'29'],[1600,'1600']),sec=yr*365*24*3600;
  return{q:["Answer in silence in your book. 5 minutes.",`1. A ${N(m)} kg mass moves in a circle of radius ${F(r,2)} m at ${F(v,1)} m s⁻¹. Find the centripetal force.`,`2. A spring extends ${F(x,1)} cm under a force of ${F(Fs,1)} N. Find its spring constant in N m⁻¹.`,`3. Write ${law[0]} and state what r means.`,`4. ${mw} g of ${c[1]} (c = ${c[0]} J kg⁻¹ K⁻¹) is heated from ${t1} °C to ${t2} °C. Find the energy needed.`,`5. Convert ${yl} years into seconds.`],
  p:[["A","Question 1",[`F = mv²/r = ${N(m)} × ${F(v,1)}² ÷ ${F(r,2)} = ${Sig(Fc,3)} N`]],["B","Question 2",[`k = F/Δx = ${F(Fs,1)} ÷ ${F(x/100,3)} = ${Sig(Fs/(x/100),3)} N m⁻¹ (cm → m first)`]],["C","Question 3",[law[1]]],["D","Question 4",[`ΔE = mcΔθ = ${F(mw/1000,3)} × ${c[0]} × ${t2-t1} = ${Sig(Eh,3)} J`]],["E","Question 5",[`${yl} × 365 × 24 × 3600 = ${Sci(sec,3)} s`]]]};
}}
