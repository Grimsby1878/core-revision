{id:'p_unit5',subj:'phys',name:'Units and Uncertainties 5',sub:'Zero error, precision and accuracy',gen(){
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

  const z=Pick(0.02,0.03,0.04,-0.02,-0.03),dt=RS(0.30,0.60,0.01),r=[0,1,2,3,4].map(()=>RDv(dt+z+Pick(-0.01,0,0,0.01),2)),mean=r.reduce((a,c)=>a+c,0)/5,cor=mean-z,pc=0.01/cor*100;
  return{q:[`When the jaws of a micrometer are closed it reads ${z>0?'+':mn}${F(Math.abs(z),2)} mm. A student then measures the diameter of a wire at five points.`,
   TB(['Reading','1','2','3','4','5'],[['Diameter / mm',...r.map(x=>F(x,2))]]),
   {t:'a) State what kind of error a zero error is, and explain why repeating readings does not reduce it.',m:2},
   {t:'b) Calculate the corrected mean diameter.',m:2},
   {t:'c) The readings are described as precise but not accurate. Explain what this means.',m:2},
   {t:'d) The micrometer has a resolution of 0.01 mm. Calculate the percentage uncertainty in the corrected diameter.',m:1}],
  p:[['A','Zero error',['A systematic error (1)','Every reading is shifted by the same amount, so the mean is shifted too; repeats only reduce random error (1)']],
     ['B','Corrected mean',[`raw mean $= ${F(mean,3)}\\text{ mm}$ (1)`,`corrected $= ${F(mean,3)} ${z>0?'-':'+'} ${F(Math.abs(z),2)} = ${F(cor,3)}\\text{ mm}$ (1)`]],
     ['C','Precise vs accurate',['Precise: the readings are close to each other (little scatter) (1)','Not accurate: they are all offset from the true value by the zero error (1)']],
     ['D','Percentage',[`$\\dfrac{0.01}{${F(cor,3)}}\\times 100 = ${F(pc,1)}\\%$ (1)`]],
     ['X','Mistakes and misconceptions',[z>0?'Adding a positive zero error instead of subtracting it.':'Subtracting a negative zero error the wrong way: a negative zero error is added on.','Using "accurate" and "precise" as if they mean the same.','Thinking a reading with more decimal places is more accurate.']]]};
}}
