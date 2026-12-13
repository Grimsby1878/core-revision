{id:'p_ep17p2_h9',subj:'phys',name:"Year 13 June 2017 P2: Hinge questions: latent heat and luminosity",sub:'Multiple choice: write A, B, C or D',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const Shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
  const MC=(n,stem,opts,ci,why,order)=>{let o=opts.map((t,i)=>[t,i===ci,order?order[i]:0]);o=order?o.sort((x,y)=>x[2]-y[2]):Shuf(o);const k=o.findIndex(x=>x[1]);return{q:[n+'. '+stem,...o.map((x,i)=>'ABCD'[i]+'   '+x[0])],a:'Answer '+'ABCD'[k]+': '+o[k][0]+'. '+why[0].toUpperCase()+why.slice(1)}};
  const [sub,Lf,Lv]=Pick(['ethanol',109,838],['water',334,2260],['mercury',11,295]);
  const [verb,useV]=Pick(['CONDENSES',true],['BOILS',true],['FREEZES',false],['MELTS',false]);
  const E=RS(200,900,5),lf=Lf*1000,lv=Lv*1000,rel=verb==='CONDENSES'||verb==='FREEZES'?'released':'needed';
  const q1=MC(1,`${E} J is ${rel} when ${sub} ${verb}. L(fusion) = ${Lf} kJ kg⁻¹, L(vaporisation) = ${Lv} kJ kg⁻¹. The mass is`,
    [`${E} ÷ ${lf}`,`${E} ÷ ${lv}`,`${lf} ÷ ${E}`,`${lv} ÷ ${E}`],useV?1:0,
    `${useV?(verb==='BOILS'?'boiling':'condensing is the reverse of boiling')+', so use vaporisation':(verb==='MELTS'?'melting':'freezing is the reverse of melting')+', so use fusion'}; Δm = ΔE/L.`,[0,1,2,3]);
  const [a,as]=Pick([0.5,'A/2'],[2,'2A'],[4,'4A'],[0.25,'A/4']),[k,ks]=Pick([2,'2T'],[0.5,'T/2']);
  const fl=x=>x===1?'L':x>1?x+'L':'L/'+(1/x);
  const vals=[a*k,a*k**2,a*k**3,a*k**4];
  const q2=MC(2,`A black body has area A, temperature T and luminosity L. With area ${as} and temperature ${ks} its luminosity is`,vals.map(fl),3,`L = σAT⁴, so the factor is ${N(a)} × ${N(k)}⁴ = ${a*k**4>=1?N(a*k**4):'1/'+N(1/(a*k**4))}.`,vals);
  return{q:["June 2017 · Q5 and Q7. Mini whiteboards: write A, B, C or D. 3, 2, 1, show me!",...q1.q,...q2.q],
  p:[["A","Question 1",[q1.a]],["B","Question 2",[q2.a]]]};
}}
