{id:'p_cap2',subj:'phys',name:'Capacitors 2',sub:'Charge and energy stored: flash unit or defibrillator',gen(){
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

  const fl=Math.random()<0.5;
  const Cu=fl?Pick(100,150,220,330,470):Pick(100,150,200),V=fl?RS(250,350,10):RS(1500,2000,100),tms=fl?Pick(1,2,4,5):Pick(3,4,5,8,10);
  const dev=fl?'camera flash unit':'defibrillator',C=Cu*1e-6,Q=C*V,W=0.5*C*V*V,Pw=W/(tms*1e-3);
  return{q:[`A ${dev} contains a capacitor of capacitance ${Cu} μF. The capacitor is charged to a potential difference of ${V} V and then discharged in a pulse lasting ${tms} ms.`,
   {t:'a) Calculate the charge stored on the capacitor.',m:2},
   {t:'b) Calculate the energy stored in the capacitor.',m:2},
   {t:'c) A graph of charge Q against potential difference V is plotted as the capacitor charges. Explain why the energy stored is ½QV and not QV.',m:2},
   {t:`d) Calculate the average power output during the ${tms} ms pulse, assuming all the stored energy is transferred.`,m:2}],
  p:[['A','Charge',['$Q = CV$ (1)',`$Q = ${Cu}\\times 10^{-6}\\times ${V} = ${L(Q,3)}\\text{ C}$ (1)`]],
     ['B','Energy stored',['$W = \\tfrac12 CV^2$ or $W = \\tfrac12 QV$ (1)',`$W = \\tfrac12\\times ${Cu}\\times 10^{-6}\\times ${V}^2 = ${L(W,3)}\\text{ J}$ (1)`]],
     ['C','Why ½QV',['The p.d. across the capacitor rises from 0 to V as charge is added, so the charge is not all moved through the full p.d. V (1)','The energy stored is the area under the Q–V graph, which is a triangle, so $W = \\tfrac12 QV$ (the average p.d. is ½V) (1)']],
     ['D','Average power',['$P = \\dfrac{W}{t}$ (1)',`$P = \\dfrac{${L(W,3)}}{${tms}\\times 10^{-3}} = ${L(Pw,3)}\\text{ W}$ (1)`]],
     ['X','Mistakes and misconceptions',['Forgetting to convert μF to F (× 10⁻⁶).','Using $W = QV$. That is the energy supplied by the charging source, which is twice the energy stored.','In $\\tfrac12 CV^2$ only V is squared, not C or the ½.','"A capacitor stores charge." Overall it stores energy: one plate has +Q and the other −Q, so the net charge is zero.']]]};
}}
