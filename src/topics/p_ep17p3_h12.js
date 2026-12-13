{id:'p_ep17p3_h12',subj:'phys',name:"Year 13 June 2017 P3: Hinge questions: springs and ions",sub:'Multiple choice: write A, B, C or D',gen(){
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
  const n=Pick(2,3),ser=Pick(true,false),opts=[`k/${n}`,'k',`${n}k`,`${n*n}k`];
  const q1=MC(1,`${n===2?'Two':'Three'} identical springs, each of spring constant k, are joined in ${ser?'series':'parallel'}. The combined spring constant is`,opts,ser?0:2,
    ser?`Each spring carries the full load, so the extension is ${n} times larger and k is divided by ${n}.`:`The load is shared, so the extension is ${n} times smaller and k is multiplied by ${n}.`,[0,1,2,3]);
  const [A,B]=Shuf(Pick(['chlorine-35','chlorine-37'],['neon-20','neon-22'],['magnesium-24','magnesium-26'],['boron-10','boron-11']));
  const heavier=+A.split('-')[1]>+B.split('-')[1];
  const q2=MC(2,`${A[0].toUpperCase()+A.slice(1)} ions enter the same magnetic field at the same speed as ${B} ions. Their path radius is`,['smaller','the same','larger','zero'],heavier?2:0,
    `r = mv/BQ: ${heavier?'more':'less'} mass with the same charge gives a ${heavier?'larger':'smaller'} radius.`,[0,1,2,3]);
  return{q:["June 2017 · Q11 and Q13. Mini whiteboards: write A, B, C or D. 3, 2, 1, show me!",...q1.q,...q2.q],
  p:[["A","Question 1",[q1.a]],["B","Question 2",[q2.a]]]};
}}
