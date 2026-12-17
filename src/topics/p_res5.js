{id:'p_res5',subj:'phys',name:'Potential Dividers 2',sub:'Thermistor temperature sensor',gen(){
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

  const Vin=Pick(5,6,9,12),Rc=Pick(10,15,20,30)*1e3,Rh=Rc*RS(0.1,0.3,0.05),Rf=Pick(4.7,10,15,22)*1e3,top=Math.random()<0.5,Vc=Vin*(top?Rf/(Rc+Rf):Rc/(Rc+Rf)),Vh=Vin*(top?Rf/(Rh+Rf):Rh/(Rh+Rf));
  return{q:[`An NTC thermistor and a ${Sig(Rf/1000,3)} kΩ fixed resistor form a potential divider across a ${Vin} V supply. The thermistor is the ${top?'top':'bottom'} component, and the output is taken across the ${top?'fixed resistor':'thermistor'}. The thermistor's resistance is ${Sig(Rc/1000,3)} kΩ when cold and ${Sig(Rh/1000,3)} kΩ when hot.`,
   {t:'a) Calculate the output p.d. when the thermistor is cold and when it is hot.',m:3},
   {t:'b) The output must switch on a fan when the temperature rises. State whether this circuit is suitable, and why.',m:1},
   {t:'c) Explain, in terms of charge carriers, why the resistance of an NTC thermistor falls as its temperature rises.',m:2}],
  p:[['A','Outputs',[`Cold: $V = ${Vin}\\times\\dfrac{${top?Sig(Rf/1000,3):Sig(Rc/1000,3)}}{${Sig(Rc/1000,3)} + ${Sig(Rf/1000,3)}} = ${L(Vc,3)}\\text{ V}$ (1)(1)`,`Hot: $V = ${Vin}\\times\\dfrac{${top?Sig(Rf/1000,3):Sig(Rh/1000,3)}}{${Sig(Rh/1000,3)} + ${Sig(Rf/1000,3)}} = ${L(Vh,3)}\\text{ V}$ (1)`]],
     ['B','Suitable?',[top?'Yes: the output rises as the temperature rises (1)':'No: the output falls as the temperature rises; swap the thermistor and the fixed resistor (1)']],
     ['C','Why resistance falls',['As temperature rises, more electrons gain enough energy to become free, so the number of charge carriers per m³ (n) increases (1)','I = nqvA, so for the same p.d. the current is larger: lower resistance (this outweighs the extra lattice vibration) (1)']],
     ['X','Mistakes and misconceptions',['Thinking all resistances rise with temperature. Metals do; NTC thermistors do the opposite.','Taking the output across the wrong component.','Explaining the thermistor with "electrons move faster". It is the number of charge carriers that increases.']]]};
}}
