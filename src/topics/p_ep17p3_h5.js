{id:'p_ep17p3_h5',subj:'phys',name:"Year 13 June 2017 P3: Hinge questions: measurement",sub:'Multiple choice: write A, B, C or D',gen(){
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
  const T=['uncertainty','error','resolution','precision'];
  const [st,ci,why]=Pick(['The difference between a measured value and the true value is the',1,'Uncertainty is the RANGE the true value lies within.'],
    ['The interval within which the true value is expected to lie is the',0,'Error is the difference from the true value.'],
    ['The smallest change in a quantity that an instrument can detect is its',2,'e.g. 1 mm for a metre rule, 0.01 mm for a micrometer.'],
    ['How closely repeated measurements agree with each other is their',3,'Precision is about spread, not closeness to the true value.']);
  const q1=MC(1,st,T,ci,why);
  const I=['metre rule','30 cm ruler','vernier caliper','micrometer'];
  const [ob,c2,w2]=Pick(['the 1 mm thickness of a microscope slide',3,'resolution 0.01 mm (or measure a stack of slides).'],
    ['the diameter of a 0.3 mm wire',3,'resolution 0.01 mm; take readings along the wire.'],
    ['the 25 mm width of a microscope slide',2,'resolution 0.1 mm; too wide for most micrometers.'],
    ['the 1.5 m length of a pendulum string',0,'the only one long enough to measure it in one go.'],
    ['the 20 cm length of a pencil',1,'long enough, and resolution 1 mm is fine for 20 cm.']);
  const q2=MC(2,`The best instrument to measure ${ob} is a`,I,c2,w2,[0,1,2,3]);
  return{q:["June 2017 · Q1 and Q2. Mini whiteboards: write A, B, C or D. 3, 2, 1, show me!",...q1.q,...q2.q],
  p:[["A","Question 1",[q1.a]],["B","Question 2",[q2.a]]]};
}}
