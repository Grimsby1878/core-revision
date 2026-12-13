{id:'p_ep17_ramp',subj:'phys',name:'Year 13 June 2017 P1: Ramp motion (Q17)',sub:'Tangent to a p.d.–time graph and a = g sin θ',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const th=RS(3,8,0.1),L=Pick(1.5,2,2.5),a=G*Math.sin(rad(th)),Gr=RDv(a*1.28*1.5/L,2),v1=RDv(Gr*L/1.5,2),v2=RDv(v1+a*0.5,2),k=L/1.5,ac=(v2-v1)/0.5,sn=ac/G,thc=Math.asin(sn)*180/Math.PI;
  const thm=Math.max(1,Math.floor(thc+0.5)+Pick(-2,-1,0,0,1,2)),inside=Math.abs(thc-thm)<=1;
  return{q:[`A friction-free trolley accelerates down a ramp. A resistance wire acts as a position sensor: 1.5 V represents ${F(L,2)} m. At t = 1.5 s, the tangent to the p.d.–time graph has a gradient of ${F(Gr,2)} V s⁻¹. At t = 2.0 s the trolley's velocity is ${F(v2,2)} m s⁻¹.`,'(a) Find the velocity at 1.5 s.','(b) Find the acceleration.',`(c) The student measured the ramp angle as ${thm}° ± 1°. Is this within its uncertainty?`],
  p:[['A','Velocity at 1.5 s',[`1 V represents ${F(L,2)} ÷ 1.5 = ${F(k,3)} m`,`v = gradient × conversion = ${F(Gr,2)} × ${F(k,3)} = ${F(v1,2)} m s⁻¹`]],
     ['B','Acceleration',[`a = Δv ÷ Δt = (${F(v2,2)} − ${F(v1,2)}) ÷ 0.5 = ${F(ac,2)} m s⁻²`]],
     ['C','Ramp angle',['No friction: ma = mg sin θ, so a = g sin θ',`sin θ = ${F(ac,2)} ÷ 9.81 = ${F(sn,4)}, so θ = ${F(thc,1)}°`,`Allowed range ${thm-1}° to ${thm+1}°: ${F(thc,1)}° is ${inside?'inside, so the measurement IS within its uncertainty':'outside, so the measurement is NOT within its uncertainty'}`]]]};
}}
