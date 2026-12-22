// Year 11 Split Retrieval: generated from Mr Allen's PowerPoint macros (VBA transpiled to JavaScript).
// Do not edit by hand: rebuild with tools/vba2js.py.
const Y11=(()=>{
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
function showgrp() { } function setpos() { } function setcell() { }
function mv(a, b) { return '|Q' + a + '=Q' + b + '|Ans' + a + '=Ans' + b + '|'; }
function surds(n) { n = clng(n); let k = 1, m = n; for (let f = Math.floor(Math.sqrt(n) + 0.5); f >= 2; f--) { if (m % (f * f) === 0) { k = f; m = Math.trunc(n / (f * f)); break; } } return m === 1 ? String(k) : k === 1 ? '√' + m : k + '√' + m; }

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

function s(v) {
  let __r = "";
  if ((vartype(v)==vbstring)) {
    __r = v;
  } else {
    __r = nm(cdbl(v));
  }
  return __r;
}

function ch(k, ...a) {
  k = clng(k);
  let __r = undefined;
  __r = a[(k-1)];
  return __r;
}

function pick(...a) {
  let __r = undefined;
  __r = a[int((rnd()*((ubound(a)+1))))];
  return __r;
}

function mx(a, b) {
  let __r = 0;
  if ((a>b)) {
    __r = a;
  } else {
    __r = b;
  }
  return __r;
}

function mixed(n, d) {
  n = clng(n);
  d = clng(d);
  let g = 0, w = 0, r = 0, ng = false, s = "", __r = "";
  g = clng(gcd(n,d));
  n = clng(idiv(n,g));
  d = clng(idiv(d,g));
  ng = ((n<0));
  n = clng(abs(n));
  w = clng(idiv(n,d));
  r = clng(vmod(n,d));
  if ((r==0)) {
    s = cstr(w);
  } else if ((w==0)) {
    s = cat(r,"/",d);
  } else {
    s = cat(w," ",r,"/",d);
  }
  if (ng) {
    s = cat("-",s);
  }
  __r = s;
  return __r;
}

function pf(n) {
  n = clng(n);
  let p = 0, e = 0, s = "", __r = "";
  p = clng(2);
  D1: while ((n>1)) {
    e = clng(0);
    D2: while ((vmod(n,p)==0)) {
      n = clng(idiv(n,p));
      e = clng((e+1));
    }
    if ((e>0)) {
      if ((s!="")) {
        s = cat(s,tx());
      }
      s = cat(s,p);
      if ((e>1)) {
        s = cat(s,"^{",e,"}");
      }
    }
    p = clng((p+1));
  }
  if ((s=="")) {
    s = "1";
  }
  __r = s;
  return __r;
}

function pflist(n) {
  n = clng(n);
  let p = 0, s = "", __r = "";
  p = clng(2);
  D1: while ((n>1)) {
    D2: while ((vmod(n,p)==0)) {
      n = clng(idiv(n,p));
      if ((s!="")) {
        s = cat(s,tx());
      }
      s = cat(s,p);
    }
    p = clng((p+1));
  }
  __r = s;
  return __r;
}

function stdf(m, e) {
  e = clng(e);
  let __r = "";
  __r = cat(nm(m),tx(),"10^{",e,"}");
  return __r;
}

function intlist(lo, hi) {
  lo = clng(lo);
  hi = clng(hi);
  let i = 0, s = "", _ef1 = undefined, __r = "";
  F1: for (i = lo, _eF1 = hi; i<=_eF1; i += 1) {
    if ((s!="")) {
      s = cat(s,", ");
    }
    s = cat(s,i);
  }
  __r = s;
  return __r;
}

function coef(c, v) {
  c = clng(c);
  let __r = "";
  if ((c==1)) {
    __r = v;
  } else if ((c==(-1))) {
    __r = cat("-",v);
  } else {
    __r = cat(c,v);
  }
  return __r;
}

function clock(m) {
  m = clng(m);
  let __r = "";
  __r = cat((idiv(m,60)),":",format(vmod(m,60),"00"));
  return __r;
}

function hm(m) {
  m = clng(m);
  let h = 0, mm = 0, hs = "", ms = "", __r = "";
  h = clng(idiv(m,60));
  mm = clng(vmod(m,60));
  if ((h==1)) {
    hs = "1 hour";
  } else if ((h>1)) {
    hs = cat(h," hours");
  }
  if ((mm>0)) {
    ms = cat(mm," minutes");
  }
  if (((hs!="")&&(ms!=""))) {
    __r = cat(hs," ",ms);
  } else {
    __r = cat(hs,ms);
  }
  if ((__r=="")) {
    __r = "0 minutes";
  }
  return __r;
}

function r1(x) {
  let p = 0, __r = 0;
  if ((x==0)) {
    __r = 0;
    return __r;
  }
  p = clng(int(((log(abs(x))/log(10))+0.000000001)));
  __r = (roundto((x/Math.pow(10,p)),0)*Math.pow(10,p));
  return __r;
}

function countsum(n1, n2, t) {
  n1 = clng(n1);
  n2 = clng(n2);
  t = clng(t);
  let i = 0, j = 0, _ef1 = undefined, _ef2 = undefined, __r = 0;
  F1: for (i = 1, _eF1 = n1; i<=_eF1; i += 1) {
    F2: for (j = 1, _eF2 = n2; j<=_eF2; j += 1) {
      if (((i+j)==t)) {
        __r = clng((__r+1));
      }
    }
  }
  return __r;
}

function countgt(n1, n2, u) {
  n1 = clng(n1);
  n2 = clng(n2);
  u = clng(u);
  let i = 0, j = 0, _ef1 = undefined, _ef2 = undefined, __r = 0;
  F1: for (i = 1, _eF1 = n1; i<=_eF1; i += 1) {
    F2: for (j = 1, _eF2 = n2; j<=_eF2; j += 1) {
      if (((i+j)>u)) {
        __r = clng((__r+1));
      }
    }
  }
  return __r;
}

function xy(a, b) {
  a = clng(a);
  b = clng(b);
  let __r = "";
  __r = cat(coef(a,"x"),term(b,1,"y",false));
  return __r;
}

function sortarr(v) {
  let i = 0, j = 0, t = 0, _ef1 = undefined, _ef2 = undefined;
  F1: for (i = lbound(v), _eF1 = (ubound(v)-1); i<=_eF1; i += 1) {
    F2: for (j = lbound(v), _eF2 = ((ubound(v)-1)-((i-lbound(v)))); j<=_eF2; j += 1) {
      if ((v[j]>v[(j+1)])) {
        t = v[j];
        v[j] = v[(j+1)];
        v[(j+1)] = t;
      }
    }
  }
}

function joinarr(v) {
  let i = 0, s = "", _ef1 = undefined, __r = "";
  F1: for (i = lbound(v), _eF1 = ubound(v); i<=_eF1; i += 1) {
    if ((s!="")) {
      s = cat(s,", ");
    }
    s = cat(s,nm(v[i]));
  }
  __r = s;
  return __r;
}

function sorts(...a) {
  let v = [], i = 0, _ef1 = undefined, __r = "";
  v = newarr(ubound(a),0);
  F1: for (i = 0, _eF1 = ubound(a); i<=_eF1; i += 1) {
    v[i] = cdbl(a[i]);
  }
  sortarr(v);
  __r = joinarr(v);
  return __r;
}

function shufs(...a) {
  let v = [], i = 0, j = 0, t = 0, _ef1 = undefined, _ef2 = undefined, __r = "";
  v = newarr(ubound(a),0);
  F1: for (i = 0, _eF1 = ubound(a); i<=_eF1; i += 1) {
    v[i] = cdbl(a[i]);
  }
  F2: for (i = ubound(v), _eF2 = 1; i>=_eF2; i += (-1)) {
    j = clng(int((rnd()*((i+1)))));
    t = v[i];
    v[i] = v[j];
    v[j] = t;
  }
  __r = joinarr(v);
  return __r;
}

function medianv(...a) {
  let v = [], i = 0, n = 0, _ef1 = undefined, __r = 0;
  n = clng((ubound(a)+1));
  v = newarr((n-1),0);
  F1: for (i = 0, _eF1 = (n-1); i<=_eF1; i += 1) {
    v[i] = cdbl(a[i]);
  }
  sortarr(v);
  if ((vmod(n,2)==1)) {
    __r = v[idiv(n,2)];
  } else {
    __r = (((v[(idiv(n,2)-1)]+v[idiv(n,2)]))/2);
  }
  return __r;
}

function fracw(n, d) {
  n = clng(n);
  d = clng(d);
  let s = "", __r = "";
  s = cat(n,"/",d);
  if ((frac(n,d)==s)) {
    __r = s;
  } else {
    __r = cat(s," = ",frac(n,d));
  }
  return __r;
}

function page_p01() {
  gmap = cat(mv("1","1"),mv("3","3"));
  new_n1();
  gmap = cat(mv("1","2"),mv("2","4"));
  newn1();
  gmap = "";
}

function page_p02() {
  gmap = cat(mv("1","1"),mv("3","3"));
  new_n2();
  gmap = cat(mv("1","2"),mv("2","4"));
  newn2();
  gmap = "";
}

function page_p03() {
  gmap = cat(mv("1","1"),mv("3","3"));
  new_n5();
  gmap = cat(mv("3","2"),mv("4","4"));
  newn2();
  gmap = "";
}

function page_p04() {
  gmap = cat(mv("1","1"),mv("2","3"));
  new_n3();
  gmap = cat(mv("1","2"),mv("3","4"));
  newn4();
  gmap = "";
}

function page_p05() {
  gmap = cat(mv("1","1"),mv("2","3"));
  new_n4();
  gmap = cat(mv("4","2"),mv("2","4"));
  newn4();
  gmap = "";
}

function page_p06() {
  gmap = cat(mv("1","1"),mv("4","3"));
  new_n6();
  gmap = cat(mv("1","2"),mv("3","4"));
  newn3();
  gmap = "";
}

function page_p07() {
  gmap = cat(mv("2","1"),mv("3","3"));
  new_n6();
  gmap = cat(mv("2","2"),mv("4","4"));
  newn3();
  gmap = "";
}

function page_p08() {
  gmap = cat(mv("1","1"),mv("2","3"));
  new_r1();
  gmap = cat(mv("1","2"),mv("2","4"));
  newn5();
  gmap = "";
}

function page_p09() {
  gmap = cat(mv("1","1"),mv("3","3"));
  new_r2();
  gmap = cat(mv("3","2"),mv("4","4"));
  newn5();
  gmap = "";
}

function page_p10() {
  gmap = cat(mv("1","1"),mv("2","3"));
  new_r3();
  gmap = cat(mv("2","2"),mv("3","4"));
  newn6();
  gmap = "";
}

function page_p11() {
  gmap = cat(mv("2","1"),mv("3","3"));
  new_a1();
  gmap = cat(mv("1","2"),mv("2","4"));
  newalg1();
  gmap = "";
}

function page_p12() {
  gmap = cat(mv("1","1"),mv("4","3"));
  new_a2();
  gmap = mv("3","2");
  newalg1();
  gmap = mv("4","4");
  newa5();
  gmap = "";
}

function page_p13() {
  gmap = cat(mv("1","1"),mv("2","3"));
  new_a3();
  gmap = mv("4","2");
  newalg1();
  gmap = mv("3","4");
  newa5();
  gmap = "";
}

function page_p14() {
  gmap = cat(mv("1","1"),mv("4","3"));
  new_a7();
  gmap = cat(mv("4","2"),mv("2","4"));
  newa2();
  gmap = "";
}

function page_p15() {
  gmap = cat(mv("1","1"),mv("2","3"));
  new_a6();
  gmap = cat(mv("3","2"),mv("4","4"));
  newa3();
  gmap = "";
}

function page_p16() {
  gmap = cat(mv("1","1"),mv("3","3"));
  new_a4();
  gmap = cat(mv("1","2"),mv("3","4"));
  newa4();
  gmap = "";
}

function page_p17() {
  gmap = cat(mv("1","1"),mv("3","3"));
  new_a5();
  gmap = cat(mv("2","2"),mv("3","4"));
  newa6();
  gmap = "";
}

function page_p18() {
  gmap = mv("4","1");
  new_g6();
  gmap = mv("4","3");
  new_g7();
  gmap = mv("B","2");
  newps3();
  gmap = mv("A","4");
  newps4();
  gmap = "";
}

function page_p19() {
  gmap = cat(mv("1","1"),mv("4","3"));
  new_g8();
  gmap = cat(mv("1","2"),mv("4","4"));
  newg5();
  gmap = "";
}

function page_p20() {
  gmap = cat(mv("1","1"),mv("2","3"));
  new_g2();
  gmap = mv("A","2");
  newps3();
  gmap = mv("B","4");
  newps4();
  gmap = "";
}

function page_p21() {
  gmap = mv("1","1");
  new_s1();
  gmap = mv("3","3");
  new_s2();
  gmap = cat(mv("2","2"),mv("4","4"));
  newx_stats67();
  gmap = "";
}

function page_p22() {
  gmap = mv("B","A");
  new_ps1();
  gmap = mv("A","B");
  newps2();
  gmap = "";
}

function page_p23() {
  gmap = mv("B","A");
  new_ps2();
  gmap = mv("A","B");
  newps7();
  gmap = "";
}

function page_p24() {
  gmap = mv("A","A");
  new_ps3();
  gmap = mv("A","B");
  newps5();
  gmap = "";
}

function page_p25() {
  gmap = mv("B","A");
  new_ps3();
  gmap = mv("A","B");
  newps6();
  gmap = "";
}

function page_p26() {
  gmap = mv("B","A");
  new_ps4();
  gmap = mv("B","B");
  newps2();
  gmap = "";
}

function page_p27() {
  gmap = mv("B","A");
  new_ps5();
  gmap = mv("B","B");
  newps7();
  gmap = "";
}

function page_p28() {
  gmap = mv("A","A");
  new_ps6();
  gmap = mv("B","B");
  newps5();
  gmap = "";
}

function page_p29() {
  gmap = mv("A","A");
  new_ps5();
  gmap = mv("B","B");
  newps6();
  gmap = "";
}

function page_p30() {
  gmap = mv("A","A");
  new_ps4();
  gmap = mv("B","B");
  newh4();
  gmap = "";
}

function newx_stats67() {
  let r = 0, b = 0, n = 0, nu = 0, de = 0, p = 0, m = 0, k = 0, l = 0, t1 = 0, t2 = 0, rm = 0, zi = 0;
  r = clng(randi(3,8));
  b = clng(randi(3,8));
  if ((r==b)) {
    b = clng((b+1));
  }
  n = clng((r+b));
  nu = clng(((r*((r-1)))+(b*((b-1)))));
  de = clng((n*((n-1))));
  sett("Q2",cat("A bag has ",r," red and ",b," blue counters.",nl(),"Two counters are taken at random without replacement.",nl(),"Work out the probability that both counters are the same colour.  (4 marks)"));
  sett("Ans2",cat("P(RR) = ",r,"/",n,tx(),((r-1)),"/",((n-1))," = ",(r*((r-1))),"/",de,nl(),"P(BB) = ",b,"/",n,tx(),((b-1)),"/",((n-1))," = ",(b*((b-1))),"/",de,nl(),"P(same) = P(RR) + P(BB) = ",nu,"/",de,iif((frac(nu,de)!=cat(cstr(nu),"/",cstr(de))),cat("  = ",frac(nu,de)),"")));
  zi = clng(0);
  D1: do {
    p = clng(randi(8,15));
    m = clng(randi(25,45));
    k = clng(randi(2,3));
    l = clng((m+randi(6,20)));
    t1 = clng((p*m));
    t2 = clng((t1-(k*l)));
    zi = clng((zi+1));
  } while ((((vmod(((t2*10)),((p-k)))!=0))&&(zi<5000)));
  rm = (t2/((p-k)));
  sett("Q4",cat("The mean age of ",p," people in a room is ",m," years.",nl(),k," people leave the room.",nl(),"The mean age of the people left is ",nm(rm)," years.",nl(),"Work out the mean age of the ",k," people who left.  (3 marks)"));
  sett("Ans4",cat("Total age before = ",p,tx(),m," = ",t1,nl(),"Total age after = ",((p-k)),tx(),nm(rm)," = ",t2,nl(),"The ",k," who left:  ",t1," - ",t2," = ",(k*l),nl(),"Mean = ",(k*l),dv(),k," = ",l," years"));
}

function new_n1() {
  let zt = undefined, zv = undefined, zi = undefined, m = undefined, n = undefined, p = undefined, q = undefined, r = undefined, t = undefined, k = undefined, a = undefined, b = undefined, c = undefined, d = undefined, e = undefined, f = undefined, g = undefined, w = undefined, _sc0 = undefined;
  m = randi(2,9);
  n = randi(2,9);
  p = randi(7,15);
  q = randi(2,6);
  r = randi(2,5);
  t = randi(2,4);
  zt = "";
  zt = cat(zt,"Simplify",nl(),"(a)  x^{",s(m),"} ",chrw(215)," x^{",s(n),"}",nl(),"(b)  y^{",s(p),"} ",chrw(247)," y^{",s(q),"}",nl(),"(c)  (w^{",s(r),"})^{",s(t),"}        (3 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"(a)  Multiplying ",chrw(8594)," ADD the powers:   x^{",s((m+n)),"}",nl(),"(b)  Dividing ",chrw(8594)," SUBTRACT the powers:   y^{",s((p-q)),"}",nl(),"(c)  Power of a power ",chrw(8594)," MULTIPLY:   w^{",s((r*t)),"}");
  sett("Ans1",zt);
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D1: do {
      k = randi(2,5);
      a = randi(1,4);
      b = randi(1,3);
      n = randi(2,3);
      zi = (zi+1);
    } while ((((Math.pow(k,n)>130))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Simplify fully",nl(),"(",s(k),s(pows(("x"),a)),s(pows(("y"),b)),")^{",s(n),"}",nl(),"(2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Everything in the bracket is raised to the power ",s(n),nl(),s(k),"^{",s(n),"} = ",s(Math.pow(k,n)),nl(),"x: ",s(a)," ",chrw(215)," ",s(n)," = ",s((a*n)),"      y: ",s(b)," ",chrw(215)," ",s(n)," = ",s((b*n)),nl(),"Answer:  ",s(Math.pow(k,n)),s(pows(("x"),(a*n))),s(pows(("y"),(b*n))));
    sett("Ans2",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D2: do {
      c = randi(2,6);
      k = randi(2,5);
      a = randi(4,9);
      d = randi(1,3);
      b = randi(2,5);
      e = randi(1,2);
      zi = (zi+1);
    } while (((((a<=d)||(b<=e)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Simplify fully",nl(),s((c*k)),s(pows(("x"),a)),s(pows(("y"),b))," ",chrw(247)," ",s(k),s(pows(("x"),d)),s(pows(("y"),e)),nl(),"(2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Divide the numbers:   ",s((c*k))," ",chrw(247)," ",s(k)," = ",s(c),nl(),"Subtract the powers of x:   ",s(a)," ",chrw(8722)," ",s(d)," = ",s((a-d)),nl(),"Subtract the powers of y:   ",s(b)," ",chrw(8722)," ",s(e)," = ",s((b-e)),nl(),"Answer:  ",s(c),s(pows(("x"),(a-d))),s(pows(("y"),(b-e))));
    sett("Ans2",zt);
  }
  zi = 0;
  D3: do {
    b = randi(2,15);
    c = randi(2,5);
    n = randi(2,3);
    f = randi(2,5);
    g = randi(2,7);
    zi = (zi+1);
  } while (((((Math.pow(c,n)>130)||(gcd(f,g)!=1)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Work out the value of",nl(),"(a)  ",s(b),"^{0}      (b)  ",s(c),"^{-",s(n),"}      (c)  (",s(f),"/",s(g),")^{-2}",nl(),"(3 marks)");
  sett("Q3",zt);
  zt = "";
  zt = cat(zt,"(a)  Anything to the power 0 is 1",nl(),"(b)  Negative power ",chrw(8594)," 1 over:   1/",s(c),"^{",s(n),"} = 1/",s(Math.pow(c,n)),nl(),"(c)  Negative power ",chrw(8594)," flip the fraction:   (",s(g),"/",s(f),")",chrw(178),nl(),"      = ",s((g*g)),"/",s((f*f)));
  sett("Ans3",zt);
  b = randi(2,7);
  a = randi(2,9);
  n = randi(2,9);
  w = randi(2,9);
  k = randi(2,4);
  m = randi(2,5);
  zt = "";
  zt = cat(zt,"Find the value of n.",nl(),"(a)  ",s(b),"^{n} ",chrw(215)," ",s(b),"^{",s(a),"} = ",s(b),"^{",s((a+n)),"}",nl(),"(b)  (",s(w),"^{",s(k),"})^{n} = ",s(w),"^{",s((k*m)),"}",nl(),"(2 marks)");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,"(a)  Multiplying ",chrw(8594)," add the powers:   n + ",s(a)," = ",s((a+n)),nl(),"      n = ",s(n),nl(),"(b)  Power of a power ",chrw(8594)," multiply:   ",s(k),"n = ",s((k*m)),nl(),"      n = ",s(m));
  sett("Ans4",zt);
}

function new_n2() {
  let zt = undefined, zv = undefined, zi = undefined, mi = undefined, mj = undefined, e1 = undefined, e2 = undefined, a = undefined, b = undefined, p = undefined, q = undefined, c = undefined, ai = undefined, bi = undefined, dq = undefined, tot = undefined, k = undefined, _sc0 = undefined;
  zi = 0;
  D1: do {
    mi = randi(11,99);
    mj = randi(11,99);
    e1 = randi(4,8);
    e2 = randi(3,5);
    zi = (zi+1);
  } while (((((vmod(mi,10)==0)||(vmod(mj,10)==0)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Write in standard form",nl(),"(a)  ",s(nm(((mi/10)*Math.pow(10,e1)))),nl(),"(b)  ",s(nm(((mj/10)*Math.pow(10,((-e2)))))),nl(),"(2 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"(a)  Number between 1 and 10:   ",s(nm((mi/10))),nl(),"      The point moves ",s(e1)," places   ",chrw(8594),"   ",s(stdf((mi/10),e1)),nl(),"(b)  Number between 1 and 10:   ",s(nm((mj/10))),nl(),"      Small number ",chrw(8594)," negative power   ",chrw(8594),"   ",s(stdf((mj/10),(-e2))));
  sett("Ans1",zt);
  zi = 0;
  D2: do {
    a = randi(11,99);
    b = randi(101,999);
    p = randi(3,6);
    q = randi(2,4);
    zi = (zi+1);
  } while (((((vmod(a,10)==0)||(vmod(b,10)==0)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Write as an ordinary number",nl(),"(a)  ",s(stdf((a/10),p)),nl(),"(b)  ",s(stdf((b/100),(-q))),nl(),"(2 marks)");
  sett("Q2",zt);
  zt = "";
  zt = cat(zt,"(a)  Positive power: move the point ",s(p)," places RIGHT",nl(),"      ",s(nm(((a/10)*Math.pow(10,p)))),nl(),"(b)  Negative power: move the point ",s(q)," places LEFT",nl(),"      ",s(nm(((b/100)*Math.pow(10,((-q)))))));
  sett("Ans2",zt);
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D3: do {
      a = randi(2,9);
      b = randi(2,9);
      p = randi(3,8);
      q = randi((-5),6);
      zi = (zi+1);
    } while (((((q==0)||((p+q)==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Work out",nl(),"(",s(a)," ",chrw(215)," 10^{",s(p),"}) ",chrw(215)," (",s(b)," ",chrw(215)," 10^{",s(q),"})",nl(),"Give your answer in standard form.  (2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Multiply the numbers:   ",s(a)," ",chrw(215)," ",s(b)," = ",s((a*b)),nl(),"Add the powers:   10^{",s(p),"} ",chrw(215)," 10^{",s(q),"} = 10^{",s((p+q)),"}",nl(),"= ",s(stdf((a*b),(p+q))),s(iif(((a*b)>=10),(("   = ")+stdf(((a*b)/10),((p+q)+1))),(""))));
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D4: do {
      b = randi(2,9);
      c = randi(2,9);
      p = randi(5,9);
      q = randi(1,3);
      zi = (zi+1);
    } while ((((((b*c)<10)||(vmod(((b*c)),10)==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Work out",nl(),"(",s(nm(((b*c)/10)))," ",chrw(215)," 10^{",s(p),"}) ",chrw(247)," (",s(b)," ",chrw(215)," 10^{",s(q),"})",nl(),"Give your answer in standard form.  (2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Divide the numbers:   ",s(nm(((b*c)/10)))," ",chrw(247)," ",s(b)," = ",s(nm((c/10))),nl(),"Subtract the powers:   10^{",s(p),"} ",chrw(247)," 10^{",s(q),"} = 10^{",s((p-q)),"}",nl(),s(nm((c/10)))," ",chrw(215)," 10^{",s((p-q)),"} is not in standard form (",s(nm((c/10)))," < 1)",nl(),"= ",s(stdf(c,((p-q)-1))));
    sett("Ans3",zt);
  }
  zi = 0;
  D5: do {
    ai = randi(11,99);
    bi = randi(11,99);
    p = randi(4,7);
    dq = randi(1,2);
    zi = (zi+1);
  } while (((((vmod(ai,10)==0)||(vmod(bi,10)==0)))&&(zi<20000)));
  tot = (((ai/10)*Math.pow(10,p))+((bi/10)*Math.pow(10,((p-dq)))));
  k = iif((tot>=Math.pow(10,((p+1)))),(p+1),p);
  zt = "";
  zt = cat(zt,"Work out",nl(),s(stdf((ai/10),p))," + ",s(stdf((bi/10),(p-dq))),nl(),"Give your answer in standard form.  (2 marks)");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,"Write both as ordinary numbers:",nl(),s(nm(((ai/10)*Math.pow(10,p))))," + ",s(nm(((bi/10)*Math.pow(10,((p-dq)))))),nl(),"= ",s(nm(tot)),nl(),"= ",s(stdf((tot/Math.pow(10,k)),k)));
  sett("Ans4",zt);
}

function new_n3() {
  let zt = undefined, zv = undefined, zi = undefined, b = undefined, d = undefined, a = undefined, c = undefined, l = undefined, w1 = undefined, w2 = undefined, k = undefined, m = undefined, t = undefined, _sc0 = undefined;
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D1: do {
      b = randi(3,9);
      d = randi(3,9);
      a = randi(1,8);
      c = randi(1,8);
      zi = (zi+1);
    } while ((((((((b==d)||(a>=b))||(c>=d))||(gcd(a,b)>1))||(gcd(c,d)>1)))&&(zi<20000)));
    l = lcm(b,d);
    zt = "";
    zt = cat(zt,"Work out   ",s(a),"/",s(b)," + ",s(c),"/",s(d),nl(),"Give your answer in its simplest form.",nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Common denominator:   ",s(l),nl(),s(a),"/",s(b)," = ",s((a*(idiv(l,b)))),"/",s(l),"       ",s(c),"/",s(d)," = ",s((c*(idiv(l,d)))),"/",s(l),nl(),s((a*(idiv(l,b)))),"/",s(l)," + ",s((c*(idiv(l,d)))),"/",s(l)," = ",s(((a*(idiv(l,b)))+(c*(idiv(l,d))))),"/",s(l),nl(),"= ",s(frac(((a*(idiv(l,b)))+(c*(idiv(l,d)))),l)),s(iif((frac(((a*(idiv(l,b)))+(c*(idiv(l,d)))),l)==mixed(((a*(idiv(l,b)))+(c*(idiv(l,d)))),l)),(""),(("  = ")+mixed(((a*(idiv(l,b)))+(c*(idiv(l,d)))),l)))));
    sett("Ans1",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D2: do {
      w1 = randi(3,6);
      w2 = randi(1,2);
      b = randi(2,9);
      d = randi(2,9);
      a = randi(1,8);
      c = randi(1,8);
      zi = (zi+1);
    } while ((((((((b==d)||(a>=b))||(c>=d))||(gcd(a,b)>1))||(gcd(c,d)>1)))&&(zi<20000)));
    l = lcm(b,d);
    zt = "";
    zt = cat(zt,"Work out   ",s(w1)," ",s(a),"/",s(b)," ",chrw(8722)," ",s(w2)," ",s(c),"/",s(d),nl(),"Give your answer as a mixed number.",nl(),"(3 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Improper fractions:   ",s(((w1*b)+a)),"/",s(b)," ",chrw(8722)," ",s(((w2*d)+c)),"/",s(d),nl(),"Common denominator ",s(l),":   ",s(((((w1*b)+a))*(idiv(l,b)))),"/",s(l)," ",chrw(8722)," ",s(((((w2*d)+c))*(idiv(l,d)))),"/",s(l),nl(),"= ",s((((((w1*b)+a))*(idiv(l,b)))-((((w2*d)+c))*(idiv(l,d))))),"/",s(l),nl(),"= ",s(mixed((((((w1*b)+a))*(idiv(l,b)))-((((w2*d)+c))*(idiv(l,d)))),l)));
    sett("Ans1",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D3: do {
      w1 = randi(1,3);
      w2 = randi(1,3);
      b = randi(2,7);
      d = randi(2,7);
      a = randi(1,6);
      c = randi(1,6);
      zi = (zi+1);
    } while (((((((a>=b)||(c>=d))||(gcd(a,b)>1))||(gcd(c,d)>1)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Work out   ",s(w1)," ",s(a),"/",s(b)," ",chrw(215)," ",s(w2)," ",s(c),"/",s(d),nl(),"Give your answer as a mixed number.",nl(),"(3 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Improper fractions:   ",s(((w1*b)+a)),"/",s(b)," ",chrw(215)," ",s(((w2*d)+c)),"/",s(d),nl(),"Multiply tops and bottoms:   ",s(((((w1*b)+a))*(((w2*d)+c)))),"/",s((b*d)),nl(),"= ",s(mixed(((((w1*b)+a))*(((w2*d)+c))),(b*d))));
    sett("Ans2",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D4: do {
      w1 = randi(1,4);
      b = randi(2,7);
      d = randi(2,9);
      a = randi(1,6);
      c = randi(1,8);
      zi = (zi+1);
    } while (((((((a>=b)||(c>=d))||(gcd(a,b)>1))||(gcd(c,d)>1)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Work out   ",s(w1)," ",s(a),"/",s(b)," ",chrw(247)," ",s(c),"/",s(d),nl(),"Give your answer as a mixed number.",nl(),"(3 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Improper fraction:   ",s(((w1*b)+a)),"/",s(b)," ",chrw(247)," ",s(c),"/",s(d),nl(),"Keep, change, flip:   ",s(((w1*b)+a)),"/",s(b)," ",chrw(215)," ",s(d),"/",s(c),nl(),"= ",s(((((w1*b)+a))*d)),"/",s((b*c)),nl(),"= ",s(mixed(((((w1*b)+a))*d),(b*c))));
    sett("Ans2",zt);
  }
  zi = 0;
  D5: do {
    b = randi(3,9);
    a = randi(1,8);
    k = randi(3,25);
    d = randi(3,9);
    c = randi(2,8);
    m = randi(3,20);
    zi = (zi+1);
  } while (((((((a>=b)||(gcd(a,b)>1))||(c>=d))||(gcd(c,d)>1)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"(a)  Work out ",s(a),"/",s(b)," of ",s((b*k)),nl(),"(b)  ",s(c),"/",s(d)," of a number is ",s((c*m)),".",nl(),"      Work out the number.",nl(),"(3 marks)");
  sett("Q3",zt);
  zt = "";
  zt = cat(zt,"(a)  ",chrw(247)," ",s(b)," then ",chrw(215)," ",s(a),":   ",s((b*k))," ",chrw(247)," ",s(b)," = ",s(k),",   ",s(k)," ",chrw(215)," ",s(a)," = ",s((a*k)),nl(),"(b)  ",s(c)," parts = ",s((c*m)),", so 1 part = ",s((c*m))," ",chrw(247)," ",s(c)," = ",s(m),nl(),"      The number = ",s(d)," parts = ",s(d)," ",chrw(215)," ",s(m)," = ",s((d*m)));
  sett("Ans3",zt);
  zi = 0;
  D6: do {
    b = randi(3,6);
    a = randi(1,4);
    d = randi(3,5);
    c = randi(1,3);
    k = randi(2,6);
    zi = (zi+1);
  } while (((((((((a>=b)||(c>=d))||(gcd(a,b)>1))||(gcd(c,d)>1))||(((b*d)*k)>240))||(((b*d)*k)<60)))&&(zi<20000)));
  t = ((b*d)*k);
  zt = "";
  zt = cat(zt,"There are ",s(t)," students in Year 9.",nl(),s(a),"/",s(b)," of them walk to school.",nl(),s(c),"/",s(d)," of the rest come by bus.",nl(),"The others come by car. How many come by car?  (3 marks)");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,"Walk:   ",s(a),"/",s(b)," ",chrw(215)," ",s(t)," = ",s(idiv((t*a),b)),nl(),"Rest:   ",s(t)," ",chrw(8722)," ",s(idiv((t*a),b))," = ",s((t-idiv((t*a),b))),nl(),"Bus:   ",s(c),"/",s(d)," ",chrw(215)," ",s((t-idiv((t*a),b)))," = ",s(idiv((((t-idiv((t*a),b)))*c),d)),nl(),"Car:   ",s((t-idiv((t*a),b)))," ",chrw(8722)," ",s(idiv((((t-idiv((t*a),b)))*c),d))," = ",s(((t-idiv((t*a),b))-idiv((((t-idiv((t*a),b)))*c),d))));
  sett("Ans4",zt);
}

function new_n4() {
  let zt = undefined, zv = undefined, zi = undefined, e2 = undefined, e3 = undefined, e5 = undefined, e7 = undefined, n = undefined, g = undefined, x = undefined, y = undefined, a = undefined, b = undefined, h = undefined, a2 = undefined, a3 = undefined, a5 = undefined, b2 = undefined, b3 = undefined, b7 = undefined, _sc0 = undefined;
  zi = 0;
  D1: do {
    e2 = randi(1,4);
    e3 = randi(0,2);
    e5 = randi(0,1);
    e7 = randi(0,1);
    n = (((Math.pow(2,e2)*Math.pow(3,e3))*Math.pow(5,e5))*Math.pow(7,e7));
    zi = (zi+1);
  } while (((((n<40)||(n>800)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Write ",s(n)," as a product of its prime factors.",nl(),"Give your answer in index form.",nl(),"(2 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"Keep dividing by prime numbers (2, 3, 5, 7 ...)",nl(),s(n)," = ",s(pflist(n)),nl(),"= ",s(pf(n)));
  sett("Ans1",zt);
  zi = 0;
  D2: do {
    g = pick(2,3,4,5,6,8,12);
    x = randi(2,9);
    y = randi(2,9);
    zi = (zi+1);
  } while (((((x==y)||(gcd(x,y)>1)))&&(zi<20000)));
  a = (g*x);
  b = (g*y);
  zt = "";
  zt = cat(zt,"Find",nl(),"(a)  the HCF of ",s(a)," and ",s(b),nl(),"(b)  the LCM of ",s(a)," and ",s(b),nl(),"(3 marks)");
  sett("Q2",zt);
  zt = "";
  zt = cat(zt,s(a)," = ",s(pf(a)),nl(),s(b)," = ",s(pf(b)),nl(),"(a)  HCF (shared primes, lower power) = ",s(gcd(a,b)),nl(),"(b)  LCM (every prime, higher power) = ",s(lcm(a,b)));
  sett("Ans2",zt);
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D3: do {
      a = pick(6,8,10,12,15,18,20);
      b = pick(9,12,14,16,24,25);
      h = randi(7,9);
      zi = (zi+1);
    } while ((((((a==b)||(lcm(a,b)>180))||(lcm(a,b)==mx(a,b))))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Bus A leaves the station every ",s(a)," minutes.",nl(),"Bus B leaves every ",s(b)," minutes.",nl(),"They both leave at ",s(h),":00 am.",nl(),"When do they next leave together?  (3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Multiples of ",s(a),":   ",s(a),", ",s((2*a)),", ",s((3*a)),", ",s((4*a)),", ...",nl(),"Multiples of ",s(b),":   ",s(b),", ",s((2*b)),", ",s((3*b)),", ",s((4*b)),", ...",nl(),"LCM of ",s(a)," and ",s(b)," = ",s(lcm(a,b))," minutes",nl(),s(h),":00 + ",s(lcm(a,b))," minutes = ",s(clock(((h*60)+lcm(a,b)))));
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D4: do {
      a = pick(4,6,8,10,12);
      b = pick(6,8,9,10,12,15);
      zi = (zi+1);
    } while (((((a==b)||(lcm(a,b)==mx(a,b))))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Sausages come in packs of ",s(a),". Rolls come in packs of ",s(b),".",nl(),"Jo wants exactly the same number of sausages and rolls.",nl(),"What is the smallest number of packs of each",nl(),"that she can buy?  (3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Multiples of ",s(a),":   ",s(a),", ",s((2*a)),", ",s((3*a)),", ",s((4*a)),", ...",nl(),"Multiples of ",s(b),":   ",s(b),", ",s((2*b)),", ",s((3*b)),", ",s((4*b)),", ...",nl(),"LCM = ",s(lcm(a,b)),nl(),"Sausages: ",s(lcm(a,b))," ",chrw(247)," ",s(a)," = ",s(idiv(lcm(a,b),a))," packs      Rolls: ",s(lcm(a,b))," ",chrw(247)," ",s(b)," = ",s(idiv(lcm(a,b),b))," packs");
    sett("Ans3",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D5: do {
      a2 = randi(1,4);
      a3 = randi(0,3);
      a5 = randi(0,2);
      b2 = randi(1,4);
      b3 = randi(0,3);
      b7 = randi(0,1);
      a = ((Math.pow(2,a2)*Math.pow(3,a3))*Math.pow(5,a5));
      b = ((Math.pow(2,b2)*Math.pow(3,b3))*Math.pow(7,b7));
      zi = (zi+1);
    } while (((((((a2==b2)||(a3==b3))||(gcd(a,b)<4))||(a==b)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"A = ",s(pf(a)),"          B = ",s(pf(b)),nl(),"Write, in index form,",nl(),"(a)  the HCF of A and B    (b)  the LCM of A and B",nl(),"(2 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"HCF: the LOWER power of each prime they share",nl(),"HCF = ",s(pf(gcd(a,b))),nl(),"LCM: the HIGHER power of every prime",nl(),"LCM = ",s(pf(lcm(a,b))));
    sett("Ans4",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D6: do {
      g = pick(4,5,6,8,9,12,15);
      x = randi(2,9);
      y = randi(2,9);
      zi = (zi+1);
    } while (((((x==y)||(gcd(x,y)>1)))&&(zi<20000)));
    a = (g*x);
    b = (g*y);
    zt = "";
    zt = cat(zt,"Two ribbons are ",s(a)," cm and ",s(b)," cm long.",nl(),"They are cut into pieces, all the same length,",nl(),"with nothing left over. What is the longest each piece",nl(),"can be? How many pieces are there?  (3 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,s(a)," = ",s(pf(a)),",   ",s(b)," = ",s(pf(b)),nl(),"Longest piece = HCF = ",s(g)," cm",nl(),s(a)," ",chrw(247)," ",s(g)," = ",s(x),",   ",s(b)," ",chrw(247)," ",s(g)," = ",s(y),nl(),"Number of pieces = ",s((x+y)));
    sett("Ans4",zt);
  }
}

function new_n5() {
  let zt = undefined, zv = undefined, zi = undefined, dd = undefined, sh = undefined, x = undefined, a = undefined, b = undefined, cr = undefined, c = undefined, k = undefined, d = undefined, _sc0 = undefined;
  zi = 0;
  D1: do {
    dd = randi(10001,99999);
    sh = randi(0,4);
    zi = (zi+1);
  } while ((((vmod(dd,10)==0))&&(zi<20000)));
  x = (dd/Math.pow(10,sh));
  zt = "";
  zt = cat(zt,"Round ",s(nm(x))," to",nl(),"(a)  1 significant figure",nl(),"(b)  2 significant figures",nl(),"(c)  3 significant figures      (3 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"Count from the first non-zero digit.",nl(),"Look at the NEXT digit: 5 or more rounds up.",nl(),"(a)  ",s(sf(x,1)),nl(),"(b)  ",s(sf(x,2)),nl(),"(c)  ",s(sf(x,3)));
  sett("Ans1",zt);
  zi = 0;
  D2: do {
    a = (randi(210,899)/10);
    b = (randi(21,89)/10);
    cr = pick(0.2,0.4,0.5);
    c = (cr+(randi((-4),4)/100));
    zi = (zi+1);
  } while (((((abs((r1(c)-cr))>0.001)||(abs((c-cr))<0.001)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Estimate the value of",nl(),"(",s(nm(a))," ",chrw(215)," ",s(nm(b)),") ",chrw(247)," ",s(nm(c)),nl(),"Show how you got your answer.  (2 marks)");
  sett("Q2",zt);
  zt = "";
  zt = cat(zt,"Round every number to 1 significant figure:",nl(),s(nm(a))," ",chrw(8776)," ",s(nm(r1(a))),",   ",s(nm(b))," ",chrw(8776)," ",s(nm(r1(b))),",   ",s(nm(c))," ",chrw(8776)," ",s(nm(r1(c))),nl(),"(",s(nm(r1(a)))," ",chrw(215)," ",s(nm(r1(b))),") ",chrw(247)," ",s(nm(r1(c)))," = ",s(nm((r1(a)*r1(b))))," ",chrw(247)," ",s(nm(r1(c))),nl(),chrw(8776)," ",s(nm(((r1(a)*r1(b))/r1(c)))));
  sett("Ans2",zt);
  zv = randi(1,3);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D3: do {
      k = randi(51,199);
      zi = (zi+1);
    } while ((((vmod(k,10)==0))&&(zi<20000)));
    x = (k/10);
    zt = "";
    zt = cat(zt,"The length L cm of a pencil is ",s(nm(x))," cm,",nl(),"rounded to 1 decimal place.",nl(),"Write down the error interval for L.",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Half of 0.1 is 0.05",nl(),"Lower bound:   ",s(nm(x))," ",chrw(8722)," 0.05 = ",s(nm((x-0.05))),nl(),"Upper bound:   ",s(nm(x))," + 0.05 = ",s(nm((x+0.05))),nl(),s(nm((x-0.05)))," ",chrw(8804)," L < ",s(nm((x+0.05))));
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    k = randi(120,990);
    x = (k*10);
    zt = "";
    zt = cat(zt,s(x)," people went to a match,",nl(),"correct to the nearest 10.",nl(),"Write down the error interval for the number of people, n.",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Half of 10 is 5",nl(),"Lower bound:   ",s(x)," ",chrw(8722)," 5 = ",s((x-5)),nl(),"Upper bound:   ",s(x)," + 5 = ",s((x+5)),nl(),s((x-5))," ",chrw(8804)," n < ",s((x+5)));
    sett("Ans3",zt);
  } else if ((_sc0==3)) {
    zi = 0;
    D4: do {
      k = randi(11,99);
      zi = (zi+1);
    } while ((((vmod(k,10)==0))&&(zi<20000)));
    x = (k/10);
    zt = "";
    zt = cat(zt,"y = ",s(nm(x)),", truncated to 1 decimal place.",nl(),"Write down the error interval for y.",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Truncating chops digits off (it never rounds up),",nl(),"so y could be anything from ",s(nm(x))," up to, but not including, ",s(nm((x+0.1))),nl(),s(nm(x))," ",chrw(8804)," y < ",s(nm((x+0.1))));
    sett("Ans3",zt);
  }
  zi = 0;
  D5: do {
    a = randi(3,12);
    b = (randi(51,400)/10);
    c = (randi(41,99)/10);
    d = (randi(11,39)/10);
    zi = (zi+1);
  } while ((((((c-d)<0.6)||issquare(((a*a)+b))))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Use your calculator to work out",nl(),chrw(8730),"(",s(a),chrw(178)," + ",s(nm(b)),") ",chrw(247)," (",s(nm(c))," ",chrw(8722)," ",s(nm(d)),")",nl(),"Give your answer to 2 decimal places.  (2 marks)");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,"Top:   ",s(a),chrw(178)," + ",s(nm(b))," = ",s(nm(((a*a)+b))),",   ",chrw(8730),s(nm(((a*a)+b)))," = ",s(dpl(sqr(((a*a)+b)),5)),"...",nl(),"Bottom:   ",s(nm(c))," ",chrw(8722)," ",s(nm(d))," = ",s(nm((c-d))),nl(),s(dpl(sqr(((a*a)+b)),5)),"... ",chrw(247)," ",s(nm((c-d)))," = ",s(dpl((sqr(((a*a)+b))/((c-d))),5)),"...",nl(),"= ",s(dpl((sqr(((a*a)+b))/((c-d))),2)),"  (2 d.p.)");
  sett("Ans4",zt);
}

function new_n6() {
  let zt = undefined, zv = undefined, zi = undefined, a = undefined, p = undefined, b = undefined, r = undefined, n = undefined, orig = undefined, x = undefined, zs = undefined, _sc0 = undefined;
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    a = (randi(4,40)*5);
    p = pick(5,10,12,15,20,25,30,35,40,60);
    b = ((a*((100+p)))/100);
    zt = "";
    zt = cat(zt,"The price of a jacket goes up from ",s(money(a))," to ",s(money(b)),".",nl(),"Work out the percentage increase.",nl(),"(3 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Increase = ",s(money(b))," ",chrw(8722)," ",s(money(a))," = ",s(money((b-a))),nl(),"Percentage increase = increase ",chrw(247)," original ",chrw(215)," 100",nl(),"= ",s(nm((b-a)))," ",chrw(247)," ",s(a)," ",chrw(215)," 100",nl(),"= ",s(p),"%");
    sett("Ans1",zt);
  } else if ((_sc0==2)) {
    a = (randi(30,180)*100);
    p = pick(8,12,15,18,20,22,25,30,35);
    b = ((a*((100-p)))/100);
    zt = "";
    zt = cat(zt,"A car is bought for ",s(money(a)),". A year later it is worth ",s(money(b)),".",nl(),"Work out the percentage decrease in value.",nl(),"(3 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Decrease = ",s(money(a))," ",chrw(8722)," ",s(money(b))," = ",s(money((a-b))),nl(),"Percentage decrease = decrease ",chrw(247)," original ",chrw(215)," 100",nl(),"= ",s(nm((a-b)))," ",chrw(247)," ",s(a)," ",chrw(215)," 100",nl(),"= ",s(p),"%");
    sett("Ans1",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    p = (randi(4,80)*50);
    r = pick(1.5,2,2.5,3,3.5,4,5,6);
    n = randi(2,6);
    zt = "";
    zt = cat(zt,s(money(p))," is invested at ",s(nm(r)),"% per year",nl(),"compound interest.",nl(),"Work out the value after ",s(n)," years.",nl(),"(3 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Multiplier = 1 + ",s(nm(r))," ",chrw(247)," 100 = ",s(nm((1+(r/100)))),nl(),"Value = ",s(money(p))," ",chrw(215)," ",s(nm((1+(r/100)))),"^{",s(n),"}",nl(),"= ",s(money((p*Math.pow(((1+(r/100))),n)))));
    sett("Ans2",zt);
  } else if ((_sc0==2)) {
    p = (randi(12,60)*500);
    r = pick(8,10,12,15,18,20);
    n = randi(2,5);
    zt = "";
    zt = cat(zt,"A van costs ",s(money(p)),". Its value goes down by ",s(r),"%",nl(),"every year (depreciation).",nl(),"Work out its value after ",s(n)," years.",nl(),"(3 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Multiplier = 1 ",chrw(8722)," ",s(r)," ",chrw(247)," 100 = ",s(nm((1-(r/100)))),nl(),"Value = ",s(money(p))," ",chrw(215)," ",s(nm((1-(r/100)))),"^{",s(n),"}",nl(),"= ",s(money((p*Math.pow(((1-(r/100))),n)))));
    sett("Ans2",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    orig = (randi(8,60)*5);
    r = pick(10,15,20,25,30,40);
    x = ((orig*((100-r)))/100);
    zt = "";
    zt = cat(zt,"In a sale, all prices are reduced by ",s(r),"%.",nl(),"A coat costs ",s(money(x))," in the sale.",nl(),"Work out the price before the sale.",nl(),"(3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,s(money(x))," is ",s((100-r)),"% of the original price",nl(),"Multiplier = ",s(nm((1-(r/100)))),nl(),"Original = ",s(money(x))," ",chrw(247)," ",s(nm((1-(r/100))))," = ",s(money(orig)),nl(),"(NOT ",s(money(x))," + ",s(r),"% ",chrw(8212)," that gives the wrong answer)");
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    orig = (randi(30,180)*5);
    x = (orig*1.2);
    zt = "";
    zt = cat(zt,"A TV costs ",s(money(x))," including VAT at 20%.",nl(),"Work out the cost of the TV before VAT was added.",nl(),"(3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,s(money(x))," is 120% of the price before VAT",nl(),"Multiplier = 1.2",nl(),"Price before VAT = ",s(money(x))," ",chrw(247)," 1.2 = ",s(money(orig)));
    sett("Ans3",zt);
  }
  r = pick(3,6,8,12,15,35,45);
  zs = pick(4,7,15,22,30,65);
  a = randi(20,200);
  zt = "";
  zt = cat(zt,"Write down the multiplier to",nl(),"(a)  increase by ",s(r),"%       (b)  decrease by ",s(zs),"%",nl(),"(c)  Increase ",s(money(a))," by ",s(r),"%, then decrease",nl(),"      the answer by ",s(zs),"%.        (4 marks)");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,"(a)  100% + ",s(r),"% = ",s((100+r)),"%   ",chrw(8594),"   ",s(nm((1+(r/100)))),nl(),"(b)  100% ",chrw(8722)," ",s(zs),"% = ",s((100-zs)),"%   ",chrw(8594),"   ",s(nm((1-(zs/100)))),nl(),"(c)  ",s(money(a))," ",chrw(215)," ",s(nm((1+(r/100))))," = ",s(money((a*((1+(r/100)))))),nl(),"      ",s(money((a*((1+(r/100))))))," ",chrw(215)," ",s(nm((1-(zs/100))))," = ",s(money(((a*((1+(r/100))))*((1-(zs/100)))))));
  sett("Ans4",zt);
}

function new_r1() {
  let zt = undefined, zv = undefined, zi = undefined, a = undefined, b = undefined, k = undefined, c = undefined, _sc0 = undefined;
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D1: do {
      a = randi(1,9);
      b = randi(1,9);
      k = randi(3,40);
      zi = (zi+1);
    } while (((((a==b)||(gcd(a,b)>1)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Share ",chrw(163),s((((a+b))*k))," between Amy and Ben",nl(),"in the ratio ",s(a)," : ",s(b),".",nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Total parts = ",s(a)," + ",s(b)," = ",s((a+b)),nl(),"One part = ",s((((a+b))*k))," ",chrw(247)," ",s((a+b))," = ",chrw(163),s(k),nl(),"Amy:  ",s(a)," ",chrw(215)," ",s(k)," = ",chrw(163),s((a*k)),"        Ben:  ",s(b)," ",chrw(215)," ",s(k)," = ",chrw(163),s((b*k)));
    sett("Ans1",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D2: do {
      a = randi(1,7);
      b = randi(1,7);
      c = randi(1,7);
      k = randi(3,30);
      zi = (zi+1);
    } while (((((((a==b)||(b==c))||(a==c))||(gcd(gcd(a,b),c)>1)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Share ",chrw(163),s(((((a+b)+c))*k))," between Ali, Bea and Cy",nl(),"in the ratio ",s(a)," : ",s(b)," : ",s(c),".",nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Total parts = ",s(a)," + ",s(b)," + ",s(c)," = ",s(((a+b)+c)),nl(),"One part = ",s(((((a+b)+c))*k))," ",chrw(247)," ",s(((a+b)+c))," = ",chrw(163),s(k),nl(),"Ali: ",chrw(163),s((a*k)),"      Bea: ",chrw(163),s((b*k)),"      Cy: ",chrw(163),s((c*k)));
    sett("Ans1",zt);
  }
  zi = 0;
  D3: do {
    a = randi(1,7);
    b = randi(2,11);
    k = randi(3,15);
    zi = (zi+1);
  } while (((((b<=a)||(gcd(a,b)>1)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Sweets are shared between Cara and Dev",nl(),"in the ratio ",s(a)," : ",s(b),".",nl(),"Dev gets ",s((((b-a))*k))," more sweets than Cara.",nl(),"How many sweets are there altogether?  (3 marks)");
  sett("Q2",zt);
  zt = "";
  zt = cat(zt,"Difference in parts = ",s(b)," ",chrw(8722)," ",s(a)," = ",s((b-a)),nl(),s((b-a))," ",s(iif(((b-a)==1),("part"),("parts")))," = ",s((((b-a))*k)),",   so 1 part = ",s(k),nl(),"Total parts = ",s(a)," + ",s(b)," = ",s((a+b)),nl(),"Total = ",s((a+b))," ",chrw(215)," ",s(k)," = ",s((((a+b))*k))," sweets");
  sett("Ans2",zt);
  zv = randi(1,3);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D4: do {
      a = (randi(2,9)*pick(5,10,15,20,25));
      b = randi(1,5);
      zi = (zi+1);
    } while ((((a>=(b*100)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Write the ratio  ",s(a)," cm : ",s(b)," m",nl(),"in its simplest form.",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Same units first:   ",s(b)," m = ",s((b*100))," cm",nl(),s(a)," : ",s((b*100)),nl(),"Divide both by the HCF, ",s(gcd(a,(b*100))),":",nl(),s(idiv(a,gcd(a,(b*100))))," : ",s(idiv((b*100),gcd(a,(b*100)))));
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D5: do {
      a = (randi(1,9)*pick(25,50,100,150,200));
      b = randi(1,4);
      zi = (zi+1);
    } while ((((a>=(b*1000)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Write the ratio  ",s(a)," g : ",s(b)," kg",nl(),"in its simplest form.",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Same units first:   ",s(b)," kg = ",s((b*1000))," g",nl(),s(a)," : ",s((b*1000)),nl(),"Divide both by the HCF, ",s(gcd(a,(b*1000))),":",nl(),s(idiv(a,gcd(a,(b*1000))))," : ",s(idiv((b*1000),gcd(a,(b*1000)))));
    sett("Ans3",zt);
  } else if ((_sc0==3)) {
    zi = 0;
    D6: do {
      a = pick(2,4,5,8,10,20,25);
      b = randi(3,60);
      zi = (zi+1);
    } while (((((vmod(b,a)==0)||(b<=a)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Write the ratio  ",s(a)," : ",s(b),nl(),"in the form  1 : n",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Divide both sides by ",s(a),nl(),s(a)," ",chrw(247)," ",s(a)," = 1,     ",s(b)," ",chrw(247)," ",s(a)," = ",s(nm((b/a))),nl(),"1 : ",s(nm((b/a))));
    sett("Ans3",zt);
  }
  zi = 0;
  D7: do {
    a = randi(1,8);
    b = randi(1,8);
    k = randi(2,12);
    zi = (zi+1);
  } while (((((a==b)||(gcd(a,b)>1)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"In a box, the ratio of red pens to blue pens is ",s(a)," : ",s(b),".",nl(),"(a)  What fraction of the pens are red?",nl(),"(b)  There are ",s((k*((a+b))))," pens in the box.",nl(),"      How many are blue?        (3 marks)");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,"(a)  Total parts = ",s(a)," + ",s(b)," = ",s((a+b)),nl(),"      Red = ",s(a),"/",s((a+b)),nl(),"(b)  1 part = ",s((k*((a+b))))," ",chrw(247)," ",s((a+b))," = ",s(k),nl(),"      Blue = ",s(b)," ",chrw(215)," ",s(k)," = ",s((b*k)));
  sett("Ans4",zt);
}

function new_r2() {
  let zt = undefined, zv = undefined, zi = undefined, n = undefined, m = undefined, u = undefined, g = undefined, s1 = undefined, s2 = undefined, p1 = undefined, p2 = undefined, w = undefined, d = undefined, w2 = undefined, r = undefined, a = undefined, b = undefined;
  zi = 0;
  D1: do {
    n = pick(4,6,8,10);
    m = pick(3,5,7,9,12,15);
    u = randi(15,60);
    zi = (zi+1);
  } while ((((m==n))&&(zi<20000)));
  g = (n*u);
  zt = "";
  zt = cat(zt,"A recipe for ",s(n)," people uses ",s(g)," g of flour.",nl(),"How much flour is needed for ",s(m)," people?",nl(),"(2 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"For 1 person:   ",s(g)," ",chrw(247)," ",s(n)," = ",s(nm((g/n)))," g",nl(),"For ",s(m)," people:   ",s(nm((g/n)))," ",chrw(215)," ",s(m)," = ",s(nm(((g/n)*m)))," g");
  sett("Ans1",zt);
  zi = 0;
  D2: do {
    s1 = pick(200,250,300,400,500);
    s2 = pick(750,800,1000,1200,1500);
    p1 = randi(60,250);
    p2 = randi(150,800);
    zi = (zi+1);
  } while ((((((abs(((p1/s1)-(p2/s2)))*100)<0.5)||(p2<=p1)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Washing powder is sold in two sizes.",nl(),"Small:  ",s(s1)," g for ",s(money((p1/100))),nl(),"Large:  ",s(s2)," g for ",s(money((p2/100))),nl(),"Which is the better value? Show your working.  (3 marks)");
  sett("Q2",zt);
  zt = "";
  zt = cat(zt,"Compare the cost of 100 g:",nl(),"Small:   ",s(p1),"p ",chrw(247)," ",s(nm((s1/100)))," = ",s(dpl((p1/((s1/100))),2)),"p per 100 g",nl(),"Large:   ",s(p2),"p ",chrw(247)," ",s(nm((s2/100)))," = ",s(dpl((p2/((s2/100))),2)),"p per 100 g",nl(),s(iif(((p1/s1)<(p2/s2)),("Small"),("Large")))," is better value (it costs less per 100 g)");
  sett("Ans2",zt);
  zi = 0;
  D3: do {
    w = randi(2,8);
    d = randi(2,12);
    w2 = randi(2,12);
    zi = (zi+1);
  } while ((((((w2==w)||(vmod(((w*d)),w2)!=0))||(idiv((w*d),w2)<2)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,s(w)," builders take ",s(d)," days to build a wall.",nl(),"How long would ",s(w2)," builders take,",nl(),"working at the same rate?",nl(),"(2 marks)");
  sett("Q3",zt);
  zt = "";
  zt = cat(zt,"More builders ",chrw(8594)," fewer days (inverse proportion)",nl(),"Total work = ",s(w)," ",chrw(215)," ",s(d)," = ",s((w*d))," builder-days",nl(),s((w*d))," ",chrw(247)," ",s(w2)," = ",s(idiv((w*d),w2))," days");
  sett("Ans3",zt);
  r = pick(1.12,1.14,1.15,1.16,1.18,1.2);
  a = (randi(5,60)*10);
  b = (randi(4,50)*10);
  zt = "";
  zt = cat(zt,chrw(163),"1 = ",chrw(8364),s(dpl(r,2)),nl(),"(a)  Change ",chrw(163),s(a)," into euros.",nl(),"(b)  Change ",chrw(8364),s(b)," into pounds.",nl(),"      Give your answer to the nearest penny.  (3 marks)");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,"(a)  Pounds ",chrw(8594)," euros: MULTIPLY",nl(),"      ",s(a)," ",chrw(215)," ",s(nm(r))," = ",chrw(8364),s(dpl((a*r),2)),nl(),"(b)  Euros ",chrw(8594)," pounds: DIVIDE",nl(),"      ",s(b)," ",chrw(247)," ",s(nm(r))," = ",s(money((b/r))));
  sett("Ans4",zt);
}

function new_r3() {
  let zt = undefined, zv = undefined, zi = undefined, zs = undefined, tm = undefined, dn = undefined, vol = undefined, k = undefined, p = undefined, ar = undefined, _sc0 = undefined;
  zs = pick(32,40,44,48,52,56,60,64,72,80);
  tm = pick(15,45,75,90,105,135,150);
  zt = "";
  zt = cat(zt,"A car travels ",s(nm(((zs*tm)/60)))," km in ",s(hm(tm)),".",nl(),"Work out its average speed in km/h.",nl(),"(2 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"Time in hours:   ",s(tm)," ",chrw(247)," 60 = ",s(nm((tm/60)))," hours",nl(),"Speed = distance ",chrw(247)," time",nl(),"= ",s(nm(((zs*tm)/60)))," ",chrw(247)," ",s(nm((tm/60))),nl(),"= ",s(zs)," km/h");
  sett("Ans1",zt);
  zv = randi(1,3);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    dn = pick(2.5,2.7,7.8,8.9,11.3,19.3);
    vol = randi(10,80);
    zt = "";
    zt = cat(zt,"A metal block has mass ",s(nm((dn*vol)))," g and volume ",s(vol)," cm",chrw(179),".",nl(),"Work out the density of the metal.",nl(),"(2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Density = mass ",chrw(247)," volume",nl(),"= ",s(nm((dn*vol)))," ",chrw(247)," ",s(vol),nl(),"= ",s(nm(dn))," g/cm",chrw(179));
    sett("Ans2",zt);
  } else if ((_sc0==2)) {
    dn = pick(0.4,0.5,0.6,0.7,0.8,0.9);
    vol = randi(20,250);
    zt = "";
    zt = cat(zt,"A block of wood has density ",s(nm(dn))," g/cm",chrw(179),nl(),"and volume ",s(vol)," cm",chrw(179),".",nl(),"Work out its mass.",nl(),"(2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Mass = density ",chrw(215)," volume",nl(),"= ",s(nm(dn))," ",chrw(215)," ",s(vol),nl(),"= ",s(nm((dn*vol)))," g");
    sett("Ans2",zt);
  } else if ((_sc0==3)) {
    dn = pick(19.3);
    vol = randi(10,60);
    zt = "";
    zt = cat(zt,"A gold bar has mass ",s(nm((dn*vol)))," g.",nl(),"The density of gold is ",s(nm(dn))," g/cm",chrw(179),".",nl(),"Work out the volume of the bar.",nl(),"(2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Volume = mass ",chrw(247)," density",nl(),"= ",s(nm((dn*vol)))," ",chrw(247)," ",s(nm(dn)),nl(),"= ",s(vol)," cm",chrw(179));
    sett("Ans2",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    k = randi(1,9);
    zt = "";
    zt = cat(zt,"Change ",s((k*18))," km/h into m/s.",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,s((k*18))," km/h = ",s((k*18000))," metres in one hour",nl(),"One hour = 3600 seconds",nl(),s((k*18000))," ",chrw(247)," 3600 = ",s((k*5))," m/s");
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    k = randi(1,9);
    zt = "";
    zt = cat(zt,"Change ",s((k*5))," m/s into km/h.",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,s((k*5))," m/s ",chrw(215)," 3600 = ",s((k*18000))," metres in one hour",nl(),s((k*18000))," m = ",s((k*18))," km",nl(),"So ",s((k*18))," km/h");
    sett("Ans3",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    p = (randi(2,40)*5);
    ar = pick(0.25,0.5,1.5,2,2.5,4);
    zt = "";
    zt = cat(zt,"A force of ",s(nm((p*ar)))," N acts on an area of ",s(nm(ar))," m",chrw(178),".",nl(),"Work out the pressure.     (pressure = force ",chrw(247)," area)",nl(),"(2 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"Pressure = force ",chrw(247)," area",nl(),"= ",s(nm((p*ar)))," ",chrw(247)," ",s(nm(ar)),nl(),"= ",s(p)," N/m",chrw(178));
    sett("Ans4",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D1: do {
      zs = pick(40,50,60,70,80,90,120);
      tm = (randi(5,30)*6);
      zi = (zi+1);
    } while (((((vmod(tm,60)==0)||(tm<60)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"A train travels ",s(nm(((zs*tm)/60)))," km at an average speed",nl(),"of ",s(zs)," km/h. How long does the journey take?",nl(),"Give your answer in hours and minutes.",nl(),"(3 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"Time = distance ",chrw(247)," speed = ",s(nm(((zs*tm)/60)))," ",chrw(247)," ",s(zs)," = ",s(nm((tm/60)))," hours",nl(),s(nm(((tm/60)-int((tm/60)))))," hours ",chrw(215)," 60 = ",s((tm-(60*int((tm/60)))))," minutes",nl(),"Time = ",s(hm(tm)));
    sett("Ans4",zt);
  }
}

function new_a1() {
  let zt = undefined, zv = undefined, zi = undefined, a = undefined, b = undefined, c = undefined, d = undefined, e = undefined, f = undefined, p = undefined, h = undefined, q = undefined, k = undefined, _sc0 = undefined;
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D1: do {
      a = randi(2,6);
      b = randi(1,5);
      c = randi(1,9);
      d = randi(2,6);
      e = randi(1,5);
      f = randi(1,9);
      zi = (zi+1);
    } while (((((a*c)==(d*f)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Expand and simplify",nl(),s(a),"(",s(coef(b,("x")))," + ",s(c),") + ",s(d),"(",s(coef(e,("x")))," ",chrw(8722)," ",s(f),")",nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Multiply every term in each bracket:",nl(),"= ",s(coef((a*b),("x")))," + ",s((a*c))," + ",s(coef((d*e),("x")))," ",chrw(8722)," ",s((d*f)),nl(),"Collect like terms:",nl(),"= ",s(lin(((a*b)+(d*e)),((a*c)-(d*f)))));
    sett("Ans1",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D2: do {
      a = randi(2,6);
      b = randi(1,5);
      c = randi(1,9);
      d = randi(2,6);
      e = randi(1,5);
      f = randi(1,9);
      zi = (zi+1);
    } while (((((a*b)==(d*e)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Expand and simplify",nl(),s(a),"(",s(coef(b,("x")))," + ",s(c),") ",chrw(8722)," ",s(d),"(",s(coef(e,("x")))," ",chrw(8722)," ",s(f),")",nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Careful: ",chrw(8722)," ",chrw(215)," ",chrw(8722)," = +",nl(),"= ",s(coef((a*b),("x")))," + ",s((a*c))," ",chrw(8722)," ",s(coef((d*e),("x")))," + ",s((d*f)),nl(),"Collect like terms:",nl(),"= ",s(lin(((a*b)-(d*e)),((a*c)+(d*f)))));
    sett("Ans1",zt);
  }
  zv = randi(1,3);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D3: do {
      a = randi((-9),9);
      b = randi((-9),9);
      zi = (zi+1);
    } while ((((((a==0)||(b==0))||((a+b)==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Expand and simplify",nl(),"(x",s(sgnn(a)),")(x",s(sgnn(b)),")",nl(),"(2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Multiply each term by each term (FOIL / grid):",nl(),"= x",chrw(178),s(term(b,1,("x"),false)),s(term(a,1,("x"),false)),s(term((a*b),0,("x"),false)),nl(),"= ",s(poly(array(1,(a+b),(a*b)))));
    sett("Ans2",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D4: do {
      p = randi(2,5);
      a = randi((-9),9);
      b = randi((-9),9);
      zi = (zi+1);
    } while ((((((a==0)||(b==0))||(((p*b)+a)==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Expand and simplify",nl(),"(",s(coef(p,("x"))),s(sgnn(a)),")(x",s(sgnn(b)),")",nl(),"(2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Multiply each term by each term (FOIL / grid):",nl(),"= ",s(p),"x",chrw(178),s(term((p*b),1,("x"),false)),s(term(a,1,("x"),false)),s(term((a*b),0,("x"),false)),nl(),"= ",s(poly(array(p,((p*b)+a),(a*b)))));
    sett("Ans2",zt);
  } else if ((_sc0==3)) {
    zi = 0;
    D5: do {
      a = randi((-9),9);
      zi = (zi+1);
    } while ((((a==0))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Expand and simplify",nl(),"(x",s(sgnn(a)),")",chrw(178),nl(),"(2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"(x",s(sgnn(a)),")",chrw(178)," = (x",s(sgnn(a)),")(x",s(sgnn(a)),")",nl(),"= x",chrw(178),s(term(a,1,("x"),false)),s(term(a,1,("x"),false)),s(term((a*a),0,("x"),false)),nl(),"= ",s(poly(array(1,(2*a),(a*a)))),nl(),"(Not x",chrw(178)," + ",s((a*a))," ",chrw(8212)," remember the middle terms!)");
    sett("Ans2",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D6: do {
      h = randi(2,6);
      p = randi(1,6);
      q = randi(1,9);
      zi = (zi+1);
    } while ((((gcd(p,q)>1))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Factorise fully",nl(),s(coef((h*p),(cat("x",chrw(178)))))," + ",s(coef((h*q),("x"))),nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Highest common factor of ",s((h*p))," and ",s((h*q))," is ",s(h),nl(),"Both terms contain x",nl(),"HCF = ",s(h),"x",nl(),"= ",s(h),"x(",s(coef(p,("x")))," + ",s(q),")");
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D7: do {
      h = randi(2,6);
      p = randi(1,6);
      q = randi(1,6);
      zi = (zi+1);
    } while ((((gcd(p,q)>1))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Factorise fully",nl(),s((h*p)),"a",chrw(178),"b ",chrw(8722)," ",s((h*q)),"ab",chrw(178),nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Number: HCF of ",s((h*p))," and ",s((h*q))," is ",s(h),nl(),"Letters: both terms contain a and b",nl(),"HCF = ",s(h),"ab",nl(),"= ",s(h),"ab(",s(coef(p,("a")))," ",chrw(8722)," ",s(coef(q,("b"))),")");
    sett("Ans3",zt);
  }
  zv = randi(1,3);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D8: do {
      p = randi((-9),9);
      q = randi((-9),9);
      zi = (zi+1);
    } while ((((((p==0)||(q==0))||((p+q)==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Factorise",nl(),s(poly(array(1,(p+q),(p*q)))),nl(),"(2 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"Find two numbers that",nl(),"multiply to ",s((p*q)),"  and  add to ",s((p+q)),":     ",s(p)," and ",s(q),nl(),"= (x",s(sgnn(p)),")(x",s(sgnn(q)),")");
    sett("Ans4",zt);
  } else if ((_sc0==2)) {
    k = randi(2,12);
    zt = "";
    zt = cat(zt,"Factorise",nl(),"x",chrw(178)," ",chrw(8722)," ",s((k*k)),nl(),"(2 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"Difference of two squares:   x",chrw(178)," ",chrw(8722)," ",s(k),chrw(178),nl(),"= (x + ",s(k),")(x ",chrw(8722)," ",s(k),")");
    sett("Ans4",zt);
  } else if ((_sc0==3)) {
    zi = 0;
    D9: do {
      p = randi((-9),9);
      q = randi((-9),9);
      zi = (zi+1);
    } while (((((((p==0)||(q==0))||((p+q)==0))||(p==q)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Solve by factorising",nl(),s(poly(array(1,(p+q),(p*q))))," = 0",nl(),"(3 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"Two numbers that multiply to ",s((p*q))," and add to ",s((p+q)),":   ",s(p)," and ",s(q),nl(),"(x",s(sgnn(p)),")(x",s(sgnn(q)),") = 0",nl(),"x",s(sgnn(p))," = 0   or   x",s(sgnn(q))," = 0",nl(),"x = ",s((-p)),"   or   x = ",s((-q)));
    sett("Ans4",zt);
  }
}

function new_a2() {
  let zt = undefined, zv = undefined, zi = undefined, x = undefined, a = undefined, c = undefined, b = undefined, e = undefined, p = undefined, q = undefined, _sc0 = undefined;
  zi = 0;
  D1: do {
    x = randi((-6),9);
    a = randi(4,9);
    c = randi(1,7);
    b = randi((-15),15);
    zi = (zi+1);
  } while ((((((((a-c)<2)||(b==0))||(x==0))||((((a*x)+b)-(c*x))==0)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Solve",nl(),s(lin(a,b))," = ",s(lin(c,(((a*x)+b)-(c*x)))),nl(),"(3 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"Subtract ",s(coef(c,("x")))," from both sides:   ",s(lin((a-c),b))," = ",s((((a*x)+b)-(c*x))),nl(),s(iif((b>0),("Subtract"),("Add")))," ",s(abs(b)),":   ",s(coef((a-c),("x")))," = ",s((((a-c))*x)),nl(),"Divide by ",s((a-c)),":   x = ",s(x));
  sett("Ans1",zt);
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D2: do {
      a = randi(2,6);
      b = randi(2,5);
      x = randi((-5),9);
      c = randi((-9),9);
      zi = (zi+1);
    } while (((((c==0)||(x==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Solve",nl(),s(a),"(",s(lin(b,c)),") = ",s((a*(((b*x)+c)))),nl(),"(3 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Expand the bracket:   ",s(lin((a*b),(a*c)))," = ",s((a*(((b*x)+c)))),nl(),s(iif(((a*c)>0),("Subtract"),("Add")))," ",s(abs((a*c))),":   ",s(coef((a*b),("x")))," = ",s(((a*b)*x)),nl(),"Divide by ",s((a*b)),":   x = ",s(x));
    sett("Ans2",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D3: do {
      a = randi(3,8);
      c = randi(2,7);
      b = randi((-9),9);
      x = randi((-5),12);
      zi = (zi+1);
    } while ((((((((c>=a)||(b==0))||(vmod(((a*((x+b)))),c)!=0))||((x-idiv((a*((x+b))),c))==0))||(x==0)))&&(zi<20000)));
    e = (x-idiv((a*((x+b))),c));
    zt = "";
    zt = cat(zt,"Solve",nl(),s(a),"(x",s(sgnn(b)),") = ",s(c),"(x",s(sgnn((-e))),")",nl(),"(3 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Expand both sides:   ",s(lin(a,(a*b)))," = ",s(lin(c,((-c)*e))),nl(),"Subtract ",s(coef(c,("x"))),":   ",s(lin((a-c),(a*b)))," = ",s(((-c)*e)),nl(),s(iif(((a*b)>0),("Subtract"),("Add")))," ",s(abs((a*b))),":   ",s(coef((a-c),("x")))," = ",s((((-c)*e)-(a*b))),nl(),"Divide by ",s((a-c)),":   x = ",s(x));
    sett("Ans2",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D4: do {
      a = randi(2,7);
      b = randi((-9),9);
      c = randi(2,6);
      x = randi((-4),12);
      zi = (zi+1);
    } while ((((((b==0)||(vmod((((a*x)+b)),c)!=0))||(((a*x)+b)==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Solve",nl(),"(",s(lin(a,b)),") / ",s(c)," = ",s(idiv((((a*x)+b)),c)),nl(),"(3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Multiply both sides by ",s(c),":   ",s(lin(a,b))," = ",s(idiv((((a*x)+b)),(c*c))),nl(),s(iif((b>0),("Subtract"),("Add")))," ",s(abs(b)),":   ",s(coef(a,("x")))," = ",s((a*x)),nl(),"Divide by ",s(a),":   x = ",s(x));
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D5: do {
      a = randi(2,6);
      b = randi(2,6);
      p = randi((-9),9);
      x = randi((-6),12);
      zi = (zi+1);
    } while (((((((a==b)||(p==0))||(vmod(((b*((x+p)))),a)!=0))||((x-idiv((b*((x+p))),a))==0)))&&(zi<20000)));
    q = (x-idiv((b*((x+p))),a));
    zt = "";
    zt = cat(zt,"Solve",nl(),"(x",s(sgnn(p)),") / ",s(a)," = (x",s(sgnn((-q))),") / ",s(b),nl(),"(3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Cross-multiply:   ",s(b),"(x",s(sgnn(p)),") = ",s(a),"(x",s(sgnn((-q))),")",nl(),s(lin(b,(b*p)))," = ",s(lin(a,((-a)*q))),nl(),"Collect:   ",s(coef((b-a),("x")))," = ",s((((-a)*q)-(b*p))),nl(),"x = ",s(x));
    sett("Ans3",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D6: do {
      x = randi(4,15);
      a = randi(1,9);
      b = randi(1,9);
      zi = (zi+1);
    } while (((((((2*x)-b)<=1)||(a==b)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"A rectangle has length (",s(lin(2,(-b))),") cm and",nl(),"width (",s(lin(1,a)),") cm. Its perimeter is ",s((2*((((3*x)+a)-b))))," cm.",nl(),"(a)  Find x.",nl(),"(b)  Find the area of the rectangle.  (4 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"Perimeter = 2 ",chrw(215)," (length + width)",nl(),"2(",s(lin(2,(-b)))," + ",s(lin(1,a)),") = ",s((2*((((3*x)+a)-b)))),nl(),s(lin(6,((2*a)-(2*b))))," = ",s((2*((((3*x)+a)-b)))),",   6x = ",s((6*x)),",   x = ",s(x),nl(),"(b)  Length = ",s(((2*x)-b))," cm,  width = ",s((x+a))," cm",nl(),"      Area = ",s(((2*x)-b))," ",chrw(215)," ",s((x+a))," = ",s(((((2*x)-b))*((x+a))))," cm",chrw(178));
    sett("Ans4",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D7: do {
      x = randi(12,25);
      a = randi(5,30);
      b = randi(5,20);
      c = (((180-(6*x))-a)+b);
      zi = (zi+1);
    } while ((((((((3*x)+c)<=5)||(((2*x)-b)<=5))||((((180-(6*x))-a)+b)==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"The angles in a triangle are",nl(),"(",s(lin(1,a)),")",chrw(176),",  (",s(lin(2,(-b))),")",chrw(176),"  and  (",s(lin(3,c)),")",chrw(176),".",nl(),"Find x and the size of the largest angle.",nl(),"(4 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"Angles in a triangle add up to 180",chrw(176),nl(),s(lin(1,a))," + ",s(lin(2,(-b)))," + ",s(lin(3,c))," = 180",nl(),s(lin(6,((a-b)+c)))," = 180,   6x = ",s((6*x)),",   x = ",s(x),nl(),"Angles: ",s((x+a)),chrw(176),",  ",s(((2*x)-b)),chrw(176),",  ",s(((3*x)+c)),chrw(176),nl(),"Largest = ",s(mx(mx((x+a),((2*x)-b)),((3*x)+c))),chrw(176));
    sett("Ans4",zt);
  }
}

function new_a3() {
  let zt = undefined, zv = undefined, zi = undefined, a = undefined, b = undefined, p = undefined, q = undefined, u = undefined, t = undefined, k = undefined, r = undefined, m = undefined, v = undefined, x = undefined, n = undefined, _sc0 = undefined;
  zv = randi(1,3);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    a = randi((-6),(-1));
    b = randi(2,9);
    p = randi(2,5);
    q = randi(2,5);
    zt = "";
    zt = cat(zt,"Work out the value of   ",s(p),"a",chrw(178)," ",chrw(8722)," ",s(q),"b",nl(),"when  a = ",s(a),"  and  b = ",s(b),".",nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,s(p)," ",chrw(215)," (",s(a),")",chrw(178)," ",chrw(8722)," ",s(q)," ",chrw(215)," ",s(b),nl(),"(",s(a),")",chrw(178)," = ",s((a*a)),"   (a negative squared is positive)",nl(),"= ",s(((p*a)*a))," ",chrw(8722)," ",s((q*b)),nl(),"= ",s((((p*a)*a)-(q*b))));
    sett("Ans1",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D1: do {
      u = randi((-5),20);
      a = randi((-6),9);
      t = randi(2,12);
      zi = (zi+1);
    } while ((((a==0))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"v = u + at",nl(),"Work out v when  u = ",s(u),",  a = ",s(a),"  and  t = ",s(t),".",nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"v = ",s(u)," + ",s(br(a))," ",chrw(215)," ",s(t),nl(),"= ",s(u)," + ",s(br((a*t))),nl(),"= ",s((u+(a*t))));
    sett("Ans1",zt);
  } else if ((_sc0==3)) {
    zi = 0;
    D2: do {
      u = randi(0,12);
      t = randi(2,8);
      a = (2*randi((-4),5));
      zi = (zi+1);
    } while ((((a==0))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"s = ut + ",chrw(189),"at",chrw(178),nl(),"Work out s when  u = ",s(u),",  t = ",s(t),"  and  a = ",s(a),".",nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"s = ",s(u)," ",chrw(215)," ",s(t)," + ",chrw(189)," ",chrw(215)," ",s(br(a))," ",chrw(215)," ",s(t),chrw(178),nl(),"= ",s((u*t))," + ",chrw(189)," ",chrw(215)," ",s(br(a))," ",chrw(215)," ",s((t*t)),nl(),"= ",s((u*t))," + ",s(br((((a*t)*t)/2))),nl(),"= ",s(((u*t)+(((a*t)*t)/2))));
    sett("Ans1",zt);
  }
  zv = randi(1,3);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D3: do {
      a = randi(2,9);
      b = randi((-9),9);
      zi = (zi+1);
    } while ((((b==0))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Make x the subject of",nl(),"y = ",s(lin(a,b)),nl(),"(2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,s(iif((b>0),("Subtract"),("Add")))," ",s(abs(b))," on both sides:   y",s(sgnn((-b)))," = ",s(a),"x",nl(),"Divide by ",s(a),":   x = (y",s(sgnn((-b))),") / ",s(a));
    sett("Ans2",zt);
  } else if ((_sc0==2)) {
    k = randi(2,9);
    zt = "";
    zt = cat(zt,"Make n the subject of",nl(),"T = ",s(k),"(m + n)",nl(),"(2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Divide both sides by ",s(k),":   T/",s(k)," = m + n",nl(),"Subtract m:   n = T/",s(k)," ",chrw(8722)," m");
    sett("Ans2",zt);
  } else if ((_sc0==3)) {
    zi = 0;
    D4: do {
      a = randi((-9),9);
      b = randi(2,9);
      zi = (zi+1);
    } while ((((a==0))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Make x the subject of",nl(),"y = (x",s(sgnn(a)),") / ",s(b),nl(),"(2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Multiply both sides by ",s(b),":   ",s(b),"y = x",s(sgnn(a)),nl(),s(iif((a>0),("Subtract"),("Add")))," ",s(abs(a)),":   x = ",s(b),"y",s(sgnn((-a))));
    sett("Ans2",zt);
  }
  zv = randi(1,3);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    k = randi(2,9);
    r = randi(2,9);
    zt = "";
    zt = cat(zt,"A = ",s(k),"r",chrw(178),nl(),"(a)  Make r the subject.",nl(),"(b)  Find r when A = ",s(((k*r)*r)),".",nl(),"(3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"(a)  Divide by ",s(k),":   A/",s(k)," = r",chrw(178),nl(),"      Square root:   r = ",chrw(8730),"(A/",s(k),")",nl(),"(b)  r = ",chrw(8730),"(",s(((k*r)*r))," ",chrw(247)," ",s(k),") = ",chrw(8730),s((r*r))," = ",s(r));
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    m = randi(2,10);
    v = randi(2,12);
    zt = "";
    zt = cat(zt,"E = ",chrw(189),"mv",chrw(178),nl(),"(a)  Make v the subject.",nl(),"(b)  Find v when E = ",s(nm((((m*v)*v)/2)))," and m = ",s(m),".",nl(),"(3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"(a)  ",chrw(215)," 2:   2E = mv",chrw(178),nl(),"      ",chrw(247)," m:   2E/m = v",chrw(178),nl(),"      v = ",chrw(8730),"(2E/m)",nl(),"(b)  v = ",chrw(8730),"(2 ",chrw(215)," ",s(nm((((m*v)*v)/2)))," ",chrw(247)," ",s(m),") = ",chrw(8730),s((v*v))," = ",s(v));
    sett("Ans3",zt);
  } else if ((_sc0==3)) {
    a = randi(2,6);
    b = randi(1,12);
    x = randi(2,8);
    zt = "";
    zt = cat(zt,"y = ",s(a),"x",chrw(178)," ",chrw(8722)," ",s(b),nl(),"(a)  Make x the subject.",nl(),"(b)  Find x when y = ",s((((a*x)*x)-b)),"  (x > 0).",nl(),"(3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"(a)  Add ",s(b),":   y + ",s(b)," = ",s(a),"x",chrw(178),nl(),"      Divide by ",s(a),":   (y + ",s(b),") / ",s(a)," = x",chrw(178),nl(),"      x = ",chrw(8730),"((y + ",s(b),") / ",s(a),")",nl(),"(b)  x = ",chrw(8730),"((",s((((a*x)*x)-b))," + ",s(b),") ",chrw(247)," ",s(a),") = ",chrw(8730),s((x*x))," = ",s(x));
    sett("Ans3",zt);
  }
  zi = 0;
  D5: do {
    a = pick(2.5,3,3.5,4,4.5);
    b = pick(1.2,1.5,1.8,2,2.2,2.5);
    n = randi(3,15);
    k = randi(4,20);
    zi = (zi+1);
  } while ((((k==n))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"A taxi charges ",chrw(163),s(dpl(a,2))," plus ",chrw(163),s(dpl(b,2))," per mile.",nl(),"(a)  Write a formula for the cost, ",chrw(163),"C, of m miles.",nl(),"(b)  Find the cost of a ",s(n)," mile journey.",nl(),"(c)  A journey costs ",s(money((a+(b*k)))),". How far was it?");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,"(a)  C = ",s(nm(a))," + ",s(nm(b)),"m",nl(),"(b)  C = ",s(nm(a))," + ",s(nm(b))," ",chrw(215)," ",s(n)," = ",s(money((a+(b*n)))),nl(),"(c)  ",s(nm((a+(b*k))))," = ",s(nm(a))," + ",s(nm(b)),"m",nl(),"      ",s(nm((b*k)))," = ",s(nm(b)),"m,   m = ",s(k)," miles");
  sett("Ans4",zt);
}

function new_a4() {
  let zt = undefined, zv = undefined, zi = undefined, d = undefined, f = undefined, a = undefined, b = undefined, k = undefined, off = undefined, n = undefined, c = undefined, x = undefined, _sc0 = undefined;
  zi = 0;
  D1: do {
    d = randi((-6),9);
    f = randi((-10),15);
    zi = (zi+1);
  } while (((((d==0)||(f==d)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Find an expression for the nth term of",nl(),s(f),",   ",s((f+d)),",   ",s((f+(2*d))),",   ",s((f+(3*d))),",   ...",nl(),"(2 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"Common difference = ",s(d),"   ",chrw(8594),"   ",s(coef(d,("n"))),nl(),"Compare with the first term:   ",s(f)," ",chrw(8722)," ",s(br(d))," = ",s((f-d)),nl(),"nth term = ",s(lin(d,(f-d),("n"))),nl(),"Check n = 2:   ",s(d)," ",chrw(215)," 2",s(sgnn((f-d)))," = ",s((f+d)),"  ",chrw(10003));
  sett("Ans1",zt);
  zi = 0;
  D2: do {
    a = randi(3,9);
    b = randi((-5),9);
    k = randi(20,80);
    off = pick(0,0,1,2);
    zi = (zi+1);
  } while (((((off>=a)||(b==0)))&&(zi<20000)));
  n = (((a*k)+b)+off);
  zt = "";
  zt = cat(zt,"The nth term of a sequence is ",s(lin(a,b,("n"))),".",nl(),"Is ",s(n)," a term in the sequence?",nl(),"Explain your answer.",nl(),"(2 marks)");
  sett("Q2",zt);
  zt = "";
  zt = cat(zt,s(lin(a,b,("n")))," = ",s(n),nl(),s(a),"n = ",s((n-b)),nl(),"n = ",s((n-b))," ",chrw(247)," ",s(a)," = ",s(iif((vmod(((n-b)),a)==0),s(idiv(((n-b)),a)),(dpl((((n-b))/a),2)+("...")))),nl(),s(iif((off==0),(("n is a whole number, so YES: it is term ")+s(k)),("n is not a whole number, so NO"))));
  sett("Ans2",zt);
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D3: do {
      a = randi((-5),8);
      b = randi((-10),10);
      zi = (zi+1);
    } while (((((a==0)||(b==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"The nth term of a sequence is ",s(lin(a,b,("n"))),".",nl(),"(a)  Write down the first three terms.",nl(),"(b)  Work out the 20th term.",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"(a)  n = 1:  ",s((a+b)),"      n = 2:  ",s(((2*a)+b)),"      n = 3:  ",s(((3*a)+b)),nl(),"(b)  n = 20:   ",s(a)," ",chrw(215)," 20",s(sgnn(b))," = ",s(((20*a)+b)));
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D4: do {
      b = randi((-3),4);
      c = randi((-9),9);
      zi = (zi+1);
    } while (((((b==0)||(c==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"The nth term of a sequence is ",s(poly(array(1,b,c),("n"))),".",nl(),"(a)  Write down the first three terms.",nl(),"(b)  Work out the 10th term.",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"(a)  n = 1:  1",s(sgnn(b)),s(sgnn(c))," = ",s(((1+b)+c)),nl(),"      n = 2:  4",s(sgnn((2*b))),s(sgnn(c))," = ",s(((4+(2*b))+c)),nl(),"      n = 3:  9",s(sgnn((3*b))),s(sgnn(c))," = ",s(((9+(3*b))+c)),nl(),"(b)  n = 10:  100",s(sgnn((10*b))),s(sgnn(c))," = ",s(((100+(10*b))+c)));
    sett("Ans3",zt);
  }
  zi = 0;
  D5: do {
    a = randi(3,9);
    b = randi((-9),9);
    x = randi(80,300);
    zi = (zi+1);
  } while ((((b==0))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"The nth term of a sequence is ",s(lin(a,b,("n"))),".",nl(),"Which is the first term greater than ",s(x),"?",nl(),"(2 marks)");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,s(lin(a,b,("n")))," > ",s(x),nl(),s(a),"n > ",s((x-b)),nl(),"n > ",s(iif((vmod(((x-b)),a)==0),s(idiv(((x-b)),a)),(dpl((((x-b))/a),2)+("...")))),nl(),"Smallest whole number:  n = ",s((int((((x-b))/a))+1)),nl(),"Term = ",s(a)," ",chrw(215)," ",s((int((((x-b))/a))+1)),s(sgnn(b))," = ",s(((a*((int((((x-b))/a))+1)))+b)));
  sett("Ans4",zt);
}

function new_a5() {
  let zt = undefined, zv = undefined, zi = undefined, m = undefined, c = undefined, k = undefined, q = undefined, r = undefined, x1 = undefined, y1 = undefined, dx = undefined, dy = undefined, px = undefined, py = undefined, zs = undefined, onl = undefined, off = undefined, t = undefined, _sc0 = undefined;
  zv = randi(1,3);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D1: do {
      m = randi((-6),8);
      c = randi((-9),9);
      zi = (zi+1);
    } while (((((m==0)||(c==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Write down (a) the gradient and (b) the y-intercept",nl(),"of the line  y = ",s(lin(m,c)),nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Compare with  y = mx + c",nl(),"(a)  Gradient = ",s(m),nl(),"(b)  y-intercept = ",s(c),"   (it crosses the y-axis at (0, ",s(c),"))");
    sett("Ans1",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D2: do {
      k = randi(2,5);
      m = randi((-5),6);
      c = randi((-9),9);
      zi = (zi+1);
    } while (((((m==0)||(c==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Find (a) the gradient and (b) the y-intercept",nl(),"of the line  ",s(k),"y = ",s(lin((k*m),(k*c))),nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Make y the subject first: divide by ",s(k),nl(),"y = ",s(lin(m,c)),nl(),"(a)  Gradient = ",s(m),nl(),"(b)  y-intercept = ",s(c));
    sett("Ans1",zt);
  } else if ((_sc0==3)) {
    zi = 0;
    D3: do {
      q = randi(2,8);
      r = randi((-9),12);
      zi = (zi+1);
    } while ((((r==0))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Find (a) the gradient and (b) the y-intercept",nl(),"of the line  y + ",s(coef(q,("x")))," = ",s(r),nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Make y the subject: subtract ",s(coef(q,("x"))),nl(),"y = ",s(lin((-q),r)),nl(),"(a)  Gradient = ",s((-q)),nl(),"(b)  y-intercept = ",s(r));
    sett("Ans1",zt);
  }
  zi = 0;
  D4: do {
    x1 = randi((-5),5);
    y1 = randi((-6),8);
    dx = randi(1,6);
    dy = randi((-10),12);
    zi = (zi+1);
  } while ((((dy==0))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Work out the gradient of the line through",nl(),"(",s(x1),", ",s(y1),")  and  (",s((x1+dx)),", ",s((y1+dy)),")",nl(),"(2 marks)");
  sett("Q2",zt);
  zt = "";
  zt = cat(zt,"Gradient = change in y ",chrw(247)," change in x",nl(),"= (",s((y1+dy))," ",chrw(8722)," ",s(br(y1)),") ",chrw(247)," (",s((x1+dx))," ",chrw(8722)," ",s(br(x1)),")",nl(),"= ",s(dy)," ",chrw(247)," ",s(dx),nl(),"= ",s(frac(dy,dx)));
  sett("Ans2",zt);
  zi = 0;
  D5: do {
    m = randi((-4),5);
    c = randi((-8),8);
    x1 = randi((-4),3);
    dx = randi(1,4);
    zi = (zi+1);
  } while ((((((m==0)||(c==0))||(x1==0)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Find the equation of the line through",nl(),"(",s(x1),", ",s(((m*x1)+c)),")  and  (",s((x1+dx)),", ",s(((m*((x1+dx)))+c)),")",nl(),"(3 marks)");
  sett("Q3",zt);
  zt = "";
  zt = cat(zt,"Gradient = (",s(((m*((x1+dx)))+c))," ",chrw(8722)," ",s(br(((m*x1)+c))),") ",chrw(247)," (",s((x1+dx))," ",chrw(8722)," ",s(br(x1)),") = ",s((m*dx))," ",chrw(247)," ",s(dx)," = ",s(m),nl(),"y = ",s(coef(m,("x")))," + c.   Substitute (",s(x1),", ",s(((m*x1)+c)),"):",nl(),s(((m*x1)+c))," = ",s(m)," ",chrw(215)," ",s(br(x1))," + c",nl(),s(((m*x1)+c))," = ",s((m*x1))," + c,   c = ",s(c),nl(),"y = ",s(lin(m,c)));
  sett("Ans3",zt);
  zi = 0;
  D6: do {
    m = randi((-4),5);
    c = randi((-9),9);
    px = randi((-4),6);
    py = randi((-8),12);
    zs = randi((-5),6);
    onl = randi(0,1);
    off = pick((-2),(-1),1,2);
    zi = (zi+1);
  } while (((((((m==0)||(c==0))||((py-(m*px))==c))||(px==0)))&&(zi<20000)));
  t = (((m*zs)+c)+iif((onl==1),0,off));
  zt = "";
  zt = cat(zt,"Line L has equation  y = ",s(lin(m,c)),nl(),"(a)  Find the equation of the line parallel to L",nl(),"      that passes through (",s(px),", ",s(py),").",nl(),"(b)  Does the point (",s(zs),", ",s(t),") lie on L?  (4 marks)");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,"(a)  Parallel ",chrw(8594)," same gradient, ",s(m),nl(),"      ",s(py)," = ",s(m)," ",chrw(215)," ",s(br(px))," + c,   c = ",s((py-(m*px))),nl(),"      y = ",s(lin(m,(py-(m*px)))),nl(),"(b)  When x = ",s(zs),":   y = ",s(m)," ",chrw(215)," ",s(br(zs)),s(sgnn(c))," = ",s(((m*zs)+c)),nl(),"      ",s(iif((onl==1),("Yes, the point lies on L"),(((("No: y would be ")+s(((m*zs)+c)))+(", not "))+s(t)))));
  sett("Ans4",zt);
}

function new_a6() {
  let zt = undefined, zv = undefined, zi = undefined, a = undefined, b = undefined, c = undefined, sym = undefined, d = undefined, flip = undefined, p = undefined, q = undefined, r = undefined, k = undefined, t = undefined, fee = undefined, m = undefined, _sc0 = undefined;
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D1: do {
      a = randi(2,9);
      b = randi((-12),12);
      c = randi((-10),30);
      sym = pick((">"),("<"),(chrw(8805)),(chrw(8804)));
      zi = (zi+1);
    } while (((((b==0)||(c==b)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Solve",nl(),s(lin(a,b))," ",s(sym)," ",s(c),nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Solve it like an equation, keeping the sign.",nl(),s(iif((b>0),("Subtract"),("Add")))," ",s(abs(b)),":   ",s(coef(a,("x")))," ",s(sym)," ",s((c-b)),nl(),"Divide by ",s(a),":   x ",s(sym)," ",s(frac((c-b),a)));
    sett("Ans1",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D2: do {
      a = randi(2,8);
      c = randi(5,30);
      d = randi((-12),20);
      sym = pick((">"),("<"),(chrw(8805)),(chrw(8804)));
      zi = (zi+1);
    } while ((((c==d))&&(zi<20000)));
    flip = iif((sym==(">")),("<"),iif((sym==("<")),(">"),iif((sym==(chrw(8805))),(chrw(8804)),(chrw(8805)))));
    zt = "";
    zt = cat(zt,"Solve",nl(),s(c)," ",chrw(8722)," ",s(coef(a,("x")))," ",s(sym)," ",s(d),nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Subtract ",s(c),":   ",chrw(8722),s(coef(a,("x")))," ",s(sym)," ",s((d-c)),nl(),"Divide by ",chrw(8722),s(a),":  REVERSE the inequality sign",nl(),"x ",s(flip)," ",s(frac((c-d),a)));
    sett("Ans1",zt);
  }
  zi = 0;
  D3: do {
    p = randi(1,9);
    q = randi((-5),5);
    r = randi(3,15);
    k = pick(2,3);
    zi = (zi+1);
  } while ((((((q==0)||((int((((r-q))/k))-int(((((-p)-q))/k)))<3))||((int((((r-q))/k))-int(((((-p)-q))/k)))>9)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"n is an integer.",nl(),"List all the possible values of n such that",nl(),s((-p))," < ",s(lin(k,q,("n")))," ",chrw(8804)," ",s(r),nl(),"(3 marks)");
  sett("Q2",zt);
  zt = "";
  zt = cat(zt,s(iif((q>0),("Subtract"),("Add")))," ",s(abs(q)),s(iif((q>0),(" from"),(" to")))," every part:   ",s(((-p)-q))," < ",s(k),"n ",chrw(8804)," ",s((r-q)),nl(),"Divide every part by ",s(k),":   ",s(frac(((-p)-q),k))," < n ",chrw(8804)," ",s(frac((r-q),k)),nl(),"n = ",s(intlist((int(((((-p)-q))/k))+1),int((((r-q))/k)))));
  sett("Ans2",zt);
  zi = 0;
  D4: do {
    a = randi(3,7);
    b = randi(1,7);
    c = randi((-8),12);
    sym = pick(("<"),(chrw(8804)),(">"),(chrw(8805)));
    zi = (zi+1);
  } while ((((c==0))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Solve",nl(),s(a),"(x ",chrw(8722)," ",s(b),") ",s(sym)," ",s(lin(1,c)),nl(),"(3 marks)");
  sett("Q3",zt);
  zt = "";
  zt = cat(zt,"Expand:   ",s(lin(a,((-a)*b)))," ",s(sym)," ",s(lin(1,c)),nl(),"Subtract x:   ",s(lin((a-1),((-a)*b)))," ",s(sym)," ",s(c),nl(),"Add ",s((a*b)),":   ",s(coef((a-1),("x")))," ",s(sym)," ",s((c+(a*b))),nl(),"Divide by ",s((a-1)),":   x ",s(sym)," ",s(frac((c+(a*b)),(a-1))));
  sett("Ans3",zt);
  zi = 0;
  D5: do {
    t = pick(6,7.5,8,9,12,12.5,15);
    fee = pick(2,2.5,3,4,5);
    m = randi(50,150);
    zi = (zi+1);
  } while ((((((((m-fee))/t))==int((((m-fee))/t))))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Concert tickets cost ",chrw(163),s(dpl(t,2))," each.",nl(),"There is also a booking fee of ",chrw(163),s(dpl(fee,2))," per order.",nl(),"Sam has ",chrw(163),s(m),". What is the greatest number",nl(),"of tickets Sam can buy?  (3 marks)");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,s(nm(fee))," + ",s(nm(t)),"n ",chrw(8804)," ",s(m),nl(),s(nm(t)),"n ",chrw(8804)," ",s(nm((m-fee))),nl(),"n ",chrw(8804)," ",s(nm((m-fee)))," ",chrw(247)," ",s(nm(t))," = ",s(dpl((((m-fee))/t),2)),"...",nl(),"Greatest whole number:   ",s(int((((m-fee))/t)))," tickets");
  sett("Ans4",zt);
}

function new_a7() {
  let zt = undefined, zv = undefined, zi = undefined, x = undefined, y = undefined, a = undefined, b = undefined, d = undefined, e = undefined, k = undefined, p = undefined, _sc0 = undefined;
  zi = 0;
  D1: do {
    x = randi((-4),8);
    y = randi((-4),8);
    a = randi(1,6);
    b = randi(1,6);
    d = randi(1,6);
    zi = (zi+1);
  } while ((((((x==0)||(y==0))||(x==y)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Solve the simultaneous equations",nl(),s(xy(a,b))," = ",s(((a*x)+(b*y))),nl(),s(xy(d,(-b)))," = ",s(((d*x)-(b*y))),nl(),"(3 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"The y terms have opposite signs ",chrw(8594)," ADD",nl(),s(coef((a+d),("x")))," = ",s(((((a*x)+(b*y))+(d*x))-(b*y))),",   x = ",s(x),nl(),"Substitute into the first equation:",nl(),s(a)," ",chrw(215)," ",s(br(x))," + ",s(coef(b,("y")))," = ",s(((a*x)+(b*y))),nl(),s(coef(b,("y")))," = ",s((b*y)),",   y = ",s(y));
  sett("Ans1",zt);
  zi = 0;
  D2: do {
    x = randi((-4),8);
    y = randi((-4),8);
    a = randi(1,6);
    b = randi(2,7);
    e = randi(1,6);
    zi = (zi+1);
  } while (((((((x==0)||(y==0))||(b<=e))||(x==y)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Solve the simultaneous equations",nl(),s(xy(a,b))," = ",s(((a*x)+(b*y))),nl(),s(xy(a,e))," = ",s(((a*x)+(e*y))),nl(),"(3 marks)");
  sett("Q2",zt);
  zt = "";
  zt = cat(zt,"The x terms are the same ",chrw(8594)," SUBTRACT",nl(),s(coef((b-e),("y")))," = ",s(((b*y)-(e*y))),",   y = ",s(y),nl(),"Substitute into the first equation:",nl(),s(coef(a,("x")))," + ",s(b)," ",chrw(215)," ",s(br(y))," = ",s(((a*x)+(b*y))),nl(),s(coef(a,("x")))," = ",s((a*x)),",   x = ",s(x));
  sett("Ans2",zt);
  zi = 0;
  D3: do {
    x = randi((-3),7);
    y = randi((-3),7);
    a = randi(1,5);
    b = randi(1,4);
    d = randi(1,7);
    k = randi(2,4);
    zi = (zi+1);
  } while ((((((x==0)||(y==0))||(((k*a)-d)<=0)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Solve the simultaneous equations",nl(),s(xy(a,b))," = ",s(((a*x)+(b*y))),nl(),s(xy(d,(k*b)))," = ",s(((d*x)+((k*b)*y))),nl(),"(4 marks)");
  sett("Q3",zt);
  zt = "";
  zt = cat(zt,"Multiply the first equation by ",s(k),":",nl(),s(xy((k*a),(k*b)))," = ",s((k*(((a*x)+(b*y))))),nl(),"Subtract the second:   ",s(coef(((k*a)-d),("x")))," = ",s(((k*(((a*x)+(b*y))))-(((d*x)+((k*b)*y))))),",   x = ",s(x),nl(),"Substitute:   ",s(a)," ",chrw(215)," ",s(br(x))," + ",s(coef(b,("y")))," = ",s(((a*x)+(b*y))),nl(),"y = ",s(y));
  sett("Ans3",zt);
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D4: do {
      x = randi(12,60);
      y = randi(3,40);
      zi = (zi+1);
    } while ((((y>=x))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Two numbers have a sum of ",s((x+y)),nl(),"and a difference of ",s((x-y)),".",nl(),"Find the two numbers.",nl(),"(3 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"x + y = ",s((x+y)),nl(),"x ",chrw(8722)," y = ",s((x-y)),nl(),"Add:   2x = ",s((2*x)),",   x = ",s(x),nl(),"y = ",s((x+y))," ",chrw(8722)," ",s(x)," = ",s(y),nl(),"The numbers are ",s(x)," and ",s(y));
    sett("Ans4",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D5: do {
      a = randi(15,45);
      p = randi(20,60);
      zi = (zi+1);
    } while ((((a==p))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"3 apples and 2 pears cost ",s(((3*a)+(2*p))),"p.",nl(),"1 apple and 2 pears cost ",s((a+(2*p))),"p.",nl(),"Work out the cost of one apple and one pear.",nl(),"(3 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"3a + 2p = ",s(((3*a)+(2*p))),nl(),"a + 2p = ",s((a+(2*p))),nl(),"Subtract:   2a = ",s((2*a)),",   a = ",s(a),"p",nl(),"2p = ",s((a+(2*p)))," ",chrw(8722)," ",s(a)," = ",s((2*p)),",   p = ",s(p),"p");
    sett("Ans4",zt);
  }
}

function new_g2() {
  let zt = undefined, zv = undefined, zi = undefined, n = undefined, a1 = undefined, a2 = undefined, a3 = undefined, a4 = undefined, a5 = undefined, x = undefined, _sc0 = undefined;
  n = pick(5,6,8,9,10,12,15,18,20,24);
  zt = "";
  zt = cat(zt,"A regular polygon has ",s(n)," sides.",nl(),"Work out the size of",nl(),"(a)  each exterior angle",nl(),"(b)  each interior angle      (2 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"(a)  The exterior angles add up to 360",chrw(176),nl(),"      360 ",chrw(247)," ",s(n)," = ",s(nm((360/n))),chrw(176),nl(),"(b)  Interior + exterior = 180",chrw(176),nl(),"      180 ",chrw(8722)," ",s(nm((360/n)))," = ",s(nm((180-(360/n)))),chrw(176));
  sett("Ans1",zt);
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    n = pick(5,6,8,9,10,12,15,18,20,24,30,36);
    zt = "";
    zt = cat(zt,"Each exterior angle of a regular polygon is ",s(idiv(360,n)),chrw(176),".",nl(),"How many sides does the polygon have?",nl(),"(2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"The exterior angles add up to 360",chrw(176),nl(),"Number of sides = 360 ",chrw(247)," ",s(idiv(360,n))," = ",s(n));
    sett("Ans2",zt);
  } else if ((_sc0==2)) {
    n = pick(5,6,8,9,10,12,15,18,20,24,30,36);
    zt = "";
    zt = cat(zt,"Each interior angle of a regular polygon is ",s((180-idiv(360,n))),chrw(176),".",nl(),"How many sides does the polygon have?",nl(),"(3 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Exterior angle = 180 ",chrw(8722)," ",s((180-idiv(360,n)))," = ",s(idiv(360,n)),chrw(176),nl(),"Number of sides = 360 ",chrw(247)," ",s(idiv(360,n))," = ",s(n));
    sett("Ans2",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D1: do {
      a1 = randi(85,140);
      a2 = randi(85,140);
      a3 = randi(85,140);
      a4 = randi(85,140);
      zi = (zi+1);
    } while (((((((((540-a1)-a2)-a3)-a4)<70)||(((((540-a1)-a2)-a3)-a4)>160)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"A pentagon has angles",nl(),s(a1),chrw(176),",  ",s(a2),chrw(176),",  ",s(a3),chrw(176),",  ",s(a4),chrw(176),"  and  x",chrw(176),".",nl(),"Work out x.",nl(),"(3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Sum of interior angles = (5 ",chrw(8722)," 2) ",chrw(215)," 180 = 540",chrw(176),nl(),s(a1)," + ",s(a2)," + ",s(a3)," + ",s(a4)," = ",s((((a1+a2)+a3)+a4)),nl(),"x = 540 ",chrw(8722)," ",s((((a1+a2)+a3)+a4))," = ",s(((((540-a1)-a2)-a3)-a4)),chrw(176));
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D2: do {
      a1 = randi(95,150);
      a2 = randi(95,150);
      a3 = randi(95,150);
      a4 = randi(95,150);
      a5 = randi(95,150);
      zi = (zi+1);
    } while ((((((((((720-a1)-a2)-a3)-a4)-a5)<80)||((((((720-a1)-a2)-a3)-a4)-a5)>170)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"A hexagon has angles",nl(),s(a1),chrw(176),",  ",s(a2),chrw(176),",  ",s(a3),chrw(176),",  ",s(a4),chrw(176),",  ",s(a5),chrw(176),"  and  x",chrw(176),".",nl(),"Work out x.",nl(),"(3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Sum of interior angles = (6 ",chrw(8722)," 2) ",chrw(215)," 180 = 720",chrw(176),nl(),s(a1)," + ",s(a2)," + ",s(a3)," + ",s(a4)," + ",s(a5)," = ",s(((((a1+a2)+a3)+a4)+a5)),nl(),"x = 720 ",chrw(8722)," ",s(((((a1+a2)+a3)+a4)+a5))," = ",s((((((720-a1)-a2)-a3)-a4)-a5)),chrw(176));
    sett("Ans3",zt);
  }
  x = pick(108,120,135,140,144,150,156,160,165,100,110,125,130,145,155,158,170,175);
  zt = "";
  zt = cat(zt,"Can a regular polygon have an interior angle",nl(),"of ",s(x),chrw(176),"?  Explain your answer.",nl(),"(2 marks)");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,"Exterior angle = 180 ",chrw(8722)," ",s(x)," = ",s((180-x)),chrw(176),nl(),"Number of sides = 360 ",chrw(247)," ",s((180-x))," = ",s(iif((vmod(360,((180-x)))==0),s(idiv(360,((180-x)))),(dpl((360/((180-x))),2)+("...")))),nl(),s(iif((vmod(360,((180-x)))==0),("A whole number, so YES"),("Not a whole number, so NO"))));
  sett("Ans4",zt);
}

function new_g6() {
  let zt = undefined, zv = undefined, zi = undefined, a = undefined, b = undefined, c = undefined, x1 = undefined, y1 = undefined, dx = undefined, dy = undefined, l = undefined, f = undefined, zs = undefined, _sc0 = undefined;
  a = randi(3,15);
  b = randi(3,12);
  zt = "";
  zt = cat(zt,s(a)," cm");
  sett("d1_base",zt);
  zt = "";
  zt = cat(zt,s(b)," cm");
  sett("d1_ht",zt);
  zt = "";
  zt = cat(zt,"x");
  sett("d1_hyp",zt);
  zt = "";
  sett("d1_ang",zt);
  zt = "";
  zt = cat(zt,"Work out the",nl(),"length x.",nl(),"Give your answer",nl(),"to 1 d.p.",nl(),"(Not to scale)  (3 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"x is the hypotenuse (longest side) ",chrw(8594)," ADD the squares",nl(),"x",chrw(178)," = ",s(a),chrw(178)," + ",s(b),chrw(178)," = ",s((a*a))," + ",s((b*b))," = ",s(((a*a)+(b*b))),nl(),"x = ",chrw(8730),s(((a*a)+(b*b)))," = ",s(iif(issquare(((a*a)+(b*b))),s(sqr(((a*a)+(b*b)))),dpl(sqr(((a*a)+(b*b))),1)))," cm");
  sett("Ans1",zt);
  zi = 0;
  D1: do {
    c = randi(8,20);
    a = randi(3,16);
    zi = (zi+1);
  } while ((((a>=(c-1)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,s(a)," cm");
  sett("d2_base",zt);
  zt = "";
  zt = cat(zt,"x");
  sett("d2_ht",zt);
  zt = "";
  zt = cat(zt,s(c)," cm");
  sett("d2_hyp",zt);
  zt = "";
  sett("d2_ang",zt);
  zt = "";
  zt = cat(zt,"Work out the",nl(),"length x.",nl(),"Give your answer",nl(),"to 1 d.p.",nl(),"(Not to scale)  (3 marks)");
  sett("Q2",zt);
  zt = "";
  zt = cat(zt,"x is a shorter side ",chrw(8594)," SUBTRACT the squares",nl(),"x",chrw(178)," = ",s(c),chrw(178)," ",chrw(8722)," ",s(a),chrw(178)," = ",s((c*c))," ",chrw(8722)," ",s((a*a))," = ",s(((c*c)-(a*a))),nl(),"x = ",chrw(8730),s(((c*c)-(a*a)))," = ",s(iif(issquare(((c*c)-(a*a))),s(sqr(((c*c)-(a*a)))),dpl(sqr(((c*c)-(a*a))),1)))," cm");
  sett("Ans2",zt);
  zi = 0;
  D2: do {
    x1 = randi((-6),5);
    y1 = randi((-6),6);
    dx = randi(2,9);
    dy = randi((-8),9);
    zi = (zi+1);
  } while (((((dy==0)||issquare(((dx*dx)+(dy*dy)))))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Work out the distance between the points",nl(),"(",s(x1),", ",s(y1),")  and  (",s((x1+dx)),", ",s((y1+dy)),").",nl(),"Give your answer to 1 d.p.",nl(),"(3 marks)");
  sett("Q3",zt);
  zt = "";
  zt = cat(zt,"Across:   ",s((x1+dx))," ",chrw(8722)," ",s(br(x1))," = ",s(dx),nl(),"Up/down:   ",s((y1+dy))," ",chrw(8722)," ",s(br(y1))," = ",s(dy),nl(),"Distance",chrw(178)," = ",s(dx),chrw(178)," + ",s(br(dy)),chrw(178)," = ",s(((dx*dx)+(dy*dy))),nl(),"Distance = ",chrw(8730),s(((dx*dx)+(dy*dy)))," = ",s(dpl(sqr(((dx*dx)+(dy*dy))),1)));
  sett("Ans3",zt);
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D3: do {
      l = (randi(30,80)/10);
      f = (randi(8,25)/10);
      zi = (zi+1);
    } while ((((f>(l/2)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"A ladder ",s(nm(l))," m long leans against a vertical wall.",nl(),"The foot of the ladder is ",s(nm(f))," m from the wall.",nl(),"How far up the wall does the ladder reach?",nl(),"Give your answer to 1 d.p.  (3 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"The ladder is the hypotenuse ",chrw(8594)," SUBTRACT",nl(),"h",chrw(178)," = ",s(nm(l)),chrw(178)," ",chrw(8722)," ",s(nm(f)),chrw(178)," = ",s(nm((l*l)))," ",chrw(8722)," ",s(nm((f*f)))," = ",s(nm(((l*l)-(f*f)))),nl(),"h = ",chrw(8730),s(nm(((l*l)-(f*f))))," = ",s(dpl(sqr(((l*l)-(f*f))),1))," m");
    sett("Ans4",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D4: do {
      zs = randi(6,15);
      b = (2*randi(2,7));
      zi = (zi+1);
    } while (((((b>=((2*zs)-2))||issquare(((zs*zs)-((idiv(b,2))*(idiv(b,2)))))))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"An isosceles triangle has sides ",s(zs)," cm, ",s(zs)," cm and ",s(b)," cm.",nl(),"Work out",nl(),"(a)  its perpendicular height  (1 d.p.)",nl(),"(b)  its area  (1 d.p.)     (4 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"Split it into two right-angled triangles: base ",s(b)," ",chrw(247)," 2 = ",s(idiv(b,2))," cm",nl(),"(a)  h",chrw(178)," = ",s(zs),chrw(178)," ",chrw(8722)," ",s(idiv(b,2)),chrw(178)," = ",s(((zs*zs)-((idiv(b,2))*(idiv(b,2))))),nl(),"      h = ",s(dpl(sqr(((zs*zs)-((idiv(b,2))*(idiv(b,2))))),1))," cm",nl(),"(b)  Area = ",chrw(189)," ",chrw(215)," ",s(b)," ",chrw(215)," ",s(dpl(sqr(((zs*zs)-((idiv(b,2))*(idiv(b,2))))),3)),"... = ",s(dpl(((b*sqr(((zs*zs)-((idiv(b,2))*(idiv(b,2))))))/2),1))," cm",chrw(178));
    sett("Ans4",zt);
  }
}

function new_g7() {
  let zt = undefined, zv = undefined, zi = undefined, h = undefined, a = undefined, d = undefined, o = undefined, l = undefined, _sc0 = undefined;
  h = randi(6,20);
  a = randi(20,70);
  zt = "";
  sett("d1_base",zt);
  zt = "";
  zt = cat(zt,"x");
  sett("d1_ht",zt);
  zt = "";
  zt = cat(zt,s(h)," cm");
  sett("d1_hyp",zt);
  zt = "";
  zt = cat(zt,s(a),chrw(176));
  sett("d1_ang",zt);
  zt = "";
  zt = cat(zt,"Work out the",nl(),"length x.",nl(),"Give your answer",nl(),"to 1 d.p.",nl(),"(Not to scale)  (3 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"1) Label:  hyp = ",s(h),",  opp = x  (opposite ",s(a),chrw(176),")",nl(),"2) Know hyp, want opp  ",chrw(8594),"  SOH",nl(),"3) sin ",s(a),chrw(176)," = opp ",chrw(247)," hyp",nl(),"4) sin ",s(a),chrw(176)," = x ",chrw(247)," ",s(h),nl(),"5) x = ",s(h)," ",chrw(215)," sin ",s(a),chrw(176)," = ",s(dpl((h*sind(a)),1))," cm");
  sett("Ans1",zt);
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    d = randi(5,18);
    a = randi(20,65);
    zt = "";
    zt = cat(zt,s(d)," cm");
    sett("d2_base",zt);
    zt = "";
    zt = cat(zt,"x");
    sett("d2_ht",zt);
    zt = "";
    sett("d2_hyp",zt);
    zt = "";
    zt = cat(zt,s(a),chrw(176));
    sett("d2_ang",zt);
    zt = "";
    zt = cat(zt,"Work out the",nl(),"length x.",nl(),"Give your answer",nl(),"to 1 d.p.",nl(),"(Not to scale)  (3 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"1) Label:  adj = ",s(d),",  opp = x  (opposite ",s(a),chrw(176),")",nl(),"2) Know adj, want opp  ",chrw(8594),"  TOA",nl(),"3) tan ",s(a),chrw(176)," = opp ",chrw(247)," adj",nl(),"4) tan ",s(a),chrw(176)," = x ",chrw(247)," ",s(d),nl(),"5) x = ",s(d)," ",chrw(215)," tan ",s(a),chrw(176)," = ",s(dpl((d*tand(a)),1))," cm");
    sett("Ans2",zt);
  } else if ((_sc0==2)) {
    h = randi(6,20);
    a = randi(20,70);
    zt = "";
    zt = cat(zt,"x");
    sett("d2_base",zt);
    zt = "";
    sett("d2_ht",zt);
    zt = "";
    zt = cat(zt,s(h)," cm");
    sett("d2_hyp",zt);
    zt = "";
    zt = cat(zt,s(a),chrw(176));
    sett("d2_ang",zt);
    zt = "";
    zt = cat(zt,"Work out the",nl(),"length x.",nl(),"Give your answer",nl(),"to 1 d.p.",nl(),"(Not to scale)  (3 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"1) Label:  hyp = ",s(h),",  adj = x  (next to ",s(a),chrw(176),")",nl(),"2) Know hyp, want adj  ",chrw(8594),"  CAH",nl(),"3) cos ",s(a),chrw(176)," = adj ",chrw(247)," hyp",nl(),"4) cos ",s(a),chrw(176)," = x ",chrw(247)," ",s(h),nl(),"5) x = ",s(h)," ",chrw(215)," cos ",s(a),chrw(176)," = ",s(dpl((h*cosd(a)),1))," cm");
    sett("Ans2",zt);
  }
  zv = randi(1,3);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D1: do {
      o = randi(3,14);
      h = randi(6,20);
      zi = (zi+1);
    } while ((((o>=(h-1)))&&(zi<20000)));
    zt = "";
    sett("d3_base",zt);
    zt = "";
    zt = cat(zt,s(o)," cm");
    sett("d3_ht",zt);
    zt = "";
    zt = cat(zt,s(h)," cm");
    sett("d3_hyp",zt);
    zt = "";
    zt = cat(zt,chrw(952));
    sett("d3_ang",zt);
    zt = "";
    zt = cat(zt,"Work out the size",nl(),"of angle ",chrw(952),".",nl(),"Give your answer",nl(),"to 1 d.p.",nl(),"(Not to scale)  (3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"1) Label:  opp = ",s(o),",  hyp = ",s(h),nl(),"2) Know opp and hyp  ",chrw(8594),"  SOH",nl(),"3) sin ",chrw(952)," = opp ",chrw(247)," hyp",nl(),"4) sin ",chrw(952)," = ",s(o)," ",chrw(247)," ",s(h),nl(),"5) ",chrw(952)," = sin",chrw(8315),chrw(185),"(",s(o)," ",chrw(247)," ",s(h),") = ",s(dpl(asind((o/h)),1)),chrw(176));
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D2: do {
      d = randi(3,14);
      h = randi(6,20);
      zi = (zi+1);
    } while ((((d>=(h-1)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,s(d)," cm");
    sett("d3_base",zt);
    zt = "";
    sett("d3_ht",zt);
    zt = "";
    zt = cat(zt,s(h)," cm");
    sett("d3_hyp",zt);
    zt = "";
    zt = cat(zt,chrw(952));
    sett("d3_ang",zt);
    zt = "";
    zt = cat(zt,"Work out the size",nl(),"of angle ",chrw(952),".",nl(),"Give your answer",nl(),"to 1 d.p.",nl(),"(Not to scale)  (3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"1) Label:  adj = ",s(d),",  hyp = ",s(h),nl(),"2) Know adj and hyp  ",chrw(8594),"  CAH",nl(),"3) cos ",chrw(952)," = adj ",chrw(247)," hyp",nl(),"4) cos ",chrw(952)," = ",s(d)," ",chrw(247)," ",s(h),nl(),"5) ",chrw(952)," = cos",chrw(8315),chrw(185),"(",s(d)," ",chrw(247)," ",s(h),") = ",s(dpl(acosd((d/h)),1)),chrw(176));
    sett("Ans3",zt);
  } else if ((_sc0==3)) {
    zi = 0;
    D3: do {
      o = randi(3,14);
      d = randi(3,14);
      zi = (zi+1);
    } while ((((o==d))&&(zi<20000)));
    zt = "";
    zt = cat(zt,s(d)," cm");
    sett("d3_base",zt);
    zt = "";
    zt = cat(zt,s(o)," cm");
    sett("d3_ht",zt);
    zt = "";
    sett("d3_hyp",zt);
    zt = "";
    zt = cat(zt,chrw(952));
    sett("d3_ang",zt);
    zt = "";
    zt = cat(zt,"Work out the size",nl(),"of angle ",chrw(952),".",nl(),"Give your answer",nl(),"to 1 d.p.",nl(),"(Not to scale)  (3 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"1) Label:  opp = ",s(o),",  adj = ",s(d),nl(),"2) Know opp and adj  ",chrw(8594),"  TOA",nl(),"3) tan ",chrw(952)," = opp ",chrw(247)," adj",nl(),"4) tan ",chrw(952)," = ",s(o)," ",chrw(247)," ",s(d),nl(),"5) ",chrw(952)," = tan",chrw(8315),chrw(185),"(",s(o)," ",chrw(247)," ",s(d),") = ",s(dpl(atand((o/d)),1)),chrw(176));
    sett("Ans3",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    d = randi(8,40);
    a = randi(20,60);
    zt = "";
    zt = cat(zt,"From a point ",s(d)," m from the foot of a tree, the angle",nl(),"of elevation of the top of the tree is ",s(a),chrw(176),".",nl(),"Work out the height of the tree to 1 d.p.",nl(),"(3 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"1) Label:  adj = ",s(d)," m (along the ground),  opp = height",nl(),"2) Know adj, want opp  ",chrw(8594),"  TOA",nl(),"3) tan ",s(a),chrw(176)," = height ",chrw(247)," ",s(d),nl(),"4) height = ",s(d)," ",chrw(215)," tan ",s(a),chrw(176),nl(),"5) = ",s(dpl((d*tand(a)),1))," m");
    sett("Ans4",zt);
  } else if ((_sc0==2)) {
    l = randi(3,12);
    a = randi(55,80);
    zt = "";
    zt = cat(zt,"A ladder ",s(l)," m long leans against a wall.",nl(),"It makes an angle of ",s(a),chrw(176)," with the ground.",nl(),"How high up the wall does it reach? (1 d.p.)",nl(),"(3 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"1) Label:  hyp = ",s(l)," m (the ladder),  opp = height",nl(),"2) Know hyp, want opp  ",chrw(8594),"  SOH",nl(),"3) sin ",s(a),chrw(176)," = height ",chrw(247)," ",s(l),nl(),"4) height = ",s(l)," ",chrw(215)," sin ",s(a),chrw(176),nl(),"5) = ",s(dpl((l*sind(a)),1))," m");
    sett("Ans4",zt);
  }
}

function new_g8() {
  let zt = undefined, zv = undefined, zi = undefined, x = undefined, y = undefined, a = undefined, b = undefined, p = undefined, q = undefined, k = undefined, x1 = undefined, y1 = undefined, x2 = undefined, y2 = undefined, c = undefined, d = undefined, e = undefined, f = undefined, cx = undefined, cy = undefined, _sc0 = undefined;
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D1: do {
      x = randi((-6),6);
      y = randi((-6),6);
      a = randi((-7),7);
      b = randi((-7),7);
      zi = (zi+1);
    } while (((((a==0)||(b==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"The point P(",s(x),", ",s(y),") is translated ",s(abs(a))," ",s(iif((a>0),("right"),("left"))),nl(),"and ",s(abs(b))," ",s(iif((b>0),("up"),("down"))),".",nl(),"(a)  Write the translation as a column vector.",nl(),"(b)  Write down the coordinates of the image of P.");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"(a)  Right/left on top, up/down underneath:",nl(),"      (  ",s(a),"  )",nl(),"      (  ",s(b),"  )",nl(),"(b)  (",s(x)," ",s(iif((a>0),("+"),(chrw(8722))))," ",s(abs(a)),",  ",s(y)," ",s(iif((b>0),("+"),(chrw(8722))))," ",s(abs(b)),")  =  (",s((x+a)),", ",s((y+b)),")");
    sett("Ans1",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D2: do {
      x = randi((-6),6);
      y = randi((-6),6);
      a = randi((-7),7);
      b = randi((-7),7);
      zi = (zi+1);
    } while (((((a==0)||(b==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"The point (",s(x),", ",s(y),") is translated by the vector",nl(),"(  ",s(a),"  )",nl(),"(  ",s(b),"  )",nl(),"Write down the coordinates of its image.  (2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"Top number: move ",s(abs(a))," ",s(iif((a>0),("right"),("left"))),"   ",chrw(8594),"   x = ",s(x)," ",s(iif((a>0),("+"),(chrw(8722))))," ",s(abs(a))," = ",s((x+a)),nl(),"Bottom number: move ",s(abs(b))," ",s(iif((b>0),("up"),("down"))),"   ",chrw(8594),"   y = ",s(y)," ",s(iif((b>0),("+"),(chrw(8722))))," ",s(abs(b))," = ",s((y+b)),nl(),"Image: (",s((x+a)),", ",s((y+b)),")");
    sett("Ans1",zt);
  }
  zv = randi(1,3);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D3: do {
      p = randi((-7),7);
      q = randi((-7),7);
      zi = (zi+1);
    } while ((((((p==0)||(q==0))||(p==q)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"The point A(",s(p),", ",s(q),") is reflected.",nl(),"Write down the coordinates of the image when A is",nl(),"reflected in",nl(),"(a)  the y-axis       (b)  the line y = x      (2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"(a)  y-axis: x changes sign, y stays the same   ",chrw(8594),"   (",s((-p)),", ",s(q),")",nl(),"(b)  y = x: swap the coordinates   ",chrw(8594),"   (",s(q),", ",s(p),")");
    sett("Ans2",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D4: do {
      p = randi((-7),7);
      q = randi((-7),7);
      k = randi((-3),4);
      zi = (zi+1);
    } while (((((((p==0)||(q==0))||(p==k))||(k==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"The point A(",s(p),", ",s(q),") is reflected.",nl(),"Write down the coordinates of the image when A is",nl(),"reflected in",nl(),"(a)  the x-axis       (b)  the line x = ",s(k),"      (2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"(a)  x-axis: y changes sign, x stays the same   ",chrw(8594),"   (",s(p),", ",s((-q)),")",nl(),"(b)  A is ",s(abs((p-k)))," ",s(iif((p>k),("right of"),("left of")))," x = ",s(k),", so the image is ",s(abs((p-k)))," the other side",nl(),"      ",chrw(8594),"   (",s(((2*k)-p)),", ",s(q),")");
    sett("Ans2",zt);
  } else if ((_sc0==3)) {
    zi = 0;
    D5: do {
      p = randi((-7),7);
      q = randi((-7),7);
      k = randi((-3),4);
      zi = (zi+1);
    } while ((((((((p==0)||(q==0))||(q==k))||(k==0))||(p==q)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"The point A(",s(p),", ",s(q),") is reflected.",nl(),"Write down the coordinates of the image when A is",nl(),"reflected in",nl(),"(a)  the line y = x       (b)  the line y = ",s(k),"      (2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"(a)  y = x: swap the coordinates   ",chrw(8594),"   (",s(q),", ",s(p),")",nl(),"(b)  A is ",s(abs((q-k)))," ",s(iif((q>k),("above"),("below")))," y = ",s(k),", so the image is ",s(abs((q-k)))," the other side",nl(),"      ",chrw(8594),"   (",s(p),", ",s(((2*k)-q)),")");
    sett("Ans2",zt);
  }
  zv = randi(1,3);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D6: do {
      x1 = randi((-6),6);
      y1 = randi((-6),6);
      x2 = randi((-6),6);
      y2 = randi((-6),6);
      zi = (zi+1);
    } while (((((((x1==0)||(y1==0))||(x2==0))||(y2==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Rotate the points A(",s(x1),", ",s(y1),") and B(",s(x2),", ",s(y2),")",nl(),"90",chrw(176)," clockwise about the origin.",nl(),"Write down the coordinates of the images.",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Rule for 90",chrw(176)," clockwise about (0, 0):   (x, y) ",chrw(8594)," (y, ",chrw(8722),"x)",nl(),"A' = (",s(y1),", ",s((-x1)),")",nl(),"B' = (",s(y2),", ",s((-x2)),")",nl(),"(Check with tracing paper!)");
    sett("Ans3",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D7: do {
      x1 = randi((-6),6);
      y1 = randi((-6),6);
      x2 = randi((-6),6);
      y2 = randi((-6),6);
      zi = (zi+1);
    } while (((((((x1==0)||(y1==0))||(x2==0))||(y2==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Rotate the points A(",s(x1),", ",s(y1),") and B(",s(x2),", ",s(y2),")",nl(),"90",chrw(176)," anticlockwise about the origin.",nl(),"Write down the coordinates of the images.",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Rule for 90",chrw(176)," anticlockwise about (0, 0):   (x, y) ",chrw(8594)," (",chrw(8722),"y, x)",nl(),"A' = (",s((-y1)),", ",s(x1),")",nl(),"B' = (",s((-y2)),", ",s(x2),")",nl(),"(Check with tracing paper!)");
    sett("Ans3",zt);
  } else if ((_sc0==3)) {
    zi = 0;
    D8: do {
      x1 = randi((-6),6);
      y1 = randi((-6),6);
      x2 = randi((-6),6);
      y2 = randi((-6),6);
      zi = (zi+1);
    } while (((((((x1==0)||(y1==0))||(x2==0))||(y2==0)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Rotate the points A(",s(x1),", ",s(y1),") and B(",s(x2),", ",s(y2),")",nl(),"180",chrw(176)," about the origin.",nl(),"Write down the coordinates of the images.",nl(),"(2 marks)");
    sett("Q3",zt);
    zt = "";
    zt = cat(zt,"Rule for 180",chrw(176)," about (0, 0):   (x, y) ",chrw(8594)," (",chrw(8722),"x, ",chrw(8722),"y)",nl(),"A' = (",s((-x1)),", ",s((-y1)),")",nl(),"B' = (",s((-x2)),", ",s((-y2)),")",nl(),"(Clockwise or anticlockwise gives the same image)");
    sett("Ans3",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D9: do {
      a = randi(1,4);
      b = randi(1,4);
      c = randi(1,5);
      d = randi(1,4);
      e = randi(1,5);
      f = randi(1,4);
      k = randi(2,3);
      zi = (zi+1);
    } while (((((((((a==c)&&(b==d)))||(((a==e)&&(b==f))))||(((c==e)&&(d==f))))||((((a-c))*((b-f)))==(((a-e))*((b-d))))))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Triangle T has vertices (",s(a),", ",s(b),"),  (",s(c),", ",s(d),")  and  (",s(e),", ",s(f),").",nl(),"Enlarge T by scale factor ",s(k),", centre (0, 0).",nl(),"Write down the vertices of the image.",nl(),"(2 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"Centre (0, 0): multiply every coordinate by ",s(k),nl(),"(",s(a),", ",s(b),")  ",chrw(8594),"  (",s((k*a)),", ",s((k*b)),")",nl(),"(",s(c),", ",s(d),")  ",chrw(8594),"  (",s((k*c)),", ",s((k*d)),")",nl(),"(",s(e),", ",s(f),")  ",chrw(8594),"  (",s((k*e)),", ",s((k*f)),")");
    sett("Ans4",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D10: do {
      cx = randi((-2),3);
      cy = randi((-2),3);
      a = randi(1,3);
      b = randi(0,3);
      c = randi(1,4);
      d = randi(1,3);
      e = randi(0,3);
      f = randi(1,3);
      zi = (zi+1);
    } while (((((((((a==c)&&(b==d)))||(((a==e)&&(b==f))))||(((c==e)&&(d==f))))||((((a-c))*((b-f)))==(((a-e))*((b-d))))))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"Triangle T has vertices (",s((cx+a)),", ",s((cy+b)),"),  (",s((cx+c)),", ",s((cy+d)),")  and  (",s((cx+e)),", ",s((cy+f)),").",nl(),"Enlarge T by scale factor 2, centre (",s(cx),", ",s(cy),").",nl(),"Write down the vertices of the image.",nl(),"(3 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"Find each vertex's distance from the centre (",s(cx),", ",s(cy),"), then double it:",nl(),"(",s((cx+a)),", ",s((cy+b)),"): (",s(a),", ",s(b),") from the centre ",chrw(8594)," (",s((2*a)),", ",s((2*b)),") ",chrw(8594)," (",s((cx+(2*a))),", ",s((cy+(2*b))),")",nl(),"(",s((cx+c)),", ",s((cy+d)),"): (",s(c),", ",s(d),") ",chrw(8594)," (",s((2*c)),", ",s((2*d)),") ",chrw(8594)," (",s((cx+(2*c))),", ",s((cy+(2*d))),")",nl(),"(",s((cx+e)),", ",s((cy+f)),"): (",s(e),", ",s(f),") ",chrw(8594)," (",s((2*e)),", ",s((2*f)),") ",chrw(8594)," (",s((cx+(2*e))),", ",s((cy+(2*f))));
    zt = cat(zt,")");
    sett("Ans4",zt);
  }
}

function new_s1() {
  let zt = undefined, zv = undefined, zi = undefined, s1 = undefined, s2 = undefined, s3 = undefined, s4 = undefined, s5 = undefined, s6 = undefined, dp = undefined, m = undefined, a = undefined, b = undefined, c = undefined, d = undefined, n1 = undefined, n2 = undefined, m1 = undefined, m2 = undefined, n = undefined, k = undefined, _sc0 = undefined;
  zi = 0;
  D1: do {
    s1 = randi(1,9);
    s2 = (s1+randi(1,4));
    s3 = (s2+randi(1,4));
    s4 = (s3+randi(1,4));
    s5 = (s4+randi(1,4));
    s6 = (s5+randi(1,5));
    dp = ch(randi(1,6),s1,s2,s3,s4,s5,s6);
    zi = (zi+1);
  } while ((((vmod((((((((s1+s2)+s3)+s4)+s5)+s6)+dp)),7)!=0))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Here are seven numbers:",nl(),s(shufs(s1,s2,s3,s4,s5,s6,dp)),nl(),"Find the mean, median, mode and range.",nl(),"(4 marks)");
  sett("Q1",zt);
  zt = "";
  zt = cat(zt,"In order:   ",s(sorts(s1,s2,s3,s4,s5,s6,dp)),nl(),"Mean = ",s(((((((s1+s2)+s3)+s4)+s5)+s6)+dp))," ",chrw(247)," 7 = ",s(nm(((((((((s1+s2)+s3)+s4)+s5)+s6)+dp))/7))),nl(),"Median = the 4th value = ",s(medianv(s1,s2,s3,s4,s5,s6,dp)),nl(),"Mode = ",s(dp),"          Range = ",s(s6)," ",chrw(8722)," ",s(s1)," = ",s((s6-s1)));
  sett("Ans1",zt);
  zi = 0;
  D2: do {
    m = randi(8,30);
    a = randi(2,40);
    b = randi(2,40);
    c = randi(2,40);
    d = randi(2,40);
    zi = (zi+1);
  } while (((((((((5*m)-a)-b)-c)-d)<1))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"The mean of five numbers is ",s(m),".",nl(),"Four of the numbers are ",s(a),", ",s(b),", ",s(c)," and ",s(d),".",nl(),"Work out the fifth number.",nl(),"(3 marks)");
  sett("Q2",zt);
  zt = "";
  zt = cat(zt,"Total of all five numbers = 5 ",chrw(215)," ",s(m)," = ",s((5*m)),nl(),"Total of the four = ",s(a)," + ",s(b)," + ",s(c)," + ",s(d)," = ",s((((a+b)+c)+d)),nl(),"Fifth number = ",s((5*m))," ",chrw(8722)," ",s((((a+b)+c)+d))," = ",s((((((5*m)-a)-b)-c)-d)));
  sett("Ans2",zt);
  zi = 0;
  D3: do {
    n1 = randi(12,30);
    n2 = randi(12,30);
    m1 = randi(40,80);
    m2 = randi(40,80);
    zi = (zi+1);
  } while (((((n1==n2)||(m1==m2)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Class A has ",s(n1)," students. Their mean test score is ",s(m1),".",nl(),"Class B has ",s(n2)," students. Their mean score is ",s(m2),".",nl(),"Work out the mean score of all ",s((n1+n2))," students.",nl(),"Give your answer to 1 d.p.  (3 marks)");
  sett("Q3",zt);
  zt = "";
  zt = cat(zt,"Total for A = ",s(n1)," ",chrw(215)," ",s(m1)," = ",s((n1*m1)),nl(),"Total for B = ",s(n2)," ",chrw(215)," ",s(m2)," = ",s((n2*m2)),nl(),"Mean = (",s((n1*m1))," + ",s((n2*m2)),") ",chrw(247)," ",s((n1+n2))," = ",s(((n1*m1)+(n2*m2)))," ",chrw(247)," ",s((n1+n2)),nl(),"= ",s(dpl(((((n1*m1)+(n2*m2)))/((n1+n2))),1)),nl(),"(Not (",s(m1)," + ",s(m2),") ",chrw(247)," 2 ",chrw(8212)," the classes are different sizes)");
  sett("Ans3",zt);
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D4: do {
      n = randi(4,9);
      m = randi(10,40);
      k = randi(1,90);
      zi = (zi+1);
    } while (((((vmod((((n*m)+k)),((n+1)))!=0)||(k==m)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"The mean of ",s(n)," numbers is ",s(m),".",nl(),"Another number, ",s(k),", is added.",nl(),"Work out the new mean.",nl(),"(3 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"Total of the ",s(n)," numbers = ",s(n)," ",chrw(215)," ",s(m)," = ",s((n*m)),nl(),"New total = ",s((n*m))," + ",s(k)," = ",s(((n*m)+k)),nl(),"New mean = ",s(((n*m)+k))," ",chrw(247)," ",s((n+1))," = ",s(nm(((((n*m)+k))/((n+1))))));
    sett("Ans4",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D5: do {
      m = randi(10,40);
      m2 = randi(8,42);
      zi = (zi+1);
    } while (((((((6*m)-(5*m2))<1)||(m2==m)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"The mean of 6 numbers is ",s(m),".",nl(),"One number is removed. The mean of the other 5",nl(),"numbers is ",s(m2),". What number was removed?",nl(),"(3 marks)");
    sett("Q4",zt);
    zt = "";
    zt = cat(zt,"Total of 6 numbers = 6 ",chrw(215)," ",s(m)," = ",s((6*m)),nl(),"Total of 5 numbers = 5 ",chrw(215)," ",s(m2)," = ",s((5*m2)),nl(),"Number removed = ",s((6*m))," ",chrw(8722)," ",s((5*m2))," = ",s(((6*m)-(5*m2))));
    sett("Ans4",zt);
  }
}

function new_s2() {
  let zt = undefined, zv = undefined, zi = undefined, r = undefined, b = undefined, g = undefined, p = undefined, n = undefined, h = undefined, k = undefined, n1 = undefined, n2 = undefined, t = undefined, u = undefined, _sc0 = undefined;
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D1: do {
      r = randi(5,40);
      b = randi(5,30);
      g = randi(5,30);
      zi = (zi+1);
    } while ((((((r+b)+g)>92))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"A spinner can land on red, blue, green or yellow.",nl(),"P(red) = ",s(nm((r/100))),"    P(blue) = ",s(nm((b/100))),"    P(green) = ",s(nm((g/100))),nl(),"Work out P(yellow).",nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"The probabilities add up to 1",nl(),s(nm((r/100)))," + ",s(nm((b/100)))," + ",s(nm((g/100)))," = ",s(nm(((((r+b)+g))/100))),nl(),"P(yellow) = 1 ",chrw(8722)," ",s(nm(((((r+b)+g))/100)))," = ",s(nm((((((100-r)-b)-g))/100))));
    sett("Ans1",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D2: do {
      r = randi(5,40);
      b = randi(5,40);
      zi = (zi+1);
    } while (((((vmod((((100-r)-b)),2)!=0)||((r+b)>90)))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"A spinner can land on red, blue, green or yellow.",nl(),"P(red) = ",s(nm((r/100))),"    P(blue) = ",s(nm((b/100))),nl(),"P(green) = P(yellow) = x.   Work out x.",nl(),"(2 marks)");
    sett("Q1",zt);
    zt = "";
    zt = cat(zt,"The probabilities add up to 1",nl(),s(nm((r/100)))," + ",s(nm((b/100)))," + 2x = 1",nl(),"2x = 1 ",chrw(8722)," ",s(nm((((r+b))/100)))," = ",s(nm(((((100-r)-b))/100))),nl(),"x = ",s(nm(((((100-r)-b))/200))));
    sett("Ans1",zt);
  }
  zv = randi(1,2);
  _sc0 = zv;
  if (false) {
  } else if ((_sc0==1)) {
    zi = 0;
    D3: do {
      p = pick(5,10,15,20,25,30,35,40,45);
      n = pick(60,80,120,200,240,300,400);
      zi = (zi+1);
    } while ((((vmod(((p*n)),100)!=0))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"The probability that a spinner lands on 3 is ",s(nm((p/100))),".",nl(),"The spinner is spun ",s(n)," times.",nl(),"Work out an estimate for the number of times",nl(),"it lands on 3.  (2 marks)");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"Expected frequency = probability ",chrw(215)," number of trials",nl(),"= ",s(nm((p/100)))," ",chrw(215)," ",s(n),nl(),"= ",s(nm(((p*n)/100))));
    sett("Ans2",zt);
  } else if ((_sc0==2)) {
    zi = 0;
    D4: do {
      n = pick(20,25,40,50,80,100);
      h = randi(5,40);
      k = randi(3,10);
      zi = (zi+1);
    } while ((((h>=n))&&(zi<20000)));
    zt = "";
    zt = cat(zt,"A drawing pin is dropped ",s(n)," times.",nl(),"It lands point up ",s(h)," times.",nl(),"(a)  Work out the relative frequency of point up.",nl(),"(b)  Estimate how many times it would land point up in ",s((n*k))," drops.");
    sett("Q2",zt);
    zt = "";
    zt = cat(zt,"(a)  Relative frequency = ",s(h)," ",chrw(247)," ",s(n)," = ",s(fracw(h,n)),nl(),"(b)  ",s(frac(h,n))," ",chrw(215)," ",s((n*k))," = ",s((h*k)));
    sett("Ans2",zt);
  }
  zi = 0;
  D5: do {
    r = randi(2,9);
    b = randi(2,9);
    g = randi(2,9);
    k = randi(1,5);
    zi = (zi+1);
  } while ((((((r==b)||(b==g))||(r==g)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"A bag has ",s(r)," red, ",s(b)," blue and ",s(g)," green counters.",nl(),"One counter is taken at random.",nl(),"(a)  Find P(red).     (b)  Find P(not green).",nl(),"(c)  ",s(k),s(iif((k==1),(" more red counter is added"),(" more red counters are added"))),". Find the new P(red).");
  sett("Q3",zt);
  zt = "";
  zt = cat(zt,"(a)  Total = ",s(((r+b)+g)),",   P(red) = ",s(fracw(r,((r+b)+g))),nl(),"(b)  P(not green) = ",s((r+b)),"/",s(((r+b)+g)),s(iif((frac((r+b),((r+b)+g))==((s((r+b))+("/"))+s(((r+b)+g)))),(""),((" = ")+frac((r+b),((r+b)+g))))),nl(),"(c)  Red = ",s((r+k)),",  total = ",s((((r+b)+g)+k)),nl(),"      P(red) = ",s(fracw((r+k),(((r+b)+g)+k))));
  sett("Ans3",zt);
  zi = 0;
  D6: do {
    n1 = pick(4,5,6);
    n2 = pick(3,4,5,6);
    t = randi(3,9);
    u = randi(5,9);
    zi = (zi+1);
  } while ((((((countsum(n1,n2,t)==0)||(countgt(n1,n2,u)==0))||(u>=((n1+n2)-1))))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Two fair spinners are numbered 1 to ",s(n1)," and 1 to ",s(n2),".",nl(),"Both are spun and the scores are added.",nl(),"(a)  Find P(total = ",s(t),").",nl(),"(b)  Find P(total is greater than ",s(u),").   (4 marks)");
  sett("Q4",zt);
  zt = "";
  zt = cat(zt,"Draw a sample space:  ",s(n1)," ",chrw(215)," ",s(n2)," = ",s((n1*n2))," equally likely outcomes",nl(),"(a)  Totals of ",s(t),":  ",s(countsum(n1,n2,t))," outcomes",nl(),"      P(total = ",s(t),") = ",s(fracw(countsum(n1,n2,t),(n1*n2))),nl(),"(b)  Totals greater than ",s(u),":  ",s(countgt(n1,n2,u))," outcomes",nl(),"      P(total > ",s(u),") = ",s(fracw(countgt(n1,n2,u),(n1*n2))));
  sett("Ans4",zt);
}

function new_ps1() {
  let zt = undefined, zv = undefined, zi = undefined, x = undefined, a = undefined, b = undefined, pa = undefined, pb = undefined, r = undefined;
  zi = 0;
  D1: do {
    x = randi(5,14);
    a = randi(1,9);
    b = randi(1,9);
    zi = (zi+1);
  } while (((((((2*x)-b)<=(x+a))||(a==b)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"(",s(lin(2,(-b))),") cm");
  sett("dA_len",zt);
  zt = "";
  zt = cat(zt,"(",s(lin(1,a)),") cm");
  sett("dA_wid",zt);
  zt = "";
  sett("dA_mid",zt);
  zt = "";
  zt = cat(zt,"The diagram shows a rectangle.",nl(),"Its perimeter is ",s((((6*x)+(2*a))-(2*b)))," cm.",nl(),"(a)  Work out the value of x.",nl(),"(b)  Work out the area of the rectangle.  (5 marks)");
  sett("QA",zt);
  zt = "";
  zt = cat(zt,"Perimeter = 2 ",chrw(215)," length + 2 ",chrw(215)," width",nl(),"2(",s(lin(2,(-b))),") + 2(",s(lin(1,a)),") = ",s((((6*x)+(2*a))-(2*b))),nl(),s(lin(4,((-2)*b)))," + ",s(lin(2,(2*a)))," = ",s((((6*x)+(2*a))-(2*b))),nl(),s(lin(6,((2*a)-(2*b))))," = ",s((((6*x)+(2*a))-(2*b))),nl(),"6x = ",s((6*x)),",   x = ",s(x),nl(),"(b)  Length = 2 ",chrw(215)," ",s(x)," ",chrw(8722)," ",s(b)," = ",s(((2*x)-b))," cm,   width = ",s(x)," + ",s(a)," = ",s((x+a))," cm",nl(),"      Area = ",s(((2*x)-b))," ",chrw(215)," ",s((x+a))," = ",s(((((2*x)-b))*((x+a))))," cm",chrw(178));
  sett("AnsA",zt);
  zi = 0;
  D2: do {
    pa = (randi(60,120)*3);
    pb = (randi(36,72)*5);
    r = pick(20,25,30,35,40);
    zi = (zi+1);
  } while ((((abs((((pa*2)/3)-((pb*((100-r)))/100)))<2))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"The same games console is sold in two shops.",nl(),"Shop A:  ",s(money(pa)),",  1/3 off in the sale",nl(),"Shop B:  ",s(money(pb)),",  ",s(r),"% off in the sale",nl(),"Which shop is cheaper, and by how much?  (4 marks)");
  sett("QB",zt);
  zt = "";
  zt = cat(zt,"Shop A:   1/3 of ",s(money(pa))," = ",s(money((pa/3))),nl(),"      ",s(money(pa))," ",chrw(8722)," ",s(money((pa/3)))," = ",s(money(((pa*2)/3))),nl(),"Shop B:   ",s(r),"% of ",s(money(pb))," = ",s(money(((pb*r)/100))),nl(),"      ",s(money(pb))," ",chrw(8722)," ",s(money(((pb*r)/100)))," = ",s(money(((pb*((100-r)))/100))),nl(),"Shop ",s(iif((((pa*2)/3)<((pb*((100-r)))/100)),("A"),("B")))," is cheaper",nl(),"by ",s(money(abs((((pa*2)/3)-((pb*((100-r)))/100))))));
  sett("AnsB",zt);
}

function new_ps2() {
  let zt = undefined, zv = undefined, zi = undefined, w = undefined, h = undefined, a = undefined, b = undefined, c = undefined, k = undefined, p = undefined;
  w = randi(40,120);
  h = randi(60,150);
  zt = "";
  zt = cat(zt,"A window is a rectangle ",s(w)," cm wide and ",s(h)," cm",nl(),"high, with a semicircle on top (its diameter is",nl(),"the width of the rectangle). Work out",nl(),"(a)  the area of the window (1 d.p.)",nl(),"(b)  the perimeter of the window (1 d.p.)");
  sett("QA",zt);
  zt = "";
  zt = cat(zt,"Radius of the semicircle = ",s(w)," ",chrw(247)," 2 = ",s(nm((w/2)))," cm",nl(),"(a)  Rectangle: ",s(w)," ",chrw(215)," ",s(h)," = ",s((w*h))," cm",chrw(178),nl(),"      Semicircle: ",chrw(189)," ",chrw(215)," ",chrw(960)," ",chrw(215)," ",s(nm((w/2))),chrw(178)," = ",s(dpl((((pival()*w)*w)/8),2)),"... cm",chrw(178),nl(),"      Total = ",s(dpl(((w*h)+(((pival()*w)*w)/8)),1))," cm",chrw(178),nl(),"(b)  Curved edge = ",chrw(189)," ",chrw(215)," ",chrw(960)," ",chrw(215)," ");
  zt = cat(zt,s(w)," = ",s(dpl(((pival()*w)/2),2)),"... cm",nl(),"      Perimeter = ",s(h)," + ",s(w)," + ",s(h)," + curved edge  (NOT the top of the rectangle)",nl(),"      = ",s(((2*h)+w))," + ",s(dpl(((pival()*w)/2),2)),"... = ",s(dpl((((2*h)+w)+((pival()*w)/2)),1))," cm");
  sett("AnsA",zt);
  zi = 0;
  D1: do {
    a = randi(1,5);
    b = randi(1,5);
    c = randi(2,7);
    k = pick(10,20,25,30,40,50);
    p = pick(10,20,25,40,50);
    zi = (zi+1);
  } while (((((((a==b)||(b==c))||(a==c))||(vmod((((c*k)*p)),100)!=0)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Ann, Ben and Cal share ",chrw(163),s(((((a+b)+c))*k))," in the ratio",nl(),s(a)," : ",s(b)," : ",s(c),". Cal then gives ",s(p),"% of his share to Ann.",nl(),"(a)  How much money does Ann have now?",nl(),"(b)  What fraction of the ",chrw(163),s(((((a+b)+c))*k))," does Ann",nl(),"      now have? Give it in its simplest form.");
  sett("QB",zt);
  zt = "";
  zt = cat(zt,"Total parts = ",s(((a+b)+c)),",   1 part = ",s(((((a+b)+c))*k))," ",chrw(247)," ",s(((a+b)+c))," = ",chrw(163),s(k),nl(),"Ann = ",s(a)," ",chrw(215)," ",s(k)," = ",chrw(163),s((a*k)),",   Cal = ",s(c)," ",chrw(215)," ",s(k)," = ",chrw(163),s((c*k)),nl(),s(p),"% of ",chrw(163),s((c*k))," = ",chrw(163),s(nm((((c*k)*p)/100))),nl(),"(a)  Ann now has ",s((a*k))," + ",s(nm((((c*k)*p)/100)))," = ",chrw(163),s(nm(((a*k)+(((c*k)*p)/100)))),nl(),"(b)  ",s(nm(((a*k)+(((c*k)*p)/100))))," / ",s(((((a+b)+c))*k))," = ",s(frac((((a*k)*100)+((c*k)*p)),(((((a+b)+c))*k)*100))));
  sett("AnsB",zt);
}

function new_ps3() {
  let zt = undefined, zv = undefined, zi = undefined, l = undefined, w = undefined, h = undefined, r = undefined, f = undefined, s1 = undefined, s2 = undefined, t1 = undefined, t2 = undefined, d1 = undefined, d2 = undefined;
  zi = 0;
  D1: do {
    l = (randi(6,12)*10);
    w = (randi(3,5)*10);
    h = (randi(4,8)*10);
    r = pick(4,5,6,8,12);
    f = pick(50,75,80,90);
    zi = (zi+1);
  } while (((((dpl((60*(((((((l*w)*h)*f)/100000)/r)-int((((((l*w)*h)*f)/100000)/r))))),0)==("60"))||(int((((((l*w)*h)*f)/100000)/r))<2)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"An empty fish tank is a cuboid ",s(l)," cm long,",nl(),s(w)," cm wide and ",s(h)," cm high. Water flows in at",nl(),s(r)," litres per minute. How long does it take to",nl(),"fill the tank to ",s(f),"% of its height? Give your",nl(),"answer in minutes and seconds.  (1 litre = 1000 cm",chrw(179),")");
  sett("QA",zt);
  zt = "";
  zt = cat(zt,"Depth of water = ",s(f),"% of ",s(h)," = ",s(nm(((h*f)/100)))," cm",nl(),"Volume = ",s(l)," ",chrw(215)," ",s(w)," ",chrw(215)," ",s(nm(((h*f)/100)))," = ",s(nm(((((l*w)*h)*f)/100)))," cm",chrw(179),nl(),"= ",s(nm(((((l*w)*h)*f)/100000)))," litres",nl(),"Time = ",s(nm(((((l*w)*h)*f)/100000)))," ",chrw(247)," ",s(r)," = ",s(iif((roundto((((((l*w)*h)*f)/100000)/r),4)==(((((l*w)*h)*f)/100000)/r)),nm((((((l*w)*h)*f)/100000)/r)),(dpl((((((l*w)*h)*f)/100000)/r),4)+("..."))))," minutes",nl(),s(iif((roundto((((((l*w)*h)*f)/100000)/r),4)==(((((l*w)*h)*f)/100000)/r)),nm(((((((l*w)*h)*f)/100000)/r)-int((((((l*w)*h)*f)/100000)/r)))),(dpl(((((((l*w)*h)*f)/100000)/r)-int((((((l*w)*h)*f)/100000)/r))),4)+("...")))));
  zt = cat(zt," minutes ",chrw(215)," 60 = ",s(dpl((60*(((((((l*w)*h)*f)/100000)/r)-int((((((l*w)*h)*f)/100000)/r))))),0))," seconds",nl(),"Time = ",s(int((((((l*w)*h)*f)/100000)/r)))," minutes ",s(dpl((60*(((((((l*w)*h)*f)/100000)/r)-int((((((l*w)*h)*f)/100000)/r))))),0))," seconds");
  sett("AnsA",zt);
  zi = 0;
  D2: do {
    s1 = pick(40,48,50,60,64,80);
    s2 = pick(30,40,45,60,90,100);
    t1 = pick(15,30,45,60,75,90);
    t2 = pick(15,30,45,60,90);
    zi = (zi+1);
  } while ((((((s1==s2)||(vmod(((s1*t1)),60)!=0))||(vmod(((s2*t2)),60)!=0)))&&(zi<20000)));
  d1 = idiv((s1*t1),60);
  d2 = idiv((s2*t2),60);
  zt = "";
  zt = cat(zt,"Ella drives ",s(d1)," km at an average speed of ",s(s1)," km/h.",nl(),"She then drives ",s(d2)," km at ",s(s2)," km/h.",nl(),"(a)  How long does the whole journey take?",nl(),"(b)  Work out her average speed for the whole",nl(),"      journey, to 1 d.p.");
  sett("QB",zt);
  zt = "";
  zt = cat(zt,"Time = distance ",chrw(247)," speed",nl(),"Part 1:   ",s(d1)," ",chrw(247)," ",s(s1)," = ",s(nm((d1/s1)))," h",nl(),"Part 2:   ",s(d2)," ",chrw(247)," ",s(s2)," = ",s(nm((d2/s2)))," h",nl(),"(a)  Total time = ",s(nm(((d1/s1)+(d2/s2))))," h = ",s(hm((60*(((d1/s1)+(d2/s2)))))),nl(),"(b)  Total distance = ",s((d1+d2))," km",nl(),"      Average speed = ",s((d1+d2))," ",chrw(247)," ",s(nm(((d1/s1)+(d2/s2))))," = ",s(dpl((((d1+d2))/(((d1/s1)+(d2/s2)))),1))," km/h",nl(),"      (NOT (",s(s1)," + ",s(s2),") ",chrw(247)," 2)");
  sett("AnsB",zt);
}

function new_ps4() {
  let zt = undefined, zv = undefined, zi = undefined, n = undefined, l = undefined, f = undefined, k = undefined;
  n = pick(5,6,8,9,10,12,15,18,20);
  zt = "";
  zt = cat(zt,"A regular polygon has ",s(n)," sides. A, B and C are",nl(),"three vertices next to each other, and the",nl(),"diagonal AC is drawn.",nl(),"Work out the size of angle BAC.",nl(),"Give reasons for your working.");
  sett("QA",zt);
  zt = "";
  zt = cat(zt,"Exterior angle = 360 ",chrw(247)," ",s(n)," = ",s(nm((360/n))),chrw(176),"   (exterior angles add up to 360",chrw(176),")",nl(),"Interior angle ABC = 180 ",chrw(8722)," ",s(nm((360/n)))," = ",s(nm((180-(360/n)))),chrw(176),nl(),"AB = BC (regular polygon), so triangle ABC is isosceles",nl(),"Angle BAC = (180 ",chrw(8722)," ",s(nm((180-(360/n)))),") ",chrw(247)," 2",nl(),"= ",s(nm((180/n))),chrw(176),"   (base angles of an isosceles triangle are equal)");
  sett("AnsA",zt);
  zi = 0;
  D1: do {
    l = randi(5,12);
    f = randi(2,5);
    k = randi(1,2);
    zi = (zi+1);
  } while (((((f>=(l-1))||(k>=f)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"A ladder ",s(l)," m long leans against a vertical wall.",nl(),"Its foot is ",s(f)," m from the wall. The foot is then",nl(),"moved ",s(k)," m closer to the wall. How much higher",nl(),"up the wall does the ladder now reach? (2 d.p.)");
  sett("QB",zt);
  zt = "";
  zt = cat(zt,"Before:   h",chrw(178)," = ",s(l),chrw(178)," ",chrw(8722)," ",s(f),chrw(178)," = ",s(((l*l)-(f*f))),",   h = ",s(dpl(sqr(((l*l)-(f*f))),3)),"... m",nl(),"After:   the foot is ",s(f)," ",chrw(8722)," ",s(k)," = ",s((f-k))," m from the wall",nl(),"      h",chrw(178)," = ",s(l),chrw(178)," ",chrw(8722)," ",s((f-k)),chrw(178)," = ",s(((l*l)-(((f-k))*((f-k))))),",   h = ",s(dpl(sqr(((l*l)-(((f-k))*((f-k))))),3)),"... m",nl(),"Difference = ",s(dpl(sqr(((l*l)-(((f-k))*((f-k))))),3))," ",chrw(8722)," ",s(dpl(sqr(((l*l)-(f*f))),3)),nl(),"= ");
  zt = cat(zt,s(dpl((sqr(((l*l)-(((f-k))*((f-k)))))-sqr(((l*l)-(f*f)))),2))," m");
  sett("AnsB",zt);
}

function new_ps5() {
  let zt = undefined, zv = undefined, zi = undefined, a = undefined, b = undefined, k = undefined, m = undefined, c = undefined, n1 = undefined, m1 = undefined, n2 = undefined, m2 = undefined;
  zi = 0;
  D1: do {
    a = randi(1,5);
    b = randi(2,7);
    k = randi(3,8);
    m = randi(2,12);
    zi = (zi+1);
  } while (((((a==b)||(gcd(a,b)>1)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"A bag has red and blue counters in the ratio ",s(a)," : ",s(b),".",nl(),"There are ",s((((a+b))*k))," counters. ",s(m)," more red counters",nl(),"are put in the bag.",nl(),"(a)  Find the probability of taking a red counter now.",nl(),"(b)  Write the new ratio red : blue in its simplest form.");
  sett("QA",zt);
  zt = "";
  zt = cat(zt,"1 part = ",s((((a+b))*k))," ",chrw(247)," ",s((a+b))," = ",s(k),nl(),"Red = ",s(a)," ",chrw(215)," ",s(k)," = ",s((a*k)),",   Blue = ",s(b)," ",chrw(215)," ",s(k)," = ",s((b*k)),nl(),"Red now = ",s((a*k))," + ",s(m)," = ",s(((a*k)+m)),",   total = ",s(((((a+b))*k)+m)),nl(),"(a)  P(red) = ",s(fracw(((a*k)+m),((((a+b))*k)+m))),nl(),"(b)  ",s(((a*k)+m))," : ",s((b*k)),s(iif((gcd(((a*k)+m),(b*k))>1),(((("  =  ")+s(idiv((((a*k)+m)),gcd(((a*k)+m),(b*k)))))+(" : "))+s(idiv((b*k),gcd(((a*k)+m),(b*k))))),("  (already in its simplest form)"))));
  sett("AnsA",zt);
  zi = 0;
  D2: do {
    a = randi(7,18);
    c = randi(3,9);
    n1 = randi(1,4);
    m1 = randi(1,4);
    n2 = randi(1,4);
    m2 = randi(1,4);
    zi = (zi+1);
  } while ((((((c>=a)||(((n1*m2)-(n2*m1))<=0))||(m1==m2)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,s(n1)," adult tickets and ",s(m1)," child tickets cost ",chrw(163),s(((n1*a)+(m1*c))),".",nl(),s(n2)," adult tickets and ",s(m2)," child tickets cost ",chrw(163),s(((n2*a)+(m2*c))),".",nl(),"Work out the cost of one adult ticket and",nl(),"one child ticket.");
  sett("QB",zt);
  zt = "";
  zt = cat(zt,"Let a = adult price and c = child price (",chrw(163),")",nl(),s(n1),"a + ",s(m1),"c = ",s(((n1*a)+(m1*c))),"   (1)          ",s(n2),"a + ",s(m2),"c = ",s(((n2*a)+(m2*c))),"   (2)",nl(),"(1) ",chrw(215)," ",s(m2),":   ",s((n1*m2)),"a + ",s((m1*m2)),"c = ",s(((((n1*a)+(m1*c)))*m2)),nl(),"(2) ",chrw(215)," ",s(m1),":   ",s((n2*m1)),"a + ",s((m1*m2)),"c = ",s(((((n2*a)+(m2*c)))*m1)),nl(),"Subtract:   ",s(((n1*m2)-(n2*m1))),"a = ",s((((((n1*a)+(m1*c)))*m2)-((((n2*a)+(m2*c)))*m1))),",   a = ",chrw(163),s(a),nl(),"Substitute into (1):   ",s((n1*a))," + ",s(m1),"c = ",s(((n1*a)+(m1*c))));
  zt = cat(zt,",   c = ",chrw(163),s(c));
  sett("AnsB",zt);
}

function new_ps6() {
  let zt = undefined, zv = undefined, zi = undefined, q = undefined, p = undefined, zs = undefined, t = undefined, e = undefined, l = undefined, a = undefined, hh = undefined;
  zi = 0;
  D1: do {
    q = pick(3,4,5);
    p = pick(20,25,30,40);
    zs = randi(1,4);
    t = randi(1,5);
    e = (randi(12,30)*100);
    zi = (zi+1);
  } while ((((((zs==t)||(gcd(zs,t)>1))||(vmod(e,q)!=0)))&&(zi<20000)));
  zt = "";
  zt = cat(zt,"Mo earns ",chrw(163),s(e)," a month. He spends 1/",s(q)," of it on",nl(),"rent and ",s(p),"% of what is left on food. He shares",nl(),"the rest between savings and fun in the ratio",nl(),s(zs)," : ",s(t),". How much does he save each month?");
  sett("QA",zt);
  zt = "";
  zt = cat(zt,"Rent = 1/",s(q)," ",chrw(215)," ",s(e)," = ",chrw(163),s(idiv(e,q)),nl(),"Left = ",s(e)," ",chrw(8722)," ",s(idiv(e,q))," = ",chrw(163),s((e-idiv(e,q))),nl(),"Food = ",s(p),"% of ",s((e-idiv(e,q)))," = ",chrw(163),s(nm(((((e-idiv(e,q)))*p)/100))),nl(),"Rest = ",s((e-idiv(e,q)))," ",chrw(8722)," ",s(nm(((((e-idiv(e,q)))*p)/100)))," = ",chrw(163),s(nm(((((e-idiv(e,q)))*((100-p)))/100))),nl(),"Savings = ",s(zs),"/",s((zs+t))," ",chrw(215)," ",s(nm(((((e-idiv(e,q)))*((100-p)))/100)))," = ",s(money(((((((e-idiv(e,q)))*((100-p)))/100)*zs)/((zs+t))))));
  sett("AnsA",zt);
  l = randi(20,80);
  a = randi(25,65);
  hh = pick(1.2,1.4,1.5,1.6,1.8);
  zt = "";
  zt = cat(zt,"A kite string ",s(l)," m long is pulled straight. It makes",nl(),"an angle of ",s(a),chrw(176)," with the horizontal. The hand holding",nl(),"it is ",s(hh)," m above the ground. Work out the height",nl(),"of the kite above the ground, to 1 d.p.");
  sett("QB",zt);
  zt = "";
  zt = cat(zt,"1) Label: the string is the hyp = ",s(l)," m,  vertical rise = opp",nl(),"2) Know hyp, want opp  ",chrw(8594),"  SOH",nl(),"3) sin ",s(a),chrw(176)," = opp ",chrw(247)," ",s(l),nl(),"4) opp = ",s(l)," ",chrw(215)," sin ",s(a),chrw(176)," = ",s(dpl((l*sind(a)),2)),"... m",nl(),"5) Height of kite = ",s(dpl((l*sind(a)),2))," + ",s(nm(hh))," = ",s(dpl(((l*sind(a))+hh),1))," m");
  sett("AnsB",zt);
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
  sett("Ans1",cat("Difference in parts = ",b," - ",a," = ",(b-a),iif(((b-a)==1)," part"," parts"),nl(),(b-a),iif(((b-a)==1)," part = "," parts = "),gbp(),diff,iif(((b-a)==1),"",cat(",  so 1 part = ",gbp(),u)),nl(),"Total parts = ",(a+b),nl(),"Total = ",(a+b),tx(),u," = ",gbp(),(((a+b))*u)));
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
  l = clng((10*randi(5,15)));
  w = clng((10*randi(3,8)));
  h = clng((10*randi(3,8)));
  lpm = clng(randi(4,15));
  v = (((l*w)*h)/1000);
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
  sett("Ans2",cat("Perpendicular gradient = -1/",br(m),iif((("-1/"+br(m))==String(frac((-1),m))),"",cat(" = ",frac((-1),m))),nl(),"y = ",fco((-1),m),"x + c:   ",q," = ",frb((-1),m),tx(),br(p)," + c,   c = ",c2,nl(),"y = ",fco((-1),m),"x",iif((c2!=0),sgnn(c2),"")));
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
  sett("Ans1",cat("Multiply each distance from the centre by ",k," (the other side of C)",s));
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
  } while ((gcd(a,b)!=1));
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


const PAGES=[null,page_p01,page_p02,page_p03,page_p04,page_p05,page_p06,page_p07,page_p08,page_p09,page_p10,page_p11,page_p12,page_p13,page_p14,page_p15,page_p16,page_p17,page_p18,page_p19,page_p20,page_p21,page_p22,page_p23,page_p24,page_p25,page_p26,page_p27,page_p28,page_p29,page_p30];
const tidy=s=>s.replace(/= 1 hours\b/g,'= 1 hour').replace(/\b1 (adult|child) tickets\b/g,'1 $1 ticket');
return {count:30,page(i){OUT={};gb='';gmap='';PAGES[i]();gmap='';const o={};for(const k in OUT)o[k]=tidy(OUT[k]);return o}};
})();
