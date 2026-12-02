import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
import{join}from'node:path';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',X=/\s*(?:(\d+(?:\.\d*)?|\.\d+)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d*(?::\$?[A-Z]\$?[1-9]\d*)?)(?![\w.(])|([A-Za-z_][\w.]*)|(\<\>|\<\=|\>=|[-+*/^&=<>%(),]))/y,A=s=>{s=s.replaceAll('$','');return[s.charCodeAt(0)-64,+s.slice(1)]},E=v=>Array.isArray(v)&&typeof v[0]=='string',U=Date.UTC(1899,11,30);
function P(s){const t=[];let m;X.lastIndex=0;while(X.lastIndex<s.length&&(m=X.exec(s)))t.push(m);
let i=0,o=v=>t[i]?.[5]===v,b=(n,x)=>()=>{let a=n();while(t[i]&&x.includes(t[i][5]))a=['b',t[i++][5],a,n()];return a};
const d=()=>{const d=t[i++];if(!d)return['l',['#VALUE!']];
if(d[1])return['l',+d[1]];if(d[2])return['l',d[2].slice(1,-1).replaceAll('""','"')];
if(d[3]){const p=d[3].replaceAll('$','').split(':'),q=A(p[0]);if(p.length===1)return['g',q[0],q[1],q[0],q[1]];
const r=A(p[1]);return['g',Math.min(q[0],r[0]),Math.min(q[1],r[1]),Math.max(q[0],r[0]),Math.max(q[1],r[1])];}
if(d[4]){const w=d[4].toUpperCase();if(o('(')){i++;const a=[];if(!o(')')){a.push(k());while(o(',')){i++;a.push(k());}}
if(o(')'))i++;return['f',w,a];}if(w==='TRUE')return['l',!0];if(w==='FALSE')return['l',!1];return['l',['#NAME?']];}
if(d[5]==='('){const e=k();if(o(')'))i++;return e;}return['l',['#VALUE!']];},
u=()=>(o('-')||o('+')?['u',t[i++][5],u()]:d()),
c=()=>{let a=u();while(o('%')){i++;a=['p',a];}return a;},
w=b(c,['^']),l=b(w,['*','/']),n=b(l,['+','-']),g=b(n,['&']),k=b(g,['=','<>','<','>','<=','>=']);return k();}
function W(s){const C=new Map(),o=[];
for(const l of s.split('\n')){if(!l)continue;const[r,S]=l.split('\t'),[c,R]=A(r),x={};
if(S[0]==='=')x.a=P(S.slice(1)),o.push(r);else x.v=S[0]==="'"?S.slice(1):S==='TRUE'?!0:S==='FALSE'?!1:/^-?\d+(\.\d+)?$/.test(S)?+S:S;
C.set(R*32+c,x);}
const G=(c,r)=>{const k=r*32+c,x=C.get(k);if(!x)return null;if('v'in x)return x.v;if(x.b)return['#CIRC!'];
x.b=1;x.v=V(x.a);x.b=0;return x.v;};
const Z=x=>{if(!x)return[];if(x[0]==='g'){const[,c1,r1,c2,r2]=x;if(c1===c2&&r1===r2)return[G(c1,r1)];
const a=[];for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)a.push(G(c,r));return a;}return[V(x)];};
const N=v=>{if(E(v))return v;if(v===null)return 0;if(typeof v=='number')return v;if(typeof v=='boolean')return v?1:0;
const m=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)(%)?\s*$/.exec(v);if(!m)return['#VALUE!'];let n=+m[1];if(m[2])n/=100;return n;};
const T=v=>{if(E(v))return v;if(v===null)return'';if(typeof v=='string')return v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return String(Number(v.toPrecision(15)));};
const L=v=>{if(E(v))return v;if(v===null)return!1;if(typeof v=='boolean')return v;if(typeof v=='number')return v!==0;
const s=v.toUpperCase();if(s==='TRUE')return!0;if(s==='FALSE')return!1;return['#VALUE!']};
const I=v=>{const n=N(v);return E(n)?n:Math.trunc(n)};
const R=x=>typeof x=='number'?0:typeof x=='string'?1:2,K=(a,b)=>{if(a===null)a=[0,'',!1][R(b)];if(b===null)b=[0,'',!1][R(a)];
const t1=R(a),t2=R(b);if(t1!==t2)return t1<t2?-1:1;if(t1===0)return a<b?-1:a>b?1:0;if(t1===2)return(a?1:0)-(b?1:0);
const s1=a.toLowerCase(),s2=b.toLowerCase();return s1<s2?-1:s1>s2?1:0;};
const M=(v,l,t)=>{if(E(v))return v;if(v===null)return['#N/A'];let m=-1,T=typeof v;
for(let i=0;i<l.length;i++){const c=l[i];if(c===null||E(c)||typeof c!==T)continue;let k=K(c,v);
if(t===0){if(k===0)return i;}else if(t===1?k<=0:k>=0)m=i;else break;}return m>=0?m:['#N/A']};
const Q=(a,t)=>{let n=[];for(const x of a){const r=x[0]==='g';for(const v of Z(x)){if(E(v))return v;if(r){if(typeof v=='number')n.push(v);}else{const u=N(v);if(E(u))return u;n.push(u);}}}
if(!n.length)return t===1?['#DIV/0!']:0;let s=n[0],m=n[0];for(let i=1;i<n.length;i++){s+=n[i];if(t===3?n[i]<m:t===4?n[i]>m:0)m=n[i];}
if(t===1){let a=s/n.length;return!isFinite(a)?['#NUM!']:a;}if(t>2)return m;if(!isFinite(s))return['#NUM!'];return s;};
const S=(a,t)=>{if(a.length!==1)return['#VALUE!'];const n=N(V(a[0]));if(E(n))return n;const f=Math.floor(n);if(f<61||f>2958465)return['#NUM!'];const d=new Date(U+f*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][t-1];};
const H=(a,t)=>{if(a.length<1||a.length>2)return['#VALUE!'];const s=T(V(a[0]));if(E(s))return s;const n=a[1]!==undefined?I(V(a[1])):1;return E(n)?n:n<0?['#VALUE!']:t?s.slice(-n):s.slice(0,n);};
const F={SUM:a=>Q(a,0),AVERAGE:a=>Q(a,1),MIN:a=>Q(a,3),MAX:a=>Q(a,4),
COUNT:a=>{let c=0;for(const x of a){if(x[0]==='g'){for(const v of Z(x))if(typeof v=='number')c++;}else{const v=V(x);if(!E(v)&&(typeof v=='number'||typeof v=='boolean'||(typeof v=='string'&&typeof N(v)=='number')))c++;}}return c;},
IF:a=>a.length<2||a.length>3?['#VALUE!']:(()=>{const c=L(V(a[0]));return E(c)?c:c?V(a[1]):a[2]?V(a[2]):!1;})(),
VLOOKUP:a=>{if(a.length<2||a.length>4)return['#VALUE!'];const v=V(a[0]);if(E(v))return v;if(v===null)return['#N/A'];
const t=a[1];if(!t||t[0]!=='g')return['#VALUE!'];const[,c1,r1,c2,r2]=t;
const c=I(V(a[2]));if(E(c))return c;const p=a[3]!==undefined?L(V(a[3])):!0;if(E(p))return p;
if(c<1||c>c2-c1+1)return c<1?['#VALUE!']:['#REF!'];const f=Z(['g',c1,r1,c1,r2]);
const k=M(v,f,p?1:0);return E(k)?k:G(c1+c-1,r1+k);},
INDEX:a=>{const t=a[0];if(!t||t[0]!=='g')return['#VALUE!'];const[,c1,r1,c2,r2]=t;let r,c;
if(a.length===2){if(r1===r2&&c2-c1+1>1)r=1,c=I(V(a[1]));else r=I(V(a[1])),c=1;}else if(a.length===3)r=I(V(a[1])),c=I(V(a[2]));else return['#VALUE!'];
if(E(r))return r;if(E(c))return c;if(r<1||c<1||r>r2-r1+1||c>c2-c1+1)return r<1||c<1?['#VALUE!']:['#REF!'];return G(c1+c-1,r1+r-1);},
MATCH:a=>{if(a.length<2||a.length>3)return['#VALUE!'];const v=V(a[0]);if(E(v))return v;if(v===null)return['#N/A'];
const t=a[1];if(!t||t[0]!=='g')return['#VALUE!'];if(t[4]-t[2]+1>1&&t[3]-t[1]+1>1)return['#N/A'];
let p=1;if(a[2]!==undefined){const m=I(V(a[2]));if(E(m))return m;p=Math.sign(m);}const k=M(v,Z(t),p);return E(k)?k:k+1;},
CONCAT:a=>{let s='';for(const x of a)for(const v of Z(x)){const t=T(v);if(E(t))return t;s+=t;}return s;},
LEFT:a=>H(a,0),RIGHT:a=>H(a,1),
LEN:a=>a.length!==1?['#VALUE!']:(()=>{const t=T(V(a[0]));return E(t)?t:t.length;})(),
DATE:a=>{if(a.length!==3)return['#VALUE!'];const y=I(V(a[0])),m=I(V(a[1])),d=I(V(a[2]));
if(E(y))return y;if(E(m))return m;if(E(d))return d;if(y<1900||y>9999)return['#NUM!'];
const s=(Date.UTC(y,m-1,1)+(d-1)*864e5-U)/864e5;return s<61||s>2958465?['#NUM!']:s;},
YEAR:a=>S(a,1),MONTH:a=>S(a,2),DAY:a=>S(a,3)};
function V(n){if(!n)return['#VALUE!'];const k=n[0];if(k==='l')return n[1];if(k==='g')return G(n[1],n[2]);
if(k==='u'){const a=N(V(n[2]));if(E(a))return a;return n[1]==='-'?-a:a;}
if(k==='p'){const a=N(V(n[1]));if(E(a))return a;return a/100;}
if(k==='f')return F[n[1]]?F[n[1]](n[2]):['#NAME?'];
const o=n[1],a=V(n[2]);if(E(a))return a;const b=V(n[3]);if(E(b))return b;
if(o==='&'){const s1=T(a),s2=T(b);return E(s1)?s1:E(s2)?s2:s1+s2;}
if('+-*/^'.includes(o)){const n1=N(a),n2=N(b);if(E(n1))return n1;if(E(n2))return n2;
let r;if(o==='+')r=n1+n2;else if(o==='-')r=n1-n2;else if(o==='*')r=n1*n2;else if(o==='/'){if(n2===0)return['#DIV/0!'];r=n1/n2;}else{
if(!n1&&!n2)return['#NUM!'];if(!n1&&n2<0)return['#DIV/0!'];if(n1<0&&!Number.isInteger(n2))return['#NUM!'];r=Math.pow(n1,n2);}
return!Number.isFinite(r)?['#NUM!']:r;}
let c=K(a,b);return o==='='?c===0:o==='<>'?c!==0:o==='<'?c<0:o==='>'?c>0:o==='<='?c<=0:c>=0;}
const f=v=>E(v)?v[0]:typeof v=='string'?JSON.stringify(v):typeof v=='boolean'?(v?'TRUE':'FALSE'):Number.isFinite(v)?String(v||0):'0';
return o.map(r=>{const[c,R]=A(r);return`${r}\t${f(G(c,R))}\n`;}).join('');}
for(const id of readdirSync(I).sort()){mkdirSync(join(O,id),{recursive:!0});writeFileSync(join(O,id,'values.txt'),W(readFileSync(join(I,id,'workbook.txt'),'utf8')));}