function nd(i,t){for(var e=0;e<t.length;e++){const n=t[e];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}const hc="180",id=0,Ic=1,sd=2,bh=1,Sh=2,$n=3,fi=0,hn=1,Dn=2,hi=0,xs=1,Uc=2,kc=3,Nc=4,rd=5,ki=100,od=101,ad=102,cd=103,ld=104,hd=200,ud=201,dd=202,fd=203,da=204,fa=205,pd=206,md=207,gd=208,_d=209,xd=210,vd=211,yd=212,Md=213,bd=214,pa=0,ma=1,ga=2,Ss=3,_a=4,xa=5,va=6,ya=7,Eh=0,Sd=1,Ed=2,ui=0,Td=1,Cd=2,Rd=3,Th=4,Ad=5,wd=6,Pd=7,Ch=300,Es=301,Ts=302,Ma=303,ba=304,uo=306,Sa=1e3,Fi=1001,Ea=1002,_n=1003,Ld=1004,pr=1005,Un=1006,xo=1007,Oi=1008,Fn=1009,Rh=1010,Ah=1011,Js=1012,uc=1013,Bi=1014,kn=1015,or=1016,dc=1017,fc=1018,Qs=1020,wh=35902,Ph=35899,Lh=1021,Dh=1022,wn=1023,tr=1026,er=1027,pc=1028,mc=1029,Ih=1030,gc=1031,_c=1033,Vr=33776,Wr=33777,Xr=33778,$r=33779,Ta=35840,Ca=35841,Ra=35842,Aa=35843,wa=36196,Pa=37492,La=37496,Da=37808,Ia=37809,Ua=37810,ka=37811,Na=37812,Fa=37813,Oa=37814,za=37815,Ba=37816,Ha=37817,Ga=37818,Va=37819,Wa=37820,Xa=37821,$a=36492,Ya=36494,qa=36495,ja=36283,Za=36284,Ka=36285,Ja=36286,Dd=3200,Id=3201,Uh=0,Ud=1,ai="",mn="srgb",Cs="srgb-linear",io="linear",_e="srgb",Zi=7680,Fc=519,kd=512,Nd=513,Fd=514,kh=515,Od=516,zd=517,Bd=518,Hd=519,Oc=35044,zc="300 es",Nn=2e3,so=2001;class As{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bc=1234567;const qs=Math.PI/180,nr=180/Math.PI;function ws(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function he(i,t,e){return Math.max(t,Math.min(e,i))}function xc(i,t){return(i%t+t)%t}function Gd(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Vd(i,t,e){return i!==t?(e-i)/(t-i):0}function js(i,t,e){return(1-e)*i+e*t}function Wd(i,t,e,n){return js(i,t,1-Math.exp(-e*n))}function Xd(i,t=1){return t-Math.abs(xc(i,t*2)-t)}function $d(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Yd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function qd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function jd(i,t){return i+Math.random()*(t-i)}function Zd(i){return i*(.5-Math.random())}function Kd(i){i!==void 0&&(Bc=i);let t=Bc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jd(i){return i*qs}function Qd(i){return i*nr}function tf(i){return(i&i-1)===0&&i!==0}function ef(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function gs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ci={DEG2RAD:qs,RAD2DEG:nr,generateUUID:ws,clamp:he,euclideanModulo:xc,mapLinear:Gd,inverseLerp:Vd,lerp:js,damp:Wd,pingpong:Xd,smoothstep:$d,smootherstep:Yd,randInt:qd,randFloat:jd,randFloatSpread:Zd,seededRandom:Kd,degToRad:Jd,radToDeg:Qd,isPowerOfTwo:tf,ceilPowerOfTwo:ef,floorPowerOfTwo:nf,setQuaternionFromProperEuler:sf,normalize:Ze,denormalize:gs};class de{constructor(t=0,e=0){de.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==u||l!==f||h!==g){let m=1-a;const p=c*u+l*f+h*g+d*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const R=Math.sqrt(y),E=Math.atan2(R,p*x);m=Math.sin(m*E)/R,a=Math.sin(a*E)/R}const v=a*x;if(c=c*m+u*v,l=l*m+f*v,h=h*m+g*v,d=d*m+_*v,m===1-a){const R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(he(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class B{constructor(t=0,e=0,n=0){B.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vo.copy(this).projectOnVector(t),this.sub(vo)}reflect(t){return this.sub(vo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(he(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const vo=new B,Hc=new mi;class ee{constructor(t,e,n,s,r,o,a,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],y=s[4],v=s[7],R=s[2],E=s[5],T=s[8];return r[0]=o*_+a*x+c*R,r[3]=o*m+a*y+c*E,r[6]=o*p+a*v+c*T,r[1]=l*_+h*x+d*R,r[4]=l*m+h*y+d*E,r[7]=l*p+h*v+d*T,r[2]=u*_+f*x+g*R,r[5]=u*m+f*y+g*E,r[8]=u*p+f*v+g*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=u*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yo.makeScale(t,e)),this}rotate(t){return this.premultiply(yo.makeRotation(-t)),this}translate(t,e){return this.premultiply(yo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yo=new ee;function Nh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rf(){const i=ro("canvas");return i.style.display="block",i}const Gc={};function ir(i){i in Gc||(Gc[i]=!0,console.warn(i))}function of(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Vc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function af(){const i={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===_e&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_e&&(s.r=vs(s.r),s.g=vs(s.g),s.b=vs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ir("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cs]:{primaries:t,whitePoint:n,transfer:io,toXYZ:Vc,fromXYZ:Wc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:t,whitePoint:n,transfer:_e,toXYZ:Vc,fromXYZ:Wc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}}),i}const me=af();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function vs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ki;class cf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ki===void 0&&(Ki=ro("canvas")),Ki.width=t.width,Ki.height=t.height;const s=Ki.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ki}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ro("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let lf=0;class vc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mo(s[o].image)):r.push(Mo(s[o]))}else r=Mo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Mo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let hf=0;const bo=new B;class Qe extends As{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,n=Fi,s=Fi,r=Un,o=Oi,a=wn,c=Fn,l=Qe.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ws(),this.name="",this.source=new vc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(bo).x}get height(){return this.source.getSize(bo).y}get depth(){return this.source.getSize(bo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ch)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case Fi:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case Fi:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Ch;Qe.DEFAULT_ANISOTROPY=1;class Se{constructor(t=0,e=0,n=0,s=1){Se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(f+1)/2,R=(p+1)/2,E=(h+u)/4,T=(d+_)/4,A=(g+m)/4;return y>v&&y>R?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=E/n,r=T/n):v>R?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=A/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=T/r,s=A/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=he(this.x,t.x,e.x),this.y=he(this.y,t.y,e.y),this.z=he(this.z,t.z,e.z),this.w=he(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=he(this.x,t,e),this.y=he(this.y,t,e),this.z=he(this.z,t,e),this.w=he(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(he(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class uf extends As{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Qe(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new vc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends uf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Fh extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class df extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(En.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(En.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=En.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,En):En.fromBufferAttribute(r,o),En.applyMatrix4(t.matrixWorld),this.expandByPoint(En);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(t.matrixWorld),this.union(mr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,En),En.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),gr.subVectors(this.max,ks),Ji.subVectors(t.a,ks),Qi.subVectors(t.b,ks),ts.subVectors(t.c,ks),Kn.subVectors(Qi,Ji),Jn.subVectors(ts,Qi),yi.subVectors(Ji,ts);let e=[0,-Kn.z,Kn.y,0,-Jn.z,Jn.y,0,-yi.z,yi.y,Kn.z,0,-Kn.x,Jn.z,0,-Jn.x,yi.z,0,-yi.x,-Kn.y,Kn.x,0,-Jn.y,Jn.x,0,-yi.y,yi.x,0];return!So(e,Ji,Qi,ts,gr)||(e=[1,0,0,0,1,0,0,0,1],!So(e,Ji,Qi,ts,gr))?!1:(_r.crossVectors(Kn,Jn),e=[_r.x,_r.y,_r.z],So(e,Ji,Qi,ts,gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,En).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(En).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Bn=[new B,new B,new B,new B,new B,new B,new B,new B],En=new B,mr=new Gi,Ji=new B,Qi=new B,ts=new B,Kn=new B,Jn=new B,yi=new B,ks=new B,gr=new B,_r=new B,Mi=new B;function So(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Mi.fromArray(i,r);const a=s.x*Math.abs(Mi.x)+s.y*Math.abs(Mi.y)+s.z*Math.abs(Mi.z),c=t.dot(Mi),l=e.dot(Mi),h=n.dot(Mi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const ff=new Gi,Ns=new B,Eo=new B;class ar{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ff.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);const e=Ns.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ns,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Eo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(Eo)),this.expandByPoint(Ns.copy(t.center).sub(Eo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Hn=new B,To=new B,xr=new B,Qn=new B,Co=new B,vr=new B,Ro=new B;class pf{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hn.copy(this.origin).addScaledVector(this.direction,e),Hn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){To.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),Qn.copy(this.origin).sub(To);const r=t.distanceTo(e)*.5,o=-this.direction.dot(xr),a=Qn.dot(this.direction),c=-Qn.dot(xr),l=Qn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(To).addScaledVector(xr,u),f}intersectSphere(t,e){Hn.subVectors(t.center,this.origin);const n=Hn.dot(this.direction),s=Hn.dot(Hn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hn)!==null}intersectTriangle(t,e,n,s,r){Co.subVectors(e,t),vr.subVectors(n,t),Ro.crossVectors(Co,vr);let o=this.direction.dot(Ro),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,t);const c=a*this.direction.dot(vr.crossVectors(Qn,vr));if(c<0)return null;const l=a*this.direction.dot(Co.cross(Qn));if(l<0||c+l>o)return null;const h=-a*Qn.dot(Ro);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ve{constructor(t,e,n,s,r,o,a,c,l,h,d,u,f,g,_,m){ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,f,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),o=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-_*l,e[9]=-a*c,e[2]=_-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,_=l*d;e[0]=u-_*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+_,e[1]=c*d,e[5]=_*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+_,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mf,t,gf)}lookAt(t,e,n){const s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ti.crossVectors(n,fn),ti.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ti.crossVectors(n,fn)),ti.normalize(),yr.crossVectors(fn,ti),s[0]=ti.x,s[4]=yr.x,s[8]=fn.x,s[1]=ti.y,s[5]=yr.y,s[9]=fn.y,s[2]=ti.z,s[6]=yr.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],y=n[7],v=n[11],R=n[15],E=s[0],T=s[4],A=s[8],M=s[12],b=s[1],P=s[5],I=s[9],H=s[13],F=s[2],Y=s[6],U=s[10],G=s[14],V=s[3],Z=s[7],J=s[11],nt=s[15];return r[0]=o*E+a*b+c*F+l*V,r[4]=o*T+a*P+c*Y+l*Z,r[8]=o*A+a*I+c*U+l*J,r[12]=o*M+a*H+c*G+l*nt,r[1]=h*E+d*b+u*F+f*V,r[5]=h*T+d*P+u*Y+f*Z,r[9]=h*A+d*I+u*U+f*J,r[13]=h*M+d*H+u*G+f*nt,r[2]=g*E+_*b+m*F+p*V,r[6]=g*T+_*P+m*Y+p*Z,r[10]=g*A+_*I+m*U+p*J,r[14]=g*M+_*H+m*G+p*nt,r[3]=x*E+y*b+v*F+R*V,r[7]=x*T+y*P+v*Y+R*Z,r[11]=x*A+y*I+v*U+R*J,r[15]=x*M+y*H+v*G+R*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*f-n*c*f)+_*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+m*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*d+e*a*u+s*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=d*m*l-_*u*l+_*c*f-a*m*f-d*c*p+a*u*p,y=g*u*l-h*m*l-g*c*f+o*m*f+h*c*p-o*u*p,v=h*_*l-g*d*l+g*a*f-o*_*f-h*a*p+o*d*p,R=g*d*c-h*_*c-g*a*u+o*_*u+h*a*m-o*d*m,E=e*x+n*y+s*v+r*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=x*T,t[1]=(_*u*r-d*m*r-_*s*f+n*m*f+d*s*p-n*u*p)*T,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*T,t[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*f-n*c*f)*T,t[4]=y*T,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*T,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*T,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*f+e*c*f)*T,t[8]=v*T,t[9]=(g*d*r-h*_*r-g*n*f+e*_*f+h*n*p-e*d*p)*T,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*T,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*T,t[12]=R*T,t[13]=(h*_*s-g*d*s+g*n*u-e*_*u-h*n*m+e*d*m)*T,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*T,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*u+e*a*u)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,_=o*h,m=o*d,p=a*d,x=c*l,y=c*h,v=c*d,R=n.x,E=n.y,T=n.z;return s[0]=(1-(_+p))*R,s[1]=(f+v)*R,s[2]=(g-y)*R,s[3]=0,s[4]=(f-v)*E,s[5]=(1-(u+p))*E,s[6]=(m+x)*E,s[7]=0,s[8]=(g+y)*T,s[9]=(m-x)*T,s[10]=(1-(u+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=es.set(s[0],s[1],s[2]).length();const o=es.set(s[4],s[5],s[6]).length(),a=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Tn.copy(this);const l=1/r,h=1/o,d=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=d,Tn.elements[9]*=d,Tn.elements[10]*=d,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Nn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===Nn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===so)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Nn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===Nn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===so)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const es=new B,Tn=new ve,mf=new B(0,0,0),gf=new B(1,1,1),ti=new B,yr=new B,fn=new B,Xc=new ve,$c=new mi;class On{constructor(t=0,e=0,n=0,s=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(he(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-he(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(he(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-he(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(he(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-he(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Xc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Xc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $c.setFromEuler(this),this.setFromQuaternion($c,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class Oh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _f=0;const Yc=new B,ns=new mi,Gn=new ve,Mr=new B,Fs=new B,xf=new B,vf=new mi,qc=new B(1,0,0),jc=new B(0,1,0),Zc=new B(0,0,1),Kc={type:"added"},yf={type:"removed"},is={type:"childadded",child:null},Ao={type:"childremoved",child:null};class ze extends As{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ze.DEFAULT_UP.clone();const t=new B,e=new On,n=new mi,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ee}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=ze.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(jc,t)}rotateZ(t){return this.rotateOnAxis(Zc,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(jc,t)}translateZ(t){return this.translateOnAxis(Zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Fs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Gn.lookAt(Fs,Mr,this.up):Gn.lookAt(Mr,Fs,this.up),this.quaternion.setFromRotationMatrix(Gn),s&&(Gn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Gn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kc),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yf),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kc),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,t,xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fs,vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ze.DEFAULT_UP=new B(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new B,Vn=new B,wo=new B,Wn=new B,ss=new B,rs=new B,Jc=new B,Po=new B,Lo=new B,Do=new B,Io=new Se,Uo=new Se,ko=new Se;class An{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),Vn.subVectors(n,e),wo.subVectors(t,e);const o=Cn.dot(Cn),a=Cn.dot(Vn),c=Cn.dot(wo),l=Vn.dot(Vn),h=Vn.dot(wo),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Wn)===null?!1:Wn.x>=0&&Wn.y>=0&&Wn.x+Wn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Wn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Wn.x),c.addScaledVector(o,Wn.y),c.addScaledVector(a,Wn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Io.setScalar(0),Uo.setScalar(0),ko.setScalar(0),Io.fromBufferAttribute(t,e),Uo.fromBufferAttribute(t,n),ko.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Io,r.x),o.addScaledVector(Uo,r.y),o.addScaledVector(ko,r.z),o}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),Vn.subVectors(t,e),Cn.cross(Vn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),Cn.cross(Vn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return An.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return An.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return An.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return An.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return An.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ss.subVectors(s,n),rs.subVectors(r,n),Po.subVectors(t,n);const c=ss.dot(Po),l=rs.dot(Po);if(c<=0&&l<=0)return e.copy(n);Lo.subVectors(t,s);const h=ss.dot(Lo),d=rs.dot(Lo);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ss,o);Do.subVectors(t,r);const f=ss.dot(Do),g=rs.dot(Do);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(rs,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Jc.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Jc,a);const p=1/(m+_+u);return o=_*p,a=u*p,e.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},br={h:0,s:0,l:0};function No(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ce{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=n,me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=me.workingColorSpace){if(t=xc(t,1),e=he(e,0,1),n=he(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=No(o,r,t+1/3),this.g=No(o,r,t),this.b=No(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const n=zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=vs(t.r),this.g=vs(t.g),this.b=vs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return me.workingToColorSpace(We.copy(this),t),Math.round(he(We.r*255,0,255))*65536+Math.round(he(We.g*255,0,255))*256+Math.round(he(We.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(We.copy(this),e);const n=We.r,s=We.g,r=We.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=mn){me.workingToColorSpace(We.copy(this),t);const e=We.r,n=We.g,s=We.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ei),this.setHSL(ei.h+t,ei.s+e,ei.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ei),t.getHSL(br);const n=js(ei.h,br.h,e),s=js(ei.s,br.s,e),r=js(ei.l,br.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new ce;ce.NAMES=zh;let Mf=0;class cr extends As{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=xs,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=da,this.blendDst=fa,this.blendEquation=ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zi,this.stencilZFail=Zi,this.stencilZPass=Zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==da&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==ki&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class yc extends cr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new B,Sr=new de;let bf=0;class un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),n=Ze(n,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Oc&&(t.usage=this.usage),t}}class Bh extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hh extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ee extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Sf=0;const yn=new ve,Fo=new ze,os=new B,pn=new Gi,Os=new Gi,ke=new B;class vn extends As{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?Hh:Bh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return Fo.lookAt(t),Fo.updateMatrix(),this.applyMatrix4(Fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(pn.min,Os.min),pn.expandByPoint(ke),ke.addVectors(pn.max,Os.max),pn.expandByPoint(ke)):(pn.expandByPoint(Os.min),pn.expandByPoint(Os.max))}pn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ke.fromBufferAttribute(a,l),c&&(os.fromBufferAttribute(t,l),ke.add(os)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new B,c[A]=new B;const l=new B,h=new B,d=new B,u=new de,f=new de,g=new de,_=new B,m=new B;function p(A,M,b){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),d.fromBufferAttribute(n,b),u.fromBufferAttribute(r,A),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[A].add(_),a[M].add(_),a[b].add(_),c[A].add(m),c[M].add(m),c[b].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,M=x.length;A<M;++A){const b=x[A],P=b.start,I=b.count;for(let H=P,F=P+I;H<F;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const y=new B,v=new B,R=new B,E=new B;function T(A){R.fromBufferAttribute(s,A),E.copy(R);const M=a[A];y.copy(M),y.sub(R.multiplyScalar(R.dot(M))).normalize(),v.crossVectors(E,M);const P=v.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,P)}for(let A=0,M=x.length;A<M;++A){const b=x[A],P=b.start,I=b.count;for(let H=P,F=P+I;H<F;H+=3)T(t.getX(H+0)),T(t.getX(H+1)),T(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new B,r=new B,o=new B,a=new B,c=new B,l=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new un(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new vn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Qc=new ve,bi=new pf,Er=new ar,tl=new B,Tr=new B,Cr=new B,Rr=new B,Oo=new B,Ar=new B,el=new B,wr=new B;class le extends ze{constructor(t=new vn,e=new yc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ar.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(Oo.fromBufferAttribute(d,t),o?Ar.addScaledVector(Oo,h):Ar.addScaledVector(Oo.sub(e),h))}e.add(Ar)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Er.copy(n.boundingSphere),Er.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(Er.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Er,tl)===null||bi.origin.distanceToSquared(tl)>(t.far-t.near)**2))&&(Qc.copy(r).invert(),bi.copy(t.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,R=y;v<R;v+=3){const E=a.getX(v),T=a.getX(v+1),A=a.getX(v+2);s=Pr(this,p,t,n,l,h,d,E,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);s=Pr(this,o,t,n,l,h,d,x,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,R=y;v<R;v+=3){const E=v,T=v+1,A=v+2;s=Pr(this,p,t,n,l,h,d,E,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,y=m+1,v=m+2;s=Pr(this,o,t,n,l,h,d,x,y,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Ef(i,t,e,n,s,r,o,a){let c;if(t.side===hn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===fi,a),c===null)return null;wr.copy(a),wr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(wr);return l<e.near||l>e.far?null:{distance:l,point:wr.clone(),object:i}}function Pr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Tr),i.getVertexPosition(c,Cr),i.getVertexPosition(l,Rr);const h=Ef(i,t,e,n,Tr,Cr,Rr,el);if(h){const d=new B;An.getBarycoord(el,Tr,Cr,Rr,d),s&&(h.uv=An.getInterpolatedAttribute(s,a,c,l,d,new de)),r&&(h.uv1=An.getInterpolatedAttribute(r,a,c,l,d,new de)),o&&(h.normal=An.getInterpolatedAttribute(o,a,c,l,d,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new B,materialIndex:0};An.getNormal(Tr,Cr,Rr,u.normal),h.face=u,h.barycoord=d}return h}class gn extends vn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(d,2));function g(_,m,p,x,y,v,R,E,T,A,M){const b=v/T,P=R/A,I=v/2,H=R/2,F=E/2,Y=T+1,U=A+1;let G=0,V=0;const Z=new B;for(let J=0;J<U;J++){const nt=J*P-H;for(let lt=0;lt<Y;lt++){const ft=lt*b-I;Z[_]=ft*x,Z[m]=nt*y,Z[p]=F,l.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[p]=E>0?1:-1,h.push(Z.x,Z.y,Z.z),d.push(lt/T),d.push(1-J/A),G+=1}}for(let J=0;J<A;J++)for(let nt=0;nt<T;nt++){const lt=u+nt+Y*J,ft=u+nt+Y*(J+1),_t=u+(nt+1)+Y*(J+1),xt=u+(nt+1)+Y*J;c.push(lt,ft,xt),c.push(ft,_t,xt),V+=6}a.addGroup(f,V,M),f+=V,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Rs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ke(i){const t={};for(let e=0;e<i.length;e++){const n=Rs(i[e]);for(const s in n)t[s]=n[s]}return t}function Tf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Gh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}const Cf={clone:Rs,merge:Ke};var Rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class pi extends cr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rf,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Tf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Vh extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new B,nl=new de,il=new de;class bn extends Vh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=nr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return nr*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ni.x,ni.y).multiplyScalar(-t/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-t/ni.z)}getViewSize(t,e){return this.getViewBounds(t,nl,il),e.subVectors(il,nl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const as=-90,cs=1;class wf extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new bn(as,cs,t,e);s.layers=this.layers,this.add(s);const r=new bn(as,cs,t,e);r.layers=this.layers,this.add(r);const o=new bn(as,cs,t,e);o.layers=this.layers,this.add(o);const a=new bn(as,cs,t,e);a.layers=this.layers,this.add(a);const c=new bn(as,cs,t,e);c.layers=this.layers,this.add(c);const l=new bn(as,cs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Wh extends Qe{constructor(t=[],e=Es,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pf extends Hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new gn(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:hi});r.uniforms.tEquirect.value=e;const o=new le(s,r),a=e.minFilter;return e.minFilter===Oi&&(e.minFilter=Un),new wf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Me extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Lf={type:"move"};class zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Lf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Zs{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ce(t),this.near=e,this.far=n}clone(){return new Zs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Df extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class If extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,c,l=_n,h=_n,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class sl extends un{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ls=new ve,rl=new ve,Lr=[],ol=new Gi,Uf=new ve,zs=new le,Bs=new ar;class Qa extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new sl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Uf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),ol.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(ol)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Bs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(zs.geometry=this.geometry,zs.material=this.material,zs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bs.copy(this.boundingSphere),Bs.applyMatrix4(n),t.ray.intersectsSphere(Bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ls),rl.multiplyMatrices(n,ls),zs.matrixWorld=rl,zs.raycast(t,Lr);for(let o=0,a=Lr.length;o<a;o++){const c=Lr[o];c.instanceId=r,c.object=this,e.push(c)}Lr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new If(new Float32Array(s*this.count),s,this.count,pc,kn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Bo=new B,kf=new B,Nf=new ee;class Ii{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Bo.subVectors(n,e).cross(kf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Bo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Nf.getNormalMatrix(t),s=this.coplanarPoint(Bo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new ar,Ff=new de(.5,.5),Dr=new B;class Mc{constructor(t=new Ii,e=new Ii,n=new Ii,s=new Ii,r=new Ii,o=new Ii){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],y=r[13],v=r[14],R=r[15];if(s[0].setComponents(l-o,f-h,p-g,R-x).normalize(),s[1].setComponents(l+o,f+h,p+g,R+x).normalize(),s[2].setComponents(l+a,f+d,p+_,R+y).normalize(),s[3].setComponents(l-a,f-d,p-_,R-y).normalize(),n)s[4].setComponents(c,u,m,v).normalize(),s[5].setComponents(l-c,f-u,p-m,R-v).normalize();else if(s[4].setComponents(l-c,f-u,p-m,R-v).normalize(),e===Nn)s[5].setComponents(l+c,f+u,p+m,R+v).normalize();else if(e===so)s[5].setComponents(c,u,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){Si.center.set(0,0,0);const e=Ff.distanceTo(t.center);return Si.radius=.7071067811865476+e,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Dr.x=s.normal.x>0?t.max.x:t.min.x,Dr.y=s.normal.y>0?t.max.y:t.min.y,Dr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xh extends Qe{constructor(t,e,n=Bi,s,r,o,a=_n,c=_n,l,h=tr,d=1){if(h!==tr&&h!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class $h extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Pn extends vn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(u,3)),this.setAttribute("uv",new Ee(f,2));function x(){const v=new B,R=new B;let E=0;const T=(e-t)/n;for(let A=0;A<=r;A++){const M=[],b=A/r,P=b*(e-t)+t;for(let I=0;I<=s;I++){const H=I/s,F=H*c+a,Y=Math.sin(F),U=Math.cos(F);R.x=P*Y,R.y=-b*n+m,R.z=P*U,d.push(R.x,R.y,R.z),v.set(Y,T,U).normalize(),u.push(v.x,v.y,v.z),f.push(H,1-b),M.push(g++)}_.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){const b=_[M][A],P=_[M+1][A],I=_[M+1][A+1],H=_[M][A+1];(t>0||M!==0)&&(h.push(b,P,H),E+=3),(e>0||M!==r-1)&&(h.push(P,I,H),E+=3)}l.addGroup(p,E,0),p+=E}function y(v){const R=g,E=new de,T=new B;let A=0;const M=v===!0?t:e,b=v===!0?1:-1;for(let I=1;I<=s;I++)d.push(0,m*b,0),u.push(0,b,0),f.push(.5,.5),g++;const P=g;for(let I=0;I<=s;I++){const F=I/s*c+a,Y=Math.cos(F),U=Math.sin(F);T.x=M*U,T.y=m*b,T.z=M*Y,d.push(T.x,T.y,T.z),u.push(0,b,0),E.x=Y*.5+.5,E.y=U*.5*b+.5,f.push(E.x,E.y),g++}for(let I=0;I<s;I++){const H=R+I,F=P+I;v===!0?h.push(F,F+1,H):h.push(F+1,F,H),A+=3}l.addGroup(p,A,v===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bc extends Pn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new bc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sc extends vn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(r.slice(),3)),this.setAttribute("uv",new Ee(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new B,v=new B,R=new B;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],v),f(e[E+2],R),c(y,v,R,x)}function c(x,y,v,R){const E=R+1,T=[];for(let A=0;A<=E;A++){T[A]=[];const M=x.clone().lerp(v,A/E),b=y.clone().lerp(v,A/E),P=E-A;for(let I=0;I<=P;I++)I===0&&A===E?T[A][I]=M:T[A][I]=M.clone().lerp(b,I/P)}for(let A=0;A<E;A++)for(let M=0;M<2*(E-A)-1;M++){const b=Math.floor(M/2);M%2===0?(u(T[A][b+1]),u(T[A+1][b]),u(T[A][b])):(u(T[A][b+1]),u(T[A+1][b+1]),u(T[A+1][b]))}}function l(x){const y=new B;for(let v=0;v<r.length;v+=3)y.x=r[v+0],y.y=r[v+1],y.z=r[v+2],y.normalize().multiplyScalar(x),r[v+0]=y.x,r[v+1]=y.y,r[v+2]=y.z}function h(){const x=new B;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const v=m(x)/2/Math.PI+.5,R=p(x)/Math.PI+.5;o.push(v,1-R)}g(),d()}function d(){for(let x=0;x<o.length;x+=6){const y=o[x+0],v=o[x+2],R=o[x+4],E=Math.max(y,v,R),T=Math.min(y,v,R);E>.9&&T<.1&&(y<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),R<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,y){const v=x*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const x=new B,y=new B,v=new B,R=new B,E=new de,T=new de,A=new de;for(let M=0,b=0;M<r.length;M+=9,b+=6){x.set(r[M+0],r[M+1],r[M+2]),y.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),E.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),R.copy(x).add(y).add(v).divideScalar(3);const P=m(R);_(E,b+0,x,P),_(T,b+2,y,P),_(A,b+4,v,P)}}function _(x,y,v,R){R<0&&x.x===1&&(o[y]=x.x-1),v.x===0&&v.z===0&&(o[y]=R/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sc(t.vertices,t.indices,t.radius,t.details)}}class Ec extends Sc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ec(t.radius,t.detail)}}class lr extends vn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const x=p*u-o;for(let y=0;y<l;y++){const v=y*d-r;g.push(v,-x,0),_.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const y=x+l*p,v=x+l*(p+1),R=x+1+l*(p+1),E=x+1+l*p;f.push(y,v,E),f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lr(t.width,t.height,t.widthSegments,t.heightSegments)}}class gi extends vn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new B,u=new B,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const E=R/e;d.x=-t*Math.cos(s+E*r)*Math.sin(o+y*a),d.y=t*Math.cos(o+y*a),d.z=t*Math.sin(s+E*r)*Math.sin(o+y*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(E+v,1-y),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const y=h[p][x+1],v=h[p][x],R=h[p+1][x],E=h[p+1][x+1];(p!==0||o>0)&&f.push(y,v,E),(p!==n-1||c<Math.PI)&&f.push(v,R,E)}this.setIndex(f),this.setAttribute("position",new Ee(g,3)),this.setAttribute("normal",new Ee(_,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class oo extends vn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new B,d=new B,u=new B;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const _=g/s*r,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(_,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Ee(a,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class _i extends cr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uh,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Of extends cr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class zf extends cr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Yh extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Bf extends Yh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ho=new ve,al=new B,cl=new B;class Hf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mc,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;al.setFromMatrixPosition(t.matrixWorld),e.position.copy(al),cl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(cl),e.updateMatrixWorld(),Ho.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ho,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ho)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class qh extends Vh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Gf extends Hf{constructor(){super(new qh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jh extends Yh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new Gf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Vf extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class Wf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function ll(i,t,e,n){const s=Xf(n);switch(e){case Lh:return i*t;case pc:return i*t/s.components*s.byteLength;case mc:return i*t/s.components*s.byteLength;case Ih:return i*t*2/s.components*s.byteLength;case gc:return i*t*2/s.components*s.byteLength;case Dh:return i*t*3/s.components*s.byteLength;case wn:return i*t*4/s.components*s.byteLength;case _c:return i*t*4/s.components*s.byteLength;case Vr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ca:case Aa:return Math.max(i,16)*Math.max(t,8)/4;case Ta:case Ra:return Math.max(i,8)*Math.max(t,8)/2;case wa:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case za:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ga:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Va:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case $a:case Ya:case qa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ja:case Za:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ka:case Ja:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xf(i){switch(i){case Fn:case Rh:return{byteLength:1,components:1};case Js:case Ah:case or:return{byteLength:2,components:1};case dc:case fc:return{byteLength:2,components:4};case Bi:case uc:case kn:return{byteLength:4,components:1};case wh:case Ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:hc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=hc);function Zh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $f(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Yf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,tp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,op=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,ap=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,gp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,_p=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,xp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,vp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ep=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Pp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Op=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,zp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Xp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,$p=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,nm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,om=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,am=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,lm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_m=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,bm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Em=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Cm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Am=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Pm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Lm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Im=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Um=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Nm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Om=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Hm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const $m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Qm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,t0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,e0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,r0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,o0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,a0=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,c0=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,l0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,h0=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,u0=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,d0=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,f0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,p0=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,m0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,g0=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,_0=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,x0=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,v0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,M0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,b0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,S0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,E0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,T0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,se={alphahash_fragment:Yf,alphahash_pars_fragment:qf,alphamap_fragment:jf,alphamap_pars_fragment:Zf,alphatest_fragment:Kf,alphatest_pars_fragment:Jf,aomap_fragment:Qf,aomap_pars_fragment:tp,batching_pars_vertex:ep,batching_vertex:np,begin_vertex:ip,beginnormal_vertex:sp,bsdfs:rp,iridescence_fragment:op,bumpmap_pars_fragment:ap,clipping_planes_fragment:cp,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:hp,clipping_planes_vertex:up,color_fragment:dp,color_pars_fragment:fp,color_pars_vertex:pp,color_vertex:mp,common:gp,cube_uv_reflection_fragment:_p,defaultnormal_vertex:xp,displacementmap_pars_vertex:vp,displacementmap_vertex:yp,emissivemap_fragment:Mp,emissivemap_pars_fragment:bp,colorspace_fragment:Sp,colorspace_pars_fragment:Ep,envmap_fragment:Tp,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Rp,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:zp,envmap_vertex:wp,fog_vertex:Pp,fog_pars_vertex:Lp,fog_fragment:Dp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Up,lightmap_pars_fragment:kp,lights_lambert_fragment:Np,lights_lambert_pars_fragment:Fp,lights_pars_begin:Op,lights_toon_fragment:Bp,lights_toon_pars_fragment:Hp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:$p,lights_fragment_maps:Yp,lights_fragment_end:qp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Jp,map_fragment:Qp,map_pars_fragment:tm,map_particle_fragment:em,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:sm,morphinstance_vertex:rm,morphcolor_vertex:om,morphnormal_vertex:am,morphtarget_pars_vertex:cm,morphtarget_vertex:lm,normal_fragment_begin:hm,normal_fragment_maps:um,normal_pars_fragment:dm,normal_pars_vertex:fm,normal_vertex:pm,normalmap_pars_fragment:mm,clearcoat_normal_fragment_begin:gm,clearcoat_normal_fragment_maps:_m,clearcoat_pars_fragment:xm,iridescence_pars_fragment:vm,opaque_fragment:ym,packing:Mm,premultiplied_alpha_fragment:bm,project_vertex:Sm,dithering_fragment:Em,dithering_pars_fragment:Tm,roughnessmap_fragment:Cm,roughnessmap_pars_fragment:Rm,shadowmap_pars_fragment:Am,shadowmap_pars_vertex:wm,shadowmap_vertex:Pm,shadowmask_pars_fragment:Lm,skinbase_vertex:Dm,skinning_pars_vertex:Im,skinning_vertex:Um,skinnormal_vertex:km,specularmap_fragment:Nm,specularmap_pars_fragment:Fm,tonemapping_fragment:Om,tonemapping_pars_fragment:zm,transmission_fragment:Bm,transmission_pars_fragment:Hm,uv_pars_fragment:Gm,uv_pars_vertex:Vm,uv_vertex:Wm,worldpos_vertex:Xm,background_vert:$m,background_frag:Ym,backgroundCube_vert:qm,backgroundCube_frag:jm,cube_vert:Zm,cube_frag:Km,depth_vert:Jm,depth_frag:Qm,distanceRGBA_vert:t0,distanceRGBA_frag:e0,equirect_vert:n0,equirect_frag:i0,linedashed_vert:s0,linedashed_frag:r0,meshbasic_vert:o0,meshbasic_frag:a0,meshlambert_vert:c0,meshlambert_frag:l0,meshmatcap_vert:h0,meshmatcap_frag:u0,meshnormal_vert:d0,meshnormal_frag:f0,meshphong_vert:p0,meshphong_frag:m0,meshphysical_vert:g0,meshphysical_frag:_0,meshtoon_vert:x0,meshtoon_frag:v0,points_vert:y0,points_frag:M0,shadow_vert:b0,shadow_frag:S0,sprite_vert:E0,sprite_frag:T0},wt={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ln={basic:{uniforms:Ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:Ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ce(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:Ke([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:Ke([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:Ke([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new ce(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:Ke([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:Ke([wt.points,wt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:Ke([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:Ke([wt.common,wt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:Ke([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:Ke([wt.sprite,wt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:Ke([wt.common,wt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:Ke([wt.lights,wt.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};Ln.physical={uniforms:Ke([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};const Ir={r:0,b:0,g:0},Ei=new On,C0=new ve;function R0(i,t,e,n,s,r,o){const a=new ce(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1;const R=g(y);R===null?p(a,c):R&&R.isColor&&(p(R,1),v=!0);const E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){const R=g(v);R&&(R.isCubeTexture||R.mapping===uo)?(h===void 0&&(h=new le(new gn(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:Rs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(v.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=R,h.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(C0.makeRotationFromEuler(Ei)),h.material.toneMapped=me.getTransfer(R.colorSpace)!==_e,(d!==R||u!==R.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=R,u=R.version,f=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new le(new lr(2,2),new pi({name:"BackgroundMaterial",uniforms:Rs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=me.getTransfer(R.colorSpace)!==_e,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(d!==R||u!==R.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=R,u=R.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Ir,Gh(i)),n.buffers.color.setClear(Ir.r,Ir.g,Ir.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:_,addToRenderList:m,dispose:x}}function A0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(b,P,I,H,F){let Y=!1;const U=d(H,I,P);r!==U&&(r=U,l(r.object)),Y=f(b,H,I,F),Y&&g(b,H,I,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,v(b,P,I,H),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function d(b,P,I){const H=I.wireframe===!0;let F=n[b.id];F===void 0&&(F={},n[b.id]=F);let Y=F[P.id];Y===void 0&&(Y={},F[P.id]=Y);let U=Y[H];return U===void 0&&(U=u(c()),Y[H]=U),U}function u(b){const P=[],I=[],H=[];for(let F=0;F<e;F++)P[F]=0,I[F]=0,H[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:I,attributeDivisors:H,object:b,attributes:{},index:null}}function f(b,P,I,H){const F=r.attributes,Y=P.attributes;let U=0;const G=I.getAttributes();for(const V in G)if(G[V].location>=0){const J=F[V];let nt=Y[V];if(nt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),J===void 0||J.attribute!==nt||nt&&J.data!==nt.data)return!0;U++}return r.attributesNum!==U||r.index!==H}function g(b,P,I,H){const F={},Y=P.attributes;let U=0;const G=I.getAttributes();for(const V in G)if(G[V].location>=0){let J=Y[V];J===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(J=b.instanceColor));const nt={};nt.attribute=J,J&&J.data&&(nt.data=J.data),F[V]=nt,U++}r.attributes=F,r.attributesNum=U,r.index=H}function _(){const b=r.newAttributes;for(let P=0,I=b.length;P<I;P++)b[P]=0}function m(b){p(b,0)}function p(b,P){const I=r.newAttributes,H=r.enabledAttributes,F=r.attributeDivisors;I[b]=1,H[b]===0&&(i.enableVertexAttribArray(b),H[b]=1),F[b]!==P&&(i.vertexAttribDivisor(b,P),F[b]=P)}function x(){const b=r.newAttributes,P=r.enabledAttributes;for(let I=0,H=P.length;I<H;I++)P[I]!==b[I]&&(i.disableVertexAttribArray(I),P[I]=0)}function y(b,P,I,H,F,Y,U){U===!0?i.vertexAttribIPointer(b,P,I,F,Y):i.vertexAttribPointer(b,P,I,H,F,Y)}function v(b,P,I,H){_();const F=H.attributes,Y=I.getAttributes(),U=P.defaultAttributeValues;for(const G in Y){const V=Y[G];if(V.location>=0){let Z=F[G];if(Z===void 0&&(G==="instanceMatrix"&&b.instanceMatrix&&(Z=b.instanceMatrix),G==="instanceColor"&&b.instanceColor&&(Z=b.instanceColor)),Z!==void 0){const J=Z.normalized,nt=Z.itemSize,lt=t.get(Z);if(lt===void 0)continue;const ft=lt.buffer,_t=lt.type,xt=lt.bytesPerElement,k=_t===i.INT||_t===i.UNSIGNED_INT||Z.gpuType===uc;if(Z.isInterleavedBufferAttribute){const w=Z.data,W=w.stride,K=Z.offset;if(w.isInstancedInterleavedBuffer){for(let Q=0;Q<V.locationSize;Q++)p(V.location+Q,w.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=w.meshPerAttribute*w.count)}else for(let Q=0;Q<V.locationSize;Q++)m(V.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Q=0;Q<V.locationSize;Q++)y(V.location+Q,nt/V.locationSize,_t,J,W*xt,(K+nt/V.locationSize*Q)*xt,k)}else{if(Z.isInstancedBufferAttribute){for(let w=0;w<V.locationSize;w++)p(V.location+w,Z.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let w=0;w<V.locationSize;w++)m(V.location+w);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let w=0;w<V.locationSize;w++)y(V.location+w,nt/V.locationSize,_t,J,nt*xt,nt/V.locationSize*w*xt,k)}}else if(U!==void 0){const J=U[G];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(V.location,J);break;case 3:i.vertexAttrib3fv(V.location,J);break;case 4:i.vertexAttrib4fv(V.location,J);break;default:i.vertexAttrib1fv(V.location,J)}}}}x()}function R(){A();for(const b in n){const P=n[b];for(const I in P){const H=P[I];for(const F in H)h(H[F].object),delete H[F];delete P[I]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;const P=n[b.id];for(const I in P){const H=P[I];for(const F in H)h(H[F].object),delete H[F];delete P[I]}delete n[b.id]}function T(b){for(const P in n){const I=n[P];if(I[b.id]===void 0)continue;const H=I[b.id];for(const F in H)h(H[F].object),delete H[F];delete I[b.id]}}function A(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function w0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function P0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==wn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){const A=T===or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Fn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==kn&&!A)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:R,maxSamples:E}}function L0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ii,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const x=r?0:n,y=x*4;let v=p.clippingState||null;c.value=v,v=h(g,u,y,f);for(let R=0;R!==y;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=f;y!==_;++y,v+=4)o.copy(d[y]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function D0(i){let t=new WeakMap;function e(o,a){return a===Ma?o.mapping=Es:a===ba&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ma||a===ba)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Pf(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const _s=4,hl=[.125,.215,.35,.446,.526,.582],Ni=20,Go=new qh,ul=new ce;let Vo=null,Wo=0,Xo=0,$o=!1;const Ui=(1+Math.sqrt(5))/2,hs=1/Ui,dl=[new B(-Ui,hs,0),new B(Ui,hs,0),new B(-hs,0,Ui),new B(hs,0,Ui),new B(0,Ui,-hs),new B(0,Ui,hs),new B(-1,1,-1),new B(1,1,-1),new B(-1,1,1),new B(1,1,1)],I0=new B;class fl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=I0}=r;Vo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ml(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vo,Wo,Xo),this._renderer.xr.enabled=$o,t.scissorTest=!1,Ur(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Es||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vo=this._renderer.getRenderTarget(),Wo=this._renderer.getActiveCubeFace(),Xo=this._renderer.getActiveMipmapLevel(),$o=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:or,format:wn,colorSpace:Cs,depthBuffer:!1},s=pl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=pl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=U0(r)),this._blurMaterial=k0(r,t,e)}return s}_compileMaterial(t){const e=new le(this._lodPlanes[0],t);this._renderer.compile(e,Go)}_sceneToCubeUV(t,e,n,s,r){const c=new bn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor(ul),d.toneMapping=ui,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const _=new yc({name:"PMREM.Background",side:hn,depthWrite:!1,depthTest:!1}),m=new le(new gn,_);let p=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,p=!0):(_.color.copy(ul),p=!0);for(let y=0;y<6;y++){const v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const R=this._cubeSize;Ur(s,v*R,y>2?R:0,R,R),d.setRenderTarget(s),p&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Es||t.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ml());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new le(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Ur(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Go)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=dl[(s-r-1)%dl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new le(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ni-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ni;m>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);const p=[];let x=0;for(let T=0;T<Ni;++T){const A=T/_,M=Math.exp(-A*A/2);p.push(M),T===0?x+=M:T<m&&(x+=2*M)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=g,u.mipInt.value=y-n;const v=this._sizeLods[s],R=3*v*(s>y-_s?s-y+_s:0),E=4*(this._cubeSize-v);Ur(e,R,E,3*v,2*v),c.setRenderTarget(e),c.render(d,Go)}}function U0(i){const t=[],e=[],n=[];let s=i;const r=i-_s+1+hl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-_s?c=hl[o-i+_s-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),y=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let E=0;E<f;E++){const T=E%3*2/3-1,A=E>2?0:-1,M=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];x.set(M,_*g*E),y.set(u,m*g*E);const b=[E,E,E,E,E,E];v.set(b,p*g*E)}const R=new vn;R.setAttribute("position",new un(x,_)),R.setAttribute("uv",new un(y,m)),R.setAttribute("faceIndex",new un(v,p)),t.push(R),s>_s&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function pl(i,t,e){const n=new Hi(i,t,e);return n.texture.mapping=uo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ur(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function k0(i,t,e){const n=new Float32Array(Ni),s=new B(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function ml(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function gl(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Tc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Tc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function N0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ma||c===ba,h=c===Es||c===Ts;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new fl(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new fl(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function F0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function O0(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],i.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let y=0,v=x.length;y<v;y+=3){const R=x[y+0],E=x[y+1],T=x[y+2];u.push(R,E,E,T,T,R)}}else if(g!==void 0){const x=g.array;_=g.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const R=y+0,E=y+1,T=y+2;u.push(R,E,E,T,T,R)}}else return;const m=new(Nh(u)?Hh:Bh)(u,1);m.version=_;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function z0(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,u*o,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*_[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function B0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function H0(i,t,e){const n=new WeakMap,s=new Se;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let M=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),_===!0&&(y=3);let v=a.attributes.position.count*y,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const E=new Float32Array(v*R*4*d),T=new Fh(E,v,R,d);T.type=kn,T.needsUpdate=!0;const A=y*4;for(let b=0;b<d;b++){const P=m[b],I=p[b],H=x[b],F=v*R*4*b;for(let Y=0;Y<P.count;Y++){const U=Y*A;f===!0&&(s.fromBufferAttribute(P,Y),E[F+U+0]=s.x,E[F+U+1]=s.y,E[F+U+2]=s.z,E[F+U+3]=0),g===!0&&(s.fromBufferAttribute(I,Y),E[F+U+4]=s.x,E[F+U+5]=s.y,E[F+U+6]=s.z,E[F+U+7]=0),_===!0&&(s.fromBufferAttribute(H,Y),E[F+U+8]=s.x,E[F+U+9]=s.y,E[F+U+10]=s.z,E[F+U+11]=H.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new de(v,R)},n.set(a,u),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function G0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Kh=new Qe,_l=new Xh(1,1),Jh=new Fh,Qh=new df,tu=new Wh,xl=[],vl=[],yl=new Float32Array(16),Ml=new Float32Array(9),bl=new Float32Array(4);function Ps(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=xl[s];if(r===void 0&&(r=new Float32Array(s),xl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fo(i,t){let e=vl[t];e===void 0&&(e=new Int32Array(t),vl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function V0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function W0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function X0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function $0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function Y0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;bl.set(n),i.uniformMatrix2fv(this.addr,!1,bl),Le(e,n)}}function q0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;Ml.set(n),i.uniformMatrix3fv(this.addr,!1,Ml),Le(e,n)}}function j0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;yl.set(n),i.uniformMatrix4fv(this.addr,!1,yl),Le(e,n)}}function Z0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function K0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function J0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function Q0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function sg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(_l.compareFunction=kh,r=_l):r=Kh,e.setTexture2D(t||r,s)}function rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Qh,s)}function og(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||tu,s)}function ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Jh,s)}function cg(i){switch(i){case 5126:return V0;case 35664:return W0;case 35665:return X0;case 35666:return $0;case 35674:return Y0;case 35675:return q0;case 35676:return j0;case 5124:case 35670:return Z0;case 35667:case 35671:return K0;case 35668:case 35672:return J0;case 35669:case 35673:return Q0;case 5125:return tg;case 36294:return eg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return og;case 36289:case 36303:case 36311:case 36292:return ag}}function lg(i,t){i.uniform1fv(this.addr,t)}function hg(i,t){const e=Ps(t,this.size,2);i.uniform2fv(this.addr,e)}function ug(i,t){const e=Ps(t,this.size,3);i.uniform3fv(this.addr,e)}function dg(i,t){const e=Ps(t,this.size,4);i.uniform4fv(this.addr,e)}function fg(i,t){const e=Ps(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function pg(i,t){const e=Ps(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function mg(i,t){const e=Ps(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function gg(i,t){i.uniform1iv(this.addr,t)}function _g(i,t){i.uniform2iv(this.addr,t)}function xg(i,t){i.uniform3iv(this.addr,t)}function vg(i,t){i.uniform4iv(this.addr,t)}function yg(i,t){i.uniform1uiv(this.addr,t)}function Mg(i,t){i.uniform2uiv(this.addr,t)}function bg(i,t){i.uniform3uiv(this.addr,t)}function Sg(i,t){i.uniform4uiv(this.addr,t)}function Eg(i,t,e){const n=this.cache,s=t.length,r=fo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Kh,r[o])}function Tg(i,t,e){const n=this.cache,s=t.length,r=fo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Qh,r[o])}function Cg(i,t,e){const n=this.cache,s=t.length,r=fo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||tu,r[o])}function Rg(i,t,e){const n=this.cache,s=t.length,r=fo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Jh,r[o])}function Ag(i){switch(i){case 5126:return lg;case 35664:return hg;case 35665:return ug;case 35666:return dg;case 35674:return fg;case 35675:return pg;case 35676:return mg;case 5124:case 35670:return gg;case 35667:case 35671:return _g;case 35668:case 35672:return xg;case 35669:case 35673:return vg;case 5125:return yg;case 36294:return Mg;case 36295:return bg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Eg;case 35679:case 36299:case 36307:return Tg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}class wg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cg(e.type)}}class Pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ag(e.type)}}class Lg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Yo=/(\w+)(\])?(\[|\.)?/g;function Sl(i,t){i.seq.push(t),i.map[t.id]=t}function Dg(i,t,e){const n=i.name,s=n.length;for(Yo.lastIndex=0;;){const r=Yo.exec(n),o=Yo.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Sl(e,l===void 0?new wg(a,i,t):new Pg(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Lg(a),Sl(e,d)),e=d}}}class Yr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Dg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function El(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ig=37297;let Ug=0;function kg(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Tl=new ee;function Ng(i){me._getMatrix(Tl,me.workingColorSpace,i);const t=`mat3( ${Tl.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(i)){case io:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Cl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+kg(i.getShaderSource(t),a)}else return r}function Fg(i,t){const e=Ng(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Og(i,t){let e;switch(t){case Td:e="Linear";break;case Cd:e="Reinhard";break;case Rd:e="Cineon";break;case Th:e="ACESFilmic";break;case wd:e="AgX";break;case Pd:e="Neutral";break;case Ad:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const kr=new B;function zg(){me.getLuminanceCoefficients(kr);const i=kr.x.toFixed(4),t=kr.y.toFixed(4),e=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function Hg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ws(i){return i!==""}function Rl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Al(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(i){return i.replace(Vg,Xg)}const Wg=new Map;function Xg(i,t){let e=se[t];if(e===void 0){const n=Wg.get(t);if(n!==void 0)e=se[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tc(e)}const $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(i){return i.replace($g,Yg)}function Yg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function qg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function jg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Es:case Ts:t="ENVMAP_TYPE_CUBE";break;case uo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ts&&(t="ENVMAP_MODE_REFRACTION"),t}function Kg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Eh:t="ENVMAP_BLENDING_MULTIPLY";break;case Sd:t="ENVMAP_BLENDING_MIX";break;case Ed:t="ENVMAP_BLENDING_ADD";break}return t}function Jg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Qg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=qg(e),l=jg(e),h=Zg(e),d=Kg(e),u=Jg(e),f=Bg(e),g=Hg(r),_=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Ws).join(`
`),p.length>0&&(p+=`
`)):(m=[Pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),p=[Pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?se.tonemapping_pars_fragment:"",e.toneMapping!==ui?Og("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Fg("linearToOutputTexel",e.outputColorSpace),zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),o=tc(o),o=Rl(o,e),o=Al(o,e),a=tc(a),a=Rl(a,e),a=Al(a,e),o=wl(o),a=wl(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+o,v=x+p+a,R=El(s,s.VERTEX_SHADER,y),E=El(s,s.FRAGMENT_SHADER,v);s.attachShader(_,R),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(P){if(i.debug.checkShaderErrors){const I=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(R)||"",F=s.getShaderInfoLog(E)||"",Y=I.trim(),U=H.trim(),G=F.trim();let V=!0,Z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,R,E);else{const J=Cl(s,R,"vertex"),nt=Cl(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Y+`
`+J+`
`+nt)}else Y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",Y):(U===""||G==="")&&(Z=!1);Z&&(P.diagnostics={runnable:V,programLog:Y,vertexShader:{log:U,prefix:m},fragmentShader:{log:G,prefix:p}})}s.deleteShader(R),s.deleteShader(E),A=new Yr(s,_),M=Gg(s,_)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,Ig)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=E,this}let t_=0;class e_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new n_(t),e.set(t,n)),n}}class n_{constructor(t){this.id=t_++,this.code=t,this.usedTimes=0}}function i_(i,t,e,n,s,r,o){const a=new Oh,c=new e_,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,b,P,I,H){const F=I.fog,Y=H.geometry,U=M.isMeshStandardMaterial?I.environment:null,G=(M.isMeshStandardMaterial?e:t).get(M.envMap||U),V=G&&G.mapping===uo?G.image.height:null,Z=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const J=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,nt=J!==void 0?J.length:0;let lt=0;Y.morphAttributes.position!==void 0&&(lt=1),Y.morphAttributes.normal!==void 0&&(lt=2),Y.morphAttributes.color!==void 0&&(lt=3);let ft,_t,xt,k;if(Z){const te=Ln[Z];ft=te.vertexShader,_t=te.fragmentShader}else ft=M.vertexShader,_t=M.fragmentShader,c.update(M),xt=c.getVertexShaderID(M),k=c.getFragmentShaderID(M);const w=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),K=H.isInstancedMesh===!0,Q=H.isBatchedMesh===!0,st=!!M.map,Mt=!!M.matcap,D=!!G,vt=!!M.aoMap,dt=!!M.lightMap,ct=!!M.bumpMap,it=!!M.normalMap,It=!!M.displacementMap,gt=!!M.emissiveMap,Gt=!!M.metalnessMap,re=!!M.roughnessMap,oe=M.anisotropy>0,L=M.clearcoat>0,S=M.dispersion>0,$=M.iridescence>0,tt=M.sheen>0,rt=M.transmission>0,N=oe&&!!M.anisotropyMap,at=L&&!!M.clearcoatMap,et=L&&!!M.clearcoatNormalMap,ut=L&&!!M.clearcoatRoughnessMap,Rt=$&&!!M.iridescenceMap,pt=$&&!!M.iridescenceThicknessMap,Tt=tt&&!!M.sheenColorMap,Wt=tt&&!!M.sheenRoughnessMap,Ht=!!M.specularMap,At=!!M.specularColorMap,Zt=!!M.specularIntensityMap,O=rt&&!!M.transmissionMap,yt=rt&&!!M.thicknessMap,Et=!!M.gradientMap,Nt=!!M.alphaMap,mt=M.alphaTest>0,ot=!!M.alphaHash,zt=!!M.extensions;let Yt=ui;M.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const ge={shaderID:Z,shaderType:M.type,shaderName:M.name,vertexShader:ft,fragmentShader:_t,defines:M.defines,customVertexShaderID:xt,customFragmentShaderID:k,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Q,batchingColor:Q&&H._colorsTexture!==null,instancing:K,instancingColor:K&&H.instanceColor!==null,instancingMorph:K&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:w===null?i.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Cs,alphaToCoverage:!!M.alphaToCoverage,map:st,matcap:Mt,envMap:D,envMapMode:D&&G.mapping,envMapCubeUVHeight:V,aoMap:vt,lightMap:dt,bumpMap:ct,normalMap:it,displacementMap:u&&It,emissiveMap:gt,normalMapObjectSpace:it&&M.normalMapType===Ud,normalMapTangentSpace:it&&M.normalMapType===Uh,metalnessMap:Gt,roughnessMap:re,anisotropy:oe,anisotropyMap:N,clearcoat:L,clearcoatMap:at,clearcoatNormalMap:et,clearcoatRoughnessMap:ut,dispersion:S,iridescence:$,iridescenceMap:Rt,iridescenceThicknessMap:pt,sheen:tt,sheenColorMap:Tt,sheenRoughnessMap:Wt,specularMap:Ht,specularColorMap:At,specularIntensityMap:Zt,transmission:rt,transmissionMap:O,thicknessMap:yt,gradientMap:Et,opaque:M.transparent===!1&&M.blending===xs&&M.alphaToCoverage===!1,alphaMap:Nt,alphaTest:mt,alphaHash:ot,combine:M.combine,mapUv:st&&_(M.map.channel),aoMapUv:vt&&_(M.aoMap.channel),lightMapUv:dt&&_(M.lightMap.channel),bumpMapUv:ct&&_(M.bumpMap.channel),normalMapUv:it&&_(M.normalMap.channel),displacementMapUv:It&&_(M.displacementMap.channel),emissiveMapUv:gt&&_(M.emissiveMap.channel),metalnessMapUv:Gt&&_(M.metalnessMap.channel),roughnessMapUv:re&&_(M.roughnessMap.channel),anisotropyMapUv:N&&_(M.anisotropyMap.channel),clearcoatMapUv:at&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:et&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&_(M.sheenRoughnessMap.channel),specularMapUv:Ht&&_(M.specularMap.channel),specularColorMapUv:At&&_(M.specularColorMap.channel),specularIntensityMapUv:Zt&&_(M.specularIntensityMap.channel),transmissionMapUv:O&&_(M.transmissionMap.channel),thicknessMapUv:yt&&_(M.thicknessMap.channel),alphaMapUv:Nt&&_(M.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(it||oe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(st||Nt),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:W,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:lt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:st&&M.map.isVideoTexture===!0&&me.getTransfer(M.map.colorSpace)===_e,decodeVideoTextureEmissive:gt&&M.emissiveMap.isVideoTexture===!0&&me.getTransfer(M.emissiveMap.colorSpace)===_e,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Dn,flipSided:M.side===hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ge.vertexUv1s=l.has(1),ge.vertexUv2s=l.has(2),ge.vertexUv3s=l.has(3),l.clear(),ge}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)b.push(P),b.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(x(b,M),y(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function x(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function y(M,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const b=g[M.type];let P;if(b){const I=Ln[b];P=Cf.clone(I.uniforms)}else P=M.uniforms;return P}function R(M,b){let P;for(let I=0,H=h.length;I<H;I++){const F=h[I];if(F.cacheKey===b){P=F,++P.usedTimes;break}}return P===void 0&&(P=new Qg(i,b,M,r),h.push(P)),P}function E(M){if(--M.usedTimes===0){const b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function T(M){c.remove(M)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:h,dispose:A}}function s_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function r_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ll(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,g,_,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,g,_,m){const p=o(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||r_),n.length>1&&n.sort(u||Ll),s.length>1&&s.sort(u||Ll)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function o_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Dl,i.set(n,[o])):s>=r.length?(o=new Dl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function a_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new ce};break;case"SpotLight":e={position:new B,direction:new B,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function c_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let l_=0;function h_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function u_(i){const t=new a_,e=c_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new B);const s=new B,r=new ve,o=new ve;function a(l){let h=0,d=0,u=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,y=0,v=0,R=0,E=0,T=0;l.sort(h_);for(let M=0,b=l.length;M<b;M++){const P=l[M],I=P.color,H=P.intensity,F=P.distance,Y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=I.r*H,d+=I.g*H,u+=I.b*H;else if(P.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(P.sh.coefficients[U],H);T++}else if(P.isDirectionalLight){const U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=P.shadow.matrix,x++}n.directional[f]=U,f++}else if(P.isSpotLight){const U=t.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(I).multiplyScalar(H),U.distance=F,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,n.spot[_]=U;const G=P.shadow;if(P.map&&(n.spotLightMap[R]=P.map,R++,G.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[_]=G.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=Y,v++}_++}else if(P.isRectAreaLight){const U=t.get(P);U.color.copy(I).multiplyScalar(H),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=U,m++}else if(P.isPointLight){const U=t.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const G=P.shadow,V=e.get(P);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=Y,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=U,g++}else if(P.isHemisphereLight){const U=t.get(P);U.skyColor.copy(P.color).multiplyScalar(H),U.groundColor.copy(P.groundColor).multiplyScalar(H),n.hemi[p]=U,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==R||A.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+R-E,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=T,A.directionalLength=f,A.pointLength=g,A.spotLength=_,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=R,A.numLightProbes=T,n.version=l_++)}function c(l,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const y=l[p];if(y.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),d++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),u++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function Il(i){const t=new u_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function d_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Il(i),t.set(s,[a])):r>=o.length?(a=new Il(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const f_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,p_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function m_(i,t,e){let n=new Mc;const s=new de,r=new de,o=new Se,a=new Of({depthPacking:Id}),c=new zf,l={},h=e.maxTextureSize,d={[fi]:hn,[hn]:fi,[Dn]:Dn},u=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:f_,fragmentShader:p_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new vn;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new le(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let p=this.type;this.render=function(E,T,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const M=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),I=i.state;I.setBlending(hi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const H=p!==$n&&this.type===$n,F=p===$n&&this.type!==$n;for(let Y=0,U=E.length;Y<U;Y++){const G=E[Y],V=G.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const Z=V.getFrameExtents();if(s.multiply(Z),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Z.x),s.x=r.x*Z.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Z.y),s.y=r.y*Z.y,V.mapSize.y=r.y)),V.map===null||H===!0||F===!0){const nt=this.type!==$n?{minFilter:_n,magFilter:_n}:{};V.map!==null&&V.map.dispose(),V.map=new Hi(s.x,s.y,nt),V.map.texture.name=G.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const J=V.getViewportCount();for(let nt=0;nt<J;nt++){const lt=V.getViewport(nt);o.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),I.viewport(o),V.updateMatrices(G,nt),n=V.getFrustum(),v(T,A,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===$n&&x(V,A),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,b,P)};function x(E,T){const A=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Hi(s.x,s.y)),u.uniforms.shadow_pass.value=E.map.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(T,null,A,u,_,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(T,null,A,f,_,null)}function y(E,T,A,M){let b=null;const P=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=A.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){const I=b.uuid,H=T.uuid;let F=l[I];F===void 0&&(F={},l[I]=F);let Y=F[H];Y===void 0&&(Y=b.clone(),F[H]=Y,T.addEventListener("dispose",R)),b=Y}if(b.visible=T.visible,b.wireframe=T.wireframe,M===$n?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:d[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const I=i.properties.get(b);I.light=A}return b}function v(E,T,A,M,b){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===$n)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);const H=t.update(E),F=E.material;if(Array.isArray(F)){const Y=H.groups;for(let U=0,G=Y.length;U<G;U++){const V=Y[U],Z=F[V.materialIndex];if(Z&&Z.visible){const J=y(E,Z,M,b);E.onBeforeShadow(i,E,T,A,H,J,V),i.renderBufferDirect(A,null,H,J,E,V),E.onAfterShadow(i,E,T,A,H,J,V)}}}else if(F.visible){const Y=y(E,F,M,b);E.onBeforeShadow(i,E,T,A,H,Y,null),i.renderBufferDirect(A,null,H,Y,E,null),E.onAfterShadow(i,E,T,A,H,Y,null)}}const I=E.children;for(let H=0,F=I.length;H<F;H++)v(I[H],T,A,M,b)}function R(E){E.target.removeEventListener("dispose",R);for(const A in l){const M=l[A],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const g_={[pa]:ma,[ga]:va,[_a]:ya,[Ss]:xa,[ma]:pa,[va]:ga,[ya]:_a,[xa]:Ss};function __(i,t){function e(){let O=!1;const yt=new Se;let Et=null;const Nt=new Se(0,0,0,0);return{setMask:function(mt){Et!==mt&&!O&&(i.colorMask(mt,mt,mt,mt),Et=mt)},setLocked:function(mt){O=mt},setClear:function(mt,ot,zt,Yt,ge){ge===!0&&(mt*=Yt,ot*=Yt,zt*=Yt),yt.set(mt,ot,zt,Yt),Nt.equals(yt)===!1&&(i.clearColor(mt,ot,zt,Yt),Nt.copy(yt))},reset:function(){O=!1,Et=null,Nt.set(-1,0,0,0)}}}function n(){let O=!1,yt=!1,Et=null,Nt=null,mt=null;return{setReversed:function(ot){if(yt!==ot){const zt=t.get("EXT_clip_control");ot?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),yt=ot;const Yt=mt;mt=null,this.setClear(Yt)}},getReversed:function(){return yt},setTest:function(ot){ot?w(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(ot){Et!==ot&&!O&&(i.depthMask(ot),Et=ot)},setFunc:function(ot){if(yt&&(ot=g_[ot]),Nt!==ot){switch(ot){case pa:i.depthFunc(i.NEVER);break;case ma:i.depthFunc(i.ALWAYS);break;case ga:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case _a:i.depthFunc(i.EQUAL);break;case xa:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case ya:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Nt=ot}},setLocked:function(ot){O=ot},setClear:function(ot){mt!==ot&&(yt&&(ot=1-ot),i.clearDepth(ot),mt=ot)},reset:function(){O=!1,Et=null,Nt=null,mt=null,yt=!1}}}function s(){let O=!1,yt=null,Et=null,Nt=null,mt=null,ot=null,zt=null,Yt=null,ge=null;return{setTest:function(te){O||(te?w(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(te){yt!==te&&!O&&(i.stencilMask(te),yt=te)},setFunc:function(te,Be,Ne){(Et!==te||Nt!==Be||mt!==Ne)&&(i.stencilFunc(te,Be,Ne),Et=te,Nt=Be,mt=Ne)},setOp:function(te,Be,Ne){(ot!==te||zt!==Be||Yt!==Ne)&&(i.stencilOp(te,Be,Ne),ot=te,zt=Be,Yt=Ne)},setLocked:function(te){O=te},setClear:function(te){ge!==te&&(i.clearStencil(te),ge=te)},reset:function(){O=!1,yt=null,Et=null,Nt=null,mt=null,ot=null,zt=null,Yt=null,ge=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,y=null,v=null,R=null,E=null,T=new ce(0,0,0),A=0,M=!1,b=null,P=null,I=null,H=null,F=null;const Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,G=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=G>=2);let Z=null,J={};const nt=i.getParameter(i.SCISSOR_BOX),lt=i.getParameter(i.VIEWPORT),ft=new Se().fromArray(nt),_t=new Se().fromArray(lt);function xt(O,yt,Et,Nt){const mt=new Uint8Array(4),ot=i.createTexture();i.bindTexture(O,ot),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<Et;zt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Nt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(yt+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return ot}const k={};k[i.TEXTURE_2D]=xt(i.TEXTURE_2D,i.TEXTURE_2D,1),k[i.TEXTURE_CUBE_MAP]=xt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[i.TEXTURE_2D_ARRAY]=xt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),k[i.TEXTURE_3D]=xt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),w(i.DEPTH_TEST),o.setFunc(Ss),ct(!1),it(Ic),w(i.CULL_FACE),vt(hi);function w(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function W(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function K(O,yt){return d[O]!==yt?(i.bindFramebuffer(O,yt),d[O]=yt,O===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=yt),O===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function Q(O,yt){let Et=f,Nt=!1;if(O){Et=u.get(yt),Et===void 0&&(Et=[],u.set(yt,Et));const mt=O.textures;if(Et.length!==mt.length||Et[0]!==i.COLOR_ATTACHMENT0){for(let ot=0,zt=mt.length;ot<zt;ot++)Et[ot]=i.COLOR_ATTACHMENT0+ot;Et.length=mt.length,Nt=!0}}else Et[0]!==i.BACK&&(Et[0]=i.BACK,Nt=!0);Nt&&i.drawBuffers(Et)}function st(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const Mt={[ki]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ad]:i.FUNC_REVERSE_SUBTRACT};Mt[cd]=i.MIN,Mt[ld]=i.MAX;const D={[hd]:i.ZERO,[ud]:i.ONE,[dd]:i.SRC_COLOR,[da]:i.SRC_ALPHA,[xd]:i.SRC_ALPHA_SATURATE,[gd]:i.DST_COLOR,[pd]:i.DST_ALPHA,[fd]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[_d]:i.ONE_MINUS_DST_COLOR,[md]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[bd]:i.ONE_MINUS_CONSTANT_ALPHA};function vt(O,yt,Et,Nt,mt,ot,zt,Yt,ge,te){if(O===hi){_===!0&&(W(i.BLEND),_=!1);return}if(_===!1&&(w(i.BLEND),_=!0),O!==rd){if(O!==m||te!==M){if((p!==ki||v!==ki)&&(i.blendEquation(i.FUNC_ADD),p=ki,v=ki),te)switch(O){case xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFunc(i.ONE,i.ONE);break;case kc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,y=null,R=null,E=null,T.set(0,0,0),A=0,m=O,M=te}return}mt=mt||yt,ot=ot||Et,zt=zt||Nt,(yt!==p||mt!==v)&&(i.blendEquationSeparate(Mt[yt],Mt[mt]),p=yt,v=mt),(Et!==x||Nt!==y||ot!==R||zt!==E)&&(i.blendFuncSeparate(D[Et],D[Nt],D[ot],D[zt]),x=Et,y=Nt,R=ot,E=zt),(Yt.equals(T)===!1||ge!==A)&&(i.blendColor(Yt.r,Yt.g,Yt.b,ge),T.copy(Yt),A=ge),m=O,M=!1}function dt(O,yt){O.side===Dn?W(i.CULL_FACE):w(i.CULL_FACE);let Et=O.side===hn;yt&&(Et=!Et),ct(Et),O.blending===xs&&O.transparent===!1?vt(hi):vt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Nt=O.stencilWrite;a.setTest(Nt),Nt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),gt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?w(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function ct(O){b!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),b=O)}function it(O){O!==id?(w(i.CULL_FACE),O!==P&&(O===Ic?i.cullFace(i.BACK):O===sd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),P=O}function It(O){O!==I&&(U&&i.lineWidth(O),I=O)}function gt(O,yt,Et){O?(w(i.POLYGON_OFFSET_FILL),(H!==yt||F!==Et)&&(i.polygonOffset(yt,Et),H=yt,F=Et)):W(i.POLYGON_OFFSET_FILL)}function Gt(O){O?w(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function re(O){O===void 0&&(O=i.TEXTURE0+Y-1),Z!==O&&(i.activeTexture(O),Z=O)}function oe(O,yt,Et){Et===void 0&&(Z===null?Et=i.TEXTURE0+Y-1:Et=Z);let Nt=J[Et];Nt===void 0&&(Nt={type:void 0,texture:void 0},J[Et]=Nt),(Nt.type!==O||Nt.texture!==yt)&&(Z!==Et&&(i.activeTexture(Et),Z=Et),i.bindTexture(O,yt||k[O]),Nt.type=O,Nt.texture=yt)}function L(){const O=J[Z];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function tt(){try{i.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function rt(){try{i.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function N(){try{i.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{i.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{i.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{i.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(O){ft.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ft.copy(O))}function Wt(O){_t.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),_t.copy(O))}function Ht(O,yt){let Et=l.get(yt);Et===void 0&&(Et=new WeakMap,l.set(yt,Et));let Nt=Et.get(O);Nt===void 0&&(Nt=i.getUniformBlockIndex(yt,O.name),Et.set(O,Nt))}function At(O,yt){const Nt=l.get(yt).get(O);c.get(yt)!==Nt&&(i.uniformBlockBinding(yt,Nt,O.__bindingPointIndex),c.set(yt,Nt))}function Zt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Z=null,J={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,y=null,v=null,R=null,E=null,T=new ce(0,0,0),A=0,M=!1,b=null,P=null,I=null,H=null,F=null,ft.set(0,0,i.canvas.width,i.canvas.height),_t.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:w,disable:W,bindFramebuffer:K,drawBuffers:Q,useProgram:st,setBlending:vt,setMaterial:dt,setFlipSided:ct,setCullFace:it,setLineWidth:It,setPolygonOffset:gt,setScissorTest:Gt,activeTexture:re,bindTexture:oe,unbindTexture:L,compressedTexImage2D:S,compressedTexImage3D:$,texImage2D:Rt,texImage3D:pt,updateUBOMapping:Ht,uniformBlockBinding:At,texStorage2D:et,texStorage3D:ut,texSubImage2D:tt,texSubImage3D:rt,compressedTexSubImage2D:N,compressedTexSubImage3D:at,scissor:Tt,viewport:Wt,reset:Zt}}function x_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,S){return f?new OffscreenCanvas(L,S):ro("canvas")}function _(L,S,$){let tt=1;const rt=oe(L);if((rt.width>$||rt.height>$)&&(tt=$/Math.max(rt.width,rt.height)),tt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const N=Math.floor(tt*rt.width),at=Math.floor(tt*rt.height);d===void 0&&(d=g(N,at));const et=S?g(N,at):d;return et.width=N,et.height=at,et.getContext("2d").drawImage(L,0,0,N,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+N+"x"+at+")."),et}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,S,$,tt,rt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let N=S;if(S===i.RED&&($===i.FLOAT&&(N=i.R32F),$===i.HALF_FLOAT&&(N=i.R16F),$===i.UNSIGNED_BYTE&&(N=i.R8)),S===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(N=i.R8UI),$===i.UNSIGNED_SHORT&&(N=i.R16UI),$===i.UNSIGNED_INT&&(N=i.R32UI),$===i.BYTE&&(N=i.R8I),$===i.SHORT&&(N=i.R16I),$===i.INT&&(N=i.R32I)),S===i.RG&&($===i.FLOAT&&(N=i.RG32F),$===i.HALF_FLOAT&&(N=i.RG16F),$===i.UNSIGNED_BYTE&&(N=i.RG8)),S===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(N=i.RG8UI),$===i.UNSIGNED_SHORT&&(N=i.RG16UI),$===i.UNSIGNED_INT&&(N=i.RG32UI),$===i.BYTE&&(N=i.RG8I),$===i.SHORT&&(N=i.RG16I),$===i.INT&&(N=i.RG32I)),S===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(N=i.RGB8UI),$===i.UNSIGNED_SHORT&&(N=i.RGB16UI),$===i.UNSIGNED_INT&&(N=i.RGB32UI),$===i.BYTE&&(N=i.RGB8I),$===i.SHORT&&(N=i.RGB16I),$===i.INT&&(N=i.RGB32I)),S===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),$===i.UNSIGNED_INT&&(N=i.RGBA32UI),$===i.BYTE&&(N=i.RGBA8I),$===i.SHORT&&(N=i.RGBA16I),$===i.INT&&(N=i.RGBA32I)),S===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),S===i.RGBA){const at=rt?io:me.getTransfer(tt);$===i.FLOAT&&(N=i.RGBA32F),$===i.HALF_FLOAT&&(N=i.RGBA16F),$===i.UNSIGNED_BYTE&&(N=at===_e?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&t.get("EXT_color_buffer_float"),N}function v(L,S){let $;return L?S===null||S===Bi||S===Qs?$=i.DEPTH24_STENCIL8:S===kn?$=i.DEPTH32F_STENCIL8:S===Js&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Bi||S===Qs?$=i.DEPTH_COMPONENT24:S===kn?$=i.DEPTH_COMPONENT32F:S===Js&&($=i.DEPTH_COMPONENT16),$}function R(L,S){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==_n&&L.minFilter!==Un?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function E(L){const S=L.target;S.removeEventListener("dispose",E),A(S),S.isVideoTexture&&h.delete(S)}function T(L){const S=L.target;S.removeEventListener("dispose",T),b(S)}function A(L){const S=n.get(L);if(S.__webglInit===void 0)return;const $=L.source,tt=u.get($);if(tt){const rt=tt[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&M(L),Object.keys(tt).length===0&&u.delete($)}n.remove(L)}function M(L){const S=n.get(L);i.deleteTexture(S.__webglTexture);const $=L.source,tt=u.get($);delete tt[S.__cacheKey],o.memory.textures--}function b(L){const S=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let rt=0;rt<S.__webglFramebuffer[tt].length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[tt][rt]);else i.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[tt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const $=L.textures;for(let tt=0,rt=$.length;tt<rt;tt++){const N=n.get($[tt]);N.__webglTexture&&(i.deleteTexture(N.__webglTexture),o.memory.textures--),n.remove($[tt])}n.remove(L)}let P=0;function I(){P=0}function H(){const L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function F(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function Y(L,S){const $=n.get(L);if(L.isVideoTexture&&Gt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){const tt=L.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{k($,L,S);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+S)}function U(L,S){const $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){k($,L,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+S)}function G(L,S){const $=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){k($,L,S);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+S)}function V(L,S){const $=n.get(L);if(L.version>0&&$.__version!==L.version){w($,L,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+S)}const Z={[Sa]:i.REPEAT,[Fi]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},J={[_n]:i.NEAREST,[Ld]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[xo]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},nt={[kd]:i.NEVER,[Hd]:i.ALWAYS,[Nd]:i.LESS,[kh]:i.LEQUAL,[Fd]:i.EQUAL,[Bd]:i.GEQUAL,[Od]:i.GREATER,[zd]:i.NOTEQUAL};function lt(L,S){if(S.type===kn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Un||S.magFilter===xo||S.magFilter===pr||S.magFilter===Oi||S.minFilter===Un||S.minFilter===xo||S.minFilter===pr||S.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,Z[S.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,Z[S.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,Z[S.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,J[S.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,J[S.minFilter]),S.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,nt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===_n||S.minFilter!==pr&&S.minFilter!==Oi||S.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ft(L,S){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",E));const tt=S.source;let rt=u.get(tt);rt===void 0&&(rt={},u.set(tt,rt));const N=F(S);if(N!==L.__cacheKey){rt[N]===void 0&&(rt[N]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),rt[N].usedTimes++;const at=rt[L.__cacheKey];at!==void 0&&(rt[L.__cacheKey].usedTimes--,at.usedTimes===0&&M(S)),L.__cacheKey=N,L.__webglTexture=rt[N].texture}return $}function _t(L,S,$){return Math.floor(Math.floor(L/$)/S)}function xt(L,S,$,tt){const N=L.updateRanges;if(N.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,$,tt,S.data);else{N.sort((pt,Tt)=>pt.start-Tt.start);let at=0;for(let pt=1;pt<N.length;pt++){const Tt=N[at],Wt=N[pt],Ht=Tt.start+Tt.count,At=_t(Wt.start,S.width,4),Zt=_t(Tt.start,S.width,4);Wt.start<=Ht+1&&At===Zt&&_t(Wt.start+Wt.count-1,S.width,4)===At?Tt.count=Math.max(Tt.count,Wt.start+Wt.count-Tt.start):(++at,N[at]=Wt)}N.length=at+1;const et=i.getParameter(i.UNPACK_ROW_LENGTH),ut=i.getParameter(i.UNPACK_SKIP_PIXELS),Rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let pt=0,Tt=N.length;pt<Tt;pt++){const Wt=N[pt],Ht=Math.floor(Wt.start/4),At=Math.ceil(Wt.count/4),Zt=Ht%S.width,O=Math.floor(Ht/S.width),yt=At,Et=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Zt),i.pixelStorei(i.UNPACK_SKIP_ROWS,O),e.texSubImage2D(i.TEXTURE_2D,0,Zt,O,yt,Et,$,tt,S.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,et),i.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),i.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function k(L,S,$){let tt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=i.TEXTURE_3D);const rt=ft(L,S),N=S.source;e.bindTexture(tt,L.__webglTexture,i.TEXTURE0+$);const at=n.get(N);if(N.version!==at.__version||rt===!0){e.activeTexture(i.TEXTURE0+$);const et=me.getPrimaries(me.workingColorSpace),ut=S.colorSpace===ai?null:me.getPrimaries(S.colorSpace),Rt=S.colorSpace===ai||et===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let pt=_(S.image,!1,s.maxTextureSize);pt=re(S,pt);const Tt=r.convert(S.format,S.colorSpace),Wt=r.convert(S.type);let Ht=y(S.internalFormat,Tt,Wt,S.colorSpace,S.isVideoTexture);lt(tt,S);let At;const Zt=S.mipmaps,O=S.isVideoTexture!==!0,yt=at.__version===void 0||rt===!0,Et=N.dataReady,Nt=R(S,pt);if(S.isDepthTexture)Ht=v(S.format===er,S.type),yt&&(O?e.texStorage2D(i.TEXTURE_2D,1,Ht,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Ht,pt.width,pt.height,0,Tt,Wt,null));else if(S.isDataTexture)if(Zt.length>0){O&&yt&&e.texStorage2D(i.TEXTURE_2D,Nt,Ht,Zt[0].width,Zt[0].height);for(let mt=0,ot=Zt.length;mt<ot;mt++)At=Zt[mt],O?Et&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,At.width,At.height,Tt,Wt,At.data):e.texImage2D(i.TEXTURE_2D,mt,Ht,At.width,At.height,0,Tt,Wt,At.data);S.generateMipmaps=!1}else O?(yt&&e.texStorage2D(i.TEXTURE_2D,Nt,Ht,pt.width,pt.height),Et&&xt(S,pt,Tt,Wt)):e.texImage2D(i.TEXTURE_2D,0,Ht,pt.width,pt.height,0,Tt,Wt,pt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){O&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Ht,Zt[0].width,Zt[0].height,pt.depth);for(let mt=0,ot=Zt.length;mt<ot;mt++)if(At=Zt[mt],S.format!==wn)if(Tt!==null)if(O){if(Et)if(S.layerUpdates.size>0){const zt=ll(At.width,At.height,S.format,S.type);for(const Yt of S.layerUpdates){const ge=At.data.subarray(Yt*zt/At.data.BYTES_PER_ELEMENT,(Yt+1)*zt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Yt,At.width,At.height,1,Tt,ge)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,At.width,At.height,pt.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,Ht,At.width,At.height,pt.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?Et&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,At.width,At.height,pt.depth,Tt,Wt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,Ht,At.width,At.height,pt.depth,0,Tt,Wt,At.data)}else{O&&yt&&e.texStorage2D(i.TEXTURE_2D,Nt,Ht,Zt[0].width,Zt[0].height);for(let mt=0,ot=Zt.length;mt<ot;mt++)At=Zt[mt],S.format!==wn?Tt!==null?O?Et&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,Ht,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?Et&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,At.width,At.height,Tt,Wt,At.data):e.texImage2D(i.TEXTURE_2D,mt,Ht,At.width,At.height,0,Tt,Wt,At.data)}else if(S.isDataArrayTexture)if(O){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,Ht,pt.width,pt.height,pt.depth),Et)if(S.layerUpdates.size>0){const mt=ll(pt.width,pt.height,S.format,S.type);for(const ot of S.layerUpdates){const zt=pt.data.subarray(ot*mt/pt.data.BYTES_PER_ELEMENT,(ot+1)*mt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,pt.width,pt.height,1,Tt,Wt,zt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Tt,Wt,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,pt.width,pt.height,pt.depth,0,Tt,Wt,pt.data);else if(S.isData3DTexture)O?(yt&&e.texStorage3D(i.TEXTURE_3D,Nt,Ht,pt.width,pt.height,pt.depth),Et&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Tt,Wt,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,pt.width,pt.height,pt.depth,0,Tt,Wt,pt.data);else if(S.isFramebufferTexture){if(yt)if(O)e.texStorage2D(i.TEXTURE_2D,Nt,Ht,pt.width,pt.height);else{let mt=pt.width,ot=pt.height;for(let zt=0;zt<Nt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Ht,mt,ot,0,Tt,Wt,null),mt>>=1,ot>>=1}}else if(Zt.length>0){if(O&&yt){const mt=oe(Zt[0]);e.texStorage2D(i.TEXTURE_2D,Nt,Ht,mt.width,mt.height)}for(let mt=0,ot=Zt.length;mt<ot;mt++)At=Zt[mt],O?Et&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,Tt,Wt,At):e.texImage2D(i.TEXTURE_2D,mt,Ht,Tt,Wt,At);S.generateMipmaps=!1}else if(O){if(yt){const mt=oe(pt);e.texStorage2D(i.TEXTURE_2D,Nt,Ht,mt.width,mt.height)}Et&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Wt,pt)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Tt,Wt,pt);m(S)&&p(tt),at.__version=N.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function w(L,S,$){if(S.image.length!==6)return;const tt=ft(L,S),rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);const N=n.get(rt);if(rt.version!==N.__version||tt===!0){e.activeTexture(i.TEXTURE0+$);const at=me.getPrimaries(me.workingColorSpace),et=S.colorSpace===ai?null:me.getPrimaries(S.colorSpace),ut=S.colorSpace===ai||at===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);const Rt=S.isCompressedTexture||S.image[0].isCompressedTexture,pt=S.image[0]&&S.image[0].isDataTexture,Tt=[];for(let ot=0;ot<6;ot++)!Rt&&!pt?Tt[ot]=_(S.image[ot],!0,s.maxCubemapSize):Tt[ot]=pt?S.image[ot].image:S.image[ot],Tt[ot]=re(S,Tt[ot]);const Wt=Tt[0],Ht=r.convert(S.format,S.colorSpace),At=r.convert(S.type),Zt=y(S.internalFormat,Ht,At,S.colorSpace),O=S.isVideoTexture!==!0,yt=N.__version===void 0||tt===!0,Et=rt.dataReady;let Nt=R(S,Wt);lt(i.TEXTURE_CUBE_MAP,S);let mt;if(Rt){O&&yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,Zt,Wt.width,Wt.height);for(let ot=0;ot<6;ot++){mt=Tt[ot].mipmaps;for(let zt=0;zt<mt.length;zt++){const Yt=mt[zt];S.format!==wn?Ht!==null?O?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,0,0,Yt.width,Yt.height,Ht,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,Zt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,0,0,Yt.width,Yt.height,Ht,At,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt,Zt,Yt.width,Yt.height,0,Ht,At,Yt.data)}}}else{if(mt=S.mipmaps,O&&yt){mt.length>0&&Nt++;const ot=oe(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,Zt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(pt){O?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Tt[ot].width,Tt[ot].height,Ht,At,Tt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Zt,Tt[ot].width,Tt[ot].height,0,Ht,At,Tt[ot].data);for(let zt=0;zt<mt.length;zt++){const ge=mt[zt].image[ot].image;O?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,0,0,ge.width,ge.height,Ht,At,ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,Zt,ge.width,ge.height,0,Ht,At,ge.data)}}else{O?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Ht,At,Tt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Zt,Ht,At,Tt[ot]);for(let zt=0;zt<mt.length;zt++){const Yt=mt[zt];O?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,0,0,Ht,At,Yt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,zt+1,Zt,Ht,At,Yt.image[ot])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),N.__version=rt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function W(L,S,$,tt,rt,N){const at=r.convert($.format,$.colorSpace),et=r.convert($.type),ut=y($.internalFormat,at,et,$.colorSpace),Rt=n.get(S),pt=n.get($);if(pt.__renderTarget=S,!Rt.__hasExternalTextures){const Tt=Math.max(1,S.width>>N),Wt=Math.max(1,S.height>>N);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,N,ut,Tt,Wt,S.depth,0,at,et,null):e.texImage2D(rt,N,ut,Tt,Wt,0,at,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,rt,pt.__webglTexture,0,It(S)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,rt,pt.__webglTexture,N),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(L,S,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),S.depthBuffer){const tt=S.depthTexture,rt=tt&&tt.isDepthTexture?tt.type:null,N=v(S.stencilBuffer,rt),at=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=It(S);gt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,N,S.width,S.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,N,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,N,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,L)}else{const tt=S.textures;for(let rt=0;rt<tt.length;rt++){const N=tt[rt],at=r.convert(N.format,N.colorSpace),et=r.convert(N.type),ut=y(N.internalFormat,at,et,N.colorSpace),Rt=It(S);$&&gt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,ut,S.width,S.height):gt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,ut,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ut,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(S.depthTexture);tt.__renderTarget=S,(!tt.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Y(S.depthTexture,0);const rt=tt.__webglTexture,N=It(S);if(S.depthTexture.format===tr)gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(S.depthTexture.format===er)gt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function st(L){const S=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const tt=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){const rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",rt)};tt.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=tt}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const tt=L.texture.mipmaps;tt&&tt.length>0?Q(S.__webglFramebuffer[0],L):Q(S.__webglFramebuffer,L)}else if($){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=i.createRenderbuffer(),K(S.__webglDepthbuffer[tt],L,!1);else{const rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=S.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,N)}}else{const tt=L.texture.mipmaps;if(tt&&tt.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),K(S.__webglDepthbuffer,L,!1);else{const rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,N)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(L,S,$){const tt=n.get(L);S!==void 0&&W(tt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&st(L)}function D(L){const S=L.texture,$=n.get(L),tt=n.get(S);L.addEventListener("dispose",T);const rt=L.textures,N=L.isWebGLCubeRenderTarget===!0,at=rt.length>1;if(at||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=S.version,o.memory.textures++),N){$.__webglFramebuffer=[];for(let et=0;et<6;et++)if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer[et]=[];for(let ut=0;ut<S.mipmaps.length;ut++)$.__webglFramebuffer[et][ut]=i.createFramebuffer()}else $.__webglFramebuffer[et]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){$.__webglFramebuffer=[];for(let et=0;et<S.mipmaps.length;et++)$.__webglFramebuffer[et]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(at)for(let et=0,ut=rt.length;et<ut;et++){const Rt=n.get(rt[et]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&gt(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let et=0;et<rt.length;et++){const ut=rt[et];$.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[et]);const Rt=r.convert(ut.format,ut.colorSpace),pt=r.convert(ut.type),Tt=y(ut.internalFormat,Rt,pt,ut.colorSpace,L.isXRRenderTarget===!0),Wt=It(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Wt,Tt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,$.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),K($.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(N){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),lt(i.TEXTURE_CUBE_MAP,S);for(let et=0;et<6;et++)if(S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)W($.__webglFramebuffer[et][ut],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,ut);else W($.__webglFramebuffer[et],L,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){for(let et=0,ut=rt.length;et<ut;et++){const Rt=rt[et],pt=n.get(Rt);let Tt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Tt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,pt.__webglTexture),lt(Tt,Rt),W($.__webglFramebuffer,L,Rt,i.COLOR_ATTACHMENT0+et,Tt,0),m(Rt)&&p(Tt)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(et=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,tt.__webglTexture),lt(et,S),S.mipmaps&&S.mipmaps.length>0)for(let ut=0;ut<S.mipmaps.length;ut++)W($.__webglFramebuffer[ut],L,S,i.COLOR_ATTACHMENT0,et,ut);else W($.__webglFramebuffer,L,S,i.COLOR_ATTACHMENT0,et,0);m(S)&&p(et),e.unbindTexture()}L.depthBuffer&&st(L)}function vt(L){const S=L.textures;for(let $=0,tt=S.length;$<tt;$++){const rt=S[$];if(m(rt)){const N=x(L),at=n.get(rt).__webglTexture;e.bindTexture(N,at),p(N),e.unbindTexture()}}}const dt=[],ct=[];function it(L){if(L.samples>0){if(gt(L)===!1){const S=L.textures,$=L.width,tt=L.height;let rt=i.COLOR_BUFFER_BIT;const N=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(L),et=S.length>1;if(et)for(let Rt=0;Rt<S.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer);const ut=L.texture.mipmaps;ut&&ut.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let Rt=0;Rt<S.length;Rt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[Rt]);const pt=n.get(S[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pt,0)}i.blitFramebuffer(0,0,$,tt,0,0,$,tt,rt,i.NEAREST),c===!0&&(dt.length=0,ct.length=0,dt.push(i.COLOR_ATTACHMENT0+Rt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(dt.push(N),ct.push(N),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ct)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let Rt=0;Rt<S.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,at.__webglColorRenderbuffer[Rt]);const pt=n.get(S[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const S=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function It(L){return Math.min(s.maxSamples,L.samples)}function gt(L){const S=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Gt(L){const S=o.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function re(L,S){const $=L.colorSpace,tt=L.format,rt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Cs&&$!==ai&&(me.getTransfer($)===_e?(tt!==wn||rt!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),S}function oe(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=I,this.setTexture2D=Y,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=Mt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=W,this.useMultisampledRTT=gt}function v_(i,t){function e(n,s=ai){let r;const o=me.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ph)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Rh)return i.BYTE;if(n===Ah)return i.SHORT;if(n===Js)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===Bi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===or)return i.HALF_FLOAT;if(n===Lh)return i.ALPHA;if(n===Dh)return i.RGB;if(n===wn)return i.RGBA;if(n===tr)return i.DEPTH_COMPONENT;if(n===er)return i.DEPTH_STENCIL;if(n===pc)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===Ih)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===_c)return i.RGBA_INTEGER;if(n===Vr||n===Wr||n===Xr||n===$r)if(o===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ta||n===Ca||n===Ra||n===Aa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ta)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Aa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wa||n===Pa||n===La)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wa||n===Pa)return o===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Da||n===Ia||n===Ua||n===ka||n===Na||n===Fa||n===Oa||n===za||n===Ba||n===Ha||n===Ga||n===Va||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Da)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ua)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Na)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===za)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ba)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ha)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ga)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xa)return o===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$a||n===Ya||n===qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===$a)return o===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ya)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ja||n===Za||n===Ka||n===Ja)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ja)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Za)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ja)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Qs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const y_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,M_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class b_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new $h(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new pi({vertexShader:y_,fragmentShader:M_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new lr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S_ extends As{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new b_,p={},x=e.getContextAttributes();let y=null,v=null;const R=[],E=[],T=new de;let A=null;const M=new bn;M.viewport=new Se;const b=new bn;b.viewport=new Se;const P=[M,b],I=new Vf;let H=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let w=R[k];return w===void 0&&(w=new zo,R[k]=w),w.getTargetRaySpace()},this.getControllerGrip=function(k){let w=R[k];return w===void 0&&(w=new zo,R[k]=w),w.getGripSpace()},this.getHand=function(k){let w=R[k];return w===void 0&&(w=new zo,R[k]=w),w.getHandSpace()};function Y(k){const w=E.indexOf(k.inputSource);if(w===-1)return;const W=R[w];W!==void 0&&(W.update(k.inputSource,k.frame,l||o),W.dispatchEvent({type:k.type,data:k.inputSource}))}function U(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let k=0;k<R.length;k++){const w=E[k];w!==null&&(E[k]=null,R[k].disconnect(w))}H=null,F=null,m.reset();for(const k in p)delete p[k];t.setRenderTarget(y),f=null,u=null,d=null,s=null,v=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let W=null,K=null,Q=null;x.depth&&(Q=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,W=x.stencil?er:tr,K=x.stencil?Qs:Bi);const st={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(st),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new Hi(u.textureWidth,u.textureHeight,{format:wn,type:Fn,depthTexture:new Xh(u.textureWidth,u.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,W),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const W={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,W),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Hi(f.framebufferWidth,f.framebufferHeight,{format:wn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(k){for(let w=0;w<k.removed.length;w++){const W=k.removed[w],K=E.indexOf(W);K>=0&&(E[K]=null,R[K].disconnect(W))}for(let w=0;w<k.added.length;w++){const W=k.added[w];let K=E.indexOf(W);if(K===-1){for(let st=0;st<R.length;st++)if(st>=E.length){E.push(W),K=st;break}else if(E[st]===null){E[st]=W,K=st;break}if(K===-1)break}const Q=R[K];Q&&Q.connect(W)}}const V=new B,Z=new B;function J(k,w,W){V.setFromMatrixPosition(w.matrixWorld),Z.setFromMatrixPosition(W.matrixWorld);const K=V.distanceTo(Z),Q=w.projectionMatrix.elements,st=W.projectionMatrix.elements,Mt=Q[14]/(Q[10]-1),D=Q[14]/(Q[10]+1),vt=(Q[9]+1)/Q[5],dt=(Q[9]-1)/Q[5],ct=(Q[8]-1)/Q[0],it=(st[8]+1)/st[0],It=Mt*ct,gt=Mt*it,Gt=K/(-ct+it),re=Gt*-ct;if(w.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(re),k.translateZ(Gt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert(),Q[10]===-1)k.projectionMatrix.copy(w.projectionMatrix),k.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{const oe=Mt+Gt,L=D+Gt,S=It-re,$=gt+(K-re),tt=vt*D/L*oe,rt=dt*D/L*oe;k.projectionMatrix.makePerspective(S,$,tt,rt,oe,L),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}}function nt(k,w){w===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(w.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;let w=k.near,W=k.far;m.texture!==null&&(m.depthNear>0&&(w=m.depthNear),m.depthFar>0&&(W=m.depthFar)),I.near=b.near=M.near=w,I.far=b.far=M.far=W,(H!==I.near||F!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),H=I.near,F=I.far),I.layers.mask=k.layers.mask|6,M.layers.mask=I.layers.mask&3,b.layers.mask=I.layers.mask&5;const K=k.parent,Q=I.cameras;nt(I,K);for(let st=0;st<Q.length;st++)nt(Q[st],K);Q.length===2?J(I,M,b):I.projectionMatrix.copy(M.projectionMatrix),lt(k,I,K)};function lt(k,w,W){W===null?k.matrix.copy(w.matrixWorld):(k.matrix.copy(W.matrixWorld),k.matrix.invert(),k.matrix.multiply(w.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(w.projectionMatrix),k.projectionMatrixInverse.copy(w.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=nr*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(k){c=k,u!==null&&(u.fixedFoveation=k),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=k)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(I)},this.getCameraTexture=function(k){return p[k]};let ft=null;function _t(k,w){if(h=w.getViewerPose(l||o),g=w,h!==null){const W=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let K=!1;W.length!==I.cameras.length&&(I.cameras.length=0,K=!0);for(let D=0;D<W.length;D++){const vt=W[D];let dt=null;if(f!==null)dt=f.getViewport(vt);else{const it=d.getViewSubImage(u,vt);dt=it.viewport,D===0&&(t.setRenderTargetTextures(v,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(v))}let ct=P[D];ct===void 0&&(ct=new bn,ct.layers.enable(D),ct.viewport=new Se,P[D]=ct),ct.matrix.fromArray(vt.transform.matrix),ct.matrix.decompose(ct.position,ct.quaternion,ct.scale),ct.projectionMatrix.fromArray(vt.projectionMatrix),ct.projectionMatrixInverse.copy(ct.projectionMatrix).invert(),ct.viewport.set(dt.x,dt.y,dt.width,dt.height),D===0&&(I.matrix.copy(ct.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),K===!0&&I.cameras.push(ct)}const Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();const D=d.getDepthInformation(W[0]);D&&D.isValid&&D.texture&&m.init(D,s.renderState)}if(Q&&Q.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let D=0;D<W.length;D++){const vt=W[D].camera;if(vt){let dt=p[vt];dt||(dt=new $h,p[vt]=dt);const ct=d.getCameraImage(vt);dt.sourceTexture=ct}}}}for(let W=0;W<R.length;W++){const K=E[W],Q=R[W];K!==null&&Q!==void 0&&Q.update(K,w,l||o)}ft&&ft(k,w),w.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:w}),g=null}const xt=new Zh;xt.setAnimationLoop(_t),this.setAnimationLoop=function(k){ft=k},this.dispose=function(){}}}const Ti=new On,E_=new ve;function T_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Gh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===hn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===hn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,v=x.envMapRotation;y&&(m.envMap.value=y,Ti.copy(v),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(Ti)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===hn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function C_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const v=y.program;n.uniformBlockBinding(x,v)}function l(x,y){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));const R=y.program;n.updateUBOMapping(x,R);const E=t.render.frame;r[x.id]!==E&&(u(x),r[x.id]=E)}function h(x){const y=d();x.__bindingPointIndex=y;const v=i.createBuffer(),R=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,R,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function d(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const y=s[x.id],v=x.uniforms,R=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,T=v.length;E<T;E++){const A=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,b=A.length;M<b;M++){const P=A[M];if(f(P,E,M,R)===!0){const I=P.__offset,H=Array.isArray(P.value)?P.value:[P.value];let F=0;for(let Y=0;Y<H.length;Y++){const U=H[Y],G=_(U);typeof U=="number"||typeof U=="boolean"?(P.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,I+F,P.__data)):U.isMatrix3?(P.__data[0]=U.elements[0],P.__data[1]=U.elements[1],P.__data[2]=U.elements[2],P.__data[3]=0,P.__data[4]=U.elements[3],P.__data[5]=U.elements[4],P.__data[6]=U.elements[5],P.__data[7]=0,P.__data[8]=U.elements[6],P.__data[9]=U.elements[7],P.__data[10]=U.elements[8],P.__data[11]=0):(U.toArray(P.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,y,v,R){const E=x.value,T=y+"_"+v;if(R[T]===void 0)return typeof E=="number"||typeof E=="boolean"?R[T]=E:R[T]=E.clone(),!0;{const A=R[T];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return R[T]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(x){const y=x.uniforms;let v=0;const R=16;for(let T=0,A=y.length;T<A;T++){const M=Array.isArray(y[T])?y[T]:[y[T]];for(let b=0,P=M.length;b<P;b++){const I=M[b],H=Array.isArray(I.value)?I.value:[I.value];for(let F=0,Y=H.length;F<Y;F++){const U=H[F],G=_(U),V=v%R,Z=V%G.boundary,J=V+Z;v+=Z,J!==0&&R-J<G.storage&&(v+=R-J),I.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=G.storage}}}const E=v%R;return E>0&&(v+=R-E),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class R_{constructor(t={}){const{canvas:e=rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let R=!1;this._outputColorSpace=mn;let E=0,T=0,A=null,M=-1,b=null;const P=new Se,I=new Se;let H=null;const F=new ce(0);let Y=0,U=e.width,G=e.height,V=1,Z=null,J=null;const nt=new Se(0,0,U,G),lt=new Se(0,0,U,G);let ft=!1;const _t=new Mc;let xt=!1,k=!1;const w=new ve,W=new B,K=new Se,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let st=!1;function Mt(){return A===null?V:1}let D=n;function vt(C,z){return e.getContext(C,z)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${hc}`),e.addEventListener("webglcontextlost",Et,!1),e.addEventListener("webglcontextrestored",Nt,!1),e.addEventListener("webglcontextcreationerror",mt,!1),D===null){const z="webgl2";if(D=vt(z,C),D===null)throw vt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let dt,ct,it,It,gt,Gt,re,oe,L,S,$,tt,rt,N,at,et,ut,Rt,pt,Tt,Wt,Ht,At,Zt;function O(){dt=new F0(D),dt.init(),Ht=new v_(D,dt),ct=new P0(D,dt,t,Ht),it=new __(D,dt),ct.reversedDepthBuffer&&u&&it.buffers.depth.setReversed(!0),It=new B0(D),gt=new s_,Gt=new x_(D,dt,it,gt,ct,Ht,It),re=new D0(v),oe=new N0(v),L=new $f(D),At=new A0(D,L),S=new O0(D,L,It,At),$=new G0(D,S,L,It),pt=new H0(D,ct,Gt),et=new L0(gt),tt=new i_(v,re,oe,dt,ct,At,et),rt=new T_(v,gt),N=new o_,at=new d_(dt),Rt=new R0(v,re,oe,it,$,f,c),ut=new m_(v,$,ct),Zt=new C_(D,It,ct,it),Tt=new w0(D,dt,It),Wt=new z0(D,dt,It),It.programs=tt.programs,v.capabilities=ct,v.extensions=dt,v.properties=gt,v.renderLists=N,v.shadowMap=ut,v.state=it,v.info=It}O();const yt=new S_(v,D);this.xr=yt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const C=dt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=dt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(C){C!==void 0&&(V=C,this.setSize(U,G,!1))},this.getSize=function(C){return C.set(U,G)},this.setSize=function(C,z,q=!0){if(yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=C,G=z,e.width=Math.floor(C*V),e.height=Math.floor(z*V),q===!0&&(e.style.width=C+"px",e.style.height=z+"px"),this.setViewport(0,0,C,z)},this.getDrawingBufferSize=function(C){return C.set(U*V,G*V).floor()},this.setDrawingBufferSize=function(C,z,q){U=C,G=z,V=q,e.width=Math.floor(C*q),e.height=Math.floor(z*q),this.setViewport(0,0,C,z)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy(nt)},this.setViewport=function(C,z,q,j){C.isVector4?nt.set(C.x,C.y,C.z,C.w):nt.set(C,z,q,j),it.viewport(P.copy(nt).multiplyScalar(V).round())},this.getScissor=function(C){return C.copy(lt)},this.setScissor=function(C,z,q,j){C.isVector4?lt.set(C.x,C.y,C.z,C.w):lt.set(C,z,q,j),it.scissor(I.copy(lt).multiplyScalar(V).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(C){it.setScissorTest(ft=C)},this.setOpaqueSort=function(C){Z=C},this.setTransparentSort=function(C){J=C},this.getClearColor=function(C){return C.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(C=!0,z=!0,q=!0){let j=0;if(C){let X=!1;if(A!==null){const ht=A.texture.format;X=ht===_c||ht===gc||ht===mc}if(X){const ht=A.texture.type,bt=ht===Fn||ht===Bi||ht===Js||ht===Qs||ht===dc||ht===fc,Ut=Rt.getClearColor(),Pt=Rt.getClearAlpha(),Lt=Ut.r,kt=Ut.g,Dt=Ut.b;bt?(g[0]=Lt,g[1]=kt,g[2]=Dt,g[3]=Pt,D.clearBufferuiv(D.COLOR,0,g)):(_[0]=Lt,_[1]=kt,_[2]=Dt,_[3]=Pt,D.clearBufferiv(D.COLOR,0,_))}else j|=D.COLOR_BUFFER_BIT}z&&(j|=D.DEPTH_BUFFER_BIT),q&&(j|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Et,!1),e.removeEventListener("webglcontextrestored",Nt,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Rt.dispose(),N.dispose(),at.dispose(),gt.dispose(),re.dispose(),oe.dispose(),$.dispose(),At.dispose(),Zt.dispose(),tt.dispose(),yt.dispose(),yt.removeEventListener("sessionstart",Ne),yt.removeEventListener("sessionend",zn),en.stop()};function Et(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Nt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const C=It.autoReset,z=ut.enabled,q=ut.autoUpdate,j=ut.needsUpdate,X=ut.type;O(),It.autoReset=C,ut.enabled=z,ut.autoUpdate=q,ut.needsUpdate=j,ut.type=X}function mt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ot(C){const z=C.target;z.removeEventListener("dispose",ot),zt(z)}function zt(C){Yt(C),gt.remove(C)}function Yt(C){const z=gt.get(C).programs;z!==void 0&&(z.forEach(function(q){tt.releaseProgram(q)}),C.isShaderMaterial&&tt.releaseShaderCache(C))}this.renderBufferDirect=function(C,z,q,j,X,ht){z===null&&(z=Q);const bt=X.isMesh&&X.matrixWorld.determinant()<0,Ut=Ds(C,z,q,j,X);it.setMaterial(j,bt);let Pt=q.index,Lt=1;if(j.wireframe===!0){if(Pt=S.getWireframeAttribute(q),Pt===void 0)return;Lt=2}const kt=q.drawRange,Dt=q.attributes.position;let Xt=kt.start*Lt,$t=(kt.start+kt.count)*Lt;ht!==null&&(Xt=Math.max(Xt,ht.start*Lt),$t=Math.min($t,(ht.start+ht.count)*Lt)),Pt!==null?(Xt=Math.max(Xt,0),$t=Math.min($t,Pt.count)):Dt!=null&&(Xt=Math.max(Xt,0),$t=Math.min($t,Dt.count));const ne=$t-Xt;if(ne<0||ne===1/0)return;At.setup(X,j,Ut,q,Pt);let ie,qt=Tt;if(Pt!==null&&(ie=L.get(Pt),qt=Wt,qt.setIndex(ie)),X.isMesh)j.wireframe===!0?(it.setLineWidth(j.wireframeLinewidth*Mt()),qt.setMode(D.LINES)):qt.setMode(D.TRIANGLES);else if(X.isLine){let Ft=j.linewidth;Ft===void 0&&(Ft=1),it.setLineWidth(Ft*Mt()),X.isLineSegments?qt.setMode(D.LINES):X.isLineLoop?qt.setMode(D.LINE_LOOP):qt.setMode(D.LINE_STRIP)}else X.isPoints?qt.setMode(D.POINTS):X.isSprite&&qt.setMode(D.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)ir("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),qt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))qt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Ft=X._multiDrawStarts,fe=X._multiDrawCounts,Jt=X._multiDrawCount,Te=Pt?L.get(Pt).bytesPerElement:1,Ie=gt.get(j).currentProgram.getUniforms();for(let He=0;He<Jt;He++)Ie.setValue(D,"_gl_DrawID",He),qt.render(Ft[He]/Te,fe[He])}else if(X.isInstancedMesh)qt.renderInstances(Xt,ne,X.count);else if(q.isInstancedBufferGeometry){const Ft=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,fe=Math.min(q.instanceCount,Ft);qt.renderInstances(Xt,ne,fe)}else qt.render(Xt,ne)};function ge(C,z,q){C.transparent===!0&&C.side===Dn&&C.forceSinglePass===!1?(C.side=hn,C.needsUpdate=!0,Yi(C,z,q),C.side=fi,C.needsUpdate=!0,Yi(C,z,q),C.side=Dn):Yi(C,z,q)}this.compile=function(C,z,q=null){q===null&&(q=C),p=at.get(q),p.init(z),y.push(p),q.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),C!==q&&C.traverseVisible(function(X){X.isLight&&X.layers.test(z.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const j=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const ht=X.material;if(ht)if(Array.isArray(ht))for(let bt=0;bt<ht.length;bt++){const Ut=ht[bt];ge(Ut,q,X),j.add(Ut)}else ge(ht,q,X),j.add(ht)}),p=y.pop(),j},this.compileAsync=function(C,z,q=null){const j=this.compile(C,z,q);return new Promise(X=>{function ht(){if(j.forEach(function(bt){gt.get(bt).currentProgram.isReady()&&j.delete(bt)}),j.size===0){X(C);return}setTimeout(ht,10)}dt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let te=null;function Be(C){te&&te(C)}function Ne(){en.stop()}function zn(){en.start()}const en=new Zh;en.setAnimationLoop(Be),typeof self<"u"&&en.setContext(self),this.setAnimationLoop=function(C){te=C,yt.setAnimationLoop(C),C===null?en.stop():en.start()},yt.addEventListener("sessionstart",Ne),yt.addEventListener("sessionend",zn),this.render=function(C,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),yt.enabled===!0&&yt.isPresenting===!0&&(yt.cameraAutoUpdate===!0&&yt.updateCamera(z),z=yt.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,z,A),p=at.get(C,y.length),p.init(z),y.push(p),w.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),_t.setFromProjectionMatrix(w,Nn,z.reversedDepth),k=this.localClippingEnabled,xt=et.init(this.clippingPlanes,k),m=N.get(C,x.length),m.init(),x.push(m),yt.enabled===!0&&yt.isPresenting===!0){const ht=v.xr.getDepthSensingMesh();ht!==null&&De(ht,z,-1/0,v.sortObjects)}De(C,z,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(Z,J),st=yt.enabled===!1||yt.isPresenting===!1||yt.hasDepthSensing()===!1,st&&Rt.addToRenderList(m,C),this.info.render.frame++,xt===!0&&et.beginShadows();const q=p.state.shadowsArray;ut.render(q,C,z),xt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=m.opaque,X=m.transmissive;if(p.setupLights(),z.isArrayCamera){const ht=z.cameras;if(X.length>0)for(let bt=0,Ut=ht.length;bt<Ut;bt++){const Pt=ht[bt];Zn(j,X,C,Pt)}st&&Rt.render(C);for(let bt=0,Ut=ht.length;bt<Ut;bt++){const Pt=ht[bt];xi(m,C,Pt,Pt.viewport)}}else X.length>0&&Zn(j,X,C,z),st&&Rt.render(C),xi(m,C,z);A!==null&&T===0&&(Gt.updateMultisampleRenderTarget(A),Gt.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(v,C,z),At.resetDefaultState(),M=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],xt===!0&&et.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function De(C,z,q,j){if(C.visible===!1)return;if(C.layers.test(z.layers)){if(C.isGroup)q=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(z);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||_t.intersectsSprite(C)){j&&K.setFromMatrixPosition(C.matrixWorld).applyMatrix4(w);const bt=$.update(C),Ut=C.material;Ut.visible&&m.push(C,bt,Ut,q,K.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||_t.intersectsObject(C))){const bt=$.update(C),Ut=C.material;if(j&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),K.copy(C.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),K.copy(bt.boundingSphere.center)),K.applyMatrix4(C.matrixWorld).applyMatrix4(w)),Array.isArray(Ut)){const Pt=bt.groups;for(let Lt=0,kt=Pt.length;Lt<kt;Lt++){const Dt=Pt[Lt],Xt=Ut[Dt.materialIndex];Xt&&Xt.visible&&m.push(C,bt,Xt,q,K.z,Dt)}}else Ut.visible&&m.push(C,bt,Ut,q,K.z,null)}}const ht=C.children;for(let bt=0,Ut=ht.length;bt<Ut;bt++)De(ht[bt],z,q,j)}function xi(C,z,q,j){const X=C.opaque,ht=C.transmissive,bt=C.transparent;p.setupLightsView(q),xt===!0&&et.setGlobalState(v.clippingPlanes,q),j&&it.viewport(P.copy(j)),X.length>0&&$i(X,z,q),ht.length>0&&$i(ht,z,q),bt.length>0&&$i(bt,z,q),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function Zn(C,z,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Hi(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?or:Fn,minFilter:Oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:me.workingColorSpace}));const ht=p.state.transmissionRenderTarget[j.id],bt=j.viewport||P;ht.setSize(bt.z*v.transmissionResolutionScale,bt.w*v.transmissionResolutionScale);const Ut=v.getRenderTarget(),Pt=v.getActiveCubeFace(),Lt=v.getActiveMipmapLevel();v.setRenderTarget(ht),v.getClearColor(F),Y=v.getClearAlpha(),Y<1&&v.setClearColor(16777215,.5),v.clear(),st&&Rt.render(q);const kt=v.toneMapping;v.toneMapping=ui;const Dt=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),xt===!0&&et.setGlobalState(v.clippingPlanes,j),$i(C,q,j),Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let $t=0,ne=z.length;$t<ne;$t++){const ie=z[$t],qt=ie.object,Ft=ie.geometry,fe=ie.material,Jt=ie.group;if(fe.side===Dn&&qt.layers.test(j.layers)){const Te=fe.side;fe.side=hn,fe.needsUpdate=!0,ur(qt,q,j,Ft,fe,Jt),fe.side=Te,fe.needsUpdate=!0,Xt=!0}}Xt===!0&&(Gt.updateMultisampleRenderTarget(ht),Gt.updateRenderTargetMipmap(ht))}v.setRenderTarget(Ut,Pt,Lt),v.setClearColor(F,Y),Dt!==void 0&&(j.viewport=Dt),v.toneMapping=kt}function $i(C,z,q){const j=z.isScene===!0?z.overrideMaterial:null;for(let X=0,ht=C.length;X<ht;X++){const bt=C[X],Ut=bt.object,Pt=bt.geometry,Lt=bt.group;let kt=bt.material;kt.allowOverride===!0&&j!==null&&(kt=j),Ut.layers.test(q.layers)&&ur(Ut,z,q,Pt,kt,Lt)}}function ur(C,z,q,j,X,ht){C.onBeforeRender(v,z,q,j,X,ht),C.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(v,z,q,j,C,ht),X.transparent===!0&&X.side===Dn&&X.forceSinglePass===!1?(X.side=hn,X.needsUpdate=!0,v.renderBufferDirect(q,z,j,X,C,ht),X.side=fi,X.needsUpdate=!0,v.renderBufferDirect(q,z,j,X,C,ht),X.side=Dn):v.renderBufferDirect(q,z,j,X,C,ht),C.onAfterRender(v,z,q,j,X,ht)}function Yi(C,z,q){z.isScene!==!0&&(z=Q);const j=gt.get(C),X=p.state.lights,ht=p.state.shadowsArray,bt=X.state.version,Ut=tt.getParameters(C,X.state,ht,z,q),Pt=tt.getProgramCacheKey(Ut);let Lt=j.programs;j.environment=C.isMeshStandardMaterial?z.environment:null,j.fog=z.fog,j.envMap=(C.isMeshStandardMaterial?oe:re).get(C.envMap||j.environment),j.envMapRotation=j.environment!==null&&C.envMap===null?z.environmentRotation:C.envMapRotation,Lt===void 0&&(C.addEventListener("dispose",ot),Lt=new Map,j.programs=Lt);let kt=Lt.get(Pt);if(kt!==void 0){if(j.currentProgram===kt&&j.lightsStateVersion===bt)return qi(C,Ut),kt}else Ut.uniforms=tt.getUniforms(C),C.onBeforeCompile(Ut,v),kt=tt.acquireProgram(Ut,Pt),Lt.set(Pt,kt),j.uniforms=Ut.uniforms;const Dt=j.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=et.uniform),qi(C,Ut),j.needsLights=Kt(C),j.lightsStateVersion=bt,j.needsLights&&(Dt.ambientLightColor.value=X.state.ambient,Dt.lightProbe.value=X.state.probe,Dt.directionalLights.value=X.state.directional,Dt.directionalLightShadows.value=X.state.directionalShadow,Dt.spotLights.value=X.state.spot,Dt.spotLightShadows.value=X.state.spotShadow,Dt.rectAreaLights.value=X.state.rectArea,Dt.ltc_1.value=X.state.rectAreaLTC1,Dt.ltc_2.value=X.state.rectAreaLTC2,Dt.pointLights.value=X.state.point,Dt.pointLightShadows.value=X.state.pointShadow,Dt.hemisphereLights.value=X.state.hemi,Dt.directionalShadowMap.value=X.state.directionalShadowMap,Dt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Dt.spotShadowMap.value=X.state.spotShadowMap,Dt.spotLightMatrix.value=X.state.spotLightMatrix,Dt.spotLightMap.value=X.state.spotLightMap,Dt.pointShadowMap.value=X.state.pointShadowMap,Dt.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=kt,j.uniformsList=null,kt}function dr(C){if(C.uniformsList===null){const z=C.currentProgram.getUniforms();C.uniformsList=Yr.seqWithValue(z.seq,C.uniforms)}return C.uniformsList}function qi(C,z){const q=gt.get(C);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function Ds(C,z,q,j,X){z.isScene!==!0&&(z=Q),Gt.resetTextureUnits();const ht=z.fog,bt=j.isMeshStandardMaterial?z.environment:null,Ut=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Cs,Pt=(j.isMeshStandardMaterial?oe:re).get(j.envMap||bt),Lt=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,kt=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Dt=!!q.morphAttributes.position,Xt=!!q.morphAttributes.normal,$t=!!q.morphAttributes.color;let ne=ui;j.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ne=v.toneMapping);const ie=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,qt=ie!==void 0?ie.length:0,Ft=gt.get(j),fe=p.state.lights;if(xt===!0&&(k===!0||C!==b)){const Ue=C===b&&j.id===M;et.setState(j,C,Ue)}let Jt=!1;j.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==fe.state.version||Ft.outputColorSpace!==Ut||X.isBatchedMesh&&Ft.batching===!1||!X.isBatchedMesh&&Ft.batching===!0||X.isBatchedMesh&&Ft.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Ft.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Ft.instancing===!1||!X.isInstancedMesh&&Ft.instancing===!0||X.isSkinnedMesh&&Ft.skinning===!1||!X.isSkinnedMesh&&Ft.skinning===!0||X.isInstancedMesh&&Ft.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Ft.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Ft.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Ft.instancingMorph===!1&&X.morphTexture!==null||Ft.envMap!==Pt||j.fog===!0&&Ft.fog!==ht||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==et.numPlanes||Ft.numIntersection!==et.numIntersection)||Ft.vertexAlphas!==Lt||Ft.vertexTangents!==kt||Ft.morphTargets!==Dt||Ft.morphNormals!==Xt||Ft.morphColors!==$t||Ft.toneMapping!==ne||Ft.morphTargetsCount!==qt)&&(Jt=!0):(Jt=!0,Ft.__version=j.version);let Te=Ft.currentProgram;Jt===!0&&(Te=Yi(j,z,X));let Ie=!1,He=!1,vi=!1;const xe=Te.getUniforms(),nn=Ft.uniforms;if(it.useProgram(Te.program)&&(Ie=!0,He=!0,vi=!0),j.id!==M&&(M=j.id,He=!0),Ie||b!==C){it.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),xe.setValue(D,"projectionMatrix",C.projectionMatrix),xe.setValue(D,"viewMatrix",C.matrixWorldInverse);const Ge=xe.map.cameraPosition;Ge!==void 0&&Ge.setValue(D,W.setFromMatrixPosition(C.matrixWorld)),ct.logarithmicDepthBuffer&&xe.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&xe.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,He=!0,vi=!0)}if(X.isSkinnedMesh){xe.setOptional(D,X,"bindMatrix"),xe.setOptional(D,X,"bindMatrixInverse");const Ue=X.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),xe.setValue(D,"boneTexture",Ue.boneTexture,Gt))}X.isBatchedMesh&&(xe.setOptional(D,X,"batchingTexture"),xe.setValue(D,"batchingTexture",X._matricesTexture,Gt),xe.setOptional(D,X,"batchingIdTexture"),xe.setValue(D,"batchingIdTexture",X._indirectTexture,Gt),xe.setOptional(D,X,"batchingColorTexture"),X._colorsTexture!==null&&xe.setValue(D,"batchingColorTexture",X._colorsTexture,Gt));const je=q.morphAttributes;if((je.position!==void 0||je.normal!==void 0||je.color!==void 0)&&pt.update(X,q,Te),(He||Ft.receiveShadow!==X.receiveShadow)&&(Ft.receiveShadow=X.receiveShadow,xe.setValue(D,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(nn.envMap.value=Pt,nn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&z.environment!==null&&(nn.envMapIntensity.value=z.environmentIntensity),He&&(xe.setValue(D,"toneMappingExposure",v.toneMappingExposure),Ft.needsLights&&Vt(nn,vi),ht&&j.fog===!0&&rt.refreshFogUniforms(nn,ht),rt.refreshMaterialUniforms(nn,j,V,G,p.state.transmissionRenderTarget[C.id]),Yr.upload(D,dr(Ft),nn,Gt)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Yr.upload(D,dr(Ft),nn,Gt),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&xe.setValue(D,"center",X.center),xe.setValue(D,"modelViewMatrix",X.modelViewMatrix),xe.setValue(D,"normalMatrix",X.normalMatrix),xe.setValue(D,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Ue=j.uniformsGroups;for(let Ge=0,ji=Ue.length;Ge<ji;Ge++){const dn=Ue[Ge];Zt.update(dn,Te),Zt.bind(dn,Te)}}return Te}function Vt(C,z){C.ambientLightColor.needsUpdate=z,C.lightProbe.needsUpdate=z,C.directionalLights.needsUpdate=z,C.directionalLightShadows.needsUpdate=z,C.pointLights.needsUpdate=z,C.pointLightShadows.needsUpdate=z,C.spotLights.needsUpdate=z,C.spotLightShadows.needsUpdate=z,C.rectAreaLights.needsUpdate=z,C.hemisphereLights.needsUpdate=z}function Kt(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,z,q){const j=gt.get(C);j.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),gt.get(C.texture).__webglTexture=z,gt.get(C.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,z){const q=gt.get(C);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0};const ae=D.createFramebuffer();this.setRenderTarget=function(C,z=0,q=0){A=C,E=z,T=q;let j=!0,X=null,ht=!1,bt=!1;if(C){const Pt=gt.get(C);if(Pt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(D.FRAMEBUFFER,null),j=!1;else if(Pt.__webglFramebuffer===void 0)Gt.setupRenderTarget(C);else if(Pt.__hasExternalTextures)Gt.rebindTextures(C,gt.get(C.texture).__webglTexture,gt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Dt=C.depthTexture;if(Pt.__boundDepthTexture!==Dt){if(Dt!==null&&gt.has(Dt)&&(C.width!==Dt.image.width||C.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(C)}}const Lt=C.texture;(Lt.isData3DTexture||Lt.isDataArrayTexture||Lt.isCompressedArrayTexture)&&(bt=!0);const kt=gt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(kt[z])?X=kt[z][q]:X=kt[z],ht=!0):C.samples>0&&Gt.useMultisampledRTT(C)===!1?X=gt.get(C).__webglMultisampledFramebuffer:Array.isArray(kt)?X=kt[q]:X=kt,P.copy(C.viewport),I.copy(C.scissor),H=C.scissorTest}else P.copy(nt).multiplyScalar(V).floor(),I.copy(lt).multiplyScalar(V).floor(),H=ft;if(q!==0&&(X=ae),it.bindFramebuffer(D.FRAMEBUFFER,X)&&j&&it.drawBuffers(C,X),it.viewport(P),it.scissor(I),it.setScissorTest(H),ht){const Pt=gt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pt.__webglTexture,q)}else if(bt){const Pt=z;for(let Lt=0;Lt<C.textures.length;Lt++){const kt=gt.get(C.textures[Lt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Lt,kt.__webglTexture,q,Pt)}}else if(C!==null&&q!==0){const Pt=gt.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Pt.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(C,z,q,j,X,ht,bt,Ut=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt){it.bindFramebuffer(D.FRAMEBUFFER,Pt);try{const Lt=C.textures[Ut],kt=Lt.format,Dt=Lt.type;if(!ct.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=C.width-j&&q>=0&&q<=C.height-X&&(C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ut),D.readPixels(z,q,j,X,Ht.convert(kt),Ht.convert(Dt),ht))}finally{const Lt=A!==null?gt.get(A).__webglFramebuffer:null;it.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(C,z,q,j,X,ht,bt,Ut=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=gt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&bt!==void 0&&(Pt=Pt[bt]),Pt)if(z>=0&&z<=C.width-j&&q>=0&&q<=C.height-X){it.bindFramebuffer(D.FRAMEBUFFER,Pt);const Lt=C.textures[Ut],kt=Lt.format,Dt=Lt.type;if(!ct.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Xt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Xt),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),C.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Ut),D.readPixels(z,q,j,X,Ht.convert(kt),Ht.convert(Dt),0);const $t=A!==null?gt.get(A).__webglFramebuffer:null;it.bindFramebuffer(D.FRAMEBUFFER,$t);const ne=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await of(D,ne,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Xt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.deleteBuffer(Xt),D.deleteSync(ne),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,z=null,q=0){const j=Math.pow(2,-q),X=Math.floor(C.image.width*j),ht=Math.floor(C.image.height*j),bt=z!==null?z.x:0,Ut=z!==null?z.y:0;Gt.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,q,0,0,bt,Ut,X,ht),it.unbindTexture()};const ye=D.createFramebuffer(),pe=D.createFramebuffer();this.copyTextureToTexture=function(C,z,q=null,j=null,X=0,ht=null){ht===null&&(X!==0?(ir("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=X,X=0):ht=0);let bt,Ut,Pt,Lt,kt,Dt,Xt,$t,ne;const ie=C.isCompressedTexture?C.mipmaps[ht]:C.image;if(q!==null)bt=q.max.x-q.min.x,Ut=q.max.y-q.min.y,Pt=q.isBox3?q.max.z-q.min.z:1,Lt=q.min.x,kt=q.min.y,Dt=q.isBox3?q.min.z:0;else{const je=Math.pow(2,-X);bt=Math.floor(ie.width*je),Ut=Math.floor(ie.height*je),C.isDataArrayTexture?Pt=ie.depth:C.isData3DTexture?Pt=Math.floor(ie.depth*je):Pt=1,Lt=0,kt=0,Dt=0}j!==null?(Xt=j.x,$t=j.y,ne=j.z):(Xt=0,$t=0,ne=0);const qt=Ht.convert(z.format),Ft=Ht.convert(z.type);let fe;z.isData3DTexture?(Gt.setTexture3D(z,0),fe=D.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Gt.setTexture2DArray(z,0),fe=D.TEXTURE_2D_ARRAY):(Gt.setTexture2D(z,0),fe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,z.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,z.unpackAlignment);const Jt=D.getParameter(D.UNPACK_ROW_LENGTH),Te=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ie=D.getParameter(D.UNPACK_SKIP_PIXELS),He=D.getParameter(D.UNPACK_SKIP_ROWS),vi=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ie.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ie.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),D.pixelStorei(D.UNPACK_SKIP_ROWS,kt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Dt);const xe=C.isDataArrayTexture||C.isData3DTexture,nn=z.isDataArrayTexture||z.isData3DTexture;if(C.isDepthTexture){const je=gt.get(C),Ue=gt.get(z),Ge=gt.get(je.__renderTarget),ji=gt.get(Ue.__renderTarget);it.bindFramebuffer(D.READ_FRAMEBUFFER,Ge.__webglFramebuffer),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let dn=0;dn<Pt;dn++)xe&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gt.get(C).__webglTexture,X,Dt+dn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,gt.get(z).__webglTexture,ht,ne+dn)),D.blitFramebuffer(Lt,kt,bt,Ut,Xt,$t,bt,Ut,D.DEPTH_BUFFER_BIT,D.NEAREST);it.bindFramebuffer(D.READ_FRAMEBUFFER,null),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||gt.has(C)){const je=gt.get(C),Ue=gt.get(z);it.bindFramebuffer(D.READ_FRAMEBUFFER,ye),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,pe);for(let Ge=0;Ge<Pt;Ge++)xe?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,je.__webglTexture,X,Dt+Ge):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,je.__webglTexture,X),nn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ue.__webglTexture,ht,ne+Ge):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ue.__webglTexture,ht),X!==0?D.blitFramebuffer(Lt,kt,bt,Ut,Xt,$t,bt,Ut,D.COLOR_BUFFER_BIT,D.NEAREST):nn?D.copyTexSubImage3D(fe,ht,Xt,$t,ne+Ge,Lt,kt,bt,Ut):D.copyTexSubImage2D(fe,ht,Xt,$t,Lt,kt,bt,Ut);it.bindFramebuffer(D.READ_FRAMEBUFFER,null),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else nn?C.isDataTexture||C.isData3DTexture?D.texSubImage3D(fe,ht,Xt,$t,ne,bt,Ut,Pt,qt,Ft,ie.data):z.isCompressedArrayTexture?D.compressedTexSubImage3D(fe,ht,Xt,$t,ne,bt,Ut,Pt,qt,ie.data):D.texSubImage3D(fe,ht,Xt,$t,ne,bt,Ut,Pt,qt,Ft,ie):C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,Xt,$t,bt,Ut,qt,Ft,ie.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,Xt,$t,ie.width,ie.height,qt,ie.data):D.texSubImage2D(D.TEXTURE_2D,ht,Xt,$t,bt,Ut,qt,Ft,ie);D.pixelStorei(D.UNPACK_ROW_LENGTH,Jt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Te),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ie),D.pixelStorei(D.UNPACK_SKIP_ROWS,He),D.pixelStorei(D.UNPACK_SKIP_IMAGES,vi),ht===0&&z.generateMipmaps&&D.generateMipmap(fe),it.unbindTexture()},this.initRenderTarget=function(C){gt.get(C).__webglFramebuffer===void 0&&Gt.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Gt.setTextureCube(C,0):C.isData3DTexture?Gt.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Gt.setTexture2DArray(C,0):Gt.setTexture2D(C,0),it.unbindTexture()},this.resetState=function(){E=0,T=0,A=null,it.reset(),At.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}}const ue={world:{size:39e3,bound:18500,seaLevel:0,terrainStep:8,seed:1968,chunkSize:256,viewRadius:1160,colliderRadius:110,fogNear:260,fogFar:1120},player:{walkSpeed:1.95,runSpeed:4.8,jumpVelocity:6.2,gravity:-24,fallGravityMultiplier:1.25,lowJumpGravityMultiplier:1.35,turnRate:12},look:{maxYaw:1.5,maxPitchDown:.6,torsoShare:.22,torsoMax:.3,neckShare:.36,neckPitchShare:.35,yawRate:8,pitchRate:9},camera:{distance:5.6,minDistance:3,maxDistance:12,pitch:.18,pitchMin:-.15,pitchMax:1.15,eyeHeight:1.6,shoulder:.22,collisionPad:.25},network:{snapshotRate:20,inputRate:30,interpolation:10},hud:{radarRange:110,radarHz:24,bannerSeconds:3.2,subtitleSeconds:4.6}},A_=[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"},{urls:"stun:stun2.l.google.com:19302"}];class w_{constructor(t,e){this.canvas=t,this.sensitivity=e;const n=(l,h)=>{const d=h;window.addEventListener(l,d),this.disposers.push(()=>window.removeEventListener(l,d))};n("keydown",l=>{this.enabled&&(l.code==="Space"&&l.preventDefault(),!l.repeat&&l.code==="Space"&&(this.state.jumpQueued=!0),this.keys.add(l.code))}),n("keyup",l=>this.keys.delete(l.code)),n("blur",()=>this.keys.clear());const s=(l,h)=>{const d=h;t.addEventListener(l,d),this.disposers.push(()=>t.removeEventListener(l,d))};s("pointerdown",l=>{if(this.enabled){l.pointerType==="mouse"&&!this.pointerLocked&&this.requestLock(),this.draggingPointer=l.pointerId,this.lastDrag={x:l.clientX,y:l.clientY};try{t.setPointerCapture(l.pointerId)}catch{}}}),s("pointermove",l=>{if(this.enabled){if(this.pointerLocked){this.cameraDrag.x+=(l.movementX||0)*this.sensitivity,this.cameraDrag.y+=(l.movementY||0)*this.sensitivity;return}this.draggingPointer===l.pointerId&&(this.cameraDrag.x+=(l.clientX-this.lastDrag.x)*this.sensitivity,this.cameraDrag.y+=(l.clientY-this.lastDrag.y)*this.sensitivity,this.lastDrag={x:l.clientX,y:l.clientY})}});const r=l=>{this.draggingPointer===l.pointerId&&(this.draggingPointer=null)};s("pointerup",r),s("pointercancel",r);const a=l=>{this.enabled&&(l.preventDefault(),this.cameraZoom+=Math.sign(l.deltaY))};t.addEventListener("wheel",a,{passive:!1}),this.disposers.push(()=>t.removeEventListener("wheel",a));const c=()=>{const l=document,h=(l.pointerLockElement??l.webkitPointerLockElement)===t;if(h!==this.pointerLocked){if(this.pointerLocked=h,this.cameraDrag.x=0,this.cameraDrag.y=0,h){if(this.draggingPointer!==null)try{t.releasePointerCapture?.(this.draggingPointer)}catch{}this.draggingPointer=null}for(const d of[...this.lockListeners])d(h)}};document.addEventListener("pointerlockchange",c),document.addEventListener("webkitpointerlockchange",c),this.disposers.push(()=>{document.removeEventListener("pointerlockchange",c),document.removeEventListener("webkitpointerlockchange",c)})}canvas;sensitivity;state={moveX:0,moveZ:0,run:!1,jumpQueued:!1,jumpHeld:!1};touch={x:0,y:0,run:!1,jumpQueued:!1,jumpHeld:!1};cameraDrag={x:0,y:0};cameraZoom=0;pointerLocked=!1;enabled=!0;pauseQueued=!1;keys=new Set;disposers=[];draggingPointer=null;lastDrag={x:0,y:0};lockListeners=[];padPausePrev=!1;requestLock(){if(this.pointerLocked||!this.enabled)return;const t=this.canvas;try{const e=typeof t.requestPointerLock=="function"?t.requestPointerLock():t.webkitRequestPointerLock?.();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}exitLock(){if(!this.pointerLocked)return;const t=document;try{typeof t.exitPointerLock=="function"?t.exitPointerLock():t.webkitExitPointerLock?.()}catch{}}onLockChange(t){return this.lockListeners.push(t),()=>{const e=this.lockListeners.indexOf(t);e>=0&&this.lockListeners.splice(e,1)}}setEnabled(t){this.enabled=t,t?this.padPausePrev=!0:(this.keys.clear(),this.draggingPointer=null,this.cameraDrag.x=0,this.cameraDrag.y=0,this.cameraZoom=0,this.touch.x=0,this.touch.y=0,this.touch.run=!1,this.touch.jumpQueued=!1,this.touch.jumpHeld=!1,this.state.moveX=0,this.state.moveZ=0,this.state.run=!1,this.state.jumpQueued=!1,this.state.jumpHeld=!1,this.pauseQueued=!1)}poll(t,e){const n=this.keys;let s=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyS")||n.has("ArrowDown")?1:0)-(n.has("KeyW")||n.has("ArrowUp")?1:0);const o=navigator.getGamepads?.()[0]??navigator.getGamepads?.().find(Boolean);if(o){const l=u=>Math.abs(u)<.18?0:u;s+=l(o.axes[0]??0),r+=l(o.axes[1]??0);const h=l(o.axes[2]??0),d=l(o.axes[3]??0);(h||d)&&e(h*240*t*this.sensitivity,d*240*t*this.sensitivity),o.buttons[0]?.pressed&&(this.state.jumpQueued=!0)}const a=!!o?.buttons[9]?.pressed;a&&!this.padPausePrev&&(this.pauseQueued=!0),this.padPausePrev=a,s+=this.touch.x,r+=this.touch.y;const c=Math.hypot(s,r);c>1&&(s/=c,r/=c),this.state.moveX=s,this.state.moveZ=r,this.state.run=n.has("ShiftLeft")||n.has("ShiftRight")||this.touch.run||!!o?.buttons[7]?.pressed,this.touch.jumpQueued&&(this.state.jumpQueued=!0,this.touch.jumpQueued=!1),this.state.jumpHeld=n.has("Space")||this.touch.jumpHeld||!!o?.buttons[0]?.pressed,(this.cameraDrag.x||this.cameraDrag.y)&&(e(this.cameraDrag.x,this.cameraDrag.y),this.cameraDrag.x=0,this.cameraDrag.y=0)}consumeJump(){const t=this.state.jumpQueued;return this.state.jumpQueued=!1,t}consumePause(){const t=this.pauseQueued;return this.pauseQueued=!1,t}dispose(){this.exitLock(),this.disposers.forEach(t=>t()),this.disposers=[],this.lockListeners=[]}}class P_{constructor(t,e){this.input=e,this.root=document.createElement("div"),this.root.className="touch-controls",this.root.innerHTML=`
      <div class="joy-base"><div class="joy-knob"></div></div>
      <div class="touch-btns">
        <button class="tbtn tbtn-run" aria-label="Run">RUN</button>
        <button class="tbtn tbtn-jump" aria-label="Jump">JUMP</button>
      </div>`,t.appendChild(this.root);const n=this.root.querySelector(".joy-base");this.knob=this.root.querySelector(".joy-knob"),this.runBtn=this.root.querySelector(".tbtn-run");const s=u=>Math.max(12,u.width*.3),r=(u,f)=>{this.knob.style.transform=`translate(calc(-50% + ${u}px), calc(-50% + ${f}px))`},o=u=>{const f=n.getBoundingClientRect(),g=s(f);let _=u.clientX-(f.left+f.width/2),m=u.clientY-(f.top+f.height/2);const p=Math.hypot(_,m);p>g&&(_=_/p*g,m=m/p*g),r(_,m),this.input.touch.x=_/g,this.input.touch.y=m/g},a=u=>{this.joyId===u&&(this.joyId=null,this.input.touch.x=0,this.input.touch.y=0,r(0,0))},c=(u,f,g)=>{u.addEventListener(f,g),this.disposers.push(()=>u.removeEventListener(f,g))};c(n,"pointerdown",u=>{this.joyId=u.pointerId,n.setPointerCapture(u.pointerId),o(u)}),c(n,"pointermove",u=>{this.joyId===u.pointerId&&o(u)}),c(n,"pointerup",u=>a(u.pointerId)),c(n,"pointercancel",u=>a(u.pointerId)),c(this.runBtn,"pointerdown",u=>{u.preventDefault(),this.input.touch.run=!0,this.runBtn.classList.add("active")});const l=()=>{this.input.touch.run=!1,this.runBtn.classList.remove("active")};c(this.runBtn,"pointerup",l),c(this.runBtn,"pointercancel",l),c(this.runBtn,"pointerleave",l);const h=this.root.querySelector(".tbtn-jump");c(h,"pointerdown",u=>{u.preventDefault(),this.input.touch.jumpQueued=!0,this.input.touch.jumpHeld=!0});const d=()=>{this.input.touch.jumpHeld=!1};c(h,"pointerup",d),c(h,"pointercancel",d),c(h,"pointerleave",d),this.root.addEventListener("contextmenu",u=>u.preventDefault())}input;root;disposers=[];knob;runBtn;joyId=null;setEnabled(t){t||(this.joyId=null,this.input.touch.x=0,this.input.touch.y=0,this.input.touch.run=!1,this.input.touch.jumpHeld=!1,this.input.touch.jumpQueued=!1,this.knob.style.transform="translate(-50%, -50%)",this.runBtn.classList.remove("active")),this.root.style.display=t?"":"none"}dispose(){this.disposers.forEach(t=>t()),this.root.remove()}}function eu(i,t,e,n){const s=Math.sin(e),r=Math.cos(e);return n.set(-t*s-i*r,0,-t*r+i*s),n.lengthSq()>1&&n.normalize(),n}function Ul(i,t,e,n,s,r,o,a){const l=a.base??0,h=a.minX-.02,d=a.maxX+.02,u=l-.02,f=a.height+.02,g=a.minZ-.02,_=a.maxZ+.02;let m=0,p=o;const x=(y,v,R,E)=>{if(Math.abs(v)<1e-9)return y>=R&&y<=E;let T=(R-y)/v,A=(E-y)/v;if(T>A){const M=T;T=A,A=M}return T>m&&(m=T),A<p&&(p=A),m<=p};return!x(i,n,h,d)||!x(t,s,u,f)||!x(e,r,g,_)?1/0:m}class L_{yaw=Math.PI;pitch=ue.camera.pitch;distance=ue.camera.distance;colliders;groundAt;pos=new B;look=new B;desiredPos=new B;desiredLook=new B;constructor(t=[],e=null){this.colliders=t,this.groundAt=e}applyDrag(t,e){this.yaw-=t*.005,this.pitch=ci.clamp(this.pitch+e*.005,ue.camera.pitchMin,ue.camera.pitchMax)}applyZoom(t){this.distance=ci.clamp(this.distance+t*.9,ue.camera.minDistance,ue.camera.maxDistance)}reset(){this.yaw=Math.PI,this.pitch=ue.camera.pitch,this.distance=ue.camera.distance}moveToWorld(t,e,n){return eu(t,e,this.yaw,n)}update(t,e,n,s=!1){const r=ue.camera,o=Math.cos(this.pitch),a=Math.sin(this.pitch),c=Math.sin(this.yaw),l=Math.cos(this.yaw),h=-l,d=c,u=e.y+r.eyeHeight,f=t,g=f.isPerspectiveCamera?f.aspect:16/9,_=f.isPerspectiveCamera?ci.degToRad(f.fov):Math.PI/3,m=Math.tan(_*.5),p=r.shoulder*ci.clamp((g-.35)/1.15,.4,1);let x=this.distance;for(let v=0;v<3;v++){const R=x*o*m*g;let E=p*R;const T=e.x,A=e.z;if(this.colliders.length&&E>1e-4){let ft=1/0;for(const _t of this.colliders){const xt=Ul(T,u,A,h,0,d,E,_t);xt<ft&&(ft=xt)}ft<E&&(E=Math.max(0,ft-r.collisionPad))}const M=T+h*E,b=A+d*E,P=M-c*o*x;let I=u+a*x;const H=b-l*o*x;if(I=Math.max(I,.4),this.groundAt){const ft=Math.max(this.groundAt(P,H)+.45,ue.world.seaLevel+.3);I<ft&&(I=ft)}if(this.desiredLook.set(M,u,b),this.desiredPos.set(P,I,H),this.colliders.length===0)break;const F=P-M,Y=I-u,U=H-b,G=Math.hypot(F,Y,U);if(G<1e-6)break;const V=F/G,Z=Y/G,J=U/G;let nt=1/0;for(const ft of this.colliders){const _t=Ul(M,u,b,V,Z,J,G,ft);_t<nt&&(nt=_t)}if(nt>=G)break;const lt=Math.max(.05,nt-r.collisionPad);if(lt>=x-1e-4)break;x=lt}const y=x<this.distance-.01;s?(this.pos.copy(this.desiredPos),this.look.copy(this.desiredLook)):(this.pos.lerp(this.desiredPos,y?1:1-Math.exp(-12*n)),this.look.lerp(this.desiredLook,1-Math.exp(-18*n))),t.position.copy(this.pos),t.lookAt(this.look)}}const Fe=120,D_=[[-19500,-9e3],[-12e3,-7700],[-9e3,-6800],[-7e3,-6050],[-6e3,-5600],[-4800,-5450],[-3800,-4800],[-2800,-4050],[-1800,-3250],[-1e3,-2750],[0,-1750],[1500,-1120],[3200,-750],[4600,-560],[5600,-600],[6300,-850],[7500,-1300],[8400,-1380],[9800,-1e3],[10800,-650],[13e3,50],[16e3,550],[19500,900]];function Ye(i){const t=D_,e=t.length;if(i<=t[0][0]){const[d,u]=t[0],[f,g]=t[1];return u+(i-d)/(f-d)*(g-u)}if(i>=t[e-1][0]){const[d,u]=t[e-2],[f,g]=t[e-1];return g+(i-f)/(f-d)*(g-u)}let n=0;for(;n<e-2&&t[n+1][0]<i;)n++;const s=t[Math.max(0,n-1)],r=t[n],o=t[n+1],a=t[Math.min(e-1,n+2)],c=(i-r[0])/(o[0]-r[0]),l=c*c,h=l*c;return .5*(2*r[1]+(-s[1]+o[1])*c+(2*s[1]-5*r[1]+4*o[1]-a[1])*l+(-s[1]+3*r[1]-3*o[1]+a[1])*h)}const Oe={x:10,z:60,yaw:Math.PI},ys={x:0,z:42,clear:222},I_=4.7,xn=[{id:"tahrir",name:"Tahrir Square",x:0,z:0,radius:320,elevation:4.74,style:"civic",block:96,angle:0,density:.55,lots:2,blurb:"The beating heart of east Baghdad — Freedom Monument and the plaza where every patrol starts."},{id:"saadoon",name:"Al-Saadoon",x:960,z:640,radius:1060,elevation:4.74,style:"midrise",block:92,angle:.06,density:.82,blurb:"Commercial quarter east of Tahrir Square — mid-rise offices, cafés and busy cross streets."},{id:"rusafa",name:"Rusafa",x:-1488,z:-1225,radius:1850,elevation:4.76,style:"old",block:58,angle:.1,density:.86,blurb:"Historic east-bank quarter of Abbasid palaces, book markets and narrow shaded lanes."},{id:"karkh",name:"Al-Karkh",x:-2418,z:1447,radius:2350,elevation:4.78,style:"civic",block:120,angle:0,density:.6,lots:1,blurb:"West-bank government quarter — the Green Zone, palaces and broad ceremonial avenues."},{id:"karrada",name:"Karrada",x:1860,z:3228,radius:2500,elevation:4.72,style:"midrise",block:88,angle:.08,density:.8,blurb:"Dense peninsula district inside the Tigris bend — apartment blocks, bakeries and riverside cafés."},{id:"adhamiya",name:"Adhamiya",x:-4186,z:-4787,radius:1700,elevation:4.68,style:"old",block:58,angle:-.12,density:.82,blurb:"North-east old town around the Abu Hanifa Mosque, facing Kadhimiya across the Tigris."},{id:"kadhimiya",name:"Kadhimiya",x:-6883,z:-5677,radius:2150,elevation:4.7,style:"old",block:58,angle:.14,density:.86,blurb:"North-west holy city quarter surrounding the golden-domed Kadhimiya Shrine."},{id:"mansour",name:"Al-Mansour",x:-7162,z:1336,radius:2800,elevation:4.82,style:"modern",block:130,angle:.06,density:.62,blurb:"West Baghdad district of towers, embassies and wide boulevards around Baghdad Tower."},{id:"hurriya",name:"Al-Hurriya",x:-9673,z:-6011,radius:2250,elevation:4.74,style:"dense",block:64,angle:-.1,density:.8,blurb:"North-western residential sprawl of tight streets and neighbourhood markets."},{id:"sadr",name:"Sadr City",x:5209,z:-7013,radius:4100,elevation:4.68,style:"dense",block:64,angle:.04,density:.86,blurb:"Sprawling north-eastern grid of tight streets and bustling neighbourhood markets."},{id:"newbaghdad",name:"New Baghdad",x:6325,z:1225,radius:2500,elevation:4.76,style:"modern",block:130,angle:.09,density:.64,blurb:"Eastern commercial quarter of mid-rise offices, malls and apartment blocks."},{id:"zawra",name:"Zawra Park",x:-4465,z:334,radius:900,elevation:4.8,style:"park",block:60,angle:0,density:.05,blurb:"The capital’s green lung — lawns, a great fountain and the Victory Arch parade ground."},{id:"jadriya",name:"Al-Jadriya",x:-2697,z:6234,radius:1900,elevation:4.72,style:"villa",block:72,angle:.1,density:.58,blurb:"Riverside university district on the west bank, home to the Baghdad University campus."},{id:"dora",name:"Al-Dora",x:-1767,z:10687,radius:2800,elevation:4.7,style:"villa",block:72,angle:-.07,density:.52,blurb:"Southern residential and industrial district along the Tigris refinery road."},{id:"airport",name:"Baghdad Airport",x:-16370,z:7458,radius:2900,elevation:5.4,style:"airport",block:60,angle:0,density:.05,blurb:"Western gateway — 4 km runway, terminal hall and control tower on the desert plateau."},{id:"yarmouk",name:"Al-Yarmouk",x:-5302,z:3228,radius:2100,elevation:4.8,style:"modern",block:120,angle:.05,density:.6,blurb:"West-baghdad residential and commercial quarter beside the airport expressway."},{id:"bayaa",name:"Al-Bayaa",x:-1581,z:5121,radius:1750,elevation:4.72,style:"dense",block:64,angle:.12,density:.78,blurb:"Busy south-western neighbourhood of crowded markets and apartment rooftops."},{id:"saidiya",name:"Al-Saidiya",x:-186,z:8238,radius:1800,elevation:4.72,style:"dense",block:64,angle:-.08,density:.74,blurb:"Southern district on the east bank where the Tigris bends toward Dora."},{id:"zafaraniya",name:"Al-Zafaraniya",x:4930,z:6791,radius:2650,elevation:4.72,style:"dense",block:64,angle:.06,density:.78,blurb:"South-eastern working-class sprawl of long avenues and packed housing blocks."},{id:"shula",name:"Al-Shula",x:-7627,z:-3451,radius:1650,elevation:4.76,style:"dense",block:62,angle:-.1,density:.8,blurb:"North-west residential district between Kadhimiya and Hurriya."},{id:"shaab",name:"Al-Sha’ab",x:744,z:-2338,radius:1750,elevation:4.74,style:"dense",block:64,angle:.11,density:.8,blurb:"North-east district of stadiums, colleges and family neighbourhoods."},{id:"andalus",name:"Al-Andalus",x:-6697,z:2115,radius:1600,elevation:4.82,style:"villa",block:72,angle:.04,density:.58,blurb:"Leafy west-baghdad villa quarter between Al-Mansour and Al-Yarmouk."}];function nu(i){if(i.lots)return i.lots;switch(i.style){case"old":case"dense":case"bazaar":return 3;case"midrise":case"modern":case"villa":return 2;case"civic":return 1;default:return 1}}const U_=5.3,kl=Fe+95;function Ci(i,t,e,n){const s=Ye(e);return{id:i,name:t,z:e,westX:Math.round(s-kl),eastX:Math.round(s+kl),width:n,elevation:U_,pad:90}}const hr=[Ci("shuhada","Al-Shuhada Bridge",-1700,24),Ci("aimma","Al-A'imma Bridge",-3600,24),Ci("sarafiya","Al-Sarafiya Bridge",-4700,28),Ci("jumhuriya","Al-Jumhuriya Bridge",-900,26),Ci("sinak","Al-Sinak Bridge",0,28),Ci("jadriya","Al-Jadriya Bridge",6400,26),Ci("dora","Al-Dora Bridge",10800,24)],Ls=[{id:"freedom",name:"Freedom Monument (Nasb al-Hurriyah)",label:"FREEDOM MONUMENT",x:20,z:0,reserve:72,district:"tahrir",blurb:"Jawad Saleem’s 50-metre bronze-and-limestone monument at the heart of Tahrir Square."},{id:"mutanabbi",name:"Mutanabbi Street",label:"MUTANABBI STREET",x:-2100,z:-650,reserve:140,district:"rusafa",blurb:"Baghdad’s famous riverside street of booksellers, cafés and the Friday book market."},{id:"abbasid",name:"Abbasid Palace",label:"ABBASID PALACE",x:-1850,z:-1100,reserve:125,district:"rusafa",blurb:"Twelfth-century brick palace on the Rusafa bank, famed for its muqarnas vaulting."},{id:"abu-hanifa",name:"Abu Hanifa Mosque",label:"ABU HANIFA MOSQUE",x:-3950,z:-4700,reserve:115,district:"adhamiya",blurb:"Landmark mosque of Adhamiya with its great brick dome and tall minaret."},{id:"kadhimiya",name:"Al-Kadhimiya Shrine",label:"KADHIMIYA SHRINE",x:-6600,z:-5500,reserve:250,district:"kadhimiya",blurb:"Golden-domed shrine that anchors north-west Baghdad, ringed by a marble courtyard."},{id:"sadr-market",name:"Sadr City Market",label:"SADR CITY MARKET",x:5e3,z:-6900,reserve:150,district:"sadr",blurb:"Covered neighbourhood market at the centre of Sadr City’s dense grid."},{id:"karrada-bazaar",name:"Karrada Bazaar",label:"KARRADA BAZAAR",x:1900,z:3200,reserve:140,district:"karrada",blurb:"Bustling shopping lanes and late-night kebab stalls in the Tigris bend."},{id:"baghdad-mall",name:"Baghdad Mall",label:"BAGHDAD MALL",x:5200,z:1500,reserve:170,district:"newbaghdad",blurb:"Modern shopping and cinema complex on the New Baghdad road."},{id:"republican-palace",name:"Republican Palace",label:"REPUBLICAN PALACE",x:-1800,z:1500,reserve:210,district:"karkh",blurb:"Grand riverside palace at the centre of the Green Zone."},{id:"baghdad-tower",name:"Baghdad Tower",label:"BAGHDAD TOWER",x:-7100,z:1300,reserve:140,district:"mansour",blurb:"200-metre telecommunications tower with a revolving observation deck over Al-Mansour."},{id:"victory-arch",name:"Victory Arch (Hands of Victory)",label:"VICTORY ARCH",x:-4450,z:380,reserve:180,district:"zawra",blurb:"Monumental crossed swords rising from bronze hands at the Zawra parade ground."},{id:"zawra-fountain",name:"Zawra Fountain",label:"ZAWRA FOUNTAIN",x:-4600,z:100,reserve:100,district:"zawra",blurb:"Great park fountain where families gather on summer evenings."},{id:"hurriya-market",name:"Hurriya Market",label:"HURRIYA MARKET",x:-9673,z:-6011,reserve:140,district:"hurriya",blurb:"Local produce market on the north-west edge of the city."},{id:"university",name:"University of Baghdad",label:"UNIVERSITY OF BAGHDAD",x:-2900,z:6300,reserve:380,district:"jadriya",blurb:"Sprawling campus on the west bank, crowned by its great central dome."},{id:"dora-refinery",name:"Dora Refinery",label:"DORA REFINERY",x:-2100,z:10700,reserve:360,district:"dora",blurb:"Oil refinery and storage tanks that dominate the southern skyline."},{id:"airport-terminal",name:"Baghdad International Airport",label:"BAGHDAD AIRPORT",x:-15400,z:7460,reserve:560,district:"airport",blurb:"Terminal hall and control tower beside the 4 km main runway."},{id:"al-shaheed",name:"Al-Shaheed Monument",label:"AL-SHAHEED MONUMENT",x:3300,z:-1500,reserve:200,district:"shaab",blurb:"The split turquoise dome of the Martyr’s Monument rising from an artificial lake."},{id:"al-mustansiriya",name:"Al-Mustansiriya Madrasa",label:"AL-MUSTANSIRIYA",x:-2050,z:-1e3,reserve:145,district:"rusafa",blurb:"Thirteenth-century Abbasid school on the Tigris, a masterpiece of brickwork."},{id:"firdos",name:"Firdos Square",label:"FIRDOS SQUARE",x:860,z:1580,reserve:115,district:"tahrir",blurb:"Central roundabout and plaza on the road to Karrada and New Baghdad."}],qr=(i,t,e)=>i<t?t:i>e?e:i,Yn=(i,t,e)=>i+(t-i)*e;function ln(i,t,e){const n=qr((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Nr(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e|0,2246822519);return n=Math.imul(n^n>>>13,1274126177),n=Math.imul(n^n>>>15,2246822519),((n^n>>>16)>>>0)/4294967296}function be(i,t,e,n){let s=Math.imul(i|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1442695041)^Math.imul(n|0,1274126177);return s=Math.imul(s^s>>>13,1274126177),s=Math.imul(s^s>>>16,2246822519),((s^s>>>16)>>>0)/4294967296}function k_(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=Nr(n,s,e),h=Nr(n+1,s,e),d=Nr(n,s+1,e),u=Nr(n+1,s+1,e);return Yn(Yn(l,h,a),Yn(d,u,a),c)}function Ms(i,t,e,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=k_(i*r,t*r,e+c*101)*s,a+=s,s*=.5,r*=2.03;return o/a}const ec={old:[12950122,12092501,13808776,11040591,14467738,12554083,13215613],dense:[12824985,11771784,13481871,11113079,12559486,13746084,10324594],modern:[13616562,14472647,12102806,10466498,13087118,11123140,12564134],midrise:[13483942,12364172,14076339,11772292,12890515,11113336],villa:[14799282,14136203,15326919,13476474,14468770,13086088],civic:[14208181,13286561,14603456,12168339,13023389],park:[13483940],airport:[13817560,12370887],bazaar:[13209418,11883055,14267788,11040591,3046763,14725978]},Ri={wetSand:12100990,sand:13218696,scrub:10722155,dryGrass:10263139,park:7311189};function Ai(i,t){const e=i>>16&255,n=i>>8&255,s=i&255,r=1+t,o=qr(Math.round(e*r),0,255),a=qr(Math.round(n*r),0,255),c=qr(Math.round(s*r),0,255);return o<<16|a<<8|c}function ii(i,t,e){const n=i>>16&255,s=i>>8&255,r=i&255,o=t>>16&255,a=t>>8&255,c=t&255,l=Math.round(n+(o-n)*e),h=Math.round(s+(a-s)*e),d=Math.round(r+(c-r)*e);return l<<16|h<<8|d}function N_(i,t,e,n,s,r){const o=s-e,a=r-n,c=o*o+a*a;let l=c>1e-9?((i-e)*o+(t-n)*a)/c:0;return l=l<0?0:l>1?1:l,Math.hypot(i-(e+o*l),t-(n+a*l))}function F_(i,t,e){let n=1/0;for(let s=0;s+1<e.length;s++){const r=N_(i,t,e[s][0],e[s][1],e[s+1][0],e[s+1][1]);r<n&&(n=r)}return n}function po(i){switch(i){case"old":case"bazaar":return 9;case"dense":return 10;case"midrise":return 12;case"modern":case"civic":return 18;case"villa":return 14;case"park":return 7;case"airport":return 12;default:return 12}}const O_=[{name:"Airport Highway",kind:"highway",width:32,points:[[-15400,7460],[-12800,6400],[-9200,4900],[-5302,3228],[-3600,2200],[-2418,1447]]},{name:"Airport–Mansour Road",kind:"highway",width:28,points:[[-15400,7460],[-12300,4500],[-9500,2800],[-7162,1336]]},{name:"Dora–Airport Road",kind:"highway",width:28,points:[[-1767,10687],[-5200,10200],[-9500,9200],[-13e3,8600],[-15400,7460]]},{name:"Karkh–Mansour Boulevard",kind:"arterial",width:26,points:[[-2418,1447],[-4300,1300],[-5600,1200],[-7162,1336]]},{name:"Mansour–Andalus–Yarmouk Road",kind:"arterial",width:22,points:[[-7162,1336],[-6697,2115],[-5302,3228]]},{name:"Mansour–Hurriya Road",kind:"ring",width:26,points:[[-7162,1336],[-8400,-800],[-7627,-3451],[-8600,-4900],[-9673,-6011]]},{name:"Hurriya–Kadhimiya Road",kind:"arterial",width:22,points:[[-9673,-6011],[-8300,-5900],[-6883,-5677]]},{name:"Kadhimiya–Shula Road",kind:"arterial",width:20,points:[[-6883,-5677],[-7300,-4500],[-7627,-3451]]},{name:"Zawra–Kadhimiya Road",kind:"arterial",width:24,points:[[-4465,334],[-5200,-600],[-5900,-2500],[-6883,-5677]]},{name:"Karkh–Zawra Road",kind:"arterial",width:24,points:[[-2418,1447],[-3300,1e3],[-4465,334]]},{name:"Zawra–Mansour Road",kind:"arterial",width:22,points:[[-4465,334],[-5900,800],[-7162,1336]]},{name:"Tahrir–Shaab–Sadr Road",kind:"arterial",width:24,points:[[0,0],[744,-900],[744,-2338],[1600,-4200],[3400,-5800],[5209,-7013]]},{name:"Sadr–New Baghdad Road",kind:"arterial",width:26,points:[[5209,-7013],[6900,-4600],[7200,-1800],[6325,1225]]},{name:"New Baghdad–Karrada Road",kind:"arterial",width:24,points:[[6325,1225],[4600,2300],[1860,3228]]},{name:"Karrada–Saidiya Road",kind:"arterial",width:20,points:[[1860,3228],[1400,5200],[500,7e3],[-186,8238]]},{name:"Sadr–Zafaraniya Road",kind:"arterial",width:22,points:[[5209,-7013],[6900,-4600],[7400,-1800],[6800,1500],[5800,4200],[4930,6791]]},{name:"Saidiya–Zafaraniya Road",kind:"arterial",width:22,points:[[-186,8238],[2400,7600],[4930,6791]]},{name:"Karkh–Jadriya Road",kind:"arterial",width:24,points:[[-2418,1447],[-2800,3400],[-1581,5121],[-2697,6234]]},{name:"Jadriya–Dora Road",kind:"arterial",width:22,points:[[-2697,6234],[-2500,8400],[-1767,10687]]},{name:"Bayaa–Jadriya Road",kind:"arterial",width:20,points:[[-1581,5121],[-2200,5650],[-2697,6234]]},{name:"Saidiya–Karrada Road",kind:"arterial",width:20,points:[[-186,8238],[500,7e3],[1400,5200]]},{name:"East Ring Road",kind:"ring",width:32,points:[[2400,-9300],[5400,-8500],[8200,-5400],[8800,-1800],[8500,1500],[7400,4800],[5800,7600],[3e3,9e3],[600,9300],[-800,9800]]},{name:"West Ring Road",kind:"ring",width:28,points:[[-7600,-9200],[-10300,-8300],[-11800,-6900],[-12500,-4500],[-13500,-500],[-12800,3500],[-11500,7e3],[-9500,9200]]},{name:"Adhamiya–Sadr Road",kind:"arterial",width:22,points:[[-4186,-4787],[-1500,-5800],[1800,-6300],[5209,-7013]]},{name:"Tahrir–Firdos–Karrada Road",kind:"arterial",width:20,points:[[0,0],[790,1500],[1300,2600],[1860,3228]]},{name:"Tahrir–Saadoon Avenue",kind:"arterial",width:24,points:[[70,-8],[240,-8],[960,640],[1280,1e3],[1420,1650],[1500,2400],[1860,3228]]},{name:"Tahrir–Rusafa Road",kind:"arterial",width:20,points:[[-70,-8],[-165,-8],[-640,-470],[-1488,-1225]]},{name:"Mutanabbi Street",kind:"path",width:16,district:"rusafa",points:[[-2240,-650],[-1800,-650]]},{name:"Runway 15/33",kind:"runway",width:45,points:[[-16850,5620],[-15890,9300]]}],z_=(i,t)=>i>=Ye(t)?1:-1,B_=640;function us(i,t){let e=Ye(i)+t*B_;for(let n=0;n<4;n++){let s=!1;for(const r of Ls){if(Math.abs(i-r.z)>r.reserve+36)continue;const o=r.reserve+26;Math.abs(e-r.x)<o&&(e=t>0?Math.max(e,r.x+o):Math.min(e,r.x-o),s=!0)}if(!s)break}return e}function Fr(i,t,e,n,s){const r=Math.max(1,Math.ceil(Math.hypot(e-i,n-t)/14));for(let o=0;o<=r;o++){const a=o/r,c=i+(e-i)*a,l=t+(n-t)*a,h=Ye(l);if((c-h)*s<=0||Math.abs(c-h)<Fe+46)return!1}return!0}function H_(i,t,e,n,s){const r=[];let o=i,a=t;const c=(u,f)=>{const g=Math.round(u),_=Math.round(f),m=r[r.length-1];(!m||Math.hypot(m[0]-g,m[1]-_)>1)&&r.push([g,_])};c(o,a),o=us(a,e),c(o,a);let l=s;if(!Fr(o,a,n,s,e)||!Fr(us(s,e),s,n,s,e)){let u=!1;for(let f=1;f<=18&&!u;f++)for(const g of[f*90,-f*90]){const _=s+g,m=us(_,e);if(Fr(m,_,n,s,e)){let p=!0;const x=Math.max(1,Math.ceil(Math.abs(_-a)/60));for(let y=1;y<x;y++){const v=a+(_-a)*y/x;if(!Fr(us(v,e),v,us(v+5,e),v+5,e)){p=!1;break}}if(p){l=_,u=!0;break}}}}const h=l-a,d=Math.max(1,Math.ceil(Math.abs(h)/60));for(let u=1;u<=d;u++){const f=a+h*u/d;c(us(f,e),f)}return c(n,s),r}function G_(){const i=[];for(const t of hr)for(const e of[-1,1]){const n=e<0?t.westX:t.eastX,s=xn.filter(r=>z_(r.x,r.z)===e).map(r=>({d:r,dist:Math.hypot(r.x-n,r.z-t.z)})).sort((r,o)=>r.dist-o.dist).slice(0,2);for(let r=0;r<s.length;r++){const o=s[r].d,a=H_(n,t.z,e,o.x,o.z);i.push({name:`${t.name} Approach (${r+1})`,kind:"arterial",width:20,points:a})}}return i}function V_(){return hr.map(i=>({name:i.name,kind:"bridge",width:i.width,points:[[i.westX,i.z],[i.eastX,i.z]]}))}function W_(){const r=[];for(let o=0;o<=36;o++){const a=o/36*Math.PI*2;r.push([Math.round((0+Math.cos(a)*80)*10)/10,Math.round((38+Math.sin(a)*96)*10)/10])}return{name:"Tahrir Plaza Ring",kind:"arterial",width:16,district:"tahrir",points:r}}const sr=[...O_.map(i=>({...i,points:i.points.map(([t,e])=>[t,e])})),W_(),...G_(),...V_()],X_=sr.map(i=>{let t=1/0,e=-1/0,n=1/0,s=-1/0;for(const[r,o]of i.points)r<t&&(t=r),r>e&&(e=r),o<n&&(n=o),o>s&&(s=o);return{minX:t,maxX:e,minZ:n,maxZ:s}});function Cc(i,t){let e=1/0;for(let n=0;n<sr.length;n++){const s=sr[n],r=X_[n],o=s.width/2+(e===1/0?220:Math.max(0,e));if(i<r.minX-o||i>r.maxX+o||t<r.minZ-o||t>r.maxZ+o)continue;const a=F_(i,t,s.points)-s.width/2;a<e&&(e=a)}return e}function iu(i,t,e,n,s,r,o,a){let c=-1/0,l=1/0;const h=(d,u)=>{if(Math.abs(d)<1e-9)return u>=0;const f=u/d;if(d<0){if(f>l)return!1;f>c&&(c=f)}else{if(f<c)return!1;f<l&&(l=f)}return!0};return!h(-e,i-s)||!h(e,r-i)||!h(-n,t-o)||!h(n,a-t)||c>l?null:[c,l]}function $_(i,t,e,n){const s=[];for(const r of sr){if(r.kind==="bridge")continue;let o=[];const a=()=>{o.length>=2&&s.push({...r,points:o}),o=[]};for(let c=0;c+1<r.points.length;c++){const[l,h]=r.points[c],[d,u]=r.points[c+1],f=d-l,g=u-h,_=iu(l,h,f,g,i,t,e,n);if(!_){a();continue}const[m,p]=_;if(p-m<1e-6){a();continue}const x=[l+f*m,h+g*m],y=[l+f*p,h+g*p];if(o.length&&Math.abs(m)<1e-6){const v=o[o.length-1];if(Math.hypot(v[0]-x[0],v[1]-x[1])<.02){if(o.push(y),Math.abs(p-1)<1e-6)continue;a();continue}}a(),o=[x,y],Math.abs(p-1)>1e-6&&a()}a()}return s}function mo(i){return!(i.id==="tahrir"||i.id==="airport")}const Y_=(i,t,e,n)=>{if(Math.hypot(e-t.x,n-t.z)>t.radius*.93||i.meshHeightAt(e,n)<1.5||Math.abs(e-Ye(n))<Fe+55||Math.hypot(e-Oe.x,n-Oe.z)<48||Math.hypot(e-ys.x,n-ys.z)<ys.clear)return!1;for(const s of Ls)if(Math.hypot(e-s.x,n-s.z)<s.reserve+2)return!1;return!0};function q_(i,t,e,n,s,r){const o=[],a=i.radius*.95,c=Math.max(e,Math.min(i.x,n)),l=Math.max(s,Math.min(i.z,r));if(Math.hypot(c-i.x,l-i.z)>a+8)return o;const h=i.style,d=h==="park"?i.block*1.7:i.block,u=po(h),f=h==="park"?"path":"street",g=Math.ceil(i.radius*.95/d)+1,_=Math.cos(i.angle),m=Math.sin(i.angle);let p=1/0,x=-1/0,y=1/0,v=-1/0;for(const[R,E]of[[e,s],[n,s],[n,r],[e,r]]){const T=R-i.x,A=E-i.z,M=T*_+A*m,b=-T*m+A*_;M<p&&(p=M),M>x&&(x=M),b<y&&(y=b),b>v&&(v=b)}for(const R of[0,1]){const E=R===0?y:p,T=R===0?v:x,A=Math.ceil((E-d)/d),M=Math.floor((T+d)/d);for(let b=A;b<=M;b++){const P=b*d,I=R===1?P:0,H=R===0?P:0,F=i.x+I*_-H*m,Y=i.z+I*m+H*_,U=R===0?_:-m,G=R===0?m:_,V=iu(F,Y,U,G,e,n,s,r);if(!V)continue;const[Z,J]=V,nt=J-Z;if(nt<4)continue;const lt=Math.max(1,Math.ceil(nt/16));let ft=[];const _t=()=>{if(ft.length>=2){const xt=ft[0],k=ft[ft.length-1];Math.hypot(k[0]-xt[0],k[1]-xt[1])>=18&&o.push({name:`${i.name} ${h==="park"?"Walk":R===0?"Street":"Avenue"} ${b+g}`,kind:f,width:u,district:i.id,points:[xt,k]})}ft=[]};for(let xt=0;xt<=lt;xt++){const k=Z+nt*xt/lt,w=F+U*k,W=Y+G*k;Y_(t,i,w,W)?ft.push([Math.round(w*100)/100,Math.round(W*100)/100]):_t()}_t()}}return o}function j_(i,t,e,n,s){const r=[];for(const o of xn)mo(o)&&r.push(...q_(o,i,t,e,n,s));return r}const si=new ce;new ce;class ao{pos=[];nrm=[];col=[];idx=[];quad(t,e,n,s,r,o,a,c,l,h,d,u,f,g=1,_=0,m=1,p=0){const x=this.pos.length/3;si.set(f);for(const[y,v,R]of[[t,e,n],[s,r,o],[a,c,l],[h,d,u]])this.pos.push(y,v,R),this.nrm.push(_,m,p),this.col.push(si.r*g,si.g*g,si.b*g);this.idx.push(x,x+1,x+2,x,x+2,x+3)}tri(t,e,n,s,r,o,a,c,l,h,d=1,u=0,f=1,g=0){const _=this.pos.length/3;si.set(h);for(const[m,p,x]of[[t,e,n],[s,r,o],[a,c,l]])this.pos.push(m,p,x),this.nrm.push(u,f,g),this.col.push(si.r*d,si.g*d,si.b*d);this.idx.push(_,_+1,_+2)}box(t,e,n,s,r,o,a,c={}){const l=c.rotY??0,h=Math.cos(l),d=Math.sin(l),u=(T,A,M)=>{const b=T*h-M*d,P=T*d+M*h;return[t+b,A,n+P]},f=s/2,g=o/2,_=e+r,m=c.topColor??a,p=(T,A,M,b,P,I,H,F,Y)=>this.quad(T[0],T[1],T[2],A[0],A[1],A[2],M[0],M[1],M[2],b[0],b[1],b[2],P,I,H,F,Y),x=(T,A)=>[T*h-A*d,T*d+A*h],y=x(1,0),v=x(-1,0),R=x(0,1),E=x(0,-1);p(u(f,e,-g),u(f,_,-g),u(f,_,g),u(f,e,g),a,.86,y[0],0,y[1]),p(u(-f,e,g),u(-f,_,g),u(-f,_,-g),u(-f,e,-g),a,.8,v[0],0,v[1]),p(u(f,e,g),u(f,_,g),u(-f,_,g),u(-f,e,g),a,.9,R[0],0,R[1]),p(u(-f,e,-g),u(-f,_,-g),u(f,_,-g),u(f,e,-g),a,.74,E[0],0,E[1]),p(u(-f,_,-g),u(-f,_,g),u(f,_,g),u(f,_,-g),m,1,0,1,0),p(u(-f,e,-g),u(f,e,-g),u(f,e,g),u(-f,e,g),a,.55,0,-1,0)}groundQuad(t,e,n,s,r,o,a,c,l,h,d=1){this.quad(t,l,e,n,l,s,r,l,o,a,l,c,h,d,0,1,0)}get isEmpty(){return this.idx.length===0}build(){const t=new vn;return t.setAttribute("position",new Ee(this.pos,3)),t.setAttribute("normal",new Ee(this.nrm,3)),t.setAttribute("color",new Ee(this.col,3)),t.setIndex(this.idx),t.computeBoundingSphere(),t}}const Nl=new Map;function Je(i,t={}){const e=t.rough??.92,n=t.metal??0,s=t.emissive??0,r=`${i}|${e}|${n}|${s}|${t.transparent?1:0}|${t.opacity??1}`,o=Nl.get(r);if(o)return o;const a=new _i({color:i,roughness:e,metalness:n,emissive:s,transparent:t.transparent??!1,opacity:t.opacity??1});return Nl.set(r,a),a}function In(i,t,e,n=0,s=0,r=0,o={}){const a=new le(t,e);return a.position.set(n,s,r),o.rotY&&(a.rotation.y=o.rotY),o.rx&&(a.rotation.x=o.rx),o.rz&&(a.rotation.z=o.rz),a.castShadow=o.cast??!0,a.receiveShadow=o.receive??!1,i.add(a),a}const Sn=ue.world.chunkSize,sn=(i,t,e)=>t+i*(e-t);function Z_(i,t,e,n,s){switch(i){case"old":return{w:t*sn(e,.78,.97),d:t*sn(n,.74,.95),h:6.5+s*7+(e<.12?3:0)};case"dense":return{w:t*sn(e,.8,.98),d:t*sn(n,.76,.96),h:8+s*11+(e<.1?5:0)};case"midrise":return{w:t*sn(e,.8,.97),d:t*sn(n,.75,.95),h:14+s*24+(e<.12?12:0)};case"modern":{const o=n<.46?32+s*68+(e<.18?35:0):18+s*30;return{w:t*sn(e,.74,.95),d:t*sn(s,.68,.92),h:o}}case"civic":return{w:t*sn(e,.82,.97),d:t*sn(n,.7,.92),h:12+s*18};case"villa":return{w:t*sn(e,.55,.8),d:t*sn(n,.55,.8),h:5.5+s*3.5};case"bazaar":return{w:t*sn(e,.84,.98),d:t*sn(n,.78,.96),h:7+s*8};default:return{w:t*.8,d:t*.8,h:6}}}function K_(i,t,e,n,s){if(i.meshHeightAt(e,n)<1.5||Math.abs(e-Ye(n))<Fe+85||e>=Ye(n)!=t.x>=Ye(t.z)||Math.hypot(e-Oe.x,n-Oe.z)<70+s||Math.hypot(e-ys.x,n-ys.z)<ys.clear+s)return!1;for(const r of Ls)if(Math.hypot(e-r.x,n-r.z)<r.reserve+s*.82)return!1;if(Cc(e,n)<s+4)return!1;for(const r of hr)if(e>r.westX-50&&e<r.eastX+50&&Math.abs(n-r.z)<r.width/2+s+8)return!1;return!0}function su(i,t,e,n,s,r,o,a,c){const l=Ai(t[Math.floor(a*t.length)%t.length],(c-.5)*.14),h=s+o.h,d=Math.cos(r),u=Math.sin(r),f=i.builder;if(f){if(f.box(e,s-1.5,n,o.w,o.h+1.5,o.d,l,{rotY:r,topColor:Ai(l,.08)}),c<.58){const g=Math.min(o.w*.28,3.2+o.h*.12),_=Math.min(o.d*.28,3+o.h*.1),m=1.5+(o.h>28?3.2:1.6)*a,p=(a-.5)*(o.w-g-1.5),x=(c-.3)*(o.d-_-1.5),y=p*d-x*u,v=p*u+x*d;f.box(e+y,h,n+v,g,m,_,Ai(l,-.08),{rotY:r,topColor:Ai(l,.18)})}if(o.h>46){const g=o.h*(.16+a*.12),_=o.w*.68,m=o.d*.68;f.box(e,h,n,_,g,m,Ai(l,.05),{rotY:r,topColor:Ai(l,.12)}),f.box(e,h+g,n,_*.5,g*.65,m*.5,Ai(l,.1),{rotY:r})}}if(i.colliders){const g=o.w/2*Math.abs(d)+o.d/2*Math.abs(u),_=o.w/2*Math.abs(u)+o.d/2*Math.abs(d);i.colliders.push({minX:e-g,maxX:e+g,minZ:n-_,maxZ:n+_,height:h,base:s-1.5,kind:"building",color:l})}i.footprints&&i.footprints.push({x:e,z:n,w:o.w,d:o.d,rot:r,height:o.h,color:l})}function ru(i,t,e,n,s){const r=ec.civic,o=[];for(const a of[-50,-8,34,76,118])o.push({x:126,z:a,w:34,d:36,h:46}),o.push({x:-118,z:a,w:34,d:36,h:38});for(const a of[-80,-38,4,46,88])o.push({x:a,z:-96,w:36,d:34,h:40}),o.push({x:a,z:176,w:38,d:34,h:34});o.push({x:-118,z:-96,w:36,d:36,h:52}),o.push({x:126,z:-96,w:36,d:36,h:64}),o.push({x:-118,z:176,w:36,d:36,h:42}),o.push({x:126,z:176,w:38,d:38,h:72});for(let a=0;a<o.length;a++){const c=o[a];if(Math.floor(c.x/Sn)!==e||Math.floor(c.z/Sn)!==n)continue;const l=be(a,41,7,s),h=t.meshHeightAt(c.x,c.z),d=t.meshHeightAt(c.x+c.w/2,c.z+c.d/2);h<1.5||d<1.5||Cc(c.x,c.z)<Math.hypot(c.w,c.d)*.5+3||su(i,r,c.x,c.z,h,0,{w:c.w,d:c.d,h:c.h*(.82+l*.36)},l,be(a,43,7,s))}}function ou(i,t,e,n,s){const r=e*Sn,o=r+Sn,a=n*Sn,c=a+Sn;for(let l=0;l<xn.length;l++){const h=xn[l];if(h.id==="tahrir"||h.style==="park"||h.style==="airport"||!mo(h))continue;const d=h.radius*.94,u=Math.max(r,Math.min(h.x,o)),f=Math.max(a,Math.min(h.z,c));if(Math.hypot(u-h.x,f-h.z)>d+h.block)continue;const g=ec[h.style]??ec.old,_=nu(h),m=h.block,p=h.style==="villa"?4:h.style==="modern"||h.style==="civic"||h.style==="midrise"?3:1.5,x=Math.max(8,m-po(h.style)-6),y=x/_,v=Math.max(4,y-p),R=.32+h.density*.66,E=Math.cos(h.angle),T=Math.sin(h.angle);let A=1/0,M=-1/0,b=1/0,P=-1/0;for(const[U,G]of[[r,a],[o,a],[o,c],[r,c]]){const V=U-h.x,Z=G-h.z,J=V*E+Z*T,nt=-V*T+Z*E;J<A&&(A=J),J>M&&(M=J),nt<b&&(b=nt),nt>P&&(P=nt)}const I=Math.floor((A-m)/m),H=Math.ceil((M+m)/m),F=Math.floor((b-m)/m),Y=Math.ceil((P+m)/m);for(let U=F;U<=Y;U++)for(let G=I;G<=H;G++){const V=(G+.5)*m,Z=(U+.5)*m,J=h.x+V*E-Z*T,nt=h.z+V*T+Z*E;if(!(Math.hypot(J-h.x,nt-h.z)-m*.72>d))for(let lt=0;lt<_;lt++)for(let ft=0;ft<_;ft++){const _t=G*_+ft+16384,xt=U*_+lt+16384;if(be(_t,xt,l*7+1,s)>R)continue;const k=be(_t,xt,l*7+2,s),w=be(_t,xt,l*7+3,s),W=be(_t,xt,l*7+4,s),K=((ft+.5)/_-.5)*x+(k-.5)*y*.08,Q=((lt+.5)/_-.5)*x+(w-.5)*y*.08,st=G*m+m/2+K,Mt=U*m+m/2+Q,D=h.x+st*E-Mt*T,vt=h.z+st*T+Mt*E;if(Math.floor(D/Sn)!==e||Math.floor(vt/Sn)!==n||Math.hypot(D-h.x,vt-h.z)>d)continue;const dt=Z_(h.style,v,k,w,W),ct=Math.hypot(dt.w,dt.d)*.5;if(!K_(t,h,D,vt,ct))continue;const it=t.meshHeightAt(D,vt);su(i,g,D,vt,it,h.angle,dt,k,be(_t,xt,l*7+5,s))}}}}const au=7803877;function cu(i,t,e,n){const s=[],r=t*Sn,o=r+Sn,a=e*Sn,c=a+Sn,l=(u,f)=>u>=r&&u<o&&f>=a&&f<c,h=(u,f,g)=>{if(i.meshHeightAt(u,f)<1.5||Math.abs(u-Ye(f))<Fe+55||Math.hypot(u-Oe.x,f-Oe.z)<38)return!1;for(const _ of Ls)if(Math.hypot(u-_.x,f-_.z)<_.reserve+g)return!1;return!(Cc(u,f)<g)},d=(u,f,g,_)=>{s.length>=110||l(u,f)&&s.push({x:u,y:i.meshHeightAt(u,f),z:f,scale:g,tint:_})};for(let u=0;u<xn.length;u++){const f=xn[u];if(f.style==="park"){const M=f.radius*.97;if(Math.hypot(Math.max(r,Math.min(f.x,o))-f.x,Math.max(a,Math.min(f.z,c))-f.z)>M+30)continue;const b=26,P=Math.cos(f.angle),I=Math.sin(f.angle);let H=1/0,F=-1/0,Y=1/0,U=-1/0;for(const[V,Z]of[[r,a],[o,a],[o,c],[r,c]]){const J=V-f.x,nt=Z-f.z,lt=J*P+nt*I,ft=-J*I+nt*P;H=Math.min(H,Math.floor(lt/b)-1),F=Math.max(F,Math.ceil(lt/b)+1),Y=Math.min(Y,Math.floor(ft/b)-1),U=Math.max(U,Math.ceil(ft/b)+1)}const G=f.block*1.7;for(let V=Y;V<=U;V++)for(let Z=H;Z<=F;Z++){if(be(Z+9e3,V+9e3,31,n)>.5)continue;const J=(Z+.5)*b,nt=(V+.5)*b;if(Math.hypot(J,nt)>M)continue;const lt=Math.abs((J%G+G)%G-G/2),ft=Math.abs((nt%G+G)%G-G/2);if(G/2-lt<7||G/2-ft<7)continue;const _t=f.x+J*P-nt*I,xt=f.z+J*I+nt*P;!l(_t,xt)||!h(_t,xt,6)||d(_t,xt,1.05+be(Z,V,32,n)*.65,be(Z,V,33,n))}continue}if(!mo(f))continue;const g=f.radius*.95;if(Math.hypot(Math.max(r,Math.min(f.x,o))-f.x,Math.max(a,Math.min(f.z,c))-f.z)>g+30)continue;const _=f.style,m=_==="villa"?.45:_==="civic"?.4:_==="modern"?.32:_==="midrise"?.25:_==="old"?.12:.07,p=po(_),x=f.block,y=Math.cos(f.angle),v=Math.sin(f.angle);let R=1/0,E=-1/0,T=1/0,A=-1/0;for(const[M,b]of[[r,a],[o,a],[o,c],[r,c]]){const P=M-f.x,I=b-f.z,H=P*y+I*v,F=-P*v+I*y;R=Math.min(R,H),E=Math.max(E,H),T=Math.min(T,F),A=Math.max(A,F)}for(const M of[0,1]){const b=M===0?T:R,P=M===0?A:E,I=Math.ceil((b-x)/x),H=Math.floor((P+x)/x);for(let F=I;F<=H;F++){const Y=F*x,U=M===1?Y:0,G=M===0?Y:0,V=f.x+U*y-G*v,Z=f.z+U*v+G*y,J=M===0?y:-v,nt=M===0?v:y;let lt=1/0,ft=-1/0;for(const[k,w]of[[r,a],[o,a],[o,c],[r,c]]){const W=(k-V)*J+(w-Z)*nt;W<lt&&(lt=W),W>ft&&(ft=W)}const _t=Math.floor(lt/26),xt=Math.ceil(ft/26);for(let k=_t;k<=xt;k++){const w=k*26,W=V+J*w,K=Z+nt*w;if(!l(W,K)||Math.hypot(W-f.x,K-f.z)>g||be(F+(M?5e3:0),k,u*11+5,n)>m)continue;const st=be(F,k,u*11+6,n)<.5?-1:1,Mt=-nt,D=J,vt=W+Mt*st*(p/2+2.7),dt=K+D*st*(p/2+2.7);!l(vt,dt)||Math.hypot(vt-f.x,dt-f.z)>g||h(vt,dt,3.5)&&d(vt,dt,.85+be(F,k,u*11+7,n)*.5,be(F,k,u*11+8,n))}}}if(_==="villa"){const M=nu(f),b=Math.max(8,x-p-6),P=b/M,I=Math.floor((R-x)/x),H=Math.ceil((E+x)/x),F=Math.floor((T-x)/x),Y=Math.ceil((A+x)/x);for(let U=F;U<=Y;U++)for(let G=I;G<=H;G++)for(let V=0;V<M;V++)for(let Z=0;Z<M;Z++){const J=G*M+Z+24576,nt=U*M+V+24576;if(be(J,nt,u*13+3,n)>.4)continue;const lt=G*x+x/2+((Z+.5)/M-.5)*b+(be(J,nt,4,n)-.5)*P*.55,ft=U*x+x/2+((V+.5)/M-.5)*b+(be(J,nt,5,n)-.5)*P*.55,_t=f.x+lt*y-ft*v,xt=f.z+lt*v+ft*y;!l(_t,xt)||Math.hypot(_t-f.x,xt-f.z)>g||h(_t,xt,4)&&d(_t,xt,.9+be(J,nt,6,n)*.55,be(J,nt,7,n))}}}return s}function J_(i,t,e,n){const s={buildings:new ao,colliders:[],trees:[]},r={builder:s.buildings,colliders:s.colliders,footprints:null};ru(r,i,t,e,n),ou(r,i,t,e,n);const o=cu(i,t,e,n^au);s.trees=o;for(const a of o)s.colliders.push({minX:a.x-.42,maxX:a.x+.42,minZ:a.z-.42,maxZ:a.z+.42,height:a.y+4*a.scale,base:a.y-.4,kind:"tree",color:5208634});return s}function Q_(i,t,e,n){const s={builder:null,colliders:null,footprints:[]};return ru(s,i,t,e,n),ou(s,i,t,e,n),{footprints:s.footprints??[],trees:cu(i,t,e,n^au)}}let Or=null,Fl=null,Ol=null,zl=null;function tx(i){if(!i.length)return[];Or||(Or=new Pn(.2,.3,3.8,6),Or.translate(0,1.9,0),Fl=new Ec(2.6,0),Ol=Je(7031343,{rough:1}),zl=new _i({color:16777215,roughness:1,flatShading:!0}));const t=new Qa(Or,Ol,i.length),e=new Qa(Fl,zl,i.length);t.castShadow=e.castShadow=!0,t.receiveShadow=e.receiveShadow=!0;const n=new ve,s=new mi,r=new B,o=new B,a=new ce,c=new B(0,1,0);for(let l=0;l<i.length;l++){const h=i[l];s.setFromAxisAngle(c,h.tint*Math.PI*2),r.set(h.x,h.y-.2,h.z),o.set(h.scale,h.scale,h.scale),n.compose(r,s,o),t.setMatrixAt(l,n),r.set(h.x,h.y+5.7*h.scale,h.z),o.set(h.scale,h.scale*.88,h.scale),n.compose(r,s,o),e.setMatrixAt(l,n);const d=h.tint<.25?.4:0;a.setRGB(.24+d*.25,.44+d*.16,.2+d*.06),e.setColorAt(l,a)}return t.instanceMatrix.needsUpdate=!0,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0),t.name="tree-trunks",e.name="tree-crowns",t.matrixAutoUpdate=!1,e.matrixAutoUpdate=!1,[t,e]}function St(i,t,e,n,s,r,o,a,c={}){In(i.group,new gn(n,o,s),Je(a,{rough:c.rough,metal:c.metal,transparent:c.transparent,opacity:c.opacity}),t,r+o/2,e,{rotY:c.rotY,cast:!0,receive:!0});const l=r+o;if(c.collide!==!1){const h=c.base??r,d=c.rotY??0,u=Math.abs(Math.cos(d)),f=Math.abs(Math.sin(d)),g=n/2*u+s/2*f,_=n/2*f+s/2*u;i.cols.push({minX:t-g,maxX:t+g,minZ:e-_,maxZ:e+_,height:l,base:h,kind:c.kind??"landmark",color:a})}return l}function Qt(i,t,e,n,s,r,o,a,c={}){In(i.group,new Pn(n,s,o,c.seg??16),Je(a,{rough:c.rough,metal:c.metal,transparent:c.transparent,opacity:c.opacity}),t,r+o/2,e,{rx:c.rotX,rz:c.rotZ,cast:!0,receive:!0});const l=r+o;if(c.collide){const h=c.half??Math.max(n,s);i.cols.push({minX:t-h,maxX:t+h,minZ:e-h,maxZ:e+h,height:c.top??l,base:c.base??r,kind:c.kind??"landmark",color:a})}return l}function Mn(i,t,e,n,s,r,o={}){const a=new gi(s,o.seg??20,12,0,Math.PI*2,0,Math.PI/2),c=In(i.group,a,Je(r,{rough:o.rough??.55,metal:o.metal??.25}),t,e,n,{cast:!0});c.scale.y=o.squash??.85}function ds(i,t,e,n,s,r,o,a={}){In(i.group,new bc(n,s,a.seg??12),Je(o,{rough:a.rough??.45,metal:a.metal??.45}),t,r+s/2,e,{cast:!0})}function qo(i,t,e,n,s,r,o={}){In(i.group,new gi(s,o.seg??16,12),Je(r,{rough:o.rough??.5,metal:o.metal??.4}),t,e,n,{cast:!0})}function wi(i,t,e,n,s,r,o,a,c,l,h,d){for(let u=1;u<=o;u++){const f=r+a*u,g=(u-.5)*c*h,_=l==="x"?t+g:t,m=l==="z"?e+g:e;St(i,_,m,l==="x"?c:n,l==="z"?c:s,r-.4,f-(r-.4),d,{kind:"stair",base:r-.4})}}function ex(i,t){const e=[],n=[];for(const r of Ls){const o=new Me;o.name=`landmark-${r.id}`,o.matrixAutoUpdate=!1,i.add(o);const a={group:o,cols:[]},c=t.meshHeightAt(r.x,r.z),l=r.x,h=r.z;switch(r.id){case"freedom":{const d=St(a,l,h,66,32,c-.3,.62,13352356,{kind:"stair",base:c-.3}),u=St(a,l,h,56,25,d,.36,13813164,{kind:"stair",base:d}),f=St(a,l,h,44,17,u,.34,14273974,{kind:"stair",base:u});St(a,l,h,12,9,f,15.5,13944750,{base:f});const g=In(o,new oo(12.5,1.5,12,48,Math.PI*1.55),Je(3116931,{rough:.42,metal:.55}),l,f+10.5,h,{cast:!0});g.rotation.z=-1.15,Qt(a,l,h,1.6,2.1,f+.2,8.5,9071165,{metal:.7,rough:.4,seg:12}),qo(a,l,f+9.4,h,2,9071165,{metal:.7,rough:.4});for(const _ of[-1,1])St(a,l+_*17,h,16,1.4,f,4.6,9071165,{collide:!1,metal:.5});break}case"mutanabbi":{const d=[11883055,3046763,14256683,3495055,9385311,8030762],u=[15325368,3116931,13194810,4157347,14725978];for(const f of[-1,1])for(let g=0;g<13;g++){const _=l-132+g*22,m=h+f*11.5;St(a,_,m,11,6,c-.2,3.6,d[g%d.length],{base:c-.2}),St(a,_,m-f*.8,12.4,7.8,c+3.6,.18,u[(g+(f>0?2:0))%u.length],{collide:!1})}for(const f of[-1,1])St(a,l-146,h+f*7.2,2.2,2.2,c-.4,11,13482908,{base:c-.4});St(a,l-146,h,2.6,17.5,c+10.6,1.8,13482908,{base:c+10.6});break}case"abbasid":{St(a,l,h-32,88,22,c-.6,16.5,11827791,{base:c-.6});for(const u of[-1,1])St(a,l+u*27,h+32,34,22,c-.6,16.5,11827791,{base:c-.6});for(const u of[-1,1])St(a,l+u*34,h,20,42,c-.6,16.5,11827791,{base:c-.6});for(const u of[-1,1])St(a,l+u*8,h+36,6,16,c-.6,22,10906691,{base:c-.6});St(a,l,h+36,10,16,c+14,8,10906691,{base:c+14}),Mn(a,l,c+22,h+36,5.2,14205850,{squash:.75});for(const u of[-1,1])for(const f of[-1,1])St(a,l+u*40,h+f*39,8,8,c-.6,28,11827791,{base:c-.6}),Mn(a,l+u*40,c+27.4,h+f*39,4.4,14205850,{squash:.72});Mn(a,l,c+15.9,h-32,8.5,14205850,{squash:.72}),wi(a,l,h+55,12,5,c,4,.3,1.2,"x",1,13087372);break}case"abu-hanifa":{const d=St(a,l,h-4,60,50,c-.6,14,13481876,{base:c-.6});St(a,l,h+24,26,8,c-.4,13.5,12560256,{base:c-.4}),St(a,l,h+28.1,10,.2,c+1,8.5,3483165,{collide:!1}),Mn(a,l,d,h-6,12.5,13350285,{squash:.8}),ds(a,l,h-6,1.4,5.5,d+10,14263361,{metal:.7});const u=l+30,f=h-20;St(a,u,f,6,6,c-.6,20,12756348,{base:c-.6}),Qt(a,u,f,2.2,2.6,c+19.4,18,13481876,{seg:14}),Qt(a,u,f,4,3.8,c+36.5,1.3,10193516,{seg:16}),ds(a,u,f,2.8,8,c+37.8,8230019,{seg:14}),wi(a,l,h+31,12,3.2,c,4,.3,1,"x",1,13087372);break}case"kadhimiya":{const u=St(a,l,h,190,150,c-.4,1.4,14076594,{kind:"stair",base:c-.4});for(const m of[-1,1])wi(a,l,h+m*76,46,6,c,4,.3,1.4,"z",m>0?1:-1,14076594),wi(a,l+m*96,h,40,6,c,4,.3,1.4,"x",m>0?1:-1,14076594);const f=St(a,l,h-6,86,68,u,2.2,14800834,{kind:"stair",base:u}),g=St(a,l,h-6,74,56,f,17,14206884,{base:f}),_=Qt(a,l,h-6,17.5,18.5,g,9,13482908,{seg:28});Mn(a,l,_,h-6,18.5,14330181,{metal:.82,rough:.24,squash:.9,seg:28}),Qt(a,l,h-6,.5,1.2,_+14.5,8,14330181,{metal:.82,seg:8});for(const m of[-1,1])St(a,l+m*15,h+34,14,12,u,24,13218696,{base:u});St(a,l,h+34,16,12,u+15,9,13218696,{base:u+15}),St(a,l,h+40.2,9,.3,u+.4,11,2054755,{collide:!1});for(const m of[-1,1]){const p=l+m*42,x=h-34;St(a,p,x,7,7,u,30,14076594,{base:u}),Qt(a,p,x,2.2,2.6,u+29.4,26,14071930,{seg:14}),Qt(a,p,x,3.9,3.7,u+54.5,1.4,12559726,{seg:16}),Qt(a,p,x,1.8,2.2,u+55.9,9,14071930,{seg:14}),ds(a,p,x,2.4,6.5,u+64.9,14330181,{seg:12,metal:.82})}for(const m of[-1,1])for(const p of[-1,1]){const x=l+m*80,y=h+p*60,v=St(a,x,y,20,20,u,8,13483935,{base:u});Mn(a,x,v,y,7.5,14330181,{squash:.72,metal:.7,seg:20});for(const R of[-1,1])for(const E of[-1,1])Qt(a,x+R*8.5,y+E*8.5,1.1,1.3,u,8,14076594,{seg:10})}break}case"sadr-market":{const d=St(a,l,h-6,130,80,c-.5,9,13087898,{base:c-.5});St(a,l,h-6,138,88,d,1.3,7635852,{base:d,metal:.2,rough:.6});for(const u of[-1,1])St(a,l+u*22,h+42,34,10,c-.4,10.5,12560256,{base:c-.4}),St(a,l+u*62,h+42,18,9,c-.4,6.5,12097394,{base:c-.4}),St(a,l+u*16,h+47.2,22,.3,c+2.2,5,2054755,{collide:!1});St(a,l,h+43,16,10,c-.4,12,13481100,{base:c-.4});break}case"karrada-bazaar":{const d=St(a,l-34,h-8,54,44,c-.5,14,14267788,{base:c-.5});St(a,l+34,h-8,54,44,c-.5,18,13213558,{base:c-.5}),St(a,l,h+28,62,18,c-.5,9,14731170,{base:c-.5}),Mn(a,l-34,d,h-8,7,14205850,{squash:.7});for(let u=0;u<6;u++)St(a,l-25+u%3*25,h+15,22,26,c+6.2,.22,u%2?11883055:3046763,{collide:!1});break}case"baghdad-mall":{const d=St(a,l,h,150,100,c-.8,18,13221288,{base:c-.8});St(a,l,h-6,92,62,d,19,9416898,{base:d,metal:.35,rough:.35});const u=St(a,l+42,h-22,38,38,d,26,12371145,{base:d});St(a,l+42,h-22,22,22,u,8,9416898,{base:u,metal:.4,rough:.3}),St(a,l,h+50.15,128,.2,c+1,10,6196904,{collide:!1,metal:.4,rough:.3}),St(a,l+75.15,h,.2,78,c+1,10,6196904,{collide:!1,metal:.4,rough:.3}),St(a,l,h-6,94,1.2,d+18.6,.5,14725978,{collide:!1}),Qt(a,l-20,h+30,.5,.7,d,24,11054512,{seg:8,metal:.5});break}case"republican-palace":{const d=St(a,l,h,160,70,c-.8,26,14471096,{base:c-.8});for(const f of[-1,1]){const g=St(a,l-10,h+f*72,90,44,c-.8,18,13813165,{base:c-.8});Mn(a,l-10,g,h+f*72,10,14267484,{squash:.8,metal:.5}),St(a,l-10,h+f*50,110,6,g,4,13813165,{base:g,collide:!1})}const u=Qt(a,l,h,17,18,d,10,13813165,{seg:28});Mn(a,l,u,h,18,14267484,{squash:.84,metal:.55,seg:28}),Qt(a,l,h,.4,1.1,u+14.5,7,13280842,{seg:8,metal:.7});for(let f=0;f<8;f++)Qt(a,l+84,h-31.5+f*9,1.2,1.4,c,13,14734783,{seg:12});St(a,l+82,h,10,76,c+13,2.4,13813165,{base:c+13}),wi(a,l+94,h,46,8,c,5,.3,1.5,"x",1,14076594);break}case"baghdad-tower":{const d=St(a,l,h,48,48,c-.4,.9,12564132,{kind:"stair",base:c-.4});wi(a,l+28,h,16,4,c,3,.3,1.4,"x",1,12564132),Qt(a,l,h,3.6,5,d,127,13682354,{seg:20,collide:!0,half:5,base:d,top:d+34}),Qt(a,l,h,16,16,d+127,2.2,12892580,{seg:28}),Qt(a,l,h,15,15.6,d+129.2,7.6,8364984,{seg:28,metal:.45,rough:.3}),Qt(a,l,h,17.2,17.2,d+136.8,2.4,12892580,{seg:28}),Qt(a,l,h,4,4.6,d+139.2,30,13682354,{seg:16}),Qt(a,l,h,.5,1.2,d+169,29,12732986,{seg:8});break}case"victory-arch":{const d=St(a,l,h,130,64,c-.4,.8,12168599,{kind:"stair",base:c-.4});for(const g of[-1,1]){const _=l+g*30,m=St(a,_,h,14,14,d,6.5,9207658,{base:d});St(a,_,h,5.4,5.4,m,23,7305838,{base:m,metal:.55,rough:.45,rotY:0}),qo(a,_,m+24.5,h,4.4,7305838,{metal:.55,rough:.45}),St(a,_-g*5.5,h,9,3.2,m+22.5,1.6,5069392,{collide:!1,metal:.6})}const u=Je(5069392,{rough:.5,metal:.6}),f=new gn(88,2.4,3.4);In(o,f,u,l,d+40,h,{rz:.42,cast:!1}),In(o,f.clone(),u,l,d+40,h,{rz:-.42,cast:!1});break}case"zawra-fountain":{const d=c+.9;Qt(a,l,h,18,18.6,c-.3,1.2,13616043,{seg:32}),Qt(a,l,h,17,17,c+.65,.1,4034478,{seg:30,metal:.25,rough:.15});for(const[u,f]of[[33,22],[22,33],[27,27]])a.cols.push({minX:l-u/2,maxX:l+u/2,minZ:h-f/2,maxZ:h+f/2,height:d,base:c-.4,kind:"landmark",color:13616043});Qt(a,l,h,1.8,2.6,c+.9,4.6,14274491,{seg:14}),Qt(a,l,h,3.6,2.8,c+5.5,1.1,14274491,{seg:18}),Qt(a,l,h,.3,.9,c+6.6,13,10475752,{seg:8,transparent:!0,opacity:.72,rough:.2});for(let u=0;u<10;u++){const f=u/10*Math.PI*2;Qt(a,l+Math.cos(f)*8.4,h+Math.sin(f)*8.4,.18,.55,c+1,6.5,10475752,{seg:6,transparent:!0,opacity:.65,rough:.2})}break}case"hurriya-market":{const d=[13209418,11883055,13481100,3046763,12100748,13744527],u=[11883055,3046763,14256683,3495055,14725978,9385311];for(let f=0;f<2;f++)for(let g=0;g<3;g++){const _=l+(g-1)*40,m=h+(f-.5)*40,p=St(a,_,m,28,20,c-.4,6.4,d[f*3+g],{base:c-.4});St(a,_,m,31,23,p,.25,u[f*3+g],{collide:!1})}break}case"university":{const d=St(a,l,h,140,96,c-.4,1.8,14142390,{kind:"stair",base:c-.4});wi(a,l+78,h,34,5,c,6,.3,1.4,"x",1,13681580);const u=St(a,l-8,h,84,62,d,26,14273976,{base:d}),f=Qt(a,l-8,h,15,16,u,7,13813165,{seg:28});Mn(a,l-8,f,h,16,7314324,{squash:.84,metal:.3,rough:.45,seg:28}),ds(a,l-8,h,1.2,5.5,f+13,14263361,{metal:.7});const g=St(a,l+38,h-30,16,16,d,42,13945011,{base:d});St(a,l+38,h-30,11,11,g,6,6261894,{base:g,collide:!1});for(const _ of[-1,1])St(a,l+96,h+_*14,8,8,c-.4,24,13483935,{base:c-.4});St(a,l+96,h,6,36,c+20,4,13483935,{base:c+20}),St(a,l+10,h-66,80,26,c-.5,16,13945011,{base:c-.5}),St(a,l+10,h+66,80,26,c-.5,16,13945011,{base:c-.5});break}case"dora-refinery":{const d=[[-140,-90,26],[-10,-120,24],[120,-95,26],[-110,70,24],[20,95,28],[140,65,24]];for(const[g,_,m]of d){const p=l+g,x=h+_;Qt(a,p,x,m,m,c-.4,20,13225166,{seg:28,metal:.35,rough:.5}),Qt(a,p,x,m*.92,m,c+19.4,1.4,11449528,{seg:28});for(const[y,v]of[[m*1.9,m*1.2],[m*1.2,m*1.9]])a.cols.push({minX:p-y/2,maxX:p+y/2,minZ:x-v/2,maxZ:x+v/2,height:c+20.4,base:c-.4,kind:"landmark",color:13225166})}for(const g of[-40,30])St(a,l,h+g,260,1.4,c+3.5,1.4,10133667,{collide:!1,metal:.4});for(const g of[-70,-55,65])Qt(a,l+g,h-10,2.2,2.8,c-.4,34,12765130,{seg:14,metal:.3}),Qt(a,l+g,h-10,1.4,1.8,c+33.6,8,11778492,{seg:12});const u=l+185,f=h-150;Qt(a,u,f,1.2,2,c-.5,74,14078666,{seg:14,collide:!0,half:2,base:c-.5});for(const g of[52,62,70])Qt(a,u,f,2.4,2.5,c+g,2,12732986,{seg:14});ds(a,u,f,1.4,6,c+73.5,14715450,{metal:.2,rough:.4});break}case"airport-terminal":{const d=St(a,l,h,320,92,c-.8,21,14146007,{base:c-.8});St(a,l,h+46.15,290,.3,c+2,12,8364984,{collide:!1,metal:.4,rough:.3}),St(a,l,h,326,98,d,1.4,12174022,{collide:!1});for(const g of[-1,1])St(a,l+g*95,h+78,44,64,c-.8,13,13620437,{base:c-.8}),St(a,l+g*95,h+78,46,66,c+12.2,1.2,12174022,{collide:!1});const u=l+140,f=h-92;St(a,u,f,14,14,c-.8,18,13094094,{base:c-.8}),Qt(a,u,f,3.2,4,c+17.2,42,14146007,{seg:16,collide:!0,half:4,base:c+17.2}),Qt(a,u,f,7.4,5.6,c+57,9,7972541,{seg:20,metal:.4,rough:.3}),Qt(a,u,f,8.2,8.2,c+66,1.6,12174022,{seg:20}),Qt(a,u,f,.35,.5,c+67.6,10,12732986,{seg:6});for(const g of[-1,1]){const _=l-300,m=h+g*110,p=St(a,_,m,140,88,c-.8,26,12174022,{base:c-.8});St(a,_,m,148,94,p,4,11056056,{base:p,collide:!1}),St(a,_+70.2,m,.3,64,c+.5,20,4608602,{collide:!1})}break}case"al-shaheed":{const d=St(a,l,h,104,104,c-.5,.9,13617595,{kind:"stair",base:c-.5});Qt(a,l,h,64,66,c-.6,.55,7316418,{seg:36,transparent:!0,opacity:.8,rough:.2,metal:.2}),Qt(a,l,h,16,18,d,10,13485750,{seg:24,collide:!0,base:d,half:17,top:d+10});const u=Je(3119764,{rough:.35,metal:.5});for(const f of[-1,1]){const g=new gi(30,28,16,0,Math.PI,0,Math.PI/2),_=new le(g,u);_.scale.set(.92,1.25,.92),_.position.set(l+f*3.2,d+9.4,h),_.rotation.y=f>0?0:Math.PI,_.rotation.z=-f*.06,_.castShadow=!0,o.add(_)}break}case"al-mustansiriya":{St(a,l,h-28,76,18,c-.6,14,11827791,{base:c-.6});for(const g of[-1,1])St(a,l+g*24,h+28,28,18,c-.6,14,11827791,{base:c-.6}),St(a,l+g*29,h,18,38,c-.6,14,11827791,{base:c-.6});for(const g of[-1,1])St(a,l+g*7.5,h+32,6,17,c-.6,21,10906691,{base:c-.6});St(a,l,h+32,9,17,c+13,8,10906691,{base:c+13}),Mn(a,l,c+21,h+32,4.6,14205850,{squash:.75});for(const g of[-1,1])for(const _ of[-1,1])St(a,l+g*34,h+_*33,7,7,c-.6,25,11827791,{base:c-.6}),Mn(a,l+g*34,c+24.4,h+_*33,3.6,14205850,{squash:.72});const u=l+30,f=h-36;St(a,u,f,6,6,c-.6,26,11827791,{base:c-.6}),Qt(a,u,f,1.8,2.2,c+25.4,14,13481876,{seg:12}),Qt(a,u,f,3.2,3,c+38.6,1.2,10193516,{seg:14}),ds(a,u,f,2.2,5.5,c+39.8,8230019,{seg:12});break}case"firdos":{const d=St(a,l,h,42,42,c-.4,.7,13616560,{kind:"stair",base:c-.4});St(a,l,h,12,12,d,3.2,14077112,{base:d});const u=Qt(a,l,h,1.2,1.6,d+3.2,26,14274751,{seg:18,collide:!0,half:1.7,base:d+3.2});qo(a,l,u+2.4,h,2.4,9071165,{metal:.7,rough:.4});for(let f=0;f<8;f++){const g=f/8*Math.PI*2;Qt(a,l+Math.cos(g)*36,h+Math.sin(g)*36,.18,.26,c,12,12567750,{seg:6,metal:.5})}break}}n.push(...a.cols),e.push({def:r,group:o})}const s=t.meshHeightAt(Oe.x,Oe.z);return In(i,new Pn(3.4,3.4,.06,28),Je(14256683,{rough:.9}),Oe.x,s+.04,Oe.z,{cast:!1,receive:!0}),In(i,new oo(3.55,.08,6,32),Je(15777904,{rough:.75}),Oe.x,s+.08,Oe.z,{rx:Math.PI/2,cast:!1}),{instances:e,colliders:n}}const nx={highway:5659491,ring:5791077,arterial:6054249,street:6711921,alley:7040628,bridge:5922662,runway:9343638,path:11444101},ix=new Set(["highway","ring","arterial","bridge","runway"]),sx=.1,rx=4;let jo=null,Zo=null;function ox(){return jo||(jo=new _i({vertexColors:!0,roughness:1,metalness:0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2})),jo}function ax(){return Zo||(Zo=new _i({vertexColors:!0,roughness:1,metalness:0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4})),Zo}function zi(i,t,e,n){return i.meshHeightAt(t,e)+n}function Bl(i,t,e,n,s,r,o,a,c){const l=s-e,h=r-n,d=Math.hypot(l,h);if(d<1e-4)return;const u=-h/d*o,f=l/d*o,g=o>=9?4:o>=4?2:1;for(let _=0;_<g;_++){const m=-1+2*_/g,p=-1+2*(_+1)/g,x=e+u*m,y=n+f*m,v=s+u*m,R=r+f*m,E=s+u*p,T=r+f*p,A=e+u*p,M=n+f*p;i.quad(x,zi(t,x,y,a),y,v,zi(t,v,R,a),R,E,zi(t,E,T,a),T,A,zi(t,A,M,a),M,c,1,0,1,0)}}function cx(i,t,e,n,s,r,o){const a=zi(t,e,n,r),c=s>8?14:8;let l=e+s,h=n,d=zi(t,l,h,r);for(let u=1;u<=c;u++){const f=u/c*Math.PI*2,g=e+Math.cos(f)*s,_=n+Math.sin(f)*s,m=zi(t,g,_,r);i.tri(e,a,n,l,d,h,g,m,_,o,1,0,1,0),l=g,d=m,h=_}}function lx(i,t,e){const n=[],s=new ao,r=new ao;for(const o of e){if(o.kind==="bridge")continue;const a=sx,c=nx[o.kind],l=o.width/2,h=o.kind==="runway",d=h?30:o.kind==="highway"||o.kind==="ring"?5:4.2,u=h?52:o.kind==="highway"||o.kind==="ring"?15:12,f=h?.45:.18;let g=0;for(let _=0;_+1<o.points.length;_++){const[m,p]=o.points[_],[x,y]=o.points[_+1],v=Math.hypot(x-m,y-p);if(v<.001)continue;const R=Math.max(1,Math.ceil(v/rx));for(let E=0;E<R;E++){const T=E/R,A=(E+1)/R;Bl(s,t,m+(x-m)*T,p+(y-p)*T,m+(x-m)*A,p+(y-p)*A,l,a,c)}if(ix.has(o.kind)){let E=g;for(;E+d<=v;){const T=E/v,A=(E+d)/v;Bl(r,t,m+(x-m)*T,p+(y-p)*T,m+(x-m)*A,p+(y-p)*A,f,a+.025,h?14999503:14209724),E+=u}g=E-v}}for(const[_,m]of o.points)cx(s,t,_,m,l,a,c)}if(!s.isEmpty){const o=new le(s.build(),ox());o.name="roads",o.receiveShadow=!0,o.matrixAutoUpdate=!1,i.add(o),n.push(o)}if(!r.isEmpty){const o=new le(r.build(),ax());o.name="road-markings",o.receiveShadow=!0,o.matrixAutoUpdate=!1,i.add(o),n.push(o)}return n}const Hl=5593438,Ko=13089183,Pi=.5,Gl=90;function hx(i,t,e,n,s,r,o){const a=[];for(const c of e){const l=c.width/2;if(c.z+l<r||c.z-l>o)continue;const h=Math.max(c.westX,n),d=Math.min(c.eastX,s),u=d-h;if(u<.5)continue;const f=(h+d)/2,g=new Me;g.name=`${c.id}-bridge`,g.matrixAutoUpdate=!1,i.add(g);const _=Je(Hl,{rough:.95}),m=new le(new gn(u,Pi,c.width),_);m.position.set(f,c.elevation-Pi/2,c.z),m.receiveShadow=!0,m.castShadow=!0,g.add(m);const p=new le(new gn(u,.8,c.width*.82),Je(9209208,{rough:1}));p.position.set(f,c.elevation-Pi-.4,c.z),g.add(p);const x=Je(Ko,{rough:.95}),y=.5;for(const T of[-1,1]){const A=new le(new gn(u,1.2,y),x);A.position.set(f,c.elevation+.6,c.z+T*(l-y/2)),A.castShadow=!0,A.receiveShadow=!0,g.add(A)}for(let T=c.westX+Gl*.45;T<c.eastX;T+=Gl){if(T<n||T>=s)continue;const A=new le(new gn(3.2,10.5,c.width*.72),x);A.position.set(T,c.elevation-Pi-5.25,c.z),g.add(A),t.push({minX:T-1.6,maxX:T+1.6,minZ:c.z-c.width*.36,maxZ:c.z+c.width*.36,height:c.elevation-Pi+.5,base:-5.6,kind:"bridge",color:Ko})}const v=new gn(4.5,.02,.22),R=Je(14209724,{rough:1}),E=l>12?[-l*.5,0,l*.5]:[-l*.45,l*.45];for(let T=c.westX+6;T<c.eastX-6;T+=12)if(!(T<h||T>d-4.5))for(const A of E){const M=new le(v,R);M.position.set(T+2.25,c.elevation+.012,c.z+A),g.add(M)}t.push({minX:h,maxX:d,minZ:c.z-l,maxZ:c.z+l,height:c.elevation,base:c.elevation-Pi,kind:"bridge",color:Hl});for(const T of[-1,1]){const A=T<0?c.z-l:c.z+l-y;t.push({minX:h,maxX:d,minZ:A,maxZ:A+y,height:c.elevation+1.2,base:c.elevation-Pi,kind:"bridge",color:Ko})}a.push({name:c.name,kind:"bridge",width:c.width,points:[[h,c.z],[d,c.z]]})}return a}class ux{constructor(t,e,n){this.seed=t,this.step=n,this.cells=Math.floor(e/2/n),this.n=this.cells*2+1,this.half=this.cells*n}seed;half;cells;step;n;cache=new Map;rawHeight(t,e){const n=this.seed;let s=I_+(Ms(t*8e-4+3.1,e*8e-4-2.3,n,3)-.5)*1.7+(Ms(t*.004-8,e*.004+4.4,n+17,2)-.5)*.45;for(const o of xn){if(o.style!=="airport")continue;const a=Math.hypot(t-o.x,e-o.z);a<o.radius+900&&(s+=ln(o.radius+900,o.radius-400,a)*.7)}for(const o of xn){const a=t-o.x,c=e-o.z;if(Math.abs(a)>o.radius+280||Math.abs(c)>o.radius+280)continue;const l=Math.hypot(a,c);if(l>o.radius+280)continue;const h=ln(o.radius+280,o.radius-160,l);s=Yn(s,o.elevation,h)}for(const o of hr)for(const a of[o.westX,o.eastX]){const c=t-a,l=e-o.z;if(Math.abs(c)>o.pad+160||Math.abs(l)>o.pad+160)continue;const h=Math.hypot(c,l);if(h>o.pad+160)continue;const d=ln(o.pad+160,o.pad-10,h);s=Yn(s,o.elevation,d)}const r=Math.abs(t-Ye(e));if(r<Fe+75){const o=ln(Fe+75,Fe-35,r);s=Yn(s,-4.8,o)}return s}nodeHeight(t,e){if(t<-this.cells||t>this.cells||e<-this.cells||e>this.cells)return-4.8;const n=(t+4096)*8192+(e+4096),s=this.cache.get(n);if(s!==void 0)return s;const r=this.rawHeight(t*this.step,e*this.step);return this.cache.size>6e5&&this.cache.clear(),this.cache.set(n,r),r}heightAt(t,e){const n=t/this.step,s=e/this.step,r=Math.floor(n),o=Math.floor(s),a=n-r,c=s-o,l=this.nodeHeight(r,o),h=this.nodeHeight(r,o+1),d=this.nodeHeight(r+1,o),u=this.nodeHeight(r+1,o+1);return Yn(Yn(l,d,a),Yn(h,u,a),c)}meshHeightAt(t,e){const n=t/this.step,s=e/this.step,r=Math.floor(n),o=Math.floor(s),a=n-r,c=s-o,l=this.nodeHeight(r,o),h=this.nodeHeight(r,o+1),d=this.nodeHeight(r+1,o),u=this.nodeHeight(r+1,o+1);return a+c<=1?l+(d-l)*a+(h-l)*c:u+(h-u)*(1-a)+(d-u)*(1-c)}slopeAt(t,e){const n=this.step*.5;return[(this.meshHeightAt(t+n,e)-this.meshHeightAt(t-n,e))/(2*n),(this.meshHeightAt(t,e+n)-this.meshHeightAt(t,e-n))/(2*n)]}padMaskAt(t,e){let n=0;for(const s of xn){const r=t-s.x,o=e-s.z;if(Math.abs(r)>s.radius+10||Math.abs(o)>s.radius+10)continue;const a=ln(s.radius+10,s.radius-10,Math.hypot(r,o));a>n&&(n=a)}return n}}let Jo=null;function lu(){return Jo||(Jo=new ux(ue.world.seed,ue.world.size,ue.world.terrainStep)),Jo}function dx(i,t,e){return Math.max(i.meshHeightAt(t,e),-1.05)}function fx(i,t,e){const n=Ye(e),s=Math.abs(t-n),r=i.heightAt(t,e);if(r<.35&&s<Fe+40)return"Tigris River";let o="",a=1/0;for(const c of xn){const l=Math.hypot(t-c.x,e-c.z);if(l<=c.radius){const h=l/c.radius;h<a&&(a=h,o=c.name)}}return o||(r<.15?"Tigris River":"Baghdad Outskirts")}const px=12167823,mx=11841698,gx=6253914;function _x(i,t,e,n,s){const r=Ms(t*.0025+5,e*.0025-3,s+91,3)-.5;let o;if(n<.35)o=ii(gx,Ri.wetSand,ln(-4.6,.35,n));else{const f=Ms(t*9e-4-2,e*9e-4+7,s+43,3);o=ii(Ri.sand,Ri.scrub,ln(.35,.9,n)),o=ii(o,Ri.dryGrass,ln(.46,.7,f)*.55),o=ii(o,Ri.wetSand,ln(1.6,.35,n)*.8)}let a=0,c="";for(const f of xn){const g=t-f.x,_=e-f.z;if(Math.abs(g)>f.radius+140||Math.abs(_)>f.radius+140)continue;const m=ln(f.radius+140,f.radius-120,Math.hypot(g,_));m>a&&(a=m,c=f.style)}if(a>0){let f=c==="park"?Ri.park:c==="airport"?mx:px;n<.6&&(f=ii(Ri.wetSand,f,ln(-1.5,.6,n))),c==="park"?(f=ii(f,8824158,(Ms(t*.012,e*.012,s+7,2)-.5)*.5+.5),o=ii(o,f,a*.92)):o=ii(o,f,a*(c==="airport"?.9:.62))}const l=1+r*.1,h=Math.min(255,Math.max(0,Math.round((o>>16&255)*l))),d=Math.min(255,Math.max(0,Math.round((o>>8&255)*l))),u=Math.min(255,Math.max(0,Math.round((o&255)*l)));return h<<16|d<<8|u}let Qo=null;function xx(){return Qo||(Qo=new _i({vertexColors:!0,roughness:1,metalness:0})),Qo}function vx(i,t,e,n){const s=i.step,r=Math.round(n/s),o=r+1,a=t*r,c=e*r,l=new Float32Array(o*o*3),h=new Float32Array(o*o*3),d=new Float32Array(o*o*3),u=[],f=new ce;for(let _=0;_<o;_++){const m=c+_,p=m*s;for(let x=0;x<o;x++){const y=a+x,v=y*s,R=i.nodeHeight(y,m),E=(_*o+x)*3;l[E]=v,l[E+1]=R,l[E+2]=p,f.set(_x(i,v,p,R,i.seed)),h[E]=f.r,h[E+1]=f.g,h[E+2]=f.b;const T=i.nodeHeight(y-1,m),A=i.nodeHeight(y+1,m),M=i.nodeHeight(y,m-1),b=i.nodeHeight(y,m+1);let P=T-A,I=2*s,H=M-b;const F=1/Math.hypot(P,I,H);P*=F,I*=F,H*=F,d[E]=P,d[E+1]=I,d[E+2]=H}}for(let _=0;_<o-1;_++)for(let m=0;m<o-1;m++){const p=_*o+m,x=(_+1)*o+m,y=_*o+m+1,v=(_+1)*o+m+1;u.push(p,x,y,x,v,y)}const g=new vn;return g.setAttribute("position",new un(l,3)),g.setAttribute("normal",new un(d,3)),g.setAttribute("color",new un(h,3)),g.setIndex(u),g.computeBoundingSphere(),g}function yx(i){const e=new lr(6e4,6e4,1,1);e.rotateX(-Math.PI/2);const n=new _i({color:1925760,roughness:.2,metalness:.25,transparent:!0,opacity:.86}),s=new le(e,n);s.position.y=ue.world.seaLevel,s.name="water",s.renderOrder=1,i.add(s);const r=new ao,o=ue.world.seaLevel+.02;for(let l=-19200;l<19200;l+=340){const d=44+be(11,Math.round(l),3,7)*70,u=2.2+be(5,Math.round(l),9,1)*3.2,f=Ye(l)+(be(2,Math.round(l),4,8)-.5)*(Fe*1.1),g=l,_=Ye(l+20)-Ye(l-20),m=40,p=Math.hypot(_,m),x=_/p,y=m/p,v=-y,R=x,E=d/2,T=u/2,A=f-x*E-v*T,M=g-y*E-R*T,b=f-x*E+v*T,P=g-y*E+R*T,I=f+x*E+v*T,H=g+y*E+R*T,F=f+x*E-v*T,Y=g+y*E-R*T;r.quad(A,o,M,b,o,P,I,o,H,F,o,Y,10475240,.7,0,1,0),r.quad(A,o,M,F,o,Y,I,o,H,b,o,P,10475240,.7,0,1,0)}const a=new yc({vertexColors:!0,transparent:!0,opacity:.16,depthWrite:!1,side:Dn}),c=new le(r.build(),a);return c.name="water-highlights",c.renderOrder=2,i.add(c),s}const Ae=ue.world.chunkSize,ta=13820393,ea={high:{view:ue.world.viewRadius,fogNear:ue.world.fogNear,fogFar:ue.world.fogFar},balanced:{view:800,fogNear:170,fogFar:770},performance:{view:540,fogNear:130,fogFar:510}};let na=null;function Mx(){return na||(na=new _i({vertexColors:!0,roughness:.93,metalness:0})),na}function bx(i,t){i.add(new Bf(13953023,10323555,1.05));const e=new jh(16770749,2.25);if(e.position.set(90,160,55),e.castShadow=t,t){e.shadow.mapSize.set(2048,2048);const n=90;e.shadow.camera.left=-n,e.shadow.camera.right=n,e.shadow.camera.top=n,e.shadow.camera.bottom=-n,e.shadow.camera.near=10,e.shadow.camera.far=460,e.shadow.bias=-5e-4,e.shadow.normalBias=.04}return i.add(e),i.add(e.target),e}function zr(i,t,e,n,s,r){const o=i<e?e-i:i>n?i-n:0,a=t<s?s-t:t>r?t-r:0;return Math.hypot(o,a)}const Vl=()=>typeof performance<"u"?performance.now():Date.now();function Sx(i,t){const e=ue.world.seed,n=lu();i.background=new ce(10471138),i.fog=new Zs(ta,ue.world.fogNear,ue.world.fogFar),yx(i);const s=bx(i,t.shadows),r=ex(i,n),o=r.colliders,a=r.instances;for(const U of a)U.group.visible=!1;const c=new Me;c.name="streamed-world",i.add(c);const l=[],h=[],d=new Map,u=Math.ceil(n.half/Ae)+1;let f=ea[t.quality??"high"].view,g=ue.world.colliderRadius,_=NaN,m=NaN,p=!0,x=!0,y=NaN,v=NaN;const R=(U,G)=>{const V=`${U},${G}`,Z=U*Ae,J=Z+Ae,nt=G*Ae,lt=nt+Ae,ft=new Me;ft.name=`chunk-${U}-${G}`,ft.matrixAutoUpdate=!1,c.add(ft);const _t=[],xt=[],k=vx(n,U,G,Ae),w=new le(k,xx());w.name="terrain",w.receiveShadow=!0,w.matrixAutoUpdate=!1,ft.add(w),xt.push(...j_(n,Z,J,nt,lt)),xt.push(...$_(Z,J,nt,lt)),xt.push(...hx(ft,_t,hr,Z,J,nt,lt)),lx(ft,n,xt);const W=J_(n,U,G,e);if(_t.push(...W.colliders),!W.buildings.isEmpty){const Q=new le(W.buildings.build(),Mx());Q.name="city-buildings",Q.castShadow=!0,Q.receiveShadow=!0,Q.matrixAutoUpdate=!1,ft.add(Q)}for(const Q of tx(W.trees))ft.add(Q);const K={cx:U,cz:G,key:V,group:ft,minX:Z,maxX:J,minZ:nt,maxZ:lt,colliders:_t,roads:xt};return d.set(V,K),K},E=U=>{c.remove(U.group),U.group.traverse(G=>{G instanceof Qa?G.dispose():G instanceof le&&G.geometry.dispose()}),d.delete(U.key),p=!0,x=!0},T=[],A=()=>{l.length=0;const U=g;for(const G of d.values()){let V=!1;for(const Z of T)if(zr(Z.x,Z.z,G.minX,G.maxX,G.minZ,G.maxZ)<=U+2){V=!0;break}if(V)for(const Z of G.colliders){let J=!1;for(const nt of T)if(Z.maxX>=nt.x-U&&Z.minX<=nt.x+U&&Z.maxZ>=nt.z-U&&Z.minZ<=nt.z+U){J=!0;break}J&&l.push(Z)}}for(const G of o){let V=!1;for(const Z of T)if(G.maxX>=Z.x-U&&G.minX<=Z.x+U&&G.maxZ>=Z.z-U&&G.minZ<=Z.z+U){V=!0;break}V&&l.push(G)}},M=()=>{h.length=0;const U=420;for(const G of d.values()){let V=!1;for(const Z of T)if(zr(Z.x,Z.z,G.minX,G.maxX,G.minZ,G.maxZ)<=U){V=!0;break}V&&h.push(...G.roads)}},b=(U,G,V)=>{T.length=0,T.push({x:U,z:G});for(const lt of V)T.push({x:lt.x,z:lt.z});(!Number.isFinite(_)||Math.hypot(U-_,G-m)>6)&&(_=U,m=G,p=!0);const Z=f+Ae*1.5;for(const lt of[...d.values()]){let ft=!1;for(const _t of T)if(zr(_t.x,_t.z,lt.minX,lt.maxX,lt.minZ,lt.maxZ)<=Z){ft=!0;break}ft||E(lt)}const J=[],nt=new Set;for(const lt of T){const ft=Math.floor((lt.x-f)/Ae),_t=Math.floor((lt.x+f)/Ae),xt=Math.floor((lt.z-f)/Ae),k=Math.floor((lt.z+f)/Ae);for(let w=xt;w<=k;w++)for(let W=ft;W<=_t;W++){if(Math.abs(W)>u||Math.abs(w)>u)continue;const K=`${W},${w}`;if(d.has(K)||nt.has(K))continue;const Q=zr(lt.x,lt.z,W*Ae,W*Ae+Ae,w*Ae,w*Ae+Ae);Q>f||(nt.add(K),J.push({cx:W,cz:w,d:Q}))}}if(J.length){J.sort((_t,xt)=>_t.d-xt.d);const lt=Vl();let ft=0;for(const _t of J)if(R(_t.cx,_t.cz),ft++,p=!0,x=!0,ft>=2||Vl()-lt>6)break}for(const lt of a){let ft=!1;for(const _t of T)if(Math.hypot(_t.x-lt.def.x,_t.z-lt.def.z)<=f+lt.def.reserve+260){ft=!0;break}lt.group.visible=ft}p&&(A(),p=!1),(x||!Number.isFinite(y)||Math.hypot(U-y,G-v)>40)&&(y=U,v=G,M(),x=!1)},P=Math.floor(Oe.x/Ae),I=Math.floor(Oe.z/Ae);for(let U=-1;U<=1;U++)for(let G=-1;G<=1;G++)R(P+G,I+U);const H=(U,G)=>dx(n,U,G),F=ea[t.quality??"high"];i.fog=new Zs(ta,F.fogNear,F.fogFar);const Y={colliders:l,roads:h,mainRoads:sr,districts:xn,landmarks:Ls.map(U=>({name:U.name,x:U.x,z:U.z,district:U.district,label:U.label,reserve:U.reserve})),spawn:Oe,half:n.half,raster:null,rasterHalf:n.half,tigrisX:Ye,riverHalf:Fe,terrain:n};return b(Oe.x,Oe.z,[]),{terrain:n,colliders:l,roads:h,map:Y,ground:H,update(U,G,V=[]){const Z=Math.round(U/2)*2,J=Math.round(G/2)*2;s.target.position.set(Z,0,J),s.position.set(Z+90,160,J+55),s.target.updateMatrixWorld(),b(U,G,V)},setQuality(U){const G=ea[U];f=G.view,i.fog=new Zs(ta,G.fogNear,G.fogFar),p=!0,_=NaN}}}const fs=(i,t=.92)=>new _i({color:i,roughness:t,flatShading:!0});function Hs(i,t,e,n){const s=new Pn(i,t,e,10),r=new le(s,n);r.position.y=-e/2,r.castShadow=!0;const o=new le(new gi(i,10,8),n);o.castShadow=!0;const a=new Me;return a.add(r,o),a}function ps(i,t,e=1,n=1,s=1){const r=new le(new gi(i,12,10),t);return r.scale.set(e,n,s),r.castShadow=!0,r}function Ex(i=3046763){const t=fs(13011043),e=fs(i),n=fs(3752013),s=fs(2564638,.75),r=fs(1906451,1),o=fs(15262420),a=new Me,c=new Me;c.position.y=.96,a.add(c);const l=new le(new Pn(.165,.145,.24,12),n);l.scale.set(1.18,1,.72),l.position.y=-.03,l.castShadow=!0,c.add(l);const h=new Me;h.position.y=.04,c.add(h);const d=new le(new Pn(.195,.155,.52,14),e);d.scale.set(1.22,1,.66),d.position.y=.26,d.castShadow=!0,h.add(d);const u=ps(.19,e,1.24,.55,.68);u.position.y=.49,h.add(u);const f=new Me;f.position.y=.26,h.add(f);const g=new le(new Pn(.085,.105,.07,12),o);g.position.y=.53,h.add(g);const _=new Me;_.position.y=.5,h.add(_);const m=new le(new Pn(.052,.062,.15,10),t);m.position.y=.03,m.castShadow=!0,_.add(m);const p=new Me;p.position.y=.09,_.add(p);const x=ps(.145,t,.9,1.16,.97);x.position.y=.16,p.add(x);const y=ps(.105,t,.82,.8,.9);y.position.set(0,.07,.015),p.add(y);const v=new le(new gi(.153,14,10,0,Math.PI*2,0,Math.PI*.56),r);v.scale.set(.93,1.12,1),v.position.set(0,.185,-.014),v.castShadow=!0,p.add(v);for(const P of[-1,1]){const I=ps(.036,t,.55,1,.8);I.position.set(.132*P,.16,0),p.add(I)}const R=P=>{const I=new Me;I.position.set(.255*P,.44,0),h.add(I),I.add(Hs(.062,.07,.16,e));const H=Hs(.052,.062,.15,t);H.position.y=-.14,I.add(H);const F=new Me;F.position.y=-.3,I.add(F),F.add(Hs(.046,.056,.24,t));const Y=ps(.052,t,.75,1.3,.95);Y.position.y=-.31,F.add(Y);const U=new Me;return U.position.y=-.31,F.add(U),{shoulder:I,fore:F,handAnchor:U}},E=P=>{const I=new Me;I.position.set(.115*P,-.06,0),c.add(I),I.add(Hs(.088,.072,.44,n));const H=new Me;H.position.y=-.46,I.add(H),H.add(Hs(.062,.05,.38,n));const F=new Me;F.position.set(0,-.405,0),H.add(F);const Y=new le(new gn(.115,.075,.27),s);Y.position.set(0,0,.05),Y.castShadow=!0,F.add(Y);const U=ps(.055,s,1.05,.65,1.1);U.position.set(0,-.01,.175),F.add(U);const G=new Me;return G.position.set(0,0,.05),F.add(G),{hip:I,shin:H,ankle:F,footAnchor:G}},T=R(-1),A=R(1),M=E(-1),b=E(1);return{group:a,hips:c,spine:h,torso:h,neck:_,head:p,chest:f,armL:T.shoulder,armR:A.shoulder,foreL:T.fore,foreR:A.fore,handL:T.handAnchor,handR:A.handAnchor,legL:M.hip,legR:b.hip,shinL:M.shin,shinR:b.shin,ankleL:M.ankle,ankleR:b.ankle,footL:M.footAnchor,footR:b.footAnchor}}const ms=(i,t)=>({obj:i,axis:t});function Tx(i){const t=(n,s)=>[ms(n,"x"),ms(n,"z"),ms(s,"x")],e=(n,s)=>[ms(n,"x"),ms(n,"z"),ms(s,"x")];return[{a:i.hips,b:i.chest,r:.25,core:!0,joints:[]},{a:i.chest,b:i.head,r:.18,core:!0,joints:[]},{a:i.legL,b:i.shinL,r:.11,core:!1,joints:e(i.legL,i.shinL)},{a:i.shinL,b:i.footL,r:.08,core:!1,joints:e(i.legL,i.shinL)},{a:i.legR,b:i.shinR,r:.11,core:!1,joints:e(i.legR,i.shinR)},{a:i.shinR,b:i.footR,r:.08,core:!1,joints:e(i.legR,i.shinR)},{a:i.armL,b:i.foreL,r:.07,core:!1,joints:t(i.armL,i.foreL)},{a:i.foreL,b:i.handL,r:.065,core:!1,joints:t(i.armL,i.foreL)},{a:i.armR,b:i.foreR,r:.07,core:!1,joints:t(i.armR,i.foreR)},{a:i.foreR,b:i.handR,r:.065,core:!1,joints:t(i.armR,i.foreR)}]}const ri=new B,oi=new B,rn=new B,Li=new B,Cx=[.05,.25,.5,.75,.95,1];function Rx(i,t){let e=null,n=.001;for(const s of i){s.a.getWorldPosition(ri),s.b.getWorldPosition(oi);const r=Math.min(ri.x,oi.x)-s.r,o=Math.max(ri.x,oi.x)+s.r,a=Math.min(ri.y,oi.y)-s.r,c=Math.max(ri.y,oi.y)+s.r,l=Math.min(ri.z,oi.z)-s.r,h=Math.max(ri.z,oi.z)+s.r;for(const d of t){const u=d.base??0;if(!(o<d.minX||r>d.maxX||c<u||a>d.height||h<d.minZ||l>d.maxZ))for(const f of Cx){rn.lerpVectors(ri,oi,f);const g=ci.clamp(rn.x,d.minX,d.maxX),_=ci.clamp(rn.y,u,d.height),m=ci.clamp(rn.z,d.minZ,d.maxZ),p=rn.x-g,x=rn.y-_,y=rn.z-m,v=p*p+x*x+y*y;if(v>=s.r*s.r)continue;const R=v<=1e-8;if(R){let A=1/0;const M=(b,P,I)=>{const H=b*b+P*P+I*I;H<A&&(A=H,Li.set(b,P,I))};M(d.minX-s.r-rn.x,0,0),M(d.maxX+s.r-rn.x,0,0),M(0,d.height+s.r-rn.y,0),u>.05&&M(0,u-s.r-rn.y,0),M(0,0,d.minZ-s.r-rn.z),M(0,0,d.maxZ+s.r-rn.z)}else{const A=Math.sqrt(v),M=(s.r-A)/A;Li.set(p*M,x*M,y*M)}const E=Math.hypot(Li.x,Li.z);if(!s.core&&!R&&Li.y>E)continue;const T=s.core?E:Li.length();T>n&&(n=T,e={seg:s,push:Li.clone(),point:rn.clone()})}}}return e}const on=ue.player,an=ue.world.bound,ia=.7,Ax=.96,wx=new B,Br=new B,Hr=new B,Px=new B,Lx=new B,Wl=new mi,Xl=new mi,$l=new B,Yl=new B,ql=new B,jl=new B,sa=new B,Dx=new B(0,-1,0),Ct=ci.clamp,we=(i,t)=>1-Math.exp(-t*i);function Xs(i,t){let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}function Gr(i,t,e){return i+Xs(i,t)*e}class Zl{constructor(t,e,n,s=()=>0){this.colliders=n,this.ground=s,this.name=t,this.rig=Ex(e),this.group=this.rig.group,this.segments=Tx(this.rig);const r=this.rig,o=(a,c,l)=>new B(a,c,l);this.parts=[{obj:r.hips,off:o(0,-.02,0),r:.24,auth:1,core:!0},{obj:r.chest,off:o(0,0,0),r:.26,auth:1,core:!0},{obj:r.head,off:o(0,.16,0),r:.16,auth:1,core:!0},{obj:r.shinL,off:o(0,-.2,0),r:.12,auth:.55,core:!1},{obj:r.shinR,off:o(0,-.2,0),r:.12,auth:.55,core:!1},{obj:r.footL,off:o(0,0,0),r:.15,auth:.55,core:!1},{obj:r.footR,off:o(0,0,0),r:.15,auth:.55,core:!1},{obj:r.handL,off:o(0,0,0),r:.09,auth:.4,core:!1},{obj:r.handR,off:o(0,0,0),r:.09,auth:.4,core:!1}]}colliders;ground;rig;group;velocity=new B;yaw=Math.PI;grounded=!0;running=!1;speed=0;name;time=0;phase=0;prevSpeed=0;accelSmooth=0;prevYawAnim=0;yawVelSmooth=0;slopePitch=0;slopeRoll=0;lookYaw=0;lookPitch=0;camLook=!1;camLookYaw=0;camLookPitch=0;landT=99;landStrength=0;landSmooth=0;prevJoint=new Map;staggerT=99;staggerStrength=0;airTime=0;footDiffL=0;footDiffR=0;footLiftL=0;footLiftR=0;cautionSmooth=1;balanceAmt=0;mantle=null;mantleBlend=0;pendingJumpT=0;crouchAmt=0;jumpBufferT=0;coyoteT=0;mantleGrab=new B;mantleRight=new B(1,0,0);mantleInward=new B(0,0,1);moveBlend=0;airBlend=0;airVyLatch=0;airFallLatch=0;descentRate=0;netGrounded=!0;parts;segments;get position(){return this.group.position}setCameraLook(t,e){this.camLook=!0,this.camLookYaw=t,this.camLookPitch=e}clearCameraLook(){this.camLook=!1}spawn(t,e,n){this.group.position.set(t,this.ground(t,e),e),this.yaw=n,this.prevYawAnim=n,this.velocity.set(0,0,0),this.grounded=!0,this.speed=0,this.prevSpeed=0,this.landT=99,this.staggerT=99,this.landSmooth=0,this.prevJoint.clear(),this.lookYaw=0,this.lookPitch=0,this.moveBlend=0,this.airBlend=0,this.airVyLatch=0,this.airFallLatch=0,this.descentRate=0,this.footDiffL=0,this.footDiffR=0,this.footLiftL=0,this.footLiftR=0,this.cautionSmooth=1,this.balanceAmt=0,this.mantle=null,this.mantleBlend=0,this.pendingJumpT=0,this.jumpBufferT=0,this.coyoteT=0,this.crouchAmt=0,this.group.rotation.set(0,n,0)}supportHeightAt(t,e,n){return this.supportInfoAt(t,e,n).height}supportInfoAt(t,e,n){let s=this.ground(t,e),r=t,o=e,a=Math.min(an-Math.abs(t),an-Math.abs(e)),c={minX:-an,maxX:an,minZ:-an,maxZ:an},l=!1;for(const h of this.colliders)t>=h.minX&&t<=h.maxX&&e>=h.minZ&&e<=h.maxZ&&h.height>s&&h.height<=n+ia&&(s=h.height,r=(h.minX+h.maxX)/2,o=(h.minZ+h.maxZ)/2,a=Math.min(t-h.minX,h.maxX-t,e-h.minZ,h.maxZ-e),c=h,l=!0);return{height:s,margin:a,cx:r,cz:o,rect:c,onCollider:l}}step(t,e,n,s,r=!1){this.running=n;const o=this.group.position,a=this.grounded,c=Ct(e.length(),0,1);if(this.mantle){const _=this.mantle;_.t+=t;const m=Ct(_.t/_.dur,0,1),p=m*m*(3-2*m);o.lerpVectors(_.from,_.to,p),o.y+=Math.sin(m*Math.PI)*.1,this.velocity.set(0,0,0),this.speed=0,this.grounded=!1,this.yaw=Gr(this.yaw,_.yaw,we(t,12)),this.group.rotation.y=this.yaw,m>=1&&(o.y=_.to.y,this.mantle=null,this.grounded=!0),this.animate(t);return}let l=1;if(this.grounded&&c>.05){const _=e.x/c,m=e.z/c,p=this.supportHeightAt(o.x+_*.55,o.z+m*.55,o.y),x=this.supportHeightAt(o.x,o.z,o.y),y=(p-x)/.55;l=Ct(1-y*.18,.75,1.12)}if(this.grounded){const _=this.supportInfoAt(o.x,o.z,o.y),m=(V,Z)=>{let J=1/0;return V>1e-4?J=Math.min(J,(_.rect.maxX-o.x)/V):V<-1e-4&&(J=Math.min(J,(_.rect.minX-o.x)/V)),Z>1e-4?J=Math.min(J,(_.rect.maxZ-o.z)/Z):Z<-1e-4&&(J=Math.min(J,(_.rect.minZ-o.z)/Z)),J},p=Math.sin(this.yaw),x=Math.cos(this.yaw),y=Math.cos(this.yaw),v=-Math.sin(this.yaw),R=this.supportHeightAt(o.x,o.z,o.y),E=(V,Z)=>{const J=this.supportHeightAt(o.x+V*.32,o.z+Z*.32,o.y),nt=this.supportHeightAt(o.x+V*.55,o.z+Z*.55,o.y),lt=_t=>_t>R+.04&&_t<=R+ia,ft=_t=>_t<R-.04&&_t>.05;return lt(J)||lt(nt)||ft(J)||ft(nt)},T=m(p,x),A=m(-p,-x),M=m(-y,-v),b=m(y,v),P=T+A>=.5,I=P&&E(p,x)?1.2:T,H=P&&E(-p,-x)?1.2:A,U=Math.min(I,H,M,b),G=Ct(.45+U*.8,.45,1);this.cautionSmooth+=(G-this.cautionSmooth)*we(t,6),this.balanceAmt=1-this.cautionSmooth}else this.cautionSmooth+=(1-this.cautionSmooth)*we(t,3),this.balanceAmt=1-this.cautionSmooth;const h=(n?on.runSpeed:on.walkSpeed)*l*(this.grounded?this.cautionSmooth:1),d=we(t,this.grounded?c>.05?9:11:1.6);if(this.velocity.x+=(e.x*h-this.velocity.x)*d,this.velocity.z+=(e.z*h-this.velocity.z)*d,this.grounded?this.coyoteT=.1:this.coyoteT=Math.max(0,this.coyoteT-t),this.pendingJumpT>0)this.pendingJumpT-=t,this.pendingJumpT<=0&&(this.pendingJumpT=0,this.velocity.y=on.jumpVelocity,this.grounded=!1,this.coyoteT=0);else if(s&&this.grounded)this.pendingJumpT=.08;else if(s&&this.coyoteT>0&&this.velocity.y<=.5)this.velocity.y=on.jumpVelocity,this.grounded=!1,this.coyoteT=0;else if(this.grounded)this.velocity.y=0;else{s?this.jumpBufferT=.15:this.jumpBufferT=Math.max(0,this.jumpBufferT-t);const _=this.velocity.y<0?on.fallGravityMultiplier:r?1:on.lowJumpGravityMultiplier;this.velocity.y+=on.gravity*_*t}const u=o.y;o.x+=this.velocity.x*t,o.z+=this.velocity.z*t,o.y+=this.velocity.y*t;let f=0;o.x>an&&(f=Math.max(f,this.velocity.x),o.x=an,this.velocity.x=Math.min(0,this.velocity.x)),o.x<-an&&(f=Math.max(f,-this.velocity.x),o.x=-an,this.velocity.x=Math.max(0,this.velocity.x)),o.z>an&&(f=Math.max(f,this.velocity.z),o.z=an,this.velocity.z=Math.min(0,this.velocity.z)),o.z<-an&&(f=Math.max(f,-this.velocity.z),o.z=-an,this.velocity.z=Math.max(0,this.velocity.z)),f=Math.max(f,this.resolvePartCollisions(o));let g=!1;if(!this.grounded&&r&&(g=this.tryMantle(o,e,c)),!g){let _=this.supportHeightAt(o.x,o.z,u);if(a){const m=Math.sin(this.yaw),p=Math.cos(this.yaw);if(this.velocity.x*m+this.velocity.z*p>.5){const y=this.supportHeightAt(o.x+m*.5,o.z+p*.5,u);y>_+.45&&(_=y)}}if(this.velocity.y<=0&&o.y<=_)if(!a)_-u>.12&&this.startLedgeCatch(o,u,_)?this.velocity.set(0,0,0):(this.velocity.y<-3&&this.triggerLand(Ct(-this.velocity.y/13,.25,1)),o.y=_,this.jumpBufferT>0&&(this.pendingJumpT=.08,this.jumpBufferT=0),this.velocity.y=0,this.grounded=!0,this.descentRate=0);else if(o.y<_){const m=Math.hypot(this.velocity.x,this.velocity.z),p=Ct(1.4+m*.5,1.4,4.2);o.y=Math.min(_,o.y+p*t),this.velocity.y=0,this.grounded=!0,this.descentRate=0}else o.y=_,this.velocity.y=0,this.grounded=!0,this.descentRate=0;else if(a&&this.velocity.y<=0&&u-_<=.6&&_<u){const m=24*on.fallGravityMultiplier;this.descentRate=Math.min(this.descentRate+m*t,7),o.y-=this.descentRate*t,o.y<=_&&(o.y=_,this.velocity.y=0,this.descentRate=0),this.grounded=!0}else this.grounded=!1,this.descentRate=0}if(f>4.5&&this.staggerT>.3&&(this.staggerT=0,this.staggerStrength=Ct(f/11,.3,1)),this.speed=Math.hypot(this.velocity.x,this.velocity.z),c>.08&&this.speed>.5){const _=Math.atan2(this.velocity.x,this.velocity.z);this.yaw=Gr(this.yaw,_,Math.min(1,on.turnRate*t))}else c>.08&&(this.yaw=Gr(this.yaw,Math.atan2(e.x,e.z),Math.min(1,on.turnRate*t)));this.group.rotation.y=this.yaw,this.animate(t)}resolvePartCollisions(t){this.group.updateMatrixWorld(!0);let e=0,n=0,s=0;for(const r of this.parts){const o=r.obj.localToWorld(wx.copy(r.off));o.x+=n,o.z+=s;for(const a of this.colliders){if(!r.core&&a.height-o.y<ia)continue;const c=a.base??0;if(c>.05&&o.y<=c)continue;if(o.x>=a.minX&&o.x<=a.maxX&&o.z>=a.minZ&&o.z<=a.maxZ){if(!r.core||o.y>=a.height)continue;const R=o.x-(a.minX-r.r),E=a.maxX+r.r-o.x,T=o.z-(a.minZ-r.r),A=a.maxZ+r.r-o.z,M=Math.min(R,E,T,A);M===R?(t.x-=R,n-=R,this.velocity.x>0&&(e=Math.max(e,this.velocity.x),this.velocity.x=0)):M===E?(t.x+=E,n+=E,this.velocity.x<0&&(e=Math.max(e,-this.velocity.x),this.velocity.x=0)):M===T?(t.z-=T,s-=T,this.velocity.z>0&&(e=Math.max(e,this.velocity.z),this.velocity.z=0)):(t.z+=A,s+=A,this.velocity.z<0&&(e=Math.max(e,-this.velocity.z),this.velocity.z=0));continue}const h=Ct(o.x,a.minX,a.maxX),d=Ct(o.y,c,a.height),u=Ct(o.z,a.minZ,a.maxZ),f=o.x-h,g=o.y-d,_=o.z-u,m=f*f+g*g+_*_;if(m>=r.r*r.r||m<1e-8)continue;const p=Math.sqrt(m),x=(r.r-p)/p,y=f*x*r.auth,v=_*x*r.auth;if(!(Math.abs(y)<1e-6&&Math.abs(v)<1e-6)&&(t.x+=y,t.z+=v,n+=y,s+=v,o.x+=y,o.z+=v,r.core)){const R=Math.hypot(f,_);if(R>1e-6){const E=f/R,T=_/R,A=this.velocity.x*E+this.velocity.z*T;A<0&&(e=Math.max(e,-A),this.velocity.x-=A*E,this.velocity.z-=A*T)}}}}return e}tryMantle(t,e,n){if(this.velocity.y>2.5||this.velocity.y<-4.5)return!1;const s=n>.1?e.x/n:Math.sin(this.yaw),r=n>.1?e.z/n:Math.cos(this.yaw);let o=null;for(const c of this.colliders){const l=c.height;if(l<1.2)continue;let h,d,u,f,g=0;if(t.x>=c.minX&&t.x<=c.maxX&&t.z>=c.minZ&&t.z<=c.maxZ){if(t.y>=l-.05)continue;const v=t.x-c.minX,R=c.maxX-t.x,E=t.z-c.minZ,T=c.maxZ-t.z,A=Math.min(v,R,E,T);if(A>.35)continue;A===v?(h=c.minX,d=t.z,u=-1,f=0):A===R?(h=c.maxX,d=t.z,u=1,f=0):A===E?(h=t.x,d=c.minZ,u=0,f=-1):(h=t.x,d=c.maxZ,u=0,f=1)}else{h=Ct(t.x,c.minX,c.maxX),d=Ct(t.z,c.minZ,c.maxZ);const v=t.x-h,R=t.z-d;if(g=Math.hypot(v,R),g<.05||g>.62)continue;u=v/g,f=R/g}if(-(s*u+r*f)<.45)continue;const m=l-t.y;if(m<.05||m>2.3)continue;let p=h-u*.55,x=d-f*.55;c.minX+.45<=c.maxX-.45&&(p=Ct(p,c.minX+.45,c.maxX-.45)),c.minZ+.45<=c.maxZ-.45&&(x=Ct(x,c.minZ+.45,c.maxZ-.45));const y=g+m*.1;(!o||y<o.score)&&(o={top:l,x:p,z:x,inX:-u,inZ:-f,grabX:h,grabZ:d,score:y})}if(!o)return!1;const a=Math.atan2(o.inX,o.inZ);return this.mantle={t:0,dur:.48,from:t.clone(),to:new B(o.x,o.top,o.z),yaw:a,grab:new B(o.grabX,o.top,o.grabZ),right:new B(Math.cos(a),0,-Math.sin(a))},this.mantleGrab.copy(this.mantle.grab),this.mantleRight.copy(this.mantle.right),this.mantleInward.set(o.inX,0,o.inZ),this.velocity.set(0,0,0),!0}triggerLand(t){this.landT=0,this.landStrength=t}startLedgeCatch(t,e,n){const s=this.supportInfoAt(t.x,t.z,e),r=s.rect;if(!s.onCollider||n<=.05)return!1;const o=t.x-r.minX,a=r.maxX-t.x,c=t.z-r.minZ,l=r.maxZ-t.z,h=Math.min(o,a,c,l);if(h>.45)return!1;let d=0,u=0,f=t.x,g=t.z;h===o?(d=1,f=r.minX,g=Ct(t.z,r.minZ,r.maxZ)):h===a?(d=-1,f=r.maxX,g=Ct(t.z,r.minZ,r.maxZ)):h===c?(u=1,g=r.minZ,f=Ct(t.x,r.minX,r.maxX)):(u=-1,g=r.maxZ,f=Ct(t.x,r.minX,r.maxX));const _=n-Math.min(e,t.y),m=Math.min(.32,(r.maxX-r.minX)*.3),p=Math.min(.32,(r.maxZ-r.minZ)*.3),x=Ct(t.x+d*.3,r.minX+m,r.maxX-m),y=Ct(t.z+u*.3,r.minZ+p,r.maxZ-p),v=Math.atan2(d,u);return this.mantle={t:0,dur:Ct(.28+_*.34,.3,.52),from:t.clone(),to:new B(x,n,y),yaw:v,grab:new B(f,n,g),right:new B(Math.cos(v),0,-Math.sin(v))},this.mantleGrab.copy(this.mantle.grab),this.mantleRight.copy(this.mantle.right),this.mantleInward.set(d,0,u),this.pendingJumpT=0,!0}setNetworkPose(t){this.netTarget={...t}}netTarget=null;updateRemote(t){const e=this.netTarget;if(!e)return;const n=this.group.position;(Math.hypot(e.x-n.x,e.z-n.z)>25||Math.abs(e.y-n.y)>12)&&n.set(e.x,e.y,e.z);const s=n.y,r=we(t,ue.network.interpolation);n.x+=(e.x-n.x)*r,n.y+=(e.y-n.y)*r,n.z+=(e.z-n.z)*r,this.yaw=Gr(this.yaw,e.yaw,r),this.group.rotation.y=this.yaw,e.camYaw!==void 0&&this.setCameraLook(e.camYaw,e.camPitch??0),this.speed=e.speed,this.running=e.run;const o=t>0?(e.y-s)/t:0;e.grounded&&!this.netGrounded&&o<-2.5&&this.triggerLand(Ct(-o/13,.25,1)),this.netGrounded=e.grounded,this.animate(t,e.grounded)}pose(){const t={x:this.position.x,y:this.position.y,z:this.position.z,yaw:this.yaw,speed:this.speed,grounded:this.grounded,run:this.running};return this.camLook&&(t.camYaw=this.camLookYaw,t.camPitch=this.camLookPitch),t}animate(t,e){const n=e??this.grounded,s=this.rig,r=this.group.position;this.time+=t;const o=this.time,a=Ct((this.speed-on.walkSpeed*.95)/(on.runSpeed*.94-on.walkSpeed*.95),0,1),c=Math.PI*2,l=Vt=>(Vt%1+1)%1,h=(Vt,Kt,ae)=>Vt+(Kt-Vt)*ae,d=t>0?Ct((this.speed-this.prevSpeed)/t,-24,24):0;this.prevSpeed=this.speed,this.accelSmooth+=(d-this.accelSmooth)*we(t,7);const u=t>0?Xs(this.prevYawAnim,this.yaw)/t:0;if(this.prevYawAnim=this.yaw,this.yawVelSmooth+=(Ct(u,-8,8)-this.yawVelSmooth)*we(t,9),t>0){const Vt=Math.sin(this.yaw),Kt=Math.cos(this.yaw),ae=Math.cos(this.yaw),ye=-Math.sin(this.yaw),pe=.38,C=this.supportHeightAt(r.x+Vt*pe,r.z+Kt*pe,r.y),z=this.supportHeightAt(r.x-Vt*pe,r.z-Kt*pe,r.y),q=this.supportHeightAt(r.x+ae*pe,r.z+ye*pe,r.y),j=this.supportHeightAt(r.x-ae*pe,r.z-ye*pe,r.y),X=.6,ht=Math.abs(C-z)<=X?Math.atan2(C-z,pe*2):0,bt=Math.abs(q-j)<=X?Math.atan2(q-j,pe*2):0;this.slopePitch+=(ht-this.slopePitch)*we(t,8),this.slopeRoll+=(bt-this.slopeRoll)*we(t,8)}this.landT+=t,this.staggerT+=t,this.mantleBlend+=((this.mantle?1:0)-this.mantleBlend)*we(t,10);const f=this.pendingJumpT>0?Math.sin(Ct(1-this.pendingJumpT/.08,0,1)*Math.PI*.5):0;this.crouchAmt+=(f-this.crouchAmt)*we(t,18);const g=this.crouchAmt,_=this.landT<1.2?this.landStrength*Math.exp(-this.landT*5.5):0;this.landSmooth+=(_-this.landSmooth)*we(t,12);const m=this.landSmooth,p=this.staggerT<2?this.staggerStrength*Math.exp(-this.staggerT*3):0;n?this.airTime=0:this.airTime+=t;const x=n&&this.speed>.25?Ct(this.speed/2.2,0,1):0;this.moveBlend+=(x-this.moveBlend)*we(t,x>this.moveBlend?10:3.2),this.airBlend+=((n?0:1)-this.airBlend)*we(t,n?7:12);const y=this.moveBlend,v=(Vt,Kt)=>{for(let ae=1;ae<Kt.length;ae++)if(Vt<=Kt[ae][0]){const[ye,pe]=Kt[ae-1],[C,z]=Kt[ae],q=Ct((Vt-ye)/(C-ye),0,1);return pe+(z-pe)*(q*q*(3-2*q))}return Kt[Kt.length-1][1]},R=.62,T=R+(.26-R)*a,A=1.18,b=A+(2.7-A)*a,P=Ct(this.speed/on.walkSpeed,0,1),I=b*(.62+.38*P),H=1+Ct((this.slopePitch-.3)*4.5,0,2)+(1-this.cautionSmooth)*.25,F=this.speed/I*H;n&&this.speed>.05?this.phase+=t*F*c:n||(this.phase+=t*2.2);const Y=l(this.phase/c),U=l(Y+.5),G=this.speed*T/Math.max(F,.05),V=Ct(this.slopePitch*2.2,0,1),Z=Math.sin(o*1.7),J=[[0,-.2],[.07,0],[.36,.02],[.46,.18],[.56,.34],[.62,.46],[.7,.18],[.8,-.06],[.9,-.16],[1,-.2]],nt=[[0,.02],[.06,0],[.14,.1],[.2,.34],[.26,.62],[.36,.86],[.5,.72],[.66,.32],[.8,.02],[.9,-.06],[1,.02]],lt=Vt=>h(v(Vt,J),v(Vt,nt),a),ft=Vt=>{const Kt=Math.cos(Vt),ae=Math.sin(Vt);return .0375*Kt+(ae>=0?.185*ae:.085*-ae)},_t=.46,xt=.405,k=.861,w=.5+(.4-.5)*a,W=G*w,K=W-G,Q=ft(lt(0)),st=ft(lt(T)),Mt=.045+.2*a,D=Vt=>{const Kt=lt(Vt);if(Vt<T){const j=Vt/T;return{z:W-G*j,y:ft(Kt),pitch:Kt}}const ae=(Vt-T)/(1-T),ye=ae*ae*(3-2*ae),pe=K+(W-K)*ye,C=Math.sin(Math.PI*Math.pow(ae,1-.15*a)),z=st+(Q-st)*ye,q=Math.max(z+Mt*C,ft(Kt)+.004);return{z:pe,y:q,pitch:Kt}},vt=D(Y),dt=D(U),ct=(Vt,Kt,ae)=>{const ye=ae-Kt,pe=Ct(Math.hypot(Vt,ye),Math.abs(_t-xt)+.03,_t+xt-.004),C=Ct((pe*pe-_t*_t-xt*xt)/(2*_t*xt),-1,1),z=Math.acos(C),q=Math.atan2(Vt,ye),j=Math.atan2(xt*Math.sin(z),_t+xt*Math.cos(z));return[-(q+j),z]},it=Ct(this.velocity.y/6,-1,1);n||(this.airVyLatch=it,this.airFallLatch=Ct(-it,0,1));const It=this.airVyLatch,gt=(.045+.17*a)*y+Ct(this.accelSmooth*.011,-.06,.22)+Ct(this.slopePitch,0,.5)*.12*y;s.spine.rotation.x=gt+m*.38-p*.3+Z*.012-It*.07*this.airBlend,s.spine.rotation.z=Ct(-this.yawVelSmooth*this.speed*.011,-.34,.34)+Math.sin(o*21)*.07*p,s.spine.rotation.y=Ct(Math.sin(this.phase)*.08*(.45+.55*a)*y-this.yawVelSmooth*.03,-.4,.4),s.hips.rotation.x=0,s.hips.rotation.z=n?Math.sin(o*.45)*.022*(1-y):0,s.hips.rotation.y=-Math.sin(this.phase)*.06*(.45+.55*a)*y;const Gt=Ax-.008-m*.17-g*.13+Z*.008*(1-y),re=.038,oe=.075,L=.06+(.1-.06)*a,S=re+(oe-re)*a,$=n?-y*S*.5*(1+Math.cos(c*2*(Y-L))):0,tt=Gt+$;let rt=1/0;if(n)for(const Vt of[vt,dt]){const Kt=Math.sqrt(Math.max(k*k-Vt.z*Vt.z,4e-4));rt=Math.min(rt,Vt.y+.06+Kt)}const N=tt-Math.max(0,tt-rt)*y;s.hips.position.y=N,s.hips.position.x=n?Math.sin(c*Y)*(.02-.006*a)*y+Math.sin(o*.45)*.02*(1-y):0;const at=(Vt,Kt)=>Vt+(Kt-Vt)*y,et=N-.06,[ut,Rt]=ct(vt.z,vt.y,et),[pt,Tt]=ct(dt.z,dt.y,et),Wt=at(.05,ut),Ht=at(-.05,pt),At=at(.07,Rt),Zt=at(.07,Tt),O=Math.sin(c*Y)*(.3+.42*a)*(1-V*.2),yt=at(Z*.035,-O),Et=at(-Z*.035,O),Nt=at(-.08,-.07-a*.06),mt=at(.08,.07+a*.06),ot=-(.26+.85*a),zt=at(-.14,ot),Yt=at(-.14,ot),ge=this.airBlend,te=(Vt,Kt)=>Vt+(Kt-Vt)*ge;let Be=te(Wt,-.42-It*.22),Ne=te(Ht,.26-It*.16),zn=te(At,.5+this.airFallLatch*.45)+m*.55,en=te(Zt,.32+this.airFallLatch*.4)+m*.55;{const Vt=(1-ge)*(.25+.75*y),Kt=(Lt,kt)=>{const Dt=kt>Lt?14:10,Xt=Lt+(kt-Lt)*we(t,Dt),$t=t*2.8;return Lt+Ct(Xt-Lt,-$t,$t)},ae=Math.sin(this.yaw),ye=Math.cos(this.yaw),pe=Math.cos(this.yaw),C=-Math.sin(this.yaw),z=(Lt,kt,Dt,Xt)=>{const $t=-(Math.sin(kt)*.46+Math.sin(kt+Dt)*.46),ne=r.x+ae*$t+pe*Lt,ie=r.z+ye*$t+C*Lt,qt=this.supportHeightAt(ne,ie,r.y),Ft=ne+ae*Xt,fe=ie+ye*Xt;let Jt=this.supportHeightAt(Ft,fe,qt);return Jt===0&&qt>0&&this.colliders.some(Ie=>Ft>=Ie.minX&&Ft<=Ie.maxX&&fe>=Ie.minZ&&fe<=Ie.maxZ&&Ie.height>qt)&&(Jt=qt),Ct(Math.max(qt,Jt)-r.y,-.5,.4)},q=.45,j=Lt=>Lt<T?0:Math.sin(Math.PI*(Lt-T)/(1-T)),X=Ct(j(Y)*1.4,0,1),ht=Ct(j(U)*1.4,0,1);this.footDiffL=Kt(this.footDiffL,z(-.12,Be,zn,q*X)),this.footDiffR=Kt(this.footDiffR,z(.12,Ne,en,q*ht));const bt=1-Ct((this.slopePitch-.42)*1.4,0,.55),Ut=Lt=>Ct(-Lt*(Lt>0?3.2:1.1)*Vt*bt,-1.1,.45),Pt=Lt=>Ct(Lt*(Lt>0?4.8:2)*Vt*bt,-.5,1.6);Be+=Ut(this.footDiffL),zn+=Pt(this.footDiffL),Ne+=Ut(this.footDiffR),en+=Pt(this.footDiffR)}{const ae=Math.sin(this.yaw),ye=Math.cos(this.yaw),pe=Math.cos(this.yaw),C=-Math.sin(this.yaw),z=s.hips.position.y-.06,q=(kt,Dt,Xt)=>{const $t=Dt+Xt,ne=-.46*Math.sin(Dt)-.405*Math.sin($t)+.05*Math.cos($t),ie=z-.46*Math.cos(Dt)-.405*Math.cos($t)-.05*Math.sin($t),qt=s.hips.position.x+kt;return{x:r.x+ae*ne+pe*qt,z:r.z+ye*ne+C*qt,y:r.y+ie}},j=(kt,Dt,Xt,$t)=>{if(!n)return 0;const ne=q(kt,Dt,Xt),ie=.35*$t,qt=this.supportHeightAt(ne.x,ne.z,r.y),Ft=ie>.02?this.supportHeightAt(ne.x+ae*ie,ne.z+ye*ie,r.y):qt,fe=Math.max(qt,Ft),Jt=fe>r.y+.05?.14*$t:0,Ie=Ft<qt-.03||this.descentRate>0?0:fe+.04+Jt-ne.y;return Ie>.03?Ct(Ie,0,.4):0},X=kt=>kt<T?0:Math.sin(Math.PI*(kt-T)/(1-T)),ht=X(Y)*y,bt=X(U)*y,Ut=j(-.115,Be,zn,ht),Pt=j(.115,Ne,en,bt);this.footLiftL+=(Ut-this.footLiftL)*we(t,Ut>this.footLiftL?30:16),this.footLiftR+=(Pt-this.footLiftR)*we(t,Pt>this.footLiftR?30:16);const Lt=(kt,Dt,Xt)=>{if(Xt<=.002)return[kt,Dt];const $t=-.46*Math.sin(kt)-.405*Math.sin(kt+Dt),ne=.46*Math.cos(kt)+.405*Math.cos(kt+Dt)-Xt,ie=Ct(Math.hypot($t,ne),Math.abs(.46-.405)+.03,.46+.405-.005),qt=Ct((ie*ie-.46*.46-.405*.405)/(2*.46*.405),-1,1),Ft=Math.acos(qt),Jt=Math.atan2($t,ne)+Math.atan2(.405*Math.sin(Ft),.46+.405*Math.cos(Ft));return[-Ct(Jt,-.35,1.5),Ct(Ft,.03,2.35)]};[Be,zn]=Lt(Be,zn,this.footLiftL),[Ne,en]=Lt(Ne,en,this.footLiftR)}if(s.legL.rotation.x=Be,s.legR.rotation.x=Ne,s.legL.rotation.z=0,s.legR.rotation.z=0,s.shinL.rotation.x=Math.max(.03,zn),s.shinR.rotation.x=Math.max(.03,en),s.armL.rotation.x=te(yt,-.55)+m*.52-p*.42,s.armR.rotation.x=te(Et,-.32)+m*.52-p*.42,s.armL.rotation.z=te(Nt,-.42)-p*.45,s.armR.rotation.z=te(mt,.42)+p*.45,s.foreL.rotation.x=te(zt,-.55)-m*.2,s.foreR.rotation.x=te(Yt,-.55)-m*.2,s.armL.rotation.y=0,s.armR.rotation.y=0,g>.01){const Vt=(Kt,ae)=>Kt+(ae-Kt)*g;s.legL.rotation.x=Vt(s.legL.rotation.x,-.38),s.legR.rotation.x=Vt(s.legR.rotation.x,-.38),s.shinL.rotation.x=Vt(s.shinL.rotation.x,.95),s.shinR.rotation.x=Vt(s.shinR.rotation.x,.95),s.armL.rotation.x=Vt(s.armL.rotation.x,.55),s.armR.rotation.x=Vt(s.armR.rotation.x,.55),s.spine.rotation.x+=g*.28}if(this.mantleBlend>.01){const Vt=this.mantle?Ct(this.mantle.t/this.mantle.dur,0,1):1,Kt=this.mantleBlend,ae=(pe,C)=>pe+(C-pe)*Kt,ye=(pe,C,z)=>{pe.getWorldPosition(Br);const q=Hr.copy(z).sub(Br).length();Hr.normalize();const j=(Br.x-this.mantleGrab.x)*this.mantleInward.x+(Br.z-this.mantleGrab.z)*this.mantleInward.z,X=Kt*Ct(1-Math.max(0,j)/.25,0,1);s.spine.getWorldQuaternion(Wl).invert(),Hr.applyQuaternion(Wl),Xl.setFromUnitVectors(Dx,Hr),pe.quaternion.slerp(Xl,X);const ht=-(.15+Ct((.62-q)/.5,0,1)*1.15);C.rotation.x+=(ht-C.rotation.x)*X};ye(s.armL,s.foreL,Px.copy(this.mantleGrab).addScaledVector(this.mantleRight,-.18)),ye(s.armR,s.foreR,Lx.copy(this.mantleGrab).addScaledVector(this.mantleRight,.18)),s.legL.rotation.x=ae(s.legL.rotation.x,-1.15+Vt*.25),s.shinL.rotation.x=ae(s.shinL.rotation.x,1.9-Vt*.9),s.legR.rotation.x=ae(s.legR.rotation.x,.35+Vt*.1),s.shinR.rotation.x=ae(s.shinR.rotation.x,.85),s.spine.rotation.x+=Kt*.22*(1-Vt*.6)}const De=ue.look;let xi,Zn;if(this.camLook){const Vt=Xs(this.yaw,this.camLookYaw);xi=Ct(Vt,-1.5,De.maxYaw),Zn=Ct(this.camLookPitch,-.45,De.maxPitchDown)}else if(this.speed>.5){const Vt=Math.atan2(this.velocity.x,this.velocity.z),Kt=this.velocity.lengthSq()>.1?Xs(this.yaw,Vt):0;xi=Ct(Kt*.55,-.6,.6),Zn=.04+a*.08}else xi=Math.sin(o*.31)*.42+Math.sin(o*.83)*.16,Zn=Math.sin(o*.47)*.07;Zn+=m*.22-p*.28+this.mantleBlend*.12;const $i=Math.sin(o*23)*.1*p,ur=Ct(xi+$i,-1.5,De.maxYaw),Yi=Ct(Zn,-.45,De.maxPitchDown);this.lookYaw+=Xs(this.lookYaw,ur)*we(t,De.yawRate),this.lookPitch+=(Yi-this.lookPitch)*we(t,De.pitchRate),this.lookYaw=Ct(this.lookYaw,-1.5,De.maxYaw),this.lookPitch=Ct(this.lookPitch,-.45,De.maxPitchDown);const dr=s.spine.rotation.y;let qi=0,Ds=this.lookYaw;this.camLook&&(qi=Ct(this.lookYaw*De.torsoShare,-.3,De.torsoMax),Ds=this.lookYaw-qi-dr),s.spine.rotation.y+=qi,s.neck.rotation.y=Ds*De.neckShare,s.head.rotation.y=Ds*(1-De.neckShare),s.neck.rotation.x=this.lookPitch*De.neckPitchShare-s.spine.rotation.x*.2,s.head.rotation.x=this.lookPitch*(1-De.neckPitchShare)-s.spine.rotation.x*.45,this.resolveSegmentClipping(),this.applyJointRateLimits(t);{const Vt=Math.sin(this.yaw),Kt=Math.cos(this.yaw),ae=Math.cos(this.yaw),ye=-Math.sin(this.yaw),pe=lt(Y)*y,C=lt(U)*y,z=1-V*.15,q=(vi,xe,nn)=>{const je=xe+nn,Ue=-.46*Math.sin(xe)-.405*Math.sin(je),Ge=r.y+s.hips.position.y-.06-.46*Math.cos(xe)-.405*Math.cos(je),ji=s.hips.position.x+vi,dn=r.x+Vt*Ue+ae*ji,Is=r.z+Kt*Ue+ye*ji,Us=this.supportHeightAt(dn,Is,r.y),Ju=Ge-.0375-Us,_o=Ct((Ju-.02)/.06,0,1),Qu=1-_o*_o*(3-2*_o),fr=.45,td=Math.max(Math.abs(this.supportHeightAt(dn+fr,Is,r.y)-Us),Math.abs(this.supportHeightAt(dn-fr,Is,r.y)-Us),Math.abs(this.supportHeightAt(dn,Is+fr,r.y)-Us),Math.abs(this.supportHeightAt(dn,Is-fr,r.y)-Us)),ed=Math.max(Ct(this.slopePitch*8,0,1),td>.04?1:0);return Qu*ed},j=s.legL.rotation.x,X=s.shinL.rotation.x,ht=s.legR.rotation.x,bt=s.shinR.rotation.x,Ut=-(j+X),Pt=-(ht+bt),Lt=Ct(pe*z-(j+X),-1,1),kt=Ct(C*z-(ht+bt),-1,1),Dt=.18+.24*this.airFallLatch,Xt=Ct(Dt-(j+X),-.5,.95),$t=Ct(Dt-(ht+bt),-.5,.95),ne=Lt+(Xt-Lt)*this.airBlend,ie=kt+($t-kt)*this.airBlend,qt=q(-.115,j,X),Ft=q(.115,ht,bt),fe=ne+(Ct(Ut,-1.25,1.25)-ne)*qt,Jt=ie+(Ct(Pt,-1.25,1.25)-ie)*Ft,Te=24*t,Ie=s.ankleL.rotation.x,He=s.ankleR.rotation.x;s.ankleL.rotation.x=Ct(Ie+Ct(Ct(fe,-1.25,1.25)-Ie,-Te,Te),-1.25,1.25),s.ankleR.rotation.x=Ct(He+Ct(Ct(Jt,-1.25,1.25)-He,-Te,Te),-1.25,1.25)}}applyJointRateLimits(t){if(t<=0)return;const e=this.rig,n=[[e.spine,6],[e.neck,10],[e.head,10],[e.legL,20],[e.legR,20],[e.shinL,20],[e.shinR,20],[e.armL,20],[e.armR,20],[e.foreL,20],[e.foreR,20]];for(const[s,r]of n)for(const o of["x","y","z"]){const a=s.uuid+o,c=s.rotation[o],l=this.prevJoint.get(a);if(l===void 0){this.prevJoint.set(a,c);continue}const h=r*t,d=l+Ct(c-l,-h,h);s.rotation[o]=d,this.prevJoint.set(a,d)}}resolveSegmentClipping(){const t=(n,s)=>(n.a.getWorldPosition($l),n.b.getWorldPosition(Yl),s.copy($l).lerp(Yl,.5)),e=new Map;for(let n=0;n<6;n++){const s=Rx(this.segments,this.colliders);if(!s)return;if(s.seg.core){this.group.position.x+=s.push.x,this.group.position.z+=s.push.z;continue}for(const r of s.seg.joints){const o=r.obj.uuid+r.axis,a=e.get(o)??0,c=.5-Math.abs(a);if(c<=0)continue;t(s.seg,ql),r.obj.rotation[r.axis]+=.06,t(s.seg,jl),r.obj.rotation[r.axis]-=.06,sa.copy(jl).sub(ql).multiplyScalar(1/.06);const l=sa.lengthSq();if(l<1e-6)continue;const h=Ct(Ct(s.push.dot(sa)/l*1.1,-.12,.12),-c,c);r.obj.rotation[r.axis]+=h,e.set(o,a+h)}}}dispose(t){t.remove(this.group),this.group.traverse(e=>{e instanceof le&&(e.geometry.dispose(),e.material.dispose())})}}class Ix{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){const t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){const t=[];for(const e of this._parts)t.push(e);return Ux(t).buffer}}function Ux(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,n),n+=s.byteLength}return e}function hu(i){return new kx(i).unpack()}function uu(i){const t=new Nx,e=t.pack(i);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}class kx{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){const t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){const t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){const t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){const t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){const t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){const t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){const t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){const t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);const e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){const e=this.read(t);let n=0,s="",r,o;for(;n<t;)r=e[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(o=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=t,s}unpack_array(t){const e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){const e={};for(let n=0;n<t;n++){const s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){const t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(n-23)}unpack_double(){const t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,s=(t>>20&2047)-1023,o=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(n===0?1:-1)*o}read(t){const e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}}class Nx{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{const e=t.constructor;if(t instanceof Array){const n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){const n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){const n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){const e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){const e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){const e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");const n=s=>{if(s<e){const r=this.pack(t[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);const n=Math.floor(Math.log(t)/Math.LN2),s=t/2**n-1,r=Math.floor(s*2**52),o=2**32,a=e<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(t){const e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<e.length){const o=e[r];if(t.hasOwnProperty(o)){this.pack(o);const a=this.pack(t[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){const e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){const e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){const e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new Ix,this._textEncoder=new TextEncoder}}let du=!0,fu=!0;function $s(i,t,e){const n=i.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function Vi(i,t,e){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){Rc("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==t)return r.apply(this,arguments);const l=h=>{const d=e(h);d&&(c.handleEvent?c.handleEvent(d):c(d))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[a,l])};const o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==t||!this._eventMap||!this._eventMap[t])return o.apply(this,arguments);if(!this._eventMap[t].has(c))return o.apply(this,arguments);const l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(a){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),a&&this.addEventListener(t,this["_on"+t]=a)},enumerable:!0,configurable:!0})}function Fx(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(du=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function Ox(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(fu=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function Rc(){if(typeof window=="object"){if(du)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Ac(i,t){fu&&console.warn(i+" is deprecated, please use "+t+" instead.")}function zx(i){const t={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return t.browser="Not a browser.",t;const{navigator:e}=i;if(e.userAgentData&&e.userAgentData.brands){const n=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt($s(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt($s(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt($s(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,t._safariVersion=$s(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function Kl(i){return Object.prototype.toString.call(i)==="[object Object]"}function pu(i){return Kl(i)?Object.keys(i).reduce(function(t,e){const n=Kl(i[e]),s=n?pu(i[e]):i[e],r=n&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):i}function nc(i,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?nc(i,i.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(s=>{nc(i,i.get(s),e)})}))}function Jl(i,t,e){const n=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;const r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===t.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&nc(i,a,s)})}),s}const Ql=Rc;function mu(i,t){if(t.version>=64)return;const e=i&&i.navigator;if(!e.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const d=function(u,f){return u?u+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let u={};typeof h.ideal=="number"?(u[d("min",l)]=h.ideal,c.optional.push(u),u={},u[d("max",l)]=h.ideal,c.optional.push(u)):(u[d("",l)]=h.ideal,c.optional.push(u))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[d("",l)]=h.exact):["min","max"].forEach(u=>{h[u]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[d(u,l)]=h[u])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(t.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(h,d,u){d in h&&!(u in h)&&(h[u]=h[d],delete h[d])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let d;if(l.exact==="environment"||l.ideal==="environment"?d=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(d=["front"]),d)return e.mediaDevices.enumerateDevices().then(u=>{u=u.filter(g=>g.kind==="videoinput");let f=u.find(g=>d.some(_=>g.label.toLowerCase().includes(_)));return!f&&u.length&&d.includes("back")&&(f=u[u.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),Ql("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Ql("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return t.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{e.webkitGetUserMedia(h,c,d=>{l&&l(r(d))})})};if(e.getUserMedia=o.bind(e),e.mediaDevices.getUserMedia){const a=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(d=>{d.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function gu(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function _u(i,t){if(!(t.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Vi(i,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function xu(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=t(this,a),this._senders.push(l)),l};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(t(this,o))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const t=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function vu(i,t){if(t.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>Jl(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Vi(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>Jl(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const e=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function yu(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=t.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(d=>d.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();e.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Mu(i,t){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&t.version>=65)return yu(i);const e=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(d=>this._reverseStreams[d.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(d=>{if(this.getSenders().find(f=>f.track===d))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const d=new i.MediaStream(h.getTracks());this._streams[h.id]=d,this._reverseStreams[d.id]=h,h=d}n.apply(this,[h])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const g=this._streams[d.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const _=new i.MediaStream([h]);this._streams[d.id]=_,this._reverseStreams[_.id]=d,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],g=l._streams[f.id];d=d.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:d})}function o(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],g=l._streams[f.id];d=d.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:d})}["createOffer","createAnswer"].forEach(function(l){const h=i.RTCPeerConnection.prototype[l],d={[l](){const u=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{const _=r(this,g);u[0].apply(null,[_])},g=>{u[1]&&u[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};i.RTCPeerConnection.prototype[l]=d[l]});const a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(_=>h.track===_)&&(u=this._streams[f])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function ic(i,t){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]})}function bu(i,t){t.version>102||Vi(i,"negotiationneeded",e=>{const n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}const th=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:bu,shimAddTrackRemoveTrack:Mu,shimAddTrackRemoveTrackWithNative:yu,shimGetSendersWithDtmf:xu,shimGetUserMedia:mu,shimMediaStream:gu,shimOnTrack:_u,shimPeerConnection:ic,shimSenderReceiverGetStats:vu},Symbol.toStringTag,{value:"Module"}));function Su(i,t){const e=i&&i.navigator;if(!e.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(e.getUserMedia=function(s,r,o){Ac("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,o)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){const s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Bx(i,t){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,i.navigator.mediaDevices.getUserMedia(n)}))}function Eu(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function sc(i,t){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]}))}function Tu(i,t){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||t.version>=151)return;const e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!o)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,d)=>{c.set(d,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(o,a)}}function Cu(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const t=i.RTCPeerConnection.prototype.getSenders;t&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});const e=i.RTCPeerConnection.prototype.addTrack;e&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=e.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Ru(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const t=i.RTCPeerConnection.prototype.getReceivers;t&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Vi(i,"track",e=>(e.receiver._pc=e.srcElement,e)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Au(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){Ac("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function wu(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function Pu(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.addTransceiver;e&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=e.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function Lu(i,t){if(!(typeof i=="object"&&i.RTCRtpSender)||t.version>=110)return;const e=i.RTCRtpSender.prototype.getParameters;e&&(i.RTCRtpSender.prototype.getParameters=function(){const s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Du(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function Iu(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}const eh=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:Pu,shimCreateAnswer:Iu,shimCreateOffer:Du,shimGetDisplayMedia:Bx,shimGetParameters:Lu,shimGetStats:Tu,shimGetUserMedia:Su,shimOnTrack:Eu,shimPeerConnection:sc,shimRTCDataChannel:wu,shimReceiverGetStats:Ru,shimRemoveStream:Au,shimSenderGetStats:Cu},Symbol.toStringTag,{value:"Module"}));function Uu(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>t.call(this,s,n)),n.getVideoTracks().forEach(s=>t.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);const s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function ku(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),t.apply(n,arguments)}}}function Nu(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const t=i.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,o=t.addIceCandidate;t.createOffer=function(l,h){const d=arguments.length>=2?arguments[2]:arguments[0],u=e.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u},t.createAnswer=function(l,h){const d=arguments.length>=2?arguments[2]:arguments[0],u=n.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u};let a=function(c,l,h){const d=s.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d};t.setLocalDescription=a,a=function(c,l,h){const d=r.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},t.setRemoteDescription=a,a=function(c,l,h){const d=o.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},t.addIceCandidate=a}function Fu(i){const t=i&&i.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){const e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>n(Ou(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=(function(n,s,r){t.mediaDevices.getUserMedia(n).then(s,r)}).bind(t))}function Ou(i){return i&&i.video!==void 0?Object.assign({},i,{video:pu(i.video)}):i}function zu(i){if(!i.RTCPeerConnection)return;const t=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(Ac("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new t(n,s)},i.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function Bu(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Hu(i){const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function Gu(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const nh=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:Gu,shimCallbacksAPI:Nu,shimConstraints:Ou,shimCreateOfferLegacy:Hu,shimGetUserMedia:Fu,shimLocalStreamsAPI:Uu,shimRTCIceServerUrls:zu,shimRemoteStreamsAPI:ku,shimTrackEventTransceiver:Bu},Symbol.toStringTag,{value:"Module"}));function Hx(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var ra={exports:{}},ih;function Gx(){return ih||(ih=1,(function(i){const t={};t.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},t.localCName=t.generateIdentifier(),t.splitLines=function(e){return e.trim().split(`
`).map(n=>n.trim())},t.splitSections=function(e){return e.split(`
m=`).map((s,r)=>(r>0?"m="+s:s).trim()+`\r
`)},t.getDescription=function(e){const n=t.splitSections(e);return n&&n[0]},t.getMediaSections=function(e){const n=t.splitSections(e);return n.shift(),n},t.matchPrefix=function(e,n){return t.splitLines(e).filter(s=>s.indexOf(n)===0)},t.parseCandidate=function(e){let n;e.indexOf("a=candidate:")===0?n=e.substring(12).split(" "):n=e.substring(10).split(" ");const s={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":s.relatedAddress=n[r+1];break;case"rport":s.relatedPort=parseInt(n[r+1],10);break;case"tcptype":s.tcpType=n[r+1];break;case"ufrag":s.ufrag=n[r+1],s.usernameFragment=n[r+1];break;default:s[n[r]]===void 0&&(s[n[r]]=n[r+1]);break}return s},t.writeCandidate=function(e){const n=[];n.push(e.foundation);const s=e.component;s==="rtp"?n.push(1):s==="rtcp"?n.push(2):n.push(s),n.push(e.protocol.toUpperCase()),n.push(e.priority),n.push(e.address||e.ip),n.push(e.port);const r=e.type;return n.push("typ"),n.push(r),r!=="host"&&e.relatedAddress&&e.relatedPort!==void 0&&(n.push("raddr"),n.push(e.relatedAddress),n.push("rport"),n.push(e.relatedPort)),e.tcpType&&e.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(e.tcpType)),(e.usernameFragment||e.ufrag)&&(n.push("ufrag"),n.push(e.usernameFragment||e.ufrag)),"candidate:"+n.join(" ")},t.parseIceOptions=function(e){return e.substring(14).split(" ")},t.parseRtpMap=function(e){let n=e.substring(9).split(" ");const s={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),s.name=n[0],s.clockRate=parseInt(n[1],10),s.channels=n.length===3?parseInt(n[2],10):1,s.numChannels=s.channels,s},t.writeRtpMap=function(e){let n=e.payloadType;e.preferredPayloadType!==void 0&&(n=e.preferredPayloadType);const s=e.channels||e.numChannels||1;return"a=rtpmap:"+n+" "+e.name+"/"+e.clockRate+(s!==1?"/"+s:"")+`\r
`},t.parseExtmap=function(e){const n=e.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},t.writeExtmap=function(e){return"a=extmap:"+(e.id||e.preferredId)+(e.direction&&e.direction!=="sendrecv"?"/"+e.direction:"")+" "+e.uri+(e.attributes?" "+e.attributes:"")+`\r
`},t.parseFmtp=function(e){const n={},s=e.substring(e.indexOf(" ")+1).split(";");for(let r=0;r<s.length;r++){const[o,...a]=s[r].trim().split("=");n[o.trim()]=a.length?a.join("="):void 0}return n},t.writeFmtp=function(e){let n="",s=e.payloadType;if(e.preferredPayloadType!==void 0&&(s=e.preferredPayloadType),e.parameters&&Object.keys(e.parameters).length){const r=[];Object.keys(e.parameters).forEach(o=>{e.parameters[o]!==void 0?r.push(o+"="+e.parameters[o]):r.push(o)}),n+="a=fmtp:"+s+" "+r.join(";")+`\r
`}return n},t.parseRtcpFb=function(e){const n=e.substring(e.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},t.writeRtcpFb=function(e){let n="",s=e.payloadType;return e.preferredPayloadType!==void 0&&(s=e.preferredPayloadType),e.rtcpFeedback&&e.rtcpFeedback.length&&e.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+s+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},t.parseSsrcMedia=function(e){const n=e.indexOf(" "),s={ssrc:parseInt(e.substring(7,n),10)},r=e.indexOf(":",n);return r>-1?(s.attribute=e.substring(n+1,r),s.value=e.substring(r+1)):s.attribute=e.substring(n+1),s},t.parseSsrcGroup=function(e){const n=e.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(s=>parseInt(s,10))}},t.getMid=function(e){const n=t.matchPrefix(e,"a=mid:")[0];if(n)return n.substring(6)},t.parseFingerprint=function(e){const n=e.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},t.getDtlsParameters=function(e,n){return{role:"auto",fingerprints:t.matchPrefix(e+n,"a=fingerprint:").map(t.parseFingerprint)}},t.writeDtlsParameters=function(e,n){let s="a=setup:"+n+`\r
`;return e.fingerprints.forEach(r=>{s+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),s},t.parseCryptoLine=function(e){const n=e.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},t.writeCryptoLine=function(e){return"a=crypto:"+e.tag+" "+e.cryptoSuite+" "+(typeof e.keyParams=="object"?t.writeCryptoKeyParams(e.keyParams):e.keyParams)+(e.sessionParams?" "+e.sessionParams.join(" "):"")+`\r
`},t.parseCryptoKeyParams=function(e){if(e.indexOf("inline:")!==0)return null;const n=e.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},t.writeCryptoKeyParams=function(e){return e.keyMethod+":"+e.keySalt+(e.lifeTime?"|"+e.lifeTime:"")+(e.mkiValue&&e.mkiLength?"|"+e.mkiValue+":"+e.mkiLength:"")},t.getCryptoParameters=function(e,n){return t.matchPrefix(e+n,"a=crypto:").map(t.parseCryptoLine)},t.getIceParameters=function(e,n){const s=t.matchPrefix(e+n,"a=ice-ufrag:")[0],r=t.matchPrefix(e+n,"a=ice-pwd:")[0];return s&&r?{usernameFragment:s.substring(12),password:r.substring(10)}:null},t.writeIceParameters=function(e){let n="a=ice-ufrag:"+e.usernameFragment+`\r
a=ice-pwd:`+e.password+`\r
`;return e.iceLite&&(n+=`a=ice-lite\r
`),n},t.parseRtpParameters=function(e){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=t.splitLines(e)[0].split(" ");n.profile=r[2];for(let a=3;a<r.length;a++){const c=r[a],l=t.matchPrefix(e,"a=rtpmap:"+c+" ")[0];if(l){const h=t.parseRtpMap(l),d=t.matchPrefix(e,"a=fmtp:"+c+" ");switch(h.parameters=d.length?t.parseFmtp(d[0]):{},h.rtcpFeedback=t.matchPrefix(e,"a=rtcp-fb:"+c+" ").map(t.parseRtcpFb),n.codecs.push(h),h.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(h.name.toUpperCase());break}}}t.matchPrefix(e,"a=extmap:").forEach(a=>{n.headerExtensions.push(t.parseExtmap(a))});const o=t.matchPrefix(e,"a=rtcp-fb:* ").map(t.parseRtcpFb);return n.codecs.forEach(a=>{o.forEach(c=>{a.rtcpFeedback.find(h=>h.type===c.type&&h.parameter===c.parameter)||a.rtcpFeedback.push(c)})}),n},t.writeRtpDescription=function(e,n){let s="";s+="m="+e+" ",s+=n.codecs.length>0?"9":"0",s+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=n.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(o=>{s+=t.writeRtpMap(o),s+=t.writeFmtp(o),s+=t.writeRtcpFb(o)});let r=0;return n.codecs.forEach(o=>{o.maxptime>r&&(r=o.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(o=>{s+=t.writeExtmap(o)}),s},t.parseRtpEncodingParameters=function(e){const n=[],s=t.parseRtpParameters(e),r=s.fecMechanisms.indexOf("RED")!==-1,o=s.fecMechanisms.indexOf("ULPFEC")!==-1,a=t.matchPrefix(e,"a=ssrc:").map(u=>t.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),c=a.length>0&&a[0].ssrc;let l;const h=t.matchPrefix(e,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(g=>parseInt(g,10)));h.length>0&&h[0].length>1&&h[0][0]===c&&(l=h[0][1]),s.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let f={ssrc:c,codecPayloadType:parseInt(u.parameters.apt,10)};c&&l&&(f.rtx={ssrc:l}),n.push(f),r&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:c,mechanism:o?"red+ulpfec":"red"},n.push(f))}}),n.length===0&&c&&n.push({ssrc:c});let d=t.matchPrefix(e,"b=");return d.length&&(d[0].indexOf("b=TIAS:")===0?d=parseInt(d[0].substring(7),10):d[0].indexOf("b=AS:")===0?d=parseInt(d[0].substring(5),10)*1e3*.95-2e3*8:d=void 0,n.forEach(u=>{u.maxBitrate=d})),n},t.parseRtcpParameters=function(e){const n={},s=t.matchPrefix(e,"a=ssrc:").map(a=>t.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=t.matchPrefix(e,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const o=t.matchPrefix(e,"a=rtcp-mux");return n.mux=o.length>0,n},t.writeRtcpParameters=function(e){let n="";return e.reducedSize&&(n+=`a=rtcp-rsize\r
`),e.mux&&(n+=`a=rtcp-mux\r
`),e.ssrc!==void 0&&e.cname&&(n+="a=ssrc:"+e.ssrc+" cname:"+e.cname+`\r
`),n},t.parseMsid=function(e){let n;const s=t.matchPrefix(e,"a=msid:");if(s.length===1)return n=s[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=t.matchPrefix(e,"a=ssrc:").map(o=>t.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},t.parseSctpDescription=function(e){const n=t.parseMLine(e),s=t.matchPrefix(e,"a=max-message-size:");let r;s.length>0&&(r=parseInt(s[0].substring(19),10)),isNaN(r)&&(r=65536);const o=t.matchPrefix(e,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const a=t.matchPrefix(e,"a=sctpmap:");if(a.length>0){const c=a[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},t.writeSctpDescription=function(e,n){let s=[];return e.protocol!=="DTLS/SCTP"?s=["m="+e.kind+" 9 "+e.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:s=["m="+e.kind+" 9 "+e.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&s.push("a=max-message-size:"+n.maxMessageSize+`\r
`),s.join("")},t.generateSessionId=function(){return Math.random().toString().substr(2,22)},t.writeSessionBoilerplate=function(e,n,s){let r;const o=n!==void 0?n:2;return e?r=e:r=t.generateSessionId(),`v=0\r
o=`+(s||"thisisadapterortc")+" "+r+" "+o+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},t.getDirection=function(e,n){const s=t.splitLines(e);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?t.getDirection(n):"sendrecv"},t.getKind=function(e){return t.splitLines(e)[0].split(" ")[0].substring(2)},t.isRejected=function(e){return e.split(" ",2)[1]==="0"},t.parseMLine=function(e){const s=t.splitLines(e)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},t.parseOLine=function(e){const s=t.matchPrefix(e,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},t.isValidSDP=function(e){if(typeof e!="string"||e.length===0)return!1;const n=t.splitLines(e);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=t})(ra)),ra.exports}var Vu=Gx();const bs=Hx(Vu),Vx=nd({__proto__:null,default:bs},[Vu]);function jr(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const t=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new t(n),r=bs.parseCandidate(n.candidate);for(const o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(n)},i.RTCIceCandidate.prototype=t.prototype,Vi(i,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new i.RTCIceCandidate(e.candidate),writable:"false"}),e))}function rc(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Vi(i,"icecandidate",t=>{if(t.candidate){const e=bs.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function Zr(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const e=function(a){if(!a||!a.sdp)return!1;const c=bs.splitSections(a.sdp);return c.shift(),c.some(l=>{const h=bs.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return t.browser==="firefox"&&(t.version<57?a===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);const h=bs.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){const c=n(arguments[0]),l=s(c),h=r(arguments[0],c);let d;l===0&&h===0?d=Number.POSITIVE_INFINITY:l===0||h===0?d=Math.max(l,h):d=Math.min(l,h);const u={};Object.defineProperty(u,"maxMessageSize",{get(){return d}}),this._sctp=u}return o.apply(this,arguments)}}function Kr(i,t){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){const o=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return e(r,this),r},Vi(i,"datachannel",s=>(e(s.channel,s.target),s))}function oc(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const t=i.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{const n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function ac(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function Jr(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Qr(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>e.apply(this,[o]))})}const Wx=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:ac,shimAddIceCandidateNullOrEmpty:Jr,shimConnectionState:oc,shimMaxMessageSize:Zr,shimParameterlessSetLocalDescription:Qr,shimRTCIceCandidate:jr,shimRTCIceCandidateRelayProtocol:rc,shimSendThrowTypeError:Kr},Symbol.toStringTag,{value:"Module"}));function Xx({window:i}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const e=Rc,n=zx(i),s={browserDetails:n,commonShim:Wx,extractVersion:$s,disableLog:Fx,disableWarnings:Ox,sdp:Vx};switch(n.browser){case"chrome":if(!th||!ic||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=th,Jr(i,n),Qr(i),mu(i,n),gu(i),ic(i,n),_u(i,n),Mu(i,n),xu(i),vu(i,n),bu(i,n),jr(i),rc(i),oc(i),Zr(i,n),Kr(i,n),ac(i,n);break;case"firefox":if(!eh||!sc||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=eh,Jr(i,n),Qr(i),Su(i,n),sc(i,n),Tu(i,n),Eu(i),Au(i),Cu(i),Ru(i),wu(i),Pu(i,n),Lu(i,n),Du(i,n),Iu(i,n),jr(i),oc(i),Zr(i,n),Kr(i,n);break;case"safari":if(!nh||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=nh,Jr(i,n),Qr(i),zu(i),Hu(i),Nu(i),Uu(i),ku(i),Bu(i),Fu(i),Gu(i),jr(i),rc(i),Zr(i,n),Kr(i,n),ac(i,n);break;default:e("Unsupported browser!");break}return s}const sh=Xx({window:typeof window>"u"?void 0:window});function Wi(i,t,e,n){Object.defineProperty(i,t,{get:e,set:n,enumerable:!0,configurable:!0})}class Wu{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{const e=[],n=t.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),c=t.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),o=a,r++}return this._dataCount++,e}}}function $x(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i)e.set(s,n),n+=s.byteLength;return e}const oa=sh.default||sh,Gs=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?t>=this.minChromeVersion:i==="firefox"?t>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return oa.browserDetails.browser}getVersion(){return oa.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),t=oa.browserDetails.version||0;if(i==="chrome"&&t<this.minChromeVersion)return!1;if(i==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Yx=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),Xu=()=>Math.random().toString(36).slice(2),rh={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class qx extends Wu{noop(){}blobToArrayBuffer(t,e){const n=new FileReader;return n.onload=function(s){s.target&&e(s.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=rh,this.browser=Gs.getBrowser(),this.browserVersion=Gs.getVersion(),this.pack=uu,this.unpack=hu,this.supports=(function(){const e={browser:Gs.isBrowserSupported(),webRTC:Gs.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(rh),e.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!Gs.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return e})(),this.validateId=Yx,this.randomToken=Xu}}const cn=new qx,jx="PeerJS: ";class Zx{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){const n=[jx,...e];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var Ot=new Zx,wc={},Kx=Object.prototype.hasOwnProperty,tn="~";function rr(){}Object.create&&(rr.prototype=Object.create(null),new rr().__proto__||(tn=!1));function Jx(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function $u(i,t,e,n,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new Jx(e,n||i,s),o=tn?tn+t:t;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function to(i,t){--i._eventsCount===0?i._events=new rr:delete i._events[t]}function qe(){this._events=new rr,this._eventsCount=0}qe.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)Kx.call(e,n)&&t.push(tn?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};qe.prototype.listeners=function(t){var e=tn?tn+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};qe.prototype.listenerCount=function(t){var e=tn?tn+t:t,n=this._events[e];return n?n.fn?1:n.length:0};qe.prototype.emit=function(t,e,n,s,r,o){var a=tn?tn+t:t;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,d;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,s),!0;case 5:return c.fn.call(c.context,e,n,s,r),!0;case 6:return c.fn.call(c.context,e,n,s,r,o),!0}for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c.fn.apply(c.context,h)}else{var u=c.length,f;for(d=0;d<u;d++)switch(c[d].once&&this.removeListener(t,c[d].fn,void 0,!0),l){case 1:c[d].fn.call(c[d].context);break;case 2:c[d].fn.call(c[d].context,e);break;case 3:c[d].fn.call(c[d].context,e,n);break;case 4:c[d].fn.call(c[d].context,e,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[d].fn.apply(c[d].context,h)}}return!0};qe.prototype.on=function(t,e,n){return $u(this,t,e,n,!1)};qe.prototype.once=function(t,e,n){return $u(this,t,e,n,!0)};qe.prototype.removeListener=function(t,e,n,s){var r=tn?tn+t:t;if(!this._events[r])return this;if(!e)return to(this,r),this;var o=this._events[r];if(o.fn)o.fn===e&&(!s||o.once)&&(!n||o.context===n)&&to(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==e||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:to(this,r)}return this};qe.prototype.removeAllListeners=function(t){var e;return t?(e=tn?tn+t:t,this._events[e]&&to(this,e)):(this._events=new rr,this._eventsCount=0),this};qe.prototype.off=qe.prototype.removeListener;qe.prototype.addListener=qe.prototype.on;qe.prefixed=tn;qe.EventEmitter=qe;wc=qe;var Xi={};Wi(Xi,"ConnectionType",()=>di);Wi(Xi,"PeerErrorType",()=>Re);Wi(Xi,"BaseConnectionErrorType",()=>cc);Wi(Xi,"DataConnectionErrorType",()=>Pc);Wi(Xi,"SerializationType",()=>go);Wi(Xi,"SocketEventType",()=>li);Wi(Xi,"ServerMessageType",()=>$e);var di=(function(i){return i.Data="data",i.Media="media",i})({}),Re=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),cc=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Pc=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),go=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),li=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),$e=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({});const Yu="1.5.5";class Qx extends wc.EventEmitter{constructor(t,e,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=t?"wss://":"ws://";this._baseUrl=a+e+":"+n+s+"peerjs?key="+r}start(t,e){this._id=t;const n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Yu),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Ot.log("Server message received:",r)}catch{Ot.log("Invalid server message",s.data);return}this.emit(li.Message,r)},this._socket.onclose=s=>{this._disconnected||(Ot.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(li.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Ot.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Ot.log("Cannot send heartbeat, because socket closed");return}const t=JSON.stringify({type:$e.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const t=[...this._messagesQueue];this._messagesQueue=[];for(const e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(li.Error,"Invalid message");return}if(!this._wsOpen())return;const e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class qu{constructor(t){this.connection=t}startConnection(t){const e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===di.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){const n=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){Ot.log("Creating RTCPeerConnection.");const t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){const e=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Ot.log("Listening for ICE candidates."),t.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Ot.log(`Received ICE candidates for ${e}:`,o.candidate),r.socket.send({type:$e.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":Ot.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(cc.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":Ot.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(cc.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":Ot.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},Ot.log("Listening for data channel"),t.ondatachannel=o=>{Ot.log("Received data channel");const a=o.channel;r.getConnection(e,n)._initializeDataChannel(a)},Ot.log("Listening for remote stream"),t.ontrack=o=>{Ot.log("Received remote stream");const a=o.streams[0],c=r.getConnection(e,n);if(c.type===di.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Ot.log("Cleaning up PeerConnection to "+this.connection.peer);const t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};const e=t.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createOffer(this.connection.options.constraints);Ot.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Ot.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===di.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:$e.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(Re.WebRTC,s),Ot.log("Failed to setLocalDescription, ",s))}}catch(n){e.emitError(Re.WebRTC,n),Ot.log("Failed to createOffer, ",n)}}async _makeAnswer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createAnswer();Ot.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Ot.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:$e.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(Re.WebRTC,s),Ot.log("Failed to setLocalDescription, ",s)}}catch(n){e.emitError(Re.WebRTC,n),Ot.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);const n=this.connection.peerConnection,s=this.connection.provider;Ot.log("Setting remote description",e);const r=this;try{await n.setRemoteDescription(e),Ot.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(Re.WebRTC,o),Ot.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(t){Ot.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),Ot.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(Re.WebRTC,e),Ot.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(Ot.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return Ot.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){Ot.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}}class ju extends wc.EventEmitter{emitError(t,e){Ot.error("Error:",e),this.emit("error",new tv(`${t}`,e))}}class tv extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}}class Zu extends ju{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}}class co extends Zu{static#t=this.ID_PREFIX="mc_";get type(){return di.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||co.ID_PREFIX+cn.randomToken(),this._negotiator=new qu(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Ot.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Ot.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){Ot.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){const e=t.type,n=t.payload;switch(t.type){case $e.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case $e.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Ot.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){Ot.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class ev{constructor(t){this._options=t}_buildRequest(t){const e=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${e}://${n}:${s}${r}${o}/${t}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Yu),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){Ot.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==cn.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{const t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===cn.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw Ot.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}}class lo extends Zu{static#t=this.ID_PREFIX="dc_";static#e=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return di.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||lo.ID_PREFIX+Xu(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new qu(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Ot.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{Ot.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{Ot.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(Pc.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){const e=t.payload;switch(t.type){case $e.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case $e.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:Ot.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}}class Lc extends lo{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>lo.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return Ot.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class aa extends Lc{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new Wu,this.serialization=go.Binary,this._chunkedData={}}_handleDataMessage({data:t}){const e=hu(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){const e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];const s=$x(n.data);this._handleDataMessage({data:s})}}_send(t,e){const n=uu(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){const e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){const e=this.chunker.chunk(t);Ot.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(const n of e)this.send(n,!0)}}class nv extends Lc{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=go.None}}class iv extends Lc{_handleDataMessage({data:t}){const e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){const n=this.encoder.encode(this.stringify(t));if(n.byteLength>=cn.chunkedMTU){this.emitError(Pc.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=go.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class ho extends ju{static#t=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const t=Object.create(null);for(const[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:nv,json:iv,binary:aa,"binary-utf8":aa,default:aa},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:cn.CLOUD_HOST,port:cn.CLOUD_PORT,path:"/",key:ho.DEFAULT_KEY,token:cn.randomToken(),config:cn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==cn.CLOUD_HOST?this._options.secure=cn.isSecure():this._options.host==cn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Ot.setLogFunction(this._options.logFunction),Ot.logLevel=this._options.debug||0,this._api=new ev(e),this._socket=this._createServerConnection(),!cn.supports.audioVideo&&!cn.supports.data){this._delayedAbort(Re.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!cn.validateId(n)){this._delayedAbort(Re.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Re.ServerError,s))}_createServerConnection(){const t=new Qx(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(li.Message,e=>{this._handleMessage(e)}),t.on(li.Error,e=>{this._abort(Re.SocketError,e)}),t.on(li.Disconnected,()=>{this.disconnected||(this.emitError(Re.Network,"Lost connection to server."),this.disconnect())}),t.on(li.Close,()=>{this.disconnected||this._abort(Re.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){const e=t.type,n=t.payload,s=t.src;switch(e){case $e.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case $e.Error:this._abort(Re.ServerError,n.msg);break;case $e.IdTaken:this._abort(Re.UnavailableID,`ID "${this.id}" is taken`);break;case $e.InvalidKey:this._abort(Re.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case $e.Leave:Ot.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case $e.Expire:this.emitError(Re.PeerUnavailable,`Could not connect to peer ${s}`);break;case $e.Offer:{const r=n.connectionId;let o=this.getConnection(s,r);if(o&&(o.close(),Ot.warn(`Offer received for existing Connection ID:${r}`)),n.type===di.Media){const c=new co(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===di.Data){const c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Ot.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!n){Ot.warn(`You received a malformed message from ${s} of type ${e}`);return}const r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(t):r?this._storeMessage(r,t):Ot.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){const e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){Ot.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Re.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){Ot.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Re.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){Ot.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new co(t,this,{...n,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){Ot.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){const e=this._connections.get(t.peer);if(e){const n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){const n=this._connections.get(t);if(!n)return null;for(const s of n)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){Ot.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Ot.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){const e=this._connections.get(t);if(e)for(const n of e)n.close()}disconnect(){if(this.disconnected)return;const t=this.id;Ot.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)Ot.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Ot.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(Re.ServerError,e))}}const oh=[3046763,11883055,3495055,9385311,8030762,14256683,6262686,10500650];function ca(i){let t=0;for(let e=0;e<i.length;e++)t=t*31+i.charCodeAt(e)|0;return oh[Math.abs(t)%oh.length]}const ah="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function sv(i=6){const t=new Uint32Array(i);return crypto.getRandomValues(t),Array.from(t,e=>ah[e%ah.length]).join("")}const ch=i=>`gtb-${i.toLowerCase()}`;class rv{constructor(t,e,n,s){this.cb=s,this.isHost=t==="host";const r={config:{iceServers:A_}};this.isHost?(this.peer=new ho(ch(e),r),this.peer.on("open",()=>!this.destroyed&&this.cb.onHostCode?.(e)),this.peer.on("connection",o=>this.accept(o)),this.peer.on("error",o=>{this.destroyed||(o.type==="unavailable-id"?this.cb.onError?.("That room code is taken — go back and Host again for a fresh code."):this.cb.onStatus?.(`Connection issue: ${o.message??"unknown"}`))})):(this.peer=new ho(r),this.peer.on("open",()=>{if(this.destroyed)return;this.cb.onStatus?.("Contacting host…");const o=this.peer.connect(ch(e),{reliable:!0});this.hostConn=o,o.on("open",()=>{this.sendToHost({t:"hello",name:n}),this.cb.onConnected?.()}),o.on("data",a=>this.onHostData(a)),o.on("close",()=>{this.destroyed||this.cb.onError?.("Connection to host lost. The host may have left the game.")}),o.on("error",()=>{this.destroyed||this.cb.onError?.("Could not reach that host. Check the code and that the host is online.")})}),this.peer.on("error",o=>{this.destroyed||(o.type==="peer-unavailable"?this.cb.onError?.("No host found with that code. Ask your friend to Host again and re-share the code."):this.cb.onStatus?.(`Connection issue: ${o.message??"unknown"}`))}))}cb;isHost;peer;conns=new Map;hostConn=null;destroyed=!1;accept(t){this.conns.set(t.peer,t),t.on("data",n=>{const s=n;s.t==="hello"?(this.cb.onPeerJoined?.(t.peer,s.name),t.open&&t.send({t:"welcome",yourId:t.peer})):s.t==="input"&&this.cb.onRemoteInput?.(t.peer,{moveX:s.moveX,moveZ:s.moveZ,camYaw:s.camYaw,camPitch:s.camPitch??0,run:s.run,jump:s.jump,jumpHeld:s.jumpHeld??!1})});const e=()=>{this.conns.delete(t.peer),this.cb.onPeerLeft?.(t.peer)};t.on("close",e),t.on("error",e)}onHostData(t){t.t==="snap"?this.cb.onSnapshot?.(t):t.t==="welcome"&&this.cb.onWelcome?.(t.yourId)}sendInput(t){this.sendToHost({t:"input",...t})}sendToHost(t){this.hostConn?.open&&this.hostConn.send(t)}broadcast(t){for(const e of this.conns.values())e.open&&e.send(t)}get peerCount(){return this.isHost?this.conns.size:this.hostConn?.open?1:0}destroy(){this.destroyed=!0,this.conns.forEach(t=>t.close()),this.hostConn?.close(),this.peer.destroy()}}function Ku(i,t){return fx(lu(),i,t)}const ov="#827b63",av="#5e7f4b",cv="#9a988c",lv="#1d6280",hv="#8b919a",uv="#757c86",dv="#b3a487",fv="#b3b4b0",pv="rgba(214, 206, 190, 0.92)",mv="#d9bd88",gv="rgba(150, 158, 168, 0.9)",_v="rgba(28, 32, 38, 0.75)",xv="rgba(64, 110, 58, 0.9)",vv="rgba(255, 180, 77, 0.22)",yv="rgba(255, 180, 77, 0.80)",Mv="#ffffff",lh="rgba(0, 0, 0, 0.85)",bv=new Set(["highway","ring","arterial","bridge","runway"]);function hh(i,t,e,n,s,r){const o=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.arcTo(t+n,e,t+n,e+o,o),i.lineTo(t+n,e+s-o),i.arcTo(t+n,e+s,t+n-o,e+s,o),i.lineTo(t+o,e+s),i.arcTo(t,e+s,t,e+s-o,o),i.lineTo(t,e+o),i.arcTo(t,e,t+o,e,o),i.closePath()}function Sv(i){return`#${(i&16777215).toString(16).padStart(6,"0")}`}function Ev(i){switch(i){case"path":return dv;case"runway":return fv;case"bridge":return"#a9b0b8";case"street":case"alley":return hv;default:return uv}}class Tv{constructor(t,e,n){this.canvas=t,this.map=e,this.range=n;const s=t.getContext("2d");if(!s)throw new Error("2D canvas is not available for the minimap");this.ctx=s}canvas;map;range;ctx;blipBuf=[];blipCount=0;addBlip(t,e,n){const s=this.blipBuf[this.blipCount];s?(s.x=t,s.z=e,s.color=n):this.blipBuf.push({x:t,z:e,color:n}),this.blipCount++}render(t,e,n,s){const r=this.canvas.clientWidth,o=this.canvas.clientHeight;if(r<8||o<8)return;const a=Math.min(window.devicePixelRatio||1,2),c=Math.round(r*a),l=Math.round(o*a);(this.canvas.width!==c||this.canvas.height!==l)&&(this.canvas.width=c,this.canvas.height=l);const h=this.ctx;h.setTransform(a,0,0,a,0,0),h.clearRect(0,0,r,o);const d=r/2,u=o/2,f=Math.min(r,o)/2,g=f/this.range,_=Math.sin(s),m=Math.cos(s),p=-m,x=_,y=_,v=m,R=(k,w)=>d+((k-t)*p+(w-e)*x)*g,E=(k,w)=>u-((k-t)*y+(w-e)*v)*g,T=this.range,A=(k,w,W)=>Math.abs(k-t)<=T+W&&Math.abs(w-e)<=T+W,M=Math.min(11,f);h.save(),hh(h,0,0,r,o,M),h.clip(),h.fillStyle=ov,h.fillRect(0,0,r,o);for(const k of this.map.districts){const w=k.radius;Math.hypot(k.x-t,k.z-e)>w+T+20||(h.fillStyle=k.style==="park"?av:k.style==="airport"?cv:"rgba(138, 130, 106, 0.65)",h.beginPath(),h.arc(R(k.x,k.z),E(k.x,k.z),w*g,0,Math.PI*2),h.fill())}const b=e-T-120,P=e+T+120;h.strokeStyle=lv,h.lineWidth=this.map.riverHalf*2*g,h.lineJoin="round",h.lineCap="butt",h.beginPath();let I=!1;for(let k=Math.floor(b/20)*20;k<=P;k+=20){const w=this.map.tigrisX(k);I?h.lineTo(R(w,k),E(w,k)):(h.moveTo(R(w,k),E(w,k)),I=!0)}h.stroke(),h.lineCap="round",h.lineJoin="round";const H=k=>{for(const w of this.map.roads){if(!Cv(w,t,e,T+40))continue;const W=bv.has(w.kind);if(!(k==="casing"&&!W)){h.strokeStyle=k==="casing"?"rgba(24, 30, 36, 0.78)":Ev(w.kind),h.lineWidth=k==="casing"?Math.max(2.2,w.width*g+2.2):Math.max(.9,w.width*g),h.beginPath(),h.moveTo(R(w.points[0][0],w.points[0][1]),E(w.points[0][0],w.points[0][1]));for(let K=1;K<w.points.length;K++)h.lineTo(R(w.points[K][0],w.points[K][1]),E(w.points[K][0],w.points[K][1]));h.stroke()}}};H("casing"),H("fill"),h.lineWidth=1;for(const k of this.map.colliders){if(k.maxX<t-T-4||k.minX>t+T+4||k.maxZ<e-T-4||k.minZ>e+T+4||k.kind==="bridge")continue;if(k.kind==="tree"){const dt=R((k.minX+k.maxX)/2,(k.minZ+k.maxZ)/2),ct=E((k.minX+k.maxX)/2,(k.minZ+k.maxZ)/2);h.fillStyle=xv,h.beginPath(),h.arc(dt,ct,2.2,0,Math.PI*2),h.fill();continue}const w=R(k.minX,k.minZ),W=E(k.minX,k.minZ),K=R(k.maxX,k.minZ),Q=E(k.maxX,k.minZ),st=R(k.maxX,k.maxZ),Mt=E(k.maxX,k.maxZ),D=R(k.minX,k.maxZ),vt=E(k.minX,k.maxZ);h.beginPath(),h.moveTo(w,W),h.lineTo(K,Q),h.lineTo(st,Mt),h.lineTo(D,vt),h.closePath(),h.fillStyle=k.kind==="building"?pv:k.kind==="landmark"?mv:gv,h.fill(),h.strokeStyle=_v,h.stroke()}const F=this.map.spawn;A(F.x,F.z,10)&&(h.beginPath(),h.arc(R(F.x,F.z),E(F.x,F.z),Math.max(2,3.4*g),0,Math.PI*2),h.fillStyle=vv,h.fill(),h.strokeStyle=yv,h.lineWidth=1.2,h.stroke());const Y=10;for(let k=0;k<this.blipCount;k++){const w=this.blipBuf[k],W=R(w.x,w.z),K=E(w.x,w.z),Q=W<Y||W>r-Y||K<Y||K>o-Y,st=uh(W,Y,r-Y),Mt=uh(K,Y,o-Y);h.globalAlpha=Q?.62:1,h.beginPath(),h.arc(st,Mt,Q?3.3:4.3,0,Math.PI*2),h.fillStyle=Sv(w.color),h.fill(),h.lineWidth=1.6,h.strokeStyle=lh,h.stroke()}h.globalAlpha=1,this.blipCount=0;const U=Math.sin(n),G=Math.cos(n),V=U*p+G*x,Z=-(U*y+G*v),J=Math.atan2(V,-Z);h.save(),h.translate(d,u),h.rotate(J),h.beginPath(),h.moveTo(0,-f*.17),h.lineTo(-f*.115,f*.13),h.lineTo(0,f*.062),h.lineTo(f*.115,f*.13),h.closePath(),h.lineJoin="round",h.lineWidth=Math.max(2,f*.036),h.strokeStyle=lh,h.stroke(),h.fillStyle=Mv,h.fill(),h.restore();const nt=-_,lt=m,ft=f-13,_t=d+nt*ft,xt=u+lt*ft;h.beginPath(),h.arc(_t,xt,8,0,Math.PI*2),h.fillStyle="rgba(6, 9, 13, 0.82)",h.fill(),h.strokeStyle="rgba(255, 255, 255, 0.35)",h.lineWidth=1,h.stroke(),h.fillStyle="#ffffff",h.font=`800 ${Math.round(Math.max(9,Math.min(11,f*.115)))}px -apple-system, "Segoe UI", Roboto, Arial, sans-serif`,h.textAlign="center",h.textBaseline="middle",h.fillText("N",_t,xt+.5),hh(h,.75,.75,r-1.5,o-1.5,M),h.strokeStyle="rgba(255, 255, 255, 0.26)",h.lineWidth=1.5,h.stroke(),h.restore()}}function Cv(i,t,e,n){let s=1/0,r=-1/0,o=1/0,a=-1/0;for(const[l,h]of i.points)l<s&&(s=l),l>r&&(r=l),h<o&&(o=h),h>a&&(a=h);const c=n+i.width/2;return!(r<t-c||s>t+c||a<e-c||o>e+c)}function uh(i,t,e){return i<t?t:i>e?e:i}const Rv=i=>String(i),dh=i=>Array.isArray(i)?i:[i];class Av{constructor(t,e){this.opts=e,this.root=document.createElement("div"),this.root.className="hud",this.root.dataset.touch=e.isTouch?"true":"false",this.root.innerHTML=`
      <div class="banner" aria-live="polite">
        <div class="banner-band"><div class="banner-title"></div></div>
        <div class="banner-sub" hidden></div>
      </div>
      <div class="tr">
        <div class="stats" aria-label="Live stats">
          <div class="stat"><b class="stat-speed">0</b><span>km/h</span></div>
          <div class="stat"><b class="stat-count">1</b><span>in city</span></div>
        </div>
        <button class="menu-btn" type="button"><span>Menu</span><kbd>Esc</kbd></button>
      </div>
      <div class="radar">
        <canvas class="radar-map" aria-hidden="true"></canvas>
        <div class="radar-bars" aria-hidden="true"><i class="bar-hp"></i><i class="bar-ar"></i><i class="bar-sp"></i></div>
      </div>
      <div class="location"></div>
      <div class="subtitle" aria-live="polite"></div>`,t.appendChild(this.root);const n=r=>this.root.querySelector(r);this.speedEl=n(".stat-speed"),this.countEl=n(".stat-count"),this.bannerEl=n(".banner"),this.bannerTitleEl=n(".banner-title"),this.bannerSubEl=n(".banner-sub"),this.subEl=n(".subtitle"),this.locationEl=n(".location");const s=n(".radar-map");this.minimap=new Tv(s,e.map,ue.hud.radarRange),n(".menu-btn").addEventListener("click",()=>this.opts.onPause())}opts;root;speedEl;countEl;bannerEl;bannerTitleEl;bannerSubEl;subEl;locationEl;minimap;clock=0;bannerQ=[];bannerCur=null;bannerHideAt=0;bannerNextAt=0;subQ=[];subCur=null;subHideAt=0;subNextAt=0;lastKmh=-1;lastZone="";radarAcc=1;setPlayerCount(t){this.countEl.textContent=String(t)}setPaused(t){this.root.classList.toggle("hud-hidden",t)}banner(t,e=null,n=ue.hud.bannerSeconds*1e3){this.bannerQ.push({title:t,sub:e,ms:n})}subtitle(t,e=ue.hud.subtitleSeconds*1e3){this.subQ.push({parts:dh(t),ms:e})}fillParts(t,e){if(t.textContent="",!!e)for(const n of dh(e)){if(typeof n=="string"){t.appendChild(document.createTextNode(n));continue}const s=document.createElement("span");n.accent&&(s.className=`hl hl-${n.accent}`),s.textContent=n.text,t.appendChild(s)}}update(t,e){const n=Math.min(Math.max(t,0),.1);if(this.clock+=n,this.bannerCur)this.clock>=this.bannerHideAt&&(this.bannerCur=null,this.bannerEl.classList.remove("show"),this.bannerNextAt=this.clock+.35);else if(this.bannerQ.length&&this.clock>=this.bannerNextAt){const o=this.bannerQ.shift();this.bannerCur=o,this.bannerTitleEl.textContent=o.title,this.fillParts(this.bannerSubEl,o.sub),this.bannerSubEl.hidden=!o.sub||Array.isArray(o.sub)&&o.sub.length===0,this.bannerEl.classList.add("show"),this.bannerHideAt=this.clock+o.ms/1e3}if(this.subCur)this.clock>=this.subHideAt&&(this.subCur=null,this.subEl.classList.remove("show"),this.subNextAt=this.clock+.25);else if(this.subQ.length&&this.clock>=this.subNextAt){const o=this.subQ.shift();this.subCur=o,this.fillParts(this.subEl,o.parts),this.subEl.classList.add("show"),this.subHideAt=this.clock+o.ms/1e3}const s=Math.round(e.kmh);s!==this.lastKmh&&(this.lastKmh=s,this.speedEl.textContent=Rv(s));const r=Ku(e.x,e.z);if(r!==this.lastZone&&(this.lastZone=r,this.locationEl.textContent=r,this.locationEl.classList.remove("zone-in"),this.locationEl.offsetWidth,this.locationEl.classList.add("zone-in")),this.radarAcc+=n,this.radarAcc>=1/ue.hud.radarHz){this.radarAcc=0;for(const o of e.peers)this.minimap.addBlip(o.x,o.z,o.color);this.minimap.render(e.x,e.z,e.yaw,e.camYaw)}}dispose(){this.bannerQ.length=0,this.subQ.length=0,this.root.remove()}}function wv(i,t){try{if(navigator.clipboard?.writeText){navigator.clipboard.writeText(i).then(t,()=>fh(i,t));return}}catch{}fh(i,t)}function fh(i,t){try{const e=document.createElement("textarea");e.value=i,e.setAttribute("readonly",""),e.style.cssText="position:fixed;left:-999px;top:0;opacity:0",document.body.appendChild(e),e.select();const n=document.execCommand("copy");e.remove(),n&&t()}catch{}}const Pv={old:[207,189,157],bazaar:[211,186,152],dense:[208,192,166],midrise:[205,192,171],modern:[201,193,176],civic:[206,195,173],villa:[198,188,158],park:[150,181,123],airport:[189,188,179]};function Lv(i,t,e){const n=Ye(t),s=Math.abs(i-n);if(s<Fe*.98){const d=ln(Fe*.98,Fe*.3,s);return[Math.round(132+-80*d),Math.round(186+-58*d),Math.round(204+-40*d)]}const r=Ms(i*7e-4+2,t*7e-4-4,e+11,3);let o=202+(r-.5)*24,a=189+(r-.5)*20,c=158+(r-.5)*16;if(s<Fe+60){const d=ln(Fe+60,Fe*.98,s);o+=(214-o)*d,a+=(201-a)*d,c+=(167-c)*d}let l=0,h=null;for(const d of xn){const u=i-d.x,f=t-d.z;if(Math.abs(u)>d.radius||Math.abs(f)>d.radius)continue;const g=Math.hypot(u,f);if(g>d.radius)continue;const _=ln(d.radius,d.radius*.9,g);_>l&&(l=_,h=Pv[d.style]??[180,165,142])}return h&&(o+=(h[0]-o)*l*.9,a+=(h[1]-a)*l*.9,c+=(h[2]-c)*l*.9),[Math.round(o),Math.round(a),Math.round(c)]}const eo=1,no=64,Dv="#0b1116",Iv="rgba(40, 32, 20, 0.65)",Rn='-apple-system, "Segoe UI", Roboto, Arial, sans-serif',Xe=256,Uv="#cabf9e",kv="#cfc09e",Nv="rgba(94, 82, 63, 0.55)",Fv="#f0e9d9",Ov="#d9caa6",zv="rgba(58, 48, 36, 0.62)",ph={highway:"#f5e3ac",ring:"#f5e3ac",arterial:"#f8f3e6",street:"#f0e9d9",alley:"#f0e9d9",bridge:"#f6efdf",runway:"#dedcd2",path:"#d9c8a4"},mh=["path","alley","street","arterial","highway","ring","runway","bridge"],Bv=[[1.02,"#90becd"],[.94,"#6caac2"],[.8,"#4f95b3"],[.58,"#3f86a7"]],Hv=["#c4b79e","#bcae94","#b3a388","#a59479"],Gv="rgba(70, 56, 38, 0.5)",Vv="rgba(96, 136, 74, 0.8)",Wv="rgba(64, 52, 34, 0.09)",Xv="rgba(16, 12, 6, 0.88)",gh="rgba(252, 247, 234, 0.94)",$v=.16,Yv=8,qv=i=>`#${(i&16777215).toString(16).padStart(6,"0")}`,qn=(i,t,e)=>i<t?t:i>e?e:i;function Dc(i,t,e){return Math.max(1e-5,Math.min((i-28)/(2*e),(t-28)/(2*e)))}function lc(i,t,e,n){const s=qn(i.zoom,eo,no),r=Dc(t,e,n)*s,o=Math.max(0,n-t/2/r),a=Math.max(0,n-e/2/r);return{zoom:s,cx:qn(i.cx,-o,o),cz:qn(i.cz,-a,a)}}let Xn=null;function jv(i,t,e,n,s,r){if(!i.terrain||typeof document>"u")return null;const o=i.half;if(Xn&&Math.abs(Xn.scale-t)<1e-9&&e>=Xn.x0-.5&&s<=Xn.x1+.5&&n>=Xn.z0-.5&&r<=Xn.z1+.5)return Xn;const c=qn(e-(s-e)*.35,-o,o),l=qn(s+(s-e)*.35,-o,o),h=qn(n-(r-n)*.35,-o,o),d=qn(r+(r-n)*.35,-o,o),u=Math.max(1,l-c),f=Math.max(1,d-h),g=160,_=Math.max(8,Math.round(u>=f?g:g*u/f)),m=Math.max(8,Math.round(f>=u?g:g*f/u)),p=document.createElement("canvas");p.width=_,p.height=m;const x=p.getContext("2d");if(!x)return null;const y=x.createImageData(_,m),v=y.data,R=i.terrain.seed;for(let E=0;E<m;E++){const T=h+(E+.5)/m*f;for(let A=0;A<_;A++){const M=c+(A+.5)/_*u,[b,P,I]=Lv(M,T,R),H=(E*_+A)*4;v[H]=b,v[H+1]=P,v[H+2]=I,v[H+3]=255}}return x.putImageData(y,0,0),Xn={canvas:p,x0:c,z0:h,x1:l,z1:d,scale:t},Xn}const Ys=new Map,la=new Set;function _h(i,t,e){return Ys.get(`${i}:${t},${e}`)??null}function Zv(i,t,e){const n=i.terrain;if(!n)return{features:null,generated:!1};const s=n.seed,r=`${s}:${t},${e}`,o=Ys.get(r);if(o)return{features:o,generated:!1};if(la.has(r))return{features:null,generated:!1};la.add(r);const a=Q_(n,t,e,s);return la.delete(r),Ys.size>4e3&&Ys.clear(),Ys.set(r,a),{features:a,generated:!0}}const xh=new WeakMap;function vh(i){let t=xh.get(i);if(!t){let e=1/0,n=-1/0,s=1/0,r=-1/0;for(const[o,a]of i.points)o<e&&(e=o),o>n&&(n=o),a<s&&(s=a),a>r&&(r=a);t=[e,n,s,r],xh.set(i,t)}return t}function Kv(i){const t=[250,500,1e3,2e3,5e3,1e4,2e4];for(const e of t)if(e*i>=70)return e;return 2e4}function Jv(i){const t=[[2e4,"20 km"],[1e4,"10 km"],[5e3,"5 km"],[2e3,"2 km"],[1e3,"1 km"],[500,"500 m"],[200,"200 m"],[100,"100 m"],[50,"50 m"],[20,"20 m"]];for(const[e,n]of t){const s=e*i;if(s<=190)return{label:n,px:s}}return{label:"20 m",px:20*i}}function Qv(i,t,e){const n=i.getContext("2d");if(!n)return;const s=i.clientWidth,r=i.clientHeight;if(s<8||r<8)return;const o=Math.min(window.devicePixelRatio||1,2),a=Math.round(s*o),c=Math.round(r*o);(i.width!==a||i.height!==c)&&(i.width=a,i.height=c),n.setTransform(o,0,0,o,0,0),n.globalAlpha=1,n.setLineDash([]),n.imageSmoothingEnabled=!0,n.lineJoin="round",n.lineCap="round",n.clearRect(0,0,s,r),n.fillStyle=Dv,n.fillRect(0,0,s,r);const l=t.half,h=lc({cx:e.camera?.cx??0,cz:e.camera?.cz??0,zoom:e.camera?.zoom??1},s,r,l),d=h.zoom,u=Dc(s,r,l)*d,f=s/2,g=r/2,_=w=>f+(w-h.cx)*u,m=w=>g+(w-h.cz)*u,p=h.cx-f/u,x=h.cx+f/u,y=h.cz-g/u,v=h.cz+g/u,R=(w,W,K)=>{const Q=_(w),st=m(W);return Q>=-K&&Q<=s+K&&st>=-K&&st<=r+K},E=(w,W,K,Q,st)=>!(W<p-st||w>x+st||Q<y-st||K>v+st);n.save(),n.beginPath(),n.rect(_(-l),m(-l),2*l*u,2*l*u),n.clip();const T=t.terrain,A=T?jv(t,u,p,y,x,v):null;if(T&&A)n.imageSmoothingEnabled=!0,n.drawImage(A.canvas,_(A.x0),m(A.z0),(A.x1-A.x0)*u,(A.z1-A.z0)*u);else{n.fillStyle=Uv,n.fillRect(_(-l),m(-l),2*l*u,2*l*u);for(const w of t.districts)E(w.x-w.radius,w.x+w.radius,w.z-w.radius,w.z+w.radius,0)&&(n.fillStyle=w.style==="park"?"#96b57b":w.style==="airport"?"#bdbcb2":kv,n.beginPath(),n.arc(_(w.x),m(w.z),w.radius*u,0,Math.PI*2),n.fill())}for(const w of t.districts){if(!mo(w)||w.style==="airport")continue;const W=w.radius*.93;if(!E(w.x-W,w.x+W,w.z-W,w.z+W,0))continue;const K=w.style==="park"?w.block*1.7:w.block,Q=po(w.style)*u,st=Math.cos(w.angle),Mt=Math.sin(w.angle);let D=1/0,vt=-1/0,dt=1/0,ct=-1/0;for(const[gt,Gt]of[[p,y],[x,y],[x,v],[p,v]]){const re=gt-w.x,oe=Gt-w.z,L=re*st+oe*Mt,S=-re*Mt+oe*st;L<D&&(D=L),L>vt&&(vt=L),S<dt&&(dt=S),S>ct&&(ct=S)}n.save(),n.beginPath(),n.arc(_(w.x),m(w.z),W*u,0,Math.PI*2),n.clip(),n.beginPath(),n.rect(Math.max(0,_(p)),Math.max(0,m(y)),Math.min(s,_(x))-Math.max(0,_(p)),Math.min(r,m(v))-Math.max(0,m(y))),n.clip();const it=()=>{n.beginPath();for(const gt of[0,1]){const Gt=gt===0?dt:D,re=gt===0?ct:vt,oe=Math.ceil(Gt/K),L=Math.floor(re/K);for(let S=oe;S<=L;S++){const $=S*K;let tt,rt,N,at;gt===0?(tt=w.x+D*st-$*Mt,rt=w.z+D*Mt+$*st,N=w.x+vt*st-$*Mt,at=w.z+vt*Mt+$*st):(tt=w.x+$*st-dt*Mt,rt=w.z+$*Mt+dt*st,N=w.x+$*st-ct*Mt,at=w.z+$*Mt+ct*st),n.moveTo(_(tt),m(rt)),n.lineTo(_(N),m(at))}}},It=Math.max(.55,Q);Q>=1.2&&(it(),n.strokeStyle=Nv,n.lineWidth=It+Math.max(1.1,Q*.16),n.stroke()),it(),n.strokeStyle=w.style==="park"?Ov:Fv,n.globalAlpha=Q<1?.62:1,n.lineWidth=It,n.stroke(),n.globalAlpha=1,n.restore()}let M=!1;if(T&&u>=$v){const w=Math.max(Math.floor(-l/Xe),Math.floor(p/Xe)),W=Math.min(Math.floor(l/Xe),Math.floor(x/Xe)),K=Math.max(Math.floor(-l/Xe),Math.floor(y/Xe)),Q=Math.min(Math.floor(l/Xe),Math.floor(v/Xe)),st=[];for(let ct=K;ct<=Q;ct++)for(let it=w;it<=W;it++){const It=(it+.5)*Xe-h.cx,gt=(ct+.5)*Xe-h.cz;st.push([it,ct,It*It+gt*gt])}st.sort((ct,it)=>ct[2]-it[2]);let Mt=Yv;const D=[];for(const[ct,it]of st){let It=_h(T.seed,ct,it);if(!It)if(Mt>0){const gt=Zv(t,ct,it);It=gt.features,gt.generated&&Mt--}else M=!0;It&&D.push([ct,it])}const vt=[],dt=[[],[],[],[]];for(const[ct,it]of D){const It=_h(T.seed,ct,it);if(!It)continue;const gt=ct*Xe-12,Gt=ct*Xe+Xe+12,re=it*Xe-12,oe=it*Xe+Xe+12;if(!E(gt,Gt,re,oe,30))continue;for(const S of It.footprints){const $=_(S.x),tt=m(S.z),rt=Math.cos(S.rot),N=Math.sin(S.rot),at=S.w*.5*u,et=S.d*.5*u;if(at<.35||et<.35)continue;const ut=at*rt,Rt=at*N,pt=-et*N,Tt=et*rt,Wt=Math.abs(ut)+Math.abs(pt)+6;if($<-Wt||$>s+Wt||tt<-Math.abs(Rt)-Math.abs(Tt)-6||tt>r+Math.abs(Rt)+Math.abs(Tt)+6)continue;const Ht=S.height<12?0:S.height<22?1:S.height<40?2:3;dt[Ht].push($+ut+pt,tt+Rt+Tt,$-ut+pt,tt-Rt+Tt,$-ut-pt,tt-Rt-Tt,$+ut-pt,tt+Rt-Tt)}const L=Math.max(1,3*u);for(const S of It.trees){const $=_(S.x),tt=m(S.z);$<-6||$>s+6||tt<-6||tt>r+6||vt.push($,tt,L*(.82+S.scale*.25))}}if(vt.length){n.beginPath();for(let ct=0;ct<vt.length;ct+=3){const it=vt[ct],It=vt[ct+1],gt=vt[ct+2];n.moveTo(it+gt,It),n.arc(it,It,gt,0,Math.PI*2)}n.fillStyle=Vv,n.fill()}for(let ct=0;ct<4;ct++){const it=dt[ct];if(it.length){n.beginPath();for(let It=0;It<it.length;It+=8)n.moveTo(it[It],it[It+1]),n.lineTo(it[It+2],it[It+3]),n.lineTo(it[It+4],it[It+5]),n.lineTo(it[It+6],it[It+7]),n.closePath();n.fillStyle=Hv[ct],n.fill(),n.strokeStyle=Gv,n.lineWidth=.7,n.stroke()}}}{const w=Math.max(-l,y-t.riverHalf*3),W=Math.min(l,v+t.riverHalf*3);if(W>w){const K=Math.max(3,8/u);for(const[Q,st]of Bv){n.beginPath();let Mt=w,D=!0;for(;;){const vt=t.tigrisX(Mt);if(D?(n.moveTo(_(vt),m(Mt)),D=!1):n.lineTo(_(vt),m(Mt)),Mt>=W)break;Mt=Math.min(W,Mt+K)}n.strokeStyle=st,n.lineWidth=Math.max(1,t.riverHalf*2*u*Q),n.stroke()}}}const b=[...t.mainRoads].sort((w,W)=>mh.indexOf(w.kind)-mh.indexOf(W.kind)),P=[];for(const w of b){const[W,K,Q,st]=vh(w);E(W,K,Q,st,w.width+8)&&P.push(w)}const I=w=>{n.beginPath(),n.moveTo(_(w.points[0][0]),m(w.points[0][1]));for(let W=1;W<w.points.length;W++)n.lineTo(_(w.points[W][0]),m(w.points[W][1]))};for(const w of P){const W=Math.max(.9,w.width*u);I(w),n.strokeStyle=zv,n.lineWidth=W+(W<1.5?1:Math.max(1.6,W*.2)),n.stroke()}for(const w of P){const W=Math.max(.9,w.width*u);I(w),n.strokeStyle=ph[w.kind]??ph.street,n.lineWidth=W,n.stroke()}for(const w of P){const W=w.width*u;if(w.kind==="path"){W>=3&&(I(w),n.setLineDash([Math.max(3,5*u),Math.max(3,4*u)]),n.strokeStyle="rgba(122, 100, 68, 0.55)",n.lineWidth=Math.max(.7,Math.min(1.2,.5*u)),n.stroke(),n.setLineDash([]));continue}if(w.kind==="runway"){W>=8&&(I(w),n.setLineDash([Math.max(5,22*u),Math.max(5,18*u)]),n.strokeStyle="rgba(255, 255, 255, 0.9)",n.lineWidth=Math.max(1,Math.min(3,.9*u)),n.stroke(),n.setLineDash([]));continue}if(w.kind==="highway"||w.kind==="ring"){W>=4.5&&(I(w),n.setLineDash([Math.max(4,.9*u*12),Math.max(4,.9*u*9)]),n.strokeStyle="rgba(148, 110, 52, 0.55)",n.lineWidth=Math.max(.9,Math.min(2.4,.45*u)),n.stroke(),n.setLineDash([]));continue}w.kind==="arterial"&&W>=6&&(I(w),n.setLineDash([Math.max(3,3*u),Math.max(3,4*u)]),n.strokeStyle="rgba(128, 106, 72, 0.42)",n.lineWidth=Math.max(.7,Math.min(1.6,.35*u)),n.stroke(),n.setLineDash([]))}for(const w of t.landmarks){const W=w.reserve;if(!W)continue;const K=W*.42*u;if(K<2.5)continue;const Q=_(w.x),st=m(w.z);Q<-K||Q>s+K||st<-K||st>r+K||(n.beginPath(),n.arc(Q,st,K,0,Math.PI*2),n.fillStyle="rgba(232, 198, 132, 0.34)",n.fill(),n.strokeStyle="rgba(122, 88, 38, 0.55)",n.lineWidth=1.1,n.stroke())}{const w=t.spawn;R(w.x,w.z,40)&&(n.beginPath(),n.arc(_(w.x),m(w.z),Math.max(4,18*u),0,Math.PI*2),n.fillStyle="rgba(255, 180, 77, 0.3)",n.fill(),n.strokeStyle="rgba(214, 132, 30, 0.95)",n.lineWidth=1.6,n.stroke())}{const w=Kv(u);n.strokeStyle=Wv,n.lineWidth=1;const W=Math.ceil(-l/w)*w,K=Math.max(0,m(-l)),Q=Math.min(r,m(l)),st=Math.max(0,_(-l)),Mt=Math.min(s,_(l));n.beginPath();for(let D=W;D<=l;D+=w){const vt=_(D),dt=m(D);vt>=st&&vt<=Mt&&(n.moveTo(vt,K),n.lineTo(vt,Q)),dt>=K&&dt<=Q&&(n.moveTo(st,dt),n.lineTo(Mt,dt))}n.stroke()}n.restore(),n.strokeStyle=Iv,n.lineWidth=1.2,n.strokeRect(_(-l)-.5,m(-l)-.5,2*l*u+1,2*l*u+1);const H=[],F=(w,W,K,Q)=>H.push({x0:w,y0:W,x1:K,y1:Q}),Y=(w,W,K,Q)=>{if(w<4||W<4||K>s-4||Q>r-4)return!0;for(const st of H)if(w<st.x1&&K>st.x0&&W<st.y1&&Q>st.y0)return!0;return!1},U=(w,W,K,Q,st,Mt,D)=>{n.textAlign=Q,n.textBaseline="middle",n.lineJoin="round",n.lineWidth=D,n.strokeStyle=Mt,n.strokeText(w,W,K),n.fillStyle=st,n.fillText(w,W,K)},G=_(e.x),V=m(e.z),Z=18,J=qn(G,Z,s-Z),nt=qn(V,Z,r-Z);F(J-9,nt-10,J+9,nt+8);const lt=[];for(const w of e.peers){if(!R(w.x,w.z,30))continue;const W=_(w.x),K=m(w.z);if(n.beginPath(),n.arc(W,K,4.6,0,Math.PI*2),n.fillStyle=qv(w.color),n.fill(),n.lineWidth=1.6,n.strokeStyle=Xv,n.stroke(),F(W-6,K-6,W+6,K+6),w.name){n.font=`700 10.5px ${Rn}`;const Q=n.measureText(w.name).width;let st=W,Mt=K-11,D="center",vt=W-Q/2-4,dt=W+Q/2+4,ct=Mt-7,it=Mt+7;vt<4?(st=W+9,D="left",vt=st-3,dt=st+Q+3,Mt=K,ct=Mt-7,it=Mt+7):dt>s-4&&(st=W-9,D="right",vt=st-Q-3,dt=st+3,Mt=K,ct=Mt-7,it=Mt+7),Y(vt,ct,dt,it)&&(st=W,D="center",Mt=K+12,vt=W-Q/2-4,dt=W+Q/2+4,ct=Mt-7,it=Mt+7),Y(vt,ct,dt,it)||(F(vt,ct,dt,it),lt.push({x:st,y:Mt,name:w.name}),n.font=`700 10.5px ${Rn}`,U(w.name,st,Mt,D,"#ffffff","rgba(8, 10, 8, 0.9)",3))}}const ft=d>=2.2;n.font=`700 9.5px ${Rn}`;for(const w of t.landmarks){if(!R(w.x,w.z,24))continue;const W=_(w.x),K=m(w.z);if(W<8||W>s-8||K<8||K>r-8)continue;const Q=d>=6?4.2:d>=2.2?3.4:2.6;if(n.beginPath(),n.arc(W,K,Q,0,Math.PI*2),n.fillStyle="#f2c463",n.fill(),n.lineWidth=1.2,n.strokeStyle="rgba(48, 34, 12, 0.92)",n.stroke(),!ft)continue;const st=w.label??w.name;n.font=`700 9.5px ${Rn}`;const Mt=n.measureText(st).width,D=5,vt=7,dt=[{x:W+Q+4,y:K,align:"left"},{x:W-Q-4,y:K,align:"center"},{x:W,y:K-Q-9,align:"center"},{x:W,y:K+Q+10,align:"center"}];let ct=!1;for(let it=0;it<dt.length&&!ct;it++){const It=dt[it];let gt,Gt,re,oe="center";it===0?(re=It.x,gt=It.x-2,Gt=It.x+Mt+2,oe="left"):it===1?(re=W-Q-4,gt=re-Mt-2,Gt=re+2,oe="right"):(re=W,gt=W-Mt/2-D,Gt=W+Mt/2+D,oe="center");const L=It.y-vt,S=It.y+vt;Y(gt,L,Gt,S)||(F(gt,L,Gt,S),n.font=`700 9.5px ${Rn}`,U(st,re,It.y,oe,"rgba(54, 38, 14, 0.96)","rgba(250, 244, 228, 0.92)",3),ct=!0)}}if(d<=10){const w=Math.round(Math.max(9,Math.min(12.5,s*.017)));n.font=`800 ${w}px ${Rn}`;for(const W of t.districts){if(!R(W.x,W.z,70))continue;const K=_(W.x),Q=m(W.z),st=W.name.toUpperCase(),Mt=n.measureText(st).width,D=K-Mt/2-6,vt=K+Mt/2+6,dt=Q-w/2-4,ct=Q+w/2+4;K<24||K>s-24||Q<14||Q>r-14||Y(D,dt,vt,ct)||(F(D,dt,vt,ct),n.font=`800 ${w}px ${Rn}`,U(st,K,Q,"center","rgba(255, 252, 242, 0.96)","rgba(34, 26, 14, 0.88)",3.2))}}if(u>=.06){const w=[];for(const K of t.mainRoads){if(K.kind==="path"||K.kind==="alley"||K.kind==="street"||!K.name)continue;const[Q,st,Mt,D]=vh(K);if(!E(Q,st,Mt,D,0))continue;let vt=null;for(const[dt,ct]of K.points){const it=_(dt),It=m(ct);if(it<50||it>s-50||It<40||It>r-40)continue;const gt=(it-f)**2+(It-g)**2;(!vt||gt<vt.d2)&&(vt={x:dt,z:ct,d2:gt})}vt&&w.push({text:K.name.toUpperCase(),x:vt.x,z:vt.z,d2:vt.d2})}w.sort((K,Q)=>K.d2-Q.d2);let W=0;n.font=`700 9px ${Rn}`;for(const K of w){if(W>=10)break;const Q=_(K.x),st=m(K.z),Mt=n.measureText(K.text).width,D=Q-Mt/2-5,vt=Q+Mt/2+5,dt=st-7,ct=st+7;Q>f-90&&Q<f+90&&st>g-70&&st<g+70||Y(D,dt,vt,ct)||(F(D,dt,vt,ct),n.font=`700 9px ${Rn}`,U(K.text,Q,st,"center","rgba(84, 64, 34, 0.95)","rgba(250, 244, 228, 0.9)",2.6),W++)}}{const w=J!==G||nt!==V,W=Math.sin(e.yaw),K=Math.cos(e.yaw);n.save(),n.translate(J,nt),n.globalAlpha=w?.82:1,n.rotate(Math.atan2(W,-K)),n.beginPath(),n.moveTo(0,-11),n.lineTo(-7.5,8),n.lineTo(0,3.8),n.lineTo(7.5,8),n.closePath(),n.lineJoin="round",n.lineWidth=2.6,n.strokeStyle="rgba(10, 10, 10, 0.92)",n.stroke(),n.fillStyle="#ffffff",n.fill(),n.restore(),n.globalAlpha=1}n.beginPath(),n.arc(s-24,24,12,0,Math.PI*2),n.fillStyle="rgba(8, 11, 9, 0.86)",n.fill(),n.strokeStyle="rgba(255, 255, 255, 0.35)",n.lineWidth=1,n.stroke(),n.fillStyle="#ffffff",n.font=`800 11px ${Rn}`,n.textAlign="center",n.textBaseline="middle",n.fillText("N",s-24,24.5);const _t=Jv(u),xt=18,k=r-18;return n.lineJoin="miter",n.strokeStyle=gh,n.lineWidth=4,n.beginPath(),n.moveTo(xt,k-5),n.lineTo(xt,k),n.lineTo(xt+_t.px,k),n.lineTo(xt+_t.px,k-5),n.stroke(),n.strokeStyle="rgba(30, 24, 14, 0.92)",n.lineWidth=2,n.beginPath(),n.moveTo(xt,k-5),n.lineTo(xt,k),n.lineTo(xt+_t.px,k),n.lineTo(xt+_t.px,k-5),n.stroke(),n.font=`800 10.5px ${Rn}`,U(_t.label,xt+_t.px+8,k-3,"left","rgba(30, 24, 14, 0.95)",gh,3),n.strokeStyle="rgba(255, 255, 255, 0.16)",n.lineWidth=1,n.strokeRect(.5,.5,s-1,r-1),{zoom:d,scale:u,pending:M}}const Vs=[{id:"map",label:"Map"},{id:"brief",label:"Brief"},{id:"stats",label:"Stats"},{id:"settings",label:"Settings"},{id:"game",label:"Game"},{id:"room",label:"Room"}],ha=["performance","balanced","high"],ua={performance:"Performance",balanced:"Balanced",high:"High"},Ks=i=>String(i).padStart(2,"0"),yh=i=>`#${(i&16777215).toString(16).padStart(6,"0")}`;function ty(i){const t=Math.max(0,Math.floor(i)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=t%60;return e>0?`${e}:${Ks(n)}:${Ks(s)}`:`${n}:${Ks(s)}`}function Mh(i){return i>=1e3?`${(i/1e3).toFixed(2)} km`:`${i.toFixed(1)} m`}function Di(i){return i==="solo"?"Solo Patrol":i==="host"?"Hosting a Room":"Joined a Room"}function Bt(i,t,e){const n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function jt(i,...t){for(const e of t)e==null||e===!1||i.appendChild(typeof e=="string"?document.createTextNode(e):e)}class ey{constructor(t,e){this.opts=e,this.root=Bt("div","pause"),this.root.hidden=!0,this.root.dataset.touch=e.isTouch?"true":"false",this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-modal","true"),this.root.setAttribute("aria-label","Pause menu");const n=Bt("div","pause-inner"),s=Bt("header","pause-head"),r=Bt("h1","pause-title","Grand Theft Baghdad"),o=Bt("div","pause-player"),a=Bt("div","pp-text");this.nameEl=Bt("strong","pp-name",e.playerName.toUpperCase()),this.timeEl=Bt("span","pp-time"),this.metaEl=Bt("span","pp-meta"),jt(a,this.nameEl,this.timeEl,this.metaEl),this.avatarEl=Bt("div","pp-avatar"),this.avatarEl.setAttribute("aria-hidden","true");const c=e.playerName.trim().split(/\s+/).map(g=>g[0]??"").join("").slice(0,2).toUpperCase()||"P";this.avatarEl.textContent=c,jt(o,a,this.avatarEl),jt(s,r,o);const l=Bt("nav","pause-tabs");l.setAttribute("role","tablist"),l.setAttribute("aria-label","Pause menu sections");const h=Bt("button","ptab-arrow","‹");h.type="button",h.dataset.tabArrow="-1",h.setAttribute("aria-label","Previous section");const d=Bt("button","ptab-arrow","›");d.type="button",d.dataset.tabArrow="1",d.setAttribute("aria-label","Next section"),this.tabsEl=Bt("div","ptabs");for(const g of Vs){const _=Bt("button","ptab",g.label);_.type="button",_.setAttribute("role","tab"),_.dataset.tab=g.id,_.textContent=g.label,this.tabsEl.appendChild(_)}jt(l,h,this.tabsEl,d),this.bodyEl=Bt("div","pause-body"),this.listEl=Bt("aside","pause-list"),this.listEl.setAttribute("role","listbox"),this.listEl.setAttribute("aria-label","Menu rows"),this.detailEl=Bt("section","pause-detail"),this.detailEl.setAttribute("role","tabpanel"),jt(this.bodyEl,this.listEl,this.detailEl);const u=Bt("footer","pause-foot");this.hintsEl=Bt("div","pause-hints"),this.updateHints();const f=Bt("button","pause-resume");f.type="button",f.dataset.action="resume",jt(f,document.createTextNode("Resume"),Bt("kbd","","Esc")),this.noteEl=Bt("div","pause-note"),this.noteEl.setAttribute("role","status"),jt(u,this.hintsEl,this.noteEl,f),jt(n,s,l,this.bodyEl,u),this.root.appendChild(n),t.appendChild(this.root),this.root.addEventListener("click",this.onClick),window.addEventListener("keydown",this.onKey,!0),window.addEventListener("resize",this.onResize)}opts;root;listEl;detailEl;bodyEl;tabsEl;nameEl;timeEl;metaEl;avatarEl;noteEl;hintsEl;visible=!1;tab="map";selected={map:0,brief:0,stats:0,settings:0,game:0,room:0};frame=null;rows=[];noteTimer=0;mapRaf=0;padRaf=0;padPrev=[];mapCam={cx:0,cz:0,zoom:1};mapPointers=new Map;mapGesture=null;mapLastTap={t:0,x:0,y:0};get isOpen(){return this.visible}open(){this.visible||(this.visible=!0,this.root.hidden=!1,this.refreshHeader(),this.render(),this.startPad())}close(){this.visible&&(this.visible=!1,this.root.hidden=!0,this.stopPad(),cancelAnimationFrame(this.mapRaf),this.mapPointers.clear(),this.mapGesture=null,this.mapLastTap.t=0,this.clearNote())}refresh(){this.visible&&(this.refreshHeader(),this.render())}dispose(){this.close(),this.root.removeEventListener("click",this.onClick),window.removeEventListener("keydown",this.onKey,!0),window.removeEventListener("resize",this.onResize),this.noteTimer&&window.clearTimeout(this.noteTimer),this.root.remove()}refreshHeader(){const t=this.opts.getFrame();this.frame=t;const e=new Date,n=e.toLocaleDateString("en-US",{weekday:"long"}).toUpperCase(),s=`${Ks(e.getHours())}:${Ks(e.getMinutes())}`;this.timeEl.textContent=`${n} ${s}`,this.metaEl.textContent=t.mode==="solo"?"FREE ROAM · SOLO":`${t.mode==="host"?"HOSTING":"JOINED"} · ${t.code||"ROOM"}`;const r=t.players.find(o=>o.me);this.avatarEl.style.setProperty("--pcolor",yh(r?.color??3046763))}rowsFor(t,e){switch(t){case"map":return[];case"brief":return[{id:"free",label:"Free Roam",value:e.zone},{id:"controls",label:"Controls"},{id:"host",label:"Hosting & Joining"}];case"stats":return[{id:"general",label:"General"},{id:"exploration",label:"Exploration"},{id:"session",label:"Session"}];case"settings":return[{id:"quality",label:"Graphics Quality",value:ua[e.quality]},{id:"sensitivity",label:"Camera Sensitivity",value:`${e.sensitivity.toFixed(1)}×`}];case"game":return[{id:"resume",label:"Resume Game"},{id:"respawn",label:"Respawn at Tahrir Plaza"},{id:"camera",label:"Reset Camera"},{id:"exit",label:"Exit to Main Menu",danger:!0}];case"room":return e.mode==="solo"?[{id:"solo",label:"Solo Session"},{id:"players",label:"Players",value:"1"},{id:"connection",label:"Connection",value:"Local"}]:[{id:"copy",label:"Copy Room Code",value:e.code},{id:"players",label:"Players",value:String(e.players.length)},{id:"connection",label:"Connection",value:e.mode==="host"?"Hosting":"Joined"}]}}rowIdAt(t,e){return this.rowsFor(t,this.frame??this.opts.getFrame())[e]?.id??""}render(){if(!this.visible)return;this.mapPointers.clear(),this.mapGesture=null;const t=this.opts.getFrame();this.frame=t,this.refreshHeader(),this.updateHints();for(const s of this.tabsEl.querySelectorAll(".ptab")){const r=s.dataset.tab===this.tab;s.classList.toggle("active",r),s.setAttribute("aria-selected",r?"true":"false")}this.rows=this.rowsFor(this.tab,t);const e=this.rows.length>0,n=Math.max(0,Math.min(this.selected[this.tab],this.rows.length-1));this.selected[this.tab]=n,this.bodyEl.classList.toggle("no-list",!e),this.bodyEl.dataset.tab=this.tab,this.listEl.hidden=!e,this.listEl.textContent="",this.rows.forEach((s,r)=>{const o=Bt("button",`prow${r===n?" selected":""}${s.danger?" danger":""}`);o.type="button",o.setAttribute("role","option"),o.setAttribute("aria-selected",r===n?"true":"false"),o.dataset.row=s.id,o.style.setProperty("--i",String(r)),jt(o,Bt("span","prow-label",s.label)),s.value&&jt(o,Bt("span","prow-val",s.value)),this.listEl.appendChild(o)}),this.detailEl.textContent="",this.detailEl.appendChild(this.detailFor(this.tab,this.rows[n]?.id??"",t)),this.tab==="map"&&(cancelAnimationFrame(this.mapRaf),this.mapRaf=requestAnimationFrame(()=>this.drawMap()))}updateHints(){this.hintsEl&&(this.opts.isTouch?this.hintsEl.innerHTML=this.tab==="map"?"<span>Drag the map to pan · pinch or double-tap to zoom · buttons on the right</span>":"<span>Tap a tab or row to choose · drag inside the panel to scroll</span>":this.hintsEl.innerHTML=this.tab==="map"?"<span><kbd>Drag</kbd> Pan</span><span><kbd>Wheel</kbd> / <kbd>+</kbd><kbd>−</kbd> Zoom</span><span><kbd>Arrows</kbd> Pan</span><span><kbd>C</kbd> Centre on me</span><span><kbd>R</kbd> Whole city</span><span><kbd>Q</kbd><kbd>E</kbd> Tabs</span><span><kbd>Esc</kbd> Back</span>":"<span><kbd>↑</kbd><kbd>↓</kbd> Select</span><span><kbd>←</kbd><kbd>→</kbd> Tabs / Adjust</span><span><kbd>Enter</kbd> Choose</span><span><kbd>Esc</kbd> Back</span>")}requestMapDraw(){cancelAnimationFrame(this.mapRaf),this.mapRaf=requestAnimationFrame(()=>this.drawMap())}drawMap(){if(!this.visible||this.tab!=="map")return;const t=this.detailEl.querySelector("canvas.pause-map"),e=this.frame??this.opts.getFrame();if(!t)return;const n=Qv(t,this.opts.map,{x:e.x,z:e.z,yaw:e.yaw,peers:e.peers,camera:{...this.mapCam}});n&&(this.updateZoomBadge(n.zoom),n.pending&&this.requestMapDraw())}mapCanvas(){return!this.visible||this.tab!=="map"?null:this.detailEl.querySelector("canvas.pause-map")}mapMetrics(t){const e=t.clientWidth,n=t.clientHeight,s=Dc(e,n,this.opts.map.half);return{cssW:e,cssH:n,base:s,scale:s*this.mapCam.zoom}}updateZoomBadge(t=this.mapCam.zoom){const e=this.detailEl.querySelector(".pmap-zoom");e&&(e.textContent=`${t<10?t.toFixed(1):Math.round(t)}×`)}applyMapCam(t,e){const n=e??this.mapCanvas();if(!n){this.mapCam={zoom:Math.max(eo,Math.min(no,t.zoom)),cx:t.cx,cz:t.cz};return}this.mapCam=lc(t,n.clientWidth,n.clientHeight,this.opts.map.half),this.updateZoomBadge(),this.requestMapDraw()}zoomBy(t,e,n,s){const r=s??this.mapCanvas();if(!r)return;const{cssW:o,cssH:a,base:c}=this.mapMetrics(r),l=r.getBoundingClientRect(),h=e===void 0?o/2:e-l.left,d=n===void 0?a/2:n-l.top,u=c*this.mapCam.zoom,f=Math.max(eo,Math.min(no,this.mapCam.zoom*t));if(Math.abs(f-this.mapCam.zoom)<1e-5)return;const g=c*f,_=this.mapCam.cx+(h-o/2)/u,m=this.mapCam.cz+(d-a/2)/u;this.applyMapCam({zoom:f,cx:_-(h-o/2)/g,cz:m-(d-a/2)/g},r)}panViewPixels(t,e){const n=this.mapCanvas();if(!n)return;const{scale:s}=this.mapMetrics(n);this.applyMapCam({cx:this.mapCam.cx+t/s,cz:this.mapCam.cz+e/s,zoom:this.mapCam.zoom},n)}centerOnPlayer(){const t=this.frame??this.opts.getFrame();this.applyMapCam({cx:t.x,cz:t.z,zoom:Math.max(this.mapCam.zoom,6)})}resetMapView(){this.applyMapCam({cx:0,cz:0,zoom:1})}mapAction(t){t==="in"?this.zoomBy(1.4):t==="out"?this.zoomBy(1/1.4):t==="me"?this.centerOnPlayer():t==="reset"&&this.resetMapView()}bindMapCanvas(t){t.addEventListener("pointerdown",this.onMapPointerDown),t.addEventListener("pointermove",this.onMapPointerMove),t.addEventListener("pointerup",this.onMapPointerUp),t.addEventListener("pointercancel",this.onMapPointerUp),t.addEventListener("lostpointercapture",this.onMapPointerUp),t.addEventListener("wheel",this.onMapWheel,{passive:!1}),t.addEventListener("dblclick",this.onMapDblClick)}beginMapPan(t,e,n,s,r,o){const a=t.getBoundingClientRect(),{cssW:c,cssH:l,scale:h}=this.mapMetrics(t),d=e-a.left,u=n-a.top;this.mapGesture={mode:"pan",moved:s,downT:o,pointerType:r,startMidX:d,startMidY:u,startCx:this.mapCam.cx,startCz:this.mapCam.cz,startScale:h,startZoom:this.mapCam.zoom,startDist:0,anchorX:this.mapCam.cx+(d-c/2)/h,anchorZ:this.mapCam.cz+(u-l/2)/h}}async capturePointer(t,e){try{t.setPointerCapture(e)}catch{}}onMapPointerDown=t=>{const e=t.currentTarget;if(!(t.pointerType==="mouse"&&t.button!==0)){if(t.preventDefault(),this.capturePointer(e,t.pointerId),this.mapPointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),e.classList.add("dragging"),this.mapPointers.size===1)this.beginMapPan(e,t.clientX,t.clientY,!1,t.pointerType,performance.now());else if(this.mapPointers.size===2){const n=[...this.mapPointers.values()],s=e.getBoundingClientRect(),{cssW:r,cssH:o,scale:a}=this.mapMetrics(e),c=(n[0].x+n[1].x)/2-s.left,l=(n[0].y+n[1].y)/2-s.top,h=Math.max(1,Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y));this.mapGesture={mode:"pinch",moved:!0,downT:0,pointerType:"touch",startMidX:c,startMidY:l,startCx:this.mapCam.cx,startCz:this.mapCam.cz,startScale:a,startZoom:this.mapCam.zoom,startDist:h,anchorX:this.mapCam.cx+(c-r/2)/a,anchorZ:this.mapCam.cz+(l-o/2)/a}}}};onMapPointerMove=t=>{const e=this.mapPointers.get(t.pointerId);if(!e)return;const n=t.currentTarget;t.preventDefault(),e.x=t.clientX,e.y=t.clientY;const s=this.mapGesture;if(!s)return;const r=n.getBoundingClientRect(),{cssW:o,cssH:a,base:c}=this.mapMetrics(n);if(s.mode==="pan"&&this.mapPointers.size===1){const l=t.clientX-r.left-s.startMidX,h=t.clientY-r.top-s.startMidY;Math.hypot(l,h)>4&&(s.moved=!0),this.applyMapCam({zoom:s.startZoom,cx:s.startCx-l/s.startScale,cz:s.startCz-h/s.startScale},n)}else if(s.mode==="pinch"&&this.mapPointers.size>=2){const l=[...this.mapPointers.values()].slice(0,2),h=(l[0].x+l[1].x)/2-r.left,d=(l[0].y+l[1].y)/2-r.top,u=Math.max(1,Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y)),f=Math.max(eo,Math.min(no,s.startZoom*(u/s.startDist))),g=c*f;this.applyMapCam({zoom:f,cx:s.anchorX-(h-o/2)/g,cz:s.anchorZ-(d-a/2)/g},n)}};onMapPointerUp=t=>{if(!this.mapPointers.has(t.pointerId))return;const e=t.currentTarget;this.mapPointers.delete(t.pointerId);try{e.releasePointerCapture(t.pointerId)}catch{}const n=this.mapGesture;if(this.mapPointers.size===0){if(e.classList.remove("dragging"),n&&t.type==="pointerup"&&n.pointerType==="touch"&&!n.moved&&performance.now()-n.downT<320){const s=performance.now();s-this.mapLastTap.t<360&&Math.hypot(t.clientX-this.mapLastTap.x,t.clientY-this.mapLastTap.y)<36?(this.mapLastTap.t=0,this.zoomBy(1.9,t.clientX,t.clientY,e)):this.mapLastTap={t:s,x:t.clientX,y:t.clientY}}this.mapGesture=null}else if(this.mapPointers.size===1){const s=[...this.mapPointers.values()][0];this.beginMapPan(e,s.x,s.y,!0,"touch",0)}};onMapWheel=t=>{const e=t.currentTarget;t.preventDefault();const n=t.deltaMode===1?t.deltaY*18:t.deltaY,s=Math.exp(-n*(t.ctrlKey?.008:.0014));this.zoomBy(s,t.clientX,t.clientY,e)};onMapDblClick=t=>{t.preventDefault();const e=t.currentTarget;this.zoomBy(t.shiftKey?1/1.9:1.9,t.clientX,t.clientY,e)};detailHead(t,e){const n=Bt("div","pdetail-head");return e&&n.appendChild(Bt("span","pdetail-kicker",e)),n.appendChild(Bt("h2","pdetail-title",t)),n}detailRow(t,e,n=!1){const s=Bt("div","drow");return s.appendChild(Bt("span","dlabel",t)),s.appendChild(Bt("span",`dval${n?" accent":""}`,e)),s}detailText(t){return Bt("p","dtext",t)}detailList(t,e=!1){const n=Bt("div","dlist");return t.forEach(([s,r],o)=>{n.appendChild(this.detailRow(s,r,e&&o===t.length-1))}),n}detailFor(t,e,n){const s=Bt("div","pdetail");if(t==="map"){s.classList.add("pdetail-map");const r=Bt("div","pmap-wrap"),o=Bt("canvas","pause-map");o.setAttribute("aria-label","World map — drag to pan, scroll or pinch to zoom"),r.appendChild(o);const a=Bt("div","pmap-badges"),c=Bt("span","pmap-badge");jt(c,Bt("b","","Zone")," ",n.zone);const l=Bt("span","pmap-badge");jt(l,Bt("b","","Position")," ",`${n.x.toFixed(1)}, ${n.z.toFixed(1)}`);const h=Bt("span","pmap-badge pmap-zoom");h.textContent=`${this.mapCam.zoom<10?this.mapCam.zoom.toFixed(1):Math.round(this.mapCam.zoom)}×`,jt(a,c,l,h),r.appendChild(a);const d=Bt("div","pmap-ctrls"),u=(g,_,m)=>{const p=Bt("button","pmap-btn",_);return p.type="button",p.dataset.mapAction=g,p.setAttribute("aria-label",m),p.title=m,p};jt(d,u("in","+","Zoom in"),u("out","−","Zoom out"),u("me","⌖","Centre on me"),u("reset","⤢","Show whole city")),r.appendChild(d);const f=Bt("div","pmap-tip",this.opts.isTouch?"Drag to pan · pinch / double-tap to zoom":"Drag to pan · scroll or + / − to zoom");return r.appendChild(f),s.appendChild(r),this.bindMapCanvas(o),s}if(t==="brief")return e==="controls"?(jt(s,this.detailHead("Controls")),jt(s,this.detailList([["Move","W A S D / Arrows · left stick · joystick"],["Run","Hold Shift · RT · RUN"],["Jump / Mantle","Space · A · JUMP (hold near a ledge)"],["Camera","Click the view to lock mouse · move mouse · drag on touch · right stick"],["Zoom","Mouse wheel"],["Pause menu","Esc · Menu button · Start on gamepad"],["Settings","Graphics quality & camera sensitivity (in this menu)"]]),this.detailText("On touch devices the left stick moves, RUN and JUMP sit on the right, and dragging anywhere on the view looks around. Jump is also used to grab and climb ledges when held."))):e==="host"?(jt(s,this.detailHead("Hosting & Joining")),jt(s,this.detailText("Rooms are peer-to-peer: the host runs the simulation and broadcasts snapshots to everyone. There is no server and no bill — and no host migration."),this.detailList([["Mode",Di(n.mode)],...n.code?[["Room code",n.code]]:[],["Host",n.mode==="host"?"You":n.mode==="join"?"A friend (remote)":"—"],["Players",String(n.players.length)],["If the host leaves","The room ends for everyone"]]),this.detailText(n.mode==="solo"?"Host a room from the main menu to get a code you can share. Friends pick Join Game and enter that code.":"Share the room code so friends can join. Keep this tab open while paused — the room stays connected."))):(jt(s,this.detailHead("Free Roam")),jt(s,this.detailText("No timers, no fail states. Explore Baghdad — start at Tahrir Square, walk Rusafa’s old lanes, cross the Tigris bridges to Karkh and Kadhimiya, or head out to Karrada, Sadr City and the airport. Bring friends into a hosted room and make your own fun."),this.detailList([["Objective","Explore Baghdad"],["Session",Di(n.mode)],["Current zone",n.zone],["Players in city",String(n.players.length)]]),this.detailText("Tip: press Esc any time to return here. Pointer Lock keeps the mouse captured while you play; click the view if the cursor comes back."))),s;if(t==="stats"){const r=n.stats;return e==="exploration"?(jt(s,this.detailHead("Exploration")),jt(s,this.detailList([["Current zone",n.zone],["Position",`X ${n.x.toFixed(1)} · Z ${n.z.toFixed(1)}`],["Distance travelled",Mh(r.distance)],["Top speed",`${r.topKmh.toFixed(1)} km/h`]]))):e==="session"?(jt(s,this.detailHead("Session")),jt(s,this.detailList([["Mode",Di(n.mode)],["Players in city",String(n.players.length)],["Room code",n.code||"—"],["Graphics",ua[n.quality]],["Network",n.mode==="solo"?"Local":"P2P WebRTC (host-authoritative)"]]))):(jt(s,this.detailHead("General")),jt(s,this.detailList([["Time played",ty(r.time)],["Distance travelled",Mh(r.distance)],["Current speed",`${r.kmh.toFixed(0)} km/h`],["Top speed",`${r.topKmh.toFixed(1)} km/h`],["Players in city",String(n.players.length)]]))),s}if(t==="settings"){jt(s,this.detailHead("Settings"));const r=(o,a,c,l)=>{const h=Bt("div",`pset-row${e===o?" selected":""}`),d=Bt("div","pset-text");jt(d,Bt("div","pset-label",a),Bt("div","pset-sub",l));const u=Bt("div","pset-ctrl"),f=Bt("button","pset-btn","◀");f.type="button",f.dataset.adjust=`${o}:-1`,f.dataset.row=o,f.setAttribute("aria-label",`Decrease ${a}`);const g=Bt("button","pset-btn","▶");return g.type="button",g.dataset.adjust=`${o}:1`,g.dataset.row=o,g.setAttribute("aria-label",`Increase ${a}`),jt(u,f,Bt("span","pset-val",c),g),jt(h,d,u),h};return jt(s,r("quality","Graphics Quality",ua[n.quality],"High: sharp + real shadows · Balanced: good on most phones · Performance: light, saves battery"),r("sensitivity","Camera Sensitivity",`${n.sensitivity.toFixed(1)}×`,"Mouse look and right-stick speed · 0.5× – 2.0×"),this.detailText("Changes apply instantly and save on this device.")),s}if(t==="game"){const r={resume:{title:"Resume Game",desc:"Return to the streets. On desktop the mouse is captured again on your next click.",info:[["Session",Di(n.mode)],["Zone",n.zone]]},respawn:{title:"Respawn",desc:"Teleports you back to the orange spawn pad at Tahrir Plaza and resets your momentum and camera.",info:[["Destination","Tahrir Plaza (0, 6)"]]},camera:{title:"Reset Camera",desc:"Snaps the orbit camera behind your character at the default distance and pitch.",info:[["Returns to",`${n.zone}`]]},exit:{title:"Exit to Main Menu",desc:n.mode==="host"?"Leaves this session and returns to the main menu. As host, the room closes for everyone in it.":n.mode==="join"?"Leaves the room and returns to the main menu.":"Ends this solo session and returns to the main menu.",info:[["Ends session",Di(n.mode)]]}},o=r[e]??r.resume;return jt(s,this.detailHead(o.title),this.detailText(o.desc),this.detailList(o.info)),jt(s,Bt("p","dafter",this.opts.isTouch?"Tap the selected row again to choose.":"Press Enter / A to choose.")),s}return n.mode==="solo"?(jt(s,this.detailHead(e==="players"?"Players":e==="connection"?"Connection":"Solo Session")),e==="players"?s.appendChild(this.playerList(n)):e==="connection"?jt(s,this.detailList([["Network","Local (no room)"],["Mode","Solo Patrol"]])):jt(s,this.detailText("You are exploring Baghdad alone. Host a room from the main menu to get a code you can share with friends.")),s):(e==="copy"?(jt(s,this.detailHead("Room Code")),jt(s,Bt("div","dcode",n.code||"————")),jt(s,this.detailText("Share this code with friends — they pick Join Game in the main menu and enter it. You stay in-game as the host."),Bt("p","dafter",this.opts.isTouch?"Tap the selected row again to copy.":"Press Enter / A to copy."))):e==="players"?(jt(s,this.detailHead("Players")),s.appendChild(this.playerList(n))):e==="connection"?(jt(s,this.detailHead("Connection")),jt(s,this.detailList([["Mode",Di(n.mode)],["Host",n.mode==="host"?"You":"A friend (remote)"],["Room code",n.code||"—"],["Network","P2P WebRTC (host-authoritative)"]]),this.detailText("The room stays connected while this menu is open. If the host leaves, the room ends for everyone."))):jt(s,this.detailHead("Room"),this.detailList([["Players",String(n.players.length)],["Mode",Di(n.mode)]])),s)}playerList(t){const e=Bt("div","dplayers");for(const n of t.players){const s=Bt("div","dplayer"),r=Bt("span","dplayer-dot");r.style.background=yh(n.color),jt(s,r,Bt("span","dplayer-name",n.name)),n.me&&s.appendChild(Bt("span","dplayer-tag","You")),e.appendChild(s)}return e}onClick=t=>{if(!this.visible)return;const e=t.target;if(!e)return;const n=e.closest(".ptab[data-tab]");if(n?.dataset.tab){this.setTab(n.dataset.tab);return}const s=e.closest("[data-tab-arrow]");if(s){this.switchTab(Number(s.dataset.tabArrow)>=0?1:-1);return}const r=e.closest("[data-map-action]");if(r?.dataset.mapAction){this.mapAction(r.dataset.mapAction);return}const o=e.closest("[data-adjust]");if(o){const[l,h]=(o.dataset.adjust??"").split(":");this.selected.settings=l==="quality"?0:1,this.adjustSetting(l,Number(h));return}if(e.closest('[data-action="resume"]')){this.opts.onResume();return}const c=e.closest("[data-row]");if(c?.dataset.row){const l=c.dataset.row,h=this.rows.findIndex(d=>d.id===l);if(h<0)return;this.selected[this.tab]!==h?(this.selected[this.tab]=h,this.render()):this.activateSelected()}};onKey=t=>{if(!this.visible)return;let e=!0;const n=this.tab==="map";switch(t.code){case"ArrowUp":n?this.panViewPixels(0,-90):this.moveRow(-1);break;case"ArrowDown":n?this.panViewPixels(0,90):this.moveRow(1);break;case"ArrowLeft":n?this.panViewPixels(-90,0):this.navHorizontal(-1);break;case"ArrowRight":n?this.panViewPixels(90,0):this.navHorizontal(1);break;case"Equal":case"NumpadAdd":n&&!t.ctrlKey&&!t.metaKey?this.zoomBy(1.3):e=!1;break;case"Minus":case"NumpadSubtract":n&&!t.ctrlKey&&!t.metaKey?this.zoomBy(1/1.3):e=!1;break;case"KeyC":n?this.centerOnPlayer():e=!1;break;case"KeyR":case"Home":n?this.resetMapView():e=!1;break;case"KeyQ":this.switchTab(-1);break;case"KeyE":this.switchTab(1);break;case"Tab":this.switchTab(t.shiftKey?-1:1);break;case"Enter":case"NumpadEnter":case"Space":this.activateSelected();break;default:e=!1}e&&(t.preventDefault(),t.stopPropagation())};onResize=()=>{if(!this.visible||this.tab!=="map")return;const t=this.mapCanvas();t&&(this.mapCam=lc(this.mapCam,t.clientWidth,t.clientHeight,this.opts.map.half)),this.requestMapDraw()};setTab(t){this.tab!==t&&(this.tab=t,this.render())}switchTab(t){const n=(Vs.findIndex(s=>s.id===this.tab)+t+Vs.length)%Vs.length;this.tab=Vs[n].id,this.render()}moveRow(t){if(!this.rows.length)return;const e=this.selected[this.tab];this.selected[this.tab]=(e+t+this.rows.length)%this.rows.length,this.render()}navHorizontal(t){if(this.tab==="settings"){const e=this.rowIdAt("settings",this.selected.settings);this.adjustSetting(e,t)}else this.switchTab(t)}adjustSetting(t,e){const n=this.frame??this.opts.getFrame();if(t==="quality"){const s=ha.indexOf(n.quality),r=Math.max(0,Math.min(ha.length-1,s+e));r!==s&&this.opts.onQuality(ha[r])}else if(t==="sensitivity"){const s=Math.round((n.sensitivity+e*.1)*10)/10,r=Math.max(.5,Math.min(2,s));Math.abs(r-n.sensitivity)>1e-6&&this.opts.onSensitivity(r)}this.render()}activateSelected(){const t=this.frame??this.opts.getFrame(),e=this.rowIdAt(this.tab,this.selected[this.tab]);this.tab==="map"?this.centerOnPlayer():this.tab==="game"?e==="resume"?this.opts.onResume():e==="respawn"?(this.opts.onRespawn(),this.opts.onResume()):e==="camera"?(this.opts.onResetCamera(),this.opts.onResume()):e==="exit"&&this.opts.onExit():this.tab==="settings"?this.adjustSetting(e,1):this.tab==="room"&&e==="copy"&&t.code&&wv(t.code,()=>this.showNote("Room code copied"))}showNote(t){this.noteEl.textContent=t,this.noteEl.classList.add("show"),this.noteTimer&&window.clearTimeout(this.noteTimer),this.noteTimer=window.setTimeout(()=>this.clearNote(),1800)}clearNote(){this.noteTimer&&(window.clearTimeout(this.noteTimer),this.noteTimer=0),this.noteEl.classList.remove("show")}startPad(){if(this.padPrev=[],this.padRaf)return;let t=!1,e=performance.now();const n=()=>{if(!this.visible){this.padRaf=0;return}this.padRaf=requestAnimationFrame(n);const s=performance.now(),r=Math.min(.05,Math.max(0,(s-e)/1e3));e=s;const o=navigator.getGamepads?.();if(!o)return;let a=null;for(const d of o)if(d){a=d;break}if(!a){this.padPrev=[],t=!1;return}const c=a.buttons,l=[];for(let d=0;d<Math.max(c.length,16);d++)l.push(!!c[d]?.pressed);if(!t){this.padPrev=l,t=!0;return}const h=d=>!!c[d]?.pressed&&!this.padPrev[d];if(h(9)||h(8))this.opts.onResume();else if(this.tab==="map"){const d=(h(15)?1:0)-(h(14)?1:0),u=(h(13)?1:0)-(h(12)?1:0),f=d||(c[15]?.pressed?1:0)-(c[14]?.pressed?1:0),g=u||(c[13]?.pressed?1:0)-(c[12]?.pressed?1:0),_=Math.abs(a.axes[0]??0)>.22?a.axes[0]:0,m=Math.abs(a.axes[1]??0)>.22?a.axes[1]:0,p=f||_,x=g||m;(p||x)&&this.panViewPixels(p*560*r,x*560*r);const y=Math.abs(a.axes[2]??0)>.15?a.axes[2]:0;y&&this.zoomBy(Math.exp(y*1.9*r));const v=Math.abs(a.axes[3]??0)>.22?a.axes[3]:0;v&&this.panViewPixels(0,v*420*r),h(0)&&this.centerOnPlayer(),h(3)&&this.resetMapView(),h(1)&&this.opts.onResume(),h(4)&&this.switchTab(-1),h(5)&&this.switchTab(1)}else h(12)&&this.moveRow(-1),h(13)&&this.moveRow(1),h(14)&&this.navHorizontal(-1),h(15)&&this.navHorizontal(1),h(0)&&this.activateSelected(),h(1)&&this.opts.onResume(),h(4)&&this.switchTab(-1),h(5)&&this.switchTab(1);this.padPrev=l};this.padRaf=requestAnimationFrame(n)}stopPad(){this.padRaf&&(cancelAnimationFrame(this.padRaf),this.padRaf=0),this.padPrev=[]}}function iy(i,t,e){let n=t.quality,s=t.sensitivity;const r=N=>N==="high"?2:N==="balanced"?1.75:1,o=new R_({antialias:!0,powerPreference:"high-performance"});o.setPixelRatio(Math.min(window.devicePixelRatio,r(n))),o.setSize(i.clientWidth,i.clientHeight),o.shadowMap.enabled=n!=="performance",o.shadowMap.type=Sh,o.outputColorSpace=mn,o.toneMapping=Th,o.toneMappingExposure=1.05,i.appendChild(o.domElement);const a=new Df,c=new bn(60,i.clientWidth/i.clientHeight,.1,2400),l=Sx(a,{shadows:n!=="performance",quality:n}),{colliders:h,map:d}=l,u=l.ground,f=t.mode==="host",g=t.mode==="join",_=ny(),m=t.mode==="solo"?"":f?sv():t.code??"",p=new Av(i,{mode:t.mode,isTouch:_,map:d,onPause:()=>w()});t.mode==="solo"?p.banner("Solo Patrol","Baghdad — free roam"):f?p.banner("Hosting a Room",[{text:m,accent:"amber"}," — share this code with friends"]):p.banner("Joining a Room",[{text:m,accent:"amber"}," — looking for the host…"]),p.subtitle(_?[{text:"Left stick",accent:"amber"}," move · ",{text:"RUN",accent:"amber"}," sprint · ",{text:"JUMP",accent:"amber"}," hop · drag to look around"]:[{text:"WASD",accent:"amber"}," move · ",{text:"Shift",accent:"amber"}," run · ",{text:"Space",accent:"amber"}," jump · ",{text:"Click",accent:"amber"}," to lock the mouse · ",{text:"Esc",accent:"amber"}," pause"],6500);const x=new Zl(t.playerName,3046763,h,u);x.spawn(d.spawn.x,d.spawn.z,d.spawn.yaw),a.add(x.group);const y=new Map;let v=0;const R=()=>{v++;const N=v*2.4;return{x:d.spawn.x+Math.sin(N)*2.2,z:d.spawn.z+Math.cos(N)*2.2}},E=(N,at)=>{const et=new Zl(at||"Player",ca(N),h,u),ut=R();return et.spawn(ut.x,ut.z,d.spawn.yaw),a.add(et.group),y.set(N,{char:et,name:at||"Player",input:{moveX:0,moveZ:0,camYaw:d.spawn.yaw,camPitch:ue.camera.pitch,run:!1,jump:!1,jumpHeld:!1}}),M(),y.get(N)},T=N=>{const at=y.get(N);at&&(at.char.dispose(a),y.delete(N),M())};let A=null;const M=()=>{p.setPlayerCount(1+y.size),A?.refresh()};M();const b=new L_(h,u),P=new w_(o.domElement,s),I=_?new P_(i,P):null;let H=0,F=0,Y=0,U=0,G=x.position.x,V=x.position.z,Z=!0,J=!1,nt=0;const lt=()=>{x.spawn(d.spawn.x,d.spawn.z,d.spawn.yaw),b.reset(),Z=!0,G=x.position.x,V=x.position.z},ft=()=>{b.reset(),Z=!0},_t=N=>{if(N===n)return;n=N,l.setQuality(N);try{localStorage.setItem("gtb-quality",N)}catch{}o.setPixelRatio(Math.min(window.devicePixelRatio||1,r(N))),o.setSize(i.clientWidth,i.clientHeight);const at=N!=="performance";o.shadowMap.enabled=at,o.shadowMap.needsUpdate=!0,a.traverse(et=>{if(et instanceof jh&&(et.castShadow=at),et instanceof le){const ut=Array.isArray(et.material)?et.material:[et.material];for(const Rt of ut)Rt.needsUpdate=!0}}),J&&o.render(a,c)},xt=N=>{if(!(Math.abs(N-s)<1e-6)){s=N,P.sensitivity=N;try{localStorage.setItem("gtb-sens",String(N))}catch{}}},k=()=>{const N=[...y.entries()].map(([at,et])=>({name:et.name,x:et.char.position.x,z:et.char.position.z,color:ca(at)}));return{x:x.position.x,z:x.position.z,yaw:x.yaw,zone:Ku(x.position.x,x.position.z),peers:N,players:[{name:t.playerName,me:!0,color:3046763},...N.map(at=>({name:at.name,me:!1,color:at.color}))],mode:t.mode,code:m,quality:n,sensitivity:s,stats:{time:H,distance:F,topKmh:Y,kmh:U}}};function w(){J||dt||(J=!0,nt=performance.now(),A?.open(),A?.refresh(),i.classList.add("is-paused"),p.setPaused(!0),I?.setEnabled(!1),P.setEnabled(!1),P.exitLock())}function W(){J&&(J=!1,A?.close(),i.classList.remove("is-paused"),p.setPaused(!1),I?.setEnabled(!0),P.setEnabled(!0),_||P.requestLock())}A=new ey(i,{playerName:t.playerName,isTouch:_,map:d,getFrame:k,onResume:W,onExit:()=>e.onExit(),onRespawn:()=>{lt()},onResetCamera:()=>{ft()},onQuality:_t,onSensitivity:xt});let K=null,Q=null,st=0,Mt=!1,D=!0;t.mode!=="solo"&&(K=new rv(t.mode,m,t.playerName,{onHostCode:()=>p.subtitle([{text:"Room is live",accent:"green"}," — pause menu → Room to copy the code"]),onStatus:N=>p.subtitle(N,4e3),onConnected:()=>p.subtitle([{text:"Connected",accent:"green"}," — entering the city…"]),onWelcome:N=>{Q=N,y.has(N)&&T(N),p.subtitle([{text:"Connected",accent:"green"}," — say hi by moving around"])},onError:N=>e.onError(N),onPeerJoined:(N,at)=>{const et=y.get(N);if(et){at&&at!==et.name&&(et.name=at,et.char.name=at);return}E(N,at||"Player"),p.banner("Player Joined",[{text:at||"A player",accent:"blue"}," dropped into Baghdad"])},onRemoteInput:(N,at)=>{const et=y.get(N);et&&(et.input=at)},onPeerLeft:N=>{const at=y.get(N);T(N),at&&p.banner("Player Left",[{text:at.name,accent:"amber"}," left the city"])},onSnapshot:N=>{const at=new Set;for(const et of N.players){if(et.id===Q)continue;at.add(et.id);let ut=y.get(et.id);ut||(ut=E(et.id,et.name),D||p.banner("Player Joined",[{text:et.name||"Player",accent:"blue"}," dropped into Baghdad"])),ut.char.name=et.name,ut.char.setNetworkPose(et)}for(const et of[...y.keys()]){if(at.has(et)||et===Q)continue;const ut=y.get(et);T(et),!D&&ut&&p.banner("Player Left",[{text:ut.name,accent:"amber"}," left the city"])}D=!1}}));let vt=0,dt=!1,ct=0,it=0;const It=new Wf,gt=new B,Gt=[],re=()=>{const N=i.clientWidth,at=i.clientHeight;c.aspect=N/at,c.updateProjectionMatrix(),o.setSize(N,at),J&&o.render(a,c)};window.addEventListener("resize",re);const oe=N=>N.preventDefault();for(const N of["gesturestart","gesturechange","gestureend"])window.addEventListener(N,oe,{passive:!1});const L=N=>N.preventDefault();i.addEventListener("contextmenu",L);const S=N=>{if(N.code==="Escape")if(N.preventDefault(),J){if(performance.now()-nt<300)return;W()}else w()};window.addEventListener("keydown",S);const $=P.onLockChange(N=>{!N&&!J&&!dt&&w()}),tt=()=>{document.hidden&&w()};document.addEventListener("visibilitychange",tt);function rt(){if(dt)return;vt=requestAnimationFrame(rt);const N=Math.min(It.getDelta(),.05);if(J)return;if(P.poll(N,(ut,Rt)=>b.applyDrag(ut,Rt)),P.consumePause()){w();return}P.cameraZoom&&(b.applyZoom(P.cameraZoom),P.cameraZoom=0);const at=P.consumeJump();if(at&&(Mt=!0),x.setCameraLook(b.yaw,b.pitch),b.moveToWorld(P.state.moveX,P.state.moveZ,gt),x.step(N,gt,P.state.run,at,P.state.jumpHeld),H+=N,U=Math.hypot(x.velocity.x,x.velocity.z)*3.6,U>Y&&(Y=U),F+=Math.hypot(x.position.x-G,x.position.z-V),G=x.position.x,V=x.position.z,f){for(const ut of y.values())eu(ut.input.moveX,ut.input.moveZ,ut.input.camYaw,gt),ut.char.setCameraLook(ut.input.camYaw,ut.input.camPitch),ut.char.step(N,gt,ut.input.run,ut.input.jump,ut.input.jumpHeld),ut.input.jump=!1;ct+=N,ct>=1/ue.network.snapshotRate&&(ct=0,K?.broadcast({t:"snap",tick:Date.now(),players:[{id:"host",name:t.playerName,...x.pose()},...[...y.entries()].map(([ut,Rt])=>({id:ut,name:Rt.char.name,...Rt.char.pose()}))]}))}else if(g&&K){for(const ut of y.values())ut.char.updateRemote(N);it+=N,it>=1/ue.network.inputRate&&(it=0,K.sendInput({seq:st++,moveX:P.state.moveX,moveZ:P.state.moveZ,camYaw:b.yaw,camPitch:b.pitch,run:P.state.run,jump:Mt,jumpHeld:P.state.jumpHeld}),Mt=!1)}const et=[];for(const ut of y.values())et.push({x:ut.char.position.x,z:ut.char.position.z});l.update(x.position.x,x.position.z,et),b.update(c,x.position,N,Z),Z=!1,Gt.length=0;for(const[ut,Rt]of y)Gt.push({x:Rt.char.position.x,z:Rt.char.position.z,color:ca(ut)});p.update(N,{x:x.position.x,z:x.position.z,yaw:x.yaw,camYaw:b.yaw,kmh:U,peers:Gt}),o.render(a,c)}return rt(),{dispose(){if(!dt){dt=!0,cancelAnimationFrame(vt),window.removeEventListener("resize",re),window.removeEventListener("keydown",S),document.removeEventListener("visibilitychange",tt),$(),i.classList.remove("is-paused");for(const N of["gesturestart","gesturechange","gestureend"])window.removeEventListener(N,oe);i.removeEventListener("contextmenu",L),A?.dispose(),A=null,P.dispose(),I?.dispose(),p.dispose(),K?.destroy(),x.dispose(a),y.forEach(N=>N.char.dispose(a)),a.traverse(N=>{N instanceof le&&(N.geometry.dispose(),N.material.dispose())}),o.dispose(),o.domElement.remove()}}}}function ny(){return window.matchMedia?.("(pointer: coarse)").matches||"ontouchstart"in window}export{iy as createGame};
