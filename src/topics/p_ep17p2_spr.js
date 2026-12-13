{id:'p_ep17p2_spr',subj:'phys',name:'Year 13 June 2017 P2: Springs in parallel and series (Q2)',sub:'Spring constant, one spring alone, springs end to end',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const F1=RS(10,40,2),x=RS(4,12,0.5),F2=RS(2,20,1),k=(F1/2)/x,x1=F2/k;
  return{q:[`Two identical springs hang side by side and together support a load of ${N(F1)} N. The extension is ${F(x,1)} cm.`,'(a) Find the spring constant of one spring.',`(b) Find the extension when a force of ${N(F2)} N is applied to one spring on its own.`,`(c) Find the total extension if the two springs were joined end to end (in series) and the ${N(F2)} N load hung from them.`],
  p:[['A','Spring constant',[`Side by side (parallel): each spring takes ${N(F1)} ÷ 2 = ${N(F1/2)} N`,`k = F ÷ x = ${N(F1/2)} ÷ ${F(x,1)} = ${Sig(k,3)} N cm⁻¹ = ${Sig(k*100,3)} N m⁻¹`]],
     ['B','One spring',[`x = F ÷ k = ${N(F2)} ÷ ${Sig(k,3)} = ${Sig(x1,3)} cm`]],
     ['C','In series',[`In series, EACH spring carries the full ${N(F2)} N, so each stretches ${Sig(x1,3)} cm`,`Total extension = 2 × ${Sig(x1,3)} = ${Sig(2*x1,3)} cm (series: k halves; parallel: k doubles)`]]]};
}}
