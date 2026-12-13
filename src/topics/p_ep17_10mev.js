{id:'p_ep17_mev',subj:'phys',name:'Year 13 June 2017 P1: Baryons and MeV/c² (Q16)',sub:'Quark content from charge and strangeness; mass in kg',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const P=[['Λ⁰','uds',0,1116],['Σ⁺','uus',1,1189],['Σ⁻','dds',-1,1197],['Ξ⁰','uss',0,1315],['Ξ⁻','dss',-1,1322],['Ω⁻','sss',-1,1672],['Δ⁺⁺','uuu',2,1232],['n','udd',0,940]][RI(0,7)];
  const [nm,qk,ch,m]=P,ns=qk.split('').filter(c=>c==='s').length,expr=qk.split('').map(c=>c==='u'?' +⅔':' −⅓').join('');
  const chs=ch===0?'0':ch>0?'+'+ch:'−'+Math.abs(ch),cs=ch===0?'zero charge':`a charge of ${chs}e`,E=m*1e6*1.6e-19,ms=E/9e16;
  return{q:[`Particle ${nm} is a baryon with ${cs}. It contains ${ns} strange quark${ns!==1?'s':''} and has a mass of ${N(m)} MeV/c².`,'(a) Deduce the quark content of the particle.','(b) Calculate its mass in kg.'],
  p:[['A','Quark content',['Baryon → made of 3 quarks. Charges: u = +⅔e, d = −⅓e, s = −⅓e',`${qk}:${expr} = ${chs} (matches the charge)`]],
     ['B','Mass in kg',[`E = ${N(m)} × 10⁶ × 1.60 × 10⁻¹⁹ = ${Sci(E,3)} J`,`m = E ÷ c² = ${Sci(E,3)} ÷ (3.00 × 10⁸)² = ${Sci(ms,3)} kg`,`Check: m ÷ proton mass = ${Sig(ms/1.67e-27,3)}, close to ${N(m)} ÷ 938 = ${Sig(m/938,3)}`]]]};
}}
