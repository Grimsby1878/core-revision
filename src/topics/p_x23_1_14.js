{id:'p_x23_1_14',subj:'phys',name:'Moments (Edexcel 2023 P1 Q14)',sub:'Based on Edexcel June 2023 Paper 1 Q14',gen(){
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

  const m=RS(30,60,1),dy=RS(1.0,1.5,0.1),dc=+(dy+RS(0.2,0.6,0.1)).toFixed(1),th=RS(30,50,1),r=th*Math.PI/180,Fy=m*g*dc/(dy*Math.sin(r)),Hx=Fy*Math.cos(r),Vx=Fy*Math.sin(r)-m*g;
  return{q:[`An overhead railway cable of mass ${m} kg hangs from the end of a horizontal support rod X, ${F(dc,1)} m from the column it is fixed to. A second rod Y runs from lower down the column up to rod X, which it meets ${F(dy,1)} m from the column, making an angle of ${th}° with rod X. The masses of the rods are negligible.`,
   {t:'a) By taking moments about the point where X is fixed to the column, determine the force exerted on rod X by rod Y.',m:4},
   {t:'b) Describe the free-body force diagram for rod X, giving the size of each force.',m:2}],
  p:[['A','Force from Y',[`Moments about the column joint: $F\\sin ${th}°\\times ${F(dy,1)} = ${m}\\times 9.81\\times ${F(dc,1)}$ (1)(1)`,`$F = \\dfrac{${F(m*g*dc,0)}}{${F(dy*Math.sin(r),3)}}$ (1)`,`$F = ${Sig(Fy,3)}$ N (1)`]],
     ['B','Free-body diagram',[`Weight of the cable, ${Sig(m*g,3)} N, down at the end; force from Y, ${Sig(Fy,3)} N, along Y pushing up and away from the column (1)`,`Force from the column at the joint: horizontal ${Sig(Hx,3)} N towards the column and vertical ${Sig(Math.abs(Vx),3)} N ${Vx>0?'downwards':'upwards'} (so all three forces balance) (1)`]],
     ['X','Mistakes and misconceptions',['Using the full force from Y instead of its component perpendicular to X.','Taking moments about a point where the unknown force acts, which removes it from the equation.','Forgetting the force from the column on the free-body diagram.']]]};
}}
