{id:'p_unit8',subj:'phys',name:'Units and Uncertainties 8',sub:'Log graphs to find a power law',gen(){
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

  const c=Pick(0,1,2);let lab,xs,k,n,xn,yn,xu,yu,ku;
  if(c===0){lab='the time t for a ball to fall from rest through a height h';xs=[0.20,0.40,0.60,0.80,1.00];n=0.5;k=Math.sqrt(2/g);xn='h';yn='t';xu='m';yu='s';ku='\\text{ s m}^{-0.5}';}
  else if(c===1){const Pw=RS(4,12,1);lab=`the intensity I of light at a distance d from a ${Pw} W lamp`;xs=[0.20,0.30,0.40,0.50,0.60];n=-2;k=Pw/(4*Math.PI);xn='d';yn='I';xu='m';yu='W m⁻²';ku='\\text{ W}';}
  else{const Ls=RS(0.6,1.0,0.1),mu=Pick(1.0e-3,2.0e-3,4.0e-3);lab=`the frequency f of the fundamental of a string of length ${F(Ls,1)} m against its tension T`;xs=[4,8,12,16,20];n=0.5;k=1/(2*Ls*Math.sqrt(mu));xn='T';yn='f';xu='N';yu='Hz';ku='\\text{ Hz N}^{-0.5}';}
  const ys=xs.map(x=>P(k*x**n,3)),lx=xs.map(x=>Math.log10(x)),ly=ys.map(y=>Math.log10(y)),Fm=(x,d)=>F(x,d).replace(mn,'-'),gr=(ly[4]-ly[0])/(lx[4]-lx[0]),ic=RDv(ly[0],3)-RDv(gr,2)*RDv(lx[0],3);
  return{q:[`A student investigates ${lab}. Theory suggests $${yn} = k${xn}^n$.`,
   TB([`${xn} / ${xu}`,...xs.map(x=>String(x))],[[`${yn} / ${yu}`,...ys.map(y=>Sig(y,3))]]),
   {t:`a) Show that a graph of lg ${yn} against lg ${xn} should be a straight line, and state what the gradient and intercept give.`,m:2},
   {t:`b) Calculate lg ${xn} and lg ${yn} for the first and last points.`,m:1},
   {t:'c) Use these two points to find n.',m:2},
   {t:'d) Find k.',m:2}],
  p:[['A','Straight line',[`$\\lg ${yn} = n\\lg ${xn} + \\lg k$, the form $y = mx + c$ (1)`,'gradient = n, intercept = lg k (1)']],
     ['B','Logs',[`$(${Fm(lx[0],3)},\\ ${Fm(ly[0],3)})$ and $(${Fm(lx[4],3)},\\ ${Fm(ly[4],3)})$ (1)`]],
     ['C','n',[`$n = \\dfrac{${Fm(ly[4],3)} - (${Fm(ly[0],3)})}{${Fm(lx[4],3)} - (${Fm(lx[0],3)})}$ (1)`,`$n = ${Fm(gr,2)}$ (so n = ${n<0?mn:''}${Math.abs(n)}) (1)`]],
     ['D','k',[`$\\lg k = ${Fm(ly[0],3)} - (${Fm(gr,2)})(${Fm(lx[0],3)}) = ${Fm(ic,3)}$ (1)`,`$k = 10^{${Fm(ic,3)}} = ${Sig(10**ic,3)}${ku}$ (1)`]],
     ['X','Mistakes and misconceptions',['Taking k as the intercept itself instead of $10^{\\text{intercept}}$.','Reading the intercept off a graph whose axis does not start at lg x = 0.','Using ln on one axis and lg on the other.']]]};
}}
