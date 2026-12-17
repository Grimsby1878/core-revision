{id:'p_lens6',subj:'phys',name:'Refraction and Lenses 6',sub:'Finding focal length from u and v readings',gen(){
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

  const f=Pick(10,12,15,20),us=[1.5,2,2.5,3,4].map(k=>RDv(k*f,1)),vs=us.map(u=>RDv(1/(1/f-1/u)+(Math.random()-0.5)*1.6,1)),fs=us.map((u,i)=>1/(1/u+1/vs[i])),fm=fs.reduce((a,b)=>a+b)/5,sp=(Math.max(...fs)-Math.min(...fs))/2;
  return{q:[`A student forms sharp images of an illuminated object on a screen using a converging lens and records the object distance u and image distance v.`,TB(['u / cm',...us.map(x=>F(x,1))],[['v / cm',...vs.map(x=>F(x,1))]]),
   {t:'a) Calculate the focal length from each pair of readings.',m:2},
   {t:'b) Calculate the mean focal length and its uncertainty (half the range).',m:2},
   {t:'c) Describe a graph that would give f from all the results at once.',m:2},
   {t:'d) Suggest why the image position is hard to judge exactly.',m:1}],
  p:[['A','Each f',[`$f = \\dfrac{uv}{u + v}$: ${fs.map(x=>F(x,2)).join(', ')} cm (1)(1)`]],
     ['B','Mean',[`Mean $f = ${F(fm,1)}$ cm (1)`,`Uncertainty $= \\pm${F(sp,2)}$ cm (1)`]],
     ['C','Graph',['Plot 1/v against 1/u: a straight line of gradient −1 (1)','The intercepts on both axes equal 1/f (1)']],
     ['D','Image position',['The image stays fairly sharp over a range of screen positions (depth of focus), so its exact position is a judgement (1)']],
     ['X','Mistakes and misconceptions',['Adding u and v and calling it f, or forgetting to invert 1/u + 1/v.','Measuring distances from the end of the lens holder rather than the centre of the lens.']]]};
}}
