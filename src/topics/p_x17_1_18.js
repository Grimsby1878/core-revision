{id:'p_x17_1_18',subj:'phys',name:'Work and Power (Edexcel 2017 P1 Q18)',sub:'Based on Edexcel June 2017 Paper 1 Q18',gen(){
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

  const Fq=RS(0.02,0.06,0.005),rl=RS(6,10,1)/100,apps=[['electric car',2.0e4,300],['vacuum cleaner',1.4e3,1000],['small pond pump',RS(0.4,0.8,0.1),RS(150,250,10)]],tq=2*Fq*rl/2,res=apps.map(a=>[a[0],a[1],a[2],tq*a[2]]);
  return{q:['A motor lifts a load. Its axle has radius $r$ and exerts a force $F$ on the rope.',
   {t:'a) Starting from $P = \\dfrac{W}{t}$, show that power = moment of the force × angular velocity.',m:4},
   `An electrostatic motor has a rod of length ${F(rl*100,0)} cm pivoted at its centre, with a charged sphere at each end. Each sphere has a constant force of ${F(Fq,3)} N on it, at right angles to the rod.`,
   TB(['Appliance','Power / W','Angular velocity / rad s⁻¹'],apps.map(a=>[a[0],Sig(a[1],2),String(a[2])])),
   {t:'b) Deduce which appliance could, in principle, use this motor.',m:4}],
  p:[['A','Derivation',['$W = Fs$, where $s$ is the distance moved by the rope (1)','In one revolution $s = 2\\pi r$, and the time for one revolution is $\\dfrac{2\\pi}{\\omega}$ (1)','$P = \\dfrac{F\\times 2\\pi r}{2\\pi/\\omega} = Fr\\omega$ (1)','$Fr$ is the moment of the force, so $P$ = moment × $\\omega$ (1)']],
     ['B','Which appliance',[`Total moment $= 2\\times${F(Fq,3)}\\times${F(rl/2,3)} = ${L(tq,2)}$ N m (1)`,...res.map(a=>`${a[0]}: $P = ${L(tq,2)}\\times${a[2]} = ${Sig(a[3],2)}$ W (needs ${Sig(a[1],2)} W)`),(res.some(a=>a[3]>=a[1])?`So only the ${res.filter(a=>a[3]>=a[1]).map(a=>a[0]).join(' and ')} could use this motor`:'So none of these appliances could use this motor')+' (1)(1)(1)']],
     ['X','Mistakes and misconceptions',['Using the whole rod length as the radius.','Forgetting there is a force on each end of the rod.','Comparing a moment with a power without multiplying by $\\omega$.']]]};
}}
