{id:'p_ep17p3_log',subj:'phys',name:'Year 13 June 2017 P3: Mass–luminosity (Q9)',sub:'Log graphs: finding p and L(Sun)',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const RSg=(x,n)=>{const k=10**(Ex(x)-n+1);return Math.floor(x/k+0.5)*k},Par=x=>x<0?'('+F(x,3)+')':F(x,3);
  const pp=RS(2.5,4.5,0.1),a=RS(2,6,0.5),M1=RS(0.5,2,0.1),M2=RS(5,15,0.5);
  const L1=RSg(a*1e26*M1**pp,3),L2=RSg(a*1e26*M2**pp,3),x1=Math.log10(M1),y1=Math.log10(L1),x2=Math.log10(M2),y2=Math.log10(L2);
  const pg=(y2-y1)/(x2-x1),c=y1-pg*x1,m1s=M1<1?F(M1,3):F(M1,2);
  return{q:[`Main sequence stars obey L = L(Sun) Mᵖ, where M is in solar masses. Star 1: M = ${m1s} solar masses, L = ${Sci(L1,3)} W. Star 2: M = ${F(M2,2)} solar masses, L = ${Sci(L2,3)} W.`,'(a) Explain why a graph of log L against log M is a straight line.','(b) Use the two stars to find p and L(Sun).'],
  p:[['A','Straight line',['log L = p log M + log L(Sun): the form y = mx + c, with gradient p and intercept log L(Sun)']],
     ['B','p and L(Sun)',[`Star 1: log M = ${Par(x1)}, log L = ${F(y1,3)}`,`Star 2: log M = ${F(x2,3)}, log L = ${F(y2,3)}`,`p = gradient = (${F(y2,3)} − ${F(y1,3)}) ÷ (${F(x2,3)} − ${Par(x1)}) = ${F(pg,2)}`,`Intercept: log L(Sun) = ${F(y1,3)} − ${F(pg,2)} × ${Par(x1)} = ${F(c,2)}`,`L(Sun) = 10^${F(c,2)} = ${Sci(10**c,2)} W, so L = ${Sci(10**c,2)} M^${F(pg,1)} W`]]]};
}}
