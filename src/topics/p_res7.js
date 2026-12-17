{id:'p_res7',subj:'phys',name:'Potential Dividers 4',sub:'Variable resistor: range of output p.d.',gen(){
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

  const Vin=Pick(6,9,12),R1=Pick(1,2,4.7,10)*1e3,Rv=Pick(5,10,20,47)*1e3,Vmin=0,Vmax=Vin*Rv/(R1+Rv),Rhalf=Rv/2,Vh=Vin*Rhalf/(R1+Rhalf);
  return{q:[`A ${Sig(R1/1000,2)} kΩ fixed resistor is in series with a variable resistor that can be set anywhere from 0 to ${Sig(Rv/1000,2)} kΩ, across a ${Vin} V supply of negligible internal resistance. The output is across the variable resistor.`,
   {t:'a) Calculate the range of output p.d.',m:2},
   {t:'b) Calculate the output when the variable resistor is set to half its maximum.',m:1},
   {t:'c) Explain how a potentiometer (a resistor with a sliding contact connected across the whole supply) could give the full range from 0 to the supply p.d.',m:2}],
  p:[['A','Range',['Minimum: 0 V when the variable resistor is at 0 Ω (1)',`Maximum: $${Vin}\\times\\dfrac{${Sig(Rv/1000,2)}}{${Sig(R1/1000,2)} + ${Sig(Rv/1000,2)}} = ${L(Vmax,3)}\\text{ V}$ (1)`]],
     ['B','Half setting',[`$${Vin}\\times\\dfrac{${L(Rhalf/1000,3)}}{${Sig(R1/1000,2)} + ${L(Rhalf/1000,3)}} = ${L(Vh,3)}\\text{ V}$ (1)`]],
     ['C','Potentiometer',['The whole track is across the supply, and the output is taken between one end and the slider (1)','Moving the slider from one end to the other varies the output smoothly from 0 to the full supply p.d. (1)']],
     ['X','Mistakes and misconceptions',['Expecting the output to be proportional to the variable resistance. The total resistance changes too.','Thinking a variable resistor in series can give the full supply p.d. It cannot while the fixed resistor takes a share.']]]};
}}
