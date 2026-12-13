{id:'p_ep17p2_h12',subj:'phys',name:"Year 13 June 2017 P2: Hinge questions: lenses and gratings",sub:'Multiple choice: write A, B, C or D',gen(){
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
  let u,f,v,c;
  do{u=RS(5,9,0.1);f=RDv(u*RS(0.45,0.75,0.01),1);v=RDv(1/(1/f-1/u),1);c=[f/u,u/v,v/u,u/f].map(x=>Sig(x,2))}while(new Set(c).size<4);
  const q1=MC(1,`An object is ${F(u,1)} cm from a lens of focal length ${F(f,1)} cm; the image is ${F(v,1)} cm from the lens. The magnification is`,c,2,`m = v/u = ${F(v,1)} ÷ ${F(u,1)} = ${c[2]} (the focal length is not needed).`,[f/u,u/v,v/u,u/f]);
  const q2=Pick(
    ()=>MC(2,'Which brings the first-order maxima CLOSER to the central maximum?',['laser closer to the grating','screen further from the grating','grating with more lines per metre','light of higher frequency'],3,'Higher f → shorter λ → smaller θ (nλ = d sin θ).'),
    ()=>MC(2,'Which moves the first-order maxima FURTHER from the central maximum?',['laser closer to the grating','grating with fewer lines per metre','light of lower frequency','screen closer to the grating'],2,'Lower f → longer λ → larger θ (nλ = d sin θ).'),
    ()=>MC(2,'Which makes the first-order angle θ SMALLER?',['grating with more lines per metre','light of longer wavelength','grating with fewer lines per metre','screen further from the grating'],2,'Fewer lines per metre → larger d → smaller θ (sin θ = λ/d). Moving the screen changes the spacing on the screen, not θ.'))();
  return{q:["June 2017 · Q9 and Q10. Mini whiteboards: write A, B, C or D. 3, 2, 1, show me!",...q1.q,...q2.q],
  p:[["A","Question 1",[q1.a]],["B","Question 2",[q2.a]]]};
}}
