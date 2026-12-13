{id:'p_ep17p2_k40',subj:'phys',name:'Year 13 June 2017 P2: Potassium-40 (Q19)',sub:'Activity and detector efficiency',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const mg=RS(100,500,10),bg=RI(10,30),thr=Pick(5,7.5,10);
  const Nn=mg/1000*8.1e21*0.00012,ths=1.25e9*365*24*3600,lam=Math.LN2/ths,a=lam*Nn;
  let src=Math.round(a*600*Pick(0.005,0.01,0.02,0.06,0.09,0.12));if(src<3)src=3;
  const C=bg*10+src,sc=C-bg*10,r=sc/600,pc=r/a*100,ok=pc>=thr;
  return{q:[`A ${N(mg)} mg potassium chloride source contains 8.1 × 10²¹ potassium nuclei per gram; 0.012% of them are potassium-40 (half-life 1.25 × 10⁹ years). The background count is ${bg} counts per minute. With the source present, ${C} counts are recorded in 10 minutes.`,'(a) Find the number of K-40 nuclei.','(b) Find the activity of the source.',`(c) A detector is efficient if it detects at least ${N(thr)}% of the emissions. Is this one efficient?`],
  p:[['A','Number of nuclei',[`N = ${F(mg/1000,3)} g × 8.1 × 10²¹ × 0.012/100 = ${Sci(Nn,2)}`]],
     ['B','Activity',[`t½ = 1.25 × 10⁹ × 365 × 24 × 3600 = ${Sci(ths,3)} s; λ = ln 2 ÷ t½ = ${Sci(lam,3)} s⁻¹`,`A = λN = ${Sci(lam,3)} × ${Sci(Nn,2)} = ${Sig(a,2)} Bq`]],
     ['C','Efficiency',[`Background in 10 min = ${bg} × 10 = ${bg*10}; counts from source = ${C} − ${bg*10} = ${sc}`,`Detected rate = ${sc} ÷ 600 s = ${Sig(r,2)} Bq = ${Sig(pc,2)}% of the activity`,`${Sig(pc,2)}% ${ok?'≥ '+N(thr)+'%, so it IS efficient':'< '+N(thr)+'%, so it is NOT efficient'}`]]]};
}}
