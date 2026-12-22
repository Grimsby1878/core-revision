{id:'p_x17_1_mc',subj:'phys',name:'Mechanics Multiple Choice (Edexcel 2017 P1, P2)',sub:'Based on Edexcel June 2017 Paper 1 Q2 and Q4 and Paper 2 Q2',gen(){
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

  const shf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},AB='ABCD',mc=o0=>{const o=shf(o0);return{lines:o.map((x,i)=>`${AB[i]}  ${x[0]}`),ans:AB[o.findIndex(x=>x[1])]}};
  const m1=Pick(0.5,1.0,1.5),m2=m1+Pick(0.5,1.0),u=Pick(2,3,4),pt=Math.abs(m2-m1)*u,ds=[0,(m1+m2)*u,m2*u,m1*u].filter(x=>Math.abs(x-pt)>1e-9).slice(0,3);
  const q1=mc([[F(pt,1),1],...ds.map(x=>[F(x,1),0])]);
  const q2=mc([['$\\dfrac{mgh}{\\sin\\theta}$',0],['$\\dfrac{mgh}{\\cos\\theta}$',0],['$mgh$',1],['$mgh\\sin\\theta$',0]]);
  const Ft=Pick(20,30,40),ex=Pick(6,8,10),Fs=Pick(5,10,15),e1=Fs/(Ft/2)*ex;
  const q3=mc([[`${F(e1/2,1)} cm`,0],[`${F(e1,1)} cm`,1],[`${F(e1*2,1)} cm`,0],[`${F(e1*4,1)} cm`,0]]);
  return{q:[{t:`1) A trolley of mass ${F(m1,1)} kg moving at ${u} m s⁻¹ collides with a trolley of mass ${F(m2,1)} kg moving at ${u} m s⁻¹ in the opposite direction. Which could be the total momentum, in kg m s⁻¹, after the collision?`,m:1},...q1.lines,
   {t:'2) An object of mass $m$ is pushed up a smooth slope at angle $\\theta$ from the ground to a bench of height $h$. Which expression is the work done against gravity on the object?',m:1},...q2.lines,
   {t:`3) Two identical springs side by side (in parallel) extend by ${ex} cm when a force of ${Ft} N is applied. A force of ${Fs} N is applied to one spring on its own. What is the extension?`,m:1},...q3.lines],
  p:[['A','Question 1',[`${q1.ans} (1)`,`Momentum is conserved: $${F(m2,1)}\\times${u} - ${F(m1,1)}\\times${u} = ${F(pt,1)}$ before, so the same after`]],
     ['B','Question 2',[`${q2.ans} (1)`,'Work done against gravity depends only on the vertical height gained']],
     ['C','Question 3',[`${q3.ans} (1)`,`Each spring carries ${Ft/2} N for ${ex} cm, so $k = ${F(Ft/2/ex,2)}$ N cm⁻¹ and ${Fs} N gives ${F(e1,1)} cm`]],
     ['X','Mistakes and misconceptions',['Adding the momenta without considering direction.','Using the distance along the slope for the work done against gravity.','Forgetting that the force is shared between parallel springs.']]]};
}}
