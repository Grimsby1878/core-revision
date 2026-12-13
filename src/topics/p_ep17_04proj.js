{id:'p_ep17_proj',subj:'phys',name:'Year 13 June 2017 P1: Projectiles (Q12)',sub:'The shot put: launch height and range',gen(){
  const G=9.81,RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const N=x=>{const s=String(+Math.abs(x).toFixed(6));return (x<0?mn:'')+s};
  const SUP={'-':'⁻','+':'⁺','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);const E=Ex(x),dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const RI=(a,b)=>Math.floor((b-a+1)*Math.random())+a,RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const rad=d=>d*Math.PI/180;
  const sp=RS(10,16,0.2),ang=RI(30,45),hh=RS(1.5,2.5,0.1),uy0=sp*Math.sin(rad(ang)),t=RDv((uy0+Math.sqrt(uy0**2+2*G*hh))/G,2);
  const uy=RDv(sp*Math.sin(rad(ang)),2),sv=uy*t-0.5*G*t**2,ux=RDv(sp*Math.cos(rad(ang)),2);
  return{q:[`A shot is thrown from a height h above the ground with a velocity of ${F(sp,1)} m s⁻¹ at ${ang}° above the horizontal. It hits the ground ${F(t,2)} s later. Ignore air resistance.`,'(a) Find the vertical component of the initial velocity.','(b) Find h.','(c) Find the horizontal distance R travelled.'],
  p:[['A','Vertical component',[`u(y) = ${F(sp,1)} sin ${ang}° = ${F(uy,2)} m s⁻¹`]],
     ['B','Height h',['Take up as positive, a = −9.81 m s⁻², and use s = ut + ½at²',`s = ${F(uy,2)} × ${F(t,2)} − ½ × 9.81 × ${F(t,2)}² = ${F(sv,2)} m`,`The shot lands ${F(Math.abs(sv),2)} m below where it started, so h = ${F(Math.abs(sv),2)} m`]],
     ['C','Range R',[`u(x) = ${F(sp,1)} cos ${ang}° = ${F(ux,2)} m s⁻¹ (constant: no horizontal force)`,`R = u(x) × t = ${F(ux,2)} × ${F(t,2)} = ${F(ux*t,1)} m`]]]};
}}
