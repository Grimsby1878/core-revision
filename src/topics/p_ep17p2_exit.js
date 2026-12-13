{id:'p_ep17p2_exit',subj:'phys',name:'Year 13 June 2017 P2: Exit ticket',sub:'Three quick questions',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const a=Pick(0.5,2,3,4),k=Pick(0.5,2,3);
  const F1=RS(10,40,2),x=RS(4,12,0.5),F2=RS(2,20,1),k1=F1/2/x;
  const Nn=RS(1,9,0.1)*10**RI(15,20),th=Pick(1.25e9,4.5e9,5730,29),ths=th>=10000?Sci(th,3):N(th),lam=Math.LN2/(th*3.15e7);
  return{q:[`a) A star's surface area is multiplied by ${N(a)} and its surface temperature by ${N(k)}. By what factor does its luminosity change?`,`b) Two identical springs side by side extend ${F(x,1)} cm under a ${N(F1)} N load. What is the extension of ONE spring under ${N(F2)} N?`,`c) A source contains ${Sci(Nn,2)} nuclei with a half-life of ${ths} years. Find its activity. (1 year = 3.15 × 10⁷ s)`],
  p:[['A','Luminosity',[`L = σAT⁴, so factor = ${N(a)} × ${N(k)}⁴ = ${N(a*k**4)}`]],
     ['B','Springs',[`Each spring took ${N(F1/2)} N for ${F(x,1)} cm, so k = ${Sig(k1,3)} N cm⁻¹`,`x = ${N(F2)} ÷ ${Sig(k1,3)} = ${Sig(F2/k1,3)} cm`]],
     ['C','Activity',[`λ = ln 2 ÷ (${ths} × 3.15 × 10⁷) = ${Sci(lam,3)} s⁻¹; A = λN = ${Sig(lam*Nn,3)} Bq`]]]};
}}
