{id:'p_x24_1_mc',subj:'phys',name:'Mechanics Multiple Choice (Edexcel 2024 P1)',sub:'Based on Edexcel June 2024 Paper 1 Q3, Q8 and Q9',gen(){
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

  const shf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},AB='ABCD';
  const mc=(opts)=>{const o=shf(opts);return{lines:o.map((x,i)=>`${AB[i]}  ${x[0]}`),ans:AB[o.findIndex(x=>x[1])]}};
  const Pw=RS(3,9,0.1),E=RS(0.2,0.9,0.05),t=RS(0.8,2.5,0.1);
  const q1=mc([[`$${F(Pw,1)} - (${F(E,2)}\\times ${F(t,1)})$`,0],[`$(${F(Pw,1)}\\times ${F(t,1)}) - ${F(E,2)}$`,1],[`$(${F(Pw,1)}\\div ${F(t,1)}) + ${F(E,2)}$`,0],[`$(${F(Pw,1)}\\times ${F(t,1)}) + ${F(E,2)}$`,0]]);
  const n=RS(3,9,1),T=RS(12,40,2),w=2*Math.PI*n/T;
  const q2=mc([[`${Sig(w,2)} rad s⁻¹`,1],[`${Sig(n/T,2)} rad s⁻¹`,0],[`${Sig(2*Math.PI*T/n,2)} rad s⁻¹`,0],[`${Sig(360*n/T,2)} rad s⁻¹`,0]]);
  const m=RS(50,90,5),a=RS(0.8,2.5,0.1),dn=Pick(true,false);
  const q3=mc([[`$R = ${m}\\times 9.81$`,0],[`$R = ${m}\\times ${F(a,1)}$`,0],[`$R = (${m}\\times 9.81) + (${m}\\times ${F(a,1)})$`,!dn],[`$R = (${m}\\times 9.81) - (${m}\\times ${F(a,1)})$`,dn]]);
  return{q:[{t:`1) A toy car moves up a slope at constant speed. Its motor has a power output of ${F(Pw,1)} W. The car gains ${F(E,2)} J of gravitational potential energy in ${F(t,1)} s. Which expression gives the work done, in J, against resistive forces?`,m:1},...q1.lines,
   {t:`2) A roundabout completes ${n} revolutions in ${T} s. What is its angular velocity?`,m:1},...q2.lines,
   {t:`3) A person of mass ${m} kg stands in a lift that is accelerating ${dn?'downwards':'upwards'} at ${F(a,1)} m s⁻². Which gives the normal reaction $R$, in N, on the person?`,m:1},...q3.lines],
  p:[['A','Question 1',[`${q1.ans} (1)`,`Energy from the motor $= Pt = ${F(Pw*t,2)}$ J; ${F(E,2)} J goes to GPE and the rest is work against resistive forces.`]],
     ['B','Question 2',[`${q2.ans} (1)`,`$\\omega = \\dfrac{2\\pi n}{t} = \\dfrac{2\\pi\\times ${n}}{${T}} = ${Sig(w,2)}$ rad s⁻¹`]],
     ['C','Question 3',[`${q3.ans} (1)`,dn?'Accelerating downwards: $mg - R = ma$, so $R = mg - ma$':'Accelerating upwards: $R - mg = ma$, so $R = mg + ma$']],
     ['X','Mistakes and misconceptions',['Treating power as energy: multiply by time to get energy.','Using revolutions per second as the angular velocity: multiply by $2\\pi$.','Thinking the reaction always equals the weight, even when the lift accelerates.']]]};
}}
