{id:'p_ep17p3_gamma',subj:'phys',name:'Year 13 June 2017 P3: Gamma inverse square (Q10)',sub:'Corrected count rate and distance',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const Nb=RI(20,60),tb=5,Ns=RI(800,4000),ts=2,d1=RS(5,10,0.5),k=Pick(2,1.5,3);
  const rb=Nb/(tb*60),rt=Ns/(ts*60),C1=rt-rb,d2=d1*k,C2=C1/k**2;
  return{q:[`Background: ${Nb} counts in ${tb} minutes. With a gamma source ${F(d1,1)} cm from a GM tube: ${Ns} counts in ${ts} minutes. Gamma intensity should obey an inverse square law: C = K/4πd².`,'(a) Find the corrected count rate.',`(b) Predict the corrected count rate at ${F(d2,1)} cm.`,'(c) Show that C^(−½) is proportional to d for these two values.'],
  p:[['A','Corrected rate',[`Background rate = ${Nb} ÷ ${tb*60} s = ${Sig(rb,3)} Bq`,`Total rate = ${Ns} ÷ ${ts*60} s = ${Sig(rt,3)} Bq`,`Corrected rate = ${Sig(rt,3)} − ${Sig(rb,3)} = ${Sig(C1,3)} Bq`]],
     ['B','Prediction',[`Distance × ${N(k)} → rate ÷ ${N(k)}²: C = ${Sig(C1,3)} ÷ ${N(k*k)} = ${Sig(C2,3)} Bq`]],
     ['C','C^(−½) ∝ d',[`C^(−½): ${Sig(C1**-0.5,3)} at ${F(d1,1)} cm and ${Sig(C2**-0.5,3)} at ${F(d2,1)} cm`,`Ratio ${Sig(C2**-0.5/C1**-0.5,3)} = distance ratio ${N(k)}, so C^(−½) ∝ d (straight line through the origin)`]]]};
}}
