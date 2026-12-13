{id:'p_ep17p2_shc',subj:'phys',name:'Year 13 June 2017 P2: Specific heat capacity (Q11)',sub:'Can the iron reach its working temperature in time?',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const P=RS(1000,3000,100),m=RS(500,1500,10),[mat,C]=[['steel',450],['aluminium',900],['copper',385],['cast iron',460]][RI(0,3)];
  const T1=RI(15,22),T2=RI(150,250),lim=Pick(30,60,90),dt=T2-T1,E=m/1000*C*dt,t=E/P,art='aeiou'.includes(mat[0])?'an':'a';
  return{q:[`An electric iron rated at ${N(P)} W has ${art} ${mat} plate of mass ${N(m)} g (specific heat capacity ${N(C)} J kg⁻¹ K⁻¹). Room temperature is ${T1} °C and the working temperature is ${T2} °C.`,`Deduce whether the plate could reach its working temperature in less than ${lim} s. Assume all the energy heats the plate.`],
  p:[['A','Energy needed',[`Δθ = ${T2} − ${T1} = ${dt} K (a change in °C equals a change in K)`,`ΔE = mcΔθ = ${F(m/1000,3)} × ${N(C)} × ${dt} = ${Sig(E,3)} J`]],
     ['B','Time and verdict',[`t = E ÷ P = ${Sig(E,3)} ÷ ${N(P)} = ${Sig(t,3)} s`,`${Sig(t,3)} s ${t<lim?'< '+lim+' s, so YES it could':'≥ '+lim+' s, so NO it could not'}`,`Alternative: in ${lim} s the iron supplies ${N(P)} × ${lim} = ${Sig(P*lim,3)} J, compared with ${Sig(E,3)} J needed`]]]};
}}
