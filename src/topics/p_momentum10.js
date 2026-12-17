{id:'p_momentum10',subj:'phys',name:'Momentum 10 (2D)',sub:'Glancing collision of two equal balls: elastic or not?',gen(){
  const RDv=(x,d)=>Math.sign(x)*Math.floor(Math.abs(x)*10**d+0.5)/10**d,mn='−';
  const F=(x,d)=>{const v=RDv(x,d);return (v<0?mn:'')+Math.abs(v).toFixed(d)};
  const Ex=x=>Math.floor(Math.log10(Math.abs(x))+1e-9);
  const SUP={'-':'⁻','0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹'},sup=e=>String(e).split('').map(c=>SUP[c]).join('');
  const Sci=(x,sf)=>{if(x===0)return'0';let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1)+' × 10'+sup(E)};
  const Sig=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000)return Sci(x,sf);let E=Ex(x);if(Math.abs(RDv(x,sf-1-E))>=10**(E+1))E++;const dp=sf-1-E;if(dp<=0){const k=10**(E-sf+1);return F(Math.sign(x)*Math.floor(Math.abs(x)/k+0.5)*k,0)}return F(x,dp)};
  const L=(x,sf)=>{if(x===0)return'0';if(Math.abs(x)<0.01||Math.abs(x)>=10000){let E=Ex(x),m=x/10**E;if(Math.abs(RDv(m,sf-1))>=10){m/=10;E++}return F(m,sf-1).replace(mn,'-')+'\\times 10^{'+E+'}'}return Sig(x,sf).replace(mn,'-')};
  const P=(x,s)=>+(+x).toPrecision(s);
  const RS=(a,b,st)=>RDv(a+st*Math.floor((Math.floor((b-a)/st+0.5)+1)*Math.random()),6),Pick=(...v)=>v[Math.floor(v.length*Math.random())];
  const KC=8.99e9,QE=1.60e-19,ME=9.11e-31,MP=1.67e-27,GG=6.67e-11,g=9.81;
  const TB=(head,rows)=>({html:'<table style="border-collapse:collapse;margin:6px 0;font-size:15px">'+'<tr>'+head.map(h=>'<th style="border:1px solid currentColor;padding:4px 10px">'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td style="border:1px solid currentColor;padding:4px 10px;text-align:center">'+c+'</td>').join('')+'</tr>').join('')+'</table>'});

  const el=Math.random()<0.5,a=Pick(25,30,35,40,45,50),b=el?90-a:Pick(...[30,35,40,45,50,55].filter(x=>x+a<90)),u=RS(1.0,4.0,0.5),m=RS(0.15,0.20,0.01),s=Math.PI/180;
  const v1=u*Math.sin(b*s)/Math.sin((a+b)*s),v2=u*Math.sin(a*s)/Math.sin((a+b)*s),K0=0.5*m*u*u,K1=0.5*m*(v1*v1+v2*v2);
  return{q:[`A snooker ball of mass ${F(m,2)} kg moving at ${F(u,1)} m s⁻¹ hits an identical stationary ball off-centre. After the collision, the first ball moves at ${a}° to its original direction and the second ball moves at ${b}° on the other side of the original direction.`,
   {t:'a) Write equations for conservation of momentum along and at right angles to the original direction.',m:2},
   {t:'b) Calculate the speeds of both balls after the collision.',m:3},
   {t:'c) Determine whether the collision is elastic.',m:2}],
  p:[['A','Momentum equations',[`Along: $m(${F(u,1)}) = mv_1\\cos ${a}° + mv_2\\cos ${b}°$ (1)`,`At right angles: $0 = mv_1\\sin ${a}° - mv_2\\sin ${b}°$ (1)`]],
     ['B','Speeds',[`From the second equation $v_2 = v_1\\dfrac{\\sin ${a}°}{\\sin ${b}°}$; substitute into the first (1)`,`$v_1 = ${L(v1,3)}\\text{ m s}^{-1}$ (1)`,`$v_2 = ${L(v2,3)}\\text{ m s}^{-1}$ (1)`]],
     ['C','Elastic?',[`$E_k$ before $= \\tfrac12\\times ${F(m,2)}\\times ${F(u,1)}^2 = ${L(K0,3)}\\text{ J}$; after $= ${L(K1,3)}\\text{ J}$ (1)`,el?'Kinetic energy is the same (within rounding), so the collision is elastic. (For equal masses, one at rest, an elastic collision always gives a 90° angle between the paths.) (1)':`Kinetic energy has ${K1<K0?'decreased':'changed'}, so the collision is not elastic (1)`]],
     ['X','Mistakes and misconceptions',['Assuming the speeds just add up: momentum is a vector, so resolve into components.','Getting the sign wrong for the sideways components: they must cancel, because there was no sideways momentum before.','Thinking momentum is only conserved in elastic collisions. It is conserved in every collision; kinetic energy is only conserved in elastic ones.']]]};
}}
