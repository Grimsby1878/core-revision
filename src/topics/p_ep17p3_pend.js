{id:'p_ep17p3_pend',subj:'phys',name:'Year 13 June 2017 P3: Simple pendulum (Q4)',sub:'Period, length and timing uncertainty',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const th=RS(0.5,1.5,0.05),nn=Pick(10,20,25),T=2*th,L=G*T*T/(4*Math.PI**2),tot=nn*T;
  return{q:[`A simple pendulum takes ${F(th,2)} s to swing from its highest point on one side to its highest point on the other side. A student times ${nn} oscillations with a stopwatch; her reaction time is about 0.2 s.`,'(a) Find the period T.','(b) Find the length L of the pendulum.',`(c) Find the percentage uncertainty in T from timing one oscillation and from timing ${nn} oscillations.`],
  p:[['A','Period',[`Highest point to highest point is HALF an oscillation, so T = 2 × ${F(th,2)} = ${F(T,2)} s`]],
     ['B','Length',[`T = 2π√(L/g), so L = gT² ÷ 4π²`,`L = 9.81 × ${F(T,2)}² ÷ 4π² = ${Sig(L,3)} m`]],
     ['C','Uncertainty',[`One oscillation: 0.2 ÷ ${F(T,2)} × 100 = ${Sig(0.2/T*100,2)}%`,`${nn} oscillations take ${Sig(tot,3)} s: 0.2 ÷ ${Sig(tot,3)} × 100 = ${Sig(0.2/tot*100,2)}%`,'Timing many oscillations divides the same reaction-time uncertainty by a bigger time']]]};
}}
