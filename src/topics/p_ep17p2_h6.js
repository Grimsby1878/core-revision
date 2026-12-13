{id:'p_ep17p2_h6',subj:'phys',name:"Year 13 June 2017 P2: Hinge questions: waves and fields",sub:'Multiple choice: write A, B, C or D',gen(){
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
  const q1=Pick(
    ()=>MC(1,'Which property is NOT shown by sound waves?',['diffraction','interference','polarisation','refraction'],2,'Sound is longitudinal, so it cannot be polarised.'),
    ()=>MC(1,'Which property is shown by light but NOT by sound?',['diffraction','interference','polarisation','reflection'],2,'Only transverse waves can be polarised; sound is longitudinal.'),
    ()=>MC(1,'Which shows that light is a transverse wave?',['diffraction','interference','polarisation','refraction'],2,'Only transverse waves can be polarised.'))();
  const q2=Pick(
    ()=>MC(2,'Which is NOT a similarity between gravitational and electric fields?',['inverse square law for a point source','radial field for a point source','both act at a distance','both act on all particles'],3,'Electric fields act only on charged particles.'),
    ()=>MC(2,'Which is a DIFFERENCE between gravitational and electric fields?',['only one obeys an inverse square law','only one can be radial','only one can repel','only one acts at a distance'],2,'Gravity always attracts; electric forces can attract or repel.'))();
  return{q:["June 2017 · Q1 and Q4. Mini whiteboards: write A, B, C or D. 3, 2, 1, show me!",...q1.q,...q2.q],
  p:[["A","Question 1",[q1.a]],["B","Question 2",[q2.a]]]};
}}
