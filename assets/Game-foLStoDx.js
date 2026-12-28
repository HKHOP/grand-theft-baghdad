function Lu(i,t){for(var e=0;e<t.length;e++){const n=t[e];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}const Ya="180",Du=0,_c=1,Iu=2,th=1,eh=2,zn=3,ci=0,je=1,Cn=2,ri=0,ss=1,xc=2,vc=3,yc=4,Uu=5,bi=100,Nu=101,ku=102,Fu=103,Ou=104,zu=200,Bu=201,Hu=202,Gu=203,jo=204,Zo=205,Vu=206,Wu=207,Xu=208,$u=209,Yu=210,qu=211,ju=212,Zu=213,Ku=214,Ko=0,Jo=1,Qo=2,cs=3,ta=4,ea=5,na=6,ia=7,nh=0,Ju=1,Qu=2,oi=0,td=1,ed=2,nd=3,ih=4,id=5,sd=6,rd=7,sh=300,ls=301,hs=302,sa=303,ra=304,Kr=306,oa=1e3,Ti=1001,aa=1002,hn=1003,od=1004,ir=1005,Rn=1006,no=1007,Ci=1008,Pn=1009,rh=1010,oh=1011,Gs=1012,qa=1013,Ai=1014,An=1015,js=1016,ja=1017,Za=1018,Vs=1020,ah=35902,ch=35899,lh=1021,hh=1022,yn=1023,Ws=1026,Xs=1027,Ka=1028,Ja=1029,uh=1030,Qa=1031,tc=1033,Lr=33776,Dr=33777,Ir=33778,Ur=33779,ca=35840,la=35841,ha=35842,ua=35843,da=36196,fa=37492,pa=37496,ma=37808,ga=37809,_a=37810,xa=37811,va=37812,ya=37813,Ma=37814,Sa=37815,ba=37816,Ea=37817,Ta=37818,Ca=37819,Ra=37820,Aa=37821,wa=36492,Pa=36494,La=36495,Da=36283,Ia=36284,Ua=36285,Na=36286,ad=3200,cd=3201,dh=0,ld=1,ni="",ln="srgb",us="srgb-linear",Xr="linear",pe="srgb",Fi=7680,Mc=519,hd=512,ud=513,dd=514,fh=515,fd=516,pd=517,md=518,gd=519,Sc=35044,bc="300 es",wn=2e3,$r=2001;class fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ec=1234567;const Os=Math.PI/180,$s=180/Math.PI;function ps(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function ec(i,t){return(i%t+t)%t}function _d(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function xd(i,t,e){return i!==t?(e-i)/(t-i):0}function zs(i,t,e){return(1-e)*i+e*t}function vd(i,t,e,n){return zs(i,t,1-Math.exp(-e*n))}function yd(i,t=1){return t-Math.abs(ec(i,t*2)-t)}function Md(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Sd(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function bd(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ed(i,t){return i+Math.random()*(t-i)}function Td(i){return i*(.5-Math.random())}function Cd(i){i!==void 0&&(Ec=i);let t=Ec+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Rd(i){return i*Os}function Ad(i){return i*$s}function wd(i){return(i&i-1)===0&&i!==0}function Pd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ld(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Dd(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),d=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*d,a*l);break;case"YZY":i.set(c*d,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*d,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ns(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ii={DEG2RAD:Os,RAD2DEG:$s,generateUUID:ps,clamp:ae,euclideanModulo:ec,mapLinear:_d,inverseLerp:xd,lerp:zs,damp:vd,pingpong:yd,smoothstep:Md,smootherstep:Sd,randInt:bd,randFloat:Ed,randFloatSpread:Td,seededRandom:Cd,degToRad:Rd,radToDeg:Ad,isPowerOfTwo:wd,ceilPowerOfTwo:Pd,floorPowerOfTwo:Ld,setQuaternionFromProperEuler:Dd,normalize:$e,denormalize:ns};class ue{constructor(t=0,e=0){ue.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Li{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],f=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-a;const p=c*d+l*f+h*g+u*_,x=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const A=Math.sqrt(E),T=Math.atan2(A,p*x);m=Math.sin(m*T)/A,a=Math.sin(a*T)/A}const v=a*x;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-a){const A=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=A,l*=A,h*=A,u*=A}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-a*f,t[e+2]=l*g+h*f+a*d-c*u,t[e+3]=h*g-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class W{constructor(t=0,e=0,n=0){W.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return io.copy(this).projectOnVector(t),this.sub(io)}reflect(t){return this.sub(io.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const io=new W,Tc=new Li;class ee{constructor(t,e,n,s,r,o,a,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],x=s[1],E=s[4],v=s[7],A=s[2],T=s[5],C=s[8];return r[0]=o*_+a*x+c*A,r[3]=o*m+a*E+c*T,r[6]=o*p+a*v+c*C,r[1]=l*_+h*x+u*A,r[4]=l*m+h*E+u*T,r[7]=l*p+h*v+u*C,r[2]=d*_+f*x+g*A,r[5]=d*m+f*E+g*T,r[8]=d*p+f*v+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-a*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(so.makeScale(t,e)),this}rotate(t){return this.premultiply(so.makeRotation(-t)),this}translate(t,e){return this.premultiply(so.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const so=new ee;function ph(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Id(){const i=Yr("canvas");return i.style.display="block",i}const Cc={};function Ys(i){i in Cc||(Cc[i]=!0,console.warn(i))}function Ud(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Rc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ac=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nd(){const i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=Vn(s.r),s.g=Vn(s.g),s.b=Vn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=rs(s.r),s.g=rs(s.g),s.b=rs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Xr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:t,whitePoint:n,transfer:Xr,toXYZ:Rc,fromXYZ:Ac,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Rc,fromXYZ:Ac,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}}),i}const de=Nd();function Vn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Oi;class kd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Oi===void 0&&(Oi=Yr("canvas")),Oi.width=t.width,Oi.height=t.height;const s=Oi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Oi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Yr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vn(e[n]/255)*255):e[n]=Vn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Fd=0;class nc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ro(s[o].image)):r.push(ro(s[o]))}else r=ro(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kd.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Od=0;const oo=new W;class Ze extends fs{constructor(t=Ze.DEFAULT_IMAGE,e=Ze.DEFAULT_MAPPING,n=Ti,s=Ti,r=Rn,o=Ci,a=yn,c=Pn,l=Ze.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ps(),this.name="",this.source=new nc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(oo).x}get height(){return this.source.getSize(oo).y}get depth(){return this.source.getSize(oo).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case oa:t.x=t.x-Math.floor(t.x);break;case Ti:t.x=t.x<0?0:1;break;case aa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case oa:t.y=t.y-Math.floor(t.y);break;case Ti:t.y=t.y<0?0:1;break;case aa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ze.DEFAULT_IMAGE=null;Ze.DEFAULT_MAPPING=sh;Ze.DEFAULT_ANISOTROPY=1;class be{constructor(t=0,e=0,n=0,s=1){be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(l+1)/2,v=(f+1)/2,A=(p+1)/2,T=(h+d)/4,C=(u+_)/4,I=(g+m)/4;return E>v&&E>A?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=C/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=I/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=C/r,s=I/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-_)/x,this.z=(d-h)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zd extends fs{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ze(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new nc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends zd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class mh extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Bd extends Ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Di{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,mn):mn.fromBufferAttribute(r,o),mn.applyMatrix4(t.matrixWorld),this.expandByPoint(mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sr.copy(n.boundingBox)),sr.applyMatrix4(t.matrixWorld),this.union(sr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,mn),mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Es),rr.subVectors(this.max,Es),zi.subVectors(t.a,Es),Bi.subVectors(t.b,Es),Hi.subVectors(t.c,Es),$n.subVectors(Bi,zi),Yn.subVectors(Hi,Bi),hi.subVectors(zi,Hi);let e=[0,-$n.z,$n.y,0,-Yn.z,Yn.y,0,-hi.z,hi.y,$n.z,0,-$n.x,Yn.z,0,-Yn.x,hi.z,0,-hi.x,-$n.y,$n.x,0,-Yn.y,Yn.x,0,-hi.y,hi.x,0];return!ao(e,zi,Bi,Hi,rr)||(e=[1,0,0,0,1,0,0,0,1],!ao(e,zi,Bi,Hi,rr))?!1:(or.crossVectors($n,Yn),e=[or.x,or.y,or.z],ao(e,zi,Bi,Hi,rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(In[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),In[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),In[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),In[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),In[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),In[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),In[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),In[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(In),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const In=[new W,new W,new W,new W,new W,new W,new W,new W],mn=new W,sr=new Di,zi=new W,Bi=new W,Hi=new W,$n=new W,Yn=new W,hi=new W,Es=new W,rr=new W,or=new W,ui=new W;function ao(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ui.fromArray(i,r);const a=s.x*Math.abs(ui.x)+s.y*Math.abs(ui.y)+s.z*Math.abs(ui.z),c=t.dot(ui),l=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Hd=new Di,Ts=new W,co=new W;class Zs{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);const e=Ts.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ts,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(co.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(co)),this.expandByPoint(Ts.copy(t.center).sub(co))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Un=new W,lo=new W,ar=new W,qn=new W,ho=new W,cr=new W,uo=new W;class Gd{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){lo.copy(t).add(e).multiplyScalar(.5),ar.copy(e).sub(t).normalize(),qn.copy(this.origin).sub(lo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(ar),a=qn.dot(this.direction),c=-qn.dot(ar),l=qn.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(lo).addScaledVector(ar,d),f}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),s=Un.dot(Un)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,s,r){ho.subVectors(e,t),cr.subVectors(n,t),uo.crossVectors(ho,cr);let o=this.direction.dot(uo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;qn.subVectors(this.origin,t);const c=a*this.direction.dot(cr.crossVectors(qn,cr));if(c<0)return null;const l=a*this.direction.dot(ho.cross(qn));if(l<0||c+l>o)return null;const h=-a*qn.dot(uo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xe{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m){xe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),o=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-a*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=_+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,f=o*u,g=a*h,_=a*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=o*c,f=o*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vd,t,Wd)}lookAt(t,e,n){const s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),jn.crossVectors(n,an),jn.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),jn.crossVectors(n,an)),jn.normalize(),lr.crossVectors(an,jn),s[0]=jn.x,s[4]=lr.x,s[8]=an.x,s[1]=jn.y,s[5]=lr.y,s[9]=an.y,s[2]=jn.z,s[6]=lr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],E=n[7],v=n[11],A=n[15],T=s[0],C=s[4],I=s[8],M=s[12],S=s[1],L=s[5],U=s[9],z=s[13],F=s[2],$=s[6],X=s[10],tt=s[14],k=s[3],G=s[7],et=s[11],K=s[15];return r[0]=o*T+a*S+c*F+l*k,r[4]=o*C+a*L+c*$+l*G,r[8]=o*I+a*U+c*X+l*et,r[12]=o*M+a*z+c*tt+l*K,r[1]=h*T+u*S+d*F+f*k,r[5]=h*C+u*L+d*$+f*G,r[9]=h*I+u*U+d*X+f*et,r[13]=h*M+u*z+d*tt+f*K,r[2]=g*T+_*S+m*F+p*k,r[6]=g*C+_*L+m*$+p*G,r[10]=g*I+_*U+m*X+p*et,r[14]=g*M+_*z+m*tt+p*K,r[3]=x*T+E*S+v*F+A*k,r[7]=x*C+E*L+v*$+A*G,r[11]=x*I+E*U+v*X+A*et,r[15]=x*M+E*z+v*tt+A*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+_*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=u*m*l-_*d*l+_*c*f-a*m*f-u*c*p+a*d*p,E=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,v=h*_*l-g*u*l+g*a*f-o*_*f-h*a*p+o*u*p,A=g*u*c-h*_*c-g*a*d+o*_*d+h*a*m-o*u*m,T=e*x+n*E+s*v+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=x*C,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*C,t[2]=(a*m*r-_*c*r+_*s*l-n*m*l-a*s*p+n*c*p)*C,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*C,t[4]=E*C,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*C,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*C,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*C,t[8]=v*C,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*C,t[10]=(o*_*r-g*a*r+g*n*l-e*_*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*C,t[12]=A*C,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*C,t[14]=(g*a*s-o*_*s-g*n*c+e*_*c+o*n*m-e*a*m)*C,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,_=o*h,m=o*u,p=a*u,x=c*l,E=c*h,v=c*u,A=n.x,T=n.y,C=n.z;return s[0]=(1-(_+p))*A,s[1]=(f+v)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+x)*T,s[7]=0,s[8]=(g+E)*C,s[9]=(m-x)*C,s[10]=(1-(d+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Gi.set(s[0],s[1],s[2]).length();const o=Gi.set(s[4],s[5],s[6]).length(),a=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],gn.copy(this);const l=1/r,h=1/o,u=1/a;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=h,gn.elements[5]*=h,gn.elements[6]*=h,gn.elements[8]*=u,gn.elements[9]*=u,gn.elements[10]*=u,e.setFromRotationMatrix(gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=wn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===wn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===$r)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=wn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s);let g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===wn)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===$r)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Gi=new W,gn=new xe,Vd=new W(0,0,0),Wd=new W(1,1,1),jn=new W,lr=new W,an=new W,wc=new xe,Pc=new Li;class Ln{constructor(t=0,e=0,n=0,s=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class gh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Xd=0;const Lc=new W,Vi=new Li,Nn=new xe,hr=new W,Cs=new W,$d=new W,Yd=new Li,Dc=new W(1,0,0),Ic=new W(0,1,0),Uc=new W(0,0,1),Nc={type:"added"},qd={type:"removed"},Wi={type:"childadded",child:null},fo={type:"childremoved",child:null};class Fe extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fe.DEFAULT_UP.clone();const t=new W,e=new Ln,n=new Li,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ee}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=Fe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(t,e){return Vi.setFromAxisAngle(t,e),this.quaternion.premultiply(Vi),this}rotateX(t){return this.rotateOnAxis(Dc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(Uc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Dc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(Uc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Cs,hr,this.up):Nn.lookAt(hr,Cs,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Vi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qd),fo.child=t,this.dispatchEvent(fo),fo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nc),Wi.child=t,this.dispatchEvent(Wi),Wi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,t,$d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,Yd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Fe.DEFAULT_UP=new W(0,1,0);Fe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new W,kn=new W,po=new W,Fn=new W,Xi=new W,$i=new W,kc=new W,mo=new W,go=new W,_o=new W,xo=new be,vo=new be,yo=new be;class vn{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),_n.subVectors(t,e),s.cross(_n);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){_n.subVectors(s,e),kn.subVectors(n,e),po.subVectors(t,e);const o=_n.dot(_n),a=_n.dot(kn),c=_n.dot(po),l=kn.dot(kn),h=kn.dot(po),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(o,Fn.y),c.addScaledVector(a,Fn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return xo.setScalar(0),vo.setScalar(0),yo.setScalar(0),xo.fromBufferAttribute(t,e),vo.fromBufferAttribute(t,n),yo.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xo,r.x),o.addScaledVector(vo,r.y),o.addScaledVector(yo,r.z),o}static isFrontFacing(t,e,n,s){return _n.subVectors(n,e),kn.subVectors(t,e),_n.cross(kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),_n.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return vn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return vn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Xi.subVectors(s,n),$i.subVectors(r,n),mo.subVectors(t,n);const c=Xi.dot(mo),l=$i.dot(mo);if(c<=0&&l<=0)return e.copy(n);go.subVectors(t,s);const h=Xi.dot(go),u=$i.dot(go);if(h>=0&&u<=h)return e.copy(s);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Xi,o);_o.subVectors(t,r);const f=Xi.dot(_o),g=$i.dot(_o);if(g>=0&&f<=g)return e.copy(r);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector($i,a);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return kc.subVectors(r,s),a=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(kc,a);const p=1/(m+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(Xi,o).addScaledVector($i,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const _h={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},ur={h:0,s:0,l:0};function Mo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=ec(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mo(o,r,t+1/3),this.g=Mo(o,r,t),this.b=Mo(o,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){const n=_h[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vn(t.r),this.g=Vn(t.g),this.b=Vn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return de.workingToColorSpace(Be.copy(this),t),Math.round(ae(Be.r*255,0,255))*65536+Math.round(ae(Be.g*255,0,255))*256+Math.round(ae(Be.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(Be.copy(this),e);const n=Be.r,s=Be.g,r=Be.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=ln){de.workingToColorSpace(Be.copy(this),t);const e=Be.r,n=Be.g,s=Be.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zn),this.setHSL(Zn.h+t,Zn.s+e,Zn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zn),t.getHSL(ur);const n=zs(Zn.h,ur.h,e),s=zs(Zn.s,ur.s,e),r=zs(Zn.l,ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Be=new Zt;Zt.NAMES=_h;let jd=0;class Ks extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=ss,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=Zo,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=cs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ss&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==jo&&(n.blendSrc=this.blendSrc),this.blendDst!==Zo&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Mc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class ic extends Ks{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new W,dr=new ue;let Zd=0;class rn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sc,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)dr.fromBufferAttribute(this,e),dr.applyMatrix3(t),this.setXY(e,dr.x,dr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),s=$e(s,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sc&&(t.usage=this.usage),t}}class xh extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class vh extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class We extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Kd=0;const un=new xe,So=new Fe,Yi=new W,cn=new Di,Rs=new Di,Ie=new W;class Mn extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?vh:xh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return So.lookAt(t),So.updateMatrix(),this.applyMatrix4(So.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){const n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Rs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors(cn.min,Rs.min),cn.expandByPoint(Ie),Ie.addVectors(cn.max,Rs.max),cn.expandByPoint(Ie)):(cn.expandByPoint(Rs.min),cn.expandByPoint(Rs.max))}cn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ie.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ie));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ie.fromBufferAttribute(a,l),c&&(Yi.fromBufferAttribute(t,l),Ie.add(Yi)),s=Math.max(s,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new W,c[I]=new W;const l=new W,h=new W,u=new W,d=new ue,f=new ue,g=new ue,_=new W,m=new W;function p(I,M,S){l.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),a[I].add(_),a[M].add(_),a[S].add(_),c[I].add(m),c[M].add(m),c[S].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,M=x.length;I<M;++I){const S=x[I],L=S.start,U=S.count;for(let z=L,F=L+U;z<F;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const E=new W,v=new W,A=new W,T=new W;function C(I){A.fromBufferAttribute(s,I),T.copy(A);const M=a[I];E.copy(M),E.sub(A.multiplyScalar(A.dot(M))).normalize(),v.crossVectors(T,M);const L=v.dot(c[I])<0?-1:1;o.setXYZW(I,E.x,E.y,E.z,L)}for(let I=0,M=x.length;I<M;++I){const S=x[I],L=S.start,U=S.count;for(let z=L,F=L+U;z<F;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new W,r=new W,o=new W,a=new W,c=new W,l=new W,h=new W,u=new W;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?f=c[_]*a.data.stride+a.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new rn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Mn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fc=new xe,di=new Gd,fr=new Zs,Oc=new W,pr=new W,mr=new W,gr=new W,bo=new W,_r=new W,zc=new W,xr=new W;class me extends Fe{constructor(t=new Mn,e=new ic){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){_r.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(bo.fromBufferAttribute(u,t),o?_r.addScaledVector(bo,h):_r.addScaledVector(bo.sub(e),h))}e.add(_r)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fr.copy(n.boundingSphere),fr.applyMatrix4(r),di.copy(t.ray).recast(t.near),!(fr.containsPoint(di.origin)===!1&&(di.intersectSphere(fr,Oc)===null||di.origin.distanceToSquared(Oc)>(t.far-t.near)**2))&&(Fc.copy(r).invert(),di.copy(t.ray).applyMatrix4(Fc),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),E=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,A=E;v<A;v+=3){const T=a.getX(v),C=a.getX(v+1),I=a.getX(v+2);s=vr(this,p,t,n,l,h,u,T,C,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=a.getX(m),E=a.getX(m+1),v=a.getX(m+2);s=vr(this,o,t,n,l,h,u,x,E,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){const m=d[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),E=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,A=E;v<A;v+=3){const T=v,C=v+1,I=v+2;s=vr(this,p,t,n,l,h,u,T,C,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,E=m+1,v=m+2;s=vr(this,o,t,n,l,h,u,x,E,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Jd(i,t,e,n,s,r,o,a){let c;if(t.side===je?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ci,a),c===null)return null;xr.copy(a),xr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(xr);return l<e.near||l>e.far?null:{distance:l,point:xr.clone(),object:i}}function vr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,pr),i.getVertexPosition(c,mr),i.getVertexPosition(l,gr);const h=Jd(i,t,e,n,pr,mr,gr,zc);if(h){const u=new W;vn.getBarycoord(zc,pr,mr,gr,u),s&&(h.uv=vn.getInterpolatedAttribute(s,a,c,l,u,new ue)),r&&(h.uv1=vn.getInterpolatedAttribute(r,a,c,l,u,new ue)),o&&(h.normal=vn.getInterpolatedAttribute(o,a,c,l,u,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new W,materialIndex:0};vn.getNormal(pr,mr,gr,d.normal),h.face=d,h.barycoord=u}return h}class ms extends Mn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new We(l,3)),this.setAttribute("normal",new We(h,3)),this.setAttribute("uv",new We(u,2));function g(_,m,p,x,E,v,A,T,C,I,M){const S=v/C,L=A/I,U=v/2,z=A/2,F=T/2,$=C+1,X=I+1;let tt=0,k=0;const G=new W;for(let et=0;et<X;et++){const K=et*L-z;for(let xt=0;xt<$;xt++){const Tt=xt*S-U;G[_]=Tt*x,G[m]=K*E,G[p]=F,l.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[p]=T>0?1:-1,h.push(G.x,G.y,G.z),u.push(xt/C),u.push(1-et/I),tt+=1}}for(let et=0;et<I;et++)for(let K=0;K<C;K++){const xt=d+K+$*et,Tt=d+K+$*(et+1),mt=d+(K+1)+$*(et+1),ht=d+(K+1)+$*et;c.push(xt,Tt,ht),c.push(Tt,mt,ht),k+=6}a.addGroup(f,k,M),f+=k,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){const t={};for(let e=0;e<i.length;e++){const n=ds(i[e]);for(const s in n)t[s]=n[s]}return t}function Qd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const tf={clone:ds,merge:Ye};var ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wn extends Ks{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ef,this.fragmentShader=nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Qd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Mh extends Fe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new W,Bc=new ue,Hc=new ue;class dn extends Mh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=$s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Os*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return $s*2*Math.atan(Math.tan(Os*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,Bc,Hc),e.subVectors(Hc,Bc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Os*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const qi=-90,ji=1;class sf extends Fe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(qi,ji,t,e);s.layers=this.layers,this.add(s);const r=new dn(qi,ji,t,e);r.layers=this.layers,this.add(r);const o=new dn(qi,ji,t,e);o.layers=this.layers,this.add(o);const a=new dn(qi,ji,t,e);a.layers=this.layers,this.add(a);const c=new dn(qi,ji,t,e);c.layers=this.layers,this.add(c);const l=new dn(qi,ji,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Sh extends Ze{constructor(t=[],e=ls,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class rf extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sh(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ms(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:je,blending:ri});r.uniforms.tEquirect.value=e;const o=new me(s,r),a=e.minFilter;return e.minFilter===Ci&&(e.minFilter=Rn),new sf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Ae extends Fe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const of={type:"move"};class Eo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(of)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Bs{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new Bs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class af extends Fe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class cf extends Ze{constructor(t=null,e=1,n=1,s,r,o,a,c,l=hn,h=hn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gc extends rn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zi=new xe,Vc=new xe,yr=[],Wc=new Di,lf=new xe,As=new me,ws=new Zs;class hf extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,lf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),Wc.copy(t.boundingBox).applyMatrix4(Zi),this.boundingBox.union(Wc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zi),ws.copy(t.boundingSphere).applyMatrix4(Zi),this.boundingSphere.union(ws)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(As.geometry=this.geometry,As.material=this.material,As.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ws.copy(this.boundingSphere),ws.applyMatrix4(n),t.ray.intersectsSphere(ws)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zi),Vc.multiplyMatrices(n,Zi),As.matrixWorld=Vc,As.raycast(t,yr);for(let o=0,a=yr.length;o<a;o++){const c=yr[o];c.instanceId=r,c.object=this,e.push(c)}yr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cf(new Float32Array(s*this.count),s,this.count,Ka,An));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const To=new W,uf=new W,df=new ee;class Mi{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=To.subVectors(n,e).cross(uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(To),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||df.getNormalMatrix(t),s=this.coplanarPoint(To).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new Zs,ff=new ue(.5,.5),Mr=new W;class sc{constructor(t=new Mi,e=new Mi,n=new Mi,s=new Mi,r=new Mi,o=new Mi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],x=r[12],E=r[13],v=r[14],A=r[15];if(s[0].setComponents(l-o,f-h,p-g,A-x).normalize(),s[1].setComponents(l+o,f+h,p+g,A+x).normalize(),s[2].setComponents(l+a,f+u,p+_,A+E).normalize(),s[3].setComponents(l-a,f-u,p-_,A-E).normalize(),n)s[4].setComponents(c,d,m,v).normalize(),s[5].setComponents(l-c,f-d,p-m,A-v).normalize();else if(s[4].setComponents(l-c,f-d,p-m,A-v).normalize(),e===wn)s[5].setComponents(l+c,f+d,p+m,A+v).normalize();else if(e===$r)s[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){fi.center.set(0,0,0);const e=ff.distanceTo(t.center);return fi.radius=.7071067811865476+e,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class bh extends Ze{constructor(t,e,n=Ai,s,r,o,a=hn,c=hn,l,h=Ws,u=1){if(h!==Ws&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:t,height:e,depth:u};super(d,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Eh extends Ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ri extends Mn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const _=[],m=n/2;let p=0;x(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new We(u,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(f,2));function x(){const v=new W,A=new W;let T=0;const C=(e-t)/n;for(let I=0;I<=r;I++){const M=[],S=I/r,L=S*(e-t)+t;for(let U=0;U<=s;U++){const z=U/s,F=z*c+a,$=Math.sin(F),X=Math.cos(F);A.x=L*$,A.y=-S*n+m,A.z=L*X,u.push(A.x,A.y,A.z),v.set($,C,X).normalize(),d.push(v.x,v.y,v.z),f.push(z,1-S),M.push(g++)}_.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){const S=_[M][I],L=_[M+1][I],U=_[M+1][I+1],z=_[M][I+1];(t>0||M!==0)&&(h.push(S,L,z),T+=3),(e>0||M!==r-1)&&(h.push(L,U,z),T+=3)}l.addGroup(p,T,0),p+=T}function E(v){const A=g,T=new ue,C=new W;let I=0;const M=v===!0?t:e,S=v===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,m*S,0),d.push(0,S,0),f.push(.5,.5),g++;const L=g;for(let U=0;U<=s;U++){const F=U/s*c+a,$=Math.cos(F),X=Math.sin(F);C.x=M*X,C.y=m*S,C.z=M*$,u.push(C.x,C.y,C.z),d.push(0,S,0),T.x=$*.5+.5,T.y=X*.5*S+.5,f.push(T.x,T.y),g++}for(let U=0;U<s;U++){const z=A+U,F=L+U;v===!0?h.push(F,F+1,z):h.push(F+1,F,z),I+=3}l.addGroup(p,I,v===!0?1:2),p+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ri(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Js extends Mn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const x=p*d-o;for(let E=0;E<l;E++){const v=E*u-r;g.push(v,-x,0),_.push(0,0,1),m.push(E/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const E=x+l*p,v=x+l*(p+1),A=x+1+l*(p+1),T=x+1+l*p;f.push(E,v,T),f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.width,t.height,t.widthSegments,t.heightSegments)}}class gs extends Mn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new W,d=new W,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],E=p/n;let v=0;p===0&&o===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let A=0;A<=e;A++){const T=A/e;u.x=-t*Math.cos(s+T*r)*Math.sin(o+E*a),u.y=t*Math.cos(o+E*a),u.z=t*Math.sin(s+T*r)*Math.sin(o+E*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+v,1-E),x.push(l++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const E=h[p][x+1],v=h[p][x],A=h[p+1][x],T=h[p+1][x+1];(p!==0||o>0)&&f.push(E,v,T),(p!==n-1||c<Math.PI)&&f.push(v,A,T)}this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(_,3)),this.setAttribute("uv",new We(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class rc extends Ks{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pf extends Ks{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class mf extends Ks{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Th extends Fe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class gf extends Th{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Co=new xe,Xc=new W,$c=new W;class _f{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sc,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Xc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xc),$c.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($c),e.updateMatrixWorld(),Co.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Co,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Co)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ch extends Mh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class xf extends _f{constructor(){super(new Ch(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rh extends Th{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fe.DEFAULT_UP),this.updateMatrix(),this.target=new Fe,this.shadow=new xf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class vf extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class yf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Yc(i,t,e,n){const s=Mf(n);switch(e){case lh:return i*t;case Ka:return i*t/s.components*s.byteLength;case Ja:return i*t/s.components*s.byteLength;case uh:return i*t*2/s.components*s.byteLength;case Qa:return i*t*2/s.components*s.byteLength;case hh:return i*t*3/s.components*s.byteLength;case yn:return i*t*4/s.components*s.byteLength;case tc:return i*t*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ir:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case la:case ua:return Math.max(i,16)*Math.max(t,8)/4;case ca:case ha:return Math.max(i,8)*Math.max(t,8)/2;case da:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ya:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ba:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ca:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ra:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Aa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wa:case Pa:case La:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Da:case Ia:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ua:case Na:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mf(i){switch(i){case Pn:case rh:return{byteLength:1,components:1};case Gs:case oh:case js:return{byteLength:2,components:1};case ja:case Za:return{byteLength:2,components:4};case Ai:case qa:case An:return{byteLength:4,components:1};case ah:case ch:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ya}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ya);function Ah(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Sf(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const _=u[f];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var bf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ef=`#ifdef USE_ALPHAHASH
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
#endif`,Tf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wf=`#ifdef USE_AOMAP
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
#endif`,Pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lf=`#ifdef USE_BATCHING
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
#endif`,Df=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,If=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kf=`#ifdef USE_IRIDESCENCE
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
#endif`,Ff=`#ifdef USE_BUMPMAP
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
#endif`,Of=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$f=`#define PI 3.141592653589793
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
} // validated`,Yf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qf=`vec3 transformedNormal = objectNormal;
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
#endif`,jf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Kf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qf="gl_FragColor = linearToOutputTexel( gl_FragColor );",tp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pp=`uniform bool receiveShadow;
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
#endif`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yp=`PhysicalMaterial material;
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
#endif`,Mp=`struct PhysicalMaterial {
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
}`,Sp=`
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Up=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Np=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Op=`#ifdef USE_MORPHTARGETS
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
#endif`,zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xp=`#ifdef USE_NORMALMAP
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
#endif`,$p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,im=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,om=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,am=`float getShadowMask() {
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
}`,cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lm=`#ifdef USE_SKINNING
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
#endif`,hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,um=`#ifdef USE_SKINNING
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
#endif`,dm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gm=`#ifdef USE_TRANSMISSION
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
#endif`,_m=`#ifdef USE_TRANSMISSION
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
#endif`,xm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bm=`uniform sampler2D t2D;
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
}`,Em=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Am=`#include <common>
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
}`,wm=`#if DEPTH_PACKING == 3200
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
}`,Pm=`#define DISTANCE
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
}`,Lm=`#define DISTANCE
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Um=`uniform float scale;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,km=`#include <common>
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
}`,Fm=`uniform vec3 diffuse;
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
}`,Om=`#define LAMBERT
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
}`,zm=`#define LAMBERT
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
}`,Bm=`#define MATCAP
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
}`,Hm=`#define MATCAP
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
}`,Gm=`#define NORMAL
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
}`,Vm=`#define NORMAL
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
}`,Wm=`#define PHONG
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
}`,Xm=`#define PHONG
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
}`,$m=`#define STANDARD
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
}`,Ym=`#define STANDARD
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
}`,qm=`#define TOON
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
}`,jm=`#define TOON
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
}`,Zm=`uniform float size;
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
}`,Km=`uniform vec3 diffuse;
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
}`,Jm=`#include <common>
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
}`,Qm=`uniform vec3 color;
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
}`,t0=`uniform float rotation;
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
}`,e0=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:bf,alphahash_pars_fragment:Ef,alphamap_fragment:Tf,alphamap_pars_fragment:Cf,alphatest_fragment:Rf,alphatest_pars_fragment:Af,aomap_fragment:wf,aomap_pars_fragment:Pf,batching_pars_vertex:Lf,batching_vertex:Df,begin_vertex:If,beginnormal_vertex:Uf,bsdfs:Nf,iridescence_fragment:kf,bumpmap_pars_fragment:Ff,clipping_planes_fragment:Of,clipping_planes_pars_fragment:zf,clipping_planes_pars_vertex:Bf,clipping_planes_vertex:Hf,color_fragment:Gf,color_pars_fragment:Vf,color_pars_vertex:Wf,color_vertex:Xf,common:$f,cube_uv_reflection_fragment:Yf,defaultnormal_vertex:qf,displacementmap_pars_vertex:jf,displacementmap_vertex:Zf,emissivemap_fragment:Kf,emissivemap_pars_fragment:Jf,colorspace_fragment:Qf,colorspace_pars_fragment:tp,envmap_fragment:ep,envmap_common_pars_fragment:np,envmap_pars_fragment:ip,envmap_pars_vertex:sp,envmap_physical_pars_fragment:mp,envmap_vertex:rp,fog_vertex:op,fog_pars_vertex:ap,fog_fragment:cp,fog_pars_fragment:lp,gradientmap_pars_fragment:hp,lightmap_pars_fragment:up,lights_lambert_fragment:dp,lights_lambert_pars_fragment:fp,lights_pars_begin:pp,lights_toon_fragment:gp,lights_toon_pars_fragment:_p,lights_phong_fragment:xp,lights_phong_pars_fragment:vp,lights_physical_fragment:yp,lights_physical_pars_fragment:Mp,lights_fragment_begin:Sp,lights_fragment_maps:bp,lights_fragment_end:Ep,logdepthbuf_fragment:Tp,logdepthbuf_pars_fragment:Cp,logdepthbuf_pars_vertex:Rp,logdepthbuf_vertex:Ap,map_fragment:wp,map_pars_fragment:Pp,map_particle_fragment:Lp,map_particle_pars_fragment:Dp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Up,morphinstance_vertex:Np,morphcolor_vertex:kp,morphnormal_vertex:Fp,morphtarget_pars_vertex:Op,morphtarget_vertex:zp,normal_fragment_begin:Bp,normal_fragment_maps:Hp,normal_pars_fragment:Gp,normal_pars_vertex:Vp,normal_vertex:Wp,normalmap_pars_fragment:Xp,clearcoat_normal_fragment_begin:$p,clearcoat_normal_fragment_maps:Yp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:jp,opaque_fragment:Zp,packing:Kp,premultiplied_alpha_fragment:Jp,project_vertex:Qp,dithering_fragment:tm,dithering_pars_fragment:em,roughnessmap_fragment:nm,roughnessmap_pars_fragment:im,shadowmap_pars_fragment:sm,shadowmap_pars_vertex:rm,shadowmap_vertex:om,shadowmask_pars_fragment:am,skinbase_vertex:cm,skinning_pars_vertex:lm,skinning_vertex:hm,skinnormal_vertex:um,specularmap_fragment:dm,specularmap_pars_fragment:fm,tonemapping_fragment:pm,tonemapping_pars_fragment:mm,transmission_fragment:gm,transmission_pars_fragment:_m,uv_pars_fragment:xm,uv_pars_vertex:vm,uv_vertex:ym,worldpos_vertex:Mm,background_vert:Sm,background_frag:bm,backgroundCube_vert:Em,backgroundCube_frag:Tm,cube_vert:Cm,cube_frag:Rm,depth_vert:Am,depth_frag:wm,distanceRGBA_vert:Pm,distanceRGBA_frag:Lm,equirect_vert:Dm,equirect_frag:Im,linedashed_vert:Um,linedashed_frag:Nm,meshbasic_vert:km,meshbasic_frag:Fm,meshlambert_vert:Om,meshlambert_frag:zm,meshmatcap_vert:Bm,meshmatcap_frag:Hm,meshnormal_vert:Gm,meshnormal_frag:Vm,meshphong_vert:Wm,meshphong_frag:Xm,meshphysical_vert:$m,meshphysical_frag:Ym,meshtoon_vert:qm,meshtoon_frag:jm,points_vert:Zm,points_frag:Km,shadow_vert:Jm,shadow_frag:Qm,sprite_vert:t0,sprite_frag:e0},Rt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Tn={basic:{uniforms:Ye([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Ye([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Ye([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Ye([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Ye([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Ye([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Ye([Rt.points,Rt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Ye([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Ye([Rt.common,Rt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Ye([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Ye([Rt.sprite,Rt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Ye([Rt.common,Rt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Ye([Rt.lights,Rt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Tn.physical={uniforms:Ye([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Sr={r:0,b:0,g:0},pi=new Ln,n0=new xe;function i0(i,t,e,n,s,r,o){const a=new Zt(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(E){let v=E.isScene===!0?E.background:null;return v&&v.isTexture&&(v=(E.backgroundBlurriness>0?e:t).get(v)),v}function _(E){let v=!1;const A=g(E);A===null?p(a,c):A&&A.isColor&&(p(A,1),v=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(E,v){const A=g(v);A&&(A.isCubeTexture||A.mapping===Kr)?(h===void 0&&(h=new me(new ms(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:ds(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pi.copy(v.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(n0.makeRotationFromEuler(pi)),h.material.toneMapped=de.getTransfer(A.colorSpace)!==pe,(u!==A||d!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new me(new Js(2,2),new Wn({name:"BackgroundMaterial",uniforms:ds(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=de.getTransfer(A.colorSpace)!==pe,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function p(E,v){E.getRGB(Sr,yh(i)),n.buffers.color.setClear(Sr.r,Sr.g,Sr.b,v,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,v=1){a.set(E),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,p(a,c)},render:_,addToRenderList:m,dispose:x}}function s0(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(S,L,U,z,F){let $=!1;const X=u(z,U,L);r!==X&&(r=X,l(r.object)),$=f(S,z,U,F),$&&g(S,z,U,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(S,L,U,z),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,L,U){const z=U.wireframe===!0;let F=n[S.id];F===void 0&&(F={},n[S.id]=F);let $=F[L.id];$===void 0&&($={},F[L.id]=$);let X=$[z];return X===void 0&&(X=d(c()),$[z]=X),X}function d(S){const L=[],U=[],z=[];for(let F=0;F<e;F++)L[F]=0,U[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:z,object:S,attributes:{},index:null}}function f(S,L,U,z){const F=r.attributes,$=L.attributes;let X=0;const tt=U.getAttributes();for(const k in tt)if(tt[k].location>=0){const et=F[k];let K=$[k];if(K===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(K=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(K=S.instanceColor)),et===void 0||et.attribute!==K||K&&et.data!==K.data)return!0;X++}return r.attributesNum!==X||r.index!==z}function g(S,L,U,z){const F={},$=L.attributes;let X=0;const tt=U.getAttributes();for(const k in tt)if(tt[k].location>=0){let et=$[k];et===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(et=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(et=S.instanceColor));const K={};K.attribute=et,et&&et.data&&(K.data=et.data),F[k]=K,X++}r.attributes=F,r.attributesNum=X,r.index=z}function _(){const S=r.newAttributes;for(let L=0,U=S.length;L<U;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const U=r.newAttributes,z=r.enabledAttributes,F=r.attributeDivisors;U[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),F[S]!==L&&(i.vertexAttribDivisor(S,L),F[S]=L)}function x(){const S=r.newAttributes,L=r.enabledAttributes;for(let U=0,z=L.length;U<z;U++)L[U]!==S[U]&&(i.disableVertexAttribArray(U),L[U]=0)}function E(S,L,U,z,F,$,X){X===!0?i.vertexAttribIPointer(S,L,U,F,$):i.vertexAttribPointer(S,L,U,z,F,$)}function v(S,L,U,z){_();const F=z.attributes,$=U.getAttributes(),X=L.defaultAttributeValues;for(const tt in $){const k=$[tt];if(k.location>=0){let G=F[tt];if(G===void 0&&(tt==="instanceMatrix"&&S.instanceMatrix&&(G=S.instanceMatrix),tt==="instanceColor"&&S.instanceColor&&(G=S.instanceColor)),G!==void 0){const et=G.normalized,K=G.itemSize,xt=t.get(G);if(xt===void 0)continue;const Tt=xt.buffer,mt=xt.type,ht=xt.bytesPerElement,N=mt===i.INT||mt===i.UNSIGNED_INT||G.gpuType===qa;if(G.isInterleavedBufferAttribute){const R=G.data,H=R.stride,Y=G.offset;if(R.isInstancedInterleavedBuffer){for(let J=0;J<k.locationSize;J++)p(k.location+J,R.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let J=0;J<k.locationSize;J++)m(k.location+J);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let J=0;J<k.locationSize;J++)E(k.location+J,K/k.locationSize,mt,et,H*ht,(Y+K/k.locationSize*J)*ht,N)}else{if(G.isInstancedBufferAttribute){for(let R=0;R<k.locationSize;R++)p(k.location+R,G.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let R=0;R<k.locationSize;R++)m(k.location+R);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let R=0;R<k.locationSize;R++)E(k.location+R,K/k.locationSize,mt,et,K*ht,K/k.locationSize*R*ht,N)}}else if(X!==void 0){const et=X[tt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(k.location,et);break;case 3:i.vertexAttrib3fv(k.location,et);break;case 4:i.vertexAttrib4fv(k.location,et);break;default:i.vertexAttrib1fv(k.location,et)}}}}x()}function A(){I();for(const S in n){const L=n[S];for(const U in L){const z=L[U];for(const F in z)h(z[F].object),delete z[F];delete L[U]}delete n[S]}}function T(S){if(n[S.id]===void 0)return;const L=n[S.id];for(const U in L){const z=L[U];for(const F in z)h(z[F].object),delete z[F];delete L[U]}delete n[S.id]}function C(S){for(const L in n){const U=n[L];if(U[S.id]===void 0)continue;const z=U[S.id];for(const F in z)h(z[F].object),delete z[F];delete U[S.id]}}function I(){M(),o=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:M,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function r0(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function o0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==yn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===js&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==An&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:v,vertexTextures:A,maxSamples:T}}function a0(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Mi,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const x=r?0:n,E=x*4;let v=p.clippingState||null;c.value=v,v=h(g,d,E,f);for(let A=0;A!==E;++A)v[A]=e[A];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const p=f+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let E=0,v=f;E!==_;++E,v+=4)o.copy(u[E]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function c0(i){let t=new WeakMap;function e(o,a){return a===sa?o.mapping=ls:a===ra&&(o.mapping=hs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===sa||a===ra)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new rf(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const is=4,qc=[.125,.215,.35,.446,.526,.582],Ei=20,Ro=new Ch,jc=new Zt;let Ao=null,wo=0,Po=0,Lo=!1;const Si=(1+Math.sqrt(5))/2,Ki=1/Si,Zc=[new W(-Si,Ki,0),new W(Si,Ki,0),new W(-Ki,0,Si),new W(Ki,0,Si),new W(0,Si,-Ki),new W(0,Si,Ki),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],l0=new W;class Kc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=l0}=r;Ao=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ao,wo,Po),this._renderer.xr.enabled=Lo,t.scissorTest=!1,br(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===hs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ao=this._renderer.getRenderTarget(),wo=this._renderer.getActiveCubeFace(),Po=this._renderer.getActiveMipmapLevel(),Lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:js,format:yn,colorSpace:us,depthBuffer:!1},s=Jc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jc(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=h0(r)),this._blurMaterial=u0(r,t,e)}return s}_compileMaterial(t){const e=new me(this._lodPlanes[0],t);this._renderer.compile(e,Ro)}_sceneToCubeUV(t,e,n,s,r){const c=new dn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(jc),u.toneMapping=oi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new ic({name:"PMREM.Background",side:je,depthWrite:!1,depthTest:!1}),m=new me(new ms,_);let p=!1;const x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,p=!0):(_.color.copy(jc),p=!0);for(let E=0;E<6;E++){const v=E%3;v===0?(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[E],r.y,r.z)):v===1?(c.up.set(0,0,l[E]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[E],r.z)):(c.up.set(0,l[E],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[E]));const A=this._cubeSize;br(s,v*A,E>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=x}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ls||t.mapping===hs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;br(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ro)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zc[(s-r-1)%Zc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new me(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ei-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const p=[];let x=0;for(let C=0;C<Ei;++C){const I=C/_,M=Math.exp(-I*I/2);p.push(M),C===0?x+=M:C<m&&(x+=2*M)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:E}=this;d.dTheta.value=g,d.mipInt.value=E-n;const v=this._sizeLods[s],A=3*v*(s>E-is?s-E+is:0),T=4*(this._cubeSize-v);br(e,A,T,3*v,2*v),c.setRenderTarget(e),c.render(u,Ro)}}function h0(i){const t=[],e=[],n=[];let s=i;const r=i-is+1+qc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-is?c=qc[o-i+is-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),E=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){const C=T%3*2/3-1,I=T>2?0:-1,M=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];x.set(M,_*g*T),E.set(d,m*g*T);const S=[T,T,T,T,T,T];v.set(S,p*g*T)}const A=new Mn;A.setAttribute("position",new rn(x,_)),A.setAttribute("uv",new rn(E,m)),A.setAttribute("faceIndex",new rn(v,p)),t.push(A),s>is&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Jc(i,t,e){const n=new wi(i,t,e);return n.texture.mapping=Kr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function br(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function u0(i,t,e){const n=new Float32Array(Ei),s=new W(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function Qc(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function tl(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function oc(){return`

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
	`}function d0(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===sa||c===ra,h=c===ls||c===hs;if(l||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Kc(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Kc(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function f0(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function p0(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete s[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)t.update(d[f],i.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let E=0,v=x.length;E<v;E+=3){const A=x[E+0],T=x[E+1],C=x[E+2];d.push(A,T,T,C,C,A)}}else if(g!==void 0){const x=g.array;_=g.version;for(let E=0,v=x.length/3-1;E<v;E+=3){const A=E+0,T=E+1,C=E+2;d.push(A,T,T,C,C,A)}}else return;const m=new(ph(d)?vh:xh)(d,1);m.version=_;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function m0(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*o,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*_[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function g0(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _0(i,t,e){const n=new WeakMap,s=new be;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let E=0;f===!0&&(E=1),g===!0&&(E=2),_===!0&&(E=3);let v=a.attributes.position.count*E,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const T=new Float32Array(v*A*4*u),C=new mh(T,v,A,u);C.type=An,C.needsUpdate=!0;const I=E*4;for(let S=0;S<u;S++){const L=m[S],U=p[S],z=x[S],F=v*A*4*S;for(let $=0;$<L.count;$++){const X=$*I;f===!0&&(s.fromBufferAttribute(L,$),T[F+X+0]=s.x,T[F+X+1]=s.y,T[F+X+2]=s.z,T[F+X+3]=0),g===!0&&(s.fromBufferAttribute(U,$),T[F+X+4]=s.x,T[F+X+5]=s.y,T[F+X+6]=s.z,T[F+X+7]=0),_===!0&&(s.fromBufferAttribute(z,$),T[F+X+8]=s.x,T[F+X+9]=s.y,T[F+X+10]=s.z,T[F+X+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:C,size:new ue(v,A)},n.set(a,d),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function x0(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const wh=new Ze,el=new bh(1,1),Ph=new mh,Lh=new Bd,Dh=new Sh,nl=[],il=[],sl=new Float32Array(16),rl=new Float32Array(9),ol=new Float32Array(4);function _s(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=nl[s];if(r===void 0&&(r=new Float32Array(s),nl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Jr(i,t){let e=il[t];e===void 0&&(e=new Int32Array(t),il[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function v0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function y0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function M0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function S0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function b0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;ol.set(n),i.uniformMatrix2fv(this.addr,!1,ol),Le(e,n)}}function E0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;rl.set(n),i.uniformMatrix3fv(this.addr,!1,rl),Le(e,n)}}function T0(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;sl.set(n),i.uniformMatrix4fv(this.addr,!1,sl),Le(e,n)}}function C0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function R0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function A0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function w0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function P0(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function L0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function D0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function I0(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function U0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(el.compareFunction=fh,r=el):r=wh,e.setTexture2D(t||r,s)}function N0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lh,s)}function k0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Dh,s)}function F0(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ph,s)}function O0(i){switch(i){case 5126:return v0;case 35664:return y0;case 35665:return M0;case 35666:return S0;case 35674:return b0;case 35675:return E0;case 35676:return T0;case 5124:case 35670:return C0;case 35667:case 35671:return R0;case 35668:case 35672:return A0;case 35669:case 35673:return w0;case 5125:return P0;case 36294:return L0;case 36295:return D0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return U0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return F0}}function z0(i,t){i.uniform1fv(this.addr,t)}function B0(i,t){const e=_s(t,this.size,2);i.uniform2fv(this.addr,e)}function H0(i,t){const e=_s(t,this.size,3);i.uniform3fv(this.addr,e)}function G0(i,t){const e=_s(t,this.size,4);i.uniform4fv(this.addr,e)}function V0(i,t){const e=_s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function W0(i,t){const e=_s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function X0(i,t){const e=_s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $0(i,t){i.uniform1iv(this.addr,t)}function Y0(i,t){i.uniform2iv(this.addr,t)}function q0(i,t){i.uniform3iv(this.addr,t)}function j0(i,t){i.uniform4iv(this.addr,t)}function Z0(i,t){i.uniform1uiv(this.addr,t)}function K0(i,t){i.uniform2uiv(this.addr,t)}function J0(i,t){i.uniform3uiv(this.addr,t)}function Q0(i,t){i.uniform4uiv(this.addr,t)}function tg(i,t,e){const n=this.cache,s=t.length,r=Jr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wh,r[o])}function eg(i,t,e){const n=this.cache,s=t.length,r=Jr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lh,r[o])}function ng(i,t,e){const n=this.cache,s=t.length,r=Jr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Dh,r[o])}function ig(i,t,e){const n=this.cache,s=t.length,r=Jr(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ph,r[o])}function sg(i){switch(i){case 5126:return z0;case 35664:return B0;case 35665:return H0;case 35666:return G0;case 35674:return V0;case 35675:return W0;case 35676:return X0;case 5124:case 35670:return $0;case 35667:case 35671:return Y0;case 35668:case 35672:return q0;case 35669:case 35673:return j0;case 5125:return Z0;case 36294:return K0;case 36295:return J0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}class rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O0(e.type)}}class og{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sg(e.type)}}class ag{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function al(i,t){i.seq.push(t),i.map[t.id]=t}function cg(i,t,e){const n=i.name,s=n.length;for(Do.lastIndex=0;;){const r=Do.exec(n),o=Do.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){al(e,l===void 0?new rg(a,i,t):new og(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new ag(a),al(e,u)),e=u}}}class Nr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);cg(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function cl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const lg=37297;let hg=0;function ug(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ll=new ee;function dg(i){de._getMatrix(ll,de.workingColorSpace,i);const t=`mat3( ${ll.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Xr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ug(i.getShaderSource(t),a)}else return r}function fg(i,t){const e=dg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pg(i,t){let e;switch(t){case td:e="Linear";break;case ed:e="Reinhard";break;case nd:e="Cineon";break;case ih:e="ACESFilmic";break;case sd:e="AgX";break;case rd:e="Neutral";break;case id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Er=new W;function mg(){de.getLuminanceCoefficients(Er);const i=Er.x.toFixed(4),t=Er.y.toFixed(4),e=Er.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function _g(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Us(i){return i!==""}function ul(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ka(i){return i.replace(vg,Mg)}const yg=new Map;function Mg(i,t){let e=ie[t];if(e===void 0){const n=yg.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ka(e)}const Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fl(i){return i.replace(Sg,bg)}function bg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Eg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===th?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===eh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Tg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case hs:t="ENVMAP_TYPE_CUBE";break;case Kr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Cg(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hs&&(t="ENVMAP_MODE_REFRACTION"),t}function Rg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case nh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ju:t="ENVMAP_BLENDING_MIX";break;case Qu:t="ENVMAP_BLENDING_ADD";break}return t}function Ag(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function wg(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Eg(e),l=Tg(e),h=Cg(e),u=Rg(e),d=Ag(e),f=gg(e),g=_g(r),_=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),p.length>0&&(p+=`
`)):(m=[pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),p=[pl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?ie.tonemapping_pars_fragment:"",e.toneMapping!==oi?pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,fg("linearToOutputTexel",e.outputColorSpace),mg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),o=ka(o),o=ul(o,e),o=dl(o,e),a=ka(a),a=ul(a,e),a=dl(a,e),o=fl(o),a=fl(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=x+m+o,v=x+p+a,A=cl(s,s.VERTEX_SHADER,E),T=cl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,A),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(L){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(A)||"",F=s.getShaderInfoLog(T)||"",$=U.trim(),X=z.trim(),tt=F.trim();let k=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,T);else{const et=hl(s,A,"vertex"),K=hl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+$+`
`+et+`
`+K)}else $!==""?console.warn("THREE.WebGLProgram: Program Info Log:",$):(X===""||tt==="")&&(G=!1);G&&(L.diagnostics={runnable:k,programLog:$,vertexShader:{log:X,prefix:m},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(A),s.deleteShader(T),I=new Nr(s,_),M=xg(s,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let M;this.getAttributes=function(){return M===void 0&&C(this),M};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,lg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}let Pg=0;class Lg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Dg(t),e.set(t,n)),n}}class Dg{constructor(t){this.id=Pg++,this.code=t,this.usedTimes=0}}function Ig(i,t,e,n,s,r,o){const a=new gh,c=new Lg,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return l.add(M),M===0?"uv":`uv${M}`}function m(M,S,L,U,z){const F=U.fog,$=z.geometry,X=M.isMeshStandardMaterial?U.environment:null,tt=(M.isMeshStandardMaterial?e:t).get(M.envMap||X),k=tt&&tt.mapping===Kr?tt.image.height:null,G=g[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));const et=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,K=et!==void 0?et.length:0;let xt=0;$.morphAttributes.position!==void 0&&(xt=1),$.morphAttributes.normal!==void 0&&(xt=2),$.morphAttributes.color!==void 0&&(xt=3);let Tt,mt,ht,N;if(G){const le=Tn[G];Tt=le.vertexShader,mt=le.fragmentShader}else Tt=M.vertexShader,mt=M.fragmentShader,c.update(M),ht=c.getVertexShaderID(M),N=c.getFragmentShaderID(M);const R=i.getRenderTarget(),H=i.state.buffers.depth.getReversed(),Y=z.isInstancedMesh===!0,J=z.isBatchedMesh===!0,it=!!M.map,vt=!!M.matcap,P=!!tt,_t=!!M.aoMap,pt=!!M.lightMap,rt=!!M.bumpMap,st=!!M.normalMap,Lt=!!M.displacementMap,ft=!!M.emissiveMap,Gt=!!M.metalnessMap,se=!!M.roughnessMap,re=M.anisotropy>0,w=M.clearcoat>0,y=M.dispersion>0,V=M.iridescence>0,Q=M.sheen>0,at=M.transmission>0,nt=re&&!!M.anisotropyMap,Dt=w&&!!M.clearcoatMap,ut=w&&!!M.clearcoatNormalMap,It=w&&!!M.clearcoatRoughnessMap,Ut=V&&!!M.iridescenceMap,dt=V&&!!M.iridescenceThicknessMap,bt=Q&&!!M.sheenColorMap,Xt=Q&&!!M.sheenRoughnessMap,Ot=!!M.specularMap,j=!!M.specularColorMap,yt=!!M.specularIntensityMap,D=at&&!!M.transmissionMap,ot=at&&!!M.thicknessMap,Mt=!!M.gradientMap,kt=!!M.alphaMap,gt=M.alphaTest>0,ct=!!M.alphaHash,zt=!!M.extensions;let Yt=oi;M.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Yt=i.toneMapping);const fe={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:Tt,fragmentShader:mt,defines:M.defines,customVertexShaderID:ht,customFragmentShaderID:N,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:J,batchingColor:J&&z._colorsTexture!==null,instancing:Y,instancingColor:Y&&z.instanceColor!==null,instancingMorph:Y&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:R===null?i.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:us,alphaToCoverage:!!M.alphaToCoverage,map:it,matcap:vt,envMap:P,envMapMode:P&&tt.mapping,envMapCubeUVHeight:k,aoMap:_t,lightMap:pt,bumpMap:rt,normalMap:st,displacementMap:d&&Lt,emissiveMap:ft,normalMapObjectSpace:st&&M.normalMapType===ld,normalMapTangentSpace:st&&M.normalMapType===dh,metalnessMap:Gt,roughnessMap:se,anisotropy:re,anisotropyMap:nt,clearcoat:w,clearcoatMap:Dt,clearcoatNormalMap:ut,clearcoatRoughnessMap:It,dispersion:y,iridescence:V,iridescenceMap:Ut,iridescenceThicknessMap:dt,sheen:Q,sheenColorMap:bt,sheenRoughnessMap:Xt,specularMap:Ot,specularColorMap:j,specularIntensityMap:yt,transmission:at,transmissionMap:D,thicknessMap:ot,gradientMap:Mt,opaque:M.transparent===!1&&M.blending===ss&&M.alphaToCoverage===!1,alphaMap:kt,alphaTest:gt,alphaHash:ct,combine:M.combine,mapUv:it&&_(M.map.channel),aoMapUv:_t&&_(M.aoMap.channel),lightMapUv:pt&&_(M.lightMap.channel),bumpMapUv:rt&&_(M.bumpMap.channel),normalMapUv:st&&_(M.normalMap.channel),displacementMapUv:Lt&&_(M.displacementMap.channel),emissiveMapUv:ft&&_(M.emissiveMap.channel),metalnessMapUv:Gt&&_(M.metalnessMap.channel),roughnessMapUv:se&&_(M.roughnessMap.channel),anisotropyMapUv:nt&&_(M.anisotropyMap.channel),clearcoatMapUv:Dt&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:ut&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:It&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&_(M.sheenRoughnessMap.channel),specularMapUv:Ot&&_(M.specularMap.channel),specularColorMapUv:j&&_(M.specularColorMap.channel),specularIntensityMapUv:yt&&_(M.specularIntensityMap.channel),transmissionMapUv:D&&_(M.transmissionMap.channel),thicknessMapUv:ot&&_(M.thicknessMap.channel),alphaMapUv:kt&&_(M.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(st||re),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(it||kt),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:H,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:xt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Yt,decodeVideoTexture:it&&M.map.isVideoTexture===!0&&de.getTransfer(M.map.colorSpace)===pe,decodeVideoTextureEmissive:ft&&M.emissiveMap.isVideoTexture===!0&&de.getTransfer(M.emissiveMap.colorSpace)===pe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Cn,flipSided:M.side===je,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:zt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&M.extensions.multiDraw===!0||J)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const L in M.defines)S.push(L),S.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(x(S,M),E(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function x(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function E(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const S=g[M.type];let L;if(S){const U=Tn[S];L=tf.clone(U.uniforms)}else L=M.uniforms;return L}function A(M,S){let L;for(let U=0,z=h.length;U<z;U++){const F=h[U];if(F.cacheKey===S){L=F,++L.usedTimes;break}}return L===void 0&&(L=new wg(i,S,M,r),h.push(L)),L}function T(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function C(M){c.remove(M)}function I(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:A,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:I}}function Ug(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ng(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ml(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function a(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,_,m){const p=o(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Ng),n.length>1&&n.sort(d||ml),s.length>1&&s.sort(d||ml)}function h(){for(let u=t,d=i.length;u<d;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function kg(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new gl,i.set(n,[o])):s>=r.length?(o=new gl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Fg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new W,color:new Zt};break;case"SpotLight":e={position:new W,direction:new W,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function Og(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let zg=0;function Bg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hg(i){const t=new Fg,e=Og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new W);const s=new W,r=new xe,o=new xe;function a(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,E=0,v=0,A=0,T=0,C=0;l.sort(Bg);for(let M=0,S=l.length;M<S;M++){const L=l[M],U=L.color,z=L.intensity,F=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=U.r*z,u+=U.g*z,d+=U.b*z;else if(L.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(L.sh.coefficients[X],z);C++}else if(L.isDirectionalLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const tt=L.shadow,k=e.get(L);k.shadowIntensity=tt.intensity,k.shadowBias=tt.bias,k.shadowNormalBias=tt.normalBias,k.shadowRadius=tt.radius,k.shadowMapSize=tt.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=$,n.directionalShadowMatrix[f]=L.shadow.matrix,x++}n.directional[f]=X,f++}else if(L.isSpotLight){const X=t.get(L);X.position.setFromMatrixPosition(L.matrixWorld),X.color.copy(U).multiplyScalar(z),X.distance=F,X.coneCos=Math.cos(L.angle),X.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),X.decay=L.decay,n.spot[_]=X;const tt=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,tt.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=tt.matrix,L.castShadow){const k=e.get(L);k.shadowIntensity=tt.intensity,k.shadowBias=tt.bias,k.shadowNormalBias=tt.normalBias,k.shadowRadius=tt.radius,k.shadowMapSize=tt.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=$,v++}_++}else if(L.isRectAreaLight){const X=t.get(L);X.color.copy(U).multiplyScalar(z),X.halfWidth.set(L.width*.5,0,0),X.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=X,m++}else if(L.isPointLight){const X=t.get(L);if(X.color.copy(L.color).multiplyScalar(L.intensity),X.distance=L.distance,X.decay=L.decay,L.castShadow){const tt=L.shadow,k=e.get(L);k.shadowIntensity=tt.intensity,k.shadowBias=tt.bias,k.shadowNormalBias=tt.normalBias,k.shadowRadius=tt.radius,k.shadowMapSize=tt.mapSize,k.shadowCameraNear=tt.camera.near,k.shadowCameraFar=tt.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,E++}n.point[g]=X,g++}else if(L.isHemisphereLight){const X=t.get(L);X.skyColor.copy(L.color).multiplyScalar(z),X.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[p]=X,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==g||I.spotLength!==_||I.rectAreaLength!==m||I.hemiLength!==p||I.numDirectionalShadows!==x||I.numPointShadows!==E||I.numSpotShadows!==v||I.numSpotMaps!==A||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=v+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,I.directionalLength=f,I.pointLength=g,I.spotLength=_,I.rectAreaLength=m,I.hemiLength=p,I.numDirectionalShadows=x,I.numPointShadows=E,I.numSpotShadows=v,I.numSpotMaps=A,I.numLightProbes=C,n.version=zg++)}function c(l,h){let u=0,d=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const E=l[p];if(E.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(E.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),f++}else if(E.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(E.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(E.width*.5,0,0),v.halfHeight.set(0,E.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(E.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(E.matrixWorld),v.position.applyMatrix4(m),d++}else if(E.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(E.matrixWorld),v.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function _l(i){const t=new Hg(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Gg(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new _l(i),t.set(s,[a])):r>=o.length?(a=new _l(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wg=`uniform sampler2D shadow_pass;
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
}`;function Xg(i,t,e){let n=new sc;const s=new ue,r=new ue,o=new be,a=new pf({depthPacking:cd}),c=new mf,l={},h=e.maxTextureSize,u={[ci]:je,[je]:ci,[Cn]:Cn},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:Vg,fragmentShader:Wg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Mn;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new me(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let p=this.type;this.render=function(T,C,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),S=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ri),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const z=p!==zn&&this.type===zn,F=p===zn&&this.type!==zn;for(let $=0,X=T.length;$<X;$++){const tt=T[$],k=tt.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const G=k.getFrameExtents();if(s.multiply(G),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,k.mapSize.y=r.y)),k.map===null||z===!0||F===!0){const K=this.type!==zn?{minFilter:hn,magFilter:hn}:{};k.map!==null&&k.map.dispose(),k.map=new wi(s.x,s.y,K),k.map.texture.name=tt.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const et=k.getViewportCount();for(let K=0;K<et;K++){const xt=k.getViewport(K);o.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),U.viewport(o),k.updateMatrices(tt,K),n=k.getFrustum(),v(C,I,k.camera,tt,this.type)}k.isPointLightShadow!==!0&&this.type===zn&&x(k,I),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,L)};function x(T,C){const I=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new wi(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,I,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,I,f,_,null)}function E(T,C,I,M){let S=null;const L=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)S=L;else if(S=I.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){const U=S.uuid,z=C.uuid;let F=l[U];F===void 0&&(F={},l[U]=F);let $=F[z];$===void 0&&($=S.clone(),F[z]=$,C.addEventListener("dispose",A)),S=$}if(S.visible=C.visible,S.wireframe=C.wireframe,M===zn?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:u[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const U=i.properties.get(S);U.light=I}return S}function v(T,C,I,M,S){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&S===zn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);const z=t.update(T),F=T.material;if(Array.isArray(F)){const $=z.groups;for(let X=0,tt=$.length;X<tt;X++){const k=$[X],G=F[k.materialIndex];if(G&&G.visible){const et=E(T,G,M,S);T.onBeforeShadow(i,T,C,I,z,et,k),i.renderBufferDirect(I,null,z,et,T,k),T.onAfterShadow(i,T,C,I,z,et,k)}}}else if(F.visible){const $=E(T,F,M,S);T.onBeforeShadow(i,T,C,I,z,$,null),i.renderBufferDirect(I,null,z,$,T,null),T.onAfterShadow(i,T,C,I,z,$,null)}}const U=T.children;for(let z=0,F=U.length;z<F;z++)v(U[z],C,I,M,S)}function A(T){T.target.removeEventListener("dispose",A);for(const I in l){const M=l[I],S=T.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const $g={[Ko]:Jo,[Qo]:na,[ta]:ia,[cs]:ea,[Jo]:Ko,[na]:Qo,[ia]:ta,[ea]:cs};function Yg(i,t){function e(){let D=!1;const ot=new be;let Mt=null;const kt=new be(0,0,0,0);return{setMask:function(gt){Mt!==gt&&!D&&(i.colorMask(gt,gt,gt,gt),Mt=gt)},setLocked:function(gt){D=gt},setClear:function(gt,ct,zt,Yt,fe){fe===!0&&(gt*=Yt,ct*=Yt,zt*=Yt),ot.set(gt,ct,zt,Yt),kt.equals(ot)===!1&&(i.clearColor(gt,ct,zt,Yt),kt.copy(ot))},reset:function(){D=!1,Mt=null,kt.set(-1,0,0,0)}}}function n(){let D=!1,ot=!1,Mt=null,kt=null,gt=null;return{setReversed:function(ct){if(ot!==ct){const zt=t.get("EXT_clip_control");ct?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT),ot=ct;const Yt=gt;gt=null,this.setClear(Yt)}},getReversed:function(){return ot},setTest:function(ct){ct?R(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(ct){Mt!==ct&&!D&&(i.depthMask(ct),Mt=ct)},setFunc:function(ct){if(ot&&(ct=$g[ct]),kt!==ct){switch(ct){case Ko:i.depthFunc(i.NEVER);break;case Jo:i.depthFunc(i.ALWAYS);break;case Qo:i.depthFunc(i.LESS);break;case cs:i.depthFunc(i.LEQUAL);break;case ta:i.depthFunc(i.EQUAL);break;case ea:i.depthFunc(i.GEQUAL);break;case na:i.depthFunc(i.GREATER);break;case ia:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=ct}},setLocked:function(ct){D=ct},setClear:function(ct){gt!==ct&&(ot&&(ct=1-ct),i.clearDepth(ct),gt=ct)},reset:function(){D=!1,Mt=null,kt=null,gt=null,ot=!1}}}function s(){let D=!1,ot=null,Mt=null,kt=null,gt=null,ct=null,zt=null,Yt=null,fe=null;return{setTest:function(le){D||(le?R(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(le){ot!==le&&!D&&(i.stencilMask(le),ot=le)},setFunc:function(le,Te,Ue){(Mt!==le||kt!==Te||gt!==Ue)&&(i.stencilFunc(le,Te,Ue),Mt=le,kt=Te,gt=Ue)},setOp:function(le,Te,Ue){(ct!==le||zt!==Te||Yt!==Ue)&&(i.stencilOp(le,Te,Ue),ct=le,zt=Te,Yt=Ue)},setLocked:function(le){D=le},setClear:function(le){fe!==le&&(i.clearStencil(le),fe=le)},reset:function(){D=!1,ot=null,Mt=null,kt=null,gt=null,ct=null,zt=null,Yt=null,fe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,E=null,v=null,A=null,T=null,C=new Zt(0,0,0),I=0,M=!1,S=null,L=null,U=null,z=null,F=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,tt=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(k)[1]),X=tt>=1):k.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),X=tt>=2);let G=null,et={};const K=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),Tt=new be().fromArray(K),mt=new be().fromArray(xt);function ht(D,ot,Mt,kt){const gt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(D,ct),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let zt=0;zt<Mt;zt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(ot+zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return ct}const N={};N[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),N[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),N[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),R(i.DEPTH_TEST),o.setFunc(cs),rt(!1),st(_c),R(i.CULL_FACE),_t(ri);function R(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function H(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Y(D,ot){return u[D]!==ot?(i.bindFramebuffer(D,ot),u[D]=ot,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ot),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function J(D,ot){let Mt=f,kt=!1;if(D){Mt=d.get(ot),Mt===void 0&&(Mt=[],d.set(ot,Mt));const gt=D.textures;if(Mt.length!==gt.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,zt=gt.length;ct<zt;ct++)Mt[ct]=i.COLOR_ATTACHMENT0+ct;Mt.length=gt.length,kt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,kt=!0);kt&&i.drawBuffers(Mt)}function it(D){return g!==D?(i.useProgram(D),g=D,!0):!1}const vt={[bi]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[ku]:i.FUNC_REVERSE_SUBTRACT};vt[Fu]=i.MIN,vt[Ou]=i.MAX;const P={[zu]:i.ZERO,[Bu]:i.ONE,[Hu]:i.SRC_COLOR,[jo]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[Gu]:i.ONE_MINUS_SRC_COLOR,[Zo]:i.ONE_MINUS_SRC_ALPHA,[$u]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[qu]:i.CONSTANT_COLOR,[ju]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(D,ot,Mt,kt,gt,ct,zt,Yt,fe,le){if(D===ri){_===!0&&(H(i.BLEND),_=!1);return}if(_===!1&&(R(i.BLEND),_=!0),D!==Uu){if(D!==m||le!==M){if((p!==bi||v!==bi)&&(i.blendEquation(i.FUNC_ADD),p=bi,v=bi),le)switch(D){case ss:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.ONE,i.ONE);break;case vc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case ss:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case vc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}x=null,E=null,A=null,T=null,C.set(0,0,0),I=0,m=D,M=le}return}gt=gt||ot,ct=ct||Mt,zt=zt||kt,(ot!==p||gt!==v)&&(i.blendEquationSeparate(vt[ot],vt[gt]),p=ot,v=gt),(Mt!==x||kt!==E||ct!==A||zt!==T)&&(i.blendFuncSeparate(P[Mt],P[kt],P[ct],P[zt]),x=Mt,E=kt,A=ct,T=zt),(Yt.equals(C)===!1||fe!==I)&&(i.blendColor(Yt.r,Yt.g,Yt.b,fe),C.copy(Yt),I=fe),m=D,M=!1}function pt(D,ot){D.side===Cn?H(i.CULL_FACE):R(i.CULL_FACE);let Mt=D.side===je;ot&&(Mt=!Mt),rt(Mt),D.blending===ss&&D.transparent===!1?_t(ri):_t(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const kt=D.stencilWrite;a.setTest(kt),kt&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),ft(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?R(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(D){S!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),S=D)}function st(D){D!==Du?(R(i.CULL_FACE),D!==L&&(D===_c?i.cullFace(i.BACK):D===Iu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),L=D}function Lt(D){D!==U&&(X&&i.lineWidth(D),U=D)}function ft(D,ot,Mt){D?(R(i.POLYGON_OFFSET_FILL),(z!==ot||F!==Mt)&&(i.polygonOffset(ot,Mt),z=ot,F=Mt)):H(i.POLYGON_OFFSET_FILL)}function Gt(D){D?R(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function se(D){D===void 0&&(D=i.TEXTURE0+$-1),G!==D&&(i.activeTexture(D),G=D)}function re(D,ot,Mt){Mt===void 0&&(G===null?Mt=i.TEXTURE0+$-1:Mt=G);let kt=et[Mt];kt===void 0&&(kt={type:void 0,texture:void 0},et[Mt]=kt),(kt.type!==D||kt.texture!==ot)&&(G!==Mt&&(i.activeTexture(Mt),G=Mt),i.bindTexture(D,ot||N[D]),kt.type=D,kt.texture=ot)}function w(){const D=et[G];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function at(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Dt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ut(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function It(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ut(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function dt(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function bt(D){Tt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Tt.copy(D))}function Xt(D){mt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),mt.copy(D))}function Ot(D,ot){let Mt=l.get(ot);Mt===void 0&&(Mt=new WeakMap,l.set(ot,Mt));let kt=Mt.get(D);kt===void 0&&(kt=i.getUniformBlockIndex(ot,D.name),Mt.set(D,kt))}function j(D,ot){const kt=l.get(ot).get(D);c.get(ot)!==kt&&(i.uniformBlockBinding(ot,kt,D.__bindingPointIndex),c.set(ot,kt))}function yt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,et={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,E=null,v=null,A=null,T=null,C=new Zt(0,0,0),I=0,M=!1,S=null,L=null,U=null,z=null,F=null,Tt.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:R,disable:H,bindFramebuffer:Y,drawBuffers:J,useProgram:it,setBlending:_t,setMaterial:pt,setFlipSided:rt,setCullFace:st,setLineWidth:Lt,setPolygonOffset:ft,setScissorTest:Gt,activeTexture:se,bindTexture:re,unbindTexture:w,compressedTexImage2D:y,compressedTexImage3D:V,texImage2D:Ut,texImage3D:dt,updateUBOMapping:Ot,uniformBlockBinding:j,texStorage2D:ut,texStorage3D:It,texSubImage2D:Q,texSubImage3D:at,compressedTexSubImage2D:nt,compressedTexSubImage3D:Dt,scissor:bt,viewport:Xt,reset:yt}}function qg(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,y){return f?new OffscreenCanvas(w,y):Yr("canvas")}function _(w,y,V){let Q=1;const at=re(w);if((at.width>V||at.height>V)&&(Q=V/Math.max(at.width,at.height)),Q<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const nt=Math.floor(Q*at.width),Dt=Math.floor(Q*at.height);u===void 0&&(u=g(nt,Dt));const ut=y?g(nt,Dt):u;return ut.width=nt,ut.height=Dt,ut.getContext("2d").drawImage(w,0,0,nt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+Dt+")."),ut}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){i.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(w,y,V,Q,at=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let nt=y;if(y===i.RED&&(V===i.FLOAT&&(nt=i.R32F),V===i.HALF_FLOAT&&(nt=i.R16F),V===i.UNSIGNED_BYTE&&(nt=i.R8)),y===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.R8UI),V===i.UNSIGNED_SHORT&&(nt=i.R16UI),V===i.UNSIGNED_INT&&(nt=i.R32UI),V===i.BYTE&&(nt=i.R8I),V===i.SHORT&&(nt=i.R16I),V===i.INT&&(nt=i.R32I)),y===i.RG&&(V===i.FLOAT&&(nt=i.RG32F),V===i.HALF_FLOAT&&(nt=i.RG16F),V===i.UNSIGNED_BYTE&&(nt=i.RG8)),y===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RG8UI),V===i.UNSIGNED_SHORT&&(nt=i.RG16UI),V===i.UNSIGNED_INT&&(nt=i.RG32UI),V===i.BYTE&&(nt=i.RG8I),V===i.SHORT&&(nt=i.RG16I),V===i.INT&&(nt=i.RG32I)),y===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),V===i.UNSIGNED_INT&&(nt=i.RGB32UI),V===i.BYTE&&(nt=i.RGB8I),V===i.SHORT&&(nt=i.RGB16I),V===i.INT&&(nt=i.RGB32I)),y===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),V===i.UNSIGNED_INT&&(nt=i.RGBA32UI),V===i.BYTE&&(nt=i.RGBA8I),V===i.SHORT&&(nt=i.RGBA16I),V===i.INT&&(nt=i.RGBA32I)),y===i.RGB&&(V===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),y===i.RGBA){const Dt=at?Xr:de.getTransfer(Q);V===i.FLOAT&&(nt=i.RGBA32F),V===i.HALF_FLOAT&&(nt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(nt=Dt===pe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function v(w,y){let V;return w?y===null||y===Ai||y===Vs?V=i.DEPTH24_STENCIL8:y===An?V=i.DEPTH32F_STENCIL8:y===Gs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ai||y===Vs?V=i.DEPTH_COMPONENT24:y===An?V=i.DEPTH_COMPONENT32F:y===Gs&&(V=i.DEPTH_COMPONENT16),V}function A(w,y){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==hn&&w.minFilter!==Rn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function T(w){const y=w.target;y.removeEventListener("dispose",T),I(y),y.isVideoTexture&&h.delete(y)}function C(w){const y=w.target;y.removeEventListener("dispose",C),S(y)}function I(w){const y=n.get(w);if(y.__webglInit===void 0)return;const V=w.source,Q=d.get(V);if(Q){const at=Q[y.__cacheKey];at.usedTimes--,at.usedTimes===0&&M(w),Object.keys(Q).length===0&&d.delete(V)}n.remove(w)}function M(w){const y=n.get(w);i.deleteTexture(y.__webglTexture);const V=w.source,Q=d.get(V);delete Q[y.__cacheKey],o.memory.textures--}function S(w){const y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let at=0;at<y.__webglFramebuffer[Q].length;at++)i.deleteFramebuffer(y.__webglFramebuffer[Q][at]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const V=w.textures;for(let Q=0,at=V.length;Q<at;Q++){const nt=n.get(V[Q]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(V[Q])}n.remove(w)}let L=0;function U(){L=0}function z(){const w=L;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),L+=1,w}function F(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function $(w,y){const V=n.get(w);if(w.isVideoTexture&&Gt(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&V.__version!==w.version){const Q=w.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(V,w,y);return}}else w.isExternalTexture&&(V.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+y)}function X(w,y){const V=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){N(V,w,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+y)}function tt(w,y){const V=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&V.__version!==w.version){N(V,w,y);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+y)}function k(w,y){const V=n.get(w);if(w.version>0&&V.__version!==w.version){R(V,w,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+y)}const G={[oa]:i.REPEAT,[Ti]:i.CLAMP_TO_EDGE,[aa]:i.MIRRORED_REPEAT},et={[hn]:i.NEAREST,[od]:i.NEAREST_MIPMAP_NEAREST,[ir]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[no]:i.LINEAR_MIPMAP_NEAREST,[Ci]:i.LINEAR_MIPMAP_LINEAR},K={[hd]:i.NEVER,[gd]:i.ALWAYS,[ud]:i.LESS,[fh]:i.LEQUAL,[dd]:i.EQUAL,[md]:i.GEQUAL,[fd]:i.GREATER,[pd]:i.NOTEQUAL};function xt(w,y){if(y.type===An&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Rn||y.magFilter===no||y.magFilter===ir||y.magFilter===Ci||y.minFilter===Rn||y.minFilter===no||y.minFilter===ir||y.minFilter===Ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,G[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,G[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,G[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,et[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,et[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,K[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===hn||y.minFilter!==ir&&y.minFilter!==Ci||y.type===An&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Tt(w,y){let V=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",T));const Q=y.source;let at=d.get(Q);at===void 0&&(at={},d.set(Q,at));const nt=F(y);if(nt!==w.__cacheKey){at[nt]===void 0&&(at[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),at[nt].usedTimes++;const Dt=at[w.__cacheKey];Dt!==void 0&&(at[w.__cacheKey].usedTimes--,Dt.usedTimes===0&&M(y)),w.__cacheKey=nt,w.__webglTexture=at[nt].texture}return V}function mt(w,y,V){return Math.floor(Math.floor(w/V)/y)}function ht(w,y,V,Q){const nt=w.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,V,Q,y.data);else{nt.sort((dt,bt)=>dt.start-bt.start);let Dt=0;for(let dt=1;dt<nt.length;dt++){const bt=nt[Dt],Xt=nt[dt],Ot=bt.start+bt.count,j=mt(Xt.start,y.width,4),yt=mt(bt.start,y.width,4);Xt.start<=Ot+1&&j===yt&&mt(Xt.start+Xt.count-1,y.width,4)===j?bt.count=Math.max(bt.count,Xt.start+Xt.count-bt.start):(++Dt,nt[Dt]=Xt)}nt.length=Dt+1;const ut=i.getParameter(i.UNPACK_ROW_LENGTH),It=i.getParameter(i.UNPACK_SKIP_PIXELS),Ut=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let dt=0,bt=nt.length;dt<bt;dt++){const Xt=nt[dt],Ot=Math.floor(Xt.start/4),j=Math.ceil(Xt.count/4),yt=Ot%y.width,D=Math.floor(Ot/y.width),ot=j,Mt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,yt,D,ot,Mt,V,Q,y.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,It),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ut)}}function N(w,y,V){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);const at=Tt(w,y),nt=y.source;e.bindTexture(Q,w.__webglTexture,i.TEXTURE0+V);const Dt=n.get(nt);if(nt.version!==Dt.__version||at===!0){e.activeTexture(i.TEXTURE0+V);const ut=de.getPrimaries(de.workingColorSpace),It=y.colorSpace===ni?null:de.getPrimaries(y.colorSpace),Ut=y.colorSpace===ni||ut===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let dt=_(y.image,!1,s.maxTextureSize);dt=se(y,dt);const bt=r.convert(y.format,y.colorSpace),Xt=r.convert(y.type);let Ot=E(y.internalFormat,bt,Xt,y.colorSpace,y.isVideoTexture);xt(Q,y);let j;const yt=y.mipmaps,D=y.isVideoTexture!==!0,ot=Dt.__version===void 0||at===!0,Mt=nt.dataReady,kt=A(y,dt);if(y.isDepthTexture)Ot=v(y.format===Xs,y.type),ot&&(D?e.texStorage2D(i.TEXTURE_2D,1,Ot,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,dt.width,dt.height,0,bt,Xt,null));else if(y.isDataTexture)if(yt.length>0){D&&ot&&e.texStorage2D(i.TEXTURE_2D,kt,Ot,yt[0].width,yt[0].height);for(let gt=0,ct=yt.length;gt<ct;gt++)j=yt[gt],D?Mt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,bt,Xt,j.data):e.texImage2D(i.TEXTURE_2D,gt,Ot,j.width,j.height,0,bt,Xt,j.data);y.generateMipmaps=!1}else D?(ot&&e.texStorage2D(i.TEXTURE_2D,kt,Ot,dt.width,dt.height),Mt&&ht(y,dt,bt,Xt)):e.texImage2D(i.TEXTURE_2D,0,Ot,dt.width,dt.height,0,bt,Xt,dt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,Ot,yt[0].width,yt[0].height,dt.depth);for(let gt=0,ct=yt.length;gt<ct;gt++)if(j=yt[gt],y.format!==yn)if(bt!==null)if(D){if(Mt)if(y.layerUpdates.size>0){const zt=Yc(j.width,j.height,y.format,y.type);for(const Yt of y.layerUpdates){const fe=j.data.subarray(Yt*zt/j.data.BYTES_PER_ELEMENT,(Yt+1)*zt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,Yt,j.width,j.height,1,bt,fe)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,dt.depth,bt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,gt,Ot,j.width,j.height,dt.depth,0,j.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,dt.depth,bt,Xt,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,gt,Ot,j.width,j.height,dt.depth,0,bt,Xt,j.data)}else{D&&ot&&e.texStorage2D(i.TEXTURE_2D,kt,Ot,yt[0].width,yt[0].height);for(let gt=0,ct=yt.length;gt<ct;gt++)j=yt[gt],y.format!==yn?bt!==null?D?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,bt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,gt,Ot,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?Mt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,j.width,j.height,bt,Xt,j.data):e.texImage2D(i.TEXTURE_2D,gt,Ot,j.width,j.height,0,bt,Xt,j.data)}else if(y.isDataArrayTexture)if(D){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,Ot,dt.width,dt.height,dt.depth),Mt)if(y.layerUpdates.size>0){const gt=Yc(dt.width,dt.height,y.format,y.type);for(const ct of y.layerUpdates){const zt=dt.data.subarray(ct*gt/dt.data.BYTES_PER_ELEMENT,(ct+1)*gt/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,dt.width,dt.height,1,bt,Xt,zt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,bt,Xt,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,dt.width,dt.height,dt.depth,0,bt,Xt,dt.data);else if(y.isData3DTexture)D?(ot&&e.texStorage3D(i.TEXTURE_3D,kt,Ot,dt.width,dt.height,dt.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,bt,Xt,dt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,dt.width,dt.height,dt.depth,0,bt,Xt,dt.data);else if(y.isFramebufferTexture){if(ot)if(D)e.texStorage2D(i.TEXTURE_2D,kt,Ot,dt.width,dt.height);else{let gt=dt.width,ct=dt.height;for(let zt=0;zt<kt;zt++)e.texImage2D(i.TEXTURE_2D,zt,Ot,gt,ct,0,bt,Xt,null),gt>>=1,ct>>=1}}else if(yt.length>0){if(D&&ot){const gt=re(yt[0]);e.texStorage2D(i.TEXTURE_2D,kt,Ot,gt.width,gt.height)}for(let gt=0,ct=yt.length;gt<ct;gt++)j=yt[gt],D?Mt&&e.texSubImage2D(i.TEXTURE_2D,gt,0,0,bt,Xt,j):e.texImage2D(i.TEXTURE_2D,gt,Ot,bt,Xt,j);y.generateMipmaps=!1}else if(D){if(ot){const gt=re(dt);e.texStorage2D(i.TEXTURE_2D,kt,Ot,gt.width,gt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Xt,dt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,bt,Xt,dt);m(y)&&p(Q),Dt.__version=nt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function R(w,y,V){if(y.image.length!==6)return;const Q=Tt(w,y),at=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+V);const nt=n.get(at);if(at.version!==nt.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);const Dt=de.getPrimaries(de.workingColorSpace),ut=y.colorSpace===ni?null:de.getPrimaries(y.colorSpace),It=y.colorSpace===ni||Dt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,It);const Ut=y.isCompressedTexture||y.image[0].isCompressedTexture,dt=y.image[0]&&y.image[0].isDataTexture,bt=[];for(let ct=0;ct<6;ct++)!Ut&&!dt?bt[ct]=_(y.image[ct],!0,s.maxCubemapSize):bt[ct]=dt?y.image[ct].image:y.image[ct],bt[ct]=se(y,bt[ct]);const Xt=bt[0],Ot=r.convert(y.format,y.colorSpace),j=r.convert(y.type),yt=E(y.internalFormat,Ot,j,y.colorSpace),D=y.isVideoTexture!==!0,ot=nt.__version===void 0||Q===!0,Mt=at.dataReady;let kt=A(y,Xt);xt(i.TEXTURE_CUBE_MAP,y);let gt;if(Ut){D&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,yt,Xt.width,Xt.height);for(let ct=0;ct<6;ct++){gt=bt[ct].mipmaps;for(let zt=0;zt<gt.length;zt++){const Yt=gt[zt];y.format!==yn?Ot!==null?D?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,Yt.width,Yt.height,Ot,Yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,yt,Yt.width,Yt.height,0,Yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,0,0,Yt.width,Yt.height,Ot,j,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt,yt,Yt.width,Yt.height,0,Ot,j,Yt.data)}}}else{if(gt=y.mipmaps,D&&ot){gt.length>0&&kt++;const ct=re(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,kt,yt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(dt){D?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,bt[ct].width,bt[ct].height,Ot,j,bt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,yt,bt[ct].width,bt[ct].height,0,Ot,j,bt[ct].data);for(let zt=0;zt<gt.length;zt++){const fe=gt[zt].image[ct].image;D?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,fe.width,fe.height,Ot,j,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,yt,fe.width,fe.height,0,Ot,j,fe.data)}}else{D?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ot,j,bt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,yt,Ot,j,bt[ct]);for(let zt=0;zt<gt.length;zt++){const Yt=gt[zt];D?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,0,0,Ot,j,Yt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,zt+1,yt,Ot,j,Yt.image[ct])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),nt.__version=at.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function H(w,y,V,Q,at,nt){const Dt=r.convert(V.format,V.colorSpace),ut=r.convert(V.type),It=E(V.internalFormat,Dt,ut,V.colorSpace),Ut=n.get(y),dt=n.get(V);if(dt.__renderTarget=y,!Ut.__hasExternalTextures){const bt=Math.max(1,y.width>>nt),Xt=Math.max(1,y.height>>nt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,It,bt,Xt,y.depth,0,Dt,ut,null):e.texImage2D(at,nt,It,bt,Xt,0,Dt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),ft(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,at,dt.__webglTexture,0,Lt(y)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,at,dt.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(w,y,V){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){const Q=y.depthTexture,at=Q&&Q.isDepthTexture?Q.type:null,nt=v(y.stencilBuffer,at),Dt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=Lt(y);ft(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,nt,y.width,y.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,nt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,nt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,w)}else{const Q=y.textures;for(let at=0;at<Q.length;at++){const nt=Q[at],Dt=r.convert(nt.format,nt.colorSpace),ut=r.convert(nt.type),It=E(nt.internalFormat,Dt,ut,nt.colorSpace),Ut=Lt(y);V&&ft(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,It,y.width,y.height):ft(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ut,It,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,It,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(y.depthTexture);Q.__renderTarget=y,(!Q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);const at=Q.__webglTexture,nt=Lt(y);if(y.depthTexture.format===Ws)ft(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(y.depthTexture.format===Xs)ft(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function it(w){const y=n.get(w),V=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const Q=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){const at=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",at)};Q.addEventListener("dispose",at),y.__depthDisposeCallback=at}y.__boundDepthTexture=Q}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");const Q=w.texture.mipmaps;Q&&Q.length>0?J(y.__webglFramebuffer[0],w):J(y.__webglFramebuffer,w)}else if(V){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),Y(y.__webglDepthbuffer[Q],w,!1);else{const at=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}else{const Q=w.texture.mipmaps;if(Q&&Q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Y(y.__webglDepthbuffer,w,!1);else{const at=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(w,y,V){const Q=n.get(w);y!==void 0&&H(Q.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&it(w)}function P(w){const y=w.texture,V=n.get(w),Q=n.get(y);w.addEventListener("dispose",C);const at=w.textures,nt=w.isWebGLCubeRenderTarget===!0,Dt=at.length>1;if(Dt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,o.memory.textures++),nt){V.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer[ut]=[];for(let It=0;It<y.mipmaps.length;It++)V.__webglFramebuffer[ut][It]=i.createFramebuffer()}else V.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){V.__webglFramebuffer=[];for(let ut=0;ut<y.mipmaps.length;ut++)V.__webglFramebuffer[ut]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let ut=0,It=at.length;ut<It;ut++){const Ut=n.get(at[ut]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&ft(w)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ut=0;ut<at.length;ut++){const It=at[ut];V.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);const Ut=r.convert(It.format,It.colorSpace),dt=r.convert(It.type),bt=E(It.internalFormat,Ut,dt,It.colorSpace,w.isXRRenderTarget===!0),Xt=Lt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,bt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,V.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(V.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),xt(i.TEXTURE_CUBE_MAP,y);for(let ut=0;ut<6;ut++)if(y.mipmaps&&y.mipmaps.length>0)for(let It=0;It<y.mipmaps.length;It++)H(V.__webglFramebuffer[ut][It],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,It);else H(V.__webglFramebuffer[ut],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let ut=0,It=at.length;ut<It;ut++){const Ut=at[ut],dt=n.get(Ut);let bt=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(bt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,dt.__webglTexture),xt(bt,Ut),H(V.__webglFramebuffer,w,Ut,i.COLOR_ATTACHMENT0+ut,bt,0),m(Ut)&&p(bt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ut=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,Q.__webglTexture),xt(ut,y),y.mipmaps&&y.mipmaps.length>0)for(let It=0;It<y.mipmaps.length;It++)H(V.__webglFramebuffer[It],w,y,i.COLOR_ATTACHMENT0,ut,It);else H(V.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,ut,0);m(y)&&p(ut),e.unbindTexture()}w.depthBuffer&&it(w)}function _t(w){const y=w.textures;for(let V=0,Q=y.length;V<Q;V++){const at=y[V];if(m(at)){const nt=x(w),Dt=n.get(at).__webglTexture;e.bindTexture(nt,Dt),p(nt),e.unbindTexture()}}}const pt=[],rt=[];function st(w){if(w.samples>0){if(ft(w)===!1){const y=w.textures,V=w.width,Q=w.height;let at=i.COLOR_BUFFER_BIT;const nt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(w),ut=y.length>1;if(ut)for(let Ut=0;Ut<y.length;Ut++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer);const It=w.texture.mipmaps;It&&It.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Ut=0;Ut<y.length;Ut++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ut]);const dt=n.get(y[Ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,dt,0)}i.blitFramebuffer(0,0,V,Q,0,0,V,Q,at,i.NEAREST),c===!0&&(pt.length=0,rt.length=0,pt.push(i.COLOR_ATTACHMENT0+Ut),w.depthBuffer&&w.resolveDepthBuffer===!1&&(pt.push(nt),rt.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Ut=0;Ut<y.length;Ut++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Ut]);const dt=n.get(y[Ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ut,i.TEXTURE_2D,dt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Lt(w){return Math.min(s.maxSamples,w.samples)}function ft(w){const y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Gt(w){const y=o.render.frame;h.get(w)!==y&&(h.set(w,y),w.update())}function se(w,y){const V=w.colorSpace,Q=w.format,at=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||V!==us&&V!==ni&&(de.getTransfer(V)===pe?(Q!==yn||at!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),y}function re(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=U,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=tt,this.setTextureCube=k,this.rebindTextures=vt,this.setupRenderTarget=P,this.updateRenderTargetMipmap=_t,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=H,this.useMultisampledRTT=ft}function jg(i,t){function e(n,s=ni){let r;const o=de.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===ja)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Za)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ah)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===oh)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===qa)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===An)return i.FLOAT;if(n===js)return i.HALF_FLOAT;if(n===lh)return i.ALPHA;if(n===hh)return i.RGB;if(n===yn)return i.RGBA;if(n===Ws)return i.DEPTH_COMPONENT;if(n===Xs)return i.DEPTH_STENCIL;if(n===Ka)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===uh)return i.RG;if(n===Qa)return i.RG_INTEGER;if(n===tc)return i.RGBA_INTEGER;if(n===Lr||n===Dr||n===Ir||n===Ur)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ir)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ca||n===la||n===ha||n===ua)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===la)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ha)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===da||n===fa||n===pa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===da||n===fa)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ma||n===ga||n===_a||n===xa||n===va||n===ya||n===Ma||n===Sa||n===ba||n===Ea||n===Ta||n===Ca||n===Ra||n===Aa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ga)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===va)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ya)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ba)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ea)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ta)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ca)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ra)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Aa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wa||n===Pa||n===La)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wa)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===La)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Da||n===Ia||n===Ua||n===Na)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ia)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Na)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`;class Jg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Eh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Wn({vertexShader:Zg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new Js(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qg extends fs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Jg,p={},x=e.getContextAttributes();let E=null,v=null;const A=[],T=[],C=new ue;let I=null;const M=new dn;M.viewport=new be;const S=new dn;S.viewport=new be;const L=[M,S],U=new vf;let z=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let R=A[N];return R===void 0&&(R=new Eo,A[N]=R),R.getTargetRaySpace()},this.getControllerGrip=function(N){let R=A[N];return R===void 0&&(R=new Eo,A[N]=R),R.getGripSpace()},this.getHand=function(N){let R=A[N];return R===void 0&&(R=new Eo,A[N]=R),R.getHandSpace()};function $(N){const R=T.indexOf(N.inputSource);if(R===-1)return;const H=A[R];H!==void 0&&(H.update(N.inputSource,N.frame,l||o),H.dispatchEvent({type:N.type,data:N.inputSource}))}function X(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",tt);for(let N=0;N<A.length;N++){const R=T[N];R!==null&&(T[N]=null,A[N].disconnect(R))}z=null,F=null,m.reset();for(const N in p)delete p[N];t.setRenderTarget(E),f=null,d=null,u=null,s=null,v=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(N){l=N},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",X),s.addEventListener("inputsourceschange",tt),x.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,Y=null,J=null;x.depth&&(J=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=x.stencil?Xs:Ws,Y=x.stencil?Vs:Ai);const it={colorFormat:e.RGBA8,depthFormat:J,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(it),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new wi(d.textureWidth,d.textureHeight,{format:yn,type:Pn,depthTexture:new bh(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const H={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new wi(f.framebufferWidth,f.framebufferHeight,{format:yn,type:Pn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(N){for(let R=0;R<N.removed.length;R++){const H=N.removed[R],Y=T.indexOf(H);Y>=0&&(T[Y]=null,A[Y].disconnect(H))}for(let R=0;R<N.added.length;R++){const H=N.added[R];let Y=T.indexOf(H);if(Y===-1){for(let it=0;it<A.length;it++)if(it>=T.length){T.push(H),Y=it;break}else if(T[it]===null){T[it]=H,Y=it;break}if(Y===-1)break}const J=A[Y];J&&J.connect(H)}}const k=new W,G=new W;function et(N,R,H){k.setFromMatrixPosition(R.matrixWorld),G.setFromMatrixPosition(H.matrixWorld);const Y=k.distanceTo(G),J=R.projectionMatrix.elements,it=H.projectionMatrix.elements,vt=J[14]/(J[10]-1),P=J[14]/(J[10]+1),_t=(J[9]+1)/J[5],pt=(J[9]-1)/J[5],rt=(J[8]-1)/J[0],st=(it[8]+1)/it[0],Lt=vt*rt,ft=vt*st,Gt=Y/(-rt+st),se=Gt*-rt;if(R.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(se),N.translateZ(Gt),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),J[10]===-1)N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse);else{const re=vt+Gt,w=P+Gt,y=Lt-se,V=ft+(Y-se),Q=_t*P/w*re,at=pt*P/w*re;N.projectionMatrix.makePerspective(y,V,Q,at,re,w),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function K(N,R){R===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(R.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let R=N.near,H=N.far;m.texture!==null&&(m.depthNear>0&&(R=m.depthNear),m.depthFar>0&&(H=m.depthFar)),U.near=S.near=M.near=R,U.far=S.far=M.far=H,(z!==U.near||F!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,F=U.far),U.layers.mask=N.layers.mask|6,M.layers.mask=U.layers.mask&3,S.layers.mask=U.layers.mask&5;const Y=N.parent,J=U.cameras;K(U,Y);for(let it=0;it<J.length;it++)K(J[it],Y);J.length===2?et(U,M,S):U.projectionMatrix.copy(M.projectionMatrix),xt(N,U,Y)};function xt(N,R,H){H===null?N.matrix.copy(R.matrixWorld):(N.matrix.copy(H.matrixWorld),N.matrix.invert(),N.matrix.multiply(R.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=$s*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(N){c=N,d!==null&&(d.fixedFoveation=N),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(N){return p[N]};let Tt=null;function mt(N,R){if(h=R.getViewerPose(l||o),g=R,h!==null){const H=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Y=!1;H.length!==U.cameras.length&&(U.cameras.length=0,Y=!0);for(let P=0;P<H.length;P++){const _t=H[P];let pt=null;if(f!==null)pt=f.getViewport(_t);else{const st=u.getViewSubImage(d,_t);pt=st.viewport,P===0&&(t.setRenderTargetTextures(v,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(v))}let rt=L[P];rt===void 0&&(rt=new dn,rt.layers.enable(P),rt.viewport=new be,L[P]=rt),rt.matrix.fromArray(_t.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(_t.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(pt.x,pt.y,pt.width,pt.height),P===0&&(U.matrix.copy(rt.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Y===!0&&U.cameras.push(rt)}const J=s.enabledFeatures;if(J&&J.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const P=u.getDepthInformation(H[0]);P&&P.isValid&&P.texture&&m.init(P,s.renderState)}if(J&&J.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let P=0;P<H.length;P++){const _t=H[P].camera;if(_t){let pt=p[_t];pt||(pt=new Eh,p[_t]=pt);const rt=u.getCameraImage(_t);pt.sourceTexture=rt}}}}for(let H=0;H<A.length;H++){const Y=T[H],J=A[H];Y!==null&&J!==void 0&&J.update(Y,R,l||o)}Tt&&Tt(N,R),R.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:R}),g=null}const ht=new Ah;ht.setAnimationLoop(mt),this.setAnimationLoop=function(N){Tt=N},this.dispose=function(){}}}const mi=new Ln,t_=new xe;function e_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,yh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,E,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,E):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===je&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===je&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),E=x.envMap,v=x.envMapRotation;E&&(m.envMap.value=E,mi.copy(v),mi.x*=-1,mi.y*=-1,mi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(mi)),m.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,E){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=E*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===je&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,E){const v=E.program;n.uniformBlockBinding(x,v)}function l(x,E){let v=s[x.id];v===void 0&&(g(x),v=h(x),s[x.id]=v,x.addEventListener("dispose",m));const A=E.program;n.updateUBOMapping(x,A);const T=t.render.frame;r[x.id]!==T&&(d(x),r[x.id]=T)}function h(x){const E=u();x.__bindingPointIndex=E;const v=i.createBuffer(),A=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,v),v}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const E=s[x.id],v=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,C=v.length;T<C;T++){const I=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,S=I.length;M<S;M++){const L=I[M];if(f(L,T,M,A)===!0){const U=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let F=0;for(let $=0;$<z.length;$++){const X=z[$],tt=_(X);typeof X=="number"||typeof X=="boolean"?(L.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,U+F,L.__data)):X.isMatrix3?(L.__data[0]=X.elements[0],L.__data[1]=X.elements[1],L.__data[2]=X.elements[2],L.__data[3]=0,L.__data[4]=X.elements[3],L.__data[5]=X.elements[4],L.__data[6]=X.elements[5],L.__data[7]=0,L.__data[8]=X.elements[6],L.__data[9]=X.elements[7],L.__data[10]=X.elements[8],L.__data[11]=0):(X.toArray(L.__data,F),F+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,E,v,A){const T=x.value,C=E+"_"+v;if(A[C]===void 0)return typeof T=="number"||typeof T=="boolean"?A[C]=T:A[C]=T.clone(),!0;{const I=A[C];if(typeof T=="number"||typeof T=="boolean"){if(I!==T)return A[C]=T,!0}else if(I.equals(T)===!1)return I.copy(T),!0}return!1}function g(x){const E=x.uniforms;let v=0;const A=16;for(let C=0,I=E.length;C<I;C++){const M=Array.isArray(E[C])?E[C]:[E[C]];for(let S=0,L=M.length;S<L;S++){const U=M[S],z=Array.isArray(U.value)?U.value:[U.value];for(let F=0,$=z.length;F<$;F++){const X=z[F],tt=_(X),k=v%A,G=k%tt.boundary,et=k+G;v+=G,et!==0&&A-et<tt.storage&&(v+=A-et),U.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=tt.storage}}}const T=v%A;return T>0&&(v+=A-T),x.__size=v,x.__cache={},this}function _(x){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),E}function m(x){const E=x.target;E.removeEventListener("dispose",m);const v=o.indexOf(E.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class i_{constructor(t={}){const{canvas:e=Id(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const v=this;let A=!1;this._outputColorSpace=ln;let T=0,C=0,I=null,M=-1,S=null;const L=new be,U=new be;let z=null;const F=new Zt(0);let $=0,X=e.width,tt=e.height,k=1,G=null,et=null;const K=new be(0,0,X,tt),xt=new be(0,0,X,tt);let Tt=!1;const mt=new sc;let ht=!1,N=!1;const R=new xe,H=new W,Y=new be,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function vt(){return I===null?k:1}let P=n;function _t(b,O){return e.getContext(b,O)}try{const b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ya}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",kt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),P===null){const O="webgl2";if(P=_t(O,b),P===null)throw _t(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let pt,rt,st,Lt,ft,Gt,se,re,w,y,V,Q,at,nt,Dt,ut,It,Ut,dt,bt,Xt,Ot,j,yt;function D(){pt=new f0(P),pt.init(),Ot=new jg(P,pt),rt=new o0(P,pt,t,Ot),st=new Yg(P,pt),rt.reversedDepthBuffer&&d&&st.buffers.depth.setReversed(!0),Lt=new g0(P),ft=new Ug,Gt=new qg(P,pt,st,ft,rt,Ot,Lt),se=new c0(v),re=new d0(v),w=new Sf(P),j=new s0(P,w),y=new p0(P,w,Lt,j),V=new x0(P,y,w,Lt),dt=new _0(P,rt,Gt),ut=new a0(ft),Q=new Ig(v,se,re,pt,rt,j,ut),at=new e_(v,ft),nt=new kg,Dt=new Gg(pt),Ut=new i0(v,se,re,st,V,f,c),It=new Xg(v,V,rt),yt=new n_(P,Lt,rt,st),bt=new r0(P,pt,Lt),Xt=new m0(P,pt,Lt),Lt.programs=Q.programs,v.capabilities=rt,v.extensions=pt,v.properties=ft,v.renderLists=nt,v.shadowMap=It,v.state=st,v.info=Lt}D();const ot=new Qg(v,P);this.xr=ot,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const b=pt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=pt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(b){b!==void 0&&(k=b,this.setSize(X,tt,!1))},this.getSize=function(b){return b.set(X,tt)},this.setSize=function(b,O,q=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=b,tt=O,e.width=Math.floor(b*k),e.height=Math.floor(O*k),q===!0&&(e.style.width=b+"px",e.style.height=O+"px"),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(X*k,tt*k).floor()},this.setDrawingBufferSize=function(b,O,q){X=b,tt=O,k=q,e.width=Math.floor(b*q),e.height=Math.floor(O*q),this.setViewport(0,0,b,O)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(K)},this.setViewport=function(b,O,q,Z){b.isVector4?K.set(b.x,b.y,b.z,b.w):K.set(b,O,q,Z),st.viewport(L.copy(K).multiplyScalar(k).round())},this.getScissor=function(b){return b.copy(xt)},this.setScissor=function(b,O,q,Z){b.isVector4?xt.set(b.x,b.y,b.z,b.w):xt.set(b,O,q,Z),st.scissor(U.copy(xt).multiplyScalar(k).round())},this.getScissorTest=function(){return Tt},this.setScissorTest=function(b){st.setScissorTest(Tt=b)},this.setOpaqueSort=function(b){G=b},this.setTransparentSort=function(b){et=b},this.getClearColor=function(b){return b.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,q=!0){let Z=0;if(b){let B=!1;if(I!==null){const lt=I.texture.format;B=lt===tc||lt===Qa||lt===Ja}if(B){const lt=I.texture.type,St=lt===Pn||lt===Ai||lt===Gs||lt===Vs||lt===ja||lt===Za,At=Ut.getClearColor(),wt=Ut.getClearAlpha(),Vt=At.r,Pt=At.g,Ct=At.b;St?(g[0]=Vt,g[1]=Pt,g[2]=Ct,g[3]=wt,P.clearBufferuiv(P.COLOR,0,g)):(_[0]=Vt,_[1]=Pt,_[2]=Ct,_[3]=wt,P.clearBufferiv(P.COLOR,0,_))}else Z|=P.COLOR_BUFFER_BIT}O&&(Z|=P.DEPTH_BUFFER_BIT),q&&(Z|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",kt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ut.dispose(),nt.dispose(),Dt.dispose(),ft.dispose(),se.dispose(),re.dispose(),V.dispose(),j.dispose(),yt.dispose(),Q.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Ue),ot.removeEventListener("sessionend",Dn),Qe.stop()};function Mt(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function kt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const b=Lt.autoReset,O=It.enabled,q=It.autoUpdate,Z=It.needsUpdate,B=It.type;D(),Lt.autoReset=b,It.enabled=O,It.autoUpdate=q,It.needsUpdate=Z,It.type=B}function gt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ct(b){const O=b.target;O.removeEventListener("dispose",ct),zt(O)}function zt(b){Yt(b),ft.remove(b)}function Yt(b){const O=ft.get(b).programs;O!==void 0&&(O.forEach(function(q){Q.releaseProgram(q)}),b.isShaderMaterial&&Q.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,q,Z,B,lt){O===null&&(O=J);const St=B.isMesh&&B.matrixWorld.determinant()<0,At=xs(b,O,q,Z,B);st.setMaterial(Z,St);let wt=q.index,Vt=1;if(Z.wireframe===!0){if(wt=y.getWireframeAttribute(q),wt===void 0)return;Vt=2}const Pt=q.drawRange,Ct=q.attributes.position;let $t=Pt.start*Vt,Kt=(Pt.start+Pt.count)*Vt;lt!==null&&($t=Math.max($t,lt.start*Vt),Kt=Math.min(Kt,(lt.start+lt.count)*Vt)),wt!==null?($t=Math.max($t,0),Kt=Math.min(Kt,wt.count)):Ct!=null&&($t=Math.max($t,0),Kt=Math.min(Kt,Ct.count));const te=Kt-$t;if(te<0||te===1/0)return;j.setup(B,Z,At,q,wt);let jt,Jt=bt;if(wt!==null&&(jt=w.get(wt),Jt=Xt,Jt.setIndex(jt)),B.isMesh)Z.wireframe===!0?(st.setLineWidth(Z.wireframeLinewidth*vt()),Jt.setMode(P.LINES)):Jt.setMode(P.TRIANGLES);else if(B.isLine){let Nt=Z.linewidth;Nt===void 0&&(Nt=1),st.setLineWidth(Nt*vt()),B.isLineSegments?Jt.setMode(P.LINES):B.isLineLoop?Jt.setMode(P.LINE_LOOP):Jt.setMode(P.LINE_STRIP)}else B.isPoints?Jt.setMode(P.POINTS):B.isSprite&&Jt.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Jt.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))Jt.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Nt=B._multiDrawStarts,oe=B._multiDrawCounts,Qt=B._multiDrawCount,ve=wt?w.get(wt).bytesPerElement:1,on=ft.get(Z).currentProgram.getUniforms();for(let ge=0;ge<Qt;ge++)on.setValue(P,"_gl_DrawID",ge),Jt.render(Nt[ge]/ve,oe[ge])}else if(B.isInstancedMesh)Jt.renderInstances($t,te,B.count);else if(q.isInstancedBufferGeometry){const Nt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,oe=Math.min(q.instanceCount,Nt);Jt.renderInstances($t,te,oe)}else Jt.render($t,te)};function fe(b,O,q){b.transparent===!0&&b.side===Cn&&b.forceSinglePass===!1?(b.side=je,b.needsUpdate=!0,ki(b,O,q),b.side=ci,b.needsUpdate=!0,ki(b,O,q),b.side=Cn):ki(b,O,q)}this.compile=function(b,O,q=null){q===null&&(q=b),p=Dt.get(q),p.init(O),E.push(p),q.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),b!==q&&b.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const Z=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const lt=B.material;if(lt)if(Array.isArray(lt))for(let St=0;St<lt.length;St++){const At=lt[St];fe(At,q,B),Z.add(At)}else fe(lt,q,B),Z.add(lt)}),p=E.pop(),Z},this.compileAsync=function(b,O,q=null){const Z=this.compile(b,O,q);return new Promise(B=>{function lt(){if(Z.forEach(function(St){ft.get(St).currentProgram.isReady()&&Z.delete(St)}),Z.size===0){B(b);return}setTimeout(lt,10)}pt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let le=null;function Te(b){le&&le(b)}function Ue(){Qe.stop()}function Dn(){Qe.start()}const Qe=new Ah;Qe.setAnimationLoop(Te),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(b){le=b,ot.setAnimationLoop(b),b===null?Qe.stop():Qe.start()},ot.addEventListener("sessionstart",Ue),ot.addEventListener("sessionend",Dn),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(O),O=ot.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,O,I),p=Dt.get(b,E.length),p.init(O),E.push(p),R.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),mt.setFromProjectionMatrix(R,wn,O.reversedDepth),N=this.localClippingEnabled,ht=ut.init(this.clippingPlanes,N),m=nt.get(b,x.length),m.init(),x.push(m),ot.enabled===!0&&ot.isPresenting===!0){const lt=v.xr.getDepthSensingMesh();lt!==null&&Sn(lt,O,-1/0,v.sortObjects)}Sn(b,O,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(G,et),it=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,it&&Ut.addToRenderList(m,b),this.info.render.frame++,ht===!0&&ut.beginShadows();const q=p.state.shadowsArray;It.render(q,b,O),ht===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){const lt=O.cameras;if(B.length>0)for(let St=0,At=lt.length;St<At;St++){const wt=lt[St];li(Z,B,b,wt)}it&&Ut.render(b);for(let St=0,At=lt.length;St<At;St++){const wt=lt[St];Ne(m,b,wt,wt.viewport)}}else B.length>0&&li(Z,B,b,O),it&&Ut.render(b),Ne(m,b,O);I!==null&&C===0&&(Gt.updateMultisampleRenderTarget(I),Gt.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(v,b,O),j.resetDefaultState(),M=-1,S=null,E.pop(),E.length>0?(p=E[E.length-1],ht===!0&&ut.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Sn(b,O,q,Z){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)q=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||mt.intersectsSprite(b)){Z&&Y.setFromMatrixPosition(b.matrixWorld).applyMatrix4(R);const St=V.update(b),At=b.material;At.visible&&m.push(b,St,At,q,Y.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||mt.intersectsObject(b))){const St=V.update(b),At=b.material;if(Z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Y.copy(b.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Y.copy(St.boundingSphere.center)),Y.applyMatrix4(b.matrixWorld).applyMatrix4(R)),Array.isArray(At)){const wt=St.groups;for(let Vt=0,Pt=wt.length;Vt<Pt;Vt++){const Ct=wt[Vt],$t=At[Ct.materialIndex];$t&&$t.visible&&m.push(b,St,$t,q,Y.z,Ct)}}else At.visible&&m.push(b,St,At,q,Y.z,null)}}const lt=b.children;for(let St=0,At=lt.length;St<At;St++)Sn(lt[St],O,q,Z)}function Ne(b,O,q,Z){const B=b.opaque,lt=b.transmissive,St=b.transparent;p.setupLightsView(q),ht===!0&&ut.setGlobalState(v.clippingPlanes,q),Z&&st.viewport(L.copy(Z)),B.length>0&&bn(B,O,q),lt.length>0&&bn(lt,O,q),St.length>0&&bn(St,O,q),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function li(b,O,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Z.id]===void 0&&(p.state.transmissionRenderTarget[Z.id]=new wi(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?js:Pn,minFilter:Ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const lt=p.state.transmissionRenderTarget[Z.id],St=Z.viewport||L;lt.setSize(St.z*v.transmissionResolutionScale,St.w*v.transmissionResolutionScale);const At=v.getRenderTarget(),wt=v.getActiveCubeFace(),Vt=v.getActiveMipmapLevel();v.setRenderTarget(lt),v.getClearColor(F),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),it&&Ut.render(q);const Pt=v.toneMapping;v.toneMapping=oi;const Ct=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),p.setupLightsView(Z),ht===!0&&ut.setGlobalState(v.clippingPlanes,Z),bn(b,q,Z),Gt.updateMultisampleRenderTarget(lt),Gt.updateRenderTargetMipmap(lt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Kt=0,te=O.length;Kt<te;Kt++){const jt=O[Kt],Jt=jt.object,Nt=jt.geometry,oe=jt.material,Qt=jt.group;if(oe.side===Cn&&Jt.layers.test(Z.layers)){const ve=oe.side;oe.side=je,oe.needsUpdate=!0,Qs(Jt,q,Z,Nt,oe,Qt),oe.side=ve,oe.needsUpdate=!0,$t=!0}}$t===!0&&(Gt.updateMultisampleRenderTarget(lt),Gt.updateRenderTargetMipmap(lt))}v.setRenderTarget(At,wt,Vt),v.setClearColor(F,$),Ct!==void 0&&(Z.viewport=Ct),v.toneMapping=Pt}function bn(b,O,q){const Z=O.isScene===!0?O.overrideMaterial:null;for(let B=0,lt=b.length;B<lt;B++){const St=b[B],At=St.object,wt=St.geometry,Vt=St.group;let Pt=St.material;Pt.allowOverride===!0&&Z!==null&&(Pt=Z),At.layers.test(q.layers)&&Qs(At,O,q,wt,Pt,Vt)}}function Qs(b,O,q,Z,B,lt){b.onBeforeRender(v,O,q,Z,B,lt),b.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(v,O,q,Z,b,lt),B.transparent===!0&&B.side===Cn&&B.forceSinglePass===!1?(B.side=je,B.needsUpdate=!0,v.renderBufferDirect(q,O,Z,B,b,lt),B.side=ci,B.needsUpdate=!0,v.renderBufferDirect(q,O,Z,B,b,lt),B.side=Cn):v.renderBufferDirect(q,O,Z,B,b,lt),b.onAfterRender(v,O,q,Z,B,lt)}function ki(b,O,q){O.isScene!==!0&&(O=J);const Z=ft.get(b),B=p.state.lights,lt=p.state.shadowsArray,St=B.state.version,At=Q.getParameters(b,B.state,lt,O,q),wt=Q.getProgramCacheKey(At);let Vt=Z.programs;Z.environment=b.isMeshStandardMaterial?O.environment:null,Z.fog=O.fog,Z.envMap=(b.isMeshStandardMaterial?re:se).get(b.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Vt===void 0&&(b.addEventListener("dispose",ct),Vt=new Map,Z.programs=Vt);let Pt=Vt.get(wt);if(Pt!==void 0){if(Z.currentProgram===Pt&&Z.lightsStateVersion===St)return er(b,At),Pt}else At.uniforms=Q.getUniforms(b),b.onBeforeCompile(At,v),Pt=Q.acquireProgram(At,wt),Vt.set(wt,Pt),Z.uniforms=At.uniforms;const Ct=Z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ct.clippingPlanes=ut.uniform),er(b,At),Z.needsLights=Ft(b),Z.lightsStateVersion=St,Z.needsLights&&(Ct.ambientLightColor.value=B.state.ambient,Ct.lightProbe.value=B.state.probe,Ct.directionalLights.value=B.state.directional,Ct.directionalLightShadows.value=B.state.directionalShadow,Ct.spotLights.value=B.state.spot,Ct.spotLightShadows.value=B.state.spotShadow,Ct.rectAreaLights.value=B.state.rectArea,Ct.ltc_1.value=B.state.rectAreaLTC1,Ct.ltc_2.value=B.state.rectAreaLTC2,Ct.pointLights.value=B.state.point,Ct.pointLightShadows.value=B.state.pointShadow,Ct.hemisphereLights.value=B.state.hemi,Ct.directionalShadowMap.value=B.state.directionalShadowMap,Ct.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ct.spotShadowMap.value=B.state.spotShadowMap,Ct.spotLightMatrix.value=B.state.spotLightMatrix,Ct.spotLightMap.value=B.state.spotLightMap,Ct.pointShadowMap.value=B.state.pointShadowMap,Ct.pointShadowMatrix.value=B.state.pointShadowMatrix),Z.currentProgram=Pt,Z.uniformsList=null,Pt}function tr(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=Nr.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function er(b,O){const q=ft.get(b);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function xs(b,O,q,Z,B){O.isScene!==!0&&(O=J),Gt.resetTextureUnits();const lt=O.fog,St=Z.isMeshStandardMaterial?O.environment:null,At=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:us,wt=(Z.isMeshStandardMaterial?re:se).get(Z.envMap||St),Vt=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Pt=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ct=!!q.morphAttributes.position,$t=!!q.morphAttributes.normal,Kt=!!q.morphAttributes.color;let te=oi;Z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(te=v.toneMapping);const jt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Jt=jt!==void 0?jt.length:0,Nt=ft.get(Z),oe=p.state.lights;if(ht===!0&&(N===!0||b!==S)){const De=b===S&&Z.id===M;ut.setState(Z,b,De)}let Qt=!1;Z.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==oe.state.version||Nt.outputColorSpace!==At||B.isBatchedMesh&&Nt.batching===!1||!B.isBatchedMesh&&Nt.batching===!0||B.isBatchedMesh&&Nt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Nt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Nt.instancing===!1||!B.isInstancedMesh&&Nt.instancing===!0||B.isSkinnedMesh&&Nt.skinning===!1||!B.isSkinnedMesh&&Nt.skinning===!0||B.isInstancedMesh&&Nt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Nt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Nt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Nt.instancingMorph===!1&&B.morphTexture!==null||Nt.envMap!==wt||Z.fog===!0&&Nt.fog!==lt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ut.numPlanes||Nt.numIntersection!==ut.numIntersection)||Nt.vertexAlphas!==Vt||Nt.vertexTangents!==Pt||Nt.morphTargets!==Ct||Nt.morphNormals!==$t||Nt.morphColors!==Kt||Nt.toneMapping!==te||Nt.morphTargetsCount!==Jt)&&(Qt=!0):(Qt=!0,Nt.__version=Z.version);let ve=Nt.currentProgram;Qt===!0&&(ve=ki(Z,O,B));let on=!1,ge=!1,Xn=!1;const _e=ve.getUniforms(),Oe=Nt.uniforms;if(st.useProgram(ve.program)&&(on=!0,ge=!0,Xn=!0),Z.id!==M&&(M=Z.id,ge=!0),on||S!==b){st.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),_e.setValue(P,"projectionMatrix",b.projectionMatrix),_e.setValue(P,"viewMatrix",b.matrixWorldInverse);const ke=_e.map.cameraPosition;ke!==void 0&&ke.setValue(P,H.setFromMatrixPosition(b.matrixWorld)),rt.logarithmicDepthBuffer&&_e.setValue(P,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&_e.setValue(P,"isOrthographic",b.isOrthographicCamera===!0),S!==b&&(S=b,ge=!0,Xn=!0)}if(B.isSkinnedMesh){_e.setOptional(P,B,"bindMatrix"),_e.setOptional(P,B,"bindMatrixInverse");const De=B.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),_e.setValue(P,"boneTexture",De.boneTexture,Gt))}B.isBatchedMesh&&(_e.setOptional(P,B,"batchingTexture"),_e.setValue(P,"batchingTexture",B._matricesTexture,Gt),_e.setOptional(P,B,"batchingIdTexture"),_e.setValue(P,"batchingIdTexture",B._indirectTexture,Gt),_e.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&_e.setValue(P,"batchingColorTexture",B._colorsTexture,Gt));const tn=q.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&dt.update(B,q,ve),(ge||Nt.receiveShadow!==B.receiveShadow)&&(Nt.receiveShadow=B.receiveShadow,_e.setValue(P,"receiveShadow",B.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Oe.envMap.value=wt,Oe.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&O.environment!==null&&(Oe.envMapIntensity.value=O.environmentIntensity),ge&&(_e.setValue(P,"toneMappingExposure",v.toneMappingExposure),Nt.needsLights&&vs(Oe,Xn),lt&&Z.fog===!0&&at.refreshFogUniforms(Oe,lt),at.refreshMaterialUniforms(Oe,Z,k,tt,p.state.transmissionRenderTarget[b.id]),Nr.upload(P,tr(Nt),Oe,Gt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Nr.upload(P,tr(Nt),Oe,Gt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&_e.setValue(P,"center",B.center),_e.setValue(P,"modelViewMatrix",B.modelViewMatrix),_e.setValue(P,"normalMatrix",B.normalMatrix),_e.setValue(P,"modelMatrix",B.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const De=Z.uniformsGroups;for(let ke=0,ys=De.length;ke<ys;ke++){const En=De[ke];yt.update(En,ve),yt.bind(En,ve)}}return ve}function vs(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Ft(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,O,q){const Z=ft.get(b);Z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),ft.get(b.texture).__webglTexture=O,ft.get(b.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:q,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const q=ft.get(b);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0};const Wt=P.createFramebuffer();this.setRenderTarget=function(b,O=0,q=0){I=b,T=O,C=q;let Z=!0,B=null,lt=!1,St=!1;if(b){const wt=ft.get(b);if(wt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(P.FRAMEBUFFER,null),Z=!1;else if(wt.__webglFramebuffer===void 0)Gt.setupRenderTarget(b);else if(wt.__hasExternalTextures)Gt.rebindTextures(b,ft.get(b.texture).__webglTexture,ft.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Ct=b.depthTexture;if(wt.__boundDepthTexture!==Ct){if(Ct!==null&&ft.has(Ct)&&(b.width!==Ct.image.width||b.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(b)}}const Vt=b.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(St=!0);const Pt=ft.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pt[O])?B=Pt[O][q]:B=Pt[O],lt=!0):b.samples>0&&Gt.useMultisampledRTT(b)===!1?B=ft.get(b).__webglMultisampledFramebuffer:Array.isArray(Pt)?B=Pt[q]:B=Pt,L.copy(b.viewport),U.copy(b.scissor),z=b.scissorTest}else L.copy(K).multiplyScalar(k).floor(),U.copy(xt).multiplyScalar(k).floor(),z=Tt;if(q!==0&&(B=Wt),st.bindFramebuffer(P.FRAMEBUFFER,B)&&Z&&st.drawBuffers(b,B),st.viewport(L),st.scissor(U),st.setScissorTest(z),lt){const wt=ft.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+O,wt.__webglTexture,q)}else if(St){const wt=O;for(let Vt=0;Vt<b.textures.length;Vt++){const Pt=ft.get(b.textures[Vt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Vt,Pt.__webglTexture,q,wt)}}else if(b!==null&&q!==0){const wt=ft.get(b.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,wt.__webglTexture,q)}M=-1},this.readRenderTargetPixels=function(b,O,q,Z,B,lt,St,At=0){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(wt=wt[St]),wt){st.bindFramebuffer(P.FRAMEBUFFER,wt);try{const Vt=b.textures[At],Pt=Vt.format,Ct=Vt.type;if(!rt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-Z&&q>=0&&q<=b.height-B&&(b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+At),P.readPixels(O,q,Z,B,Ot.convert(Pt),Ot.convert(Ct),lt))}finally{const Vt=I!==null?ft.get(I).__webglFramebuffer:null;st.bindFramebuffer(P.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(b,O,q,Z,B,lt,St,At=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&St!==void 0&&(wt=wt[St]),wt)if(O>=0&&O<=b.width-Z&&q>=0&&q<=b.height-B){st.bindFramebuffer(P.FRAMEBUFFER,wt);const Vt=b.textures[At],Pt=Vt.format,Ct=Vt.type;if(!rt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const $t=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,$t),P.bufferData(P.PIXEL_PACK_BUFFER,lt.byteLength,P.STREAM_READ),b.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+At),P.readPixels(O,q,Z,B,Ot.convert(Pt),Ot.convert(Ct),0);const Kt=I!==null?ft.get(I).__webglFramebuffer:null;st.bindFramebuffer(P.FRAMEBUFFER,Kt);const te=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Ud(P,te,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,$t),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,lt),P.deleteBuffer($t),P.deleteSync(te),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,q=0){const Z=Math.pow(2,-q),B=Math.floor(b.image.width*Z),lt=Math.floor(b.image.height*Z),St=O!==null?O.x:0,At=O!==null?O.y:0;Gt.setTexture2D(b,0),P.copyTexSubImage2D(P.TEXTURE_2D,q,0,0,St,At,B,lt),st.unbindTexture()};const ne=P.createFramebuffer(),he=P.createFramebuffer();this.copyTextureToTexture=function(b,O,q=null,Z=null,B=0,lt=null){lt===null&&(B!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=B,B=0):lt=0);let St,At,wt,Vt,Pt,Ct,$t,Kt,te;const jt=b.isCompressedTexture?b.mipmaps[lt]:b.image;if(q!==null)St=q.max.x-q.min.x,At=q.max.y-q.min.y,wt=q.isBox3?q.max.z-q.min.z:1,Vt=q.min.x,Pt=q.min.y,Ct=q.isBox3?q.min.z:0;else{const tn=Math.pow(2,-B);St=Math.floor(jt.width*tn),At=Math.floor(jt.height*tn),b.isDataArrayTexture?wt=jt.depth:b.isData3DTexture?wt=Math.floor(jt.depth*tn):wt=1,Vt=0,Pt=0,Ct=0}Z!==null?($t=Z.x,Kt=Z.y,te=Z.z):($t=0,Kt=0,te=0);const Jt=Ot.convert(O.format),Nt=Ot.convert(O.type);let oe;O.isData3DTexture?(Gt.setTexture3D(O,0),oe=P.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Gt.setTexture2DArray(O,0),oe=P.TEXTURE_2D_ARRAY):(Gt.setTexture2D(O,0),oe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,O.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,O.unpackAlignment);const Qt=P.getParameter(P.UNPACK_ROW_LENGTH),ve=P.getParameter(P.UNPACK_IMAGE_HEIGHT),on=P.getParameter(P.UNPACK_SKIP_PIXELS),ge=P.getParameter(P.UNPACK_SKIP_ROWS),Xn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,jt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,jt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Vt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Pt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ct);const _e=b.isDataArrayTexture||b.isData3DTexture,Oe=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const tn=ft.get(b),De=ft.get(O),ke=ft.get(tn.__renderTarget),ys=ft.get(De.__renderTarget);st.bindFramebuffer(P.READ_FRAMEBUFFER,ke.__webglFramebuffer),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,ys.__webglFramebuffer);for(let En=0;En<wt;En++)_e&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.get(b).__webglTexture,B,Ct+En),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ft.get(O).__webglTexture,lt,te+En)),P.blitFramebuffer(Vt,Pt,St,At,$t,Kt,St,At,P.DEPTH_BUFFER_BIT,P.NEAREST);st.bindFramebuffer(P.READ_FRAMEBUFFER,null),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||ft.has(b)){const tn=ft.get(b),De=ft.get(O);st.bindFramebuffer(P.READ_FRAMEBUFFER,ne),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,he);for(let ke=0;ke<wt;ke++)_e?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,tn.__webglTexture,B,Ct+ke):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,tn.__webglTexture,B),Oe?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,De.__webglTexture,lt,te+ke):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,De.__webglTexture,lt),B!==0?P.blitFramebuffer(Vt,Pt,St,At,$t,Kt,St,At,P.COLOR_BUFFER_BIT,P.NEAREST):Oe?P.copyTexSubImage3D(oe,lt,$t,Kt,te+ke,Vt,Pt,St,At):P.copyTexSubImage2D(oe,lt,$t,Kt,Vt,Pt,St,At);st.bindFramebuffer(P.READ_FRAMEBUFFER,null),st.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Oe?b.isDataTexture||b.isData3DTexture?P.texSubImage3D(oe,lt,$t,Kt,te,St,At,wt,Jt,Nt,jt.data):O.isCompressedArrayTexture?P.compressedTexSubImage3D(oe,lt,$t,Kt,te,St,At,wt,Jt,jt.data):P.texSubImage3D(oe,lt,$t,Kt,te,St,At,wt,Jt,Nt,jt):b.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,lt,$t,Kt,St,At,Jt,Nt,jt.data):b.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,lt,$t,Kt,jt.width,jt.height,Jt,jt.data):P.texSubImage2D(P.TEXTURE_2D,lt,$t,Kt,St,At,Jt,Nt,jt);P.pixelStorei(P.UNPACK_ROW_LENGTH,Qt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ve),P.pixelStorei(P.UNPACK_SKIP_PIXELS,on),P.pixelStorei(P.UNPACK_SKIP_ROWS,ge),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xn),lt===0&&O.generateMipmaps&&P.generateMipmap(oe),st.unbindTexture()},this.initRenderTarget=function(b){ft.get(b).__webglFramebuffer===void 0&&Gt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Gt.setTextureCube(b,0):b.isData3DTexture?Gt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Gt.setTexture2DArray(b,0):Gt.setTexture2D(b,0),st.unbindTexture()},this.resetState=function(){T=0,C=0,I=null,st.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}}const ce={world:{size:39e3,bound:18500,seaLevel:0,terrainStep:8,seed:1968,chunkSize:256,viewRadius:1160,colliderRadius:110,fogNear:260,fogFar:1120},sky:{zenith:3108024,horizon:13820393,haze:14272932,sunDisc:16774360,cloudLit:16776178,cloudShadow:10465990,coverage:.22,cirrus:.14,altitude:1500,thickness:1e3,wind:[.0055,.003],extinction:.0038,lightAbsorb:2.5,lightStep:300,hazeStrength:.5},player:{walkSpeed:1.95,runSpeed:4.8,jumpVelocity:6.2,gravity:-24,fallGravityMultiplier:1.25,lowJumpGravityMultiplier:1.35,turnRate:12,flySpeed:16.7,flySprint:33.3,flyClimb:9},look:{maxYaw:1.5,maxPitchDown:.6,torsoShare:.22,torsoMax:.3,neckShare:.36,neckPitchShare:.35,yawRate:8,pitchRate:9},camera:{distance:5.6,minDistance:3,maxDistance:12,pitch:.18,pitchMin:-.9,pitchMax:1.15,eyeHeight:1.6,shoulder:.22,collisionPad:.25},network:{snapshotRate:20,inputRate:30,interpolation:10},hud:{radarRange:110,radarHz:24,bannerSeconds:3.2,subtitleSeconds:4.6}},s_=[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"},{urls:"stun:stun2.l.google.com:19302"}];class r_{constructor(t,e){this.canvas=t,this.sensitivity=e;const n=(l,h)=>{const u=h;window.addEventListener(l,u),this.disposers.push(()=>window.removeEventListener(l,u))};n("keydown",l=>{this.enabled&&(l.code==="Space"&&l.preventDefault(),!l.repeat&&l.code==="Space"&&(this.state.jumpQueued=!0),!l.repeat&&l.code==="F2"&&(l.preventDefault(),this.state.flyQueued=!0),this.keys.add(l.code))}),n("keyup",l=>this.keys.delete(l.code)),n("blur",()=>this.keys.clear());const s=(l,h)=>{const u=h;t.addEventListener(l,u),this.disposers.push(()=>t.removeEventListener(l,u))};s("pointerdown",l=>{if(this.enabled){l.pointerType==="mouse"&&!this.pointerLocked&&this.requestLock(),this.draggingPointer=l.pointerId,this.lastDrag={x:l.clientX,y:l.clientY};try{t.setPointerCapture(l.pointerId)}catch{}}}),s("pointermove",l=>{if(this.enabled){if(this.pointerLocked){this.cameraDrag.x+=(l.movementX||0)*this.sensitivity,this.cameraDrag.y+=(l.movementY||0)*this.sensitivity;return}this.draggingPointer===l.pointerId&&(this.cameraDrag.x+=(l.clientX-this.lastDrag.x)*this.sensitivity,this.cameraDrag.y+=(l.clientY-this.lastDrag.y)*this.sensitivity,this.lastDrag={x:l.clientX,y:l.clientY})}});const r=l=>{this.draggingPointer===l.pointerId&&(this.draggingPointer=null)};s("pointerup",r),s("pointercancel",r);const a=l=>{this.enabled&&(l.preventDefault(),this.cameraZoom+=Math.sign(l.deltaY))};t.addEventListener("wheel",a,{passive:!1}),this.disposers.push(()=>t.removeEventListener("wheel",a));const c=()=>{const l=document,h=(l.pointerLockElement??l.webkitPointerLockElement)===t;if(h!==this.pointerLocked){if(this.pointerLocked=h,this.cameraDrag.x=0,this.cameraDrag.y=0,h){if(this.draggingPointer!==null)try{t.releasePointerCapture?.(this.draggingPointer)}catch{}this.draggingPointer=null}for(const u of[...this.lockListeners])u(h)}};document.addEventListener("pointerlockchange",c),document.addEventListener("webkitpointerlockchange",c),this.disposers.push(()=>{document.removeEventListener("pointerlockchange",c),document.removeEventListener("webkitpointerlockchange",c)})}canvas;sensitivity;state={moveX:0,moveZ:0,run:!1,jumpQueued:!1,jumpHeld:!1,descend:!1,flyQueued:!1};touch={x:0,y:0,run:!1,jumpQueued:!1,jumpHeld:!1};cameraDrag={x:0,y:0};cameraZoom=0;pointerLocked=!1;enabled=!0;pauseQueued=!1;keys=new Set;disposers=[];draggingPointer=null;lastDrag={x:0,y:0};lockListeners=[];padPausePrev=!1;requestLock(){if(this.pointerLocked||!this.enabled)return;const t=this.canvas;try{const e=typeof t.requestPointerLock=="function"?t.requestPointerLock():t.webkitRequestPointerLock?.();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}exitLock(){if(!this.pointerLocked)return;const t=document;try{typeof t.exitPointerLock=="function"?t.exitPointerLock():t.webkitExitPointerLock?.()}catch{}}onLockChange(t){return this.lockListeners.push(t),()=>{const e=this.lockListeners.indexOf(t);e>=0&&this.lockListeners.splice(e,1)}}setEnabled(t){this.enabled=t,t?this.padPausePrev=!0:(this.keys.clear(),this.draggingPointer=null,this.cameraDrag.x=0,this.cameraDrag.y=0,this.cameraZoom=0,this.touch.x=0,this.touch.y=0,this.touch.run=!1,this.touch.jumpQueued=!1,this.touch.jumpHeld=!1,this.state.moveX=0,this.state.moveZ=0,this.state.run=!1,this.state.jumpQueued=!1,this.state.jumpHeld=!1,this.state.descend=!1,this.state.flyQueued=!1,this.pauseQueued=!1)}poll(t,e){const n=this.keys;let s=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyS")||n.has("ArrowDown")?1:0)-(n.has("KeyW")||n.has("ArrowUp")?1:0);const o=navigator.getGamepads?.()[0]??navigator.getGamepads?.().find(Boolean);if(o){const l=d=>Math.abs(d)<.18?0:d;s+=l(o.axes[0]??0),r+=l(o.axes[1]??0);const h=l(o.axes[2]??0),u=l(o.axes[3]??0);(h||u)&&e(h*240*t*this.sensitivity,u*240*t*this.sensitivity),o.buttons[0]?.pressed&&(this.state.jumpQueued=!0)}const a=!!o?.buttons[9]?.pressed;a&&!this.padPausePrev&&(this.pauseQueued=!0),this.padPausePrev=a,s+=this.touch.x,r+=this.touch.y;const c=Math.hypot(s,r);c>1&&(s/=c,r/=c),this.state.moveX=s,this.state.moveZ=r,this.state.run=n.has("ShiftLeft")||n.has("ShiftRight")||this.touch.run||!!o?.buttons[7]?.pressed,this.touch.jumpQueued&&(this.state.jumpQueued=!0,this.touch.jumpQueued=!1),this.state.jumpHeld=n.has("Space")||this.touch.jumpHeld||!!o?.buttons[0]?.pressed,this.state.descend=n.has("KeyC")||n.has("ControlLeft")||n.has("ControlRight"),(this.cameraDrag.x||this.cameraDrag.y)&&(e(this.cameraDrag.x,this.cameraDrag.y),this.cameraDrag.x=0,this.cameraDrag.y=0)}consumeJump(){const t=this.state.jumpQueued;return this.state.jumpQueued=!1,t}consumeFly(){const t=this.state.flyQueued;return this.state.flyQueued=!1,t}consumePause(){const t=this.pauseQueued;return this.pauseQueued=!1,t}dispose(){this.exitLock(),this.disposers.forEach(t=>t()),this.disposers=[],this.lockListeners=[]}}class o_{constructor(t,e){this.input=e,this.root=document.createElement("div"),this.root.className="touch-controls",this.root.innerHTML=`
      <div class="joy-base"><div class="joy-knob"></div></div>
      <div class="touch-btns">
        <button class="tbtn tbtn-run" aria-label="Run">RUN</button>
        <button class="tbtn tbtn-jump" aria-label="Jump">JUMP</button>
      </div>`,t.appendChild(this.root);const n=this.root.querySelector(".joy-base");this.knob=this.root.querySelector(".joy-knob"),this.runBtn=this.root.querySelector(".tbtn-run");const s=d=>Math.max(12,d.width*.3),r=(d,f)=>{this.knob.style.transform=`translate(calc(-50% + ${d}px), calc(-50% + ${f}px))`},o=d=>{const f=n.getBoundingClientRect(),g=s(f);let _=d.clientX-(f.left+f.width/2),m=d.clientY-(f.top+f.height/2);const p=Math.hypot(_,m);p>g&&(_=_/p*g,m=m/p*g),r(_,m),this.input.touch.x=_/g,this.input.touch.y=m/g},a=d=>{this.joyId===d&&(this.joyId=null,this.input.touch.x=0,this.input.touch.y=0,r(0,0))},c=(d,f,g)=>{d.addEventListener(f,g),this.disposers.push(()=>d.removeEventListener(f,g))};c(n,"pointerdown",d=>{this.joyId=d.pointerId,n.setPointerCapture(d.pointerId),o(d)}),c(n,"pointermove",d=>{this.joyId===d.pointerId&&o(d)}),c(n,"pointerup",d=>a(d.pointerId)),c(n,"pointercancel",d=>a(d.pointerId)),c(this.runBtn,"pointerdown",d=>{d.preventDefault(),this.input.touch.run=!0,this.runBtn.classList.add("active")});const l=()=>{this.input.touch.run=!1,this.runBtn.classList.remove("active")};c(this.runBtn,"pointerup",l),c(this.runBtn,"pointercancel",l),c(this.runBtn,"pointerleave",l);const h=this.root.querySelector(".tbtn-jump");c(h,"pointerdown",d=>{d.preventDefault(),this.input.touch.jumpQueued=!0,this.input.touch.jumpHeld=!0});const u=()=>{this.input.touch.jumpHeld=!1};c(h,"pointerup",u),c(h,"pointercancel",u),c(h,"pointerleave",u),this.root.addEventListener("contextmenu",d=>d.preventDefault())}input;root;disposers=[];knob;runBtn;joyId=null;setEnabled(t){t||(this.joyId=null,this.input.touch.x=0,this.input.touch.y=0,this.input.touch.run=!1,this.input.touch.jumpHeld=!1,this.input.touch.jumpQueued=!1,this.knob.style.transform="translate(-50%, -50%)",this.runBtn.classList.remove("active")),this.root.style.display=t?"":"none"}dispose(){this.disposers.forEach(t=>t()),this.root.remove()}}function Ih(i,t,e,n){const s=Math.sin(e),r=Math.cos(e);return n.set(-t*s-i*r,0,-t*r+i*s),n.lengthSq()>1&&n.normalize(),n}function xl(i,t,e,n,s,r,o,a){const l=a.base??0,h=a.minX-.02,u=a.maxX+.02,d=l-.02,f=a.height+.02,g=a.minZ-.02,_=a.maxZ+.02;let m=0,p=o;const x=(E,v,A,T)=>{if(Math.abs(v)<1e-9)return E>=A&&E<=T;let C=(A-E)/v,I=(T-E)/v;if(C>I){const M=C;C=I,I=M}return C>m&&(m=C),I<p&&(p=I),m<=p};return!x(i,n,h,u)||!x(t,s,d,f)||!x(e,r,g,_)?1/0:m}class a_{yaw=Math.PI;pitch=ce.camera.pitch;distance=ce.camera.distance;colliders;groundAt;pos=new W;look=new W;desiredPos=new W;desiredLook=new W;constructor(t=[],e=null){this.colliders=t,this.groundAt=e}applyDrag(t,e){this.yaw-=t*.005,this.pitch=ii.clamp(this.pitch+e*.005,ce.camera.pitchMin,ce.camera.pitchMax)}applyZoom(t){this.distance=ii.clamp(this.distance+t*.9,ce.camera.minDistance,ce.camera.maxDistance)}reset(){this.yaw=Math.PI,this.pitch=ce.camera.pitch,this.distance=ce.camera.distance}moveToWorld(t,e,n){return Ih(t,e,this.yaw,n)}update(t,e,n,s=!1){const r=ce.camera,o=Math.cos(this.pitch),a=Math.sin(this.pitch),c=Math.sin(this.yaw),l=Math.cos(this.yaw),h=-l,u=c,d=e.y+r.eyeHeight,f=t,g=f.isPerspectiveCamera?f.aspect:16/9,_=f.isPerspectiveCamera?ii.degToRad(f.fov):Math.PI/3,m=Math.tan(_*.5),p=r.shoulder*ii.clamp((g-.35)/1.15,.4,1);let x=this.distance;for(let v=0;v<3;v++){const A=x*o*m*g;let T=p*A;const C=e.x,I=e.z;if(this.colliders.length&&T>1e-4){let ht=1/0;for(const N of this.colliders){const R=xl(C,d,I,h,0,u,T,N);R<ht&&(ht=R)}ht<T&&(T=Math.max(0,ht-r.collisionPad))}const M=C+h*T,S=I+u*T,L=M-c*o*x;let U=d+a*x;const z=S-l*o*x;let F=d;const $=Math.max(.4,ce.world.seaLevel+.3,this.groundAt?this.groundAt(L,z)+.45:.4);if(U<$&&(F+=$-U,U=$),this.desiredLook.set(M,F,S),this.desiredPos.set(L,U,z),this.colliders.length===0)break;const X=L-M,tt=U-F,k=z-S,G=Math.hypot(X,tt,k);if(G<1e-6)break;const et=X/G,K=tt/G,xt=k/G;let Tt=1/0;for(const ht of this.colliders){const N=xl(M,F,S,et,K,xt,G,ht);N<Tt&&(Tt=N)}if(Tt>=G)break;const mt=Math.max(.05,Tt-r.collisionPad);if(mt>=x-1e-4)break;x=mt}const E=x<this.distance-.01;s?(this.pos.copy(this.desiredPos),this.look.copy(this.desiredLook)):(this.pos.lerp(this.desiredPos,E?1:1-Math.exp(-12*n)),this.look.lerp(this.desiredLook,1-Math.exp(-18*n))),t.position.copy(this.pos),t.lookAt(this.look)}}const Ve=120,c_=[[-19500,-9e3],[-12e3,-7700],[-9e3,-6800],[-7e3,-6050],[-6e3,-5600],[-4800,-5450],[-3800,-4800],[-2800,-4050],[-1800,-3250],[-1e3,-2750],[0,-1750],[1500,-1120],[3200,-750],[4600,-560],[5600,-600],[6300,-850],[7500,-1300],[8400,-1380],[9800,-1e3],[10800,-650],[13e3,50],[16e3,550],[19500,900]];function Ke(i){const t=c_,e=t.length;if(i<=t[0][0]){const[u,d]=t[0],[f,g]=t[1];return d+(i-u)/(f-u)*(g-d)}if(i>=t[e-1][0]){const[u,d]=t[e-2],[f,g]=t[e-1];return g+(i-f)/(f-u)*(g-d)}let n=0;for(;n<e-2&&t[n+1][0]<i;)n++;const s=t[Math.max(0,n-1)],r=t[n],o=t[n+1],a=t[Math.min(e-1,n+2)],c=(i-r[0])/(o[0]-r[0]),l=c*c,h=l*c;return .5*(2*r[1]+(-s[1]+o[1])*c+(2*s[1]-5*r[1]+4*o[1]-a[1])*l+(-s[1]+3*r[1]-3*o[1]+a[1])*h)}const Hn={x:10,z:60,yaw:Math.PI},Io={x:0,z:42,clear:222},l_=4.7,pn=[{id:"tahrir",name:"Tahrir Square",x:0,z:0,radius:320,elevation:4.74,style:"civic",block:96,angle:0,density:.55,lots:2,blurb:"The beating heart of east Baghdad — Freedom Monument and the plaza where every patrol starts."},{id:"saadoon",name:"Al-Saadoon",x:960,z:640,radius:1060,elevation:4.74,style:"midrise",block:92,angle:.06,density:.82,blurb:"Commercial quarter east of Tahrir Square — mid-rise offices, cafés and busy cross streets."},{id:"rusafa",name:"Rusafa",x:-1488,z:-1225,radius:1850,elevation:4.76,style:"old",block:58,angle:.1,density:.86,blurb:"Historic east-bank quarter of Abbasid palaces, book markets and narrow shaded lanes."},{id:"karkh",name:"Al-Karkh",x:-2418,z:1447,radius:2350,elevation:4.78,style:"civic",block:120,angle:0,density:.6,lots:1,blurb:"West-bank government quarter — the Green Zone, palaces and broad ceremonial avenues."},{id:"karrada",name:"Karrada",x:1860,z:3228,radius:2500,elevation:4.72,style:"midrise",block:88,angle:.08,density:.8,blurb:"Dense peninsula district inside the Tigris bend — apartment blocks, bakeries and riverside cafés."},{id:"adhamiya",name:"Adhamiya",x:-4186,z:-4787,radius:1700,elevation:4.68,style:"old",block:58,angle:-.12,density:.82,blurb:"North-east old town around the Abu Hanifa Mosque, facing Kadhimiya across the Tigris."},{id:"kadhimiya",name:"Kadhimiya",x:-6883,z:-5677,radius:2150,elevation:4.7,style:"old",block:58,angle:.14,density:.86,blurb:"North-west holy city quarter surrounding the golden-domed Kadhimiya Shrine."},{id:"mansour",name:"Al-Mansour",x:-7162,z:1336,radius:2800,elevation:4.82,style:"modern",block:130,angle:.06,density:.62,blurb:"West Baghdad district of towers, embassies and wide boulevards around Baghdad Tower."},{id:"hurriya",name:"Al-Hurriya",x:-9673,z:-6011,radius:2250,elevation:4.74,style:"dense",block:64,angle:-.1,density:.8,blurb:"North-western residential sprawl of tight streets and neighbourhood markets."},{id:"sadr",name:"Sadr City",x:5209,z:-7013,radius:4100,elevation:4.68,style:"dense",block:64,angle:.04,density:.86,blurb:"Sprawling north-eastern grid of tight streets and bustling neighbourhood markets."},{id:"newbaghdad",name:"New Baghdad",x:6325,z:1225,radius:2500,elevation:4.76,style:"modern",block:130,angle:.09,density:.64,blurb:"Eastern commercial quarter of mid-rise offices, malls and apartment blocks."},{id:"zawra",name:"Zawra Park",x:-4465,z:334,radius:900,elevation:4.8,style:"park",block:60,angle:0,density:.05,blurb:"The capital’s green lung — lawns, a great fountain and the Victory Arch parade ground."},{id:"jadriya",name:"Al-Jadriya",x:-2697,z:6234,radius:1900,elevation:4.72,style:"villa",block:72,angle:.1,density:.58,blurb:"Riverside university district on the west bank, home to the Baghdad University campus."},{id:"dora",name:"Al-Dora",x:-1767,z:10687,radius:2800,elevation:4.7,style:"villa",block:72,angle:-.07,density:.52,blurb:"Southern residential and industrial district along the Tigris refinery road."},{id:"airport",name:"Baghdad Airport",x:-16370,z:7458,radius:2900,elevation:5.4,style:"airport",block:60,angle:0,density:.05,blurb:"Western gateway — 4 km runway, terminal hall and control tower on the desert plateau."},{id:"yarmouk",name:"Al-Yarmouk",x:-5302,z:3228,radius:2100,elevation:4.8,style:"modern",block:120,angle:.05,density:.6,blurb:"West-baghdad residential and commercial quarter beside the airport expressway."},{id:"bayaa",name:"Al-Bayaa",x:-1581,z:5121,radius:1750,elevation:4.72,style:"dense",block:64,angle:.12,density:.78,blurb:"Busy south-western neighbourhood of crowded markets and apartment rooftops."},{id:"saidiya",name:"Al-Saidiya",x:-186,z:8238,radius:1800,elevation:4.72,style:"dense",block:64,angle:-.08,density:.74,blurb:"Southern district on the east bank where the Tigris bends toward Dora."},{id:"zafaraniya",name:"Al-Zafaraniya",x:4930,z:6791,radius:2650,elevation:4.72,style:"dense",block:64,angle:.06,density:.78,blurb:"South-eastern working-class sprawl of long avenues and packed housing blocks."},{id:"shula",name:"Al-Shula",x:-7627,z:-3451,radius:1650,elevation:4.76,style:"dense",block:62,angle:-.1,density:.8,blurb:"North-west residential district between Kadhimiya and Hurriya."},{id:"shaab",name:"Al-Sha’ab",x:744,z:-2338,radius:1750,elevation:4.74,style:"dense",block:64,angle:.11,density:.8,blurb:"North-east district of stadiums, colleges and family neighbourhoods."},{id:"andalus",name:"Al-Andalus",x:-6697,z:2115,radius:1600,elevation:4.82,style:"villa",block:72,angle:.04,density:.58,blurb:"Leafy west-baghdad villa quarter between Al-Mansour and Al-Yarmouk."}];function Uh(i){if(i.lots)return i.lots;switch(i.style){case"old":case"dense":case"bazaar":return 3;case"midrise":case"modern":case"villa":return 2;case"civic":return 1;default:return 1}}const h_=5.3,vl=Ve+95;function gi(i,t,e,n){const s=Ke(e);return{id:i,name:t,z:e,westX:Math.round(s-vl),eastX:Math.round(s+vl),width:n,elevation:h_,pad:90}}const Qr=[gi("shuhada","Al-Shuhada Bridge",-1700,24),gi("aimma","Al-A'imma Bridge",-3600,24),gi("sarafiya","Al-Sarafiya Bridge",-4700,28),gi("jumhuriya","Al-Jumhuriya Bridge",-900,26),gi("sinak","Al-Sinak Bridge",0,28),gi("jadriya","Al-Jadriya Bridge",6400,26),gi("dora","Al-Dora Bridge",10800,24)],u_=1800,Tr={high:{steps:12,octaves:5},balanced:{steps:8,octaves:4},performance:{steps:5,octaves:3}},d_=`
varying vec3 vDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  // View ray from the eye to this dome vertex: the shader works purely in
  // direction space, so the dome reads as sky at infinity.
  vDir = wp.xyz - cameraPosition;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,f_=`
varying vec3 vDir;

uniform vec3 uSunDir;
uniform vec3 uZenith;
uniform vec3 uHorizon;
uniform vec3 uHaze;
uniform vec3 uSunDisc;
uniform vec3 uCloudLit;
uniform vec3 uCloudShadow;
uniform vec2 uWind;
uniform float uTime;
uniform float uCoverage;
uniform float uCirrus;
uniform float uAltitude;
uniform float uThickness;
uniform float uExtinction;
uniform float uLightAbsorb;
uniform float uLightStep;
uniform float uHazeStrength;
uniform int uSteps;
uniform int uOctaves;

const int MAX_STEPS = 12;
const float CLOUD_SCALE = 0.00042;   // 1 noise cell ~ 2.4 km
const float REACH = 42000.0;         // stop marching far past the horizon

float hash21(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p, int oct) {
  float s = 0.0, a = 0.5, norm = 0.0;
  for (int i = 0; i < 5; i++) {
    if (i >= oct) break;
    s += a * vnoise(p);
    norm += a;
    p = p * 2.03 + vec2(11.7, 5.3);
    a *= 0.5;
  }
  return s / max(norm, 1e-4);
}

// --- true 3D noise: a cloud has to billow in Y, not be a 2D footprint
// extruded upward (that reads as stacked boxes, however it is clipped). ---
float hash31(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float vnoise3(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  vec3 u = f * f * (3.0 - 2.0 * f);
  float n000 = hash31(i);
  float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
  return mix(mix(mix(n000, n100, u.x), mix(n010, n110, u.x), u.y),
             mix(mix(n001, n101, u.x), mix(n011, n111, u.x), u.y), u.z);
}

float fbm3(vec3 p, int oct) {
  float s = 0.0, a = 0.5, norm = 0.0;
  for (int i = 0; i < 5; i++) {
    if (i >= oct) break;
    s += a * vnoise3(p);
    norm += a;
    p = p * 2.07 + vec3(11.7, 5.3, 2.9);
    a *= 0.5;
  }
  return s / max(norm, 1e-4);
}

/** Cloud density at a camera-relative point in metres. */
float density(vec3 p) {
  float h = clamp((p.y - uAltitude) / uThickness, 0.0, 1.0);
  // Flat condensation base, rounding off toward the top: hgrad reaches zero
  // at both ends, so the mass closes itself instead of being chopped by the
  // slab bounds.
  float hgrad = smoothstep(0.0, 0.08, h) * (1.0 - h * h * h);
  if (hgrad <= 0.004) return 0.0;

  vec3 q = p * CLOUD_SCALE + vec3(uWind.x, 0.0, uWind.y) * uTime;

  // Shifting the threshold with coverage is what makes Iraq mostly empty:
  // high thresholds mean only the strongest noise cells reach cloud.
  float shape = fbm3(q, uOctaves) * hgrad - mix(0.78, 0.30, uCoverage);
  if (shape <= 0.0) return 0.0;
  // Ragged fringes: a finer 3D noise bites into the contour, and the fade
  // term makes clouds thinner toward their edges instead of solid blocks.
  float er = fbm3(q * 3.1 + 11.7, 2);
  shape -= (1.0 - hgrad) * 0.08 + (er - 0.5) * 0.30;
  return max(shape, 0.0) * 3.6;
}

/** Thin high cirrus streaks on a single flat layer (no march). */
float cirrusField(vec3 ro, vec3 dir) {
  float t = 5200.0 / max(dir.y, 0.02);
  vec2 q = (ro.xz + dir.xz * t) * 0.00022 + uWind * uTime * 2.2;
  // Stretch along the wind axis so the streaks read as high-altitude ice.
  float s = fbm(vec2(q.x * 0.5, q.y * 2.1), 3);
  return smoothstep(0.50, 0.76, s);
}

void main() {
  vec3 dir = normalize(vDir);
  float up = max(dir.y, 0.0);

  // Clear-sky gradient + dust band at the horizon.
  vec3 sky = mix(uZenith, uHorizon, pow(1.0 - up, 3.2));
  sky = mix(sky, uHaze, pow(1.0 - up, 11.0) * uHazeStrength);

  // Sun: tight disc plus a wide warm halo (Iraq sun is harsh and white).
  float sd = max(dot(dir, uSunDir), 0.0);
  sky += uSunDisc * (pow(sd, 5200.0) * 18.0 + pow(sd, 24.0) * 0.18);

  vec3 ro = cameraPosition;
  vec3 col = sky;
  float alpha = 0.0;
  vec3 cloudCol = vec3(0.0);

  if (dir.y > 0.012 && uCoverage > 0.005) {
    float t0 = max((uAltitude - ro.y) / dir.y, 0.0);
    float t1 = min((uAltitude + uThickness - ro.y) / dir.y, REACH);
    // Cheap rejection first: an Iraqi sky is empty most of the time, so test
    // the field at slab mid-height and skip the whole march when the ray
    // clearly misses every cloud (2 octaves instead of uSteps × 5).
    vec3 midQ = (ro + dir * ((t0 + t1) * 0.5)) * CLOUD_SCALE + vec3(uWind.x, 0.0, uWind.y) * uTime;
    if (t1 > t0 && fbm3(midQ, 2) - mix(0.78, 0.30, uCoverage) > -0.04) {
      float dt = (t1 - t0) / float(uSteps);
      // Jitter the first sample by pixel so banding turns into fine grain.
      float jitter = hash21(gl_FragCoord.xy);
      float trans = 1.0;
      for (int i = 0; i < MAX_STEPS; i++) {
        if (i >= uSteps) break;
        vec3 p = ro + dir * (t0 + (float(i) + jitter) * dt);
        float d = density(p);
        if (d > 0.002) {
          // Two taps toward the sun approximate self-shadowing: how much
          // cloud sits between this sample and the sun.
          float tau = (density(p + uSunDir * uLightStep) +
                       0.6 * density(p + uSunDir * (uLightStep * 2.4))) * uExtinction * uLightStep;
          float lit = exp(-tau * uLightAbsorb);
          // Tops catch more light than bases (cheap vertical gradient).
          float h = clamp((p.y - uAltitude) / uThickness, 0.0, 1.0);
          lit *= mix(0.38, 1.1, h);
          float a = 1.0 - exp(-d * uExtinction * dt);
          vec3 tint = mix(uCloudShadow, uCloudLit, lit);
          // Bright rims where the thin edge faces the sun.
          tint += uCloudLit * pow(max(dot(dir, uSunDir), 0.0), 8.0) * 0.3 * (1.0 - lit);
          cloudCol += tint * a * trans;
          alpha += a * trans;
          trans *= 1.0 - a;
          if (trans < 0.03) break;
        }
      }
    }
  }

  // Composite the marched layer over the sky.
  col = col * (1.0 - alpha) + cloudCol;

  // High cirrus on top (also dims the sun disc a little).
  if (dir.y > 0.02 && uCirrus > 0.001) {
    float a = cirrusField(ro, dir) * uCirrus * smoothstep(0.02, 0.22, dir.y);
    col = mix(col, mix(uCloudLit, uHorizon, 0.3), a * 0.85);
  }

  gl_FragColor = vec4(col, 1.0);
  // Same tone map + output encoding as every other material in the scene.
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;function p_(i,t,e){const n=ce.sky,s=new gs(u_,24,16),r=new Wn({vertexShader:d_,fragmentShader:f_,side:je,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{uSunDir:{value:t.clone().normalize()},uZenith:{value:new Zt(n.zenith)},uHorizon:{value:new Zt(n.horizon)},uHaze:{value:new Zt(n.haze)},uSunDisc:{value:new Zt(n.sunDisc)},uCloudLit:{value:new Zt(n.cloudLit)},uCloudShadow:{value:new Zt(n.cloudShadow)},uWind:{value:new ue(n.wind[0],n.wind[1])},uTime:{value:0},uCoverage:{value:n.coverage},uCirrus:{value:n.cirrus},uAltitude:{value:n.altitude},uThickness:{value:n.thickness},uExtinction:{value:n.extinction},uLightAbsorb:{value:n.lightAbsorb},uLightStep:{value:n.lightStep},uHazeStrength:{value:n.hazeStrength},uSteps:{value:Tr[e].steps},uOctaves:{value:Tr[e].octaves}}}),o=new me(s,r);return o.name="sky-dome",o.frustumCulled=!1,o.renderOrder=-1e3,o.matrixAutoUpdate=!1,i.add(o),{mesh:o,update(a,c,l){o.position.set(a,0,c),o.updateMatrix(),r.uniforms.uTime.value=l},setQuality(a){r.uniforms.uSteps.value=Tr[a].steps,r.uniforms.uOctaves.value=Tr[a].octaves}}}const ac=[{id:"freedom",name:"Freedom Monument (Nasb al-Hurriyah)",label:"FREEDOM MONUMENT",x:20,z:0,reserve:72,district:"tahrir",blurb:"Jawad Saleem’s 50-metre bronze-and-limestone monument at the heart of Tahrir Square."},{id:"mutanabbi",name:"Mutanabbi Street",label:"MUTANABBI STREET",x:-2100,z:-650,reserve:140,district:"rusafa",blurb:"Baghdad’s famous riverside street of booksellers, cafés and the Friday book market."},{id:"abbasid",name:"Abbasid Palace",label:"ABBASID PALACE",x:-1850,z:-1100,reserve:125,district:"rusafa",blurb:"Twelfth-century brick palace on the Rusafa bank, famed for its muqarnas vaulting."},{id:"abu-hanifa",name:"Abu Hanifa Mosque",label:"ABU HANIFA MOSQUE",x:-3950,z:-4700,reserve:115,district:"adhamiya",blurb:"Landmark mosque of Adhamiya with its great brick dome and tall minaret."},{id:"kadhimiya",name:"Al-Kadhimiya Shrine",label:"KADHIMIYA SHRINE",x:-6600,z:-5500,reserve:250,district:"kadhimiya",blurb:"Golden-domed shrine that anchors north-west Baghdad, ringed by a marble courtyard."},{id:"sadr-market",name:"Sadr City Market",label:"SADR CITY MARKET",x:5e3,z:-6900,reserve:150,district:"sadr",blurb:"Covered neighbourhood market at the centre of Sadr City’s dense grid."},{id:"karrada-bazaar",name:"Karrada Bazaar",label:"KARRADA BAZAAR",x:1900,z:3200,reserve:140,district:"karrada",blurb:"Bustling shopping lanes and late-night kebab stalls in the Tigris bend."},{id:"baghdad-mall",name:"Baghdad Mall",label:"BAGHDAD MALL",x:5200,z:1500,reserve:170,district:"newbaghdad",blurb:"Modern shopping and cinema complex on the New Baghdad road."},{id:"republican-palace",name:"Republican Palace",label:"REPUBLICAN PALACE",x:-1800,z:1500,reserve:210,district:"karkh",blurb:"Grand riverside palace at the centre of the Green Zone."},{id:"baghdad-tower",name:"Baghdad Tower",label:"BAGHDAD TOWER",x:-7100,z:1300,reserve:140,district:"mansour",blurb:"200-metre telecommunications tower with a revolving observation deck over Al-Mansour."},{id:"victory-arch",name:"Victory Arch (Hands of Victory)",label:"VICTORY ARCH",x:-4450,z:380,reserve:180,district:"zawra",blurb:"Monumental crossed swords rising from bronze hands at the Zawra parade ground."},{id:"zawra-fountain",name:"Zawra Fountain",label:"ZAWRA FOUNTAIN",x:-4600,z:100,reserve:100,district:"zawra",blurb:"Great park fountain where families gather on summer evenings."},{id:"hurriya-market",name:"Hurriya Market",label:"HURRIYA MARKET",x:-9673,z:-6011,reserve:140,district:"hurriya",blurb:"Local produce market on the north-west edge of the city."},{id:"university",name:"University of Baghdad",label:"UNIVERSITY OF BAGHDAD",x:-2900,z:6300,reserve:380,district:"jadriya",blurb:"Sprawling campus on the west bank, crowned by its great central dome."},{id:"dora-refinery",name:"Dora Refinery",label:"DORA REFINERY",x:-2100,z:10700,reserve:360,district:"dora",blurb:"Oil refinery and storage tanks that dominate the southern skyline."},{id:"airport-terminal",name:"Baghdad International Airport",label:"BAGHDAD AIRPORT",x:-15400,z:7460,reserve:560,district:"airport",blurb:"Terminal hall and control tower beside the 4 km main runway."},{id:"al-shaheed",name:"Al-Shaheed Monument",label:"AL-SHAHEED MONUMENT",x:3300,z:-1500,reserve:200,district:"shaab",blurb:"The split turquoise dome of the Martyr’s Monument rising from an artificial lake."},{id:"al-mustansiriya",name:"Al-Mustansiriya Madrasa",label:"AL-MUSTANSIRIYA",x:-2050,z:-1e3,reserve:145,district:"rusafa",blurb:"Thirteenth-century Abbasid school on the Tigris, a masterpiece of brickwork."},{id:"firdos",name:"Firdos Square",label:"FIRDOS SQUARE",x:860,z:1580,reserve:115,district:"tahrir",blurb:"Central roundabout and plaza on the road to Karrada and New Baghdad."}],kr=(i,t,e)=>i<t?t:i>e?e:i,Bn=(i,t,e)=>i+(t-i)*e;function qe(i,t,e){const n=kr((e-i)/(t-i),0,1);return n*n*(3-2*n)}function Cr(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e|0,2246822519);return n=Math.imul(n^n>>>13,1274126177),n=Math.imul(n^n>>>15,2246822519),((n^n>>>16)>>>0)/4294967296}function Se(i,t,e,n){let s=Math.imul(i|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1442695041)^Math.imul(n|0,1274126177);return s=Math.imul(s^s>>>13,1274126177),s=Math.imul(s^s>>>16,2246822519),((s^s>>>16)>>>0)/4294967296}function m_(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=Cr(n,s,e),h=Cr(n+1,s,e),u=Cr(n,s+1,e),d=Cr(n+1,s+1,e);return Bn(Bn(l,h,a),Bn(u,d,a),c)}function os(i,t,e,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=m_(i*r,t*r,e+c*101)*s,a+=s,s*=.5,r*=2.03;return o/a}const Fa={old:[12950122,12092501,13808776,11040591,14467738,12554083,13215613],dense:[12824985,11771784,13481871,11113079,12559486,13746084,10324594],modern:[13616562,14472647,12102806,10466498,13087118,11123140,12564134],midrise:[13483942,12364172,14076339,11772292,12890515,11113336],villa:[14799282,14136203,15326919,13476474,14468770,13086088],civic:[14208181,13286561,14603456,12168339,13023389],park:[13483940],airport:[13817560,12370887],bazaar:[13209418,11883055,14267788,11040591,3046763,14725978]},_i={wetSand:12100990,sand:13218696,scrub:10722155,dryGrass:10263139,park:7311189};function xi(i,t){const e=i>>16&255,n=i>>8&255,s=i&255,r=1+t,o=kr(Math.round(e*r),0,255),a=kr(Math.round(n*r),0,255),c=kr(Math.round(s*r),0,255);return o<<16|a<<8|c}function Jn(i,t,e){const n=i>>16&255,s=i>>8&255,r=i&255,o=t>>16&255,a=t>>8&255,c=t&255,l=Math.round(n+(o-n)*e),h=Math.round(s+(a-s)*e),u=Math.round(r+(c-r)*e);return l<<16|h<<8|u}function g_(i,t,e,n,s,r){const o=s-e,a=r-n,c=o*o+a*a;let l=c>1e-9?((i-e)*o+(t-n)*a)/c:0;return l=l<0?0:l>1?1:l,Math.hypot(i-(e+o*l),t-(n+a*l))}function Nh(i,t,e){let n=1/0;for(let s=0;s+1<e.length;s++){const r=g_(i,t,e[s][0],e[s][1],e[s+1][0],e[s+1][1]);r<n&&(n=r)}return n}function cc(i){switch(i){case"old":case"bazaar":return 9;case"dense":return 10;case"midrise":return 12;case"modern":case"civic":return 18;case"villa":return 14;case"park":return 7;case"airport":return 12;default:return 12}}const __=[{name:"Airport Highway",kind:"highway",width:32,points:[[-15400,7460],[-12800,6400],[-9200,4900],[-5302,3228],[-3600,2200],[-2418,1447]]},{name:"Airport–Mansour Road",kind:"highway",width:28,points:[[-15400,7460],[-12300,4500],[-9500,2800],[-7162,1336]]},{name:"Dora–Airport Road",kind:"highway",width:28,points:[[-1767,10687],[-5200,10200],[-9500,9200],[-13e3,8600],[-15400,7460]]},{name:"Karkh–Mansour Boulevard",kind:"arterial",width:26,points:[[-2418,1447],[-4300,1300],[-5600,1200],[-7162,1336]]},{name:"Mansour–Andalus–Yarmouk Road",kind:"arterial",width:22,points:[[-7162,1336],[-6697,2115],[-5302,3228]]},{name:"Mansour–Hurriya Road",kind:"ring",width:26,points:[[-7162,1336],[-8400,-800],[-7627,-3451],[-8600,-4900],[-9673,-6011]]},{name:"Hurriya–Kadhimiya Road",kind:"arterial",width:22,points:[[-9673,-6011],[-8300,-5900],[-6883,-5677]]},{name:"Kadhimiya–Shula Road",kind:"arterial",width:20,points:[[-6883,-5677],[-7300,-4500],[-7627,-3451]]},{name:"Zawra–Kadhimiya Road",kind:"arterial",width:24,points:[[-4465,334],[-5200,-600],[-5900,-2500],[-6883,-5677]]},{name:"Karkh–Zawra Road",kind:"arterial",width:24,points:[[-2418,1447],[-3300,1e3],[-4465,334]]},{name:"Zawra–Mansour Road",kind:"arterial",width:22,points:[[-4465,334],[-5900,800],[-7162,1336]]},{name:"Tahrir–Shaab–Sadr Road",kind:"arterial",width:24,points:[[0,0],[744,-900],[744,-2338],[1600,-4200],[3400,-5800],[5209,-7013]]},{name:"Sadr–New Baghdad Road",kind:"arterial",width:26,points:[[5209,-7013],[6900,-4600],[7200,-1800],[6325,1225]]},{name:"New Baghdad–Karrada Road",kind:"arterial",width:24,points:[[6325,1225],[4600,2300],[1860,3228]]},{name:"Karrada–Saidiya Road",kind:"arterial",width:20,points:[[1860,3228],[1400,5200],[500,7e3],[-186,8238]]},{name:"Sadr–Zafaraniya Road",kind:"arterial",width:22,points:[[5209,-7013],[6900,-4600],[7400,-1800],[6800,1500],[5800,4200],[4930,6791]]},{name:"Saidiya–Zafaraniya Road",kind:"arterial",width:22,points:[[-186,8238],[2400,7600],[4930,6791]]},{name:"Karkh–Jadriya Road",kind:"arterial",width:24,points:[[-2418,1447],[-2800,3400],[-1581,5121],[-2697,6234]]},{name:"Jadriya–Dora Road",kind:"arterial",width:22,points:[[-2697,6234],[-2500,8400],[-1767,10687]]},{name:"Bayaa–Jadriya Road",kind:"arterial",width:20,points:[[-1581,5121],[-2200,5650],[-2697,6234]]},{name:"Saidiya–Karrada Road",kind:"arterial",width:20,points:[[-186,8238],[500,7e3],[1400,5200]]},{name:"East Ring Road",kind:"ring",width:32,points:[[2400,-9300],[5400,-8500],[8200,-5400],[8800,-1800],[8500,1500],[7400,4800],[5800,7600],[3e3,9e3],[600,9300],[-800,9800]]},{name:"West Ring Road",kind:"ring",width:28,points:[[-7600,-9200],[-10300,-8300],[-11800,-6900],[-12500,-4500],[-13500,-500],[-12800,3500],[-11500,7e3],[-9500,9200]]},{name:"Adhamiya–Sadr Road",kind:"arterial",width:22,points:[[-4186,-4787],[-1500,-5800],[1800,-6300],[5209,-7013]]},{name:"Tahrir–Firdos–Karrada Road",kind:"arterial",width:20,points:[[0,0],[790,1500],[1300,2600],[1860,3228]]},{name:"Tahrir–Saadoon Avenue",kind:"arterial",width:24,points:[[70,-8],[240,-8],[960,640],[1280,1e3],[1420,1650],[1500,2400],[1860,3228]]},{name:"Tahrir–Rusafa Road",kind:"arterial",width:20,points:[[-70,-8],[-165,-8],[-640,-470],[-1488,-1225]]},{name:"Mutanabbi Street",kind:"path",width:16,district:"rusafa",points:[[-2240,-650],[-1800,-650]]},{name:"Runway 15/33",kind:"runway",width:45,points:[[-16850,5620],[-15890,9300]]}],x_=(i,t)=>i>=Ke(t)?1:-1,v_=640;function Ji(i,t){let e=Ke(i)+t*v_;for(let n=0;n<4;n++){let s=!1;for(const r of ac){if(Math.abs(i-r.z)>r.reserve+36)continue;const o=r.reserve+26;Math.abs(e-r.x)<o&&(e=t>0?Math.max(e,r.x+o):Math.min(e,r.x-o),s=!0)}if(!s)break}return e}function Rr(i,t,e,n,s){const r=Math.max(1,Math.ceil(Math.hypot(e-i,n-t)/14));for(let o=0;o<=r;o++){const a=o/r,c=i+(e-i)*a,l=t+(n-t)*a,h=Ke(l);if((c-h)*s<=0||Math.abs(c-h)<Ve+46)return!1}return!0}function y_(i,t,e,n,s){const r=[];let o=i,a=t;const c=(d,f)=>{const g=Math.round(d),_=Math.round(f),m=r[r.length-1];(!m||Math.hypot(m[0]-g,m[1]-_)>1)&&r.push([g,_])};c(o,a),o=Ji(a,e),c(o,a);let l=s;if(!Rr(o,a,n,s,e)||!Rr(Ji(s,e),s,n,s,e)){let d=!1;for(let f=1;f<=18&&!d;f++)for(const g of[f*90,-f*90]){const _=s+g,m=Ji(_,e);if(Rr(m,_,n,s,e)){let p=!0;const x=Math.max(1,Math.ceil(Math.abs(_-a)/60));for(let E=1;E<x;E++){const v=a+(_-a)*E/x;if(!Rr(Ji(v,e),v,Ji(v+5,e),v+5,e)){p=!1;break}}if(p){l=_,d=!0;break}}}}const h=l-a,u=Math.max(1,Math.ceil(Math.abs(h)/60));for(let d=1;d<=u;d++){const f=a+h*d/u;c(Ji(f,e),f)}return c(n,s),r}function M_(){const i=[];for(const t of Qr)for(const e of[-1,1]){const n=e<0?t.westX:t.eastX,s=pn.filter(r=>x_(r.x,r.z)===e).map(r=>({d:r,dist:Math.hypot(r.x-n,r.z-t.z)})).sort((r,o)=>r.dist-o.dist).slice(0,2);for(let r=0;r<s.length;r++){const o=s[r].d,a=y_(n,t.z,e,o.x,o.z);i.push({name:`${t.name} Approach (${r+1})`,kind:"arterial",width:20,points:a})}}return i}function S_(){return Qr.map(i=>({name:i.name,kind:"bridge",width:i.width,points:[[i.westX,i.z],[i.eastX,i.z]]}))}const Pi={cx:0,cz:38,rx:80,rz:96,width:16};function b_(){const{cx:i,cz:t,rx:e,rz:n,width:s}=Pi,r=36,o=[];for(let a=0;a<=r;a++){const c=a/r*Math.PI*2;o.push([Math.round((i+Math.cos(c)*e)*10)/10,Math.round((t+Math.sin(c)*n)*10)/10])}return{name:"Tahrir Plaza Ring",kind:"arterial",width:s,district:"tahrir",points:o}}const E_=Pi.rx-Pi.width/2,T_=Pi.rz-Pi.width/2;function Uo(i,t){const e=(i-Pi.cx)/E_,n=(t-Pi.cz)/T_;return e*e+n*n<1}function C_(i){const t=[];let e=[];const n=(r,o,a,c)=>{let l=0,h=1;for(let d=0;d<10;d++){const f=(l+h)/2,g=r+(a-r)*f,_=o+(c-o)*f;Uo(g,_)?l=f:h=f}const u=h;return[Math.round(r+(a-r)*u),Math.round(o+(c-o)*u)]},s=()=>{if(e.length>1){let r=0;for(let o=1;o<e.length;o++)r+=Math.hypot(e[o][0]-e[o-1][0],e[o][1]-e[o-1][1]);r>16&&t.push(e)}e=[]};for(let r=0;r+1<i.length;r++){const[o,a]=i[r],[c,l]=i[r+1],h=Math.hypot(c-o,l-a),u=Math.max(1,Math.ceil(h/4));for(let d=0;d<u;d++){const f=o+(c-o)*d/u,g=a+(l-a)*d/u,_=o+(c-o)*(d+1)/u,m=a+(l-a)*(d+1)/u,p=Uo(f,g),x=Uo(_,m);!p&&!x?(e.length===0&&e.push([Math.round(f),Math.round(g)]),e.push([Math.round(_),Math.round(m)])):!p&&x?(e.push(n(f,g,_,m)),s()):p&&!x&&(s(),e.push(n(_,m,f,g)),e.push([Math.round(_),Math.round(m)]))}}return s(),t}function yl(i){return i.kind==="bridge"?[i]:C_(i.points).map(t=>({...i,points:t}))}const Oa=[...__.flatMap(i=>yl({...i,points:i.points.map(([t,e])=>[t,e])})),b_(),...M_().flatMap(yl),...S_()],R_=Oa.map(i=>{let t=1/0,e=-1/0,n=1/0,s=-1/0;for(const[r,o]of i.points)r<t&&(t=r),r>e&&(e=r),o<n&&(n=o),o>s&&(s=o);return{minX:t,maxX:e,minZ:n,maxZ:s}});function lc(i,t){let e=1/0;for(let n=0;n<Oa.length;n++){const s=Oa[n],r=R_[n],o=s.width/2+(e===1/0?220:Math.max(0,e));if(i<r.minX-o||i>r.maxX+o||t<r.minZ-o||t>r.maxZ+o)continue;const a=Nh(i,t,s.points)-s.width/2;a<e&&(e=a)}return e}function hc(i){return!(i.id==="tahrir"||i.id==="airport")}const Qn=new Zt;new Zt;class A_{pos=[];nrm=[];col=[];idx=[];quad(t,e,n,s,r,o,a,c,l,h,u,d,f,g=1,_=0,m=1,p=0){const x=this.pos.length/3;Qn.set(f);for(const[E,v,A]of[[t,e,n],[s,r,o],[a,c,l],[h,u,d]])this.pos.push(E,v,A),this.nrm.push(_,m,p),this.col.push(Qn.r*g,Qn.g*g,Qn.b*g);this.idx.push(x,x+1,x+2,x,x+2,x+3)}tri(t,e,n,s,r,o,a,c,l,h,u=1,d=0,f=1,g=0){const _=this.pos.length/3;Qn.set(h);for(const[m,p,x]of[[t,e,n],[s,r,o],[a,c,l]])this.pos.push(m,p,x),this.nrm.push(d,f,g),this.col.push(Qn.r*u,Qn.g*u,Qn.b*u);this.idx.push(_,_+1,_+2)}box(t,e,n,s,r,o,a,c={}){const l=c.rotY??0,h=Math.cos(l),u=Math.sin(l),d=(C,I,M)=>{const S=C*h-M*u,L=C*u+M*h;return[t+S,I,n+L]},f=s/2,g=o/2,_=e+r,m=c.topColor??a,p=(C,I,M,S,L,U,z,F,$)=>this.quad(C[0],C[1],C[2],I[0],I[1],I[2],M[0],M[1],M[2],S[0],S[1],S[2],L,U,z,F,$),x=(C,I)=>[C*h-I*u,C*u+I*h],E=x(1,0),v=x(-1,0),A=x(0,1),T=x(0,-1);p(d(f,e,-g),d(f,_,-g),d(f,_,g),d(f,e,g),a,.86,E[0],0,E[1]),p(d(-f,e,g),d(-f,_,g),d(-f,_,-g),d(-f,e,-g),a,.8,v[0],0,v[1]),p(d(f,e,g),d(f,_,g),d(-f,_,g),d(-f,e,g),a,.9,A[0],0,A[1]),p(d(-f,e,-g),d(-f,_,-g),d(f,_,-g),d(f,e,-g),a,.74,T[0],0,T[1]),p(d(-f,_,-g),d(-f,_,g),d(f,_,g),d(f,_,-g),m,1,0,1,0),p(d(-f,e,-g),d(f,e,-g),d(f,e,g),d(-f,e,g),a,.55,0,-1,0)}groundQuad(t,e,n,s,r,o,a,c,l,h,u=1){this.quad(t,l,e,n,l,s,r,l,o,a,l,c,h,u,0,1,0)}get isEmpty(){return this.idx.length===0}build(){const t=new Mn;return t.setAttribute("position",new We(this.pos,3)),t.setAttribute("normal",new We(this.nrm,3)),t.setAttribute("color",new We(this.col,3)),t.setIndex(this.idx),t.computeBoundingSphere(),t}}const fn=ce.world.chunkSize,en=(i,t,e)=>t+i*(e-t);function w_(i,t,e,n,s){switch(i){case"old":return{w:t*en(e,.78,.97),d:t*en(n,.74,.95),h:6.5+s*7+(e<.12?3:0)};case"dense":return{w:t*en(e,.8,.98),d:t*en(n,.76,.96),h:8+s*11+(e<.1?5:0)};case"midrise":return{w:t*en(e,.8,.97),d:t*en(n,.75,.95),h:14+s*24+(e<.12?12:0)};case"modern":{const o=n<.46?32+s*68+(e<.18?35:0):18+s*30;return{w:t*en(e,.74,.95),d:t*en(s,.68,.92),h:o}}case"civic":return{w:t*en(e,.82,.97),d:t*en(n,.7,.92),h:12+s*18};case"villa":return{w:t*en(e,.55,.8),d:t*en(n,.55,.8),h:5.5+s*3.5};case"bazaar":return{w:t*en(e,.84,.98),d:t*en(n,.78,.96),h:7+s*8};default:return{w:t*.8,d:t*.8,h:6}}}function P_(i,t,e,n,s){if(i.meshHeightAt(e,n)<1.5||Math.abs(e-Ke(n))<Ve+85||e>=Ke(n)!=t.x>=Ke(t.z)||Math.hypot(e-Hn.x,n-Hn.z)<70+s||Math.hypot(e-Io.x,n-Io.z)<Io.clear+s)return!1;for(const r of ac)if(Math.hypot(e-r.x,n-r.z)<r.reserve+s*.82)return!1;if(lc(e,n)<s+4)return!1;for(const r of Qr)if(e>r.westX-50&&e<r.eastX+50&&Math.abs(n-r.z)<r.width/2+s+8)return!1;return!0}function kh(i,t,e,n,s,r,o,a,c){const l=xi(t[Math.floor(a*t.length)%t.length],(c-.5)*.14),h=s+o.h,u=Math.cos(r),d=Math.sin(r),f=i.builder;if(f){if(f.box(e,s-1.5,n,o.w,o.h+1.5,o.d,l,{rotY:r,topColor:xi(l,.08)}),c<.58){const g=Math.min(o.w*.28,3.2+o.h*.12),_=Math.min(o.d*.28,3+o.h*.1),m=1.5+(o.h>28?3.2:1.6)*a,p=(a-.5)*(o.w-g-1.5),x=(c-.3)*(o.d-_-1.5),E=p*u-x*d,v=p*d+x*u;f.box(e+E,h,n+v,g,m,_,xi(l,-.08),{rotY:r,topColor:xi(l,.18)})}if(o.h>46){const g=o.h*(.16+a*.12),_=o.w*.68,m=o.d*.68;f.box(e,h,n,_,g,m,xi(l,.05),{rotY:r,topColor:xi(l,.12)}),f.box(e,h+g,n,_*.5,g*.65,m*.5,xi(l,.1),{rotY:r})}}if(i.colliders){const g=o.w/2*Math.abs(u)+o.d/2*Math.abs(d),_=o.w/2*Math.abs(d)+o.d/2*Math.abs(u);i.colliders.push({minX:e-g,maxX:e+g,minZ:n-_,maxZ:n+_,height:h,base:s-1.5,kind:"building",color:l})}i.footprints&&i.footprints.push({x:e,z:n,w:o.w,d:o.d,rot:r,height:o.h,color:l})}function L_(i,t,e,n,s){const r=Fa.civic,o=[];for(const a of[-50,-8,34,76,118])o.push({x:126,z:a,w:34,d:36,h:46}),o.push({x:-118,z:a,w:34,d:36,h:38});for(const a of[-80,-38,4,46,88])o.push({x:a,z:-96,w:36,d:34,h:40}),o.push({x:a,z:176,w:38,d:34,h:34});o.push({x:-118,z:-96,w:36,d:36,h:52}),o.push({x:126,z:-96,w:36,d:36,h:64}),o.push({x:-118,z:176,w:36,d:36,h:42}),o.push({x:126,z:176,w:38,d:38,h:72});for(let a=0;a<o.length;a++){const c=o[a];if(Math.floor(c.x/fn)!==e||Math.floor(c.z/fn)!==n)continue;const l=Se(a,41,7,s),h=t.meshHeightAt(c.x,c.z),u=t.meshHeightAt(c.x+c.w/2,c.z+c.d/2);h<1.5||u<1.5||lc(c.x,c.z)<Math.hypot(c.w,c.d)*.5+3||kh(i,r,c.x,c.z,h,0,{w:c.w,d:c.d,h:c.h*(.82+l*.36)},l,Se(a,43,7,s))}}function D_(i,t,e,n,s){const r=e*fn,o=r+fn,a=n*fn,c=a+fn;for(let l=0;l<pn.length;l++){const h=pn[l];if(h.id==="tahrir"||h.style==="park"||h.style==="airport"||!hc(h))continue;const u=h.radius*.94,d=Math.max(r,Math.min(h.x,o)),f=Math.max(a,Math.min(h.z,c));if(Math.hypot(d-h.x,f-h.z)>u+h.block)continue;const g=Fa[h.style]??Fa.old,_=Uh(h),m=h.block,p=h.style==="villa"?4:h.style==="modern"||h.style==="civic"||h.style==="midrise"?3:1.5,x=Math.max(8,m-cc(h.style)-6),E=x/_,v=Math.max(4,E-p),A=.32+h.density*.66,T=Math.cos(h.angle),C=Math.sin(h.angle);let I=1/0,M=-1/0,S=1/0,L=-1/0;for(const[X,tt]of[[r,a],[o,a],[o,c],[r,c]]){const k=X-h.x,G=tt-h.z,et=k*T+G*C,K=-k*C+G*T;et<I&&(I=et),et>M&&(M=et),K<S&&(S=K),K>L&&(L=K)}const U=Math.floor((I-m)/m),z=Math.ceil((M+m)/m),F=Math.floor((S-m)/m),$=Math.ceil((L+m)/m);for(let X=F;X<=$;X++)for(let tt=U;tt<=z;tt++){const k=(tt+.5)*m,G=(X+.5)*m,et=h.x+k*T-G*C,K=h.z+k*C+G*T;if(!(Math.hypot(et-h.x,K-h.z)-m*.72>u))for(let xt=0;xt<_;xt++)for(let Tt=0;Tt<_;Tt++){const mt=tt*_+Tt+16384,ht=X*_+xt+16384;if(Se(mt,ht,l*7+1,s)>A)continue;const N=Se(mt,ht,l*7+2,s),R=Se(mt,ht,l*7+3,s),H=Se(mt,ht,l*7+4,s),Y=((Tt+.5)/_-.5)*x+(N-.5)*E*.08,J=((xt+.5)/_-.5)*x+(R-.5)*E*.08,it=tt*m+m/2+Y,vt=X*m+m/2+J,P=h.x+it*T-vt*C,_t=h.z+it*C+vt*T;if(Math.floor(P/fn)!==e||Math.floor(_t/fn)!==n||Math.hypot(P-h.x,_t-h.z)>u)continue;const pt=w_(h.style,v,N,R,H),rt=Math.hypot(pt.w,pt.d)*.5;if(!P_(t,h,P,_t,rt))continue;const st=t.meshHeightAt(P,_t);kh(i,g,P,_t,st,h.angle,pt,N,Se(mt,ht,l*7+5,s))}}}}const I_=7803877;function U_(i,t,e,n){const s=[],r=t*fn,o=r+fn,a=e*fn,c=a+fn,l=(d,f)=>d>=r&&d<o&&f>=a&&f<c,h=(d,f,g)=>{if(i.meshHeightAt(d,f)<1.5||Math.abs(d-Ke(f))<Ve+55||Math.hypot(d-Hn.x,f-Hn.z)<38)return!1;for(const _ of ac)if(Math.hypot(d-_.x,f-_.z)<_.reserve+g)return!1;return!(lc(d,f)<g)},u=(d,f,g,_)=>{s.length>=110||l(d,f)&&s.push({x:d,y:i.meshHeightAt(d,f),z:f,scale:g,tint:_})};for(let d=0;d<pn.length;d++){const f=pn[d];if(f.style==="park"){const M=f.radius*.97;if(Math.hypot(Math.max(r,Math.min(f.x,o))-f.x,Math.max(a,Math.min(f.z,c))-f.z)>M+30)continue;const S=26,L=Math.cos(f.angle),U=Math.sin(f.angle);let z=1/0,F=-1/0,$=1/0,X=-1/0;for(const[k,G]of[[r,a],[o,a],[o,c],[r,c]]){const et=k-f.x,K=G-f.z,xt=et*L+K*U,Tt=-et*U+K*L;z=Math.min(z,Math.floor(xt/S)-1),F=Math.max(F,Math.ceil(xt/S)+1),$=Math.min($,Math.floor(Tt/S)-1),X=Math.max(X,Math.ceil(Tt/S)+1)}const tt=f.block*1.7;for(let k=$;k<=X;k++)for(let G=z;G<=F;G++){if(Se(G+9e3,k+9e3,31,n)>.5)continue;const et=(G+.5)*S,K=(k+.5)*S;if(Math.hypot(et,K)>M)continue;const xt=Math.abs((et%tt+tt)%tt-tt/2),Tt=Math.abs((K%tt+tt)%tt-tt/2);if(tt/2-xt<7||tt/2-Tt<7)continue;const mt=f.x+et*L-K*U,ht=f.z+et*U+K*L;!l(mt,ht)||!h(mt,ht,6)||u(mt,ht,1.05+Se(G,k,32,n)*.65,Se(G,k,33,n))}continue}if(!hc(f))continue;const g=f.radius*.95;if(Math.hypot(Math.max(r,Math.min(f.x,o))-f.x,Math.max(a,Math.min(f.z,c))-f.z)>g+30)continue;const _=f.style,m=_==="villa"?.45:_==="civic"?.4:_==="modern"?.32:_==="midrise"?.25:_==="old"?.12:.07,p=cc(_),x=f.block,E=Math.cos(f.angle),v=Math.sin(f.angle);let A=1/0,T=-1/0,C=1/0,I=-1/0;for(const[M,S]of[[r,a],[o,a],[o,c],[r,c]]){const L=M-f.x,U=S-f.z,z=L*E+U*v,F=-L*v+U*E;A=Math.min(A,z),T=Math.max(T,z),C=Math.min(C,F),I=Math.max(I,F)}for(const M of[0,1]){const S=M===0?C:A,L=M===0?I:T,U=Math.ceil((S-x)/x),z=Math.floor((L+x)/x);for(let F=U;F<=z;F++){const $=F*x,X=M===1?$:0,tt=M===0?$:0,k=f.x+X*E-tt*v,G=f.z+X*v+tt*E,et=M===0?E:-v,K=M===0?v:E;let xt=1/0,Tt=-1/0;for(const[N,R]of[[r,a],[o,a],[o,c],[r,c]]){const H=(N-k)*et+(R-G)*K;H<xt&&(xt=H),H>Tt&&(Tt=H)}const mt=Math.floor(xt/26),ht=Math.ceil(Tt/26);for(let N=mt;N<=ht;N++){const R=N*26,H=k+et*R,Y=G+K*R;if(!l(H,Y)||Math.hypot(H-f.x,Y-f.z)>g||Se(F+(M?5e3:0),N,d*11+5,n)>m)continue;const it=Se(F,N,d*11+6,n)<.5?-1:1,vt=-K,P=et,_t=H+vt*it*(p/2+2.7),pt=Y+P*it*(p/2+2.7);!l(_t,pt)||Math.hypot(_t-f.x,pt-f.z)>g||h(_t,pt,3.5)&&u(_t,pt,.85+Se(F,N,d*11+7,n)*.5,Se(F,N,d*11+8,n))}}}if(_==="villa"){const M=Uh(f),S=Math.max(8,x-p-6),L=S/M,U=Math.floor((A-x)/x),z=Math.ceil((T+x)/x),F=Math.floor((C-x)/x),$=Math.ceil((I+x)/x);for(let X=F;X<=$;X++)for(let tt=U;tt<=z;tt++)for(let k=0;k<M;k++)for(let G=0;G<M;G++){const et=tt*M+G+24576,K=X*M+k+24576;if(Se(et,K,d*13+3,n)>.4)continue;const xt=tt*x+x/2+((G+.5)/M-.5)*S+(Se(et,K,4,n)-.5)*L*.55,Tt=X*x+x/2+((k+.5)/M-.5)*S+(Se(et,K,5,n)-.5)*L*.55,mt=f.x+xt*E-Tt*v,ht=f.z+xt*v+Tt*E;!l(mt,ht)||Math.hypot(mt-f.x,ht-f.z)>g||h(mt,ht,4)&&u(mt,ht,.9+Se(et,K,6,n)*.55,Se(et,K,7,n))}}}return s}function N_(i,t,e,n){const s={builder:null,colliders:null,footprints:[]};return L_(s,i,t,e,n),D_(s,i,t,e,n),{footprints:s.footprints??[],trees:U_(i,t,e,n^I_)}}const k_=.1,F_={path:0,alley:.006,street:.012,arterial:.018,ring:.024,bridge:.03,runway:.036,highway:.042};function O_(i){let t=0;for(let e=0;e<i.length;e++)t=t*31+i.charCodeAt(e)>>>0;return t%3*.0015}function z_(i,t=""){return k_+(F_[i]??0)+O_(t)}const Fh=[[9601,15547],[10014,15087],[10457,14573],[10853,13858],[11425,13143],[11859,12545],[11965,12469],[12007,12434],[12030,12410],[12047,12388],[12086,12310],[12132,12171],[12183,12048],[12209,12008],[12246,11945],[12308,11859],[12352,11808],[12447,11691],[12529,11597],[12593,11510],[12667,11405],[12740,11314],[12782,11266],[12825,11224],[12927,11153],[12972,11122],[13097,11036],[13239,10937],[13348,10857],[13418,10778],[13478,10715],[13543,10637],[13667,10492],[13738,10382],[13820,10249],[13889,10131],[13925,10048],[13959,9970],[13993,9880],[14041,9715],[14072,9608],[14099,9451],[14124,9331],[14138,9220],[14156,9099],[14170,8996],[14176,8943],[14179,8895],[14175,8853],[14168,8801],[14149,8736],[14128,8642],[14113,8589],[14077,8512],[14065,8492],[14050,8472],[14033,8452],[14010,8430],[13999,8424],[13954,8396],[13916,8382],[13857,8368],[13748,8354],[13669,8352],[13529,8341],[13431,8329],[13360,8309],[13299,8289],[13237,8257],[13176,8217],[13137,8184],[13117,8158],[13097,8132],[13079,8093],[13071,8045],[13068,7963],[13082,7855],[13093,7793],[13105,7735],[13120,7658],[13143,7505],[13177,7333],[13201,7165],[13204,7148],[13235,6960],[13259,6836],[13283,6747],[13319,6656],[13341,6609],[13382,6537],[13416,6466],[13494,6356],[13583,6232],[13642,6162],[13681,6120],[13754,6050],[13831,5980],[13860,5961],[13901,5943],[13912,5941],[13921,5940],[13932,5943],[13949,5950],[13967,5961],[13981,5975],[13994,5997],[14009,6030],[14019,6071],[14020,6108],[14018,6144],[14003,6227],[13996,6266],[13987,6315],[13983,6363],[13983,6416],[13990,6461],[14012,6547],[14033,6607],[14080,6697],[14124,6791],[14137,6838],[14143,6893],[14142,6929],[14129,6990],[14109,7040],[14100,7063],[14070,7103],[14046,7124],[14020,7140],[13978,7169],[13802,7256],[13744,7290],[13626,7361],[13578,7398],[13542,7434],[13514,7468],[13447,7576],[13415,7637],[13400,7665],[13393,7705],[13397,7734],[13409,7765],[13437,7800],[13488,7827],[13552,7842],[13649,7851],[13696,7847],[13804,7834],[13909,7811],[14024,7776],[14072,7760],[14157,7724],[14245,7685],[14333,7641],[14446,7578],[14533,7529],[14571,7504],[14607,7480],[14677,7421],[14740,7351],[14769,7306],[14784,7260],[14797,7207],[14816,7139],[14837,7039],[14853,6936],[14870,6844],[14889,6777],[14900,6714],[14924,6637],[14966,6519],[15020,6381],[15072,6264],[15099,6213],[15116,6181],[15157,6114],[15178,6069],[15188,6027],[15190,5996],[15187,5943],[15179,5892],[15128,5752],[15087,5622],[15061,5529],[15039,5438],[15008,5310],[15001,5258],[14988,5180],[14979,5098],[14978,4978],[14977,4841],[14979,4741],[14978,4616],[14956,4377],[14925,4204],[14896,4012],[14884,3927],[14866,3839],[14849,3751],[14841,3727],[14816,3647],[14794,3582],[14755,3478],[14743,3427],[14737,3395],[14736,3347],[14738,3278],[14740,3238],[14752,3162],[14772,3062],[14802,2896],[14822,2804],[14842,2735],[14851,2690],[14863,2617],[14882,2537],[14890,2495],[14894,2412],[14893,2357],[14892,2319],[14892,2312],[14884,2139],[14868,2014],[14861,1965],[14854,1918],[14839,1861],[14808,1784],[14777,1720],[14751,1685],[14694,1609],[14640,1547],[14552,1458],[14404,1300],[14340,1230],[14292,1173],[14273,1145],[14255,1113],[14243,1086],[14215,1002],[14208,959],[14207,933],[14214,905],[14232,865],[14257,826],[14345,740],[14461,634],[14499,600],[14568,542],[14646,467],[14723,388],[14781,332],[14808,304],[14832,274],[14848,252],[14861,228],[14906,125],[14916,98],[14925,60],[14927,15],[14924,-13],[14920,-45],[14896,-98],[14842,-197],[14706,-411],[14648,-522],[14593,-629],[14538,-751],[14526,-799],[14521,-845],[14519,-868],[14541,-950],[14559,-987],[14577,-1008],[14619,-1040],[14669,-1072],[14809,-1152],[14868,-1190],[14944,-1246],[15052,-1327],[15113,-1392],[15147,-1440],[15191,-1520],[15258,-1642],[15262,-1650],[15270,-1667],[15279,-1686],[15303,-1775],[15315,-1829],[15319,-1893],[15318,-1925],[15313,-1981],[15302,-2058],[15275,-2293],[15275,-2486],[15276,-2637],[15276,-2657],[15276,-2877],[15279,-2978],[15287,-3169],[15291,-3212],[15300,-3280],[15318,-3341],[15334,-3396],[15348,-3429],[15354,-3445],[15372,-3480],[15386,-3499],[15402,-3519],[15425,-3540],[15442,-3553],[15460,-3564],[15471,-3569],[15484,-3574],[15504,-3579],[15517,-3581],[15535,-3582],[15568,-3580],[15619,-3569],[15657,-3553],[15686,-3530],[15745,-3478],[15779,-3443],[15814,-3395],[15860,-3317],[15902,-3248],[15941,-3177],[15968,-3138],[16005,-3103],[16038,-3083],[16056,-3075],[16073,-3070],[16102,-3068],[16123,-3073],[16149,-3082],[16202,-3114],[16242,-3147],[16273,-3184],[16297,-3235],[16330,-3335],[16368,-3455],[16398,-3544],[16441,-3616],[16486,-3665],[16535,-3715],[16620,-3798],[16680,-3843],[16765,-3898],[16817,-3945],[16854,-3988],[16890,-4056],[16914,-4133],[16925,-4180],[16929,-4283],[16931,-4324],[16895,-4526],[16839,-4693],[16743,-4839],[16659,-4994],[16592,-5172],[16583,-5181],[16528,-5238],[16520,-5251],[16492,-5313],[16476,-5350],[16478,-5412],[16480,-5442],[16515,-5516],[16536,-5560],[16607,-5644],[16743,-5759],[16879,-5842],[16900,-5855],[16993,-5908],[17051,-5992],[17062,-6083],[17062,-6234],[17035,-6365],[16991,-6476],[16989,-6575],[16999,-6686],[16999,-6773],[17039,-6892],[17071,-6910],[17182,-6975],[17354,-7062],[17486,-7129],[17637,-7248],[17729,-7347],[17753,-7373],[17831,-7462],[17889,-7531],[17898,-7544],[17911,-7568],[17920,-7596],[17921,-7618],[17920,-7641],[17918,-7660],[17909,-7689],[17896,-7721],[17885,-7741],[17859,-7773],[17728,-7917],[17668,-7978],[17537,-8101],[17412,-8203],[17353,-8251],[17265,-8332],[17124,-8452],[17048,-8521],[17017,-8560],[16963,-8627],[16935,-8680],[16903,-8750],[16895,-8783],[16896,-8840],[16905,-8882],[16937,-8966],[16962,-9030],[16982,-9088],[17011,-9141],[17038,-9173],[17042,-9179],[17096,-9223],[17168,-9261],[17246,-9299],[17311,-9328],[17371,-9349],[17488,-9381],[17575,-9401],[17024,-10091],[16565,-10593],[16330,-10849],[16285,-10899],[15841,-11384],[15845,-11440],[15756,-11356],[15297,-11190],[15230,-11098],[14778,-10976],[13940,-10756],[13880,-10740],[12875,-10436],[12409,-10810],[11451,-11281],[10120,-11989],[9379,-11378],[8922,-10967],[8092,-10113],[7638,-9645],[7625,-9667],[7551,-10193],[7347,-11592],[7182,-12717],[3380,-12750],[2598,-13074],[2550,-12742],[304,-12683],[109,-14378],[400,-15962],[-754,-16144],[-917,-16174],[-2300,-16425],[-3304,-16415],[-4216,-16595],[-5422,-16587],[-6282,-16577],[-6720,-16977],[-6862,-16611],[-7163,-16011],[-7219,-15194],[-7486,-15103],[-7600,-15067],[-7804,-15006],[-8099,-14713],[-8823,-14389],[-9187,-14117],[-9708,-14127],[-10238,-14001],[-10414,-14036],[-10791,-14337],[-11468,-14482],[-10641,-12912],[-10897,-12771],[-12743,-11832],[-13208,-11371],[-13339,-10771],[-13443,-9991],[-13116,-8375],[-13050,-6967],[-12970,-6293],[-12920,-5197],[-12614,-3874],[-12493,-3735],[-13262,-3159],[-14272,-3133],[-14390,-3068],[-14774,-3074],[-15664,-3141],[-16376,-3601],[-16354,-2735],[-16888,-2151],[-16362,-1804],[-16347,-1771],[-16324,-1724],[-16256,-1135],[-16244,-1021],[-16256,-989],[-16464,-520],[-16552,900],[-16088,874],[-16077,895],[-15999,1058],[-16087,1453],[-15895,2780],[-17329,3040],[-17327,3058],[-17614,3847],[-17720,5128],[-17748,5447],[-17747,5449],[-17747,5452],[-17705,5536],[-17566,5827],[-17543,5812],[-17530,5840],[-16345,7814],[-15999,8359],[-15944,8445],[-15180,9795],[-14262,11440],[-15517,12179],[-16619,12618],[-17921,12485],[-17174,13269],[-16493,13863],[-14836,13271],[-13452,12036],[-12681,12444],[-11924,15552],[-12163,16142],[-12809,16061],[-12682,16767],[-12023,16708],[-11176,15613],[-9766,16035],[-7587,15924],[-5755,15751],[-5670,15916],[-5535,16073],[-5448,16137],[-5384,16178],[-5143,16383],[-5121,16361],[-5057,16384],[-5062,16332],[-5041,16051],[-4975,15703],[-4687,15682],[-4582,15582],[-3694,15577],[-3310,15575],[-3051,15573],[-600,15256],[-359,15225],[-313,14344],[-36,14362],[118,14454],[200,14503],[923,14821],[1319,16078],[1937,16656],[2721,16977],[2868,16601],[4012,16115],[4620,16115],[4961,16280],[5072,16032],[5459,15793],[5579,15344],[5939,15041],[6344,14931],[6842,14977],[7220,14693],[6888,14344],[7147,13565],[7294,13308],[7377,13528],[7838,13766],[8410,14188],[8788,14913],[8888,15236],[9326,15211]],B_={minX:-17921,maxX:17921,minZ:-16977,maxZ:16977};function H_(i,t){const e=B_;if(i<e.minX||i>e.maxX||t<e.minZ||t>e.maxZ)return!1;const n=Fh;let s=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){const a=n[r][0],c=n[r][1],l=n[o][0],h=n[o][1];c>t!=h>t&&i<(l-a)*(t-c)/(h-c)+a&&(s=!s)}return s}function G_(i,t){const e=Fh;let n=1/0;for(let s=0,r=e.length-1;s<e.length;r=s++){const o=e[r][0],a=e[r][1],c=e[s][0],l=e[s][1],h=c-o,u=l-a,d=h*h+u*u;let f=d>0?((i-o)*h+(t-a)*u)/d:0;f=f<0?0:f>1?1:f;const g=Math.hypot(i-(o+h*f),t-(a+u*f));g<n&&(n=g)}return n}class V_{constructor(t,e,n){this.seed=t,this.step=n,this.cells=Math.floor(e/2/n),this.n=this.cells*2+1,this.half=this.cells*n}seed;half;cells;step;n;cache=new Map;rawHeight(t,e){if(!H_(t,e)){const o=G_(t,e);return o>26?-9:-9*qe(0,26,o)}const n=this.seed;let s=l_+(os(t*8e-4+3.1,e*8e-4-2.3,n,3)-.5)*1.7+(os(t*.004-8,e*.004+4.4,n+17,2)-.5)*.45;for(const o of pn){if(o.style!=="airport")continue;const a=Math.hypot(t-o.x,e-o.z);a<o.radius+900&&(s+=qe(o.radius+900,o.radius-400,a)*.7)}for(const o of pn){const a=t-o.x,c=e-o.z;if(Math.abs(a)>o.radius+280||Math.abs(c)>o.radius+280)continue;const l=Math.hypot(a,c);if(l>o.radius+280)continue;const h=qe(o.radius+280,o.radius-160,l);s=Bn(s,o.elevation,h)}for(const o of Qr)for(const a of[o.westX,o.eastX]){const c=t-a,l=e-o.z;if(Math.abs(c)>o.pad+160||Math.abs(l)>o.pad+160)continue;const h=Math.hypot(c,l);if(h>o.pad+160)continue;const u=qe(o.pad+160,o.pad-10,h);s=Bn(s,o.elevation,u)}const r=Math.abs(t-Ke(e));if(r<Ve+75){const o=qe(Ve+75,Ve-35,r);s=Bn(s,-4.8,o)}return s}nodeHeight(t,e){if(t<-this.cells||t>this.cells||e<-this.cells||e>this.cells)return-4.8;const n=(t+4096)*8192+(e+4096),s=this.cache.get(n);if(s!==void 0)return s;const r=this.rawHeight(t*this.step,e*this.step);return this.cache.size>6e5&&this.cache.clear(),this.cache.set(n,r),r}heightAt(t,e){const n=t/this.step,s=e/this.step,r=Math.floor(n),o=Math.floor(s),a=n-r,c=s-o,l=this.nodeHeight(r,o),h=this.nodeHeight(r,o+1),u=this.nodeHeight(r+1,o),d=this.nodeHeight(r+1,o+1);return Bn(Bn(l,u,a),Bn(h,d,a),c)}meshHeightAt(t,e){const n=t/this.step,s=e/this.step,r=Math.floor(n),o=Math.floor(s),a=n-r,c=s-o,l=this.nodeHeight(r,o),h=this.nodeHeight(r,o+1),u=this.nodeHeight(r+1,o),d=this.nodeHeight(r+1,o+1);return a+c<=1?l+(u-l)*a+(h-l)*c:d+(h-d)*(1-a)+(u-d)*(1-c)}slopeAt(t,e){const n=this.step*.5;return[(this.meshHeightAt(t+n,e)-this.meshHeightAt(t-n,e))/(2*n),(this.meshHeightAt(t,e+n)-this.meshHeightAt(t,e-n))/(2*n)]}padMaskAt(t,e){let n=0;for(const s of pn){const r=t-s.x,o=e-s.z;if(Math.abs(r)>s.radius+10||Math.abs(o)>s.radius+10)continue;const a=qe(s.radius+10,s.radius-10,Math.hypot(r,o));a>n&&(n=a)}return n}}let No=null;function Oh(){return No||(No=new V_(ce.world.seed,ce.world.size,ce.world.terrainStep)),No}function W_(i,t,e){return Math.max(i.meshHeightAt(t,e),-1.05)}function X_(i,t,e){const n=Ke(e),s=Math.abs(t-n),r=i.heightAt(t,e);if(r<.35&&s<Ve+40)return"Tigris River";let o="",a=1/0;for(const c of pn){const l=Math.hypot(t-c.x,e-c.z);if(l<=c.radius){const h=l/c.radius;h<a&&(a=h,o=c.name)}}return o||(r<.15?"Tigris River":"Baghdad Outskirts")}const $_=12167823,Y_=11841698,q_=6253914;function j_(i,t,e,n,s){const r=os(t*.0025+5,e*.0025-3,s+91,3)-.5;let o;if(n<.35)o=Jn(q_,_i.wetSand,qe(-4.6,.35,n));else{const f=os(t*9e-4-2,e*9e-4+7,s+43,3);o=Jn(_i.sand,_i.scrub,qe(.35,.9,n)),o=Jn(o,_i.dryGrass,qe(.46,.7,f)*.55),o=Jn(o,_i.wetSand,qe(1.6,.35,n)*.8)}let a=0,c="";for(const f of pn){const g=t-f.x,_=e-f.z;if(Math.abs(g)>f.radius+140||Math.abs(_)>f.radius+140)continue;const m=qe(f.radius+140,f.radius-120,Math.hypot(g,_));m>a&&(a=m,c=f.style)}if(a>0){let f=c==="park"?_i.park:c==="airport"?Y_:$_;n<.6&&(f=Jn(_i.wetSand,f,qe(-1.5,.6,n))),c==="park"?(f=Jn(f,8824158,(os(t*.012,e*.012,s+7,2)-.5)*.5+.5),o=Jn(o,f,a*.92)):o=Jn(o,f,a*(c==="airport"?.9:.62))}const l=1+r*.1,h=Math.min(255,Math.max(0,Math.round((o>>16&255)*l))),u=Math.min(255,Math.max(0,Math.round((o>>8&255)*l))),d=Math.min(255,Math.max(0,Math.round((o&255)*l)));return h<<16|u<<8|d}let ko=null;function Z_(){return ko||(ko=new rc({vertexColors:!0,roughness:1,metalness:0})),ko}function K_(i,t,e,n){const s=i.step,r=Math.round(n/s),o=r+1,a=t*r,c=e*r,l=new Float32Array(o*o*3),h=new Float32Array(o*o*3),u=new Float32Array(o*o*3),d=[],f=new Zt;for(let _=0;_<o;_++){const m=c+_,p=m*s;for(let x=0;x<o;x++){const E=a+x,v=E*s,A=i.nodeHeight(E,m),T=(_*o+x)*3;l[T]=v,l[T+1]=A,l[T+2]=p,f.set(j_(i,v,p,A,i.seed)),h[T]=f.r,h[T+1]=f.g,h[T+2]=f.b;const C=i.nodeHeight(E-1,m),I=i.nodeHeight(E+1,m),M=i.nodeHeight(E,m-1),S=i.nodeHeight(E,m+1);let L=C-I,U=2*s,z=M-S;const F=1/Math.hypot(L,U,z);L*=F,U*=F,z*=F,u[T]=L,u[T+1]=U,u[T+2]=z}}for(let _=0;_<o-1;_++)for(let m=0;m<o-1;m++){const p=_*o+m,x=(_+1)*o+m,E=_*o+m+1,v=(_+1)*o+m+1;d.push(p,x,E,x,v,E)}const g=new Mn;return g.setAttribute("position",new rn(l,3)),g.setAttribute("normal",new rn(u,3)),g.setAttribute("color",new rn(h,3)),g.setIndex(d),g.computeBoundingSphere(),g}function J_(i){const e=new Js(6e4,6e4,1,1);e.rotateX(-Math.PI/2);const n=new rc({color:1925760,roughness:.2,metalness:.25,transparent:!0,opacity:.86}),s=new me(e,n);s.position.y=ce.world.seaLevel,s.name="water",s.renderOrder=1,i.add(s);const r=new A_,o=ce.world.seaLevel+.02;for(let l=-19200;l<19200;l+=340){const u=44+Se(11,Math.round(l),3,7)*70,d=2.2+Se(5,Math.round(l),9,1)*3.2,f=Ke(l)+(Se(2,Math.round(l),4,8)-.5)*(Ve*1.1),g=l,_=Ke(l+20)-Ke(l-20),m=40,p=Math.hypot(_,m),x=_/p,E=m/p,v=-E,A=x,T=u/2,C=d/2,I=f-x*T-v*C,M=g-E*T-A*C,S=f-x*T+v*C,L=g-E*T+A*C,U=f+x*T+v*C,z=g+E*T+A*C,F=f+x*T-v*C,$=g+E*T-A*C;r.quad(I,o,M,S,o,L,U,o,z,F,o,$,10475240,.7,0,1,0),r.quad(I,o,M,F,o,$,U,o,z,S,o,L,10475240,.7,0,1,0)}const a=new ic({vertexColors:!0,transparent:!0,opacity:.16,depthWrite:!1,side:Cn}),c=new me(r.build(),a);return c.name="water-highlights",c.renderOrder=2,i.add(c),s}const Ee=ce.world.chunkSize,Fo=13820393,Oo={high:{view:ce.world.viewRadius,fogNear:ce.world.fogNear,fogFar:ce.world.fogFar},balanced:{view:800,fogNear:170,fogFar:770},performance:{view:540,fogNear:130,fogFar:510}};function Q_(i,t){i.add(new gf(13953023,10323555,1.05));const e=new Rh(16770749,2.25);if(e.position.set(90,160,55),e.castShadow=t,t){e.shadow.mapSize.set(2048,2048);const n=90;e.shadow.camera.left=-n,e.shadow.camera.right=n,e.shadow.camera.top=n,e.shadow.camera.bottom=-n,e.shadow.camera.near=10,e.shadow.camera.far=460,e.shadow.bias=-5e-4,e.shadow.normalBias=.04}return i.add(e),i.add(e.target),e}function Ar(i,t,e,n,s,r){const o=i<e?e-i:i>n?i-n:0,a=t<s?s-t:t>r?t-r:0;return Math.hypot(o,a)}const zo=()=>typeof performance<"u"?performance.now():Date.now();function tx(i,t){const e=Oh();i.background=new Zt(10471138),i.fog=new Bs(Fo,ce.world.fogNear,ce.world.fogFar),J_(i);const n=Q_(i,t.shadows),s=p_(i,n.position.clone().sub(n.target.position),t.quality??"high"),r={instances:[],colliders:[]},o=r.colliders,a=r.instances;for(const k of a)k.group.visible=!1;const c=new Ae;c.name="streamed-world",i.add(c);const l=[],h=[],u=new Map,d=Math.ceil(e.half/Ee)+1;let f=Oo[t.quality??"high"].view,g=ce.world.colliderRadius,_=NaN,m=NaN,p=!0,x=!0,E=NaN,v=NaN;const A=(k,G)=>{const et=`${k},${G}`,K=k*Ee,xt=K+Ee,Tt=G*Ee,mt=Tt+Ee,ht=new Ae;ht.name=`chunk-${k}-${G}`,ht.matrixAutoUpdate=!1,c.add(ht);const N=[],R=[],H=K_(e,k,G,Ee),Y=new me(H,Z_());Y.name="terrain",Y.receiveShadow=!0,Y.matrixAutoUpdate=!1,ht.add(Y);const J={cx:k,cz:G,key:et,group:ht,minX:K,maxX:xt,minZ:Tt,maxZ:mt,colliders:N,roads:R};return u.set(et,J),J},T=k=>{c.remove(k.group),k.group.traverse(G=>{G instanceof hf?G.dispose():G instanceof me&&G.geometry.dispose()}),u.delete(k.key),p=!0,x=!0},C=[],I=()=>{l.length=0;const k=g;for(const G of u.values()){let et=!1;for(const K of C)if(Ar(K.x,K.z,G.minX,G.maxX,G.minZ,G.maxZ)<=k+2){et=!0;break}if(et)for(const K of G.colliders){let xt=!1;for(const Tt of C)if(K.maxX>=Tt.x-k&&K.minX<=Tt.x+k&&K.maxZ>=Tt.z-k&&K.minZ<=Tt.z+k){xt=!0;break}xt&&l.push(K)}}for(const G of o){let et=!1;for(const K of C)if(G.maxX>=K.x-k&&G.minX<=K.x+k&&G.maxZ>=K.z-k&&G.minZ<=K.z+k){et=!0;break}et&&l.push(G)}},M=()=>{h.length=0;const k=420;for(const G of u.values()){let et=!1;for(const K of C)if(Ar(K.x,K.z,G.minX,G.maxX,G.minZ,G.maxZ)<=k){et=!0;break}et&&h.push(...G.roads)}},S=(k,G,et)=>{C.length=0,C.push({x:k,z:G});for(const mt of et)C.push({x:mt.x,z:mt.z});(!Number.isFinite(_)||Math.hypot(k-_,G-m)>6)&&(_=k,m=G,p=!0);const K=f+Ee*1.5;for(const mt of[...u.values()]){let ht=!1;for(const N of C)if(Ar(N.x,N.z,mt.minX,mt.maxX,mt.minZ,mt.maxZ)<=K){ht=!0;break}ht||T(mt)}const xt=[],Tt=new Set;for(const mt of C){const ht=Math.floor((mt.x-f)/Ee),N=Math.floor((mt.x+f)/Ee),R=Math.floor((mt.z-f)/Ee),H=Math.floor((mt.z+f)/Ee);for(let Y=R;Y<=H;Y++)for(let J=ht;J<=N;J++){if(Math.abs(J)>d||Math.abs(Y)>d)continue;const it=`${J},${Y}`;if(u.has(it)||Tt.has(it))continue;const vt=Ar(mt.x,mt.z,J*Ee,J*Ee+Ee,Y*Ee,Y*Ee+Ee);vt>f||(Tt.add(it),xt.push({cx:J,cz:Y,d:vt}))}}if(xt.length){xt.sort((N,R)=>N.d-R.d);const mt=zo();let ht=0;for(const N of xt)if(A(N.cx,N.cz),ht++,p=!0,x=!0,ht>=2||zo()-mt>6)break}for(const mt of a){let ht=!1;for(const N of C)if(Math.hypot(N.x-mt.def.x,N.z-mt.def.z)<=f+mt.def.reserve+260){ht=!0;break}mt.group.visible=ht}p&&(I(),p=!1),(x||!Number.isFinite(E)||Math.hypot(k-E,G-v)>40)&&(E=k,v=G,M(),x=!1)},L=Math.floor(Hn.x/Ee),U=Math.floor(Hn.z/Ee);for(let k=-1;k<=1;k++)for(let G=-1;G<=1;G++)A(L+G,U+k);const z=(k,G)=>{const et=u.get(`${Math.floor(k/Ee)},${Math.floor(G/Ee)}`);if(!et)return 0;let K=0;for(const xt of et.roads){if(xt.kind==="bridge")continue;const Tt=xt.width/2;let mt=1/0,ht=-1/0,N=1/0,R=-1/0;for(const[H,Y]of xt.points)H<mt&&(mt=H),H>ht&&(ht=H),Y<N&&(N=Y),Y>R&&(R=Y);if(!(k<mt-Tt||k>ht+Tt||G<N-Tt||G>R+Tt)&&Nh(k,G,xt.points)<=Tt){const H=z_(xt.kind,xt.name);H>K&&(K=H)}}return K},F=(k,G)=>W_(e,k,G)+z(k,G),$=(k,G)=>z(k,G)>0?"road":"sand",X=Oo[t.quality??"high"];i.fog=new Bs(Fo,X.fogNear,X.fogFar);const tt={colliders:l,roads:h,mainRoads:[],districts:pn,landmarks:[],spawn:Hn,half:e.half,raster:null,rasterHalf:e.half,tigrisX:Ke,riverHalf:Ve,terrain:e};return S(Hn.x,Hn.z,[]),{terrain:e,colliders:l,roads:h,map:tt,ground:F,surfaceAt:$,update(k,G,et=[]){s.update(k,G,zo()/1e3);const K=Math.round(k/2)*2,xt=Math.round(G/2)*2;n.target.position.set(K,0,xt),n.position.set(K+90,160,xt+55),n.target.updateMatrixWorld(),S(k,G,et)},setQuality(k){const G=Oo[k];f=G.view,i.fog=new Bs(Fo,G.fogNear,G.fogFar),s.setQuality(k),p=!0,_=NaN}}}const Qi=(i,t=.92)=>new rc({color:i,roughness:t,flatShading:!0});function Ps(i,t,e,n){const s=new Ri(i,t,e,10),r=new me(s,n);r.position.y=-e/2,r.castShadow=!0;const o=new me(new gs(i,10,8),n);o.castShadow=!0;const a=new Ae;return a.add(r,o),a}function ts(i,t,e=1,n=1,s=1){const r=new me(new gs(i,12,10),t);return r.scale.set(e,n,s),r.castShadow=!0,r}function ex(i=3046763){const t=Qi(13011043),e=Qi(i),n=Qi(3752013),s=Qi(2564638,.75),r=Qi(1906451,1),o=Qi(15262420),a=new Ae,c=new Ae;c.position.y=.96,a.add(c);const l=new me(new Ri(.165,.145,.24,12),n);l.scale.set(1.18,1,.72),l.position.y=-.03,l.castShadow=!0,c.add(l);const h=new Ae;h.position.y=.04,c.add(h);const u=new me(new Ri(.195,.155,.52,14),e);u.scale.set(1.22,1,.66),u.position.y=.26,u.castShadow=!0,h.add(u);const d=ts(.19,e,1.24,.55,.68);d.position.y=.49,h.add(d);const f=new Ae;f.position.y=.26,h.add(f);const g=new me(new Ri(.085,.105,.07,12),o);g.position.y=.53,h.add(g);const _=new Ae;_.position.y=.5,h.add(_);const m=new me(new Ri(.052,.062,.15,10),t);m.position.y=.03,m.castShadow=!0,_.add(m);const p=new Ae;p.position.y=.09,_.add(p);const x=ts(.145,t,.9,1.16,.97);x.position.y=.16,p.add(x);const E=ts(.105,t,.82,.8,.9);E.position.set(0,.07,.015),p.add(E);const v=new me(new gs(.153,14,10,0,Math.PI*2,0,Math.PI*.56),r);v.scale.set(.93,1.12,1),v.position.set(0,.185,-.014),v.castShadow=!0,p.add(v);for(const L of[-1,1]){const U=ts(.036,t,.55,1,.8);U.position.set(.132*L,.16,0),p.add(U)}const A=L=>{const U=new Ae;U.position.set(.255*L,.44,0),h.add(U),U.add(Ps(.062,.07,.16,e));const z=Ps(.052,.062,.15,t);z.position.y=-.14,U.add(z);const F=new Ae;F.position.y=-.3,U.add(F),F.add(Ps(.046,.056,.24,t));const $=ts(.052,t,.75,1.3,.95);$.position.y=-.31,F.add($);const X=new Ae;return X.position.y=-.31,F.add(X),{shoulder:U,fore:F,handAnchor:X}},T=L=>{const U=new Ae;U.position.set(.115*L,-.06,0),c.add(U),U.add(Ps(.088,.072,.44,n));const z=new Ae;z.position.y=-.46,U.add(z),z.add(Ps(.062,.05,.38,n));const F=new Ae;F.position.set(0,-.405,0),z.add(F);const $=new me(new ms(.115,.075,.27),s);$.position.set(0,0,.05),$.castShadow=!0,F.add($);const X=ts(.055,s,1.05,.65,1.1);X.position.set(0,-.01,.175),F.add(X);const tt=new Ae;return tt.position.set(0,0,.05),F.add(tt),{hip:U,shin:z,ankle:F,footAnchor:tt}},C=A(-1),I=A(1),M=T(-1),S=T(1);return{group:a,hips:c,spine:h,torso:h,neck:_,head:p,chest:f,armL:C.shoulder,armR:I.shoulder,foreL:C.fore,foreR:I.fore,handL:C.handAnchor,handR:I.handAnchor,legL:M.hip,legR:S.hip,shinL:M.shin,shinR:S.shin,ankleL:M.ankle,ankleR:S.ankle,footL:M.footAnchor,footR:S.footAnchor}}const es=(i,t)=>({obj:i,axis:t});function nx(i){const t=(n,s)=>[es(n,"x"),es(n,"z"),es(s,"x")],e=(n,s)=>[es(n,"x"),es(n,"z"),es(s,"x")];return[{a:i.hips,b:i.chest,r:.25,core:!0,joints:[]},{a:i.chest,b:i.head,r:.18,core:!0,joints:[]},{a:i.legL,b:i.shinL,r:.11,core:!1,joints:e(i.legL,i.shinL)},{a:i.shinL,b:i.footL,r:.08,core:!1,joints:e(i.legL,i.shinL)},{a:i.legR,b:i.shinR,r:.11,core:!1,joints:e(i.legR,i.shinR)},{a:i.shinR,b:i.footR,r:.08,core:!1,joints:e(i.legR,i.shinR)},{a:i.armL,b:i.foreL,r:.07,core:!1,joints:t(i.armL,i.foreL)},{a:i.foreL,b:i.handL,r:.065,core:!1,joints:t(i.armL,i.foreL)},{a:i.armR,b:i.foreR,r:.07,core:!1,joints:t(i.armR,i.foreR)},{a:i.foreR,b:i.handR,r:.065,core:!1,joints:t(i.armR,i.foreR)}]}const ti=new W,ei=new W,nn=new W,vi=new W,ix=[.05,.25,.5,.75,.95,1];function sx(i,t){let e=null,n=.001;for(const s of i){s.a.getWorldPosition(ti),s.b.getWorldPosition(ei);const r=Math.min(ti.x,ei.x)-s.r,o=Math.max(ti.x,ei.x)+s.r,a=Math.min(ti.y,ei.y)-s.r,c=Math.max(ti.y,ei.y)+s.r,l=Math.min(ti.z,ei.z)-s.r,h=Math.max(ti.z,ei.z)+s.r;for(const u of t){const d=u.base??0;if(!(o<u.minX||r>u.maxX||c<d||a>u.height||h<u.minZ||l>u.maxZ))for(const f of ix){nn.lerpVectors(ti,ei,f);const g=ii.clamp(nn.x,u.minX,u.maxX),_=ii.clamp(nn.y,d,u.height),m=ii.clamp(nn.z,u.minZ,u.maxZ),p=nn.x-g,x=nn.y-_,E=nn.z-m,v=p*p+x*x+E*E;if(v>=s.r*s.r)continue;const A=v<=1e-8;if(A){let I=1/0;const M=(S,L,U)=>{const z=S*S+L*L+U*U;z<I&&(I=z,vi.set(S,L,U))};M(u.minX-s.r-nn.x,0,0),M(u.maxX+s.r-nn.x,0,0),M(0,u.height+s.r-nn.y,0),d>.05&&M(0,d-s.r-nn.y,0),M(0,0,u.minZ-s.r-nn.z),M(0,0,u.maxZ+s.r-nn.z)}else{const I=Math.sqrt(v),M=(s.r-I)/I;vi.set(p*M,x*M,E*M)}const T=Math.hypot(vi.x,vi.z);if(!s.core&&!A&&vi.y>T)continue;const C=s.core?T:vi.length();C>n&&(n=C,e={seg:s,push:vi.clone(),point:nn.clone()})}}}return e}const Re=ce.player,ye=ce.world.bound,Bo=.7,rx=.96,ox=new W,wr=new W,Pr=new W,ax=new W,cx=new W,Ml=new Li,Sl=new Li,bl=new W,El=new W,Tl=new W,Cl=new W,Ho=new W,lx=new W(0,-1,0),Et=ii.clamp,Me=(i,t)=>1-Math.exp(-t*i);function Ns(i,t){let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}function Ls(i,t,e){return i+Ns(i,t)*e}class Rl{constructor(t,e,n,s=()=>0){this.colliders=n,this.ground=s,this.name=t,this.rig=ex(e),this.group=this.rig.group,this.segments=nx(this.rig);const r=this.rig,o=(a,c,l)=>new W(a,c,l);this.parts=[{obj:r.hips,off:o(0,-.02,0),r:.24,auth:1,core:!0},{obj:r.chest,off:o(0,0,0),r:.26,auth:1,core:!0},{obj:r.head,off:o(0,.16,0),r:.16,auth:1,core:!0},{obj:r.shinL,off:o(0,-.2,0),r:.12,auth:.55,core:!1},{obj:r.shinR,off:o(0,-.2,0),r:.12,auth:.55,core:!1},{obj:r.footL,off:o(0,0,0),r:.15,auth:.55,core:!1},{obj:r.footR,off:o(0,0,0),r:.15,auth:.55,core:!1},{obj:r.handL,off:o(0,0,0),r:.09,auth:.4,core:!1},{obj:r.handR,off:o(0,0,0),r:.09,auth:.4,core:!1}]}colliders;ground;rig;group;velocity=new W;yaw=Math.PI;grounded=!0;running=!1;speed=0;name;onFootstep=null;flying=!1;flyBlend=0;time=0;phase=0;lastStepIndex=0;prevSpeed=0;accelSmooth=0;prevYawAnim=0;yawVelSmooth=0;slopePitch=0;slopeRoll=0;lookYaw=0;lookPitch=0;camLook=!1;camLookYaw=0;camLookPitch=0;landT=99;landStrength=0;landSmooth=0;prevJoint=new Map;staggerT=99;staggerStrength=0;airTime=0;footDiffL=0;footDiffR=0;footLiftL=0;footLiftR=0;cautionSmooth=1;balanceAmt=0;mantle=null;mantleBlend=0;pendingJumpT=0;crouchAmt=0;jumpBufferT=0;coyoteT=0;mantleGrab=new W;mantleRight=new W(1,0,0);mantleInward=new W(0,0,1);moveBlend=0;airBlend=0;airVyLatch=0;airFallLatch=0;descentRate=0;netGrounded=!0;parts;segments;get position(){return this.group.position}setCameraLook(t,e){this.camLook=!0,this.camLookYaw=t,this.camLookPitch=e}clearCameraLook(){this.camLook=!1}spawn(t,e,n){this.group.position.set(t,this.ground(t,e),e),this.yaw=n,this.prevYawAnim=n,this.velocity.set(0,0,0),this.grounded=!0,this.speed=0,this.prevSpeed=0,this.landT=99,this.staggerT=99,this.landSmooth=0,this.prevJoint.clear(),this.lookYaw=0,this.lookPitch=0,this.moveBlend=0,this.airBlend=0,this.airVyLatch=0,this.airFallLatch=0,this.descentRate=0,this.footDiffL=0,this.footDiffR=0,this.footLiftL=0,this.footLiftR=0,this.cautionSmooth=1,this.balanceAmt=0,this.mantle=null,this.mantleBlend=0,this.pendingJumpT=0,this.jumpBufferT=0,this.coyoteT=0,this.crouchAmt=0,this.group.rotation.set(0,n,0)}supportHeightAt(t,e,n){return this.supportInfoAt(t,e,n).height}supportInfoAt(t,e,n){let s=this.ground(t,e),r=t,o=e,a=Math.min(ye-Math.abs(t),ye-Math.abs(e)),c={minX:-ye,maxX:ye,minZ:-ye,maxZ:ye},l=!1;for(const h of this.colliders)t>=h.minX&&t<=h.maxX&&e>=h.minZ&&e<=h.maxZ&&h.height>s&&h.height<=n+Bo&&(s=h.height,r=(h.minX+h.maxX)/2,o=(h.minZ+h.maxZ)/2,a=Math.min(t-h.minX,h.maxX-t,e-h.minZ,h.maxZ-e),c=h,l=!0);return{height:s,margin:a,cx:r,cz:o,rect:c,onCollider:l}}step(t,e,n,s,r=!1,o=!1){this.running=n;const a=this.group.position;if(this.flying){this.stepFlight(t,e,n,r,o);return}const c=this.grounded,l=Et(e.length(),0,1);if(this.mantle){const m=this.mantle;m.t+=t;const p=Et(m.t/m.dur,0,1),x=p*p*(3-2*p);a.lerpVectors(m.from,m.to,x),a.y+=Math.sin(p*Math.PI)*.1,this.velocity.set(0,0,0),this.speed=0,this.grounded=!1,this.yaw=Ls(this.yaw,m.yaw,Me(t,12)),this.group.rotation.y=this.yaw,p>=1&&(a.y=m.to.y,this.mantle=null,this.grounded=!0),this.animate(t);return}let h=1;if(this.grounded&&l>.05){const m=e.x/l,p=e.z/l,x=this.supportHeightAt(a.x+m*.55,a.z+p*.55,a.y),E=this.supportHeightAt(a.x,a.z,a.y),v=(x-E)/.55;h=Et(1-v*.18,.75,1.12)}if(this.grounded){const m=this.supportInfoAt(a.x,a.z,a.y),p=(G,et)=>{let K=1/0;return G>1e-4?K=Math.min(K,(m.rect.maxX-a.x)/G):G<-1e-4&&(K=Math.min(K,(m.rect.minX-a.x)/G)),et>1e-4?K=Math.min(K,(m.rect.maxZ-a.z)/et):et<-1e-4&&(K=Math.min(K,(m.rect.minZ-a.z)/et)),K},x=Math.sin(this.yaw),E=Math.cos(this.yaw),v=Math.cos(this.yaw),A=-Math.sin(this.yaw),T=this.supportHeightAt(a.x,a.z,a.y),C=(G,et)=>{const K=this.supportHeightAt(a.x+G*.32,a.z+et*.32,a.y),xt=this.supportHeightAt(a.x+G*.55,a.z+et*.55,a.y),Tt=ht=>ht>T+.04&&ht<=T+Bo,mt=ht=>ht<T-.04&&ht>.05;return Tt(K)||Tt(xt)||mt(K)||mt(xt)},I=p(x,E),M=p(-x,-E),S=p(-v,-A),L=p(v,A),U=I+M>=.5,z=U&&C(x,E)?1.2:I,F=U&&C(-x,-E)?1.2:M,tt=Math.min(z,F,S,L),k=Et(.45+tt*.8,.45,1);this.cautionSmooth+=(k-this.cautionSmooth)*Me(t,6),this.balanceAmt=1-this.cautionSmooth}else this.cautionSmooth+=(1-this.cautionSmooth)*Me(t,3),this.balanceAmt=1-this.cautionSmooth;const u=(n?Re.runSpeed:Re.walkSpeed)*h*(this.grounded?this.cautionSmooth:1),d=Me(t,this.grounded?l>.05?9:11:1.6);if(this.velocity.x+=(e.x*u-this.velocity.x)*d,this.velocity.z+=(e.z*u-this.velocity.z)*d,this.grounded?this.coyoteT=.1:this.coyoteT=Math.max(0,this.coyoteT-t),this.pendingJumpT>0)this.pendingJumpT-=t,this.pendingJumpT<=0&&(this.pendingJumpT=0,this.velocity.y=Re.jumpVelocity,this.grounded=!1,this.coyoteT=0);else if(s&&this.grounded)this.pendingJumpT=.08;else if(s&&this.coyoteT>0&&this.velocity.y<=.5)this.velocity.y=Re.jumpVelocity,this.grounded=!1,this.coyoteT=0;else if(this.grounded)this.velocity.y=0;else{s?this.jumpBufferT=.15:this.jumpBufferT=Math.max(0,this.jumpBufferT-t);const m=this.velocity.y<0?Re.fallGravityMultiplier:r?1:Re.lowJumpGravityMultiplier;this.velocity.y+=Re.gravity*m*t}const f=a.y;a.x+=this.velocity.x*t,a.z+=this.velocity.z*t,a.y+=this.velocity.y*t;let g=0;a.x>ye&&(g=Math.max(g,this.velocity.x),a.x=ye,this.velocity.x=Math.min(0,this.velocity.x)),a.x<-ye&&(g=Math.max(g,-this.velocity.x),a.x=-ye,this.velocity.x=Math.max(0,this.velocity.x)),a.z>ye&&(g=Math.max(g,this.velocity.z),a.z=ye,this.velocity.z=Math.min(0,this.velocity.z)),a.z<-ye&&(g=Math.max(g,-this.velocity.z),a.z=-ye,this.velocity.z=Math.max(0,this.velocity.z)),g=Math.max(g,this.resolvePartCollisions(a));let _=!1;if(!this.grounded&&r&&(_=this.tryMantle(a,e,l)),!_){let m=this.supportHeightAt(a.x,a.z,f);if(c){const p=Math.sin(this.yaw),x=Math.cos(this.yaw);if(this.velocity.x*p+this.velocity.z*x>.5){const v=this.supportHeightAt(a.x+p*.5,a.z+x*.5,f);v>m+.45&&(m=v)}}if(this.velocity.y<=0&&a.y<=m)if(!c)m-f>.12&&this.startLedgeCatch(a,f,m)?this.velocity.set(0,0,0):(this.velocity.y<-3&&this.triggerLand(Et(-this.velocity.y/13,.25,1)),a.y=m,this.jumpBufferT>0&&(this.pendingJumpT=.08,this.jumpBufferT=0),this.velocity.y=0,this.grounded=!0,this.descentRate=0);else if(a.y<m){const p=Math.hypot(this.velocity.x,this.velocity.z),x=Et(1.4+p*.5,1.4,4.2);a.y=Math.min(m,a.y+x*t),this.velocity.y=0,this.grounded=!0,this.descentRate=0}else a.y=m,this.velocity.y=0,this.grounded=!0,this.descentRate=0;else if(c&&this.velocity.y<=0&&f-m<=.6&&m<f){const p=24*Re.fallGravityMultiplier;this.descentRate=Math.min(this.descentRate+p*t,7),a.y-=this.descentRate*t,a.y<=m&&(a.y=m,this.velocity.y=0,this.descentRate=0),this.grounded=!0}else this.grounded=!1,this.descentRate=0}if(g>4.5&&this.staggerT>.3&&(this.staggerT=0,this.staggerStrength=Et(g/11,.3,1)),this.speed=Math.hypot(this.velocity.x,this.velocity.z),l>.08&&this.speed>.5){const m=Math.atan2(this.velocity.x,this.velocity.z);this.yaw=Ls(this.yaw,m,Math.min(1,Re.turnRate*t))}else l>.08&&(this.yaw=Ls(this.yaw,Math.atan2(e.x,e.z),Math.min(1,Re.turnRate*t)));this.group.rotation.y=this.yaw,this.animate(t)}stepFlight(t,e,n,s,r){const o=this.group.position,a=n?Re.flySprint:Re.flySpeed,c=Me(t,3.2);this.velocity.x+=(e.x*a-this.velocity.x)*c,this.velocity.z+=(e.z*a-this.velocity.z)*c;const l=(s?Re.flyClimb:0)-(r?Re.flyClimb:0);this.velocity.y+=(l-this.velocity.y)*Me(t,4),o.x+=this.velocity.x*t,o.z+=this.velocity.z*t,o.y+=this.velocity.y*t;let h=0;o.x>ye&&(h=Math.max(h,this.velocity.x),o.x=ye,this.velocity.x=Math.min(0,this.velocity.x)),o.x<-ye&&(h=Math.max(h,-this.velocity.x),o.x=-ye,this.velocity.x=Math.max(0,this.velocity.x)),o.z>ye&&(h=Math.max(h,this.velocity.z),o.z=ye,this.velocity.z=Math.min(0,this.velocity.z)),o.z<-ye&&(h=Math.max(h,-this.velocity.z),o.z=-ye,this.velocity.z=Math.max(0,this.velocity.z)),h=Math.max(h,this.resolvePartCollisions(o)),h>4.5&&this.staggerT>.3&&(this.staggerT=0);const u=this.supportHeightAt(o.x,o.z,o.y);if(o.y<=u?(o.y=u,this.velocity.y<0&&(this.velocity.y=0),this.grounded=!0,this.descentRate=0):this.grounded=!1,this.speed=Math.hypot(this.velocity.x,this.velocity.z),this.speed>.6&&e.lengthSq()>.01){const d=Math.atan2(this.velocity.x,this.velocity.z);this.yaw=Ls(this.yaw,d,Math.min(1,Re.turnRate*.5*t))}this.group.rotation.y=this.yaw,this.animate(t)}resolvePartCollisions(t){this.group.updateMatrixWorld(!0);let e=0,n=0,s=0;for(const r of this.parts){const o=r.obj.localToWorld(ox.copy(r.off));o.x+=n,o.z+=s;for(const a of this.colliders){if(!r.core&&a.height-o.y<Bo)continue;const c=a.base??0;if(c>.05&&o.y<=c)continue;if(o.x>=a.minX&&o.x<=a.maxX&&o.z>=a.minZ&&o.z<=a.maxZ){if(!r.core||o.y>=a.height)continue;const A=o.x-(a.minX-r.r),T=a.maxX+r.r-o.x,C=o.z-(a.minZ-r.r),I=a.maxZ+r.r-o.z,M=Math.min(A,T,C,I);M===A?(t.x-=A,n-=A,this.velocity.x>0&&(e=Math.max(e,this.velocity.x),this.velocity.x=0)):M===T?(t.x+=T,n+=T,this.velocity.x<0&&(e=Math.max(e,-this.velocity.x),this.velocity.x=0)):M===C?(t.z-=C,s-=C,this.velocity.z>0&&(e=Math.max(e,this.velocity.z),this.velocity.z=0)):(t.z+=I,s+=I,this.velocity.z<0&&(e=Math.max(e,-this.velocity.z),this.velocity.z=0));continue}const h=Et(o.x,a.minX,a.maxX),u=Et(o.y,c,a.height),d=Et(o.z,a.minZ,a.maxZ),f=o.x-h,g=o.y-u,_=o.z-d,m=f*f+g*g+_*_;if(m>=r.r*r.r||m<1e-8)continue;const p=Math.sqrt(m),x=(r.r-p)/p,E=f*x*r.auth,v=_*x*r.auth;if(!(Math.abs(E)<1e-6&&Math.abs(v)<1e-6)&&(t.x+=E,t.z+=v,n+=E,s+=v,o.x+=E,o.z+=v,r.core)){const A=Math.hypot(f,_);if(A>1e-6){const T=f/A,C=_/A,I=this.velocity.x*T+this.velocity.z*C;I<0&&(e=Math.max(e,-I),this.velocity.x-=I*T,this.velocity.z-=I*C)}}}}return e}tryMantle(t,e,n){if(this.velocity.y>2.5||this.velocity.y<-4.5)return!1;const s=n>.1?e.x/n:Math.sin(this.yaw),r=n>.1?e.z/n:Math.cos(this.yaw);let o=null;for(const c of this.colliders){const l=c.height;if(l<1.2)continue;let h,u,d,f,g=0;if(t.x>=c.minX&&t.x<=c.maxX&&t.z>=c.minZ&&t.z<=c.maxZ){if(t.y>=l-.05)continue;const v=t.x-c.minX,A=c.maxX-t.x,T=t.z-c.minZ,C=c.maxZ-t.z,I=Math.min(v,A,T,C);if(I>.35)continue;I===v?(h=c.minX,u=t.z,d=-1,f=0):I===A?(h=c.maxX,u=t.z,d=1,f=0):I===T?(h=t.x,u=c.minZ,d=0,f=-1):(h=t.x,u=c.maxZ,d=0,f=1)}else{h=Et(t.x,c.minX,c.maxX),u=Et(t.z,c.minZ,c.maxZ);const v=t.x-h,A=t.z-u;if(g=Math.hypot(v,A),g<.05||g>.62)continue;d=v/g,f=A/g}if(-(s*d+r*f)<.45)continue;const m=l-t.y;if(m<.05||m>2.3)continue;let p=h-d*.55,x=u-f*.55;c.minX+.45<=c.maxX-.45&&(p=Et(p,c.minX+.45,c.maxX-.45)),c.minZ+.45<=c.maxZ-.45&&(x=Et(x,c.minZ+.45,c.maxZ-.45));const E=g+m*.1;(!o||E<o.score)&&(o={top:l,x:p,z:x,inX:-d,inZ:-f,grabX:h,grabZ:u,score:E})}if(!o)return!1;const a=Math.atan2(o.inX,o.inZ);return this.mantle={t:0,dur:.48,from:t.clone(),to:new W(o.x,o.top,o.z),yaw:a,grab:new W(o.grabX,o.top,o.grabZ),right:new W(Math.cos(a),0,-Math.sin(a))},this.mantleGrab.copy(this.mantle.grab),this.mantleRight.copy(this.mantle.right),this.mantleInward.set(o.inX,0,o.inZ),this.velocity.set(0,0,0),!0}triggerLand(t){this.landT=0,this.landStrength=t}startLedgeCatch(t,e,n){const s=this.supportInfoAt(t.x,t.z,e),r=s.rect;if(!s.onCollider||n<=.05)return!1;const o=t.x-r.minX,a=r.maxX-t.x,c=t.z-r.minZ,l=r.maxZ-t.z,h=Math.min(o,a,c,l);if(h>.45)return!1;let u=0,d=0,f=t.x,g=t.z;h===o?(u=1,f=r.minX,g=Et(t.z,r.minZ,r.maxZ)):h===a?(u=-1,f=r.maxX,g=Et(t.z,r.minZ,r.maxZ)):h===c?(d=1,g=r.minZ,f=Et(t.x,r.minX,r.maxX)):(d=-1,g=r.maxZ,f=Et(t.x,r.minX,r.maxX));const _=n-Math.min(e,t.y),m=Math.min(.32,(r.maxX-r.minX)*.3),p=Math.min(.32,(r.maxZ-r.minZ)*.3),x=Et(t.x+u*.3,r.minX+m,r.maxX-m),E=Et(t.z+d*.3,r.minZ+p,r.maxZ-p),v=Math.atan2(u,d);return this.mantle={t:0,dur:Et(.28+_*.34,.3,.52),from:t.clone(),to:new W(x,n,E),yaw:v,grab:new W(f,n,g),right:new W(Math.cos(v),0,-Math.sin(v))},this.mantleGrab.copy(this.mantle.grab),this.mantleRight.copy(this.mantle.right),this.mantleInward.set(u,0,d),this.pendingJumpT=0,!0}setNetworkPose(t){this.netTarget={...t}}netTarget=null;updateRemote(t){const e=this.netTarget;if(!e)return;const n=this.group.position;(Math.hypot(e.x-n.x,e.z-n.z)>25||Math.abs(e.y-n.y)>12)&&n.set(e.x,e.y,e.z);const s=n.y,r=Me(t,ce.network.interpolation);n.x+=(e.x-n.x)*r,n.y+=(e.y-n.y)*r,n.z+=(e.z-n.z)*r,this.yaw=Ls(this.yaw,e.yaw,r),this.group.rotation.y=this.yaw,e.camYaw!==void 0&&this.setCameraLook(e.camYaw,e.camPitch??0),this.speed=e.speed,this.running=e.run;const o=t>0?(e.y-s)/t:0;e.grounded&&!this.netGrounded&&o<-2.5&&this.triggerLand(Et(-o/13,.25,1)),this.netGrounded=e.grounded,this.animate(t,e.grounded)}pose(){const t={x:this.position.x,y:this.position.y,z:this.position.z,yaw:this.yaw,speed:this.speed,grounded:this.grounded,run:this.running};return this.camLook&&(t.camYaw=this.camLookYaw,t.camPitch=this.camLookPitch),t}animate(t,e){const n=e??this.grounded,s=this.rig,r=this.group.position;this.time+=t;const o=this.time,a=Et((this.speed-Re.walkSpeed*.95)/(Re.runSpeed*.94-Re.walkSpeed*.95),0,1),c=Math.PI*2,l=Ft=>(Ft%1+1)%1,h=(Ft,Wt,ne)=>Ft+(Wt-Ft)*ne,u=t>0?Et((this.speed-this.prevSpeed)/t,-24,24):0;this.prevSpeed=this.speed,this.accelSmooth+=(u-this.accelSmooth)*Me(t,7);const d=t>0?Ns(this.prevYawAnim,this.yaw)/t:0;if(this.prevYawAnim=this.yaw,this.yawVelSmooth+=(Et(d,-8,8)-this.yawVelSmooth)*Me(t,9),t>0){const Ft=Math.sin(this.yaw),Wt=Math.cos(this.yaw),ne=Math.cos(this.yaw),he=-Math.sin(this.yaw),b=.38,O=this.supportHeightAt(r.x+Ft*b,r.z+Wt*b,r.y),q=this.supportHeightAt(r.x-Ft*b,r.z-Wt*b,r.y),Z=this.supportHeightAt(r.x+ne*b,r.z+he*b,r.y),B=this.supportHeightAt(r.x-ne*b,r.z-he*b,r.y),lt=.6,St=Math.abs(O-q)<=lt?Math.atan2(O-q,b*2):0,At=Math.abs(Z-B)<=lt?Math.atan2(Z-B,b*2):0;this.slopePitch+=(St-this.slopePitch)*Me(t,8),this.slopeRoll+=(At-this.slopeRoll)*Me(t,8)}this.landT+=t,this.staggerT+=t,this.mantleBlend+=((this.mantle?1:0)-this.mantleBlend)*Me(t,10);const f=this.pendingJumpT>0?Math.sin(Et(1-this.pendingJumpT/.08,0,1)*Math.PI*.5):0;this.crouchAmt+=(f-this.crouchAmt)*Me(t,18);const g=this.crouchAmt,_=this.landT<1.2?this.landStrength*Math.exp(-this.landT*5.5):0;this.landSmooth+=(_-this.landSmooth)*Me(t,12);const m=this.landSmooth,p=this.staggerT<2?this.staggerStrength*Math.exp(-this.staggerT*3):0;n?this.airTime=0:this.airTime+=t;const x=n&&this.speed>.25?Et(this.speed/2.2,0,1):0;this.moveBlend+=(x-this.moveBlend)*Me(t,x>this.moveBlend?10:3.2),this.airBlend+=((n?0:1)-this.airBlend)*Me(t,n?7:12);const E=this.moveBlend;this.flyBlend+=((this.flying?1:0)-this.flyBlend)*Me(t,6);const v=(Ft,Wt)=>{for(let ne=1;ne<Wt.length;ne++)if(Ft<=Wt[ne][0]){const[he,b]=Wt[ne-1],[O,q]=Wt[ne],Z=Et((Ft-he)/(O-he),0,1);return b+(q-b)*(Z*Z*(3-2*Z))}return Wt[Wt.length-1][1]},A=.62,C=A+(.26-A)*a,I=1.18,S=I+(2.7-I)*a,L=Et(this.speed/Re.walkSpeed,0,1),U=S*(.62+.38*L),z=1+Et((this.slopePitch-.3)*4.5,0,2)+(1-this.cautionSmooth)*.25,F=this.speed/U*z;n&&this.speed>.05?this.phase+=t*F*c:n||(this.phase+=t*2.2);const $=l(this.phase/c),X=l($+.5),tt=Math.floor(this.phase/Math.PI);tt!==this.lastStepIndex&&(this.lastStepIndex=tt,n&&this.speed>.35&&this.onFootstep?.(this.speed));const k=this.speed*C/Math.max(F,.05),G=Et(this.slopePitch*2.2,0,1),et=Math.sin(o*1.7),K=[[0,-.2],[.07,0],[.36,.02],[.46,.18],[.56,.34],[.62,.46],[.7,.18],[.8,-.06],[.9,-.16],[1,-.2]],xt=[[0,.02],[.06,0],[.14,.1],[.2,.34],[.26,.62],[.36,.86],[.5,.72],[.66,.32],[.8,.02],[.9,-.06],[1,.02]],Tt=Ft=>h(v(Ft,K),v(Ft,xt),a),mt=Ft=>{const Wt=Math.cos(Ft),ne=Math.sin(Ft);return .0375*Wt+(ne>=0?.185*ne:.085*-ne)},ht=.46,N=.405,R=.861,H=.5+(.4-.5)*a,Y=k*H,J=Y-k,it=mt(Tt(0)),vt=mt(Tt(C)),P=.045+.2*a,_t=Ft=>{const Wt=Tt(Ft);if(Ft<C){const B=Ft/C;return{z:Y-k*B,y:mt(Wt),pitch:Wt}}const ne=(Ft-C)/(1-C),he=ne*ne*(3-2*ne),b=J+(Y-J)*he,O=Math.sin(Math.PI*Math.pow(ne,1-.15*a)),q=vt+(it-vt)*he,Z=Math.max(q+P*O,mt(Wt)+.004);return{z:b,y:Z,pitch:Wt}},pt=_t($),rt=_t(X),st=(Ft,Wt,ne)=>{const he=ne-Wt,b=Et(Math.hypot(Ft,he),Math.abs(ht-N)+.03,ht+N-.004),O=Et((b*b-ht*ht-N*N)/(2*ht*N),-1,1),q=Math.acos(O),Z=Math.atan2(Ft,he),B=Math.atan2(N*Math.sin(q),ht+N*Math.cos(q));return[-(Z+B),q]},Lt=Et(this.velocity.y/6,-1,1);n||(this.airVyLatch=Lt,this.airFallLatch=Et(-Lt,0,1));const ft=this.airVyLatch,Gt=(.045+.17*a)*E+Et(this.accelSmooth*.011,-.06,.22)+Et(this.slopePitch,0,.5)*.12*E;s.spine.rotation.x=Gt+m*.38-p*.3+et*.012-ft*.07*this.airBlend,s.spine.rotation.z=Et(-this.yawVelSmooth*this.speed*.011,-.34,.34)+Math.sin(o*21)*.07*p,s.spine.rotation.y=Et(Math.sin(this.phase)*.08*(.45+.55*a)*E-this.yawVelSmooth*.03,-.4,.4),s.hips.rotation.x=0,s.hips.rotation.z=n?Math.sin(o*.45)*.022*(1-E):0,s.hips.rotation.y=-Math.sin(this.phase)*.06*(.45+.55*a)*E;const se=rx-.008-m*.17-g*.13+et*.008*(1-E),re=.038,w=.075,y=.06+(.1-.06)*a,V=re+(w-re)*a,Q=n?-E*V*.5*(1+Math.cos(c*2*($-y))):0,at=se+Q;let nt=1/0;if(n)for(const Ft of[pt,rt]){const Wt=Math.sqrt(Math.max(R*R-Ft.z*Ft.z,4e-4));nt=Math.min(nt,Ft.y+.06+Wt)}const Dt=at-Math.max(0,at-nt)*E;s.hips.position.y=Dt,s.hips.position.x=n?Math.sin(c*$)*(.02-.006*a)*E+Math.sin(o*.45)*.02*(1-E):0;const ut=(Ft,Wt)=>Ft+(Wt-Ft)*E,It=Dt-.06,[Ut,dt]=st(pt.z,pt.y,It),[bt,Xt]=st(rt.z,rt.y,It),Ot=ut(.05,Ut),j=ut(-.05,bt),yt=ut(.07,dt),D=ut(.07,Xt),ot=Math.sin(c*$)*(.3+.42*a)*(1-G*.2),Mt=ut(et*.035,-ot),kt=ut(-et*.035,ot),gt=ut(-.08,-.07-a*.06),ct=ut(.08,.07+a*.06),zt=-(.26+.85*a),Yt=ut(-.14,zt),fe=ut(-.14,zt),le=this.airBlend,Te=(Ft,Wt)=>Ft+(Wt-Ft)*le;let Ue=Te(Ot,-.42-ft*.22),Dn=Te(j,.26-ft*.16),Qe=Te(yt,.5+this.airFallLatch*.45)+m*.55,Sn=Te(D,.32+this.airFallLatch*.4)+m*.55;{const Ft=(1-le)*(.25+.75*E),Wt=(Pt,Ct)=>{const $t=Ct>Pt?14:10,Kt=Pt+(Ct-Pt)*Me(t,$t),te=t*2.8;return Pt+Et(Kt-Pt,-te,te)},ne=Math.sin(this.yaw),he=Math.cos(this.yaw),b=Math.cos(this.yaw),O=-Math.sin(this.yaw),q=(Pt,Ct,$t,Kt)=>{const te=-(Math.sin(Ct)*.46+Math.sin(Ct+$t)*.46),jt=r.x+ne*te+b*Pt,Jt=r.z+he*te+O*Pt,Nt=this.supportHeightAt(jt,Jt,r.y),oe=jt+ne*Kt,Qt=Jt+he*Kt;let ve=this.supportHeightAt(oe,Qt,Nt);return ve===0&&Nt>0&&this.colliders.some(ge=>oe>=ge.minX&&oe<=ge.maxX&&Qt>=ge.minZ&&Qt<=ge.maxZ&&ge.height>Nt)&&(ve=Nt),Et(Math.max(Nt,ve)-r.y,-.5,.4)},Z=.45,B=Pt=>Pt<C?0:Math.sin(Math.PI*(Pt-C)/(1-C)),lt=Et(B($)*1.4,0,1),St=Et(B(X)*1.4,0,1);this.footDiffL=Wt(this.footDiffL,q(-.12,Ue,Qe,Z*lt)),this.footDiffR=Wt(this.footDiffR,q(.12,Dn,Sn,Z*St));const At=1-Et((this.slopePitch-.42)*1.4,0,.55),wt=Pt=>Et(-Pt*(Pt>0?3.2:1.1)*Ft*At,-1.1,.45),Vt=Pt=>Et(Pt*(Pt>0?4.8:2)*Ft*At,-.5,1.6);Ue+=wt(this.footDiffL),Qe+=Vt(this.footDiffL),Dn+=wt(this.footDiffR),Sn+=Vt(this.footDiffR)}{const ne=Math.sin(this.yaw),he=Math.cos(this.yaw),b=Math.cos(this.yaw),O=-Math.sin(this.yaw),q=s.hips.position.y-.06,Z=(Ct,$t,Kt)=>{const te=$t+Kt,jt=-.46*Math.sin($t)-.405*Math.sin(te)+.05*Math.cos(te),Jt=q-.46*Math.cos($t)-.405*Math.cos(te)-.05*Math.sin(te),Nt=s.hips.position.x+Ct;return{x:r.x+ne*jt+b*Nt,z:r.z+he*jt+O*Nt,y:r.y+Jt}},B=(Ct,$t,Kt,te)=>{if(!n)return 0;const jt=Z(Ct,$t,Kt),Jt=.35*te,Nt=this.supportHeightAt(jt.x,jt.z,r.y),oe=Jt>.02?this.supportHeightAt(jt.x+ne*Jt,jt.z+he*Jt,r.y):Nt,Qt=Math.max(Nt,oe),ve=Qt>r.y+.05?.14*te:0,ge=oe<Nt-.03||this.descentRate>0?0:Qt+.04+ve-jt.y;return ge>.03?Et(ge,0,.4):0},lt=Ct=>Ct<C?0:Math.sin(Math.PI*(Ct-C)/(1-C)),St=lt($)*E,At=lt(X)*E,wt=B(-.115,Ue,Qe,St),Vt=B(.115,Dn,Sn,At);this.footLiftL+=(wt-this.footLiftL)*Me(t,wt>this.footLiftL?30:16),this.footLiftR+=(Vt-this.footLiftR)*Me(t,Vt>this.footLiftR?30:16);const Pt=(Ct,$t,Kt)=>{if(Kt<=.002)return[Ct,$t];const te=-.46*Math.sin(Ct)-.405*Math.sin(Ct+$t),jt=.46*Math.cos(Ct)+.405*Math.cos(Ct+$t)-Kt,Jt=Et(Math.hypot(te,jt),Math.abs(.46-.405)+.03,.46+.405-.005),Nt=Et((Jt*Jt-.46*.46-.405*.405)/(2*.46*.405),-1,1),oe=Math.acos(Nt),ve=Math.atan2(te,jt)+Math.atan2(.405*Math.sin(oe),.46+.405*Math.cos(oe));return[-Et(ve,-.35,1.5),Et(oe,.03,2.35)]};[Ue,Qe]=Pt(Ue,Qe,this.footLiftL),[Dn,Sn]=Pt(Dn,Sn,this.footLiftR)}if(s.legL.rotation.x=Ue,s.legR.rotation.x=Dn,s.legL.rotation.z=0,s.legR.rotation.z=0,s.shinL.rotation.x=Math.max(.03,Qe),s.shinR.rotation.x=Math.max(.03,Sn),s.armL.rotation.x=Te(Mt,-.55)+m*.52-p*.42,s.armR.rotation.x=Te(kt,-.32)+m*.52-p*.42,s.armL.rotation.z=Te(gt,-.42)-p*.45,s.armR.rotation.z=Te(ct,.42)+p*.45,s.foreL.rotation.x=Te(Yt,-.55)-m*.2,s.foreR.rotation.x=Te(fe,-.55)-m*.2,s.armL.rotation.y=0,s.armR.rotation.y=0,g>.01){const Ft=(Wt,ne)=>Wt+(ne-Wt)*g;s.legL.rotation.x=Ft(s.legL.rotation.x,-.38),s.legR.rotation.x=Ft(s.legR.rotation.x,-.38),s.shinL.rotation.x=Ft(s.shinL.rotation.x,.95),s.shinR.rotation.x=Ft(s.shinR.rotation.x,.95),s.armL.rotation.x=Ft(s.armL.rotation.x,.55),s.armR.rotation.x=Ft(s.armR.rotation.x,.55),s.spine.rotation.x+=g*.28}if(this.mantleBlend>.01){const Ft=this.mantle?Et(this.mantle.t/this.mantle.dur,0,1):1,Wt=this.mantleBlend,ne=(b,O)=>b+(O-b)*Wt,he=(b,O,q)=>{b.getWorldPosition(wr);const Z=Pr.copy(q).sub(wr).length();Pr.normalize();const B=(wr.x-this.mantleGrab.x)*this.mantleInward.x+(wr.z-this.mantleGrab.z)*this.mantleInward.z,lt=Wt*Et(1-Math.max(0,B)/.25,0,1);s.spine.getWorldQuaternion(Ml).invert(),Pr.applyQuaternion(Ml),Sl.setFromUnitVectors(lx,Pr),b.quaternion.slerp(Sl,lt);const St=-(.15+Et((.62-Z)/.5,0,1)*1.15);O.rotation.x+=(St-O.rotation.x)*lt};he(s.armL,s.foreL,ax.copy(this.mantleGrab).addScaledVector(this.mantleRight,-.18)),he(s.armR,s.foreR,cx.copy(this.mantleGrab).addScaledVector(this.mantleRight,.18)),s.legL.rotation.x=ne(s.legL.rotation.x,-1.15+Ft*.25),s.shinL.rotation.x=ne(s.shinL.rotation.x,1.9-Ft*.9),s.legR.rotation.x=ne(s.legR.rotation.x,.35+Ft*.1),s.shinR.rotation.x=ne(s.shinR.rotation.x,.85),s.spine.rotation.x+=Wt*.22*(1-Ft*.6)}if(this.flyBlend>.01){const Ft=this.flyBlend,Wt=(O,q)=>O+(q-O)*Ft,ne=Et(this.speed/Re.flySpeed,0,1.25),he=Et((ne-.05)/.75,0,1),b=Math.sin(o*2.6);s.hips.rotation.x=Wt(s.hips.rotation.x,.18+he*1.2+Et(Lt,-1,1)*.1),s.armL.rotation.x=Wt(s.armL.rotation.x,.42+he*.55+b*.04),s.armR.rotation.x=Wt(s.armR.rotation.x,.42+he*.55-b*.04),s.armL.rotation.z=Wt(s.armL.rotation.z,-.75-he*.35),s.armR.rotation.z=Wt(s.armR.rotation.z,.75+he*.35),s.foreL.rotation.x=Wt(s.foreL.rotation.x,-.18),s.foreR.rotation.x=Wt(s.foreR.rotation.x,-.18),s.legL.rotation.x=Wt(s.legL.rotation.x,.06+b*.05*he),s.legR.rotation.x=Wt(s.legR.rotation.x,.1-b*.05*he),s.legL.rotation.z=.05*Ft,s.legR.rotation.z=-.05*Ft,s.shinL.rotation.x=Wt(s.shinL.rotation.x,.06),s.shinR.rotation.x=Wt(s.shinR.rotation.x,.06),s.spine.rotation.x=Wt(s.spine.rotation.x,.06+he*.1)}const Ne=ce.look;let li,bn;if(this.camLook){const Ft=Ns(this.yaw,this.camLookYaw);li=Et(Ft,-1.5,Ne.maxYaw),bn=Et(this.camLookPitch,-.45,Ne.maxPitchDown)}else if(this.speed>.5){const Ft=Math.atan2(this.velocity.x,this.velocity.z),Wt=this.velocity.lengthSq()>.1?Ns(this.yaw,Ft):0;li=Et(Wt*.55,-.6,.6),bn=.04+a*.08}else li=Math.sin(o*.31)*.42+Math.sin(o*.83)*.16,bn=Math.sin(o*.47)*.07;bn+=m*.22-p*.28+this.mantleBlend*.12;const Qs=Math.sin(o*23)*.1*p,ki=Et(li+Qs,-1.5,Ne.maxYaw),tr=Et(bn,-.45,Ne.maxPitchDown);this.lookYaw+=Ns(this.lookYaw,ki)*Me(t,Ne.yawRate),this.lookPitch+=(tr-this.lookPitch)*Me(t,Ne.pitchRate),this.lookYaw=Et(this.lookYaw,-1.5,Ne.maxYaw),this.lookPitch=Et(this.lookPitch,-.45,Ne.maxPitchDown);const er=s.spine.rotation.y;let xs=0,vs=this.lookYaw;if(this.camLook&&(xs=Et(this.lookYaw*Ne.torsoShare,-.3,Ne.torsoMax),vs=this.lookYaw-xs-er),s.spine.rotation.y+=xs,s.neck.rotation.y=vs*Ne.neckShare,s.head.rotation.y=vs*(1-Ne.neckShare),s.neck.rotation.x=this.lookPitch*Ne.neckPitchShare-s.spine.rotation.x*.2,s.head.rotation.x=this.lookPitch*(1-Ne.neckPitchShare)-s.spine.rotation.x*.45,this.flyBlend>.01){const Ft=this.flyBlend*Et(s.hips.rotation.x,0,1.4);s.neck.rotation.x-=Ft*.3,s.head.rotation.x-=Ft*.42}this.resolveSegmentClipping(),this.applyJointRateLimits(t);{const Ft=Math.sin(this.yaw),Wt=Math.cos(this.yaw),ne=Math.cos(this.yaw),he=-Math.sin(this.yaw),b=Tt($)*E,O=Tt(X)*E,q=1-G*.15,Z=(_e,Oe,tn)=>{const De=Oe+tn,ke=-.46*Math.sin(Oe)-.405*Math.sin(De),ys=r.y+s.hips.position.y-.06-.46*Math.cos(Oe)-.405*Math.cos(De),En=s.hips.position.x+_e,Ms=r.x+Ft*ke+ne*En,Ss=r.z+Wt*ke+he*En,bs=this.supportHeightAt(Ms,Ss,r.y),Ru=ys-.0375-bs,eo=Et((Ru-.02)/.06,0,1),Au=1-eo*eo*(3-2*eo),nr=.45,wu=Math.max(Math.abs(this.supportHeightAt(Ms+nr,Ss,r.y)-bs),Math.abs(this.supportHeightAt(Ms-nr,Ss,r.y)-bs),Math.abs(this.supportHeightAt(Ms,Ss+nr,r.y)-bs),Math.abs(this.supportHeightAt(Ms,Ss-nr,r.y)-bs)),Pu=Math.max(Et(this.slopePitch*8,0,1),wu>.04?1:0);return Au*Pu},B=s.legL.rotation.x,lt=s.shinL.rotation.x,St=s.legR.rotation.x,At=s.shinR.rotation.x,wt=-(B+lt),Vt=-(St+At),Pt=Et(b*q-(B+lt),-1,1),Ct=Et(O*q-(St+At),-1,1),$t=.18+.24*this.airFallLatch,Kt=Et($t-(B+lt),-.5,.95),te=Et($t-(St+At),-.5,.95),jt=Pt+(Kt-Pt)*this.airBlend,Jt=Ct+(te-Ct)*this.airBlend,Nt=Z(-.115,B,lt),oe=Z(.115,St,At),Qt=jt+(Et(wt,-1.25,1.25)-jt)*Nt,ve=Jt+(Et(Vt,-1.25,1.25)-Jt)*oe,on=24*t,ge=s.ankleL.rotation.x,Xn=s.ankleR.rotation.x;s.ankleL.rotation.x=Et(ge+Et(Et(Qt,-1.25,1.25)-ge,-on,on),-1.25,1.25),s.ankleR.rotation.x=Et(Xn+Et(Et(ve,-1.25,1.25)-Xn,-on,on),-1.25,1.25)}}applyJointRateLimits(t){if(t<=0)return;const e=this.rig,n=[[e.spine,6],[e.neck,10],[e.head,10],[e.legL,20],[e.legR,20],[e.shinL,20],[e.shinR,20],[e.armL,20],[e.armR,20],[e.foreL,20],[e.foreR,20]];for(const[s,r]of n)for(const o of["x","y","z"]){const a=s.uuid+o,c=s.rotation[o],l=this.prevJoint.get(a);if(l===void 0){this.prevJoint.set(a,c);continue}const h=r*t,u=l+Et(c-l,-h,h);s.rotation[o]=u,this.prevJoint.set(a,u)}}resolveSegmentClipping(){const t=(n,s)=>(n.a.getWorldPosition(bl),n.b.getWorldPosition(El),s.copy(bl).lerp(El,.5)),e=new Map;for(let n=0;n<6;n++){const s=sx(this.segments,this.colliders);if(!s)return;if(s.seg.core){this.group.position.x+=s.push.x,this.group.position.z+=s.push.z;continue}for(const r of s.seg.joints){const o=r.obj.uuid+r.axis,a=e.get(o)??0,c=.5-Math.abs(a);if(c<=0)continue;t(s.seg,Tl),r.obj.rotation[r.axis]+=.06,t(s.seg,Cl),r.obj.rotation[r.axis]-=.06,Ho.copy(Cl).sub(Tl).multiplyScalar(1/.06);const l=Ho.lengthSq();if(l<1e-6)continue;const h=Et(Et(s.push.dot(Ho)/l*1.1,-.12,.12),-c,c);r.obj.rotation[r.axis]+=h,e.set(o,a+h)}}}dispose(t){t.remove(this.group),this.group.traverse(e=>{e instanceof me&&(e.geometry.dispose(),e.material.dispose())})}}class hx{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){const t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){const t=[];for(const e of this._parts)t.push(e);return ux(t).buffer}}function ux(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,n),n+=s.byteLength}return e}function zh(i){return new dx(i).unpack()}function Bh(i){const t=new fx,e=t.pack(i);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}class dx{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){const t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){const t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){const t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){const t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){const t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){const t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){const t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){const t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);const e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){const e=this.read(t);let n=0,s="",r,o;for(;n<t;)r=e[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(o=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=t,s}unpack_array(t){const e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){const e={};for(let n=0;n<t;n++){const s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){const t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(n-23)}unpack_double(){const t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,s=(t>>20&2047)-1023,o=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(n===0?1:-1)*o}read(t){const e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}}class fx{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{const e=t.constructor;if(t instanceof Array){const n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){const n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){const n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){const e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){const e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){const e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");const n=s=>{if(s<e){const r=this.pack(t[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);const n=Math.floor(Math.log(t)/Math.LN2),s=t/2**n-1,r=Math.floor(s*2**52),o=2**32,a=e<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(t){const e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<e.length){const o=e[r];if(t.hasOwnProperty(o)){this.pack(o);const a=this.pack(t[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){const e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){const e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){const e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new hx,this._textEncoder=new TextEncoder}}let Hh=!0,Gh=!0;function ks(i,t,e){const n=i.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function Ii(i,t,e){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){uc("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==t)return r.apply(this,arguments);const l=h=>{const u=e(h);u&&(c.handleEvent?c.handleEvent(u):c(u))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[a,l])};const o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==t||!this._eventMap||!this._eventMap[t])return o.apply(this,arguments);if(!this._eventMap[t].has(c))return o.apply(this,arguments);const l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(a){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),a&&this.addEventListener(t,this["_on"+t]=a)},enumerable:!0,configurable:!0})}function px(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Hh=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function mx(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Gh=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function uc(){if(typeof window=="object"){if(Hh)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function dc(i,t){Gh&&console.warn(i+" is deprecated, please use "+t+" instead.")}function gx(i){const t={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return t.browser="Not a browser.",t;const{navigator:e}=i;if(e.userAgentData&&e.userAgentData.brands){const n=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(ks(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(ks(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(ks(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,t._safariVersion=ks(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function Al(i){return Object.prototype.toString.call(i)==="[object Object]"}function Vh(i){return Al(i)?Object.keys(i).reduce(function(t,e){const n=Al(i[e]),s=n?Vh(i[e]):i[e],r=n&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):i}function za(i,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?za(i,i.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(s=>{za(i,i.get(s),e)})}))}function wl(i,t,e){const n=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;const r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===t.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&za(i,a,s)})}),s}const Pl=uc;function Wh(i,t){if(t.version>=64)return;const e=i&&i.navigator;if(!e.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const u=function(d,f){return d?d+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let d={};typeof h.ideal=="number"?(d[u("min",l)]=h.ideal,c.optional.push(d),d={},d[u("max",l)]=h.ideal,c.optional.push(d)):(d[u("",l)]=h.ideal,c.optional.push(d))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[u("",l)]=h.exact):["min","max"].forEach(d=>{h[d]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[u(d,l)]=h[d])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(t.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(h,u,d){u in h&&!(d in h)&&(h[d]=h[u],delete h[u])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let u;if(l.exact==="environment"||l.ideal==="environment"?u=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(u=["front"]),u)return e.mediaDevices.enumerateDevices().then(d=>{d=d.filter(g=>g.kind==="videoinput");let f=d.find(g=>u.some(_=>g.label.toLowerCase().includes(_)));return!f&&d.length&&u.includes("back")&&(f=d[d.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),Pl("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Pl("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return t.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{e.webkitGetUserMedia(h,c,u=>{l&&l(r(u))})})};if(e.getUserMedia=o.bind(e),e.mediaDevices.getUserMedia){const a=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(u=>{u.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Xh(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function $h(i,t){if(!(t.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else Ii(i,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function Yh(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=t(this,a),this._senders.push(l)),l};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(t(this,o))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const t=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function qh(i,t){if(t.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>wl(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),Ii(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>wl(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const e=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function jh(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=t.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(u=>u.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();e.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function Zh(i,t){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&t.version>=65)return jh(i);const e=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(u=>this._reverseStreams[u.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(u=>{if(this.getSenders().find(f=>f.track===u))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const u=new i.MediaStream(h.getTracks());this._streams[h.id]=u,this._reverseStreams[u.id]=h,h=u}n.apply(this,[h])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const d=[].slice.call(arguments,1);if(d.length!==1||!d[0].getTracks().find(_=>_===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const g=this._streams[u.id];if(g)g.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const _=new i.MediaStream([h]);this._streams[u.id]=_,this._reverseStreams[_.id]=u,this.addStream(_)}return this.getSenders().find(_=>_.track===h)};function r(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(g.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:u})}function o(l,h){let u=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(d=>{const f=l._reverseStreams[d],g=l._streams[f.id];u=u.replace(new RegExp(f.id,"g"),g.id)}),new RTCSessionDescription({type:h.type,sdp:u})}["createOffer","createAnswer"].forEach(function(l){const h=i.RTCPeerConnection.prototype[l],u={[l](){const d=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[g=>{const _=r(this,g);d[0].apply(null,[_])},g=>{d[1]&&d[1].apply(null,g)},arguments[2]]):h.apply(this,arguments).then(g=>r(this,g))}};i.RTCPeerConnection.prototype[l]=u[l]});const a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let d;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(_=>h.track===_)&&(d=this._streams[f])}),d&&(d.getTracks().length===1?this.removeStream(this._reverseStreams[d.id]):d.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Ba(i,t){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]})}function Kh(i,t){t.version>102||Ii(i,"negotiationneeded",e=>{const n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}const Ll=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:Kh,shimAddTrackRemoveTrack:Zh,shimAddTrackRemoveTrackWithNative:jh,shimGetSendersWithDtmf:Yh,shimGetUserMedia:Wh,shimMediaStream:Xh,shimOnTrack:$h,shimPeerConnection:Ba,shimSenderReceiverGetStats:qh},Symbol.toStringTag,{value:"Module"}));function Jh(i,t){const e=i&&i.navigator;if(!e.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(e.getUserMedia=function(s,r,o){dc("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,o)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){const s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function _x(i,t){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,i.navigator.mediaDevices.getUserMedia(n)}))}function Qh(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Ha(i,t){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]}))}function tu(i,t){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||t.version>=151)return;const e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!o)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,u)=>{c.set(u,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(o,a)}}function eu(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const t=i.RTCPeerConnection.prototype.getSenders;t&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});const e=i.RTCPeerConnection.prototype.addTrack;e&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=e.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function nu(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const t=i.RTCPeerConnection.prototype.getReceivers;t&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n}),Ii(i,"track",e=>(e.receiver._pc=e.srcElement,e)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function iu(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){dc("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function su(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function ru(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.addTransceiver;e&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=e.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function ou(i,t){if(!(typeof i=="object"&&i.RTCRtpSender)||t.version>=110)return;const e=i.RTCRtpSender.prototype.getParameters;e&&(i.RTCRtpSender.prototype.getParameters=function(){const s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function au(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function cu(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}const Dl=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:ru,shimCreateAnswer:cu,shimCreateOffer:au,shimGetDisplayMedia:_x,shimGetParameters:ou,shimGetStats:tu,shimGetUserMedia:Jh,shimOnTrack:Qh,shimPeerConnection:Ha,shimRTCDataChannel:su,shimReceiverGetStats:nu,shimRemoveStream:iu,shimSenderGetStats:eu},Symbol.toStringTag,{value:"Module"}));function lu(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>t.call(this,s,n)),n.getVideoTracks().forEach(s=>t.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);const s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function hu(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),t.apply(n,arguments)}}}function uu(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const t=i.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,o=t.addIceCandidate;t.createOffer=function(l,h){const u=arguments.length>=2?arguments[2]:arguments[0],d=e.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d},t.createAnswer=function(l,h){const u=arguments.length>=2?arguments[2]:arguments[0],d=n.apply(this,[u]);return h?(d.then(l,h),Promise.resolve()):d};let a=function(c,l,h){const u=s.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u};t.setLocalDescription=a,a=function(c,l,h){const u=r.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.setRemoteDescription=a,a=function(c,l,h){const u=o.apply(this,[c]);return h?(u.then(l,h),Promise.resolve()):u},t.addIceCandidate=a}function du(i){const t=i&&i.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){const e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>n(fu(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=(function(n,s,r){t.mediaDevices.getUserMedia(n).then(s,r)}).bind(t))}function fu(i){return i&&i.video!==void 0?Object.assign({},i,{video:Vh(i.video)}):i}function pu(i){if(!i.RTCPeerConnection)return;const t=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(dc("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new t(n,s)},i.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function mu(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function gu(i){const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function _u(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const Il=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:_u,shimCallbacksAPI:uu,shimConstraints:fu,shimCreateOfferLegacy:gu,shimGetUserMedia:du,shimLocalStreamsAPI:lu,shimRTCIceServerUrls:pu,shimRemoteStreamsAPI:hu,shimTrackEventTransceiver:mu},Symbol.toStringTag,{value:"Module"}));function xx(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Go={exports:{}},Ul;function vx(){return Ul||(Ul=1,(function(i){const t={};t.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},t.localCName=t.generateIdentifier(),t.splitLines=function(e){return e.trim().split(`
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
`),n},t.parseRtpParameters=function(e){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=t.splitLines(e)[0].split(" ");n.profile=r[2];for(let a=3;a<r.length;a++){const c=r[a],l=t.matchPrefix(e,"a=rtpmap:"+c+" ")[0];if(l){const h=t.parseRtpMap(l),u=t.matchPrefix(e,"a=fmtp:"+c+" ");switch(h.parameters=u.length?t.parseFmtp(u[0]):{},h.rtcpFeedback=t.matchPrefix(e,"a=rtcp-fb:"+c+" ").map(t.parseRtcpFb),n.codecs.push(h),h.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(h.name.toUpperCase());break}}}t.matchPrefix(e,"a=extmap:").forEach(a=>{n.headerExtensions.push(t.parseExtmap(a))});const o=t.matchPrefix(e,"a=rtcp-fb:* ").map(t.parseRtcpFb);return n.codecs.forEach(a=>{o.forEach(c=>{a.rtcpFeedback.find(h=>h.type===c.type&&h.parameter===c.parameter)||a.rtcpFeedback.push(c)})}),n},t.writeRtpDescription=function(e,n){let s="";s+="m="+e+" ",s+=n.codecs.length>0?"9":"0",s+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=n.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(o=>{s+=t.writeRtpMap(o),s+=t.writeFmtp(o),s+=t.writeRtcpFb(o)});let r=0;return n.codecs.forEach(o=>{o.maxptime>r&&(r=o.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(o=>{s+=t.writeExtmap(o)}),s},t.parseRtpEncodingParameters=function(e){const n=[],s=t.parseRtpParameters(e),r=s.fecMechanisms.indexOf("RED")!==-1,o=s.fecMechanisms.indexOf("ULPFEC")!==-1,a=t.matchPrefix(e,"a=ssrc:").map(d=>t.parseSsrcMedia(d)).filter(d=>d.attribute==="cname"),c=a.length>0&&a[0].ssrc;let l;const h=t.matchPrefix(e,"a=ssrc-group:FID").map(d=>d.substring(17).split(" ").map(g=>parseInt(g,10)));h.length>0&&h[0].length>1&&h[0][0]===c&&(l=h[0][1]),s.codecs.forEach(d=>{if(d.name.toUpperCase()==="RTX"&&d.parameters.apt){let f={ssrc:c,codecPayloadType:parseInt(d.parameters.apt,10)};c&&l&&(f.rtx={ssrc:l}),n.push(f),r&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:c,mechanism:o?"red+ulpfec":"red"},n.push(f))}}),n.length===0&&c&&n.push({ssrc:c});let u=t.matchPrefix(e,"b=");return u.length&&(u[0].indexOf("b=TIAS:")===0?u=parseInt(u[0].substring(7),10):u[0].indexOf("b=AS:")===0?u=parseInt(u[0].substring(5),10)*1e3*.95-2e3*8:u=void 0,n.forEach(d=>{d.maxBitrate=u})),n},t.parseRtcpParameters=function(e){const n={},s=t.matchPrefix(e,"a=ssrc:").map(a=>t.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=t.matchPrefix(e,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const o=t.matchPrefix(e,"a=rtcp-mux");return n.mux=o.length>0,n},t.writeRtcpParameters=function(e){let n="";return e.reducedSize&&(n+=`a=rtcp-rsize\r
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
`},t.getDirection=function(e,n){const s=t.splitLines(e);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?t.getDirection(n):"sendrecv"},t.getKind=function(e){return t.splitLines(e)[0].split(" ")[0].substring(2)},t.isRejected=function(e){return e.split(" ",2)[1]==="0"},t.parseMLine=function(e){const s=t.splitLines(e)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},t.parseOLine=function(e){const s=t.matchPrefix(e,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},t.isValidSDP=function(e){if(typeof e!="string"||e.length===0)return!1;const n=t.splitLines(e);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=t})(Go)),Go.exports}var xu=vx();const as=xx(xu),yx=Lu({__proto__:null,default:as},[xu]);function Fr(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const t=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new t(n),r=as.parseCandidate(n.candidate);for(const o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(n)},i.RTCIceCandidate.prototype=t.prototype,Ii(i,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new i.RTCIceCandidate(e.candidate),writable:"false"}),e))}function Ga(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||Ii(i,"icecandidate",t=>{if(t.candidate){const e=as.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function Or(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const e=function(a){if(!a||!a.sdp)return!1;const c=as.splitSections(a.sdp);return c.shift(),c.some(l=>{const h=as.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return t.browser==="firefox"&&(t.version<57?a===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);const h=as.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){const c=n(arguments[0]),l=s(c),h=r(arguments[0],c);let u;l===0&&h===0?u=Number.POSITIVE_INFINITY:l===0||h===0?u=Math.max(l,h):u=Math.min(l,h);const d={};Object.defineProperty(d,"maxMessageSize",{get(){return u}}),this._sctp=d}return o.apply(this,arguments)}}function zr(i,t){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){const o=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return e(r,this),r},Ii(i,"datachannel",s=>(e(s.channel,s.target),s))}function Va(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const t=i.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{const n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Wa(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function Br(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Hr(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>e.apply(this,[o]))})}const Mx=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Wa,shimAddIceCandidateNullOrEmpty:Br,shimConnectionState:Va,shimMaxMessageSize:Or,shimParameterlessSetLocalDescription:Hr,shimRTCIceCandidate:Fr,shimRTCIceCandidateRelayProtocol:Ga,shimSendThrowTypeError:zr},Symbol.toStringTag,{value:"Module"}));function Sx({window:i}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const e=uc,n=gx(i),s={browserDetails:n,commonShim:Mx,extractVersion:ks,disableLog:px,disableWarnings:mx,sdp:yx};switch(n.browser){case"chrome":if(!Ll||!Ba||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=Ll,Br(i,n),Hr(i),Wh(i,n),Xh(i),Ba(i,n),$h(i,n),Zh(i,n),Yh(i),qh(i,n),Kh(i,n),Fr(i),Ga(i),Va(i),Or(i,n),zr(i,n),Wa(i,n);break;case"firefox":if(!Dl||!Ha||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=Dl,Br(i,n),Hr(i),Jh(i,n),Ha(i,n),tu(i,n),Qh(i),iu(i),eu(i),nu(i),su(i),ru(i,n),ou(i,n),au(i,n),cu(i,n),Fr(i),Va(i),Or(i,n),zr(i,n);break;case"safari":if(!Il||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=Il,Br(i,n),Hr(i),pu(i),gu(i),uu(i),lu(i),hu(i),mu(i),du(i),_u(i),Fr(i),Ga(i),Or(i,n),zr(i,n),Wa(i,n);break;default:e("Unsupported browser!");break}return s}const Nl=Sx({window:typeof window>"u"?void 0:window});function Ui(i,t,e,n){Object.defineProperty(i,t,{get:e,set:n,enumerable:!0,configurable:!0})}class vu{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{const e=[],n=t.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),c=t.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),o=a,r++}return this._dataCount++,e}}}function bx(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i)e.set(s,n),n+=s.byteLength;return e}const Vo=Nl.default||Nl,Ds=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?t>=this.minChromeVersion:i==="firefox"?t>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return Vo.browserDetails.browser}getVersion(){return Vo.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),t=Vo.browserDetails.version||0;if(i==="chrome"&&t<this.minChromeVersion)return!1;if(i==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Ex=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),yu=()=>Math.random().toString(36).slice(2),kl={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class Tx extends vu{noop(){}blobToArrayBuffer(t,e){const n=new FileReader;return n.onload=function(s){s.target&&e(s.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=kl,this.browser=Ds.getBrowser(),this.browserVersion=Ds.getVersion(),this.pack=Bh,this.unpack=zh,this.supports=(function(){const e={browser:Ds.isBrowserSupported(),webRTC:Ds.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(kl),e.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!Ds.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return e})(),this.validateId=Ex,this.randomToken=yu}}const sn=new Tx,Cx="PeerJS: ";class Rx{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){const n=[Cx,...e];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var Bt=new Rx,fc={},Ax=Object.prototype.hasOwnProperty,Je="~";function qs(){}Object.create&&(qs.prototype=Object.create(null),new qs().__proto__||(Je=!1));function wx(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function Mu(i,t,e,n,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new wx(e,n||i,s),o=Je?Je+t:t;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function Gr(i,t){--i._eventsCount===0?i._events=new qs:delete i._events[t]}function Xe(){this._events=new qs,this._eventsCount=0}Xe.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)Ax.call(e,n)&&t.push(Je?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};Xe.prototype.listeners=function(t){var e=Je?Je+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};Xe.prototype.listenerCount=function(t){var e=Je?Je+t:t,n=this._events[e];return n?n.fn?1:n.length:0};Xe.prototype.emit=function(t,e,n,s,r,o){var a=Je?Je+t:t;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,u;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,s),!0;case 5:return c.fn.call(c.context,e,n,s,r),!0;case 6:return c.fn.call(c.context,e,n,s,r,o),!0}for(u=1,h=new Array(l-1);u<l;u++)h[u-1]=arguments[u];c.fn.apply(c.context,h)}else{var d=c.length,f;for(u=0;u<d;u++)switch(c[u].once&&this.removeListener(t,c[u].fn,void 0,!0),l){case 1:c[u].fn.call(c[u].context);break;case 2:c[u].fn.call(c[u].context,e);break;case 3:c[u].fn.call(c[u].context,e,n);break;case 4:c[u].fn.call(c[u].context,e,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[u].fn.apply(c[u].context,h)}}return!0};Xe.prototype.on=function(t,e,n){return Mu(this,t,e,n,!1)};Xe.prototype.once=function(t,e,n){return Mu(this,t,e,n,!0)};Xe.prototype.removeListener=function(t,e,n,s){var r=Je?Je+t:t;if(!this._events[r])return this;if(!e)return Gr(this,r),this;var o=this._events[r];if(o.fn)o.fn===e&&(!s||o.once)&&(!n||o.context===n)&&Gr(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==e||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Gr(this,r)}return this};Xe.prototype.removeAllListeners=function(t){var e;return t?(e=Je?Je+t:t,this._events[e]&&Gr(this,e)):(this._events=new qs,this._eventsCount=0),this};Xe.prototype.off=Xe.prototype.removeListener;Xe.prototype.addListener=Xe.prototype.on;Xe.prefixed=Je;Xe.EventEmitter=Xe;fc=Xe;var Ni={};Ui(Ni,"ConnectionType",()=>ai);Ui(Ni,"PeerErrorType",()=>we);Ui(Ni,"BaseConnectionErrorType",()=>Xa);Ui(Ni,"DataConnectionErrorType",()=>pc);Ui(Ni,"SerializationType",()=>to);Ui(Ni,"SocketEventType",()=>si);Ui(Ni,"ServerMessageType",()=>Ge);var ai=(function(i){return i.Data="data",i.Media="media",i})({}),we=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Xa=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),pc=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),to=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),si=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),Ge=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({});const Su="1.5.5";class Px extends fc.EventEmitter{constructor(t,e,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=t?"wss://":"ws://";this._baseUrl=a+e+":"+n+s+"peerjs?key="+r}start(t,e){this._id=t;const n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Su),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),Bt.log("Server message received:",r)}catch{Bt.log("Invalid server message",s.data);return}this.emit(si.Message,r)},this._socket.onclose=s=>{this._disconnected||(Bt.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(si.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),Bt.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){Bt.log("Cannot send heartbeat, because socket closed");return}const t=JSON.stringify({type:Ge.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const t=[...this._messagesQueue];this._messagesQueue=[];for(const e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(si.Error,"Invalid message");return}if(!this._wsOpen())return;const e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class bu{constructor(t){this.connection=t}startConnection(t){const e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===ai.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){const n=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){Bt.log("Creating RTCPeerConnection.");const t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){const e=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;Bt.log("Listening for ICE candidates."),t.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(Bt.log(`Received ICE candidates for ${e}:`,o.candidate),r.socket.send({type:Ge.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":Bt.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(Xa.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":Bt.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(Xa.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":Bt.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},Bt.log("Listening for data channel"),t.ondatachannel=o=>{Bt.log("Received data channel");const a=o.channel;r.getConnection(e,n)._initializeDataChannel(a)},Bt.log("Listening for remote stream"),t.ontrack=o=>{Bt.log("Received remote stream");const a=o.streams[0],c=r.getConnection(e,n);if(c.type===ai.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){Bt.log("Cleaning up PeerConnection to "+this.connection.peer);const t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};const e=t.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createOffer(this.connection.options.constraints);Bt.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Bt.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ai.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:Ge.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(we.WebRTC,s),Bt.log("Failed to setLocalDescription, ",s))}}catch(n){e.emitError(we.WebRTC,n),Bt.log("Failed to createOffer, ",n)}}async _makeAnswer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createAnswer();Bt.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),Bt.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:Ge.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(we.WebRTC,s),Bt.log("Failed to setLocalDescription, ",s)}}catch(n){e.emitError(we.WebRTC,n),Bt.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);const n=this.connection.peerConnection,s=this.connection.provider;Bt.log("Setting remote description",e);const r=this;try{await n.setRemoteDescription(e),Bt.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(we.WebRTC,o),Bt.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(t){Bt.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),Bt.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(we.WebRTC,e),Bt.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(Bt.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return Bt.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){Bt.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}}class Eu extends fc.EventEmitter{emitError(t,e){Bt.error("Error:",e),this.emit("error",new Lx(`${t}`,e))}}class Lx extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}}class Tu extends Eu{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}}class qr extends Tu{static#t=this.ID_PREFIX="mc_";get type(){return ai.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||qr.ID_PREFIX+sn.randomToken(),this._negotiator=new bu(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Bt.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{Bt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){Bt.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){const e=t.type,n=t.payload;switch(t.type){case Ge.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case Ge.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:Bt.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){Bt.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class Dx{constructor(t){this._options=t}_buildRequest(t){const e=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${e}://${n}:${s}${r}${o}/${t}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Su),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){Bt.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==sn.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{const t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===sn.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw Bt.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}}class jr extends Tu{static#t=this.ID_PREFIX="dc_";static#e=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return ai.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||jr.ID_PREFIX+yu(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new bu(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{Bt.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{Bt.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{Bt.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(pc.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){const e=t.payload;switch(t.type){case Ge.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case Ge.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:Bt.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}}class mc extends jr{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>jr.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return Bt.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Wo extends mc{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new vu,this.serialization=to.Binary,this._chunkedData={}}_handleDataMessage({data:t}){const e=zh(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){const e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];const s=bx(n.data);this._handleDataMessage({data:s})}}_send(t,e){const n=Bh(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){const e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){const e=this.chunker.chunk(t);Bt.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(const n of e)this.send(n,!0)}}class Ix extends mc{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=to.None}}class Ux extends mc{_handleDataMessage({data:t}){const e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){const n=this.encoder.encode(this.stringify(t));if(n.byteLength>=sn.chunkedMTU){this.emitError(pc.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=to.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class Zr extends Eu{static#t=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const t=Object.create(null);for(const[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:Ix,json:Ux,binary:Wo,"binary-utf8":Wo,default:Wo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:sn.CLOUD_HOST,port:sn.CLOUD_PORT,path:"/",key:Zr.DEFAULT_KEY,token:sn.randomToken(),config:sn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==sn.CLOUD_HOST?this._options.secure=sn.isSecure():this._options.host==sn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&Bt.setLogFunction(this._options.logFunction),Bt.logLevel=this._options.debug||0,this._api=new Dx(e),this._socket=this._createServerConnection(),!sn.supports.audioVideo&&!sn.supports.data){this._delayedAbort(we.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!sn.validateId(n)){this._delayedAbort(we.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(we.ServerError,s))}_createServerConnection(){const t=new Px(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(si.Message,e=>{this._handleMessage(e)}),t.on(si.Error,e=>{this._abort(we.SocketError,e)}),t.on(si.Disconnected,()=>{this.disconnected||(this.emitError(we.Network,"Lost connection to server."),this.disconnect())}),t.on(si.Close,()=>{this.disconnected||this._abort(we.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){const e=t.type,n=t.payload,s=t.src;switch(e){case Ge.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Ge.Error:this._abort(we.ServerError,n.msg);break;case Ge.IdTaken:this._abort(we.UnavailableID,`ID "${this.id}" is taken`);break;case Ge.InvalidKey:this._abort(we.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Ge.Leave:Bt.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Ge.Expire:this.emitError(we.PeerUnavailable,`Could not connect to peer ${s}`);break;case Ge.Offer:{const r=n.connectionId;let o=this.getConnection(s,r);if(o&&(o.close(),Bt.warn(`Offer received for existing Connection ID:${r}`)),n.type===ai.Media){const c=new qr(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===ai.Data){const c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{Bt.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!n){Bt.warn(`You received a malformed message from ${s} of type ${e}`);return}const r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(t):r?this._storeMessage(r,t):Bt.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){const e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){Bt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(we.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){Bt.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(we.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){Bt.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new qr(t,this,{...n,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){Bt.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){const e=this._connections.get(t.peer);if(e){const n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){const n=this._connections.get(t);if(!n)return null;for(const s of n)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){Bt.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(Bt.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){const e=this._connections.get(t);if(e)for(const n of e)n.close()}disconnect(){if(this.disconnected)return;const t=this.id;Bt.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)Bt.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)Bt.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(we.ServerError,e))}}const Fl=[3046763,11883055,3495055,9385311,8030762,14256683,6262686,10500650];function Xo(i){let t=0;for(let e=0;e<i.length;e++)t=t*31+i.charCodeAt(e)|0;return Fl[Math.abs(t)%Fl.length]}const Ol="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function Nx(i=6){const t=new Uint32Array(i);return crypto.getRandomValues(t),Array.from(t,e=>Ol[e%Ol.length]).join("")}const zl=i=>`gtb-${i.toLowerCase()}`;class kx{constructor(t,e,n,s){this.cb=s,this.isHost=t==="host";const r={config:{iceServers:s_}};this.isHost?(this.peer=new Zr(zl(e),r),this.peer.on("open",()=>!this.destroyed&&this.cb.onHostCode?.(e)),this.peer.on("connection",o=>this.accept(o)),this.peer.on("error",o=>{this.destroyed||(o.type==="unavailable-id"?this.cb.onError?.("That room code is taken — go back and Host again for a fresh code."):this.cb.onStatus?.(`Connection issue: ${o.message??"unknown"}`))})):(this.peer=new Zr(r),this.peer.on("open",()=>{if(this.destroyed)return;this.cb.onStatus?.("Contacting host…");const o=this.peer.connect(zl(e),{reliable:!0});this.hostConn=o,o.on("open",()=>{this.sendToHost({t:"hello",name:n}),this.cb.onConnected?.()}),o.on("data",a=>this.onHostData(a)),o.on("close",()=>{this.destroyed||this.cb.onError?.("Connection to host lost. The host may have left the game.")}),o.on("error",()=>{this.destroyed||this.cb.onError?.("Could not reach that host. Check the code and that the host is online.")})}),this.peer.on("error",o=>{this.destroyed||(o.type==="peer-unavailable"?this.cb.onError?.("No host found with that code. Ask your friend to Host again and re-share the code."):this.cb.onStatus?.(`Connection issue: ${o.message??"unknown"}`))}))}cb;isHost;peer;conns=new Map;hostConn=null;destroyed=!1;accept(t){this.conns.set(t.peer,t),t.on("data",n=>{const s=n;s.t==="hello"?(this.cb.onPeerJoined?.(t.peer,s.name),t.open&&t.send({t:"welcome",yourId:t.peer})):s.t==="input"&&this.cb.onRemoteInput?.(t.peer,{moveX:s.moveX,moveZ:s.moveZ,camYaw:s.camYaw,camPitch:s.camPitch??0,run:s.run,jump:s.jump,jumpHeld:s.jumpHeld??!1})});const e=()=>{this.conns.delete(t.peer),this.cb.onPeerLeft?.(t.peer)};t.on("close",e),t.on("error",e)}onHostData(t){t.t==="snap"?this.cb.onSnapshot?.(t):t.t==="welcome"&&this.cb.onWelcome?.(t.yourId)}sendInput(t){this.sendToHost({t:"input",...t})}sendToHost(t){this.hostConn?.open&&this.hostConn.send(t)}broadcast(t){for(const e of this.conns.values())e.open&&e.send(t)}get peerCount(){return this.isHost?this.conns.size:this.hostConn?.open?1:0}destroy(){this.destroyed=!0,this.conns.forEach(t=>t.close()),this.hostConn?.close(),this.peer.destroy()}}function Cu(i,t){return X_(Oh(),i,t)}const Fx="#827b63",Ox="#5e7f4b",zx="#9a988c",Bx="#1d6280",Hx="#8b919a",Gx="#757c86",Vx="#b3a487",Wx="#b3b4b0",Xx="rgba(214, 206, 190, 0.92)",$x="#d9bd88",Yx="rgba(150, 158, 168, 0.9)",qx="rgba(28, 32, 38, 0.75)",jx="rgba(64, 110, 58, 0.9)",Zx="rgba(255, 180, 77, 0.22)",Kx="rgba(255, 180, 77, 0.80)",Jx="#ffffff",Bl="rgba(0, 0, 0, 0.85)",Qx=new Set(["highway","ring","arterial","bridge","runway"]);function Hl(i,t,e,n,s,r){const o=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.arcTo(t+n,e,t+n,e+o,o),i.lineTo(t+n,e+s-o),i.arcTo(t+n,e+s,t+n-o,e+s,o),i.lineTo(t+o,e+s),i.arcTo(t,e+s,t,e+s-o,o),i.lineTo(t,e+o),i.arcTo(t,e,t+o,e,o),i.closePath()}function tv(i){return`#${(i&16777215).toString(16).padStart(6,"0")}`}function ev(i){switch(i){case"path":return Vx;case"runway":return Wx;case"bridge":return"#a9b0b8";case"street":case"alley":return Hx;default:return Gx}}class nv{constructor(t,e,n){this.canvas=t,this.map=e,this.range=n;const s=t.getContext("2d");if(!s)throw new Error("2D canvas is not available for the minimap");this.ctx=s}canvas;map;range;ctx;blipBuf=[];blipCount=0;addBlip(t,e,n){const s=this.blipBuf[this.blipCount];s?(s.x=t,s.z=e,s.color=n):this.blipBuf.push({x:t,z:e,color:n}),this.blipCount++}render(t,e,n,s){const r=this.canvas.clientWidth,o=this.canvas.clientHeight;if(r<8||o<8)return;const a=Math.min(window.devicePixelRatio||1,2),c=Math.round(r*a),l=Math.round(o*a);(this.canvas.width!==c||this.canvas.height!==l)&&(this.canvas.width=c,this.canvas.height=l);const h=this.ctx;h.setTransform(a,0,0,a,0,0),h.clearRect(0,0,r,o);const u=r/2,d=o/2,f=Math.min(r,o)/2,g=f/this.range,_=Math.sin(s),m=Math.cos(s),p=-m,x=_,E=_,v=m,A=(N,R)=>u+((N-t)*p+(R-e)*x)*g,T=(N,R)=>d-((N-t)*E+(R-e)*v)*g,C=this.range,I=(N,R,H)=>Math.abs(N-t)<=C+H&&Math.abs(R-e)<=C+H,M=Math.min(11,f);h.save(),Hl(h,0,0,r,o,M),h.clip(),h.fillStyle=Fx,h.fillRect(0,0,r,o);for(const N of this.map.districts){const R=N.radius;Math.hypot(N.x-t,N.z-e)>R+C+20||(h.fillStyle=N.style==="park"?Ox:N.style==="airport"?zx:"rgba(138, 130, 106, 0.65)",h.beginPath(),h.arc(A(N.x,N.z),T(N.x,N.z),R*g,0,Math.PI*2),h.fill())}const S=e-C-120,L=e+C+120;h.strokeStyle=Bx,h.lineWidth=this.map.riverHalf*2*g,h.lineJoin="round",h.lineCap="butt",h.beginPath();let U=!1;for(let N=Math.floor(S/20)*20;N<=L;N+=20){const R=this.map.tigrisX(N);U?h.lineTo(A(R,N),T(R,N)):(h.moveTo(A(R,N),T(R,N)),U=!0)}h.stroke(),h.lineCap="round",h.lineJoin="round";const z=N=>{for(const R of this.map.roads){if(!iv(R,t,e,C+40))continue;const H=Qx.has(R.kind);if(!(N==="casing"&&!H)){h.strokeStyle=N==="casing"?"rgba(24, 30, 36, 0.78)":ev(R.kind),h.lineWidth=N==="casing"?Math.max(2.2,R.width*g+2.2):Math.max(.9,R.width*g),h.beginPath(),h.moveTo(A(R.points[0][0],R.points[0][1]),T(R.points[0][0],R.points[0][1]));for(let Y=1;Y<R.points.length;Y++)h.lineTo(A(R.points[Y][0],R.points[Y][1]),T(R.points[Y][0],R.points[Y][1]));h.stroke()}}};z("casing"),z("fill"),h.lineWidth=1;for(const N of this.map.colliders){if(N.maxX<t-C-4||N.minX>t+C+4||N.maxZ<e-C-4||N.minZ>e+C+4||N.kind==="bridge")continue;if(N.kind==="tree"){const pt=A((N.minX+N.maxX)/2,(N.minZ+N.maxZ)/2),rt=T((N.minX+N.maxX)/2,(N.minZ+N.maxZ)/2);h.fillStyle=jx,h.beginPath(),h.arc(pt,rt,2.2,0,Math.PI*2),h.fill();continue}const R=A(N.minX,N.minZ),H=T(N.minX,N.minZ),Y=A(N.maxX,N.minZ),J=T(N.maxX,N.minZ),it=A(N.maxX,N.maxZ),vt=T(N.maxX,N.maxZ),P=A(N.minX,N.maxZ),_t=T(N.minX,N.maxZ);h.beginPath(),h.moveTo(R,H),h.lineTo(Y,J),h.lineTo(it,vt),h.lineTo(P,_t),h.closePath(),h.fillStyle=N.kind==="building"?Xx:N.kind==="landmark"?$x:Yx,h.fill(),h.strokeStyle=qx,h.stroke()}const F=this.map.spawn;I(F.x,F.z,10)&&(h.beginPath(),h.arc(A(F.x,F.z),T(F.x,F.z),Math.max(2,3.4*g),0,Math.PI*2),h.fillStyle=Zx,h.fill(),h.strokeStyle=Kx,h.lineWidth=1.2,h.stroke());const $=10;for(let N=0;N<this.blipCount;N++){const R=this.blipBuf[N],H=A(R.x,R.z),Y=T(R.x,R.z),J=H<$||H>r-$||Y<$||Y>o-$,it=Gl(H,$,r-$),vt=Gl(Y,$,o-$);h.globalAlpha=J?.62:1,h.beginPath(),h.arc(it,vt,J?3.3:4.3,0,Math.PI*2),h.fillStyle=tv(R.color),h.fill(),h.lineWidth=1.6,h.strokeStyle=Bl,h.stroke()}h.globalAlpha=1,this.blipCount=0;const X=Math.sin(n),tt=Math.cos(n),k=X*p+tt*x,G=-(X*E+tt*v),et=Math.atan2(k,-G);h.save(),h.translate(u,d),h.rotate(et),h.beginPath(),h.moveTo(0,-f*.17),h.lineTo(-f*.115,f*.13),h.lineTo(0,f*.062),h.lineTo(f*.115,f*.13),h.closePath(),h.lineJoin="round",h.lineWidth=Math.max(2,f*.036),h.strokeStyle=Bl,h.stroke(),h.fillStyle=Jx,h.fill(),h.restore();const K=-_,xt=m,Tt=f-13,mt=u+K*Tt,ht=d+xt*Tt;h.beginPath(),h.arc(mt,ht,8,0,Math.PI*2),h.fillStyle="rgba(6, 9, 13, 0.82)",h.fill(),h.strokeStyle="rgba(255, 255, 255, 0.35)",h.lineWidth=1,h.stroke(),h.fillStyle="#ffffff",h.font=`800 ${Math.round(Math.max(9,Math.min(11,f*.115)))}px -apple-system, "Segoe UI", Roboto, Arial, sans-serif`,h.textAlign="center",h.textBaseline="middle",h.fillText("N",mt,ht+.5),Hl(h,.75,.75,r-1.5,o-1.5,M),h.strokeStyle="rgba(255, 255, 255, 0.26)",h.lineWidth=1.5,h.stroke(),h.restore()}}function iv(i,t,e,n){let s=1/0,r=-1/0,o=1/0,a=-1/0;for(const[l,h]of i.points)l<s&&(s=l),l>r&&(r=l),h<o&&(o=h),h>a&&(a=h);const c=n+i.width/2;return!(r<t-c||s>t+c||a<e-c||o>e+c)}function Gl(i,t,e){return i<t?t:i>e?e:i}const sv=i=>String(i),Vl=i=>Array.isArray(i)?i:[i];class rv{constructor(t,e){this.opts=e,this.root=document.createElement("div"),this.root.className="hud",this.root.dataset.touch=e.isTouch?"true":"false",this.root.innerHTML=`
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
      <div class="subtitle" aria-live="polite"></div>`,t.appendChild(this.root);const n=r=>this.root.querySelector(r);this.speedEl=n(".stat-speed"),this.countEl=n(".stat-count"),this.bannerEl=n(".banner"),this.bannerTitleEl=n(".banner-title"),this.bannerSubEl=n(".banner-sub"),this.subEl=n(".subtitle"),this.locationEl=n(".location");const s=n(".radar-map");this.minimap=new nv(s,e.map,ce.hud.radarRange),n(".menu-btn").addEventListener("click",()=>this.opts.onPause())}opts;root;speedEl;countEl;bannerEl;bannerTitleEl;bannerSubEl;subEl;locationEl;minimap;clock=0;bannerQ=[];bannerCur=null;bannerHideAt=0;bannerNextAt=0;subQ=[];subCur=null;subHideAt=0;subNextAt=0;lastKmh=-1;lastZone="";radarAcc=1;setPlayerCount(t){this.countEl.textContent=String(t)}setPaused(t){this.root.classList.toggle("hud-hidden",t)}banner(t,e=null,n=ce.hud.bannerSeconds*1e3){this.bannerQ.push({title:t,sub:e,ms:n})}subtitle(t,e=ce.hud.subtitleSeconds*1e3){this.subQ.push({parts:Vl(t),ms:e})}fillParts(t,e){if(t.textContent="",!!e)for(const n of Vl(e)){if(typeof n=="string"){t.appendChild(document.createTextNode(n));continue}const s=document.createElement("span");n.accent&&(s.className=`hl hl-${n.accent}`),s.textContent=n.text,t.appendChild(s)}}update(t,e){const n=Math.min(Math.max(t,0),.1);if(this.clock+=n,this.bannerCur)this.clock>=this.bannerHideAt&&(this.bannerCur=null,this.bannerEl.classList.remove("show"),this.bannerNextAt=this.clock+.35);else if(this.bannerQ.length&&this.clock>=this.bannerNextAt){const o=this.bannerQ.shift();this.bannerCur=o,this.bannerTitleEl.textContent=o.title,this.fillParts(this.bannerSubEl,o.sub),this.bannerSubEl.hidden=!o.sub||Array.isArray(o.sub)&&o.sub.length===0,this.bannerEl.classList.add("show"),this.bannerHideAt=this.clock+o.ms/1e3}if(this.subCur)this.clock>=this.subHideAt&&(this.subCur=null,this.subEl.classList.remove("show"),this.subNextAt=this.clock+.25);else if(this.subQ.length&&this.clock>=this.subNextAt){const o=this.subQ.shift();this.subCur=o,this.fillParts(this.subEl,o.parts),this.subEl.classList.add("show"),this.subHideAt=this.clock+o.ms/1e3}const s=Math.round(e.kmh);s!==this.lastKmh&&(this.lastKmh=s,this.speedEl.textContent=sv(s));const r=Cu(e.x,e.z);if(r!==this.lastZone&&(this.lastZone=r,this.locationEl.textContent=r,this.locationEl.classList.remove("zone-in"),this.locationEl.offsetWidth,this.locationEl.classList.add("zone-in")),this.radarAcc+=n,this.radarAcc>=1/ce.hud.radarHz){this.radarAcc=0;for(const o of e.peers)this.minimap.addBlip(o.x,o.z,o.color);this.minimap.render(e.x,e.z,e.yaw,e.camYaw)}}dispose(){this.bannerQ.length=0,this.subQ.length=0,this.root.remove()}}const ov=""+new URL("ambiance-desert-1-BfzUOFFp.mp3",import.meta.url).href,av=""+new URL("road-footsteps-BeREHudn.mp3",import.meta.url).href,cv=""+new URL("sand-footsteps-BTKCo34U.mp3",import.meta.url).href,Wl={road:{url:av,slots:[[.146,.1],[1.047,.074],[1.844,.051],[2.632,.126],[3.351,.055],[3.989,.144],[5.688,.077],[8.491,.1],[10.299,.06]]},sand:{url:cv,slots:[[.358,.289],[1.33,.197],[2.156,.064],[3.559,.094],[4.247,.206],[5.067,.102],[5.685,.238],[6.584,.293],[7.457,.146],[8.307,.077],[9.026,.199],[9.77,.181],[10.353,.637],[11.651,.069],[13.686,.192],[14.394,.296],[16.085,.17],[16.872,.145],[17.692,.157],[18.514,.211],[22.551,.1],[22.986,.138],[23.93,.113],[26.855,.071],[29.599,.087],[30.612,.133],[30.981,.099],[31.204,.051],[31.503,.276],[32.773,.271]]}},lv=.34,hv=.85,uv=1.4,dv=2,fv=45,pv=1.5;function mv(){const i=typeof localStorage<"u"?localStorage.getItem("gtb-music-volume"):null,t=i==null?.5:Number(i);return Number.isFinite(t)?Math.max(0,Math.min(1,t)):.5}function gv(){let i=null,t=null,e=null,n=null,s=!1,r=!1;const o=new Map,a=new Map;function c(){if(r)return null;if(i)return i;const f=window.AudioContext??window.webkitAudioContext;if(!f)return null;try{i=new f}catch{return null}t=i.createGain(),t.gain.value=mv(),t.connect(i.destination);const g=i.listener;return g.positionX&&(g.positionX.value=0,g.positionY.value=0,g.positionZ.value=0,g.forwardX.value=0,g.forwardY.value=0,g.forwardZ.value=-1,g.upX.value=0,g.upY.value=1,g.upZ.value=0),i}function l(f){const g=c();if(!g)return Promise.resolve(null);const _=o.get(f);if(_)return Promise.resolve(_);const m=a.get(f);if(m)return m;const p=fetch(f).then(x=>x.arrayBuffer()).then(x=>g.decodeAudioData(x)).then(x=>r?null:(o.set(f,x),x)).catch(()=>null).finally(()=>a.delete(f));return a.set(f,p),p}function h(){return s?0:lv}function u(){const f=i,g=e;if(!f||!g)return;const _=h(),m=f.currentTime;g.gain.cancelScheduledValues(m),g.gain.setValueAtTime(Math.max(1e-4,g.gain.value),m),g.gain.linearRampToValueAtTime(Math.max(0,_),m+uv)}async function d(){const f=c();if(!f||n)return;const g=await l(ov);!g||r||!t||n||(n=f.createBufferSource(),n.buffer=g,n.loop=!0,e=f.createGain(),e.gain.value=0,n.connect(e).connect(t),n.start(),u())}return{start(){if(r)return;const f=c();if(f){f.state==="suspended"&&f.resume(),d();for(const g of Object.values(Wl))l(g.url)}},setPaused(f){s!==f&&(s=f,u())},setListener(f,g,_,m,p,x,E,v,A){const T=i;if(!T)return;const C=T.listener,I=T.currentTime;C.positionX?(C.positionX.setTargetAtTime(f,I,.02),C.positionY.setTargetAtTime(g,I,.02),C.positionZ.setTargetAtTime(_,I,.02),C.forwardX.setTargetAtTime(m,I,.02),C.forwardY.setTargetAtTime(p,I,.02),C.forwardZ.setTargetAtTime(x,I,.02),C.upX.setTargetAtTime(E,I,.02),C.upY.setTargetAtTime(v,I,.02),C.upZ.setTargetAtTime(A,I,.02)):(C.setPosition(f,g,_),C.setOrientation(m,p,x,E,v,A))},footstep(f,g,_,m,p){const x=i;if(!x||r||s||!t||x.state!=="running")return;const E=Wl[f],v=o.get(E.url);if(!E||!v)return;const A=E.slots[Math.random()*E.slots.length|0],[T,C]=A,I=Math.min(C,v.duration-T);if(I<=.02)return;const M=x.createBufferSource();M.buffer=v,M.playbackRate.value=.94+Math.random()*.12;const S=x.createGain(),L=x.currentTime,U=hv*(.45+.55*Math.min(1,Math.max(0,(g-.8)/5.5))),z=Math.max(.02,I/M.playbackRate.value-.045);S.gain.setValueAtTime(0,L),S.gain.linearRampToValueAtTime(U,L+.006),S.gain.setValueAtTime(U,L+z),S.gain.linearRampToValueAtTime(0,L+I/M.playbackRate.value);const F=x.createPanner();F.panningModel="HRTF",F.distanceModel="inverse",F.refDistance=dv,F.maxDistance=fv,F.rolloffFactor=pv,F.positionX?(F.positionX.value=_,F.positionY.value=m,F.positionZ.value=p):F.setPosition(_,m,p),M.connect(S).connect(F).connect(t),M.start(L,T,I)},dispose(){if(r)return;r=!0;try{n?.stop()}catch{}n?.disconnect(),e?.disconnect(),t?.disconnect();const f=i;i=null,t=null,e=null,n=null,o.clear(),a.clear(),f&&f.close().catch(()=>{})}}}function _v(i,t){try{if(navigator.clipboard?.writeText){navigator.clipboard.writeText(i).then(t,()=>Xl(i,t));return}}catch{}Xl(i,t)}function Xl(i,t){try{const e=document.createElement("textarea");e.value=i,e.setAttribute("readonly",""),e.style.cssText="position:fixed;left:-999px;top:0;opacity:0",document.body.appendChild(e),e.select();const n=document.execCommand("copy");e.remove(),n&&t()}catch{}}const xv={old:[207,189,157],bazaar:[211,186,152],dense:[208,192,166],midrise:[205,192,171],modern:[201,193,176],civic:[206,195,173],villa:[198,188,158],park:[150,181,123],airport:[189,188,179]};function vv(i,t,e){const n=Ke(t),s=Math.abs(i-n);if(s<Ve*.98){const u=qe(Ve*.98,Ve*.3,s);return[Math.round(132+-80*u),Math.round(186+-58*u),Math.round(204+-40*u)]}const r=os(i*7e-4+2,t*7e-4-4,e+11,3);let o=202+(r-.5)*24,a=189+(r-.5)*20,c=158+(r-.5)*16;if(s<Ve+60){const u=qe(Ve+60,Ve*.98,s);o+=(214-o)*u,a+=(201-a)*u,c+=(167-c)*u}let l=0,h=null;for(const u of pn){const d=i-u.x,f=t-u.z;if(Math.abs(d)>u.radius||Math.abs(f)>u.radius)continue;const g=Math.hypot(d,f);if(g>u.radius)continue;const _=qe(u.radius,u.radius*.9,g);_>l&&(l=_,h=xv[u.style]??[180,165,142])}return h&&(o+=(h[0]-o)*l*.9,a+=(h[1]-a)*l*.9,c+=(h[2]-c)*l*.9),[Math.round(o),Math.round(a),Math.round(c)]}const Vr=1,Wr=64,yv="#0b1116",Mv="rgba(40, 32, 20, 0.65)",xn='-apple-system, "Segoe UI", Roboto, Arial, sans-serif',He=256,Sv="#cabf9e",bv="#cfc09e",Ev="rgba(94, 82, 63, 0.55)",Tv="#f0e9d9",Cv="#d9caa6",Rv="rgba(58, 48, 36, 0.62)",$l={highway:"#f5e3ac",ring:"#f5e3ac",arterial:"#f8f3e6",street:"#f0e9d9",alley:"#f0e9d9",bridge:"#f6efdf",runway:"#dedcd2",path:"#d9c8a4"},Yl=["path","alley","street","arterial","highway","ring","runway","bridge"],Av=[[1.02,"#90becd"],[.94,"#6caac2"],[.8,"#4f95b3"],[.58,"#3f86a7"]],wv=["#c4b79e","#bcae94","#b3a388","#a59479"],Pv="rgba(70, 56, 38, 0.5)",Lv="rgba(96, 136, 74, 0.8)",Dv="rgba(64, 52, 34, 0.09)",Iv="rgba(16, 12, 6, 0.88)",ql="rgba(252, 247, 234, 0.94)",Uv=.16,Nv=8,kv=i=>`#${(i&16777215).toString(16).padStart(6,"0")}`,Gn=(i,t,e)=>i<t?t:i>e?e:i;function gc(i,t,e){return Math.max(1e-5,Math.min((i-28)/(2*e),(t-28)/(2*e)))}function $a(i,t,e,n){const s=Gn(i.zoom,Vr,Wr),r=gc(t,e,n)*s,o=Math.max(0,n-t/2/r),a=Math.max(0,n-e/2/r);return{zoom:s,cx:Gn(i.cx,-o,o),cz:Gn(i.cz,-a,a)}}let On=null;function Fv(i,t,e,n,s,r){if(!i.terrain||typeof document>"u")return null;const o=i.half;if(On&&Math.abs(On.scale-t)<1e-9&&e>=On.x0-.5&&s<=On.x1+.5&&n>=On.z0-.5&&r<=On.z1+.5)return On;const c=Gn(e-(s-e)*.35,-o,o),l=Gn(s+(s-e)*.35,-o,o),h=Gn(n-(r-n)*.35,-o,o),u=Gn(r+(r-n)*.35,-o,o),d=Math.max(1,l-c),f=Math.max(1,u-h),g=160,_=Math.max(8,Math.round(d>=f?g:g*d/f)),m=Math.max(8,Math.round(f>=d?g:g*f/d)),p=document.createElement("canvas");p.width=_,p.height=m;const x=p.getContext("2d");if(!x)return null;const E=x.createImageData(_,m),v=E.data,A=i.terrain.seed;for(let T=0;T<m;T++){const C=h+(T+.5)/m*f;for(let I=0;I<_;I++){const M=c+(I+.5)/_*d,[S,L,U]=vv(M,C,A),z=(T*_+I)*4;v[z]=S,v[z+1]=L,v[z+2]=U,v[z+3]=255}}return x.putImageData(E,0,0),On={canvas:p,x0:c,z0:h,x1:l,z1:u,scale:t},On}const Fs=new Map,$o=new Set;function jl(i,t,e){return Fs.get(`${i}:${t},${e}`)??null}function Ov(i,t,e){const n=i.terrain;if(!n)return{features:null,generated:!1};const s=n.seed,r=`${s}:${t},${e}`,o=Fs.get(r);if(o)return{features:o,generated:!1};if($o.has(r))return{features:null,generated:!1};$o.add(r);const a=N_(n,t,e,s);return $o.delete(r),Fs.size>4e3&&Fs.clear(),Fs.set(r,a),{features:a,generated:!0}}const Zl=new WeakMap;function Kl(i){let t=Zl.get(i);if(!t){let e=1/0,n=-1/0,s=1/0,r=-1/0;for(const[o,a]of i.points)o<e&&(e=o),o>n&&(n=o),a<s&&(s=a),a>r&&(r=a);t=[e,n,s,r],Zl.set(i,t)}return t}function zv(i){const t=[250,500,1e3,2e3,5e3,1e4,2e4];for(const e of t)if(e*i>=70)return e;return 2e4}function Bv(i){const t=[[2e4,"20 km"],[1e4,"10 km"],[5e3,"5 km"],[2e3,"2 km"],[1e3,"1 km"],[500,"500 m"],[200,"200 m"],[100,"100 m"],[50,"50 m"],[20,"20 m"]];for(const[e,n]of t){const s=e*i;if(s<=190)return{label:n,px:s}}return{label:"20 m",px:20*i}}function Hv(i,t,e){const n=i.getContext("2d");if(!n)return;const s=i.clientWidth,r=i.clientHeight;if(s<8||r<8)return;const o=Math.min(window.devicePixelRatio||1,2),a=Math.round(s*o),c=Math.round(r*o);(i.width!==a||i.height!==c)&&(i.width=a,i.height=c),n.setTransform(o,0,0,o,0,0),n.globalAlpha=1,n.setLineDash([]),n.imageSmoothingEnabled=!0,n.lineJoin="round",n.lineCap="round",n.clearRect(0,0,s,r),n.fillStyle=yv,n.fillRect(0,0,s,r);const l=t.half,h=$a({cx:e.camera?.cx??0,cz:e.camera?.cz??0,zoom:e.camera?.zoom??1},s,r,l),u=h.zoom,d=gc(s,r,l)*u,f=s/2,g=r/2,_=R=>f+(R-h.cx)*d,m=R=>g+(R-h.cz)*d,p=h.cx-f/d,x=h.cx+f/d,E=h.cz-g/d,v=h.cz+g/d,A=(R,H,Y)=>{const J=_(R),it=m(H);return J>=-Y&&J<=s+Y&&it>=-Y&&it<=r+Y},T=(R,H,Y,J,it)=>!(H<p-it||R>x+it||J<E-it||Y>v+it);n.save(),n.beginPath(),n.rect(_(-l),m(-l),2*l*d,2*l*d),n.clip();const C=t.terrain,I=C?Fv(t,d,p,E,x,v):null;if(C&&I)n.imageSmoothingEnabled=!0,n.drawImage(I.canvas,_(I.x0),m(I.z0),(I.x1-I.x0)*d,(I.z1-I.z0)*d);else{n.fillStyle=Sv,n.fillRect(_(-l),m(-l),2*l*d,2*l*d);for(const R of t.districts)T(R.x-R.radius,R.x+R.radius,R.z-R.radius,R.z+R.radius,0)&&(n.fillStyle=R.style==="park"?"#96b57b":R.style==="airport"?"#bdbcb2":bv,n.beginPath(),n.arc(_(R.x),m(R.z),R.radius*d,0,Math.PI*2),n.fill())}for(const R of t.districts){if(!hc(R)||R.style==="airport")continue;const H=R.radius*.93;if(!T(R.x-H,R.x+H,R.z-H,R.z+H,0))continue;const Y=R.style==="park"?R.block*1.7:R.block,J=cc(R.style)*d,it=Math.cos(R.angle),vt=Math.sin(R.angle);let P=1/0,_t=-1/0,pt=1/0,rt=-1/0;for(const[ft,Gt]of[[p,E],[x,E],[x,v],[p,v]]){const se=ft-R.x,re=Gt-R.z,w=se*it+re*vt,y=-se*vt+re*it;w<P&&(P=w),w>_t&&(_t=w),y<pt&&(pt=y),y>rt&&(rt=y)}n.save(),n.beginPath(),n.arc(_(R.x),m(R.z),H*d,0,Math.PI*2),n.clip(),n.beginPath(),n.rect(Math.max(0,_(p)),Math.max(0,m(E)),Math.min(s,_(x))-Math.max(0,_(p)),Math.min(r,m(v))-Math.max(0,m(E))),n.clip();const st=()=>{n.beginPath();for(const ft of[0,1]){const Gt=ft===0?pt:P,se=ft===0?rt:_t,re=Math.ceil(Gt/Y),w=Math.floor(se/Y);for(let y=re;y<=w;y++){const V=y*Y;let Q,at,nt,Dt;ft===0?(Q=R.x+P*it-V*vt,at=R.z+P*vt+V*it,nt=R.x+_t*it-V*vt,Dt=R.z+_t*vt+V*it):(Q=R.x+V*it-pt*vt,at=R.z+V*vt+pt*it,nt=R.x+V*it-rt*vt,Dt=R.z+V*vt+rt*it),n.moveTo(_(Q),m(at)),n.lineTo(_(nt),m(Dt))}}},Lt=Math.max(.55,J);J>=1.2&&(st(),n.strokeStyle=Ev,n.lineWidth=Lt+Math.max(1.1,J*.16),n.stroke()),st(),n.strokeStyle=R.style==="park"?Cv:Tv,n.globalAlpha=J<1?.62:1,n.lineWidth=Lt,n.stroke(),n.globalAlpha=1,n.restore()}let M=!1;if(C&&d>=Uv){const R=Math.max(Math.floor(-l/He),Math.floor(p/He)),H=Math.min(Math.floor(l/He),Math.floor(x/He)),Y=Math.max(Math.floor(-l/He),Math.floor(E/He)),J=Math.min(Math.floor(l/He),Math.floor(v/He)),it=[];for(let rt=Y;rt<=J;rt++)for(let st=R;st<=H;st++){const Lt=(st+.5)*He-h.cx,ft=(rt+.5)*He-h.cz;it.push([st,rt,Lt*Lt+ft*ft])}it.sort((rt,st)=>rt[2]-st[2]);let vt=Nv;const P=[];for(const[rt,st]of it){let Lt=jl(C.seed,rt,st);if(!Lt)if(vt>0){const ft=Ov(t,rt,st);Lt=ft.features,ft.generated&&vt--}else M=!0;Lt&&P.push([rt,st])}const _t=[],pt=[[],[],[],[]];for(const[rt,st]of P){const Lt=jl(C.seed,rt,st);if(!Lt)continue;const ft=rt*He-12,Gt=rt*He+He+12,se=st*He-12,re=st*He+He+12;if(!T(ft,Gt,se,re,30))continue;for(const y of Lt.footprints){const V=_(y.x),Q=m(y.z),at=Math.cos(y.rot),nt=Math.sin(y.rot),Dt=y.w*.5*d,ut=y.d*.5*d;if(Dt<.35||ut<.35)continue;const It=Dt*at,Ut=Dt*nt,dt=-ut*nt,bt=ut*at,Xt=Math.abs(It)+Math.abs(dt)+6;if(V<-Xt||V>s+Xt||Q<-Math.abs(Ut)-Math.abs(bt)-6||Q>r+Math.abs(Ut)+Math.abs(bt)+6)continue;const Ot=y.height<12?0:y.height<22?1:y.height<40?2:3;pt[Ot].push(V+It+dt,Q+Ut+bt,V-It+dt,Q-Ut+bt,V-It-dt,Q-Ut-bt,V+It-dt,Q+Ut-bt)}const w=Math.max(1,3*d);for(const y of Lt.trees){const V=_(y.x),Q=m(y.z);V<-6||V>s+6||Q<-6||Q>r+6||_t.push(V,Q,w*(.82+y.scale*.25))}}if(_t.length){n.beginPath();for(let rt=0;rt<_t.length;rt+=3){const st=_t[rt],Lt=_t[rt+1],ft=_t[rt+2];n.moveTo(st+ft,Lt),n.arc(st,Lt,ft,0,Math.PI*2)}n.fillStyle=Lv,n.fill()}for(let rt=0;rt<4;rt++){const st=pt[rt];if(st.length){n.beginPath();for(let Lt=0;Lt<st.length;Lt+=8)n.moveTo(st[Lt],st[Lt+1]),n.lineTo(st[Lt+2],st[Lt+3]),n.lineTo(st[Lt+4],st[Lt+5]),n.lineTo(st[Lt+6],st[Lt+7]),n.closePath();n.fillStyle=wv[rt],n.fill(),n.strokeStyle=Pv,n.lineWidth=.7,n.stroke()}}}{const R=Math.max(-l,E-t.riverHalf*3),H=Math.min(l,v+t.riverHalf*3);if(H>R){const Y=Math.max(3,8/d);for(const[J,it]of Av){n.beginPath();let vt=R,P=!0;for(;;){const _t=t.tigrisX(vt);if(P?(n.moveTo(_(_t),m(vt)),P=!1):n.lineTo(_(_t),m(vt)),vt>=H)break;vt=Math.min(H,vt+Y)}n.strokeStyle=it,n.lineWidth=Math.max(1,t.riverHalf*2*d*J),n.stroke()}}}const S=[...t.mainRoads].sort((R,H)=>Yl.indexOf(R.kind)-Yl.indexOf(H.kind)),L=[];for(const R of S){const[H,Y,J,it]=Kl(R);T(H,Y,J,it,R.width+8)&&L.push(R)}const U=R=>{n.beginPath(),n.moveTo(_(R.points[0][0]),m(R.points[0][1]));for(let H=1;H<R.points.length;H++)n.lineTo(_(R.points[H][0]),m(R.points[H][1]))};for(const R of L){const H=Math.max(.9,R.width*d);U(R),n.strokeStyle=Rv,n.lineWidth=H+(H<1.5?1:Math.max(1.6,H*.2)),n.stroke()}for(const R of L){const H=Math.max(.9,R.width*d);U(R),n.strokeStyle=$l[R.kind]??$l.street,n.lineWidth=H,n.stroke()}for(const R of L){const H=R.width*d;if(R.kind==="path"){H>=3&&(U(R),n.setLineDash([Math.max(3,5*d),Math.max(3,4*d)]),n.strokeStyle="rgba(122, 100, 68, 0.55)",n.lineWidth=Math.max(.7,Math.min(1.2,.5*d)),n.stroke(),n.setLineDash([]));continue}if(R.kind==="runway"){H>=8&&(U(R),n.setLineDash([Math.max(5,22*d),Math.max(5,18*d)]),n.strokeStyle="rgba(255, 255, 255, 0.9)",n.lineWidth=Math.max(1,Math.min(3,.9*d)),n.stroke(),n.setLineDash([]));continue}if(R.kind==="highway"||R.kind==="ring"){H>=4.5&&(U(R),n.setLineDash([Math.max(4,.9*d*12),Math.max(4,.9*d*9)]),n.strokeStyle="rgba(148, 110, 52, 0.55)",n.lineWidth=Math.max(.9,Math.min(2.4,.45*d)),n.stroke(),n.setLineDash([]));continue}R.kind==="arterial"&&H>=6&&(U(R),n.setLineDash([Math.max(3,3*d),Math.max(3,4*d)]),n.strokeStyle="rgba(128, 106, 72, 0.42)",n.lineWidth=Math.max(.7,Math.min(1.6,.35*d)),n.stroke(),n.setLineDash([]))}for(const R of t.landmarks){const H=R.reserve;if(!H)continue;const Y=H*.42*d;if(Y<2.5)continue;const J=_(R.x),it=m(R.z);J<-Y||J>s+Y||it<-Y||it>r+Y||(n.beginPath(),n.arc(J,it,Y,0,Math.PI*2),n.fillStyle="rgba(232, 198, 132, 0.34)",n.fill(),n.strokeStyle="rgba(122, 88, 38, 0.55)",n.lineWidth=1.1,n.stroke())}{const R=t.spawn;A(R.x,R.z,40)&&(n.beginPath(),n.arc(_(R.x),m(R.z),Math.max(4,18*d),0,Math.PI*2),n.fillStyle="rgba(255, 180, 77, 0.3)",n.fill(),n.strokeStyle="rgba(214, 132, 30, 0.95)",n.lineWidth=1.6,n.stroke())}{const R=zv(d);n.strokeStyle=Dv,n.lineWidth=1;const H=Math.ceil(-l/R)*R,Y=Math.max(0,m(-l)),J=Math.min(r,m(l)),it=Math.max(0,_(-l)),vt=Math.min(s,_(l));n.beginPath();for(let P=H;P<=l;P+=R){const _t=_(P),pt=m(P);_t>=it&&_t<=vt&&(n.moveTo(_t,Y),n.lineTo(_t,J)),pt>=Y&&pt<=J&&(n.moveTo(it,pt),n.lineTo(vt,pt))}n.stroke()}n.restore(),n.strokeStyle=Mv,n.lineWidth=1.2,n.strokeRect(_(-l)-.5,m(-l)-.5,2*l*d+1,2*l*d+1);const z=[],F=(R,H,Y,J)=>z.push({x0:R,y0:H,x1:Y,y1:J}),$=(R,H,Y,J)=>{if(R<4||H<4||Y>s-4||J>r-4)return!0;for(const it of z)if(R<it.x1&&Y>it.x0&&H<it.y1&&J>it.y0)return!0;return!1},X=(R,H,Y,J,it,vt,P)=>{n.textAlign=J,n.textBaseline="middle",n.lineJoin="round",n.lineWidth=P,n.strokeStyle=vt,n.strokeText(R,H,Y),n.fillStyle=it,n.fillText(R,H,Y)},tt=_(e.x),k=m(e.z),G=18,et=Gn(tt,G,s-G),K=Gn(k,G,r-G);F(et-9,K-10,et+9,K+8);const xt=[];for(const R of e.peers){if(!A(R.x,R.z,30))continue;const H=_(R.x),Y=m(R.z);if(n.beginPath(),n.arc(H,Y,4.6,0,Math.PI*2),n.fillStyle=kv(R.color),n.fill(),n.lineWidth=1.6,n.strokeStyle=Iv,n.stroke(),F(H-6,Y-6,H+6,Y+6),R.name){n.font=`700 10.5px ${xn}`;const J=n.measureText(R.name).width;let it=H,vt=Y-11,P="center",_t=H-J/2-4,pt=H+J/2+4,rt=vt-7,st=vt+7;_t<4?(it=H+9,P="left",_t=it-3,pt=it+J+3,vt=Y,rt=vt-7,st=vt+7):pt>s-4&&(it=H-9,P="right",_t=it-J-3,pt=it+3,vt=Y,rt=vt-7,st=vt+7),$(_t,rt,pt,st)&&(it=H,P="center",vt=Y+12,_t=H-J/2-4,pt=H+J/2+4,rt=vt-7,st=vt+7),$(_t,rt,pt,st)||(F(_t,rt,pt,st),xt.push({x:it,y:vt,name:R.name}),n.font=`700 10.5px ${xn}`,X(R.name,it,vt,P,"#ffffff","rgba(8, 10, 8, 0.9)",3))}}const Tt=u>=2.2;n.font=`700 9.5px ${xn}`;for(const R of t.landmarks){if(!A(R.x,R.z,24))continue;const H=_(R.x),Y=m(R.z);if(H<8||H>s-8||Y<8||Y>r-8)continue;const J=u>=6?4.2:u>=2.2?3.4:2.6;if(n.beginPath(),n.arc(H,Y,J,0,Math.PI*2),n.fillStyle="#f2c463",n.fill(),n.lineWidth=1.2,n.strokeStyle="rgba(48, 34, 12, 0.92)",n.stroke(),!Tt)continue;const it=R.label??R.name;n.font=`700 9.5px ${xn}`;const vt=n.measureText(it).width,P=5,_t=7,pt=[{x:H+J+4,y:Y,align:"left"},{x:H-J-4,y:Y,align:"center"},{x:H,y:Y-J-9,align:"center"},{x:H,y:Y+J+10,align:"center"}];let rt=!1;for(let st=0;st<pt.length&&!rt;st++){const Lt=pt[st];let ft,Gt,se,re="center";st===0?(se=Lt.x,ft=Lt.x-2,Gt=Lt.x+vt+2,re="left"):st===1?(se=H-J-4,ft=se-vt-2,Gt=se+2,re="right"):(se=H,ft=H-vt/2-P,Gt=H+vt/2+P,re="center");const w=Lt.y-_t,y=Lt.y+_t;$(ft,w,Gt,y)||(F(ft,w,Gt,y),n.font=`700 9.5px ${xn}`,X(it,se,Lt.y,re,"rgba(54, 38, 14, 0.96)","rgba(250, 244, 228, 0.92)",3),rt=!0)}}if(u<=10){const R=Math.round(Math.max(9,Math.min(12.5,s*.017)));n.font=`800 ${R}px ${xn}`;for(const H of t.districts){if(!A(H.x,H.z,70))continue;const Y=_(H.x),J=m(H.z),it=H.name.toUpperCase(),vt=n.measureText(it).width,P=Y-vt/2-6,_t=Y+vt/2+6,pt=J-R/2-4,rt=J+R/2+4;Y<24||Y>s-24||J<14||J>r-14||$(P,pt,_t,rt)||(F(P,pt,_t,rt),n.font=`800 ${R}px ${xn}`,X(it,Y,J,"center","rgba(255, 252, 242, 0.96)","rgba(34, 26, 14, 0.88)",3.2))}}if(d>=.06){const R=[];for(const Y of t.mainRoads){if(Y.kind==="path"||Y.kind==="alley"||Y.kind==="street"||!Y.name)continue;const[J,it,vt,P]=Kl(Y);if(!T(J,it,vt,P,0))continue;let _t=null;for(const[pt,rt]of Y.points){const st=_(pt),Lt=m(rt);if(st<50||st>s-50||Lt<40||Lt>r-40)continue;const ft=(st-f)**2+(Lt-g)**2;(!_t||ft<_t.d2)&&(_t={x:pt,z:rt,d2:ft})}_t&&R.push({text:Y.name.toUpperCase(),x:_t.x,z:_t.z,d2:_t.d2})}R.sort((Y,J)=>Y.d2-J.d2);let H=0;n.font=`700 9px ${xn}`;for(const Y of R){if(H>=10)break;const J=_(Y.x),it=m(Y.z),vt=n.measureText(Y.text).width,P=J-vt/2-5,_t=J+vt/2+5,pt=it-7,rt=it+7;J>f-90&&J<f+90&&it>g-70&&it<g+70||$(P,pt,_t,rt)||(F(P,pt,_t,rt),n.font=`700 9px ${xn}`,X(Y.text,J,it,"center","rgba(84, 64, 34, 0.95)","rgba(250, 244, 228, 0.9)",2.6),H++)}}{const R=et!==tt||K!==k,H=Math.sin(e.yaw),Y=Math.cos(e.yaw);n.save(),n.translate(et,K),n.globalAlpha=R?.82:1,n.rotate(Math.atan2(H,-Y)),n.beginPath(),n.moveTo(0,-11),n.lineTo(-7.5,8),n.lineTo(0,3.8),n.lineTo(7.5,8),n.closePath(),n.lineJoin="round",n.lineWidth=2.6,n.strokeStyle="rgba(10, 10, 10, 0.92)",n.stroke(),n.fillStyle="#ffffff",n.fill(),n.restore(),n.globalAlpha=1}n.beginPath(),n.arc(s-24,24,12,0,Math.PI*2),n.fillStyle="rgba(8, 11, 9, 0.86)",n.fill(),n.strokeStyle="rgba(255, 255, 255, 0.35)",n.lineWidth=1,n.stroke(),n.fillStyle="#ffffff",n.font=`800 11px ${xn}`,n.textAlign="center",n.textBaseline="middle",n.fillText("N",s-24,24.5);const mt=Bv(d),ht=18,N=r-18;return n.lineJoin="miter",n.strokeStyle=ql,n.lineWidth=4,n.beginPath(),n.moveTo(ht,N-5),n.lineTo(ht,N),n.lineTo(ht+mt.px,N),n.lineTo(ht+mt.px,N-5),n.stroke(),n.strokeStyle="rgba(30, 24, 14, 0.92)",n.lineWidth=2,n.beginPath(),n.moveTo(ht,N-5),n.lineTo(ht,N),n.lineTo(ht+mt.px,N),n.lineTo(ht+mt.px,N-5),n.stroke(),n.font=`800 10.5px ${xn}`,X(mt.label,ht+mt.px+8,N-3,"left","rgba(30, 24, 14, 0.95)",ql,3),n.strokeStyle="rgba(255, 255, 255, 0.16)",n.lineWidth=1,n.strokeRect(.5,.5,s-1,r-1),{zoom:u,scale:d,pending:M}}const Is=[{id:"map",label:"Map"},{id:"brief",label:"Brief"},{id:"stats",label:"Stats"},{id:"settings",label:"Settings"},{id:"game",label:"Game"},{id:"room",label:"Room"}],Yo=["performance","balanced","high"],qo={performance:"Performance",balanced:"Balanced",high:"High"},Hs=i=>String(i).padStart(2,"0"),Jl=i=>`#${(i&16777215).toString(16).padStart(6,"0")}`;function Gv(i){const t=Math.max(0,Math.floor(i)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=t%60;return e>0?`${e}:${Hs(n)}:${Hs(s)}`:`${n}:${Hs(s)}`}function Ql(i){return i>=1e3?`${(i/1e3).toFixed(2)} km`:`${i.toFixed(1)} m`}function yi(i){return i==="solo"?"Solo Patrol":i==="host"?"Hosting a Room":"Joined a Room"}function Ht(i,t,e){const n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function qt(i,...t){for(const e of t)e==null||e===!1||i.appendChild(typeof e=="string"?document.createTextNode(e):e)}class Vv{constructor(t,e){this.opts=e,this.root=Ht("div","pause"),this.root.hidden=!0,this.root.dataset.touch=e.isTouch?"true":"false",this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-modal","true"),this.root.setAttribute("aria-label","Pause menu");const n=Ht("div","pause-inner"),s=Ht("header","pause-head"),r=Ht("h1","pause-title","Grand Theft Baghdad"),o=Ht("div","pause-player"),a=Ht("div","pp-text");this.nameEl=Ht("strong","pp-name",e.playerName.toUpperCase()),this.timeEl=Ht("span","pp-time"),this.metaEl=Ht("span","pp-meta"),qt(a,this.nameEl,this.timeEl,this.metaEl),this.avatarEl=Ht("div","pp-avatar"),this.avatarEl.setAttribute("aria-hidden","true");const c=e.playerName.trim().split(/\s+/).map(g=>g[0]??"").join("").slice(0,2).toUpperCase()||"P";this.avatarEl.textContent=c,qt(o,a,this.avatarEl),qt(s,r,o);const l=Ht("nav","pause-tabs");l.setAttribute("role","tablist"),l.setAttribute("aria-label","Pause menu sections");const h=Ht("button","ptab-arrow","‹");h.type="button",h.dataset.tabArrow="-1",h.setAttribute("aria-label","Previous section");const u=Ht("button","ptab-arrow","›");u.type="button",u.dataset.tabArrow="1",u.setAttribute("aria-label","Next section"),this.tabsEl=Ht("div","ptabs");for(const g of Is){const _=Ht("button","ptab",g.label);_.type="button",_.setAttribute("role","tab"),_.dataset.tab=g.id,_.textContent=g.label,this.tabsEl.appendChild(_)}qt(l,h,this.tabsEl,u),this.bodyEl=Ht("div","pause-body"),this.listEl=Ht("aside","pause-list"),this.listEl.setAttribute("role","listbox"),this.listEl.setAttribute("aria-label","Menu rows"),this.detailEl=Ht("section","pause-detail"),this.detailEl.setAttribute("role","tabpanel"),qt(this.bodyEl,this.listEl,this.detailEl);const d=Ht("footer","pause-foot");this.hintsEl=Ht("div","pause-hints"),this.updateHints();const f=Ht("button","pause-resume");f.type="button",f.dataset.action="resume",qt(f,document.createTextNode("Resume"),Ht("kbd","","Esc")),this.noteEl=Ht("div","pause-note"),this.noteEl.setAttribute("role","status"),qt(d,this.hintsEl,this.noteEl,f),qt(n,s,l,this.bodyEl,d),this.root.appendChild(n),t.appendChild(this.root),this.root.addEventListener("click",this.onClick),window.addEventListener("keydown",this.onKey,!0),window.addEventListener("resize",this.onResize)}opts;root;listEl;detailEl;bodyEl;tabsEl;nameEl;timeEl;metaEl;avatarEl;noteEl;hintsEl;visible=!1;tab="map";selected={map:0,brief:0,stats:0,settings:0,game:0,room:0};frame=null;rows=[];noteTimer=0;mapRaf=0;padRaf=0;padPrev=[];mapCam={cx:0,cz:0,zoom:1};mapPointers=new Map;mapGesture=null;mapLastTap={t:0,x:0,y:0};get isOpen(){return this.visible}open(){this.visible||(this.visible=!0,this.root.hidden=!1,this.refreshHeader(),this.render(),this.startPad())}close(){this.visible&&(this.visible=!1,this.root.hidden=!0,this.stopPad(),cancelAnimationFrame(this.mapRaf),this.mapPointers.clear(),this.mapGesture=null,this.mapLastTap.t=0,this.clearNote())}refresh(){this.visible&&(this.refreshHeader(),this.render())}dispose(){this.close(),this.root.removeEventListener("click",this.onClick),window.removeEventListener("keydown",this.onKey,!0),window.removeEventListener("resize",this.onResize),this.noteTimer&&window.clearTimeout(this.noteTimer),this.root.remove()}refreshHeader(){const t=this.opts.getFrame();this.frame=t;const e=new Date,n=e.toLocaleDateString("en-US",{weekday:"long"}).toUpperCase(),s=`${Hs(e.getHours())}:${Hs(e.getMinutes())}`;this.timeEl.textContent=`${n} ${s}`,this.metaEl.textContent=t.mode==="solo"?"FREE ROAM · SOLO":`${t.mode==="host"?"HOSTING":"JOINED"} · ${t.code||"ROOM"}`;const r=t.players.find(o=>o.me);this.avatarEl.style.setProperty("--pcolor",Jl(r?.color??3046763))}rowsFor(t,e){switch(t){case"map":return[];case"brief":return[{id:"free",label:"Free Roam",value:e.zone},{id:"controls",label:"Controls"},{id:"host",label:"Hosting & Joining"}];case"stats":return[{id:"general",label:"General"},{id:"exploration",label:"Exploration"},{id:"session",label:"Session"}];case"settings":return[{id:"quality",label:"Graphics Quality",value:qo[e.quality]},{id:"sensitivity",label:"Camera Sensitivity",value:`${e.sensitivity.toFixed(1)}×`}];case"game":return[{id:"resume",label:"Resume Game"},{id:"respawn",label:"Respawn at Tahrir Plaza"},{id:"camera",label:"Reset Camera"},{id:"exit",label:"Exit to Main Menu",danger:!0}];case"room":return e.mode==="solo"?[{id:"solo",label:"Solo Session"},{id:"players",label:"Players",value:"1"},{id:"connection",label:"Connection",value:"Local"}]:[{id:"copy",label:"Copy Room Code",value:e.code},{id:"players",label:"Players",value:String(e.players.length)},{id:"connection",label:"Connection",value:e.mode==="host"?"Hosting":"Joined"}]}}rowIdAt(t,e){return this.rowsFor(t,this.frame??this.opts.getFrame())[e]?.id??""}render(){if(!this.visible)return;this.mapPointers.clear(),this.mapGesture=null;const t=this.opts.getFrame();this.frame=t,this.refreshHeader(),this.updateHints();for(const s of this.tabsEl.querySelectorAll(".ptab")){const r=s.dataset.tab===this.tab;s.classList.toggle("active",r),s.setAttribute("aria-selected",r?"true":"false")}this.rows=this.rowsFor(this.tab,t);const e=this.rows.length>0,n=Math.max(0,Math.min(this.selected[this.tab],this.rows.length-1));this.selected[this.tab]=n,this.bodyEl.classList.toggle("no-list",!e),this.bodyEl.dataset.tab=this.tab,this.listEl.hidden=!e,this.listEl.textContent="",this.rows.forEach((s,r)=>{const o=Ht("button",`prow${r===n?" selected":""}${s.danger?" danger":""}`);o.type="button",o.setAttribute("role","option"),o.setAttribute("aria-selected",r===n?"true":"false"),o.dataset.row=s.id,o.style.setProperty("--i",String(r)),qt(o,Ht("span","prow-label",s.label)),s.value&&qt(o,Ht("span","prow-val",s.value)),this.listEl.appendChild(o)}),this.detailEl.textContent="",this.detailEl.appendChild(this.detailFor(this.tab,this.rows[n]?.id??"",t)),this.tab==="map"&&(cancelAnimationFrame(this.mapRaf),this.mapRaf=requestAnimationFrame(()=>this.drawMap()))}updateHints(){this.hintsEl&&(this.opts.isTouch?this.hintsEl.innerHTML=this.tab==="map"?"<span>Drag the map to pan · pinch or double-tap to zoom · buttons on the right</span>":"<span>Tap a tab or row to choose · drag inside the panel to scroll</span>":this.hintsEl.innerHTML=this.tab==="map"?"<span><kbd>Drag</kbd> Pan</span><span><kbd>Wheel</kbd> / <kbd>+</kbd><kbd>−</kbd> Zoom</span><span><kbd>Arrows</kbd> Pan</span><span><kbd>C</kbd> Centre on me</span><span><kbd>R</kbd> Whole city</span><span><kbd>Q</kbd><kbd>E</kbd> Tabs</span><span><kbd>Esc</kbd> Back</span>":"<span><kbd>↑</kbd><kbd>↓</kbd> Select</span><span><kbd>←</kbd><kbd>→</kbd> Tabs / Adjust</span><span><kbd>Enter</kbd> Choose</span><span><kbd>Esc</kbd> Back</span>")}requestMapDraw(){cancelAnimationFrame(this.mapRaf),this.mapRaf=requestAnimationFrame(()=>this.drawMap())}drawMap(){if(!this.visible||this.tab!=="map")return;const t=this.detailEl.querySelector("canvas.pause-map"),e=this.frame??this.opts.getFrame();if(!t)return;const n=Hv(t,this.opts.map,{x:e.x,z:e.z,yaw:e.yaw,peers:e.peers,camera:{...this.mapCam}});n&&(this.updateZoomBadge(n.zoom),n.pending&&this.requestMapDraw())}mapCanvas(){return!this.visible||this.tab!=="map"?null:this.detailEl.querySelector("canvas.pause-map")}mapMetrics(t){const e=t.clientWidth,n=t.clientHeight,s=gc(e,n,this.opts.map.half);return{cssW:e,cssH:n,base:s,scale:s*this.mapCam.zoom}}updateZoomBadge(t=this.mapCam.zoom){const e=this.detailEl.querySelector(".pmap-zoom");e&&(e.textContent=`${t<10?t.toFixed(1):Math.round(t)}×`)}applyMapCam(t,e){const n=e??this.mapCanvas();if(!n){this.mapCam={zoom:Math.max(Vr,Math.min(Wr,t.zoom)),cx:t.cx,cz:t.cz};return}this.mapCam=$a(t,n.clientWidth,n.clientHeight,this.opts.map.half),this.updateZoomBadge(),this.requestMapDraw()}zoomBy(t,e,n,s){const r=s??this.mapCanvas();if(!r)return;const{cssW:o,cssH:a,base:c}=this.mapMetrics(r),l=r.getBoundingClientRect(),h=e===void 0?o/2:e-l.left,u=n===void 0?a/2:n-l.top,d=c*this.mapCam.zoom,f=Math.max(Vr,Math.min(Wr,this.mapCam.zoom*t));if(Math.abs(f-this.mapCam.zoom)<1e-5)return;const g=c*f,_=this.mapCam.cx+(h-o/2)/d,m=this.mapCam.cz+(u-a/2)/d;this.applyMapCam({zoom:f,cx:_-(h-o/2)/g,cz:m-(u-a/2)/g},r)}panViewPixels(t,e){const n=this.mapCanvas();if(!n)return;const{scale:s}=this.mapMetrics(n);this.applyMapCam({cx:this.mapCam.cx+t/s,cz:this.mapCam.cz+e/s,zoom:this.mapCam.zoom},n)}centerOnPlayer(){const t=this.frame??this.opts.getFrame();this.applyMapCam({cx:t.x,cz:t.z,zoom:Math.max(this.mapCam.zoom,6)})}resetMapView(){this.applyMapCam({cx:0,cz:0,zoom:1})}mapAction(t){t==="in"?this.zoomBy(1.4):t==="out"?this.zoomBy(1/1.4):t==="me"?this.centerOnPlayer():t==="reset"&&this.resetMapView()}bindMapCanvas(t){t.addEventListener("pointerdown",this.onMapPointerDown),t.addEventListener("pointermove",this.onMapPointerMove),t.addEventListener("pointerup",this.onMapPointerUp),t.addEventListener("pointercancel",this.onMapPointerUp),t.addEventListener("lostpointercapture",this.onMapPointerUp),t.addEventListener("wheel",this.onMapWheel,{passive:!1}),t.addEventListener("dblclick",this.onMapDblClick)}beginMapPan(t,e,n,s,r,o){const a=t.getBoundingClientRect(),{cssW:c,cssH:l,scale:h}=this.mapMetrics(t),u=e-a.left,d=n-a.top;this.mapGesture={mode:"pan",moved:s,downT:o,pointerType:r,startMidX:u,startMidY:d,startCx:this.mapCam.cx,startCz:this.mapCam.cz,startScale:h,startZoom:this.mapCam.zoom,startDist:0,anchorX:this.mapCam.cx+(u-c/2)/h,anchorZ:this.mapCam.cz+(d-l/2)/h}}async capturePointer(t,e){try{t.setPointerCapture(e)}catch{}}onMapPointerDown=t=>{const e=t.currentTarget;if(!(t.pointerType==="mouse"&&t.button!==0)){if(t.preventDefault(),this.capturePointer(e,t.pointerId),this.mapPointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),e.classList.add("dragging"),this.mapPointers.size===1)this.beginMapPan(e,t.clientX,t.clientY,!1,t.pointerType,performance.now());else if(this.mapPointers.size===2){const n=[...this.mapPointers.values()],s=e.getBoundingClientRect(),{cssW:r,cssH:o,scale:a}=this.mapMetrics(e),c=(n[0].x+n[1].x)/2-s.left,l=(n[0].y+n[1].y)/2-s.top,h=Math.max(1,Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y));this.mapGesture={mode:"pinch",moved:!0,downT:0,pointerType:"touch",startMidX:c,startMidY:l,startCx:this.mapCam.cx,startCz:this.mapCam.cz,startScale:a,startZoom:this.mapCam.zoom,startDist:h,anchorX:this.mapCam.cx+(c-r/2)/a,anchorZ:this.mapCam.cz+(l-o/2)/a}}}};onMapPointerMove=t=>{const e=this.mapPointers.get(t.pointerId);if(!e)return;const n=t.currentTarget;t.preventDefault(),e.x=t.clientX,e.y=t.clientY;const s=this.mapGesture;if(!s)return;const r=n.getBoundingClientRect(),{cssW:o,cssH:a,base:c}=this.mapMetrics(n);if(s.mode==="pan"&&this.mapPointers.size===1){const l=t.clientX-r.left-s.startMidX,h=t.clientY-r.top-s.startMidY;Math.hypot(l,h)>4&&(s.moved=!0),this.applyMapCam({zoom:s.startZoom,cx:s.startCx-l/s.startScale,cz:s.startCz-h/s.startScale},n)}else if(s.mode==="pinch"&&this.mapPointers.size>=2){const l=[...this.mapPointers.values()].slice(0,2),h=(l[0].x+l[1].x)/2-r.left,u=(l[0].y+l[1].y)/2-r.top,d=Math.max(1,Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y)),f=Math.max(Vr,Math.min(Wr,s.startZoom*(d/s.startDist))),g=c*f;this.applyMapCam({zoom:f,cx:s.anchorX-(h-o/2)/g,cz:s.anchorZ-(u-a/2)/g},n)}};onMapPointerUp=t=>{if(!this.mapPointers.has(t.pointerId))return;const e=t.currentTarget;this.mapPointers.delete(t.pointerId);try{e.releasePointerCapture(t.pointerId)}catch{}const n=this.mapGesture;if(this.mapPointers.size===0){if(e.classList.remove("dragging"),n&&t.type==="pointerup"&&n.pointerType==="touch"&&!n.moved&&performance.now()-n.downT<320){const s=performance.now();s-this.mapLastTap.t<360&&Math.hypot(t.clientX-this.mapLastTap.x,t.clientY-this.mapLastTap.y)<36?(this.mapLastTap.t=0,this.zoomBy(1.9,t.clientX,t.clientY,e)):this.mapLastTap={t:s,x:t.clientX,y:t.clientY}}this.mapGesture=null}else if(this.mapPointers.size===1){const s=[...this.mapPointers.values()][0];this.beginMapPan(e,s.x,s.y,!0,"touch",0)}};onMapWheel=t=>{const e=t.currentTarget;t.preventDefault();const n=t.deltaMode===1?t.deltaY*18:t.deltaY,s=Math.exp(-n*(t.ctrlKey?.008:.0014));this.zoomBy(s,t.clientX,t.clientY,e)};onMapDblClick=t=>{t.preventDefault();const e=t.currentTarget;this.zoomBy(t.shiftKey?1/1.9:1.9,t.clientX,t.clientY,e)};detailHead(t,e){const n=Ht("div","pdetail-head");return e&&n.appendChild(Ht("span","pdetail-kicker",e)),n.appendChild(Ht("h2","pdetail-title",t)),n}detailRow(t,e,n=!1){const s=Ht("div","drow");return s.appendChild(Ht("span","dlabel",t)),s.appendChild(Ht("span",`dval${n?" accent":""}`,e)),s}detailText(t){return Ht("p","dtext",t)}detailList(t,e=!1){const n=Ht("div","dlist");return t.forEach(([s,r],o)=>{n.appendChild(this.detailRow(s,r,e&&o===t.length-1))}),n}detailFor(t,e,n){const s=Ht("div","pdetail");if(t==="map"){s.classList.add("pdetail-map");const r=Ht("div","pmap-wrap"),o=Ht("canvas","pause-map");o.setAttribute("aria-label","World map — drag to pan, scroll or pinch to zoom"),r.appendChild(o);const a=Ht("div","pmap-badges"),c=Ht("span","pmap-badge");qt(c,Ht("b","","Zone")," ",n.zone);const l=Ht("span","pmap-badge");qt(l,Ht("b","","Position")," ",`${n.x.toFixed(1)}, ${n.z.toFixed(1)}`);const h=Ht("span","pmap-badge pmap-zoom");h.textContent=`${this.mapCam.zoom<10?this.mapCam.zoom.toFixed(1):Math.round(this.mapCam.zoom)}×`,qt(a,c,l,h),r.appendChild(a);const u=Ht("div","pmap-ctrls"),d=(g,_,m)=>{const p=Ht("button","pmap-btn",_);return p.type="button",p.dataset.mapAction=g,p.setAttribute("aria-label",m),p.title=m,p};qt(u,d("in","+","Zoom in"),d("out","−","Zoom out"),d("me","⌖","Centre on me"),d("reset","⤢","Show whole city")),r.appendChild(u);const f=Ht("div","pmap-tip",this.opts.isTouch?"Drag to pan · pinch / double-tap to zoom":"Drag to pan · scroll or + / − to zoom");return r.appendChild(f),s.appendChild(r),this.bindMapCanvas(o),s}if(t==="brief")return e==="controls"?(qt(s,this.detailHead("Controls")),qt(s,this.detailList([["Move","W A S D / Arrows · left stick · joystick"],["Run","Hold Shift · RT · RUN"],["Jump / Mantle","Space · A · JUMP (hold near a ledge)"],["Camera","Click the view to lock mouse · move mouse · drag on touch · right stick"],["Zoom","Mouse wheel"],["Pause menu","Esc · Menu button · Start on gamepad"],["Settings","Graphics quality & camera sensitivity (in this menu)"]]),this.detailText("On touch devices the left stick moves, RUN and JUMP sit on the right, and dragging anywhere on the view looks around. Jump is also used to grab and climb ledges when held."))):e==="host"?(qt(s,this.detailHead("Hosting & Joining")),qt(s,this.detailText("Rooms are peer-to-peer: the host runs the simulation and broadcasts snapshots to everyone. There is no server and no bill — and no host migration."),this.detailList([["Mode",yi(n.mode)],...n.code?[["Room code",n.code]]:[],["Host",n.mode==="host"?"You":n.mode==="join"?"A friend (remote)":"—"],["Players",String(n.players.length)],["If the host leaves","The room ends for everyone"]]),this.detailText(n.mode==="solo"?"Host a room from the main menu to get a code you can share. Friends pick Join Game and enter that code.":"Share the room code so friends can join. Keep this tab open while paused — the room stays connected."))):(qt(s,this.detailHead("Free Roam")),qt(s,this.detailText("No timers, no fail states. Explore Baghdad — start at Tahrir Square, walk Rusafa’s old lanes, cross the Tigris bridges to Karkh and Kadhimiya, or head out to Karrada, Sadr City and the airport. Bring friends into a hosted room and make your own fun."),this.detailList([["Objective","Explore Baghdad"],["Session",yi(n.mode)],["Current zone",n.zone],["Players in city",String(n.players.length)]]),this.detailText("Tip: press Esc any time to return here. Pointer Lock keeps the mouse captured while you play; click the view if the cursor comes back."))),s;if(t==="stats"){const r=n.stats;return e==="exploration"?(qt(s,this.detailHead("Exploration")),qt(s,this.detailList([["Current zone",n.zone],["Position",`X ${n.x.toFixed(1)} · Z ${n.z.toFixed(1)}`],["Distance travelled",Ql(r.distance)],["Top speed",`${r.topKmh.toFixed(1)} km/h`]]))):e==="session"?(qt(s,this.detailHead("Session")),qt(s,this.detailList([["Mode",yi(n.mode)],["Players in city",String(n.players.length)],["Room code",n.code||"—"],["Graphics",qo[n.quality]],["Network",n.mode==="solo"?"Local":"P2P WebRTC (host-authoritative)"]]))):(qt(s,this.detailHead("General")),qt(s,this.detailList([["Time played",Gv(r.time)],["Distance travelled",Ql(r.distance)],["Current speed",`${r.kmh.toFixed(0)} km/h`],["Top speed",`${r.topKmh.toFixed(1)} km/h`],["Players in city",String(n.players.length)]]))),s}if(t==="settings"){qt(s,this.detailHead("Settings"));const r=(o,a,c,l)=>{const h=Ht("div",`pset-row${e===o?" selected":""}`),u=Ht("div","pset-text");qt(u,Ht("div","pset-label",a),Ht("div","pset-sub",l));const d=Ht("div","pset-ctrl"),f=Ht("button","pset-btn","◀");f.type="button",f.dataset.adjust=`${o}:-1`,f.dataset.row=o,f.setAttribute("aria-label",`Decrease ${a}`);const g=Ht("button","pset-btn","▶");return g.type="button",g.dataset.adjust=`${o}:1`,g.dataset.row=o,g.setAttribute("aria-label",`Increase ${a}`),qt(d,f,Ht("span","pset-val",c),g),qt(h,u,d),h};return qt(s,r("quality","Graphics Quality",qo[n.quality],"High: sharp + real shadows · Balanced: good on most phones · Performance: light, saves battery"),r("sensitivity","Camera Sensitivity",`${n.sensitivity.toFixed(1)}×`,"Mouse look and right-stick speed · 0.5× – 2.0×"),this.detailText("Changes apply instantly and save on this device.")),s}if(t==="game"){const r={resume:{title:"Resume Game",desc:"Return to the streets. On desktop the mouse is captured again on your next click.",info:[["Session",yi(n.mode)],["Zone",n.zone]]},respawn:{title:"Respawn",desc:"Teleports you back to the orange spawn pad at Tahrir Plaza and resets your momentum and camera.",info:[["Destination","Tahrir Plaza (0, 6)"]]},camera:{title:"Reset Camera",desc:"Snaps the orbit camera behind your character at the default distance and pitch.",info:[["Returns to",`${n.zone}`]]},exit:{title:"Exit to Main Menu",desc:n.mode==="host"?"Leaves this session and returns to the main menu. As host, the room closes for everyone in it.":n.mode==="join"?"Leaves the room and returns to the main menu.":"Ends this solo session and returns to the main menu.",info:[["Ends session",yi(n.mode)]]}},o=r[e]??r.resume;return qt(s,this.detailHead(o.title),this.detailText(o.desc),this.detailList(o.info)),qt(s,Ht("p","dafter",this.opts.isTouch?"Tap the selected row again to choose.":"Press Enter / A to choose.")),s}return n.mode==="solo"?(qt(s,this.detailHead(e==="players"?"Players":e==="connection"?"Connection":"Solo Session")),e==="players"?s.appendChild(this.playerList(n)):e==="connection"?qt(s,this.detailList([["Network","Local (no room)"],["Mode","Solo Patrol"]])):qt(s,this.detailText("You are exploring Baghdad alone. Host a room from the main menu to get a code you can share with friends.")),s):(e==="copy"?(qt(s,this.detailHead("Room Code")),qt(s,Ht("div","dcode",n.code||"————")),qt(s,this.detailText("Share this code with friends — they pick Join Game in the main menu and enter it. You stay in-game as the host."),Ht("p","dafter",this.opts.isTouch?"Tap the selected row again to copy.":"Press Enter / A to copy."))):e==="players"?(qt(s,this.detailHead("Players")),s.appendChild(this.playerList(n))):e==="connection"?(qt(s,this.detailHead("Connection")),qt(s,this.detailList([["Mode",yi(n.mode)],["Host",n.mode==="host"?"You":"A friend (remote)"],["Room code",n.code||"—"],["Network","P2P WebRTC (host-authoritative)"]]),this.detailText("The room stays connected while this menu is open. If the host leaves, the room ends for everyone."))):qt(s,this.detailHead("Room"),this.detailList([["Players",String(n.players.length)],["Mode",yi(n.mode)]])),s)}playerList(t){const e=Ht("div","dplayers");for(const n of t.players){const s=Ht("div","dplayer"),r=Ht("span","dplayer-dot");r.style.background=Jl(n.color),qt(s,r,Ht("span","dplayer-name",n.name)),n.me&&s.appendChild(Ht("span","dplayer-tag","You")),e.appendChild(s)}return e}onClick=t=>{if(!this.visible)return;const e=t.target;if(!e)return;const n=e.closest(".ptab[data-tab]");if(n?.dataset.tab){this.setTab(n.dataset.tab);return}const s=e.closest("[data-tab-arrow]");if(s){this.switchTab(Number(s.dataset.tabArrow)>=0?1:-1);return}const r=e.closest("[data-map-action]");if(r?.dataset.mapAction){this.mapAction(r.dataset.mapAction);return}const o=e.closest("[data-adjust]");if(o){const[l,h]=(o.dataset.adjust??"").split(":");this.selected.settings=l==="quality"?0:1,this.adjustSetting(l,Number(h));return}if(e.closest('[data-action="resume"]')){this.opts.onResume();return}const c=e.closest("[data-row]");if(c?.dataset.row){const l=c.dataset.row,h=this.rows.findIndex(u=>u.id===l);if(h<0)return;this.selected[this.tab]!==h?(this.selected[this.tab]=h,this.render()):this.activateSelected()}};onKey=t=>{if(!this.visible)return;let e=!0;const n=this.tab==="map";switch(t.code){case"ArrowUp":n?this.panViewPixels(0,-90):this.moveRow(-1);break;case"ArrowDown":n?this.panViewPixels(0,90):this.moveRow(1);break;case"ArrowLeft":n?this.panViewPixels(-90,0):this.navHorizontal(-1);break;case"ArrowRight":n?this.panViewPixels(90,0):this.navHorizontal(1);break;case"Equal":case"NumpadAdd":n&&!t.ctrlKey&&!t.metaKey?this.zoomBy(1.3):e=!1;break;case"Minus":case"NumpadSubtract":n&&!t.ctrlKey&&!t.metaKey?this.zoomBy(1/1.3):e=!1;break;case"KeyC":n?this.centerOnPlayer():e=!1;break;case"KeyR":case"Home":n?this.resetMapView():e=!1;break;case"KeyQ":this.switchTab(-1);break;case"KeyE":this.switchTab(1);break;case"Tab":this.switchTab(t.shiftKey?-1:1);break;case"Enter":case"NumpadEnter":case"Space":this.activateSelected();break;default:e=!1}e&&(t.preventDefault(),t.stopPropagation())};onResize=()=>{if(!this.visible||this.tab!=="map")return;const t=this.mapCanvas();t&&(this.mapCam=$a(this.mapCam,t.clientWidth,t.clientHeight,this.opts.map.half)),this.requestMapDraw()};setTab(t){this.tab!==t&&(this.tab=t,this.render())}switchTab(t){const n=(Is.findIndex(s=>s.id===this.tab)+t+Is.length)%Is.length;this.tab=Is[n].id,this.render()}moveRow(t){if(!this.rows.length)return;const e=this.selected[this.tab];this.selected[this.tab]=(e+t+this.rows.length)%this.rows.length,this.render()}navHorizontal(t){if(this.tab==="settings"){const e=this.rowIdAt("settings",this.selected.settings);this.adjustSetting(e,t)}else this.switchTab(t)}adjustSetting(t,e){const n=this.frame??this.opts.getFrame();if(t==="quality"){const s=Yo.indexOf(n.quality),r=Math.max(0,Math.min(Yo.length-1,s+e));r!==s&&this.opts.onQuality(Yo[r])}else if(t==="sensitivity"){const s=Math.round((n.sensitivity+e*.1)*10)/10,r=Math.max(.5,Math.min(2,s));Math.abs(r-n.sensitivity)>1e-6&&this.opts.onSensitivity(r)}this.render()}activateSelected(){const t=this.frame??this.opts.getFrame(),e=this.rowIdAt(this.tab,this.selected[this.tab]);this.tab==="map"?this.centerOnPlayer():this.tab==="game"?e==="resume"?this.opts.onResume():e==="respawn"?(this.opts.onRespawn(),this.opts.onResume()):e==="camera"?(this.opts.onResetCamera(),this.opts.onResume()):e==="exit"&&this.opts.onExit():this.tab==="settings"?this.adjustSetting(e,1):this.tab==="room"&&e==="copy"&&t.code&&_v(t.code,()=>this.showNote("Room code copied"))}showNote(t){this.noteEl.textContent=t,this.noteEl.classList.add("show"),this.noteTimer&&window.clearTimeout(this.noteTimer),this.noteTimer=window.setTimeout(()=>this.clearNote(),1800)}clearNote(){this.noteTimer&&(window.clearTimeout(this.noteTimer),this.noteTimer=0),this.noteEl.classList.remove("show")}startPad(){if(this.padPrev=[],this.padRaf)return;let t=!1,e=performance.now();const n=()=>{if(!this.visible){this.padRaf=0;return}this.padRaf=requestAnimationFrame(n);const s=performance.now(),r=Math.min(.05,Math.max(0,(s-e)/1e3));e=s;const o=navigator.getGamepads?.();if(!o)return;let a=null;for(const u of o)if(u){a=u;break}if(!a){this.padPrev=[],t=!1;return}const c=a.buttons,l=[];for(let u=0;u<Math.max(c.length,16);u++)l.push(!!c[u]?.pressed);if(!t){this.padPrev=l,t=!0;return}const h=u=>!!c[u]?.pressed&&!this.padPrev[u];if(h(9)||h(8))this.opts.onResume();else if(this.tab==="map"){const u=(h(15)?1:0)-(h(14)?1:0),d=(h(13)?1:0)-(h(12)?1:0),f=u||(c[15]?.pressed?1:0)-(c[14]?.pressed?1:0),g=d||(c[13]?.pressed?1:0)-(c[12]?.pressed?1:0),_=Math.abs(a.axes[0]??0)>.22?a.axes[0]:0,m=Math.abs(a.axes[1]??0)>.22?a.axes[1]:0,p=f||_,x=g||m;(p||x)&&this.panViewPixels(p*560*r,x*560*r);const E=Math.abs(a.axes[2]??0)>.15?a.axes[2]:0;E&&this.zoomBy(Math.exp(E*1.9*r));const v=Math.abs(a.axes[3]??0)>.22?a.axes[3]:0;v&&this.panViewPixels(0,v*420*r),h(0)&&this.centerOnPlayer(),h(3)&&this.resetMapView(),h(1)&&this.opts.onResume(),h(4)&&this.switchTab(-1),h(5)&&this.switchTab(1)}else h(12)&&this.moveRow(-1),h(13)&&this.moveRow(1),h(14)&&this.navHorizontal(-1),h(15)&&this.navHorizontal(1),h(0)&&this.activateSelected(),h(1)&&this.opts.onResume(),h(4)&&this.switchTab(-1),h(5)&&this.switchTab(1);this.padPrev=l};this.padRaf=requestAnimationFrame(n)}stopPad(){this.padRaf&&(cancelAnimationFrame(this.padRaf),this.padRaf=0),this.padPrev=[]}}function Xv(i,t,e){let n=t.quality,s=t.sensitivity;const r=j=>j==="high"?2:j==="balanced"?1.75:1,o=new i_({antialias:!0,powerPreference:"high-performance"});o.setPixelRatio(Math.min(window.devicePixelRatio,r(n))),o.setSize(i.clientWidth,i.clientHeight),o.shadowMap.enabled=n!=="performance",o.shadowMap.type=eh,o.outputColorSpace=ln,o.toneMapping=ih,o.toneMappingExposure=1.05,i.appendChild(o.domElement);const a=new af,c=new dn(60,i.clientWidth/i.clientHeight,.1,2400),l=tx(a,{shadows:n!=="performance",quality:n}),{colliders:h,map:u}=l,d=l.ground,f=t.mode==="host",g=t.mode==="join",_=Wv(),m=t.mode==="solo"?"":f?Nx():t.code??"",p=new rv(i,{mode:t.mode,isTouch:_,map:u,onPause:()=>H()});t.mode==="solo"?p.banner("Solo Patrol","Baghdad — free roam"):f?p.banner("Hosting a Room",[{text:m,accent:"amber"}," — share this code with friends"]):p.banner("Joining a Room",[{text:m,accent:"amber"}," — looking for the host…"]),p.subtitle(_?[{text:"Left stick",accent:"amber"}," move · ",{text:"RUN",accent:"amber"}," sprint · ",{text:"JUMP",accent:"amber"}," hop · drag to look around"]:[{text:"WASD",accent:"amber"}," move · ",{text:"Shift",accent:"amber"}," run · ",{text:"Space",accent:"amber"}," jump · ",{text:"Click",accent:"amber"}," to lock the mouse · ",{text:"Esc",accent:"amber"}," pause"],6500);const x=new Rl(t.playerName,3046763,h,d);x.spawn(u.spawn.x,u.spawn.z,u.spawn.yaw),a.add(x.group);const E=gv();E.start(),x.onFootstep=j=>E.footstep(l.surfaceAt(x.position.x,x.position.z),j,x.position.x,x.position.y,x.position.z);const v=new Map;let A=0;const T=()=>{A++;const j=A*2.4;return{x:u.spawn.x+Math.sin(j)*2.2,z:u.spawn.z+Math.cos(j)*2.2}},C=(j,yt)=>{const D=new Rl(yt||"Player",Xo(j),h,d),ot=T();return D.spawn(ot.x,ot.z,u.spawn.yaw),a.add(D.group),D.onFootstep=Mt=>E.footstep(l.surfaceAt(D.position.x,D.position.z),Mt,D.position.x,D.position.y,D.position.z),v.set(j,{char:D,name:yt||"Player",input:{moveX:0,moveZ:0,camYaw:u.spawn.yaw,camPitch:ce.camera.pitch,run:!1,jump:!1,jumpHeld:!1}}),S(),v.get(j)},I=j=>{const yt=v.get(j);yt&&(yt.char.dispose(a),v.delete(j),S())};let M=null;const S=()=>{p.setPlayerCount(1+v.size),M?.refresh()};S();const L=new a_(h,d),U=new r_(o.domElement,s),z=_?new o_(i,U):null;let F=0,$=0,X=0,tt=0,k=x.position.x,G=x.position.z,et=!0,K=!1,xt=0;const Tt=()=>{x.spawn(u.spawn.x,u.spawn.z,u.spawn.yaw),L.reset(),et=!0,k=x.position.x,G=x.position.z},mt=()=>{L.reset(),et=!0},ht=j=>{if(j===n)return;n=j,l.setQuality(j);try{localStorage.setItem("gtb-quality",j)}catch{}o.setPixelRatio(Math.min(window.devicePixelRatio||1,r(j))),o.setSize(i.clientWidth,i.clientHeight);const yt=j!=="performance";o.shadowMap.enabled=yt,o.shadowMap.needsUpdate=!0,a.traverse(D=>{if(D instanceof Rh&&(D.castShadow=yt),D instanceof me){const ot=Array.isArray(D.material)?D.material:[D.material];for(const Mt of ot)Mt.needsUpdate=!0}}),K&&o.render(a,c)},N=j=>{if(!(Math.abs(j-s)<1e-6)){s=j,U.sensitivity=j;try{localStorage.setItem("gtb-sens",String(j))}catch{}}},R=()=>{const j=[...v.entries()].map(([yt,D])=>({name:D.name,x:D.char.position.x,z:D.char.position.z,color:Xo(yt)}));return{x:x.position.x,z:x.position.z,yaw:x.yaw,zone:Cu(x.position.x,x.position.z),peers:j,players:[{name:t.playerName,me:!0,color:3046763},...j.map(yt=>({name:yt.name,me:!1,color:yt.color}))],mode:t.mode,code:m,quality:n,sensitivity:s,stats:{time:F,distance:$,topKmh:X,kmh:tt}}};function H(){K||ft||(K=!0,xt=performance.now(),M?.open(),M?.refresh(),i.classList.add("is-paused"),p.setPaused(!0),z?.setEnabled(!1),U.setEnabled(!1),U.exitLock(),E.setPaused(!0))}function Y(){K&&(K=!1,E.setPaused(!1),M?.close(),i.classList.remove("is-paused"),p.setPaused(!1),z?.setEnabled(!0),U.setEnabled(!0),_||U.requestLock())}M=new Vv(i,{playerName:t.playerName,isTouch:_,map:u,getFrame:R,onResume:Y,onExit:()=>e.onExit(),onRespawn:()=>{Tt()},onResetCamera:()=>{mt()},onQuality:ht,onSensitivity:N});let J=null,it=null,vt=0,P=!1,_t=!0;t.mode!=="solo"&&(J=new kx(t.mode,m,t.playerName,{onHostCode:()=>p.subtitle([{text:"Room is live",accent:"green"}," — pause menu → Room to copy the code"]),onStatus:j=>p.subtitle(j,4e3),onConnected:()=>p.subtitle([{text:"Connected",accent:"green"}," — entering the city…"]),onWelcome:j=>{it=j,v.has(j)&&I(j),p.subtitle([{text:"Connected",accent:"green"}," — say hi by moving around"])},onError:j=>e.onError(j),onPeerJoined:(j,yt)=>{const D=v.get(j);if(D){yt&&yt!==D.name&&(D.name=yt,D.char.name=yt);return}C(j,yt||"Player"),p.banner("Player Joined",[{text:yt||"A player",accent:"blue"}," dropped into Baghdad"])},onRemoteInput:(j,yt)=>{const D=v.get(j);D&&(D.input=yt)},onPeerLeft:j=>{const yt=v.get(j);I(j),yt&&p.banner("Player Left",[{text:yt.name,accent:"amber"}," left the city"])},onSnapshot:j=>{const yt=new Set;for(const D of j.players){if(D.id===it)continue;yt.add(D.id);let ot=v.get(D.id);ot||(ot=C(D.id,D.name),_t||p.banner("Player Joined",[{text:D.name||"Player",accent:"blue"}," dropped into Baghdad"])),ot.char.name=D.name,ot.char.setNetworkPose(D)}for(const D of[...v.keys()]){if(yt.has(D)||D===it)continue;const ot=v.get(D);I(D),!_t&&ot&&p.banner("Player Left",[{text:ot.name,accent:"amber"}," left the city"])}_t=!1}}));const pt=1/60;let rt=0,st=performance.now(),Lt=0,ft=!1,Gt=0,se=0;const re=new yf,w=new W,y=new W,V=[],Q=()=>{const j=i.clientWidth,yt=i.clientHeight;c.aspect=j/yt,c.updateProjectionMatrix(),o.setSize(j,yt),K&&o.render(a,c)};window.addEventListener("resize",Q);const at=j=>j.preventDefault();for(const j of["gesturestart","gesturechange","gestureend"])window.addEventListener(j,at,{passive:!1});const nt=j=>j.preventDefault();i.addEventListener("contextmenu",nt);const Dt=j=>{if(j.code==="Escape")if(j.preventDefault(),K){if(performance.now()-xt<300)return;Y()}else H()};window.addEventListener("keydown",Dt);const ut=t.mode==="solo",It=U.onLockChange(j=>{!j&&!K&&!ft&&ut&&H()}),Ut=()=>{document.hidden&&ut&&H()};document.addEventListener("visibilitychange",Ut);function dt(j){if(U.poll(j,(D,ot)=>L.applyDrag(D,ot)),U.consumePause()){H();return}U.cameraZoom&&(L.applyZoom(U.cameraZoom),U.cameraZoom=0);const yt=U.consumeJump();if(yt&&(P=!0),U.consumeFly()&&(x.flying=!x.flying,x.flying&&(x.velocity.y=Math.max(x.velocity.y,0))),x.setCameraLook(L.yaw,L.pitch),L.moveToWorld(U.state.moveX,U.state.moveZ,w),x.step(j,w,U.state.run,yt,U.state.jumpHeld,U.state.descend),F+=j,tt=Math.hypot(x.velocity.x,x.velocity.z)*3.6,tt>X&&(X=tt),$+=Math.hypot(x.position.x-k,x.position.z-G),k=x.position.x,G=x.position.z,f){for(const D of v.values())Ih(D.input.moveX,D.input.moveZ,D.input.camYaw,w),D.char.setCameraLook(D.input.camYaw,D.input.camPitch),D.char.step(j,w,D.input.run,D.input.jump,D.input.jumpHeld),D.input.jump=!1;Gt+=j,Gt>=1/ce.network.snapshotRate&&(Gt=0,J?.broadcast({t:"snap",tick:Date.now(),players:[{id:"host",name:t.playerName,...x.pose()},...[...v.entries()].map(([D,ot])=>({id:D,name:ot.char.name,...ot.char.pose()}))]}))}else if(g&&J){for(const D of v.values())D.char.updateRemote(j);se+=j,se>=1/ce.network.inputRate&&(se=0,J.sendInput({seq:vt++,moveX:U.state.moveX,moveZ:U.state.moveZ,camYaw:L.yaw,camPitch:L.pitch,run:U.state.run,jump:P,jumpHeld:U.state.jumpHeld}),P=!1)}}function bt(){const j=performance.now();if(ft||K&&ut){st=j,rt=0;return}let yt=(j-st)/1e3;st=j,yt>1&&(yt=1),rt+=yt;let D=0;for(;rt>=pt&&D<60;)rt-=pt,dt(pt),D++;D>=60&&(rt=0)}const Xt=setInterval(bt,6);function Ot(){if(ft)return;Lt=requestAnimationFrame(Ot);const j=Math.min(re.getDelta(),.05);if(bt(),K&&ut)return;const yt=[];for(const D of v.values())yt.push({x:D.char.position.x,z:D.char.position.z});l.update(x.position.x,x.position.z,yt),L.update(c,x.position,j,et),et=!1,c.getWorldDirection(y),E.setListener(c.position.x,c.position.y,c.position.z,y.x,y.y,y.z,c.up.x,c.up.y,c.up.z),V.length=0;for(const[D,ot]of v)V.push({x:ot.char.position.x,z:ot.char.position.z,color:Xo(D)});p.update(j,{x:x.position.x,z:x.position.z,yaw:x.yaw,camYaw:L.yaw,kmh:tt,peers:V}),o.render(a,c)}return Ot(),{dispose(){if(!ft){ft=!0,cancelAnimationFrame(Lt),clearInterval(Xt),window.removeEventListener("resize",Q),window.removeEventListener("keydown",Dt),document.removeEventListener("visibilitychange",Ut),It(),i.classList.remove("is-paused");for(const j of["gesturestart","gesturechange","gestureend"])window.removeEventListener(j,at);i.removeEventListener("contextmenu",nt),M?.dispose(),M=null,U.dispose(),z?.dispose(),p.dispose(),J?.destroy(),x.onFootstep=null,E.dispose(),x.dispose(a),v.forEach(j=>j.char.dispose(a)),a.traverse(j=>{j instanceof me&&(j.geometry.dispose(),j.material.dispose())}),o.dispose(),o.domElement.remove()}}}}function Wv(){return window.matchMedia?.("(pointer: coarse)").matches||"ontouchstart"in window}export{Xv as createGame};
