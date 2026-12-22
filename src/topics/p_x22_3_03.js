{id:'p_x22_3_03',subj:'phys',name:'Energy (Edexcel 2022 P3 Q3)',sub:'Based on Edexcel June 2022 Paper 3 Q3',gen(){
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

  const mh=RS(1.5,2,0.05),v=RS(5.5,7,0.05),N=Pick(5000,8000,10000,12000),ef=Pick(0.6,0.65,0.7),mc=RS(0.8,1.5,0.025),c=1770,T1=RS(18,24,1),T2=Pick(75,100,165),Eh=N*0.5*mh*v*v*ef,Ec=mc*c*(T2-T1),ok=Eh>=Ec,Nn=Ec/(0.5*mh*v*v*ef);
  return{q:[`An online forum claimed that a chicken could be cooked by slapping it: ${N} slaps would raise its temperature from ${T1} °C to ${T2} °C. In a test, the effective mass of the hand was ${F(mh,2)} kg and its speed just before impact was ${F(v,2)} m s⁻¹.`,
   TB(['Quantity','Value'],[['mass of chicken',`${F(mc,3)} kg`],['specific heat capacity of chicken','1770 J kg⁻¹ K⁻¹'],['efficiency of energy transfer from the hand',`${Math.round(ef*100)}%`]]),
   {t:`a) Deduce whether ${N} slaps would be enough. Assume no energy is transferred from the chicken to the surroundings.`,m:5},
   {t:'b) Explain whether this assumption is realistic.',m:2}],
  p:[['A','Enough slaps?',[`KE per slap $= \\tfrac12\\times${F(mh,2)}\\times${F(v,2)}^2 = ${Sig(0.5*mh*v*v,3)}$ J (1)`,`Energy to chicken $= ${N}\\times${Sig(0.5*mh*v*v,3)}\\times${ef} = ${Sig(Eh,3)}$ J (1)`,`Energy needed $= mc\\Delta\\theta = ${F(mc,3)}\\times1770\\times${T2-T1} = ${Sig(Ec,3)}$ J (1)(1)`,ok?`${Sig(Eh,3)} J ≥ ${Sig(Ec,3)} J, so the claim is supported (about ${Sig(Nn,2)} slaps needed) (1)`:`${Sig(Eh,3)} J < ${Sig(Ec,3)} J, so the claim is not supported (about ${Sig(Nn,2)} slaps would be needed) (1)`]],
     ['B','Assumption',['Not realistic: as the chicken gets hotter than its surroundings it loses energy faster (1)','The slapping would take a long time (hours), so a lot of energy would be lost (1)']],
     ['X','Mistakes and misconceptions',['Forgetting to apply the efficiency.','Using the final temperature instead of the temperature change.','Forgetting to square the speed in the kinetic energy.']]]};
}}
