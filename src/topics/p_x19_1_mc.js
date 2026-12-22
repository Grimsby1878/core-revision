{id:'p_x19_1_mc',subj:'phys',name:'Mechanics Multiple Choice (Edexcel 2019 P1, P2)',sub:'Based on Edexcel June 2019 Paper 1 Q2 and Q3 and Paper 2 Q2 and Q8',gen(){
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
  const q1=mc([['$Wd$',0],['$Wd\\cos\\theta$',1],['$Wd\\sin\\theta$',0],['$Wd\\tan\\theta$',0]]);
  const veh=Pick('rocket lifts off vertically','jet-powered model car accelerates along a track','squid shoots forward by pushing water out behind it');
  const q2=mc([['the exhaust (or ejected material) pushes on the ground',0],['the exhaust (or ejected material) pushes on the vehicle',1],['the ground pushes on the vehicle',0],['the vehicle pushes on the ground',0]]);
  const n=Pick(2,3),q3=mc([[`$\\dfrac{E}{${n*n}}$`,0],[`$\\dfrac{E}{${n}}$`,1],['$E$',0],[`$${n}E$`,0]]);
  const q4=mc([['$\\rho_1Vg$',0],['$\\rho_2Vg$',1],['$(\\rho_2-\\rho_1)Vg$',0],['$\\dfrac{(\\rho_1+\\rho_2)}{2}Vg$',0]]);
  return{q:[{t:'1) A lever pivoted at P lifts a boulder of weight $W$. The boulder\'s centre of gravity is a distance $d$ along the lever from the pivot, and the lever makes an angle $\\theta$ with the horizontal. Which expression gives the moment of $W$ about the pivot?',m:1},...q1.lines,
   {t:`2) A ${veh} by pushing material out of the back. Why does it move forward?`,m:1},...q2.lines,
   {t:`3) A mass hangs from a single spring, which stores strain energy $E$. The same mass is then hung from ${n} identical springs side by side. What is the total strain energy stored now?`,m:1},...q3.lines,
   {t:'4) An object of volume $V$ made from a material of density $\\rho_1$ is fully submerged in a fluid of density $\\rho_2$. Which expression gives the upthrust on the object?',m:1},...q4.lines],
  p:[['A','Question 1',[`${q1.ans} (1)`,'The perpendicular distance from the pivot to the vertical line of action of $W$ is $d\\cos\\theta$']],
     ['B','Question 2',[`${q2.ans} (1)`,'Newton\'s third law: the vehicle pushes the material backwards, so the material pushes the vehicle forwards']],
     ['C','Question 3',[`${q3.ans} (1)`,`Each spring takes $\\tfrac{1}{${n}}$ of the force and extends $\\tfrac{1}{${n}}$ as much, so each stores $\\tfrac{E}{${n*n}}$; ${n} springs store $\\tfrac{E}{${n}}$`]],
     ['D','Question 4',[`${q4.ans} (1)`,'Upthrust = weight of fluid displaced, so it uses the density of the fluid']],
     ['X','Mistakes and misconceptions',['Using $d$ as the moment arm when the force is not perpendicular to the lever.','Thinking a rocket needs the ground or the air to push against.','Forgetting that the extension of each spring also changes when springs share a load.','Using the density of the object to find the upthrust.']]]};
}}
