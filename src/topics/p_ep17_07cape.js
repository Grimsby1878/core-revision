{id:'p_ep17_cape',subj:'phys',name:'Year 13 June 2017 P1: Capacitor energy (Q5)',sub:'Q = CV, W = ½QV and the effect of changing V',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const C=Pick(10,22,47,50,100,220,470),V=RI(2,12),k=Pick(2,3,4,0.5),Cf=C*1e-6,Q=Cf*V,W=0.5*Q*V,W2=W*k*k;
  return{q:[`A ${N(C)} μF capacitor is charged to a potential difference of ${N(V)} V.`,'(a) Find the charge stored.','(b) Find the energy stored.',`(c) The p.d. is changed to ${N(k*V)} V. Find the new energy stored and the factor by which the energy changes.`],
  p:[['A','Charge',[`C = ${N(C)} μF = ${Sci(Cf,2)} F`,`Q = CV = ${Sci(Cf,2)} × ${N(V)} = ${Sci(Q,3)} C`]],
     ['B','Energy',[`W = ½QV = ½ × ${Sci(Q,3)} × ${N(V)} = ${Sci(W,3)} J`]],
     ['C','New energy',['Substitute Q = CV: W = ½CV², so energy ∝ (p.d.)²',`p.d. × ${N(k)}, so energy × ${N(k)}² = × ${N(k*k)}: W = ${Sci(W2,3)} J`,`Common error: × ${N(k)} only, forgetting that Q changes as well as V`]]]};
}}
