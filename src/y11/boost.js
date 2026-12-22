// Year 11 Boost: generated from Mr Allen's PowerPoint macros (VBA transpiled to JavaScript).
// Do not edit by hand: rebuild with tools/mk_engine.py.
const Y11B=(()=>{
// ---- VBA runtime for the transpiled Year 11 generators
let gb = '', gmap = '', gsld = null, nhex = 15, OUT = {};
const vbstring = 8;
function vnum(x) { if (typeof x === 'number') return x; if (typeof x === 'boolean') return x ? -1 : 0; if (x === undefined || x === null || x === '') return 0; const n = Number(x); return isNaN(n) ? 0 : n; }
function vstr(x) {
  if (x === undefined || x === null) return '';
  if (typeof x === 'string') return x;
  if (typeof x === 'boolean') return x ? 'True' : 'False';
  if (!isFinite(x)) return String(x);
  if (x === 0) return '0';
  let s = String(parseFloat(x.toPrecision(15)));
  if (s.includes('e')) { const [m, e] = s.split('e'); const n = parseInt(e, 10); s = m + 'E' + (n < 0 ? '-' : '+') + String(Math.abs(n)).padStart(2, '0'); }
  return s;
}
function cat(...a) { return a.map(vstr).join(''); }
function bround(x) { const r = Math.round(x); return (Math.abs(x % 1) === 0.5) ? 2 * Math.round(x / 2) : r; }
function clng(x) { return bround(vnum(x)); }
function cint(x) { return bround(vnum(x)); }
function cdbl(x) { return vnum(x); }
function cstr(x) { return vstr(x); }
function idiv(a, b) { a = bround(vnum(a)); b = bround(vnum(b)); return Math.trunc(a / b); }
function vmod(a, b) { a = bround(vnum(a)); b = bround(vnum(b)); const r = a % b; return r === 0 ? 0 : r; }
function newarr(hi, iv) { return new Array(vnum(hi) + 1).fill(iv); }
function newarr2(h1, h2, iv) { return Array.from({ length: vnum(h1) + 1 }, () => new Array(vnum(h2) + 1).fill(iv)); }
const int = x => Math.floor(vnum(x)), fix = x => Math.trunc(vnum(x)), abs = x => Math.abs(vnum(x)), sqr = x => Math.sqrt(vnum(x));
const sgn = x => Math.sign(vnum(x)), log = x => Math.log(vnum(x)), exp = x => Math.exp(vnum(x)), atn = x => Math.atan(vnum(x));
const sin = x => Math.sin(vnum(x)), cos = x => Math.cos(vnum(x)), tan = x => Math.tan(vnum(x)), rnd = () => Math.random();
const chrw = n => String.fromCharCode(n), chr = n => String.fromCharCode(n);
const val = x => { const m = String(x).trim().match(/^[-+]?\d*\.?\d+(?:[eE][-+]?\d+)?/); return m ? parseFloat(m[0]) : 0; };
const len = x => vstr(x).length, mid = (s, i, n) => vstr(s).substr(i - 1, n === undefined ? undefined : n);
const left = (s, n) => vstr(s).slice(0, n), right = (s, n) => n <= 0 ? '' : vstr(s).slice(-n);
function instr(a, b, c) { if (c !== undefined && typeof a === 'number') { return vstr(b).indexOf(vstr(c), a - 1) + 1; } return vstr(a).indexOf(vstr(b)) + 1; }
const replace = (s, a, b) => vstr(s).split(vstr(a)).join(vstr(b)), trim = s => vstr(s).trim(), ucase = s => vstr(s).toUpperCase(), lcase = s => vstr(s).toLowerCase();
const string = (n, c) => vstr(c).charAt(0).repeat(n), space = n => ' '.repeat(n);
const iif = (c, a, b) => c ? a : b, array = (...a) => a, ubound = a => a.length - 1, lbound = a => 0;
const split = (s, d) => vstr(s).split(d === undefined ? ' ' : d), join = (a, d) => a.map(vstr).join(d === undefined ? ' ' : d);
const isnumeric = x => typeof x === 'number' || (typeof x === 'string' && x.trim() !== '' && !isNaN(Number(x)));
function vartype(v) { if (v === undefined) return 0; if (typeof v === 'string') return 8; if (typeof v === 'boolean') return 11; if (Array.isArray(v)) return 8204; return 5; }
function round(x, n) { n = n || 0; const f = Math.pow(10, n); const y = vnum(x) * f; const r = Math.round(y); const yy = parseFloat(y.toPrecision(12)); return ((Math.abs(yy % 1) === 0.5) ? 2 * Math.round(yy / 2) : Math.round(yy)) / f; }
function format(x, f) {
  x = vnum(x);
  const m = f.match(/^([#,0]*)(?:\.([0#]*))?$/);
  if (!m) return vstr(x);
  const ip = m[1], dp = m[2] || '';
  const nd = dp.length, req = (dp.match(/0/g) || []).length;
  const neg = x < 0; let ax = Math.abs(x);
  let s = (Math.round(parseFloat((ax * Math.pow(10, nd)).toPrecision(15))) / Math.pow(10, nd)).toFixed(nd);
  let [I, D] = s.split('.');
  if (D !== undefined) { while (D.length > req && D.endsWith('0')) D = D.slice(0, -1); }
  const minI = (ip.match(/0/g) || []).length;
  if (I === '0' && minI === 0) I = '';
  I = I.padStart(minI, '0');
  if (ip.includes(',')) I = I.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  let out = I + (m[2] !== undefined ? '.' + (D || '') : '');
  if (neg && /[1-9]/.test(out)) out = '-' + out; else if (neg && out !== '' && !/[1-9]/.test(out)) out = '-' + out;
  return out;
}
// output boxes, honouring gMap ("|Q1=Q3|Ans1=Ans3|")
function mapname(nm) { if (gmap === '') return nm; const i = gmap.indexOf('|' + nm + '='); if (i < 0) return ''; const j = gmap.indexOf('|', i + nm.length + 2); return gmap.slice(i + nm.length + 2, j); }
function sett(nm, txt) { nm = mapname(nm); if (nm) OUT[nm] = vstr(txt); }
function gett(nm) { return OUT[nm] || ''; }
let showgrp, setpos, setcell;
function mv(a, b) { return '|Q' + a + '=Q' + b + '|Ans' + a + '=Ans' + b + '|'; }
function surds(n) { n = clng(n); let k = 1, m = n; for (let f = Math.floor(Math.sqrt(n) + 0.5); f >= 2; f--) { if (m % (f * f) === 0) { k = f; m = Math.trunc(n / (f * f)); break; } } return m === 1 ? String(k) : k === 1 ? '√' + m : k + '√' + m; }

// Boost: diagram state recorded for the page renderer
let GRP = {}, POS = {}, CELL = {}, VIS = {};
showgrp = (p, o) => { GRP[vstr(p)] = vnum(o); };
setpos = (nm, l, t, w, h) => { POS[vstr(nm)] = [vnum(l), vnum(t), vnum(w), vnum(h)]; };
setcell = (tb, r, c, x) => { CELL[vstr(tb) + '|' + vnum(r) + '|' + vnum(c)] = vstr(x); };

function nl() {
  let __r = "";
  __r = chr(13);
  return __r;
}

function sq() {
  let __r = "";
  __r = chrw(178);
  return __r;
}

function cu() {
  let __r = "";
  __r = chrw(179);
  return __r;
}

function dg() {
  let __r = "";
  __r = chrw(176);
  return __r;
}

function tx() {
  let __r = "";
  __r = cat(" ",chrw(215)," ");
  return __r;
}

function dv() {
  let __r = "";
  __r = cat(" ",chrw(247)," ");
  return __r;
}

function pis() {
  let __r = "";
  __r = chrw(960);
  return __r;
}

function rt() {
  let __r = "";
  __r = chrw(8730);
  return __r;
}

function th() {
  let __r = "";
  __r = chrw(952);
  return __r;
}

function pm() {
  let __r = "";
  __r = chrw(177);
  return __r;
}

function les() {
  let __r = "";
  __r = chrw(8804);
  return __r;
}

function ges() {
  let __r = "";
  __r = chrw(8805);
  return __r;
}

function gbp() {
  let __r = "";
  __r = chrw(163);
  return __r;
}

function arw() {
  let __r = "";
  __r = cat("  ",chrw(8594),"  ");
  return __r;
}

function half() {
  let __r = "";
  __r = chrw(189);
  return __r;
}

function randi(lo, hi) {
  lo = clng(lo);
  hi = clng(hi);
  let __r = 0;
  __r = clng((int((rnd()*(((hi-lo)+1))))+lo));
  return __r;
}

function gcd(a, b) {
  a = clng(a);
  b = clng(b);
  let t = 0, __r = 0;
  a = clng(abs(a));
  b = clng(abs(b));
  D1: while ((b!=0)) {
    t = clng(vmod(a,b));
    a = clng(b);
    b = clng(t);
  }
  if ((a==0)) {
    a = clng(1);
  }
  __r = clng(a);
  return __r;
}

function lcm(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  __r = clng(idiv(abs((a*b)),gcd(a,b)));
  return __r;
}

function frac(n, d) {
  n = clng(n);
  d = clng(d);
  let g = 0, __r = "";
  if ((d<0)) {
    n = clng((-n));
    d = clng((-d));
  }
  g = clng(gcd(n,d));
  n = clng(idiv(n,g));
  d = clng(idiv(d,g));
  if ((d==1)) {
    __r = cstr(n);
  } else {
    __r = cat(n,"/",d);
  }
  return __r;
}

function roundto(x, dp) {
  dp = clng(dp);
  let __r = 0;
  __r = ((sgn(x)*int((((abs(x)*Math.pow(10,dp))+0.5)+0.000000001)))/Math.pow(10,dp));
  return __r;
}

function dpl(x, ndp) {
  ndp = clng(ndp);
  let __r = "";
  if ((ndp<=0)) {
    __r = format(roundto(x,0),"0");
  } else {
    __r = format(roundto(x,ndp),cat("0.",string(ndp,"0")));
  }
  return __r;
}

function money(x) {
  let __r = "";
  __r = cat(gbp(),format(roundto(x,2),"#,##0.00"));
  return __r;
}

function sf(x, n) {
  n = clng(n);
  let p = 0, dp = 0, __r = "";
  if ((x==0)) {
    __r = "0";
    return __r;
  }
  p = clng(int(((log(abs(x))/log(10))+0.000000001)));
  dp = clng(((n-1)-p));
  if ((dp<=0)) {
    __r = format((roundto((x/Math.pow(10,((-dp)))),0)*Math.pow(10,((-dp)))),"0");
  } else {
    __r = dpl(x,dp);
  }
  return __r;
}

function nm(x) {
  let s = "", __r = "";
  s = format(roundto(x,6),"0.######");
  if ((right(s,1)==".")) {
    s = left(s,(len(s)-1));
  }
  if ((s=="-0")) {
    s = "0";
  }
  __r = s;
  return __r;
}

function tenths(t) {
  t = clng(t);
  let __r = "";
  __r = nm((t/10));
  return __r;
}

function pival() {
  let __r = 0;
  __r = (4*atn(1));
  return __r;
}

function sind(a) {
  let __r = 0;
  __r = sin(((a*pival())/180));
  return __r;
}

function cosd(a) {
  let __r = 0;
  __r = cos(((a*pival())/180));
  return __r;
}

function tand(a) {
  let __r = 0;
  __r = tan(((a*pival())/180));
  return __r;
}

function asind(x) {
  let __r = 0;
  if ((x>=1)) {
    __r = 90;
    return __r;
  }
  if ((x<=(-1))) {
    __r = (-90);
    return __r;
  }
  __r = ((atn((x/sqr((1-(x*x)))))*180)/pival());
  return __r;
}

function acosd(x) {
  let __r = 0;
  __r = (90-asind(x));
  return __r;
}

function atand(x) {
  let __r = 0;
  __r = ((atn(x)*180)/pival());
  return __r;
}

function sgnn(n) {
  let __r = "";
  if ((n<0)) {
    __r = cat(" - ",nm(abs(n)));
  } else {
    __r = cat(" + ",nm(n));
  }
  return __r;
}

function br(n) {
  let __r = "";
  if ((n<0)) {
    __r = cat("(",nm(n),")");
  } else {
    __r = nm(n);
  }
  return __r;
}

function pows(v, k) {
  k = clng(k);
  let _sc0 = undefined, __r = "";
  _sc0 = k;
  if (false) {
  } else if ((_sc0==0)) {
    __r = "";
  } else if ((_sc0==1)) {
    __r = v;
  } else if ((_sc0==2)) {
    __r = cat(v,sq());
  } else if ((_sc0==3)) {
    __r = cat(v,cu());
  } else {
    __r = cat(v,"^{",k,"}");
  }
  return __r;
}

function term(c, k, v, first) {
  c = clng(c);
  k = clng(k);
  let body = "", __r = "";
  if ((k==0)) {
    body = cstr(abs(c));
  } else if ((abs(c)==1)) {
    body = pows(v,k);
  } else {
    body = cat(abs(c),pows(v,k));
  }
  if (first) {
    if ((c<0)) {
      __r = cat("-",body);
    } else {
      __r = body;
    }
  } else {
    if ((c<0)) {
      __r = cat(" - ",body);
    } else {
      __r = cat(" + ",body);
    }
  }
  return __r;
}

function poly(c, v = "x") {
  let n = 0, i = 0, s = "", first = false, _ef1 = undefined, __r = "";
  n = clng(ubound(c));
  first = true;
  F1: for (i = 0, _eF1 = n; i<=_eF1; i += 1) {
    if ((c[i]!=0)) {
      s = cat(s,term(clng(c[i]),(n-i),v,first));
      first = false;
    }
  }
  if ((s=="")) {
    s = "0";
  }
  __r = s;
  return __r;
}

function lin(a, b, v = "x") {
  a = clng(a);
  b = clng(b);
  let __r = "";
  __r = poly(array(a,b),v);
  return __r;
}

function fpi(n, d) {
  n = clng(n);
  d = clng(d);
  let g = 0, __r = "";
  g = clng(gcd(n,d));
  if ((idiv(d,g)==1)) {
    __r = cat(frac(n,d),pis());
  } else {
    __r = cat("(",frac(n,d),")",pis());
  }
  return __r;
}

function fco(n, d) {
  n = clng(n);
  d = clng(d);
  let s = "", __r = "";
  s = frac(n,d);
  if ((s=="1")) {
    s = "";
  }
  if ((s=="-1")) {
    s = "-";
  }
  if ((instr(s,"/")>0)) {
    if ((left(s,1)=="-")) {
      s = cat("-(",mid(s,2),")");
    } else {
      s = cat("(",s,")");
    }
  }
  __r = s;
  return __r;
}

function frb(n, d) {
  n = clng(n);
  d = clng(d);
  let __r = "";
  __r = fco(n,d);
  if ((__r=="")) {
    __r = "1";
  }
  if ((__r=="-")) {
    __r = "-1";
  }
  return __r;
}

function issquare(n) {
  n = clng(n);
  let k = 0, __r = false;
  if ((n<0)) {
    return __r;
  }
  k = clng(int((sqr(n)+0.5)));
  __r = (((k*k)==n));
  return __r;
}

function newalg1() {
  let a = 0, b = 0, c = 0, p = 0, q = 0, s = 0, qa = 0, qb = 0, qc = 0, d = 0, r1 = 0, r2 = 0, xv = "", yv = "", k = 0, l = undefined;
  D1: do {
    a = clng(randi((-6),6));
    b = clng(randi((-6),6));
    c = clng(randi((-6),6));
  } while (((((((a==0)||(b==0))||(c==0))||(((a+b)+c)==0))||((((a*b)+(b*c))+(c*a))==0))||((a+b)==0)));
  sett("Q1",cat("Expand and simplify",nl(),"(x",sgnn(a),")(x",sgnn(b),")(x",sgnn(c),")",nl(),"(3 marks)"));
  sett("Ans1",cat("(x",sgnn(a),")(x",sgnn(b),") = ",poly(array(1,(a+b),(a*b))),nl(),"(",poly(array(1,(a+b),(a*b))),")(x",sgnn(c),")",nl(),"= x",cu(),term((a+b),2,"x",false),term((a*b),1,"x",false),term(c,2,"x",false),term((c*((a+b))),1,"x",false),term(((a*b)*c),0,"x",false),nl(),"= ",poly(array(1,((a+b)+c),(((a*b)+(b*c))+(c*a)),((a*b)*c)))));
  D2: do {
    p = clng(randi(2,5));
    q = clng(randi((-7),7));
    s = clng(randi((-7),7));
  } while (((((q==0)||(s==0))||(gcd(p,q)!=1))||(((p*s)+q)==0)));
  qa = clng(p);
  qb = clng(((p*s)+q));
  qc = clng((q*s));
  sett("Q2",cat("Factorise fully",nl(),poly(array(qa,qb,qc)),nl(),"(2 marks)"));
  sett("Ans2",cat("a",tx(),"c = ",qa,tx(),br(qc)," = ",(qa*qc),nl(),"Two numbers that multiply to ",(qa*qc)," and add to ",qb,":   ",(p*s)," and ",q,nl(),poly(array(qa,qb,qc))," = ",term(qa,2,"x",true),term((p*s),1,"x",false),term(q,1,"x",false),term((q*s),0,"x",false),nl(),"= ",p,"x(x",sgnn(s),")",iif((q<0)," - "," + "),abs(q),"(x",sgnn(s),")",nl(),"= (x",sgnn(s),")(",p,"x",sgnn(q),")"));
  D3: do {
    qa = clng(randi(1,3));
    qb = clng(randi((-9),9));
    qc = clng(randi((-9),9));
    d = clng(((qb*qb)-((4*qa)*qc)));
  } while (((((qb==0)||(qc==0))||(d<=0))||issquare(d)));
  r1 = ((((-qb)+sqr(d)))/((2*qa)));
  r2 = ((((-qb)-sqr(d)))/((2*qa)));
  sett("Q3",cat("Solve   ",poly(array(qa,qb,qc))," = 0",nl(),"Answers to 2 d.p.     (3 marks)"));
  sett("Ans3",cat("a = ",qa,",  b = ",qb,",  c = ",qc,nl(),"x = (-b ",pm()," ",rt(),"(b",sq()," - 4ac))",dv(),"2a",nl(),"x = (",(-qb)," ",pm()," ",rt(),"(",br(qb),sq()," - 4",tx(),qa,tx(),br(qc),"))",dv(),(2*qa),nl(),"x = (",(-qb)," ",pm()," ",rt(),d,")",dv(),(2*qa),nl(),"x = ",dpl(r1,2),"   or   x = ",dpl(r2,2)));
  l = array("x","y","t","s","m","n","w","p");
  k = clng(randi(0,3));
  xv = l[(2*k)];
  yv = l[((2*k)+1)];
  a = clng(randi(2,6));
  b = clng(randi(1,9));
  c = clng(randi(1,9));
  if ((rnd()<0.6)) {
    sett("Q4",cat("Make ",xv," the subject of",nl(),yv," = (",a,xv," + ",b,") / (",xv," + ",c,")",nl(),"(4 marks)"));
    sett("Ans4",cat(yv,"(",xv," + ",c,") = ",a,xv," + ",b,nl(),xv,yv," + ",c,yv," = ",a,xv," + ",b,nl(),xv,yv," - ",a,xv," = ",b," - ",c,yv,"      (",xv," terms on one side)",nl(),xv,"(",yv," - ",a,") = ",b," - ",c,yv,"      (factorise)",nl(),xv," = (",b," - ",c,yv,") / (",yv," - ",a,")"));
  } else {
    sett("Q4",cat("Make ",xv," the subject of",nl(),rt(),"((",xv," + ",b,") / ",a,") = ",yv,nl(),"(3 marks)"));
    sett("Ans4",cat("Square both sides:   (",xv," + ",b,") / ",a," = ",yv,sq(),nl(),"Multiply by ",a,":   ",xv," + ",b," = ",a,yv,sq(),nl(),xv," = ",a,yv,sq()," - ",b));
  }
}

function newn1() {
  let n = 0, k = 0, m = 0, b = 0, a = 0, c = 0, p = 0, ps = undefined, km = 0, g = 0, t = 0;
  n = clng(randi(2,3));
  if ((n==2)) {
    k = clng(randi(2,9));
  } else {
    k = clng(randi(2,5));
  }
  D1: do {
    m = clng(randi(1,3));
  } while ((vmod(m,n)==0));
  b = clng(Math.pow(k,n));
  km = clng(Math.pow(k,m));
  if ((rnd()<0.5)) {
    sett("Q1",cat("Work out the value of",nl(),b,"^{-",m,"/",n,"}",nl(),"(2 marks)"));
    sett("Ans1",cat("Negative power",arw(),"reciprocal:   ",b,"^{-",m,"/",n,"} = 1 / ",b,"^{",m,"/",n,"}",nl(),"Denominator ",n,arw(),iif((n==2),"square","cube")," root:   ",iif((n==2),rt(),chrw(8731)),b," = ",k,nl(),"Numerator ",m,arw(),"power ",m,":   ",k,"^{",m,"} = ",km,nl(),"Answer = 1/",km));
  } else {
    a = clng(randi(2,5));
    D2: do {
      a = clng(randi(2,7));
    } while ((gcd(a,k)!=1));
    sett("Q1",cat("Work out the value of",nl(),"(",Math.pow(a,n),"/",b,")^{-",m,"/",n,"}",nl(),"(2 marks)"));
    sett("Ans1",cat("Negative power",arw(),"flip the fraction:   (",b,"/",Math.pow(a,n),")^{",m,"/",n,"}",nl(),iif((n==2),"Square","Cube")," root:   ",k,"/",a,nl(),"Power ",m,":   (",k,"/",a,")^{",m,"} = ",km,"/",Math.pow(a,m)));
  }
  ps = array(2,3,5,6,7);
  p = clng(ps[randi(0,4)]);
  D3: do {
    a = clng(randi(2,6));
    c = clng(randi(2,6));
  } while ((a==c));
  if ((rnd()<0.5)) {
    sett("Q2",cat("Simplify fully",nl(),rt(),((a*a)*p)," + ",rt(),((c*c)*p),nl(),"(2 marks)"));
    sett("Ans2",cat(rt(),((a*a)*p)," = ",rt(),"(",(a*a),tx(),p,") = ",a,rt(),p,nl(),rt(),((c*c)*p)," = ",rt(),"(",(c*c),tx(),p,") = ",c,rt(),p,nl(),"Total = ",(a+c),rt(),p));
  } else {
    sett("Q2",cat("Simplify fully",nl(),rt(),((a*a)*p),tx(),rt(),((c*c)*p),"   and   ",rt(),((((a*a)*p)*c)*c),dv(),rt(),p,nl(),"(2 marks)"));
    sett("Ans2",cat(rt(),((a*a)*p),tx(),rt(),((c*c)*p)," = ",a,rt(),p,tx(),c,rt(),p," = ",(a*c),tx(),p," = ",((a*c)*p),nl(),rt(),((((a*a)*p)*c)*c),dv(),rt(),p," = ",rt(),"(",((((a*a)*p)*c)*c),dv(),p,") = ",rt(),(((a*a)*c)*c)," = ",(a*c)));
  }
  p = clng(ps[randi(0,4)]);
  a = clng(randi(2,7));
  c = clng(randi(2,7));
  sett("Q3",cat("Expand and simplify",nl(),"(",a," + ",rt(),p,")(",c," - ",rt(),p,")",nl(),"Give your answer in the form  a + b",rt(),p,"    (2 marks)"));
  sett("Ans3",cat("= ",a,tx(),c," - ",a,rt(),p," + ",c,rt(),p," - ",rt(),p,tx(),rt(),p,nl(),"= ",(a*c)," - ",a,rt(),p," + ",c,rt(),p," - ",p,nl(),"= ",((a*c)-p),iif(((c-a)<0)," - "," + "),iif((abs((c-a))==1),"",cstr(abs((c-a)))),rt(),p,iif((c==a),"   (the surds cancel)","")));
  p = clng(ps[randi(0,4)]);
  if ((rnd()<0.5)) {
    t = clng((p*randi(2,5)));
  } else {
    t = clng(randi(2,13));
  }
  if (((vmod(t,p)==0)&&(rnd()<0.3))) {
    t = clng((t+1));
  }
  g = clng(gcd(t,p));
  sett("Q4",cat("Rationalise the denominator and simplify",nl(),t," / ",rt(),p,nl(),"(2 marks)"));
  if ((idiv(p,g)==1)) {
    sett("Ans4",cat("Multiply top and bottom by ",rt(),p,nl(),t," / ",rt(),p,tx(),rt(),p," / ",rt(),p," = ",t,rt(),p," / ",p,nl(),"= ",iif((idiv(t,p)==1),"",cstr(idiv(t,p))),rt(),p));
  } else {
    sett("Ans4",cat("Multiply top and bottom by ",rt(),p,nl(),t," / ",rt(),p,tx(),rt(),p," / ",rt(),p," = ",t,rt(),p," / ",p,nl(),iif((g>1),cat("= ",iif((idiv(t,g)==1),"",cstr(idiv(t,g))),rt(),p," / ",idiv(p,g)),"(this does not simplify further)")));
  }
}

function sfm(a, e) {
  e = clng(e);
  let __r = "";
  __r = cat(nm(a),tx(),"10^{",e,"}");
  return __r;
}

function newn2() {
  let a = 0, b = 0, m = 0, n = 0, pr = 0, e = 0, q = 0, v = 0, dp = 0, lo = 0, hi = 0, d = 0, t = 0, unitd = 0, ub = 0;
  a = clng(randi(15,95));
  b = clng(randi(15,95));
  m = clng(randi((-6),9));
  n = clng(randi((-6),9));
  pr = (((a/10))*((b/10)));
  e = clng((m+n));
  sett("Q1",cat("Work out",nl(),"(",sfm((a/10),m),")",tx(),"(",sfm((b/10),n),")",nl(),"Give your answer in standard form.  (2 marks)"));
  if ((pr>=10)) {
    sett("Ans1",cat(nm((a/10)),tx(),nm((b/10))," = ",nm(pr),"        10^{",m,"}",tx(),"10^{",n,"} = 10^{",e,"}",nl(),"= ",sfm(pr,e),nl(),"= ",sfm((pr/10),(e+1)),"   (first number must be between 1 and 10)"));
  } else {
    sett("Ans1",cat(nm((a/10)),tx(),nm((b/10))," = ",nm(pr),"        10^{",m,"}",tx(),"10^{",n,"} = 10^{",e,"}",nl(),"= ",sfm(pr,e)));
  }
  D1: do {
    b = clng(randi(2,9));
    q = (randi(11,99)/10);
  } while (((q*b)>=10));
  a = clng(((q*b)*10));
  m = clng(randi((-4),8));
  n = clng(randi((-6),6));
  sett("Q2",cat("Work out",nl(),"(",sfm((a/10),m),")",dv(),"(",sfm(b,n),")",nl(),"Give your answer in standard form.  (2 marks)"));
  if ((q<1)) {
    sett("Ans2",cat(nm((a/10)),dv(),b," = ",nm(q),"        10^{",m,"}",dv(),"10^{",n,"} = 10^{",(m-n),"}",nl(),"= ",sfm(q,(m-n))," = ",sfm((q*10),((m-n)-1))));
  } else {
    sett("Ans2",cat(nm((a/10)),dv(),b," = ",nm(q),"        10^{",m,"}",dv(),"10^{",n,"} = 10^{",(m-n),"}",nl(),"= ",sfm(q,(m-n))));
  }
  dp = clng(randi(0,2));
  v = clng(randi(12,98));
  if ((rnd()<0.65)) {
    lo = ((v/Math.pow(10,dp))-(0.5/Math.pow(10,dp)));
    hi = ((v/Math.pow(10,dp))+(0.5/Math.pow(10,dp)));
    sett("Q3",cat("A length, L cm, is ",nm((v/Math.pow(10,dp)))," cm rounded to ",iif((dp==0),"the nearest whole number",cat(dp," decimal place",iif((dp>1),"s",""))),".",nl(),"Write down the error interval for L.  (2 marks)"));
    sett("Ans3",cat("Half of ",nm((1/Math.pow(10,dp)))," is ",nm((0.5/Math.pow(10,dp))),nl(),nm(lo)," ",les()," L < ",nm(hi)));
  } else {
    lo = (v/Math.pow(10,dp));
    hi = ((v/Math.pow(10,dp))+(1/Math.pow(10,dp)));
    sett("Q3",cat("A length, L cm, is ",nm((v/Math.pow(10,dp)))," cm truncated to ",iif((dp==0),"a whole number",cat(dp," decimal place",iif((dp>1),"s",""))),".",nl(),"Write down the error interval for L.  (2 marks)"));
    sett("Ans3",cat("Truncated means chopped off, so L could be anything up to the next ",nm((1/Math.pow(10,dp))),nl(),nm(lo)," ",les()," L < ",nm(hi)));
  }
  unitd = clng(Math.pow(10,randi(0,1)));
  d = clng((unitd*randi(12,60)));
  t = clng(randi(25,90));
  ub = (((d+(unitd/2)))/(((t/10)-0.05)));
  sett("Q4",cat("A car travels ",d," m, correct to the nearest ",unitd," m, in ",format((t/10),"0.0")," s, correct to 1 d.p.",nl(),"Work out the upper bound for the average speed.  Give your answer to 2 d.p.  (3 marks)"));
  sett("Ans4",cat("Distance UB = ",nm((d+(unitd/2)))," m,   time LB = ",nm(((t/10)-0.05))," s",nl(),"Upper bound of speed = biggest distance",dv(),"smallest time",nl(),"= ",nm((d+(unitd/2))),dv(),nm(((t/10)-0.05))," = ",dpl(ub,2)," m/s"));
}

function newn3() {
  let p = 0, orig = 0, newp = 0, r = 0, n = 0, p0 = 0, v = 0, v0 = 0, w = 0, y = 0, rates = undefined, a = 0, b = 0, m = 0, s = "", _ef3 = undefined;
  D1: do {
    p = clng((5*randi(1,8)));
    orig = clng((5*randi(6,80)));
    newp = ((orig*((100+p)))/100);
  } while ((newp!=(int((newp*100))/100)));
  if ((rnd()<0.5)) {
    sett("Q1",cat("In a sale, prices are increased by ",p,"%.",nl(),"A coat now costs ",money(newp),".",nl(),"Work out the price before the increase.  (3 marks)"));
    sett("Ans1",cat("New price = ",(100+p),"% of the original",nl(),"Multiplier = ",nm((((100+p))/100)),nl(),"Original = ",money(newp),dv(),nm((((100+p))/100))," = ",money(orig)));
  } else {
    newp = ((orig*((100-p)))/100);
    sett("Q1",cat("In a sale, prices are reduced by ",p,"%.",nl(),"A coat now costs ",money(newp),".",nl(),"Work out the price before the sale.  (3 marks)"));
    sett("Ans1",cat("Sale price = ",(100-p),"% of the original",nl(),"Multiplier = ",nm((((100-p))/100)),nl(),"Original = ",money(newp),dv(),nm((((100-p))/100))," = ",money(orig)));
  }
  rates = array(1.5,2,2.5,3,3.5,4,4.5,5);
  r = rates[randi(0,7)];
  n = clng(randi(3,8));
  p0 = clng((500*randi(2,30)));
  v = (p0*Math.pow(((1+(r/100))),n));
  sett("Q2",cat(money(p0)," is invested at ",nm(r),"% per year compound interest.",nl(),"Work out the value after ",n," years.  (3 marks)"));
  sett("Ans2",cat("Multiplier = 1 + ",nm((r/100))," = ",nm((1+(r/100))),nl(),"Value = ",p0,tx(),nm((1+(r/100))),"^{",n,"}",nl(),"= ",money(v)));
  D2: do {
    v0 = clng((1000*randi(8,30)));
    r = (5*randi(2,5));
    y = clng(randi(2,4));
    w = clng((500*int((((v0*Math.pow(((1-(r/100))),y))/500)+1))));
  } while ((((v0*Math.pow(((1-(r/100))),((y-1))))<=w)||((v0*Math.pow(((1-(r/100))),y))>=w)));
  sett("Q3",cat("A car is worth ",money(v0),". It loses ",nm(r),"% of its value each year.",nl(),"After how many years is it first worth less than ",money(w),"?  (3 marks)"));
  s = cat("Multiplier = ",nm((1-(r/100))));
  F3: for (a = 1, _eF3 = y; a<=_eF3; a += 1) {
    s = cat(s,nl(),"After ",a," year",iif((a>1),"s",""),":  ",v0,tx(),nm((1-(r/100))),"^{",a,"} = ",money((v0*Math.pow(((1-(r/100))),a))));
  }
  sett("Ans3",cat(s,nl(),"Answer: ",y," years"));
  a = clng((5*randi(2,8)));
  b = clng((5*randi(2,8)));
  m = (((1-(a/100)))*((1+(b/100))));
  sett("Q4",cat("The price of a TV is reduced by ",a,"%.",nl(),"The new price is then increased by ",b,"%.",nl(),"Work out the overall percentage change.  (3 marks)"));
  if ((m<1)) {
    s = cat("Overall:  ",nm(roundto((((1-m))*100),4)),"% decrease");
  } else if ((m>1)) {
    s = cat("Overall:  ",nm(roundto((((m-1))*100),4)),"% increase");
  } else {
    s = "No overall change";
  }
  sett("Ans4",cat("Multipliers:  ",nm((1-(a/100))),"  and  ",nm((1+(b/100))),nl(),nm((1-(a/100))),tx(),nm((1+(b/100)))," = ",nm(m),nl(),s));
}

function newn4() {
  let ab = 0, a = 0, b = 0, num = 0, n1 = 0, d1 = 0, w1 = 0, n2 = 0, d2 = 0, w2 = 0, t1 = 0, t2 = 0, rn = 0, rd = 0, p = newarr2(2,3,0), i = 0, j = 0, h = "", l = "", a1 = "", b1 = "", pr = undefined, aa = 0, bb = 0, _ef5 = undefined, _ef6 = undefined;
  D1: do {
    ab = clng(randi(10,98));
  } while ((vmod(ab,11)==0));
  sett("Q1",cat("Write  0.",ab,ab,ab,"...  (",ab," recurring)  as a fraction in its simplest form.  (2 marks)"));
  sett("Ans1",cat("x = 0.",ab,ab,ab,"...",nl(),"100x = ",ab,".",ab,ab,"...",nl(),"100x - x:   99x = ",ab,nl(),"x = ",ab,"/99",iif((frac(ab,99)!=cat(ab,"/99")),cat(" = ",frac(ab,99)),"")));
  D2: do {
    a = clng(randi(0,9));
    b = clng(randi(1,8));
  } while ((a==b));
  num = clng(((((10*a)+b))-a));
  sett("Q2",cat("Write  0.",a,b,b,b,"...  (only the ",b," recurs)  as a fraction in its simplest form.  (3 marks)"));
  sett("Ans2",cat("x = 0.",a,b,b,b,"...",nl(),"10x = ",a,".",b,b,b,"...       100x = ",a,b,".",b,b,"...",nl(),"100x - 10x:   90x = ",((10*a)+b)," - ",a," = ",num,nl(),"x = ",num,"/90",iif((frac(num,90)!=cat(num,"/90")),cat(" = ",frac(num,90)),"")));
  D3: do {
    w1 = clng(randi(1,4));
    d1 = clng(randi(2,7));
    n1 = clng(randi(1,(d1-1)));
    w2 = clng(randi(1,3));
    d2 = clng(randi(2,7));
    n2 = clng(randi(1,(d2-1)));
  } while (((gcd(n1,d1)!=1)||(gcd(n2,d2)!=1)));
  t1 = clng(((w1*d1)+n1));
  t2 = clng(((w2*d2)+n2));
  if ((rnd()<0.5)) {
    rn = clng((t1*d2));
    rd = clng((d1*t2));
    sett("Q3",cat("Work out   ",w1," ",n1,"/",d1,dv(),w2," ",n2,"/",d2,nl(),"Give your answer as a mixed number.  (3 marks)"));
    sett("Ans3",cat("Improper fractions:  ",t1,"/",d1,dv(),t2,"/",d2,nl(),"Flip the second and multiply:  ",t1,"/",d1,tx(),d2,"/",t2," = ",rn,"/",rd,nl(),"= ",mixeds(rn,rd)));
  } else {
    rn = clng((t1*t2));
    rd = clng((d1*d2));
    sett("Q3",cat("Work out   ",w1," ",n1,"/",d1,tx(),w2," ",n2,"/",d2,nl(),"Give your answer as a mixed number.  (3 marks)"));
    sett("Ans3",cat("Improper fractions:  ",t1,"/",d1,tx(),t2,"/",d2,nl(),"Multiply tops and bottoms:  ",rn,"/",rd,nl(),"= ",mixeds(rn,rd)));
  }
  pr = array(2,3,5);
  D4: do {
    F5: for (i = 1, _eF5 = 2; i<=_eF5; i += 1) {
      F6: for (j = 1, _eF6 = 3; j<=_eF6; j += 1) {
        p[i][j] = clng(randi(0,4));
        if ((j==3)) {
          p[i][j] = clng(randi(0,2));
        }
      }
    }
  } while (((p[1][1]==p[2][1])&&(p[1][2]==p[2][2])));
  a1 = facts(p[1][1],p[1][2],p[1][3]);
  b1 = facts(p[2][1],p[2][2],p[2][3]);
  h = facts(min2(p[1][1],p[2][1]),min2(p[1][2],p[2][2]),min2(p[1][3],p[2][3]));
  l = facts(max2(p[1][1],p[2][1]),max2(p[1][2],p[2][2]),max2(p[1][3],p[2][3]));
  sett("Q4",cat("A = ",a1,"      B = ",b1,nl(),"(a) Find the HCF of A and B.    (b) Find the LCM of A and B.",nl(),"Leave your answers in index form.  (3 marks)"));
  sett("Ans4",cat("HCF: the LOWER power of each prime they share",nl(),"HCF = ",h,nl(),"LCM: the HIGHER power of every prime",nl(),"LCM = ",l));
}

function min2(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  if ((a<b)) {
    __r = clng(a);
  } else {
    __r = clng(b);
  }
  return __r;
}

function max2(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = 0;
  if ((a>b)) {
    __r = clng(a);
  } else {
    __r = clng(b);
  }
  return __r;
}

function facts(e2, e3, e5) {
  e2 = clng(e2);
  e3 = clng(e3);
  e5 = clng(e5);
  let s = "", __r = "";
  if ((e2>0)) {
    s = cat("2",iif((e2>1),cat("^{",e2,"}"),""));
  }
  if ((e3>0)) {
    s = cat(s,iif((s==""),"",tx()),"3",iif((e3>1),cat("^{",e3,"}"),""));
  }
  if ((e5>0)) {
    s = cat(s,iif((s==""),"",tx()),"5",iif((e5>1),cat("^{",e5,"}"),""));
  }
  if ((s=="")) {
    s = "1";
  }
  __r = s;
  return __r;
}

function mixeds(n, d) {
  n = clng(n);
  d = clng(d);
  let g = 0, w = 0, __r = "";
  g = clng(gcd(n,d));
  n = clng(idiv(n,g));
  d = clng(idiv(d,g));
  w = clng(idiv(n,d));
  if ((vmod(n,d)==0)) {
    __r = cstr(w);
  } else if ((w==0)) {
    __r = cat(n,"/",d);
  } else {
    __r = cat(n,"/",d," = ",w," ",(n-(w*d)),"/",d);
  }
  return __r;
}

function newn5() {
  let a = 0, b = 0, c = 0, d = 0, u = 0, diff = 0, l = 0, k = 0, x1 = 0, y1 = 0, x2 = 0, nm1 = undefined, nm2 = undefined, i = 0, usd = 0, gbpl = 0, rate = 0, perl = 0, perlgbp = 0, gal = 0;
  nm1 = array("Amy","Ben","Cara","Dev","Ella","Finn");
  i = clng(randi(0,2));
  D1: do {
    a = clng(randi(2,7));
    b = clng(randi(3,9));
  } while (((a>=b)||(gcd(a,b)!=1)));
  u = clng((5*randi(2,20)));
  diff = clng((((b-a))*u));
  sett("Q1",cat(nm1[(2*i)]," and ",nm1[((2*i)+1)]," share some money in the ratio ",a," : ",b,".",nl(),nm1[((2*i)+1)]," gets ",gbp(),diff," more than ",nm1[(2*i)],".",nl(),"How much money did they share?  (3 marks)"));
  sett("Ans1",cat("Difference in parts = ",b," - ",a," = ",(b-a),iif(((b-a)==1)," part"," parts"),nl(),(b-a),iif(((b-a)==1)," part = "," parts = "),gbp(),diff,",  so 1 part = ",gbp(),u,nl(),"Total parts = ",(a+b),nl(),"Total = ",(a+b),tx(),u," = ",gbp(),(((a+b))*u)));
  D2: do {
    a = clng(randi(1,7));
    b = clng(randi(2,9));
    c = clng(randi(2,9));
    d = clng(randi(1,9));
  } while ((((gcd(a,b)!=1)||(gcd(c,d)!=1))||(b==c)));
  l = clng(lcm(b,c));
  sett("Q2",cat("x : y = ",a," : ",b,"      y : z = ",c," : ",d,nl(),"Find x : y : z in its simplest form.  (2 marks)"));
  sett("Ans2",cat("Make the y parts the same: LCM of ",b," and ",c," is ",l,nl(),"x : y = ",(a*((l/b)))," : ",l,"      y : z = ",l," : ",(d*((l/c))),nl(),"x : y : z = ",(a*((l/b)))," : ",l," : ",(d*((l/c))),simpr((a*((l/b))),l,(d*((l/c))))));
  k = clng(randi(2,6));
  x1 = clng(randi(2,6));
  y1 = clng(((k*x1)*x1));
  D3: do {
    x2 = clng(randi(3,12));
  } while ((x2==x1));
  if ((rnd()<0.5)) {
    sett("Q3",cat("y is directly proportional to x",sq(),".",nl(),"When x = ",x1,", y = ",y1,".",nl(),"Find y when x = ",x2,".  (3 marks)"));
    sett("Ans3",cat("y = kx",sq(),nl(),y1," = k",tx(),x1,sq(),",   so k = ",y1,dv(),(x1*x1)," = ",k,nl(),"y = ",k,"x",sq(),nl(),"y = ",k,tx(),x2,sq()," = ",((k*x2)*x2)));
  } else {
    k = clng((randi(2,10)*36));
    x1 = clng((randi(1,3)*2));
    y1 = clng((k/((x1*x1))));
    D4: do {
      x2 = clng(randi(1,6));
    } while (((x2==x1)||((vmod(k,((x2*x2))))!=0)));
    sett("Q3",cat("y is inversely proportional to x",sq(),".",nl(),"When x = ",x1,", y = ",y1,".",nl(),"Find y when x = ",x2,".  (3 marks)"));
    sett("Ans3",cat("y = k / x",sq(),nl(),y1," = k / ",x1,sq(),",   so k = ",y1,tx(),(x1*x1)," = ",k,nl(),"y = ",k," / x",sq(),nl(),"y = ",k,dv(),(x2*x2)," = ",(k/((x2*x2)))));
  }
  gal = 3.785;
  usd = (randi(280,460)/100);
  gbpl = (randi(128,165)/100);
  rate = (randi(120,138)/100);
  perl = (usd/gal);
  perlgbp = (perl/rate);
  sett("Q4",cat("Petrol in New York costs $",format(usd,"0.00")," per gallon.",nl(),"Petrol in London costs ",gbp(),format(gbpl,"0.00")," per litre.",nl(),"1 gallon = ",gal," litres       ",gbp(),"1 = $",format(rate,"0.00"),nl(),"Which is cheaper? By how much per litre in ",gbp(),"?  (4 marks)"));
  sett("Ans4",cat("New York per litre:  $",format(usd,"0.00"),dv(),gal," = $",format(perl,"0.0000"),nl(),"In pounds:  ",format(perl,"0.0000"),dv(),format(rate,"0.00")," = ",gbp(),format(perlgbp,"0.0000")," per litre",nl(),"London:  ",gbp(),format(gbpl,"0.00")," per litre",nl(),iif((perlgbp<gbpl),cat("New York is cheaper by ",gbp(),format((gbpl-perlgbp),"0.00")," per litre"),cat("London is cheaper by ",gbp(),format((perlgbp-gbpl),"0.00")," per litre"))));
}

function simpr(a, b, c) {
  a = clng(a);
  b = clng(b);
  c = clng(c);
  let g = 0, __r = "";
  g = clng(gcd(gcd(a,b),c));
  if ((g>1)) {
    __r = cat("  = ",idiv(a,g)," : ",idiv(b,g)," : ",idiv(c,g));
  }
  return __r;
}

function newn6() {
  let va = 0, vb = 0, da = 0, db = 0, m = 0, d1 = 0, s1 = 0, d2 = 0, t2 = 0, tt = 0, f = 0, a = 0, b = 0, ar = 0, l = 0, w = 0, h = 0, lpm = 0, v = 0, mins = 0, ms = 0, ss = 0;
  va = clng((10*randi(5,40)));
  vb = clng((10*randi(5,40)));
  da = (randi(20,110)/10);
  db = (randi(20,110)/10);
  m = ((va*da)+(vb*db));
  sett("Q1",cat(va," cm",cu()," of metal A (density ",nm(da)," g/cm",cu(),") is mixed with",nl(),vb," cm",cu()," of metal B (density ",nm(db)," g/cm",cu(),").",nl(),"Work out the density of the alloy to 3 s.f.  (4 marks)"));
  sett("Ans1",cat("Mass = density",tx(),"volume",nl(),"A: ",va,tx(),nm(da)," = ",nm((va*da))," g      B: ",vb,tx(),nm(db)," = ",nm((vb*db))," g",nl(),"Total mass = ",nm(m)," g,   total volume = ",(va+vb)," cm",cu(),nl(),"Density = ",nm(m),dv(),(va+vb)," = ",sf((m/((va+vb))),3)," g/cm",cu()));
  s1 = clng((10*randi(3,9)));
  d1 = clng(((s1*randi(1,3))/2));
  if ((d1==0)) {
    d1 = clng(s1);
  }
  d2 = clng(randi(10,60));
  t2 = clng((5*randi(3,12)));
  tt = ((d1/s1)+(t2/60));
  sett("Q2",cat("Sam drives ",d1," km at an average speed of ",s1," km/h.",nl(),"He then drives ",d2," km in ",t2," minutes.",nl(),"Work out his average speed for the whole journey.  (4 marks)"));
  sett("Ans2",cat("Time for part 1 = ",d1,dv(),s1," = ",nm((d1/s1))," hours",nl(),"Time for part 2 = ",t2,dv(),"60 = ",dpl((t2/60),4)," hours",nl(),"Total distance = ",(d1+d2)," km,   total time = ",dpl(tt,4)," hours",nl(),"Average speed = ",(d1+d2),dv(),dpl(tt,4)," = ",sf((((d1+d2))/tt),3)," km/h"));
  f = clng((10*randi(5,90)));
  a = clng((10*randi(2,8)));
  b = clng((10*randi(2,8)));
  ar = ((a*b)/10000);
  sett("Q3",cat("A box exerts a force of ",f," N on the floor.",nl(),"The base of the box is a rectangle ",a," cm by ",b," cm.",nl(),"Work out the pressure in N/m",sq(),".  (3 marks)"));
  sett("Ans3",cat("Area = ",nm((a/100))," m",tx(),nm((b/100))," m = ",nm(ar)," m",sq(),nl(),"Pressure = force",dv(),"area",nl(),"= ",f,dv(),nm(ar)," = ",nm(roundto((f/ar),2))," N/m",sq()));
  D1: do {
    l = clng((10*randi(5,15)));
    w = clng((10*randi(3,8)));
    h = clng((10*randi(3,8)));
    lpm = clng(randi(4,15));
    v = (((l*w)*h)/1000);
  } while ((vmod(v,lpm)==0));
  mins = (v/lpm);
  ms = clng(int(mins));
  ss = clng(roundto((((mins-ms))*60),0));
  if ((ss==60)) {
    ms = clng((ms+1));
    ss = clng(0);
  }
  sett("Q4",cat("An empty tank is a cuboid ",l," cm by ",w," cm by ",h," cm.",nl(),"Water flows in at ",lpm," litres per minute.  (1 litre = 1000 cm",cu(),")",nl(),"How long to fill it (min and s)?  (4 marks)"));
  sett("Ans4",cat("Volume = ",l,tx(),w,tx(),h," = ",((l*w)*h)," cm",cu()," = ",nm(v)," litres",nl(),"Time = ",nm(v),dv(),lpm," = ",dpl(mins,3)," minutes",nl(),dpl((mins-ms),3),tx(),"60 = ",ss," seconds",nl(),"Time = ",ms," min ",ss," s"));
}

function newa2() {
  let x = 0, y = 0, a = 0, b = 0, c = 0, d = 0, e = 0, f = 0, l = 0, m1 = 0, m2 = 0, p = 0, q = 0, r1 = 0, r2 = 0, mm = 0, cc = 0, pts = undefined, i = 0, k = 0, ad = 0, ch = 0, pa = 0, pc = 0, na = 0, nc = 0, na2 = 0, nc2 = 0;
  D1: do {
    x = clng(randi((-5),8));
    y = clng(randi((-5),8));
    a = clng(randi(2,6));
    b = clng(randi((-5),6));
    d = clng(randi(2,6));
    e = clng(randi((-5),6));
  } while (((((((b==0)||(e==0))||(((a*e)-(b*d))==0))||(a==d))||(x==0))||(y==0)));
  c = clng(((a*x)+(b*y)));
  f = clng(((d*x)+(e*y)));
  l = clng(lcm(a,d));
  m1 = clng((l/a));
  m2 = clng((l/d));
  sett("Q1",cat("Solve the simultaneous equations",nl(),poly(array(a,0)),polyy(b)," = ",c,nl(),poly(array(d,0)),polyy(e)," = ",f,"     (4 marks)"));
  sett("Ans1",cat("Make the x terms match (",l,"x):",nl(),"(1)",tx(),m1,":  ",l,"x",polyy((b*m1))," = ",(c*m1),"      (2)",tx(),m2,":  ",l,"x",polyy((e*m2))," = ",(f*m2),nl(),"Subtract:  ",poly(array(((b*m1)-(e*m2)),0),"y")," = ",((c*m1)-(f*m2)),",   y = ",y,nl(),"Substitute:  ",poly(array(a,0)),sgnn((b*y))," = ",c,",   x = ",x));
  D2: do {
    r1 = clng(randi((-5),5));
    r2 = clng(randi((-5),5));
    mm = clng(randi((-3),4));
    cc = clng(randi((-6),6));
  } while ((((r1==r2)||(r1==0))||(r2==0)));
  p = clng((mm-((r1+r2))));
  q = clng((cc+(r1*r2)));
  sett("Q2",cat("Solve the simultaneous equations",nl(),"y = ",poly(array(1,p,q)),nl(),"y = ",lin(mm,cc),"     (5 marks)"));
  sett("Ans2",cat(poly(array(1,p,q))," = ",lin(mm,cc),nl(),poly(array(1,(p-mm),(q-cc)))," = 0",nl(),"(x",sgnn((-r1)),")(x",sgnn((-r2)),") = 0,   x = ",r1,"  or  x = ",r2,nl(),"y = ",((mm*r1)+cc),"  or  y = ",((mm*r2)+cc),nl(),"(",r1,", ",((mm*r1)+cc),")  and  (",r2,", ",((mm*r2)+cc),")"));
  pts = array(1,2,2,3,1,3,3,4,1,4,2,5,4,5,1,5,3,5,5,6,2,4,1,6);
  i = clng(randi(0,11));
  a = clng(pts[(2*i)]);
  b = clng(pts[((2*i)+1)]);
  k = clng((b-a));
  sett("Q3",cat("Solve the simultaneous equations",nl(),"x",sq()," + y",sq()," = ",((a*a)+(b*b)),nl(),"y = x",sgnn(k),"     (5 marks)"));
  sett("Ans3",cat("Substitute:  x",sq()," + (x",sgnn(k),")",sq()," = ",((a*a)+(b*b)),nl(),"x",sq()," + ",poly(array(1,(2*k),(k*k)))," = ",((a*a)+(b*b)),nl(),poly(array(2,(2*k),(((k*k)-(a*a))-(b*b))))," = 0","   ",dv(),"2:  ",poly(array(1,k,((-a)*b)))," = 0",nl(),"(x - ",a,")(x + ",b,") = 0,   x = ",a,"  or  x = ",(-b),nl(),"(",a,", ",b,")  and  (",(-b),", ",(-a),")"));
  D3: do {
    pa = clng(randi(4,15));
    pc = clng(randi(2,9));
    na = clng(randi(1,5));
    nc = clng(randi(1,6));
    na2 = clng(randi(1,5));
    nc2 = clng(randi(1,6));
  } while (((pa<=pc)||(((na*nc2)-(nc*na2))==0)));
  sett("Q4",cat(na," adult ticket",iif((na>1),"s","")," and ",nc," child ticket",iif((nc>1),"s","")," cost ",gbp(),((na*pa)+(nc*pc)),".",nl(),na2," adult ticket",iif((na2>1),"s","")," and ",nc2," child ticket",iif((nc2>1),"s","")," cost ",gbp(),((na2*pa)+(nc2*pc)),".",nl(),"Work out the cost of each ticket.  (4 marks)"));
  sett("Ans4",cat(term(na,1,"a",true),term(nc,1,"c",false)," = ",((na*pa)+(nc*pc)),"      ",term(na2,1,"a",true),term(nc2,1,"c",false)," = ",((na2*pa)+(nc2*pc)),nl(),"Match the a terms (",lcm(na,na2),"a) and subtract",nl(),"c = ",pc,",   a = ",pa,nl(),"Adult ",gbp(),pa,",   child ",gbp(),pc));
}

function polyy(b) {
  b = clng(b);
  let __r = "";
  __r = term(b,1,"y",false);
  return __r;
}

function newa3() {
  let a = 0, b = 0, lo = 0, hi = 0, s = "", i = 0, c = 0, d = 0, xv = 0, r1 = 0, r2 = 0, p = 0, q = 0, k = 0, m = 0, lim = 0, ints = "", _ef2 = undefined, _ef5 = undefined;
  D1: do {
    a = clng(randi(2,5));
    b = clng(randi((-9),9));
    lo = clng(randi((-4),2));
    hi = clng((lo+randi(3,6)));
  } while ((b==0));
  sett("Q1",cat("n is an integer.",nl(),((a*lo)+b)," < ",lin(a,b,"n")," ",les()," ",((a*hi)+b),nl(),"List all the possible values of n.  (3 marks)"));
  s = "";
  F2: for (i = (lo+1), _eF2 = hi; i<=_eF2; i += 1) {
    s = cat(s,iif((s==""),"",", "),i);
  }
  sett("Ans1",cat(iif((b<0),cat("Add ",(-b)," to"),cat("Subtract ",b," from"))," each part:  ",(a*lo)," < ",a,"n ",les()," ",(a*hi),nl(),"Divide by ",a,":  ",lo," < n ",les()," ",hi,nl(),"n = ",s));
  D3: do {
    a = clng(randi(2,6));
    b = clng(randi((-9),12));
    c = clng(randi((-8),8));
  } while (((b==0)||(c==0)));
  xv = randi((-6),6);
  d = clng((b-(a*xv)));
  sett("Q2",cat("Solve   ",d," - ",a,"x ",ges()," ",b,"     (2 marks)"));
  sett("Ans2",cat(iif((d<0),cat("Add ",(-d)),cat("Subtract ",d)),":   -",a,"x ",ges()," ",(b-d),nl(),"Divide by -",a," and FLIP the sign:",nl(),"x ",les()," ",nm((-xv))));
  D4: do {
    r1 = clng(randi((-7),6));
    r2 = clng(randi((-6),8));
  } while ((((r1>=r2)||(r1==0))||(r2==0)));
  p = clng((-((r1+r2))));
  q = clng((r1*r2));
  if ((rnd()<0.5)) {
    sett("Q3",cat("Solve   ",poly(array(1,p,q))," < 0     (3 marks)"));
    sett("Ans3",cat("Critical values:  (x",sgnn((-r1)),")(x",sgnn((-r2)),") = 0,   x = ",r1,",  x = ",r2,nl(),"U-shaped graph: below the x-axis BETWEEN the roots",nl(),r1," < x < ",r2));
  } else {
    sett("Q3",cat("Solve   ",poly(array(1,p,q))," ",ges()," 0     (3 marks)"));
    sett("Ans3",cat("Critical values:  (x",sgnn((-r1)),")(x",sgnn((-r2)),") = 0,   x = ",r1,",  x = ",r2,nl(),"U-shaped graph: above the x-axis OUTSIDE the roots",nl(),"x ",les()," ",r1,"   or   x ",ges()," ",r2));
  }
  k = clng(randi(2,5));
  m = clng(randi((-5),3));
  a = clng(randi(2,4));
  b = clng(randi(1,9));
  lim = clng(randi(20,70));
  ints = "";
  F5: for (i = (-10), _eF5 = 10; i<=_eF5; i += 1) {
    if ((((((a*i)-b)>((a*m)-b))&&((i*i)<lim))&&(i>m))) {
      ints = cat(ints,iif((ints==""),"",", "),i);
    }
  }
  sett("Q4",cat("n is an integer.",nl(),lin(a,(-b),"n")," > ",((a*m)-b),"   and   n",sq()," < ",lim,nl(),"Find all the possible values of n.  (3 marks)"));
  sett("Ans4",cat(lin(a,(-b),"n")," > ",((a*m)-b),arw(),a,"n > ",(a*m),arw(),"n > ",m,nl(),"n",sq()," < ",lim,arw(),"-",dpl(sqr(lim),2)," < n < ",dpl(sqr(lim),2),nl(),"n = ",ints));
}

function newa4() {
  let a = 0, b = 0, c = 0, n = 0, s = "", t = newarr(6,0), x = 0, y = 0, d1 = "", d2 = "", p = 0, q = 0, k = 0, m = 0, _ef2 = undefined, _ef3 = undefined, _ef4 = undefined;
  D1: do {
    a = clng(randi(1,3));
    b = clng(randi((-5),5));
    c = clng(randi((-5),8));
  } while ((b==0));
  F2: for (n = 1, _eF2 = 5; n<=_eF2; n += 1) {
    t[n] = clng(((((a*n)*n)+(b*n))+c));
  }
  F3: for (n = 1, _eF3 = 4; n<=_eF3; n += 1) {
    d1 = cat(d1,iif((d1==""),"",",  "),(t[(n+1)]-t[n]));
  }
  sett("Q1",cat("Find the nth term of the quadratic sequence",nl(),t[1],",  ",t[2],",  ",t[3],",  ",t[4],",  ",t[5],nl(),"(3 marks)"));
  s = "";
  F4: for (n = 1, _eF4 = 5; n<=_eF4; n += 1) {
    s = cat(s,iif((s==""),"",",  "),(t[n]-((a*n)*n)));
  }
  sett("Ans1",cat("1st differences:  ",d1,nl(),"2nd difference = ",(2*a),",  so  ",iif((a==1),"",cstr(a)),"n",sq(),nl(),"Sequence - ",iif((a==1),"",cstr(a)),"n",sq(),":  ",s,arw(),lin(b,c,"n"),nl(),"nth term = ",poly(array(a,b,c),"n")));
  x = clng(randi(1,9));
  y = clng(randi(1,9));
  sett("Q2",cat("Each term of a sequence is the sum of the two terms before it.",nl(),"Term 1 = a,  term 2 = b.   Term 4 = ",(x+(2*y)),"  and  term 6 = ",((3*x)+(5*y)),".",nl(),"Find a and b.  (4 marks)"));
  sett("Ans2",cat("Terms:  a,  b,  a + b,  a + 2b,  2a + 3b,  3a + 5b",nl(),"a + 2b = ",(x+(2*y)),"      3a + 5b = ",((3*x)+(5*y)),nl(),"3",tx(),"first:  3a + 6b = ",((3*x)+(6*y)),".   Subtract:  b = ",y,nl(),"a = ",x,",   b = ",y));
  D5: do {
    a = clng(randi(2,5));
    b = clng(randi((-6),6));
    c = clng(randi((-5),5));
    k = clng(randi((-3),4));
  } while (((b==0)||(c==0)));
  sett("Q3",cat("f(x) = ",lin(a,b),"        g(x) = x",sq(),sgnn(c),nl(),"(a) Find fg(x).     (b) Work out gf(",k,").",nl(),"(3 marks)"));
  sett("Ans3",cat("(a) fg(x) = f(x",sq(),sgnn(c),") = ",a,"(x",sq(),sgnn(c),")",sgnn(b)," = ",poly(array(a,0,((a*c)+b))),nl(),"(b) f(",k,") = ",a,tx(),br(k),sgnn(b)," = ",((a*k)+b),nl(),"     g(",((a*k)+b),") = ",br(((a*k)+b)),sq(),sgnn(c)," = ",(Math.pow((((a*k)+b)),2)+c)));
  D6: do {
    a = clng(randi(2,7));
    b = clng(randi((-9),9));
    c = clng(randi(2,5));
  } while ((b==0));
  sett("Q4",cat("f(x) = (",lin(a,b),") / ",c,nl(),"Find f^{-1}(x).     (2 marks)"));
  sett("Ans4",cat("y = (",lin(a,b),") / ",c,nl(),c,"y = ",lin(a,b),nl(),lin(c,(-b),"y")," = ",a,"x",arw(),"x = (",lin(c,(-b),"y"),") / ",a,nl(),"f^{-1}(x) = (",lin(c,(-b)),") / ",a));
}

function newa5() {
  let a = 0, b = 0, x = 0, x0 = 0, i = 0, s = "", k = 0, f1 = 0, f2 = 0, c = 0, v = 0, q = 0, _ef1 = undefined, _ef3 = undefined, _sc0 = undefined, _ef4 = undefined;
  a = clng(randi(2,6));
  b = clng(randi(1,9));
  x0 = randi(1,3);
  sett("Q1",cat("Use  x_{n+1} = ",chrw(8731),"(",a,"x_{n} + ",b,")  with  x_{1} = ",nm(x0),nl(),"to find x_{2}, x_{3} and x_{4}.  Give your answers to 3 d.p.  (3 marks)"));
  x = x0;
  s = "";
  F1: for (i = 2, _eF1 = 4; i<=_eF1; i += 1) {
    x = Math.pow((((a*x)+b)),((1/3)));
    s = cat(s,iif((s==""),"",nl()),"x_{",i,"} = ",dpl(x,3));
  }
  sett("Ans1",cat("Put each answer back in (use ANS on your calculator)",nl(),s));
  D2: do {
    a = clng(randi((-6),6));
    b = clng(randi(1,30));
    k = clng(0);
    F3: for (i = 0, _eF3 = 5; i<=_eF3; i += 1) {
      if ((((((Math.pow(i,3)+(a*i))-b))<0)&&((((Math.pow(((i+1)),3)+(a*((i+1))))-b))>0))) {
        k = clng(i);
      }
    }
  } while (((k==0)||(a==0)));
  f1 = ((Math.pow(k,3)+(a*k))-b);
  f2 = ((Math.pow(((k+1)),3)+(a*((k+1))))-b);
  sett("Q2",cat("Show that  x",cu(),term(a,1,"x",false)," - ",b," = 0",nl(),"has a solution between x = ",k," and x = ",(k+1),".  (2 marks)"));
  sett("Ans2",cat("x = ",k,":   ",k,cu(),sgnn((a*k))," - ",b," = ",nm(f1),"   (negative)",nl(),"x = ",(k+1),":   ",(k+1),cu(),sgnn((a*((k+1))))," - ",b," = ",nm(f2),"   (positive)",nl(),"Sign change, so there is a solution between ",k," and ",(k+1)));
  _sc0 = randi(1,3);
  if (false) {
  } else if ((_sc0==1)) {
    k = clng(randi(2,5));
    sett("Q3",cat("Prove that  (n + ",k,")",sq()," - (n - ",k,")",sq(),"  is always a multiple of ",(4*k),".",nl(),"(3 marks)"));
    sett("Ans3",cat("(n + ",k,")",sq()," = n",sq()," + ",(2*k),"n + ",(k*k),nl(),"(n - ",k,")",sq()," = n",sq()," - ",(2*k),"n + ",(k*k),nl(),"Difference = ",(4*k),"n = ",(4*k),tx(),"n,  so it is a multiple of ",(4*k)));
  } else if ((_sc0==2)) {
    sett("Q3",cat("Prove that the product of two consecutive odd numbers is always",nl(),"one less than a multiple of 4.   (3 marks)"));
    sett("Ans3",cat("Odd numbers:  2n + 1  and  2n + 3",nl(),"(2n + 1)(2n + 3) = 4n",sq()," + 8n + 3",nl(),"= 4n",sq()," + 8n + 4 - 1 = 4(n",sq()," + 2n + 1) - 1",nl(),"which is one less than a multiple of 4"));
  } else {
    k = clng(randi(3,5));
    sett("Q3",cat("Prove that the sum of ",k," consecutive integers is always a multiple of ",k,".",nl(),"(3 marks)"));
    s = "n";
    F4: for (i = 1, _eF4 = (k-1); i<=_eF4; i += 1) {
      s = cat(s," + (n + ",i,")");
    }
    sett("Ans3",cat(s,nl(),"= ",k,"n + ",((k*((k-1)))/2),nl(),"= ",k,"(n + ",(((k-1))/2),")",iif((vmod(k,2)==0),"   ...",""),nl(),iif((vmod(k,2)==1),cat("which is a multiple of ",k),"(For an even number of integers this is NOT always true - check!)")));
    if ((vmod(k,2)==0)) {
      k = clng(3);
      sett("Q3",cat("Prove that the sum of 3 consecutive integers is always a multiple of 3.",nl(),"(3 marks)"));
      sett("Ans3",cat("n + (n + 1) + (n + 2)",nl(),"= 3n + 3",nl(),"= 3(n + 1)",nl(),"which is a multiple of 3"));
    }
  }
  D5: do {
    b = clng((2*randi((-6),6)));
    c = clng(randi((-15),20));
  } while ((b==0));
  q = clng((c-Math.pow(((b/2)),2)));
  sett("Q4",cat("(a) Write  ",poly(array(1,b,c)),"  in the form  (x + p)",sq()," + q.",nl(),"(b) Write down the turning point of  y = ",poly(array(1,b,c)),".   (3 marks)"));
  sett("Ans4",cat("Half of ",b," is ",(b/2),nl(),"(x",sgnn((b/2)),")",sq()," = ",poly(array(1,b,Math.pow(((b/2)),2))),nl(),"(a) ",poly(array(1,b,c))," = (x",sgnn((b/2)),")",sq(),sgnn((c-Math.pow(((b/2)),2))),nl(),"(b) Turning point  (",((-b)/2),", ",q,")"));
}

function newa6() {
  let x1 = 0, y1 = 0, x2 = 0, y2 = 0, m = 0, c = 0, p = 0, q = 0, c2 = 0, pts = undefined, i = 0, a = 0, b = 0, rr = 0;
  D1: do {
    x1 = clng(randi((-5),5));
    m = clng(randi((-4),4));
    c = clng(randi((-8),8));
    x2 = clng((x1+randi(1,4)));
  } while ((m==0));
  y1 = clng(((m*x1)+c));
  y2 = clng(((m*x2)+c));
  sett("Q1",cat("Find the equation of the line through",nl(),"(",x1,", ",y1,")  and  (",x2,", ",y2,").  (3 marks)"));
  sett("Ans1",cat("Gradient = (",y2," - ",br(y1),")",dv(),"(",x2," - ",br(x1),") = ",(y2-y1),dv(),(x2-x1)," = ",m,nl(),"y = ",term(m,1,"x",true)," + c:   ",y1," = ",m,tx(),br(x1)," + c,   c = ",c,nl(),"y = ",lin(m,c)));
  D2: do {
    m = clng(randi((-5),5));
    c = clng(randi((-6),6));
    p = clng((m*randi((-3),3)));
    q = clng(randi((-6),6));
  } while (((abs(m)<2)||(p==0)));
  c2 = clng((q+(p/m)));
  sett("Q2",cat("Find the equation of the line perpendicular to",nl(),"y = ",lin(m,c),"  that passes through (",p,", ",q,").  (3 marks)"));
  sett("Ans2",cat("Perpendicular gradient = -1/",br(m)," = ",frac((-1),m),nl(),"y = ",fco((-1),m),"x + c:   ",q," = ",frb((-1),m),tx(),br(p)," + c,   c = ",c2,nl(),"y = ",fco((-1),m),"x",iif((c2!=0),sgnn(c2),"")));
  x1 = clng(randi((-6),6));
  y1 = clng(randi((-6),6));
  x2 = clng((x1+(2*randi((-4),4))));
  y2 = clng((y1+(2*randi((-4),4))));
  if ((x2==x1)) {
    x2 = clng((x1+4));
  }
  sett("Q3",cat("A is (",x1,", ",y1,") and B is (",x2,", ",y2,").",nl(),"(a) Find the midpoint of AB.   (b) Find the length of AB to 1 d.p.  (4 marks)"));
  sett("Ans3",cat("(a) Midpoint = ((",x1," + ",br(x2),")/2, (",y1," + ",br(y2),")/2) = (",(((x1+x2))/2),", ",(((y1+y2))/2),")",nl(),"(b) Across ",abs((x2-x1)),",  up/down ",abs((y2-y1)),nl(),"AB = ",rt(),"(",abs((x2-x1)),sq()," + ",abs((y2-y1)),sq(),") = ",rt(),(Math.pow(((x2-x1)),2)+Math.pow(((y2-y1)),2))," = ",dpl(sqr((Math.pow(((x2-x1)),2)+Math.pow(((y2-y1)),2))),1)));
  pts = array(3,4,4,3,1,2,2,1,2,3,3,2,1,3,3,1,2,4,5,12);
  i = clng(randi(0,9));
  a = clng(pts[(2*i)]);
  b = clng(pts[((2*i)+1)]);
  if ((rnd()<0.5)) {
    a = clng((-a));
  }
  if ((rnd()<0.4)) {
    b = clng((-b));
  }
  rr = clng(((a*a)+(b*b)));
  sett("Q4",cat("P(",a,", ",b,") is on the circle  x",sq()," + y",sq()," = ",rr,".",nl(),"Find the equation of the tangent at P.  (3 marks)"));
  sett("Ans4",cat("Gradient of radius OP = ",b,"/",br(a)," = ",frac(b,a),nl(),"Tangent is perpendicular:  gradient = ",frac((-a),b),nl(),"y - ",br(b)," = ",frb((-a),b),"(x - ",br(a),")",nl(),"y = ",fco((-a),b),"x",iif((frac(rr,b)!="0"),sgnfr(rr,b),"")));
}

function sgnfr(n, d) {
  n = clng(n);
  d = clng(d);
  let __r = "";
  if (((n*d)<0)) {
    __r = cat(" - ",frac(abs(n),abs(d)));
  } else {
    __r = cat(" + ",frac(abs(n),abs(d)));
  }
  return __r;
}

function newa7() {
  let p = 0, q = 0, k = 0, h = 0, v = 0, t1 = 0, t2 = 0, t3 = 0, ox = 0, oy = 0, sx = 0, sy = 0, dist = 0;
  p = clng(randi((-5),5));
  q = clng(randi((-6),6));
  k = clng(randi((-5),5));
  h = clng(randi((-4),4));
  if ((k==0)) {
    k = clng(3);
  }
  if ((h==0)) {
    h = clng((-2));
  }
  sett("QA",cat("The graph of  y = f(x)  has a turning point at (",p,", ",q,").",nl(),"Write down the turning point of:",nl(),"(a)  y = f(x)",sgnn(k),"        (b)  y = f(x",sgnn((-h)),")",nl(),"(c)  y = -f(x)          (d)  y = f(-x)",nl(),"(4 marks)"));
  sett("AnsA",cat("(a) Up/down by ",k,":   (",p,", ",(q+k),")",nl(),"(b) f(x",sgnn((-h)),") moves ",iif((h>0),"RIGHT ","LEFT "),abs(h),":   (",(p+h),", ",q,")",nl(),"(c) Reflect in the x-axis:   (",p,", ",(-q),")",nl(),"(d) Reflect in the y-axis:   (",(-p),", ",q,")"));
  v = clng((2*randi(3,12)));
  t1 = clng((2*randi(2,6)));
  t2 = clng((t1+(5*randi(2,6))));
  t3 = clng((t2+(2*randi(2,6))));
  ox = ((1.95*72)+(5.33*72));
  oy = (5.25*72);
  sx = ((3.6*72)/t3);
  sy = ((2*72)/v);
  setpos("vtUp",ox,(oy-(v*sy)),(t1*sx),(v*sy));
  setpos("vtTop",(ox+(t1*sx)),(oy-(v*sy)),(((t2-t1))*sx),0);
  setpos("vtDown",(ox+(t2*sx)),(oy-(v*sy)),(((t3-t2))*sx),(v*sy));
  setpos("vtDash1",(ox+(t1*sx)),(oy-(v*sy)),0,(v*sy));
  setpos("vtDash2",(ox+(t2*sx)),(oy-(v*sy)),0,(v*sy));
  setpos("vtDashV",ox,(oy-(v*sy)),(t1*sx),0);
  setpos("vtT1",((ox+(t1*sx))-20),(-1),(-1),(-1));
  setpos("vtT2",((ox+(t2*sx))-20),(-1),(-1),(-1));
  setpos("vtT3",((ox+(t3*sx))-20),(-1),(-1),(-1));
  setpos("vtV",(-1),((oy-(v*sy))-11),(-1),(-1));
  sett("vtT1",cstr(t1));
  sett("vtT2",cstr(t2));
  sett("vtT3",cstr(t3));
  sett("vtV",cstr(v));
  dist = ((0.5*((t3+((t2-t1)))))*v);
  sett("QB",cat("The graph shows the speed of a cyclist.",nl(),"(a) Work out the acceleration in the first ",t1," seconds.",nl(),"(b) Work out the total distance travelled.   (5 marks)"));
  sett("AnsB",cat("(a) Acceleration = gradient = ",v,dv(),t1," = ",nm(roundto((v/t1),3))," m/s",sq(),nl(),"(b) Distance = area under the graph (a trapezium)",nl(),"     = ",half()," (",t3," + ",(t2-t1),")",tx(),v," = ",nm(dist)," m"));
}

function bclr() {
  gb = "";
}

function bl(s) {
  if ((gb=="")) {
    gb = s;
  } else {
    gb = cat(gb,nl(),s);
  }
}

function newct2() {
  let opt = 0, x = 0, y = 0, a = 0, p = 0, q = 0, m = 0, n = 0, rs = "", _sc0 = undefined;
  rs = "Give a reason for each stage of your working.";
  opt = clng(randi(1,3));
  showgrp("A",opt);
  _sc0 = opt;
  if (false) {
  } else if ((_sc0==1)) {
    x = clng(randi(28,62));
    y = clng(randi(28,62));
    sett("gA1_x",cat(x,dg()));
    sett("gA1_y",cat(y,dg()));
    sett("QA",cat("A, B, C and D are points on the circle.",nl(),"AC and BD meet at X.",nl(),"Angle BAC = ",x,dg(),",  angle ABD = ",y,dg(),nl(),"Work out the size of angle CXD.",nl(),rs));
    sett("AnsA",cat("Angle BDC = angle BAC = ",x,dg(),"   (angles in the same segment)",nl(),"Angle ACD = angle ABD = ",y,dg(),"   (angles in the same segment)",nl(),"Angle CXD = 180 - ",x," - ",y," = ",((180-x)-y),dg(),nl(),"   (angles in a triangle add up to 180",dg(),")"));
  } else if ((_sc0==2)) {
    a = clng((2*randi(50,80)));
    sett("gA2_a",cat(a,dg()));
    sett("QA",cat("A, B and C are points on the circle, centre O.",nl(),"Angle AOC = ",a,dg(),"  (the obtuse angle).",nl(),"Work out the size of angle ABC.",nl(),rs));
    sett("AnsA",cat("Reflex angle AOC = 360 - ",a," = ",(360-a),dg(),nl(),"   (angles around a point add up to 360",dg(),")",nl(),"Angle ABC = ",(360-a),dv(),"2 = ",(((360-a))/2),dg(),nl(),"   (angle at the centre is twice the angle at the circumference)"));
  } else if ((_sc0==3)) {
    D1: do {
      m = clng(randi(2,5));
      n = clng(randi(2,5));
      x = clng(randi(10,30));
    } while ((m==n));
    a = clng(randi(55,125));
    p = clng((a-(m*x)));
    q = clng((((180-a))-(n*x)));
    sett("gA3_x",cat("(",lin(m,p),")",dg()));
    sett("gA3_y",cat("(",lin(n,q),")",dg()));
    sett("QA",cat("ABCD is a cyclic quadrilateral.",nl(),"Angle ABC = (",lin(m,p),")",dg(),",  angle ADC = (",lin(n,q),")",dg(),nl(),"Work out the value of x and the size of angle ABC.",nl(),rs));
    sett("AnsA",cat("Opposite angles in a cyclic quadrilateral add up to 180",dg(),nl(),lin(m,p)," + ",lin(n,q)," = 180",nl(),lin((m+n),(p+q))," = 180,   ",(m+n),"x = ",((180-p)-q),",   x = ",x,nl(),"Angle ABC = ",m,tx(),x,sgnn(p)," = ",((m*x)+p),dg()));
  }
  opt = clng(randi(1,3));
  showgrp("B",opt);
  _sc0 = opt;
  if (false) {
  } else if ((_sc0==1)) {
    x = clng(randi(20,70));
    sett("gB1_x",cat(x,dg()));
    sett("QB",cat("A and B are points on the circle, centre O.",nl(),"TA is a tangent at A.  Angle OBA = ",x,dg(),nl(),"Work out the size of angle BAT.",nl(),rs));
    sett("AnsB",cat("OA = OB (radii), so angle OAB = ",x,dg(),"   (isosceles triangle)",nl(),"Angle OAT = 90",dg(),"   (tangent meets the radius at 90",dg(),")",nl(),"Angle BAT = 90 - ",x," = ",(90-x),dg()));
  } else if ((_sc0==2)) {
    x = clng(randi(42,76));
    sett("gB2_x",cat(x,dg()));
    sett("QB",cat("A, B and C are points on the circle.  AB = AC.",nl(),"SAT is a tangent at A.  Angle TAC = ",x,dg(),nl(),"Work out the size of angle BAC.",nl(),rs));
    sett("AnsB",cat("Angle ABC = angle TAC = ",x,dg(),"   (alternate segment theorem)",nl(),"Angle ACB = ",x,dg(),"   (AB = AC, isosceles triangle)",nl(),"Angle BAC = 180 - ",x," - ",x," = ",(180-(2*x)),dg(),"   (angles in a triangle)"));
  } else if ((_sc0==3)) {
    x = clng(randi(52,78));
    sett("gB3_x",cat(x,dg()));
    sett("QB",cat("TA and TB are tangents to the circle, centre O.",nl(),"Angle TAB = ",x,dg(),nl(),"(a) Work out angle ATB.     (b) Work out angle AOB.",nl(),rs));
    sett("AnsB",cat("(a) TA = TB (tangents from a point are equal), so angle TBA = ",x,dg(),nl(),"     Angle ATB = 180 - 2",tx(),x," = ",(180-(2*x)),dg(),"   (angles in a triangle)",nl(),"(b) Angles OAT = OBT = 90",dg(),"   (tangent meets radius at 90",dg(),")",nl(),"     Angle AOB = 360 - 90 - 90 - ",(180-(2*x))," = ",(2*x),dg(),"   (quadrilateral)"));
  }
}

function newct3() {
  let h = 0, d = 0, r = 0, opt = 0, a = 0, b = 0, rr = 0, t = 0, ang = 0;
  opt = clng(randi(1,2));
  h = clng(randi(3,12));
  d = clng(randi(2,10));
  if ((opt==1)) {
    sett("cR","r");
    sett("cC",cat((2*h)," cm"));
    sett("cD",cat(d," cm"));
    r = sqr(((h*h)+(d*d)));
    sett("QA",cat("AB is a chord of a circle, centre O.  AB = ",(2*h)," cm.",nl(),"The perpendicular distance from O to AB is ",d," cm.",nl(),"Work out the radius of the circle.  Give your answer to 1 d.p.  (3 marks)"));
    sett("AnsA",cat("The perpendicular from the centre bisects the chord:  AM = ",h," cm",nl(),"r",sq()," = ",h,sq()," + ",d,sq()," = ",((h*h)+(d*d)),nl(),"r = ",rt(),((h*h)+(d*d))," = ",dpl(r,1)," cm"));
  } else {
    D1: do {
      h = clng(randi(3,12));
      rr = clng(randi(5,15));
    } while ((h>=rr));
    sett("cR",cat(rr," cm"));
    sett("cC",cat((2*h)," cm"));
    sett("cD","d");
    sett("QA",cat("AB is a chord of a circle, centre O, radius ",rr," cm.",nl(),"AB = ",(2*h)," cm.",nl(),"Work out the distance d from O to the chord.  Give your answer to 1 d.p.  (3 marks)"));
    sett("AnsA",cat("The perpendicular from the centre bisects the chord:  AM = ",h," cm",nl(),"d",sq()," = ",rr,sq()," - ",h,sq()," = ",((rr*rr)-(h*h)),nl(),"d = ",rt(),((rr*rr)-(h*h))," = ",dpl(sqr(((rr*rr)-(h*h))),1)," cm"));
  }
  opt = clng(randi(1,2));
  showgrp("B",opt);
  if ((opt==1)) {
    a = clng(randi(5,14));
    b = clng(randi(5,14));
    sett("gB1_a",cat(a," cm"));
    sett("gB1_b",cat(b," cm"));
    r = (sqr(((a*a)+(b*b)))/2);
    sett("QB",cat("AB is a diameter of the circle.  C is on the circle.",nl(),"AC = ",a," cm,  BC = ",b," cm.",nl(),"Work out the area of the shaded region (circle minus triangle) to 3 s.f.  (5 marks)"));
    sett("AnsB",cat("Angle ACB = 90",dg(),"  (angle in a semicircle)",nl(),"AB = ",rt(),"(",a,sq()," + ",b,sq(),") = ",dpl((2*r),3)," cm,  radius = ",dpl(r,3)," cm",nl(),"Circle = ",pis(),tx(),dpl(r,3),sq()," = ",dpl(((pival()*r)*r),2)," cm",sq(),nl(),"Triangle = ",half(),tx(),a,tx(),b," = ",nm(((a*b)/2))," cm",sq(),nl(),"Shaded = ",sf((((pival()*r)*r)-((a*b)/2)),3)," cm",sq()));
  } else {
    rr = clng(randi(3,9));
    d = clng((rr+randi(3,12)));
    sett("gB2_r",cat(rr," cm"));
    sett("gB2_d",cat(d," cm"));
    t = sqr(((d*d)-(rr*rr)));
    ang = asind((rr/d));
    sett("QB",cat("TA is a tangent to the circle, centre O, at A.",nl(),"OA = ",rr," cm,  OT = ",d," cm.",nl(),"(a) Work out TA.  (b) Work out angle ATO.  Give answers to 1 d.p.  (5 marks)"));
    sett("AnsB",cat("Angle OAT = 90",dg(),"  (tangent meets the radius at 90",dg(),")",nl(),"(a) TA",sq()," = ",d,sq()," - ",rr,sq()," = ",((d*d)-(rr*rr)),",   TA = ",dpl(t,1)," cm",nl(),"(b) sin(ATO) = opp/hyp = ",rr,"/",d,nl(),"     angle ATO = sin^{-1}(",rr,"/",d,") = ",dpl(ang,1),dg()));
  }
}

function newtrig2() {
  let l = 0, w = 0, h = 0, bd2 = 0, bd = 0, sd = 0, ang = 0, d1 = 0, d2 = 0, t1 = 0, t2 = 0, b = 0, ac2 = 0;
  l = clng(randi(5,20));
  w = clng(randi(3,15));
  h = clng(randi(3,15));
  bd2 = clng(((l*l)+(w*w)));
  bd = sqr(bd2);
  sd = sqr((bd2+(h*h)));
  ang = atand((h/bd));
  sett("kL",cat(l," cm"));
  sett("kW",cat(w," cm"));
  sett("kH",cat(h," cm"));
  sett("QA",cat("The diagram shows a cuboid ABCDEFGH.",nl(),"(a) Work out the length AG.  Give your answer to 3 s.f.",nl(),"(b) Work out the angle between AG and the base ABCD to 1 d.p.  (5 marks)"));
  sett("AnsA",cat("(a) Base diagonal AC",sq()," = ",l,sq()," + ",w,sq()," = ",bd2,",   AC = ",dpl(bd,3),nl(),"     AG",sq()," = AC",sq()," + CG",sq()," = ",bd2," + ",(h*h)," = ",(bd2+(h*h)),nl(),"     AG = ",sf(sd,3)," cm",nl(),"(b) tan ",th()," = ",h,dv(),dpl(bd,3),nl(),"     ",th()," = ",dpl(ang,1),dg()));
  D1: do {
    t1 = clng((5*randi(6,16)));
    t2 = clng((t1+(5*randi(8,22))));
    d1 = clng(randi(4,15));
    d2 = clng(randi(4,15));
  } while (((t2>=(180+t1))||(t2>300)));
  b = clng(((180+t1)-t2));
  ac2 = (((d1*d1)+(d2*d2))-(((2*d1)*d2)*cosd(b)));
  sett("bD1",cat(d1," km"));
  sett("bD2",cat(d2," km"));
  sett("QB",cat("A ship sails ",d1," km from A to B on a bearing of ",format(t1,"000"),dg(),".",nl(),"It then sails ",d2," km from B to C on a bearing of ",format(t2,"000"),dg(),".",nl(),"Work out the distance AC.  Give your answer to 3 s.f.  (5 marks)"));
  sett("AnsB",cat("Bearing of A from B = ",t1," + 180 = ",(t1+180),dg(),nl(),"Angle ABC = ",(t1+180)," - ",t2," = ",b,dg(),nl(),"AC",sq()," = ",d1,sq()," + ",d2,sq()," - 2",tx(),d1,tx(),d2,tx(),"cos ",b,dg()," = ",dpl(ac2,2),nl(),"AC = ",sf(sqr(ac2),3)," km"));
}

function newg1() {
  let r = 0, t = 0, arc = 0, ar = 0, seg = 0, tri = 0;
  r = clng(randi(4,15));
  t = clng((5*randi(6,30)));
  arc = ((((t/360)*2)*pival())*r);
  ar = ((((t/360)*pival())*r)*r);
  sett("sA_r",cat(r," cm"));
  sett("sA_t",cat(t,dg()));
  sett("QA",cat("The diagram shows a sector of a circle, radius ",r," cm, angle ",t,dg(),".",nl(),"(a) Work out the arc length.   (b) Work out the perimeter.",nl(),"(c) Work out the area.   Give answers to 1 d.p.  (5 marks)"));
  sett("AnsA",cat("(a) Arc = ",t,"/360",tx(),"2",tx(),pis(),tx(),r," = ",dpl(arc,1)," cm",nl(),"(b) Perimeter = ",dpl(arc,2)," + ",r," + ",r," = ",dpl((arc+(2*r)),1)," cm",nl(),"(c) Area = ",t,"/360",tx(),pis(),tx(),r,sq()," = ",dpl(ar,1)," cm",sq()));
  r = clng(randi(5,14));
  t = clng((5*randi(10,26)));
  ar = ((((t/360)*pival())*r)*r);
  tri = (((0.5*r)*r)*sind(t));
  seg = (ar-tri);
  sett("sB_r",cat(r," cm"));
  sett("sB_t",cat(t,dg()));
  sett("QB",cat("The diagram shows a sector OAB, radius ",r," cm, angle ",t,dg(),".",nl(),"Work out the area of the shaded segment.  Give your answer to 3 s.f.  (4 marks)"));
  sett("AnsB",cat("Sector = ",t,"/360",tx(),pis(),tx(),r,sq()," = ",dpl(ar,3)," cm",sq(),nl(),"Triangle OAB = ",half(),tx(),r,tx(),r,tx(),"sin ",t,dg()," = ",dpl(tri,3)," cm",sq(),nl(),"Segment = ",dpl(ar,3)," - ",dpl(tri,3)," = ",sf(seg,3)," cm",sq()));
}

function newg2() {
  let r = 0, h = 0, v1 = 0, v2 = 0, l = 0, csa = 0, tsa = 0, pts = undefined, i = 0;
  r = clng(randi(2,9));
  h = clng(randi(4,15));
  sett("vA_r",cat(r," cm"));
  sett("vA_h",cat(h," cm"));
  v1 = clng(((r*r)*h));
  v2 = clng((((2*r)*r)*r));
  sett("QA",cat("A solid is a cone on top of a hemisphere, both of radius ",r," cm.",nl(),"The height of the cone is ",h," cm.",nl(),"Work out the volume of the solid.  Give your answer to 3 s.f.  (4 marks)",nl(),"Cone = ",chrw(8531),pis(),"r",sq(),"h      Sphere = ",chrw(8308),chrw(8260),chrw(8323),pis(),"r",cu()));
  sett("AnsA",cat("Cone = ",chrw(8531),tx(),pis(),tx(),r,sq(),tx(),h," = ",fpi(v1,3),nl(),"Hemisphere = ",half(),tx(),"4/3",tx(),pis(),tx(),r,cu()," = ",fpi(v2,3),nl(),"Total = ",fpi((v1+v2),3)," = ",sf(((((v1+v2))*pival())/3),3)," cm",cu()));
  pts = array(3,4,5,12,6,8,8,15,9,12,7,24,12,16,5,12);
  i = clng(randi(0,7));
  r = clng(pts[(2*i)]);
  h = clng(pts[((2*i)+1)]);
  l = sqr(((r*r)+(h*h)));
  csa = ((pival()*r)*l);
  tsa = (csa+((pival()*r)*r));
  sett("vB_r",cat(r," cm"));
  sett("vB_h",cat(h," cm"));
  sett("QB",cat("A solid cone has base radius ",r," cm and height ",h," cm.",nl(),"Work out the total surface area.  Give your answer in terms of ",pis(),".  (4 marks)",nl(),"Curved surface area of a cone = ",pis(),"rl"));
  sett("AnsB",cat("Slant height  l = ",rt(),"(",r,sq()," + ",h,sq(),") = ",nm(l)," cm",nl(),"Curved surface = ",pis(),tx(),r,tx(),nm(l)," = ",nm((r*l)),pis(),nl(),"Base = ",pis(),tx(),r,sq()," = ",(r*r),pis(),nl(),"Total = ",nm(((r*l)+(r*r))),pis()," cm",sq()));
}

function newg3() {
  let kn = 0, kd = 0, s1 = 0, s2 = 0, v1 = 0, v2 = 0, ks = undefined, i = 0, ad = 0, db = 0, de = 0, ae = 0, bc = 0;
  ks = array(2,1,3,1,3,2,4,3,5,2,5,3);
  i = clng(randi(0,5));
  kn = clng(ks[(2*i)]);
  kd = clng(ks[((2*i)+1)]);
  s1 = clng(((kd*kd)*randi(4,20)));
  s2 = clng((((s1*kn)*kn)/((kd*kd))));
  v1 = clng((((kd*kd)*kd)*randi(2,12)));
  v2 = ((v1*Math.pow(kn,3))/Math.pow(kd,3));
  sett("simS1",cat("SA = ",s1," cm",sq()));
  sett("simS2",cat("SA = ",s2," cm",sq()));
  sett("simV1",cat("V = ",v1," cm",cu()));
  sett("simV2","V = ?");
  sett("QA",cat("Two cylinders are mathematically similar.",nl(),"Their surface areas are ",s1," cm",sq()," and ",s2," cm",sq(),".",nl(),"The smaller one has volume ",v1," cm",cu(),".  Work out the volume of the larger one.  (4 marks)"));
  sett("AnsA",cat("Area scale factor = ",s2,dv(),s1," = ",frac(s2,s1),nl(),"Length scale factor = ",rt(),"(",frac(s2,s1),") = ",frac(kn,kd),nl(),"Volume scale factor = (",frac(kn,kd),")",cu()," = ",frac(Math.pow(kn,3),Math.pow(kd,3)),nl(),"Volume = ",v1,tx(),frac(Math.pow(kn,3),Math.pow(kd,3))," = ",nm(v2)," cm",cu()));
  D1: do {
    ad = clng(randi(3,12));
    db = clng(randi(2,10));
    de = clng(randi(3,12));
    bc = ((de*((ad+db)))/ad);
  } while ((bc!=(int((bc*10))/10)));
  D2: do {
    ae = clng(randi(3,12));
  } while ((vmod(((ae*((ad+db)))*10),ad)!=0));
  sett("tAD",cat(ad," cm"));
  sett("tDB",cat(db," cm"));
  sett("tDE",cat(de," cm"));
  sett("tAE",cat(ae," cm"));
  sett("QB",cat("DE is parallel to BC.",nl(),"AD = ",ad," cm,  DB = ",db," cm,  DE = ",de," cm,  AE = ",ae," cm.",nl(),"(a) Work out BC.     (b) Work out EC.   (4 marks)"));
  sett("AnsB",cat("Triangles ADE and ABC are similar (DE parallel to BC)",nl(),"Scale factor = AB",dv(),"AD = ",(ad+db),dv(),ad," = ",frac((ad+db),ad),nl(),"(a) BC = ",de,tx(),frac((ad+db),ad)," = ",nm(bc)," cm",nl(),"(b) AC = ",ae,tx(),frac((ad+db),ad)," = ",nm(((ae*((ad+db)))/ad)),",   EC = ",nm(roundto((((ae*((ad+db)))/ad)-ae),4))," cm"));
}

function newg4() {
  let m = 0, n = 0, ca = "", p = 0, q = 0, num = 0, den = 0;
  D1: do {
    m = clng(randi(1,4));
    n = clng(randi(1,4));
  } while (((gcd(m,n)!=1)||(m==n)));
  sett("vRat",cat("OP : PA = ",m," : ",n));
  num = clng((((m+n))-(2*m)));
  den = clng((2*((m+n))));
  sett("QA",cat("OA = a and OB = b.   M is the midpoint of AB.",nl(),"P is on OA with  OP : PA = ",m," : ",n,".",nl(),"Find, in terms of a and b:   (a) AB     (b) OM     (c) PM     (4 marks)"));
  sett("AnsA",cat("(a) AB = AO + OB = -a + b",nl(),"(b) OM = OA + ",half(),"AB = a + ",half(),"(-a + b) = ",half(),"a + ",half(),"b",nl(),"(c) OP = ",frb(m,(m+n)),"a",nl(),"     PM = PO + OM = -",frb(m,(m+n)),"a + ",half(),"a + ",half(),"b = ",iif((num==0),"",cat(fco(num,den),"a + ")),half(),"b"));
  D2: do {
    p = clng(randi(1,3));
    q = clng(randi(1,3));
  } while ((gcd(p,q)!=1));
  sett("vRat2",cat("AD : DB = ",p," : ",q));
  sett("QB",cat("OABC is a parallelogram.  OA = a,  OC = c.",nl(),"D is on AB with  AD : DB = ",p," : ",q,".   E is the midpoint of BC.",nl(),"Find, in terms of a and c:   (a) OB    (b) OD    (c) DE     (4 marks)"));
  sett("AnsB",cat("(a) OB = a + c        (AB = OC = c)",nl(),"(b) AD = ",frb(p,(p+q)),"c,   OD = a + ",frb(p,(p+q)),"c",nl(),"(c) DB = ",frb(q,(p+q)),"c,   BE = ",half(),"BC = -",half(),"a",nl(),"     DE = DB + BE = ",frb(q,(p+q)),"c - ",half(),"a"));
}

function newg5() {
  let cx = 0, cy = 0, k = 0, px = newarr(3,0), py = newarr(3,0), i = 0, s = "", q = "", ax = 0, ay = 0, bx = 0, by = 0, a = 0, _ef2 = undefined, _ef3 = undefined, _ef5 = undefined, _ef6 = undefined;
  cx = clng(randi((-2),2));
  cy = clng(randi((-2),2));
  k = clng((-randi(1,3)));
  D1: do {
    F2: for (i = 1, _eF2 = 3; i<=_eF2; i += 1) {
      px[i] = clng((cx+randi(1,4)));
      py[i] = clng((cy+randi((-2),3)));
    }
  } while ((((((px[1]==px[2])&&(py[1]==py[2])))||(((px[1]==px[3])&&(py[1]==py[3]))))||(((px[2]==px[3])&&(py[2]==py[3])))));
  q = "";
  s = "";
  F3: for (i = 1, _eF3 = 3; i<=_eF3; i += 1) {
    q = cat(q,iif((q==""),"",",  "),"(",px[i],", ",py[i],")");
    s = cat(s,nl(),"(",px[i],", ",py[i],") is ",moves((px[i]-cx),(py[i]-cy))," from the centre",arw(),"(",(cx+(k*((px[i]-cx)))),", ",(cy+(k*((py[i]-cy)))),")");
  }
  sett("Q1",cat("Triangle T has vertices ",q,".",nl(),"Enlarge T by scale factor ",k,", centre (",cx,", ",cy,").",nl(),"Write down the new vertices.  (3 marks)"));
  sett("Ans1",cat("Multiply each distance from the centre by ",k," (the other side of the centre)",s));
  cx = clng((randi((-1),1)*2));
  cy = clng((randi((-1),1)*2));
  D4: do {
    F5: for (i = 1, _eF5 = 3; i<=_eF5; i += 1) {
      px[i] = clng((cx+(2*randi(1,4))));
      py[i] = clng((cy+(2*randi(0,3))));
    }
  } while ((((((px[1]==px[2])&&(py[1]==py[2])))||(((px[1]==px[3])&&(py[1]==py[3]))))||(((px[2]==px[3])&&(py[2]==py[3])))));
  q = "";
  s = "";
  F6: for (i = 1, _eF6 = 3; i<=_eF6; i += 1) {
    q = cat(q,iif((q==""),"",",  "),"(",px[i],", ",py[i],")");
    s = cat(s,nl(),"(",px[i],", ",py[i],")",arw(),"(",(cx+(((px[i]-cx))/2)),", ",(cy+(((py[i]-cy))/2)),")");
  }
  sett("Q2",cat("Shape S has vertices ",q,".",nl(),"Enlarge S by scale factor ",half(),", centre (",cx,", ",cy,").",nl(),"(2 marks)"));
  sett("Ans2",cat("Halve each distance from the centre (",cx,", ",cy,")",s));
  cx = clng(randi((-3),3));
  cy = clng(randi((-3),3));
  k = clng(randi(2,3));
  ax = clng((cx+randi(1,2)));
  ay = clng((cy+randi((-1),2)));
  bx = clng((ax+randi(1,2)));
  by = clng((ay+randi(0,2)));
  sett("Q3",cat("A(",ax,", ",ay,") maps to A'(",(cx+(k*((ax-cx)))),", ",(cy+(k*((ay-cy)))),")",nl(),"B(",bx,", ",by,") maps to B'(",(cx+(k*((bx-cx)))),", ",(cy+(k*((by-cy)))),")",nl(),"Find the scale factor and the centre of enlargement.  (3 marks)"));
  sett("Ans3",cat("AB goes ",(bx-ax)," across, ",(by-ay)," up;  A'B' goes ",(k*((bx-ax)))," across, ",(k*((by-ay)))," up",nl(),"Scale factor = ",k,nl(),"Draw lines A'A and B'B and extend them - they meet at the centre",nl(),"Centre = (",cx,", ",cy,")"));
  k = clng(randi(2,5));
  a = clng(randi(3,20));
  if ((rnd()<0.5)) {
    sett("Q4",cat("A shape has area ",a," cm",sq(),".",nl(),"It is enlarged by scale factor ",k,".",nl(),"Work out the area of the enlarged shape.  (2 marks)"));
    sett("Ans4",cat("Area scale factor = ",k,sq()," = ",(k*k),nl(),"New area = ",a,tx(),(k*k)," = ",((a*k)*k)," cm",sq()));
  } else {
    sett("Q4",cat("A solid has volume ",a," cm",cu(),".",nl(),"It is enlarged by scale factor ",k,".",nl(),"Work out the volume of the enlarged solid.  (2 marks)"));
    sett("Ans4",cat("Volume scale factor = ",k,cu()," = ",Math.pow(k,3),nl(),"New volume = ",a,tx(),Math.pow(k,3)," = ",(a*Math.pow(k,3))," cm",cu()));
  }
}

function moves(dx, dy) {
  dx = clng(dx);
  dy = clng(dy);
  let s = "", __r = "";
  if ((dx!=0)) {
    s = cat(abs(dx),iif((dx>0)," right"," left"));
  }
  if ((dy!=0)) {
    s = cat(s,iif((s==""),"",", "),abs(dy),iif((dy>0)," up"," down"));
  }
  if ((s=="")) {
    s = "0";
  }
  __r = s;
  return __r;
}

function news1() {
  let r = 0, b = 0, n = 0, k = 0, t = 0, num = 0, den = 0;
  r = clng(randi(2,8));
  b = clng(randi(2,8));
  t = clng((r+b));
  sett("QA",cat(r," red and ",b," blue counters. One is taken and replaced, then a second is taken.",nl(),"(a) Complete the tree diagram.  (b) P(both the same colour)?  (c) P(at least one red)?   (5 marks)"));
  sett("AnsTr1",cat(r,"/",t));
  sett("AnsTr2",cat(b,"/",t));
  sett("AnsTr3",cat(r,"/",t));
  sett("AnsTr4",cat(b,"/",t));
  sett("AnsTr5",cat(r,"/",t));
  sett("AnsTr6",cat(b,"/",t));
  sett("AnsA",cat("(b) RR + BB = ",r,"/",t,tx(),r,"/",t," + ",b,"/",t,tx(),b,"/",t," = ",((r*r)+(b*b)),"/",(t*t),iif((frac(((r*r)+(b*b)),(t*t))!=cat((((r*r)+(b*b))),"/",(t*t))),cat(" = ",frac(((r*r)+(b*b)),(t*t))),""),nl(),"(c) 1 - P(no red) = 1 - ",b,"/",t,tx(),b,"/",t," = ",((t*t)-(b*b)),"/",(t*t),iif((frac(((t*t)-(b*b)),(t*t))!=cat((((t*t)-(b*b))),"/",(t*t))),cat(" = ",frac(((t*t)-(b*b)),(t*t))),"")));
  n = clng(randi(8,15));
  k = clng(randi(3,(n-3)));
  num = clng(((k*((k-1)))+(((n-k))*(((n-k)-1)))));
  den = clng((n*((n-1))));
  sett("QB",cat("A box has ",n," sweets: ",k," are lemon and the rest are orange.",nl(),"Jo takes two sweets at random WITHOUT replacement.",nl(),"Work out P(both sweets are the same flavour).  (4 marks)"));
  sett("AnsB",cat("P(LL) = ",k,"/",n,tx(),(k-1),"/",(n-1)," = ",(k*((k-1))),"/",den,nl(),"P(OO) = ",(n-k),"/",n,tx(),((n-k)-1),"/",(n-1)," = ",(((n-k))*(((n-k)-1))),"/",den,nl(),"P(same) = ",num,"/",den,iif((frac(num,den)!=cat(num,"/",den)),cat(" = ",frac(num,den)),""),nl(),"(the second fraction goes down by 1 - no replacement)"));
}

function news2() {
  let a = 0, ab = 0, b = 0, o = 0, t = 0, p = 0, q = 0, nn = 0, x = 0;
  a = clng(randi(3,15));
  ab = clng(randi(2,10));
  b = clng(randi(3,15));
  o = clng(randi(2,12));
  t = clng((((a+ab)+b)+o));
  sett("vA_a",cstr(a));
  sett("vA_ab",cstr(ab));
  sett("vA_b",cstr(b));
  sett("vA_o",cstr(o));
  sett("QA",cat("The Venn diagram shows information about ",t," students.",nl(),"A = studies Art,  B = studies Biology.   One student is chosen at random.",nl(),"Find:  (a) P(A ",chrw(8745)," B)   (b) P(A ",chrw(8746)," B)'   (c) P(A | B)    (4 marks)"));
  sett("AnsA",cat("(a) P(A ",chrw(8745)," B) = ",ab,"/",t,fraceq(ab,t),"   (in both)",nl(),"(b) Outside both circles:  ",o,"/",t,fraceq(o,t),nl(),"(c) Only look inside B (",(ab+b)," students):  P(A | B) = ",ab,"/",(ab+b),fraceq(ab,(ab+b))));
  D1: do {
    p = clng(randi(10,30));
    q = clng(randi(10,30));
    x = clng(randi(2,9));
    nn = clng(randi(2,10));
  } while (((x>=p)||(x>=q)));
  t = clng((((p+q)-x)+nn));
  sett("vB_a",cat(p," - x"));
  sett("vB_ab","x");
  sett("vB_b",cat(q," - x"));
  sett("vB_o",cstr(nn));
  sett("QB",cat("In a group of ",t," people, ",p," have a dog (D) and ",q," have a cat (C).",nl(),nn," have neither.  x have both.",nl(),"(a) Find x.   (b) A dog owner is chosen at random. Find P(they also have a cat).  (4 marks)"));
  sett("AnsB",cat("(a) (",p," - x) + x + (",q," - x) + ",nn," = ",t,nl(),"     ",((p+q)+nn)," - x = ",t,",   x = ",x,nl(),"(b) Dog owners = ",p,",  with a cat too = ",x,nl(),"     P = ",x,"/",p,fraceq(x,p)));
}

function fraceq(n, d) {
  n = clng(n);
  d = clng(d);
  let __r = "";
  if ((frac(n,d)!=cat(n,"/",d))) {
    __r = cat(" = ",frac(n,d));
  }
  return __r;
}

function news3() {
  let edges = undefined, i = 0, fd = newarr(5,0), f = newarr(5,0), s = "", tot = 0, ox = 0, oy = 0, sx = 0, sy = 0, w = 0, est = 0, lo = 0, hi = 0, ea = undefined, fa = newarr(4,0), wa = 0, _ef1 = undefined, _ef2 = undefined, _ef3 = undefined, _ef5 = undefined;
  ea = array(0,10,15,20,40);
  s = "Time, t (minutes)    Frequency";
  F1: for (i = 1, _eF1 = 4; i<=_eF1; i += 1) {
    wa = clng((ea[i]-ea[(i-1)]));
    fa[i] = clng((wa*randi(1,6)));
    s = cat(s,nl(),"  ",ea[(i-1)]," < t ",les()," ",ea[i],"              ",fa[i]);
  }
  sett("QA",cat("The table shows how long some people waited.",nl(),s,nl(),"(a) Work out the frequency density for each class.",nl(),"(b) Estimate how many waited between 12 and 30 minutes.  (4 marks)"));
  s = cat("(a) FD = frequency",dv(),"class width:");
  F2: for (i = 1, _eF2 = 4; i<=_eF2; i += 1) {
    wa = clng((ea[i]-ea[(i-1)]));
    s = cat(s,"  ",fa[i],"/",wa," = ",nm((fa[i]/wa)),iif((i<4),",",""));
  }
  est = ((((fa[2]*3)/5)+fa[3])+((fa[4]*10)/20));
  sett("AnsA",cat(s,nl(),"(b) 12 to 15: ",nm((fa[2]/5)),tx(),"3 = ",nm(((fa[2]*3)/5)),",   15 to 20: ",fa[3],",   20 to 30: ",nm((fa[4]/20)),tx(),"10 = ",nm((fa[4]/2)),nl(),"     Estimate = ",nm(est)," people"));
  edges = array(0,10,15,20,30,50);
  ox = (7.25*72);
  oy = (5.15*72);
  sx = ((4.2*72)/50);
  sy = ((2.6*72)/8);
  tot = clng(0);
  F3: for (i = 1, _eF3 = 5; i<=_eF3; i += 1) {
    w = clng((edges[i]-edges[(i-1)]));
    D4: do {
      fd[i] = (randi(2,16)/2);
      f[i] = clng((fd[i]*w));
    } while (((fd[i]*w)!=int((fd[i]*w))));
    tot = clng((tot+f[i]));
    setpos(cat("hb",i),(ox+(edges[(i-1)]*sx)),(oy-(fd[i]*sy)),(w*sx),(fd[i]*sy));
    sett(cat("hl",i),nm(fd[i]));
    setpos(cat("hl",i),((ox+(((edges[(i-1)]+(w/2)))*sx))-25),((oy-(fd[i]*sy))-21),50,20);
  }
  lo = clng(randi(2,8));
  hi = clng(randi(22,28));
  est = (((((f[1]*((10-lo)))/10)+f[2])+f[3])+((f[4]*((hi-20)))/10));
  sett("QB",cat("The histogram shows the masses, m kg, of some parcels.",nl(),"(a) How many parcels are there?",nl(),"(b) Estimate how many have a mass between ",lo," kg and ",hi," kg.  (4 marks)"));
  s = cat("(a) Frequency = FD",tx(),"width:  ");
  F5: for (i = 1, _eF5 = 5; i<=_eF5; i += 1) {
    s = cat(s,nm(fd[i]),tx(),(edges[i]-edges[(i-1)])," = ",f[i],iif((i<5),",  ",""));
  }
  sett("AnsB",cat(s,nl(),"     Total = ",tot,nl(),"(b) ",lo," to 10: ",nm(fd[1]),tx(),(10-lo)," = ",nm(((f[1]*((10-lo)))/10)),",   10 to 20: ",(f[2]+f[3]),",   20 to ",hi,": ",nm(fd[4]),tx(),(hi-20)," = ",nm(((f[4]*((hi-20)))/10)),nl(),"     Estimate = ",nm(est)));
}

function news4() {
  let mn = 0, q1 = 0, md = 0, q3 = 0, mx = 0, ox = 0, sx = 0, yt = 0, yb = 0, m2 = 0, iqr2 = 0, mids = undefined, f = newarr(5,0), i = 0, tot = 0, fx = 0, s = "", _ef1 = undefined, _ef2 = undefined;
  mn = clng(randi(2,12));
  q1 = clng((mn+randi(3,10)));
  md = clng((q1+randi(2,9)));
  q3 = clng((md+randi(2,10)));
  mx = clng((q3+randi(3,14)));
  if ((mx>60)) {
    mx = clng(60);
  }
  ox = (1.6*72);
  sx = ((4.4*72)/60);
  yt = (3*72);
  yb = (3.7*72);
  setpos("bpWL",(ox+(mn*sx)),(((yt+yb))/2),(((q1-mn))*sx),0);
  setpos("bpBox",(ox+(q1*sx)),yt,(((q3-q1))*sx),(yb-yt));
  setpos("bpMed",(ox+(md*sx)),yt,0,(yb-yt));
  setpos("bpWR",(ox+(q3*sx)),(((yt+yb))/2),(((mx-q3))*sx),0);
  setpos("bpMin",(ox+(mn*sx)),(yt+8),0,((yb-yt)-16));
  setpos("bpMax",(ox+(mx*sx)),(yt+8),0,((yb-yt)-16));
  m2 = clng((md+randi((-6),6)));
  iqr2 = clng((((q3-q1))+randi((-5),5)));
  if ((iqr2==(q3-q1))) {
    iqr2 = clng((iqr2+2));
  }
  if ((m2==md)) {
    m2 = clng((md+3));
  }
  sett("QA",cat("The box plot shows the test scores of class A.",nl(),"(a) Write down the median and work out the IQR.",nl(),"(b) Class B: median ",m2,",  IQR ",iqr2,".  Compare the two classes.  (4 marks)"));
  sett("AnsA",cat("(a) Median = ",md,",   IQR = ",q3," - ",q1," = ",(q3-q1),nl(),"(b) Class ",iif((md>m2),"A","B")," did better on average - higher median (",iif((md>m2),md,m2)," v ",iif((md>m2),m2,md),")",nl(),"     Class ",iif(((q3-q1)<iqr2),"A","B")," were more consistent - smaller IQR (",iif(((q3-q1)<iqr2),(q3-q1),iqr2)," v ",iif(((q3-q1)<iqr2),iqr2,(q3-q1)),")"));
  mids = array(5,15,25,35,45);
  tot = clng(0);
  fx = clng(0);
  s = "";
  F1: for (i = 1, _eF1 = 5; i<=_eF1; i += 1) {
    f[i] = clng(randi(2,15));
    tot = clng((tot+f[i]));
    fx = clng((fx+(f[i]*mids[(i-1)])));
  }
  sett("QB",cat("(a) Estimate the mean waiting time.",nl(),"(b) Why is it only an estimate?   (4 marks)"));
  F2: for (i = 1, _eF2 = 5; i<=_eF2; i += 1) {
    setcell("tblMean",(i+1),2,cstr(f[i]));
    setcell("AnsTblMean",(i+1),2,cstr(f[i]));
    setcell("AnsTblMean",(i+1),3,cstr(mids[(i-1)]));
    setcell("AnsTblMean",(i+1),4,cstr((f[i]*mids[(i-1)])));
  }
  setcell("AnsTblMean",7,2,cstr(tot));
  setcell("AnsTblMean",7,4,cstr(fx));
  sett("AnsB",cat("Midpoint = halfway through each class",nl(),"f",tx(),"x for each row, then add up",nl(),"Mean = ",chrw(931),"fx",dv(),chrw(931),"f = ",fx,dv(),tot," = ",dpl((fx/tot),1)," minutes",nl(),"(b) We do not know the exact times - we used the midpoints"));
}

function newps2() {
  let a = 0, b = 0, k = 0, c = 0, g = 0, d = 0, e = 0, n0 = 0, num = 0, den = 0, aa = 0, bb = 0, m = 0;
  D1: do {
    a = clng(randi(2,7));
    b = clng(randi(2,9));
    k = clng(randi(2,9));
    c = clng(randi(2,12));
    g = clng(gcd(((a*k)+c),((b*k)+c)));
    d = clng(((((a*k)+c))/g));
    e = clng(((((b*k)+c))/g));
  } while ((((((a==b)||(gcd(a,b)!=1))||(((e*a)-(d*b))==0))||(d>20))||(e>20)));
  sett("QA",cat("In a club, the ratio of boys to girls is ",a," : ",b,".",nl(),c," more boys and ",c," more girls join.  The ratio is now ",d," : ",e,".",nl(),"How many boys and girls were in the club at the start?",nl(),"(4 marks, calculator)"));
  bclr();
  bl(cat("Boys = ",a,"k,  girls = ",b,"k"));
  bl(cat("(",a,"k + ",c,") : (",b,"k + ",c,") = ",d," : ",e));
  bl(cat(e,"(",a,"k + ",c,") = ",d,"(",b,"k + ",c,")    (cross-multiply)"));
  bl(cat((e*a),"k + ",(e*c)," = ",(d*b),"k + ",(d*c)));
  bl(cat("k = ",k));
  bl(cat("Boys = ",(a*k),",   girls = ",(b*k)));
  sett("AnsA",gb);
  D2: do {
    n0 = clng(randi(8,20));
    k = clng(randi(3,(n0-3)));
    num = clng((k*((k-1))));
    den = clng((n0*((n0-1))));
    g = clng(gcd(num,den));
    aa = clng((num/g));
    bb = clng((den/g));
  } while (((aa==1)&&(bb<5)));
  m = clng((n0*((n0-1))));
  sett("QB",cat("There are n sweets in a bag.  ",k," are orange.",nl(),"Two sweets are taken without replacement.  P(both orange) = ",aa,"/",bb,".",nl(),"(a) Show that  n",sq()," - n - ",m," = 0     (b) Find n.",nl(),"(6 marks, non-calculator)"));
  bclr();
  bl(cat("(a) ",k,"/n",tx(),(k-1),"/(n - 1) = ",aa,"/",bb));
  bl(cat("     ",num,"/(n(n - 1)) = ",aa,"/",bb));
  bl(cat("     ",iif((aa==1),"",cstr(aa)),"n(n - 1) = ",(bb*num),iif((aa==1),"",cat(",   n(n - 1) = ",m))));
  bl(cat("     n",sq()," - n - ",m," = 0"));
  bl(cat("(b) (n - ",n0,")(n + ",(n0-1),") = 0"));
  bl(cat("     n = ",n0,"   (n cannot be negative)"));
  sett("AnsB",gb);
}

function newps3() {
  let k = 0, n = 0, ext = 0, d = 0, ns = undefined, l = 0, w = 0, h = 0, bd2 = 0, bd = 0, rod = 0;
  bclr();
  if ((rnd()<0.5)) {
    ns = array(2,3,4,5,8,9);
    k = clng(ns[randi(0,5)]);
    n = clng((2*((k+1))));
    ext = (360/n);
    sett("QA",cat("Each interior angle of a regular polygon is ",k," times",nl(),"the size of each exterior angle.",nl(),"(a) How many sides does it have?   (b) Find the sum of the interior angles.  (5 marks)"));
    bl(cat("(a) Exterior = e,  interior = ",k,"e"));
    bl(cat("     ",(k+1),"e = 180",dg(),",   e = ",nm(ext),dg()));
    bl(cat("     Sides = 360",dv(),nm(ext)," = ",n));
  } else {
    ns = array(5,6,8,9,10,12,15,18,20,24,30,36);
    n = clng(ns[randi(0,11)]);
    ext = (360/n);
    d = clng((180-(2*ext)));
    sett("QA",cat("Each interior angle of a regular polygon is ",d,dg()," more",nl(),"than each exterior angle.",nl(),"(a) How many sides does it have?   (b) Find the sum of the interior angles.  (5 marks)"));
    bl(cat("(a) e + (e + ",d,") = 180,   2e = ",(180-d),",   e = ",nm(ext),dg()));
    bl(cat("     Sides = 360",dv(),nm(ext)," = ",n));
  }
  bl(cat("(b) Sum = (n - 2)",tx(),"180 = ",(n-2),tx(),"180 = ",(((n-2))*180),dg()));
  sett("AnsA",gb);
  l = clng(randi(5,20));
  w = clng(randi(3,15));
  h = clng(randi(3,15));
  bd2 = clng(((l*l)+(w*w)));
  bd = sqr(bd2);
  sett("kL",cat(l," cm"));
  sett("kW",cat(w," cm"));
  sett("kH",cat(h," cm"));
  rod = clng((int(sqr((bd2+(h*h))))+randi(0,1)));
  sett("QB",cat("A box is a cuboid ",l," cm by ",w," cm by ",h," cm.",nl(),"(a) Will a rod of length ",rod," cm fit inside?",nl(),"(b) Find the angle the longest rod makes with the base.  (5 marks)"));
  bclr();
  bl(cat("(a) Base diagonal",sq()," = ",l,sq()," + ",w,sq()," = ",bd2));
  bl(cat("     Longest rod",sq()," = ",bd2," + ",h,sq()," = ",(bd2+(h*h))));
  bl(cat("     Longest rod = ",dpl(sqr((bd2+(h*h))),2)," cm",iif((rod<=sqr((bd2+(h*h)))),cat("  - YES, the ",rod," cm rod fits"),cat("  - NO, the ",rod," cm rod does not fit"))));
  bl(cat("(b) tan ",th()," = ",h,dv(),dpl(bd,3)));
  bl(cat("     ",th()," = ",dpl(atand((h/bd)),1),dg()));
  sett("AnsB",gb);
}

function newps4() {
  let a = 0, b0 = 0, c = 0, area = 0, b = 0, c2 = 0, t = 0, m1 = 0, m2 = 0, mt = 0, ch = 0;
  a = clng(randi(6,15));
  b0 = clng(randi(5,14));
  if ((rnd()<0.7)) {
    c = clng(randi(35,80));
  } else {
    c = clng(randi(100,130));
  }
  area = roundto((((0.5*a)*b0)*sind(c)),1);
  b = ((2*area)/((a*sind(c))));
  c2 = (((a*a)+(b*b))-(((2*a)*b)*cosd(c)));
  sett("QA",cat("In triangle ABC, BC = ",a," cm and angle ACB = ",c,dg(),".",nl(),"The area of the triangle is ",dpl(area,1)," cm",sq(),".",nl(),"(a) Work out AC.   (b) Work out AB.   Give answers to 3 s.f.  (6 marks)"));
  bclr();
  bl(cat("(a) Area = ",half(),"ab sin C"));
  bl(cat("     ",dpl(area,1)," = 0.5",tx(),a,tx(),"AC",tx(),"sin ",c,dg()));
  bl(cat("     AC = ",dpl(area,1),dv(),"(0.5",tx(),a,tx(),"sin ",c,dg(),") = ",sf(b,3)," cm"));
  bl(cat("(b) AB",sq()," = ",a,sq()," + ",dpl(b,3),sq()," - 2",tx(),a,tx(),dpl(b,3),tx(),"cos ",c,dg()," = ",dpl(c2,2)));
  bl(cat("     AB = ",sf(sqr(c2),3)," cm"));
  sett("AnsA",gb);
  t = clng(randi(1,2));
  bclr();
  if ((t==1)) {
    a = clng((5*randi(1,8)));
    b0 = clng((5*randi(1,6)));
    m1 = (1+(a/100));
    m2 = (1-(b0/100));
    mt = (m1*m2);
    sett("QB",cat("The length of a rectangle is increased by ",a,"%.",nl(),"The width is decreased by ",b0,"%.",nl(),"Work out the percentage change in the area.  (3 marks)"));
    bl(cat("Multipliers:  ",nm(m1),"  and  ",nm(m2)));
    bl(cat("Area multiplier = ",nm(m1),tx(),nm(m2)," = ",nm(mt)));
  } else {
    a = clng((5*randi(2,6)));
    m1 = (1+(a/100));
    mt = (m1*m1);
    sett("QB",cat("The radius of a circle is increased by ",a,"%.",nl(),"Work out the percentage increase in the area.",nl(),"(3 marks)"));
    bl(cat("Area = ",pis(),"r",sq(),", so area multiplier = (radius multiplier)",sq()));
    bl(cat("Area multiplier = ",nm(m1),sq()," = ",nm(mt)));
  }
  ch = roundto((((mt-1))*100),4);
  if ((ch>0)) {
    bl(cat(nm(ch),"% increase"));
  } else if ((ch<0)) {
    bl(cat(nm((-ch)),"% decrease"));
  } else {
    bl("No change");
  }
  sett("AnsB",gb);
}

function newps5() {
  let r = 0, h = 0, lpm = 0, fi = 0, fractxt = "", fracleft = 0, v = 0, litres = 0, need = 0, mins = 0, wm = 0, ws = 0, p = 0, rr = 0, n0 = 0, t = 0, y = 0, mult = 0, rates = undefined, lo = 0, hi = 0, _sc0 = undefined, _ef2 = undefined;
  r = clng((5*randi(4,10)));
  h = clng((10*randi(5,12)));
  fi = clng(randi(0,3));
  _sc0 = fi;
  if (false) {
  } else if ((_sc0==0)) {
    fractxt = "empty";
    fracleft = 1;
  } else if ((_sc0==1)) {
    fractxt = "1/4 full";
    fracleft = 0.75;
  } else if ((_sc0==2)) {
    fractxt = "1/3 full";
    fracleft = (2/3);
  } else {
    fractxt = "1/2 full";
    fracleft = 0.5;
  }
  v = (((pival()*r)*r)*h);
  litres = (v/1000);
  need = (litres*fracleft);
  lpm = clng(int(((need/randi(12,45))+0.5)));
  if ((lpm<2)) {
    lpm = clng(2);
  }
  mins = (need/lpm);
  wm = clng(int(mins));
  ws = clng(roundto((((mins-wm))*60),0));
  if ((ws==60)) {
    wm = clng((wm+1));
    ws = clng(0);
  }
  sett("tkR",cat(r," cm"));
  sett("tkH",cat(h," cm"));
  sett("QA",cat("A cylindrical tank has radius ",r," cm and height ",h," cm.",nl(),"It is ",fractxt,".  Water flows in at ",lpm," litres per minute.",nl(),"How long to fill it?  Give minutes and seconds.  (5 marks)    1 litre = 1000 cm",cu()));
  bclr();
  bl(cat("Volume = ",pis(),tx(),r,sq(),tx(),h," = ",dpl(v,1)," cm",cu()," = ",dpl(litres,3)," litres"));
  if ((fi>0)) {
    bl(cat("Still to fill = ",iif((fi==1),"3/4",iif((fi==2),"2/3","1/2")),tx(),dpl(litres,3)," = ",dpl(need,3)," litres"));
  }
  bl(cat("Time = ",dpl(need,3),dv(),lpm," = ",dpl(mins,4)," minutes"));
  bl(cat(dpl((mins-wm),4),tx(),"60 = ",ws," seconds"));
  bl(cat("Time = ",wm," minutes ",ws," seconds"));
  sett("AnsA",gb);
  rates = array(2,2.5,3,3.5,4,4.5,5,6);
  D1: do {
    p = clng((500*randi(4,18)));
    rr = rates[randi(0,7)];
    mult = (1+(rr/100));
    n0 = clng(randi(4,9));
    lo = (p*Math.pow(mult,((n0-1))));
    hi = (p*Math.pow(mult,n0));
    t = clng((100*int((hi/100))));
  } while (((t<=lo)||(t>=hi)));
  sett("QB",cat("Ali invests ",gbp(),p," at ",nm(rr),"% compound interest per year.",nl(),"After how many whole years will it first be worth more than ",gbp(),t,"?",nl(),"(3 marks)"));
  bclr();
  bl(cat("Multiplier = ",nm(mult),".   Value after n years = ",p,tx(),nm(mult),"^{n}"));
  F2: for (y = (n0-1), _eF2 = n0; y<=_eF2; y += 1) {
    bl(cat("Year ",y,":  ",p,tx(),nm(mult),"^{",y,"} = ",money((p*Math.pow(mult,y))),iif(((p*Math.pow(mult,y))>t),cat("  > ",gbp(),t),"  (not yet)")));
  }
  bl(cat("Answer: ",n0," years"));
  sett("AnsB",gb);
}

function newps6() {
  let d = 0, t = 0, dl = 0, du = 0, tl = 0, tu = 0, su = 0, sl = 0, s = 0, ans = "", k = 0, n = 0, st = 0, mn = 0, ds = 0, _ef1 = undefined;
  d = clng(randi(100,400));
  t = (randi(100,400)/10);
  dl = (d-0.5);
  du = (d+0.5);
  tl = (t-0.05);
  tu = (t+0.05);
  su = (du/tl);
  sl = (dl/tu);
  ans = "";
  F1: for (s = 4, _eF1 = 1; s>=_eF1; s += (-1)) {
    if ((sf(su,s)==sf(sl,s))) {
      ans = sf(su,s);
      break F1;
    }
  }
  sett("QA",cat("A runner runs ",d," m (nearest metre) in ",format(t,"0.0")," s (1 d.p.).",nl(),"(a) Find the upper and lower bounds of the speed to 4 d.p.",nl(),"(b) Give the speed to a suitable accuracy.  Explain.  (5 marks)"));
  bclr();
  bl(cat("Distance ",nm(dl)," to ",nm(du),",   time ",format(tl,"0.00")," to ",format(tu,"0.00")));
  bl(cat("(a) UB = ",nm(du),dv(),format(tl,"0.00")," = ",dpl(su,4)," m/s"));
  bl(cat("     LB = ",nm(dl),dv(),format(tu,"0.00")," = ",dpl(sl,4)," m/s"));
  if ((ans=="")) {
    bl("(b) The bounds do not agree even to 1 s.f.");
  } else {
    bl(cat("(b) Both round to ",ans," m/s (",s," s.f.), so speed = ",ans," m/s"));
  }
  sett("AnsA",gb);
  k = clng(randi(3,5));
  n = clng(randi(6,25));
  st = clng(randi(3,6));
  mn = clng(randi(4,8));
  ds = clng(randi(3,6));
  sett("QB",cat("(a) A PIN has ",k," digits (0-9), repeats allowed. How many PINs?",nl(),"(b) ",n," people each shake hands once with everyone else. How many handshakes?",nl(),"(c) A menu has ",st," starters, ",mn," mains, ",ds," desserts. How many 3-course meals?  (5 marks)"));
  bclr();
  bl(cat("(a) 10 choices for each digit:  10^{",k,"} = ",format(Math.pow(10,k),"#,##0")));
  bl(cat("(b) ",n,tx(),(n-1)," = ",(n*((n-1))),",  each counted twice:  ",((n*((n-1)))/2)));
  bl(cat("(c) ",st,tx(),mn,tx(),ds," = ",((st*mn)*ds)));
  sett("AnsB",gb);
}

function newps7() {
  let a = 0, b = 0, tin = 0, cost = 0, need = 0, blue = 0, white = 0, tb = 0, tw = 0, x = 0, p = 0, q = 0, r = 0, s = 0, t = 0;
  D1: do {
    a = clng(randi(1,4));
    b = clng(randi(2,7));
    need = clng((5*randi(4,16)));
    tin = clng(randi(2,5));
  } while (((gcd(a,b)!=1)||(vmod(need,((a+b)))!=0)));
  cost = (randi(899,2499)/100);
  blue = ((need*a)/((a+b)));
  white = ((need*b)/((a+b)));
  tb = clng((-int(((-blue)/tin))));
  tw = clng((-int(((-white)/tin))));
  sett("QA",cat("Paint is mixed: blue and white in the ratio ",a," : ",b,".",nl(),"Ella needs ",need," litres of the mixed paint.  Paint comes in ",tin," litre tins",nl(),"costing ",money(cost)," each (either colour).  How much will the tins cost?  (4 marks)"));
  bclr();
  bl(cat("Total parts = ",(a+b),",   1 part = ",need,dv(),(a+b)," = ",nm((need/((a+b))))," litres"));
  bl(cat("Blue = ",nm(blue)," litres",arw(),tb," tins     White = ",nm(white)," litres",arw(),tw," tins"));
  bl("(round UP - you cannot buy part of a tin)");
  bl(cat("Cost = ",(tb+tw),tx(),money(cost)," = ",money((((tb+tw))*cost))));
  sett("AnsA",gb);
  D2: do {
    x = clng(randi(3,9));
    p = clng(randi(2,4));
    q = clng(randi(1,5));
    r = clng(randi(1,3));
    s = clng(randi(1,6));
    t = clng((((2*(((p*x)-q)))-(((r*x)+s)))-x));
  } while (((((t<1)||(t>12))||(r>=(((2*p)-1)-0)))||(((((2*p)-r)-1))==0)));
  sett("QB",cat("A square has side (",lin(p,(-q)),") cm.",nl(),"A rectangle is (",lin(r,s),") cm by (x + ",t,") cm.",nl(),"They have the same perimeter.  Which has the bigger area, and by how much?  (5 marks)"));
  bclr();
  bl(cat("Square:  4(",lin(p,(-q)),") = ",lin((4*p),((-4)*q))));
  bl(cat("Rectangle:  2(",lin(r,s)," + x + ",t,") = ",lin(((2*r)+2),((2*s)+(2*t)))));
  bl(cat(lin((4*p),((-4)*q))," = ",lin(((2*r)+2),((2*s)+(2*t))),arw(),(((4*p)-(2*r))-2),"x = ",(((2*s)+(2*t))+(4*q)),arw(),"x = ",x));
  bl(cat("Square = ",((p*x)-q),sq()," = ",Math.pow((((p*x)-q)),2)," cm",sq(),"     Rectangle = ",((r*x)+s),tx(),(x+t)," = ",((((r*x)+s))*((x+t)))," cm",sq()));
  if ((Math.pow((((p*x)-q)),2)>((((r*x)+s))*((x+t))))) {
    bl(cat("Square is bigger by ",(Math.pow((((p*x)-q)),2)-((((r*x)+s))*((x+t))))," cm",sq()));
  } else if ((Math.pow((((p*x)-q)),2)<((((r*x)+s))*((x+t))))) {
    bl(cat("Rectangle is bigger by ",(((((r*x)+s))*((x+t)))-Math.pow((((p*x)-q)),2))," cm",sq()));
  } else {
    bl("The areas are equal");
  }
  sett("AnsB",gb);
}

function newh1() {
  let a = 0, b = 0, k = 0, p = 0, q = 0, c1 = 0, d = 0, s = 0, e = 0;
  D1: do {
    p = clng(randi(2,5));
    q = clng(randi((-7),7));
    k = clng(randi(2,7));
  } while (((((q==0)||(gcd(p,q)!=1))||(q==(p*k)))||(q==((-p)*k))));
  sett("QA",cat("Simplify fully",nl(),"(",poly(array(p,(q+(p*k)),(q*k))),") / (x",sq()," - ",(k*k),")",nl(),"(3 marks)"));
  bclr();
  bl("WAY IN:  factorise the top AND the bottom, then cancel.");
  bl(cat("[M1] Bottom:  x",sq()," - ",(k*k)," = (x + ",k,")(x - ",k,")   (difference of two squares)"));
  bl(cat("[M1] Top:  (x + ",k,")(",lin(p,q),")"));
  bl(cat("[A1] Cancel (x + ",k,"):   (",lin(p,q),") / (x - ",k,")"));
  bl("Even just factorising the bottom gets you a mark!");
  sett("AnsA",gb);
  D2: do {
    a = clng(randi(1,6));
    b = clng(randi(1,6));
    p = clng(randi(2,6));
    q = clng(randi(2,6));
    c1 = clng((((a+b)-p)-q));
    e = clng((((a*b)-(p*b))-(q*a)));
    d = clng(((c1*c1)-(4*e)));
  } while ((((a==b)||(d<=0))||issquare(d)));
  sett("QB",cat("Solve",nl(),p,"/(x + ",a,") + ",q,"/(x + ",b,") = 1",nl(),"Give your answers to 2 decimal places.  (5 marks)"));
  bclr();
  bl(cat("WAY IN:  multiply EVERY term by (x + ",a,")(x + ",b,")."));
  bl(cat("[M1] ",p,"(x + ",b,") + ",q,"(x + ",a,") = (x + ",a,")(x + ",b,")"));
  bl(cat("[M1] ",lin((p+q),((p*b)+(q*a)))," = ",poly(array(1,(a+b),(a*b)))));
  bl(cat("[A1] ",poly(array(1,c1,e))," = 0"));
  bl(cat("[M1] x = (",(-c1)," ",pm()," ",rt(),d,")",dv(),"2"));
  bl(cat("[A1] x = ",dpl(((((-c1)+sqr(d)))/2),2),"  or  x = ",dpl(((((-c1)-sqr(d)))/2),2)));
  sett("AnsB",gb);
}

function newh2() {
  let m = 0, n = 0, a = 0, bc = 0, x = 0;
  D1: do {
    m = clng(randi(1,4));
    n = clng(randi(1,4));
  } while ((gcd(m,n)!=1));
  sett("hRat",cat("OP : PA = ",m," : ",n,"      AQ : QB = ",n," : ",m));
  sett("QA",cat("OA = a,  OB = b.   P is on OA with OP : PA = ",m," : ",n,".",nl(),"Q is on AB with AQ : QB = ",n," : ",m,".",nl(),"Prove that PQ is parallel to OB.  (4 marks)"));
  bclr();
  bl("WAY IN:  write down AB first - that is usually the first mark.");
  bl("[M1] AB = -a + b");
  bl(cat("[M1] PA = ",frb(n,(m+n)),"a,    AQ = ",frb(n,(m+n)),"(-a + b)"));
  bl(cat("[M1] PQ = PA + AQ = ",frb(n,(m+n)),"a - ",frb(n,(m+n)),"a + ",frb(n,(m+n)),"b"));
  bl(cat("[A1] PQ = ",frb(n,(m+n)),"b, a multiple of b, so PQ is parallel to OB"));
  sett("AnsA",gb);
  D2: do {
    a = clng(randi(1,9));
    bc = clng(randi(10,98));
  } while (((vmod(bc,11)==0)||(a==vmod(bc,10))));
  x = clng(((((100*a)+bc))-a));
  sett("QB",cat("Prove that the recurring decimal",nl(),"0.",a,bc,bc,bc,"...   (",bc," recurring)",nl(),"= ",frac(x,990),"     (3 marks)"));
  bclr();
  bl("WAY IN:  let x = the decimal, then multiply by 10 and by 1000.");
  bl(cat("[M1] x = 0.",a,bc,bc,"...      10x = ",a,".",bc,bc,"...      1000x = ",a,bc,".",bc,bc,"..."));
  bl(cat("[M1] 1000x - 10x:   990x = ",((100*a)+bc)," - ",a," = ",x));
  bl(cat("[A1] x = ",x,"/990 = ",frac(x,990)));
  sett("AnsB",gb);
}

function newh3() {
  let pts = undefined, i = 0, a = 0, b = 0, rr = 0, p = 0, c = 0, d = 0, nn = 0, dd = 0, k = 0, m = 0;
  pts = array(3,4,4,3,1,2,2,1,2,3,3,2,1,3,3,1,5,12,12,5);
  i = clng(randi(0,9));
  a = clng(pts[(2*i)]);
  b = clng(pts[((2*i)+1)]);
  rr = clng(((a*a)+(b*b)));
  sett("QA",cat("P(",a,", ",b,") lies on the circle  x",sq()," + y",sq()," = ",rr,".",nl(),"The tangent at P meets the axes at A and B.",nl(),"Work out the area of triangle OAB.  (5 marks)"));
  bclr();
  bl("WAY IN:  gradient of the radius OP - that is a mark on its own.");
  bl(cat("[M1] Gradient OP = ",b,"/",a,fraceq(b,a)));
  bl(cat("[M1] Tangent gradient = ",frac((-a),b),"   (perpendicular: negative reciprocal)"));
  bl(cat("[M1] y - ",b," = ",frb((-a),b),"(x - ",a,")",arw(),term(a,1,"x",true),term(b,1,"y",false)," = ",rr));
  bl(cat("[M1] Meets axes at (",frac(rr,a),", 0) and (0, ",frac(rr,b),")"));
  bl(cat("[A1] Area = ",half(),tx(),frac(rr,a),tx(),frac(rr,b)," = ",frac((rr*rr),((2*a)*b))));
  sett("AnsA",gb);
  D1: do {
    p = clng(randi(2,7));
    c = clng(randi(1,6));
    d = clng(randi(2,6));
  } while ((((p==4)||((d*d)==p))||(((d*d)-p)==0)));
  nn = clng(((c*d)+p));
  k = clng((c+d));
  dd = clng(((d*d)-p));
  sett("QB",cat("Show that",nl(),"(",c," + ",rt(),p,") / (",d," - ",rt(),p,")",nl(),"can be written as  (a + b",rt(),p,") / c  where a, b and c are integers.  (3 marks)"));
  bclr();
  bl(cat("WAY IN:  multiply top and bottom by the bottom with the sign changed:  (",d," + ",rt(),p,")"));
  bl(cat("[M1] Top:  (",c," + ",rt(),p,")(",d," + ",rt(),p,") = ",(c*d)," + ",c,rt(),p," + ",d,rt(),p," + ",p));
  bl(cat("[M1] Bottom:  (",d," - ",rt(),p,")(",d," + ",rt(),p,") = ",(d*d)," - ",p," = ",dd));
  bl(cat("[A1] = (",nn," + ",k,rt(),p,") / ",dd));
  sett("AnsB",gb);
}

function newh4() {
  let n0 = 0, k = 0, num = 0, den = 0, g = 0, aa = 0, bb = 0, m = 0, a = 0, b = 0, qa = 0, qb = 0, qc = 0, d = 0;
  D1: do {
    n0 = clng(randi(7,18));
    k = clng(randi(3,(n0-2)));
    num = clng((((n0-k))*(((n0-k)-1))));
    den = clng((n0*((n0-1))));
    g = clng(gcd(num,den));
    aa = clng((num/g));
    bb = clng((den/g));
  } while (((aa==1)&&(bb<5)));
  sett("QA",cat("A bag has ",k," green counters and n blue counters.",nl(),"Two are taken without replacement.  P(both blue) = ",aa,"/",bb,".",nl(),"Work out the value of n.  (5 marks)"));
  m = clng(0);
  bclr();
  bl("WAY IN:  write the probability with n in it - draw a tree if it helps.");
  bl(cat("[M1] Total = n + ",k,".   P(BB) = n/(n + ",k,")",tx(),"(n - 1)/(n + ",(k-1),")"));
  bl(cat("[M1] ",bb,"n(n - 1) = ",aa,"(n + ",k,")(n + ",(k-1),")"));
  bl(cat("[M1] ",poly(array((bb-aa),((-bb)-(aa*(((2*k)-1)))),(((-aa)*k)*((k-1)))),"n")," = 0"));
  bl(cat("[A1] Solve (formula or factorise):  n = ",(n0-k)));
  sett("AnsA",gb);
  D2: do {
    a = clng(randi(2,4));
    b = clng(randi((-4),4));
    qa = clng(((a*a)-a));
    qb = clng(((2*a)*b));
    qc = clng(((b*b)-b));
    d = clng(((qb*qb)-((4*qa)*qc)));
  } while ((((b==0)||(b==1))||(d<0)));
  sett("QB",cat("f(x) = ",lin(a,b),"        g(x) = x",sq(),nl(),"Solve  fg(x) = gf(x).     (4 marks)"));
  bclr();
  bl("WAY IN:  write out fg(x) and gf(x) separately first - each one is a mark.");
  bl(cat("[M1] fg(x) = f(x",sq(),") = ",a,"x",sq(),sgnn(b)));
  bl(cat("[M1] gf(x) = (",lin(a,b),")",sq()," = ",poly(array((a*a),((2*a)*b),(b*b)))));
  bl(cat("[M1] ",poly(array(qa,qb,qc))," = 0"));
  if (issquare(d)) {
    bl(cat("[A1] x = ",nm(roundto(((((-qb)+sqr(d)))/((2*qa))),4)),"   or   x = ",nm(roundto(((((-qb)-sqr(d)))/((2*qa))),4))));
  } else {
    bl(cat("[A1] x = ",dpl(((((-qb)+sqr(d)))/((2*qa))),2),"   or   x = ",dpl(((((-qb)-sqr(d)))/((2*qa))),2),"   (2 d.p.)"));
  }
  sett("AnsB",gb);
}

function newct1() {
  let opt = 0, x = 0, y = 0, t = 0, rs = "", _sc0 = undefined;
  rs = "Give a reason for each stage of your working.";
  opt = clng(randi(1,3));
  showgrp("A",opt);
  _sc0 = opt;
  if (false) {
  } else if ((_sc0==1)) {
    x = clng((2*randi(12,38)));
    sett("gA1_x",cat(x,dg()));
    sett("QA",cat("A, B and C are points on the circle, centre O.",nl(),"Angle ACB = ",x,dg(),nl(),"Work out the size of angle OAB.",nl(),rs));
    sett("AnsA",cat("Angle AOB = 2",tx(),x," = ",(2*x),dg(),nl(),"   (angle at the centre is twice the angle at the circumference)",nl(),"OA = OB (radii), so triangle OAB is isosceles",nl(),"Angle OAB = (180 - ",(2*x),")",dv(),"2 = ",(((180-(2*x)))/2),dg(),nl(),"   (angles in a triangle add up to 180",dg(),")"));
  } else if ((_sc0==2)) {
    x = clng(randi(22,68));
    sett("gA2_x",cat(x,dg()));
    sett("QA",cat("A, B, C and D are points on the circle. AB is a diameter.",nl(),"Angle CAB = ",x,dg(),nl(),"Work out the size of angle ADC.",nl(),rs));
    sett("AnsA",cat("Angle ACB = 90",dg(),"   (angle in a semicircle)",nl(),"Angle ABC = 180 - 90 - ",x," = ",(90-x),dg(),nl(),"   (angles in a triangle add up to 180",dg(),")",nl(),"Angle ADC = angle ABC = ",(90-x),dg(),nl(),"   (angles in the same segment are equal)"));
  } else if ((_sc0==3)) {
    x = clng(randi(95,128));
    y = clng(randi(62,88));
    sett("gA3_x",cat(x,dg()));
    sett("gA3_y",cat(y,dg()));
    sett("QA",cat("A, B, C and D are points on the circle. ADE is a straight line.",nl(),"Angle ABC = ",x,dg(),",  angle BAD = ",y,dg(),nl(),"(a) Work out angle CDE.   (b) Work out angle BCD.",nl(),rs));
    sett("AnsA",cat("(a) Angle ADC = 180 - ",x," = ",(180-x),dg(),nl(),"      (opposite angles in a cyclic quadrilateral add up to 180",dg(),")",nl(),"     Angle CDE = 180 - ",(180-x)," = ",x,dg(),"   (angles on a straight line)",nl(),"(b) Angle BCD = 180 - ",y," = ",(180-y),dg(),nl(),"      (opposite angles in a cyclic quadrilateral add up to 180",dg(),")"));
  }
  opt = clng(randi(1,3));
  showgrp("B",opt);
  _sc0 = opt;
  if (false) {
  } else if ((_sc0==1)) {
    t = clng((2*randi(14,40)));
    sett("gB1_t",cat(t,dg()));
    sett("QB",cat("TA and TB are tangents to the circle, centre O.",nl(),"C is a point on the circle.  Angle ATB = ",t,dg(),nl(),"Work out the size of angle ACB.",nl(),rs));
    sett("AnsB",cat("Angle OAT = angle OBT = 90",dg(),nl(),"   (a tangent meets a radius at 90",dg(),")",nl(),"Angle AOB = 360 - 90 - 90 - ",t," = ",(180-t),dg(),nl(),"   (angles in a quadrilateral add up to 360",dg(),")",nl(),"Angle ACB = ",(180-t),dv(),"2 = ",(((180-t))/2),dg(),nl(),"   (angle at the centre is twice the angle at the circumference)"));
  } else if ((_sc0==2)) {
    x = clng(randi(38,72));
    y = clng(randi(36,70));
    sett("gB2_x",cat(x,dg()));
    sett("gB2_y",cat(y,dg()));
    sett("QB",cat("A, B and C are points on the circle.",nl(),"SAT is a tangent to the circle at A.",nl(),"Angle TAB = ",x,dg(),",  angle BAC = ",y,dg(),nl(),"Work out the size of angle ABC.",nl(),rs));
    sett("AnsB",cat("Angle ACB = angle TAB = ",x,dg(),nl(),"   (alternate segment theorem)",nl(),"Angle ABC = 180 - ",x," - ",y," = ",((180-x)-y),dg(),nl(),"   (angles in a triangle add up to 180",dg(),")"));
  } else if ((_sc0==3)) {
    x = clng(randi(24,56));
    sett("gB3_x",cat(x,dg()));
    sett("QB",cat("AB is a diameter of the circle. TB is a tangent at B.",nl(),"ACT is a straight line.  Angle BAC = ",x,dg(),nl(),"(a) Work out angle ATB.   (b) Work out angle CBT.",nl(),rs));
    sett("AnsB",cat("(a) Angle ABT = 90",dg(),"   (tangent meets the radius at 90",dg(),")",nl(),"     Angle ATB = 180 - 90 - ",x," = ",(90-x),dg(),"   (angles in a triangle)",nl(),"(b) Angle ACB = 90",dg()," (angle in a semicircle), so angle BCT = 90",dg(),nl(),"     Angle CBT = 180 - 90 - ",(90-x)," = ",x,dg(),"   (angles in a triangle)"));
  }
}

function newtrig1() {
  let c = 0, ang = 0, s1 = 0, s2 = 0, ans = 0, m = 0, n = 0, a2 = 0, qr = 0, cosv = 0, _sc0 = undefined;
  c = clng(randi(1,6));
  sett("tAB","");
  sett("tBC","");
  sett("tAC","");
  sett("tA","");
  ang = clng(randi(22,68));
  _sc0 = c;
  if (false) {
  } else if ((_sc0==1)) {
    s1 = clng(randi(60,199));
    ans = ((s1/10)*sind(ang));
    sett("tAC",cat(tenths(s1)," cm"));
    sett("tBC","x");
    sett("tA",cat(ang,dg()));
    sett("AnsT1",cat("Hypotenuse = ",tenths(s1),",  opposite = x",arw(),"use SOH",nl(),"sin ",ang,dg()," = x / ",tenths(s1),nl(),"x = ",tenths(s1),tx(),"sin ",ang,dg(),nl(),"x = ",dpl(ans,1)," cm"));
  } else if ((_sc0==2)) {
    s1 = clng(randi(50,160));
    ans = ((s1/10)*tand(ang));
    sett("tAB",cat(tenths(s1)," cm"));
    sett("tBC","x");
    sett("tA",cat(ang,dg()));
    sett("AnsT1",cat("Adjacent = ",tenths(s1),",  opposite = x",arw(),"use TOA",nl(),"tan ",ang,dg()," = x / ",tenths(s1),nl(),"x = ",tenths(s1),tx(),"tan ",ang,dg(),nl(),"x = ",dpl(ans,1)," cm"));
  } else if ((_sc0==3)) {
    s1 = clng(randi(40,150));
    ans = ((s1/10)/sind(ang));
    sett("tBC",cat(tenths(s1)," cm"));
    sett("tAC","x");
    sett("tA",cat(ang,dg()));
    sett("AnsT1",cat("Opposite = ",tenths(s1),",  hypotenuse = x",arw(),"use SOH",nl(),"sin ",ang,dg()," = ",tenths(s1)," / x",nl(),"x = ",tenths(s1),dv(),"sin ",ang,dg(),nl(),"x = ",dpl(ans,1)," cm"));
  } else if ((_sc0==4)) {
    s1 = clng(randi(60,199));
    ans = ((s1/10)*cosd(ang));
    sett("tAC",cat(tenths(s1)," cm"));
    sett("tAB","x");
    sett("tA",cat(ang,dg()));
    sett("AnsT1",cat("Hypotenuse = ",tenths(s1),",  adjacent = x",arw(),"use CAH",nl(),"cos ",ang,dg()," = x / ",tenths(s1),nl(),"x = ",tenths(s1),tx(),"cos ",ang,dg(),nl(),"x = ",dpl(ans,1)," cm"));
  } else if ((_sc0==5)) {
    D1: do {
      s1 = clng(randi(40,150));
      s2 = clng(randi(60,199));
    } while ((s1>=(s2-10)));
    ans = acosd((s1/s2));
    sett("tAB",cat(tenths(s1)," cm"));
    sett("tAC",cat(tenths(s2)," cm"));
    sett("tA",th());
    sett("AnsT1",cat("Adjacent = ",tenths(s1),",  hypotenuse = ",tenths(s2),arw(),"use CAH",nl(),"cos ",th()," = ",tenths(s1)," / ",tenths(s2),nl(),th()," = cos^{-1}(",tenths(s1)," / ",tenths(s2),")",nl(),th()," = ",dpl(ans,1),dg()));
  } else {
    s1 = clng(randi(40,150));
    s2 = clng(randi(40,150));
    ans = atand((s1/s2));
    sett("tBC",cat(tenths(s1)," cm"));
    sett("tAB",cat(tenths(s2)," cm"));
    sett("tA",th());
    sett("AnsT1",cat("Opposite = ",tenths(s1),",  adjacent = ",tenths(s2),arw(),"use TOA",nl(),"tan ",th()," = ",tenths(s1)," / ",tenths(s2),nl(),th()," = tan^{-1}(",tenths(s1)," / ",tenths(s2),")",nl(),th()," = ",dpl(ans,1),dg()));
  }
  if ((c>=5)) {
    sett("QT1",cat("ABC is a right-angled triangle.",nl(),"Work out the size of angle ",th(),".",nl(),"Give your answer to 1 d.p.   (2 marks)"));
  } else {
    sett("QT1",cat("ABC is a right-angled triangle.",nl(),"Work out the length x.",nl(),"Give your answer to 1 d.p.   (2 marks)"));
  }
  sett("tPQ","");
  sett("tQR","");
  sett("tPR","");
  sett("tP","");
  sett("tQ","");
  sett("tR","");
  c = clng(randi(1,4));
  m = clng(randi(5,15));
  n = clng(randi(5,15));
  ang = clng(randi(35,115));
  _sc0 = c;
  if (false) {
  } else if ((_sc0==1)) {
    qr = sqr((((m*m)+(n*n))-(((2*m)*n)*cosd(ang))));
    sett("tPQ",cat(m," cm"));
    sett("tPR",cat(n," cm"));
    sett("tP",cat(ang,dg()));
    sett("tQR","x");
    sett("QT2",cat("Work out the length x.",nl(),"Give your answer to 3 s.f.   (3 marks)"));
    sett("AnsT2",cat("Two sides and the angle between them",arw(),"cosine rule",nl(),"x",sq()," = ",m,sq()," + ",n,sq()," - 2",tx(),m,tx(),n,tx(),"cos ",ang,dg(),nl(),"x",sq()," = ",dpl((qr*qr),2),nl(),"x = ",sf(qr,3)," cm"));
  } else if ((_sc0==2)) {
    qr = roundto(sqr((((m*m)+(n*n))-(((2*m)*n)*cosd(ang)))),1);
    cosv = (((((m*m)+(n*n))-(qr*qr)))/(((2*m)*n)));
    sett("tPQ",cat(m," cm"));
    sett("tPR",cat(n," cm"));
    sett("tQR",cat(nm(qr)," cm"));
    sett("tP",th());
    sett("QT2",cat("Work out the size of angle ",th(),".",nl(),"Give your answer to 1 d.p.   (3 marks)"));
    sett("AnsT2",cat("Three sides, want an angle",arw(),"cosine rule",nl(),"cos ",th()," = (",m,sq()," + ",n,sq()," - ",nm(qr),sq(),") / (2",tx(),m,tx(),n,")",nl(),"cos ",th()," = ",dpl(cosv,4),nl(),th()," = ",dpl(acosd(cosv),1),dg()));
  } else if ((_sc0==3)) {
    D2: do {
      ang = clng(randi(35,80));
      a2 = clng(randi(35,80));
    } while ((((ang+a2)>150)||(abs((ang-a2))<6)));
    qr = (randi(60,150)/10);
    sett("tQR",cat(nm(qr)," cm"));
    sett("tP",cat(ang,dg()));
    sett("tQ",cat(a2,dg()));
    sett("tPR","x");
    sett("QT2",cat("Work out the length x.",nl(),"Give your answer to 3 s.f.   (3 marks)"));
    sett("AnsT2",cat("Pairs of opposite sides and angles",arw(),"sine rule",nl(),"x / sin ",a2,dg()," = ",nm(qr)," / sin ",ang,dg(),nl(),"x = ",nm(qr),tx(),"sin ",a2,dg(),dv(),"sin ",ang,dg(),nl(),"x = ",sf(((qr*sind(a2))/sind(ang)),3)," cm"));
  } else {
    sett("tPQ",cat(m," cm"));
    sett("tPR",cat(n," cm"));
    sett("tP",cat(ang,dg()));
    sett("QT2",cat("Work out the area of triangle PQR.",nl(),"Give your answer to 3 s.f.   (2 marks)"));
    sett("AnsT2",cat("Area = ",half(),"ab sin C",nl(),"Area = ",half(),tx(),m,tx(),n,tx(),"sin ",ang,dg(),nl(),"Area = ",sf((((0.5*m)*n)*sind(ang)),3)," cm",sq()));
  }
}

function newps1() {
  let fr = undefined, i = 0, tn = 0, td = 0, h = 0, r0 = 0, hs = 0, rr = 0, bigv = 0, smallv = 0, vf = 0, p = 0, q = 0, rq = 0, x0 = 0, a = 0, bc = 0, cc = 0, s = 0;
  fr = array(1,2,1,3,2,3,1,4,3,4,2,5);
  i = clng(randi(0,5));
  tn = clng(fr[(2*i)]);
  td = clng(fr[((2*i)+1)]);
  h = clng((td*randi(3,8)));
  r0 = clng((td*randi(1,4)));
  hs = clng(((h*tn)/td));
  rr = clng(((r0*tn)/td));
  bigv = clng(((r0*r0)*h));
  smallv = clng(((rr*rr)*hs));
  vf = ((((bigv-smallv))*pival())/3);
  sett("pR",cat(r0," cm"));
  sett("pH",cat(h," cm"));
  sett("pHs",cat(hs," cm"));
  sett("QA",cat("A solid cone has base radius ",r0," cm and height ",h," cm.",nl(),"A cone of height ",hs," cm is cut off the top, parallel to the base, leaving a frustum.",nl(),"(a) Work out the radius of the top of the frustum.",nl(),"(b) Work out the volume of the frustum to 3 s.f.     (5 marks)"));
  sett("AnsA",cat("(a) Small cone is similar to the large cone.",nl(),"     Scale factor = ",hs,dv(),h," = ",frac(hs,h),nl(),"     Top radius = ",r0,tx(),frac(hs,h)," = ",rr," cm",nl(),"(b) Large cone = 1/3",tx(),pis(),tx(),r0,sq(),tx(),h," = ",fpi(bigv,3),nl(),"     Small cone = 1/3",tx(),pis(),tx(),rr,sq(),tx(),hs," = ",fpi(smallv,3),nl(),"     Frustum = ",fpi((bigv-smallv),3)," = ",sf(vf,3)," cm",cu()));
  D1: do {
    q = clng(randi(1,3));
    p = clng(randi(1,6));
    rq = clng(randi(1,6));
    x0 = clng(randi(2,9));
    s = clng((((q*x0)-rq)+(p*q)));
  } while (((((((q*x0)-rq)<2)||(s<=0))||(gcd(q,rq)!=1))||(((p*q)-rq)==0)));
  a = clng((((x0+p))*(((q*x0)-rq))));
  bc = clng(((p*q)-rq));
  cc = clng((-(((p*rq)+a))));
  sett("pLen",cat("(",term(q,1,"x",true)," - ",rq,") cm"));
  sett("pWid",cat("(x + ",p,") cm"));
  sett("pArea",cat("Area = ",a," cm",sq()));
  sett("QB",cat("The diagram shows a rectangle.  Its area is ",a," cm",sq(),".",nl(),"(a) Show that  ",poly(array(q,bc,cc))," = 0",nl(),"(b) Work out the perimeter of the rectangle.     (6 marks)"));
  sett("AnsB",cat("(a) (",term(q,1,"x",true)," - ",rq,")(x + ",p,") = ",a,nl(),"     ",term(q,2,"x",true),term((p*q),1,"x",false),term((-rq),1,"x",false)," - ",(p*rq)," = ",a,nl(),"     ",poly(array(q,bc,cc))," = 0",nl(),"(b) (x - ",x0,")(",term(q,1,"x",true)," + ",s,") = 0,   x = ",x0,nl(),"     (x = ",frac((-s),q)," gives negative lengths)",nl(),"     Length = ",((q*x0)-rq)," cm,  width = ",(x0+p)," cm",nl(),"     Perimeter = 2(",((q*x0)-rq)," + ",(x0+p),") = ",(2*(((((q*x0)-rq)+x0)+p)))," cm"));
}

const PG={ALG1:newalg1,N1:newn1,N2:newn2,N3:newn3,N4:newn4,N5:newn5,N6:newn6,A2:newa2,A3:newa3,A4:newa4,A5:newa5,A6:newa6,A7:newa7,CT1:newct1,CT2:newct2,CT3:newct3,TRIG1:newtrig1,TRIG2:newtrig2,G1:newg1,G2:newg2,G3:newg3,G4:newg4,G5:newg5,S1:news1,S2:news2,S3:news3,S4:news4,PS1:newps1,PS2:newps2,PS3:newps3,PS4:newps4,PS5:newps5,PS6:newps6,PS7:newps7,H1:newh1,H2:newh2,H3:newh3,H4:newh4};
const tidy=s=>s.replace(/ = (-?\d+\/\d+) = \1(?![\d\/.])/g,' = $1');
return {names:Object.keys(PG),gen(n){OUT={};GRP={};POS={};CELL={};VIS={};gmap='';PG[n]();const t={};for(const k in OUT)t[k]=tidy(OUT[k]);return{text:t,grp:{...GRP},pos:{...POS},cell:{...CELL}}}};
})();
const Y11BP={"crop":[76,40,784,468],"pages":{"N1":{"slide":3,"name":"Indices & Surds","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the value of"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(25/9)"},{"sz":16.0,"bl":1,"c":"#000000","t":"-1/2"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(2 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Negative power  \u2192  flip the fraction:   (9/25)"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"1/2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Square root:   3/5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Power 1:   (3/5)"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"1"},{"sz":14.0,"c":"#ff0000","t":" = 3/5"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Simplify fully"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"\u221a54 \u00d7 \u221a24   and   \u221a216 \u00f7 \u221a6"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(2 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"\u221a54 \u00d7 \u221a24 = 3\u221a6 \u00d7 2\u221a6 = 6 \u00d7 6 = 36"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"\u221a216 \u00f7 \u221a6 = \u221a(216 \u00f7 6) = \u221a36 = 6"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Expand and simplify"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(6 + \u221a5)(6 - \u221a5)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Give your answer in the form  a + b\u221a5    (2 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= 6 \u00d7 6 - 6\u221a5 + 6\u221a5 - \u221a5 \u00d7 \u221a5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= 36 - 6\u221a5 + 6\u221a5 - 5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= 31 + 0\u221a5   (the surds cancel)"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Rationalise the denominator and simplify"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"12 / \u221a7"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(2 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Multiply top and bottom by \u221a7"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"12 / \u221a7 \u00d7 \u221a7 / \u221a7 = 12\u221a7 / 7"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(this does not simplify further)"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"N2":{"slide":4,"name":"Standard Form & Bounds","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(2.2 \u00d7 10"},{"sz":16.0,"bl":1,"c":"#000000","t":"-6"},{"sz":16.0,"c":"#000000","t":") \u00d7 (8.3 \u00d7 10"},{"sz":16.0,"bl":1,"c":"#000000","t":"3"},{"sz":16.0,"c":"#000000","t":")"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Give your answer in standard form.  (2 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"2.2 \u00d7 8.3 = 18.26        10"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"-6"},{"sz":14.0,"c":"#ff0000","t":" \u00d7 10"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"3"},{"sz":14.0,"c":"#ff0000","t":" = 10"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"-3"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= 18.26 \u00d7 10"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"-3"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= 1.826 \u00d7 10"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"-2"},{"sz":14.0,"c":"#ff0000","t":"   (first number must be between 1 and 10)"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(4.5 \u00d7 10"},{"sz":16.0,"bl":1,"c":"#000000","t":"5"},{"sz":16.0,"c":"#000000","t":") \u00f7 (3 \u00d7 10"},{"sz":16.0,"bl":1,"c":"#000000","t":"3"},{"sz":16.0,"c":"#000000","t":")"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Give your answer in standard form.  (2 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"4.5 \u00f7 3 = 1.5        10"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"5"},{"sz":14.0,"c":"#ff0000","t":" \u00f7 10"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"3"},{"sz":14.0,"c":"#ff0000","t":" = 10"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= 1.5 \u00d7 10"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"2"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A length, L cm, is 88 cm rounded to the nearest whole number."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Write down the error interval for L.  (2 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Half of 1 is 0.5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"87.5 \u2264 L < 88.5"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A car travels 430 m, correct to the nearest 10 m, in 6.4 s, correct to 1 d.p."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the upper bound for the average speed.  Give your answer to 2 d.p.  (3 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Distance UB = 435 m,   time LB = 6.35 s"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Upper bound of speed = biggest distance \u00f7 smallest time"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= 435 \u00f7 6.35 = 68.50 m/s"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"N3":{"slide":5,"name":"Percentages & Interest","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"In a sale, prices are increased by 25%."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A coat now costs \u00a3500.00."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the price before the increase.  (3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"New price = 125% of the original"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Multiplier = 1.25"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Original = \u00a3500.00 \u00f7 1.25 = \u00a3400.00"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"\u00a38,500.00 is invested at 4% per year compound interest."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the value after 4 years.  (3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Multiplier = 1 + 0.04 = 1.04"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Value = 8500 \u00d7 1.04"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"4"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= \u00a39,943.80"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A car is worth \u00a320,000.00. It loses 10% of its value each year."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"After how many years is it first worth less than \u00a313,500.00?  (3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Multiplier = 0.9"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"After 1 year:  20000 \u00d7 0.9"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"1"},{"sz":14.0,"c":"#ff0000","t":" = \u00a318,000.00"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"After 2 years:  20000 \u00d7 0.9"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"2"},{"sz":14.0,"c":"#ff0000","t":" = \u00a316,200.00"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"After 3 years:  20000 \u00d7 0.9"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"3"},{"sz":14.0,"c":"#ff0000","t":" = \u00a314,580.00"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"After 4 years:  20000 \u00d7 0.9"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"4"},{"sz":14.0,"c":"#ff0000","t":" = \u00a313,122.00"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Answer: 4 years"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"The price of a TV is reduced by 10%."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"The new price is then increased by 10%."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the overall percentage change.  (3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Multipliers:  0.9  and  1.1"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"0.9 \u00d7 1.1 = 0.99"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Overall:  1% decrease"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"N4":{"slide":6,"name":"Recurring Decimals","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Write  0.494949...  (49 recurring)  as a fraction in its simplest form.  (2 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x = 0.494949..."}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"100x = 49.4949..."}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"100x - x:   99x = 49"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x = 49/99"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Write  0.9222...  (only the 2 recurs)  as a fraction in its simplest form.  (3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x = 0.9222..."}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"10x = 9.222...       100x = 92.22..."}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"100x - 10x:   90x = 92 - 9 = 83"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x = 83/90"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out   3 1/3 \u00d7 3 3/5"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Give your answer as a mixed number.  (3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Improper fractions:  10/3 \u00d7 18/5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Multiply tops and bottoms:  180/15"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= 12"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A = 2"},{"sz":16.0,"bl":1,"c":"#000000","t":"3"},{"sz":16.0,"c":"#000000","t":" \u00d7 5      B = 2 \u00d7 5"},{"sz":16.0,"bl":1,"c":"#000000","t":"2"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(a) Find the HCF of A and B.    (b) Find the LCM of A and B."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Leave your answers in index form.  (3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"HCF: the LOWER power of each prime they share"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"HCF = 2 \u00d7 5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"LCM: the HIGHER power of every prime"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"LCM = 2"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"3"},{"sz":14.0,"c":"#ff0000","t":" \u00d7 5"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"2"}],"e":{"sz":14.0,"bl":1,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"N5":{"slide":7,"name":"Ratio & Proportion","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Amy and Ben share some money in the ratio 5 : 8."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Ben gets \u00a330 more than Amy."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"How much money did they share?  (3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Difference in parts = 8 - 5 = 3 parts"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"3 parts = \u00a330,  so 1 part = \u00a310"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Total parts = 13"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Total = 13 \u00d7 10 = \u00a3130"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"x : y = 5 : 8      y : z = 4 : 3"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Find x : y : z in its simplest form.  (2 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Make the y parts the same: LCM of 8 and 4 is 8"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x : y = 5 : 8      y : z = 8 : 6"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x : y : z = 5 : 8 : 6"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"y is inversely proportional to x\u00b2."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"When x = 6, y = 10."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Find y when x = 3.  (3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"y = k / x\u00b2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"10 = k / 6\u00b2,   so k = 10 \u00d7 36 = 360"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"y = 360 / x\u00b2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"y = 360 \u00f7 9 = 40"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Petrol in New York costs $4.32 per gallon."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Petrol in London costs \u00a31.51 per litre."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"1 gallon = 3.785 litres       \u00a31 = $1.36"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Which is cheaper? By how much per litre in \u00a3?  (4 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"New York per litre:  $4.32 \u00f7 3.785 = $1.1413"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"In pounds:  1.1413 \u00f7 1.36 = \u00a30.8392 per litre"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"London:  \u00a31.51 per litre"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"New York is cheaper by \u00a30.67 per litre"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"N6":{"slide":8,"name":"Compound Measures","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"80 cm\u00b3 of metal A (density 10.3 g/cm\u00b3) is mixed with"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"400 cm\u00b3 of metal B (density 4.9 g/cm\u00b3)."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the density of the alloy to 3 s.f.  (4 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Mass = density \u00d7 volume"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"A: 80 \u00d7 10.3 = 824 g      B: 400 \u00d7 4.9 = 1960 g"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Total mass = 2784 g,   total volume = 480 cm\u00b3"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Density = 2784 \u00f7 480 = 5.80 g/cm\u00b3"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Sam drives 120 km at an average speed of 80 km/h."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"He then drives 46 km in 50 minutes."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out his average speed for the whole journey.  (4 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Time for part 1 = 120 \u00f7 80 = 1.5 hours"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Time for part 2 = 50 \u00f7 60 = 0.8333 hours"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Total distance = 166 km,   total time = 2.3333 hours"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Average speed = 166 \u00f7 2.3333 = 71.1 km/h"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A box exerts a force of 220 N on the floor."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"The base of the box is a rectangle 30 cm by 80 cm."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the pressure in N/m\u00b2.  (3 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Area = 0.3 m \u00d7 0.8 m = 0.24 m\u00b2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Pressure = force \u00f7 area"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= 220 \u00f7 0.24 = 916.67 N/m\u00b2"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"An empty tank is a cuboid 90 cm by 40 cm by 60 cm."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Water flows in at 13 litres per minute.  (1 litre = 1000 cm\u00b3)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"How long to fill it (min and s)?  (4 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Volume = 90 \u00d7 40 \u00d7 60 = 216000 cm\u00b3 = 216 litres"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Time = 216 \u00f7 13 = 16.615 minutes"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"0.615 \u00d7 60 = 37 seconds"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Time = 16 min 37 s"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"ALG1":{"slide":9,"name":"Algebra 1","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,93.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":19.0,"c":"#000000","t":"Expand and simplify"}],"e":{}},{"al":"l","r":[{"sz":19.0,"c":"#000000","t":"(x - 3)(x - 6)(x + 3)"}],"e":{}},{"al":"l","r":[{"sz":19.0,"c":"#000000","t":"(3 marks)"}],"e":{}}],"d":{"sz":19.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,101.84,374.4,126.0],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(x - 3)(x - 6) = x\u00b2 - 9x + 18"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(x\u00b2 - 9x + 18)(x + 3)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= x\u00b3 - 9x\u00b2 + 18x + 3x\u00b2 - 27x + 54"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= x\u00b3 - 6x\u00b2 - 9x + 54"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,93.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":19.0,"c":"#000000","t":"Factorise fully"}],"e":{}},{"al":"l","r":[{"sz":19.0,"c":"#000000","t":"5x\u00b2 - 6x + 1"}],"e":{}},{"al":"l","r":[{"sz":19.0,"c":"#000000","t":"(2 marks)"}],"e":{}}],"d":{"sz":19.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,101.84,374.4,126.0],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"a \u00d7 c = 5 \u00d7 1 = 5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Two numbers that multiply to 5 and add to -6:   -5 and -1"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"5x\u00b2 - 6x + 1 = 5x\u00b2 - 5x - x + 1"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= 5x(x - 1) - 1(x - 1)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= (x - 1)(5x - 1)"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,93.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":19.0,"c":"#000000","t":"Solve   3x\u00b2 - 7x - 3 = 0"}],"e":{}},{"al":"l","r":[{"sz":19.0,"c":"#000000","t":"Answers to 2 d.p.     (3 marks)"}],"e":{}}],"d":{"sz":19.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,334.4,374.4,126.0],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"a = 3,  b = -7,  c = -3"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x = (-b \u00b1 \u221a(b\u00b2 - 4ac)) \u00f7 2a"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x = (7 \u00b1 \u221a((-7)\u00b2 - 4 \u00d7 3 \u00d7 (-3))) \u00f7 6"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x = (7 \u00b1 \u221a85) \u00f7 6"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x = 2.70   or   x = -0.37"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,93.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":19.0,"c":"#000000","t":"Make m the subject of"}],"e":{}},{"al":"l","r":[{"sz":19.0,"c":"#000000","t":"\u221a((m + 4) / 5) = n"}],"e":{}},{"al":"l","r":[{"sz":19.0,"c":"#000000","t":"(3 marks)"}],"e":{}}],"d":{"sz":19.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,334.4,374.4,126.0],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Square both sides:   (m + 4) / 5 = n\u00b2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Multiply by 5:   m + 4 = 5n\u00b2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"m = 5n\u00b2 - 4"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"A2":{"slide":10,"name":"Simultaneous Eqs","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Solve the simultaneous equations"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"2x + 2y = -8"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"6x - 2y = 16     (4 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Make the x terms match (6x):"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(1) \u00d7 3:  6x + 6y = -24      (2) \u00d7 1:  6x - 2y = 16"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Subtract:  8y = -40,   y = -5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Substitute:  2x - 10 = -8,   x = 1"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Solve the simultaneous equations"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"y = x\u00b2 + 2x - 19"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"y = x + 1     (5 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x\u00b2 + 2x - 19 = x + 1"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x\u00b2 + x - 20 = 0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(x - 4)(x + 5) = 0,   x = 4  or  x = -5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"y = 5  or  y = -4"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(4, 5)  and  (-5, -4)"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Solve the simultaneous equations"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"x\u00b2 + y\u00b2 = 13"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"y = x + 1     (5 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Substitute:  x\u00b2 + (x + 1)\u00b2 = 13"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x\u00b2 + x\u00b2 + 2x + 1 = 13"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"2x\u00b2 + 2x - 12 = 0    \u00f7 2:  x\u00b2 + x - 6 = 0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(x - 2)(x + 3) = 0,   x = 2  or  x = -3"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(2, 3)  and  (-3, -2)"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"4 adult tickets and 1 child ticket cost \u00a352."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"5 adult tickets and 3 child tickets cost \u00a372."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the cost of each ticket.  (4 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"4a + c = 52      5a + 3c = 72"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Match the a terms (20a) and subtract"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"c = 4,   a = 12"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Adult \u00a312,   child \u00a34"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"A3":{"slide":11,"name":"Inequalities","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"n is an integer."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"12 < 3n + 6 \u2264 21"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"List all the possible values of n.  (3 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Subtract 6 from each part:  6 < 3n \u2264 15"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Divide by 3:  2 < n \u2264 5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"n = 3, 4, 5"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Solve   17 - 3x \u2265 2     (2 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Subtract 17:   -3x \u2265 -15"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Divide by -3 and FLIP the sign:"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x \u2264 -5"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Solve   x\u00b2 + 3x - 10 \u2265 0     (3 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Critical values:  (x + 5)(x - 2) = 0,   x = -5,  x = 2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"U-shaped graph: above the x-axis OUTSIDE the roots"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x \u2264 -5   or   x \u2265 2"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"n is an integer."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"4n - 2 > -18   and   n\u00b2 < 40"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Find all the possible values of n.  (3 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"4n - 2 > -18  \u2192  4n > -16  \u2192  n > -4"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"n\u00b2 < 40  \u2192  -6.32 < n < 6.32"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"n = -3, -2, -1, 0, 1, 2, 3, 4, 5, 6"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"A4":{"slide":12,"name":"Sequences & Functions","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Find the nth term of the quadratic sequence"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"8,  15,  26,  41,  60"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"1st differences:  7,  11,  15,  19"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"2nd difference = 4,  so  2n\u00b2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Sequence - 2n\u00b2:  6,  7,  8,  9,  10  \u2192  n + 5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"nth term = 2n\u00b2 + n + 5"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Each term of a sequence is the sum of the two terms before it."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Term 1 = a,  term 2 = b.   Term 4 = 17  and  term 6 = 45."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Find a and b.  (4 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Terms:  a,  b,  a + b,  a + 2b,  2a + 3b,  3a + 5b"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"a + 2b = 17      3a + 5b = 45"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"3 \u00d7 first:  3a + 6b = 51.   Subtract:  b = 6"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"a = 5,   b = 6"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"f(x) = 3x + 2        g(x) = x\u00b2 - 1"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(a) Find fg(x).     (b) Work out gf(-3)."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(a) fg(x) = f(x\u00b2 - 1) = 3(x\u00b2 - 1) + 2 = 3x\u00b2 - 1"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(b) f(-3) = 3 \u00d7 (-3) + 2 = -7"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     g(-7) = (-7)\u00b2 - 1 = 48"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"f(x) = (6x + 7) / 4"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Find f"},{"sz":16.0,"bl":1,"c":"#000000","t":"-1"},{"sz":16.0,"c":"#000000","t":"(x).     (2 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"y = (6x + 7) / 4"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"4y = 6x + 7"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"4y - 7 = 6x  \u2192  x = (4y - 7) / 6"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"f"},{"sz":14.0,"bl":1,"c":"#ff0000","t":"-1"},{"sz":14.0,"c":"#ff0000","t":"(x) = (4x - 7) / 6"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"A5":{"slide":13,"name":"Iteration & Proof","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Use  x"},{"sz":16.0,"bl":-1,"c":"#000000","t":"n+1"},{"sz":16.0,"c":"#000000","t":" = \u221b(6x"},{"sz":16.0,"bl":-1,"c":"#000000","t":"n"},{"sz":16.0,"c":"#000000","t":" + 9)  with  x"},{"sz":16.0,"bl":-1,"c":"#000000","t":"1"},{"sz":16.0,"c":"#000000","t":" = 2"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"to find x"},{"sz":16.0,"bl":-1,"c":"#000000","t":"2"},{"sz":16.0,"c":"#000000","t":", x"},{"sz":16.0,"bl":-1,"c":"#000000","t":"3"},{"sz":16.0,"c":"#000000","t":" and x"},{"sz":16.0,"bl":-1,"c":"#000000","t":"4"},{"sz":16.0,"c":"#000000","t":".  Give your answers to 3 d.p.  (3 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Put each answer back in (use ANS on your calculator)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x"},{"sz":14.0,"bl":-1,"c":"#ff0000","t":"2"},{"sz":14.0,"c":"#ff0000","t":" = 2.759"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x"},{"sz":14.0,"bl":-1,"c":"#ff0000","t":"3"},{"sz":14.0,"c":"#ff0000","t":" = 2.945"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x"},{"sz":14.0,"bl":-1,"c":"#ff0000","t":"4"},{"sz":14.0,"c":"#ff0000","t":" = 2.988"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Show that  x\u00b3 + x - 9 = 0"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"has a solution between x = 1 and x = 2.  (2 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x = 1:   1\u00b3 + 1 - 9 = -7   (negative)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"x = 2:   2\u00b3 + 2 - 9 = 1   (positive)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Sign change, so there is a solution between 1 and 2"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Prove that the sum of 3 consecutive integers is always a multiple of 3."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(3 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"n + (n + 1) + (n + 2)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= 3n + 3"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"= 3(n + 1)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"which is a multiple of 3"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(a) Write  x\u00b2 + 4x - 1  in the form  (x + p)\u00b2 + q."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(b) Write down the turning point of  y = x\u00b2 + 4x - 1.   (3 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Half of 4 is 2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(x + 2)\u00b2 = x\u00b2 + 4x + 4"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(a) x\u00b2 + 4x - 1 = (x + 2)\u00b2 - 5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(b) Turning point  (-2, -5)"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"A6":{"slide":14,"name":"Graphs 1","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Find the equation of the line through"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(-5, 20)  and  (-3, 14).  (3 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Gradient = (14 - 20) \u00f7 (-3 - (-5)) = -6 \u00f7 2 = -3"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"y = -3x + c:   20 = -3 \u00d7 (-5) + c,   c = 5"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"y = -3x + 5"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Find the equation of the line perpendicular to"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"y = 4x - 4  that passes through (-4, 2).  (3 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Perpendicular gradient = -1/4 = -1/4"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"y = -(1/4)x + c:   2 = -(1/4) \u00d7 (-4) + c,   c = 1"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"y = -(1/4)x + 1"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A is (2, 6) and B is (-4, -2)."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(a) Find the midpoint of AB.   (b) Find the length of AB to 1 d.p.  (4 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(a) Midpoint = ((2 + (-4))/2, (6 + (-2))/2) = (-1, 2)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(b) Across 6,  up/down 8"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"AB = \u221a(6\u00b2 + 8\u00b2) = \u221a100 = 10.0"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"P(-2, -3) is on the circle  x\u00b2 + y\u00b2 = 13."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Find the equation of the tangent at P.  (3 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Gradient of radius OP = -3/(-2) = 3/2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Tangent is perpendicular:  gradient = -2/3"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"y - (-3) = -(2/3)(x - (-2))"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"y = -(2/3)x - 13/3"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"A7":{"slide":15,"name":"Graphs 2","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Graph transformations"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,187.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"The graph of  y = f(x)  has a turning point at (-5, -1)."}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"Write down the turning point of:"}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"(a)  y = f(x) - 2        (b)  y = f(x + 2)"}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"(c)  y = -f(x)          (d)  y = f(-x)"}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"(4 marks)"}],"e":{}}],"d":{"sz":18.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,219.2,376.56,241.2],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":17.0,"c":"#ff0000","t":"(a) Up/down by -2:   (-5, -3)"}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#ff0000","t":"(b) f(x + 2) moves LEFT 2:   (-7, -1)"}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#ff0000","t":"(c) Reflect in the x-axis:   (-5, 1)"}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#ff0000","t":"(d) Reflect in the y-axis:   (5, -1)"}],"e":{}}],"d":{"sz":17.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Velocity-time graph"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,115.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"The graph shows the speed of a cyclist."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(a) Work out the acceleration in the first 10 seconds."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(b) Work out the total distance travelled.   (5 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,366.8,380.88,93.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(a) Acceleration = gradient = 18 \u00f7 10 = 1.8 m/s\u00b2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(b) Distance = area under the graph (a trapezium)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     = \u00bd (29 + 15) \u00d7 18 = 396 m"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"axX","b":[448.16,338.0,284.4,0.0],"g":"line","ln":{"c":"#000000","w":1.75,"t":"triangle"}},{"n":"axY","b":[448.16,161.6,0.0,176.4],"g":"line","ln":{"c":"#000000","w":1.75,"t":"triangle"},"fv":1},{"n":"axXl","b":[685.76,314.24,72.0,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":12.0,"i":1,"c":"#000000","t":"Time (s)"}],"e":{}}],"d":{"sz":12.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"axYl","b":[433.76,132.8,115.2,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":12.0,"i":1,"c":"#000000","t":"Speed (m/s)"}],"e":{}}],"d":{"sz":12.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"ax0","b":[426.56,339.44,21.6,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":13.0,"c":"#000000","t":"0"}],"e":{}}],"d":{"sz":13.0,"c":"#000000"},"al":"l"}},{"n":"vtUp","b":[448.16,194.0,89.38,144.0],"g":"line","ln":{"c":"#000000","w":2.5},"fv":1},{"n":"vtTop","b":[537.54,194.0,134.07,0.0],"g":"line","ln":{"c":"#000000","w":2.5}},{"n":"vtDown","b":[671.61,194.0,35.75,144.0],"g":"line","ln":{"c":"#000000","w":2.5}},{"n":"vtDash1","b":[537.54,194.0,0.0,144.0],"g":"line","ln":{"c":"#999999","w":1.0,"d":"dash"}},{"n":"vtDash2","b":[671.61,194.0,0.0,144.0],"g":"line","ln":{"c":"#999999","w":1.0,"d":"dash"}},{"n":"vtDashV","b":[448.16,194.0,89.38,0.0],"g":"line","ln":{"c":"#999999","w":1.0,"d":"dash"}},{"n":"vtT1","b":[517.54,340.16,40.32,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"b":1,"c":"#000000","t":"10"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vtT2","b":[651.61,340.16,40.32,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"b":1,"c":"#000000","t":"25"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vtT3","b":[687.36,340.16,40.32,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"b":1,"c":"#000000","t":"29"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vtV","b":[408.56,183.0,36.0,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"r","r":[{"sz":14.0,"b":1,"c":"#000000","t":"18"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#000000"},"al":"r"}}]},"TRIG1":{"slide":16,"name":"Trigonometry 1","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Right-angled trigonometry"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QT1","b":[14.0,30.56,374.4,75.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"ABC is a right-angled triangle."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the length x."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Give your answer to 1 d.p.   (2 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsT1","b":[11.84,341.6,376.56,118.8],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Opposite = 8.6,  hypotenuse = x  \u2192  use SOH"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"sin 47\u00b0 = 8.6 / x"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"x = 8.6 \u00f7 sin 47\u00b0"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"x = 11.8 cm"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Sine rule, cosine rule and area"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QT2","b":[398.48,30.56,378.72,75.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the length x."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Give your answer to 3 s.f.   (3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsT2","b":[396.32,341.6,380.88,118.8],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Two sides and the angle between them  \u2192  cosine rule"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"x\u00b2 = 5\u00b2 + 9\u00b2 - 2 \u00d7 5 \u00d7 9 \u00d7 cos 102\u00b0"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"x\u00b2 = 124.71"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"x = 11.2 cm"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"triAB","b":[57.2,294.8,266.4,0.0],"g":"line","ln":{"c":"#000000","w":2.25}},{"n":"triBC","b":[323.6,129.2,0.0,165.6],"g":"line","ln":{"c":"#000000","w":2.25},"fv":1},{"n":"triAC","b":[57.2,129.2,266.4,165.6],"g":"line","ln":{"c":"#000000","w":2.25},"fv":1},{"n":"raa","b":[305.6,276.8,0.0,18.0],"g":"line","ln":{"c":"#000000","w":1.0},"fv":1},{"n":"rab","b":[305.6,276.8,18.0,0.0],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"pA","b":[21.2,291.2,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"pB","b":[316.4,291.2,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"pC","b":[316.4,104.0,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"tAB","b":[118.4,300.56,144.0,30.24],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[],"e":{"sz":18.0,"b":1,"c":"#000000"}}],"d":{"sz":18.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"tBC","b":[330.8,196.88,72.0,30.24],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"t":"8.6 cm"}],"e":{}}],"d":{"sz":18},"al":"l"}},{"n":"tAC","b":[64.4,172.4,122.4,30.24],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"r","r":[{"sz":18.0,"b":1,"c":"#000000","t":"x"}],"e":{"sz":18.0,"b":1,"c":"#000000"}}],"d":{"sz":18.0,"b":1,"c":"#000000"},"al":"r"}},{"n":"tA","b":[83.65,263.6,64.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":18.0,"b":1,"c":"#000000","t":"47\u00b0"}],"e":{"sz":18.0,"b":1,"c":"#000000"}}],"d":{"sz":18.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"triPQ","b":[438.8,294.8,288.0,0.0],"g":"line","ln":{"c":"#000000","w":2.25}},{"n":"triQR","b":[539.6,125.6,187.2,169.2],"g":"line","ln":{"c":"#000000","w":2.25},"fh":1,"fv":1},{"n":"triPR","b":[438.8,125.6,100.8,169.2],"g":"line","ln":{"c":"#000000","w":2.25},"fv":1},{"n":"pP","b":[402.8,291.2,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"P"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"pQ","b":[719.6,291.2,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"Q"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"pR","b":[518.0,93.2,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"R"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"tPQ","b":[510.8,300.56,144.0,30.24],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":18.0,"b":1,"c":"#000000","t":"5 cm"}],"e":{"sz":18.0,"b":1,"c":"#000000"}}],"d":{"sz":18.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"tQR","b":[640.4,181.4,100.8,30.24],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":18.0,"b":1,"c":"#000000","t":"x"}],"e":{"sz":18.0,"b":1,"c":"#000000"}}],"d":{"sz":18.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"tPR","b":[384.8,181.4,93.6,30.24],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"r","r":[{"sz":18.0,"b":1,"c":"#000000","t":"9 cm"}],"e":{"sz":18.0,"b":1,"c":"#000000"}}],"d":{"sz":18.0,"b":1,"c":"#000000"},"al":"r"}},{"n":"tP","b":[453.35,253.72,64.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":18.0,"b":1,"c":"#000000","t":"102\u00b0"}],"e":{"sz":18.0,"b":1,"c":"#000000"}}],"d":{"sz":18.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"tQ","b":[644.01,261.0,64.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"tR","b":[514.16,157.48,64.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"NdaT","b":[640.4,320.0,136.8,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":10.0,"i":1,"c":"#000000","t":"Not drawn accurately"}],"e":{}}],"d":{"sz":10.0,"i":1,"c":"#000000"},"al":"l"}}]},"TRIG2":{"slide":17,"name":"Trigonometry 2","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"3D Pythagoras and trigonometry"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,93.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"The diagram shows a cuboid ABCDEFGH."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(a) Work out the length AG.  Give your answer to 3 s.f."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(b) Work out the angle between AG and the base ABCD to 1 d.p.  (5 marks)"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,320.0,376.56,140.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(a) Base diagonal AC\u00b2 = 15\u00b2 + 5\u00b2 = 250,   AC = 15.811"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     AG\u00b2 = AC\u00b2 + CG\u00b2 = 250 + 81 = 331"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     AG = 18.2 cm"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(b) tan \u03b8 = 9 \u00f7 15.811"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     \u03b8 = 29.6\u00b0"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Bearings and the cosine rule"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,93.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"A ship sails 10 km from A to B on a bearing of 075\u00b0."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"It then sails 5 km from B to C on a bearing of 155\u00b0."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"Work out the distance AC.  Give your answer to 3 s.f.  (5 marks)"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,320.0,380.88,140.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Bearing of A from B = 75 + 180 = 255\u00b0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Angle ABC = 255 - 155 = 100\u00b0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"AC\u00b2 = 10\u00b2 + 5\u00b2 - 2 \u00d7 10 \u00d7 5 \u00d7 cos 100\u00b0 = 142.36"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"AC = 11.9 km"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"cubAB","b":[39.2,284.0,187.2,0.0],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"cubBF","b":[226.4,176.0,0.0,108.0],"g":"line","ln":{"c":"#000000","w":2.0},"fv":1},{"n":"cubFE","b":[39.2,176.0,187.2,0.0],"g":"line","ln":{"c":"#000000","w":2.0},"fh":1},{"n":"cubEA","b":[39.2,176.0,0.0,108.0],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"cubBC","b":[226.4,240.8,68.4,43.2],"g":"line","ln":{"c":"#000000","w":2.0},"fv":1},{"n":"cubFG","b":[226.4,132.8,68.4,43.2],"g":"line","ln":{"c":"#000000","w":2.0},"fv":1},{"n":"cubEH","b":[39.2,132.8,68.4,43.2],"g":"line","ln":{"c":"#000000","w":2.0},"fv":1},{"n":"cubHG","b":[107.6,132.8,187.2,0.0],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"cubCG","b":[294.8,132.8,0.0,108.0],"g":"line","ln":{"c":"#000000","w":2.0},"fv":1},{"n":"cubAD","b":[39.2,240.8,68.4,43.2],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"},"fv":1},{"n":"cubDC","b":[107.6,240.8,187.2,0.0],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"}},{"n":"cubDH","b":[107.6,132.8,0.0,108.0],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"},"fv":1},{"n":"cubAC","b":[39.2,240.8,255.6,43.2],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"},"fv":1},{"n":"cubAG","b":[39.2,132.8,255.6,151.2],"g":"line","ln":{"c":"#990099","w":2.25},"fv":1},{"n":"cubPA","b":[3.2,280.4,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPB","b":[212.0,284.0,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPC","b":[289.04,233.6,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPD","b":[82.4,210.56,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"D"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPE","b":[3.2,154.4,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"E"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPF","b":[208.4,145.76,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"F"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPG","b":[287.6,107.6,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"G"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPH","b":[78.8,102.56,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"H"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"kL","b":[75.2,287.6,115.2,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"15 cm"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"kW","b":[269.24,258.8,86.4,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"c":"#000000","t":"5 cm"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"kH","b":[303.44,172.4,86.4,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"c":"#000000","t":"9 cm"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"bAB","b":[456.8,176.0,108.0,126.0],"g":"line","ln":{"c":"#000000","w":2.25},"fv":1},{"n":"bBC","b":[564.8,176.0,144.0,86.4],"g":"line","ln":{"c":"#000000","w":2.25}},{"n":"bAC","b":[456.8,262.4,252.0,39.6],"g":"line","ln":{"c":"#000000","w":1.5,"d":"dash"},"fv":1},{"n":"bNA","b":[456.8,208.4,0.0,93.6],"g":"line","ln":{"c":"#000000","w":1.25,"t":"triangle"},"fv":1},{"n":"bNB","b":[564.8,111.2,0.0,64.8],"g":"line","ln":{"c":"#000000","w":1.25,"t":"triangle"},"fv":1},{"n":"bNAl","b":[446.0,183.2,21.6,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"b":1,"c":"#000000","t":"N"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"bNBl","b":[554.0,86.0,21.6,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"b":1,"c":"#000000","t":"N"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"bpA","b":[420.8,298.4,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"bpB","b":[539.6,143.6,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"bpC","b":[703.04,255.2,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"bD1","b":[490.33,241.0,79.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"10 km"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"bD2","b":[610.17,183.19,79.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"5 km"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"NdaB","b":[640.4,294.8,136.8,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":10.0,"i":1,"c":"#000000","t":"Not drawn accurately"}],"e":{}}],"d":{"sz":10.0,"i":1,"c":"#000000"},"al":"l"}}]},"CT1":{"slide":18,"name":"Circle Theorems 1","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"QA","b":[14.0,3.2,374.4,126.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A, B, C and D are points on the circle. AB is a diameter."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Angle CAB = 32\u00b0"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the size of angle ADC."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Give a reason for each stage of your working."}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,314.24,376.56,146.16],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Angle ACB = 90\u00b0   (angle in a semicircle)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Angle ABC = 180 - 90 - 32 = 58\u00b0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"   (angles in a triangle add up to 180\u00b0)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Angle ADC = angle ABC = 58\u00b0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"   (angles in the same segment are equal)"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"QB","b":[398.48,3.2,378.72,126.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"TA and TB are tangents to the circle, centre O."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"C is a point on the circle.  Angle ATB = 44\u00b0"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the size of angle ACB."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Give a reason for each stage of your working."}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,314.24,380.88,146.16],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Angle OAT = angle OBT = 90\u00b0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"   (a tangent meets a radius at 90\u00b0)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Angle AOB = 360 - 90 - 90 - 44 = 136\u00b0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"   (angles in a quadrilateral add up to 360\u00b0)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Angle ACB = 136 \u00f7 2 = 68\u00b0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"   (angle at the centre is twice the angle at the circumference)"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"NdaA","b":[251.6,125.6,136.8,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":10.0,"i":1,"c":"#000000","t":"Not drawn accurately"}],"e":{}}],"d":{"sz":10.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"NdaB","b":[640.4,125.6,136.8,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":10.0,"i":1,"c":"#000000","t":"Not drawn accurately"}],"e":{}}],"d":{"sz":10.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"gA1_circ","b":[109.76,127.76,161.28,161.28],"h":1,"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gA1_CA","b":[124.34,128.99,52.05,125.67],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fh":1},{"n":"gA1_CB","b":[176.4,128.99,80.06,125.67],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gA1_OA","b":[124.34,208.4,66.06,46.25],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fh":1},{"n":"gA1_OB","b":[190.4,208.4,66.06,46.25],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gA1_AB","b":[124.34,254.65,132.11,0.0],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gA1_Odot","b":[187.52,205.52,5.76,5.76],"h":1,"g":"ellipse","f":"#000000","ln":{"c":"#000000","w":0.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gA1_O","b":[155.84,208.4,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"}},{"n":"gA1_pA","b":[88.0,250.58,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA1_pB","b":[249.6,250.58,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA1_pC","b":[151.67,96.86,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA1_x","b":[147.89,159.06,64.8,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"52\u00b0"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gA2_circ","b":[109.76,127.76,161.28,161.28],"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gA2_AB","b":[109.76,208.4,161.28,0.0],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gA2_AC","b":[109.76,135.32,46.56,73.08],"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gA2_CB","b":[156.32,135.32,114.72,73.08],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gA2_AD","b":[109.76,208.4,110.85,74.77],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gA2_DC","b":[156.32,135.32,64.29,147.85],"g":"line","ln":{"c":"#000000","w":1.5},"fh":1,"fv":1},{"n":"gA2_Odot","b":[187.52,205.52,5.76,5.76],"g":"ellipse","f":"#000000","ln":{"c":"#000000","w":0.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gA2_pA","b":[70.16,194.0,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA2_pB","b":[267.44,194.0,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA2_pC","b":[127.11,104.6,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA2_pD","b":[205.75,285.46,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"D"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA2_x","b":[116.5,172.53,64.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"32\u00b0"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gA3_circ","b":[88.16,127.76,161.28,161.28],"h":1,"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gA3_AB","b":[102.74,156.57,4.28,98.09],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gA3_BC","b":[107.03,151.38,118.79,5.19],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gA3_CD","b":[225.82,151.38,2.91,110.98],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gA3_AE","b":[102.74,254.65,205.04,12.54],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gA3_pA","b":[66.4,250.58,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA3_pB","b":[71.64,130.6,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA3_pC","b":[216.95,124.25,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA3_pD","b":[220.5,260.0,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"D"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA3_pE","b":[302.02,256.39,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"E"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA3_x","b":[102.63,170.17,64.8,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"97\u00b0"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gA3_y","b":[99.77,213.76,64.8,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"77\u00b0"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gB1_circ","b":[444.56,127.76,161.28,161.28],"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB1_TA","b":[562.71,137.01,135.87,71.39],"g":"line","ln":{"c":"#000000","w":1.5},"fh":1,"fv":1},{"n":"gB1_TB","b":[562.71,208.4,135.87,71.39],"g":"line","ln":{"c":"#000000","w":1.5},"fh":1},{"n":"gB1_OA","b":[525.2,137.01,37.51,71.39],"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gB1_OB","b":[525.2,208.4,37.51,71.39],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gB1_CA","b":[444.56,137.01,118.15,71.39],"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gB1_CB","b":[444.56,208.4,118.15,71.39],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gB1_Odot","b":[522.32,205.52,5.76,5.76],"g":"ellipse","f":"#000000","ln":{"c":"#000000","w":0.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB1_O","b":[490.64,208.4,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"}},{"n":"gB1_pA","b":[549.48,106.68,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB1_pB","b":[549.48,281.32,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB1_pC","b":[404.96,194.0,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB1_pT","b":[694.98,194.0,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"T"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB1_t","b":[614.34,194.0,64.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"44\u00b0"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gB2_circ","b":[473.36,113.36,161.28,161.28],"h":1,"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB2_ST","b":[417.2,274.64,273.6,0.0],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gB2_AB","b":[554.0,163.79,74.77,110.85],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gB2_AC","b":[482.8,156.14,71.2,118.5],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fh":1,"fv":1},{"n":"gB2_BC","b":[482.8,156.14,145.97,7.65],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fh":1,"fv":1},{"n":"gB2_pB","b":[623.86,142.65,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB2_pC","b":[445.31,133.29,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB2_pA","b":[532.4,278.24,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB2_pS","b":[395.6,278.24,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"S"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB2_pT","b":[669.2,278.24,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"T"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB2_x","b":[567.37,235.9,64.8,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"40\u00b0"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gB2_y","b":[522.88,211.3,64.8,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"46\u00b0"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gB3_circ","b":[433.76,127.76,161.28,161.28],"h":1,"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB3_AB","b":[433.76,208.4,161.28,0.0],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gB3_AT","b":[433.76,208.4,161.28,75.21],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gB3_BC","b":[566.23,208.4,28.81,61.77],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fh":1},{"n":"gB3_tan","b":[595.04,136.4,0.0,172.41],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gB3_Odot","b":[511.52,205.52,5.76,5.76],"h":1,"g":"ellipse","f":"#000000","ln":{"c":"#000000","w":0.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB3_pA","b":[394.16,194.0,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB3_pC","b":[556.2,269.56,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB3_pB","b":[589.28,181.04,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB3_pT","b":[593.6,277.85,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"T"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB3_x","b":[450.57,204.91,64.8,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"55\u00b0"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}}]},"CT2":{"slide":19,"name":"Circle Theorems 2","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"QA","b":[14.0,3.2,374.4,126.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"ABCD is a cyclic quadrilateral."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Angle ABC = (2x + 101)\u00b0,  angle ADC = (5x + 9)\u00b0"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the value of x and the size of angle ABC."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Give a reason for each stage of your working."}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,314.24,376.56,146.16],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Opposite angles in a cyclic quadrilateral add up to 180\u00b0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"2x + 101 + 5x + 9 = 180"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"7x + 110 = 180,   7x = 70,   x = 10"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Angle ABC = 2 \u00d7 10 + 101 = 121\u00b0"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"QB","b":[398.48,3.2,378.72,126.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A, B and C are points on the circle.  AB = AC."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"SAT is a tangent at A.  Angle TAC = 74\u00b0"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the size of angle BAC."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Give a reason for each stage of your working."}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,314.24,380.88,146.16],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Angle ABC = angle TAC = 74\u00b0   (alternate segment theorem)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Angle ACB = 74\u00b0   (AB = AC, isosceles triangle)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Angle BAC = 180 - 74 - 74 = 32\u00b0   (angles in a triangle)"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"NdaA","b":[251.6,125.6,136.8,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":10.0,"i":1,"c":"#000000","t":"Not drawn accurately"}],"e":{}}],"d":{"sz":10.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"NdaB","b":[640.4,125.6,136.8,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":10.0,"i":1,"c":"#000000","t":"Not drawn accurately"}],"e":{}}],"d":{"sz":10.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"gA1_circ","b":[109.76,131.36,161.28,161.28],"h":1,"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gA1_AB","b":[124.34,154.98,9.04,103.27],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gA1_AC","b":[124.34,171.68,135.89,86.57],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gA1_BD","b":[133.38,154.98,116.95,110.98],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gA1_CD","b":[250.33,171.68,9.91,94.28],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fh":1},{"n":"gA1_pA","b":[88.0,254.18,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA1_pB","b":[99.05,127.85,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA1_pC","b":[254.22,148.28,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA1_pD","b":[242.1,263.6,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"D"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA1_pX","b":[173.26,180.93,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"X"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"}},{"n":"gA1_x","b":[112.49,210.0,64.8,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"40\u00b0"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gA1_y","b":[115.01,177.61,64.8,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"40\u00b0"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gA2_circ","b":[109.76,131.36,161.28,161.28],"h":1,"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gA2_OA","b":[112.51,212.0,77.89,20.87],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fh":1},{"n":"gA2_OC","b":[190.4,212.0,77.89,20.87],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gA2_AB","b":[112.51,232.87,77.89,59.77],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gA2_CB","b":[190.4,232.87,77.89,59.77],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fh":1},{"n":"gA2_Odot","b":[187.52,209.12,5.76,5.76],"h":1,"g":"ellipse","f":"#000000","ln":{"c":"#000000","w":0.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gA2_O","b":[168.8,179.6,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"}},{"n":"gA2_pA","b":[73.52,223.13,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA2_pB","b":[168.8,296.24,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA2_pC","b":[264.08,223.13,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA2_a","b":[158.0,224.96,64.8,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"140\u00b0"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gA3_circ","b":[109.76,131.36,161.28,161.28],"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gA3_AB","b":[124.34,165.75,9.04,103.27],"g":"line","ln":{"c":"#000000","w":1.5},"fh":1,"fv":1},{"n":"gA3_BC","b":[124.34,160.17,127.83,5.58],"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gA3_CD","b":[242.23,160.17,9.94,113.61],"g":"line","ln":{"c":"#000000","w":1.5},"fh":1},{"n":"gA3_DA","b":[133.38,269.02,108.86,4.75],"g":"line","ln":{"c":"#000000","w":1.5},"fh":1,"fv":1},{"n":"gA3_pA","b":[99.05,267.35,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA3_pB","b":[88.0,141.02,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA3_pC","b":[244.36,134.2,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA3_pD","b":[232.2,273.16,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"D"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gA3_x","b":[107.34,186.95,115.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"(2x + 101)\u00b0"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gA3_y","b":[149.03,218.77,115.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"(5x + 9)\u00b0"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gB1_circ","b":[462.56,120.56,161.28,161.28],"h":1,"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB1_OA","b":[515.62,201.2,27.58,75.78],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fh":1},{"n":"gB1_OB","b":[543.2,160.88,69.84,40.32],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gB1_AB","b":[515.62,160.88,97.42,116.1],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gB1_tan","b":[407.37,237.58,196.21,71.41],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gB1_Odot","b":[540.32,198.32,5.76,5.76],"h":1,"g":"ellipse","f":"#000000","ln":{"c":"#000000","w":0.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB1_O","b":[507.2,176.0,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"}},{"n":"gB1_pA","b":[487.86,279.49,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB1_pB","b":[607.02,137.48,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB1_pT","b":[596.37,303.23,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"T"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB1_x","b":[550.3,171.93,64.8,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"30\u00b0"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gB2_circ","b":[462.56,113.36,161.28,161.28],"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB2_ST","b":[406.4,274.64,273.6,0.0],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gB2_AB","b":[473.36,153.68,69.84,120.96],"g":"line","ln":{"c":"#000000","w":1.5},"fh":1,"fv":1},{"n":"gB2_AC","b":[543.2,153.68,69.84,120.96],"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gB2_BC","b":[473.36,153.68,139.67,0.0],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gB2_pB","b":[436.18,130.28,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB2_pC","b":[607.02,130.28,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB2_pA","b":[521.6,278.24,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB2_pS","b":[384.8,278.24,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"S"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB2_pT","b":[658.4,278.24,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"T"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB2_x","b":[557.57,233.24,64.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"74\u00b0"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gB3_circ","b":[426.56,120.56,161.28,161.28],"h":1,"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB3_TA","b":[542.26,128.58,150.41,72.62],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fh":1,"fv":1},{"n":"gB3_TB","b":[542.26,201.2,150.41,72.62],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fh":1},{"n":"gB3_OA","b":[507.2,128.58,35.06,72.62],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gB3_OB","b":[507.2,201.2,35.06,72.62],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gB3_AB","b":[542.26,128.58,0.0,145.24],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gB3_Odot","b":[504.32,198.32,5.76,5.76],"h":1,"g":"ellipse","f":"#000000","ln":{"c":"#000000","w":0.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB3_O","b":[472.64,201.2,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"}},{"n":"gB3_pA","b":[528.49,97.97,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB3_pB","b":[528.49,275.63,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB3_pT","b":[689.07,186.8,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"T"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB3_x","b":[529.0,144.67,64.8,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"60\u00b0"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}}]},"CT3":{"slide":20,"name":"Circle Theorems 3","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"QA","b":[14.0,3.2,374.4,115.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"AB is a chord of a circle, centre O, radius 12 cm."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"AB = 18 cm."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the distance d from O to the chord.  Give your answer to 1 d.p.  (3 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,320.0,376.56,140.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"The perpendicular from the centre bisects the chord:  AM = 9 cm"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"d\u00b2 = 12\u00b2 - 9\u00b2 = 63"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"d = \u221a63 = 7.9 cm"}],"e":{}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"QB","b":[398.48,3.2,378.72,115.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"AB is a diameter of the circle.  C is on the circle."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"AC = 11 cm,  BC = 10 cm."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the area of the shaded region (circle minus triangle) to 3 s.f.  (5 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,314.24,380.88,146.16],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Angle ACB = 90\u00b0  (angle in a semicircle)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"AB = \u221a(11\u00b2 + 10\u00b2) = 14.866 cm,  radius = 7.433 cm"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Circle = \u03c0 \u00d7 7.433\u00b2 = 173.57 cm\u00b2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Triangle = \u00bd \u00d7 11 \u00d7 10 = 55 cm\u00b2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Shaded = 119 cm\u00b2"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"NdaA","b":[251.6,125.6,136.8,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":10.0,"i":1,"c":"#000000","t":"Not drawn accurately"}],"e":{}}],"d":{"sz":10.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"NdaB","b":[640.4,294.8,136.8,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":10.0,"i":1,"c":"#000000","t":"Not drawn accurately"}],"e":{}}],"d":{"sz":10.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"cCirc","b":[96.8,122.0,172.8,172.8],"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"cAB","b":[111.04,255.92,144.32,0.0],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"cOA","b":[111.04,208.4,72.16,47.52],"g":"line","ln":{"c":"#000000","w":1.5},"fh":1},{"n":"cOM","b":[183.2,208.4,0.0,47.52],"g":"line","ln":{"c":"#000000","w":1.5,"d":"dash"}},{"n":"cRAa","b":[194.0,245.12,0.0,10.8],"g":"line","ln":{"c":"#000000","w":1.0},"fv":1},{"n":"cRAb","b":[183.2,245.12,10.8,0.0],"g":"line","ln":{"c":"#000000","w":1.0},"fh":1},{"n":"cOdot","b":[180.32,205.52,5.76,5.76],"g":"ellipse","f":"#000000","ln":{"c":"#000000","w":0.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"cO","b":[161.6,176.0,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"}},{"n":"cpA","b":[75.04,250.16,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"cpB","b":[248.16,250.16,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"cpM","b":[161.6,259.52,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"M"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cR","b":[92.04,199.72,86.4,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"12 cm"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"cC","b":[125.6,284.72,115.2,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"18 cm"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"cD","b":[186.8,217.76,72.0,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"c":"#000000","t":"d"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"gB1_circ","b":[500.0,125.6,172.8,172.8],"g":"ellipse","f":"#d9c2d9","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB1_tri","b":[500.0,135.71,172.8,76.29],"g":"cust","path":[{"d":"M0.0000 1.0000 L1.0000 1.0000 L0.2653 0.0000 Z","nf":false,"ns":false}],"f":"#fffcf3","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB1_Odot","b":[583.52,209.12,5.76,5.76],"g":"ellipse","f":"#000000","ln":{"c":"#000000","w":0.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB1_pA","b":[460.4,197.6,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB1_pB","b":[669.2,197.6,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB1_pC","b":[515.79,105.42,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB1_a","b":[463.57,147.59,79.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"11 cm"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gB1_b","b":[581.59,139.71,79.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"10 cm"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"gB2_circ","b":[443.84,134.24,155.52,155.52],"h":1,"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB2_OA","b":[521.6,134.24,0.0,77.76],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gB2_AT","b":[521.6,134.24,187.2,0.0],"h":1,"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"gB2_OT","b":[521.6,134.24,187.2,77.76],"h":1,"g":"line","ln":{"c":"#000000","w":1.5},"fv":1},{"n":"gB2_raa","b":[521.6,145.04,10.8,0.0],"h":1,"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"gB2_rab","b":[532.4,134.24,0.0,10.8],"h":1,"g":"line","ln":{"c":"#000000","w":1.0},"fv":1},{"n":"gB2_Odot","b":[518.72,209.12,5.76,5.76],"h":1,"g":"ellipse","f":"#000000","ln":{"c":"#000000","w":0.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB2_O","b":[492.8,213.44,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"}},{"n":"gB2_pA","b":[489.2,104.0,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB2_pT","b":[703.04,119.84,43.2,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"T"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"gB2_r","b":[449.6,158.72,72.0,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"gB2_d","b":[563.71,138.77,86.4,28.8],"h":1,"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}}]},"G1":{"slide":21,"name":"Sectors & Arcs","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Arc length, perimeter and area"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,100.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"The diagram shows a sector of a circle, radius 7 cm, angle 45\u00b0."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(a) Work out the arc length.   (b) Work out the perimeter."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(c) Work out the area.   Give answers to 1 d.p.  (5 marks)"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,320.0,376.56,140.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(a) Arc = 45/360 \u00d7 2 \u00d7 \u03c0 \u00d7 7 = 5.5 cm"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(b) Perimeter = 5.50 + 7 + 7 = 19.5 cm"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(c) Area = 45/360 \u00d7 \u03c0 \u00d7 7\u00b2 = 19.2 cm\u00b2"}],"e":{}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Area of a segment"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,86.4],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"The diagram shows a sector OAB, radius 5 cm, angle 60\u00b0."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"Work out the area of the shaded segment.  Give your answer to 3 s.f.  (4 marks)"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,320.0,380.88,140.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Sector = 60/360 \u00d7 \u03c0 \u00d7 5\u00b2 = 13.090 cm\u00b2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Triangle OAB = \u00bd \u00d7 5 \u00d7 5 \u00d7 sin 60\u00b0 = 10.825 cm\u00b2"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Segment = 13.090 - 10.825 = 2.26 cm\u00b2"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"sA_pie","b":[57.2,140.0,288.0,288.0],"g":"pie","av":{"adj1":12900000,"adj2":19500000},"ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"sApO","b":[179.6,285.44,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"sA_r","b":[90.23,246.0,79.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"7 cm"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"sA_t","b":[168.8,233.6,64.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"45\u00b0"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"sB_pie","b":[442.4,140.0,288.0,288.0],"g":"pie","av":{"adj1":12900000,"adj2":19500000},"f":"#d9c2d9","ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"sB_tri","b":[468.44,201.4,235.92,82.6],"g":"cust","path":[{"d":"M0.5000 1.0000 L0.0000 0.0000 L1.0000 0.0000 Z","nf":false,"ns":false}],"f":"#fffcf3","ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"sBpA","b":[432.44,179.8,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"sBpB","b":[697.16,179.8,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"sBpO","b":[564.8,285.44,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"sB_r","b":[475.43,246.0,79.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"5 cm"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"sB_t","b":[554.0,233.6,64.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"60\u00b0"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}}]},"G2":{"slide":22,"name":"Volume & Surface Area","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Composite solid: volume"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,126.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"A solid is a cone on top of a hemisphere, both of radius 2 cm."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"The height of the cone is 6 cm."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"Work out the volume of the solid.  Give your answer to 3 s.f.  (4 marks)"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"Cone = \u2153\u03c0r\u00b2h      Sphere = \u2074\u2044\u2083\u03c0r\u00b3"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,330.8,376.56,129.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Cone = \u2153 \u00d7 "},{"sz":14.0,"c":"#ff0000","t":"\u03c0 \u00d7 2\u00b2 \u00d7 6 = 8\u03c0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Hemisphere = \u00bd \u00d7 4/3 \u00d7 "},{"sz":14.0,"c":"#ff0000","t":"\u03c0 \u00d7 2\u00b3 = (16/3)\u03c0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Total = (40/3)"},{"sz":14.0,"c":"#ff0000","t":"\u03c0 = 41.9 "},{"sz":14.0,"c":"#ff0000","t":"cm\u00b3"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Surface area of a cone"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,100.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"A solid cone has base radius 5 cm and height 12 cm."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"Work out the total surface area.  Give your answer in terms of \u03c0.  (4 marks)"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"Curved surface area of a cone = \u03c0rl"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,320.0,380.88,140.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Slant height  l = \u221a(5\u00b2 + 12\u00b2) = 13 cm"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Curved surface = "},{"sz":15.0,"c":"#ff0000","t":"\u03c0 \u00d7 5 \u00d7 13 = 65\u03c0"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Base = "},{"sz":15.0,"c":"#ff0000","t":"\u03c0 \u00d7 5\u00b2 = 25\u03c0"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Total = 90"},{"sz":15.0,"c":"#ff0000","t":"\u03c0 "},{"sz":15.0,"c":"#ff0000","t":"cm\u00b2"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"vaL","b":[107.6,158.0,68.4,86.4],"g":"line","ln":{"c":"#000000","w":2.0},"fh":1},{"n":"vaR","b":[176.0,158.0,68.4,86.4],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"vaBase","b":[107.6,228.56,136.8,31.68],"g":"ellipse","ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"vaHemi","b":[107.6,244.4,136.8,68.4],"g":"cust","path":[{"d":"M0.0000 0.0000 L0.0043 0.1305 L0.0170 0.2588 L0.0381 0.3827 L0.0670 0.5000 L0.1033 0.6088 L0.1464 0.7071 L0.1956 0.7934 L0.2500 0.8660 L0.3087 0.9239 L0.3706 0.9659 L0.4347 0.9914 L0.5000 1.0000 L0.5653 0.9914 L0.6294 0.9659 L0.6913 0.9239 L0.7500 0.8660 L0.8044 0.7934 L0.8536 0.7071 L0.8967 0.6088 L0.9330 0.5000 L0.9619 0.3827 L0.9830 0.2588 L0.9957 0.1305 L1.0000 0.0000","nf":false,"ns":false}],"ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"vaAxis","b":[176.0,158.0,0.0,86.4],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"}},{"n":"vaRad","b":[176.0,244.4,68.4,0.0],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"vA_r","b":[179.6,240.8,72.0,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"2 cm"}],"e":{"sz":15.0,"b":1,"c":"#000000"}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vA_h","b":[75.2,186.8,79.2,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"r","r":[{"sz":15.0,"b":1,"c":"#000000","t":"6 cm"}],"e":{"sz":15.0,"b":1,"c":"#000000"}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"r"}},{"n":"vbL","b":[507.2,143.6,79.2,129.6],"g":"line","ln":{"c":"#000000","w":2.0},"fh":1},{"n":"vbR","b":[586.4,143.6,79.2,129.6],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"vbBase","b":[507.2,255.2,158.4,36.0],"g":"ellipse","ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"vbAxis","b":[586.4,143.6,0.0,129.6],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"}},{"n":"vbRad","b":[586.4,273.2,79.2,0.0],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"vB_r","b":[590.0,291.2,93.6,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"5 cm"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vB_h","b":[590.0,194.0,86.4,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"c":"#000000","t":"12 cm"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"l"}}]},"G3":{"slide":23,"name":"Similar Shapes","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Similar solids"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,100.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"Two cylinders are mathematically similar."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"Their surface areas are 6 cm\u00b2 and 54 cm\u00b2."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"The smaller one has volume 7 cm\u00b3.  Work out the volume of the larger one.  (4 marks)"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,320.0,376.56,140.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Area scale factor = 54 \u00f7 6 = 9"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Length scale factor = \u221a(9) = 3"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Volume scale factor = (3)\u00b3 = 27"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Volume = 7 \u00d7 27 = 189 cm\u00b3"}],"e":{}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Similar triangles"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,86.4],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"DE is parallel to BC."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"AD = 8 cm,  DB = 3 cm,  DE = 4 cm,  AE = 11 cm."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(a) Work out BC.     (b) Work out EC.   (4 marks)"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,320.0,380.88,140.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Triangles ADE and ABC are similar (DE parallel to BC)"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Scale factor = AB \u00f7 AD = 11 \u00f7 8 = 11/8"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(a) BC = 4 \u00d7 11/8 = 5.5 cm"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(b) AC = 11 \u00d7 11/8 = 15.125,   EC = 4.125 cm"}],"e":{}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"csTop","b":[50.0,173.84,64.8,18.72],"g":"ellipse","ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"csBot","b":[50.0,248.0,64.8,9.36],"g":"cust","path":[{"d":"M0.0000 0.0000 L0.0043 0.1305 L0.0170 0.2588 L0.0381 0.3827 L0.0670 0.5000 L0.1033 0.6088 L0.1464 0.7071 L0.1956 0.7933 L0.2500 0.8660 L0.3087 0.9239 L0.3706 0.9659 L0.4347 0.9914 L0.5000 1.0000 L0.5653 0.9914 L0.6294 0.9659 L0.6913 0.9239 L0.7500 0.8660 L0.8044 0.7933 L0.8536 0.7071 L0.8967 0.6088 L0.9330 0.5000 L0.9619 0.3827 L0.9830 0.2588 L0.9957 0.1305 L1.0000 0.0000","nf":false,"ns":false}],"ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"csL","b":[50.0,183.2,0.0,64.8],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"csR","b":[114.8,183.2,0.0,64.8],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"clTop","b":[190.4,119.12,129.6,34.56],"g":"ellipse","ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"clBot","b":[190.4,248.0,129.6,17.28],"g":"cust","path":[{"d":"M0.0000 0.0000 L0.0043 0.1305 L0.0170 0.2588 L0.0381 0.3827 L0.0670 0.5000 L0.1033 0.6088 L0.1464 0.7071 L0.1956 0.7934 L0.2500 0.8660 L0.3087 0.9239 L0.3706 0.9659 L0.4347 0.9914 L0.5000 1.0000 L0.5653 0.9914 L0.6294 0.9659 L0.6913 0.9239 L0.7500 0.8660 L0.8044 0.7934 L0.8536 0.7071 L0.8967 0.6088 L0.9330 0.5000 L0.9619 0.3827 L0.9830 0.2588 L0.9957 0.1305 L1.0000 0.0000","nf":false,"ns":false}],"ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"clL","b":[190.4,136.4,0.0,111.6],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"clR","b":[320.0,136.4,0.0,111.6],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"simS1","b":[24.8,269.6,122.4,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"b":1,"c":"#000000","t":"SA = 6 cm\u00b2"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"simV1","b":[24.8,292.64,122.4,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"b":1,"c":"#000000","t":"V = 7 cm\u00b3"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"simS2","b":[190.4,269.6,136.8,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"b":1,"c":"#000000","t":"SA = 54 cm\u00b2"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"simV2","b":[190.4,292.64,136.8,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"b":1,"c":"#000000","t":"V = ?"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"stAB","b":[449.6,129.2,122.4,172.8],"g":"line","ln":{"c":"#000000","w":2.0},"fh":1},{"n":"stBC","b":[449.6,302.0,266.4,0.0],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"stCA","b":[572.0,129.2,144.0,172.8],"g":"line","ln":{"c":"#000000","w":2.0},"fh":1,"fv":1},{"n":"stDE","b":[516.92,206.96,119.88,0.0],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"stpA","b":[550.4,96.8,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"stpB","b":[413.6,298.4,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"stpC","b":[708.8,298.4,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"stpD","b":[477.32,192.56,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"D"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"stpE","b":[633.2,192.56,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"E"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"tAD","b":[482.02,134.95,72.0,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"8 cm"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"tDB","b":[420.82,221.35,72.0,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"3 cm"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"tDE","b":[540.86,208.4,72.0,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"4 cm"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"tAE","b":[593.29,132.94,72.0,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"11 cm"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}}]},"G4":{"slide":24,"name":"Vectors","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Vectors in a triangle"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,100.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"OA = a and OB = b.   M is the midpoint of AB."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"P is on OA with  OP : PA = 4 : 3."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"Find, in terms of a and b:   (a) AB     (b) OM     (c) PM     (4 marks)"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,316.4,376.56,144.0],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(a) AB = AO + OB = -a + b"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(b) OM = OA + \u00bdAB = a + \u00bd(-a + b) = \u00bda + \u00bdb"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(c) OP = (4/7)a"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"     PM = PO + OM = -(4/7)a + \u00bda + \u00bdb = -(1/14)a + \u00bdb"}],"e":{}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Vectors in a parallelogram"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,100.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"OABC is a parallelogram.  OA = a,  OC = c."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"D is on AB with  AD : DB = 2 : 3.   E is the midpoint of BC."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"Find, in terms of a and c:   (a) OB    (b) OD    (c) DE     (4 marks)"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,316.4,380.88,144.0],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(a) OB = a + c        (AB = OC = c)"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(b) AD = (2/5)c,   OD = a + (2/5)c"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(c) DB = (3/5)c,   BE = \u00bdBC = -\u00bda"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"     DE = DB + BE = (3/5)c - \u00bda"}],"e":{}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"vOA","b":[60.8,136.4,79.2,151.2],"g":"line","ln":{"c":"#000000","w":2.0,"t":"triangle"},"fv":1},{"n":"vOB","b":[60.8,287.6,266.4,0.0],"g":"line","ln":{"c":"#000000","w":2.0,"t":"triangle"}},{"n":"vAB","b":[140.0,136.4,187.2,151.2],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"vOM","b":[60.8,212.0,172.8,75.6],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"},"fv":1},{"n":"vPM","b":[109.9,193.86,123.7,18.14],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"}},{"n":"vpO","b":[24.8,284.0,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"vpA","b":[118.4,104.0,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"vpB","b":[320.0,284.0,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"vpM","b":[222.8,181.76,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"M"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"vpP","b":[70.3,179.46,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"P"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"vla","b":[103.86,206.95,28.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"a"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vlb","b":[179.6,291.2,28.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"b"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vRat","b":[24.8,136.4,108.0,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":13.0,"i":1,"c":"#000000","t":"OP : PA = 4 : 3"}],"e":{}}],"d":{"sz":13.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"wOA","b":[435.2,158.0,57.6,129.6],"g":"line","ln":{"c":"#000000","w":2.0,"t":"triangle"},"fv":1},{"n":"wOC","b":[435.2,287.6,237.6,0.0],"g":"line","ln":{"c":"#000000","w":2.0,"t":"triangle"}},{"n":"wAB","b":[492.8,158.0,237.6,0.0],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"wCB","b":[672.8,158.0,57.6,129.6],"g":"line","ln":{"c":"#000000","w":2.0},"fv":1},{"n":"wDE","b":[587.84,158.0,113.76,64.8],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"}},{"n":"wOD","b":[435.2,158.0,152.64,129.6],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"},"fv":1},{"n":"wpO","b":[399.2,284.0,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"wpA","b":[460.4,127.76,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"wpB","b":[723.2,132.8,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"wpC","b":[658.4,289.04,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"wpD","b":[566.24,125.6,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"D"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"wpE","b":[698.0,212.0,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"E"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"wla","b":[468.02,216.59,28.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"a"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"wlc","b":[539.6,291.2,28.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"c"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vRat2","b":[636.8,136.4,136.8,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":13.0,"i":1,"c":"#000000","t":"AD : DB = 2 : 3"}],"e":{}}],"d":{"sz":13.0,"i":1,"c":"#000000"},"al":"l"}}]},"G5":{"slide":25,"name":"Enlargement","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Div2","b":[8.6,232.16,772.2,0.0],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"Num1","b":[14.0,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"1"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q1","b":[46.4,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Triangle T has vertices (4, 1),  (2, 3),  (3, 3)."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Enlarge T by scale factor -3, centre (0, 1)."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Write down the new vertices.  (3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans1","b":[14.0,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Multiply each distance from the centre by -3 (the other side of C)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(4, 1) is 4 right from the centre  \u2192  (-12, 1)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(2, 3) is 2 right, 2 up from the centre  \u2192  (-6, -5)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(3, 3) is 3 right, 2 up from the centre  \u2192  (-9, -5)"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num2","b":[397.76,4.64,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"2"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q2","b":[430.16,4.64,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Shape S has vertices (8, 2),  (2, 4),  (4, -2)."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Enlarge S by scale factor \u00bd, centre (0, -2)."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(2 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans2","b":[397.76,116.24,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Halve each distance from the centre (0, -2)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(8, 2)  \u2192  (4, 0)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(2, 4)  \u2192  (1, 1)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(4, -2)  \u2192  (2, -2)"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num3","b":[14.0,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"3"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q3","b":[46.4,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A(2, 1) maps to A'(4, 3)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"B(4, 1) maps to B'(10, 3)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Find the scale factor and the centre of enlargement.  (3 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans3","b":[14.0,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"AB goes 2 across, 0 up;  A'B' goes 6 across, 0 up"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Scale factor = 3"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Draw lines A'A and B'B and extend them - they meet at the centre"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Centre = (1, 0)"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"Num4","b":[397.76,237.2,28.8,27.36],"g":"rect","f":"#990099","tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ffffff","t":"4"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ffffff"},"al":"c"}},{"n":"Q4","b":[430.16,237.2,342.0,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A solid has volume 10 cm\u00b3."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"It is enlarged by scale factor 4."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the volume of the enlarged solid.  (2 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"Ans4","b":[397.76,348.8,374.4,111.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Volume scale factor = 4\u00b3 = 64"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"New volume = 10 \u00d7 64 = 640 cm\u00b3"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}}]},"S1":{"slide":26,"name":"Probability & Trees","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Tree diagram (with replacement)"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,93.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"5 red and 6 blue counters. One is taken and replaced, then a second is taken."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(a) Complete the tree diagram.  (b) P(both the same colour)?  (c) P(at least one red)?   (5 marks)"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,363.2,376.56,97.2],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(b) RR + BB = 5/11 \u00d7 5/11 + 6/11 \u00d7 6/11 = 61/121"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(c) 1 - P(no red) = 1 - 6/11 \u00d7 6/11 = 85/121"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Without replacement"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,93.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A box has 14 sweets: 3 are lemon and the rest are orange."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Jo takes two sweets at random WITHOUT replacement."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out P(both sweets are the same flavour).  (4 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,168.8,380.88,291.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":17.0,"c":"#ff0000","t":"P(LL) = 3/14 \u00d7 2/13 = 6/182"}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#ff0000","t":"P(OO) = 11/14 \u00d7 10/13 = 110/182"}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#ff0000","t":"P(same) = 116/182 = 58/91"}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#ff0000","t":"(the second fraction goes down by 1 - no replacement)"}],"e":{}}],"d":{"sz":17.0,"c":"#ff0000"},"al":"l"}},{"n":"tr1","b":[39.2,190.4,115.2,54.0],"g":"line","ln":{"c":"#000000","w":1.75},"fv":1},{"n":"tr2","b":[39.2,244.4,115.2,54.0],"g":"line","ln":{"c":"#000000","w":1.75}},{"n":"tr3","b":[194.0,165.2,90.0,25.2],"g":"line","ln":{"c":"#000000","w":1.75},"fv":1},{"n":"tr4","b":[194.0,190.4,90.0,25.2],"g":"line","ln":{"c":"#000000","w":1.75}},{"n":"tr5","b":[194.0,273.2,90.0,25.2],"g":"line","ln":{"c":"#000000","w":1.75},"fv":1},{"n":"tr6","b":[194.0,298.4,90.0,25.2],"g":"line","ln":{"c":"#000000","w":1.75}},{"n":"trL0","b":[154.4,177.44,43.2,25.92],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":13.0,"c":"#000000","t":"Red"}],"e":{}}],"d":{"sz":13.0,"c":"#000000"},"al":"l"}},{"n":"trL1","b":[154.4,285.44,43.2,25.92],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":13.0,"c":"#000000","t":"Blue"}],"e":{}}],"d":{"sz":13.0,"c":"#000000"},"al":"l"}},{"n":"trM0","b":[286.16,152.24,43.2,25.92],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":13.0,"c":"#000000","t":"Red"}],"e":{}}],"d":{"sz":13.0,"c":"#000000"},"al":"l"}},{"n":"trM1","b":[286.16,202.64,43.2,25.92],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":13.0,"c":"#000000","t":"Blue"}],"e":{}}],"d":{"sz":13.0,"c":"#000000"},"al":"l"}},{"n":"trM2","b":[286.16,260.24,43.2,25.92],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":13.0,"c":"#000000","t":"Red"}],"e":{}}],"d":{"sz":13.0,"c":"#000000"},"al":"l"}},{"n":"trM3","b":[286.16,310.64,43.2,25.92],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":13.0,"c":"#000000","t":"Blue"}],"e":{}}],"d":{"sz":13.0,"c":"#000000"},"al":"l"}},{"n":"trH1","b":[68.0,125.6,115.2,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":12.0,"i":1,"c":"#000000","t":"1st counter"}],"e":{}}],"d":{"sz":12.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"trH2","b":[233.6,125.6,115.2,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":12.0,"i":1,"c":"#000000","t":"2nd counter"}],"e":{}}],"d":{"sz":12.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"AnsTr1","b":[64.4,187.16,54.0,25.92],"h":1,"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"b":1,"c":"#ff0000","t":"5/11"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#ff0000"},"al":"l"}},{"n":"AnsTr2","b":[64.4,275.0,54.0,25.92],"h":1,"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"b":1,"c":"#ff0000","t":"6/11"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#ff0000"},"al":"l"}},{"n":"AnsTr3","b":[206.6,147.56,54.0,25.92],"h":1,"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"b":1,"c":"#ff0000","t":"5/11"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#ff0000"},"al":"l"}},{"n":"AnsTr4","b":[206.6,206.6,54.0,25.92],"h":1,"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"b":1,"c":"#ff0000","t":"6/11"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#ff0000"},"al":"l"}},{"n":"AnsTr5","b":[206.6,255.56,54.0,25.92],"h":1,"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"b":1,"c":"#ff0000","t":"5/11"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#ff0000"},"al":"l"}},{"n":"AnsTr6","b":[206.6,314.6,54.0,25.92],"h":1,"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"b":1,"c":"#ff0000","t":"6/11"}],"e":{}}],"d":{"sz":14.0,"b":1,"c":"#ff0000"},"al":"l"}},{"n":"trBl0","b":[68.0,212.36,46.8,0.0],"g":"line","ln":{"c":"#999999","w":0.75}},{"n":"trBl1","b":[68.0,300.2,46.8,0.0],"g":"line","ln":{"c":"#999999","w":0.75}},{"n":"trBl2","b":[210.2,172.76,46.8,0.0],"g":"line","ln":{"c":"#999999","w":0.75}},{"n":"trBl3","b":[210.2,231.8,46.8,0.0],"g":"line","ln":{"c":"#999999","w":0.75}},{"n":"trBl4","b":[210.2,280.76,46.8,0.0],"g":"line","ln":{"c":"#999999","w":0.75}},{"n":"trBl5","b":[210.2,339.8,46.8,0.0],"g":"line","ln":{"c":"#999999","w":0.75}}]},"S2":{"slide":27,"name":"Venn Diagrams","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Reading a Venn diagram"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"The Venn diagram shows information about 32 students."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"A = studies Art,  B = studies Biology.   One student is chosen at random."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"Find:  (a) P(A \u2229 B)   (b) P(A \u222a B)'   (c) P(A | B)    (4 marks)"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,323.6,376.56,136.8],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(a) P(A \u2229 B) = 4/32 = 1/8   (in both)"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(b) Outside both circles:  10/32 = 5/16"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(c) Only look inside B (8 students):  P(A | B) = 4/8 = 1/2"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Venn diagram with algebra"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"In a group of 39 people, 10 have a dog (D) and 22 have a cat (C)."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"9 have neither.  x have both."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(a) Find x.   (b) A dog owner is chosen at random. Find P(they also have a cat).  (4 marks)"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,323.6,380.88,136.8],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(a) (10 - x) + x + (22 - x) + 9 = 39"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"     41 - x = 39,   x = 2"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(b) Dog owners = 10,  with a cat too = 2"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"     P = 2/10 = 1/5"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"vA_Box","b":[28.4,143.6,345.6,165.6],"g":"rect","ln":{"c":"#000000","w":1.5},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"vA_C1","b":[96.8,163.47,125.86,125.86],"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"vA_C2","b":[179.74,163.47,125.86,125.86],"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"vA_L1","b":[89.6,147.2,36.0,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"vA_L2","b":[284.0,147.2,36.0,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"vA_Xi","b":[32.0,145.76,28.8,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"\u03be"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"vA_a","b":[99.95,212.0,56.64,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"14"}],"e":{"sz":15.0,"b":1,"c":"#000000"}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vA_ab","b":[172.4,212.0,57.6,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"4"}],"e":{"sz":15.0,"b":1,"c":"#000000"}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vA_b","b":[245.82,212.0,56.64,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"4"}],"e":{"sz":15.0,"b":1,"c":"#000000"}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vA_o","b":[309.2,278.96,61.2,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"r","r":[{"sz":15.0,"b":1,"c":"#000000","t":"10"}],"e":{"sz":15.0,"b":1,"c":"#000000"}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"r"}},{"n":"vB_Box","b":[413.6,143.6,349.2,165.6],"g":"rect","ln":{"c":"#000000","w":1.5},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"vB_C1","b":[483.37,163.47,125.86,125.86],"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"vB_C2","b":[567.18,163.47,125.86,125.86],"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"vB_L1","b":[476.17,147.2,36.0,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"c":"#000000","t":"D"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"vB_L2","b":[671.43,147.2,36.0,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"vB_Xi","b":[417.2,145.76,28.8,25.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"\u03be"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"vB_a","b":[486.51,212.0,56.64,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"10 - x"}],"e":{"sz":15.0,"b":1,"c":"#000000"}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vB_ab","b":[559.4,212.0,57.6,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"x"}],"e":{"sz":15.0,"b":1,"c":"#000000"}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vB_b","b":[633.25,212.0,56.64,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"22 - x"}],"e":{"sz":15.0,"b":1,"c":"#000000"}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"vB_o","b":[698.0,278.96,61.2,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"r","r":[{"sz":15.0,"b":1,"c":"#000000","t":"9"}],"e":{"sz":15.0,"b":1,"c":"#000000"}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"r"}}]},"S3":{"slide":28,"name":"Histograms","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Frequency density"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,208.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"The table shows how long some people waited."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"Time, t (minutes)    Frequency"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"  0 < t \u2264 10              60"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"  10 < t \u2264 15              5"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"  15 < t \u2264 20              5"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"  20 < t \u2264 40              80"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(a) Work out the frequency density for each class."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(b) Estimate how many waited between 12 and 30 minutes.  (4 marks)"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,316.4,376.56,144.0],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(a) FD = frequency \u00f7 class width:  60/10 = 6,  5/5 = 1,  5/5 = 1,  80/20 = 4"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(b) 12 to 15: 1 \u00d7 3 = 3,   15 to 20: 5,   20 to 30: 4 \u00d7 10 = 40"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"     Estimate = 48 people"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Reading a histogram"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,90.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"The histogram shows the masses, m kg, of some parcels."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(a) How many parcels are there?"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(b) Estimate how many have a mass between 6 kg and 22 kg.  (4 marks)"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,359.6,380.88,100.8],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":13.0,"c":"#ff0000","t":"(a) Frequency = FD \u00d7 width:  2.5 \u00d7 10 = 25,  2 \u00d7 5 = 10,  5 \u00d7 5 = 25,  4.5 \u00d7 10 = 45,  3.5 \u00d7 20 = 70"}],"e":{}},{"al":"l","r":[{"sz":13.0,"c":"#ff0000","t":"     Total = 175"}],"e":{}},{"al":"l","r":[{"sz":13.0,"c":"#ff0000","t":"(b) 6 to 10: 2.5 \u00d7 4 = 10,   10 to 20: 35,   20 to 22: 4.5 \u00d7 2 = 9"}],"e":{}},{"al":"l","r":[{"sz":13.0,"c":"#ff0000","t":"     Estimate = 54"}],"e":{"sz":13.0,"c":"#ff0000"}}],"d":{"sz":13.0,"c":"#ff0000"},"al":"l"}},{"n":"grid1","b":[446.0,284.0,302.4,0.0],"g":"line","ln":{"c":"#999999","w":0.75}},{"n":"hy1","b":[413.6,273.2,28.8,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"r","r":[{"sz":12.0,"c":"#000000","t":"2"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"r"}},{"n":"grid2","b":[446.0,237.2,302.4,0.0],"g":"line","ln":{"c":"#999999","w":0.75}},{"n":"hy2","b":[413.6,226.4,28.8,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"r","r":[{"sz":12.0,"c":"#000000","t":"4"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"r"}},{"n":"grid3","b":[446.0,190.4,302.4,0.0],"g":"line","ln":{"c":"#999999","w":0.75}},{"n":"hy3","b":[413.6,179.6,28.8,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"r","r":[{"sz":12.0,"c":"#000000","t":"6"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"r"}},{"n":"grid4","b":[446.0,143.6,302.4,0.0],"g":"line","ln":{"c":"#999999","w":0.75}},{"n":"hy4","b":[413.6,132.8,28.8,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"r","r":[{"sz":12.0,"c":"#000000","t":"8"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"r"}},{"n":"hb1","b":[446.0,272.3,60.48,58.5],"g":"rect","f":"#d9c2d9","ln":{"c":"#000000","w":1.5},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"hb2","b":[506.48,284.0,30.24,46.8],"g":"rect","f":"#d9c2d9","ln":{"c":"#000000","w":1.5},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"hb3","b":[536.72,213.8,30.24,117.0],"g":"rect","f":"#d9c2d9","ln":{"c":"#000000","w":1.5},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"hb4","b":[566.96,225.5,60.48,105.3],"g":"rect","f":"#d9c2d9","ln":{"c":"#000000","w":1.5},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"hb5","b":[627.44,248.9,120.96,81.9],"g":"rect","f":"#d9c2d9","ln":{"c":"#000000","w":1.5},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"hX","b":[446.0,330.8,313.2,0.0],"g":"line","ln":{"c":"#000000","w":1.75,"t":"triangle"}},{"n":"hY","b":[446.0,129.2,0.0,201.6],"g":"line","ln":{"c":"#000000","w":1.75,"t":"triangle"},"fv":1},{"n":"hxt0","b":[446.0,330.8,0.0,4.32],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"hxl0","b":[428.0,334.4,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"0"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"hxt10","b":[506.48,330.8,0.0,4.32],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"hxl10","b":[488.48,334.4,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"10"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"hxt15","b":[536.72,330.8,0.0,4.32],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"hxl15","b":[518.72,334.4,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"15"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"hxt20","b":[566.96,330.8,0.0,4.32],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"hxl20","b":[548.96,334.4,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"20"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"hxt30","b":[627.44,330.8,0.0,4.32],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"hxl30","b":[609.44,334.4,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"30"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"hxt40","b":[687.92,330.8,0.0,4.32],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"hxl40","b":[669.92,334.4,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"40"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"hxt50","b":[748.4,330.8,0.0,4.32],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"hxl50","b":[730.4,334.4,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"50"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"hYt","b":[332.24,227.12,158.4,20.16],"rot":270.0,"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":12.0,"i":1,"c":"#000000","t":"Frequency density"}],"e":{}}],"d":{"sz":12.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"hl1","b":[451.24,251.3,50.0,20.0],"tx":{"an":"t","ins":[1.44,0.0,1.44,0.0],"p":[{"al":"c","r":[{"sz":13.0,"b":1,"c":"#660066","t":"2.5"}],"e":{"sz":13.0,"b":1,"c":"#660066"}}],"d":{"sz":13.0,"b":1,"c":"#660066"},"al":"c"}},{"n":"hl2","b":[496.6,263.0,50.0,20.0],"tx":{"an":"t","ins":[1.44,0.0,1.44,0.0],"p":[{"al":"c","r":[{"sz":13.0,"b":1,"c":"#660066","t":"2"}],"e":{"sz":13.0,"b":1,"c":"#660066"}}],"d":{"sz":13.0,"b":1,"c":"#660066"},"al":"c"}},{"n":"hl3","b":[526.84,192.8,50.0,20.0],"tx":{"an":"t","ins":[1.44,0.0,1.44,0.0],"p":[{"al":"c","r":[{"sz":13.0,"b":1,"c":"#660066","t":"5"}],"e":{"sz":13.0,"b":1,"c":"#660066"}}],"d":{"sz":13.0,"b":1,"c":"#660066"},"al":"c"}},{"n":"hl4","b":[572.2,204.5,50.0,20.0],"tx":{"an":"t","ins":[1.44,0.0,1.44,0.0],"p":[{"al":"c","r":[{"sz":13.0,"b":1,"c":"#660066","t":"4.5"}],"e":{"sz":13.0,"b":1,"c":"#660066"}}],"d":{"sz":13.0,"b":1,"c":"#660066"},"al":"c"}},{"n":"hl5","b":[662.92,227.9,50.0,20.0],"tx":{"an":"t","ins":[1.44,0.0,1.44,0.0],"p":[{"al":"c","r":[{"sz":13.0,"b":1,"c":"#660066","t":"3.5"}],"e":{"sz":13.0,"b":1,"c":"#660066"}}],"d":{"sz":13.0,"b":1,"c":"#660066"},"al":"c"}}]},"S4":{"slide":29,"name":"Box Plots & Mean","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Box plots"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,93.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"The box plot shows the test scores of class A."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(a) Write down the median and work out the IQR."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(b) Class B: median 10,  IQR 8.  Compare the two classes.  (4 marks)"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,316.4,376.56,144.0],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(a) Median = 8,   IQR = 18 - 5 = 13"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(b) Class B did better on average - higher median (10 v 8)"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"     Class B were more consistent - smaller IQR (8 v 13)"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#660066","t":"Estimated mean from a table"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#660066"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,44.64],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(a) Estimate the mean waiting time."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(b) Why is it only an estimate?   (4 marks)"}],"e":{"sz":16.0,"c":"#000000"}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,291.2,380.88,169.2],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Midpoint = halfway through each class"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"f \u00d7 x for each row, then add up"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"Mean = \u03a3fx \u00f7 \u03a3f = 755 \u00f7 35 = 21.6 minutes"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#ff0000","t":"(b) We do not know the exact times - we used the midpoints"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"l"}},{"n":"bpAx","b":[39.2,262.4,316.8,0.0],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"bpT0","b":[39.2,262.4,0.0,5.76],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"bpL0","b":[21.2,268.16,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"0"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"bpT10","b":[92.0,262.4,0.0,5.76],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"bpL10","b":[74.0,268.16,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"10"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"bpT20","b":[144.8,262.4,0.0,5.76],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"bpL20","b":[126.8,268.16,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"20"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"bpT30","b":[197.6,262.4,0.0,5.76],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"bpL30","b":[179.6,268.16,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"30"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"bpT40","b":[250.4,262.4,0.0,5.76],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"bpL40","b":[232.4,268.16,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"40"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"bpT50","b":[303.2,262.4,0.0,5.76],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"bpL50","b":[285.2,268.16,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"50"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"bpT60","b":[356.0,262.4,0.0,5.76],"g":"line","ln":{"c":"#000000","w":1.0}},{"n":"bpL60","b":[338.0,268.16,36.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":12.0,"c":"#000000","t":"60"}],"e":{}}],"d":{"sz":12.0,"c":"#000000"},"al":"c"}},{"n":"bpt5","b":[65.6,262.4,0.0,3.6],"g":"line","ln":{"c":"#000000","w":0.75}},{"n":"bpt15","b":[118.4,262.4,0.0,3.6],"g":"line","ln":{"c":"#000000","w":0.75}},{"n":"bpt25","b":[171.2,262.4,0.0,3.6],"g":"line","ln":{"c":"#000000","w":0.75}},{"n":"bpt35","b":[224.0,262.4,0.0,3.6],"g":"line","ln":{"c":"#000000","w":0.75}},{"n":"bpt45","b":[276.8,262.4,0.0,3.6],"g":"line","ln":{"c":"#000000","w":0.75}},{"n":"bpt55","b":[329.6,262.4,0.0,3.6],"g":"line","ln":{"c":"#000000","w":0.75}},{"n":"bpXt","b":[255.2,286.16,108.0,20.16],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":12.0,"i":1,"c":"#000000","t":"Score"}],"e":{}}],"d":{"sz":12.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"bpWL","b":[49.76,201.2,15.84,0.0],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"bpBox","b":[65.6,176.0,68.64,50.4],"g":"rect","f":"#d9c2d9","ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"bpMed","b":[81.44,176.0,0.0,50.4],"g":"line","ln":{"c":"#000000","w":2.5}},{"n":"bpWR","b":[134.24,201.2,73.92,0.0],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"bpMin","b":[49.76,184.0,0.0,34.4],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"bpMax","b":[208.16,184.0,0.0,34.4],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"tblMean","b":[400.64,78.8,372.96,201.6],"g":"tbl","tbl":{"cols":[115.2,90.0,82.8,84.96],"rows":[{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":13.0,"b":1,"c":"#000000","t":"Time, t (min)"}],"e":{}}],"d":{"sz":13.0,"b":1,"c":"#000000"},"al":"c"},"f":"#d9c2d9","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":13.0,"b":1,"c":"#000000","t":"Frequency f"}],"e":{}}],"d":{"sz":13.0,"b":1,"c":"#000000"},"al":"c"},"f":"#d9c2d9","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{"sz":13.0,"b":1,"c":"#000000"}}],"d":{"sz":13.0,"b":1,"c":"#000000"},"al":"c"},"f":"#d9c2d9","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{"sz":13.0,"b":1,"c":"#000000"}}],"d":{"sz":13.0,"b":1,"c":"#000000"},"al":"c"},"f":"#d9c2d9","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]},{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"0 < t \u2264 10"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"6"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]},{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"10 < t \u2264 20"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"15"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]},{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"20 < t \u2264 30"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"3"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]},{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"30 < t \u2264 40"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"7"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]},{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"40 < t \u2264 50"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"4"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]},{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"Total"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":" "}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]}],"fr":true}},{"n":"AnsTblMean","b":[400.64,78.8,372.96,201.6],"h":1,"g":"tbl","tbl":{"cols":[115.2,90.0,82.8,84.96],"rows":[{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":13.0,"b":1,"c":"#000000","t":"Time, t (min)"}],"e":{}}],"d":{"sz":13.0,"b":1,"c":"#000000"},"al":"c"},"f":"#d9c2d9","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":13.0,"b":1,"c":"#000000","t":"Frequency f"}],"e":{}}],"d":{"sz":13.0,"b":1,"c":"#000000"},"al":"c"},"f":"#d9c2d9","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":13.0,"b":1,"c":"#000000","t":"Midpoint x"}],"e":{}}],"d":{"sz":13.0,"b":1,"c":"#000000"},"al":"c"},"f":"#d9c2d9","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":13.0,"b":1,"c":"#000000","t":"f \u00d7 x"}],"e":{}}],"d":{"sz":13.0,"b":1,"c":"#000000"},"al":"c"},"f":"#d9c2d9","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]},{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"0 < t \u2264 10"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"6"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#ff0000","t":"5"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#ff0000","t":"30"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]},{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"10 < t \u2264 20"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"15"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#ff0000","t":"15"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#ff0000","t":"225"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]},{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"20 < t \u2264 30"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"3"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#ff0000","t":"25"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#ff0000","t":"75"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]},{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"30 < t \u2264 40"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"7"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#ff0000","t":"35"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#ff0000","t":"245"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]},{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"40 < t \u2264 50"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#000000","t":"4"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#ff0000","t":"45"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"c":"#ff0000","t":"180"}],"e":{"sz":15.0,"c":"#ff0000"}}],"d":{"sz":15.0,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]},{"h":28.8,"c":[{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"Total"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ff0000","t":"35"}],"e":{"sz":15.0,"b":1,"c":"#ff0000"}}],"d":{"sz":15.0,"b":1,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ff0000","t":" "}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"},{"tx":{"an":"t","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#ff0000","t":"755"}],"e":{"sz":15.0,"b":1,"c":"#ff0000"}}],"d":{"sz":15.0,"b":1,"c":"#ff0000"},"al":"c"},"f":"#fffcf3","mar":{"marT":1.44,"marB":1.44},"an":"ctr"}]}],"fr":true}}]},"PS1":{"slide":30,"name":"Problem Solving 1","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"QA","b":[14.0,3.2,374.4,126.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#000000","t":"A solid cone has base radius 8 cm and height 28 cm."}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#000000","t":"A cone of height 21 cm is cut off the top, parallel to the base, leaving a frustum."}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#000000","t":"(a) Work out the radius of the top of the frustum."}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#000000","t":"(b) Work out the volume of the frustum to 3 s.f.     (5 marks)"}],"e":{"sz":14.0,"c":"#000000"}}],"d":{"sz":14.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,330.8,376.56,129.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(a) Small cone is similar to the large cone."}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     Scale factor = 21 \u00f7 28 = 3/4"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     Top radius = 8 \u00d7 3/4 = 6 cm"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(b) Large cone = 1/3 \u00d7 \u03c0 \u00d7 8\u00b2 \u00d7 28 = (1792/3)\u03c0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     Small cone = 1/3 \u00d7 \u03c0 \u00d7 6\u00b2 \u00d7 21 = 252\u03c0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     Frustum = (1036/3)\u03c0 = 1080 cm\u00b3"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"QB","b":[398.48,3.2,378.72,126.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#000000","t":"The diagram shows a rectangle.  Its area is 45 cm\u00b2."}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#000000","t":"(a) Show that  2x\u00b2 + 7x - 60 = 0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#000000","t":"(b) Work out the perimeter of the rectangle.     (6 marks)"}],"e":{"sz":14.0,"c":"#000000"}}],"d":{"sz":14.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,320.0,380.88,140.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(a) (2x - 3)(x + 5) = 45"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     2x\u00b2 + 10x - 3x - 15 = 45"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     2x\u00b2 + 7x - 60 = 0"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(b) (x - 4)(2x + 15) = 0,   x = 4"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     (x = -15/2 gives negative lengths)"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     Length = 5 cm,  width = 9 cm"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     Perimeter = 2(5 + 9) = 28 cm"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"NoteP1","b":[14.0,132.8,216.0,21.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":13.0,"i":1,"c":"#000000","t":"Volume of a cone = \u2153\u03c0r\u00b2h"}],"e":{}}],"d":{"sz":13.0,"i":1,"c":"#000000"},"al":"l"}},{"n":"coneL","b":[42.8,161.6,79.2,118.8],"g":"line","ln":{"c":"#000000","w":2.0},"fh":1},{"n":"coneR","b":[122.0,161.6,79.2,118.8],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"coneBase","b":[42.8,260.24,158.4,40.32],"g":"ellipse","ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"coneCut","b":[86.36,206.42,71.28,17.28],"g":"ellipse","ln":{"c":"#000000","w":1.5,"d":"dash"},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"coneAxis","b":[122.0,161.6,0.0,118.8],"g":"line","ln":{"c":"#000000","w":1.0,"d":"dash"}},{"n":"coneRad","b":[122.0,280.4,79.2,0.0],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"pR","b":[122.0,299.84,115.2,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"8 cm"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"dimHs","b":[237.2,161.6,0.0,53.46],"g":"line","ln":{"c":"#000000","w":1.25,"h":"triangle","t":"triangle"}},{"n":"dimH","b":[298.4,161.6,0.0,118.8],"g":"line","ln":{"c":"#000000","w":1.25,"h":"triangle","t":"triangle"}},{"n":"dimTop","b":[129.2,161.6,180.0,0.0],"g":"line","ln":{"c":"#999999","w":0.75,"d":"dash"}},{"n":"dimCut","b":[161.24,215.06,86.76,0.0],"g":"line","ln":{"c":"#999999","w":0.75,"d":"dash"}},{"n":"dimBase","b":[204.8,280.4,104.4,0.0],"g":"line","ln":{"c":"#999999","w":0.75,"d":"dash"}},{"n":"pHs","b":[172.4,173.93,63.36,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"r","r":[{"sz":15.0,"b":1,"c":"#000000","t":"21 cm"}],"e":{"sz":15.0,"b":1,"c":"#000000"}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"r"}},{"n":"pH","b":[302.0,206.6,86.4,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"b":1,"c":"#000000","t":"28 cm"}],"e":{"sz":15.0,"b":1,"c":"#000000"}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"rect","b":[464.0,165.2,201.6,115.2],"g":"rect","ln":{"c":"#000000","w":2.25},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"pLen","b":[464.0,130.64,201.6,30.24],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":18.0,"b":1,"c":"#000000","t":"(2x - 3) cm"}],"e":{"sz":18.0,"b":1,"c":"#000000"}}],"d":{"sz":18.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"pWid","b":[671.36,207.68,108.0,30.24],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":18.0,"b":1,"c":"#000000","t":"(x + 5) cm"}],"e":{"sz":18.0,"b":1,"c":"#000000"}}],"d":{"sz":18.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"pArea","b":[464.0,206.96,201.6,31.68],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":18.0,"c":"#000000","t":"Area = 45 cm\u00b2"}],"e":{"sz":18.0,"c":"#000000"}}],"d":{"sz":18.0,"c":"#000000"},"al":"c"}}],"steps":1},"PS2":{"slide":31,"name":"Problem Solving 2","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"QA","b":[14.0,3.2,374.4,158.4],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"In a club, the ratio of boys to girls is 2 : 5."}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"7 more boys and 7 more girls join.  The ratio is now 1 : 2."}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"How many boys and girls were in the club at the start?"}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"(4 marks, calculator)"}],"e":{"sz":17.0,"c":"#000000"}}],"d":{"sz":17.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,168.8,376.56,291.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Boys = 2k,  girls = 5k"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(2k + 7) : (5k + 7) = 1 : 2"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"2(2k + 7) = 1(5k + 7)    (cross-multiply)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"4k + 14 = 5k + 7"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"k = 7"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Boys = 14,   girls = 35"}],"e":{"sz":16.0,"c":"#ff0000"}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}},{"n":"QB","b":[398.48,3.2,378.72,158.4],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"There are n sweets in a bag.  5 are orange."}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"Two sweets are taken without replacement.  P(both orange) = 5/68."}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"(a) Show that  n\u00b2 - n - 272 = 0     (b) Find n."}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"(6 marks, non-calculator)"}],"e":{"sz":17.0,"c":"#000000"}}],"d":{"sz":17.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,168.8,380.88,291.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(a) 5/n \u00d7 4/(n - 1) = 5/68"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"     20/(n(n - 1)) = 5/68"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"     5n(n - 1) = 1360,   n(n - 1) = 272"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"     n\u00b2 - n - 272 = 0"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(b) (n - 17)(n + 16) = 0"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"     n = 17   (n cannot be negative)"}],"e":{"sz":16.0,"c":"#ff0000"}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}}],"steps":1},"PS3":{"slide":32,"name":"Problem Solving 3","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"QA","b":[14.0,3.2,374.4,158.4],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"Each interior angle of a regular polygon is 5 times"}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"the size of each exterior angle."}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"(a) How many sides does it have?   (b) Find the sum of the interior angles.  (5 marks)"}],"e":{"sz":17.0,"c":"#000000"}}],"d":{"sz":17.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,168.8,376.56,291.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(a) Exterior = e,  interior = 5e"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"     6e = 180\u00b0,   e = 30\u00b0"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"     Sides = 360 \u00f7 30 = 12"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(b) Sum = (n - 2) \u00d7 180 = 10 \u00d7 180 = 1800\u00b0"}],"e":{"sz":16.0,"c":"#ff0000"}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}},{"n":"QB","b":[398.48,3.2,378.72,93.6],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"A box is a cuboid 14 cm by 13 cm by 14 cm."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(a) Will a rod of length 23 cm fit inside?"}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"(b) Find the angle the longest rod makes with the base.  (5 marks)"}],"e":{"sz":15.0,"c":"#000000"}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,320.0,380.88,140.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(a) Base diagonal\u00b2 = 14\u00b2 + 13\u00b2 = 365"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     Longest rod\u00b2 = 365 + 14\u00b2 = 561"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     Longest rod = 23.69 cm  - YES, the 23 cm rod fits"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"(b) tan \u03b8 = 14 \u00f7 19.105"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"     \u03b8 = 36.2\u00b0"}],"e":{"sz":14.0,"c":"#ff0000"}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"cubAB","b":[428.0,273.2,187.2,0.0],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"cubBF","b":[615.2,165.2,0.0,108.0],"g":"line","ln":{"c":"#000000","w":2.0},"fv":1},{"n":"cubFE","b":[428.0,165.2,187.2,0.0],"g":"line","ln":{"c":"#000000","w":2.0},"fh":1},{"n":"cubEA","b":[428.0,165.2,0.0,108.0],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"cubBC","b":[615.2,230.0,68.4,43.2],"g":"line","ln":{"c":"#000000","w":2.0},"fv":1},{"n":"cubFG","b":[615.2,122.0,68.4,43.2],"g":"line","ln":{"c":"#000000","w":2.0},"fv":1},{"n":"cubEH","b":[428.0,122.0,68.4,43.2],"g":"line","ln":{"c":"#000000","w":2.0},"fv":1},{"n":"cubHG","b":[496.4,122.0,187.2,0.0],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"cubCG","b":[683.6,122.0,0.0,108.0],"g":"line","ln":{"c":"#000000","w":2.0},"fv":1},{"n":"cubAD","b":[428.0,230.0,68.4,43.2],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"},"fv":1},{"n":"cubDC","b":[496.4,230.0,187.2,0.0],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"}},{"n":"cubDH","b":[496.4,122.0,0.0,108.0],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"},"fv":1},{"n":"cubAC","b":[428.0,230.0,255.6,43.2],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"},"fv":1},{"n":"cubAG","b":[428.0,122.0,255.6,151.2],"g":"line","ln":{"c":"#990099","w":2.25},"fv":1},{"n":"cubPA","b":[392.0,269.6,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPB","b":[600.8,273.2,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPC","b":[677.84,222.8,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"C"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPD","b":[471.2,199.76,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"D"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPE","b":[392.0,143.6,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"E"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPF","b":[597.2,134.96,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"F"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPG","b":[676.4,96.8,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"G"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"cubPH","b":[467.6,91.76,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":14.0,"c":"#000000","t":"H"}],"e":{}}],"d":{"sz":14.0,"c":"#000000"},"al":"c"}},{"n":"kL","b":[464.0,276.8,115.2,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"14 cm"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"kW","b":[658.04,248.0,86.4,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"c":"#000000","t":"13 cm"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"l"}},{"n":"kH","b":[692.24,161.6,86.4,28.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"c":"#000000","t":"14 cm"}],"e":{"sz":16.0,"b":1,"c":"#000000"}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"l"}}],"steps":1},"PS4":{"slide":33,"name":"Problem Solving 4","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"QA","b":[14.0,3.2,374.4,136.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"In triangle ABC, BC = 13 cm and angle ACB = 42\u00b0."}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"The area of the triangle is 52.2 cm\u00b2."}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"(a) Work out AC.   (b) Work out AB.   Give answers to 3 s.f.  (6 marks)"}],"e":{"sz":17.0,"c":"#000000"}}],"d":{"sz":17.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,158.0,376.56,302.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(a) Area = \u00bdab sin C"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"     52.2 = 0.5 \u00d7 13 \u00d7 AC \u00d7 sin 42\u00b0"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"     AC = 52.2 \u00f7 (0.5 \u00d7 13 \u00d7 sin 42\u00b0) = 12.0 cm"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(b) AB\u00b2 = 13\u00b2 + 12.002\u00b2 - 2 \u00d7 13 \u00d7 12.002 \u00d7 cos 42\u00b0 = 81.15"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"     AB = 9.01 cm"}],"e":{"sz":16.0,"c":"#ff0000"}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}},{"n":"QB","b":[398.48,3.2,378.72,136.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"The radius of a circle is increased by 15%."}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"Work out the percentage increase in the area."}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"(3 marks)"}],"e":{"sz":17.0,"c":"#000000"}}],"d":{"sz":17.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,158.0,380.88,302.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Area = \u03c0r\u00b2, so area multiplier = (radius multiplier)\u00b2"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Area multiplier = 1.15\u00b2 = 1.3225"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"32.25% increase"}],"e":{"sz":16.0,"c":"#ff0000"}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}}],"steps":1},"PS5":{"slide":34,"name":"Problem Solving 5","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"QA","b":[14.0,3.2,374.4,126.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"A cylindrical tank has radius 35 cm and height 110 cm."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"It is 1/3 full.  Water flows in at 7 litres per minute."}],"e":{}},{"al":"l","r":[{"sz":15.0,"c":"#000000","t":"How long to fill it?  Give minutes and seconds.  (5 marks)    1 litre = 1000 cm\u00b3"}],"e":{}}],"d":{"sz":15.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,302.0,376.56,158.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Volume = \u03c0 \u00d7 35\u00b2 \u00d7 110 = 423329.6 cm\u00b3 = 423.330 litres"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Still to fill = 2/3 \u00d7 423.330 = 282.220 litres"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Time = 282.220 \u00f7 7 = 40.3171 minutes"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"0.3171 \u00d7 60 = 19 seconds"}],"e":{}},{"al":"l","r":[{"sz":14.0,"c":"#ff0000","t":"Time = 40 minutes 19 seconds"}],"e":{}}],"d":{"sz":14.0,"c":"#ff0000"},"al":"l"}},{"n":"QB","b":[398.48,3.2,378.72,158.4],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"Ali invests \u00a34000 at 5% compound interest per year."}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"After how many whole years will it first be worth more than \u00a36200?"}],"e":{}},{"al":"l","r":[{"sz":17.0,"c":"#000000","t":"(3 marks)"}],"e":{}}],"d":{"sz":17.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,168.8,380.88,291.6],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Multiplier = 1.05.   Value after n years = 4000 \u00d7 1.05"},{"sz":16.0,"bl":1,"c":"#ff0000","t":"n"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Year 8:  4000 \u00d7 1.05"},{"sz":16.0,"bl":1,"c":"#ff0000","t":"8"},{"sz":16.0,"c":"#ff0000","t":" = \u00a35,909.82  (not yet)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Year 9:  4000 \u00d7 1.05"},{"sz":16.0,"bl":1,"c":"#ff0000","t":"9"},{"sz":16.0,"c":"#ff0000","t":" = \u00a36,205.31  > \u00a36200"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Answer: 9 years"}],"e":{}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}},{"n":"tkTop","b":[111.2,147.2,144.0,36.0],"g":"ellipse","ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"tkBot","b":[111.2,262.4,144.0,18.0],"g":"cust","path":[{"d":"M0.0000 0.0000 L0.0043 0.1305 L0.0170 0.2588 L0.0381 0.3827 L0.0670 0.5000 L0.1033 0.6088 L0.1464 0.7071 L0.1956 0.7934 L0.2500 0.8660 L0.3087 0.9239 L0.3706 0.9659 L0.4347 0.9914 L0.5000 1.0000 L0.5653 0.9914 L0.6294 0.9659 L0.6913 0.9239 L0.7500 0.8660 L0.8044 0.7934 L0.8536 0.7071 L0.8967 0.6088 L0.9330 0.5000 L0.9619 0.3827 L0.9830 0.2588 L0.9957 0.1305 L1.0000 0.0000","nf":false,"ns":false}],"ln":{"c":"#000000","w":2.0},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"tkL","b":[111.2,165.2,0.0,97.2],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"tkR","b":[255.2,165.2,0.0,97.2],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"tkRad","b":[183.2,165.2,72.0,0.0],"g":"line","ln":{"c":"#000000","w":1.5}},{"n":"tkR","b":[183.2,132.8,86.4,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":15.0,"b":1,"c":"#000000","t":"35 cm"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"tkH","b":[260.96,201.2,86.4,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":15.0,"b":1,"c":"#000000","t":"110 cm"}],"e":{}}],"d":{"sz":15.0,"b":1,"c":"#000000"},"al":"l"}}],"steps":1},"PS6":{"slide":35,"name":"Problem Solving 6","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"QA","b":[14.0,3.2,374.4,136.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A runner runs 322 m (nearest metre) in 27.9 s (1 d.p.)."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(a) Find the upper and lower bounds of the speed to 4 d.p."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(b) Give the speed to a suitable accuracy.  Explain.  (5 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,158.0,376.56,302.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Distance 321.5 to 322.5,   time 27.85 to 27.95"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(a) UB = 322.5 \u00f7 27.85 = 11.5799 m/s"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"     LB = 321.5 \u00f7 27.95 = 11.5027 m/s"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(b) Both round to 12 m/s (2 s.f.), so speed = 12 m/s"}],"e":{}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}},{"n":"QB","b":[398.48,3.2,378.72,136.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(a) A PIN has 5 digits (0-9), repeats allowed. How many PINs?"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(b) 21 people each shake hands once with everyone else. How many handshakes?"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"(c) A menu has 5 starters, 6 mains, 4 desserts. How many 3-course meals?  (5 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,158.0,380.88,302.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(a) 10 choices for each digit:  10"},{"sz":16.0,"bl":1,"c":"#ff0000","t":"5"},{"sz":16.0,"c":"#ff0000","t":" = 100,000"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(b) 21 \u00d7 20 = 420,  each counted twice:  210"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(c) 5 \u00d7 6 \u00d7 4 = 120"}],"e":{}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}}],"steps":1},"PS7":{"slide":36,"name":"Problem Solving 7","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"QA","b":[14.0,3.2,374.4,136.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Paint is mixed: blue and white in the ratio 3 : 7."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Ella needs 70 litres of the mixed paint.  Paint comes in 4 litre tins"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"costing \u00a317.35 each (either colour).  How much will the tins cost?  (4 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,158.0,376.56,302.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Total parts = 10,   1 part = 70 \u00f7 10 = 7 litres"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Blue = 21 litres  \u2192  6 tins     White = 49 litres  \u2192  13 tins"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"(round UP - you cannot buy part of a tin)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Cost = 19 \u00d7 \u00a317.35 = \u00a3329.65"}],"e":{}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}},{"n":"QB","b":[398.48,3.2,378.72,136.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A square has side (3x - 3) cm."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"A rectangle is (2x + 2) cm by (x + 1) cm."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"They have the same perimeter.  Which has the bigger area, and by how much?  (5 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,158.0,380.88,302.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Square:  4(3x - 3) = 12x - 12"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Rectangle:  2(2x + 2 + x + 1) = 6x + 6"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"12x - 12 = 6x + 6  \u2192  6x = 18  \u2192  x = 3"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Square = 6\u00b2 = 36 cm\u00b2     Rectangle = 8 \u00d7 4 = 32 cm\u00b2"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Square is bigger by 4 cm\u00b2"}],"e":{}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}}],"steps":1},"H1":{"slide":37,"name":"Horrible 1","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#c00000","t":"Algebraic fractions: simplify"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#c00000"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,158.4],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"Simplify fully"}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"(4x\u00b2 + 31x + 21) / (x\u00b2 - 49)"}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"(3 marks)"}],"e":{}}],"d":{"sz":18.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,158.0,376.56,302.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"WAY IN:  factorise the top AND the bottom, then cancel."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] Bottom:  x\u00b2 - 49 = (x + 7)(x - 7)   (difference of two squares)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] Top:  (x + 7)(4x + 3)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[A1] Cancel (x + 7):   (4x + 3) / (x - 7)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"Even just factorising the bottom gets you a mark!"}],"e":{}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#c00000","t":"Algebraic fractions: solve"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#c00000"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,158.4],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"Solve"}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"3/(x + 2) + 5/(x + 3) = 1"}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"Give your answers to 2 decimal places.  (5 marks)"}],"e":{}}],"d":{"sz":18.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,158.0,380.88,302.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"WAY IN:  multiply EVERY term by (x + 2)(x + 3)."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] 3(x + 3) + 5(x + 2) = (x + 2)(x + 3)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] 8x + 19 = x\u00b2 + 5x + 6"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[A1] x\u00b2 - 3x - 13 = 0"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] x = (3 \u00b1 \u221a61) \u00f7 2"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[A1] x = 5.41  or  x = -2.41"}],"e":{}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}}],"steps":1},"H2":{"slide":38,"name":"Horrible 2","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#c00000","t":"Vector proof"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#c00000"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,108.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"OA = a,  OB = b.   P is on OA with OP : PA = 1 : 1."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Q is on AB with AQ : QB = 1 : 1."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Prove that PQ is parallel to OB.  (4 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,287.6,376.56,172.8],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"WAY IN:  write down AB first - that is usually the first mark."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] AB = -a + b"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] PA = (1/2)a,    AQ = (1/2)(-a + b)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] PQ = PA + AQ = (1/2)a - (1/2)a + (1/2)b"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[A1] PQ = (1/2)b, a multiple of b, so PQ is parallel to OB"}],"e":{}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#c00000","t":"Recurring decimal proof"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#c00000"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,144.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"Prove that the recurring decimal"}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"0.7686868...   (68 recurring)"}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"= 761/990     (3 marks)"}],"e":{}}],"d":{"sz":18.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,158.0,380.88,302.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"WAY IN:  let x = the decimal, then multiply by 10 and by 1000."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] x = 0.76868...      10x = 7.6868...      1000x = 768.6868..."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] 1000x - 10x:   990x = 768 - 7 = 761"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[A1] x = 761/990 = 761/990"}],"e":{}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}},{"n":"hOA","b":[53.6,143.6,86.4,115.2],"g":"line","ln":{"c":"#000000","w":2.0,"t":"triangle"},"fv":1},{"n":"hOB","b":[53.6,258.8,273.6,0.0],"g":"line","ln":{"c":"#000000","w":2.0,"t":"triangle"}},{"n":"hAB","b":[140.0,143.6,187.2,115.2],"g":"line","ln":{"c":"#000000","w":2.0}},{"n":"hPQ","b":[101.12,195.44,151.2,17.28],"g":"line","ln":{"c":"#000000","w":1.5,"d":"dash"}},{"n":"hpO","b":[17.6,253.04,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"hpA","b":[118.4,111.2,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"hpB","b":[320.0,253.04,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"hpP","b":[61.52,181.04,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"P"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"hpQ","b":[243.68,185.36,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"Q"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"hla","b":[77.36,223.52,28.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"a"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"hlb","b":[176.0,262.4,28.8,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"b":1,"c":"#000000","t":"b"}],"e":{}}],"d":{"sz":16.0,"b":1,"c":"#000000"},"al":"c"}},{"n":"hRat","b":[183.2,118.4,201.6,43.2],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":12.0,"i":1,"c":"#000000","t":"OP : PA = 1 : 1      AQ : QB = 1 : 1"}],"e":{}}],"d":{"sz":12.0,"i":1,"c":"#000000"},"al":"l"}}],"steps":1},"H3":{"slide":39,"name":"Horrible 3","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#c00000","t":"Tangent to a circle"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#c00000"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,100.8],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"P(2, 1) lies on the circle  x\u00b2 + y\u00b2 = 5."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"The tangent at P meets the axes at A and B."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#000000","t":"Work out the area of triangle OAB.  (5 marks)"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,269.6,376.56,190.8],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"WAY IN:  gradient of the radius OP - that is a mark on its own."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] Gradient OP = 1/2"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] Tangent gradient = -2   (perpendicular: negative reciprocal)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] y - 1 = -2(x - 2)  \u2192  2x + y = 5"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] Meets axes at (5/2, 0) and (0, 5)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[A1] Area = \u00bd \u00d7 5/2 \u00d7 5 = 25/4"}],"e":{}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#c00000","t":"Surds: rationalise"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#c00000"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,144.0],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"Show that"}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"(4 + \u221a3) / (6 - \u221a3)"}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"can be written as  (a + b\u221a3) / c  where a, b and c are integers.  (3 marks)"}],"e":{}}],"d":{"sz":18.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,158.0,380.88,302.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"WAY IN:  multiply top and bottom by the bottom with the sign changed:  (6 + \u221a3)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] Top:  (4 + \u221a3)(6 + \u221a3) = 24 + 4\u221a3 + 6\u221a3 + 3"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] Bottom:  (6 - \u221a3)(6 + \u221a3) = 36 - 3 = 33"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[A1] = (27 + 10\u221a3) / 33"}],"e":{}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}},{"n":"hx","b":[24.8,197.6,345.6,0.0],"g":"line","ln":{"c":"#000000","w":1.25,"t":"triangle"}},{"n":"hy","b":[96.8,100.4,0.0,140.4],"g":"line","ln":{"c":"#000000","w":1.25,"t":"triangle"},"fv":1},{"n":"hc","b":[47.84,148.64,97.92,97.92],"g":"ellipse","ln":{"c":"#000000","w":1.75},"tx":{"an":"ctr","ins":[7.2,3.6,7.2,3.6],"p":[{"al":"c","r":[],"e":{}}],"d":{"sz":18},"al":"c"}},{"n":"htan","b":[78.89,126.46,123.37,83.21],"g":"line","ln":{"c":"#000000","w":1.75}},{"n":"hOP","b":[96.8,157.01,27.38,40.59],"g":"line","ln":{"c":"#000000","w":1.25,"d":"dash"},"fv":1},{"n":"hpP","b":[115.54,131.81,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"P"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"hpO","b":[62.24,196.16,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"O"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"hpA","b":[162.75,199.04,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"A"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}},{"n":"hpB","b":[60.8,124.14,43.2,28.8],"tx":{"an":"ctr","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"c","r":[{"sz":16.0,"c":"#000000","t":"B"}],"e":{}}],"d":{"sz":16.0,"c":"#000000"},"al":"c"}}],"steps":1},"H4":{"slide":40,"name":"Horrible 4","shapes":[{"n":"Div1","b":[392.0,-0.4,0.0,465.12],"g":"line","ln":{"c":"#000000","w":2.75}},{"n":"TitleA","b":[14.0,3.2,376.56,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#c00000","t":"Probability: form an equation"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#c00000"},"al":"l"}},{"n":"QA","b":[14.0,30.56,374.4,158.4],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"A bag has 8 green counters and n blue counters."}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"Two are taken without replacement.  P(both blue) = 5/39."}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"Work out the value of n.  (5 marks)"}],"e":{"sz":18.0,"c":"#000000"}}],"d":{"sz":18.0,"c":"#000000"},"al":"l"}},{"n":"AnsA","b":[11.84,158.0,376.56,302.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"WAY IN:  write the probability with n in it - draw a tree if it helps."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] Total = n + 8.   P(BB) = n/(n + 8) \u00d7 (n - 1)/(n + 7)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] 39n(n - 1) = 5(n + 8)(n + 7)"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] 34n\u00b2 - 114n - 280 = 0"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[A1] Solve (formula or factorise):  n = 5"}],"e":{"sz":16.0,"c":"#ff0000"}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}},{"n":"TitleB","b":[398.48,3.2,380.88,27.36],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"b":1,"u":1,"c":"#c00000","t":"Composite functions"}],"e":{}}],"d":{"sz":16.0,"b":1,"u":1,"c":"#c00000"},"al":"l"}},{"n":"QB","b":[398.48,30.56,378.72,158.4],"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"f(x) = 3x + 4        g(x) = x\u00b2"}],"e":{}},{"al":"l","r":[{"sz":18.0,"c":"#000000","t":"Solve  fg(x) = gf(x).     (4 marks)"}],"e":{"sz":18.0,"c":"#000000"}}],"d":{"sz":18.0,"c":"#000000"},"al":"l"}},{"n":"AnsB","b":[396.32,158.0,380.88,302.4],"h":1,"g":"rect","f":"#fffcf3","ln":{"c":"#ff0000","w":1.25},"tx":{"an":"t","ins":[3.6,2.16,3.6,2.16],"p":[{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"WAY IN:  write out fg(x) and gf(x) separately first - each one is a mark."}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] fg(x) = f(x\u00b2) = 3x\u00b2 + 4"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] gf(x) = (3x + 4)\u00b2 = 9x\u00b2 + 24x + 16"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[M1] 6x\u00b2 + 24x + 12 = 0"}],"e":{}},{"al":"l","r":[{"sz":16.0,"c":"#ff0000","t":"[A1] x = -0.59   or   x = -3.41   (2 d.p.)"}],"e":{"sz":16.0,"c":"#ff0000"}}],"d":{"sz":16.0,"c":"#ff0000"},"al":"l"}}],"steps":1}}};
