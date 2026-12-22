{id:'surds5',name:'Surds 5',sub:'Right-angled triangle with surd sides',gen(){
  let n,a,b,c,d;do{n=[2,3,5,7][R(4)];a=RI(2,8);b=RI(1,3);c=RI(2,9);d=RI(1,3)*(R(2)?1:-1)}while(!(c+d*Math.sqrt(n)>0.5&&!(a===c&&b===d)));
  const s=`\\sqrt{${n}}`,P=poly([[a,''],[b,s]]),Q=poly([[c,''],[d,s]]),A0=frc(a*c+b*d*n,2),A1=frc(a*d+b*c,2),H0=a*a+b*b*n+c*c+d*d*n,H1=2*(a*b+c*d);
  return{q:['A right-angled triangle has the two shorter sides of length',`$$(${P})\\text{ cm}\\quad\\text{and}\\quad(${Q})\\text{ cm}$$`,
    {t:`a) Find the area of the triangle, in the form $p + q\\sqrt{${n}}$.`,m:3},{t:`b) Find the square of the length of the hypotenuse, in the form $r + t\\sqrt{${n}}$ where $r$ and $t$ are integers.`,m:3}],
  p:[['A','Area',[`$$\\text{Area} = \\tfrac{1}{2}(${P})(${Q})$$`,`$$(${P})(${Q}) = ${poly([[a*c,''],[a*d,s],[b*c,s]])} ${b*d<0?'-':'+'} ${ab(b*d)===1?n:`${ab(b*d)}(${n})`} = ${poly([[a*c+b*d*n,''],[a*d+b*c,s]])}$$`,
    `$$\\text{Area} = ${poly([[A0,''],[A1,s]])}\\text{ cm}^2$$`]],
   ['B','Hypotenuse',['Pythagoras:',`$$h^2 = (${P})^2 + (${Q})^2$$`,`$$(${P})^2 = ${poly([[a*a+b*b*n,''],[2*a*b,s]])}$$`,`$$(${Q})^2 = ${poly([[c*c+d*d*n,''],[2*c*d,s]])}$$`,`$$h^2 = ${poly([[H0,''],[H1,s]])}$$`]]]};
}}
