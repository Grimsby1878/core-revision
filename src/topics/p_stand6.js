{id:'p_stand6',subj:'phys',name:'Standing Waves 6',sub:'Stationary vs progressive waves',gen(){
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

  const f=RS(50,500,10),v=RS(20,340,10),lam=v/f,nd=lam/2;
  return{q:[`A stationary wave of frequency ${f} Hz is set up on a medium where waves travel at ${v} m s⁻¹.`,
   {t:'a) Calculate the distance between adjacent nodes.',m:2},
   {t:'b) Compare the amplitude of points along a stationary wave and along a progressive wave.',m:2},
   {t:'c) Compare the phase of points along each type of wave.',m:2},
   {t:'d) Compare the energy transfer by each type of wave.',m:1}],
  p:[['A','Node spacing',[`$\\lambda = \\dfrac{${v}}{${f}} = ${L(lam,3)}\\text{ m}$ (1)`,`Adjacent nodes are $\\dfrac{\\lambda}{2} = ${L(nd,3)}\\text{ m}$ apart (1)`]],
     ['B','Amplitude',['Stationary: amplitude varies from zero at nodes to maximum at antinodes (1)','Progressive: all points have the same amplitude (ignoring energy losses) (1)']],
     ['C','Phase',['Stationary: all points between adjacent nodes are in phase; adjacent loops in antiphase (1)','Progressive: phase changes continuously along the wave (1)']],
     ['D','Energy',['A progressive wave transfers energy; a stationary wave stores it (no net transfer) (1)']],
     ['X','Mistakes and misconceptions',['Taking node spacing as λ.','Thinking nodes are points where the medium is absent. The medium is there but does not move.','Thinking a stationary wave has a wave speed of zero. The component waves still travel at v.']]]};
}}
