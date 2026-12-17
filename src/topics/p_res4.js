{id:'p_res4',subj:'phys',name:'Potential Dividers 1',sub:'Output p.d., choosing a resistor, and loading',gen(){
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

  const Vin=Pick(6,9,12),R1=Pick(1,2.2,4.7,10,22)*1e3,R2=Pick(1,2.2,4.7,10,22)*1e3,Vo=Vin*R2/(R1+R2),Vw=Pick(2,3,4,5).toString()*1,Rn=R1*Vw/(Vin-Vw),RL=Pick(1,2.2,4.7,10)*1e3,Rp=R2*RL/(R2+RL),VoL=Vin*Rp/(R1+Rp);
  return{q:[`A potential divider has R₁ = ${Sig(R1/1000,2)} kΩ (top) and R₂ = ${Sig(R2/1000,2)} kΩ (bottom) across a ${Vin} V supply. The output is taken across R₂.`,
   {t:'a) Calculate the output p.d.',m:2},
   {t:`b) Calculate the value of R₂ needed for an output of ${Vw} V (R₁ unchanged).`,m:2},
   {t:`c) With the original R₂, a ${Sig(RL/1000,2)} kΩ load is connected across the output. Calculate the new output p.d. and explain why it falls.`,m:3}],
  p:[['A','Output',['$V_{out} = V_{in}\\dfrac{R_2}{R_1 + R_2}$ (1)',`$V_{out} = ${Vin}\\times\\dfrac{${Sig(R2/1000,2)}}{${Sig(R1/1000,2)} + ${Sig(R2/1000,2)}} = ${L(Vo,3)}\\text{ V}$ (1)`]],
     ['B','New R₂',[`$\\dfrac{R_2}{R_1} = \\dfrac{V_{out}}{V_{in} - V_{out}} = \\dfrac{${Vw}}{${Vin-Vw}}$ (1)`,`$R_2 = ${Sig(R1/1000,2)}\\times\\dfrac{${Vw}}{${Vin-Vw}} = ${L(Rn/1000,3)}\\text{ k}\\Omega$ (1)`]],
     ['C','Loading',[`R₂ in parallel with the load: $${L(Rp/1000,3)}\\text{ k}\\Omega$ (1)`,`$V_{out} = ${Vin}\\times\\dfrac{${L(Rp/1000,3)}}{${Sig(R1/1000,2)} + ${L(Rp/1000,3)}} = ${L(VoL,3)}\\text{ V}$ (1)`,'The parallel combination has a smaller resistance than R₂, so it takes a smaller share of the supply p.d. (1)']],
     ['X','Mistakes and misconceptions',['Using R₁ on top of the fraction when the output is across R₂.','Ignoring the load: a load in parallel always lowers the output p.d.','Thinking the current is different through R₁ and R₂ when there is no load. They are in series.']]]};
}}
