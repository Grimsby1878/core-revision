{id:'p_x19_3_08',subj:'phys',name:'Work and Power (Edexcel 2019 P3 Q8)',sub:'Based on Edexcel June 2019 Paper 3 Q8',gen(){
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

  const m=RS(17,20,0.1),ta=RS(1,2,0.05),s=RS(25,35,0.5),t=RS(14,20,0.5),v=2*s/t,Ek=0.5*m*v*v,Pw=Ek/ta,mu=v/t/g;
  return{q:[`In curling, a granite stone of mass ${F(m,1)} kg is accelerated uniformly for ${F(ta,2)} s before being released. It then slows uniformly to rest, travelling ${F(s,1)} m in ${F(t,1)} s.`,
   {t:'a) Calculate the average useful power developed by the curler in accelerating the stone.',m:4},
   {t:'b) Calculate the coefficient of friction between the stone and the ice (friction $= \\mu mg$).',m:2},
   'Stone A, moving at speed $v$, hits stationary stone B head-on. Both have mass $m$. The collision is elastic and B moves off with speed $v$.',
   {t:'c) Discuss how the conservation laws apply to this collision.',m:6},
   {t:'d) Explain why sweeping the ice in front of the stone may make it travel further.',m:2}],
  p:[['A','Power',[`Release speed: $s = \\dfrac{v}{2}t$, so $v = \\dfrac{2\\times ${F(s,1)}}{${F(t,1)}} = ${F(v,2)}$ m s⁻¹ (1)`,`$E_k = \\tfrac12\\times${F(m,1)}\\times${F(v,2)}^2 = ${Sig(Ek,3)}$ J (1)`,`$P = \\dfrac{${Sig(Ek,3)}}{${F(ta,2)}}$ (1)`,`$P = ${Sig(Pw,3)}$ W (1)`]],
     ['B','Friction',[`Deceleration $= \\dfrac{${F(v,2)}}{${F(t,1)}} = ${F(v/t,3)}$ m s⁻² (1)`,`$\\mu = \\dfrac{a}{g} = ${F(mu,3)}$ (1)`]],
     ['C','Conservation laws',['Momentum is conserved: before $mv$, after B has $mv$ (1)','So A must stop: its velocity after is zero (1)','Elastic: total kinetic energy is conserved (1)','Before $\\tfrac12 mv^2$, after B has $\\tfrac12 mv^2$, so A has no kinetic energy (1)','Both laws are satisfied only if A stops and B moves off at $v$ (1)','Total energy is conserved too (no energy is transferred to heat or sound in an ideal elastic collision) (1)']],
     ['D','Sweeping',['Sweeping warms the ice so a thin layer melts, reducing friction (1)','So the deceleration is less and the stone travels further (1)']],
     ['X','Mistakes and misconceptions',['Using the average speed $s/t$ as the release speed.','Dividing the energy by the whole time of motion instead of the acceleration time.','Thinking momentum is not conserved in an elastic collision.']]]};
}}
