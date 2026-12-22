{id:'p_x24_2_mc',subj:'phys',name:'Materials Multiple Choice (Edexcel 2024 P2)',sub:'Based on Edexcel June 2024 Paper 2 Q8 and Q10',gen(){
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

  const shf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a},AB='ABCD',mc=o0=>{const o=shf(o0);return{lines:o.map((x,i)=>`${AB[i]}  ${x[0]}`),ans:AB[o.findIndex(x=>x[1])]}};
  const W=RS(1,6,1),k=RS(20,80,10);
  const q1=mc([[`$\\tfrac12\\times ${W}\\times ${k}$`,0],[`$\\tfrac12\\times ${W}\\times ${k}^2$`,0],[`$\\tfrac12\\times \\dfrac{${W}}{${k}}$`,0],[`$\\tfrac12\\times \\dfrac{${W}^2}{${k}}$`,1]]);
  const lf=Pick(2,3,0.5),df=Pick(0.5,2,3),ff=Pick(2,3,0.5),ex=ff*lf/(df*df),nm=x=>x===0.5?'\\tfrac12':String(x),fe=x=>{const r=+x.toFixed(4);const fr=[[0.25,'\\dfrac{e}{4}'],[0.5,'\\dfrac{e}{2}'],[1/3,'\\dfrac{e}{3}'],[2/3,'\\dfrac{2e}{3}'],[0.75,'\\dfrac{3e}{4}'],[1/9,'\\dfrac{e}{9}'],[2/9,'\\dfrac{2e}{9}'],[1/8,'\\dfrac{e}{8}'],[1/6,'\\dfrac{e}{6}'],[1/18,'\\dfrac{e}{18}'],[3/4,'\\dfrac{3e}{4}'],[1/12,'\\dfrac{e}{12}'],[1/16,'\\dfrac{e}{16}'],[3/8,'\\dfrac{3e}{8}'],[4/9,'\\dfrac{4e}{9}'],[3/2,'\\dfrac{3e}{2}'],[9/4,'\\dfrac{9e}{4}'],[1.5,'\\dfrac{3e}{2}'],[4.5,'\\dfrac{9e}{2}'],[2.25,'\\dfrac{9e}{4}'],[13.5,'\\dfrac{27e}{2}']];for(const [v,s] of fr)if(Math.abs(v-r)<1e-6)return s;return (r===1?'':String(r))+'e'};
  const ds=[...new Set([ex,ff*lf/df,ff*lf*df*df,ex*2,ex/2,ff*lf].map(x=>+x.toFixed(4)))].filter(x=>Math.abs(x-ex)>1e-6).slice(0,3);
  const q2=mc([[`$${fe(ex)}$`,1],...ds.map(x=>[`$${fe(x)}$`,0])]);
  return{q:[{t:`1) A weight of ${W} N hangs from a spring of spring constant ${k} N m⁻¹. Which gives the elastic strain energy stored, in J?`,m:1},...q1.lines,
   {t:`2) A wire of length $l$ and diameter $d$ is fixed at one end. A force $F$ produces an extension $e$. A second wire of the same material has length $${nm(lf)}l$ and diameter $${nm(df)}d$. A force of $${nm(ff)}F$ is applied. What is its extension?`,m:1},...q2.lines],
  p:[['A','Question 1',[`${q1.ans} (1)`,'$\\Delta x = \\dfrac{F}{k}$, so $E = \\tfrac12 F\\Delta x = \\tfrac12\\dfrac{F^2}{k}$']],
     ['B','Question 2',[`${q2.ans} (1)`,`$e = \\dfrac{Fl}{AE}$ and $A \\propto d^2$, so the extension is multiplied by $\\dfrac{${nm(ff)}\\times ${nm(lf)}}{(${nm(df)})^2}$`]],
     ['X','Mistakes and misconceptions',['Using $E = \\tfrac12 Fk$ instead of $\\tfrac12 F\\Delta x$.','Forgetting that area depends on diameter squared.','Thinking a thicker wire stretches more because it is "bigger".']]]};
}}
