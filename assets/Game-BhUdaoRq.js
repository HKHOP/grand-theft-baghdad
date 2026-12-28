function bd(i,t){for(var e=0;e<t.length;e++){const n=t[e];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}const Ya="180",Qd=0,Sc=1,zd=2,ih=1,sh=2,In=3,ci=0,We=1,vn=2,ri=0,os=1,Pc=2,Mc=3,xc=4,wd=5,xi=100,Fd=101,Ld=102,Id=103,Bd=104,Vd=200,jd=201,Hd=202,Gd=203,Ko=204,$o=205,Jd=206,Zd=207,Wd=208,Yd=209,Xd=210,Kd=211,$d=212,qd=213,tu=214,qo=0,ta=1,ea=2,ls=3,na=4,ia=5,sa=6,ra=7,rh=0,eu=1,nu=2,oi=0,iu=1,su=2,ru=3,oh=4,ou=5,au=6,cu=7,ah=300,hs=301,ds=302,oa=303,aa=304,qr=306,ca=1e3,_i=1001,la=1002,ln=1003,lu=1004,rr=1005,Dn=1006,io=1007,vi=1008,Nn=1009,ch=1010,lh=1011,Hs=1012,Xa=1013,ki=1014,yn=1015,Ks=1016,Ka=1017,$a=1018,Gs=1020,hh=35902,dh=35899,uh=1021,fh=1022,gn=1023,Js=1026,Zs=1027,qa=1028,tc=1029,ph=1030,ec=1031,nc=1033,Cr=33776,br=33777,Qr=33778,zr=33779,ha=35840,da=35841,ua=35842,fa=35843,pa=36196,ma=37492,Ea=37496,Ta=37808,Ra=37809,ga=37810,Sa=37811,Pa=37812,Ma=37813,xa=37814,Ua=37815,_a=37816,va=37817,Da=37818,ya=37819,ka=37820,Na=37821,Oa=36492,Aa=36494,Ca=36495,ba=36283,Qa=36284,za=36285,wa=36286,hu=3200,du=3201,mh=0,uu=1,ni="",cn="srgb",us="srgb-linear",Zr="linear",pe="srgb",Fi=7680,Uc=519,fu=512,pu=513,mu=514,Eh=515,Eu=516,Tu=517,Ru=518,gu=519,_c=35044,vc="300 es",kn=2e3,Wr=2001;class ps{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Dc=1234567;const Ls=Math.PI/180,Ws=180/Math.PI;function ms(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[i&255]+Le[i>>8&255]+Le[i>>16&255]+Le[i>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function ae(i,t,e){return Math.max(t,Math.min(e,i))}function ic(i,t){return(i%t+t)%t}function Su(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pu(i,t,e){return i!==t?(e-i)/(t-i):0}function Is(i,t,e){return(1-e)*i+e*t}function Mu(i,t,e,n){return Is(i,t,1-Math.exp(-e*n))}function xu(i,t=1){return t-Math.abs(ic(i,t*2)-t)}function Uu(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _u(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function vu(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Du(i,t){return i+Math.random()*(t-i)}function yu(i){return i*(.5-Math.random())}function ku(i){i!==void 0&&(Dc=i);let t=Dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Nu(i){return i*Ls}function Ou(i){return i*Ws}function Au(i){return(i&i-1)===0&&i!==0}function Cu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function bu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Qu(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),u=o((t-n)/2),f=r((n-t)/2),E=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*u,a*l);break;case"YZY":i.set(c*u,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*u,a*h,a*l);break;case"XZX":i.set(a*h,c*E,c*f,a*l);break;case"YXY":i.set(c*f,a*h,c*E,a*l);break;case"ZYZ":i.set(c*E,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ss(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ii={DEG2RAD:Ls,RAD2DEG:Ws,generateUUID:ms,clamp:ae,euclideanModulo:ic,mapLinear:Su,inverseLerp:Pu,lerp:Is,damp:Mu,pingpong:xu,smoothstep:Uu,smootherstep:_u,randInt:vu,randFloat:Du,randFloatSpread:yu,seededRandom:ku,degToRad:Nu,radToDeg:Ou,isPowerOfTwo:Au,ceilPowerOfTwo:Cu,floorPowerOfTwo:bu,setQuaternionFromProperEuler:Qu,normalize:Je,denormalize:ss};class de{constructor(t=0,e=0){de.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ai{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],f=r[o+1],E=r[o+2],T=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=E,t[e+3]=T;return}if(d!==T||c!==u||l!==f||h!==E){let m=1-a;const p=c*u+l*f+h*E+d*T,R=p>=0?1:-1,U=1-p*p;if(U>Number.EPSILON){const y=Math.sqrt(U),_=Math.atan2(y,p*R);m=Math.sin(m*_)/y,a=Math.sin(a*_)/y}const g=a*R;if(c=c*m+u*g,l=l*m+f*g,h=h*m+E*g,d=d*m+T*g,m===1-a){const y=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=y,l*=y,h*=y,d*=y}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],f=r[o+2],E=r[o+3];return t[e]=a*E+h*d+c*f-l*u,t[e+1]=c*E+h*u+l*d-a*f,t[e+2]=l*E+h*f+a*u-c*d,t[e+3]=h*E-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),f=c(s/2),E=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*E,this._y=l*f*d-u*h*E,this._z=l*h*E+u*f*d,this._w=l*h*d-u*f*E;break;case"YXZ":this._x=u*h*d+l*f*E,this._y=l*f*d-u*h*E,this._z=l*h*E-u*f*d,this._w=l*h*d+u*f*E;break;case"ZXY":this._x=u*h*d-l*f*E,this._y=l*f*d+u*h*E,this._z=l*h*E+u*f*d,this._w=l*h*d-u*f*E;break;case"ZYX":this._x=u*h*d-l*f*E,this._y=l*f*d+u*h*E,this._z=l*h*E-u*f*d,this._w=l*h*d+u*f*E;break;case"YZX":this._x=u*h*d+l*f*E,this._y=l*f*d+u*h*E,this._z=l*h*E-u*f*d,this._w=l*h*d-u*f*E;break;case"XZY":this._x=u*h*d-l*f*E,this._y=l*f*d-u*h*E,this._z=l*h*E+u*f*d,this._w=l*h*d+u*f*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(yc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return so.copy(this).projectOnVector(t),this.sub(so)}reflect(t){return this.sub(so.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const so=new H,yc=new Ai;class ee{constructor(t,e,n,s,r,o,a,c,l){ee.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],f=n[5],E=n[8],T=s[0],m=s[3],p=s[6],R=s[1],U=s[4],g=s[7],y=s[2],_=s[5],v=s[8];return r[0]=o*T+a*R+c*y,r[3]=o*m+a*U+c*_,r[6]=o*p+a*g+c*v,r[1]=l*T+h*R+d*y,r[4]=l*m+h*U+d*_,r[7]=l*p+h*g+d*v,r[2]=u*T+f*R+E*y,r[5]=u*m+f*U+E*_,r[8]=u*p+f*g+E*v,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,E=e*d+n*u+s*f;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const T=1/E;return t[0]=d*T,t[1]=(s*l-h*n)*T,t[2]=(a*n-s*o)*T,t[3]=u*T,t[4]=(h*e-s*c)*T,t[5]=(s*r-a*e)*T,t[6]=f*T,t[7]=(n*c-l*e)*T,t[8]=(o*e-n*r)*T,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ro.makeScale(t,e)),this}rotate(t){return this.premultiply(ro.makeRotation(-t)),this}translate(t,e){return this.premultiply(ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ro=new ee;function Th(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zu(){const i=Yr("canvas");return i.style.display="block",i}const kc={};function Ys(i){i in kc||(kc[i]=!0,console.warn(i))}function wu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const Nc=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Oc=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fu(){const i={enabled:!0,workingColorSpace:us,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===pe&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===pe&&(s.r=as(s.r),s.g=as(s.g),s.b=as(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ni?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[us]:{primaries:t,whitePoint:n,transfer:Zr,toXYZ:Nc,fromXYZ:Oc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:t,whitePoint:n,transfer:pe,toXYZ:Nc,fromXYZ:Oc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}}),i}const ue=Fu();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function as(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Li;class Lu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Li===void 0&&(Li=Yr("canvas")),Li.width=t.width,Li.height=t.height;const s=Li.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Yr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=jn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Iu=0;class sc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=ms(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(oo(s[o].image)):r.push(oo(s[o]))}else r=oo(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function oo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bu=0;const ao=new H;class Ye extends ps{constructor(t=Ye.DEFAULT_IMAGE,e=Ye.DEFAULT_MAPPING,n=_i,s=_i,r=Dn,o=vi,a=gn,c=Nn,l=Ye.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bu++}),this.uuid=ms(),this.name="",this.source=new sc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ao).x}get height(){return this.source.getSize(ao).y}get depth(){return this.source.getSize(ao).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ca:t.x=t.x-Math.floor(t.x);break;case _i:t.x=t.x<0?0:1;break;case la:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ca:t.y=t.y-Math.floor(t.y);break;case _i:t.y=t.y<0?0:1;break;case la:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ye.DEFAULT_IMAGE=null;Ye.DEFAULT_MAPPING=ah;Ye.DEFAULT_ANISOTROPY=1;class xe{constructor(t=0,e=0,n=0,s=1){xe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],E=c[9],T=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-T)<.01&&Math.abs(E-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+T)<.1&&Math.abs(E+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const U=(l+1)/2,g=(f+1)/2,y=(p+1)/2,_=(h+u)/4,v=(d+T)/4,C=(E+m)/4;return U>g&&U>y?U<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(U),s=_/n,r=v/n):g>y?g<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(g),n=_/s,r=C/s):y<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(y),n=v/r,s=C/r),this.set(n,s,r,e),this}let R=Math.sqrt((m-E)*(m-E)+(d-T)*(d-T)+(u-h)*(u-h));return Math.abs(R)<.001&&(R=1),this.x=(m-E)/R,this.y=(d-T)/R,this.z=(u-h)/R,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Vu extends ps{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new Ye(s);this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Dn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new sc(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ni extends Vu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Rh extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ju extends Ye{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ci{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pn):pn.fromBufferAttribute(r,o),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),ar.subVectors(this.max,_s),Ii.subVectors(t.a,_s),Bi.subVectors(t.b,_s),Vi.subVectors(t.c,_s),Jn.subVectors(Bi,Ii),Zn.subVectors(Vi,Bi),hi.subVectors(Ii,Vi);let e=[0,-Jn.z,Jn.y,0,-Zn.z,Zn.y,0,-hi.z,hi.y,Jn.z,0,-Jn.x,Zn.z,0,-Zn.x,hi.z,0,-hi.x,-Jn.y,Jn.x,0,-Zn.y,Zn.x,0,-hi.y,hi.x,0];return!co(e,Ii,Bi,Vi,ar)||(e=[1,0,0,0,1,0,0,0,1],!co(e,Ii,Bi,Vi,ar))?!1:(cr.crossVectors(Jn,Zn),e=[cr.x,cr.y,cr.z],co(e,Ii,Bi,Vi,ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(bn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const bn=[new H,new H,new H,new H,new H,new H,new H,new H],pn=new H,or=new Ci,Ii=new H,Bi=new H,Vi=new H,Jn=new H,Zn=new H,hi=new H,_s=new H,ar=new H,cr=new H,di=new H;function co(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){di.fromArray(i,r);const a=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),c=t.dot(di),l=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Hu=new Ci,vs=new H,lo=new H;class $s{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Hu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(lo)),this.expandByPoint(vs.copy(t.center).sub(lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const Qn=new H,ho=new H,lr=new H,Wn=new H,uo=new H,hr=new H,fo=new H;class Gu{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qn.copy(this.origin).addScaledVector(this.direction,e),Qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ho.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(ho);const r=t.distanceTo(e)*.5,o=-this.direction.dot(lr),a=Wn.dot(this.direction),c=-Wn.dot(lr),l=Wn.lengthSq(),h=Math.abs(1-o*o);let d,u,f,E;if(h>0)if(d=o*c-a,u=o*a-c,E=r*h,d>=0)if(u>=-E)if(u<=E){const T=1/h;d*=T,u*=T,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-E?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=E?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ho).addScaledVector(lr,u),f}intersectSphere(t,e){Qn.subVectors(t.center,this.origin);const n=Qn.dot(this.direction),s=Qn.dot(Qn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Qn)!==null}intersectTriangle(t,e,n,s,r){uo.subVectors(e,t),hr.subVectors(n,t),fo.crossVectors(uo,hr);let o=this.direction.dot(fo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Wn.subVectors(this.origin,t);const c=a*this.direction.dot(hr.crossVectors(Wn,hr));if(c<0)return null;const l=a*this.direction.dot(uo.cross(Wn));if(l<0||c+l>o)return null;const h=-a*Wn.dot(fo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Re{constructor(t,e,n,s,r,o,a,c,l,h,d,u,f,E,T,m){Re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,f,E,T,m)}set(t,e,n,s,r,o,a,c,l,h,d,u,f,E,T,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=E,p[11]=T,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),o=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,E=a*h,T=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+E*l,e[5]=u-T*l,e[9]=-a*c,e[2]=T-u*l,e[6]=E+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,E=l*h,T=l*d;e[0]=u+T*a,e[4]=E*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-E,e[6]=T+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,E=l*h,T=l*d;e[0]=u-T*a,e[4]=-o*d,e[8]=E+f*a,e[1]=f+E*a,e[5]=o*h,e[9]=T-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,E=a*h,T=a*d;e[0]=c*h,e[4]=E*l-f,e[8]=u*l+T,e[1]=c*d,e[5]=T*l+u,e[9]=f*l-E,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,E=a*c,T=a*l;e[0]=c*h,e[4]=T-u*d,e[8]=E*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+E,e[10]=u-T*d}else if(t.order==="XZY"){const u=o*c,f=o*l,E=a*c,T=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+T,e[5]=o*h,e[9]=f*d-E,e[2]=E*d-f,e[6]=a*h,e[10]=T*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ju,t,Zu)}lookAt(t,e,n){const s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),Yn.crossVectors(n,on),Yn.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),Yn.crossVectors(n,on)),Yn.normalize(),dr.crossVectors(on,Yn),s[0]=Yn.x,s[4]=dr.x,s[8]=on.x,s[1]=Yn.y,s[5]=dr.y,s[9]=on.y,s[2]=Yn.z,s[6]=dr.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],f=n[13],E=n[2],T=n[6],m=n[10],p=n[14],R=n[3],U=n[7],g=n[11],y=n[15],_=s[0],v=s[4],C=s[8],P=s[12],M=s[1],O=s[5],b=s[9],L=s[13],w=s[2],J=s[6],G=s[10],tt=s[14],z=s[3],V=s[7],et=s[11],K=s[15];return r[0]=o*_+a*M+c*w+l*z,r[4]=o*v+a*O+c*J+l*V,r[8]=o*C+a*b+c*G+l*et,r[12]=o*P+a*L+c*tt+l*K,r[1]=h*_+d*M+u*w+f*z,r[5]=h*v+d*O+u*J+f*V,r[9]=h*C+d*b+u*G+f*et,r[13]=h*P+d*L+u*tt+f*K,r[2]=E*_+T*M+m*w+p*z,r[6]=E*v+T*O+m*J+p*V,r[10]=E*C+T*b+m*G+p*et,r[14]=E*P+T*L+m*tt+p*K,r[3]=R*_+U*M+g*w+y*z,r[7]=R*v+U*O+g*J+y*V,r[11]=R*C+U*b+g*G+y*et,r[15]=R*P+U*L+g*tt+y*K,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],E=t[3],T=t[7],m=t[11],p=t[15];return E*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*f-n*c*f)+T*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+m*(+e*l*d-e*a*f-r*o*d+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*d+e*a*u+s*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],E=t[12],T=t[13],m=t[14],p=t[15],R=d*m*l-T*u*l+T*c*f-a*m*f-d*c*p+a*u*p,U=E*u*l-h*m*l-E*c*f+o*m*f+h*c*p-o*u*p,g=h*T*l-E*d*l+E*a*f-o*T*f-h*a*p+o*d*p,y=E*d*c-h*T*c-E*a*u+o*T*u+h*a*m-o*d*m,_=e*R+n*U+s*g+r*y;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const v=1/_;return t[0]=R*v,t[1]=(T*u*r-d*m*r-T*s*f+n*m*f+d*s*p-n*u*p)*v,t[2]=(a*m*r-T*c*r+T*s*l-n*m*l-a*s*p+n*c*p)*v,t[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*f-n*c*f)*v,t[4]=U*v,t[5]=(h*m*r-E*u*r+E*s*f-e*m*f-h*s*p+e*u*p)*v,t[6]=(E*c*r-o*m*r-E*s*l+e*m*l+o*s*p-e*c*p)*v,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*f+e*c*f)*v,t[8]=g*v,t[9]=(E*d*r-h*T*r-E*n*f+e*T*f+h*n*p-e*d*p)*v,t[10]=(o*T*r-E*a*r+E*n*l-e*T*l-o*n*p+e*a*p)*v,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*f-e*a*f)*v,t[12]=y*v,t[13]=(h*T*s-E*d*s+E*n*u-e*T*u-h*n*m+e*d*m)*v,t[14]=(E*a*s-o*T*s-E*n*c+e*T*c+o*n*m-e*a*m)*v,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*u+e*a*u)*v,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,E=r*d,T=o*h,m=o*d,p=a*d,R=c*l,U=c*h,g=c*d,y=n.x,_=n.y,v=n.z;return s[0]=(1-(T+p))*y,s[1]=(f+g)*y,s[2]=(E-U)*y,s[3]=0,s[4]=(f-g)*_,s[5]=(1-(u+p))*_,s[6]=(m+R)*_,s[7]=0,s[8]=(E+U)*v,s[9]=(m-R)*v,s[10]=(1-(u+T))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ji.set(s[0],s[1],s[2]).length();const o=ji.set(s[4],s[5],s[6]).length(),a=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);const l=1/r,h=1/o,d=1/a;return mn.elements[0]*=l,mn.elements[1]*=l,mn.elements[2]*=l,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,e.setFromRotationMatrix(mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=kn,c=!1){const l=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let E,T;if(c)E=r/(o-r),T=o*r/(o-r);else if(a===kn)E=-(o+r)/(o-r),T=-2*o*r/(o-r);else if(a===Wr)E=-o/(o-r),T=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=E,l[14]=T,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=kn,c=!1){const l=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s);let E,T;if(c)E=1/(o-r),T=o/(o-r);else if(a===kn)E=-2/(o-r),T=-(o+r)/(o-r);else if(a===Wr)E=-1/(o-r),T=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=E,l[14]=T,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ji=new H,mn=new Re,Ju=new H(0,0,0),Zu=new H(1,1,1),Yn=new H,dr=new H,on=new H,Ac=new Re,Cc=new Ai;class On{constructor(t=0,e=0,n=0,s=On.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cc.setFromEuler(this),this.setFromQuaternion(Cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}On.DEFAULT_ORDER="XYZ";class gh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Wu=0;const bc=new H,Hi=new Ai,zn=new Re,ur=new H,Ds=new H,Yu=new H,Xu=new Ai,Qc=new H(1,0,0),zc=new H(0,1,0),wc=new H(0,0,1),Fc={type:"added"},Ku={type:"removed"},Gi={type:"childadded",child:null},po={type:"childremoved",child:null};class we extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new H,e=new On,n=new Ai,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ee}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(Qc,t)}rotateY(t){return this.rotateOnAxis(zc,t)}rotateZ(t){return this.rotateOnAxis(wc,t)}translateOnAxis(t,e){return bc.copy(t).applyQuaternion(this.quaternion),this.position.add(bc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qc,t)}translateY(t){return this.translateOnAxis(zc,t)}translateZ(t){return this.translateOnAxis(wc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ur.copy(t):ur.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Ds,ur,this.up):zn.lookAt(ur,Ds,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(zn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ku),po.child=t,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),Gi.child=t,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,Yu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Xu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),E=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),E.length>0&&(n.nodes=E)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}we.DEFAULT_UP=new H(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new H,wn=new H,mo=new H,Fn=new H,Ji=new H,Zi=new H,Lc=new H,Eo=new H,To=new H,Ro=new H,go=new xe,So=new xe,Po=new xe;class Rn{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),En.subVectors(t,e),s.cross(En);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){En.subVectors(s,e),wn.subVectors(n,e),mo.subVectors(t,e);const o=En.dot(En),a=En.dot(wn),c=En.dot(mo),l=wn.dot(wn),h=wn.dot(mo),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,E=(o*h-a*c)*u;return r.set(1-f-E,E,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Fn.x),c.addScaledVector(o,Fn.y),c.addScaledVector(a,Fn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return go.setScalar(0),So.setScalar(0),Po.setScalar(0),go.fromBufferAttribute(t,e),So.fromBufferAttribute(t,n),Po.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(go,r.x),o.addScaledVector(So,r.y),o.addScaledVector(Po,r.z),o}static isFrontFacing(t,e,n,s){return En.subVectors(n,e),wn.subVectors(t,e),En.cross(wn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return En.subVectors(this.c,this.b),wn.subVectors(this.a,this.b),En.cross(wn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Rn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Ji.subVectors(s,n),Zi.subVectors(r,n),Eo.subVectors(t,n);const c=Ji.dot(Eo),l=Zi.dot(Eo);if(c<=0&&l<=0)return e.copy(n);To.subVectors(t,s);const h=Ji.dot(To),d=Zi.dot(To);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ji,o);Ro.subVectors(t,r);const f=Ji.dot(Ro),E=Zi.dot(Ro);if(E>=0&&f<=E)return e.copy(r);const T=f*l-c*E;if(T<=0&&l>=0&&E<=0)return a=l/(l-E),e.copy(n).addScaledVector(Zi,a);const m=h*E-f*d;if(m<=0&&d-h>=0&&f-E>=0)return Lc.subVectors(r,s),a=(d-h)/(d-h+(f-E)),e.copy(s).addScaledVector(Lc,a);const p=1/(m+T+u);return o=T*p,a=u*p,e.copy(n).addScaledVector(Ji,o).addScaledVector(Zi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Sh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},fr={h:0,s:0,l:0};function Mo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=ic(t,1),e=ae(e,0,1),n=ae(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mo(o,r,t+1/3),this.g=Mo(o,r,t),this.b=Mo(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=cn){const n=Sh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=as(t.r),this.g=as(t.g),this.b=as(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=cn){return ue.workingToColorSpace(Ie.copy(this),t),Math.round(ae(Ie.r*255,0,255))*65536+Math.round(ae(Ie.g*255,0,255))*256+Math.round(ae(Ie.b*255,0,255))}getHexString(t=cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Ie.copy(this),e);const n=Ie.r,s=Ie.g,r=Ie.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=cn){ue.workingToColorSpace(Ie.copy(this),t);const e=Ie.r,n=Ie.g,s=Ie.b;return t!==cn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(fr);const n=Is(Xn.h,fr.h,e),s=Is(Xn.s,fr.s,e),r=Is(Xn.l,fr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ie=new Xt;Xt.NAMES=Sh;let $u=0;class qs extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=os,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ko,this.blendDst=$o,this.blendEquation=xi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ko&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==xi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class rc extends qs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ve=new H,pr=new de;let qu=0;class sn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_c,this.updateRanges=[],this.gpuType=yn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix3(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyMatrix4(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.applyNormalMatrix(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ve.fromBufferAttribute(this,e),ve.transformDirection(t),this.setXYZ(e,ve.x,ve.y,ve.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),n=Je(n,this.array),s=Je(s,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_c&&(t.usage=this.usage),t}}class Ph extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Mh extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class He extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let tf=0;const hn=new Re,xo=new we,Wi=new H,an=new Ci,ys=new Ci,Ce=new H;class Sn extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Th(t)?Mh:Ph)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return hn.makeRotationFromQuaternion(t),this.applyMatrix4(hn),this}rotateX(t){return hn.makeRotationX(t),this.applyMatrix4(hn),this}rotateY(t){return hn.makeRotationY(t),this.applyMatrix4(hn),this}rotateZ(t){return hn.makeRotationZ(t),this.applyMatrix4(hn),this}translate(t,e,n){return hn.makeTranslation(t,e,n),this.applyMatrix4(hn),this}scale(t,e,n){return hn.makeScale(t,e,n),this.applyMatrix4(hn),this}lookAt(t){return xo.lookAt(t),xo.updateMatrix(),this.applyMatrix4(xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new He(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ci);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];ys.setFromBufferAttribute(a),this.morphTargetsRelative?(Ce.addVectors(an.min,ys.min),an.expandByPoint(Ce),Ce.addVectors(an.max,ys.max),an.expandByPoint(Ce)):(an.expandByPoint(ys.min),an.expandByPoint(ys.max))}an.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ce.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ce));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ce.fromBufferAttribute(a,l),c&&(Wi.fromBufferAttribute(t,l),Ce.add(Wi)),s=Math.max(s,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new H,c[C]=new H;const l=new H,h=new H,d=new H,u=new de,f=new de,E=new de,T=new H,m=new H;function p(C,P,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,M),u.fromBufferAttribute(r,C),f.fromBufferAttribute(r,P),E.fromBufferAttribute(r,M),h.sub(l),d.sub(l),f.sub(u),E.sub(u);const O=1/(f.x*E.y-E.x*f.y);isFinite(O)&&(T.copy(h).multiplyScalar(E.y).addScaledVector(d,-f.y).multiplyScalar(O),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-E.x).multiplyScalar(O),a[C].add(T),a[P].add(T),a[M].add(T),c[C].add(m),c[P].add(m),c[M].add(m))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let C=0,P=R.length;C<P;++C){const M=R[C],O=M.start,b=M.count;for(let L=O,w=O+b;L<w;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const U=new H,g=new H,y=new H,_=new H;function v(C){y.fromBufferAttribute(s,C),_.copy(y);const P=a[C];U.copy(P),U.sub(y.multiplyScalar(y.dot(P))).normalize(),g.crossVectors(_,P);const O=g.dot(c[C])<0?-1:1;o.setXYZW(C,U.x,U.y,U.z,O)}for(let C=0,P=R.length;C<P;++C){const M=R[C],O=M.start,b=M.count;for(let L=O,w=O+b;L<w;L+=3)v(t.getX(L+0)),v(t.getX(L+1)),v(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,d=new H;if(t)for(let u=0,f=t.count;u<f;u+=3){const E=t.getX(u+0),T=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,E),r.fromBufferAttribute(e,T),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,E),c.fromBufferAttribute(n,T),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(E,a.x,a.y,a.z),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,E=0;for(let T=0,m=c.length;T<m;T++){a.isInterleavedBufferAttribute?f=c[T]*a.data.stride+a.offset:f=c[T]*h;for(let p=0;p<h;p++)u[E++]=l[f++]}return new sn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Sn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ic=new Re,ui=new Gu,mr=new $s,Bc=new H,Er=new H,Tr=new H,Rr=new H,Uo=new H,gr=new H,Vc=new H,Sr=new H;class me extends we{constructor(t=new Sn,e=new rc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){gr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(Uo.fromBufferAttribute(d,t),o?gr.addScaledVector(Uo,h):gr.addScaledVector(Uo.sub(e),h))}e.add(gr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(mr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(mr,Bc)===null||ui.origin.distanceToSquared(Bc)>(t.far-t.near)**2))&&(Ic.copy(r).invert(),ui.copy(t.ray).applyMatrix4(Ic),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let E=0,T=u.length;E<T;E++){const m=u[E],p=o[m.materialIndex],R=Math.max(m.start,f.start),U=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let g=R,y=U;g<y;g+=3){const _=a.getX(g),v=a.getX(g+1),C=a.getX(g+2);s=Pr(this,p,t,n,l,h,d,_,v,C),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const E=Math.max(0,f.start),T=Math.min(a.count,f.start+f.count);for(let m=E,p=T;m<p;m+=3){const R=a.getX(m),U=a.getX(m+1),g=a.getX(m+2);s=Pr(this,o,t,n,l,h,d,R,U,g),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let E=0,T=u.length;E<T;E++){const m=u[E],p=o[m.materialIndex],R=Math.max(m.start,f.start),U=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let g=R,y=U;g<y;g+=3){const _=g,v=g+1,C=g+2;s=Pr(this,p,t,n,l,h,d,_,v,C),s&&(s.faceIndex=Math.floor(g/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const E=Math.max(0,f.start),T=Math.min(c.count,f.start+f.count);for(let m=E,p=T;m<p;m+=3){const R=m,U=m+1,g=m+2;s=Pr(this,o,t,n,l,h,d,R,U,g),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function ef(i,t,e,n,s,r,o,a){let c;if(t.side===We?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ci,a),c===null)return null;Sr.copy(a),Sr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Sr);return l<e.near||l>e.far?null:{distance:l,point:Sr.clone(),object:i}}function Pr(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Er),i.getVertexPosition(c,Tr),i.getVertexPosition(l,Rr);const h=ef(i,t,e,n,Er,Tr,Rr,Vc);if(h){const d=new H;Rn.getBarycoord(Vc,Er,Tr,Rr,d),s&&(h.uv=Rn.getInterpolatedAttribute(s,a,c,l,d,new de)),r&&(h.uv1=Rn.getInterpolatedAttribute(r,a,c,l,d,new de)),o&&(h.normal=Rn.getInterpolatedAttribute(o,a,c,l,d,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new H,materialIndex:0};Rn.getNormal(Er,Tr,Rr,u.normal),h.face=u,h.barycoord=d}return h}class Es extends Sn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;E("z","y","x",-1,-1,n,e,t,o,r,0),E("z","y","x",1,-1,n,e,-t,o,r,1),E("x","z","y",1,1,t,n,e,s,o,2),E("x","z","y",1,-1,t,n,-e,s,o,3),E("x","y","z",1,-1,t,e,n,s,r,4),E("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new He(l,3)),this.setAttribute("normal",new He(h,3)),this.setAttribute("uv",new He(d,2));function E(T,m,p,R,U,g,y,_,v,C,P){const M=g/v,O=y/C,b=g/2,L=y/2,w=_/2,J=v+1,G=C+1;let tt=0,z=0;const V=new H;for(let et=0;et<G;et++){const K=et*O-L;for(let Rt=0;Rt<J;Rt++){const _t=Rt*M-b;V[T]=_t*R,V[m]=K*U,V[p]=w,l.push(V.x,V.y,V.z),V[T]=0,V[m]=0,V[p]=_>0?1:-1,h.push(V.x,V.y,V.z),d.push(Rt/v),d.push(1-et/C),tt+=1}}for(let et=0;et<C;et++)for(let K=0;K<v;K++){const Rt=u+K+J*et,_t=u+K+J*(et+1),mt=u+(K+1)+J*(et+1),ht=u+(K+1)+J*et;c.push(Rt,_t,ht),c.push(_t,mt,ht),z+=6}a.addGroup(f,z,P),f+=z,u+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Es(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){const t={};for(let e=0;e<i.length;e++){const n=fs(i[e]);for(const s in n)t[s]=n[s]}return t}function nf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}const sf={clone:fs,merge:Ze};var rf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends qs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rf,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Uh extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Kn=new H,jc=new de,Hc=new de;class dn extends Uh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Kn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z),Kn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Kn.x,Kn.y).multiplyScalar(-t/Kn.z)}getViewSize(t,e){return this.getViewBounds(t,jc,Hc),e.subVectors(Hc,jc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ls*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Yi=-90,Xi=1;class af extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(Yi,Xi,t,e);s.layers=this.layers,this.add(s);const r=new dn(Yi,Xi,t,e);r.layers=this.layers,this.add(r);const o=new dn(Yi,Xi,t,e);o.layers=this.layers,this.add(o);const a=new dn(Yi,Xi,t,e);a.layers=this.layers,this.add(a);const c=new dn(Yi,Xi,t,e);c.layers=this.layers,this.add(c);const l=new dn(Yi,Xi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const T=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=T,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=E,n.texture.needsPMREMUpdate=!0}}class _h extends Ye{constructor(t=[],e=hs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class cf extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new _h(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Es(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:ri});r.uniforms.tEquirect.value=e;const o=new me(s,r),a=e.minFilter;return e.minFilter===vi&&(e.minFilter=Dn),new af(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class ye extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lf={type:"move"};class _o{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ye,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ye,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ye,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const T of t.hand.values()){const m=e.getJointPose(T,n),p=this._getHandJoint(l,T);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,E=.005;l.inputState.pinching&&u>f+E?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-E&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lf)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ye;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Bs{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=n}clone(){return new Bs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hf extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class df extends Ye{constructor(t=null,e=1,n=1,s,r,o,a,c,l=ln,h=ln,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gc extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ki=new Re,Jc=new Re,Mr=[],Zc=new Ci,uf=new Re,ks=new me,Ns=new $s;class ff extends me{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,uf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),Zc.copy(t.boundingBox).applyMatrix4(Ki),this.boundingBox.union(Zc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),Ns.copy(t.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),t.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),Jc.multiplyMatrices(n,Ki),ks.matrixWorld=Jc,ks.raycast(t,Mr);for(let o=0,a=Mr.length;o<a;o++){const c=Mr[o];c.instanceId=r,c.object=this,e.push(c)}Mr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new df(new Float32Array(s*this.count),s,this.count,qa,yn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const vo=new H,pf=new H,mf=new ee;class Pi{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=vo.subVectors(n,e).cross(pf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||mf.getNormalMatrix(t),s=this.coplanarPoint(vo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new $s,Ef=new de(.5,.5),xr=new H;class oc{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,o=new Pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=kn,n=!1){const s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],E=r[8],T=r[9],m=r[10],p=r[11],R=r[12],U=r[13],g=r[14],y=r[15];if(s[0].setComponents(l-o,f-h,p-E,y-R).normalize(),s[1].setComponents(l+o,f+h,p+E,y+R).normalize(),s[2].setComponents(l+a,f+d,p+T,y+U).normalize(),s[3].setComponents(l-a,f-d,p-T,y-U).normalize(),n)s[4].setComponents(c,u,m,g).normalize(),s[5].setComponents(l-c,f-u,p-m,y-g).normalize();else if(s[4].setComponents(l-c,f-u,p-m,y-g).normalize(),e===kn)s[5].setComponents(l+c,f+u,p+m,y+g).normalize();else if(e===Wr)s[5].setComponents(c,u,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){fi.center.set(0,0,0);const e=Ef.distanceTo(t.center);return fi.radius=.7071067811865476+e,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(xr.x=s.normal.x>0?t.max.x:t.min.x,xr.y=s.normal.y>0?t.max.y:t.min.y,xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vh extends Ye{constructor(t,e,n=ki,s,r,o,a=ln,c=ln,l,h=Js,d=1){if(h!==Js&&h!==Zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:t,height:e,depth:d};super(u,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sc(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Dh extends Ye{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Di extends Sn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let E=0;const T=[],m=n/2;let p=0;R(),o===!1&&(t>0&&U(!0),e>0&&U(!1)),this.setIndex(h),this.setAttribute("position",new He(d,3)),this.setAttribute("normal",new He(u,3)),this.setAttribute("uv",new He(f,2));function R(){const g=new H,y=new H;let _=0;const v=(e-t)/n;for(let C=0;C<=r;C++){const P=[],M=C/r,O=M*(e-t)+t;for(let b=0;b<=s;b++){const L=b/s,w=L*c+a,J=Math.sin(w),G=Math.cos(w);y.x=O*J,y.y=-M*n+m,y.z=O*G,d.push(y.x,y.y,y.z),g.set(J,v,G).normalize(),u.push(g.x,g.y,g.z),f.push(L,1-M),P.push(E++)}T.push(P)}for(let C=0;C<s;C++)for(let P=0;P<r;P++){const M=T[P][C],O=T[P+1][C],b=T[P+1][C+1],L=T[P][C+1];(t>0||P!==0)&&(h.push(M,O,L),_+=3),(e>0||P!==r-1)&&(h.push(O,b,L),_+=3)}l.addGroup(p,_,0),p+=_}function U(g){const y=E,_=new de,v=new H;let C=0;const P=g===!0?t:e,M=g===!0?1:-1;for(let b=1;b<=s;b++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),E++;const O=E;for(let b=0;b<=s;b++){const w=b/s*c+a,J=Math.cos(w),G=Math.sin(w);v.x=P*G,v.y=m*M,v.z=P*J,d.push(v.x,v.y,v.z),u.push(0,M,0),_.x=J*.5+.5,_.y=G*.5*M+.5,f.push(_.x,_.y),E++}for(let b=0;b<s;b++){const L=y+b,w=O+b;g===!0?h.push(w,w+1,L):h.push(w+1,w,L),C+=3}l.addGroup(p,C,g===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tr extends Sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],E=[],T=[],m=[];for(let p=0;p<h;p++){const R=p*u-o;for(let U=0;U<l;U++){const g=U*d-r;E.push(g,-R,0),T.push(0,0,1),m.push(U/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let R=0;R<a;R++){const U=R+l*p,g=R+l*(p+1),y=R+1+l*(p+1),_=R+1+l*p;f.push(U,g,_),f.push(g,y,_)}this.setIndex(f),this.setAttribute("position",new He(E,3)),this.setAttribute("normal",new He(T,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tr(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ts extends Sn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new H,u=new H,f=[],E=[],T=[],m=[];for(let p=0;p<=n;p++){const R=[],U=p/n;let g=0;p===0&&o===0?g=.5/e:p===n&&c===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){const _=y/e;d.x=-t*Math.cos(s+_*r)*Math.sin(o+U*a),d.y=t*Math.cos(o+U*a),d.z=t*Math.sin(s+_*r)*Math.sin(o+U*a),E.push(d.x,d.y,d.z),u.copy(d).normalize(),T.push(u.x,u.y,u.z),m.push(_+g,1-U),R.push(l++)}h.push(R)}for(let p=0;p<n;p++)for(let R=0;R<e;R++){const U=h[p][R+1],g=h[p][R],y=h[p+1][R],_=h[p+1][R+1];(p!==0||o>0)&&f.push(U,g,_),(p!==n-1||c<Math.PI)&&f.push(g,y,_)}this.setIndex(f),this.setAttribute("position",new He(E,3)),this.setAttribute("normal",new He(T,3)),this.setAttribute("uv",new He(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ts(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ac extends qs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mh,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Tf extends qs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Rf extends qs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class yh extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class gf extends yh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Do=new Re,Wc=new H,Yc=new H;class Sf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new de(512,512),this.mapType=Nn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new oc,this._frameExtents=new de(1,1),this._viewportCount=1,this._viewports=[new xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wc),Yc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yc),e.updateMatrixWorld(),Do.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Do)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class kh extends Uh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Pf extends Sf{constructor(){super(new kh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Nh extends yh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new Pf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Mf extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class xf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Xc(i,t,e,n){const s=Uf(n);switch(e){case uh:return i*t;case qa:return i*t/s.components*s.byteLength;case tc:return i*t/s.components*s.byteLength;case ph:return i*t*2/s.components*s.byteLength;case ec:return i*t*2/s.components*s.byteLength;case fh:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case nc:return i*t*4/s.components*s.byteLength;case Cr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qr:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case da:case fa:return Math.max(i,16)*Math.max(t,8)/4;case ha:case ua:return Math.max(i,8)*Math.max(t,8)/2;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ga:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ma:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case _a:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case va:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ya:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ka:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oa:case Aa:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ba:case Qa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case za:case wa:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uf(i){switch(i){case Nn:case ch:return{byteLength:1,components:1};case Hs:case lh:case Ks:return{byteLength:2,components:1};case Ka:case $a:return{byteLength:2,components:4};case ki:case Xa:case yn:return{byteLength:4,components:1};case hh:case dh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ya}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ya);function Oh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _f(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((f,E)=>f.start-E.start);let u=0;for(let f=1;f<d.length;f++){const E=d[u],T=d[f];T.start<=E.start+E.count+1?E.count=Math.max(E.count,T.start+T.count-E.start):(++u,d[u]=T)}d.length=u+1;for(let f=0,E=d.length;f<E;f++){const T=d[f];i.bufferSubData(l,T.start*h.BYTES_PER_ELEMENT,h,T.start,T.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Df=`#ifdef USE_ALPHAHASH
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
#endif`,yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Af=`#ifdef USE_AOMAP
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
#endif`,Cf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,zf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lf=`#ifdef USE_IRIDESCENCE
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
#endif`,If=`#ifdef USE_BUMPMAP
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
#endif`,Bf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Wf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yf=`#define PI 3.141592653589793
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
} // validated`,Xf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,np="gl_FragColor = linearToOutputTexel( gl_FragColor );",ip=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sp=`#ifdef USE_ENVMAP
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
#endif`,rp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,op=`#ifdef USE_ENVMAP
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
#endif`,ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fp=`#ifdef USE_GRADIENTMAP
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
}`,pp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#endif`,Rp=`#ifdef USE_ENVMAP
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
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xp=`PhysicalMaterial material;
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
#endif`,Up=`struct PhysicalMaterial {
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
}`,_p=`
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
#endif`,vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ap=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Lp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Vp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wp=`#ifdef USE_NORMALMAP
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
#endif`,Yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,o0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,a0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h0=`float getShadowMask() {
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
}`,d0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u0=`#ifdef USE_SKINNING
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
#endif`,f0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p0=`#ifdef USE_SKINNING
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
#endif`,m0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,g0=`#ifdef USE_TRANSMISSION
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
#endif`,S0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,v0=`uniform sampler2D t2D;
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
}`,D0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,C0=`#define DISTANCE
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
}`,b0=`#define DISTANCE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,F0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,B0=`#define LAMBERT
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
}`,V0=`#define LAMBERT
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
}`,j0=`#define MATCAP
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
}`,H0=`#define MATCAP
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
}`,G0=`#define NORMAL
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
}`,J0=`#define NORMAL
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
}`,Z0=`#define PHONG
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
}`,W0=`#define PHONG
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
}`,Y0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
}`,K0=`#define TOON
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
}`,$0=`#define TOON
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
}`,q0=`uniform float size;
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#include <common>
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
}`,nm=`uniform vec3 color;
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
}`,im=`uniform float rotation;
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
}`,sm=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:vf,alphahash_pars_fragment:Df,alphamap_fragment:yf,alphamap_pars_fragment:kf,alphatest_fragment:Nf,alphatest_pars_fragment:Of,aomap_fragment:Af,aomap_pars_fragment:Cf,batching_pars_vertex:bf,batching_vertex:Qf,begin_vertex:zf,beginnormal_vertex:wf,bsdfs:Ff,iridescence_fragment:Lf,bumpmap_pars_fragment:If,clipping_planes_fragment:Bf,clipping_planes_pars_fragment:Vf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Hf,color_fragment:Gf,color_pars_fragment:Jf,color_pars_vertex:Zf,color_vertex:Wf,common:Yf,cube_uv_reflection_fragment:Xf,defaultnormal_vertex:Kf,displacementmap_pars_vertex:$f,displacementmap_vertex:qf,emissivemap_fragment:tp,emissivemap_pars_fragment:ep,colorspace_fragment:np,colorspace_pars_fragment:ip,envmap_fragment:sp,envmap_common_pars_fragment:rp,envmap_pars_fragment:op,envmap_pars_vertex:ap,envmap_physical_pars_fragment:Rp,envmap_vertex:cp,fog_vertex:lp,fog_pars_vertex:hp,fog_fragment:dp,fog_pars_fragment:up,gradientmap_pars_fragment:fp,lightmap_pars_fragment:pp,lights_lambert_fragment:mp,lights_lambert_pars_fragment:Ep,lights_pars_begin:Tp,lights_toon_fragment:gp,lights_toon_pars_fragment:Sp,lights_phong_fragment:Pp,lights_phong_pars_fragment:Mp,lights_physical_fragment:xp,lights_physical_pars_fragment:Up,lights_fragment_begin:_p,lights_fragment_maps:vp,lights_fragment_end:Dp,logdepthbuf_fragment:yp,logdepthbuf_pars_fragment:kp,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:Op,map_fragment:Ap,map_pars_fragment:Cp,map_particle_fragment:bp,map_particle_pars_fragment:Qp,metalnessmap_fragment:zp,metalnessmap_pars_fragment:wp,morphinstance_vertex:Fp,morphcolor_vertex:Lp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Bp,morphtarget_vertex:Vp,normal_fragment_begin:jp,normal_fragment_maps:Hp,normal_pars_fragment:Gp,normal_pars_vertex:Jp,normal_vertex:Zp,normalmap_pars_fragment:Wp,clearcoat_normal_fragment_begin:Yp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:Kp,iridescence_pars_fragment:$p,opaque_fragment:qp,packing:t0,premultiplied_alpha_fragment:e0,project_vertex:n0,dithering_fragment:i0,dithering_pars_fragment:s0,roughnessmap_fragment:r0,roughnessmap_pars_fragment:o0,shadowmap_pars_fragment:a0,shadowmap_pars_vertex:c0,shadowmap_vertex:l0,shadowmask_pars_fragment:h0,skinbase_vertex:d0,skinning_pars_vertex:u0,skinning_vertex:f0,skinnormal_vertex:p0,specularmap_fragment:m0,specularmap_pars_fragment:E0,tonemapping_fragment:T0,tonemapping_pars_fragment:R0,transmission_fragment:g0,transmission_pars_fragment:S0,uv_pars_fragment:P0,uv_pars_vertex:M0,uv_vertex:x0,worldpos_vertex:U0,background_vert:_0,background_frag:v0,backgroundCube_vert:D0,backgroundCube_frag:y0,cube_vert:k0,cube_frag:N0,depth_vert:O0,depth_frag:A0,distanceRGBA_vert:C0,distanceRGBA_frag:b0,equirect_vert:Q0,equirect_frag:z0,linedashed_vert:w0,linedashed_frag:F0,meshbasic_vert:L0,meshbasic_frag:I0,meshlambert_vert:B0,meshlambert_frag:V0,meshmatcap_vert:j0,meshmatcap_frag:H0,meshnormal_vert:G0,meshnormal_frag:J0,meshphong_vert:Z0,meshphong_frag:W0,meshphysical_vert:Y0,meshphysical_frag:X0,meshtoon_vert:K0,meshtoon_frag:$0,points_vert:q0,points_frag:tm,shadow_vert:em,shadow_frag:nm,sprite_vert:im,sprite_frag:sm},Dt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},_n={basic:{uniforms:Ze([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Ze([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Ze([Dt.common,Dt.specularmap,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,Dt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Ze([Dt.common,Dt.envmap,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.roughnessmap,Dt.metalnessmap,Dt.fog,Dt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Ze([Dt.common,Dt.aomap,Dt.lightmap,Dt.emissivemap,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.gradientmap,Dt.fog,Dt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Ze([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,Dt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Ze([Dt.points,Dt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Ze([Dt.common,Dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Ze([Dt.common,Dt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Ze([Dt.common,Dt.bumpmap,Dt.normalmap,Dt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Ze([Dt.sprite,Dt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Ze([Dt.common,Dt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Ze([Dt.lights,Dt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};_n.physical={uniforms:Ze([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Ur={r:0,b:0,g:0},pi=new On,rm=new Re;function om(i,t,e,n,s,r,o){const a=new Xt(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function E(U){let g=U.isScene===!0?U.background:null;return g&&g.isTexture&&(g=(U.backgroundBlurriness>0?e:t).get(g)),g}function T(U){let g=!1;const y=E(U);y===null?p(a,c):y&&y.isColor&&(p(y,1),g=!0);const _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(U,g){const y=E(g);y&&(y.isCubeTexture||y.mapping===qr)?(h===void 0&&(h=new me(new Es(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:fs(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,v,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),pi.copy(g.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(rm.makeRotationFromEuler(pi)),h.material.toneMapped=ue.getTransfer(y.colorSpace)!==pe,(d!==y||u!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),h.layers.enableAll(),U.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new me(new tr(2,2),new Hn({name:"BackgroundMaterial",uniforms:fs(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=ue.getTransfer(y.colorSpace)!==pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,d=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),U.unshift(l,l.geometry,l.material,0,0,null))}function p(U,g){U.getRGB(Ur,xh(i)),n.buffers.color.setClear(Ur.r,Ur.g,Ur.b,g,o)}function R(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(U,g=1){a.set(U),c=g,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(U){c=U,p(a,c)},render:T,addToRenderList:m,dispose:R}}function am(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(M,O,b,L,w){let J=!1;const G=d(L,b,O);r!==G&&(r=G,l(r.object)),J=f(M,L,b,w),J&&E(M,L,b,w),w!==null&&t.update(w,i.ELEMENT_ARRAY_BUFFER),(J||o)&&(o=!1,g(M,O,b,L),w!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(w).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function d(M,O,b){const L=b.wireframe===!0;let w=n[M.id];w===void 0&&(w={},n[M.id]=w);let J=w[O.id];J===void 0&&(J={},w[O.id]=J);let G=J[L];return G===void 0&&(G=u(c()),J[L]=G),G}function u(M){const O=[],b=[],L=[];for(let w=0;w<e;w++)O[w]=0,b[w]=0,L[w]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:b,attributeDivisors:L,object:M,attributes:{},index:null}}function f(M,O,b,L){const w=r.attributes,J=O.attributes;let G=0;const tt=b.getAttributes();for(const z in tt)if(tt[z].location>=0){const et=w[z];let K=J[z];if(K===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(K=M.instanceColor)),et===void 0||et.attribute!==K||K&&et.data!==K.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function E(M,O,b,L){const w={},J=O.attributes;let G=0;const tt=b.getAttributes();for(const z in tt)if(tt[z].location>=0){let et=J[z];et===void 0&&(z==="instanceMatrix"&&M.instanceMatrix&&(et=M.instanceMatrix),z==="instanceColor"&&M.instanceColor&&(et=M.instanceColor));const K={};K.attribute=et,et&&et.data&&(K.data=et.data),w[z]=K,G++}r.attributes=w,r.attributesNum=G,r.index=L}function T(){const M=r.newAttributes;for(let O=0,b=M.length;O<b;O++)M[O]=0}function m(M){p(M,0)}function p(M,O){const b=r.newAttributes,L=r.enabledAttributes,w=r.attributeDivisors;b[M]=1,L[M]===0&&(i.enableVertexAttribArray(M),L[M]=1),w[M]!==O&&(i.vertexAttribDivisor(M,O),w[M]=O)}function R(){const M=r.newAttributes,O=r.enabledAttributes;for(let b=0,L=O.length;b<L;b++)O[b]!==M[b]&&(i.disableVertexAttribArray(b),O[b]=0)}function U(M,O,b,L,w,J,G){G===!0?i.vertexAttribIPointer(M,O,b,w,J):i.vertexAttribPointer(M,O,b,L,w,J)}function g(M,O,b,L){T();const w=L.attributes,J=b.getAttributes(),G=O.defaultAttributeValues;for(const tt in J){const z=J[tt];if(z.location>=0){let V=w[tt];if(V===void 0&&(tt==="instanceMatrix"&&M.instanceMatrix&&(V=M.instanceMatrix),tt==="instanceColor"&&M.instanceColor&&(V=M.instanceColor)),V!==void 0){const et=V.normalized,K=V.itemSize,Rt=t.get(V);if(Rt===void 0)continue;const _t=Rt.buffer,mt=Rt.type,ht=Rt.bytesPerElement,Q=mt===i.INT||mt===i.UNSIGNED_INT||V.gpuType===Xa;if(V.isInterleavedBufferAttribute){const D=V.data,B=D.stride,Z=V.offset;if(D.isInstancedInterleavedBuffer){for(let $=0;$<z.locationSize;$++)p(z.location+$,D.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let $=0;$<z.locationSize;$++)m(z.location+$);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let $=0;$<z.locationSize;$++)U(z.location+$,K/z.locationSize,mt,et,B*ht,(Z+K/z.locationSize*$)*ht,Q)}else{if(V.isInstancedBufferAttribute){for(let D=0;D<z.locationSize;D++)p(z.location+D,V.meshPerAttribute);M.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let D=0;D<z.locationSize;D++)m(z.location+D);i.bindBuffer(i.ARRAY_BUFFER,_t);for(let D=0;D<z.locationSize;D++)U(z.location+D,K/z.locationSize,mt,et,K*ht,K/z.locationSize*D*ht,Q)}}else if(G!==void 0){const et=G[tt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(z.location,et);break;case 3:i.vertexAttrib3fv(z.location,et);break;case 4:i.vertexAttrib4fv(z.location,et);break;default:i.vertexAttrib1fv(z.location,et)}}}}R()}function y(){C();for(const M in n){const O=n[M];for(const b in O){const L=O[b];for(const w in L)h(L[w].object),delete L[w];delete O[b]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;const O=n[M.id];for(const b in O){const L=O[b];for(const w in L)h(L[w].object),delete L[w];delete O[b]}delete n[M.id]}function v(M){for(const O in n){const b=n[O];if(b[M.id]===void 0)continue;const L=b[M.id];for(const w in L)h(L[w].object),delete L[w];delete b[M.id]}}function C(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:P,dispose:y,releaseStatesOfGeometry:_,releaseStatesOfProgram:v,initAttributes:T,enableAttribute:m,disableUnusedAttributes:R}}function cm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let f=0;for(let E=0;E<d;E++)f+=h[E];e.update(f,n,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let E=0;E<l.length;E++)o(l[E],h[E],u[E]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let E=0;for(let T=0;T<d;T++)E+=h[T]*u[T];e.update(E,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function lm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==gn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){const C=v===Ks&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Nn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&v!==yn&&!C)}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=E>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:E,maxTextureSize:T,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:R,maxVaryings:U,maxFragmentUniforms:g,vertexTextures:y,maxSamples:_}}function hm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Pi,a=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const E=d.clippingPlanes,T=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||E===null||E.length===0||r&&!m)r?h(null):l();else{const R=r?0:n,U=R*4;let g=p.clippingState||null;c.value=g,g=h(E,u,U,f);for(let y=0;y!==U;++y)g[y]=e[y];p.clippingState=g,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,E){const T=d!==null?d.length:0;let m=null;if(T!==0){if(m=c.value,E!==!0||m===null){const p=f+T*4,R=u.matrixWorldInverse;a.getNormalMatrix(R),(m===null||m.length<p)&&(m=new Float32Array(p));for(let U=0,g=f;U!==T;++U,g+=4)o.copy(d[U]).applyMatrix4(R,a),o.normal.toArray(m,g),m[g+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,m}}function dm(i){let t=new WeakMap;function e(o,a){return a===oa?o.mapping=hs:a===aa&&(o.mapping=ds),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===oa||a===aa)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new cf(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const rs=4,Kc=[.125,.215,.35,.446,.526,.582],Ui=20,yo=new kh,$c=new Xt;let ko=null,No=0,Oo=0,Ao=!1;const Mi=(1+Math.sqrt(5))/2,$i=1/Mi,qc=[new H(-Mi,$i,0),new H(Mi,$i,0),new H(-$i,0,Mi),new H($i,0,Mi),new H(0,Mi,-$i),new H(0,Mi,$i),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],um=new H;class tl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:o=256,position:a=um}=r;ko=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ko,No,Oo),this._renderer.xr.enabled=Ao,t.scissorTest=!1,_r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hs||t.mapping===ds?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ko=this._renderer.getRenderTarget(),No=this._renderer.getActiveCubeFace(),Oo=this._renderer.getActiveMipmapLevel(),Ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:Ks,format:gn,colorSpace:us,depthBuffer:!1},s=el(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=el(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fm(r)),this._blurMaterial=pm(r,t,e)}return s}_compileMaterial(t){const e=new me(this._lodPlanes[0],t);this._renderer.compile(e,yo)}_sceneToCubeUV(t,e,n,s,r){const c=new dn(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,f=d.toneMapping;d.getClearColor($c),d.toneMapping=oi,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(s),d.clearDepth(),d.setRenderTarget(null));const T=new rc({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),m=new me(new Es,T);let p=!1;const R=t.background;R?R.isColor&&(T.color.copy(R),t.background=null,p=!0):(T.color.copy($c),p=!0);for(let U=0;U<6;U++){const g=U%3;g===0?(c.up.set(0,l[U],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[U],r.y,r.z)):g===1?(c.up.set(0,0,l[U]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[U],r.z)):(c.up.set(0,l[U],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[U]));const y=this._cubeSize;_r(s,g*y,U>2?y:0,y,y),d.setRenderTarget(s),p&&d.render(m,c),d.render(t,c)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=f,d.autoClear=u,t.background=R}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===hs||t.mapping===ds;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=il()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=nl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new me(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;_r(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,yo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=qc[(s-r-1)%qc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new me(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,E=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Ui-1),T=r/E,m=isFinite(r)?1+Math.floor(h*T):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);const p=[];let R=0;for(let v=0;v<Ui;++v){const C=v/T,P=Math.exp(-C*C/2);p.push(P),v===0?R+=P:v<m&&(R+=2*P)}for(let v=0;v<p.length;v++)p[v]=p[v]/R;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:U}=this;u.dTheta.value=E,u.mipInt.value=U-n;const g=this._sizeLods[s],y=3*g*(s>U-rs?s-U+rs:0),_=4*(this._cubeSize-g);_r(e,y,_,3*g,2*g),c.setRenderTarget(e),c.render(d,yo)}}function fm(i){const t=[],e=[],n=[];let s=i;const r=i-rs+1+Kc.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-rs?c=Kc[o-i+rs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,E=6,T=3,m=2,p=1,R=new Float32Array(T*E*f),U=new Float32Array(m*E*f),g=new Float32Array(p*E*f);for(let _=0;_<f;_++){const v=_%3*2/3-1,C=_>2?0:-1,P=[v,C,0,v+2/3,C,0,v+2/3,C+1,0,v,C,0,v+2/3,C+1,0,v,C+1,0];R.set(P,T*E*_),U.set(u,m*E*_);const M=[_,_,_,_,_,_];g.set(M,p*E*_)}const y=new Sn;y.setAttribute("position",new sn(R,T)),y.setAttribute("uv",new sn(U,m)),y.setAttribute("faceIndex",new sn(g,p)),t.push(y),s>rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function el(i,t,e){const n=new Ni(i,t,e);return n.texture.mapping=qr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function _r(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function pm(i,t,e){const n=new Float32Array(Ui),s=new H(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:cc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function nl(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cc(),fragmentShader:`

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
		`,blending:ri,depthTest:!1,depthWrite:!1})}function il(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ri,depthTest:!1,depthWrite:!1})}function cc(){return`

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
	`}function mm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===oa||c===aa,h=c===hs||c===ds;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new tl(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new tl(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Em(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tm(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const E in u.attributes)t.remove(u.attributes[E]);u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const f in u)t.update(u[f],i.ARRAY_BUFFER)}function l(d){const u=[],f=d.index,E=d.attributes.position;let T=0;if(f!==null){const R=f.array;T=f.version;for(let U=0,g=R.length;U<g;U+=3){const y=R[U+0],_=R[U+1],v=R[U+2];u.push(y,_,_,v,v,y)}}else if(E!==void 0){const R=E.array;T=E.version;for(let U=0,g=R.length/3-1;U<g;U+=3){const y=U+0,_=U+1,v=U+2;u.push(y,_,_,v,v,y)}}else return;const m=new(Th(u)?Mh:Ph)(u,1);m.version=T;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Rm(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,E){E!==0&&(i.drawElementsInstanced(n,f,r,u*o,E),e.update(f,n,E))}function h(u,f,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,E);let m=0;for(let p=0;p<E;p++)m+=f[p];e.update(m,n,1)}function d(u,f,E,T){if(E===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],T[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,u,0,T,0,E);let p=0;for(let R=0;R<E;R++)p+=f[R]*T[R];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function gm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sm(i,t,e){const n=new WeakMap,s=new xe;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let P=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,E=a.morphAttributes.normal!==void 0,T=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],R=a.morphAttributes.color||[];let U=0;f===!0&&(U=1),E===!0&&(U=2),T===!0&&(U=3);let g=a.attributes.position.count*U,y=1;g>t.maxTextureSize&&(y=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);const _=new Float32Array(g*y*4*d),v=new Rh(_,g,y,d);v.type=yn,v.needsUpdate=!0;const C=U*4;for(let M=0;M<d;M++){const O=m[M],b=p[M],L=R[M],w=g*y*4*M;for(let J=0;J<O.count;J++){const G=J*C;f===!0&&(s.fromBufferAttribute(O,J),_[w+G+0]=s.x,_[w+G+1]=s.y,_[w+G+2]=s.z,_[w+G+3]=0),E===!0&&(s.fromBufferAttribute(b,J),_[w+G+4]=s.x,_[w+G+5]=s.y,_[w+G+6]=s.z,_[w+G+7]=0),T===!0&&(s.fromBufferAttribute(L,J),_[w+G+8]=s.x,_[w+G+9]=s.y,_[w+G+10]=s.z,_[w+G+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new de(g,y)},n.set(a,u),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let T=0;T<l.length;T++)f+=l[T];const E=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",E),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Pm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const Ah=new Ye,sl=new vh(1,1),Ch=new Rh,bh=new ju,Qh=new _h,rl=[],ol=[],al=new Float32Array(16),cl=new Float32Array(9),ll=new Float32Array(4);function Rs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=rl[s];if(r===void 0&&(r=new Float32Array(s),rl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function to(i,t){let e=ol[t];e===void 0&&(e=new Int32Array(t),ol[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Mm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function Um(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function vm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;ll.set(n),i.uniformMatrix2fv(this.addr,!1,ll),Oe(e,n)}}function Dm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;cl.set(n),i.uniformMatrix3fv(this.addr,!1,cl),Oe(e,n)}}function ym(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Ne(e,n))return;al.set(n),i.uniformMatrix4fv(this.addr,!1,al),Oe(e,n)}}function km(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function Am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function Cm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(sl.compareFunction=Eh,r=sl):r=Ah,e.setTexture2D(t||r,s)}function Fm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bh,s)}function Lm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Qh,s)}function Im(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ch,s)}function Bm(i){switch(i){case 5126:return Mm;case 35664:return xm;case 35665:return Um;case 35666:return _m;case 35674:return vm;case 35675:return Dm;case 35676:return ym;case 5124:case 35670:return km;case 35667:case 35671:return Nm;case 35668:case 35672:return Om;case 35669:case 35673:return Am;case 5125:return Cm;case 36294:return bm;case 36295:return Qm;case 36296:return zm;case 35678:case 36198:case 36298:case 36306:case 35682:return wm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Im}}function Vm(i,t){i.uniform1fv(this.addr,t)}function jm(i,t){const e=Rs(t,this.size,2);i.uniform2fv(this.addr,e)}function Hm(i,t){const e=Rs(t,this.size,3);i.uniform3fv(this.addr,e)}function Gm(i,t){const e=Rs(t,this.size,4);i.uniform4fv(this.addr,e)}function Jm(i,t){const e=Rs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Zm(i,t){const e=Rs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wm(i,t){const e=Rs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ym(i,t){i.uniform1iv(this.addr,t)}function Xm(i,t){i.uniform2iv(this.addr,t)}function Km(i,t){i.uniform3iv(this.addr,t)}function $m(i,t){i.uniform4iv(this.addr,t)}function qm(i,t){i.uniform1uiv(this.addr,t)}function tE(i,t){i.uniform2uiv(this.addr,t)}function eE(i,t){i.uniform3uiv(this.addr,t)}function nE(i,t){i.uniform4uiv(this.addr,t)}function iE(i,t,e){const n=this.cache,s=t.length,r=to(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ah,r[o])}function sE(i,t,e){const n=this.cache,s=t.length,r=to(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bh,r[o])}function rE(i,t,e){const n=this.cache,s=t.length,r=to(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Qh,r[o])}function oE(i,t,e){const n=this.cache,s=t.length,r=to(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ch,r[o])}function aE(i){switch(i){case 5126:return Vm;case 35664:return jm;case 35665:return Hm;case 35666:return Gm;case 35674:return Jm;case 35675:return Zm;case 35676:return Wm;case 5124:case 35670:return Ym;case 35667:case 35671:return Xm;case 35668:case 35672:return Km;case 35669:case 35673:return $m;case 5125:return qm;case 36294:return tE;case 36295:return eE;case 36296:return nE;case 35678:case 36198:case 36298:case 36306:case 35682:return iE;case 35679:case 36299:case 36307:return sE;case 35680:case 36300:case 36308:case 36293:return rE;case 36289:case 36303:case 36311:case 36292:return oE}}class cE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bm(e.type)}}class lE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=aE(e.type)}}class hE{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Co=/(\w+)(\])?(\[|\.)?/g;function hl(i,t){i.seq.push(t),i.map[t.id]=t}function dE(i,t,e){const n=i.name,s=n.length;for(Co.lastIndex=0;;){const r=Co.exec(n),o=Co.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){hl(e,l===void 0?new cE(a,i,t):new lE(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new hE(a),hl(e,d)),e=d}}}class wr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);dE(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function dl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const uE=37297;let fE=0;function pE(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ul=new ee;function mE(i){ue._getMatrix(ul,ue.workingColorSpace,i);const t=`mat3( ${ul.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Zr:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const o=/ERROR: 0:(\d+)/.exec(r);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+pE(i.getShaderSource(t),a)}else return r}function EE(i,t){const e=mE(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function TE(i,t){let e;switch(t){case iu:e="Linear";break;case su:e="Reinhard";break;case ru:e="Cineon";break;case oh:e="ACESFilmic";break;case au:e="AgX";break;case cu:e="Neutral";break;case ou:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const vr=new H;function RE(){ue.getLuminanceCoefficients(vr);const i=vr.x.toFixed(4),t=vr.y.toFixed(4),e=vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function SE(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function PE(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Qs(i){return i!==""}function pl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ml(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ME=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fa(i){return i.replace(ME,UE)}const xE=new Map;function UE(i,t){let e=ie[t];if(e===void 0){const n=xE.get(t);if(n!==void 0)e=ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Fa(e)}const _E=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function El(i){return i.replace(_E,vE)}function vE(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tl(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function DE(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===sh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(t="SHADOWMAP_TYPE_VSM"),t}function yE(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hs:case ds:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function kE(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===ds&&(t="ENVMAP_MODE_REFRACTION"),t}function NE(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case rh:t="ENVMAP_BLENDING_MULTIPLY";break;case eu:t="ENVMAP_BLENDING_MIX";break;case nu:t="ENVMAP_BLENDING_ADD";break}return t}function OE(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function AE(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=DE(e),l=yE(e),h=kE(e),d=NE(e),u=OE(e),f=gE(e),E=SE(r),T=s.createProgram();let m,p,R=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E].filter(Qs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E].filter(Qs).join(`
`),p.length>0&&(p+=`
`)):(m=[Tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),p=[Tl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,E,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==oi?"#define TONE_MAPPING":"",e.toneMapping!==oi?ie.tonemapping_pars_fragment:"",e.toneMapping!==oi?TE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,EE("linearToOutputTexel",e.outputColorSpace),RE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),o=Fa(o),o=pl(o,e),o=ml(o,e),a=Fa(a),a=pl(a,e),a=ml(a,e),o=El(o),a=El(a),e.isRawShaderMaterial!==!0&&(R=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const U=R+m+o,g=R+p+a,y=dl(s,s.VERTEX_SHADER,U),_=dl(s,s.FRAGMENT_SHADER,g);s.attachShader(T,y),s.attachShader(T,_),e.index0AttributeName!==void 0?s.bindAttribLocation(T,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(T,0,"position"),s.linkProgram(T);function v(O){if(i.debug.checkShaderErrors){const b=s.getProgramInfoLog(T)||"",L=s.getShaderInfoLog(y)||"",w=s.getShaderInfoLog(_)||"",J=b.trim(),G=L.trim(),tt=w.trim();let z=!0,V=!0;if(s.getProgramParameter(T,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,T,y,_);else{const et=fl(s,y,"vertex"),K=fl(s,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(T,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+J+`
`+et+`
`+K)}else J!==""?console.warn("THREE.WebGLProgram: Program Info Log:",J):(G===""||tt==="")&&(V=!1);V&&(O.diagnostics={runnable:z,programLog:J,vertexShader:{log:G,prefix:m},fragmentShader:{log:tt,prefix:p}})}s.deleteShader(y),s.deleteShader(_),C=new wr(s,T),P=PE(s,T)}let C;this.getUniforms=function(){return C===void 0&&v(this),C};let P;this.getAttributes=function(){return P===void 0&&v(this),P};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(T,uE)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(T),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fE++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=y,this.fragmentShader=_,this}let CE=0;class bE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new QE(t),e.set(t,n)),n}}class QE{constructor(t){this.id=CE++,this.code=t,this.usedTimes=0}}function zE(i,t,e,n,s,r,o){const a=new gh,c=new bE,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function T(P){return l.add(P),P===0?"uv":`uv${P}`}function m(P,M,O,b,L){const w=b.fog,J=L.geometry,G=P.isMeshStandardMaterial?b.environment:null,tt=(P.isMeshStandardMaterial?e:t).get(P.envMap||G),z=tt&&tt.mapping===qr?tt.image.height:null,V=E[P.type];P.precision!==null&&(f=s.getMaxPrecision(P.precision),f!==P.precision&&console.warn("THREE.WebGLProgram.getParameters:",P.precision,"not supported, using",f,"instead."));const et=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,K=et!==void 0?et.length:0;let Rt=0;J.morphAttributes.position!==void 0&&(Rt=1),J.morphAttributes.normal!==void 0&&(Rt=2),J.morphAttributes.color!==void 0&&(Rt=3);let _t,mt,ht,Q;if(V){const le=_n[V];_t=le.vertexShader,mt=le.fragmentShader}else _t=P.vertexShader,mt=P.fragmentShader,c.update(P),ht=c.getVertexShaderID(P),Q=c.getFragmentShaderID(P);const D=i.getRenderTarget(),B=i.state.buffers.depth.getReversed(),Z=L.isInstancedMesh===!0,$=L.isBatchedMesh===!0,it=!!P.map,gt=!!P.matcap,N=!!tt,Tt=!!P.aoMap,pt=!!P.lightMap,rt=!!P.bumpMap,st=!!P.normalMap,Ot=!!P.displacementMap,ft=!!P.emissiveMap,Vt=!!P.metalnessMap,se=!!P.roughnessMap,re=P.anisotropy>0,k=P.clearcoat>0,S=P.dispersion>0,j=P.iridescence>0,q=P.sheen>0,at=P.transmission>0,nt=re&&!!P.anisotropyMap,At=k&&!!P.clearcoatMap,dt=k&&!!P.clearcoatNormalMap,Ct=k&&!!P.clearcoatRoughnessMap,bt=j&&!!P.iridescenceMap,ut=j&&!!P.iridescenceThicknessMap,xt=q&&!!P.sheenColorMap,Gt=q&&!!P.sheenRoughnessMap,Ft=!!P.specularMap,Y=!!P.specularColorMap,St=!!P.specularIntensityMap,A=at&&!!P.transmissionMap,ot=at&&!!P.thicknessMap,Pt=!!P.gradientMap,zt=!!P.alphaMap,Et=P.alphaTest>0,ct=!!P.alphaHash,Lt=!!P.extensions;let Zt=oi;P.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Zt=i.toneMapping);const fe={shaderID:V,shaderType:P.type,shaderName:P.name,vertexShader:_t,fragmentShader:mt,defines:P.defines,customVertexShaderID:ht,customFragmentShaderID:Q,isRawShaderMaterial:P.isRawShaderMaterial===!0,glslVersion:P.glslVersion,precision:f,batching:$,batchingColor:$&&L._colorsTexture!==null,instancing:Z,instancingColor:Z&&L.instanceColor!==null,instancingMorph:Z&&L.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:D===null?i.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:us,alphaToCoverage:!!P.alphaToCoverage,map:it,matcap:gt,envMap:N,envMapMode:N&&tt.mapping,envMapCubeUVHeight:z,aoMap:Tt,lightMap:pt,bumpMap:rt,normalMap:st,displacementMap:u&&Ot,emissiveMap:ft,normalMapObjectSpace:st&&P.normalMapType===uu,normalMapTangentSpace:st&&P.normalMapType===mh,metalnessMap:Vt,roughnessMap:se,anisotropy:re,anisotropyMap:nt,clearcoat:k,clearcoatMap:At,clearcoatNormalMap:dt,clearcoatRoughnessMap:Ct,dispersion:S,iridescence:j,iridescenceMap:bt,iridescenceThicknessMap:ut,sheen:q,sheenColorMap:xt,sheenRoughnessMap:Gt,specularMap:Ft,specularColorMap:Y,specularIntensityMap:St,transmission:at,transmissionMap:A,thicknessMap:ot,gradientMap:Pt,opaque:P.transparent===!1&&P.blending===os&&P.alphaToCoverage===!1,alphaMap:zt,alphaTest:Et,alphaHash:ct,combine:P.combine,mapUv:it&&T(P.map.channel),aoMapUv:Tt&&T(P.aoMap.channel),lightMapUv:pt&&T(P.lightMap.channel),bumpMapUv:rt&&T(P.bumpMap.channel),normalMapUv:st&&T(P.normalMap.channel),displacementMapUv:Ot&&T(P.displacementMap.channel),emissiveMapUv:ft&&T(P.emissiveMap.channel),metalnessMapUv:Vt&&T(P.metalnessMap.channel),roughnessMapUv:se&&T(P.roughnessMap.channel),anisotropyMapUv:nt&&T(P.anisotropyMap.channel),clearcoatMapUv:At&&T(P.clearcoatMap.channel),clearcoatNormalMapUv:dt&&T(P.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ct&&T(P.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&T(P.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&T(P.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&T(P.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&T(P.sheenRoughnessMap.channel),specularMapUv:Ft&&T(P.specularMap.channel),specularColorMapUv:Y&&T(P.specularColorMap.channel),specularIntensityMapUv:St&&T(P.specularIntensityMap.channel),transmissionMapUv:A&&T(P.transmissionMap.channel),thicknessMapUv:ot&&T(P.thicknessMap.channel),alphaMapUv:zt&&T(P.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(st||re),vertexColors:P.vertexColors,vertexAlphas:P.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!J.attributes.uv&&(it||zt),fog:!!w,useFog:P.fog===!0,fogExp2:!!w&&w.isFogExp2,flatShading:P.flatShading===!0&&P.wireframe===!1,sizeAttenuation:P.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:B,skinning:L.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:Rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:P.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:Zt,decodeVideoTexture:it&&P.map.isVideoTexture===!0&&ue.getTransfer(P.map.colorSpace)===pe,decodeVideoTextureEmissive:ft&&P.emissiveMap.isVideoTexture===!0&&ue.getTransfer(P.emissiveMap.colorSpace)===pe,premultipliedAlpha:P.premultipliedAlpha,doubleSided:P.side===vn,flipSided:P.side===We,useDepthPacking:P.depthPacking>=0,depthPacking:P.depthPacking||0,index0AttributeName:P.index0AttributeName,extensionClipCullDistance:Lt&&P.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Lt&&P.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:P.customProgramCacheKey()};return fe.vertexUv1s=l.has(1),fe.vertexUv2s=l.has(2),fe.vertexUv3s=l.has(3),l.clear(),fe}function p(P){const M=[];if(P.shaderID?M.push(P.shaderID):(M.push(P.customVertexShaderID),M.push(P.customFragmentShaderID)),P.defines!==void 0)for(const O in P.defines)M.push(O),M.push(P.defines[O]);return P.isRawShaderMaterial===!1&&(R(M,P),U(M,P),M.push(i.outputColorSpace)),M.push(P.customProgramCacheKey),M.join()}function R(P,M){P.push(M.precision),P.push(M.outputColorSpace),P.push(M.envMapMode),P.push(M.envMapCubeUVHeight),P.push(M.mapUv),P.push(M.alphaMapUv),P.push(M.lightMapUv),P.push(M.aoMapUv),P.push(M.bumpMapUv),P.push(M.normalMapUv),P.push(M.displacementMapUv),P.push(M.emissiveMapUv),P.push(M.metalnessMapUv),P.push(M.roughnessMapUv),P.push(M.anisotropyMapUv),P.push(M.clearcoatMapUv),P.push(M.clearcoatNormalMapUv),P.push(M.clearcoatRoughnessMapUv),P.push(M.iridescenceMapUv),P.push(M.iridescenceThicknessMapUv),P.push(M.sheenColorMapUv),P.push(M.sheenRoughnessMapUv),P.push(M.specularMapUv),P.push(M.specularColorMapUv),P.push(M.specularIntensityMapUv),P.push(M.transmissionMapUv),P.push(M.thicknessMapUv),P.push(M.combine),P.push(M.fogExp2),P.push(M.sizeAttenuation),P.push(M.morphTargetsCount),P.push(M.morphAttributeCount),P.push(M.numDirLights),P.push(M.numPointLights),P.push(M.numSpotLights),P.push(M.numSpotLightMaps),P.push(M.numHemiLights),P.push(M.numRectAreaLights),P.push(M.numDirLightShadows),P.push(M.numPointLightShadows),P.push(M.numSpotLightShadows),P.push(M.numSpotLightShadowsWithMaps),P.push(M.numLightProbes),P.push(M.shadowMapType),P.push(M.toneMapping),P.push(M.numClippingPlanes),P.push(M.numClipIntersection),P.push(M.depthPacking)}function U(P,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),P.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),P.push(a.mask)}function g(P){const M=E[P.type];let O;if(M){const b=_n[M];O=sf.clone(b.uniforms)}else O=P.uniforms;return O}function y(P,M){let O;for(let b=0,L=h.length;b<L;b++){const w=h[b];if(w.cacheKey===M){O=w,++O.usedTimes;break}}return O===void 0&&(O=new AE(i,M,P,r),h.push(O)),O}function _(P){if(--P.usedTimes===0){const M=h.indexOf(P);h[M]=h[h.length-1],h.pop(),P.destroy()}}function v(P){c.remove(P)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:g,acquireProgram:y,releaseProgram:_,releaseShaderCache:v,programs:h,dispose:C}}function wE(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function FE(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gl(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,f,E,T,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:E,renderOrder:d.renderOrder,z:T,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=E,p.renderOrder=d.renderOrder,p.z=T,p.group=m),t++,p}function a(d,u,f,E,T,m){const p=o(d,u,f,E,T,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,E,T,m){const p=o(d,u,f,E,T,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||FE),n.length>1&&n.sort(u||Rl),s.length>1&&s.sort(u||Rl)}function h(){for(let d=t,u=i.length;d<u;d++){const f=i[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function LE(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new gl,i.set(n,[o])):s>=r.length?(o=new gl,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function IE(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Xt};break;case"SpotLight":e={position:new H,direction:new H,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function BE(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let VE=0;function jE(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function HE(i){const t=new IE,e=BE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);const s=new H,r=new Re,o=new Re;function a(l){let h=0,d=0,u=0;for(let P=0;P<9;P++)n.probe[P].set(0,0,0);let f=0,E=0,T=0,m=0,p=0,R=0,U=0,g=0,y=0,_=0,v=0;l.sort(jE);for(let P=0,M=l.length;P<M;P++){const O=l[P],b=O.color,L=O.intensity,w=O.distance,J=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)h+=b.r*L,d+=b.g*L,u+=b.b*L;else if(O.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(O.sh.coefficients[G],L);v++}else if(O.isDirectionalLight){const G=t.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const tt=O.shadow,z=e.get(O);z.shadowIntensity=tt.intensity,z.shadowBias=tt.bias,z.shadowNormalBias=tt.normalBias,z.shadowRadius=tt.radius,z.shadowMapSize=tt.mapSize,n.directionalShadow[f]=z,n.directionalShadowMap[f]=J,n.directionalShadowMatrix[f]=O.shadow.matrix,R++}n.directional[f]=G,f++}else if(O.isSpotLight){const G=t.get(O);G.position.setFromMatrixPosition(O.matrixWorld),G.color.copy(b).multiplyScalar(L),G.distance=w,G.coneCos=Math.cos(O.angle),G.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),G.decay=O.decay,n.spot[T]=G;const tt=O.shadow;if(O.map&&(n.spotLightMap[y]=O.map,y++,tt.updateMatrices(O),O.castShadow&&_++),n.spotLightMatrix[T]=tt.matrix,O.castShadow){const z=e.get(O);z.shadowIntensity=tt.intensity,z.shadowBias=tt.bias,z.shadowNormalBias=tt.normalBias,z.shadowRadius=tt.radius,z.shadowMapSize=tt.mapSize,n.spotShadow[T]=z,n.spotShadowMap[T]=J,g++}T++}else if(O.isRectAreaLight){const G=t.get(O);G.color.copy(b).multiplyScalar(L),G.halfWidth.set(O.width*.5,0,0),G.halfHeight.set(0,O.height*.5,0),n.rectArea[m]=G,m++}else if(O.isPointLight){const G=t.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),G.distance=O.distance,G.decay=O.decay,O.castShadow){const tt=O.shadow,z=e.get(O);z.shadowIntensity=tt.intensity,z.shadowBias=tt.bias,z.shadowNormalBias=tt.normalBias,z.shadowRadius=tt.radius,z.shadowMapSize=tt.mapSize,z.shadowCameraNear=tt.camera.near,z.shadowCameraFar=tt.camera.far,n.pointShadow[E]=z,n.pointShadowMap[E]=J,n.pointShadowMatrix[E]=O.shadow.matrix,U++}n.point[E]=G,E++}else if(O.isHemisphereLight){const G=t.get(O);G.skyColor.copy(O.color).multiplyScalar(L),G.groundColor.copy(O.groundColor).multiplyScalar(L),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Dt.LTC_FLOAT_1,n.rectAreaLTC2=Dt.LTC_FLOAT_2):(n.rectAreaLTC1=Dt.LTC_HALF_1,n.rectAreaLTC2=Dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const C=n.hash;(C.directionalLength!==f||C.pointLength!==E||C.spotLength!==T||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==R||C.numPointShadows!==U||C.numSpotShadows!==g||C.numSpotMaps!==y||C.numLightProbes!==v)&&(n.directional.length=f,n.spot.length=T,n.rectArea.length=m,n.point.length=E,n.hemi.length=p,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.pointShadow.length=U,n.pointShadowMap.length=U,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=R,n.pointShadowMatrix.length=U,n.spotLightMatrix.length=g+y-_,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=v,C.directionalLength=f,C.pointLength=E,C.spotLength=T,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=R,C.numPointShadows=U,C.numSpotShadows=g,C.numSpotMaps=y,C.numLightProbes=v,n.version=VE++)}function c(l,h){let d=0,u=0,f=0,E=0,T=0;const m=h.matrixWorldInverse;for(let p=0,R=l.length;p<R;p++){const U=l[p];if(U.isDirectionalLight){const g=n.directional[d];g.direction.setFromMatrixPosition(U.matrixWorld),s.setFromMatrixPosition(U.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),d++}else if(U.isSpotLight){const g=n.spot[f];g.position.setFromMatrixPosition(U.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(U.matrixWorld),s.setFromMatrixPosition(U.target.matrixWorld),g.direction.sub(s),g.direction.transformDirection(m),f++}else if(U.isRectAreaLight){const g=n.rectArea[E];g.position.setFromMatrixPosition(U.matrixWorld),g.position.applyMatrix4(m),o.identity(),r.copy(U.matrixWorld),r.premultiply(m),o.extractRotation(r),g.halfWidth.set(U.width*.5,0,0),g.halfHeight.set(0,U.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),E++}else if(U.isPointLight){const g=n.point[u];g.position.setFromMatrixPosition(U.matrixWorld),g.position.applyMatrix4(m),u++}else if(U.isHemisphereLight){const g=n.hemi[T];g.direction.setFromMatrixPosition(U.matrixWorld),g.direction.transformDirection(m),T++}}}return{setup:a,setupView:c,state:n}}function Sl(i){const t=new HE(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function GE(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Sl(i),t.set(s,[a])):r>=o.length?(a=new Sl(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const JE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ZE=`uniform sampler2D shadow_pass;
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
}`;function WE(i,t,e){let n=new oc;const s=new de,r=new de,o=new xe,a=new Tf({depthPacking:du}),c=new Rf,l={},h=e.maxTextureSize,d={[ci]:We,[We]:ci,[vn]:vn},u=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:JE,fragmentShader:ZE}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const E=new Sn;E.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const T=new me(E,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let p=this.type;this.render=function(_,v,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;const P=i.getRenderTarget(),M=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),b=i.state;b.setBlending(ri),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);const L=p!==In&&this.type===In,w=p===In&&this.type!==In;for(let J=0,G=_.length;J<G;J++){const tt=_[J],z=tt.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const V=z.getFrameExtents();if(s.multiply(V),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,z.mapSize.y=r.y)),z.map===null||L===!0||w===!0){const K=this.type!==In?{minFilter:ln,magFilter:ln}:{};z.map!==null&&z.map.dispose(),z.map=new Ni(s.x,s.y,K),z.map.texture.name=tt.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();const et=z.getViewportCount();for(let K=0;K<et;K++){const Rt=z.getViewport(K);o.set(r.x*Rt.x,r.y*Rt.y,r.x*Rt.z,r.y*Rt.w),b.viewport(o),z.updateMatrices(tt,K),n=z.getFrustum(),g(v,C,z.camera,tt,this.type)}z.isPointLightShadow!==!0&&this.type===In&&R(z,C),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(P,M,O)};function R(_,v){const C=t.update(T);u.defines.VSM_SAMPLES!==_.blurSamples&&(u.defines.VSM_SAMPLES=_.blurSamples,f.defines.VSM_SAMPLES=_.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Ni(s.x,s.y)),u.uniforms.shadow_pass.value=_.map.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(v,null,C,u,T,null),f.uniforms.shadow_pass.value=_.mapPass.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(v,null,C,f,T,null)}function U(_,v,C,P){let M=null;const O=C.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(O!==void 0)M=O;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const b=M.uuid,L=v.uuid;let w=l[b];w===void 0&&(w={},l[b]=w);let J=w[L];J===void 0&&(J=M.clone(),w[L]=J,v.addEventListener("dispose",y)),M=J}if(M.visible=v.visible,M.wireframe=v.wireframe,P===In?M.side=v.shadowSide!==null?v.shadowSide:v.side:M.side=v.shadowSide!==null?v.shadowSide:d[v.side],M.alphaMap=v.alphaMap,M.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,M.map=v.map,M.clipShadows=v.clipShadows,M.clippingPlanes=v.clippingPlanes,M.clipIntersection=v.clipIntersection,M.displacementMap=v.displacementMap,M.displacementScale=v.displacementScale,M.displacementBias=v.displacementBias,M.wireframeLinewidth=v.wireframeLinewidth,M.linewidth=v.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const b=i.properties.get(M);b.light=C}return M}function g(_,v,C,P,M){if(_.visible===!1)return;if(_.layers.test(v.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===In)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,_.matrixWorld);const L=t.update(_),w=_.material;if(Array.isArray(w)){const J=L.groups;for(let G=0,tt=J.length;G<tt;G++){const z=J[G],V=w[z.materialIndex];if(V&&V.visible){const et=U(_,V,P,M);_.onBeforeShadow(i,_,v,C,L,et,z),i.renderBufferDirect(C,null,L,et,_,z),_.onAfterShadow(i,_,v,C,L,et,z)}}}else if(w.visible){const J=U(_,w,P,M);_.onBeforeShadow(i,_,v,C,L,J,null),i.renderBufferDirect(C,null,L,J,_,null),_.onAfterShadow(i,_,v,C,L,J,null)}}const b=_.children;for(let L=0,w=b.length;L<w;L++)g(b[L],v,C,P,M)}function y(_){_.target.removeEventListener("dispose",y);for(const C in l){const P=l[C],M=_.target.uuid;M in P&&(P[M].dispose(),delete P[M])}}}const YE={[qo]:ta,[ea]:sa,[na]:ra,[ls]:ia,[ta]:qo,[sa]:ea,[ra]:na,[ia]:ls};function XE(i,t){function e(){let A=!1;const ot=new xe;let Pt=null;const zt=new xe(0,0,0,0);return{setMask:function(Et){Pt!==Et&&!A&&(i.colorMask(Et,Et,Et,Et),Pt=Et)},setLocked:function(Et){A=Et},setClear:function(Et,ct,Lt,Zt,fe){fe===!0&&(Et*=Zt,ct*=Zt,Lt*=Zt),ot.set(Et,ct,Lt,Zt),zt.equals(ot)===!1&&(i.clearColor(Et,ct,Lt,Zt),zt.copy(ot))},reset:function(){A=!1,Pt=null,zt.set(-1,0,0,0)}}}function n(){let A=!1,ot=!1,Pt=null,zt=null,Et=null;return{setReversed:function(ct){if(ot!==ct){const Lt=t.get("EXT_clip_control");ct?Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.ZERO_TO_ONE_EXT):Lt.clipControlEXT(Lt.LOWER_LEFT_EXT,Lt.NEGATIVE_ONE_TO_ONE_EXT),ot=ct;const Zt=Et;Et=null,this.setClear(Zt)}},getReversed:function(){return ot},setTest:function(ct){ct?D(i.DEPTH_TEST):B(i.DEPTH_TEST)},setMask:function(ct){Pt!==ct&&!A&&(i.depthMask(ct),Pt=ct)},setFunc:function(ct){if(ot&&(ct=YE[ct]),zt!==ct){switch(ct){case qo:i.depthFunc(i.NEVER);break;case ta:i.depthFunc(i.ALWAYS);break;case ea:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case na:i.depthFunc(i.EQUAL);break;case ia:i.depthFunc(i.GEQUAL);break;case sa:i.depthFunc(i.GREATER);break;case ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}zt=ct}},setLocked:function(ct){A=ct},setClear:function(ct){Et!==ct&&(ot&&(ct=1-ct),i.clearDepth(ct),Et=ct)},reset:function(){A=!1,Pt=null,zt=null,Et=null,ot=!1}}}function s(){let A=!1,ot=null,Pt=null,zt=null,Et=null,ct=null,Lt=null,Zt=null,fe=null;return{setTest:function(le){A||(le?D(i.STENCIL_TEST):B(i.STENCIL_TEST))},setMask:function(le){ot!==le&&!A&&(i.stencilMask(le),ot=le)},setFunc:function(le,_e,be){(Pt!==le||zt!==_e||Et!==be)&&(i.stencilFunc(le,_e,be),Pt=le,zt=_e,Et=be)},setOp:function(le,_e,be){(ct!==le||Lt!==_e||Zt!==be)&&(i.stencilOp(le,_e,be),ct=le,Lt=_e,Zt=be)},setLocked:function(le){A=le},setClear:function(le){fe!==le&&(i.clearStencil(le),fe=le)},reset:function(){A=!1,ot=null,Pt=null,zt=null,Et=null,ct=null,Lt=null,Zt=null,fe=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],E=null,T=!1,m=null,p=null,R=null,U=null,g=null,y=null,_=null,v=new Xt(0,0,0),C=0,P=!1,M=null,O=null,b=null,L=null,w=null;const J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,tt=0;const z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=tt>=1):z.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=tt>=2);let V=null,et={};const K=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),_t=new xe().fromArray(K),mt=new xe().fromArray(Rt);function ht(A,ot,Pt,zt){const Et=new Uint8Array(4),ct=i.createTexture();i.bindTexture(A,ct),i.texParameteri(A,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(A,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Lt=0;Lt<Pt;Lt++)A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,zt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(ot+Lt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return ct}const Q={};Q[i.TEXTURE_2D]=ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),D(i.DEPTH_TEST),o.setFunc(ls),rt(!1),st(Sc),D(i.CULL_FACE),Tt(ri);function D(A){h[A]!==!0&&(i.enable(A),h[A]=!0)}function B(A){h[A]!==!1&&(i.disable(A),h[A]=!1)}function Z(A,ot){return d[A]!==ot?(i.bindFramebuffer(A,ot),d[A]=ot,A===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ot),A===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function $(A,ot){let Pt=f,zt=!1;if(A){Pt=u.get(ot),Pt===void 0&&(Pt=[],u.set(ot,Pt));const Et=A.textures;if(Pt.length!==Et.length||Pt[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Lt=Et.length;ct<Lt;ct++)Pt[ct]=i.COLOR_ATTACHMENT0+ct;Pt.length=Et.length,zt=!0}}else Pt[0]!==i.BACK&&(Pt[0]=i.BACK,zt=!0);zt&&i.drawBuffers(Pt)}function it(A){return E!==A?(i.useProgram(A),E=A,!0):!1}const gt={[xi]:i.FUNC_ADD,[Fd]:i.FUNC_SUBTRACT,[Ld]:i.FUNC_REVERSE_SUBTRACT};gt[Id]=i.MIN,gt[Bd]=i.MAX;const N={[Vd]:i.ZERO,[jd]:i.ONE,[Hd]:i.SRC_COLOR,[Ko]:i.SRC_ALPHA,[Xd]:i.SRC_ALPHA_SATURATE,[Wd]:i.DST_COLOR,[Jd]:i.DST_ALPHA,[Gd]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[Zd]:i.ONE_MINUS_DST_ALPHA,[Kd]:i.CONSTANT_COLOR,[$d]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[tu]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(A,ot,Pt,zt,Et,ct,Lt,Zt,fe,le){if(A===ri){T===!0&&(B(i.BLEND),T=!1);return}if(T===!1&&(D(i.BLEND),T=!0),A!==wd){if(A!==m||le!==P){if((p!==xi||g!==xi)&&(i.blendEquation(i.FUNC_ADD),p=xi,g=xi),le)switch(A){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}else switch(A){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Mc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",A);break}R=null,U=null,y=null,_=null,v.set(0,0,0),C=0,m=A,P=le}return}Et=Et||ot,ct=ct||Pt,Lt=Lt||zt,(ot!==p||Et!==g)&&(i.blendEquationSeparate(gt[ot],gt[Et]),p=ot,g=Et),(Pt!==R||zt!==U||ct!==y||Lt!==_)&&(i.blendFuncSeparate(N[Pt],N[zt],N[ct],N[Lt]),R=Pt,U=zt,y=ct,_=Lt),(Zt.equals(v)===!1||fe!==C)&&(i.blendColor(Zt.r,Zt.g,Zt.b,fe),v.copy(Zt),C=fe),m=A,P=!1}function pt(A,ot){A.side===vn?B(i.CULL_FACE):D(i.CULL_FACE);let Pt=A.side===We;ot&&(Pt=!Pt),rt(Pt),A.blending===os&&A.transparent===!1?Tt(ri):Tt(A.blending,A.blendEquation,A.blendSrc,A.blendDst,A.blendEquationAlpha,A.blendSrcAlpha,A.blendDstAlpha,A.blendColor,A.blendAlpha,A.premultipliedAlpha),o.setFunc(A.depthFunc),o.setTest(A.depthTest),o.setMask(A.depthWrite),r.setMask(A.colorWrite);const zt=A.stencilWrite;a.setTest(zt),zt&&(a.setMask(A.stencilWriteMask),a.setFunc(A.stencilFunc,A.stencilRef,A.stencilFuncMask),a.setOp(A.stencilFail,A.stencilZFail,A.stencilZPass)),ft(A.polygonOffset,A.polygonOffsetFactor,A.polygonOffsetUnits),A.alphaToCoverage===!0?D(i.SAMPLE_ALPHA_TO_COVERAGE):B(i.SAMPLE_ALPHA_TO_COVERAGE)}function rt(A){M!==A&&(A?i.frontFace(i.CW):i.frontFace(i.CCW),M=A)}function st(A){A!==Qd?(D(i.CULL_FACE),A!==O&&(A===Sc?i.cullFace(i.BACK):A===zd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):B(i.CULL_FACE),O=A}function Ot(A){A!==b&&(G&&i.lineWidth(A),b=A)}function ft(A,ot,Pt){A?(D(i.POLYGON_OFFSET_FILL),(L!==ot||w!==Pt)&&(i.polygonOffset(ot,Pt),L=ot,w=Pt)):B(i.POLYGON_OFFSET_FILL)}function Vt(A){A?D(i.SCISSOR_TEST):B(i.SCISSOR_TEST)}function se(A){A===void 0&&(A=i.TEXTURE0+J-1),V!==A&&(i.activeTexture(A),V=A)}function re(A,ot,Pt){Pt===void 0&&(V===null?Pt=i.TEXTURE0+J-1:Pt=V);let zt=et[Pt];zt===void 0&&(zt={type:void 0,texture:void 0},et[Pt]=zt),(zt.type!==A||zt.texture!==ot)&&(V!==Pt&&(i.activeTexture(Pt),V=Pt),i.bindTexture(A,ot||Q[A]),zt.type=A,zt.texture=ot)}function k(){const A=et[V];A!==void 0&&A.type!==void 0&&(i.bindTexture(A.type,null),A.type=void 0,A.texture=void 0)}function S(){try{i.compressedTexImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function j(){try{i.compressedTexImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function q(){try{i.texSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function at(){try{i.texSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function dt(){try{i.texStorage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function Ct(){try{i.texStorage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function bt(){try{i.texImage2D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function ut(){try{i.texImage3D(...arguments)}catch(A){console.error("THREE.WebGLState:",A)}}function xt(A){_t.equals(A)===!1&&(i.scissor(A.x,A.y,A.z,A.w),_t.copy(A))}function Gt(A){mt.equals(A)===!1&&(i.viewport(A.x,A.y,A.z,A.w),mt.copy(A))}function Ft(A,ot){let Pt=l.get(ot);Pt===void 0&&(Pt=new WeakMap,l.set(ot,Pt));let zt=Pt.get(A);zt===void 0&&(zt=i.getUniformBlockIndex(ot,A.name),Pt.set(A,zt))}function Y(A,ot){const zt=l.get(ot).get(A);c.get(ot)!==zt&&(i.uniformBlockBinding(ot,zt,A.__bindingPointIndex),c.set(ot,zt))}function St(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,et={},d={},u=new WeakMap,f=[],E=null,T=!1,m=null,p=null,R=null,U=null,g=null,y=null,_=null,v=new Xt(0,0,0),C=0,P=!1,M=null,O=null,b=null,L=null,w=null,_t.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:D,disable:B,bindFramebuffer:Z,drawBuffers:$,useProgram:it,setBlending:Tt,setMaterial:pt,setFlipSided:rt,setCullFace:st,setLineWidth:Ot,setPolygonOffset:ft,setScissorTest:Vt,activeTexture:se,bindTexture:re,unbindTexture:k,compressedTexImage2D:S,compressedTexImage3D:j,texImage2D:bt,texImage3D:ut,updateUBOMapping:Ft,uniformBlockBinding:Y,texStorage2D:dt,texStorage3D:Ct,texSubImage2D:q,texSubImage3D:at,compressedTexSubImage2D:nt,compressedTexSubImage3D:At,scissor:xt,viewport:Gt,reset:St}}function KE(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new de,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(k,S){return f?new OffscreenCanvas(k,S):Yr("canvas")}function T(k,S,j){let q=1;const at=re(k);if((at.width>j||at.height>j)&&(q=j/Math.max(at.width,at.height)),q<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const nt=Math.floor(q*at.width),At=Math.floor(q*at.height);d===void 0&&(d=E(nt,At));const dt=S?E(nt,At):d;return dt.width=nt,dt.height=At,dt.getContext("2d").drawImage(k,0,0,nt,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+nt+"x"+At+")."),dt}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),k;return k}function m(k){return k.generateMipmaps}function p(k){i.generateMipmap(k)}function R(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function U(k,S,j,q,at=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let nt=S;if(S===i.RED&&(j===i.FLOAT&&(nt=i.R32F),j===i.HALF_FLOAT&&(nt=i.R16F),j===i.UNSIGNED_BYTE&&(nt=i.R8)),S===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(nt=i.R8UI),j===i.UNSIGNED_SHORT&&(nt=i.R16UI),j===i.UNSIGNED_INT&&(nt=i.R32UI),j===i.BYTE&&(nt=i.R8I),j===i.SHORT&&(nt=i.R16I),j===i.INT&&(nt=i.R32I)),S===i.RG&&(j===i.FLOAT&&(nt=i.RG32F),j===i.HALF_FLOAT&&(nt=i.RG16F),j===i.UNSIGNED_BYTE&&(nt=i.RG8)),S===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(nt=i.RG8UI),j===i.UNSIGNED_SHORT&&(nt=i.RG16UI),j===i.UNSIGNED_INT&&(nt=i.RG32UI),j===i.BYTE&&(nt=i.RG8I),j===i.SHORT&&(nt=i.RG16I),j===i.INT&&(nt=i.RG32I)),S===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),j===i.UNSIGNED_INT&&(nt=i.RGB32UI),j===i.BYTE&&(nt=i.RGB8I),j===i.SHORT&&(nt=i.RGB16I),j===i.INT&&(nt=i.RGB32I)),S===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),j===i.UNSIGNED_INT&&(nt=i.RGBA32UI),j===i.BYTE&&(nt=i.RGBA8I),j===i.SHORT&&(nt=i.RGBA16I),j===i.INT&&(nt=i.RGBA32I)),S===i.RGB&&(j===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),S===i.RGBA){const At=at?Zr:ue.getTransfer(q);j===i.FLOAT&&(nt=i.RGBA32F),j===i.HALF_FLOAT&&(nt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(nt=At===pe?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function g(k,S){let j;return k?S===null||S===ki||S===Gs?j=i.DEPTH24_STENCIL8:S===yn?j=i.DEPTH32F_STENCIL8:S===Hs&&(j=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ki||S===Gs?j=i.DEPTH_COMPONENT24:S===yn?j=i.DEPTH_COMPONENT32F:S===Hs&&(j=i.DEPTH_COMPONENT16),j}function y(k,S){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==ln&&k.minFilter!==Dn?Math.log2(Math.max(S.width,S.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?S.mipmaps.length:1}function _(k){const S=k.target;S.removeEventListener("dispose",_),C(S),S.isVideoTexture&&h.delete(S)}function v(k){const S=k.target;S.removeEventListener("dispose",v),M(S)}function C(k){const S=n.get(k);if(S.__webglInit===void 0)return;const j=k.source,q=u.get(j);if(q){const at=q[S.__cacheKey];at.usedTimes--,at.usedTimes===0&&P(k),Object.keys(q).length===0&&u.delete(j)}n.remove(k)}function P(k){const S=n.get(k);i.deleteTexture(S.__webglTexture);const j=k.source,q=u.get(j);delete q[S.__cacheKey],o.memory.textures--}function M(k){const S=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let at=0;at<S.__webglFramebuffer[q].length;at++)i.deleteFramebuffer(S.__webglFramebuffer[q][at]);else i.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)i.deleteFramebuffer(S.__webglFramebuffer[q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const j=k.textures;for(let q=0,at=j.length;q<at;q++){const nt=n.get(j[q]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(j[q])}n.remove(k)}let O=0;function b(){O=0}function L(){const k=O;return k>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+s.maxTextures),O+=1,k}function w(k){const S=[];return S.push(k.wrapS),S.push(k.wrapT),S.push(k.wrapR||0),S.push(k.magFilter),S.push(k.minFilter),S.push(k.anisotropy),S.push(k.internalFormat),S.push(k.format),S.push(k.type),S.push(k.generateMipmaps),S.push(k.premultiplyAlpha),S.push(k.flipY),S.push(k.unpackAlignment),S.push(k.colorSpace),S.join()}function J(k,S){const j=n.get(k);if(k.isVideoTexture&&Vt(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&j.__version!==k.version){const q=k.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(j,k,S);return}}else k.isExternalTexture&&(j.__webglTexture=k.sourceTexture?k.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+S)}function G(k,S){const j=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&j.__version!==k.version){Q(j,k,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+S)}function tt(k,S){const j=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&j.__version!==k.version){Q(j,k,S);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+S)}function z(k,S){const j=n.get(k);if(k.version>0&&j.__version!==k.version){D(j,k,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+S)}const V={[ca]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[la]:i.MIRRORED_REPEAT},et={[ln]:i.NEAREST,[lu]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[io]:i.LINEAR_MIPMAP_NEAREST,[vi]:i.LINEAR_MIPMAP_LINEAR},K={[fu]:i.NEVER,[gu]:i.ALWAYS,[pu]:i.LESS,[Eh]:i.LEQUAL,[mu]:i.EQUAL,[Ru]:i.GEQUAL,[Eu]:i.GREATER,[Tu]:i.NOTEQUAL};function Rt(k,S){if(S.type===yn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Dn||S.magFilter===io||S.magFilter===rr||S.magFilter===vi||S.minFilter===Dn||S.minFilter===io||S.minFilter===rr||S.minFilter===vi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,V[S.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,V[S.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,V[S.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,et[S.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,et[S.minFilter]),S.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,K[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===ln||S.minFilter!==rr&&S.minFilter!==vi||S.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(k,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function _t(k,S){let j=!1;k.__webglInit===void 0&&(k.__webglInit=!0,S.addEventListener("dispose",_));const q=S.source;let at=u.get(q);at===void 0&&(at={},u.set(q,at));const nt=w(S);if(nt!==k.__cacheKey){at[nt]===void 0&&(at[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,j=!0),at[nt].usedTimes++;const At=at[k.__cacheKey];At!==void 0&&(at[k.__cacheKey].usedTimes--,At.usedTimes===0&&P(S)),k.__cacheKey=nt,k.__webglTexture=at[nt].texture}return j}function mt(k,S,j){return Math.floor(Math.floor(k/j)/S)}function ht(k,S,j,q){const nt=k.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,j,q,S.data);else{nt.sort((ut,xt)=>ut.start-xt.start);let At=0;for(let ut=1;ut<nt.length;ut++){const xt=nt[At],Gt=nt[ut],Ft=xt.start+xt.count,Y=mt(Gt.start,S.width,4),St=mt(xt.start,S.width,4);Gt.start<=Ft+1&&Y===St&&mt(Gt.start+Gt.count-1,S.width,4)===Y?xt.count=Math.max(xt.count,Gt.start+Gt.count-xt.start):(++At,nt[At]=Gt)}nt.length=At+1;const dt=i.getParameter(i.UNPACK_ROW_LENGTH),Ct=i.getParameter(i.UNPACK_SKIP_PIXELS),bt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let ut=0,xt=nt.length;ut<xt;ut++){const Gt=nt[ut],Ft=Math.floor(Gt.start/4),Y=Math.ceil(Gt.count/4),St=Ft%S.width,A=Math.floor(Ft/S.width),ot=Y,Pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,St),i.pixelStorei(i.UNPACK_SKIP_ROWS,A),e.texSubImage2D(i.TEXTURE_2D,0,St,A,ot,Pt,j,q,S.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),i.pixelStorei(i.UNPACK_SKIP_ROWS,bt)}}function Q(k,S,j){let q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=i.TEXTURE_3D);const at=_t(k,S),nt=S.source;e.bindTexture(q,k.__webglTexture,i.TEXTURE0+j);const At=n.get(nt);if(nt.version!==At.__version||at===!0){e.activeTexture(i.TEXTURE0+j);const dt=ue.getPrimaries(ue.workingColorSpace),Ct=S.colorSpace===ni?null:ue.getPrimaries(S.colorSpace),bt=S.colorSpace===ni||dt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);let ut=T(S.image,!1,s.maxTextureSize);ut=se(S,ut);const xt=r.convert(S.format,S.colorSpace),Gt=r.convert(S.type);let Ft=U(S.internalFormat,xt,Gt,S.colorSpace,S.isVideoTexture);Rt(q,S);let Y;const St=S.mipmaps,A=S.isVideoTexture!==!0,ot=At.__version===void 0||at===!0,Pt=nt.dataReady,zt=y(S,ut);if(S.isDepthTexture)Ft=g(S.format===Zs,S.type),ot&&(A?e.texStorage2D(i.TEXTURE_2D,1,Ft,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Ft,ut.width,ut.height,0,xt,Gt,null));else if(S.isDataTexture)if(St.length>0){A&&ot&&e.texStorage2D(i.TEXTURE_2D,zt,Ft,St[0].width,St[0].height);for(let Et=0,ct=St.length;Et<ct;Et++)Y=St[Et],A?Pt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Y.width,Y.height,xt,Gt,Y.data):e.texImage2D(i.TEXTURE_2D,Et,Ft,Y.width,Y.height,0,xt,Gt,Y.data);S.generateMipmaps=!1}else A?(ot&&e.texStorage2D(i.TEXTURE_2D,zt,Ft,ut.width,ut.height),Pt&&ht(S,ut,xt,Gt)):e.texImage2D(i.TEXTURE_2D,0,Ft,ut.width,ut.height,0,xt,Gt,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){A&&ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,Ft,St[0].width,St[0].height,ut.depth);for(let Et=0,ct=St.length;Et<ct;Et++)if(Y=St[Et],S.format!==gn)if(xt!==null)if(A){if(Pt)if(S.layerUpdates.size>0){const Lt=Xc(Y.width,Y.height,S.format,S.type);for(const Zt of S.layerUpdates){const fe=Y.data.subarray(Zt*Lt/Y.data.BYTES_PER_ELEMENT,(Zt+1)*Lt/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,Zt,Y.width,Y.height,1,xt,fe)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Y.width,Y.height,ut.depth,xt,Y.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,Ft,Y.width,Y.height,ut.depth,0,Y.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else A?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,Y.width,Y.height,ut.depth,xt,Gt,Y.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,Ft,Y.width,Y.height,ut.depth,0,xt,Gt,Y.data)}else{A&&ot&&e.texStorage2D(i.TEXTURE_2D,zt,Ft,St[0].width,St[0].height);for(let Et=0,ct=St.length;Et<ct;Et++)Y=St[Et],S.format!==gn?xt!==null?A?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,Y.width,Y.height,xt,Y.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,Ft,Y.width,Y.height,0,Y.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):A?Pt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,Y.width,Y.height,xt,Gt,Y.data):e.texImage2D(i.TEXTURE_2D,Et,Ft,Y.width,Y.height,0,xt,Gt,Y.data)}else if(S.isDataArrayTexture)if(A){if(ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,zt,Ft,ut.width,ut.height,ut.depth),Pt)if(S.layerUpdates.size>0){const Et=Xc(ut.width,ut.height,S.format,S.type);for(const ct of S.layerUpdates){const Lt=ut.data.subarray(ct*Et/ut.data.BYTES_PER_ELEMENT,(ct+1)*Et/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,ut.width,ut.height,1,xt,Gt,Lt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,xt,Gt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,ut.width,ut.height,ut.depth,0,xt,Gt,ut.data);else if(S.isData3DTexture)A?(ot&&e.texStorage3D(i.TEXTURE_3D,zt,Ft,ut.width,ut.height,ut.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,xt,Gt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,ut.width,ut.height,ut.depth,0,xt,Gt,ut.data);else if(S.isFramebufferTexture){if(ot)if(A)e.texStorage2D(i.TEXTURE_2D,zt,Ft,ut.width,ut.height);else{let Et=ut.width,ct=ut.height;for(let Lt=0;Lt<zt;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,Ft,Et,ct,0,xt,Gt,null),Et>>=1,ct>>=1}}else if(St.length>0){if(A&&ot){const Et=re(St[0]);e.texStorage2D(i.TEXTURE_2D,zt,Ft,Et.width,Et.height)}for(let Et=0,ct=St.length;Et<ct;Et++)Y=St[Et],A?Pt&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,xt,Gt,Y):e.texImage2D(i.TEXTURE_2D,Et,Ft,xt,Gt,Y);S.generateMipmaps=!1}else if(A){if(ot){const Et=re(ut);e.texStorage2D(i.TEXTURE_2D,zt,Ft,Et.width,Et.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Gt,ut)}else e.texImage2D(i.TEXTURE_2D,0,Ft,xt,Gt,ut);m(S)&&p(q),At.__version=nt.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function D(k,S,j){if(S.image.length!==6)return;const q=_t(k,S),at=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+j);const nt=n.get(at);if(at.version!==nt.__version||q===!0){e.activeTexture(i.TEXTURE0+j);const At=ue.getPrimaries(ue.workingColorSpace),dt=S.colorSpace===ni?null:ue.getPrimaries(S.colorSpace),Ct=S.colorSpace===ni||At===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);const bt=S.isCompressedTexture||S.image[0].isCompressedTexture,ut=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let ct=0;ct<6;ct++)!bt&&!ut?xt[ct]=T(S.image[ct],!0,s.maxCubemapSize):xt[ct]=ut?S.image[ct].image:S.image[ct],xt[ct]=se(S,xt[ct]);const Gt=xt[0],Ft=r.convert(S.format,S.colorSpace),Y=r.convert(S.type),St=U(S.internalFormat,Ft,Y,S.colorSpace),A=S.isVideoTexture!==!0,ot=nt.__version===void 0||q===!0,Pt=at.dataReady;let zt=y(S,Gt);Rt(i.TEXTURE_CUBE_MAP,S);let Et;if(bt){A&&ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,St,Gt.width,Gt.height);for(let ct=0;ct<6;ct++){Et=xt[ct].mipmaps;for(let Lt=0;Lt<Et.length;Lt++){const Zt=Et[Lt];S.format!==gn?Ft!==null?A?Pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,0,0,Zt.width,Zt.height,Ft,Zt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,St,Zt.width,Zt.height,0,Zt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):A?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,0,0,Zt.width,Zt.height,Ft,Y,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt,St,Zt.width,Zt.height,0,Ft,Y,Zt.data)}}}else{if(Et=S.mipmaps,A&&ot){Et.length>0&&zt++;const ct=re(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,zt,St,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(ut){A?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,xt[ct].width,xt[ct].height,Ft,Y,xt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,St,xt[ct].width,xt[ct].height,0,Ft,Y,xt[ct].data);for(let Lt=0;Lt<Et.length;Lt++){const fe=Et[Lt].image[ct].image;A?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,0,0,fe.width,fe.height,Ft,Y,fe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,St,fe.width,fe.height,0,Ft,Y,fe.data)}}else{A?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ft,Y,xt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,St,Ft,Y,xt[ct]);for(let Lt=0;Lt<Et.length;Lt++){const Zt=Et[Lt];A?Pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,0,0,Ft,Y,Zt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Lt+1,St,Ft,Y,Zt.image[ct])}}}m(S)&&p(i.TEXTURE_CUBE_MAP),nt.__version=at.version,S.onUpdate&&S.onUpdate(S)}k.__version=S.version}function B(k,S,j,q,at,nt){const At=r.convert(j.format,j.colorSpace),dt=r.convert(j.type),Ct=U(j.internalFormat,At,dt,j.colorSpace),bt=n.get(S),ut=n.get(j);if(ut.__renderTarget=S,!bt.__hasExternalTextures){const xt=Math.max(1,S.width>>nt),Gt=Math.max(1,S.height>>nt);at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?e.texImage3D(at,nt,Ct,xt,Gt,S.depth,0,At,dt,null):e.texImage2D(at,nt,Ct,xt,Gt,0,At,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,k),ft(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,at,ut.__webglTexture,0,Ot(S)):(at===i.TEXTURE_2D||at>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,at,ut.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Z(k,S,j){if(i.bindRenderbuffer(i.RENDERBUFFER,k),S.depthBuffer){const q=S.depthTexture,at=q&&q.isDepthTexture?q.type:null,nt=g(S.stencilBuffer,at),At=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=Ot(S);ft(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,nt,S.width,S.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,nt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,k)}else{const q=S.textures;for(let at=0;at<q.length;at++){const nt=q[at],At=r.convert(nt.format,nt.colorSpace),dt=r.convert(nt.type),Ct=U(nt.internalFormat,At,dt,nt.colorSpace),bt=Ot(S);j&&ft(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Ct,S.width,S.height):ft(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,Ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function $(k,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,k),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),J(S.depthTexture,0);const at=q.__webglTexture,nt=Ot(S);if(S.depthTexture.format===Js)ft(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,at,0);else if(S.depthTexture.format===Zs)ft(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function it(k){const S=n.get(k),j=k.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==k.depthTexture){const q=k.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const at=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",at)};q.addEventListener("dispose",at),S.__depthDisposeCallback=at}S.__boundDepthTexture=q}if(k.depthTexture&&!S.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");const q=k.texture.mipmaps;q&&q.length>0?$(S.__webglFramebuffer[0],k):$(S.__webglFramebuffer,k)}else if(j){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=i.createRenderbuffer(),Z(S.__webglDepthbuffer[q],k,!1);else{const at=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}else{const q=k.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Z(S.__webglDepthbuffer,k,!1);else{const at=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,nt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(k,S,j){const q=n.get(k);S!==void 0&&B(q.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&it(k)}function N(k){const S=k.texture,j=n.get(k),q=n.get(S);k.addEventListener("dispose",v);const at=k.textures,nt=k.isWebGLCubeRenderTarget===!0,At=at.length>1;if(At||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=S.version,o.memory.textures++),nt){j.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){j.__webglFramebuffer[dt]=[];for(let Ct=0;Ct<S.mipmaps.length;Ct++)j.__webglFramebuffer[dt][Ct]=i.createFramebuffer()}else j.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){j.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)j.__webglFramebuffer[dt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(At)for(let dt=0,Ct=at.length;dt<Ct;dt++){const bt=n.get(at[dt]);bt.__webglTexture===void 0&&(bt.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&ft(k)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let dt=0;dt<at.length;dt++){const Ct=at[dt];j.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[dt]);const bt=r.convert(Ct.format,Ct.colorSpace),ut=r.convert(Ct.type),xt=U(Ct.internalFormat,bt,ut,Ct.colorSpace,k.isXRRenderTarget===!0),Gt=Ot(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,xt,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,j.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Z(j.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Rt(i.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)B(j.__webglFramebuffer[dt][Ct],k,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Ct);else B(j.__webglFramebuffer[dt],k,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(S)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let dt=0,Ct=at.length;dt<Ct;dt++){const bt=at[dt],ut=n.get(bt);let xt=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(xt=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,ut.__webglTexture),Rt(xt,bt),B(j.__webglFramebuffer,k,bt,i.COLOR_ATTACHMENT0+dt,xt,0),m(bt)&&p(xt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(dt=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),Rt(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let Ct=0;Ct<S.mipmaps.length;Ct++)B(j.__webglFramebuffer[Ct],k,S,i.COLOR_ATTACHMENT0,dt,Ct);else B(j.__webglFramebuffer,k,S,i.COLOR_ATTACHMENT0,dt,0);m(S)&&p(dt),e.unbindTexture()}k.depthBuffer&&it(k)}function Tt(k){const S=k.textures;for(let j=0,q=S.length;j<q;j++){const at=S[j];if(m(at)){const nt=R(k),At=n.get(at).__webglTexture;e.bindTexture(nt,At),p(nt),e.unbindTexture()}}}const pt=[],rt=[];function st(k){if(k.samples>0){if(ft(k)===!1){const S=k.textures,j=k.width,q=k.height;let at=i.COLOR_BUFFER_BIT;const nt=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(k),dt=S.length>1;if(dt)for(let bt=0;bt<S.length;bt++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);const Ct=k.texture.mipmaps;Ct&&Ct.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let bt=0;bt<S.length;bt++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(at|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(at|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);const ut=n.get(S[bt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ut,0)}i.blitFramebuffer(0,0,j,q,0,0,j,q,at,i.NEAREST),c===!0&&(pt.length=0,rt.length=0,pt.push(i.COLOR_ATTACHMENT0+bt),k.depthBuffer&&k.resolveDepthBuffer===!1&&(pt.push(nt),rt.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let bt=0;bt<S.length;bt++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,At.__webglColorRenderbuffer[bt]);const ut=n.get(S[bt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){const S=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ot(k){return Math.min(s.maxSamples,k.samples)}function ft(k){const S=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Vt(k){const S=o.render.frame;h.get(k)!==S&&(h.set(k,S),k.update())}function se(k,S){const j=k.colorSpace,q=k.format,at=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||j!==us&&j!==ni&&(ue.getTransfer(j)===pe?(q!==gn||at!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),S}function re(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=b,this.setTexture2D=J,this.setTexture2DArray=G,this.setTexture3D=tt,this.setTextureCube=z,this.rebindTextures=gt,this.setupRenderTarget=N,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=it,this.setupFrameBufferTexture=B,this.useMultisampledRTT=ft}function $E(i,t){function e(n,s=ni){let r;const o=ue.getTransfer(s);if(n===Nn)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$a)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ch)return i.BYTE;if(n===lh)return i.SHORT;if(n===Hs)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===Ks)return i.HALF_FLOAT;if(n===uh)return i.ALPHA;if(n===fh)return i.RGB;if(n===gn)return i.RGBA;if(n===Js)return i.DEPTH_COMPONENT;if(n===Zs)return i.DEPTH_STENCIL;if(n===qa)return i.RED;if(n===tc)return i.RED_INTEGER;if(n===ph)return i.RG;if(n===ec)return i.RG_INTEGER;if(n===nc)return i.RGBA_INTEGER;if(n===Cr||n===br||n===Qr||n===zr)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Cr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Cr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ha||n===da||n===ua||n===fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ua)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pa||n===ma||n===Ea)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pa||n===ma)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ea)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ta||n===Ra||n===ga||n===Sa||n===Pa||n===Ma||n===xa||n===Ua||n===_a||n===va||n===Da||n===ya||n===ka||n===Na)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ta)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ra)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ga)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ma)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ua)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===_a)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===va)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ya)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ka)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Na)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oa||n===Aa||n===Ca)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oa)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Aa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ca)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ba||n===Qa||n===za||n===wa)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ba)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wa)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const qE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tT=`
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

}`;class eT{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Dh(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Hn({vertexShader:qE,fragmentShader:tT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new me(new tr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class nT extends ps{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,E=null;const T=typeof XRWebGLBinding<"u",m=new eT,p={},R=e.getContextAttributes();let U=null,g=null;const y=[],_=[],v=new de;let C=null;const P=new dn;P.viewport=new xe;const M=new dn;M.viewport=new xe;const O=[P,M],b=new Mf;let L=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let D=y[Q];return D===void 0&&(D=new _o,y[Q]=D),D.getTargetRaySpace()},this.getControllerGrip=function(Q){let D=y[Q];return D===void 0&&(D=new _o,y[Q]=D),D.getGripSpace()},this.getHand=function(Q){let D=y[Q];return D===void 0&&(D=new _o,y[Q]=D),D.getHandSpace()};function J(Q){const D=_.indexOf(Q.inputSource);if(D===-1)return;const B=y[D];B!==void 0&&(B.update(Q.inputSource,Q.frame,l||o),B.dispatchEvent({type:Q.type,data:Q.inputSource}))}function G(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",tt);for(let Q=0;Q<y.length;Q++){const D=_[Q];D!==null&&(_[Q]=null,y[Q].disconnect(D))}L=null,w=null,m.reset();for(const Q in p)delete p[Q];t.setRenderTarget(U),f=null,u=null,d=null,s=null,g=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(v.width,v.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&T&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(U=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",G),s.addEventListener("inputsourceschange",tt),R.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(v),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let B=null,Z=null,$=null;R.depth&&($=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,B=R.stencil?Zs:Js,Z=R.stencil?Gs:ki);const it={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(it),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),g=new Ni(u.textureWidth,u.textureHeight,{format:gn,type:Nn,depthTexture:new vh(u.textureWidth,u.textureHeight,Z,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{const B={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,B),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new Ni(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Nn,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function tt(Q){for(let D=0;D<Q.removed.length;D++){const B=Q.removed[D],Z=_.indexOf(B);Z>=0&&(_[Z]=null,y[Z].disconnect(B))}for(let D=0;D<Q.added.length;D++){const B=Q.added[D];let Z=_.indexOf(B);if(Z===-1){for(let it=0;it<y.length;it++)if(it>=_.length){_.push(B),Z=it;break}else if(_[it]===null){_[it]=B,Z=it;break}if(Z===-1)break}const $=y[Z];$&&$.connect(B)}}const z=new H,V=new H;function et(Q,D,B){z.setFromMatrixPosition(D.matrixWorld),V.setFromMatrixPosition(B.matrixWorld);const Z=z.distanceTo(V),$=D.projectionMatrix.elements,it=B.projectionMatrix.elements,gt=$[14]/($[10]-1),N=$[14]/($[10]+1),Tt=($[9]+1)/$[5],pt=($[9]-1)/$[5],rt=($[8]-1)/$[0],st=(it[8]+1)/it[0],Ot=gt*rt,ft=gt*st,Vt=Z/(-rt+st),se=Vt*-rt;if(D.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(se),Q.translateZ(Vt),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),$[10]===-1)Q.projectionMatrix.copy(D.projectionMatrix),Q.projectionMatrixInverse.copy(D.projectionMatrixInverse);else{const re=gt+Vt,k=N+Vt,S=Ot-se,j=ft+(Z-se),q=Tt*N/k*re,at=pt*N/k*re;Q.projectionMatrix.makePerspective(S,j,q,at,re,k),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function K(Q,D){D===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(D.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let D=Q.near,B=Q.far;m.texture!==null&&(m.depthNear>0&&(D=m.depthNear),m.depthFar>0&&(B=m.depthFar)),b.near=M.near=P.near=D,b.far=M.far=P.far=B,(L!==b.near||w!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,w=b.far),b.layers.mask=Q.layers.mask|6,P.layers.mask=b.layers.mask&3,M.layers.mask=b.layers.mask&5;const Z=Q.parent,$=b.cameras;K(b,Z);for(let it=0;it<$.length;it++)K($[it],Z);$.length===2?et(b,P,M):b.projectionMatrix.copy(P.projectionMatrix),Rt(Q,b,Z)};function Rt(Q,D,B){B===null?Q.matrix.copy(D.matrixWorld):(Q.matrix.copy(B.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(D.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(D.projectionMatrix),Q.projectionMatrixInverse.copy(D.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ws*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(Q){c=Q,u!==null&&(u.fixedFoveation=Q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(b)},this.getCameraTexture=function(Q){return p[Q]};let _t=null;function mt(Q,D){if(h=D.getViewerPose(l||o),E=D,h!==null){const B=h.views;f!==null&&(t.setRenderTargetFramebuffer(g,f.framebuffer),t.setRenderTarget(g));let Z=!1;B.length!==b.cameras.length&&(b.cameras.length=0,Z=!0);for(let N=0;N<B.length;N++){const Tt=B[N];let pt=null;if(f!==null)pt=f.getViewport(Tt);else{const st=d.getViewSubImage(u,Tt);pt=st.viewport,N===0&&(t.setRenderTargetTextures(g,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(g))}let rt=O[N];rt===void 0&&(rt=new dn,rt.layers.enable(N),rt.viewport=new xe,O[N]=rt),rt.matrix.fromArray(Tt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(Tt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(pt.x,pt.y,pt.width,pt.height),N===0&&(b.matrix.copy(rt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Z===!0&&b.cameras.push(rt)}const $=s.enabledFeatures;if($&&$.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){d=n.getBinding();const N=d.getDepthInformation(B[0]);N&&N.isValid&&N.texture&&m.init(N,s.renderState)}if($&&$.includes("camera-access")&&T){t.state.unbindTexture(),d=n.getBinding();for(let N=0;N<B.length;N++){const Tt=B[N].camera;if(Tt){let pt=p[Tt];pt||(pt=new Dh,p[Tt]=pt);const rt=d.getCameraImage(Tt);pt.sourceTexture=rt}}}}for(let B=0;B<y.length;B++){const Z=_[B],$=y[B];Z!==null&&$!==void 0&&$.update(Z,D,l||o)}_t&&_t(Q,D),D.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:D}),E=null}const ht=new Oh;ht.setAnimationLoop(mt),this.setAnimationLoop=function(Q){_t=Q},this.dispose=function(){}}}const mi=new On,iT=new Re;function sT(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,R,U,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,g)):p.isMeshMatcapMaterial?(r(m,p),E(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),T(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,R,U):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===We&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===We&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const R=t.get(p),U=R.envMap,g=R.envMapRotation;U&&(m.envMap.value=U,mi.copy(g),mi.x*=-1,mi.y*=-1,mi.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(iT.makeRotationFromEuler(mi)),m.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,R,U){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*R,m.scale.value=U*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,R){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=R.texture,m.transmissionSamplerSize.value.set(R.width,R.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function E(m,p){p.matcap&&(m.matcap.value=p.matcap)}function T(m,p){const R=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(R.matrixWorld),m.nearDistance.value=R.shadow.camera.near,m.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function rT(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(R,U){const g=U.program;n.uniformBlockBinding(R,g)}function l(R,U){let g=s[R.id];g===void 0&&(E(R),g=h(R),s[R.id]=g,R.addEventListener("dispose",m));const y=U.program;n.updateUBOMapping(R,y);const _=t.render.frame;r[R.id]!==_&&(u(R),r[R.id]=_)}function h(R){const U=d();R.__bindingPointIndex=U;const g=i.createBuffer(),y=R.__size,_=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,y,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,U,g),g}function d(){for(let R=0;R<a;R++)if(o.indexOf(R)===-1)return o.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(R){const U=s[R.id],g=R.uniforms,y=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let _=0,v=g.length;_<v;_++){const C=Array.isArray(g[_])?g[_]:[g[_]];for(let P=0,M=C.length;P<M;P++){const O=C[P];if(f(O,_,P,y)===!0){const b=O.__offset,L=Array.isArray(O.value)?O.value:[O.value];let w=0;for(let J=0;J<L.length;J++){const G=L[J],tt=T(G);typeof G=="number"||typeof G=="boolean"?(O.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,b+w,O.__data)):G.isMatrix3?(O.__data[0]=G.elements[0],O.__data[1]=G.elements[1],O.__data[2]=G.elements[2],O.__data[3]=0,O.__data[4]=G.elements[3],O.__data[5]=G.elements[4],O.__data[6]=G.elements[5],O.__data[7]=0,O.__data[8]=G.elements[6],O.__data[9]=G.elements[7],O.__data[10]=G.elements[8],O.__data[11]=0):(G.toArray(O.__data,w),w+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,b,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(R,U,g,y){const _=R.value,v=U+"_"+g;if(y[v]===void 0)return typeof _=="number"||typeof _=="boolean"?y[v]=_:y[v]=_.clone(),!0;{const C=y[v];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return y[v]=_,!0}else if(C.equals(_)===!1)return C.copy(_),!0}return!1}function E(R){const U=R.uniforms;let g=0;const y=16;for(let v=0,C=U.length;v<C;v++){const P=Array.isArray(U[v])?U[v]:[U[v]];for(let M=0,O=P.length;M<O;M++){const b=P[M],L=Array.isArray(b.value)?b.value:[b.value];for(let w=0,J=L.length;w<J;w++){const G=L[w],tt=T(G),z=g%y,V=z%tt.boundary,et=z+V;g+=V,et!==0&&y-et<tt.storage&&(g+=y-et),b.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=g,g+=tt.storage}}}const _=g%y;return _>0&&(g+=y-_),R.__size=g,R.__cache={},this}function T(R){const U={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(U.boundary=4,U.storage=4):R.isVector2?(U.boundary=8,U.storage=8):R.isVector3||R.isColor?(U.boundary=16,U.storage=12):R.isVector4?(U.boundary=16,U.storage=16):R.isMatrix3?(U.boundary=48,U.storage=48):R.isMatrix4?(U.boundary=64,U.storage=64):R.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R),U}function m(R){const U=R.target;U.removeEventListener("dispose",m);const g=o.indexOf(U.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(s[U.id]),delete s[U.id],delete r[U.id]}function p(){for(const R in s)i.deleteBuffer(s[R]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class oT{constructor(t={}){const{canvas:e=zu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const E=new Uint32Array(4),T=new Int32Array(4);let m=null,p=null;const R=[],U=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const g=this;let y=!1;this._outputColorSpace=cn;let _=0,v=0,C=null,P=-1,M=null;const O=new xe,b=new xe;let L=null;const w=new Xt(0);let J=0,G=e.width,tt=e.height,z=1,V=null,et=null;const K=new xe(0,0,G,tt),Rt=new xe(0,0,G,tt);let _t=!1;const mt=new oc;let ht=!1,Q=!1;const D=new Re,B=new H,Z=new xe,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let it=!1;function gt(){return C===null?z:1}let N=n;function Tt(x,F){return e.getContext(x,F)}try{const x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ya}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",zt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),N===null){const F="webgl2";if(N=Tt(F,x),N===null)throw Tt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let pt,rt,st,Ot,ft,Vt,se,re,k,S,j,q,at,nt,At,dt,Ct,bt,ut,xt,Gt,Ft,Y,St;function A(){pt=new Em(N),pt.init(),Ft=new $E(N,pt),rt=new lm(N,pt,t,Ft),st=new XE(N,pt),rt.reversedDepthBuffer&&u&&st.buffers.depth.setReversed(!0),Ot=new gm(N),ft=new wE,Vt=new KE(N,pt,st,ft,rt,Ft,Ot),se=new dm(g),re=new mm(g),k=new _f(N),Y=new am(N,k),S=new Tm(N,k,Ot,Y),j=new Pm(N,S,k,Ot),ut=new Sm(N,rt,Vt),dt=new hm(ft),q=new zE(g,se,re,pt,rt,Y,dt),at=new sT(g,ft),nt=new LE,At=new GE(pt),bt=new om(g,se,re,st,j,f,c),Ct=new WE(g,j,rt),St=new rT(N,Ot,rt,st),xt=new cm(N,pt,Ot),Gt=new Rm(N,pt,Ot),Ot.programs=q.programs,g.capabilities=rt,g.extensions=pt,g.properties=ft,g.renderLists=nt,g.shadowMap=Ct,g.state=st,g.info=Ot}A();const ot=new nT(g,N);this.xr=ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const x=pt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=pt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(x){x!==void 0&&(z=x,this.setSize(G,tt,!1))},this.getSize=function(x){return x.set(G,tt)},this.setSize=function(x,F,W=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=x,tt=F,e.width=Math.floor(x*z),e.height=Math.floor(F*z),W===!0&&(e.style.width=x+"px",e.style.height=F+"px"),this.setViewport(0,0,x,F)},this.getDrawingBufferSize=function(x){return x.set(G*z,tt*z).floor()},this.setDrawingBufferSize=function(x,F,W){G=x,tt=F,z=W,e.width=Math.floor(x*W),e.height=Math.floor(F*W),this.setViewport(0,0,x,F)},this.getCurrentViewport=function(x){return x.copy(O)},this.getViewport=function(x){return x.copy(K)},this.setViewport=function(x,F,W,X){x.isVector4?K.set(x.x,x.y,x.z,x.w):K.set(x,F,W,X),st.viewport(O.copy(K).multiplyScalar(z).round())},this.getScissor=function(x){return x.copy(Rt)},this.setScissor=function(x,F,W,X){x.isVector4?Rt.set(x.x,x.y,x.z,x.w):Rt.set(x,F,W,X),st.scissor(b.copy(Rt).multiplyScalar(z).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(x){st.setScissorTest(_t=x)},this.setOpaqueSort=function(x){V=x},this.setTransparentSort=function(x){et=x},this.getClearColor=function(x){return x.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(x=!0,F=!0,W=!0){let X=0;if(x){let I=!1;if(C!==null){const lt=C.texture.format;I=lt===nc||lt===ec||lt===tc}if(I){const lt=C.texture.type,Mt=lt===Nn||lt===ki||lt===Hs||lt===Gs||lt===Ka||lt===$a,yt=bt.getClearColor(),kt=bt.getClearAlpha(),jt=yt.r,Nt=yt.g,vt=yt.b;Mt?(E[0]=jt,E[1]=Nt,E[2]=vt,E[3]=kt,N.clearBufferuiv(N.COLOR,0,E)):(T[0]=jt,T[1]=Nt,T[2]=vt,T[3]=kt,N.clearBufferiv(N.COLOR,0,T))}else X|=N.COLOR_BUFFER_BIT}F&&(X|=N.DEPTH_BUFFER_BIT),W&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",zt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),bt.dispose(),nt.dispose(),At.dispose(),ft.dispose(),se.dispose(),re.dispose(),j.dispose(),Y.dispose(),St.dispose(),q.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",be),ot.removeEventListener("sessionend",Cn),$e.stop()};function Pt(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function zt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;const x=Ot.autoReset,F=Ct.enabled,W=Ct.autoUpdate,X=Ct.needsUpdate,I=Ct.type;A(),Ot.autoReset=x,Ct.enabled=F,Ct.autoUpdate=W,Ct.needsUpdate=X,Ct.type=I}function Et(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function ct(x){const F=x.target;F.removeEventListener("dispose",ct),Lt(F)}function Lt(x){Zt(x),ft.remove(x)}function Zt(x){const F=ft.get(x).programs;F!==void 0&&(F.forEach(function(W){q.releaseProgram(W)}),x.isShaderMaterial&&q.releaseShaderCache(x))}this.renderBufferDirect=function(x,F,W,X,I,lt){F===null&&(F=$);const Mt=I.isMesh&&I.matrixWorld.determinant()<0,yt=gs(x,F,W,X,I);st.setMaterial(X,Mt);let kt=W.index,jt=1;if(X.wireframe===!0){if(kt=S.getWireframeAttribute(W),kt===void 0)return;jt=2}const Nt=W.drawRange,vt=W.attributes.position;let Jt=Nt.start*jt,Kt=(Nt.start+Nt.count)*jt;lt!==null&&(Jt=Math.max(Jt,lt.start*jt),Kt=Math.min(Kt,(lt.start+lt.count)*jt)),kt!==null?(Jt=Math.max(Jt,0),Kt=Math.min(Kt,kt.count)):vt!=null&&(Jt=Math.max(Jt,0),Kt=Math.min(Kt,vt.count));const te=Kt-Jt;if(te<0||te===1/0)return;Y.setup(I,X,yt,W,kt);let Yt,$t=xt;if(kt!==null&&(Yt=k.get(kt),$t=Gt,$t.setIndex(Yt)),I.isMesh)X.wireframe===!0?(st.setLineWidth(X.wireframeLinewidth*gt()),$t.setMode(N.LINES)):$t.setMode(N.TRIANGLES);else if(I.isLine){let Qt=X.linewidth;Qt===void 0&&(Qt=1),st.setLineWidth(Qt*gt()),I.isLineSegments?$t.setMode(N.LINES):I.isLineLoop?$t.setMode(N.LINE_LOOP):$t.setMode(N.LINE_STRIP)}else I.isPoints?$t.setMode(N.POINTS):I.isSprite&&$t.setMode(N.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),$t.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(pt.get("WEBGL_multi_draw"))$t.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const Qt=I._multiDrawStarts,oe=I._multiDrawCounts,qt=I._multiDrawCount,ge=kt?k.get(kt).bytesPerElement:1,rn=ft.get(X).currentProgram.getUniforms();for(let Ee=0;Ee<qt;Ee++)rn.setValue(N,"_gl_DrawID",Ee),$t.render(Qt[Ee]/ge,oe[Ee])}else if(I.isInstancedMesh)$t.renderInstances(Jt,te,I.count);else if(W.isInstancedBufferGeometry){const Qt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,oe=Math.min(W.instanceCount,Qt);$t.renderInstances(Jt,te,oe)}else $t.render(Jt,te)};function fe(x,F,W){x.transparent===!0&&x.side===vn&&x.forceSinglePass===!1?(x.side=We,x.needsUpdate=!0,wi(x,F,W),x.side=ci,x.needsUpdate=!0,wi(x,F,W),x.side=vn):wi(x,F,W)}this.compile=function(x,F,W=null){W===null&&(W=x),p=At.get(W),p.init(F),U.push(p),W.traverseVisible(function(I){I.isLight&&I.layers.test(F.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),x!==W&&x.traverseVisible(function(I){I.isLight&&I.layers.test(F.layers)&&(p.pushLight(I),I.castShadow&&p.pushShadow(I))}),p.setupLights();const X=new Set;return x.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const lt=I.material;if(lt)if(Array.isArray(lt))for(let Mt=0;Mt<lt.length;Mt++){const yt=lt[Mt];fe(yt,W,I),X.add(yt)}else fe(lt,W,I),X.add(lt)}),p=U.pop(),X},this.compileAsync=function(x,F,W=null){const X=this.compile(x,F,W);return new Promise(I=>{function lt(){if(X.forEach(function(Mt){ft.get(Mt).currentProgram.isReady()&&X.delete(Mt)}),X.size===0){I(x);return}setTimeout(lt,10)}pt.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let le=null;function _e(x){le&&le(x)}function be(){$e.stop()}function Cn(){$e.start()}const $e=new Oh;$e.setAnimationLoop(_e),typeof self<"u"&&$e.setContext(self),this.setAnimationLoop=function(x){le=x,ot.setAnimationLoop(x),x===null?$e.stop():$e.start()},ot.addEventListener("sessionstart",be),ot.addEventListener("sessionend",Cn),this.render=function(x,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(F),F=ot.getCamera()),x.isScene===!0&&x.onBeforeRender(g,x,F,C),p=At.get(x,U.length),p.init(F),U.push(p),D.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),mt.setFromProjectionMatrix(D,kn,F.reversedDepth),Q=this.localClippingEnabled,ht=dt.init(this.clippingPlanes,Q),m=nt.get(x,R.length),m.init(),R.push(m),ot.enabled===!0&&ot.isPresenting===!0){const lt=g.xr.getDepthSensingMesh();lt!==null&&Pn(lt,F,-1/0,g.sortObjects)}Pn(x,F,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(V,et),it=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,it&&bt.addToRenderList(m,x),this.info.render.frame++,ht===!0&&dt.beginShadows();const W=p.state.shadowsArray;Ct.render(W,x,F),ht===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,I=m.transmissive;if(p.setupLights(),F.isArrayCamera){const lt=F.cameras;if(I.length>0)for(let Mt=0,yt=lt.length;Mt<yt;Mt++){const kt=lt[Mt];li(X,I,x,kt)}it&&bt.render(x);for(let Mt=0,yt=lt.length;Mt<yt;Mt++){const kt=lt[Mt];Qe(m,x,kt,kt.viewport)}}else I.length>0&&li(X,I,x,F),it&&bt.render(x),Qe(m,x,F);C!==null&&v===0&&(Vt.updateMultisampleRenderTarget(C),Vt.updateRenderTargetMipmap(C)),x.isScene===!0&&x.onAfterRender(g,x,F),Y.resetDefaultState(),P=-1,M=null,U.pop(),U.length>0?(p=U[U.length-1],ht===!0&&dt.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,R.pop(),R.length>0?m=R[R.length-1]:m=null};function Pn(x,F,W,X){if(x.visible===!1)return;if(x.layers.test(F.layers)){if(x.isGroup)W=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(F);else if(x.isLight)p.pushLight(x),x.castShadow&&p.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||mt.intersectsSprite(x)){X&&Z.setFromMatrixPosition(x.matrixWorld).applyMatrix4(D);const Mt=j.update(x),yt=x.material;yt.visible&&m.push(x,Mt,yt,W,Z.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||mt.intersectsObject(x))){const Mt=j.update(x),yt=x.material;if(X&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Z.copy(x.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Z.copy(Mt.boundingSphere.center)),Z.applyMatrix4(x.matrixWorld).applyMatrix4(D)),Array.isArray(yt)){const kt=Mt.groups;for(let jt=0,Nt=kt.length;jt<Nt;jt++){const vt=kt[jt],Jt=yt[vt.materialIndex];Jt&&Jt.visible&&m.push(x,Mt,Jt,W,Z.z,vt)}}else yt.visible&&m.push(x,Mt,yt,W,Z.z,null)}}const lt=x.children;for(let Mt=0,yt=lt.length;Mt<yt;Mt++)Pn(lt[Mt],F,W,X)}function Qe(x,F,W,X){const I=x.opaque,lt=x.transmissive,Mt=x.transparent;p.setupLightsView(W),ht===!0&&dt.setGlobalState(g.clippingPlanes,W),X&&st.viewport(O.copy(X)),I.length>0&&Mn(I,F,W),lt.length>0&&Mn(lt,F,W),Mt.length>0&&Mn(Mt,F,W),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function li(x,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ni(1,1,{generateMipmaps:!0,type:pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float")?Ks:Nn,minFilter:vi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ue.workingColorSpace}));const lt=p.state.transmissionRenderTarget[X.id],Mt=X.viewport||O;lt.setSize(Mt.z*g.transmissionResolutionScale,Mt.w*g.transmissionResolutionScale);const yt=g.getRenderTarget(),kt=g.getActiveCubeFace(),jt=g.getActiveMipmapLevel();g.setRenderTarget(lt),g.getClearColor(w),J=g.getClearAlpha(),J<1&&g.setClearColor(16777215,.5),g.clear(),it&&bt.render(W);const Nt=g.toneMapping;g.toneMapping=oi;const vt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ht===!0&&dt.setGlobalState(g.clippingPlanes,X),Mn(x,W,X),Vt.updateMultisampleRenderTarget(lt),Vt.updateRenderTargetMipmap(lt),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Kt=0,te=F.length;Kt<te;Kt++){const Yt=F[Kt],$t=Yt.object,Qt=Yt.geometry,oe=Yt.material,qt=Yt.group;if(oe.side===vn&&$t.layers.test(X.layers)){const ge=oe.side;oe.side=We,oe.needsUpdate=!0,er($t,W,X,Qt,oe,qt),oe.side=ge,oe.needsUpdate=!0,Jt=!0}}Jt===!0&&(Vt.updateMultisampleRenderTarget(lt),Vt.updateRenderTargetMipmap(lt))}g.setRenderTarget(yt,kt,jt),g.setClearColor(w,J),vt!==void 0&&(X.viewport=vt),g.toneMapping=Nt}function Mn(x,F,W){const X=F.isScene===!0?F.overrideMaterial:null;for(let I=0,lt=x.length;I<lt;I++){const Mt=x[I],yt=Mt.object,kt=Mt.geometry,jt=Mt.group;let Nt=Mt.material;Nt.allowOverride===!0&&X!==null&&(Nt=X),yt.layers.test(W.layers)&&er(yt,F,W,kt,Nt,jt)}}function er(x,F,W,X,I,lt){x.onBeforeRender(g,F,W,X,I,lt),x.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),I.onBeforeRender(g,F,W,X,x,lt),I.transparent===!0&&I.side===vn&&I.forceSinglePass===!1?(I.side=We,I.needsUpdate=!0,g.renderBufferDirect(W,F,X,I,x,lt),I.side=ci,I.needsUpdate=!0,g.renderBufferDirect(W,F,X,I,x,lt),I.side=vn):g.renderBufferDirect(W,F,X,I,x,lt),x.onAfterRender(g,F,W,X,I,lt)}function wi(x,F,W){F.isScene!==!0&&(F=$);const X=ft.get(x),I=p.state.lights,lt=p.state.shadowsArray,Mt=I.state.version,yt=q.getParameters(x,I.state,lt,F,W),kt=q.getProgramCacheKey(yt);let jt=X.programs;X.environment=x.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(x.isMeshStandardMaterial?re:se).get(x.envMap||X.environment),X.envMapRotation=X.environment!==null&&x.envMap===null?F.environmentRotation:x.envMapRotation,jt===void 0&&(x.addEventListener("dispose",ct),jt=new Map,X.programs=jt);let Nt=jt.get(kt);if(Nt!==void 0){if(X.currentProgram===Nt&&X.lightsStateVersion===Mt)return ir(x,yt),Nt}else yt.uniforms=q.getUniforms(x),x.onBeforeCompile(yt,g),Nt=q.acquireProgram(yt,kt),jt.set(kt,Nt),X.uniforms=yt.uniforms;const vt=X.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(vt.clippingPlanes=dt.uniform),ir(x,yt),X.needsLights=wt(x),X.lightsStateVersion=Mt,X.needsLights&&(vt.ambientLightColor.value=I.state.ambient,vt.lightProbe.value=I.state.probe,vt.directionalLights.value=I.state.directional,vt.directionalLightShadows.value=I.state.directionalShadow,vt.spotLights.value=I.state.spot,vt.spotLightShadows.value=I.state.spotShadow,vt.rectAreaLights.value=I.state.rectArea,vt.ltc_1.value=I.state.rectAreaLTC1,vt.ltc_2.value=I.state.rectAreaLTC2,vt.pointLights.value=I.state.point,vt.pointLightShadows.value=I.state.pointShadow,vt.hemisphereLights.value=I.state.hemi,vt.directionalShadowMap.value=I.state.directionalShadowMap,vt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,vt.spotShadowMap.value=I.state.spotShadowMap,vt.spotLightMatrix.value=I.state.spotLightMatrix,vt.spotLightMap.value=I.state.spotLightMap,vt.pointShadowMap.value=I.state.pointShadowMap,vt.pointShadowMatrix.value=I.state.pointShadowMatrix),X.currentProgram=Nt,X.uniformsList=null,Nt}function nr(x){if(x.uniformsList===null){const F=x.currentProgram.getUniforms();x.uniformsList=wr.seqWithValue(F.seq,x.uniforms)}return x.uniformsList}function ir(x,F){const W=ft.get(x);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function gs(x,F,W,X,I){F.isScene!==!0&&(F=$),Vt.resetTextureUnits();const lt=F.fog,Mt=X.isMeshStandardMaterial?F.environment:null,yt=C===null?g.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:us,kt=(X.isMeshStandardMaterial?re:se).get(X.envMap||Mt),jt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Nt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),vt=!!W.morphAttributes.position,Jt=!!W.morphAttributes.normal,Kt=!!W.morphAttributes.color;let te=oi;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(te=g.toneMapping);const Yt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,$t=Yt!==void 0?Yt.length:0,Qt=ft.get(X),oe=p.state.lights;if(ht===!0&&(Q===!0||x!==M)){const Ae=x===M&&X.id===P;dt.setState(X,x,Ae)}let qt=!1;X.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==oe.state.version||Qt.outputColorSpace!==yt||I.isBatchedMesh&&Qt.batching===!1||!I.isBatchedMesh&&Qt.batching===!0||I.isBatchedMesh&&Qt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Qt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Qt.instancing===!1||!I.isInstancedMesh&&Qt.instancing===!0||I.isSkinnedMesh&&Qt.skinning===!1||!I.isSkinnedMesh&&Qt.skinning===!0||I.isInstancedMesh&&Qt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Qt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Qt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Qt.instancingMorph===!1&&I.morphTexture!==null||Qt.envMap!==kt||X.fog===!0&&Qt.fog!==lt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==dt.numPlanes||Qt.numIntersection!==dt.numIntersection)||Qt.vertexAlphas!==jt||Qt.vertexTangents!==Nt||Qt.morphTargets!==vt||Qt.morphNormals!==Jt||Qt.morphColors!==Kt||Qt.toneMapping!==te||Qt.morphTargetsCount!==$t)&&(qt=!0):(qt=!0,Qt.__version=X.version);let ge=Qt.currentProgram;qt===!0&&(ge=wi(X,F,I));let rn=!1,Ee=!1,Gn=!1;const Te=ge.getUniforms(),Fe=Qt.uniforms;if(st.useProgram(ge.program)&&(rn=!0,Ee=!0,Gn=!0),X.id!==P&&(P=X.id,Ee=!0),rn||M!==x){st.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Te.setValue(N,"projectionMatrix",x.projectionMatrix),Te.setValue(N,"viewMatrix",x.matrixWorldInverse);const ze=Te.map.cameraPosition;ze!==void 0&&ze.setValue(N,B.setFromMatrixPosition(x.matrixWorld)),rt.logarithmicDepthBuffer&&Te.setValue(N,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Te.setValue(N,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,Ee=!0,Gn=!0)}if(I.isSkinnedMesh){Te.setOptional(N,I,"bindMatrix"),Te.setOptional(N,I,"bindMatrixInverse");const Ae=I.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),Te.setValue(N,"boneTexture",Ae.boneTexture,Vt))}I.isBatchedMesh&&(Te.setOptional(N,I,"batchingTexture"),Te.setValue(N,"batchingTexture",I._matricesTexture,Vt),Te.setOptional(N,I,"batchingIdTexture"),Te.setValue(N,"batchingIdTexture",I._indirectTexture,Vt),Te.setOptional(N,I,"batchingColorTexture"),I._colorsTexture!==null&&Te.setValue(N,"batchingColorTexture",I._colorsTexture,Vt));const qe=W.morphAttributes;if((qe.position!==void 0||qe.normal!==void 0||qe.color!==void 0)&&ut.update(I,W,ge),(Ee||Qt.receiveShadow!==I.receiveShadow)&&(Qt.receiveShadow=I.receiveShadow,Te.setValue(N,"receiveShadow",I.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Fe.envMap.value=kt,Fe.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Fe.envMapIntensity.value=F.environmentIntensity),Ee&&(Te.setValue(N,"toneMappingExposure",g.toneMappingExposure),Qt.needsLights&&Ss(Fe,Gn),lt&&X.fog===!0&&at.refreshFogUniforms(Fe,lt),at.refreshMaterialUniforms(Fe,X,z,tt,p.state.transmissionRenderTarget[x.id]),wr.upload(N,nr(Qt),Fe,Vt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(wr.upload(N,nr(Qt),Fe,Vt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Te.setValue(N,"center",I.center),Te.setValue(N,"modelViewMatrix",I.modelViewMatrix),Te.setValue(N,"normalMatrix",I.normalMatrix),Te.setValue(N,"modelMatrix",I.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Ae=X.uniformsGroups;for(let ze=0,Ps=Ae.length;ze<Ps;ze++){const xn=Ae[ze];St.update(xn,ge),St.bind(xn,ge)}}return ge}function Ss(x,F){x.ambientLightColor.needsUpdate=F,x.lightProbe.needsUpdate=F,x.directionalLights.needsUpdate=F,x.directionalLightShadows.needsUpdate=F,x.pointLights.needsUpdate=F,x.pointLightShadows.needsUpdate=F,x.spotLights.needsUpdate=F,x.spotLightShadows.needsUpdate=F,x.rectAreaLights.needsUpdate=F,x.hemisphereLights.needsUpdate=F}function wt(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return v},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(x,F,W){const X=ft.get(x);X.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ft.get(x.texture).__webglTexture=F,ft.get(x.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:W,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,F){const W=ft.get(x);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};const Ht=N.createFramebuffer();this.setRenderTarget=function(x,F=0,W=0){C=x,_=F,v=W;let X=!0,I=null,lt=!1,Mt=!1;if(x){const kt=ft.get(x);if(kt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(kt.__webglFramebuffer===void 0)Vt.setupRenderTarget(x);else if(kt.__hasExternalTextures)Vt.rebindTextures(x,ft.get(x.texture).__webglTexture,ft.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const vt=x.depthTexture;if(kt.__boundDepthTexture!==vt){if(vt!==null&&ft.has(vt)&&(x.width!==vt.image.width||x.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Vt.setupDepthRenderbuffer(x)}}const jt=x.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Mt=!0);const Nt=ft.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Nt[F])?I=Nt[F][W]:I=Nt[F],lt=!0):x.samples>0&&Vt.useMultisampledRTT(x)===!1?I=ft.get(x).__webglMultisampledFramebuffer:Array.isArray(Nt)?I=Nt[W]:I=Nt,O.copy(x.viewport),b.copy(x.scissor),L=x.scissorTest}else O.copy(K).multiplyScalar(z).floor(),b.copy(Rt).multiplyScalar(z).floor(),L=_t;if(W!==0&&(I=Ht),st.bindFramebuffer(N.FRAMEBUFFER,I)&&X&&st.drawBuffers(x,I),st.viewport(O),st.scissor(b),st.setScissorTest(L),lt){const kt=ft.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+F,kt.__webglTexture,W)}else if(Mt){const kt=F;for(let jt=0;jt<x.textures.length;jt++){const Nt=ft.get(x.textures[jt]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+jt,Nt.__webglTexture,W,kt)}}else if(x!==null&&W!==0){const kt=ft.get(x.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,kt.__webglTexture,W)}P=-1},this.readRenderTargetPixels=function(x,F,W,X,I,lt,Mt,yt=0){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=ft.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Mt!==void 0&&(kt=kt[Mt]),kt){st.bindFramebuffer(N.FRAMEBUFFER,kt);try{const jt=x.textures[yt],Nt=jt.format,vt=jt.type;if(!rt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=x.width-X&&W>=0&&W<=x.height-I&&(x.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt),N.readPixels(F,W,X,I,Ft.convert(Nt),Ft.convert(vt),lt))}finally{const jt=C!==null?ft.get(C).__webglFramebuffer:null;st.bindFramebuffer(N.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(x,F,W,X,I,lt,Mt,yt=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=ft.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Mt!==void 0&&(kt=kt[Mt]),kt)if(F>=0&&F<=x.width-X&&W>=0&&W<=x.height-I){st.bindFramebuffer(N.FRAMEBUFFER,kt);const jt=x.textures[yt],Nt=jt.format,vt=jt.type;if(!rt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Jt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Jt),N.bufferData(N.PIXEL_PACK_BUFFER,lt.byteLength,N.STREAM_READ),x.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+yt),N.readPixels(F,W,X,I,Ft.convert(Nt),Ft.convert(vt),0);const Kt=C!==null?ft.get(C).__webglFramebuffer:null;st.bindFramebuffer(N.FRAMEBUFFER,Kt);const te=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await wu(N,te,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Jt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,lt),N.deleteBuffer(Jt),N.deleteSync(te),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,F=null,W=0){const X=Math.pow(2,-W),I=Math.floor(x.image.width*X),lt=Math.floor(x.image.height*X),Mt=F!==null?F.x:0,yt=F!==null?F.y:0;Vt.setTexture2D(x,0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,Mt,yt,I,lt),st.unbindTexture()};const ne=N.createFramebuffer(),he=N.createFramebuffer();this.copyTextureToTexture=function(x,F,W=null,X=null,I=0,lt=null){lt===null&&(I!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),lt=I,I=0):lt=0);let Mt,yt,kt,jt,Nt,vt,Jt,Kt,te;const Yt=x.isCompressedTexture?x.mipmaps[lt]:x.image;if(W!==null)Mt=W.max.x-W.min.x,yt=W.max.y-W.min.y,kt=W.isBox3?W.max.z-W.min.z:1,jt=W.min.x,Nt=W.min.y,vt=W.isBox3?W.min.z:0;else{const qe=Math.pow(2,-I);Mt=Math.floor(Yt.width*qe),yt=Math.floor(Yt.height*qe),x.isDataArrayTexture?kt=Yt.depth:x.isData3DTexture?kt=Math.floor(Yt.depth*qe):kt=1,jt=0,Nt=0,vt=0}X!==null?(Jt=X.x,Kt=X.y,te=X.z):(Jt=0,Kt=0,te=0);const $t=Ft.convert(F.format),Qt=Ft.convert(F.type);let oe;F.isData3DTexture?(Vt.setTexture3D(F,0),oe=N.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Vt.setTexture2DArray(F,0),oe=N.TEXTURE_2D_ARRAY):(Vt.setTexture2D(F,0),oe=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,F.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,F.unpackAlignment);const qt=N.getParameter(N.UNPACK_ROW_LENGTH),ge=N.getParameter(N.UNPACK_IMAGE_HEIGHT),rn=N.getParameter(N.UNPACK_SKIP_PIXELS),Ee=N.getParameter(N.UNPACK_SKIP_ROWS),Gn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Yt.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Yt.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,jt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Nt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,vt);const Te=x.isDataArrayTexture||x.isData3DTexture,Fe=F.isDataArrayTexture||F.isData3DTexture;if(x.isDepthTexture){const qe=ft.get(x),Ae=ft.get(F),ze=ft.get(qe.__renderTarget),Ps=ft.get(Ae.__renderTarget);st.bindFramebuffer(N.READ_FRAMEBUFFER,ze.__webglFramebuffer),st.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ps.__webglFramebuffer);for(let xn=0;xn<kt;xn++)Te&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ft.get(x).__webglTexture,I,vt+xn),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ft.get(F).__webglTexture,lt,te+xn)),N.blitFramebuffer(jt,Nt,Mt,yt,Jt,Kt,Mt,yt,N.DEPTH_BUFFER_BIT,N.NEAREST);st.bindFramebuffer(N.READ_FRAMEBUFFER,null),st.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(I!==0||x.isRenderTargetTexture||ft.has(x)){const qe=ft.get(x),Ae=ft.get(F);st.bindFramebuffer(N.READ_FRAMEBUFFER,ne),st.bindFramebuffer(N.DRAW_FRAMEBUFFER,he);for(let ze=0;ze<kt;ze++)Te?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,qe.__webglTexture,I,vt+ze):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,qe.__webglTexture,I),Fe?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ae.__webglTexture,lt,te+ze):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Ae.__webglTexture,lt),I!==0?N.blitFramebuffer(jt,Nt,Mt,yt,Jt,Kt,Mt,yt,N.COLOR_BUFFER_BIT,N.NEAREST):Fe?N.copyTexSubImage3D(oe,lt,Jt,Kt,te+ze,jt,Nt,Mt,yt):N.copyTexSubImage2D(oe,lt,Jt,Kt,jt,Nt,Mt,yt);st.bindFramebuffer(N.READ_FRAMEBUFFER,null),st.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Fe?x.isDataTexture||x.isData3DTexture?N.texSubImage3D(oe,lt,Jt,Kt,te,Mt,yt,kt,$t,Qt,Yt.data):F.isCompressedArrayTexture?N.compressedTexSubImage3D(oe,lt,Jt,Kt,te,Mt,yt,kt,$t,Yt.data):N.texSubImage3D(oe,lt,Jt,Kt,te,Mt,yt,kt,$t,Qt,Yt):x.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,lt,Jt,Kt,Mt,yt,$t,Qt,Yt.data):x.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,lt,Jt,Kt,Yt.width,Yt.height,$t,Yt.data):N.texSubImage2D(N.TEXTURE_2D,lt,Jt,Kt,Mt,yt,$t,Qt,Yt);N.pixelStorei(N.UNPACK_ROW_LENGTH,qt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ge),N.pixelStorei(N.UNPACK_SKIP_PIXELS,rn),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ee),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Gn),lt===0&&F.generateMipmaps&&N.generateMipmap(oe),st.unbindTexture()},this.initRenderTarget=function(x){ft.get(x).__webglFramebuffer===void 0&&Vt.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Vt.setTextureCube(x,0):x.isData3DTexture?Vt.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Vt.setTexture2DArray(x,0):Vt.setTexture2D(x,0),st.unbindTexture()},this.resetState=function(){_=0,v=0,C=null,st.reset(),Y.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}}const ce={world:{size:39e3,bound:18500,seaLevel:0,terrainStep:8,seed:1968,chunkSize:256,viewRadius:1160,colliderRadius:110,fogNear:260,fogFar:1120},sky:{zenith:3108024,horizon:13820393,haze:14272932,sunDisc:16774360,cloudLit:16776178,cloudShadow:10465990,coverage:.22,cirrus:.14,altitude:1500,thickness:1e3,wind:[.0055,.003],extinction:.0038,lightAbsorb:2.5,lightStep:300,hazeStrength:.5},player:{walkSpeed:1.95,runSpeed:4.8,jumpVelocity:6.2,gravity:-24,fallGravityMultiplier:1.25,lowJumpGravityMultiplier:1.35,turnRate:12,flySpeed:16.7,flySprint:33.3,flyClimb:9},look:{maxYaw:1.5,maxPitchDown:.6,torsoShare:.22,torsoMax:.3,neckShare:.36,neckPitchShare:.35,yawRate:8,pitchRate:9},camera:{distance:5.6,minDistance:3,maxDistance:12,pitch:.18,pitchMin:-.9,pitchMax:1.15,eyeHeight:1.6,shoulder:.22,collisionPad:.25},network:{snapshotRate:20,inputRate:30,interpolation:10},hud:{radarRange:110,radarHz:24,bannerSeconds:3.2,subtitleSeconds:4.6}},aT=[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"},{urls:"stun:stun2.l.google.com:19302"}];class cT{constructor(t,e){this.canvas=t,this.sensitivity=e;const n=(l,h)=>{const d=h;window.addEventListener(l,d),this.disposers.push(()=>window.removeEventListener(l,d))};n("keydown",l=>{this.enabled&&(l.code==="Space"&&l.preventDefault(),!l.repeat&&l.code==="Space"&&(this.state.jumpQueued=!0),!l.repeat&&l.code==="F2"&&(l.preventDefault(),this.state.flyQueued=!0),this.keys.add(l.code))}),n("keyup",l=>this.keys.delete(l.code)),n("blur",()=>this.keys.clear());const s=(l,h)=>{const d=h;t.addEventListener(l,d),this.disposers.push(()=>t.removeEventListener(l,d))};s("pointerdown",l=>{if(this.enabled){l.pointerType==="mouse"&&!this.pointerLocked&&this.requestLock(),this.draggingPointer=l.pointerId,this.lastDrag={x:l.clientX,y:l.clientY};try{t.setPointerCapture(l.pointerId)}catch{}}}),s("pointermove",l=>{if(this.enabled){if(this.pointerLocked){this.cameraDrag.x+=(l.movementX||0)*this.sensitivity,this.cameraDrag.y+=(l.movementY||0)*this.sensitivity;return}this.draggingPointer===l.pointerId&&(this.cameraDrag.x+=(l.clientX-this.lastDrag.x)*this.sensitivity,this.cameraDrag.y+=(l.clientY-this.lastDrag.y)*this.sensitivity,this.lastDrag={x:l.clientX,y:l.clientY})}});const r=l=>{this.draggingPointer===l.pointerId&&(this.draggingPointer=null)};s("pointerup",r),s("pointercancel",r);const a=l=>{this.enabled&&(l.preventDefault(),this.cameraZoom+=Math.sign(l.deltaY))};t.addEventListener("wheel",a,{passive:!1}),this.disposers.push(()=>t.removeEventListener("wheel",a));const c=()=>{const l=document,h=(l.pointerLockElement??l.webkitPointerLockElement)===t;if(h!==this.pointerLocked){if(this.pointerLocked=h,this.cameraDrag.x=0,this.cameraDrag.y=0,h){if(this.draggingPointer!==null)try{t.releasePointerCapture?.(this.draggingPointer)}catch{}this.draggingPointer=null}for(const d of[...this.lockListeners])d(h)}};document.addEventListener("pointerlockchange",c),document.addEventListener("webkitpointerlockchange",c),this.disposers.push(()=>{document.removeEventListener("pointerlockchange",c),document.removeEventListener("webkitpointerlockchange",c)})}canvas;sensitivity;state={moveX:0,moveZ:0,run:!1,jumpQueued:!1,jumpHeld:!1,descend:!1,flyQueued:!1};touch={x:0,y:0,run:!1,jumpQueued:!1,jumpHeld:!1};cameraDrag={x:0,y:0};cameraZoom=0;pointerLocked=!1;enabled=!0;pauseQueued=!1;keys=new Set;disposers=[];draggingPointer=null;lastDrag={x:0,y:0};lockListeners=[];padPausePrev=!1;requestLock(){if(this.pointerLocked||!this.enabled)return;const t=this.canvas;try{const e=typeof t.requestPointerLock=="function"?t.requestPointerLock():t.webkitRequestPointerLock?.();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}exitLock(){if(!this.pointerLocked)return;const t=document;try{typeof t.exitPointerLock=="function"?t.exitPointerLock():t.webkitExitPointerLock?.()}catch{}}onLockChange(t){return this.lockListeners.push(t),()=>{const e=this.lockListeners.indexOf(t);e>=0&&this.lockListeners.splice(e,1)}}setEnabled(t){this.enabled=t,t?this.padPausePrev=!0:(this.keys.clear(),this.draggingPointer=null,this.cameraDrag.x=0,this.cameraDrag.y=0,this.cameraZoom=0,this.touch.x=0,this.touch.y=0,this.touch.run=!1,this.touch.jumpQueued=!1,this.touch.jumpHeld=!1,this.state.moveX=0,this.state.moveZ=0,this.state.run=!1,this.state.jumpQueued=!1,this.state.jumpHeld=!1,this.state.descend=!1,this.state.flyQueued=!1,this.pauseQueued=!1)}poll(t,e){const n=this.keys;let s=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyS")||n.has("ArrowDown")?1:0)-(n.has("KeyW")||n.has("ArrowUp")?1:0);const o=navigator.getGamepads?.()[0]??navigator.getGamepads?.().find(Boolean);if(o){const l=u=>Math.abs(u)<.18?0:u;s+=l(o.axes[0]??0),r+=l(o.axes[1]??0);const h=l(o.axes[2]??0),d=l(o.axes[3]??0);(h||d)&&e(h*240*t*this.sensitivity,d*240*t*this.sensitivity),o.buttons[0]?.pressed&&(this.state.jumpQueued=!0)}const a=!!o?.buttons[9]?.pressed;a&&!this.padPausePrev&&(this.pauseQueued=!0),this.padPausePrev=a,s+=this.touch.x,r+=this.touch.y;const c=Math.hypot(s,r);c>1&&(s/=c,r/=c),this.state.moveX=s,this.state.moveZ=r,this.state.run=n.has("ShiftLeft")||n.has("ShiftRight")||this.touch.run||!!o?.buttons[7]?.pressed,this.touch.jumpQueued&&(this.state.jumpQueued=!0,this.touch.jumpQueued=!1),this.state.jumpHeld=n.has("Space")||this.touch.jumpHeld||!!o?.buttons[0]?.pressed,this.state.descend=n.has("KeyC")||n.has("ControlLeft")||n.has("ControlRight"),(this.cameraDrag.x||this.cameraDrag.y)&&(e(this.cameraDrag.x,this.cameraDrag.y),this.cameraDrag.x=0,this.cameraDrag.y=0)}consumeJump(){const t=this.state.jumpQueued;return this.state.jumpQueued=!1,t}consumeFly(){const t=this.state.flyQueued;return this.state.flyQueued=!1,t}consumePause(){const t=this.pauseQueued;return this.pauseQueued=!1,t}dispose(){this.exitLock(),this.disposers.forEach(t=>t()),this.disposers=[],this.lockListeners=[]}}class lT{constructor(t,e){this.input=e,this.root=document.createElement("div"),this.root.className="touch-controls",this.root.innerHTML=`
      <div class="joy-base"><div class="joy-knob"></div></div>
      <div class="touch-btns">
        <button class="tbtn tbtn-run" aria-label="Run">RUN</button>
        <button class="tbtn tbtn-jump" aria-label="Jump">JUMP</button>
      </div>`,t.appendChild(this.root);const n=this.root.querySelector(".joy-base");this.knob=this.root.querySelector(".joy-knob"),this.runBtn=this.root.querySelector(".tbtn-run");const s=u=>Math.max(12,u.width*.3),r=(u,f)=>{this.knob.style.transform=`translate(calc(-50% + ${u}px), calc(-50% + ${f}px))`},o=u=>{const f=n.getBoundingClientRect(),E=s(f);let T=u.clientX-(f.left+f.width/2),m=u.clientY-(f.top+f.height/2);const p=Math.hypot(T,m);p>E&&(T=T/p*E,m=m/p*E),r(T,m),this.input.touch.x=T/E,this.input.touch.y=m/E},a=u=>{this.joyId===u&&(this.joyId=null,this.input.touch.x=0,this.input.touch.y=0,r(0,0))},c=(u,f,E)=>{u.addEventListener(f,E),this.disposers.push(()=>u.removeEventListener(f,E))};c(n,"pointerdown",u=>{this.joyId=u.pointerId,n.setPointerCapture(u.pointerId),o(u)}),c(n,"pointermove",u=>{this.joyId===u.pointerId&&o(u)}),c(n,"pointerup",u=>a(u.pointerId)),c(n,"pointercancel",u=>a(u.pointerId)),c(this.runBtn,"pointerdown",u=>{u.preventDefault(),this.input.touch.run=!0,this.runBtn.classList.add("active")});const l=()=>{this.input.touch.run=!1,this.runBtn.classList.remove("active")};c(this.runBtn,"pointerup",l),c(this.runBtn,"pointercancel",l),c(this.runBtn,"pointerleave",l);const h=this.root.querySelector(".tbtn-jump");c(h,"pointerdown",u=>{u.preventDefault(),this.input.touch.jumpQueued=!0,this.input.touch.jumpHeld=!0});const d=()=>{this.input.touch.jumpHeld=!1};c(h,"pointerup",d),c(h,"pointercancel",d),c(h,"pointerleave",d),this.root.addEventListener("contextmenu",u=>u.preventDefault())}input;root;disposers=[];knob;runBtn;joyId=null;setEnabled(t){t||(this.joyId=null,this.input.touch.x=0,this.input.touch.y=0,this.input.touch.run=!1,this.input.touch.jumpHeld=!1,this.input.touch.jumpQueued=!1,this.knob.style.transform="translate(-50%, -50%)",this.runBtn.classList.remove("active")),this.root.style.display=t?"":"none"}dispose(){this.disposers.forEach(t=>t()),this.root.remove()}}function zh(i,t,e,n){const s=Math.sin(e),r=Math.cos(e);return n.set(-t*s-i*r,0,-t*r+i*s),n.lengthSq()>1&&n.normalize(),n}function Pl(i,t,e,n,s,r,o,a){const l=a.base??0,h=a.minX-.02,d=a.maxX+.02,u=l-.02,f=a.height+.02,E=a.minZ-.02,T=a.maxZ+.02;let m=0,p=o;const R=(U,g,y,_)=>{if(Math.abs(g)<1e-9)return U>=y&&U<=_;let v=(y-U)/g,C=(_-U)/g;if(v>C){const P=v;v=C,C=P}return v>m&&(m=v),C<p&&(p=C),m<=p};return!R(i,n,h,d)||!R(t,s,u,f)||!R(e,r,E,T)?1/0:m}class hT{yaw=Math.PI;pitch=ce.camera.pitch;distance=ce.camera.distance;colliders;groundAt;pos=new H;look=new H;desiredPos=new H;desiredLook=new H;constructor(t=[],e=null){this.colliders=t,this.groundAt=e}applyDrag(t,e){this.yaw-=t*.005,this.pitch=ii.clamp(this.pitch+e*.005,ce.camera.pitchMin,ce.camera.pitchMax)}applyZoom(t){this.distance=ii.clamp(this.distance+t*.9,ce.camera.minDistance,ce.camera.maxDistance)}reset(){this.yaw=Math.PI,this.pitch=ce.camera.pitch,this.distance=ce.camera.distance}moveToWorld(t,e,n){return zh(t,e,this.yaw,n)}update(t,e,n,s=!1){const r=ce.camera,o=Math.cos(this.pitch),a=Math.sin(this.pitch),c=Math.sin(this.yaw),l=Math.cos(this.yaw),h=-l,d=c,u=e.y+r.eyeHeight,f=t,E=f.isPerspectiveCamera?f.aspect:16/9,T=f.isPerspectiveCamera?ii.degToRad(f.fov):Math.PI/3,m=Math.tan(T*.5),p=r.shoulder*ii.clamp((E-.35)/1.15,.4,1);let R=this.distance;for(let g=0;g<3;g++){const y=R*o*m*E;let _=p*y;const v=e.x,C=e.z;if(this.colliders.length&&_>1e-4){let ht=1/0;for(const Q of this.colliders){const D=Pl(v,u,C,h,0,d,_,Q);D<ht&&(ht=D)}ht<_&&(_=Math.max(0,ht-r.collisionPad))}const P=v+h*_,M=C+d*_,O=P-c*o*R;let b=u+a*R;const L=M-l*o*R;let w=u;const J=Math.max(.4,ce.world.seaLevel+.3,this.groundAt?this.groundAt(O,L)+.45:.4);if(b<J&&(w+=J-b,b=J),this.desiredLook.set(P,w,M),this.desiredPos.set(O,b,L),this.colliders.length===0)break;const G=O-P,tt=b-w,z=L-M,V=Math.hypot(G,tt,z);if(V<1e-6)break;const et=G/V,K=tt/V,Rt=z/V;let _t=1/0;for(const ht of this.colliders){const Q=Pl(P,w,M,et,K,Rt,V,ht);Q<_t&&(_t=Q)}if(_t>=V)break;const mt=Math.max(.05,_t-r.collisionPad);if(mt>=R-1e-4)break;R=mt}const U=R<this.distance-.01;s?(this.pos.copy(this.desiredPos),this.look.copy(this.desiredLook)):(this.pos.lerp(this.desiredPos,U?1:1-Math.exp(-12*n)),this.look.lerp(this.desiredLook,1-Math.exp(-18*n))),t.position.copy(this.pos),t.lookAt(this.look)}}const je=120,dT=[[-19500,-9e3],[-12e3,-7700],[-9e3,-6800],[-7e3,-6050],[-6e3,-5600],[-4800,-5450],[-3800,-4800],[-2800,-4050],[-1800,-3250],[-1e3,-2750],[0,-1750],[1500,-1120],[3200,-750],[4600,-560],[5600,-600],[6300,-850],[7500,-1300],[8400,-1380],[9800,-1e3],[10800,-650],[13e3,50],[16e3,550],[19500,900]];function Xe(i){const t=dT,e=t.length;if(i<=t[0][0]){const[d,u]=t[0],[f,E]=t[1];return u+(i-d)/(f-d)*(E-u)}if(i>=t[e-1][0]){const[d,u]=t[e-2],[f,E]=t[e-1];return E+(i-f)/(f-d)*(E-u)}let n=0;for(;n<e-2&&t[n+1][0]<i;)n++;const s=t[Math.max(0,n-1)],r=t[n],o=t[n+1],a=t[Math.min(e-1,n+2)],c=(i-r[0])/(o[0]-r[0]),l=c*c,h=l*c;return .5*(2*r[1]+(-s[1]+o[1])*c+(2*s[1]-5*r[1]+4*o[1]-a[1])*l+(-s[1]+3*r[1]-3*o[1]+a[1])*h)}const Bn={x:10,z:60,yaw:Math.PI},bo={x:0,z:42,clear:222},uT=4.7,An=[{id:"tahrir",name:"Tahrir Square",x:0,z:0,radius:320,elevation:4.74,style:"civic",block:96,angle:0,density:.55,lots:2,blurb:"The beating heart of east Baghdad — Freedom Monument and the plaza where every patrol starts."},{id:"saadoon",name:"Al-Saadoon",x:960,z:640,radius:1060,elevation:4.74,style:"midrise",block:92,angle:.06,density:.82,blurb:"Commercial quarter east of Tahrir Square — mid-rise offices, cafés and busy cross streets."},{id:"rusafa",name:"Rusafa",x:-1488,z:-1225,radius:1850,elevation:4.76,style:"old",block:58,angle:.1,density:.86,blurb:"Historic east-bank quarter of Abbasid palaces, book markets and narrow shaded lanes."},{id:"karkh",name:"Al-Karkh",x:-2418,z:1447,radius:2350,elevation:4.78,style:"civic",block:120,angle:0,density:.6,lots:1,blurb:"West-bank government quarter — the Green Zone, palaces and broad ceremonial avenues."},{id:"karrada",name:"Karrada",x:1860,z:3228,radius:2500,elevation:4.72,style:"midrise",block:88,angle:.08,density:.8,blurb:"Dense peninsula district inside the Tigris bend — apartment blocks, bakeries and riverside cafés."},{id:"adhamiya",name:"Adhamiya",x:-4186,z:-4787,radius:1700,elevation:4.68,style:"old",block:58,angle:-.12,density:.82,blurb:"North-east old town around the Abu Hanifa Mosque, facing Kadhimiya across the Tigris."},{id:"kadhimiya",name:"Kadhimiya",x:-6883,z:-5677,radius:2150,elevation:4.7,style:"old",block:58,angle:.14,density:.86,blurb:"North-west holy city quarter surrounding the golden-domed Kadhimiya Shrine."},{id:"mansour",name:"Al-Mansour",x:-7162,z:1336,radius:2800,elevation:4.82,style:"modern",block:130,angle:.06,density:.62,blurb:"West Baghdad district of towers, embassies and wide boulevards around Baghdad Tower."},{id:"hurriya",name:"Al-Hurriya",x:-9673,z:-6011,radius:2250,elevation:4.74,style:"dense",block:64,angle:-.1,density:.8,blurb:"North-western residential sprawl of tight streets and neighbourhood markets."},{id:"sadr",name:"Sadr City",x:5209,z:-7013,radius:4100,elevation:4.68,style:"dense",block:64,angle:.04,density:.86,blurb:"Sprawling north-eastern grid of tight streets and bustling neighbourhood markets."},{id:"newbaghdad",name:"New Baghdad",x:6325,z:1225,radius:2500,elevation:4.76,style:"modern",block:130,angle:.09,density:.64,blurb:"Eastern commercial quarter of mid-rise offices, malls and apartment blocks."},{id:"zawra",name:"Zawra Park",x:-4465,z:334,radius:900,elevation:4.8,style:"park",block:60,angle:0,density:.05,blurb:"The capital’s green lung — lawns, a great fountain and the Victory Arch parade ground."},{id:"jadriya",name:"Al-Jadriya",x:-2697,z:6234,radius:1900,elevation:4.72,style:"villa",block:72,angle:.1,density:.58,blurb:"Riverside university district on the west bank, home to the Baghdad University campus."},{id:"dora",name:"Al-Dora",x:-1767,z:10687,radius:2800,elevation:4.7,style:"villa",block:72,angle:-.07,density:.52,blurb:"Southern residential and industrial district along the Tigris refinery road."},{id:"airport",name:"Baghdad Airport",x:-16370,z:7458,radius:2900,elevation:5.4,style:"airport",block:60,angle:0,density:.05,blurb:"Western gateway — 4 km runway, terminal hall and control tower on the desert plateau."},{id:"yarmouk",name:"Al-Yarmouk",x:-5302,z:3228,radius:2100,elevation:4.8,style:"modern",block:120,angle:.05,density:.6,blurb:"West-baghdad residential and commercial quarter beside the airport expressway."},{id:"bayaa",name:"Al-Bayaa",x:-1581,z:5121,radius:1750,elevation:4.72,style:"dense",block:64,angle:.12,density:.78,blurb:"Busy south-western neighbourhood of crowded markets and apartment rooftops."},{id:"saidiya",name:"Al-Saidiya",x:-186,z:8238,radius:1800,elevation:4.72,style:"dense",block:64,angle:-.08,density:.74,blurb:"Southern district on the east bank where the Tigris bends toward Dora."},{id:"zafaraniya",name:"Al-Zafaraniya",x:4930,z:6791,radius:2650,elevation:4.72,style:"dense",block:64,angle:.06,density:.78,blurb:"South-eastern working-class sprawl of long avenues and packed housing blocks."},{id:"shula",name:"Al-Shula",x:-7627,z:-3451,radius:1650,elevation:4.76,style:"dense",block:62,angle:-.1,density:.8,blurb:"North-west residential district between Kadhimiya and Hurriya."},{id:"shaab",name:"Al-Sha’ab",x:744,z:-2338,radius:1750,elevation:4.74,style:"dense",block:64,angle:.11,density:.8,blurb:"North-east district of stadiums, colleges and family neighbourhoods."},{id:"andalus",name:"Al-Andalus",x:-6697,z:2115,radius:1600,elevation:4.82,style:"villa",block:72,angle:.04,density:.58,blurb:"Leafy west-baghdad villa quarter between Al-Mansour and Al-Yarmouk."}];function wh(i){if(i.lots)return i.lots;switch(i.style){case"old":case"dense":case"bazaar":return 3;case"midrise":case"modern":case"villa":return 2;case"civic":return 1;default:return 1}}const fT=5.3,Ml=je+95;function Ei(i,t,e,n){const s=Xe(e);return{id:i,name:t,z:e,westX:Math.round(s-Ml),eastX:Math.round(s+Ml),width:n,elevation:fT,pad:90}}const lc=[Ei("shuhada","Al-Shuhada Bridge",-1700,24),Ei("aimma","Al-A'imma Bridge",-3600,24),Ei("sarafiya","Al-Sarafiya Bridge",-4700,28),Ei("jumhuriya","Al-Jumhuriya Bridge",-900,26),Ei("sinak","Al-Sinak Bridge",0,28),Ei("jadriya","Al-Jadriya Bridge",6400,26),Ei("dora","Al-Dora Bridge",10800,24)],pT=1800,Dr={high:{steps:12,octaves:5},balanced:{steps:8,octaves:4},performance:{steps:5,octaves:3}},mT=`
varying vec3 vDir;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  // View ray from the eye to this dome vertex: the shader works purely in
  // direction space, so the dome reads as sky at infinity.
  vDir = wp.xyz - cameraPosition;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,ET=`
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
`;function TT(i,t,e){const n=ce.sky,s=new Ts(pT,24,16),r=new Hn({vertexShader:mT,fragmentShader:ET,side:We,depthWrite:!1,depthTest:!1,fog:!1,uniforms:{uSunDir:{value:t.clone().normalize()},uZenith:{value:new Xt(n.zenith)},uHorizon:{value:new Xt(n.horizon)},uHaze:{value:new Xt(n.haze)},uSunDisc:{value:new Xt(n.sunDisc)},uCloudLit:{value:new Xt(n.cloudLit)},uCloudShadow:{value:new Xt(n.cloudShadow)},uWind:{value:new de(n.wind[0],n.wind[1])},uTime:{value:0},uCoverage:{value:n.coverage},uCirrus:{value:n.cirrus},uAltitude:{value:n.altitude},uThickness:{value:n.thickness},uExtinction:{value:n.extinction},uLightAbsorb:{value:n.lightAbsorb},uLightStep:{value:n.lightStep},uHazeStrength:{value:n.hazeStrength},uSteps:{value:Dr[e].steps},uOctaves:{value:Dr[e].octaves}}}),o=new me(s,r);return o.name="sky-dome",o.frustumCulled=!1,o.renderOrder=-1e3,o.matrixAutoUpdate=!1,i.add(o),{mesh:o,update(a,c,l){o.position.set(a,0,c),o.updateMatrix(),r.uniforms.uTime.value=l},setQuality(a){r.uniforms.uSteps.value=Dr[a].steps,r.uniforms.uOctaves.value=Dr[a].octaves}}}const hc=[{id:"freedom",name:"Freedom Monument (Nasb al-Hurriyah)",label:"FREEDOM MONUMENT",x:20,z:0,reserve:72,district:"tahrir",blurb:"Jawad Saleem’s 50-metre bronze-and-limestone monument at the heart of Tahrir Square."},{id:"mutanabbi",name:"Mutanabbi Street",label:"MUTANABBI STREET",x:-2100,z:-650,reserve:140,district:"rusafa",blurb:"Baghdad’s famous riverside street of booksellers, cafés and the Friday book market."},{id:"abbasid",name:"Abbasid Palace",label:"ABBASID PALACE",x:-1850,z:-1100,reserve:125,district:"rusafa",blurb:"Twelfth-century brick palace on the Rusafa bank, famed for its muqarnas vaulting."},{id:"abu-hanifa",name:"Abu Hanifa Mosque",label:"ABU HANIFA MOSQUE",x:-3950,z:-4700,reserve:115,district:"adhamiya",blurb:"Landmark mosque of Adhamiya with its great brick dome and tall minaret."},{id:"kadhimiya",name:"Al-Kadhimiya Shrine",label:"KADHIMIYA SHRINE",x:-6600,z:-5500,reserve:250,district:"kadhimiya",blurb:"Golden-domed shrine that anchors north-west Baghdad, ringed by a marble courtyard."},{id:"sadr-market",name:"Sadr City Market",label:"SADR CITY MARKET",x:5e3,z:-6900,reserve:150,district:"sadr",blurb:"Covered neighbourhood market at the centre of Sadr City’s dense grid."},{id:"karrada-bazaar",name:"Karrada Bazaar",label:"KARRADA BAZAAR",x:1900,z:3200,reserve:140,district:"karrada",blurb:"Bustling shopping lanes and late-night kebab stalls in the Tigris bend."},{id:"baghdad-mall",name:"Baghdad Mall",label:"BAGHDAD MALL",x:5200,z:1500,reserve:170,district:"newbaghdad",blurb:"Modern shopping and cinema complex on the New Baghdad road."},{id:"republican-palace",name:"Republican Palace",label:"REPUBLICAN PALACE",x:-1800,z:1500,reserve:210,district:"karkh",blurb:"Grand riverside palace at the centre of the Green Zone."},{id:"baghdad-tower",name:"Baghdad Tower",label:"BAGHDAD TOWER",x:-7100,z:1300,reserve:140,district:"mansour",blurb:"200-metre telecommunications tower with a revolving observation deck over Al-Mansour."},{id:"victory-arch",name:"Victory Arch (Hands of Victory)",label:"VICTORY ARCH",x:-4450,z:380,reserve:180,district:"zawra",blurb:"Monumental crossed swords rising from bronze hands at the Zawra parade ground."},{id:"zawra-fountain",name:"Zawra Fountain",label:"ZAWRA FOUNTAIN",x:-4600,z:100,reserve:100,district:"zawra",blurb:"Great park fountain where families gather on summer evenings."},{id:"hurriya-market",name:"Hurriya Market",label:"HURRIYA MARKET",x:-9673,z:-6011,reserve:140,district:"hurriya",blurb:"Local produce market on the north-west edge of the city."},{id:"university",name:"University of Baghdad",label:"UNIVERSITY OF BAGHDAD",x:-2900,z:6300,reserve:380,district:"jadriya",blurb:"Sprawling campus on the west bank, crowned by its great central dome."},{id:"dora-refinery",name:"Dora Refinery",label:"DORA REFINERY",x:-2100,z:10700,reserve:360,district:"dora",blurb:"Oil refinery and storage tanks that dominate the southern skyline."},{id:"airport-terminal",name:"Baghdad International Airport",label:"BAGHDAD AIRPORT",x:-15400,z:7460,reserve:560,district:"airport",blurb:"Terminal hall and control tower beside the 4 km main runway."},{id:"al-shaheed",name:"Al-Shaheed Monument",label:"AL-SHAHEED MONUMENT",x:3300,z:-1500,reserve:200,district:"shaab",blurb:"The split turquoise dome of the Martyr’s Monument rising from an artificial lake."},{id:"al-mustansiriya",name:"Al-Mustansiriya Madrasa",label:"AL-MUSTANSIRIYA",x:-2050,z:-1e3,reserve:145,district:"rusafa",blurb:"Thirteenth-century Abbasid school on the Tigris, a masterpiece of brickwork."},{id:"firdos",name:"Firdos Square",label:"FIRDOS SQUARE",x:860,z:1580,reserve:115,district:"tahrir",blurb:"Central roundabout and plaza on the road to Karrada and New Baghdad."}],Fr=(i,t,e)=>i<t?t:i>e?e:i,yi=(i,t,e)=>i+(t-i)*e;function un(i,t,e){const n=Fr((e-i)/(t-i),0,1);return n*n*(3-2*n)}function yr(i,t,e){let n=Math.imul(i,374761393)^Math.imul(t,668265263)^Math.imul(e|0,2246822519);return n=Math.imul(n^n>>>13,1274126177),n=Math.imul(n^n>>>15,2246822519),((n^n>>>16)>>>0)/4294967296}function Me(i,t,e,n){let s=Math.imul(i|0,374761393)^Math.imul(t|0,668265263)^Math.imul(e|0,1442695041)^Math.imul(n|0,1274126177);return s=Math.imul(s^s>>>13,1274126177),s=Math.imul(s^s>>>16,2246822519),((s^s>>>16)>>>0)/4294967296}function RT(i,t,e){const n=Math.floor(i),s=Math.floor(t),r=i-n,o=t-s,a=r*r*(3-2*r),c=o*o*(3-2*o),l=yr(n,s,e),h=yr(n+1,s,e),d=yr(n,s+1,e),u=yr(n+1,s+1,e);return yi(yi(l,h,a),yi(d,u,a),c)}function Vs(i,t,e,n=4){let s=.5,r=1,o=0,a=0;for(let c=0;c<n;c++)o+=RT(i*r,t*r,e+c*101)*s,a+=s,s*=.5,r*=2.03;return o/a}const La={old:[12950122,12092501,13808776,11040591,14467738,12554083,13215613],dense:[12824985,11771784,13481871,11113079,12559486,13746084,10324594],modern:[13616562,14472647,12102806,10466498,13087118,11123140,12564134],midrise:[13483942,12364172,14076339,11772292,12890515,11113336],villa:[14799282,14136203,15326919,13476474,14468770,13086088],civic:[14208181,13286561,14603456,12168339,13023389],park:[13483940],airport:[13817560,12370887],bazaar:[13209418,11883055,14267788,11040591,3046763,14725978]},Ti={wetSand:12100990,sand:13218696,scrub:10722155,dryGrass:10263139,park:7311189};function Ri(i,t){const e=i>>16&255,n=i>>8&255,s=i&255,r=1+t,o=Fr(Math.round(e*r),0,255),a=Fr(Math.round(n*r),0,255),c=Fr(Math.round(s*r),0,255);return o<<16|a<<8|c}function $n(i,t,e){const n=i>>16&255,s=i>>8&255,r=i&255,o=t>>16&255,a=t>>8&255,c=t&255,l=Math.round(n+(o-n)*e),h=Math.round(s+(a-s)*e),d=Math.round(r+(c-r)*e);return l<<16|h<<8|d}function gT(i,t,e,n,s,r){const o=s-e,a=r-n,c=o*o+a*a;let l=c>1e-9?((i-e)*o+(t-n)*a)/c:0;return l=l<0?0:l>1?1:l,Math.hypot(i-(e+o*l),t-(n+a*l))}function Fh(i,t,e){let n=1/0;for(let s=0;s+1<e.length;s++){const r=gT(i,t,e[s][0],e[s][1],e[s+1][0],e[s+1][1]);r<n&&(n=r)}return n}function dc(i){switch(i){case"old":case"bazaar":return 9;case"dense":return 10;case"midrise":return 12;case"modern":case"civic":return 18;case"villa":return 14;case"park":return 7;case"airport":return 12;default:return 12}}const ST=[{name:"Airport Highway",kind:"highway",width:32,points:[[-15400,7460],[-12800,6400],[-9200,4900],[-5302,3228],[-3600,2200],[-2418,1447]]},{name:"Airport–Mansour Road",kind:"highway",width:28,points:[[-15400,7460],[-12300,4500],[-9500,2800],[-7162,1336]]},{name:"Dora–Airport Road",kind:"highway",width:28,points:[[-1767,10687],[-5200,10200],[-9500,9200],[-13e3,8600],[-15400,7460]]},{name:"Karkh–Mansour Boulevard",kind:"arterial",width:26,points:[[-2418,1447],[-4300,1300],[-5600,1200],[-7162,1336]]},{name:"Mansour–Andalus–Yarmouk Road",kind:"arterial",width:22,points:[[-7162,1336],[-6697,2115],[-5302,3228]]},{name:"Mansour–Hurriya Road",kind:"ring",width:26,points:[[-7162,1336],[-8400,-800],[-7627,-3451],[-8600,-4900],[-9673,-6011]]},{name:"Hurriya–Kadhimiya Road",kind:"arterial",width:22,points:[[-9673,-6011],[-8300,-5900],[-6883,-5677]]},{name:"Kadhimiya–Shula Road",kind:"arterial",width:20,points:[[-6883,-5677],[-7300,-4500],[-7627,-3451]]},{name:"Zawra–Kadhimiya Road",kind:"arterial",width:24,points:[[-4465,334],[-5200,-600],[-5900,-2500],[-6883,-5677]]},{name:"Karkh–Zawra Road",kind:"arterial",width:24,points:[[-2418,1447],[-3300,1e3],[-4465,334]]},{name:"Zawra–Mansour Road",kind:"arterial",width:22,points:[[-4465,334],[-5900,800],[-7162,1336]]},{name:"Tahrir–Shaab–Sadr Road",kind:"arterial",width:24,points:[[0,0],[744,-900],[744,-2338],[1600,-4200],[3400,-5800],[5209,-7013]]},{name:"Sadr–New Baghdad Road",kind:"arterial",width:26,points:[[5209,-7013],[6900,-4600],[7200,-1800],[6325,1225]]},{name:"New Baghdad–Karrada Road",kind:"arterial",width:24,points:[[6325,1225],[4600,2300],[1860,3228]]},{name:"Karrada–Saidiya Road",kind:"arterial",width:20,points:[[1860,3228],[1400,5200],[500,7e3],[-186,8238]]},{name:"Sadr–Zafaraniya Road",kind:"arterial",width:22,points:[[5209,-7013],[6900,-4600],[7400,-1800],[6800,1500],[5800,4200],[4930,6791]]},{name:"Saidiya–Zafaraniya Road",kind:"arterial",width:22,points:[[-186,8238],[2400,7600],[4930,6791]]},{name:"Karkh–Jadriya Road",kind:"arterial",width:24,points:[[-2418,1447],[-2800,3400],[-1581,5121],[-2697,6234]]},{name:"Jadriya–Dora Road",kind:"arterial",width:22,points:[[-2697,6234],[-2500,8400],[-1767,10687]]},{name:"Bayaa–Jadriya Road",kind:"arterial",width:20,points:[[-1581,5121],[-2200,5650],[-2697,6234]]},{name:"Saidiya–Karrada Road",kind:"arterial",width:20,points:[[-186,8238],[500,7e3],[1400,5200]]},{name:"East Ring Road",kind:"ring",width:32,points:[[2400,-9300],[5400,-8500],[8200,-5400],[8800,-1800],[8500,1500],[7400,4800],[5800,7600],[3e3,9e3],[600,9300],[-800,9800]]},{name:"West Ring Road",kind:"ring",width:28,points:[[-7600,-9200],[-10300,-8300],[-11800,-6900],[-12500,-4500],[-13500,-500],[-12800,3500],[-11500,7e3],[-9500,9200]]},{name:"Adhamiya–Sadr Road",kind:"arterial",width:22,points:[[-4186,-4787],[-1500,-5800],[1800,-6300],[5209,-7013]]},{name:"Tahrir–Firdos–Karrada Road",kind:"arterial",width:20,points:[[0,0],[790,1500],[1300,2600],[1860,3228]]},{name:"Tahrir–Saadoon Avenue",kind:"arterial",width:24,points:[[70,-8],[240,-8],[960,640],[1280,1e3],[1420,1650],[1500,2400],[1860,3228]]},{name:"Tahrir–Rusafa Road",kind:"arterial",width:20,points:[[-70,-8],[-165,-8],[-640,-470],[-1488,-1225]]},{name:"Mutanabbi Street",kind:"path",width:16,district:"rusafa",points:[[-2240,-650],[-1800,-650]]},{name:"Runway 15/33",kind:"runway",width:45,points:[[-16850,5620],[-15890,9300]]}],PT=(i,t)=>i>=Xe(t)?1:-1,MT=640;function qi(i,t){let e=Xe(i)+t*MT;for(let n=0;n<4;n++){let s=!1;for(const r of hc){if(Math.abs(i-r.z)>r.reserve+36)continue;const o=r.reserve+26;Math.abs(e-r.x)<o&&(e=t>0?Math.max(e,r.x+o):Math.min(e,r.x-o),s=!0)}if(!s)break}return e}function kr(i,t,e,n,s){const r=Math.max(1,Math.ceil(Math.hypot(e-i,n-t)/14));for(let o=0;o<=r;o++){const a=o/r,c=i+(e-i)*a,l=t+(n-t)*a,h=Xe(l);if((c-h)*s<=0||Math.abs(c-h)<je+46)return!1}return!0}function xT(i,t,e,n,s){const r=[];let o=i,a=t;const c=(u,f)=>{const E=Math.round(u),T=Math.round(f),m=r[r.length-1];(!m||Math.hypot(m[0]-E,m[1]-T)>1)&&r.push([E,T])};c(o,a),o=qi(a,e),c(o,a);let l=s;if(!kr(o,a,n,s,e)||!kr(qi(s,e),s,n,s,e)){let u=!1;for(let f=1;f<=18&&!u;f++)for(const E of[f*90,-f*90]){const T=s+E,m=qi(T,e);if(kr(m,T,n,s,e)){let p=!0;const R=Math.max(1,Math.ceil(Math.abs(T-a)/60));for(let U=1;U<R;U++){const g=a+(T-a)*U/R;if(!kr(qi(g,e),g,qi(g+5,e),g+5,e)){p=!1;break}}if(p){l=T,u=!0;break}}}}const h=l-a,d=Math.max(1,Math.ceil(Math.abs(h)/60));for(let u=1;u<=d;u++){const f=a+h*u/d;c(qi(f,e),f)}return c(n,s),r}function UT(){const i=[];for(const t of lc)for(const e of[-1,1]){const n=e<0?t.westX:t.eastX,s=An.filter(r=>PT(r.x,r.z)===e).map(r=>({d:r,dist:Math.hypot(r.x-n,r.z-t.z)})).sort((r,o)=>r.dist-o.dist).slice(0,2);for(let r=0;r<s.length;r++){const o=s[r].d,a=xT(n,t.z,e,o.x,o.z);i.push({name:`${t.name} Approach (${r+1})`,kind:"arterial",width:20,points:a})}}return i}function _T(){return lc.map(i=>({name:i.name,kind:"bridge",width:i.width,points:[[i.westX,i.z],[i.eastX,i.z]]}))}const Oi={cx:0,cz:38,rx:80,rz:96,width:16};function vT(){const{cx:i,cz:t,rx:e,rz:n,width:s}=Oi,r=36,o=[];for(let a=0;a<=r;a++){const c=a/r*Math.PI*2;o.push([Math.round((i+Math.cos(c)*e)*10)/10,Math.round((t+Math.sin(c)*n)*10)/10])}return{name:"Tahrir Plaza Ring",kind:"arterial",width:s,district:"tahrir",points:o}}const DT=Oi.rx-Oi.width/2,yT=Oi.rz-Oi.width/2;function Qo(i,t){const e=(i-Oi.cx)/DT,n=(t-Oi.cz)/yT;return e*e+n*n<1}function kT(i){const t=[];let e=[];const n=(r,o,a,c)=>{let l=0,h=1;for(let u=0;u<10;u++){const f=(l+h)/2,E=r+(a-r)*f,T=o+(c-o)*f;Qo(E,T)?l=f:h=f}const d=h;return[Math.round(r+(a-r)*d),Math.round(o+(c-o)*d)]},s=()=>{if(e.length>1){let r=0;for(let o=1;o<e.length;o++)r+=Math.hypot(e[o][0]-e[o-1][0],e[o][1]-e[o-1][1]);r>16&&t.push(e)}e=[]};for(let r=0;r+1<i.length;r++){const[o,a]=i[r],[c,l]=i[r+1],h=Math.hypot(c-o,l-a),d=Math.max(1,Math.ceil(h/4));for(let u=0;u<d;u++){const f=o+(c-o)*u/d,E=a+(l-a)*u/d,T=o+(c-o)*(u+1)/d,m=a+(l-a)*(u+1)/d,p=Qo(f,E),R=Qo(T,m);!p&&!R?(e.length===0&&e.push([Math.round(f),Math.round(E)]),e.push([Math.round(T),Math.round(m)])):!p&&R?(e.push(n(f,E,T,m)),s()):p&&!R&&(s(),e.push(n(T,m,f,E)),e.push([Math.round(T),Math.round(m)]))}}return s(),t}function xl(i){return i.kind==="bridge"?[i]:kT(i.points).map(t=>({...i,points:t}))}const Ia=[...ST.flatMap(i=>xl({...i,points:i.points.map(([t,e])=>[t,e])})),vT(),...UT().flatMap(xl),..._T()],NT=Ia.map(i=>{let t=1/0,e=-1/0,n=1/0,s=-1/0;for(const[r,o]of i.points)r<t&&(t=r),r>e&&(e=r),o<n&&(n=o),o>s&&(s=o);return{minX:t,maxX:e,minZ:n,maxZ:s}});function uc(i,t){let e=1/0;for(let n=0;n<Ia.length;n++){const s=Ia[n],r=NT[n],o=s.width/2+(e===1/0?220:Math.max(0,e));if(i<r.minX-o||i>r.maxX+o||t<r.minZ-o||t>r.maxZ+o)continue;const a=Fh(i,t,s.points)-s.width/2;a<e&&(e=a)}return e}function fc(i){return!(i.id==="tahrir"||i.id==="airport")}const qn=new Xt;new Xt;class OT{pos=[];nrm=[];col=[];idx=[];quad(t,e,n,s,r,o,a,c,l,h,d,u,f,E=1,T=0,m=1,p=0){const R=this.pos.length/3;qn.set(f);for(const[U,g,y]of[[t,e,n],[s,r,o],[a,c,l],[h,d,u]])this.pos.push(U,g,y),this.nrm.push(T,m,p),this.col.push(qn.r*E,qn.g*E,qn.b*E);this.idx.push(R,R+1,R+2,R,R+2,R+3)}tri(t,e,n,s,r,o,a,c,l,h,d=1,u=0,f=1,E=0){const T=this.pos.length/3;qn.set(h);for(const[m,p,R]of[[t,e,n],[s,r,o],[a,c,l]])this.pos.push(m,p,R),this.nrm.push(u,f,E),this.col.push(qn.r*d,qn.g*d,qn.b*d);this.idx.push(T,T+1,T+2)}box(t,e,n,s,r,o,a,c={}){const l=c.rotY??0,h=Math.cos(l),d=Math.sin(l),u=(v,C,P)=>{const M=v*h-P*d,O=v*d+P*h;return[t+M,C,n+O]},f=s/2,E=o/2,T=e+r,m=c.topColor??a,p=(v,C,P,M,O,b,L,w,J)=>this.quad(v[0],v[1],v[2],C[0],C[1],C[2],P[0],P[1],P[2],M[0],M[1],M[2],O,b,L,w,J),R=(v,C)=>[v*h-C*d,v*d+C*h],U=R(1,0),g=R(-1,0),y=R(0,1),_=R(0,-1);p(u(f,e,-E),u(f,T,-E),u(f,T,E),u(f,e,E),a,.86,U[0],0,U[1]),p(u(-f,e,E),u(-f,T,E),u(-f,T,-E),u(-f,e,-E),a,.8,g[0],0,g[1]),p(u(f,e,E),u(f,T,E),u(-f,T,E),u(-f,e,E),a,.9,y[0],0,y[1]),p(u(-f,e,-E),u(-f,T,-E),u(f,T,-E),u(f,e,-E),a,.74,_[0],0,_[1]),p(u(-f,T,-E),u(-f,T,E),u(f,T,E),u(f,T,-E),m,1,0,1,0),p(u(-f,e,-E),u(f,e,-E),u(f,e,E),u(-f,e,E),a,.55,0,-1,0)}groundQuad(t,e,n,s,r,o,a,c,l,h,d=1){this.quad(t,l,e,n,l,s,r,l,o,a,l,c,h,d,0,1,0)}get isEmpty(){return this.idx.length===0}build(){const t=new Sn;return t.setAttribute("position",new He(this.pos,3)),t.setAttribute("normal",new He(this.nrm,3)),t.setAttribute("color",new He(this.col,3)),t.setIndex(this.idx),t.computeBoundingSphere(),t}}const fn=ce.world.chunkSize,tn=(i,t,e)=>t+i*(e-t);function AT(i,t,e,n,s){switch(i){case"old":return{w:t*tn(e,.78,.97),d:t*tn(n,.74,.95),h:6.5+s*7+(e<.12?3:0)};case"dense":return{w:t*tn(e,.8,.98),d:t*tn(n,.76,.96),h:8+s*11+(e<.1?5:0)};case"midrise":return{w:t*tn(e,.8,.97),d:t*tn(n,.75,.95),h:14+s*24+(e<.12?12:0)};case"modern":{const o=n<.46?32+s*68+(e<.18?35:0):18+s*30;return{w:t*tn(e,.74,.95),d:t*tn(s,.68,.92),h:o}}case"civic":return{w:t*tn(e,.82,.97),d:t*tn(n,.7,.92),h:12+s*18};case"villa":return{w:t*tn(e,.55,.8),d:t*tn(n,.55,.8),h:5.5+s*3.5};case"bazaar":return{w:t*tn(e,.84,.98),d:t*tn(n,.78,.96),h:7+s*8};default:return{w:t*.8,d:t*.8,h:6}}}function CT(i,t,e,n,s){if(i.meshHeightAt(e,n)<1.5||Math.abs(e-Xe(n))<je+85||e>=Xe(n)!=t.x>=Xe(t.z)||Math.hypot(e-Bn.x,n-Bn.z)<70+s||Math.hypot(e-bo.x,n-bo.z)<bo.clear+s)return!1;for(const r of hc)if(Math.hypot(e-r.x,n-r.z)<r.reserve+s*.82)return!1;if(uc(e,n)<s+4)return!1;for(const r of lc)if(e>r.westX-50&&e<r.eastX+50&&Math.abs(n-r.z)<r.width/2+s+8)return!1;return!0}function Lh(i,t,e,n,s,r,o,a,c){const l=Ri(t[Math.floor(a*t.length)%t.length],(c-.5)*.14),h=s+o.h,d=Math.cos(r),u=Math.sin(r),f=i.builder;if(f){if(f.box(e,s-1.5,n,o.w,o.h+1.5,o.d,l,{rotY:r,topColor:Ri(l,.08)}),c<.58){const E=Math.min(o.w*.28,3.2+o.h*.12),T=Math.min(o.d*.28,3+o.h*.1),m=1.5+(o.h>28?3.2:1.6)*a,p=(a-.5)*(o.w-E-1.5),R=(c-.3)*(o.d-T-1.5),U=p*d-R*u,g=p*u+R*d;f.box(e+U,h,n+g,E,m,T,Ri(l,-.08),{rotY:r,topColor:Ri(l,.18)})}if(o.h>46){const E=o.h*(.16+a*.12),T=o.w*.68,m=o.d*.68;f.box(e,h,n,T,E,m,Ri(l,.05),{rotY:r,topColor:Ri(l,.12)}),f.box(e,h+E,n,T*.5,E*.65,m*.5,Ri(l,.1),{rotY:r})}}if(i.colliders){const E=o.w/2*Math.abs(d)+o.d/2*Math.abs(u),T=o.w/2*Math.abs(u)+o.d/2*Math.abs(d);i.colliders.push({minX:e-E,maxX:e+E,minZ:n-T,maxZ:n+T,height:h,base:s-1.5,kind:"building",color:l})}i.footprints&&i.footprints.push({x:e,z:n,w:o.w,d:o.d,rot:r,height:o.h,color:l})}function bT(i,t,e,n,s){const r=La.civic,o=[];for(const a of[-50,-8,34,76,118])o.push({x:126,z:a,w:34,d:36,h:46}),o.push({x:-118,z:a,w:34,d:36,h:38});for(const a of[-80,-38,4,46,88])o.push({x:a,z:-96,w:36,d:34,h:40}),o.push({x:a,z:176,w:38,d:34,h:34});o.push({x:-118,z:-96,w:36,d:36,h:52}),o.push({x:126,z:-96,w:36,d:36,h:64}),o.push({x:-118,z:176,w:36,d:36,h:42}),o.push({x:126,z:176,w:38,d:38,h:72});for(let a=0;a<o.length;a++){const c=o[a];if(Math.floor(c.x/fn)!==e||Math.floor(c.z/fn)!==n)continue;const l=Me(a,41,7,s),h=t.meshHeightAt(c.x,c.z),d=t.meshHeightAt(c.x+c.w/2,c.z+c.d/2);h<1.5||d<1.5||uc(c.x,c.z)<Math.hypot(c.w,c.d)*.5+3||Lh(i,r,c.x,c.z,h,0,{w:c.w,d:c.d,h:c.h*(.82+l*.36)},l,Me(a,43,7,s))}}function QT(i,t,e,n,s){const r=e*fn,o=r+fn,a=n*fn,c=a+fn;for(let l=0;l<An.length;l++){const h=An[l];if(h.id==="tahrir"||h.style==="park"||h.style==="airport"||!fc(h))continue;const d=h.radius*.94,u=Math.max(r,Math.min(h.x,o)),f=Math.max(a,Math.min(h.z,c));if(Math.hypot(u-h.x,f-h.z)>d+h.block)continue;const E=La[h.style]??La.old,T=wh(h),m=h.block,p=h.style==="villa"?4:h.style==="modern"||h.style==="civic"||h.style==="midrise"?3:1.5,R=Math.max(8,m-dc(h.style)-6),U=R/T,g=Math.max(4,U-p),y=.32+h.density*.66,_=Math.cos(h.angle),v=Math.sin(h.angle);let C=1/0,P=-1/0,M=1/0,O=-1/0;for(const[G,tt]of[[r,a],[o,a],[o,c],[r,c]]){const z=G-h.x,V=tt-h.z,et=z*_+V*v,K=-z*v+V*_;et<C&&(C=et),et>P&&(P=et),K<M&&(M=K),K>O&&(O=K)}const b=Math.floor((C-m)/m),L=Math.ceil((P+m)/m),w=Math.floor((M-m)/m),J=Math.ceil((O+m)/m);for(let G=w;G<=J;G++)for(let tt=b;tt<=L;tt++){const z=(tt+.5)*m,V=(G+.5)*m,et=h.x+z*_-V*v,K=h.z+z*v+V*_;if(!(Math.hypot(et-h.x,K-h.z)-m*.72>d))for(let Rt=0;Rt<T;Rt++)for(let _t=0;_t<T;_t++){const mt=tt*T+_t+16384,ht=G*T+Rt+16384;if(Me(mt,ht,l*7+1,s)>y)continue;const Q=Me(mt,ht,l*7+2,s),D=Me(mt,ht,l*7+3,s),B=Me(mt,ht,l*7+4,s),Z=((_t+.5)/T-.5)*R+(Q-.5)*U*.08,$=((Rt+.5)/T-.5)*R+(D-.5)*U*.08,it=tt*m+m/2+Z,gt=G*m+m/2+$,N=h.x+it*_-gt*v,Tt=h.z+it*v+gt*_;if(Math.floor(N/fn)!==e||Math.floor(Tt/fn)!==n||Math.hypot(N-h.x,Tt-h.z)>d)continue;const pt=AT(h.style,g,Q,D,B),rt=Math.hypot(pt.w,pt.d)*.5;if(!CT(t,h,N,Tt,rt))continue;const st=t.meshHeightAt(N,Tt);Lh(i,E,N,Tt,st,h.angle,pt,Q,Me(mt,ht,l*7+5,s))}}}}const zT=7803877;function wT(i,t,e,n){const s=[],r=t*fn,o=r+fn,a=e*fn,c=a+fn,l=(u,f)=>u>=r&&u<o&&f>=a&&f<c,h=(u,f,E)=>{if(i.meshHeightAt(u,f)<1.5||Math.abs(u-Xe(f))<je+55||Math.hypot(u-Bn.x,f-Bn.z)<38)return!1;for(const T of hc)if(Math.hypot(u-T.x,f-T.z)<T.reserve+E)return!1;return!(uc(u,f)<E)},d=(u,f,E,T)=>{s.length>=110||l(u,f)&&s.push({x:u,y:i.meshHeightAt(u,f),z:f,scale:E,tint:T})};for(let u=0;u<An.length;u++){const f=An[u];if(f.style==="park"){const P=f.radius*.97;if(Math.hypot(Math.max(r,Math.min(f.x,o))-f.x,Math.max(a,Math.min(f.z,c))-f.z)>P+30)continue;const M=26,O=Math.cos(f.angle),b=Math.sin(f.angle);let L=1/0,w=-1/0,J=1/0,G=-1/0;for(const[z,V]of[[r,a],[o,a],[o,c],[r,c]]){const et=z-f.x,K=V-f.z,Rt=et*O+K*b,_t=-et*b+K*O;L=Math.min(L,Math.floor(Rt/M)-1),w=Math.max(w,Math.ceil(Rt/M)+1),J=Math.min(J,Math.floor(_t/M)-1),G=Math.max(G,Math.ceil(_t/M)+1)}const tt=f.block*1.7;for(let z=J;z<=G;z++)for(let V=L;V<=w;V++){if(Me(V+9e3,z+9e3,31,n)>.5)continue;const et=(V+.5)*M,K=(z+.5)*M;if(Math.hypot(et,K)>P)continue;const Rt=Math.abs((et%tt+tt)%tt-tt/2),_t=Math.abs((K%tt+tt)%tt-tt/2);if(tt/2-Rt<7||tt/2-_t<7)continue;const mt=f.x+et*O-K*b,ht=f.z+et*b+K*O;!l(mt,ht)||!h(mt,ht,6)||d(mt,ht,1.05+Me(V,z,32,n)*.65,Me(V,z,33,n))}continue}if(!fc(f))continue;const E=f.radius*.95;if(Math.hypot(Math.max(r,Math.min(f.x,o))-f.x,Math.max(a,Math.min(f.z,c))-f.z)>E+30)continue;const T=f.style,m=T==="villa"?.45:T==="civic"?.4:T==="modern"?.32:T==="midrise"?.25:T==="old"?.12:.07,p=dc(T),R=f.block,U=Math.cos(f.angle),g=Math.sin(f.angle);let y=1/0,_=-1/0,v=1/0,C=-1/0;for(const[P,M]of[[r,a],[o,a],[o,c],[r,c]]){const O=P-f.x,b=M-f.z,L=O*U+b*g,w=-O*g+b*U;y=Math.min(y,L),_=Math.max(_,L),v=Math.min(v,w),C=Math.max(C,w)}for(const P of[0,1]){const M=P===0?v:y,O=P===0?C:_,b=Math.ceil((M-R)/R),L=Math.floor((O+R)/R);for(let w=b;w<=L;w++){const J=w*R,G=P===1?J:0,tt=P===0?J:0,z=f.x+G*U-tt*g,V=f.z+G*g+tt*U,et=P===0?U:-g,K=P===0?g:U;let Rt=1/0,_t=-1/0;for(const[Q,D]of[[r,a],[o,a],[o,c],[r,c]]){const B=(Q-z)*et+(D-V)*K;B<Rt&&(Rt=B),B>_t&&(_t=B)}const mt=Math.floor(Rt/26),ht=Math.ceil(_t/26);for(let Q=mt;Q<=ht;Q++){const D=Q*26,B=z+et*D,Z=V+K*D;if(!l(B,Z)||Math.hypot(B-f.x,Z-f.z)>E||Me(w+(P?5e3:0),Q,u*11+5,n)>m)continue;const it=Me(w,Q,u*11+6,n)<.5?-1:1,gt=-K,N=et,Tt=B+gt*it*(p/2+2.7),pt=Z+N*it*(p/2+2.7);!l(Tt,pt)||Math.hypot(Tt-f.x,pt-f.z)>E||h(Tt,pt,3.5)&&d(Tt,pt,.85+Me(w,Q,u*11+7,n)*.5,Me(w,Q,u*11+8,n))}}}if(T==="villa"){const P=wh(f),M=Math.max(8,R-p-6),O=M/P,b=Math.floor((y-R)/R),L=Math.ceil((_+R)/R),w=Math.floor((v-R)/R),J=Math.ceil((C+R)/R);for(let G=w;G<=J;G++)for(let tt=b;tt<=L;tt++)for(let z=0;z<P;z++)for(let V=0;V<P;V++){const et=tt*P+V+24576,K=G*P+z+24576;if(Me(et,K,u*13+3,n)>.4)continue;const Rt=tt*R+R/2+((V+.5)/P-.5)*M+(Me(et,K,4,n)-.5)*O*.55,_t=G*R+R/2+((z+.5)/P-.5)*M+(Me(et,K,5,n)-.5)*O*.55,mt=f.x+Rt*U-_t*g,ht=f.z+Rt*g+_t*U;!l(mt,ht)||Math.hypot(mt-f.x,ht-f.z)>E||h(mt,ht,4)&&d(mt,ht,.9+Me(et,K,6,n)*.55,Me(et,K,7,n))}}}return s}function FT(i,t,e,n){const s={builder:null,colliders:null,footprints:[]};return bT(s,i,t,e,n),QT(s,i,t,e,n),{footprints:s.footprints??[],trees:wT(i,t,e,n^zT)}}const LT=.1,IT={path:0,alley:.006,street:.012,arterial:.018,ring:.024,bridge:.03,runway:.036,highway:.042};function BT(i){let t=0;for(let e=0;e<i.length;e++)t=t*31+i.charCodeAt(e)>>>0;return t%3*.0015}function VT(i,t=""){return LT+(IT[i]??0)+BT(t)}const Un=256,jT=20,HT=.25,ts={minX:-17921.5,maxX:17921.5,minZ:-16976.9,maxZ:16976.9},GT=35,JT="Pzo8PTg7OTw9NUJBP0Q+Pz09Pj47Njs+QEVDRElLSUEzOz9JSk9IQ0pFRTk0PURFQUNOR0hHQjxCRERLT01MS0ZERERBQkZISU1SV11PNj5VT0NHRkNEQj89Pz9CPj06PkFAQEBBQkFAPz1CPkE9QkFBQUE7QDs8OkA/QD88PDw/PUBCQkJCRD8+PTs8Pj1AQT0+PDs+Ojc5SEhBPD03OzxBQkZIRUQ+PkNEQUBBQUBAQUZDPEpCQUZDSklLSkdKR0RFRkE8QEE/RUZHRkdNSUVHRkRFREdGSEtJSkVRWWBiUVRRUUtPTU9OTEtNSkhIR0xMS0pPTUVFRk9NTExMSUI/Pjs5NUE4OEFAQ0FBNzY9PT89OTY9QT5BREVOSUVFOjtBTExUTU8+QjtFQ0FEST87RFJQS0VFRUlOTk1OR0pHR0pEQkpKUVBPU2BaSDNGYF1LSUlFRkJBQkBAQURCPkBGQT9ERENCSENAR0VAQ0RGQkNBPz5EQ0RBQ0A8PDtBQUdCRT9BST09Ozs+Pz9AO0A9PkA+PDcyOkBFQT89OjtHQUpLTUdBQUFDREdHRkJERUNLSkZJRkhGTExQT0tQR0VCQ0dCRD1GREBMSktLTE5KTEhKSEtKTVVSTU1SV2BiXFxZWVdUUlRVU09SUlNKSU5PTU5UUE1HR0hQU1NSUk0/PTw5Ozw3O0BCRj9APTk9OTo+PTw+PUE+RURJSEVFQD5GSFFTRVJBPTo9QUZBQ0JARElARUVEQUpNTUlHSkhIR0lMTUVJSE9PUFpgTjcyUGRjUUdERkdEQEBAPkFAPT9DQkFAQkJFRkJBRUM/PkRGREM+Ozg/PkJIRUU8Ojw/QEJAQUY+PT4/PD07Pz0/QEM8PDs9PTg8Ojc5PT0+PDo/QkdESUpERUREREhFREFEREJFS0lJQ0NFSEhITUpLTUxEQ0VHQkNERUJGSE1ISUpMS0xIS01ITk1TT0pIS1dTUlJfXVhaWVZTUE9TUUxMTEtLTktOUU5LT0hIUFdPUk1PQDk8O0A/PT9BQUA9PTw7PkM5Ozo9Pj9ARUhAQkdGQUhGSU9LS0EwRzs/QUU+RkZBP0FIR0Y6OUlIS0hCTUxERERFR0pHSkVMT01OV0g0O1JgaGBJRElHQUJAQUM/QD9AQkFAQ0NCQkI/Q0NBQD5BRkNAOz9BPj0/SEhAQD8/Q0NAPz0/Pj5DQEA/QTk6REM+Qjw2Pj8/Oj09Pzw8PT09QENHRklIR0ZIR0ZHR0JBQEZCRUZHSEVFSEpJSkZNTExLRUVGREdCREJDRUZJSUhJTElMTEtJSU9OTEtMSElMT1ZUUV5bWFZWUExMTUtLSElLTUxJTUpITFFNTFVOT0xTTT48OTw5PkBBQDc5Ojk6Ojs8Pzc3NDpAR0ZBPz9DQkRFRkVLR0A/SEVJPj1CQ0VMR0FDRUVFSjg/RUdGSkpLTENGR0hFSEdLUlNWW1A+MkldZWhhWkpARkJBQ0NBQ0I+Oj9HQkZEQURBQUVAREM+REBCPD5BQ0BEQ0FAQEFFRUdHQkA/QEBBPkFAPkFBQEBCQD48PTQ8PD8/RD86PT4+QEJCQ0hJTklMSUdIRkZERUVIRkVJSEhIR0hOSEtMSEtOSE9IRkhCREBDRkdISUdGSEVLSk1LTExJTUtMUE9LTUlLUlRYV1RRUk5OSkxOSExKSkpKSEVLR0xNTk1MVE9RUlBAPjs8PT09Oj04NTg6Ozw6PDs5OTY8Pz1CRUFCQ0JDREA5Nzk7Q0pGQ0FHQkJNTk1EQENGTEZHRUJETklMTElLRUZESENIUlJWWFhHMTNFWGJiYV1UTUNCREREQUA/QD9BQkRDQEA9QkBGQENDQ0FCPkFBQENCQTw+Pj9BRUdFQ0I6Pz88Oj4+PzY8QUJDPkA/Pz8+PDo5PkI4Oz9AQUhDQkRJS0dIR0dEQ0dER0VLR0tJSUxKSUpHRkhHSUhLSkxHRkpFSERCRklLTUhJRUpKSkhNSE5RT0xOTFFJT1NQT09YVFdUUlNUUFFLSk5MTUJERkpMR0xKT09ITVJRUFRVRT4+QkI9Oz48OTg2PDs5OT0+Pz5AQT0/Pz1BPUJBRUI7L0Q4OkhUR0I/R0xISU1PRjhFSkxNS0pHRUg+QkVER0RIRERBSkxaXVxOOi02SlhXXF5bVlRLPz5EQkBARD9BQkE/QEA/QD5CPkNCQkBEQT4+REBAPjw9PUFCQkRFQkFAOT1CPjo7PD08Oj9CQDg7Oz5AQD1BPj07PjxARkdFQ0NBS01IR0ZCQkNGSkhITUpGRkdNTUpOSEhJSk1KTEtHRklGSUBDRkxKT09KSUhLSEtJTU9QUU1PTVBPU1FfXVhLUVpaWFdRUFBOT09GTElFQ0hNTlBNTk9NTExPUVJSVERCPkE/QDpAPTg4OjY8NT08PkBFRUVDR0lCQD88QUNCPEA5PEJKSEtGRERJTEtLSkdJQ0pPUEpNTUNES0A0QUVHQEhGSFBXVV1dTzc3PlNWV1NZUVVWTEZFQkA+Qz9CPz9EQkFDPj1APEJBQ0BAREQ+PkJAPT1BP0JAP0Q+QEBAPzs9QDw5Ozw/OztCSEM+ODs7PjxBQD4+PT9EQkBIQD9AQUxRUkVCRUdESUtJTkxKRkVISE1MS0tQR0tTTkhHSkhJSEZKR0pKS1BOS0lGR0xJR01PSEtLTE9PVlBTV19cWlZaXVlWU1VRTlBLSEdGRUZISU9PS0pMTE1SVFRPVVBFPEFBPz04O0I+Ojc3Mzg8QTo9QEQ9QkRAQT9APDNAREBEPz4zPj5MSkpHSk5OS0NGRkhOTU1IS01OR0ZKRDg+PERDSkpTUlZcVUg+NEdVWVRUSk5WUlJKSURFQkM+QUBCPkBCQj4+QEFBREJAPj5BQT88Pjs/Pjs8PTw6PDo7QEE+PD85PDs6PT9BQUM/Pjw/Pz5DQD87PTs8SURCPkM+QkhNTklER0dIRkpNSklGSkdGS09KS0xIR0xHSk1OS0lKR0pJS0tHRUpIRktKSEhJSlBMS1BLS0xLT1RRUVFeaVtcWVtZVlZQVlNMSUhGQ0VKRUhIUE9MS0tPUFBUUk9OQT08PD4/ODhEQjg9PDw8P0A8NT05RUBAPztAOzs+Qz1EQkM9OjtFR0xLS0VQTk9JSEhGR0hJTEpLRz9KSURDQ0U4P0xRTU1XXlE+Pz1LVlVQR0pOUVFQTk5NTEc/QEBAPz0+Pj4/QEFDP0RDQD5CQUE+Nz4+PUA8OTo5Nzo4PT8+PkBBPT08O0A/P0JBPj4/QkA+PEFAPjxAQ0NGQDo/RkZITEVGSkhFSEhPTURGR0RHS0xJSUpJR0ZISEpOTU9JSUpMTktMSkdISklJSUhMS0ZNS0dITExMTVBTVVNUUVVbXlpYU19WV1NRT0lPRkRKSEpIR0tLTk5LTk5QT1BQTkNAQThCPkNAQj9EP0BJQkE9PkU5N0FHRkdKO0JGQ0ZHRUFIRD5CLkBMR0dMTVJOUUtJS0lJRElKS0FCRUxLS0ZERTkuQkNHS1VKQT9BTlBSTEhLSlJVUEhSU1BJRURAPj8+PUA9P0A+PD9CREA/Q0RDPj07QD4/QEA+ODo7PDtAOjo/PD06PUE9QEA/P0RBQkNAPj1BQ0FAREJBQUJBQUZJRklGQEtIRkhNTEhBRUhGTExOSklJSERLSU5LTE5OSklKT01KT05ISkpNSUxNT1BLSEtNTElMTlNWUVFWTkxWVFVaV1NQV1dTUUtLR0lER0dKR0VETUxOUE5QTk1NTUw/QDg6OTlAQT07PT88Pj49QkJAPj0/R0VRRURCREtMSENGQUBCPDpESUJHSEpJS0tWSE1ER0VFSEdDQElMRUZHRURCODkvNkNRQUBAPU5TT05NS09UT1BLTU9RT0xCPj4/Pz4+QEM9QUBAPz0/PD9CPT5BPT8+Pz06PDk8PD48OzY1PD8+Pj09PD4+QkZAQ0ZEQDxAQUJCRkNAPkRAQEJIREhIRkVGR0VHTkhHRUNJSEpNTE5ISUlGSElITEpKSUpKTUpKTE9KSUpRSklLVE5HSEtLSlBRTkxQUk9MUUpOU1NWWVxaVFZVU1BLR0VES0ZJSUdAREhLSkxLTU1MS1JOQzs3OTg4Njc3OTc6OjxAOz5BQEFCRURBRUdEQ0xISUJFRUU+REhGTExAPUZGS0xHQ0pPSkhMR0ZAREZHSUpKQ0VBRkFEQzM3OEA/OT5PWFhaWVNMSlNSVE1NSEpHRD89PkBHQkFAQD9CPEE/PDw8Ozs+PT49Pz48Ojk2Ojs9PTY3Oj1DQ0FCQD8+PUdHRUREQz4/RkhBR0ZAPkFER0RBQUVGRkdFREpHR0VIRUNLREVJR1BGS0tKSUhIR0pMSEZGRUhMT0lIS01PTklLTk1KRElHSUxKVE5RU1ZLTElLTEtMWlpdW1VVVk1FQ0NDRkVHRkdCQ0NOTElHSUtKTlBSVkE9OTI2Pjg2Ojk4OT4/PD46PT9DRUNFQj5BRE5KR0hIREBCQz1HTks/PURETk5ISkVKSkxLR0xBQEFERkVJQUlER0JDR0pNRz1BQDk6UVZeY19YUFNUVU9PTEpGQTtBQzxCQ0JAPzs+PD89Pjw5PD49Pzs+Qjo+PDw9Pjs8Pjg2OD9BQURHRUVEQkhGSE1DQ0E5QEdGQkBCQj5ISE5KQEFFSElHREg/SEM/RENHR0ZLTEpFRktHSUxJSEhFQkpJSUlJTk9NTFBNS09PTE1MS0dJS0hQTEtOT1ZQSktNTVJGT1NbV1xUT0hDREZDP0FERUVISEFKTUxIRklGSE9VVVQ9Ojs5Njo8PTtAPD86OTw9OjpFRkJER0NCQklKRkJDR0NFRUNGSU1DOT5CSU1aU0NITEdKSklCQkE9RkNFRENFSkE/QklOWFNWUj84OERUW2BjXFNcWVNIS1BMSkdDREZBPj4+OztAO0BAPj07Ojo+RT8/PDg/Oz87QD89PT08OTlBREJDRENERUhFSUxNRz88OjxDQ0NDRENHRktLSEVCQUNERUhDREBDQ0NERkhHR0tJRUlGR0hKRUhKSUdGSUpNS0tMUE1OTlBSUEhGSlBMTU5OTEtHSVFQSUpKSUtNUlJZV1pUTUJDR0hOREVLR0pISkhJRktKTEhDSE5SU1ZRPDk6OTU0Oz02Ojw7PDw9QTw8QkBBREZCQj9ISERAPz5DSEJERkhGOURFREJIR0lLSUhHS0pEP0A6QEZIQUFBOkRAPkNISlFZWk84ODVCWmBiYV5dXl9YTk9NUk5KTkdFRkBCPT4/PkA/QEM+O0BARUNAPzo3OTs4Pz85Pj88PTxBRUREQkFESUpGQ0VITEc8Pj88P0VIR0lPSElISEhHQz9EQUFFRD5EQERGREZKR0dISEpJSEdISEhMSUhJSUZLTkxLSkxOTlBRUE9JSEpOT09NVExMTkxJTUxOTEhMUE9VVlFLRkJOSFBRTkxIRk5GS0ZKREhHSklKSVBRV1lWTjw3NTI8Nzc4Ojc0OD49PDtAPUFDQUQ+PT1FQkNBSUFAQkRDPUJJPzlCTUVKSUNGSktGSElMSUNFO0NJSEFBQEJCS0FASEpLUVNQSDg2PFZgaGNfX2JgX1dSWFdUTEVIQkZCQ0BCSkZDP0A9P0E/QEdBPEE6Ojs9PTw9Ojw+Oz4+QEdHRUZERklLQ0JFSU5DOT09PEVNSkJPTUtDQkRDSEZCQ0A/QEJERUBCR0VKSklHSEhLS0tGSklIS1BOTEtDR0pMRUtLS0xQTUdNSk5KUFBPTk9QTE1LS0hRTU1MTUtMUFJUTEBHUVNQUlVRSUZHS0hGR0pGSElJTVNSUU9XW1FBNTE5Nzg3Pjk6OzU3Oj0+PkBAR0RDREE9Q0JAQ0RKRERGREVDQkVDQkJKSEpNRkdHSUJCRERGR0dHSkM/SkM+QkNGQkVER1JSUVVANzI/WF9kZmFkYGBfW1tbVEtHQ0VBR0RDTU1HQkE5Oj0/P0A+Oj4+PT4/Pz07OD46Oj1EQT5ERkZFSkZKSEFGRUpKQDw+PkJHTEdGR01HRz9AQkdIRUNFQj4+QUFBRUBBR0ZKSUpJTEtEQkpJS0tKT05MSUZOS0hIS0tKSktJSklLVVRQVVFOS0tQTU1MSkxKSkFHREpUVE5OU1FPTkxRUUtOTEpMRkVJSEhJSU5PUk5OVFxUPjo3Nzc0Oz0+PjM3PTxDQUZBSUhLRkE+QT1FQj9DQUVFSENGRkdEQUA+Q0VHS0xHQ0VJR0RLRkVJQkhGQDtAQUJGRUI+RURQWVtcTkMyMT9TXmpqY2JiXWFdVVBLRUpJSUZGUE5JQ0FCOzo/PT8/Pzw9PTxCPz4/Ozk7PT5CQj88QEBERkhHSEZCQUVGR0JAQEBDR0RBQEpIR0JAQkVDSUJBQkFAPz9FQD9CQ0JFR0lGRklHSEVHSUtLR0dNR0lMSEpFRktKRUdFR0RKTE5KUU5MTElMUVBPSkxLTElDRUNLVFZSVVFKQENITk5PT1NNSkVJRUdJTE5STk9PTlNYUj04OTQ2Ojg9Pjo8OjxAQkI8Q0NESEVCPkFBQEVEQ0VGR0FGR0VIP0E9REJBSk5IUElGSEpISUNAQkBEQ0BDQjtFQ0I/QEJFREpZWVZSSTU1QUxWYWRkZmFiY1xUUU1MUlRNT1dMSkZBPz5AQEE/PUE+Oz8/QUE+PDs8P0NARD85PUBERUhHRUVHPkA9SEhDQT8+QEA9P0RBQkFFQkRGREFBQEFEPkBARUREQz9FRUJFR0RCQkRGR0dHSUdJSEZGRUpNRkVLSEVFRUNFSEtKUExMTUtKS09QT0tKS0pOS0pMUVpUVVBIOzk5RFBVTlJPTUpERkhKSFBRT0xMTk9QVVBAPjo5PUA4NTY4PDxDQz86PEBDQ0ZAP0BAREJER0tPRkNKRkVJSEk/PkVDRUhIS0hMRkdMSE9KO0BCOD1FSUJCREJBQkJDQkBITVZTW1ZRTD05QU1YX2JmaWRdWFVVT1haWFtUTkdFQj5EREFAPT88Pz8+QT09OTs5Oz09PT09O0BIRkpHRkJEPEE9QUNERUU/Pz8+QkBBQ0E+PkZCREZDQz5AREI+Pj5FQkFESkhCRUhFQkRESEtJSE1NS0tKRUZFR0ZIR0pJRUVGSkZGS0hNTE1KR0xMTE9MSElJTlBPT1dYUEpDPTo+O0JPTk9RS0hPSEZIRktKSk1KT0xQTU9PPzg/Pj48OTc4ODw+P0E9Pj5ERkFAQT07P0FDQEZGRkZESERGTU1KQ0VIRUVGQzxJQkBFSExHT0NCQDw6RkRDQURFQURFRT4/QUxSUFxgYldRRDw/RlJfY2ZiXVdZVVhXWl9gWlVNRUlRTU1BQT48Pjs/QTw9PT49PTw9PTo4Nz5BR0hGREM/PD0+QEFDREFBPT8+PkI9PUBEQkFBQz9FQkI8QEJFPzo9Pz1AR0hHRUJERUZGRkpFS1BNUUxMSEdFSEhHR0hJSUVDSENGRkNKSlFOS0ZITE9NSklLTktOT1VZVEo+QUE+QUdHT1RPUEpISEVISkpKTEpJT0lPTkxIUD44OjpBPjg0Nzg/PDw9PURFQD4+PD4/QDk/PzxAQT9GRzc9RUlJSU9GTkZFQ0NBPENERENHV0ZFPz07QURJQUtRSUZHRkdIRD9MSlNUVF1dWllROzU+R1ZfWVpjYGJgW1dhXWRdV1RZV1dKRENAPzs9PEA8PEBFQD46Ozc5OTs+O0ZEQ0JAQUBBPTxCQUVAPTtFQD48Ozw/QkRERkA/PEQ/QD1AQj48Qj5AQkhHSkRBQ0VHRUVGS0tMSERLRkpIR0ZFSElIRkRCQkBFR0ZEQ05NTEtHSUxMTEdLUE1MSE5WWlRHP0NASk5QTElNVVBMSUlGSktIREhLT05LS0tLR0Y9PD09OUE7OTY9PzY5PkJCQj49OUE9Pz09PkA9PUFAREVFR0dISUtGRkJRQ0E9Rk1FSkhKREVDQkZBPj1ISERNTlRLQ0VLSEhGSUdFS1BTWVxgWk06MzU6QFJaY2RjXlpeXWFhXFtaVVpTTkhEREE+PT89Pjs/QEA8OzQ3Ozw/PDs5Qj85PD1FRD0+Qz0+QTlAPEI9Pjs5PUFHRkVFQD89REBBR0E5Oj1BQEJDQUBDREJHSkA+SEZDRUNIQkdLR0dHR0dKRkdEQ0JHR0ZGQ0VISUlLSktITUlJSlJQSUtSVFZSSkNFQ0VKSUg/Q0hLTkxLSUxLRkRGTktTUklHSEpDOTs9Oj88OjU6PDg3NUBDQz4/Pj9CQ0NCPEVBPD8/O0NJSkxJRkhERD5BQz89SEVHTkNGSUlCQ05JSEFARUZNS05RU0hGRktHSkdCSUhIU1VaYF5ZTkQ0LS83SFVfYF9YXmNoXV1lXVtWWFVMRURDQ0BBPz5BPkA8OTc7Nz09Oz45Oz8+Ozo/RD1AREI8PTs9PD46PUFCOUFCQkI/RD0/P0BBQEE7Ojs9QD5BQD9EQUNHR0RDQkhIRUdJRkdHSElISEdJRE1FRUdIREdKSkhHSElNRUZKTk1PSUtOUU9UVFBVU08/QTs/QkRJPzhCR05LSkxLTEZLTklRUU5LSElLRj46Pzw4OjQ5PTE2ODk7Pz47QUE/PENFQT89QkA8P0FCQ0ZKR0lJQkI+QTk8RERHRkZISEpIRkZHSUJEQ0hFRkxLUVFGRElISk1GSkZDRkxOUFlgWlVPUDsxLjJCR1ZgXF9tZmJZX2RkWllWTkZHQEJDPz1BP0NDOzk8OTo8Oz8+Oz46PkE+PDs8PkNCQjo6Njk6OTxAPj4+QD9AQD4/PT0+PD5APTs9QkFDQT4/Q0ZCRkVEQEVGSUhHRERFRktJSUhJRUlDR0ZESElBSExISEZJSERHSE9TUU9KSUtWVllWU1VMPjg6P0lGPTs9QUtMUExLT0xOTExOU1FNTUtKS0o/OTo8ODY3OTgzNzo9PT08OzxEQD47RERBQDs6QUBBQEBDQUtQSEVFOzlEPkdPTEZHRklISEVJQ0I/QUJITU1KR05KR0RER0dLR0VCPkNISEpWVltVW1pXSDYsLDE9RlFZX2VfYl5qaGheWVFNR0ZJRUdBQEE+PEA8OD08PkI+PTw2Pz4/Pzk9PEFCQkBCMzM6OD88PUFAQUFAP0E/PDw/Pj1BPz0+PkBDQ0NAQkJAQUJFQ0NER0dHQ0FBRkVDRkZGR0NCREdHRUJFQkRKRUZDR0ZKRkhNT0pPT0VLUFJOUlRTSUE+RkpJRjk+RklJTk1NTElMTE1SUFFRU1BPTE1IPDU7Ozk2PDw7Ozo/Qz9EPTk+PzxAQUFAQD88PUNBP0JDPkFDSUlCQTlBRUdTVU1JQ0VKSEJHRUA/Qj5GSktMS0hHUEdIRUdKREFDRD9ESElKS0xXVl5gXF1PPjAsLDY7REhPWFBdYGllYVlTTkxLSUlHQkA8OjtDPz47Pjo8Pjo9PTk+Nzg8PDo9P0JBPT06OkA8QD4/PkI/Q0BDPDg5Oj47O0JBQUFAQj8/REJBQEBBREBESEZHRkZCP0NDREZCQ0RAQklJQ0FDQkNGSEdISEhLSURLTUhIR0ZFSEtFSUxOTEM5QU9NS0tFQklLTExMTk9LSE1RTkxMTVBPUExJRjk7ODs6O0FAQD9AQEFCQD8+Pzs4Pj5BPkBAPz49QkA/P0RCR0dARDxBQEBIVl1STUZFSElKPD87PkRKRUVJSEZJS0dJSlFKRUpDRD9FREdEP0ZHTFVWXVtfWlhKMywsOzg9PD9ER1dcXl1VV1ZTTkpNS0g8PDo8QT4/QDo1Njk8PD0+PD8/OTo/PT09QEA9PT49Ozw+PTw/QT5BPDo5Nzo/Oz5CRENAQT5BQ0lBQEJAQkRDQkVDREhFRUBDRURCQ0NAQ0dIRj9CQEZFSkRHRUpMSUpFQEhEQkVDRT8/QkpQUUtBOERLRkVIRkBESEhKUFFQT0xLUVBKTlVOTkdIRUBBQTw3Ojg+S0FBPz87Pzk/P0A8Nzk+PT5CPT44PDtAQEBBQ0JDP0A7PjxCRUhLSkRGR0dPSUdGO0NJREJHRUJLTkdHS1FSRkZHRURHTEdIRkRDRUhPVFRVVl1aU1E5LCwzPTo3NjxCUFJSVlhWV1dOS1BJQD87Oz0+PT46OTg6PTo6O0REOzs+P0E/Oj4/Pj1AQD45NzU4P0BCPTo4PDo6PEI/Qz0+PT4/RUhEQT0+Pz8/QUREREVGREFGSEVDQEBBQkRFREJCOkFCRUpKSUZHRklJSkBBQj9BRD1BQj5HUlJNRjs9QT82RUVEREdFSE5PUFBOTElKTlNSUE1HQjU7Pz86Ojg7QEM7Oj08Pz46PD5DPDo4Oz0/PDwyPDk8QT9CQD9DPEBBQENAPEg8QUVCSEJGSEZDQD09Q0VIRUNES01MTlFQTkVJREVDSUhJRUZLREFJTE9RTFRdXl5YTkExMDgxNjUyPEtKSUpUVltVUk5OSENBPT08Pj0+PT89OzY7OzdEQzk7PkI+Ojk7O0E+Pz85ODg5QT1DQTs8Ojw5PDk+Pj1APT08REVCRENBQUI+QENEREREQUVDQkhCPj1EQT89QUREP0JFQ0VKSEZHRUlHTEVCQj86PD9APkNITE1TUkU5NDo/P0FJS0lIR09UUFBRTktJSEtSWElEPDFARTs4PDg8PD0/OTQ5N0E/OzpCPj05Pjw9PDk6Ojk3Pj9DPz89PT4+P0I+PkA8QT5CRUVBRElOSkE/Q0JCSEtKTFBKTUdGSElASkdKTEhCPUdGSkVKQklNTFJRW1dVXGBYTTUsLTM2Pz1PW0dGRlFYWlJLRkFBPD48Pjs7QUM9PTc2OD08PT00Ojw8PDs3Ozw+Pzw8ODs6QUQ+QTs6Oj5APDg9PD5CPT8/PUNGRkNBR0REQ0JGRkhGRUJCQkBAQzs8QkJAQEE/RURDQkVFRElHQkZGRU9BODs+RDw8PTo/QEVKUVJKPz5CRUpJT0pHS09PV1NOTk5JS01RUVVPQjRASEo6Njc+P0k+Nzg7NzY5Ojg5Oz00OTk9PTk8PTk6Ozw6QUNAOjxANzw9PDs7PTlARUBCSElIREVCRkFFP0ZJTU9IR0VCRUZERUdMSEZFQT5ISERHRUQ/RUtRVlRSV11hYFxONS0xNz4/UVJQRU9TXltYUUVCQkQ9PD89Pj05QT44NTc7Pzs4NDQ5NTs6Oz0/QT49Oj48PURFOz89Ojo/Ozw9PDxAQEI+P0BCR0FDQkJCQURDR0ZESUc/PUFDQkE/PDpAQkE+QkFFQ0RBQUVIS0VGREhFRD09RUI8Ozk8PTxCTVNNUUhOSk1MSUpLS01MVlBOTUxQUU5RT1FUSzlDSElHQzo4QkE+PDM6PDkzODY2NTgyNT9AQT08QD0+Pjo7Qj9COjpBPTs3PkI9ODk9Pzw8Pz9CRUhBQ0ZFQERDTkpGREU7RkxGQkVEQkdFSENJPkRDSEE/QUBNUVVPUkxYW11fXFI0LjY1PEFRUktDTl5hYVtQTElGQUE9Pz1CQERDOTg7Pz89Ojg2Ojw4PUBCQUJGRj0/Pj8+PTw9Pz08Ozs6Pjo6PUJAQUI+Qj9AQUZEQ0NCRUBDQ0FFPzs8Pj0+Pz0/O0BAQD5DQENBQj9FREdIRUZGRzxDQkNBQD8/PTw8QU1RVU5VR01MSUlKSklFUlBQUEpLT1FQTU9NUEw4RkpIRT85P0FBPTk6NTo1NDg8NDU0Nzc/REA+ODo9Q0A5QTs5QDs/PUE+Ozo9PDc6QEA8QDg5OEFGRkZGQEJAR0RHREVBQklQSkRGRD5ARUhLSEdARURIQj9HSlVQTk1NTFlYXGBbRjEvMzM7U1ROQkxhX2RjXFlSRkM9PjxBP0A/RD88Pj9DQDo4OztAPjw6OkNMTEpEQkE8Ojk7Nzo9QDw9NT47O0BEQUVGQkBAQUVERURBRkk+PUNFPD9DPj89O0BCPEBAQj1CQURDREFDREpGQUhLSEI/PEBAP0VEQj89PEFFU1VQSkpLSklISUtISUdOSU5NTlJPSEdMTUxQPENIRUZEQUJQRDU5QDg4NjYxMzo5OTw5PkFGNzc/PT5DQzY6PT8+QD9EOTs7REA+Oj1AQj9ANTtEQkRDR0ZCQ0NCRkVIRUJMS0RCO0JESENJS0pFQEFHQkVESkxITk5IR1JVUlNbWVk8MDAyPlpVT1RXYGdjYl1fWVFNRkNIQz1AQERBPT5AQz87PT07QD87PDxBTExLQD8+PDg8PT07PT07OTs+Ozk9RUNES0U/Q0NGRkZHRUdEQUBEREI/QkE+Qj9CRUNERD9CP0NDRUNFREZHREFIR0ZJQTtAQENIREFEQT9BSFFVUkxPSUhKSUlKS0xOSktLTVRVTUlHTU1LSkQ2QEVERj1BRTo4NTk4NS0xOzM6Pz46PTg5OTs3Pj8+Pj1AOTtBPTtCPDc7Pz9BPz07PUA/PTtFQUJEQ0FGQ0VFRkJAQUFFSUJCPj8/SUhGR0hFRkI/QkhCR0lMSUJLTE5SUEpRVV9cVTIsNkRYVFlPWGNnYGBdV1xZUUxNS0M9PTk/QT0/PT42Pjo5PjpDPD4/R0BTSD4+ODs8PD48PT0+Ozc7Ozo5QD9HQ0NAQkJFRUJGR0dEQ0M9Qj9BQj9CQT0+QUZAQEZGPkA+Q0BDR0NGRklERElJSD49QkBGRUdEQD4/QUhOU1NSUFBLSUdKSEpLS1BOS1RSTUpISkdNS0VLQDtBRTxHPTo2OTY1NzE0NjU6OTo9PT00MjQ2ODk6PDU3PT06QT45PDg7QT85OEJBPTg7OTJBQkBKRT0/QkREQ0FDPD1BRUJGR0REQURIQkBGREdGQkRFQkFBS0hCSExPUEhKSFFZXlpBLjdIU1pRVV5jZ2ldW1JPVklFQkREODk3Pj48O0E8Ojk3Ojc8Ozk4Ojs8RkI6OTo5OD0+QUE+PDk5Nzw+OjpBQkA8P0JARElFQ0RFQkE+PUZCPEE8QEFBPUFBQz8/PUNCPT9DQUdFRkRBRURFR0ZGSUQ/O0ZDRUQ6Pj9HUFNVU1RSUE1LT0pKTk1MU1BSUE1KRkdLTk9JRUQ2PEM5P0E1Ojo3MjU0PTo4ODc/O0I9OzU5OzE4ODs6PD0+QDs8QDs5P0E8PkI/Pzs/OztAO0pEREZFREJFRkRGQUZCQUNCQ0tEQUNEP0FEQ0VKRkxEPkI/SEBBRUhLS0tKQEZKVF9YVjgvPl5MVk1VYWViX1hXT0pHRD4/PTo9Ozk8Ozc8QDw6OTo6Ozc1OTU5PTo4OTo7ODk/QDw/PDo8PDk7Ozc6Pj4+QUA+QURGR0Q/P0RCRD8/PEFAPz9BPkA8Pjs/QD9CQUFCQUZFSUVHRkJEQkZEQURGPEFCPENCODg9Q05PVVJQU1FQUUtKSEtLU1BRUE9GQkZIS1RNTkhGPjRCQjs7Ojg8NTU1Nzg7PDc8Pz08Pz8+QDc5ODc9Nzs9Qjw3Ozw7ODpCOUFCQDk8QUFGRD8/RkVLQkQ/RENHQkVGR0FCQ0NFRUVFRUI/PUVIRkZDQEdCQUFFPkZISUhLQ0RDS1RdW1pXMzVKVkxDUF5gZlxdV1FOTUZCPT46PkFAOzc5PD1CPDs6Ojs5Ozo4Nzw6OTk4Qj85ODo/ODo+PT82ODw2ODo8Qj9CPz5CRkRCQj1APTw+PD89RkRAPzw9QUJBPz5CPz4/Qj9FQ0ZIRktHRUVCQkJFRkpERkQ+QT83N0NNUVFTU1FQUU5GQURLT1FMTk5QSkdLSUlMTUtLSEY4QT89OTc6Ojc5Nzc3Nzw6PD88Ojw+PTo2Njg6Ozw5PT44Ojg6Oz07OkE/Pjw/OT1HR0Y8QERFR0NFPj1BP0NFR0NDPUJESU9TSUM/PT5KSEpFQExBQ0FAQUZERUNASk9CRUpSVVlhXEEuO1hQS01gaGRhYl5YWVRUTUVDQD8+Pzk6PEFBPzs5PD06Ojw7OTs5Nzs5PD5AOjo6Nzg8Pjw+PDc5PTs9PD9BQj9AQkNDQ0JCP0BAP0E/Pj1CPD8/RUJFQUBCREA/REBCSEVEQUhPRUdBRURIQ0ZHSUhKSkdFPj0+TE5XVFFUTEtLTEtLTktOTkxOUE9WS05IR0pSTkZEOT85NDg7Pjg4NzUyMzg9ODc5OTk4Pj05NzY+Pjs9QDw8Ozc6OTpBPTg8PkJCOTlASUE9Q0M9Q0ZGOzlFQD9ERUZEQkhFSkdbV1BJQT1JSUpERkJFTEJAP0ZDQUZFQUVBRUJITVRXXmBYNjE/UUlQX2VnZWBZUUxQUE1LTEBCP0E+PkBCP0E8ODk7Oj46Ojk5PTk4Ojs5NTo6Njo8Pj88ODw5Njs8OzxBQD4/RT5DQDtGQERFQUFCOjk+P0I8QERCPT5AQD1DPzpCQ0VJRkRFR0lBREJGQUVFS0hJSklITEVAQEZQVVZUT1BPTE1MTkxJT1JRT09OREdJSUhKVUlGNkFEPjs2Ozw2OzMyNTc1Nzc3Ozs3Nzk4ODU0PD4+Pzo7OTs9Ojw9PDY8Nj5BQ0FDREBGSENHPkJCOz9CQUJKR0dGR0VDSUpMUFNJREVAP01DSEBCQD5FQEhLQj5EQEZDQEBCTExNVVlfW04uL0JMUVVnY2FaYFJLRkdHSUVEQEJAP0NAREM/ST88Ojo9OTs2Mz4+Pjc7Ojw7NzU7Oj1APDs6ODg6PD4+Oj0/PEBERD09PT5BREA+PTs/QEA9Ozs+QDc9PD9CP0E9QkZESURBREFFQ0FFRkdER05LSUlIR0lLSENJUFNTUVVTUE5ISUpKU09UV09OUExDRENCUVRMNENJRDk4QDk3OTk1NDM4NzQ2NDUzPDo2Mzk5Njk9PTg4Oz1BQEA8ODY5NzU3PEZFPEE1Q0NHSkNBREdCQEJGSEhER0RDR0hMTFFPSEdFQElETERDPEFCQD1FRENBPUJERUU/SkdPUk9LWFlTOCwzQEpRWmBaXlhXVE5JS0RBP0BAQkZJQj9AQUFCPT48PDo6OT1BQDw8Nzk3ODw7PTw8PDk7Ojk8PEE7PT9BPj8+Qj48Pj88QEA/Ojw7QUBCOTk6QD45P0FDQEI9RERFR0ZERj9GREJDRklGR05MS0xJRUdHTE9LTk5QU1NUVVJLS0pITVFTUVZSTlJIRT89RU5SN0VJSkY2Ojs1Ojk7PDI0NTMtMDY3OTo5OTo4Ojk7Nzo4Oj1ETklAPjc0ODg2OTs+OTo5OTxGQ0VCQUZJRURDSkI9RURBRUdLTU1GUVVPREFFRUdMRkNAQT9APUJEQEhDRUFDR0BJSUpJS0pPWVEvLD5LTU9IV1BSU1FNSkZFQzhAPj9GQz8+Qjw9PUA5Ozk8Oz5CQkFAPzs1Nzk8Oz08Ozk5OTo3Oz4/Q0tHRUFAQD86Nzk+O0A/OTk8QDw8Qzw7QUI8P0BCRkNAQUFFR0dETEVDQkFERkRFRkdKSU9PS0ZKSUtMTElOUlhVVlRQTEhLS01OUU9LUE9GR0lEQEhLPkFGSkdDPz47ODg4Ozg2Mjc2NDA0Ojs5Njg6Ozs5NDo3PUBBQ0RIPTo8ODs9Oz9ENz47OURBPz46Q0dHRUdJSkpHRkpEQ0RQS0hFTE1QTklBPkM9S0hJPzpAQUlCQUJFQj8/QUI+PkVKSkNKUVpTOS4+UExGSUNJSE9NSUhIR0M+Pj0/PD1AQTw7Oj09PDk4NDs/QD5CQUE7NTc5QDw8PDo7Ozs1PT9CQkpRSEQ9Pz48ODk5ODY5PDg4PkFBQD1BPj9BQEJBQkRDPkFGREhEQUREQEZEQkRFSERKTUtJSEhJSExJSk5OUVVVVVZRTUxKSU5RTk1OS1BNSUxNSUdHRjhDSElGOD4+ODgzNDU3NjA3OTg2Njg6PDk4NzI8OzU2Ojk/QTxFPzk6Ozk8Pz0+Pz4+Qj84QkA+Pz9IRkNGUFJMSUdKRkNESj8/SkFLUU9HPzw/QEJNRjo/PUlJQUFBQUQ/Pj9CQUNIRkxMVVBPVEwyPVNWUlJOTURESERBP0dCPj4/Pj87O0U/Pz49Pzs5OD4+QkdBP0I9PDo3PDo5Ojo7PTs7PEFCRUhHR0BBPz47PT4/PT49ODU6OjpCQTo6PkA8PkRCQkZCQkBAR0ZBQ0REP0RDRUdERUdGSUpJREZMSUxPTUZMT1FQVFVST0xNTU5NT1RSTVZNTE9LTE1MRzdBSUhKRzk+OTk4NDMwNjc0NTg6Nzw6Ozo8NjI5ODc5Nzs8QEM7PD45OEY9PT0/PTs9PT47QD07Pj5AQkREREZLT0lJRkdGRkRFP0RER1FMQDo+PkA9QkdCQDtARDxAQj5BQj9BR0ZLRkxHUVNPVVNLNTxXVl1XVU5IS0VHRUJCREJBPT4+PDpBRURBQTs9OjtERUdGQkJDRj1CRD48PkE8PjxEQEM+RERDP0VAPj48PT9DPj0/RT07OTw/P0FDOj0+PEFGQkVGRUVAQkJDQ0NDQkFFRkJHQ0ZGRkhHR0tDREdLTU5PTE1MT1NUUUxRU1FOTVNPS09QVlJOTUtJUkwyRUlISERCPDY2NDc3OjI0ODY2Nj84Ozg4NzQ4Oj07OkA5PEA/PEBAO0JDRjw/PTo3OEE/Pzw+PD9BQ0FDPj5ESkpDRUVKRkNHQ0NCREpPT0RHO0Y9PD49SUVCRkJEQUJBR0BCSUBDSUdLTlBQXFZVSTU7S1hWV1FTR0hITERHSUtEPz5BQTs6P0ZGQT88PDhDQkdLRERFRkdKSUlHQ0FCQjw/RUNGRERIQkVFRT8+PD1AQUM9PDw6Ojo7QERBPj46PkA8RUE/REZHQ0JCQUJAQUNCQUVGRUdFR0lCQkdIRUVHTEpMT01MTU1PUFJQS1hSTk5STUlFSEpMUEpJR1BNNEVKSEZGQzg4Njs5Ojk0NDU2Nzg0ODw2OTUyNjs2PkE7Ozc4PkM6PkE+Ojs5ODU9Nzg9QDk4Oz5APUZAPUE4PkQ5PUBDQkpGRUZATE9UUUtGQkZFRD9BPkNEREFJQT4/P0FDSE1GQEZLQEhOWFVXVU45O09RU1ZSTlBKTklMRElKQ0A9PT4/QUFFSEE7PD88QkJER0ZER01OTkpERT47QkFFRkNGSUpMSkxKSUFAQD07QUBAQDo6OTk4Ozs8QDs7Qj4/QTo/Q0RCP0A/Rj5CQUJCSExIRkRGREtDQkNHSEhFSUhHSU5MTFFKTlJSUFBQTU1PT05JQElISUpLRkRNRjpFSEVFR0U8Nzk2Oz04Nzg1OTg4NTg7Nzc2MjQ1OD5AOC8zNTs7Qz4/PT84ODM7Nz1APzk5Ozw8PkI8Pz08Rz87Nj89QUNESkxCRUtSTUlMSUVEREM3OT5AQUJDQkNEP0E/RklJREREQ0VEUVxYVldSOkBPUlVRUU1OSktKSU9HSUk/Pj9AQURFQEFBPzw+QkJDQ0ZCRkRDRERFPkFAQkBBRUZDQ0ZMR0lISEdAQEFFOz0/PT04PDc5Ozw4PD4+PUE+QD09RUVHQD49QD5BQkVDRUZDRkFDQ0hFREVJR0hHREJCRUZKR0tJS01PVVFOT01OTElMSkhKS0hNTERISks8Q0ZGQ0hHOjE0NzU5ODc2NTU6Njg2NzY2NTg5ODk7PTc2MDI+Pjk3OjU9Qjo3Ozo8PTo6PDw8QEE/Oz1AP0M8PDw8Pz09QkVQSUNLSUtMSEpAPkJCOUJBQUA/Pz48PUFDREJEQEJDQEFKTlpdW1lRSDpETVNSUUpOS0pMS01FUE5CREJCQkNCQT5DP0ZBRD9CQUNFRUJCQUNEPz89PklHQkBCRkJIR0ZHST9APz9DREQ/PTw9Ozg+OTo9OztBRD4+QUA9QEFFQjw/QEBAQUBARkNEQUNCQ0NGRUZJREdERkJCQ0RGRkpKTFJQU1NSUU5KSExIRkVMTkxJS0hJR1FKQjlBREZFSD43NTY1Njc0Mjc4NjM3NTM4Mz06OzY5ODc4Nzw7PT47NTc4O0I7OTo3OTc/Ozs9Ozs+Pj0/Q0JEPDtARUdCQ0hMTUZHREpFSkZDOzs9QkZQSkZBPzxBP0ZCSkRFPj9COjxBTFZYW19gV0Y2RVJQTU5NUUpLRUhCR0hFR0hHRUJAQT1ERUVJQ0dERUFCRUY/RkBFQkFAP0RJQkNFQUFCP0RHR0NCP0M+QURFQjhCQjw8ODg8Oj1BRkRBQz9FQT1CPD0+PD4+P0RBREBDQ0RGREVDQEhNR0dHQ0lCQUtJSktNTUtSU1JUUk9OSUZHRkVDUFVLR0tMSkhJSUY2NUI+PTo7Ojc3NjI2Mzg1OjY4NDcvLzI0PDk3OjU1OTk2QEA+Oj0/ODU9PDk6Nzg8PTw9PDw6PT08REdAQUM6PkNFR0tSUEdISU9CR0VEP0M4O0RHQ0M/Pj1AQkFHRkVNQTs5QkE/QExXW11cZFA+NUVPWVlNT1FMTk1ERkdGSENHSUJBQDxBRkJEQ0JEREJERkhERUY+QjtBRUVHSEhERkVBQUJCRkREQD9GQUlFPTk/P0hBOTk5NT9AP0BBPTxDQUJCPz44PT08PT9ERUNEQkNDSEVEQ0lKTUtFQkA+P0ZNTElJSU9WVlVPU09SUEtLSEtFTE1QTU5MTExHREtHREA9Q0hDOTg6NDY1MDY2Njc5Pjg5NS8vMzg3NzU5Nzk2OD0/Ozk9Ojg6NDs6Nzc+PTQ7QD88Ojs6PEJAQkFEPjs6S1FWTkdAQEhFQkNCPjw5PUE/P0ZIMzw8QUpJRkhERElCPj1DRURKVFxaYVpQQjNIXFVZYk1KTUtMR0ZBQkA8QUFEP0FEQj5FQjo+QkRHSUlIR0VEQjxESExNS0dIQ0REQj9BQj5DQkJBQUZERj08OUM+PTs7NTpAQkNDPz09PUBCQENCQDw/Oj5FREFCQkZDQ0JEQ0ZFRktGR0E9QUJGTkxLSElOVFtXU1BRUE1HR0xJTkpGSUpPSUxKRERDR0NDRUZIRzk7OzQzNTM4NDs7QDg9NzYxMjk9NTMsNjU1Nzc2ODg4PDs5Nzk7Pz44Ozk5PT8/QDY9Oj5APENEPUE/REVLTkxEPkJJQ0tBPj03OEJCQEFAQUI8Qk5IQ0tIRklHP0FEQ0NISlFTXFtTSDoxR1ZcWVNbV0pOS0tCQj09PDw8QUhEP0BGRURAQ0BCSUpGRklGR0VJSElKSUxLR0ZCQ0NDQ0M/Q0Q/Q0lQRklFP0E8P0A9QD85P0NFREVCPD09P0NDQ0A+PD9APj1CP0dER0JEQkRFSURFRklHST5DRElHSEpHTlFQVlRNUFFLQkZFT09LRUZNUUhFREBDQkNCQUNDQEE2NjczOTU3NDk5OTk6NzkzMjM4NzMyNDQ0NjMxNTg2NTo/PDs4PDs8NTY/Ojk7S0E/Pj07OzxEOUdFREBDS1VNRzxBQkVFUT83ODg8QkNDRD9FSEtIT0ZEQURFSERIREJFSUlNUVxdTT4uMkVVUU5TWFxWS0hMQ0FCREM5NkBGQ0M7P0JBQUdEQ0dHRUVJSkZHSEtGRkNESkhJQUBERERFREVFQ0FFSEtMR0E9Pz9AQUNBPkFDQUZHRUE+PUE9QkFBPTw8Pj8+PkRISkdHRUpFRkNAQkNGSkdFQEdDR0NJR0pMTVJWVE5OSUFCPz1AQkFES0pFSUFBQURDPz89ODk2OjYyNTc1Nzc3NTk4MjY4NDUzNTQ2NDk2NzU0ODE0NztBP0E6PkE7PDc5QT02PT8/RTw7QD86OjtDREVHQUtQUkVAPz87REZHQTg7Qz9CRkZAS0xPTURFSEJBRkVLSENERUtMU1ZXT0Q4LDZOV1dTTExZXFROQUdDQkNAODs8QERDPTg8PkBJR0ZIRkVIREZISklJRkJBREhIRUJBRUJGRERERENDQ0hKSEVAQT0+RUVFRkNHSERDQkc/PT4+PUA+Pj8/QUE/QkJGSUpFRkdFRkRCQ0FESEZFRkVFRUdJRk5IS01PVVVPTT45NjkyODc/QkVFQ0dBOz9CQTkxMTc8Oj01ODY2NDc0MTc/Njg2NTU3NjoyNjQ2NzQ3OjQ7NjU5QEA/QD48OTo+PDc+Oj9DPj08Oj5BQj5FRUJFRURDRExDPjo4OD5FTkE/QEVDQkhARUpJSUVAQkhBQUZJS0hGSElQUldbWVNKMy1BUllXTUhRVlVSUkdIQkhCREQ/QUBGQj45PkNISUdDSEVGRElFSklKSElCQ0VKSERGSUhHRkVDR0JERUZGSjw+P0FERD9CSktHR0VHRj4/Q0I9Pz89Ozw9QERBQT09QkZERUJFRkBCRURGRkRGRUdGQEZGSUtNTE1LSVNVVUo8NTU7OTo7NkJBRUA9Pj9ARDE0PEBBRUY/OTc6NjUyLzM3Mzc7OzU0Nzc2NTc2OjU1NTY1NzgyOjQ6PTs8OzdAOTk7ODdAQj03Ozo9PkBDQ0Q5P0FCQ0Q+Pjs0Ozo5RkpSTU1HQURLRD9KQUI+O0NBRkdJT1JPUEpSUFNQW1JTSDAxR0tQU0ZMU1VSTFFTTElFRUY/QERCQUFARURJRkhJREZHRkdKSElKSEhJRkNGR0dFRklNR0VDREZEQDdLREM9Ozw9SkZESEdHR0dIRkVCPz9BQD5AQTY8PD1DQ0JEQT9CRkVGQkVFRUVFRUlHRkVERUlLRU5NSkdNSUtSV1JJOjo5O0M7Pzg8QkREQUNBPz85PURGR0ZHOzY7NzI1MCw1Njc2NzU8OTY6Nzg4NzY0MzQ1NzU0PjQ4Ojo4OTk9Ozc5PDs7P0A6Ozk8PDo/QkI/QT1DPzxDQjs7OjxFQkBKUVBLPEVOSUZJQz48PEA9RE5BSEtUWFdhVVNSVVRZST8tNkZGT05KSlBPVVRSVFNIR0ZDOjc9SUM8QUhIS0lISUNDSkxLS0dFRkhHRkdCQ0VHR0VHSEdFRkRDQUJGQExEQD89QERJQkhMSEhKSkpJQ0FCQD8/REFBPTtAQkJBQkVFRENEQkJDR0lERElFSEZGSE1MR0dKT0hHR0hKTlJRRUZCQUFGTERAQUJGQkBAQ0Y2QkNAREVHQzo2NDc3MzAzNzY8NTE4ODU1NTI0Nz41MTYyOTk4NTs2ODg9OzU5Ojk5PTw/QT49Pz02Ozk+PTo/RENCPzw8PzxAQT0+P0JBRE9PSUNCQ0RAQEJIQUVKQ0pHS0VOSFtjYFtYV1BXWEw9LDpOUERIRUhLVlRSTUtUVEdHSTc5RUhAQTtHTk9NSUZFS0tKS0VJR0RKSklEQ0FBRENIS0hERkNEQz4/TkRFQUFBPkBBQkdIREhIR0tJR0dCRD49P0A+O0BAPkJBQ0JFR0dGQ0FEREhFREJISkVHSE5FSUNKTklIQ0RGRVFQUElGRkVKSENIQENJRkI5N0E+M0BIREFGRkE5NDI4NjcvMzk3NzUzOT47NTc0NTM9OTU1Njg6ODU3Njo4PD45PDw6Pzw9Pz06ODw8OT49Oj09PkA8QERFPjs5REU8P0M0OkBET0lJRz9EPj8/RUZIS1FKTE5WU0lPXFxdZV9cV1tNNi4/UU9JSE9PVk9SR0VOU1ZQRkI8OEVFRz1DSUpMSkxKS0pKTUVHRUlISktHRENFRUNFREVFQ0NFQ0dASUVMQT07PkJBQkBGREZHSUVISkdERkNHP0A8PUBFREJBQkFDRUdGRUdIRElHQkZIR0VGSklCRkdJT0tJPTxGQ0VNUEtJRDxAQUBBPjlFSktAMTZBOzY9REJCQkRCODM4Ojc0NDU6NDk1NDg8NjYuODk2Mjo3OTUzOjY5Njo5Oz06PDg5QTtAQTs5OTc8PjxBNT9APjs/P0NFSEFBPkFBQD04NTk4RURPREhHQD5DQ0hKSktOSU1SWVtcUVRSYGJlX2BYTTAzTllcTk1MV1BaSE1ISVFLSkI/RElBRUFDSEdJSk5OTEpGSUlHQ0pISkZIR0JFR0lJRUVBQ0ZGRklCRkM8Pz86Oz5ERUBAQEhFREdGREZHRUVHQ0tHPDs9QEVIQj4/RUQ/PkZGTE5LR0ZESEZKSUtIRkhFS0tMQzw6QUdEQ0tOSUE4OTxBQz4+P0pGOzo5P0FCNj9CQ0VBQTk6Njs0NTY5NjEzNjc5Ozg3NDU9NDQ4Ozs2Njk6NDc1OTw4Pjo4PjY3Pzg6OTU8PT0+PTs8PT44QT9DPkFBOkJFQkA/RDc3QTtCSU1GR0dDQUZCS01JTE5ITVheXVxXX1lgYGFcTzktPFVYWVlPVFBXTklKSU1ST0NDQ0U8RUNGSkJFQ0VNTElHRUdFQkhMSkpHQkVDRUVCRURDQUJCQ0JBQ0NAQD1DQj9CPz9AP0VERURGRkRHRURJR0dKQj8+Oz9BQ0ZDQ0RGREVHSUlMS0xCQUNGQ0lJSEZFQkdNSj48Mz1HQElKS0lBOT1DQUM+Pj47PT0+QEBFREA0P0FDQT8/Ojc1OTs1NT0yMDM4OzE2Mzo3NjY3ODQ0MzM0Njc2NjYyPDs7PD4+Mjg6Pzk6PUE/OT0/PDs7Qjk/QD84Pjs9RkM+Qz46ODg2O0ZSTEpITUVBREpNR0lISk5TU1lgYl1lY19cWT8sLUZYW1lbW2JgXFJMSk5OS09PS0xESEVDRD07PEFHSUhIREdFR0hFRklHREI+QT8+QkM+Q0BDQkVCODs+QT4+RkBFQEI/QENER0pBQEVGSkRIRkdERkFDPzw7QD9CQkNIRkdDREtPTU1NS0RDQUZOTEdIRURLTUhDODU8RUVGUU1HRT0/QkRCSEI+Oz08PkJGRUM+QTM+QUNBPDs6Ozw4MjUzNzMzNzIvLzY6Nzc5PTY3MzY4NDs7ODkyMzc9N0FAPDk1PT47PkJDOjpCPDg9P0A7QD9APjs+Oz5BQEJDPTc2Pj1HQkxNSklKS0RKSE1LSU9TTEhUXGFkZWlhWU07LDJQXl5aWmFfYV9XTk1OUEhIUlJJTFNKSEY9PkBARE5MR0lFRUVHRUJFQEE/Pj08Pj9DQ0FGR0ZAQjw9PT89Pz0+OTxARkZGR0hHRERGSEZGR0hIQ0RHSUhCRDtAQkZKQ0dGREVKVUtMS0lDQUNEQ0tISEhITEpDREQ8PURGREhKRkZBQUNIRUNGQEE+PEBERUFBRERBMTxBQjc2OjkzNjYwNzYzNDU1MzQ2MzMzNzU3OTc3ODo7ODoyOTk0O0U6PjozOTk8PUBBPD49Ozo8PUE9QEI9QD8+PkA7QkE8REI5QDdEQkNKTVZTT1JVREdNTFJPU1BMVVlaXV9gYlBILyw+UVpfYVtdXlFUU1NQS09ISk9QUFRGTUQ+R0dGP0BGTk1HRUdIRkNBPz4+RD89QD9DRD9CSEdCRUc/Pj88Qj44ODg5R0ZJTEdFR0FER0VGSUlFRUZJSEhIR0RFQUNDRUZBRkRJT05VSkNCQkNEPjo+QEVMRkRHRklGQkJHSEZJRkVFQkRJR0ZHRUNCQEFBPTpBQkRISEE2Ojs1NDQxNDIyNDg4Nzg4Njg1NTc4MDMyNDU6ODI5Nz02PDs9PDk7PTo1Nz8/Ozs3Oj49Pz06QEA9Nzw/Qj8/Pzw8QDc8QEU/PTlCQEJKSU1MUFVcVFZMTk5OWWBQXFhSW1xdXVtQOiwyT1dZYGJWW1pRTVFVVE1HSU1SSlBQUURJSEdRREI+P1RNS0pKRUY/O0BAQkJEO0NAQz9BQkZBQEdCQkNBQT49Pj9ASEZISUpGSEdIRkRHRUlEQ0VKS0hGSERLTUlDQUVFREdLTFBNTEpJRERHRTkzNz1KRkZBQUFBRURGR0xPRT9HRUBFRUdFRkVIR0RDQTo2PkJESUxGPS45NzgyMzUyNDc4OzM4PTo5Nzo6NjMyNjc4OjEzNDk5OT49PD0/Ojo7OT0+Pz48Nzs9PT9BPDs9PzE4PDs9QT03OTk7O0VEQ0FFQUhHRUVNS09SWFNTUlNSU1pbXllbXVtaVVdSRS0sPk1RU1NYW1NZUk5PT1BUTUlOTFNKS0dQTk9SUE5AOUBRVUlIQ0dEQT1CR0JAPkJARENDQENBQ0BCRUA9RkA9Pz5ARzpIR0lLSUlMRkZHSERGRERIS0dISElMTExKSEhEQUVGTExNSkxLR0pJRUE/Nj9GR0dEQUFGREZGQERIREBCRUNCP0pGRUZIRkRFQj07QUFCREdHRUA9LDU3ODIyNjg5ODQyNDs6NzU6OTU5ODE5OjY1NjY5Nzc4N0E7PTo8OTw6QD49Nzw/PT1BPjs5Ozg7ODo6PT03Nzw8PT1HRkpTSkdGRUNDQlNQVktOS0pYVFBWXGBgX1taV1JLSDAsNU1ZVU1TU1JQVFRTUklMTUpMU1BJSENHUFNdVVFWST4/SEpFQkNDRUFBRT8+Pz9DREFERkJCQ0BCQ0ZIRUZDQEE6RDlIS0lJSEtNSkJHR0ZHQkRHQ0dGRERITUxKSUhEQkJARElIS0lESEtIRUhEQkVHR0JGQ0RAREpFREdCRT5DRUNEQkVDSUZFRkVAQj07QUJBRkREQkFJPzQ5NTQ6Ozo0ODg2NDc5NTo5OTg0NTk2NTs7Nzk5OzY4MzY8OTo6Nzw2QDk5PD88PDg9Pz04Nz0+Ojg5Njg9PDk/PjhFQ0RTVlNHRUJCPUlMVkdKSkhFS1JXXV1aXFldYl5eUTgsLEZbYF5WV1VVTlBRWFNSS01JRU5QST5HU1lcV1tXVkw6QEZJR0VFREFFRkQ9PEBFRURCSERCQ0BEQkJGRkU9P0RNRENLTktJSklNS0dJR0VGRENFR0hHQ0ZHR0lKTktGPUNAQ0dFSElIR0hGRkhFREdIR0NIQkVBQ0ZDREdNTEQ/RkNBR0VDRUlISUFDR0JBQj5BR0dIP0JFQjszODc3Ojo2ODo5NjY2NDU0NTI3NzgzOTw5OD47OTcyNTc7OTQ1NTo1PUA8PDs9PT0+PT9AOj49N0A4OkA8Oj49Qjw6QjxHT1FRSEJAPENBSUxJTFVJP0JMVGJiZVtcXmNfV0UuLDdUY2FTWVphW1xUUE5XVFNKRkVKTkZPVFFdXlZZWU9JREBNVElHSE1NREdHQ0VEQkRDREVGQkFHQkNJQT49OkNQR0lFSktKRkxMS0xLSkhKRUdGSEhLR0RISUlKTUxNTElERk1MRkRGRUlHRkhKSEVGSEhAQEE/REJBQT9GSUtIP0FISElJRElGSkVJREZGQD9FQUNERD09Qjo3Qzk0PTc2NzU5OTg5PDU2OzEzNDw1NDgzODMyOzM1MTA7OTg7OD03PD1BPjc6P0FGREI+Oz48OT05Nzs9Qz0/QDw6QTtESEVJSkVEPEFBQEhHVFFLSEBDSlBUYGBlX1lbV0s6LC1GWF5dVlZkYWFcXllRWVVSUEhLSUpQW1FUWV1ZW1VPRD5HSlBJSktKTEpEQkZHQ0RIRUdESkFBP0VFRzw5Nz1BVURDSUJHS05NTkxJTEpKTEtMS0dISEdJTUtLTElJSExRU0VGS0pBQ0RFRkpISkpGREFEQ0JGQEBCQjxCQkVFQEVIR01KR0dFS0JGREZIRD8/QEZEQTs+QDQ1Q0M4OTk4NTc0Oz47ODs7OTowMjQ2NjMzNjc2NTU1NzM0PDo4OT44PTo7PD03OztAPkQ/QD87Ozo5OzY2PUA9Pzw3NT9BRUNBREM/Oj4/PEpAR1ZYTUVJS0xRW1deXmRqV1ZGLiwyT19bWFlXX2VcXGBjWlNXVlRQTlJQYF9aW19gXFRRT0k9PUpNT1FOTElGRkNERkZHQUNFQ0NHQ0FDSkM7Oj09QjxFSkNFSkpOSkpHR0lJSElRS0ZES0RFTExMTEtIRExLSkxKR0lIQUJHR0hGTktMRUNDQ0NGRj9DQ0JFRURCREZHTE5IR0lFREVIQkRDRURCPkNCRURDODE4QERBQDs2Nzc4ODc8Pjg8OD00MzY3MzQ1ODMzODk3NzY3Njc5PTk7Ozk8PTo3Ozk7Ojo9PkM9Pjk7Ojs8Ozs+PTE8PTY8PztBQD03ODs5Nzg5PUZbV0pHS0RNUl1YWVteXl5MOywsP1NaYlteWl9gXVlgZFlWU1VVWVlgVVxhX19iWE5NUE9MPzxKU09QSkVDRENHRURDPzxAPjtFREVHPkZCQT5ARUFCTUdGRUhKS0dERkpJSEdKR01DSkdKSkpITktLSUxOTE5OSUtFRUlKSUpGTUxNRUZEQ0RDRkRGQkVHR0ZMS0ZGRUxOS01PSD9DREZDRkNEQUI+P0I/NzNAQ0VIQzs5NzY4PTo4Ozw7OjM8PTk4Ojg3NjczOTg8Mzk4NjY6OjxBOD07OUA8PTc7Oz05Oz8/PT08OUA/Nzs7QDowPUVLPjJAQz07OjQ3NzszNjpCY1ZKSEBMSlVSV1RXW1pWRC8sNVJTWl9hWllbWV1YYWJZV1tVUlpbWF9SYV9fWVNRTElRRklGS0VQSEtGREJGSEhHQUI5PDs8PUVFREZERUI/QUZEQkdLR0lCSUhIRUhISUlHSkhJTEZUUU1LR0lLSU5PT09OTE9MR0NFTUxJTE9MR0tGR0dJRUVHR0dHQkhJSUlJRERMTk9PUUpDPEA/QURCQ0Q9QEZLQzRAQUJESUE0Ojk7NDc7NzU4NTY6OTw1Nzo6OzozPTk4MzM5NjU4OUFCQj48O0BAPzpAQEE8Oj09PDg+Nz07OTo7Pj05LEY+RD89QjY+Qzc2Ozw6OjQ8Pl1YUFJLSlZVU1hQXl9eUEQsLD9TWVlgX2BYXFlXVVBSUVNSV1NYY2RZXVdST1dVT1BOSk5SS0RMSUlHSU1DR0hKSkdDRT0+RD89RUFAQj89PkBBQUZCQ0hISkZEQkVFSUZISEhLS0xMVFNOTk1LSUlMT01OS05MTUhFQUNMTk5ORkNER0dOSUZHR0pJR0ZEPkJDS0RGTVFSTFJHQj08O0FDQ0JBQUNMVEg7QEFBRUlGNjk8ODcyNzc0NTo4Nzk3NTY3Ozo6PDc5OzQzNjY4Njw+QD1CO0A8Pjs8Oz5AOj07Ojk7ODo3Oz89PTo+PD1CRjg4QzZIOj08NDdBPTo8PFNQUVNMTVVQUVpZXVlaWFM1LC9JXV1bWVtWWVVRQj47NzQ8T1JZVlxaWVNPT05TUFNSUk1SUU5ISEdITVBKR0lISElJRENERDg9Q0A9QEBCPjk+REJCRENGSklIREZCSUZGSUtJSUpMT1BOTU5OTU5OS0xPTkxPSU1LSUdCRE1PS0dDQUNOS0VJQkdLSkVCOT5DR0lPSUlKTFBOSz08Oz1CREFARERJVFdNPDxDQ0VIQTs1ODk3NjI1ODc7NjoyNjQ6Njo5Nzc5Pjc3NDU3OT06OTw9Oz4/QD46Ojo7PTs9Ozc7PTc5NzY5Pzs0ODg5QT1DNzlBMkBBPTc3Ozk+RU9LQktRTlJKT1RUVlhTYFZLOCw4XGNiXFxaTko9NC0sLCwsMTtJVFVUV0tMTkdQUVRRTUxFU01OTUdDSEhLT01IRUZHREdJSEdFQD48P0BDQD83QEFEQkRFQ0VIRUZFSElJRUtNSUlJTkxLTU1NTk5RTktNUU5RT1BMTEpKRkpIRUpHQEFESE1KR0hISkpBQT4/RERITUtHR0tIUEk9Pjs6QEI/QEFFRlhlVDg8Q0JCRUY6Ojk9NjM7Nzk3PDc3Ozc2Mzc3Ozo4NDs9ODk6Ozw9OzM8Ojo+Pz89Ozo5Oj48OTc4Ojs9ODY1OD02Nzo6OTJAPUA+Qzo9RUI5PDU4OkFVQ0NCS1RRTk5SV1VZYllYSi4sPFpgYltWTUMzLSwvMzY0LCw4OEVYXmJUT0pLT01XT0pJSE5KTUlKSUVGSVBKSU5FRUZHSEZGSEQ7QUI/QkZHPj9AQUVHQkNAREdGSUhFSERES01KTEtLSk1MUFJQTk1MT01PUk1NT01MSkpJT0hGRkNBREdHSkpLRENCSEI+QkE9SEpMR0ZJS0lCQj87Ozk8QEA/RE1SW1M5Q0ZAQkZCODo9Ojk6Ozo5Pjg3NTgyOzo4OjQ3PTo6Qj06Ozk7PTk4OTo5PEI7OD84Nj0+Ojs9NT04Mz09O0E7PDw8Njk4NTs2PEU7PUFAQTkzNTZPSD9AQkRQUExZUVBXWl1eUkc2LDZVYFdWS0VBMzY8SFVPUj8wLC05UVlYWVFPTEpOTlBPTVFLSklTTElGSEdHSUlKRklISElFRkY+QEVIQ0ZDQEVAQEVDQUA/QkRKS0VFRUdERERLS0tPS0hMT0tQS05QTU5PTk9PTUxQUk1MTElAVEdIRkNFSEhFQ0FISERAP0dEP0hHRkdFRUZIQ0Y+Pzg8RD1APz9GTFBHNURFRUFBQTo2PDg7Ozg4NTs5NDY0ODk+Ojk6PDg6PD49QDs1PD09PD08Ozw7Ojs7PD88Ojk6PDU1OTk5OkM+Ozo8PTY5PTw6QUI/QzxBRjs9ODFISz49REFCRk1QTlRTVmBoYVZOPC0sPFFRQD03OkVaUWFcWFtRQC0sMTpJUFJWVUlLSk1OUlFTUERATU1LR0VCRElJSEpIR0ZFQkRDQERDSEc/OkJEREZAOzs5QUZJSEdCRkZDRUJIRkdHS0tJTFRNSkpOTExNTExNTkpMT1BOSktIQ0JDQ0JJTUVCQ0RCRkVCN0NHQUZFRkZDQEBISklKRj1DQkRCQj8+QkhHPzdDR0NCQT84NTc5Ozo6Ojk6ODY1Njc8ODc5Njo6Ojw/PDs1Ozc6NzY6Ozk5PDg8OD9APTo9Ozs+OD46Nz85PTo6Pzw6Oj4/QUM+RUpDREdDP0BGTz9APkVCQUFJTktNTldeXlNVTkA2LCw0Pzg0PFBgVV1dXFhYUFA7LCwvR1VZXVhVU01OUFBNUU5IRkpOS0NOST8+QkhISkZIQ0ZDQEdEP0NEREBGQ0VAPDQ1PkNIRkRDRkdHQ0RAR0dER0hLTE5KR0pKTk5KSUpPTklMTk1MRk1MRUNGREFBRE1EP0pKQURDQjxEREhERkRDPTxFSUhLS0lFRURDQkNAQkJCQzVBQ0hHREVAOzQ0ODI2OTo5Nzo6NDg6Ojk8Njw8Pz87Ozw+OTU4ODU4ODk4ODc1NTg4Pj88Nzo6PkE6OTk5Nzo7QDw9Ojw8PTxCRUZPUEdJS0RJT01IQUBAQz4/RUpJS1lLS05QWVRRRjwvLjY+SU1UWWRbXVlUUUpNTTUsM0tQWlVYWlZKS01LUVVQPkVMUE5HTUpEQENJSEdMS0hBR0dGQ0JCSERDQ0NEPz44OUBEREdDREdISEdER0pFQ0VKS05ISklNTEpMS0pLTVBKTE1OSUdLUEtJSENFPkBFRT5KRkRCR0JCQEA+RUNCPj8/QUlJT1BPSkZGQz8+P0E9Oi5DQ0NBRENGRDotNzQ2NDc1NDg5NjU7Ozg5PTg3Pjo9Nzc8PT03NzY2OTc8ODs5Nzo8OT45Ojc0OTw9Qjc6PDxAOjs7OUFAPj1DQENLSUxKTEFKS01LSUE9PUE4P0ZLUVRPUEdRVlVWVlhQRj9KUlJSUlJSWVpXVk9VWFVELDNJWVFcVl9dVU1JS09PUExGUE5NTklNTU5LRENKTkdIR0VIQkFCREVEQUJGPj9BO0BERklFQ0RHRklER0lLR0NES0tNTEhKS0tISUhJSExPTUtOTEhKTE5KTURCQkNAQUJFREA6QENDQjk6PENFQ0JBQURGSUxOTEtISkZBPj89Piw7PkFBRUBGSUM3ODE4Ojg1NDU3OTk7ODg6OTY3OTg9Njo+Nzs6OTg0NTc7PT47Njs3O0A5PTs2NDc3PUE8Pj1ARTs4Pjw/QUJBPzxCSEBCSEZARFBIR0JEPkFBRUNHSFdSUE5QUVBPVVBTUk9aWlVaWVZPUVRbXU5dVFtcSjM1U1ZWU1hZVVBNS09SUk5IU1JPS0hKUEtQTElBSUtLSEVEQkBBQUBBQURBQUJAQEFBREFGR0VJRkZFR0VHSEpISkpMTUlJSEhJSEhKS0tITE5NSkpJS0lETU1LQT9HRDw/QUFFQjw+QDxBPT5HRUI9QUNAQkJKTUtJSkVBQ0NDPzQ/QD9AQENDR0VDPzg2Njk3Oj07Ojg6OTk7NzUzNDU2Njo/Nzk3Ozg1NzswND09PTs7OTxAPT87OTw8Ojk/OzY/Qjs7OT5BPUFBQD46RkM9Q0VCOUdJR05TRFRDRkRBSUNLVFBPT1RVVk5OUkxTW19ZV1xZVlFUVElQUF5WWVM4PVRXUFFWVFVRTVJWVU5PT0lOSktJS0lPT09OQ0RKS0ZERUFCP0ZGPT89PT5CQUNCQURDQkhISEhHSUJHR0hIS0lKSEhHRUZISEpKSUtLSEpMS0xLSklJTU1IRUZDQ0JHRz5BPj5CREA/Pz5BRkJBQT8/P0JEREpIR0tKREE+Qj8wPkQ/Q0RGQkJBQTk6PDg+PDo5OTc7NTg9PDg5MTg3OTQ3QTg6ODc7Nz43OTY6PDs3Ojk6PDw6ODw/PDw3Njs8PD89PEI+PEM4Oz5DQkBAPUFCOzxHRUlESFFCQ0A9REVHRkxPTk5NUlNOTUZGVFZbWVdfZltTUFVKRlZYUlhHOkxWWFFMUlVMUFVYU09NTUtJUEpHT0pHR0tNTExFPkhFRj9DQkRFRkM+ODw9P0RFQkI9QENFRUdGQ0hGRUpHRklGRkdKRklKR0pISElLSEZKS0xNTEpMR05PRkM+RUJBRD1EQUFBRUE9QUFBQkRCQT5AQkNGRUZDRUJGSEVDQkI/OjxBQkRGQ0M9PT44NzU2PT88OT03MTU5OTs4OD01OTk3Ozg9OTo5Mzk7OTQ+Oz44OTU5Oj07NzQ5PDw7OTc8Ojk+QD89QD49QDo9QT9APEVEPzdGR0xFREg7Pzc8PENHREdGU1FPUFFQUEZCT05WW1tkZWNYU1BQUE5WV1VQPTpPVVJUT1FMUFVWVlRQU0JMT01GRkpOTUtKS0lISklGRERIQ0hDRkJDREA8PkJEQ0FBQT9CREhDQ0NARkRERUhER0dISUlKSUVHSEhIRkpHSU1QUVJHR0xLUEo+PkRFPkFEPTw/RUZCQkE9PUA/RENDQkNESEVESEFFRkdGQ0JEUVA3QURDRkZBQUFAODk5ODw+PkA7OzU3Nj0zODtAOzY1ODo3Ojc7Ozc6ODw6Nj09QzwxNzc8PDg4PTs6Pz06PTs9QT1APEA9Pjw3Ozk9PUE/P0dHR0lLSEw/QDY7PUFAQkRISk1PUlJOUE1OTUpQWFxgaGdbVE5RU1FUUlJOQzZDVVVUU09OTUtRUlNXU0hJSU1LRENJSkpMSklKT0pMQ0FCRUZEQz4/QURCQEdEQD9CQkFCQURFQUVAQ0JAQ0VGQ0ZIR0xMR0VFSEhITEpJT05hVlFMU0tHTk1LQT4+Q0NBRD05QklKRURFQUQ+PDxAP0FDQ0NHRkNEREtPRTtCSU5PQDNARURFSERFREI7Nzg9Ozw7PDo8Nz04ODk8REA9PDg1Ozw5PTg6Ojk1OTc4OkI9OjY1OD0/Ozs8Ojs8Qz47Pzw/PT1AQTs4PD49PUFHQUNGSkhKTk1GRkBEO0E/PkBFSElPS0xSVU1OTltERE1UV2BgWVFVU1JWVVFKSDM9UVRXU1RSUk5MTU1RVVBKSktOTEdFSEpGSkJNSElKR0ZBPz5FQkNCPkNCP0NGRTs9PkE/RENFR0ZBRUNCQUZGSEZJSUdJR0VARkdGSkpJSU1cXFRRTUNCR0lJQUg8PTs5Qj41NT1HSUFJRkA7P0JCQD84PERBQERDRERKR0U/QEJGR0MxPUVDRkNFR0U8NzZAOjw8QDk7OD03OjQ3Nz0/PUA5OTc8PTtAOz49Ojc6Oj09PTo2Mjk5Pzs7Oj46ODtFQkA/QDk8Pz49PEBBQT1DRkdISUJGSU9HSENHQz08PT88TEtUUEdPT1VSWl9PRUhMTVdbWVBXVFNRUVFPSi8zSldTUFFUU01PT05NTlNQUVFIR0hNSEdHSz5GQ0tHSkVFRkZJQ0dEP0VFQUJCQz82N0BDREM/QkQ9QkFBQkVHSEVGSElJRUFFSEVER0tNS0hJUk5NTkc9QEBGP0A8Pjw4ODo9Njs/RkVER0hART5GSEJCQkFBQERCQUNGSUdGP0Q/Q0RCPD5ES0RCREZHQT04PjdBPDg8Pjo3NjEzMjI3Pzo7PD01NTs4ODg5PTk5ODc6OTo9OTU7Oz0+ODc8OzA6Oz05PkA+OT06PT5BR0NGRUpGRUZJSVJIRkNAQ0Q6QkQyQVBWRUpMS1FWV11YRUdOT1BYWFdUVFRTT1BOSC8tO1lWVE9PUUpQTk9PTE1MS01MQkhLRUhCQUxGREdCSElJR0xLQUVAQkZBQUREPD0+OD1BSUdFQEBCQ0NHQkhKR0Y+RUxJSERERUhKSEhKTkxEQkBDRklCPz8+Rk1BOjw8OTU5NTU6RUhJRUdFRUFESUVDRUBBPjpCRUJGR0hKSEdDREFAQUA7SEtEQkNEQTw+PjY5PD47Oj46ODc1NDU3NTo7OzxCOTU1Njc4OjQ0Njo7Ojk5Nz09Ojg6PT89Njw2Ozk7P0I6OTs6PDxESEFLRE5PREhJRlZPTEdGSEhCQkJEQENLQD1FSERQZmdXSkNMTFJUUVVXVlZVUlJTRTEsOllZXlFVUlFPSEtMS0xKSEtNRElBREtEP0RCRENJR0dFSUxNSEI7PzhEQ0JAQD49PEBFRkRGREM7QEpEREVDRkZIRUVJSUhKRkdJSUhJSk1NRkJAQUVCQ0E5OUpOPzI5Nj4/ND05PEhKSEdFRD5CSUZHRUFAP0VEPkNGQ0ZFSUxFR0FDQT9BN0VGQ0JCQT89Qjw6QDs5P0I6Nzk7ODY4NTc2ODg0Nz08Njk4NjI0NDo9QT07NTk8ODVHPkE/QT49PEA+Pj1AQkRDREVGRERBRkxMSkhJSUhLTlNPSEVFSEBPPzg8RUA9QUhCSmNqUEhIUE5UT1NRVlpWVVtUUDcsNE9aXFRbV1FST0xLTE1MTU1JTURGQEtEREFEQ0NIO0ZHRkZNSkVBQDxDP0NFQUJCQUJCP0hHRUI8RUZERUVFRkZHSEhIRUdFRUdHRUpISk1JRk5FRkFAQUM/PEBDOzo6Mzs2OT4+P0NER0dFR0VDQ0ZIRkhEQUZCQ0Q+P0VERkZJR0NCPz9DPzE+Q0NDP0JAPT04P0A9PkFCODU4Ozc2ODw9ODU5Ozk9Ozs6NTY2ODo6QTw2Njg6Nj8+PT46PT1APUA/QURBRkpGSEhIR0Y/Q0hHSUdBQklNR0xMS0BITU5ERk9IQUFFTEdJSE1TU09LTVJQSVVVVVdXVFVXU0QsL0tTU1pTV1dXUVFLS05JSlNOTE9NS0xFSUlESEdGRkNCRUNCSkZJRkZKQ0pFPkA/Q0RGQkZGSD5CQEVFRUVGRURER0lMR0ZLSkhHR0ZIRkhKS0xOTEREQktAPD44NzUvPDs5OzU9PENERERFR0ZJSERCQkVFR0VDQUM/Qzs8REZFRENDPD9ERz4xPEJDQERAPzk5Ozg8QD9GOzk3PDo5Njw3Nzw1Njg6Pjo3OjYxODw5PEA0NTk6OTg7QT8+P0FAPUY9QEhIR0lGQ0RMRExFRklGSkZAQUNKR0lNTVBBTE9LSUFLSENERUNKU05SU0xLPk5PT1ZTWFpWU1ZUUFA4LDpUWU5SUFFUTldUUElGTE1VUkxLSkdGREpVTEhGRUdIQkVESUNRTEVGR0pIQEI8RENFRUVHRz1EQkVERkZDREZBR0xLSkpATEpISEpISEdHSkNNQkhPP0hBPzo4Pj04Mjg4NTg8PDo/REVDREZIR0ZBQEVCQ0FDQ0I+Qj5COj9FRD49QD06Q0E2NEFEREBBQz4/PDk4OTo7OT05ODY9NjM3OTo6Ozc7PTw8OTw8Pzg3Pzs5PTk2PDs3Pj0/P0BARUE/QkRGR0lJSkJDP0dGR0VISkZGSUdGSUxJTU1LTEpLTUhFQ0dHR0ZFUlFUU1ZTSUlBT1dVTlVWWFhUWFRELS9QVVNMTE9RT1VSUkhJUlJXTU9STEtEREpHS09IREVJS0VBTUxMRUlGP0VCST84PkhDRkhEQ0REQUJDRUlHQUNJQkRES0tHQ0pJSUtLS0lMSkRGQEBEREZFPjo6PUdGQ0Q6Mjk6Ojo8Q0JFQEJGSUhAQ0E+Pj9DQkE8RENGR0c/QkZEP0FAOjc2Mjs+REFCRD9CRz86Pjo7PDo6PTU5OzczNzU1Nz8+PD09P0I2Pz89OTo6PDo+Oz44PDk+QUVBQUdIR0ZJQ0RBQ0pFQEBAREVERUpCTEtJRk5OTEpLS0hLSE1HR0dHQEdOREhOT1RUR01NVFJUUlJVUFVYWlZROiw0U1RSS01STlVSVUtSVFBYUlFMSFBMSkxGQU1USEdISUNGT0xMQ0hKQUtBTEE9Q0JAQD8/QkQ+P0Y/PkZJRkVHQkRBQ0ZIRUdHSktLR0pMTUlHPD9BQT5APkI4OkNGR0ZFPENHQT0+P0JAQkNBRERDQ0JBPDpBQkFAPj9ESlNQSEFGQTw+Pz0zNz4+P0I/P0A/Q0RGREA+Ozo5ODw8NzcyNTgzMTg4Ojg7O0Q+Pj8+OzQ+QTs9Q0I/P0I8RENCREZDQ0lITj9GRkZFSUNFRERERUBCTlFHRkNJS0xPSz9ISUxKTEdJRUtKTExKO0NMTVJNS0pPUFVUVlRWW1hZTzUsO0xPT1FTUlZQV1BTVlpjVFNMU09HT1BPSkdMT0tMSkVFSkdHRUtIR0ZFT0RER0dAQDg9PjxAQUBAQ0RFQ0RBQT9BQUNIRkJIQEdMR0hLTFJORz47QDxCPD47PkM2Q0lIR0RHRkc7OkBBQUZGQkRAO0JAPzg8PkBAPkJCRUlUUkg5Oz1APkA+Mz4+QkVCQUFAQEA/PkNAQENAOTg8OzoyOTk6Njk2Ojk5MjY6Oz9APzk7PUBAPz5AQD5IS0NESEdDSUdGSkVMRUZESEVNSEJDQkRIPkFBRkNGSE5NSEA7QEZJRklMTE5NTE1QTEZJS1JTVVFLSUtLXFZWWVdbWEk+OEhRU0tVWFdTXE9LUlhYX2FRUE9LSk5KR0lKSUlIUExJQURIQ0JHTkxJSktGR0dJQzU3Oj4+Pz9AQENCRz4+Q0E9Q0ZCR0VCPUVBSUxKS0pKSz0+Pjs7Q0FBOz4/S1BNTEdERUVGQkBCREVIR0VGQjo+Qz05OzxDP0E/QUNLUEw4NTM0P0FFNzU/QUE/QkJCQEFAPEVGRERCP0JAOzo3OjpINjM1Ozg6ODU1PEJDQDw9PDtAPz1CRkRDTklDR0hCQ0FARENKPDo4QEVHR0lFQz9AR0JCQERIQkRIRT8+PkFKSkVNS0xMSFJOSkpKUk9TVlBQUEpEWVhcW1ZTV1pOWj5NVFRVV1RRUUpGPT1DUllVUVBLUk9JSU1PTEhGTEhOR0xGQ0NGSE1OTEpKRkxHS0A9NTU7Qz08PT9AQkJCQUFAQUNKSEdKRD8yREpQTEtKSUQ/PT49PjxFOzs8QUlLS0pIR0dKRUNDREJCRUFGSEFBPD4+PD49PkA/QD4/QExOODk+Mzo9PjA7P0JCREI+Pjw+QT5KTkdHR0A9QD07OztAPDk8ODg9NTQ2OUJNREA8PTg8Oj9KREVBOkBBPj9CPzY/REFHSD4/Pj47QUZEQ0I+RkVFRERISUU6QkdJPUNQTkdLS0tHTU5RT1RLUk1TUllUUUpGT05bX11XT1NYVUU5S1FQVlFNQzk2Mi8tMDtQU0tPUU5RTFBPS0xTTEpJT1JQTktGQ0hNS0tKSk5GSU1EQz85PTg8PDo+QEBAQEFDQUBJSkhITEI6NTxLTEpLSUFFPkBAOjw7Pj08QUBASEE+RVJJRUNCQ0A+RENDQ0hCOztARDpAQT1CQT4/QUBJSD5BPD4xOTAxPUM/QEJBQT1AQkRARkdKSktDQjxBPTtBOz5AQkM8Oz43ODo/PUA9OjQ2NzY9SD8/PTg8PEBHO0I+QEJFRkdGTEtHR0RGTEY/TEtDREhFSkxHRUpMT0VCSUxQTUxJSUtQT1BTT1BSTVNSVlRNT05NUl1VUlpUWFc+LzdIT0xFOTIsLCwsLiwvOktNTFFMUlRPTFRJUE1NSVBLTUhBS0VIQklBRUtHRklQTU1LQD06OD08OT09Pj9BR0FASEQ+RUVBOzZAVUtKTUhEPkI5OUA7Pzw7PT48PTw8NT8+QUJDQz49Pj9AQkhDQT5CREFAOz1AQUNFQT4/Sk9AQUE9OCwvPkVDPzw9PT4/P0M/QURISlJQS0JAREE/Qj47QT9FQTk7OTw5Pj9BQTs4Ojg6QUdIRUI9PUE8Qj87PEdCQkdLRkpIRkZFSkdEQUhHRUpFR0NISUdHTk9DQDpIUEtNS0xOTktMUlNSUVRRUFVST09PUVBdVltXVVlZSzIwODs9PTw3NDY6SkhMMTNCU1JRUlRMVEtIUlBPSE5LS0xLRD9GQ0hFTEZHSEZFUlBQSkczPj04PD4/Ojs/RENFQ0FAO0RKREVKR0lNTExLREA9Oz9CPTw7QD47OD09Ojg4NEM/RT8/PD07PERGRURERkhFQEI+QkJFQkY/P0JDOz9CPjo7PUVEREI+PT9APz5BQkRHS0dVV0hMSEhGQT46OTo9PkFBOT07NzhDQj5CPD88Ozw+R0tHPzw/Rj8/PUBER0FFSUZERERCRElKPENFSUtIWEU/REJBQklGQjg8RkZMS0xOTE1PUVBSV1VQUlVQUE1MVVRQVl1bV1VTV1A+OTo8QE5OTE1NU1JWSEkxQFFWVFVRTUlMSk5PUE1MSklLSkVEQUhHQkpITE9GSU5MSEhGPj5BQDk9QUE8PUBAQkVDOkFFR0VGR0ZLTVBNS0k8QkJAQjxCQkA9O0E9QUA6PDdBST5CPD4+PEFLSkhGRkNARERFQ0NFREJEPjw5NDc+Rj0+QkNBQkNEPj9EQ0I+P0FFSERLS1RJQ1BRTUU+Qjs7Nj1DQ0EzPDw6Pj4/Q0VBPz46PUFARD89Oj1CSkE8PEQ/RUdFPkNGSkxGR0NHQ0JDTEdHUE07RURERkJAP0dER01MS05RTFBRU1JUUU1SUVBOUlNWUVNQUlZSW1NCUE1VW1JSUVZYU1RRVVVFMjthXFhQUElPT01LS0dUSUVLQkFHSEhGQklGREZISklPTUxJOkdDQzw6QUQ/QT8/QENBOj1APz5CQjdITlBRTEtGPjxDQj1AREA9PEE9RkQ/PDg/PT1BPTs/Oj5DSEpHRkNDQERFQkJBQ0M9PkI+Ny41PkFDQUJEQEFBPj5CRkRBQz9BQz1ERk1DQ0RLX0tAPjlEPDg5QEA/QT1CQkI/QENBREQ7P0A6OTxANzo7QD88Ozw/Q0ZFREFER0pJRkJIS0A8QEE/QlFGRkJAPUlFRkZAPkRETU1PTVBKSk5TVE1PUVJPVk9ST0tOTVJSXVFVVFJWWVdZVVNVVE9OVFRVSzE4UFxQUkpPUUxTR0tQUFlZS0o7SktGQkRFP0RAS0lIRkZMS0ZDR0M9OTxAPkNDPj5AOkA/Qjc4Oj08P0tPTUxFPjxDREVBQj8+PEJDRUA8PTw/PTw6PkJDQUBDS0dIQ0NFQUFBP0FAP0I9PT9AOzg2MzxCQT9DQkNEPztCQkJCQT9CPz9BQEZISERISklGQ0c/P0A7Ojs+REJFSEVIQkI+P0M9Qj8/OjE3PTw7Pj47Ojk7Pz9BQUM/QUdGS0ZETExEQT06P0FDRjxFRj5BSEdCPz8+QUlPTk1MTVBJUVNST01KTE5LREhEUk9TWFpcVlFRXFdUUVdSU1BLUlJUUkUzNEpVWEpQVExPQUxQVVZQW1FISkBDQkNGQkBESEZKQjVGSERKR0lDPD8+PT88QT9AQUJART06NDtDRklGS0tIRkJBRkdFQUE7OjQ2PT08OTI5PUJEQ0VGSEVFSkhKSEdFRkFFRENDQkRDQT5APTw8PDg7P0JBQUNBQUBGQEBAQD4+QUM/Q0RGR0dEQExKTU9LSkZBPz48Q0RHRkI9QEJDPDs9Q0A+Oz83MzU9PTw4OjY3QDo7Q0NAPkVJSURJR0lNPkJBPj1ARD8/QD9JREJAP0dAQ0ZKSklQT1ROS09TTUxKUFBSSklGTVhRU1hcWFBPVlVaTk5YU09RUVVSUFpTMjRLU1FOUVlQUEpJT1FVV0hNTUVMQURFSEZBR0RCQ0pEQ05EQ0hJQT1AQDsyOz9CQj89RUBGOEA/RU5JSUlISUZDQ0dERkRBOT83Ozg7NTY2NjhCR0VFRENITEtLSUpJTEhHRklHREhGSEVCPDo/PTw3PD8/QkVCQz9BQT8/QT8/QUNDPj1BREBJP0RITVJRS0tHQ0FCQkBDRERDQEhEP0I/QkBDPTg5PDQ2OjQ1NTw7PDlAPTtCRUpGRUdISUlNQkM8PT1APj1CP0ZEREZCP0hDPkZERElLTU1PTFJQTU9LSUtRTUtKT1JOUFJQTFZUWldRV1JRVFVTUVRYUVhZSTE6UFhWVFRQWEtLTk1RUVRPQ0FFRElHRU5GRUlHR0pEQkhKQ0FERz5ARENANjk7Qjo1PUhVP0FBSktMSktKSEtKS0lGSUVFRUA9RTs3PD43OzU6P0NDREJES05MS0tLSE1NTk1JR0VESUZIRkA9PD4xNkJBPj5BRUVBQ0A/O0A+QEFCQD1AOj9CQkI/R1BZTUxJRUA+Pj9FTEJGQ09HQkRFQUBAQEA6PkA6NkA0NTg6Nj5BPTw+P0hJP0hHREhHSEhAPz09PUQ7Pkc9SkVCQEBGREVBPz1HUExKS01QT09MSElLTE9LTU1MTlBMUVRVW1RSUUlNU1BOU1BRVlZWUDowQlRMVFdTVk5PTkhOR0lQREI+PERLPklKR0pHRURBR0lFSUZAREVARERDPz02NjY8OkE4N0Q7SEpMT0xNSEhLUlBJSUpJRkE5Oz06Ojk5ODQ2OD88RERGR0xMSEhKSE5NUE5MSUZJRUBBSEdAOz87MjA7PD5CQUZBRUJFPD1BQUJBQj5FQDw8REVHQkdLSk5JR0Q6PT5ASkdIQ0lFP0VESUVAPD1AQkM/PTs0Mzc6Ojk3QT44MzVIR0lIRkhKS0tGREJCPz09PTo3S0dHPjZFR0lDPEFCRktNSEtMUk1NTUtNSkpJS01LTEpMTlNYW1pKU0lTS0tITExRU1dZU083MEdNS01WV0xJU0lHRkZJUU1EQ0BIQklDRkhPSkVBQEZKRUJHSz4+REpKP0NBPjs5Oz4yNzw4QkRHTEpMS0ZKTEpQSkNNSUpAPUA9OzY7ODM3ODU4PD1BRkpLSEZHR0tOUlBKSElKSkRGQUZCP0FBPjEuNDg9REVFQUNLPzw/QUFAQj4/QkFEQjw4Ok1HRkVISElHRURBRUpJQ0NIRT0/QUBBQEA8O0A/OztBNTg4PTs5Oj09NTM4OkZJSk1ORklDR0VAQj4+QT07QTtJRkFDS0lJQEQ+PkJKSE5PUEtJU0tSRU5GS05OS09ITU9RUFdPVk1GSFNKRlFKS1NlW1tUNTFIW19UVFNVUU5TT0tTVFRJVEhDPUA/RUU/Sk4+OkJFTkU+REZFR0ZJSUI8QEZBPDo5PTlCQDs/REVCQ0VCSkxNSElDRUlAREBAREM/PD4+PDczNzc9Pj9DREZIS0dKTE9QTk1LSEtMR0M/RElIRj8wLzg5Oz9EQz5CR0dAP0RCQj8+QEBDQkM7PD1AQERBRklDRUdDQ0lDRENDSkE/QDxCQERBPjs5OzpCPjw2PDY8NDc6OTU5Ozs+SklGSExHTTxEQ0M/QEE/Qjw8QEVCSUZCRkE9QkFFSExLT0tCSklPR0hHT0xKS1JNTU9NSlFQU0k+REtKUVJPSklQV1xaSzQ0VGhsUlRdU1VUVFhgYWBUUkxNS0JESENGPD5CQkE9SEFAQEVCQkJBQUJEQ0VERT4uLj06QkZAPEA9O0RAREZIR05HQzs0Q0NARUNFQT5DQDY2Njo4OjtCODxGSUlGRklNT09OR0tJSkhDQEdNSUdBLDU5Oj9AQEE+PkFBQkJFQ0JBQD9APkNCQkhAQElJQUZIS0k+SkdKRkVDRElFRDw+PT9DPj9COzc8QDc5Nzk6NTg3Pz44Oj47QEZMS0lJTEpMQkpFRD06PTs+Rz1GRUU8P0M6RkVAQ0VPTEs/RkhOSEVFRkA+TU1QUFFNSVFQT0w+RUhKUU1NTEpHRE9WWE4zNlhhaV5UTlNbXF1lYGdnXlZZTExAQ0hNR0I/RENBQT43Nz1CRUJCQktGRkVCQDs7Qzg2OkFDPzo2PkNDQUZCRElKSEQzP0NDQkdFQj48PTk0NDM6Ojg1Mjg6QktIRUdLTExNSUlNRkhFRUVLSEI8Njk2Ozw/QUA+QkRAQUFCQkA9PkJBPD5BREVISEZLS0JDSExKSUBIQ05HSUlCRj5APj06PD1CQD04OTo3ODk2Ojo6PTw9NjxFQT9FR0lKRUpIRUdJUEQ7PDw7QkI/QkxGQzxARktHSENGR1FFQUZHS0JFS0VBP0hLT05VUElPT1FFPkJNSE1LR0pGQkBOU1VJOjdKXWdfV1JSVGBuZWZqXl1gUFFMR0dAQkVCQUlJQkVAOjs5RUJHRj9JRUdGNzs9QUFIP0A9Pz83OUBGRUE9Oj9GRkdAQ0REQkRCRUE8QD07NzE5Pz02OTM5PUFESUVJS1FQS0pNTElDQUFEST82Ly46PDw/PT0+Pz9DQD0+Oz8+Pz9AQTpBOzxISkRFRExLQ0ZHRUZFQEZFSEVCOjlAPEBAOTw8QTg3ODk0OjY4NjUxNzg5OT09QUY/RElISUZIR0lHS0pCPj5EPDtAPEhGSTs+PkdQQ0VNSU5LTEpIUEhBO0VLSURJS0xPTVBMS1BOR0NBQkdFREdHSD9FUE5GTk46SldmZ19ZTFhma2ltZF9dXFNWVE5LR0JBQkhLSEZCQDg1PzpCRkFCSUdKTUM8Pk1OUERHQEBDPT1CRz45Pjo/QEpGRUFFQUZEQkZBREE/OTgyNTk5PjgzPUE/QkVIRUxRTklIS0xHRUE/PzgtLCw4PEE/Pjw6Ozw/PTw/Oz8+PT1AQEA+PTs+QUE/QkZMUFBGQT5FSUdHTEc9Qzs/Pzw5PT45QTs+Ojc9OTY8NDgyNTc8PDo1OzlCQEJJSklASEhMS01LSkNFO0Q8PD9DRTY/O0RHRUU+SU5GTEtLUU9NQ0A9QkpHSE5KRkZDTVBXV1E+PTlER0lCRkU/REhIT1NLRUROSkNKUE9UW2hsaV9iZV5jXlhSV0pAPkVDQkE+Qkc/NkM9RkVHRz88REpDOk5VWmFdPz5BP0RERkk9NjUzPEJGRUBBOkNCRURBQz1CQjwzLywyOjlBPEFBQDk+QklKTEpEQERJR0ZGOT0sLDM8PTxBPzs6PDw8Oz4+QEJAPTxAP0JAOzk4Nzk9PEJASEhJR0hEPkhKTUtGQzs+NEA8Ojw/PEE5Ozk3Nzc6OjY2Njk0PUJCPT85QD49R0tJSkROSlJMT0dCRkZDQz46Pz4/OENHSEw+S01PQENMTlFNT0dFQkQ9RExES0BFS09aXmdaUj4/QUVLSEpKR0hAS1JSUlJSU0I9QUBBT1tfbG1saWVjZ2NaV1JORD1ART89P05GPz4/RzhCQ0pISTpFPkVNWEtNS0A+PT82PE5BPjAxNzdBPkRCPD5BQ0NDQ0A/RUE/Ny0wODY8PEJDPTk/OD9CS0tKPjAzPUNCOj84LzhFPTw8Pjk8Pzw/Pj48PTw/RT07PUBCQkFAOzw7ODtAREBBSU5MRUNEQkZFQkdCOzk6Ojo6PTpCQDs1OC8zPDY5NzU5PDxARDxAQz86QkhIRkxOSUVFSkhMOD5HQ0VDQj9GREhGT1FDS0tRR0FGSU9KUEhLRE9KQ0RERktLSk1OWVxnaFhJRENBREpKSU1EQ0xSU09VZV1cV1JRQT1NVWVwcWlwbWhnW1lXU0hJSUVBPD9EQT89PTs9PT9AT1I+P15HSUg+Njs8PUBEREhBPzs7NDY4Oj45Nzs7O0E/Q0RGRkJDP0I+OzdBQEREQ0JAOz86R0NIRzs4Njw/Ozw7PC06Qj8+Ojk7OzY+QDw8PTw9PT88Oz8+PkA9PD08O0E7Pzs9Q05OU0xESEM8QUE9Pz4/Pzw8NzxARkE/QDw1NDQ6PDQ3Ojw3PT5EQkA7P0hERERJSUlGR0lNSUZBREZBQkA9RklSRkpdU1BLSkdBSEhLTUdCRlJNR05HTExJS0hJUldcZGFbVkhCRUNLRUpEQEBHUU9WV1VeZWtgW05EPkRVbXBubWFnY2BfWFVTUElFPj1BRUdAQUk4OzpEQ0FTTkxIT05WOjA1P0BESExHSD8+Pjo7ODs0ODw5PD89QUNCQ0NDRT1HMjY7OD9AQ0E/PEA9Pj8/PUREPT0+Pzw7P0A0O0RBQDw8PTk6Oz07PD0+Pzw8PTk7Pz5APjw9PkA8REFFRkpNVE1HR0RIQ0BDQUQ8Pj0+PEBBPj08Qj84Njg8Pz49Ozo3Mjo/QT47Oz5FRktGTUdCSEtISkpIR0NCSkVFSE1JTU1CVERQS0U9RElHREpMS01LUEpORkpTTklJQlJcZFtVV1pdSDY6TVBJSUhDQ0pTVFRUVl1ja2ZiVk86P1pndGZbW1tfYFhcV05OQEM/RkRGREZAQTs9PjxFUUZFRFRSUkA3QD4/T1hKQ0I3O0NAODgyODU7PT0+Q0dCQEBGSz5OPjY3MDlASEVAPkBBPj4/QUJAP0JBQEA/PkBCQTJAQkQ9PTs6PDw9PjxAPT4+Ojo6Oj5BQEM/Qz02PT9BPEJJUFpUSklGRUdDSkhFRD1BREZDPDw9PDw+Ojo0PUE/Rz89Pz0+Pz1DOjc6P0pIS0hISEtJR0lOSkJISkdOT0lJVUVBTlFLSExFQENAREZLTE5MS0lUTExQTU5KSUxUWmBOVVthY1c3PUZLUUdLSUI/RlFMUExXVV5tbm9cSDk/Y29vZV1bWVVVWFBSS0ZAQ0lKPkBCQz5ARD1ETT9HOzdBSUFJQkA/QlhPRUhAPzg+PDQxMzg5OTk4PUVDRkdLTEk/PDozNTtBREVHRUVCPD9EQ0NDRD9CQkNDQkNBQ0IzPkFCPzxAPD44Pj47O0I8PTs2ODs7PEE9QUk6Oz49OzxETVpWUk1IT0RFQT9AREQ/QkNHQkE9OT87QEFAOjhAQz1HQzpAOz9BPzxAQUNJS0NFS0tKS0xMSUlKREJGTFJMSUpBTFFNQkVLRkpFP0JPUEtNT09HUkxRTkhOSk1ITFNTU1BVYmReUkNCRkBPSUZCOUFJUkxKUVVdbnNzaFlINkJcZmJjXVBNSk5XTVBQS0VITEY/QT47REZDREdQRDY7QCxEREZJQj5OQUVGQzw4Njg2Mzc4Pzk3NT1AQkVKTUlKRTk6OkA+PkNIR0BDQERDQ0RCRENDQ0NERkREQz1APDA+QkFFOzw8PTg8Pj89Pzk8ODk8PD1CQkJCQDs6QD5DRlFaV0xHSEhLSURAPTxBQUA/Oz1EQ0RAQjxBRT49P0RBOTxCPUE7PDk/QEJDRUlCRUZISklKTE1GTEdDRkdIR05LTEVRVElFR1RYS0RFSktQTU9OU09NTlFJTlBMTU9TT1BOVFJbWE9CQ0NCQ0tFR0lFR0pQSE5UUVptYm5ZWD8yOlFnZVlYSVRVUEdSUU9GSUVLSkU0NzY1Pk9USkk9REI+Mz9JQjZCR0lJR0I/OzM4Oj08OkI7NTM1OURGSkxLRUtBQERGSUhKSkVAQkNCSERCREVGQ0RIRURERENBQEI0N0BDQEA6Ozw9PT09Pz48Ozo9Oj49PjpASEVAPUVERU1cWlhMRUdNSEZEREE/RUQ6PDtBPz9EQj9CPjw9Pzo/PztARURBPDw5Qz5FQ0RBQEZCQUlNSEhLSkpDREdEPkJMSklDSk5RUVRVV1FHRkpOS1RNTUxMTkpNTlFMTkxPT09OUE5PTExNRkQ+QURCS0lISUhJR0pLSklOUVxmZF5XOS49VWNhXVdRWFVQW1ZQSUtBSk1ERTs3NEVJQ0ZKRDhKQjs+R0JBREVFS0dEQUA+Pz8/QT42NzQ3MD09R0dJSUtCQUZHRUpNTUtGQ0VDRURFRkdIR0NERUREREJHQT0/OS09QEE+QT9APT09Ozs9PT08Pzs5PTtAQ0I/RURFS01ZW11TR0lCQT8/Q0E9QEZDQTs+P0REP0BCPT88PTg5Oj5BQERFQzs/Oz0+Pj1AQkRHR0NHSkhFQ0ZBQUdHSEI9SkpNRUxSTlBUUU9NTE1LUVVRTkVOTUhCT1FOTlVNTU9PU09QUVBRUE5NQ0BER1VMRkxMRkhKSERIT05PVFtpWVI/MjhNXV9VWmNiWVNSSk5ISklHRUhFNCw6RUVJSEJCSkVEREc8QkNGRkVEREVAPz1CPj9AOzc9PkA8Q0RHSEtMRUBHQUQ+RE5JQ0ZGRUVEQkNFRUZGRUNBQ0NDQUE7Oy0wQD4+Qz9CPDs/Pzw6Nz07Oz06Njs8RkE8QENFRkpYV1lTQkZCREJDP0E7P0NCQkBBOkFJPT5DPj4/PTxAOTs/QUNFQzpJNTo7PD5CPURFQkpJS05HQ0VFQ0xLTklKSk1OTUhKT0hJT01LT09QT09RTlFNT01FTEtMSE5OS01OVlJQTk5LT0hFS0FGRkhOSE9LSEhITkhDR01NUk9QWllTUzgsM0lSZ2diaVFOSUtRSEdJQlJJR0kuOERCPz9OSkJESENBREJEQ0lFQj1CQ0BDQkQ/Pjc6PT9DRENERUJISEJHSUtHRkJJSEdER0NEQ0E/QENDREdCQUE/QT47PDMsPD8+QD9DQT88Ojw9PDs3OTg4Nzo5PDpEP0dAS01VWGFeUkI7QUBBQURCO0A9Pz8/PEFFS0M7Pz05PkI8PzxBQUNFQTxAOj48P0Y+QD9ARUdISUlRS0dERklHS05NUFBPTE1MSktNRklIVFFMUVBQUU5OTU1PQktQT0lMT0xLUk5UUE9SUEtMT0VLQkBCP0ZGSkxJS0hDSkdQTkxPUVJUXFZMMiwuQE5dXVtRUExTUURIR0dGTkRAP0lBQD5DPUpARUFBQUVJQ0dFSENCQkJJRENDPjY1NT5ARUJFQkZEQDpASE5NS0hGSktJS0lGRUM9PkJBQ0E/QkU/QD87OTAvOUJAQkJCQD89Pj05Pj07PDk2NDg5PD48QT9DSVJQVFZbVklCQkFAQj5FSUE+QT9GR0JHQUw9Pz88OkNDOzxDREFEQz1BPDw5RUdBQzs9PkhCR0lITktKP0NDTExJSkpQS0tSTUlZR0pLTU1OTkdOTlBJTExLTEdGTE9NSkVIS05VSU1UUVNPWVBMT0NBPkFGQDpNTVA/Q0NPUExST1FUV1JUT0o1LCw6V1ZYU01eVk9RYVNIR0pORUMsQ0NIOj8/REJFSURJR0lDREZCQUBEQERBQkM4MzY7QkVEP0RBQ0M/N0hKSUhKR0xJR0tMRUU6Ojw8RENBPUVHPz1CPT0+MD9CRD9AQj48Ozw/PTw8QD87Ojc3Oz49QD9BQE5RVFVXVE89RERGR0VBRUJFQzlDQ0pGRUVIQUJBPz5CREhFQkJDRUVAQz09PDw/QkVCPz9ERkdLREpQSElFRUFJQ0hNUEdPSlJOTEhQSUtOS01QT0tLUExNTUxGQk5OUUpHSUlORExNT1NOVFlZUUpIQkI/QTc9Q09CTj5ASUtNSktNS0pSUV1dRi8sLUJZYFJgXFhdUlFYVEtKR0NDQDhGQ0NEREpJSElMSEBGSEdFQEJEQ0M8O0NBQDg0Oz9BQj88PT48P0FKS0dHR0xKR0hEQ0FEPT09Pj8+PkFERUFDTEQ6NUdCQD9EQT88PTtAPT4+PDs8ODo5NTo+QUZFQ0ZNS0xSWU9DRElLR0tLRkBCRUc9OkVBQ0FDSUtHQUFAQEhGRUtHRElBRT5EQTc9QUNCQT5DRElIRkhJSk9HRUVAQ0ZITkxNS01XS0xEREpMTUhOT09OT0xTVE9MQUROWUtPS0pOTEtNU1VQUFZkXFRDRkRHSThEREhGSUBDQ0hER0VQT0hNTFBeWEw2LCwuRGJXYl5gWlVPS1JNRkZGR0E/QFA5SUtMUUZLTUlBP0VETEc5RUJEPz1CRD45Ojc9PUFDPDc5OD9NSkpMSktPSkRFP0BART86PENCREU/QD9BSkxAOEdJRkI/QkI+PTk7Oj4/Pjs7Ozo7PTw6PUBBQ0VFREtPTFRUTERQWklNSURARUZCRkI8QT9KSFBBREZERT9ATEpFSUE+RERGRUQ+PDxCQzxFPUVAREZLSEhEQENGQ0hJSUtQSklNSU1ISUlITUpPTkxNUE1PUFJTS1BKT09FSVNQUk1QTlBSU1VQWVROS0pJTEZDPj9ITzo1OEdGR0JBQkRLS1RUVWZQQTwuLC85WVpcYlNRUEpKRklJR0ZJSU9HT0NUUkxHS1E+QUBESkVGRkJCQkA+OjxBQ0E9Oz1DPz47OT1LTExOSk1NSkdAO0E/QkVFPDhFQklHQ0FBREpJPEpNQz1APj1APkA8OTs7Pz88Ozg8PDw9QD09PD9ARkxMTVVPUkpLUVRQTExKQ0RHQUZBQ0FGSk1DQ0ZLSUNGRFBPR0BCSEJEREU/QEM/PURBQEJCSUdJSktHQD09S0ZFSEdJSkdHSUZIUk1BRURUUlVPSEpLTU9SUE1RTUpITVFRUE5QUU9PUE5TUE5RUE1QUEhMREFBQUVBLkFGTEw/P0RKSUxTUE5TV0BEOSwsLTxWYFNYVlVQQ0xNSE9MS0lEVE1VSFBOR0lOSURFSEZCQUZGQkBDPjw9QkRJQj9EP0VCRUpMTE9MS09NS0VKREA8PkZERzxBRERIR0VFQ0dKRzg9S0A6PT9BQkBBQT86OT07Pj89Oz0+QD8/OzVAS0lQTklPT01DTVNMUE5PSEQ+RU1FRUZGR0lJRUNHTUZLR0VOVEVJTEpDQ0VCSEVJRz5FSEY9SklGQEdFOj89P0BDREpISEZGSEhGTUdFREZEUFRSTEtERktMTU5RSkxQTlFQU1NPUU1QUUxOVFlPUE1NTVFSUFZIQjlHQDxAS1JMP0FIQ0xUTU5MUE5NTUc4LCwwTllWVlhUUEZIT0hJSURHTk5PTkJSSkNJSUxLR0JHREE+Pz9GQT9CPUBFRUJBQkhGSUVNU01MSkpLS0lLSEdDQEJDQz5BPzpAQkNGRkJDPj44Oz9BPTs/Pj5BQD8/Ojg3OT07PT86Pj1AQEA9QkRQUk5QTE5MTFJTUk1NR05EREVFRkdMUlJKR0ZGTU5JSUVFRk5MU1FIQkVJREdEQkVcRj4zUEFHQ0BDPjw6Pjw4Pjw+Sk9KRUlKUU9KRkNHRU5WTkZKSEpJTE5RTlBQTlBOTVJTU05OT05RTlVgUUlMT1RRUkpaZEg5W0lHTk9PTVBOSExMUk1QT09QUEtKRTosLDVOVlZUV19YSU5IRkVDSkpYS0ZGSk1JSUZHR0hEQ0hFQUJAQUVIREM/RUVGRkVGQ0BERk5LTE1JRUdMS0RMQj5FR0lERTo4Oz49P0VBNzhCSzg5Pj8+Pz89Oz5APT06Njk1Ozo7OTk8O0JFRUtMTVJPUE9NTklLSkpJSkhLRUZAQT9KSklWUV1SUEtORUFISlFITkxKRUhKSkpGPkNNSkk+PE9JR0M9Oz49ODlBPTg4PU1LS0pJTk5LTk1JR1FOUE9NTk5NSkpQTkxLTkxQUFFPT1JTUUxPTlRRVlFSUVJPUk1LTllRS0JHTEtRTU1WVE5IU1dPSktTTUVQUE9DMywsO1dYVlBYWE1KRUNCTEpJUEVFRD9HT0xJRUVCRkpEQEZFPkZBQ0RBRURFR0lIRz9BRE1MS05QSUNJRkNGREJDRUJGRkI7Njc2OT8/PDo/Q1BOOTc/Oz8+OD8/Pj5APDo5OTo8Ozo6PUJDR0dRUk5QUFRPTkpISkpHRUpSTktFR0VLSEhKSVNlYFRNSE1ESlFLSVJPREtLT0tMSEdMTkxBTU5GUEM9Pj88Pj0/Qj85OT9JS0pISEtMSkpMUFdHQUhNUklLREpISkxGTU1PUFFNTFBOUFBQT1BQT1FRUE1MTEtMRk9MU1FQU1VQWElKTU9MS1NRWUlLT01JVWNQTUMvLDBLU1VTUFBPTEBFS0dJS09KOTY5RUNNRUdFQUhHP0VHQ0ZERUJAPENEQklITElKQ0JHS0tKTEdGQ0VGREFEQUNBQkZHOjo4OTtAOzk6PUZRU0g6Pjs/PTw9PD48PT8+Ozk6Ojo/PkBER0FHS1VQS0lRSkdJRklISEZGTUlHSElQTEtLSEpPWF9PTU5NSlVVVVFOT09NTk9IR0VIU0hNRlBEPEBGQD5CQjw9PkNBQj4/REpFQ0JHSUlMSEFLRD5FS0pLRUlISk9HTk5QTkxPSk1NUFJPU1FTUlBOU05QREtUT0hRU1NTU1pXWVRNQktUTUpLU1ZQREtOXWpVVUtIPC0sOVJSUVVSVEpISklKSEtHRkVANUlOQ0RERUdLQkVBQUpGSEdGQUA/Q0RHSkhQT0ZIQ0dNRUdLTExEPkJBQ0dHRkZFRENAPzo5Oj08PT88RVJPRDc9QTtAPj46OTw/PTs6Ozg7Pj89Qz89RVFLSkhJSkQ/R0ZJREI+SkZBQ0hHTEhOS0ZKVFFSUUtQS0pOUVFPUU1KSklNQzZASWJRRk1LSD5dSDhGSEM/ODdCP0ZCP0FJVEZJTE1RSEhGQUBDSkxPSUxFTVFPUU5MUUxMR0lMT01RUE5SV05MTlRdUkdMUE1LUFViW1lYVlZURUtOV1JNTFNSRUdHRVhnVEhKTE83LCxEYFVWV1lWUVVNRD9HSUlIQEVNT0VAREVDSUVHQUI+RkdGR0FBREVERkpPTU1OSUM/SElGRk1JSD9BSElDR0JJRkNDRUM/Oz47Ozw2Oj9ESE44PEE8QUA9QDo6Pj09Oz09Oj5BQz0/QlNPSktJRkc7QEJFSEI9QEZAQDtFS0tOT0xHR1pSTVBMUFRKTlZOUFRWUE5JS0VAQ1lZRkk+VVVFS1M2QEhHRT49QUU9QkRJUE9OS0lPT01HR0ZMTEtUUU9HTklRTk1PTkpGTEdMTFBQTE5PVVFGR0xXWFNPS05PVEpeYWBjXV1TVERSTVhZTVRQTFJHTFJNS1BKTUhNRiwsN1FkWWFSS1pOVkRAREJGSkdJT0ZHTUY7RUZFRUdKRUBGSENPSEZLR0hKUEtLTkxIRz9DQ0hKSklERUdHSUVHRUdCRUNFR0E+Ozs6OTk+NkRMOkBCQT5CQkFAPT1BQkU+Pz49P0A/PURKTk9GRUpESkJAQEZJREdIQkNHS0ZNUFJOTFhZVVRXTlFVT1lRTVRYXVJOUEtLV0ROVVJQSE5YRkNGRz1IQj49PEE+P0JETU9PR0pEU05JTEVNT01OVFBLTEtMTE5OSEhPTUlLUU9RU1BQUFBLQEJJUlRPTVBNTUtPTlNbYl9RUEFFU1NYVU9NUGFXTk9KUU1XUk1RTk4zLCw2WGpUV1pLWk1MSUlHREtDR0lORkE8QSxASkZJTklFQExMSE1JSUxJSExQTU1LTEdBOUFESUxKTEpFSklGRkZERkZISEdBOzw5Oj06Oj88T0hBRElDQT9APkI6QUJCQDs+PT48PDxARkpKSUJBQ0dHREZJSklHQkBKR0xKTk9TUkFNWFVVWUxRVFVQVUtVXVhTUFlTVk1JSlxUWFJNVD1FTEZAQEQ/ODw3PkFBS1JSSE1HR09MSUhRTkpKUU1QR0tNTUdLSExQT0tOTElLT09MUEtPRENFUFZTTU1MSkxOTE1KRllXWE5DVVdTVlVFUl9QUFFISUFJUk1PUVJOPiwsMU5gV2FPVFBRVE1GSE1JSEpLQkdISj1AQUNHSUxOSE9MTEdHR0pKTE1MTUxNTElGRUI5QEtKS0xKSUpLR0JERENGSkhGQT8/QEA7Pjs9P0pNQUREQUJDPEBAPj89QDs8PD87Pzs8PUpMTUNCOj9BR0xPSUpKSkU6R09UUE9STU5GSFZWWlZKR01XT01RT1RYVVJUVVpXUlNbX1pITFM/SEVEQkJIREBAOToxQVNTT0tMT0tMTEVRUU9MUU1PS0hJTU1MSVBOT05KT01GSklNT1RRSUpQUUxTVktKS0hMS01MTklOVF1ORVNISVtER0tBVUdPTEpMREhSUVNZVFAyLCw+UFhYWVNHUUxISU1PSEdISEZIS09MR0U5RkdFR0lKT0xJREJNTExPT1BNS1JKR0VHO0BCSUlIRkdHR0NCQURGS0hDRkBCREFAPTw8OT9DQ0BCQj9BPT1CPEI/OzxAOz8+Qz5APT1KUElGQEdDQkhGTUxGQ0VBSkZNVExRSkdJRlJSUldVT0lETFFSUkxLSkpNTFBQUVJPVlxTX1dTVVBORUdHQ0RJSko4P0ZSTk1LTVFJTFRMUVBQTVFRTU5JSFBPTlBKSktMTk5JSkNQTU9LTk9KUEhMVlZLT0xLS09RUVNVV1VbTUlOTExNRkM/Sk5NTEhFSE1PTU1STFBXOiwsL0xXT1FRW1tOSUpRTkpDRUlGRUpOVU9GP0hIRElGS0xORUNGTE5RT1JQTU1OS0ZHRkdCPj1AQ0VCRUNEQUFFREVHR0dERURAPz8+QUBAQUE6Qj9BPDo/PkE9Pjo9PEI8Pj0+Pj9AR05LSENERkZDRUpGRkVHTERKS0ZFR0c/REVCR1ZRVVNITElPUE5KSUtGS0hKSEhNU1RKUlFaV1lYS0tLRjxAQkdQQUBNUk5OT1JSRUlPSkhISExQTU5IS05RT01MTExGSEtNSklJTVBOR0lJTUtQT1BRUU5QVk5KUUtQVVFVU1xKVUxLTEY9SEI+S05NS0tMUE5HSlhWV0csLDJCVVVOVF5aVE1NSktKR0lMSUVGS1FRSExOREhQT0pNQkJHS01TVlBSTUpNUU5ISklIRTw/QEA9OztCQ0FFRkQ/Q0ZHR0E5O0E+QUJCQkA+PkBBOz47PD0+QDk7Oj89PTw9QT9ARElOSkZFSEZGSEREQkZHQUVEQkBDQj9CQkFDQ0tJTVJRSUtBREdAOURISUZOS0VCQEhPVFNZUlRSXlBKTURIRUhFSExNTlNSVlNZX1JORUtMQEZLTUtIR1FNSktLT1FNRkdKSEtHT0pLTUpGSU1PTlBPTkxLTFBPUU9KT1BUU09JSk5RU1hJNk9NQUJKU1FLTEtNTEpIWVhOMCwsOExWV1pdUExLUUlDQ0FITU5HSUZNUFRMUU1KSk9KTUpKTE5MTlJPTVBJTVFLSkFFR0NGQD43Ozg8QEJEQkRDP0FDRUlDPUI9Pj89QDxCO0FBOjk+Pzk8QDk2ODs8O0A7Oz1AQEFNSlFNTElCSExER0REREI/QEBFRzw8QDxAPEVJQUdDTEdFRTk/M0FAR1JIUUtIPz1ERUhWWVZPRkxRTUtNVVVTUUxKUVNXVFBPV1xXU05RTEdFRUdNT1JQT05LTVJPR0xKTE5KTktSTktIS05NUFBVTUZIS05RTlZMTU1OUFBWRllPT11ZUE9NS0ZDVldQT09KT1JYUFBTTjMsLDVLVFJaTUxNR0VLRTxBSUdISEZGQ0hJS0JPTEtBS0dMTk9OTU9NUE1LTEtLS0RFREdIRUI7PTc5Nzs/QkRERkU/Q0dHR0ZBPUA+Oz5CSDxAPD07PkE8PDw5NTc7Oj4/PDs6OzxGUU5MS0xJSEVCQEZFQkM/Qz1FQT89PTs7Pjo+SUxFRkNEQEA7P0I7RExKTExORUA8O0VIQktTTE1LSUdETldSUU9LQ1FVWlZQSkxSUVFOVVRMTU1NSE9PUVFLSk5RTUxFUFBNTlFORkxPT09OUFBRUFFQSlJRT1dOTlFQU0tMTlJMVFxXX1NJTkdKTk5OTE5IVVZQWFZYVVE4LCwxSVVXUlBJSj9MRkFDSUlJQ0VIRkdFS0pJS05MSklHTk5MTkxJTUxOTU1ISEVERj9FRD1CQUA5Ozc9QEVERkVBQEVHSUZER0FCRT46Qks6PzxAPj8+Pzs5Ozo7Ojw+Pjs7Njo6Q0pLR0RDRkRJQkJDQzs7Qjo4PD8+PUE+QD1BREJFQ0dHRTw9REY+RkZFSEJCRUQ/PT1DQD1ATkpJSERIQkxTU1RPTExKTU9RR0hMTlNSU09TUU1NTkxLT05NS01LT01MRklNTUlNR05PT09UTlFQS0tST05MSVFTUFJQTVVXS0hJUk9QYVpYVUhJVUtHTU5MUk5HVVdSXlNXOSwsOUlUV1VQTkdLTUdDRElJSEZFSEdORkRLTkhQT09NUEpKTUhKTEhJTEpJSkBGRUVCQD49QERCPjs7N0FGRUBCR0FFR0ZGQkRGQkc8OUFIOj1EPz4+Pj43PT47Oz8/Pjk7PDs5Oz5GRkVCPz5GRkFDQUQ8QUE6OjlDOUA+PEA9PUVBREFMSkI8QD1AQEdEPkI9Q0I/OzxCQD8+Q0lKPklIQklIUEtRUVBHSUxLSU9LTU9PTFFKT0xNRktJTFBST01MSElLSkZJTUlJS0pLTExTUk5ITUtQTFNRTFJWT1ROUlNTT0pHUFFPRklQWE9RVldOTE9VUUlJU1RSWldYSTYsLDNQVFZUU0lRVU5MQ0U9RUpFSElCQj1FRURNSUhOUU9IS1BLU01LS0pGR0dGQkVEQUA2QkJDQUFBOTpBQ0JDQUFBQkU/Qj9CREdFPDs+Qjo9QkM8QDs6PDk8PEA9Ozk9Pj0/OzY7REZCRDtBQ0ZFPkNARzxCRT5EQEE/Qzo/PEBCRUBFSUpDQTw7PkFAQkBBQzpBPj5ARUVCP0JISUhIRktETEtRTk5TSEFMTExKTEtRSktPTE9QSkRHS0lLSk5MSE1FSUhFS09JTD1GSkpMUU9SS0xSTVRTTVZLTFJTUlBRVUxUUE5MTVFGUFJMWlROTVFPTUdJUE5PTlRbUTwsLCw9UlVRUU5JUVFPTE5PST9CSEhFQj5CQUJKTkRESVJUTllVUEpOTktFSkJDQUFBQkE/QEVBPkRAQD88PD5EQUJAQkJAPDlBRENBRUI5P0g6QENHQzo8PTs3OT5APzs3OD0+QEE7P0VIRTlARUVFPz06QkJDREBCQ0E8P0FDPz9BQT1DPkdHSURBPz88Qj1DSEJGQ0BCPkFDQ0I9QEdMT0lCSkZMUE9SUFFNSVJJSkpMTEpHSkpPT1ZMS0dNSUdKR0ZISUxMSUlHQ0hHSk9PUVBOT05LTlNWUlJMUVRUT0dMUUxOTVVPTEpNVkxWT1pWVVJTS0tHTEtSVFFTVEY2LCw1SVJVWFFJTk5RUUxUUVBKRkdJR0pEQUJHRklFQExVUFNOUkRDUExHSkZGRkNBQD8/REVCQUE8P0JDPjg8REE+QTw/Pj09Oj9AQ0RBQEFBOEBDQ0Q/OT87Njg8PD0+Oj07P0M/REM/Pz0/QD1GQzw8QDs+P0E/RUM/Pz8/PjpBRT1CQDo9SEpHQ0M8RDtCQUJJV1hKQz9BQEFCPUFIVEZLSUFCTkxOUE9PTlBPT0tMU09IS0hLTFFSWUtQUEpHR0dHSEtIS0RFRkhJSE9MTk5ES0lMS0pUUlRHUFdeU05VSkxJSktNSkdBSlNZU1dYWFhZV01GT0lTX1RTWk09LSwtNlFSTk9VS09LT09STldURj1ITU1LR0RHSEhHSUBESlNMS0ZIQj1KTEpFTUlFQkRBRURIQERCQD1AQT07PD5DPTw6NEBAOTA+PkBEQj8/PDVCQ0RCQzw5ODs5OTs8ODw8Pj09QkRBPz80PD5GQENEREI8PUE7PURCPzw7Pjs9PTxBRkA/O0JDQkk9Qj88NkFJUWpmQUZCP0NCQD5ASUhIQ0dFRkZMSkpIS01PSlRMSExPTktJSExQU1BTVFJNTk5OTEpLSEVFQ0lCRkxKSUxNS0ZGRk1JTlFMT05bU1BNUEdLTEtTRkc+TFVZUlNPWV1aV1VLTlBNX0tRUk1APCwsM0hQU0tKUFJKT01PWEtPSEdLTUpQS0VGREdKTEY/PkJJTEVGREU/R0tTWElGR0dBRERGREI/QUFBPDk4Mzo5PD86Ojg5PjI3NUA6PT09Ozk5PUNEQT47Ozk6NDU7Ojs5PDw7ODpBQUxIQT5DQj9BQz9FQT8+Oj9CPDw7PDlGPkBDRkM+Oz9AQ0A/QTs+PTtGTWNiTUE7QkM/QkY+QklBQj9HT09ESklKS0pLSlZQTUpKTkxNRkxPUFFQT05ITFhQUE1OS0ZMQUdIQ0hLSkpQSExKRklMTlFOTUpWTVJVTkpLSUxRSkxNS1hUUFBJS1RUWlhPT0xLVlFJSks2MjA0O0tPUU5NTE1QUk5TT0xMRkhDSklMTEhIPEVIUE9FRUZAQ0JIQ0Q/PkNFSk9BOERIRkRCQkVDQkFCPDw2OTY5Ojo7OTk3NTk3Mzs8PDc2MDg7OThEQj88Pzw7ODY3ODw8Ojk9Pjo9P0FISUQ/QDxGQERAOkBFPj45QD49Pz1FQD5BQD5FRkVHQUQ/PTo9OD09R0VJTEdFQEVDRj5DQUhKR0RDR0ZASUlMTUpHSUhLUkpNTUhMR0JGSkpVVllSTFBNSFBRSkxQSkdESEpHQUVLTFBLTEtLTk9LUVBPS0RLT1JNTkpIS1FTTFtUT0pLPj5BPTlAPTo3ODM5PkA8NTQ8RE9SV1ROTVNOUU9QS0xKTkdCR0NJTk9NQz5CS0dOQ0FBQkBAREZJQz5GRUhBOz07QkRCQUFEQ0A/Pzs4OzA0Mzg3ODs2NTQ3Ojc5NTg4NzI5Ozo2QUQ9Ozw8OTo8Nzw5Oz4/PT4/QD5BSUREQjw+QEVBQkM8QEM2PEJBPUBAP0A5OT45PENER0E9Pzk8Njs0PDtGPThEPklKOyw7PUNBQT9CTkg9SEpMTktLRkZISEhLSEpNSUtHQkxNSlZZZFVDPEhSSkFLT09ISEpNSElKTUtNS09RUUVTTE9NTlFJUFVSU1FNT05VS1FJQjg/PDgxNC0sLCwvNDk+QEBCREtOVFRQVlZRTU9RT09LRkpLS0tPRktFSVFNUkpES0hMS0lFO0BDOUFDQ0BCQEJDPzo6QDk3PD9BPz88OTU0NjQ1NDEvMzk9NzU6Ni81OTg3ODo8Njs/NURDQD8+OTo9PTw4Nzg+QT8+PD5DQD1JR0JBOkBBPkE+P0g/Pj4/Pjo+PUE+Ojw+Pz1CSUI/Qj4/PUA5NzQ1ODs6OEE+Ojg/QUI8OkE4SUxYR0ZOTk5PTkpHSkhESUxJUU5MSURKTU87UE9ITj48QEVGSE5LSkdKS0pQTUhOSEtNVE5TT09OTlFTU1hfT1ZPUUlOUE09PjkvLjI3LCwsLC0wNUlJVFBNUFJRWVRTVFJTRklST1FNTlBOTlBPT09KTUpOTk9aT01GTEdCRD5AQkBBQkA7P0ZCPz1BRTU7OjM3Njs6Ni4yNTc7ODk1My4yOjk5PTQzNzk4Njk3OTw9OzY8QUBCOjs3ODw7Ozs6PDs9Pzw+QEJCTkZGQkNDQ0JCOkFDPkFEQTxAPDs6QkM+PT09Pz8+QURHRUc7OzU1NjQ9Ozk6Ojo+REpFPz9EPzhHRU5SSUtMSkpJSk1JSkRNVE5PSkBDRU9LSElHU05JREVGPElNUUxLR0lHTUhJSk9GS1FUT0pOTlJPT1BUVFZSS0JMSk1KSTwxMjAsLCwsMThDRk5PUlBXUFFRUVBQTExNTkpMS0dKTU5RUVNUVVJJTk1LRUVHU1FNVE5DRz0/PUI5QUI6PkBDRERIRkA1Ljs8Mzg3My8sLDo8ODk9MywzOjw7OTc1NjM4NzYzODk8P0E1PUFAPTw4Ojk7OTk5PT8+Qj4+P0E7TElIQ0hEQUFDQUBARUREPTlGRkM+NEE8QDpCPTo1Qj89PkA/PzY5ODg4Ojo8PEA6PkhER0VBSUw4QUdNSURLRUpKSUxPTEJESUlMTk1NRENESU1PS05TTkhIQUdRTU5SUE9ITUpKSElISktNUkpMUFBLTlFMRlBIRkBCSFBLTEtHOjAuLS4zPE1KS09PTk5OUE5QUE5RTk1NUEtLS0dISUlPT1lQTkI7Nj4/QD9HRE1MUUpJR0M9OEA8O0A9ODlAQ0NBQUdCOTU4OT0zNTM1MTYyMzc8OS0sOTw5OjY3NjIzMzQ0Njc6PT5BPT07PDo5Ozs8Nzo/Ojo9PUE+QD88P0JHUUhARUNDRUBFQz9BRDtBP0NDODo9QUJBPEQ6O0JFPUA+QT9APDs/RTk6REA8QTk6REZFS0RKP0JGR0RHS0lFUFBKSklGR0dJSUdYVE1BR09RTUxFSEhIPz9CTFJUXVJRUk1PTEdLTkxOTUlPUlJPUVFOSEU/PEBJS0NBRlNLRjY5LTY/SVJRUE9NS0xITlFPTk1RUlFTT01FQ01IRklRSUA7MCwsLCwsLCwtLDU/TktLSUg/QkE+MjxAPzM4PDw7PkJESj07LzY7NTI0NTg2MjA5NDYvMzI0Mzo2NTg0NTM0NTc4PEE9PjY7PTw+Ozo5OTs8PTw9Qj0/Nzw4OUBBSE1LRUFEQEJJRUJFQz09PEVDPjczS0RDOzo5QkRERD8+QTtJST08Pjo6OjxFSjc5NEFGRE1KQkJCS0JHR0tLSkVPUkxFRkVGS1RXRk5JS0hGTEZDRDA6OT8/QkVOS1RaW1JSVE1ISk5JSEZJUFRUUFdTUkc+PTI/UE1JPUdKP0RGMjtPSlBQTVNJTU1JS0xSU1ZPUk5QS1BUTURIUExAQDAsLCwsLCwsLCwsLCwsOTZSUUlGQkE/ODIvODg6Oz05OTtCQUFFPkU7ODQ2OD04ODo4MDkvNTYyLDg5Nzs7Pzg1NzozO0VCPTkwQEFAPTs3Njk6PDw+QT4+Ozs5Ozo7PkZITUxHSklHR0ZDRUM/OD8+REc9PkFFPDo7Pjs9Rz8+PkE+PT5DPEQ9OThEREE9NTw8N0JHTUBCQkFGTE1ISUlKTUpKTEhHSFBWTEY9RURDPEZLRDw+NjtBRkdNRkhWWlJOU1BCSUxJQ1FNSFBMTlBSVk1DPjg/QT9LTUZIRkI+Nz5NVFJMVU1ESE9KUUxKR1RUTktOUFJPTVFSTUlALiwsLCwsMDIyNzk6PSwsLDs0O0lIRUJBPEM6Mzs/PTw1PD47Qz9ATko9QjoyNzQ2ODo+Ojw3NTI9NjcwODU8RD46ND07OkFEQT06M0RMQDw5Nzg5PT88QDo9Qz06Oj0+Oz9NSUtGS0dKTUVCRkVAPUE8PD8+PDs+ODs5Oz5BQUk/PDs0PT4/PD1FOz1IP0A7Mjg6Qzs/S0hJPDxAQ0lGS0tISkpKR0ZLSEpFQ0JDOj5BOEM/PEdAP0JCRElJSUZFTE9PRE9TTkdFQ0ZLSE1MTU5SVVFIQ0BASEVGRk1KRENFND9WUU9NVVBNS0lKT1VRS0tEVk1PTk9RUVFRSEEuLCwsLDU4NjhBPURISENBNzEyODI5RUZGQ0M9ODU8QEA9Njo6QUJAPjo8Qyw/MjgyOz04Njs7PDY0LDExLTg3OT1DPDw6PT1BRUA+Pjk+RUM9ODo/OEBAPTk4PD1DPDs6OTlEQ0pERUJHSkpIR0dIQ0Q9RUJBOjc0Mzo3Pjo/Oz86Pjo9Ojg1Ozw8Pjg9Njw9Pzw9P0FBP0RCQ0A+QkFDQkRHQUxOSktRTkhFPj1DSEE+Oz46PzlAQkRDQkNFR0dDSEhJT0dJX05LRkFERUpLTFBUUlhMQj8/PEBFSktFSj0zNTtGU1FQTE9MSE5NTENXVEpMSlRMTlJQSEdGOywsLCwvNTw6QDs6Qz5CRUZLS1A9MjUvLENLR0xDPjo9PkVCQkA8Nzc9QDo+RTsyMzg+TTk4NC43PDoyLTAyLiw0ODo+QUA/Ozk8PUA/QEE9Pj9CQT08Ozs6ODw4ODc/Oz04PD4/R0JFPzxGSFRLR0ZOQ0dESENGOzY6Njg6Pzo7Nzo/Q0I+Ozo/Ozg8Pz5ANDI3Pz5ZQkFAQkE2QjZDQkpEQ0NISUlOUUxTSUVIQ0hCPEBAOUM4LDpMPTtHREQ9SUNJRUZKR0RCSEVISEpPSVFNTlVST1FRVENBP0FFS0VOS0U2MDpLS0tNT0pMT1hRS0ZETU9QTU5QTk5RTDctLCwsLDI9QEQ3OERNUEU9PUI8RFFVRkEyMzMyREdHRD89PUJCQ0Y+PTk4Ojk9OkY9NywyQUMvNjEyMzg0LzIwMDI4Mjo4P0RFQ0I8OkE+Pz0+RD1FRj0+Ojc8Nzc5ODo4Ozw6OTw7P0dFQz0+QUNKTElGSEZFQkZEQUA4Nzk4N0ZCPTk9Oz9KSEA3OT02PD5AQzkzNzw7TEI8QkE8OjM+OkdNTEpCSFZWV1hLR0hGTEtNR0c5OT04OTw6RTtBQEFJQjlERkZCQUI+OEJDREZOUElFTFFMUVFOU1NIQEBETVFIT05ANTVETk9KSk1PS1RYVkpKR0hJSFRXTUpLTjUsLC0xOUFBOzEwNzlAU2BTSElGPT1ITklGQDExLENJRkRFQjw+Qj5DRTk+QD06Pjs4PC4vQT4/NTQ2MjU1LDU2Ly0zNjo2MTZHRks/PjlBSEI6Sjk6REE8PTw3ODo8OT84Nz06Oz46P0JKRUNEP0I+QkhKQ0FGQj8/Oz06Ojc1NTpDSj5BPD8/PkNAPDc7QTo5PUFGOjxFPTs5QEM/Pz08PD5FWFVAUlRaXF9RSEZGRElKT0RDQT41PUE6Pz9CPEVKREtAPkRDR0dEQEVDQUNJS0pKSVNOSUxJTUlKRD4+QkJDTUE0LC06R0xQS0VHTk5RV09STEZHS05UUlRCPS8sLTZBRUJQSDAxLDk8QF1cWlVMRUU7PEZHREI4LDdESEpISUE/QjY9QT8/LzpAPDw8OzgzMjZFOzZCOjcyOTQ2MjY4NTU4PDo+Q0RAPTs6Q0NBPDk+MkdCQT0+OTk9Ozw7PTo9PT46PkJEQ0hNRkJGQEVKRURFREFDQ0A/RUY5OTg7P0BBPkFFSzlBPDs7OD4/Oz4/Qz9DQ0NCQ0NDPDw9R0A+QkZFR01YXFlVTEtGRkJHSUhGPUM1RUVBQEc9PUNDQ0lNSURJRkhOSkdLRkZES0RISVBMTURJTkhIS05HQkQ5QEQzLCwyQEdGRk5GTElQUFBLTU9QT01QTEk5Ly0tLD5GQUlCPjMtLDdCRUJOUFNMUkdIQUI6PEBDQy0wR1NOT0RDRT8/Oz9FOT06OzxBOzQ5OzUvOkEwQzo4Ojk1LjgzODU0PD0+QkVEPz86QUE+QD9BOzk4QkM9Pjs5NjU6Pj08PD49OzxCQ0VERkZGQUFES0JERD1HREBAQEE+PTg/OT9APDk/QkZCPj09OTNCRj8+PzxAQ0BBREJAQ0I/SEJNUjxCREJLSk1JRkZER0dEQ0dAP0E9QURHRkVGSURFOUhLR0VCRUhHR0lGSEZAR0VLRkZEUU5KQ0pLT05SVEJESkI7LCwvPkhKRExLS0pKSlFJRkxJTFVQUz8sLCwwNzk0OD86TTs7MEdHSUVJS01OTk1PQkU5QTk3REMzLkJQTUVISEM5PDo9Nzw6ODlEQzo5Pjs0PT87NTVAOTg4NDU5NTQ1ODtHREJJR0U7NTlBP0RJQD83NUE8PDs8NDg3ODs+PT48Ozs/PD48QUVBR0g+QD5FR0VKPUdNPEM8Oz03OkE3Q0Q6PztISUEyOjs6Oz89OkBAPT89PT09P0NNSkNJS01PRkhHRUdAQzxFSUtGRD9APz5BP0FAQEhBRUdIQzpCR0BCP0E8P0NCSUhIRERJRkdEQ0lSSUdEQ1BRTVhWWk5FMCwtNkVOS0dDSExMTlBNSE1IUE5PVEkvLCw5QD09PTw3RD1DPE1MTUM/SVhNTVBQSkdFP0M1Nz8+OjBBTEdESElDPjc3QD5BNjQ3PUM5Nzc7NDQxMkVBRj0uMzM1Lzg8Ojk6Tk1ISkY+Mzg0OkA/RUxCOTpEQTo5PDk5ODY4Ojw8Nzk9PD09OENFREVFRz9HS0VIRkpFQz4/Ojk8NzU7Njs+RUVMREc8Ojw/OzU/OUVCQD08PDs7QUVISk5AQUFNRkJHPDw8RTxCPkVFRkJBQD46Pz9AQUBGRUdHST86QkRFPkZAPz9DR0hJSkdHR0VEOUhMUE9JREJBTFBUXl5aQS0vPTpLVkxCSEZMRUZSUlBQV1JMSkEvLCw2R0s8Q0I8PD4+OENEUEtMQkZJS09NS0dKU0hLRzI+PC0yQklJPz1FQUNCQDNBPDczNjo+Pzc3NC43OT1AP0E7MDAwNT0/Ozg8PT5LS01FMjo5LDE6OklGPzZARkI+Pzo4OTg4NDo5NTY5OTw5OkVDQ0NHRUBOS0ZLQkVAQTE8PjU4PDg6OTk6PENKSUVFQTtMPzk6OUA9PkBBOz44QD4/REhFQzlGSkhEOzk6PTs9QEJIRjhAQkZAOD5BQUZCPEJGRUZIQ0JOSkpDRD5GRktKSEhIRkdJRkNDSk5MSEJAQE1TWl5dVTotQT9DRkxTTUtHWU5IVktVWFhNRzcsLCwvQj5IQUBFPzo5O0NBRkJLSkZPT0hDTUZBSEhRSERDRT4xOEBGSDY2Qj9BQkBBPDs4OjE5Ozo5ODg1LDk8PTg3PTEyNTpDQjs7PDlAR0lKOzg6OS04PkRHPzs9REZERT48Nzg6NTczOj41Nzc2NzhDRkVHQUZBRU1KR0I+QDw/Pjw2NTs8PkA5Nz9AR0lENz1EQz00PTpFO0JAPz83PDk+Oz5APzpJSUBEPjszRDw6PD5HR0dJREdFQD0+QU1POzdAQkVERkhBSUlLRkZFRUpIQUZIRUhHQkNIRkpLTEhIRk1LUFZeVEs3MD87R0NUVlRSTlNUUEpXUFZSRzwsLCw9QUBDSEpDOTk9QUE/SUtMR0lJRU9MQERBRUhORD48O0I7NDhDSEVDPTc/P0M8PUI2PDU2OTxANzo5LzUzMjc1OTg0Ljc7Ojw4Ozg+P0dHQDc/QTouPkJFTEI1O0JAR0VBPjs5NTw6Ojo4PDc1ODhBRz1GQEdDRUNFRkFGQEI7PT84PDs/P0U/PDk+SEZAPEU/Sz8/ODo6OUA+QTo7PDtBQj07PEVAOkBBQENDQzxBRENFQEVKSUxHR0Q+OTxCOjo7P0FBQEBERD1LRUNDP0RDRUA+SEpJR0JHSUhNS0xKT05HRklPTlFNOzA5RERPVl1hTkZPWVJeVldUQjoxLCw4O0RIQ0FEQ0JAQUU/RUhPT1FJRUFERURDSU1HTT09NjhGODJDRUxKTk09ODs9Ozw3OTk3PEEwNjw1OjYzMTA6Pzc0MTg4OT09Oz06OUVKQTQ6PT44Lzk9RkRAMUA7QEI/QUI9OTU8Ojs8Pjk7PTk7PUBFQENBRUVLRUFDQkY/PDs/RDw/RkZBQ0A3QV1EPzpASUdJOTg5NTxCPjtEOzc7QUlDP0hAPUZENkNBSUVCQ0RERUU/RkdIQEFCPTk3NjcsPjc7PERDRENIR0U/QkVBQ0ZEQUhHR0hCSkdIR0hJS01QRVBKUFJKVUExPj1ERkxWT0hLS0tPWFFTTEMsLCw3Pzw8QkM/P01TRzs/RFFcUVdKSUZDR0lCSU9MSEBCNjg8Qj80QEhGTE9PRj07Nzc6OTk9OT03PTg2NzM1MzAuNj89OTM3Ojs+Nz9FPkRJRkM0PT0+OSw1PT48QjtBOj08P0BAPT0+Oz06Pj45OD0/PD9BPkRKRUlFRUpGP0JFR0A8QT4/Oz87PEA8OkBESUI8WlFAQT84PTw+QkBFPD08O0JBS01BRT5AOzg3QkFDQ0NBQ0dEQENARUNCQz05NTM5Mjo9OD1AQz9CSUpGQz5CQTxDQUJDSUpEQ0ZJR0RNSUpKSUlMUVlUTE5CMDk8QUNEVFJXSlJJTE5FP0AvLCwzQUVHQ0RFR1JTV0hFPD9OX1xMR0RIRkRCRU1OT0BCSkRBQ0Y/MTxHUEdHR0RDPTQxNzo+ODM4Nzo4NjE3NjAzNzY2PTM5Mzc8OzpARUJDREg7Mj09Pj0zNzs3PD07PTw1NDo+Pj0+QUA8OTVAOTs8Oz46OkFHSUhGRkVGSURESEJDRjw8Q0A7Nzc/NjhGR0FPU1lQQDk4QTo8QD8/PjpAPD1CSEdBPUA8NzY9PD1AP0FBQ0E+QUJDRUBEP0BCOjY1OjY3OT47Nzc6QEdAR0RAPUFBRD5ERUhJQkVFRUZMTExHX0ZFRU9RW1tGOC03Ojg/SVBXU0tLT05PRTkyLCw0RkRKUFRIT1dYVFhZTD8+QEdQR0g/REZHRUBBUEhCTV9bWFVQOyw1TUpGRkE/PTw5PUBEOTI2OD81Ojk2ODs6PkAxOTo+RTc0OkI1PD8+QUhHNDc8Q0I/MDY5Ozs1NzU6ODM0OTk8QDw9Pjo2Nzc7Pzw4PD9DR0lGRUBFTEZMSEFGPztBQjw9RDc2ODMsPkZTVmVWQUY5NDk3Mzk5PzY+PUI4QEY/PD46Nz5AREVEQ0VCQEFDQkJBRUBBRUE1Pzw1PDk5OUE9PD44Nzk7QkA/QkBBRkU9PEdFQ0RCS0dITElIQ1NHPUdKSkpPSEEtMDtCQkNNUkxNSEtNSUE0LCw3RlNTWltXWmJjV1VaWUxDOT9BQkNERkVFSEU/RkpNRE9fXlxYUzYsM0tRUUlCOjw6QUJEPDk2NUI7Nzs9OTo3Pzs5Njo9RDo3Pj49PDc6O0BFPzc8PD09NzE5Ojo6NTY4OTw8ODY2ODw/Pjw7OjY4Nzw6P0FDQERIS0ZCS0hCRURDQkFIOj5GOz1APTo0MDExRWZgVUI6PkRANEBCPzU4QT02OTxAPTs6OUVHPUJGR0lGQzw8Pj8/QkBBQkFAOjw7PEA6OjtCOz86PDQ1PD1DR0FERUBCTkA5QkhGSkpGRkdHPElGPkZMS09TSUtBNDQ2Q0VERk1OQ0BERT83Mzc9SV1cW2NmX2RkX0tHTktLRTpDQUBDQkhHRENAREhDP0JKXl5aXFM9LDNQUVBKSUlBPkA/OTg6PD5APTk7O0Q+Oj08Pz48OjoyN0E9PTw/Oj08PT4zPUQ8Ly07Ojk7OzU9Pzg7Ozc5NDU5PT46OTk9NzY8Ozs7QEBFSUlHRkpIR0I8QUNIQUVDQEU+P0c5OTg3NzdcWE1GPkBCQDY4RDw5Ojw0PTs1PTw3Nj0+RkJCQ0VFRUE/QEBBP0FBPkE9Oz4/O0I+P0NCQDw3Ozg5Njs7PkBFRkVFREA+PDxESUtIR0dGQ0RERkhCU1BMTlRRRTwzNzk8QUxLSUVBPDc2O0RPT1ZbX11mZWNlXk1DP0pIQko9P0FIQEFHQUI6QkREPkY+QVBVWVpQQSw3Sk1MTUlDQ0U+Ojc7Oz05ODk9Ozs+Oz0+NEI/PT03Pi83Qj87OD86PD43NUA7NDU8ODg4Ozs+RkI+OTo6NjMxOD87Ozo+NzY0OTg5PUpKR0dMREZKSUpHOj1FQUdERUZCPztCSTw+PzZHU1NIQzo9PUQ7OjU5ODpCO0E6NDg5NzQxQkVNSktIQ0JBPkBDQkFCQEA7OTw+PDo+QkE9QEI/OTQ8MzsxRUc7REc/Pz5DOD1BQUdJSEZLRk1BSkZCTEpMTUxaTj1JOTI2NDxBUUQ9NjEsN1BaUlZaVV9iZGNhX2FQRz5BQEVCQz49Qj89QUFDQDpBRUw9P0RPU1RWTzEsOk5PUU1MRENAOjs6QTw8Ojs7PjQzOTxBQDc1Oz1BQjw7NTc+Qj06PEBAOzQ6NDY+PTs6ODZCSUVGPDg5ODUzNjc6PTo7Ojk0NTk6OTtDQUpMQ0NESkdHQUBASEZBQ0BAPEY7OkI+N0M9N0VHQD9HNjc/PjhBPzQ/PUU+NzY3OTQ4MzpJUGdVR0NBREJFREE/PTw4Nzk+Rjo7Pj5BQURBQTw5Njk+P0BKU0g+QDY/QkI6Qj8/QEJJQEVIRUZKSEhLSk1OTExTS0w0LC83Q0ZALywsLUZVXFlSUU5aZF9eX1xbV0VEOjw8RUdCP0A/Pj5GPkA/QUlJS0NHUVRYWEUsLDtTUlNRS0ZHQEJDQj1APj01NTk0MDo3Ojk5OTQ+Pjw7OzExRDs8Pz9EQjA2NjE6Pjk6Mjc7SUlIPjw6OTc0NTY5PT8+ODs2Nzo6Nzo8PkBIT0I+QENESEFCRkxQSkdCRjs7NTk4Nz86NDQ/PEZBRkE5Pz1KSkM/Oj9APjkzODc5MTM2P0tlXj8/QD9EREE7PT05ODZBQ0JCPjs5PEJDREU6Ozc5OkA/SEhCPz09QkNCQzw9P0FARUhCSUdIQ0RNTEhMSkZEUkdDPC4wOUNEOjAsLD5ZVlpSTktOW15aXV1eWVNLPj87QkNJREJCPj1DPTtCQzxHVEJIVlpaUlJDLCw4V1JWUUZAQkE9Qzg4OTU0PjQvODYyNjk4PDg7OkM+Ojo2LDZGPD9DR0M5OTgvNDU2LDo/P0NHPTo8NDY4NTY3MTw7Pzc4ODk4ODc4OTg/REZFPj9HSUNEPkNJVE1TSERCMTk7Oz83ODo2Nj8+R0JLO0FEOTw3QTlBPT85Ojk2NTQwOERDQUZCQj48OD06PDE6OTk7PDw9Pzk4NTw/QEQ/Qzk8OUI7OkU5OzhBPzw7OkE/P0BARURESElGQURLTFBLR0NCRERFQkRCQk9TVE9APENLXWBWTFNGUVNbY1xXWlhNQEE6RUBGSz9CPj0/Pj09PUVKSlFSVVxbWVdONywsQllfX1BJQDo5Qzo3Oy80PDo0NTg1Ojk/OT0+PD49Pjk4ODk4PD1CRkU/Nj8+OjU6PT8+Pj49Pzo5Mjk3MTMwNTUvNDc7Nzc4Njc4ODk1QEBERUNCRkY+P0A7RExSVFlIO0M8QT45OjI4PjlAPzpERUlDQDxAREU9NDk9ODs2PjQ5PEA/QUA/PTk9Nzg3ODY4Ojo8Pjw1Pjk6PDc0Nzs9PDw/OD05Oj4tPz02PUM9PzRDRDhAREREP0RKQ0pHTkpLTktKSURJP0RJSk1YWFhUREtKTl1kW1pSR0NJXGFgXVdUUEBDPTpBPEZJRUE/QD0/PzxJTUxNTE9XW1tXTDMsM0NcYlhQRTs3PDY8Pzk0NTkyMTQyNjY9ODY7Pz8/Pjo7OD0/OTVAQ0VDQjA9PkBDQ0dAQT9AQTg6NjE3OTIuMSwsMzQ2PDo5Nzc2NTg5OjpES0RBQ0dAREA/PT9GT1VVUUROSVE+PDk4Nzc8OUdCQkdLR0M7QU5IPzY2Mj04NDdBSkE1MTU8Qzs+ODo9PDs7Njo/PUdANjw/Ojg3NDYwOTo6PDs6Ojk1OTk/PT9IRTI8P0VCQT9JOz9FQ0tGT0dIREZOT0lIRUJHTUZPX1VRSUhKSEtWV1tPR0I6R1ZZWVlXS0dHREE3NkBBRklEQT89PkFAPEZAQ0NIQ0tVUkYzLDFCT1lWSkI2OkFBPjo7NjItNjY0MS42PT45NztBPj09OTo8Pjw3LkVFR0M6ODw8PkNJQUA9Oz06NzQwNjU2MiwsLC41Mjo3NTY3NTQ2Oz89QURKO0A+R0dEP0FKSEtST1JGSU9TPDc/Pzk7MzVGSURFTUZLPTxAPjIsNDZAPjhAQTw2MCwvRkBBOjc6Pz89ODw6QTw8Pzo+Ojs7NTU3MjM5Njc4Nzo3NjY7RURARUA9OjtBR0NNOzc7QU5HQ05NRUhMS0tBO0ZLS0lNTlFSTUtNSEpKSU1MRjdFP0VNU1NPS01IR0ZCODk+P0NHR0U8QEE6Pz86PkA6RENBUVBQMy4tP01STkc+PjhBRzs3OT04Pi43MS4yMThBOzs5Oj4+PDw6Pz06NDg8RUZKSkQvNjQ6Nz47Ozo6NjsxMDI3NC8vLCwyNDA1NzQ2Nzg0Oz1CREFPSkVAPENHRklGQktMQ0tSR0RKTEQ2MUQ1LS8+TkY/P0ZOSj07NzMxMTY6PEQ8PEEsLy0sLzZDPzgxMzxAOjk7PzY3O0E+Pz05OjY5NiwyLjMzLTg5PTM3O0BKPz41NTs7PkNIS0NAQUdGS0tMTEhNUENDRkFGPUlPUU5JSU5RS0lKTEdGSk9HQklATkNASU5NRUVAQ0A/QEBCSklAOzw6Pzk6N0E8QzxCSFFUTTQsLT5KT0pIQEE/QDk6Ojc4PjcwLzI3NC8xOUM+OjY8Pjs6PkE6OTk5Pz9JTUc/Qj1BPDYxOTk/Ozo1OTU1MjEsLC80Mzk3NDYzMzw7PUA+QkE+UVRKQEM/RklFSEhCQk1NTk1PTkRIMTw5RSwsPkhJO0VERkVCMTs5MzQ4NjE7QkBHOi4sLC00SEI1MjUzQz8/SDc4ODo5QkA4NDo4NjY1LjU2ODAxNjY3NTpAOkA5Mzg9PTw+PUNDSUFKSUVKSU1NSEdJQ0ZITkpHSkxGPkhKUlFLTVRORUtRSElCSzU3Pj5LSktBQUFEOzpAQ0ZGRD44ODw4PTo8Qj1FTUpQXU0zLDE+TVVTS0g/Oj9APTs3Nzo7MTMwOjgxLzg8QT5AQDg7Nz05Pzg5PDs8QUM9Q0RAQk9ANjg6PkA9PDY5NTMsLS8vOTU1PTs2ODs7PTw/O0FCSEdNR0M+Q0RFRUZMQkhIS1NPUExISDs4Pz1ILEdIN0ZESEBHRjdCOTtGODI0NzRCQjYvLCwsMjo5NTc0NjU8PTs3NTs1ODk+OTc2NjU0NTc7Pz02MDMzN0M7Pzo4PT09PkJDN0ZGSUhIT05FRkJLUU1HR0VDTEhBR0pLQUQ/Rk5NTVRQVVBKR01RTks+LDpAQkdLRUJDQD01PT9FRkU8NjU8OTs4PTxBRE1PVVFTMiwxQVdgXFNFPkJAQ0NBPj46ODM1QDkzODc3P0BEQTo9PTo8Pj4/Nzk7PEFAQ0M8OkBHRzpCPUM8PDg2MzcyMjU3MDU1NDM2Ozs+OjU+QjxCSUQ+RUI+PkFLQUZIRkhGRklVS0xQTzw2S0RHPj0xOixJR1FLPj48MTtHRkgyNzY0PzswLy0sLS4zP0M5OTU2Njs9ODk2PDRBOzsxMy4xNTo0Mjo8PTgzNTxDQDk5Pzc9Q0Q/PkQ8REdNRERLSEJFRExMS0tJP0lGP0RLP0xDP0JFSktKR0hIS05MUExKSEBBQkRFRkdFSD88Ozs8Q0I+NzY5Nz45Njo9PD9GUFNbRTEsLUNeZ1tQUE1ERUNHQjw8NzU4Pj0yNjo7Oz8+PkA6Njc9PTk8PTY9Pzg5Ozs8PDo9QUI/PkdHRzg0NjU0LjQ2NTIuNDUsNz46PDw9Pzo7R0xDQz9FQEBGRUpFREQ+SklDSVVQS0Y/RUJCPTQvMDpCLlpfWT46Qj88STRGQDc4OjY3PDAsMDMxMDg8PTM1NDU4Ojc2Ojs7ODw3PTIvMTM5NS8yPTs4OTs5R0g1Nzc8O0M+QjwsNDs/Q0dAQ0ZDR0hHUk5MSEZCPjs7RUZHREE+QENJR0lBRlBOSUhDSEZESUtKR0JHRURCPzw2P0ZFODY3Ojk5Oj4/Ojo8QUlOUUowLC9GWl9bVlVUTkdER0I8Qzk/Ozg6Ozo9Nj45Ojw4Pj48OThBPz43Pj43NDk6Oj06PEE/QTdGTElANjY2NzQ1NC4uMDAsLjpDRkNBPj0/OE1OR0VBRUFDSU0+QUNCQkZBQ0ZST0pCRUhCRzs/OzY9NkE4ZFtIP0M8Ojs9NTQ3MTs6OzsyMDM8ODEvMzc8OjEzNjg7Njo6PDY7Nzg9MTY+ODs7Pzc8PD88QDY5NC0zOT86PUI6LjY+SEI/OzhBRkZJSUhKRkhDRUA9P0NIRUw9QEJLREVDREVMTUdORkZGRU5NSkVGQ0RGQTk8QEBFSDo0Nzc+PD9AOT4/OUFFUFZLMiwsSFNaY19VS0tDOz0+QEJGQkNBQTw/Ozw5PDk4Pj8/PT5BQD48PD07NTw2OTs6Pjo4QD0+QURDPzc7Njk0MjgyLzcwMzI8P0NHPDs2NjxJVVZGSENBRktOSkNDQEFEQEFCQ0tKSkZKUjw9QEY7QEFBQztKREhDRzo2OzkvLzc6PDw5PjM1NTU1MDI3PTQxODc5MzU3OjU/Ozs1PD5AP0A5OT04Q0NCRDpDPzI7Lzw2OD47NzYyQz4/ODw6PEVIR0ZJQUVESEVFRjtDQ0pGQD5FREdJTUlHTU1RTElHRkhKTEdHSUhGQjs6QENBQkdDNDc5Ojc9Pz4+PkI9SEpPTjMsMkdLV1NPS0ZAPzw+PDxEREVBQT1GPDY3PEU9Nz08PD5DQjk/ODw8Nj45PTk3OTA3Pz9AO0E8Pjs1Njg0MzQ3ODYzNTIwQDc4P0A2NDM2RU9RVVFAQkZWTkxGPD1APD49O0BHUEtGSkhRQjU7OTpDOz0+QUhHTEU2Qj9COjVBQz8/NzM6NTVBODoxOTU3NzU2MT40Pzg8Njw3OTg+PD09OjkzNz4/QkRFPz9BOzU3Pjo4Qzw5OjtAOjg3Qj9CQT1FREFJS0hISkFEQEpJTD9CQUpHSklJRUZJTExJRUBBR0NCR0hKS01BQUM/PERBPD0/OzU7Pjk7PD47QkpOUUo0LDRTVVVaS0NFPj5EREJAQkI7QEM8PT09QUZDQDg3OT9AQUA7OD08Oz81PT48PTY6Oj9BN0NHQj04MzQ7NzI1MTYyNDQzOzo6PkA4OzIwNTpGTVZPR0FCSkZFQUFCPzg5Oj5ATFBBSUlHQkc/OCw4PDk5OENFS0tDSEI6Njc0Pj86OTM7Qjk4OEEyNTYzNTc5Nzs6QTY9MDQ3PDQ+NT07PT48OjQ8Ojs/Q0VHQz8+PEBBQDxHQjg9ODM7PkNBPDtEREVFT0pKS0lMREdGSUlFQEU+SEVFQkRCQkhPTkVEQkI8RURFSExLSUNFPTo9PTo4NT04PD06ODk5PUZKTEtIPS40V1dXTkZDREA9PEVEOj9AQkA+PUBCSEFEQTM/NDg6RkJAPj88Pj88ODQ2Pjk5Ozw8QDxFRkQ4NzQ1NTUzMTQxMzU1Mzw0Ozw9ODQyMzo/QEZOSEI/S0NCQkE+Ozo7OjhBPT9IQkFEQD5CSDs3RkY+O0E9Q0tDREg6PDc1PD9CNDE4QUA3Nzs1ODM0NDM0NDc6MDg7NTcvNjxAN0E8Ozk+Pj46PDk9Pj5DSUQ/PkJCO0JGQD9AQEAzPkZEPT9AQkZJTUlNSkpJTUxBSkxHQzxAQENPRkZHRkVHTEZIRkdDQEFFPkFDQkFIQDg+QDk2Nzk+PDw5OD42NjtAQEhNSkkzOkdOUUlGQ0REPT5AP0A8PkRAPD8+RT89PTo8O0Q7PT1EQD9CPT47P0I1Qjo5OTk9QTwyO0M+OzU0MzUzNzIzNDEwOTEyLjI9NzY1MDc2QUJFR0FDPkhHQD88Pz0+Ojo+Ozo+QkM8QEI8OkI3O0I8Pj49Q0tHRUc+PjxCPTs8Szk3NkA+PzY6Ozc2OjQ2Nzo2NTo1OTc3NDM9Pzk7PjIyNEA6Nzw+P0ZEQT04PT45PENCS0dEPj9COD5DQEFGREJHSUhSR0tBTEtEQFBIQ0ZFOzhDR0dKTUxJRUlKR0ZHQD49QEFBQEE+Njk3Mzg2ODY6Pz48ODU5PTs5PkRJUVNOOThFTU9NREFHR0lFRT83PDk/OjpAREJBQjs2PUA6NUdBNzY9REBCQz5APTY8Ojo+Pj5BNTxBQTs2ODY2NDEzMzIzNjEwLTAxLzU1NDIwM0BBQD5AQz89PT87PkVHPD5APjw4QENGRz9HQD1EQzY6Oz8+PUFCOUFCRT0+RD47OENHPTk3Pjk8Ojk4NTY3NTgzNTc2Nzo3OTk6ODc5OjY6Mzs5OTg8PkJCQj44Pzo6OD8/QkJJQUBCRT0yQT9FRkRCR01OS0lHS0tJTUtISEdHSD5AQD1FS05OTUhFS0NDRkBCQT9ER0FAPkMzODo1NDo6ODg6Njs3PTg4OTxBR1JaVjs4QklMSU1MRkxKR0M9Njg5PT04NkNDSEk7PkE/N0FBPDc2QUBBQ0RBOzlBNzlBOkBCPDpCQT05NzI3MjAwNTU2NDIxLSwsLi8yLy81MjY+QEQ+PUJANzY5P0A9PkM+PUA/PEVIR0NHTz07R0c5Oz89Ojs7Ozc2P0FBQTc9Njk4Qzs+Qjw6NTg6ODQ1ODk3MzY1NzYuMz49NDQ+Ojg4Ojk4Ozs6Qjo/RD9APzo7QDxIRUVJR0I/PUU/Qj9ASEpHRkNRS05LRk5KRUNLR0hHQjw8QzdAR01OR09BRkpIREZGQEU+RENFRkA/NjY5NzU2OzY2NTQ0OzkyND89QkdTXVI+ODtQTlFTVUtRTkdDPD0+QT46PzpAQEdFQz1DOT05Ozo3Pj1AQ0RCRkE9Ozg4PEBCRThBQ0Q9Ojg4MzcyMjc1NjIxLS4tLCwtLzIuNDQ3Qz5APEJAQjg1Oz48Pj47OjU2OEI6PURCSEM/PUQ/RTc9PT05Oj42Nzk2PTlBNDk0OTw8Qjs8PD46ODk4OTgwNTQ0NDk1MjM2Nzg+PD02Ojk7Oz08PkI/OkBBQ0ZBQT5EREtKSkRAQktBPEQ+QDtGRkhJSkxNSkdHRkJIW0tISUU0OkA8TEVLQ1JISEpHR0ZFRT9CQz1CRkI8Nzs6NjU5ODY2OTk2Nz0+Nj06Pj1GUlhVNiw8UFNYWVhRVllHQUdISExFQkNAQD5APkhFPDgtQD09Ojk2QkFDRkFAPTc9NTk+PEA2P0RCPj46NjY2Mi4yNi4yMzM1MS8sLDU0NDMzO0NCPz9BQUM9OTlBOj49Pjw4ODk8QDk3Oj4+QEBBQzxAPT43Nz81OTo5OC08PDw+ODs8QD49ODo8QT49OTU4NTA1OzguNDYtNjY9PT43NS44Pz09Oz47Pj09RURFQz89PUVDRkdBQD9HQT01Q0A+QERKRURLRUc/RkVGTVBLTE9CREQ+R0RHR0hESkhLSElHSUU+O0BFQkZDOTo9NzMzOTw2PTY2Ozs7Ojw2ODk/QlNYTjUsOVZcWltWWFhSRURJR0xHREFGQ0Q8QENISUIuOj0+Ojo3OTpAQkNDQkJEPDk1PD44Qz8+Pz09PDo4NjM3MS8zMjI0NDMwLS4wNTU2NT5ESEJBQERARjU/Pz86QEc/PT8/Qj9AOzg9O0A+PkI+QkA1NDw8Pzw/OjY2NTk9PD89PkFEQj0/Ojw9ODU1ODc2Njo2NjUxNC82Ojo2OTY7NztCQT48Ozw/PURGRU1CPEA/QEZBODdERkE9RjA/PT5FRkJLQUBNQ0BESEZIR01MSk5OPUE/R0BBSFBKREdLSEdKRkNFRUM+RD9BOTgyNTg0Ojs6ODY5OUA7NzQ8PUJQVlM7LDJOWllaWVBJREhKR0JHPUZDQUU+QkNDQEhAPz1ER0I3Nj4/O0NIREFERUI9QEE9ODo+Ozs9Pz06NzU1MzM0MzEwNDEyMjExMTU0NTg5PkFJPEI+Rz87PEFCQkRFSUVFQ0JAPTs5PD8+Pjc6PEFFOTo9P0dJRENAOT1CPTo9OT4/Q0JCOTg3MzIzODExOTQ4Ozs1ODMxOj42PEZCQDs8QENBQDw8QUFDQkJCQj49OUJDPTRCRUlAPTxANzo8QkFFRkhHTUVGQ0RBSkhITElFQz01Nj9JPExOR0dPTEpHREhJRD9DPTtCQDUzMjM0MzM3PTk1NTw8Ojs3PD5ARVRQPiw1SVhQTE1HRENDRExEOj0+RD5DRUE8P0JHSEJDRUhBPj44QUE9R0JAP0Q/REVAPD88OTk8Oz4+PTY6MjkuNTIwMDIvMjIzNjU0NTkzNTVAREdAREFCPz8+SEFCPUNFRUg9P0E8QD1BRDw7Oj9GREI/PjpHSkg/Q0E/Pz48Nzc7QURCQDsvMjQ4NTM2Li43Nj03QDg0PDM0NTo+QkA1PUVAPz08Oz1BQEBAPj0/OjpBPjsxQURDPztAPy8uO0I8Rz08R0RESUdBQ0BERUNGQEE+ODVBTEZDQ0pIR0ZHQ0JJSEhCREVAPDo5NzMyMjM3OTo4ODM0NT5FQjxDPkROUT4uNz1OTkxHQz86PkVGQD44ODtBREZCP0JBSkVGRVBKPUFFSDo8O0dCQUZDQUNDLzg4PDk8Ojs/Ojs6MzY4MS8tLTEvMzAvMzw2NDo1MjM7Q0Y/QExISEM9Nzw/PTw5REM+PDpBP0U/PT0/PUFBOj9EQUE/RklBQEFEPT0+Ojg0NT5DRUI/NTI9Pzg0NTYwMzg2Ozk/ODIyPDM6QUM+PT46RT87Pj83Qj8/OTc1PTxAPT08PERBOUBDO0JCPj8+RUI+QDhDQkQ+PD9ARkhAQkVEQjc1OkJCRkZIR0NHR0NESEpHRkBFOzs8Ojk3NzU6NjI3ODw6Nzo8PT89NjtAVVZOMSw2Q1BGPkQ9OEBETkNBPT44PUNBRURDRUhHRUdERT89Rkg8OkVGSjZLVD05M0A9PD09OT09Njw4NDc2MzUxMSwsMjExMTEzNzM3NTMzPTs+P0FETENAODo8PT08PD9COj1APkA8QkI+Pj87PkI6P0pBPkhFQjs9PT06PDg+Ojg+PENEPzgyNzU8OTw5My80NTc4ODo2NDg4M0JFQDtAQjhAPDk/PTg+Pz04NTU6PT09Oz45Pjk4Q0pGRkNHRz9FP0hAOkFFRTpCQEA1RT47Pj42OUNISD1HSkZDSktFRklIR0FEPUA1PDc0NjY4ODY1MjU5PDk6N0A+Ojo/RlVeVTYsLDxEREY9REZBQklIQUE/Pz9BP0VEREdIRUJFPT9DQkBDOUJLTzxAREo+LUZSSD9BPEE/ODY1Ojg3NDEwMiwuLjE1NDQxNTE3NjExNzk9PUFAPT9BPUI+PT1AP0BDPz9ARUFBPz5IQjw6QUJDRj5BR0ZFRUVCOT06QD4+Pj5BPUNEQz05OC81Njo0NzQ3MTAyMzc1OzU2PDwyOj06PUA+NjxAPjw8PkM9NDUuOjw9Nz89PkQ+PURBPUVEQEdBQj5GRkY7SkRHRUE0Pz1CPT02OT9GP0RISkVDQkRGR0RGREI/Rz08PDo4NjQ1MzQwODY2NTY5OUM+PjQ5R0tLWFNSMy0sND1CRURLQURISUQ+Ojs4OzxBREJDREhERjo2QkdJOUNIT0tOSUk2OEBMUElBQD03Ojg0Ozo4NzYsLS8zMjI0NTczNzEyMjIwLzU9P0A6Pz0+PkFAQ0A/Pj4/Qz8+Q0hEQUVAQkhEPURMUkdITk5LRkQ/Oj88PEJJSUtDRUhBQj89NzYzMDc2NzQ3NDMsLzAyPTE5Oj07NTA4Ojw+PkE2Pz09PDs1OjcxNzhCNzIyQURCRENBQENJQkQ6NzhAQ0REP0NIS0hDREc6OTYxMD9GR0BFREQ9Qj1FREZGQ0JBPkZDPj43Ojk3MjMzOTo5NTc6Nzo8QDo2OT9AQ0lXV0UvLCw2Oj5ISUhCR0NAOzM3PTw5NTk5OzY6Pz84NDpEOzpKTUpETlQ1PUJCSElEQkI+PkA5ODY4NTc0LjE0MjQyNDIzMzEyMTQxMC40PD8/PT1BQTxCQj5FPD1CREJBQUJDQUVFP0FIS0ZARVFKTkxNSD87QD47OztAQUtIQkpFPD9BPzs6Ly8zNjQ1ODYvMDg5Mjk6NztANjc5Ojw9O0E+Qjk5ODwtNzIxOzM4QDYvNjM/RUNCREFGREU/QT5BQD1EPDlBR0pDSlA7QDo6NDZBQ0lDQEk9PT9CQkdGR0VHQz9DRz1COjI8MjU4Nzo8OzU+NDk3OkA+PTU7PEBMU1hSOS8sLC4yNTo4NTM0NDUuNTMuLCwtLCwuNDEwLC0vLTI6Q0JLPUM5QlFIQ0ZBQkA/QURARDs6Njc4NzQyNDQwMzAuNDQzNTIwMjIuLz5DQEU/QURDOURHQjs+PENBQz4/QEFBPT0/SEc/RUlIRUlKQT1BPUNCOj8/QT0/O0FBQTk7Qz86NjgzMjQzNDY0Nzk/Nzc1O0Q5Njw9OTw7ODQ8Rz85Oj9BNzg3PTk3Mzg0MTo5M0dBQEY8QD09RkU6NzI+NDM+P0dHREJIQUJCQztAPz9FS0hFSDo1Q0FCRUdGREZHQUE7ODIzLzo4OjU5Pzs8Ozk2Ojo+Pz89NUE6Q0hRVlRKNSwsLThFRjAtPjk4NjUzLy4sLCwsLCwsLCwyMCwsMjpDPzw5PVBWT0Q9RkZDREBDQ0RBNjYyNjozNTg1NjIvNDUwMy4xMTEwMTM8QT0/R0A+PkE/Rz07NkBEQURFRD9DQDpDRE5KR0xFSUJHPDw4O0hAPj47QUI9PDg7QT86PDpCPj0yMzc0NDUzMTQ3QTs8PDE3Ni40PT83OTM1PEFGPjxLQTQ+QkA/Qj0vMjo7Njw/QkY8QT8/PjtAPTUzNTo9QkM/PENCP0lDPjs6RUdHRUJJR0JBPT9CQkZFQ0JFPz82PzgxMzMyMjQ3ODc9QD46NDo7Ozs8PDg5PUFLTlFWWUxDNjtMWlhEQEBJUkxJSENAQTQxLywsLCwwMi0vMTAxO0E/M0RTVklCRkpFRkJEQUFCOzo5NjUzNDY1Nzc2MjQ0MjEsLTUyMDAxNj5HQzw9QkE/Rz89ODo9REpGR0ZCPkJCP0ZASUpARUJCOjQ0PDo6QEA9RD1HQTw6PDo7PDo/PDs8OjYyNjY6NzcxMC0/QjU4MzI2NDk1Ojc2MjhAPkE7Oj1AQEM/Qjs3LDY7PDMzPURAPDxCOz0/PkA/QDw6NEBJOz4/R0JFQEQ3QjVHRj5GS0NHQzo/Q0dGRUA7PTk9Pz04NjUyMjU7Ozc2OT4+Ozo3Nzk2OTc6Pzw7QExNVFVSTEFFVF5iUEhLVVBVVE1KTEdES0s9NjcwLiwsLDA2Mi84MzxFUU9HSEZDRkRCP0FBPz48PDQ2MjoyMjQ6ODczNjUwMDE0MS8wMTc9QkA/SEZAPz8/Pjg/PEFKR0RDPz5APkE9QURHQ0JEQjU2Oz06PUI+Pj1AQTo7ODw1Njg2PDg1Oj0/OTI5NDg1NzEwLzkyLi4xMzYyNTM1NTY5OTg8RD5ARkc9PDQ4LjM4PjwxOTY5Ojs3PUQ+PEE7PzlBNzk5Oj84PkA+PUM8QzxERkhFQ0ZLREI+P0NIQ0NCOz0/QDtCNDQ1NzQ2Ozc3Nzg8PDo4Nzk2MDc5Pjg5Ojs8Q0hJRUNDSVpeXVZKSE1GS0VJTEVGRlBSR0I+NDg4LCwsMjEuLDdESUtHTUVDREJBQERCPkJAPTw6OT8zNTMzNzo0Mzc2MzAxLzEyLi05QUNCREU9Pjo/PDc8Ojw9REpCPT9CPEFAQjs/RkVBRkNDPTo8QDU7PTs9QTo6Nzs3ODw7Pzo1ODozMzo6OTwyOTMuLjAzNDUvLjQ6Mzc1MzY2OTg8QD8/OUREQDo3NDc4QD46NDI6OTs3OTs9Pz07NjhHPzpANzc8QDc7ODg0Qz9DPkdEQENGRURFPT4/Q0hEQTo3QD49PDQyNjQyNzY0NTY1NTg4MTk5NzQ4ODU4NDg4Ozw7OzU6Q0RYXFtLSEhFQj9DQkM/QkpQTUlHQUVLQzcsLC8sLDZCSEdASEpJSERAQkNDQkFEPTw7Ojg5OjYxMjQ1MzQ6NjUyLCwyMywsPEFERkM7QTtCQEE6PT88PUhHSj89Q0NAQj06O0JFSD8/P0I7Pjs+Nzg8Ozs9Ozw3Mzc9PTg6Pjk3MC0yNTk2Ojg3LTAyOTw1MjNAMjQvMjE0PDY3PDs+PUA+Ozk8ODA6PUBAOzk3OT4/Oz1FQDtANjk3RTtAOzIzND5AOi0yRUVDPUBARENAREJAPj07OzlBREI4OTw7Ojc5Ozw2MjYwMDQ4NjU2Mzg6Ojg6PTUxMDg3OTk3Ojk3PD5HR1FSQkBEQT9COTxBQEBETUpEQEBISUpFOSwsLC00Tk1EPkRETkZAQj9BQENCPkA7PD88Ozk5MTIyLzQ2OjQ0Ly8sLywsLT5EREdERz5EPDxFQjw9PkBGSEdCRERESj07OT0/Sj48PDw7PD87Qj09Pj03PDxAPjk6ODY1Njg+Mzc2NTUyNzo+MjAyNzk4My80NjQzNC4uNjU6OzlCOzlCOzs/PzYxLzg4PEA9PTg8PUE8Qz88NENBPkA4NjY4NjI4ODU6NjU+Rzo9PEBCRDlBQDtAOzQ3OkFAPD07Nzc5OkA/NjUyNTIwMTc5MzM1OTo5PTo9NjQ3Pz9AOTc0OkI/PUFARkA3Ojk5OTk9Pj86QURBQj08RkhJUUsyLC0sNURKRDwxRUg6Oj9BPjs9PD0/Qj87OzY3ODg3Ni8tNTMzMTIvLSwsLCw+R0ZESkFGQDw8QEdDQEA+QkJDPUJKUUZCPD8/Rz08OTo2Oz44Ojk9PkA7QEA/Pz88Ojc1Njc5PTk0NDEzMi05OzU1NjY2NSwwNzYwMDkzMjk4PDY9QTs7OUI+PzU4LDYyMDo8Pz48PEA6PUE+NUVDQDo3PDUzPzM2PD03OD00OD9EP0JESERCQzo4PTo3OTk+QkI8PDQ3OD88Njk6NTM0MjY2ODk0NDc1Nzw7Njw1Njw8Njs4NjpEQTxAPTs9ODpAODY4QD06PDxCQDxBSENCSFRSOCwsL0RCQz0zMzk6PDZAQ0I7Mzg3QD08OzoyOTk5PTcyMTIzMjAwMC4sLCwsQU5IRkhDQUVAR0Q/PTs7RT5EQERKXkhEPERESzs+PDo+Ozc4OTo+Oj02Q0FAPzw7ODQ/NTk6MzQzMTM0NS85NjQ2NjU2NjguMjQ1Mjk3MTI2NTQ2Ojs3NT89QzI0MDQtMC82Oz09QD5APzo6PzwuRT4zOzY5Ozg7Oj1BNzo+Pjs+Nzg7QERAPj42Nzo8OTM6Pj5APDs2NTk4PDg9Ozg1Njc7ODc7ODUyNDM7NDs8Nzc5Njc3Ozg4PDo8ODw4ODc8PTlAOjo5PDk/PUI+QUdKREpKSzYsLDpAOjgvMS47OTg8PkFAOzU0NDU9PDY0MDs4QD05NDY1ODYzMC0sLCwsLkRIRUdDRkRBRkVDRUA9PzxCR0FKT2FHRkVJRj8+Ozg8OTs8ODg7ODo4PT8/PjtDOjg7ODo0Oi80NzI5Njk3Nzo4NTMzOjovOjg5NDk3MTM0MTYyNTgzMTw/REQ+MTEzLyw1Mzk5PUA+PTw4OkAsMjEzMywvNTs5OD1BPjdCPjc/PDs3Lz1CQjw1PDg6Ojc0QD07PD86NzY2OzY4NTY0Nzk6Nzs9OTo4ODc1Nzo3ODY4PDoyMzQ2OTs4ODg2OTc5Pzs6Oj02ODs4QENBQEJHRlFKSj00LDM3NTU0MzAzNjs/Pz4/PDU2NTY5Pjw8MTIsODg8Pjg3PDYyLjAvLC4sLS5ATkRDQENCQUZLS0A/R0I6Oj1KP09BRURPSkA2Ozg6Pzg9OTc1Pj06ODc9QD8+QTo6NTo7Pjk6Njg7NzU3OTc4NzY1NjQ9ODw+NjQ2MzA0NTgzNjAzODI3RUJAPDY1MDA0NDY2Oj47Njc5OTg0Qjw6LDI1OSw6Pjk3PD9APzwzQT88QT89QUVAQD5BPzo5Pzo+ODw7ODo0OTg2NTQ3OTo3Ojw6Nj45NjM0Mjc0ODk2OjY4LDA0Ozc4OTw4Pjs2PEA/Ojs4Oj05Oj9FQ0FBRkpOTkQ4LS85NzQ4NDg6Njs6PD07QDw5NzU4ODc3OTs1NzQ5NTk6PDQ4Ly0sLy8sLCw0Q0ZHREpDSD1JU0RBOzw9OT5ISEg8QkBAR0M8Ozk8Pjw+Ozg6PTtAQDw7PDxAQDc5OTY1PDk7PDk2NDA0OTc0NUM6NC80Lzg5NDg3NTY1LzgxNDUvMjQ6OzQ8NTk6Mzg5Njg3ODwzPjkyNDU4NFJCMC43OjI5ODg7PkA/PT88NzQ8QEFFQUJFQkZBQD4/PjxCQEA1ODk3OzU4PTg7Ojk4ODo7PDU6Ozs5NjkzNjk2Njk5MjUuNj06Njo4OTo6Njg9Ozs2Nzo8Oz5BPkRDQUhPTUc3LDNBNTg3ODYxOj09OjY3O0JEPjo0NjY2NzMxODo5NzQ3PjQ3MzAsLS0sLCwsMEFGSEVHRD9ER0U/QkA7PUZEPEBCQjtCRj5AO0E4NjRBNTQ3PDc9PTo/Oz8+OzQ3ODY3Pjk+ODkxNC4xNDc4MC80MTcyMTUzOD04Ojg3NjY2My83NTg6PUA8Oj84PT86NDM2OTk2NTg3NTg4Ozo0OiwyNzY2Ojs2OjgzMzs8PTg+PEJEQURBQUVBP0FCQT0+PUM+OzY9Ojc3Pz8+Njs8Pjo1ODk6OTo/PT06NjU0NzM0NDY2NzY1NjU4OTU2Nzc6Ozk1ODY1N0JHSkdDPUNNTUg8Mi9DRDoyOD46ODo7Pjs1Nzc5O0lCMjUyLTExNjhBPzU0OD03MjMzMS8uLCwsMDNCQkFCO0FCQURBQ0VCPj1BODo+QT0+Q0dGRUU9PTpDPDc8OTg9PkA5Oz87Ozw8NDs6PTk6Nz46Ny00OjM1MzM2ODI3NC41NTg0NDY6NTM9NjIwNDc2NUNAOT44Qj48NTkyNjc5OTc9NTQ2Ozc+ODUxLzQ9PDc7OC03NDU6QUI+Pz5AQUA/Oj0+QT5CQj4+QEE+QT8+Ojg1OT86Pj46OzU3Njc4Ojk9Ozc5OTc2NzY3MjEzNjs8OzY6NTo5Nzs5OjU3PDg6OjY3SEpISkBCSEQ5LSw+ST5IPDo/RDs2Njk7PTszMDU+QT42NCwsLzQ6Pzw9PD1BPz83NjgxLCwsLCwyPkJDOz8+PkFCP0VARTtAPDo7PkA+OkJDR0FBPTw9PTs/Pz46PUA6PDw2OTs9Ojk3Oj47Ozw6PTIzNzozMzIwNTUtNDIwNDc1MjA1NS41OTgxMjM5NjdBPjo4ODlGOTIzMy4sNDk2LzM1ODA0QC4yPi86QTsyLi41ODY4Mj9EPT0/QD1APjs8Pz49QT4+Pzw7PD08Ojo/PDo8PUBBOTY4NDU1Njg8Ojk5Ojw8NTU7NDAzNTY4OD4+Oz05NDc4OzkzNzc5PTg3PEJGRUdJQUc8LSwvR00/P0JAOj5BQ0JAOjk3My80OTtCPzgwLCwxMzc4PkdBPDo5PDo3MjEwLCwsLj1FPD8/Pzw8QEJFQEBAQDk5Pz8+PDg8QUA9P0BAPT8+Oz9GP0Q7OTQ3ODRBQ0E3OT83OTk8OzczNzg5MzIwLjQ0NTEyMjc3OzQwNi0sMDc7NDIzNjM/QkM1MTI8QTc2NzE4NzMxMS8sNTM0NDkyPDI9N0JEOjA0NjU0LC88OEBDQEA+QDpCPUE9QDs8Oj06NTo2PTg5PkREQTxBPjs1ODk3Mzk5Njo4PUBEOTg2NDE1LzMyOTk5PT86OTY0NjQ6NDc5ODg3OT5BRUdKS009NSwsRlhUTz9AQz9KTldmSz04NTEzNzI5PkNJPjYwMjY5N0I/Pj05PDY4NDIzLywsLCw9PTg6Ojg6QTxAPUU+OkE9PTpCRkA5ODhAPT1ERko+PT0/QUA8OjI7Ojs5Oj81ODc1OjY4ODo5MjQ5Ni41MTMzLDI2NTM1OTc9MTIzLTIzNDQ0NTY7OkNBOjo2Nzo9Pj06LzYyNjEsODk1MjcsNTc2OTM0NjYyNzk1LDU5ODxGQEQ7PD5BPURBPzY5NjM8Oj01ODY0NDpHR0FDPDk8ODY4OTs5NjUyPjo+PDo2Ni8xLy8zMDM2ODk2Nzg2NTA0NDU2Ojk1ODc6Q0NHSExFNCwsOVZoW044PUJhVWZmXWRFPDg8Ozo4OTxIQkFDPDg5OUE9QEA3OjM0ODY1NTc1LSwtNDk8Ojo5Pzk4PDo+Q0E/QTk+Pjs5Ozo3OjhBR0xCQEY/Nz5APzo6Ojo4Ojk2OjQyOzYyODg6PDU1Mzs1NTIsMi0wMjI0OTkzNi8wNDEvLTM1NjQ5OT4+PUE0QDQ9Ojg4OTguMTAwNjEwNy4sLTEsMjZCMywwNzs2Mjc1OTo5Nz9CPDhBREI+PDw3NDY1NTs6ODU1MzE8Q0NFPzM1ODU3ODc2OjYzMjU5NjU0Nzs4NTYzMjEwOjo1NTc4MjQwMDk3ODk1OTY6Oz1LTEpHPC0sMkpYWFU7PT9YW1NVU1dnVEZGP0U5PD9GNj1AOT0+QT05PDxCOzE0OTU1MTY2NjIuLTM0OTw4Ozk5Oj4+QkNIP0E9NzI4Pzk6Pzk7PkU/Oj49Pjw3Pjc4ODc8Ojo6Njg4NzY2NjM4Nj05NzMwOzUyMzc1LzY1NDg1NTQsMDYwLi8xMTc2MTg6PDw5Ozc0NTk5Ojc5Nzc6MjE0PDYsOTssOjQxODkxLDU0LS8xOjM4Njk6PDs7PT49ODQ2NTM0MDA3NjU4NTUzNz5BPDw8NTc3ODMzNDo3NTU4NjU3NjcxLjU6MzEzNjY2LTQ3NTY2NS84N0A3NT44PUJFR0lFPTAvLD9PS0lAOj9bZ1ZMSEpMVWtnSTw+ODc4OTs4NDcyMTw7PzhBQjc4OTw7NT01NjYuMDE5OD06Ozk1OUE6Oj9OQ0Q/PjU5MzY6OD5CQjw+QDc1RDk4Ozk7OCw1OTtANzk6PDgzMTM6NTs8OzY1ODI0NTE1NDc0MzY1NS8xLzAxMTQyNDI2MD08Pzc5OTs4MDU+OTk3LzI0Lzk1MTsyLy86MjM5OzosLDIsMjM1MjE2OD87Pz04Pzo0MSwyNDE3NjUxMDE0NDMwODc6PTo6Ozo1OTU7NzVAPjk8Ozk2MzY3MTM3NTUxMjQzMzg2OTEzOzg2Mzo3Nzs9QkhPUkRBNC4uLDZIQ0BDPENkX1BTSUxMU1dea1E8NDAuMzk0NDIvMTQzNzQ4Qj42Ozg4PkI5OTY0LDAvPUA6OTg5QDk+PTs8ST9CQj4+PT89Mzs9PUFDQD06OTk5OD1APT45OD03PDs5ODw5MTM1Njw8Ozg5ODMyLywwMDk8MzA0Li8xLTExLzIxODc3OTg4OUE/QTk5PT07Nj8+O0M6MTIzNTEuMC4sLzkyOTIvLCw1MjUzMzQ1MTs9QEJCPzw6LywuMDEwMjc0NTExMTMzMjU+O0E/PD06OzgwNzw7QkBAOzs3NDIzNzs2Ny4yLjA0NTc7NDQ1Nzo7Nzc2Mzc4QD5OWlJEMzIwLC5CT0Y8N0FXXVVOQ01KUExOU2ZSOzU1Li4xNDUsLDsxMC8yMjM3PTw1Mjw5OSwzMzYsNT08Oj07Pz48PDtBRT1BPERHQEM/Pj06P0A8QT9BQD43Pz87QUFJPz43Ozw+Ozo4MzI5Oz43NjI1Ozg1NTM0LTE1MzQ0MjA0MzIwMDExNDk3Ozo5NTo/REQ+PEM8PjxAQEJAOzk7NDQwLCw4NDkyNDY4LC4sLDM2NjMzNTw4ODw+Pjw7NTAvMzQxLzEyNTE1MjA0MzQ9Rk1EPDtAPzo5NDs6O0FBPDs5Mi40MDY6ODUyMS4xNTQ5PDY3Njc3Nzk5NTY4PkBER1VIQC4xLzMxQUpEPj0/UGRLR0hSVkhMQ09URTkxOTAtLDc0NTo2OC8vLzEzPTs9NDM5OTksLDUyNDM0Nz88Ozo5OTw+SUA9PkI9QkVCQUE+OTs7PDk/PEE/Qj89PjxEOzw8PDc8OTg7QTg6OzlAOTQ1NTY0Njs6NTQ0LjI1NDI0QD00LDI2NDcwMTY5NTpBPkNAP0JEPz0/PDY7Pz09NTM7PD05Lz09ODE3LCwvLCwvNTgzMjQ/OTc5PDY4NzQyNDY1NDAxLy80My80MjI0REZGSkA/PEBCPDw6PDhENzU4NTI1MjUzNjczMy8xMTQ1NDY5OTY0Njk2Oj08PUJGSktDQDItLT0uPUZAPD04PEZZTUdWW0dNRkdEYEQ6PDcsLCwzQjk6OzQ5MS00OTU4NjQ0NTg5NTMyNDY1Ojw9OTo7PDw5OT4+Pz88Qj1ERkI/PTs1PDs/Pzw+PD9APTs+Q0I+ODo4MDw+QDs/ODc4Pj8+NjU1Mjw3MjEuMzw1NzcxNz44MjU0NjI1MDAyOD0/OTs3SD9BPj9BOzc/MkA9MjE+NEBBPjhGQTswLDItMDIyMTYzNDI0Njk9ODgzMzY3OjE7NjQ0My8uMDEyMjMyOj86PkQ/ODY7PEJBRjw5NDg4NDY1ODY0MTMuMzI0MTE4NjYyNzg4ODo5NjU7QUNISk1GPzstLi8sNUdKQjkyMjE7SWBlV0VFU0lMT19GOzc3OywuMjY7NjQ1MDIsNTk0NzQ8NDE7OTA4Ozs7Nzg8OTs4OUI8NDc4PEE8Pj45QUI+P0NBNzc4Nj5AQD09Qj4+QU5MPTo5NTkzPDxBOzk4ODxCOTo7Njg2MzQxNTM1ODYuMzk4OjM1OTcvNTUuNDU2NjksOzw/Pzs8PT01Ozs0OzM3NjQtNjhJPz41Niw2Mjs3NDQxNDcyMzI4Oj03NTQ0NzY7PUM9OjgzNS8xMzYyOzg1NDM5PzYzNzpFRkU7Nzw0MjY3MzU1NTQzLS0xMi40MTQ0NS83OTk9OjY5OTlDSlBPQj0yLCwsLD1KRDs0LTM2PkVWTU1ARVBkXGNbQDc3NTk3MzIxMjI1LSwwMzU1NTc3MzY0NDM0NDQzNzc4Nzo8P0BBOzYvNj80Njo5QEJDQEhLSTs3Mjg+QUM+QDw+O0BHQkE/OzI0Ojc7PzkwNDI6ODs6Nzs4Njg4OTU7ODgxMDU2Nzs4MTkuLDU3MzQyOTg2MzQ5PjY9QDw5Ojs9RDI5Mzo1MjAzOjo1RjY1MT0zNTo6Mzg1NDA3Mzs3OTg2MS8vNTpFQD9GQjc0MjUvNDo2MzIxMz05OTxCSUs+PDYxNTIyMDAyMjUzNS40MjEyMC8uNDQwMS83Pjk8Ojw8PUJMREA5LCwsLC86PUA6LzA1ODc+RlxEQ0lhWUdJRjw4NTA1ODY0MTI2MzQzMzczNjQuNjUwMjU3MjEwLzc1OUQ/QUBGPz05ODc3Lzc8OzpAOz9BRUI/Mzs2Pj5BPD08Ojo6OTo3OTowPjw4NjU4PTowNzw+Ojg0NjU4PDg4OTs1MzY0NTQvNDEzMDM0OTU8OzM7Njc1PDU9ND42NjQ9ODo9NzgsNTM3Ny44Mzc4NTpAOj45Mzc4ODY2Lzc5QTQ4MjMxLDE1NDU5Rko2NjUvNDM4PDkzNDg6OUBFRkNEQEE6NzM1Ly8vMS8uNDo2MTIxMzEuNDw0My0zNzg1N0A+REdPSUI7MywsLCw4PD87OTY1MzY6ODxVTUtPVUI/PTc1PDUtMTQzLzEuMTMzNDg1NDUwMjM2MTMzODYsMzUxMEBEP0JCPkU9NjY6LDU6PUI7QkA7OTo4NzUyPj05Ozw4Ojc4Qj04Ojg7Pzo8OjU+Ozc4NS46ODY1LzAzNzU3My85Ozk1NDM1MzEyMzU7OTw2MzY7ODk2Nzg4Njs3NjM2OzU8Ojo2Ni86NS4vPzwxNDk6PkQ1ODA5NDY3PTc6Pz47MzYzLzQzMDIyNjc8OTU5OTI2Pj06ODZCPjtARUJAPD46Nzc5NDUsLDMzMjE6MzEuLzExMDI1NzY3NDQ1NzQ7SEpTXEs9NywsLCw1QEBBPDs4NDQ1Ozo5QmFiUEI8NTc1PTEyNSwzNjQzMDAyNTk1NTY3MTM4ODQuNzUxMSwtLzQ9QUQ5OkVDOTczLjg1Nzk6QEFKQTo5OTs0MTU5PUI/OT03O0A+Njw8OzM4NTY6Oz82OS4sNDM5ODI0MDA4NjUyODg+NDM0NC40LzAwOjw3NDc6Njg5OjI3OTw2ODEvNC84MzA4NDgvNDE9Ny85Niw+Ojw7NjozMzM7OjY6Njo7NTQxMjcyMzc4Nzc4NzlAQEFAOjg6Nzc+PkBAREI9Ojc4ODE1NjIyMSwvOS8yOTE1NTQ2MDAwLTI4MzEyMzY6OkZNU09DOiwsLCwtOkNEQDs3OTQxODk7NTxGQ0BAPDoyOTg2MTAxMDUyLi8xLjo1MTg3OjIwNzg2MTE1NDAzLTE2OEM7QUNAPTg5NTk3Nzc4QjxES0I8PUVEPywyNEI7Pz89PTY7Ozg3Njk1NTUwLDo6PDQ2My0zNzY3NjQzMDI5NDU5NzE0MzY2MTAwOzY3Nzk6Ojs0ODs4ODs+Pj83LiwzOzwsOTU0PjVDOzMyLD05MjY2Ojk0NTUzMzM3MDgzMjcvNCw0Njo8QT06Oj09PD9COTg3MjlCRENDQkBBPTY4OjIxLDYuLTUvNC00NTQ1MjQ2NDEuLjA1OjYyNCw1O0BCQ0dIPjctLC8vN0BDQjo6NTk5PDc3Ly42Pjw6PEY5Nj86NTQxNzYwMzUvLSw6MzE0NjU0MTQ2NDMyOTM0MS01Mz0+OTpAOzs7ODxCODc6OTc8RElAREM7QDo6MzQ5PUI8Mjg9OTc5MzQxNjcyNTs5PTlAOjszMzA2NTw4MTA0NDc0ODQ0Ly82OjIzNzcyOTY8NTc5Ojc4OT07O0c8NTIyNjY2MzkuMyw7Pzs8OS8tLDM4NjM2ODk0MywvOjI1OTkzLC0xNzEzNjs+PD84OzxEQDQ3MzM9RkZCSEVFQzw1Njs3NT00Mi4wNDQyLTMxLzEzNDI0MS8tMzY4NDAyNTw7Oj1BQDk2LDAwLTdCQT41OTk4NzY4OTMyNTs8Ojo9QjM2OTY4NjU0NDc6OS4xNDI3NDg1NjI4NzExNTExMTYzOTU7QDs9PDo3Mzg3PDk7NTg5Nzs8R0A1Oz07PTc1Ozw+Ojk6NTc0MzU4Ojg3NTQ2NTk5PTw3Nzc4ODQ5MSw0MjM1NjczMCwvNTMyOD03NjI0MjY7Pj88MTk3PDs9OzIxNjE0NDEvOCw2LjM4Pjo2MzEuNDgyMjQ4LzU1MTg1PTw2OTUzODgyMDY1OD8+PTxDPUU/NTk9REFBQkJCPT46Njc0NDg4NS4xLi0zMTYyMDExNjMzMzMsLy8xOTk2OjY5ODw9QEM6LCwuMSw2Oj8/Ojs6ODg3NzU1NDg4ODk5NzQ4NjYzMjg1NT1CODMxNTI8Ojo3MjY0NjY4MjAvLDUyMDEwNkE+Pz43NT01MjM7OjQ0ODc3PTw9QDI+RUE9OTk5PDc+OTg5NTk6OTczNDg2NiwtMTo9Nz04Njk3MjQvMy4uLDY1MDE2NjEwOTU2OT4zMzAtND83PTQ0Ojg6MjgsMDg2MDUyLDA1MiwzNTc6Njk2LzQxNTM2LTExNj86OjA3NTk3Ljw8MTU5PDs/RUhEQ0BCSEM7Pj4+PTs4Ozs5NjYvMjIwMTIyMSwyMTEzNDU1NDQ2MjEzMjAtMjI6OTg8Nzg+Oj1HPywsLCwsOT87Pjo6Ojo2Nzg5MzIzOjg1MjM3ODg2NDc0Mzo8NTIwMzMyOTw7NzMzMTg3NDc1MDIzNzUsLz5DQzw9Pjs9OTo+PT1DNzI/NjU5SDxDQEBLOzM7PjE+Ojo7Njs6PDs1NC03OjU1NjE5QT43OTI5NzsxPDQtMzQuMjM3OjoxOjMzNTc1OCwsLDI3PDg4NTg6OzcyMTM2NzY0LC4tNSwvLjE5ND5EOjExMjQ0MDc4NDo0ODY3NTI1MzgyNTY7OUBESUxFREZAP0VDQj8/Pjo2NjY6NzMyLC4wLC8xMjQvLTUvMDY1NTYyMTAxMzMxMC4xNjc1PDk0OT0/QjovLS8sMj0+PDc3ODcyNDc0NDY2OjM0NTc1MzU3LS0uLzQzMS4yMzo5NzU4ODk4MDI0MjU3NzUvNS4uMzI9Q0A6OUI7Njs7Pj46NDo4OT45ODo9QENGQD04PDs7PkFAQD47ODs7NjsyODQyNjY2Njs3Nzc1Mjo0NC81LzEzODY2OjY5Ozo+NzY2OiwsMzAzNjg1Njs2NTw+ODM0MzE5LCwvMDA4NTMtM0JDOzw7NjEtNS0xNDQ2PTM6NzY2MzQ5NzU1NjpDR0BIQ0A7QUJDQUA7PTg4NTQzOTkzMzQtLC4xMDc1MDU1MjIyMjEzMi4wLzA1NTUvNDM2NzU6OD1EQEA/LSwsMTo+Pz09ODc3NzUxMzQ0MzIyNjs9NDUzMiwyLTAwLy4xNjk5ODk8Nzk5OTI0MjAuNUAvNDMsMi8zQENAQzw9Ozw7OjY2PTw3OT0+Pjc8Pj5APDw8ODk5NjY2OT03MT46PTw2OTMzNjUyNzI0ODg1NzY6PDQyMCw2Nzg6Ozw0Njc+QTszOTowLzU3MC43NS8zMTcyPTs2OTgyNi8sLDMsMTQtMzA2NTk0MjcsMTIzLTo0QUM4MTs2Njg4OTk2ODlDQDY7ODg9O0JART47ODU2Mzw3NTQxNTU3Li8sMC8xNTs1NjU1NTEvMjMwMSwyMDA0Mi81ODM2Nzk5PD9GPywsLDE9Qj5AQDs5OTY7NTcxMzA0OTY2ODo0Mi4xNDQ0LzAxNjUyOTU9OjYxMzI3NzcwMzk3MTIzMTUxNj4+OkA3PDszOTsyNT08PDs6NzUzPT5GQz89QEM4LzY8MDo7NjsyQD86NjM1PDs3ODMvMzY2OjE+OjM2NjMyMTMzOkA6NzgyOj0+ODkvLy0zMS8yLzU4MDYzODg9QTU0OTQxMTI2NDAsLiwyMzQzLC8zNC41MTpCSDU1Ozg8OTcyNjo2OTpBRz40Mjc3Nzo9Pzo9ODQ0NDY3QDgsMCwyMTAzMDEzLDM1NTkzMS80MDE0NzQzMTAvMzA1NDg7NTU4Pz5FRUQyLCwyO0NAPjo5ODc5Njs3OTExLzEwMjc4NTw3ODg1MzM1NDM3Njk7Oz02MjIzNTw4ODA6OzAwNTQ0LzY7Ojo1Pj85OT4+OTw+PkQ9QDw2Oz5FQUI4Pjw7OSwzPT01MDhAPDU3OTs0Ljc5PDI3NjUyNjY8Ozw4NS41Miw0Ozk1ODc1OTk3OTk6MC40Ly8wNDUxMzcvODU4Oz81MzUxNjcsNTk7LS4uMDI0LjQzMSwxLjhAR0E7MjM3OTwzLzMyMzU7REpCNjc5Ozs7Ozs8Ny4zNTMwODkxMS8tMS4xMi8yLzEwMTo2MSwvLS4vNDU0MzQzMTY2NDg8Ojk8PD5EQkVJOCwsLjtAQjo4Ozg8OTs7OzE1MS8wLjAyLDQ4Njg0OTc5MzQ0NDs7ODs4Mzg8ODQ4PTU0MkQ2MjI0MTIvOzo4PT88Pz88Ojs8Oj87Pj88PkFARUI5Qj07PTk1NDk0ODs3ODpDOjg1NDY6PTY4MTUsMDM4PDY0NjQvLjE1OD44OjI6PTk3QTU6OS0yMzQsMTU5NC4yMjs3NDM1Li8xMC4xNDI/NzUsMjE4MTExOTMyMjE2Pkw7NzM2Ozg0NTU1NzY0OEE+Rj03ODg6OTM6NjU1MTY1MjMzMjE1My8uLTAtMS00LTIsMjUyLjUwMTMyNDk1MDY4NTc1Nzk4PD0/P0BGRjssLDQ8Pj06MzY4Nzk7OjI1PjgxMDAxNC81NDc0OTY2Nzc1LjY5Nzs2Njw6Pjg1OTQ6PDk0OzUzMzI0NDo/OjxCPj08QDw9OztBPzk8QURIR0ZHPEM+Pz85PTQ8NzQ6MTU/Nzk0NDg4ODc1MzAvNS01MzY0LDc1LTM1MTs7ODY6OjIzOz8+OjI1MjgzLjAzMzMwNzszMzkxLzYzNTg3MS0yNDczMzgzMDEvMzI7NjUzO0FEPTo0MjQ0MTczNjk0Mzc9Q0U5Njg1NjQ0NDY2Mzo3OjM0MzU0NDIsLjExLiw1MTIsMTM2MzEwMDE0NjI1NDc5Nzc0Njc6OTlBPj5BQU1IMCw6Oz87NDQ2OTo1NjAuMzc9NTQ2NjYxMzo5OTY2Nz07NTU3Ojc5OT07OTs6Njc3ODs4OjM0OC4vLzY6ODo+Oj9AQjQ8OjtCQjw+PUQ/Pz09RElGPzo7OzY7NjssMTMwMTs3MzE7PT00NTQxMTY0NzEsLDU3ODcxMDQ0MzY4OjYyNDc3Ojs7NDA4MS82LDA4PTc0NzQxMjI6OC83NjM4OzI4MDI0MS4vLi43NTg0OTdDODo2NDU3NjQyOD82My40PEZEOTg4ODc0NDI4Nzg0MzQ2My4yNDMvMjcyMDIwMjU2MiwyLi8tLTQxMzk1NDE1NTc6NTg6OTw5PkFERUpRSSwsOT0/OTc5Njc2OzQyMDA0NTg0Mz40NjQ4NTg3NDI4Ojg4Ojo4ODw6Ojk6OTgvNzQyNDkzMDM3MTU0PDg9OTo/Pzo3MztAQkA9Pz9AQT87ODxDQUM/PUREPTg5O0M6Nzo7Ozg9Oz84ODs0MjY5QDsxNDc6ODg/QUE7Pjg2Ojo5NS41OD0+QEFBMzQ6MjM4QUM/OCw3NDc5ODguNTo5ODc9OjwxMTMyMDY1Mjc3OjY/NDcyNC8+PT03Nj05OzI3Pz5MRDw8PDg7Ozs/NDc3MzU0NTQzMz05NDQ6NjM0Nzk8OzMzMzc4NDY0ODg4Pjo4Njc5Njo3PD0+P0JJTUdDTkI4LThAQEA+Oj87Ojo3MDk3NzQyNzg6NTM6PD9AQjk8PD0/PT09Ojs7Ojo8PUA9Pzs+Ojw5Oz0+ODw7OQ==";let zo=null;function ZT(){if(zo)return zo;const i=atob(JT),t=new Uint8Array(i.length);for(let e=0;e<i.length;e++)t[e]=i.charCodeAt(e);return zo=t,t}function WT(i,t){const e=ZT(),n=(i-ts.minX)/(ts.maxX-ts.minX)*Un-.5,s=(t-ts.minZ)/(ts.maxZ-ts.minZ)*Un-.5,r=Math.max(0,Math.min(Un-1,Math.floor(n))),o=Math.max(0,Math.min(Un-1,Math.floor(s))),a=Math.min(Un-1,r+1),c=Math.min(Un-1,o+1),l=Math.max(0,Math.min(1,n-r)),h=Math.max(0,Math.min(1,s-o)),d=e[o*Un+r],u=e[o*Un+a],f=e[c*Un+r],E=e[c*Un+a],T=(d*(1-l)+u*l)*(1-h)+(f*(1-l)+E*l)*h;return jT+T*HT}const Ih=[[9601,15547],[10014,15087],[10457,14573],[10853,13858],[11425,13143],[11859,12545],[11965,12469],[12007,12434],[12030,12410],[12047,12388],[12086,12310],[12132,12171],[12183,12048],[12209,12008],[12246,11945],[12308,11859],[12352,11808],[12447,11691],[12529,11597],[12593,11510],[12667,11405],[12740,11314],[12782,11266],[12825,11224],[12927,11153],[12972,11122],[13097,11036],[13239,10937],[13348,10857],[13418,10778],[13478,10715],[13543,10637],[13667,10492],[13738,10382],[13820,10249],[13889,10131],[13925,10048],[13959,9970],[13993,9880],[14041,9715],[14072,9608],[14099,9451],[14124,9331],[14138,9220],[14156,9099],[14170,8996],[14176,8943],[14179,8895],[14175,8853],[14168,8801],[14149,8736],[14128,8642],[14113,8589],[14077,8512],[14065,8492],[14050,8472],[14033,8452],[14010,8430],[13999,8424],[13954,8396],[13916,8382],[13857,8368],[13748,8354],[13669,8352],[13529,8341],[13431,8329],[13360,8309],[13299,8289],[13237,8257],[13176,8217],[13137,8184],[13117,8158],[13097,8132],[13079,8093],[13071,8045],[13068,7963],[13082,7855],[13093,7793],[13105,7735],[13120,7658],[13143,7505],[13177,7333],[13201,7165],[13204,7148],[13235,6960],[13259,6836],[13283,6747],[13319,6656],[13341,6609],[13382,6537],[13416,6466],[13494,6356],[13583,6232],[13642,6162],[13681,6120],[13754,6050],[13831,5980],[13860,5961],[13901,5943],[13912,5941],[13921,5940],[13932,5943],[13949,5950],[13967,5961],[13981,5975],[13994,5997],[14009,6030],[14019,6071],[14020,6108],[14018,6144],[14003,6227],[13996,6266],[13987,6315],[13983,6363],[13983,6416],[13990,6461],[14012,6547],[14033,6607],[14080,6697],[14124,6791],[14137,6838],[14143,6893],[14142,6929],[14129,6990],[14109,7040],[14100,7063],[14070,7103],[14046,7124],[14020,7140],[13978,7169],[13802,7256],[13744,7290],[13626,7361],[13578,7398],[13542,7434],[13514,7468],[13447,7576],[13415,7637],[13400,7665],[13393,7705],[13397,7734],[13409,7765],[13437,7800],[13488,7827],[13552,7842],[13649,7851],[13696,7847],[13804,7834],[13909,7811],[14024,7776],[14072,7760],[14157,7724],[14245,7685],[14333,7641],[14446,7578],[14533,7529],[14571,7504],[14607,7480],[14677,7421],[14740,7351],[14769,7306],[14784,7260],[14797,7207],[14816,7139],[14837,7039],[14853,6936],[14870,6844],[14889,6777],[14900,6714],[14924,6637],[14966,6519],[15020,6381],[15072,6264],[15099,6213],[15116,6181],[15157,6114],[15178,6069],[15188,6027],[15190,5996],[15187,5943],[15179,5892],[15128,5752],[15087,5622],[15061,5529],[15039,5438],[15008,5310],[15001,5258],[14988,5180],[14979,5098],[14978,4978],[14977,4841],[14979,4741],[14978,4616],[14956,4377],[14925,4204],[14896,4012],[14884,3927],[14866,3839],[14849,3751],[14841,3727],[14816,3647],[14794,3582],[14755,3478],[14743,3427],[14737,3395],[14736,3347],[14738,3278],[14740,3238],[14752,3162],[14772,3062],[14802,2896],[14822,2804],[14842,2735],[14851,2690],[14863,2617],[14882,2537],[14890,2495],[14894,2412],[14893,2357],[14892,2319],[14892,2312],[14884,2139],[14868,2014],[14861,1965],[14854,1918],[14839,1861],[14808,1784],[14777,1720],[14751,1685],[14694,1609],[14640,1547],[14552,1458],[14404,1300],[14340,1230],[14292,1173],[14273,1145],[14255,1113],[14243,1086],[14215,1002],[14208,959],[14207,933],[14214,905],[14232,865],[14257,826],[14345,740],[14461,634],[14499,600],[14568,542],[14646,467],[14723,388],[14781,332],[14808,304],[14832,274],[14848,252],[14861,228],[14906,125],[14916,98],[14925,60],[14927,15],[14924,-13],[14920,-45],[14896,-98],[14842,-197],[14706,-411],[14648,-522],[14593,-629],[14538,-751],[14526,-799],[14521,-845],[14519,-868],[14541,-950],[14559,-987],[14577,-1008],[14619,-1040],[14669,-1072],[14809,-1152],[14868,-1190],[14944,-1246],[15052,-1327],[15113,-1392],[15147,-1440],[15191,-1520],[15258,-1642],[15262,-1650],[15270,-1667],[15279,-1686],[15303,-1775],[15315,-1829],[15319,-1893],[15318,-1925],[15313,-1981],[15302,-2058],[15275,-2293],[15275,-2486],[15276,-2637],[15276,-2657],[15276,-2877],[15279,-2978],[15287,-3169],[15291,-3212],[15300,-3280],[15318,-3341],[15334,-3396],[15348,-3429],[15354,-3445],[15372,-3480],[15386,-3499],[15402,-3519],[15425,-3540],[15442,-3553],[15460,-3564],[15471,-3569],[15484,-3574],[15504,-3579],[15517,-3581],[15535,-3582],[15568,-3580],[15619,-3569],[15657,-3553],[15686,-3530],[15745,-3478],[15779,-3443],[15814,-3395],[15860,-3317],[15902,-3248],[15941,-3177],[15968,-3138],[16005,-3103],[16038,-3083],[16056,-3075],[16073,-3070],[16102,-3068],[16123,-3073],[16149,-3082],[16202,-3114],[16242,-3147],[16273,-3184],[16297,-3235],[16330,-3335],[16368,-3455],[16398,-3544],[16441,-3616],[16486,-3665],[16535,-3715],[16620,-3798],[16680,-3843],[16765,-3898],[16817,-3945],[16854,-3988],[16890,-4056],[16914,-4133],[16925,-4180],[16929,-4283],[16931,-4324],[16895,-4526],[16839,-4693],[16743,-4839],[16659,-4994],[16592,-5172],[16583,-5181],[16528,-5238],[16520,-5251],[16492,-5313],[16476,-5350],[16478,-5412],[16480,-5442],[16515,-5516],[16536,-5560],[16607,-5644],[16743,-5759],[16879,-5842],[16900,-5855],[16993,-5908],[17051,-5992],[17062,-6083],[17062,-6234],[17035,-6365],[16991,-6476],[16989,-6575],[16999,-6686],[16999,-6773],[17039,-6892],[17071,-6910],[17182,-6975],[17354,-7062],[17486,-7129],[17637,-7248],[17729,-7347],[17753,-7373],[17831,-7462],[17889,-7531],[17898,-7544],[17911,-7568],[17920,-7596],[17921,-7618],[17920,-7641],[17918,-7660],[17909,-7689],[17896,-7721],[17885,-7741],[17859,-7773],[17728,-7917],[17668,-7978],[17537,-8101],[17412,-8203],[17353,-8251],[17265,-8332],[17124,-8452],[17048,-8521],[17017,-8560],[16963,-8627],[16935,-8680],[16903,-8750],[16895,-8783],[16896,-8840],[16905,-8882],[16937,-8966],[16962,-9030],[16982,-9088],[17011,-9141],[17038,-9173],[17042,-9179],[17096,-9223],[17168,-9261],[17246,-9299],[17311,-9328],[17371,-9349],[17488,-9381],[17575,-9401],[17024,-10091],[16565,-10593],[16330,-10849],[16285,-10899],[15841,-11384],[15845,-11440],[15756,-11356],[15297,-11190],[15230,-11098],[14778,-10976],[13940,-10756],[13880,-10740],[12875,-10436],[12409,-10810],[11451,-11281],[10120,-11989],[9379,-11378],[8922,-10967],[8092,-10113],[7638,-9645],[7625,-9667],[7551,-10193],[7347,-11592],[7182,-12717],[3380,-12750],[2598,-13074],[2550,-12742],[304,-12683],[109,-14378],[400,-15962],[-754,-16144],[-917,-16174],[-2300,-16425],[-3304,-16415],[-4216,-16595],[-5422,-16587],[-6282,-16577],[-6720,-16977],[-6862,-16611],[-7163,-16011],[-7219,-15194],[-7486,-15103],[-7600,-15067],[-7804,-15006],[-8099,-14713],[-8823,-14389],[-9187,-14117],[-9708,-14127],[-10238,-14001],[-10414,-14036],[-10791,-14337],[-11468,-14482],[-10641,-12912],[-10897,-12771],[-12743,-11832],[-13208,-11371],[-13339,-10771],[-13443,-9991],[-13116,-8375],[-13050,-6967],[-12970,-6293],[-12920,-5197],[-12614,-3874],[-12493,-3735],[-13262,-3159],[-14272,-3133],[-14390,-3068],[-14774,-3074],[-15664,-3141],[-16376,-3601],[-16354,-2735],[-16888,-2151],[-16362,-1804],[-16347,-1771],[-16324,-1724],[-16256,-1135],[-16244,-1021],[-16256,-989],[-16464,-520],[-16552,900],[-16088,874],[-16077,895],[-15999,1058],[-16087,1453],[-15895,2780],[-17329,3040],[-17327,3058],[-17614,3847],[-17720,5128],[-17748,5447],[-17747,5449],[-17747,5452],[-17705,5536],[-17566,5827],[-17543,5812],[-17530,5840],[-16345,7814],[-15999,8359],[-15944,8445],[-15180,9795],[-14262,11440],[-15517,12179],[-16619,12618],[-17921,12485],[-17174,13269],[-16493,13863],[-14836,13271],[-13452,12036],[-12681,12444],[-11924,15552],[-12163,16142],[-12809,16061],[-12682,16767],[-12023,16708],[-11176,15613],[-9766,16035],[-7587,15924],[-5755,15751],[-5670,15916],[-5535,16073],[-5448,16137],[-5384,16178],[-5143,16383],[-5121,16361],[-5057,16384],[-5062,16332],[-5041,16051],[-4975,15703],[-4687,15682],[-4582,15582],[-3694,15577],[-3310,15575],[-3051,15573],[-600,15256],[-359,15225],[-313,14344],[-36,14362],[118,14454],[200,14503],[923,14821],[1319,16078],[1937,16656],[2721,16977],[2868,16601],[4012,16115],[4620,16115],[4961,16280],[5072,16032],[5459,15793],[5579,15344],[5939,15041],[6344,14931],[6842,14977],[7220,14693],[6888,14344],[7147,13565],[7294,13308],[7377,13528],[7838,13766],[8410,14188],[8788,14913],[8888,15236],[9326,15211]],YT={minX:-17921,maxX:17921,minZ:-16977,maxZ:16977};function XT(i,t){const e=YT;if(i<e.minX||i>e.maxX||t<e.minZ||t>e.maxZ)return!1;const n=Ih;let s=!1;for(let r=0,o=n.length-1;r<n.length;o=r++){const a=n[r][0],c=n[r][1],l=n[o][0],h=n[o][1];c>t!=h>t&&i<(l-a)*(t-c)/(h-c)+a&&(s=!s)}return s}function KT(i,t){const e=Ih;let n=1/0;for(let s=0,r=e.length-1;s<e.length;r=s++){const o=e[r][0],a=e[r][1],c=e[s][0],l=e[s][1],h=c-o,d=l-a,u=h*h+d*d;let f=u>0?((i-o)*h+(t-a)*d)/u:0;f=f<0?0:f>1?1:f;const E=Math.hypot(i-(o+h*f),t-(a+d*f));E<n&&(n=E)}return n}class $T{constructor(t,e,n){this.seed=t,this.step=n,this.cells=Math.floor(e/2/n),this.n=this.cells*2+1,this.half=this.cells*n}seed;half;cells;step;n;cache=new Map;rawHeight(t,e){if(!XT(t,e)){const o=KT(t,e);return o>26?-9:-9*un(0,26,o)}const n=this.seed;let s=WT(t,e)-GT+uT;s+=(Vs(t*.004-8,e*.004+4.4,n+17,2)-.5)*.3;const r=Math.abs(t-Xe(e));if(r<je+75){const o=un(je+75,je-35,r);s=yi(s,-4.8,o)}return s}nodeHeight(t,e){if(t<-this.cells||t>this.cells||e<-this.cells||e>this.cells)return-4.8;const n=(t+4096)*8192+(e+4096),s=this.cache.get(n);if(s!==void 0)return s;const r=this.rawHeight(t*this.step,e*this.step);return this.cache.size>6e5&&this.cache.clear(),this.cache.set(n,r),r}heightAt(t,e){const n=t/this.step,s=e/this.step,r=Math.floor(n),o=Math.floor(s),a=n-r,c=s-o,l=this.nodeHeight(r,o),h=this.nodeHeight(r,o+1),d=this.nodeHeight(r+1,o),u=this.nodeHeight(r+1,o+1);return yi(yi(l,d,a),yi(h,u,a),c)}meshHeightAt(t,e){const n=t/this.step,s=e/this.step,r=Math.floor(n),o=Math.floor(s),a=n-r,c=s-o,l=this.nodeHeight(r,o),h=this.nodeHeight(r,o+1),d=this.nodeHeight(r+1,o),u=this.nodeHeight(r+1,o+1);return a+c<=1?l+(d-l)*a+(h-l)*c:u+(h-u)*(1-a)+(d-u)*(1-c)}slopeAt(t,e){const n=this.step*.5;return[(this.meshHeightAt(t+n,e)-this.meshHeightAt(t-n,e))/(2*n),(this.meshHeightAt(t,e+n)-this.meshHeightAt(t,e-n))/(2*n)]}padMaskAt(t,e){let n=0;for(const s of An){const r=t-s.x,o=e-s.z;if(Math.abs(r)>s.radius+10||Math.abs(o)>s.radius+10)continue;const a=un(s.radius+10,s.radius-10,Math.hypot(r,o));a>n&&(n=a)}return n}}let wo=null;function Bh(){return wo||(wo=new $T(ce.world.seed,ce.world.size,ce.world.terrainStep)),wo}function qT(i,t,e){return Math.max(i.meshHeightAt(t,e),-1.05)}function tR(i,t,e){const n=Xe(e),s=Math.abs(t-n),r=i.heightAt(t,e);if(r<.35&&s<je+40)return"Tigris River";let o="",a=1/0;for(const c of An){const l=Math.hypot(t-c.x,e-c.z);if(l<=c.radius){const h=l/c.radius;h<a&&(a=h,o=c.name)}}return o||(r<.15?"Tigris River":"Baghdad Outskirts")}const eR=12167823,nR=11841698,iR=6253914;function sR(i,t,e,n,s){const r=Vs(t*.0025+5,e*.0025-3,s+91,3)-.5;let o;if(n<.35)o=$n(iR,Ti.wetSand,un(-4.6,.35,n));else{const f=Vs(t*9e-4-2,e*9e-4+7,s+43,3);o=$n(Ti.sand,Ti.scrub,un(.35,.9,n)),o=$n(o,Ti.dryGrass,un(.46,.7,f)*.55),o=$n(o,Ti.wetSand,un(1.6,.35,n)*.8)}let a=0,c="";for(const f of An){const E=t-f.x,T=e-f.z;if(Math.abs(E)>f.radius+140||Math.abs(T)>f.radius+140)continue;const m=un(f.radius+140,f.radius-120,Math.hypot(E,T));m>a&&(a=m,c=f.style)}if(a>0){let f=c==="park"?Ti.park:c==="airport"?nR:eR;n<.6&&(f=$n(Ti.wetSand,f,un(-1.5,.6,n))),c==="park"?(f=$n(f,8824158,(Vs(t*.012,e*.012,s+7,2)-.5)*.5+.5),o=$n(o,f,a*.92)):o=$n(o,f,a*(c==="airport"?.9:.62))}const l=1+r*.1,h=Math.min(255,Math.max(0,Math.round((o>>16&255)*l))),d=Math.min(255,Math.max(0,Math.round((o>>8&255)*l))),u=Math.min(255,Math.max(0,Math.round((o&255)*l)));return h<<16|d<<8|u}let Fo=null;function rR(){return Fo||(Fo=new ac({vertexColors:!0,roughness:1,metalness:0})),Fo}function oR(i,t,e,n){const s=i.step,r=Math.round(n/s),o=r+1,a=t*r,c=e*r,l=new Float32Array(o*o*3),h=new Float32Array(o*o*3),d=new Float32Array(o*o*3),u=[],f=new Xt;for(let T=0;T<o;T++){const m=c+T,p=m*s;for(let R=0;R<o;R++){const U=a+R,g=U*s,y=i.nodeHeight(U,m),_=(T*o+R)*3;l[_]=g,l[_+1]=y,l[_+2]=p,f.set(sR(i,g,p,y,i.seed)),h[_]=f.r,h[_+1]=f.g,h[_+2]=f.b;const v=i.nodeHeight(U-1,m),C=i.nodeHeight(U+1,m),P=i.nodeHeight(U,m-1),M=i.nodeHeight(U,m+1);let O=v-C,b=2*s,L=P-M;const w=1/Math.hypot(O,b,L);O*=w,b*=w,L*=w,d[_]=O,d[_+1]=b,d[_+2]=L}}for(let T=0;T<o-1;T++)for(let m=0;m<o-1;m++){const p=T*o+m,R=(T+1)*o+m,U=T*o+m+1,g=(T+1)*o+m+1;u.push(p,R,U,R,g,U)}const E=new Sn;return E.setAttribute("position",new sn(l,3)),E.setAttribute("normal",new sn(d,3)),E.setAttribute("color",new sn(h,3)),E.setIndex(u),E.computeBoundingSphere(),E}function aR(i){const e=new tr(6e4,6e4,1,1);e.rotateX(-Math.PI/2);const n=new ac({color:1925760,roughness:.2,metalness:.25,transparent:!0,opacity:.86}),s=new me(e,n);s.position.y=ce.world.seaLevel,s.name="water",s.renderOrder=1,i.add(s);const r=new OT,o=ce.world.seaLevel+.02;for(let l=-19200;l<19200;l+=340){const d=44+Me(11,Math.round(l),3,7)*70,u=2.2+Me(5,Math.round(l),9,1)*3.2,f=Xe(l)+(Me(2,Math.round(l),4,8)-.5)*(je*1.1),E=l,T=Xe(l+20)-Xe(l-20),m=40,p=Math.hypot(T,m),R=T/p,U=m/p,g=-U,y=R,_=d/2,v=u/2,C=f-R*_-g*v,P=E-U*_-y*v,M=f-R*_+g*v,O=E-U*_+y*v,b=f+R*_+g*v,L=E+U*_+y*v,w=f+R*_-g*v,J=E+U*_-y*v;r.quad(C,o,P,M,o,O,b,o,L,w,o,J,10475240,.7,0,1,0),r.quad(C,o,P,w,o,J,b,o,L,M,o,O,10475240,.7,0,1,0)}const a=new rc({vertexColors:!0,transparent:!0,opacity:.16,depthWrite:!1,side:vn}),c=new me(r.build(),a);return c.name="water-highlights",c.renderOrder=2,i.add(c),s}const Ue=ce.world.chunkSize,Lo=13820393,Io={high:{view:ce.world.viewRadius,fogNear:ce.world.fogNear,fogFar:ce.world.fogFar},balanced:{view:800,fogNear:170,fogFar:770},performance:{view:540,fogNear:130,fogFar:510}};function cR(i,t){i.add(new gf(13953023,10323555,1.05));const e=new Nh(16770749,2.25);if(e.position.set(90,160,55),e.castShadow=t,t){e.shadow.mapSize.set(2048,2048);const n=90;e.shadow.camera.left=-n,e.shadow.camera.right=n,e.shadow.camera.top=n,e.shadow.camera.bottom=-n,e.shadow.camera.near=10,e.shadow.camera.far=460,e.shadow.bias=-5e-4,e.shadow.normalBias=.04}return i.add(e),i.add(e.target),e}function Nr(i,t,e,n,s,r){const o=i<e?e-i:i>n?i-n:0,a=t<s?s-t:t>r?t-r:0;return Math.hypot(o,a)}const Bo=()=>typeof performance<"u"?performance.now():Date.now();function lR(i,t){const e=Bh();i.background=new Xt(10471138),i.fog=new Bs(Lo,ce.world.fogNear,ce.world.fogFar),aR(i);const n=cR(i,t.shadows),s=TT(i,n.position.clone().sub(n.target.position),t.quality??"high"),r={instances:[],colliders:[]},o=r.colliders,a=r.instances;for(const z of a)z.group.visible=!1;const c=new ye;c.name="streamed-world",i.add(c);const l=[],h=[],d=new Map,u=Math.ceil(e.half/Ue)+1;let f=Io[t.quality??"high"].view,E=ce.world.colliderRadius,T=NaN,m=NaN,p=!0,R=!0,U=NaN,g=NaN;const y=(z,V)=>{const et=`${z},${V}`,K=z*Ue,Rt=K+Ue,_t=V*Ue,mt=_t+Ue,ht=new ye;ht.name=`chunk-${z}-${V}`,ht.matrixAutoUpdate=!1,c.add(ht);const Q=[],D=[],B=oR(e,z,V,Ue),Z=new me(B,rR());Z.name="terrain",Z.receiveShadow=!0,Z.matrixAutoUpdate=!1,ht.add(Z);const $={cx:z,cz:V,key:et,group:ht,minX:K,maxX:Rt,minZ:_t,maxZ:mt,colliders:Q,roads:D};return d.set(et,$),$},_=z=>{c.remove(z.group),z.group.traverse(V=>{V instanceof ff?V.dispose():V instanceof me&&V.geometry.dispose()}),d.delete(z.key),p=!0,R=!0},v=[],C=()=>{l.length=0;const z=E;for(const V of d.values()){let et=!1;for(const K of v)if(Nr(K.x,K.z,V.minX,V.maxX,V.minZ,V.maxZ)<=z+2){et=!0;break}if(et)for(const K of V.colliders){let Rt=!1;for(const _t of v)if(K.maxX>=_t.x-z&&K.minX<=_t.x+z&&K.maxZ>=_t.z-z&&K.minZ<=_t.z+z){Rt=!0;break}Rt&&l.push(K)}}for(const V of o){let et=!1;for(const K of v)if(V.maxX>=K.x-z&&V.minX<=K.x+z&&V.maxZ>=K.z-z&&V.minZ<=K.z+z){et=!0;break}et&&l.push(V)}},P=()=>{h.length=0;const z=420;for(const V of d.values()){let et=!1;for(const K of v)if(Nr(K.x,K.z,V.minX,V.maxX,V.minZ,V.maxZ)<=z){et=!0;break}et&&h.push(...V.roads)}},M=(z,V,et)=>{v.length=0,v.push({x:z,z:V});for(const mt of et)v.push({x:mt.x,z:mt.z});(!Number.isFinite(T)||Math.hypot(z-T,V-m)>6)&&(T=z,m=V,p=!0);const K=f+Ue*1.5;for(const mt of[...d.values()]){let ht=!1;for(const Q of v)if(Nr(Q.x,Q.z,mt.minX,mt.maxX,mt.minZ,mt.maxZ)<=K){ht=!0;break}ht||_(mt)}const Rt=[],_t=new Set;for(const mt of v){const ht=Math.floor((mt.x-f)/Ue),Q=Math.floor((mt.x+f)/Ue),D=Math.floor((mt.z-f)/Ue),B=Math.floor((mt.z+f)/Ue);for(let Z=D;Z<=B;Z++)for(let $=ht;$<=Q;$++){if(Math.abs($)>u||Math.abs(Z)>u)continue;const it=`${$},${Z}`;if(d.has(it)||_t.has(it))continue;const gt=Nr(mt.x,mt.z,$*Ue,$*Ue+Ue,Z*Ue,Z*Ue+Ue);gt>f||(_t.add(it),Rt.push({cx:$,cz:Z,d:gt}))}}if(Rt.length){Rt.sort((Q,D)=>Q.d-D.d);const mt=Bo();let ht=0;for(const Q of Rt)if(y(Q.cx,Q.cz),ht++,p=!0,R=!0,ht>=2||Bo()-mt>6)break}for(const mt of a){let ht=!1;for(const Q of v)if(Math.hypot(Q.x-mt.def.x,Q.z-mt.def.z)<=f+mt.def.reserve+260){ht=!0;break}mt.group.visible=ht}p&&(C(),p=!1),(R||!Number.isFinite(U)||Math.hypot(z-U,V-g)>40)&&(U=z,g=V,P(),R=!1)},O=Math.floor(Bn.x/Ue),b=Math.floor(Bn.z/Ue);for(let z=-1;z<=1;z++)for(let V=-1;V<=1;V++)y(O+V,b+z);const L=(z,V)=>{const et=d.get(`${Math.floor(z/Ue)},${Math.floor(V/Ue)}`);if(!et)return 0;let K=0;for(const Rt of et.roads){if(Rt.kind==="bridge")continue;const _t=Rt.width/2;let mt=1/0,ht=-1/0,Q=1/0,D=-1/0;for(const[B,Z]of Rt.points)B<mt&&(mt=B),B>ht&&(ht=B),Z<Q&&(Q=Z),Z>D&&(D=Z);if(!(z<mt-_t||z>ht+_t||V<Q-_t||V>D+_t)&&Fh(z,V,Rt.points)<=_t){const B=VT(Rt.kind,Rt.name);B>K&&(K=B)}}return K},w=(z,V)=>qT(e,z,V)+L(z,V),J=(z,V)=>L(z,V)>0?"road":"sand",G=Io[t.quality??"high"];i.fog=new Bs(Lo,G.fogNear,G.fogFar);const tt={colliders:l,roads:h,mainRoads:[],districts:An,landmarks:[],spawn:Bn,half:e.half,raster:null,rasterHalf:e.half,tigrisX:Xe,riverHalf:je,terrain:e};return M(Bn.x,Bn.z,[]),{terrain:e,colliders:l,roads:h,map:tt,ground:w,surfaceAt:J,update(z,V,et=[]){s.update(z,V,Bo()/1e3);const K=Math.round(z/2)*2,Rt=Math.round(V/2)*2;n.target.position.set(K,0,Rt),n.position.set(K+90,160,Rt+55),n.target.updateMatrixWorld(),M(z,V,et)},setQuality(z){const V=Io[z];f=V.view,i.fog=new Bs(Lo,V.fogNear,V.fogFar),s.setQuality(z),p=!0,T=NaN}}}const es=(i,t=.92)=>new ac({color:i,roughness:t,flatShading:!0});function Os(i,t,e,n){const s=new Di(i,t,e,10),r=new me(s,n);r.position.y=-e/2,r.castShadow=!0;const o=new me(new Ts(i,10,8),n);o.castShadow=!0;const a=new ye;return a.add(r,o),a}function ns(i,t,e=1,n=1,s=1){const r=new me(new Ts(i,12,10),t);return r.scale.set(e,n,s),r.castShadow=!0,r}function hR(i=3046763){const t=es(13011043),e=es(i),n=es(3752013),s=es(2564638,.75),r=es(1906451,1),o=es(15262420),a=new ye,c=new ye;c.position.y=.96,a.add(c);const l=new me(new Di(.165,.145,.24,12),n);l.scale.set(1.18,1,.72),l.position.y=-.03,l.castShadow=!0,c.add(l);const h=new ye;h.position.y=.04,c.add(h);const d=new me(new Di(.195,.155,.52,14),e);d.scale.set(1.22,1,.66),d.position.y=.26,d.castShadow=!0,h.add(d);const u=ns(.19,e,1.24,.55,.68);u.position.y=.49,h.add(u);const f=new ye;f.position.y=.26,h.add(f);const E=new me(new Di(.085,.105,.07,12),o);E.position.y=.53,h.add(E);const T=new ye;T.position.y=.5,h.add(T);const m=new me(new Di(.052,.062,.15,10),t);m.position.y=.03,m.castShadow=!0,T.add(m);const p=new ye;p.position.y=.09,T.add(p);const R=ns(.145,t,.9,1.16,.97);R.position.y=.16,p.add(R);const U=ns(.105,t,.82,.8,.9);U.position.set(0,.07,.015),p.add(U);const g=new me(new Ts(.153,14,10,0,Math.PI*2,0,Math.PI*.56),r);g.scale.set(.93,1.12,1),g.position.set(0,.185,-.014),g.castShadow=!0,p.add(g);for(const O of[-1,1]){const b=ns(.036,t,.55,1,.8);b.position.set(.132*O,.16,0),p.add(b)}const y=O=>{const b=new ye;b.position.set(.255*O,.44,0),h.add(b),b.add(Os(.062,.07,.16,e));const L=Os(.052,.062,.15,t);L.position.y=-.14,b.add(L);const w=new ye;w.position.y=-.3,b.add(w),w.add(Os(.046,.056,.24,t));const J=ns(.052,t,.75,1.3,.95);J.position.y=-.31,w.add(J);const G=new ye;return G.position.y=-.31,w.add(G),{shoulder:b,fore:w,handAnchor:G}},_=O=>{const b=new ye;b.position.set(.115*O,-.06,0),c.add(b),b.add(Os(.088,.072,.44,n));const L=new ye;L.position.y=-.46,b.add(L),L.add(Os(.062,.05,.38,n));const w=new ye;w.position.set(0,-.405,0),L.add(w);const J=new me(new Es(.115,.075,.27),s);J.position.set(0,0,.05),J.castShadow=!0,w.add(J);const G=ns(.055,s,1.05,.65,1.1);G.position.set(0,-.01,.175),w.add(G);const tt=new ye;return tt.position.set(0,0,.05),w.add(tt),{hip:b,shin:L,ankle:w,footAnchor:tt}},v=y(-1),C=y(1),P=_(-1),M=_(1);return{group:a,hips:c,spine:h,torso:h,neck:T,head:p,chest:f,armL:v.shoulder,armR:C.shoulder,foreL:v.fore,foreR:C.fore,handL:v.handAnchor,handR:C.handAnchor,legL:P.hip,legR:M.hip,shinL:P.shin,shinR:M.shin,ankleL:P.ankle,ankleR:M.ankle,footL:P.footAnchor,footR:M.footAnchor}}const is=(i,t)=>({obj:i,axis:t});function dR(i){const t=(n,s)=>[is(n,"x"),is(n,"z"),is(s,"x")],e=(n,s)=>[is(n,"x"),is(n,"z"),is(s,"x")];return[{a:i.hips,b:i.chest,r:.25,core:!0,joints:[]},{a:i.chest,b:i.head,r:.18,core:!0,joints:[]},{a:i.legL,b:i.shinL,r:.11,core:!1,joints:e(i.legL,i.shinL)},{a:i.shinL,b:i.footL,r:.08,core:!1,joints:e(i.legL,i.shinL)},{a:i.legR,b:i.shinR,r:.11,core:!1,joints:e(i.legR,i.shinR)},{a:i.shinR,b:i.footR,r:.08,core:!1,joints:e(i.legR,i.shinR)},{a:i.armL,b:i.foreL,r:.07,core:!1,joints:t(i.armL,i.foreL)},{a:i.foreL,b:i.handL,r:.065,core:!1,joints:t(i.armL,i.foreL)},{a:i.armR,b:i.foreR,r:.07,core:!1,joints:t(i.armR,i.foreR)},{a:i.foreR,b:i.handR,r:.065,core:!1,joints:t(i.armR,i.foreR)}]}const ti=new H,ei=new H,en=new H,gi=new H,uR=[.05,.25,.5,.75,.95,1];function fR(i,t){let e=null,n=.001;for(const s of i){s.a.getWorldPosition(ti),s.b.getWorldPosition(ei);const r=Math.min(ti.x,ei.x)-s.r,o=Math.max(ti.x,ei.x)+s.r,a=Math.min(ti.y,ei.y)-s.r,c=Math.max(ti.y,ei.y)+s.r,l=Math.min(ti.z,ei.z)-s.r,h=Math.max(ti.z,ei.z)+s.r;for(const d of t){const u=d.base??0;if(!(o<d.minX||r>d.maxX||c<u||a>d.height||h<d.minZ||l>d.maxZ))for(const f of uR){en.lerpVectors(ti,ei,f);const E=ii.clamp(en.x,d.minX,d.maxX),T=ii.clamp(en.y,u,d.height),m=ii.clamp(en.z,d.minZ,d.maxZ),p=en.x-E,R=en.y-T,U=en.z-m,g=p*p+R*R+U*U;if(g>=s.r*s.r)continue;const y=g<=1e-8;if(y){let C=1/0;const P=(M,O,b)=>{const L=M*M+O*O+b*b;L<C&&(C=L,gi.set(M,O,b))};P(d.minX-s.r-en.x,0,0),P(d.maxX+s.r-en.x,0,0),P(0,d.height+s.r-en.y,0),u>.05&&P(0,u-s.r-en.y,0),P(0,0,d.minZ-s.r-en.z),P(0,0,d.maxZ+s.r-en.z)}else{const C=Math.sqrt(g),P=(s.r-C)/C;gi.set(p*P,R*P,U*P)}const _=Math.hypot(gi.x,gi.z);if(!s.core&&!y&&gi.y>_)continue;const v=s.core?_:gi.length();v>n&&(n=v,e={seg:s,push:gi.clone(),point:en.clone()})}}}return e}const De=ce.player,Se=ce.world.bound,Vo=.7,pR=.96,mR=new H,Or=new H,Ar=new H,ER=new H,TR=new H,Ul=new Ai,_l=new Ai,vl=new H,Dl=new H,yl=new H,kl=new H,jo=new H,RR=new H(0,-1,0),Ut=ii.clamp,Pe=(i,t)=>1-Math.exp(-t*i);function zs(i,t){let e=(t-i)%(Math.PI*2);return e>Math.PI&&(e-=Math.PI*2),e<-Math.PI&&(e+=Math.PI*2),e}function As(i,t,e){return i+zs(i,t)*e}class Nl{constructor(t,e,n,s=()=>0){this.colliders=n,this.ground=s,this.name=t,this.rig=hR(e),this.group=this.rig.group,this.segments=dR(this.rig);const r=this.rig,o=(a,c,l)=>new H(a,c,l);this.parts=[{obj:r.hips,off:o(0,-.02,0),r:.24,auth:1,core:!0},{obj:r.chest,off:o(0,0,0),r:.26,auth:1,core:!0},{obj:r.head,off:o(0,.16,0),r:.16,auth:1,core:!0},{obj:r.shinL,off:o(0,-.2,0),r:.12,auth:.55,core:!1},{obj:r.shinR,off:o(0,-.2,0),r:.12,auth:.55,core:!1},{obj:r.footL,off:o(0,0,0),r:.15,auth:.55,core:!1},{obj:r.footR,off:o(0,0,0),r:.15,auth:.55,core:!1},{obj:r.handL,off:o(0,0,0),r:.09,auth:.4,core:!1},{obj:r.handR,off:o(0,0,0),r:.09,auth:.4,core:!1}]}colliders;ground;rig;group;velocity=new H;yaw=Math.PI;grounded=!0;running=!1;speed=0;name;onFootstep=null;flying=!1;flyBlend=0;time=0;phase=0;lastStepIndex=0;prevSpeed=0;accelSmooth=0;prevYawAnim=0;yawVelSmooth=0;slopePitch=0;slopeRoll=0;lookYaw=0;lookPitch=0;camLook=!1;camLookYaw=0;camLookPitch=0;landT=99;landStrength=0;landSmooth=0;prevJoint=new Map;staggerT=99;staggerStrength=0;airTime=0;footDiffL=0;footDiffR=0;footLiftL=0;footLiftR=0;cautionSmooth=1;balanceAmt=0;mantle=null;mantleBlend=0;pendingJumpT=0;crouchAmt=0;jumpBufferT=0;coyoteT=0;mantleGrab=new H;mantleRight=new H(1,0,0);mantleInward=new H(0,0,1);moveBlend=0;airBlend=0;airVyLatch=0;airFallLatch=0;descentRate=0;netGrounded=!0;parts;segments;get position(){return this.group.position}setCameraLook(t,e){this.camLook=!0,this.camLookYaw=t,this.camLookPitch=e}clearCameraLook(){this.camLook=!1}spawn(t,e,n){this.group.position.set(t,this.ground(t,e),e),this.yaw=n,this.prevYawAnim=n,this.velocity.set(0,0,0),this.grounded=!0,this.speed=0,this.prevSpeed=0,this.landT=99,this.staggerT=99,this.landSmooth=0,this.prevJoint.clear(),this.lookYaw=0,this.lookPitch=0,this.moveBlend=0,this.airBlend=0,this.airVyLatch=0,this.airFallLatch=0,this.descentRate=0,this.footDiffL=0,this.footDiffR=0,this.footLiftL=0,this.footLiftR=0,this.cautionSmooth=1,this.balanceAmt=0,this.mantle=null,this.mantleBlend=0,this.pendingJumpT=0,this.jumpBufferT=0,this.coyoteT=0,this.crouchAmt=0,this.group.rotation.set(0,n,0)}supportHeightAt(t,e,n){return this.supportInfoAt(t,e,n).height}supportInfoAt(t,e,n){let s=this.ground(t,e),r=t,o=e,a=Math.min(Se-Math.abs(t),Se-Math.abs(e)),c={minX:-Se,maxX:Se,minZ:-Se,maxZ:Se},l=!1;for(const h of this.colliders)t>=h.minX&&t<=h.maxX&&e>=h.minZ&&e<=h.maxZ&&h.height>s&&h.height<=n+Vo&&(s=h.height,r=(h.minX+h.maxX)/2,o=(h.minZ+h.maxZ)/2,a=Math.min(t-h.minX,h.maxX-t,e-h.minZ,h.maxZ-e),c=h,l=!0);return{height:s,margin:a,cx:r,cz:o,rect:c,onCollider:l}}step(t,e,n,s,r=!1,o=!1){this.running=n;const a=this.group.position;if(this.flying){this.stepFlight(t,e,n,r,o);return}const c=this.grounded,l=Ut(e.length(),0,1);if(this.mantle){const m=this.mantle;m.t+=t;const p=Ut(m.t/m.dur,0,1),R=p*p*(3-2*p);a.lerpVectors(m.from,m.to,R),a.y+=Math.sin(p*Math.PI)*.1,this.velocity.set(0,0,0),this.speed=0,this.grounded=!1,this.yaw=As(this.yaw,m.yaw,Pe(t,12)),this.group.rotation.y=this.yaw,p>=1&&(a.y=m.to.y,this.mantle=null,this.grounded=!0),this.animate(t);return}let h=1;if(this.grounded&&l>.05){const m=e.x/l,p=e.z/l,R=this.supportHeightAt(a.x+m*.55,a.z+p*.55,a.y),U=this.supportHeightAt(a.x,a.z,a.y),g=(R-U)/.55;h=Ut(1-g*.18,.75,1.12)}if(this.grounded){const m=this.supportInfoAt(a.x,a.z,a.y),p=(V,et)=>{let K=1/0;return V>1e-4?K=Math.min(K,(m.rect.maxX-a.x)/V):V<-1e-4&&(K=Math.min(K,(m.rect.minX-a.x)/V)),et>1e-4?K=Math.min(K,(m.rect.maxZ-a.z)/et):et<-1e-4&&(K=Math.min(K,(m.rect.minZ-a.z)/et)),K},R=Math.sin(this.yaw),U=Math.cos(this.yaw),g=Math.cos(this.yaw),y=-Math.sin(this.yaw),_=this.supportHeightAt(a.x,a.z,a.y),v=(V,et)=>{const K=this.supportHeightAt(a.x+V*.32,a.z+et*.32,a.y),Rt=this.supportHeightAt(a.x+V*.55,a.z+et*.55,a.y),_t=ht=>ht>_+.04&&ht<=_+Vo,mt=ht=>ht<_-.04&&ht>.05;return _t(K)||_t(Rt)||mt(K)||mt(Rt)},C=p(R,U),P=p(-R,-U),M=p(-g,-y),O=p(g,y),b=C+P>=.5,L=b&&v(R,U)?1.2:C,w=b&&v(-R,-U)?1.2:P,tt=Math.min(L,w,M,O),z=Ut(.45+tt*.8,.45,1);this.cautionSmooth+=(z-this.cautionSmooth)*Pe(t,6),this.balanceAmt=1-this.cautionSmooth}else this.cautionSmooth+=(1-this.cautionSmooth)*Pe(t,3),this.balanceAmt=1-this.cautionSmooth;const d=(n?De.runSpeed:De.walkSpeed)*h*(this.grounded?this.cautionSmooth:1),u=Pe(t,this.grounded?l>.05?9:11:1.6);if(this.velocity.x+=(e.x*d-this.velocity.x)*u,this.velocity.z+=(e.z*d-this.velocity.z)*u,this.grounded?this.coyoteT=.1:this.coyoteT=Math.max(0,this.coyoteT-t),this.pendingJumpT>0)this.pendingJumpT-=t,this.pendingJumpT<=0&&(this.pendingJumpT=0,this.velocity.y=De.jumpVelocity,this.grounded=!1,this.coyoteT=0);else if(s&&this.grounded)this.pendingJumpT=.08;else if(s&&this.coyoteT>0&&this.velocity.y<=.5)this.velocity.y=De.jumpVelocity,this.grounded=!1,this.coyoteT=0;else if(this.grounded)this.velocity.y=0;else{s?this.jumpBufferT=.15:this.jumpBufferT=Math.max(0,this.jumpBufferT-t);const m=this.velocity.y<0?De.fallGravityMultiplier:r?1:De.lowJumpGravityMultiplier;this.velocity.y+=De.gravity*m*t}const f=a.y;a.x+=this.velocity.x*t,a.z+=this.velocity.z*t,a.y+=this.velocity.y*t;let E=0;a.x>Se&&(E=Math.max(E,this.velocity.x),a.x=Se,this.velocity.x=Math.min(0,this.velocity.x)),a.x<-Se&&(E=Math.max(E,-this.velocity.x),a.x=-Se,this.velocity.x=Math.max(0,this.velocity.x)),a.z>Se&&(E=Math.max(E,this.velocity.z),a.z=Se,this.velocity.z=Math.min(0,this.velocity.z)),a.z<-Se&&(E=Math.max(E,-this.velocity.z),a.z=-Se,this.velocity.z=Math.max(0,this.velocity.z)),E=Math.max(E,this.resolvePartCollisions(a));let T=!1;if(!this.grounded&&r&&(T=this.tryMantle(a,e,l)),!T){let m=this.supportHeightAt(a.x,a.z,f);if(c){const p=Math.sin(this.yaw),R=Math.cos(this.yaw);if(this.velocity.x*p+this.velocity.z*R>.5){const g=this.supportHeightAt(a.x+p*.5,a.z+R*.5,f);g>m+.45&&(m=g)}}if(this.velocity.y<=0&&a.y<=m)if(!c)m-f>.12&&this.startLedgeCatch(a,f,m)?this.velocity.set(0,0,0):(this.velocity.y<-3&&this.triggerLand(Ut(-this.velocity.y/13,.25,1)),a.y=m,this.jumpBufferT>0&&(this.pendingJumpT=.08,this.jumpBufferT=0),this.velocity.y=0,this.grounded=!0,this.descentRate=0);else if(a.y<m){const p=Math.hypot(this.velocity.x,this.velocity.z),R=Ut(1.4+p*.5,1.4,4.2);a.y=Math.min(m,a.y+R*t),this.velocity.y=0,this.grounded=!0,this.descentRate=0}else a.y=m,this.velocity.y=0,this.grounded=!0,this.descentRate=0;else if(c&&this.velocity.y<=0&&f-m<=.6&&m<f){const p=24*De.fallGravityMultiplier;this.descentRate=Math.min(this.descentRate+p*t,7),a.y-=this.descentRate*t,a.y<=m&&(a.y=m,this.velocity.y=0,this.descentRate=0),this.grounded=!0}else this.grounded=!1,this.descentRate=0}if(E>4.5&&this.staggerT>.3&&(this.staggerT=0,this.staggerStrength=Ut(E/11,.3,1)),this.speed=Math.hypot(this.velocity.x,this.velocity.z),l>.08&&this.speed>.5){const m=Math.atan2(this.velocity.x,this.velocity.z);this.yaw=As(this.yaw,m,Math.min(1,De.turnRate*t))}else l>.08&&(this.yaw=As(this.yaw,Math.atan2(e.x,e.z),Math.min(1,De.turnRate*t)));this.group.rotation.y=this.yaw,this.animate(t)}stepFlight(t,e,n,s,r){const o=this.group.position,a=n?De.flySprint:De.flySpeed,c=Pe(t,3.2);this.velocity.x+=(e.x*a-this.velocity.x)*c,this.velocity.z+=(e.z*a-this.velocity.z)*c;const l=(s?De.flyClimb:0)-(r?De.flyClimb:0);this.velocity.y+=(l-this.velocity.y)*Pe(t,4),o.x+=this.velocity.x*t,o.z+=this.velocity.z*t,o.y+=this.velocity.y*t;let h=0;o.x>Se&&(h=Math.max(h,this.velocity.x),o.x=Se,this.velocity.x=Math.min(0,this.velocity.x)),o.x<-Se&&(h=Math.max(h,-this.velocity.x),o.x=-Se,this.velocity.x=Math.max(0,this.velocity.x)),o.z>Se&&(h=Math.max(h,this.velocity.z),o.z=Se,this.velocity.z=Math.min(0,this.velocity.z)),o.z<-Se&&(h=Math.max(h,-this.velocity.z),o.z=-Se,this.velocity.z=Math.max(0,this.velocity.z)),h=Math.max(h,this.resolvePartCollisions(o)),h>4.5&&this.staggerT>.3&&(this.staggerT=0);const d=this.supportHeightAt(o.x,o.z,o.y);if(o.y<=d?(o.y=d,this.velocity.y<0&&(this.velocity.y=0),this.grounded=!0,this.descentRate=0):this.grounded=!1,this.speed=Math.hypot(this.velocity.x,this.velocity.z),this.speed>.6&&e.lengthSq()>.01){const u=Math.atan2(this.velocity.x,this.velocity.z);this.yaw=As(this.yaw,u,Math.min(1,De.turnRate*.5*t))}this.group.rotation.y=this.yaw,this.animate(t)}resolvePartCollisions(t){this.group.updateMatrixWorld(!0);let e=0,n=0,s=0;for(const r of this.parts){const o=r.obj.localToWorld(mR.copy(r.off));o.x+=n,o.z+=s;for(const a of this.colliders){if(!r.core&&a.height-o.y<Vo)continue;const c=a.base??0;if(c>.05&&o.y<=c)continue;if(o.x>=a.minX&&o.x<=a.maxX&&o.z>=a.minZ&&o.z<=a.maxZ){if(!r.core||o.y>=a.height)continue;const y=o.x-(a.minX-r.r),_=a.maxX+r.r-o.x,v=o.z-(a.minZ-r.r),C=a.maxZ+r.r-o.z,P=Math.min(y,_,v,C);P===y?(t.x-=y,n-=y,this.velocity.x>0&&(e=Math.max(e,this.velocity.x),this.velocity.x=0)):P===_?(t.x+=_,n+=_,this.velocity.x<0&&(e=Math.max(e,-this.velocity.x),this.velocity.x=0)):P===v?(t.z-=v,s-=v,this.velocity.z>0&&(e=Math.max(e,this.velocity.z),this.velocity.z=0)):(t.z+=C,s+=C,this.velocity.z<0&&(e=Math.max(e,-this.velocity.z),this.velocity.z=0));continue}const h=Ut(o.x,a.minX,a.maxX),d=Ut(o.y,c,a.height),u=Ut(o.z,a.minZ,a.maxZ),f=o.x-h,E=o.y-d,T=o.z-u,m=f*f+E*E+T*T;if(m>=r.r*r.r||m<1e-8)continue;const p=Math.sqrt(m),R=(r.r-p)/p,U=f*R*r.auth,g=T*R*r.auth;if(!(Math.abs(U)<1e-6&&Math.abs(g)<1e-6)&&(t.x+=U,t.z+=g,n+=U,s+=g,o.x+=U,o.z+=g,r.core)){const y=Math.hypot(f,T);if(y>1e-6){const _=f/y,v=T/y,C=this.velocity.x*_+this.velocity.z*v;C<0&&(e=Math.max(e,-C),this.velocity.x-=C*_,this.velocity.z-=C*v)}}}}return e}tryMantle(t,e,n){if(this.velocity.y>2.5||this.velocity.y<-4.5)return!1;const s=n>.1?e.x/n:Math.sin(this.yaw),r=n>.1?e.z/n:Math.cos(this.yaw);let o=null;for(const c of this.colliders){const l=c.height;if(l<1.2)continue;let h,d,u,f,E=0;if(t.x>=c.minX&&t.x<=c.maxX&&t.z>=c.minZ&&t.z<=c.maxZ){if(t.y>=l-.05)continue;const g=t.x-c.minX,y=c.maxX-t.x,_=t.z-c.minZ,v=c.maxZ-t.z,C=Math.min(g,y,_,v);if(C>.35)continue;C===g?(h=c.minX,d=t.z,u=-1,f=0):C===y?(h=c.maxX,d=t.z,u=1,f=0):C===_?(h=t.x,d=c.minZ,u=0,f=-1):(h=t.x,d=c.maxZ,u=0,f=1)}else{h=Ut(t.x,c.minX,c.maxX),d=Ut(t.z,c.minZ,c.maxZ);const g=t.x-h,y=t.z-d;if(E=Math.hypot(g,y),E<.05||E>.62)continue;u=g/E,f=y/E}if(-(s*u+r*f)<.45)continue;const m=l-t.y;if(m<.05||m>2.3)continue;let p=h-u*.55,R=d-f*.55;c.minX+.45<=c.maxX-.45&&(p=Ut(p,c.minX+.45,c.maxX-.45)),c.minZ+.45<=c.maxZ-.45&&(R=Ut(R,c.minZ+.45,c.maxZ-.45));const U=E+m*.1;(!o||U<o.score)&&(o={top:l,x:p,z:R,inX:-u,inZ:-f,grabX:h,grabZ:d,score:U})}if(!o)return!1;const a=Math.atan2(o.inX,o.inZ);return this.mantle={t:0,dur:.48,from:t.clone(),to:new H(o.x,o.top,o.z),yaw:a,grab:new H(o.grabX,o.top,o.grabZ),right:new H(Math.cos(a),0,-Math.sin(a))},this.mantleGrab.copy(this.mantle.grab),this.mantleRight.copy(this.mantle.right),this.mantleInward.set(o.inX,0,o.inZ),this.velocity.set(0,0,0),!0}triggerLand(t){this.landT=0,this.landStrength=t}startLedgeCatch(t,e,n){const s=this.supportInfoAt(t.x,t.z,e),r=s.rect;if(!s.onCollider||n<=.05)return!1;const o=t.x-r.minX,a=r.maxX-t.x,c=t.z-r.minZ,l=r.maxZ-t.z,h=Math.min(o,a,c,l);if(h>.45)return!1;let d=0,u=0,f=t.x,E=t.z;h===o?(d=1,f=r.minX,E=Ut(t.z,r.minZ,r.maxZ)):h===a?(d=-1,f=r.maxX,E=Ut(t.z,r.minZ,r.maxZ)):h===c?(u=1,E=r.minZ,f=Ut(t.x,r.minX,r.maxX)):(u=-1,E=r.maxZ,f=Ut(t.x,r.minX,r.maxX));const T=n-Math.min(e,t.y),m=Math.min(.32,(r.maxX-r.minX)*.3),p=Math.min(.32,(r.maxZ-r.minZ)*.3),R=Ut(t.x+d*.3,r.minX+m,r.maxX-m),U=Ut(t.z+u*.3,r.minZ+p,r.maxZ-p),g=Math.atan2(d,u);return this.mantle={t:0,dur:Ut(.28+T*.34,.3,.52),from:t.clone(),to:new H(R,n,U),yaw:g,grab:new H(f,n,E),right:new H(Math.cos(g),0,-Math.sin(g))},this.mantleGrab.copy(this.mantle.grab),this.mantleRight.copy(this.mantle.right),this.mantleInward.set(d,0,u),this.pendingJumpT=0,!0}setNetworkPose(t){this.netTarget={...t}}netTarget=null;updateRemote(t){const e=this.netTarget;if(!e)return;const n=this.group.position;(Math.hypot(e.x-n.x,e.z-n.z)>25||Math.abs(e.y-n.y)>12)&&n.set(e.x,e.y,e.z);const s=n.y,r=Pe(t,ce.network.interpolation);n.x+=(e.x-n.x)*r,n.y+=(e.y-n.y)*r,n.z+=(e.z-n.z)*r,this.yaw=As(this.yaw,e.yaw,r),this.group.rotation.y=this.yaw,e.camYaw!==void 0&&this.setCameraLook(e.camYaw,e.camPitch??0),this.speed=e.speed,this.running=e.run;const o=t>0?(e.y-s)/t:0;e.grounded&&!this.netGrounded&&o<-2.5&&this.triggerLand(Ut(-o/13,.25,1)),this.netGrounded=e.grounded,this.animate(t,e.grounded)}pose(){const t={x:this.position.x,y:this.position.y,z:this.position.z,yaw:this.yaw,speed:this.speed,grounded:this.grounded,run:this.running};return this.camLook&&(t.camYaw=this.camLookYaw,t.camPitch=this.camLookPitch),t}animate(t,e){const n=e??this.grounded,s=this.rig,r=this.group.position;this.time+=t;const o=this.time,a=Ut((this.speed-De.walkSpeed*.95)/(De.runSpeed*.94-De.walkSpeed*.95),0,1),c=Math.PI*2,l=wt=>(wt%1+1)%1,h=(wt,Ht,ne)=>wt+(Ht-wt)*ne,d=t>0?Ut((this.speed-this.prevSpeed)/t,-24,24):0;this.prevSpeed=this.speed,this.accelSmooth+=(d-this.accelSmooth)*Pe(t,7);const u=t>0?zs(this.prevYawAnim,this.yaw)/t:0;if(this.prevYawAnim=this.yaw,this.yawVelSmooth+=(Ut(u,-8,8)-this.yawVelSmooth)*Pe(t,9),t>0){const wt=Math.sin(this.yaw),Ht=Math.cos(this.yaw),ne=Math.cos(this.yaw),he=-Math.sin(this.yaw),x=.38,F=this.supportHeightAt(r.x+wt*x,r.z+Ht*x,r.y),W=this.supportHeightAt(r.x-wt*x,r.z-Ht*x,r.y),X=this.supportHeightAt(r.x+ne*x,r.z+he*x,r.y),I=this.supportHeightAt(r.x-ne*x,r.z-he*x,r.y),lt=.6,Mt=Math.abs(F-W)<=lt?Math.atan2(F-W,x*2):0,yt=Math.abs(X-I)<=lt?Math.atan2(X-I,x*2):0;this.slopePitch+=(Mt-this.slopePitch)*Pe(t,8),this.slopeRoll+=(yt-this.slopeRoll)*Pe(t,8)}this.landT+=t,this.staggerT+=t,this.mantleBlend+=((this.mantle?1:0)-this.mantleBlend)*Pe(t,10);const f=this.pendingJumpT>0?Math.sin(Ut(1-this.pendingJumpT/.08,0,1)*Math.PI*.5):0;this.crouchAmt+=(f-this.crouchAmt)*Pe(t,18);const E=this.crouchAmt,T=this.landT<1.2?this.landStrength*Math.exp(-this.landT*5.5):0;this.landSmooth+=(T-this.landSmooth)*Pe(t,12);const m=this.landSmooth,p=this.staggerT<2?this.staggerStrength*Math.exp(-this.staggerT*3):0;n?this.airTime=0:this.airTime+=t;const R=n&&this.speed>.25?Ut(this.speed/2.2,0,1):0;this.moveBlend+=(R-this.moveBlend)*Pe(t,R>this.moveBlend?10:3.2),this.airBlend+=((n?0:1)-this.airBlend)*Pe(t,n?7:12);const U=this.moveBlend;this.flyBlend+=((this.flying?1:0)-this.flyBlend)*Pe(t,6);const g=(wt,Ht)=>{for(let ne=1;ne<Ht.length;ne++)if(wt<=Ht[ne][0]){const[he,x]=Ht[ne-1],[F,W]=Ht[ne],X=Ut((wt-he)/(F-he),0,1);return x+(W-x)*(X*X*(3-2*X))}return Ht[Ht.length-1][1]},y=.62,v=y+(.26-y)*a,C=1.18,M=C+(2.7-C)*a,O=Ut(this.speed/De.walkSpeed,0,1),b=M*(.62+.38*O),L=1+Ut((this.slopePitch-.3)*4.5,0,2)+(1-this.cautionSmooth)*.25,w=this.speed/b*L;n&&this.speed>.05?this.phase+=t*w*c:n||(this.phase+=t*2.2);const J=l(this.phase/c),G=l(J+.5),tt=Math.floor(this.phase/Math.PI);tt!==this.lastStepIndex&&(this.lastStepIndex=tt,n&&this.speed>.35&&this.onFootstep?.(this.speed));const z=this.speed*v/Math.max(w,.05),V=Ut(this.slopePitch*2.2,0,1),et=Math.sin(o*1.7),K=[[0,-.2],[.07,0],[.36,.02],[.46,.18],[.56,.34],[.62,.46],[.7,.18],[.8,-.06],[.9,-.16],[1,-.2]],Rt=[[0,.02],[.06,0],[.14,.1],[.2,.34],[.26,.62],[.36,.86],[.5,.72],[.66,.32],[.8,.02],[.9,-.06],[1,.02]],_t=wt=>h(g(wt,K),g(wt,Rt),a),mt=wt=>{const Ht=Math.cos(wt),ne=Math.sin(wt);return .0375*Ht+(ne>=0?.185*ne:.085*-ne)},ht=.46,Q=.405,D=.861,B=.5+(.4-.5)*a,Z=z*B,$=Z-z,it=mt(_t(0)),gt=mt(_t(v)),N=.045+.2*a,Tt=wt=>{const Ht=_t(wt);if(wt<v){const I=wt/v;return{z:Z-z*I,y:mt(Ht),pitch:Ht}}const ne=(wt-v)/(1-v),he=ne*ne*(3-2*ne),x=$+(Z-$)*he,F=Math.sin(Math.PI*Math.pow(ne,1-.15*a)),W=gt+(it-gt)*he,X=Math.max(W+N*F,mt(Ht)+.004);return{z:x,y:X,pitch:Ht}},pt=Tt(J),rt=Tt(G),st=(wt,Ht,ne)=>{const he=ne-Ht,x=Ut(Math.hypot(wt,he),Math.abs(ht-Q)+.03,ht+Q-.004),F=Ut((x*x-ht*ht-Q*Q)/(2*ht*Q),-1,1),W=Math.acos(F),X=Math.atan2(wt,he),I=Math.atan2(Q*Math.sin(W),ht+Q*Math.cos(W));return[-(X+I),W]},Ot=Ut(this.velocity.y/6,-1,1);n||(this.airVyLatch=Ot,this.airFallLatch=Ut(-Ot,0,1));const ft=this.airVyLatch,Vt=(.045+.17*a)*U+Ut(this.accelSmooth*.011,-.06,.22)+Ut(this.slopePitch,0,.5)*.12*U;s.spine.rotation.x=Vt+m*.38-p*.3+et*.012-ft*.07*this.airBlend,s.spine.rotation.z=Ut(-this.yawVelSmooth*this.speed*.011,-.34,.34)+Math.sin(o*21)*.07*p,s.spine.rotation.y=Ut(Math.sin(this.phase)*.08*(.45+.55*a)*U-this.yawVelSmooth*.03,-.4,.4),s.hips.rotation.x=0,s.hips.rotation.z=n?Math.sin(o*.45)*.022*(1-U):0,s.hips.rotation.y=-Math.sin(this.phase)*.06*(.45+.55*a)*U;const se=pR-.008-m*.17-E*.13+et*.008*(1-U),re=.038,k=.075,S=.06+(.1-.06)*a,j=re+(k-re)*a,q=n?-U*j*.5*(1+Math.cos(c*2*(J-S))):0,at=se+q;let nt=1/0;if(n)for(const wt of[pt,rt]){const Ht=Math.sqrt(Math.max(D*D-wt.z*wt.z,4e-4));nt=Math.min(nt,wt.y+.06+Ht)}const At=at-Math.max(0,at-nt)*U;s.hips.position.y=At,s.hips.position.x=n?Math.sin(c*J)*(.02-.006*a)*U+Math.sin(o*.45)*.02*(1-U):0;const dt=(wt,Ht)=>wt+(Ht-wt)*U,Ct=At-.06,[bt,ut]=st(pt.z,pt.y,Ct),[xt,Gt]=st(rt.z,rt.y,Ct),Ft=dt(.05,bt),Y=dt(-.05,xt),St=dt(.07,ut),A=dt(.07,Gt),ot=Math.sin(c*J)*(.3+.42*a)*(1-V*.2),Pt=dt(et*.035,-ot),zt=dt(-et*.035,ot),Et=dt(-.08,-.07-a*.06),ct=dt(.08,.07+a*.06),Lt=-(.26+.85*a),Zt=dt(-.14,Lt),fe=dt(-.14,Lt),le=this.airBlend,_e=(wt,Ht)=>wt+(Ht-wt)*le;let be=_e(Ft,-.42-ft*.22),Cn=_e(Y,.26-ft*.16),$e=_e(St,.5+this.airFallLatch*.45)+m*.55,Pn=_e(A,.32+this.airFallLatch*.4)+m*.55;{const wt=(1-le)*(.25+.75*U),Ht=(Nt,vt)=>{const Jt=vt>Nt?14:10,Kt=Nt+(vt-Nt)*Pe(t,Jt),te=t*2.8;return Nt+Ut(Kt-Nt,-te,te)},ne=Math.sin(this.yaw),he=Math.cos(this.yaw),x=Math.cos(this.yaw),F=-Math.sin(this.yaw),W=(Nt,vt,Jt,Kt)=>{const te=-(Math.sin(vt)*.46+Math.sin(vt+Jt)*.46),Yt=r.x+ne*te+x*Nt,$t=r.z+he*te+F*Nt,Qt=this.supportHeightAt(Yt,$t,r.y),oe=Yt+ne*Kt,qt=$t+he*Kt;let ge=this.supportHeightAt(oe,qt,Qt);return ge===0&&Qt>0&&this.colliders.some(Ee=>oe>=Ee.minX&&oe<=Ee.maxX&&qt>=Ee.minZ&&qt<=Ee.maxZ&&Ee.height>Qt)&&(ge=Qt),Ut(Math.max(Qt,ge)-r.y,-.5,.4)},X=.45,I=Nt=>Nt<v?0:Math.sin(Math.PI*(Nt-v)/(1-v)),lt=Ut(I(J)*1.4,0,1),Mt=Ut(I(G)*1.4,0,1);this.footDiffL=Ht(this.footDiffL,W(-.12,be,$e,X*lt)),this.footDiffR=Ht(this.footDiffR,W(.12,Cn,Pn,X*Mt));const yt=1-Ut((this.slopePitch-.42)*1.4,0,.55),kt=Nt=>Ut(-Nt*(Nt>0?3.2:1.1)*wt*yt,-1.1,.45),jt=Nt=>Ut(Nt*(Nt>0?4.8:2)*wt*yt,-.5,1.6);be+=kt(this.footDiffL),$e+=jt(this.footDiffL),Cn+=kt(this.footDiffR),Pn+=jt(this.footDiffR)}{const ne=Math.sin(this.yaw),he=Math.cos(this.yaw),x=Math.cos(this.yaw),F=-Math.sin(this.yaw),W=s.hips.position.y-.06,X=(vt,Jt,Kt)=>{const te=Jt+Kt,Yt=-.46*Math.sin(Jt)-.405*Math.sin(te)+.05*Math.cos(te),$t=W-.46*Math.cos(Jt)-.405*Math.cos(te)-.05*Math.sin(te),Qt=s.hips.position.x+vt;return{x:r.x+ne*Yt+x*Qt,z:r.z+he*Yt+F*Qt,y:r.y+$t}},I=(vt,Jt,Kt,te)=>{if(!n)return 0;const Yt=X(vt,Jt,Kt),$t=.35*te,Qt=this.supportHeightAt(Yt.x,Yt.z,r.y),oe=$t>.02?this.supportHeightAt(Yt.x+ne*$t,Yt.z+he*$t,r.y):Qt,qt=Math.max(Qt,oe),ge=qt>r.y+.05?.14*te:0,Ee=oe<Qt-.03||this.descentRate>0?0:qt+.04+ge-Yt.y;return Ee>.03?Ut(Ee,0,.4):0},lt=vt=>vt<v?0:Math.sin(Math.PI*(vt-v)/(1-v)),Mt=lt(J)*U,yt=lt(G)*U,kt=I(-.115,be,$e,Mt),jt=I(.115,Cn,Pn,yt);this.footLiftL+=(kt-this.footLiftL)*Pe(t,kt>this.footLiftL?30:16),this.footLiftR+=(jt-this.footLiftR)*Pe(t,jt>this.footLiftR?30:16);const Nt=(vt,Jt,Kt)=>{if(Kt<=.002)return[vt,Jt];const te=-.46*Math.sin(vt)-.405*Math.sin(vt+Jt),Yt=.46*Math.cos(vt)+.405*Math.cos(vt+Jt)-Kt,$t=Ut(Math.hypot(te,Yt),Math.abs(.46-.405)+.03,.46+.405-.005),Qt=Ut(($t*$t-.46*.46-.405*.405)/(2*.46*.405),-1,1),oe=Math.acos(Qt),ge=Math.atan2(te,Yt)+Math.atan2(.405*Math.sin(oe),.46+.405*Math.cos(oe));return[-Ut(ge,-.35,1.5),Ut(oe,.03,2.35)]};[be,$e]=Nt(be,$e,this.footLiftL),[Cn,Pn]=Nt(Cn,Pn,this.footLiftR)}if(s.legL.rotation.x=be,s.legR.rotation.x=Cn,s.legL.rotation.z=0,s.legR.rotation.z=0,s.shinL.rotation.x=Math.max(.03,$e),s.shinR.rotation.x=Math.max(.03,Pn),s.armL.rotation.x=_e(Pt,-.55)+m*.52-p*.42,s.armR.rotation.x=_e(zt,-.32)+m*.52-p*.42,s.armL.rotation.z=_e(Et,-.42)-p*.45,s.armR.rotation.z=_e(ct,.42)+p*.45,s.foreL.rotation.x=_e(Zt,-.55)-m*.2,s.foreR.rotation.x=_e(fe,-.55)-m*.2,s.armL.rotation.y=0,s.armR.rotation.y=0,E>.01){const wt=(Ht,ne)=>Ht+(ne-Ht)*E;s.legL.rotation.x=wt(s.legL.rotation.x,-.38),s.legR.rotation.x=wt(s.legR.rotation.x,-.38),s.shinL.rotation.x=wt(s.shinL.rotation.x,.95),s.shinR.rotation.x=wt(s.shinR.rotation.x,.95),s.armL.rotation.x=wt(s.armL.rotation.x,.55),s.armR.rotation.x=wt(s.armR.rotation.x,.55),s.spine.rotation.x+=E*.28}if(this.mantleBlend>.01){const wt=this.mantle?Ut(this.mantle.t/this.mantle.dur,0,1):1,Ht=this.mantleBlend,ne=(x,F)=>x+(F-x)*Ht,he=(x,F,W)=>{x.getWorldPosition(Or);const X=Ar.copy(W).sub(Or).length();Ar.normalize();const I=(Or.x-this.mantleGrab.x)*this.mantleInward.x+(Or.z-this.mantleGrab.z)*this.mantleInward.z,lt=Ht*Ut(1-Math.max(0,I)/.25,0,1);s.spine.getWorldQuaternion(Ul).invert(),Ar.applyQuaternion(Ul),_l.setFromUnitVectors(RR,Ar),x.quaternion.slerp(_l,lt);const Mt=-(.15+Ut((.62-X)/.5,0,1)*1.15);F.rotation.x+=(Mt-F.rotation.x)*lt};he(s.armL,s.foreL,ER.copy(this.mantleGrab).addScaledVector(this.mantleRight,-.18)),he(s.armR,s.foreR,TR.copy(this.mantleGrab).addScaledVector(this.mantleRight,.18)),s.legL.rotation.x=ne(s.legL.rotation.x,-1.15+wt*.25),s.shinL.rotation.x=ne(s.shinL.rotation.x,1.9-wt*.9),s.legR.rotation.x=ne(s.legR.rotation.x,.35+wt*.1),s.shinR.rotation.x=ne(s.shinR.rotation.x,.85),s.spine.rotation.x+=Ht*.22*(1-wt*.6)}if(this.flyBlend>.01){const wt=this.flyBlend,Ht=(F,W)=>F+(W-F)*wt,ne=Ut(this.speed/De.flySpeed,0,1.25),he=Ut((ne-.05)/.75,0,1),x=Math.sin(o*2.6);s.hips.rotation.x=Ht(s.hips.rotation.x,.18+he*1.2+Ut(Ot,-1,1)*.1),s.armL.rotation.x=Ht(s.armL.rotation.x,.42+he*.55+x*.04),s.armR.rotation.x=Ht(s.armR.rotation.x,.42+he*.55-x*.04),s.armL.rotation.z=Ht(s.armL.rotation.z,-.75-he*.35),s.armR.rotation.z=Ht(s.armR.rotation.z,.75+he*.35),s.foreL.rotation.x=Ht(s.foreL.rotation.x,-.18),s.foreR.rotation.x=Ht(s.foreR.rotation.x,-.18),s.legL.rotation.x=Ht(s.legL.rotation.x,.06+x*.05*he),s.legR.rotation.x=Ht(s.legR.rotation.x,.1-x*.05*he),s.legL.rotation.z=.05*wt,s.legR.rotation.z=-.05*wt,s.shinL.rotation.x=Ht(s.shinL.rotation.x,.06),s.shinR.rotation.x=Ht(s.shinR.rotation.x,.06),s.spine.rotation.x=Ht(s.spine.rotation.x,.06+he*.1)}const Qe=ce.look;let li,Mn;if(this.camLook){const wt=zs(this.yaw,this.camLookYaw);li=Ut(wt,-1.5,Qe.maxYaw),Mn=Ut(this.camLookPitch,-.45,Qe.maxPitchDown)}else if(this.speed>.5){const wt=Math.atan2(this.velocity.x,this.velocity.z),Ht=this.velocity.lengthSq()>.1?zs(this.yaw,wt):0;li=Ut(Ht*.55,-.6,.6),Mn=.04+a*.08}else li=Math.sin(o*.31)*.42+Math.sin(o*.83)*.16,Mn=Math.sin(o*.47)*.07;Mn+=m*.22-p*.28+this.mantleBlend*.12;const er=Math.sin(o*23)*.1*p,wi=Ut(li+er,-1.5,Qe.maxYaw),nr=Ut(Mn,-.45,Qe.maxPitchDown);this.lookYaw+=zs(this.lookYaw,wi)*Pe(t,Qe.yawRate),this.lookPitch+=(nr-this.lookPitch)*Pe(t,Qe.pitchRate),this.lookYaw=Ut(this.lookYaw,-1.5,Qe.maxYaw),this.lookPitch=Ut(this.lookPitch,-.45,Qe.maxPitchDown);const ir=s.spine.rotation.y;let gs=0,Ss=this.lookYaw;if(this.camLook&&(gs=Ut(this.lookYaw*Qe.torsoShare,-.3,Qe.torsoMax),Ss=this.lookYaw-gs-ir),s.spine.rotation.y+=gs,s.neck.rotation.y=Ss*Qe.neckShare,s.head.rotation.y=Ss*(1-Qe.neckShare),s.neck.rotation.x=this.lookPitch*Qe.neckPitchShare-s.spine.rotation.x*.2,s.head.rotation.x=this.lookPitch*(1-Qe.neckPitchShare)-s.spine.rotation.x*.45,this.flyBlend>.01){const wt=this.flyBlend*Ut(s.hips.rotation.x,0,1.4);s.neck.rotation.x-=wt*.3,s.head.rotation.x-=wt*.42}this.resolveSegmentClipping(),this.applyJointRateLimits(t);{const wt=Math.sin(this.yaw),Ht=Math.cos(this.yaw),ne=Math.cos(this.yaw),he=-Math.sin(this.yaw),x=_t(J)*U,F=_t(G)*U,W=1-V*.15,X=(Te,Fe,qe)=>{const Ae=Fe+qe,ze=-.46*Math.sin(Fe)-.405*Math.sin(Ae),Ps=r.y+s.hips.position.y-.06-.46*Math.cos(Fe)-.405*Math.cos(Ae),xn=s.hips.position.x+Te,Ms=r.x+wt*ze+ne*xn,xs=r.z+Ht*ze+he*xn,Us=this.supportHeightAt(Ms,xs,r.y),Nd=Ps-.0375-Us,no=Ut((Nd-.02)/.06,0,1),Od=1-no*no*(3-2*no),sr=.45,Ad=Math.max(Math.abs(this.supportHeightAt(Ms+sr,xs,r.y)-Us),Math.abs(this.supportHeightAt(Ms-sr,xs,r.y)-Us),Math.abs(this.supportHeightAt(Ms,xs+sr,r.y)-Us),Math.abs(this.supportHeightAt(Ms,xs-sr,r.y)-Us)),Cd=Math.max(Ut(this.slopePitch*8,0,1),Ad>.04?1:0);return Od*Cd},I=s.legL.rotation.x,lt=s.shinL.rotation.x,Mt=s.legR.rotation.x,yt=s.shinR.rotation.x,kt=-(I+lt),jt=-(Mt+yt),Nt=Ut(x*W-(I+lt),-1,1),vt=Ut(F*W-(Mt+yt),-1,1),Jt=.18+.24*this.airFallLatch,Kt=Ut(Jt-(I+lt),-.5,.95),te=Ut(Jt-(Mt+yt),-.5,.95),Yt=Nt+(Kt-Nt)*this.airBlend,$t=vt+(te-vt)*this.airBlend,Qt=X(-.115,I,lt),oe=X(.115,Mt,yt),qt=Yt+(Ut(kt,-1.25,1.25)-Yt)*Qt,ge=$t+(Ut(jt,-1.25,1.25)-$t)*oe,rn=24*t,Ee=s.ankleL.rotation.x,Gn=s.ankleR.rotation.x;s.ankleL.rotation.x=Ut(Ee+Ut(Ut(qt,-1.25,1.25)-Ee,-rn,rn),-1.25,1.25),s.ankleR.rotation.x=Ut(Gn+Ut(Ut(ge,-1.25,1.25)-Gn,-rn,rn),-1.25,1.25)}}applyJointRateLimits(t){if(t<=0)return;const e=this.rig,n=[[e.spine,6],[e.neck,10],[e.head,10],[e.legL,20],[e.legR,20],[e.shinL,20],[e.shinR,20],[e.armL,20],[e.armR,20],[e.foreL,20],[e.foreR,20]];for(const[s,r]of n)for(const o of["x","y","z"]){const a=s.uuid+o,c=s.rotation[o],l=this.prevJoint.get(a);if(l===void 0){this.prevJoint.set(a,c);continue}const h=r*t,d=l+Ut(c-l,-h,h);s.rotation[o]=d,this.prevJoint.set(a,d)}}resolveSegmentClipping(){const t=(n,s)=>(n.a.getWorldPosition(vl),n.b.getWorldPosition(Dl),s.copy(vl).lerp(Dl,.5)),e=new Map;for(let n=0;n<6;n++){const s=fR(this.segments,this.colliders);if(!s)return;if(s.seg.core){this.group.position.x+=s.push.x,this.group.position.z+=s.push.z;continue}for(const r of s.seg.joints){const o=r.obj.uuid+r.axis,a=e.get(o)??0,c=.5-Math.abs(a);if(c<=0)continue;t(s.seg,yl),r.obj.rotation[r.axis]+=.06,t(s.seg,kl),r.obj.rotation[r.axis]-=.06,jo.copy(kl).sub(yl).multiplyScalar(1/.06);const l=jo.lengthSq();if(l<1e-6)continue;const h=Ut(Ut(s.push.dot(jo)/l*1.1,-.12,.12),-c,c);r.obj.rotation[r.axis]+=h,e.set(o,a+h)}}}dispose(t){t.remove(this.group),this.group.traverse(e=>{e instanceof me&&(e.geometry.dispose(),e.material.dispose())})}}class gR{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(t){this.flush(),this._parts.push(t)}append(t){this._pieces.push(t)}flush(){if(this._pieces.length>0){const t=new Uint8Array(this._pieces);this._parts.push(t),this._pieces=[]}}toArrayBuffer(){const t=[];for(const e of this._parts)t.push(e);return SR(t).buffer}}function SR(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);e.set(r,n),n+=s.byteLength}return e}function Vh(i){return new PR(i).unpack()}function jh(i){const t=new MR,e=t.pack(i);return e instanceof Promise?e.then(()=>t.getBuffer()):t.getBuffer()}class PR{constructor(t){this.index=0,this.dataBuffer=t,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const t=this.unpack_uint8();if(t<128)return t;if((t^224)<32)return(t^224)-32;let e;if((e=t^160)<=15)return this.unpack_raw(e);if((e=t^176)<=15)return this.unpack_string(e);if((e=t^144)<=15)return this.unpack_array(e);if((e=t^128)<=15)return this.unpack_map(e);switch(t){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return e=this.unpack_uint16(),this.unpack_string(e);case 217:return e=this.unpack_uint32(),this.unpack_string(e);case 218:return e=this.unpack_uint16(),this.unpack_raw(e);case 219:return e=this.unpack_uint32(),this.unpack_raw(e);case 220:return e=this.unpack_uint16(),this.unpack_array(e);case 221:return e=this.unpack_uint32(),this.unpack_array(e);case 222:return e=this.unpack_uint16(),this.unpack_map(e);case 223:return e=this.unpack_uint32(),this.unpack_map(e)}}unpack_uint8(){const t=this.dataView[this.index]&255;return this.index++,t}unpack_uint16(){const t=this.read(2),e=(t[0]&255)*256+(t[1]&255);return this.index+=2,e}unpack_uint32(){const t=this.read(4),e=((t[0]*256+t[1])*256+t[2])*256+t[3];return this.index+=4,e}unpack_uint64(){const t=this.read(8),e=((((((t[0]*256+t[1])*256+t[2])*256+t[3])*256+t[4])*256+t[5])*256+t[6])*256+t[7];return this.index+=8,e}unpack_int8(){const t=this.unpack_uint8();return t<128?t:t-256}unpack_int16(){const t=this.unpack_uint16();return t<32768?t:t-65536}unpack_int32(){const t=this.unpack_uint32();return t<2**31?t:t-2**32}unpack_int64(){const t=this.unpack_uint64();return t<2**63?t:t-2**64}unpack_raw(t){if(this.length<this.index+t)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${t} ${this.length}`);const e=this.dataBuffer.slice(this.index,this.index+t);return this.index+=t,e}unpack_string(t){const e=this.read(t);let n=0,s="",r,o;for(;n<t;)r=e[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|e[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(e[n+1]&63)<<6|e[n+2]&63,n+=3):(o=(r&7)<<18|(e[n+1]&63)<<12|(e[n+2]&63)<<6|e[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=t,s}unpack_array(t){const e=new Array(t);for(let n=0;n<t;n++)e[n]=this.unpack();return e}unpack_map(t){const e={};for(let n=0;n<t;n++){const s=this.unpack();e[s]=this.unpack()}return e}unpack_float(){const t=this.unpack_uint32(),e=t>>31,n=(t>>23&255)-127,s=t&8388607|8388608;return(e===0?1:-1)*s*2**(n-23)}unpack_double(){const t=this.unpack_uint32(),e=this.unpack_uint32(),n=t>>31,s=(t>>20&2047)-1023,o=(t&1048575|1048576)*2**(s-20)+e*2**(s-52);return(n===0?1:-1)*o}read(t){const e=this.index;if(e+t<=this.length)return this.dataView.subarray(e,e+t);throw new Error("BinaryPackFailure: read index out of range")}}class MR{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(t){if(typeof t=="string")this.pack_string(t);else if(typeof t=="number")Math.floor(t)===t?this.pack_integer(t):this.pack_double(t);else if(typeof t=="boolean")t===!0?this._bufferBuilder.append(195):t===!1&&this._bufferBuilder.append(194);else if(t===void 0)this._bufferBuilder.append(192);else if(typeof t=="object")if(t===null)this._bufferBuilder.append(192);else{const e=t.constructor;if(t instanceof Array){const n=this.pack_array(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(t instanceof ArrayBuffer)this.pack_bin(new Uint8Array(t));else if("BYTES_PER_ELEMENT"in t){const n=t;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(t instanceof Date)this.pack_string(t.toString());else{if(t instanceof Blob)return t.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(e==Object||e.toString().startsWith("class")){const n=this.pack_object(t);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${e.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof t}" not yet supported`);this._bufferBuilder.flush()}pack_bin(t){const e=t.length;if(e<=15)this.pack_uint8(160+e);else if(e<=65535)this._bufferBuilder.append(218),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(e);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_string(t){const e=this._textEncoder.encode(t),n=e.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_array(t){const e=t.length;if(e<=15)this.pack_uint8(144+e);else if(e<=65535)this._bufferBuilder.append(220),this.pack_uint16(e);else if(e<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(e);else throw new Error("Invalid length");const n=s=>{if(s<e){const r=this.pack(t[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(t){if(t>=-32&&t<=127)this._bufferBuilder.append(t&255);else if(t>=0&&t<=255)this._bufferBuilder.append(204),this.pack_uint8(t);else if(t>=-128&&t<=127)this._bufferBuilder.append(208),this.pack_int8(t);else if(t>=0&&t<=65535)this._bufferBuilder.append(205),this.pack_uint16(t);else if(t>=-32768&&t<=32767)this._bufferBuilder.append(209),this.pack_int16(t);else if(t>=0&&t<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(t);else if(t>=-2147483648&&t<=2147483647)this._bufferBuilder.append(210),this.pack_int32(t);else if(t>=-9223372036854776e3&&t<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(t);else if(t>=0&&t<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(t);else throw new Error("Invalid integer")}pack_double(t){let e=0;t<0&&(e=1,t=-t);const n=Math.floor(Math.log(t)/Math.LN2),s=t/2**n-1,r=Math.floor(s*2**52),o=2**32,a=e<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(t){const e=Object.keys(t),n=e.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<e.length){const o=e[r];if(t.hasOwnProperty(o)){this.pack(o);const a=this.pack(t[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(t){this._bufferBuilder.append(t)}pack_uint16(t){this._bufferBuilder.append(t>>8),this._bufferBuilder.append(t&255)}pack_uint32(t){const e=t&4294967295;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_uint64(t){const e=t/4294967296,n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(t){this._bufferBuilder.append(t&255)}pack_int16(t){this._bufferBuilder.append((t&65280)>>8),this._bufferBuilder.append(t&255)}pack_int32(t){this._bufferBuilder.append(t>>>24&255),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_int64(t){const e=Math.floor(t/4294967296),n=t%2**32;this._bufferBuilder.append((e&4278190080)>>>24),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new gR,this._textEncoder=new TextEncoder}}let Hh=!0,Gh=!0;function ws(i,t,e){const n=i.match(t);return n&&n.length>=e&&parseFloat(n[e],10)}function bi(i,t,e){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){pc("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==t)return r.apply(this,arguments);const l=h=>{const d=e(h);d&&(c.handleEvent?c.handleEvent(d):c(d))};return this._eventMap=this._eventMap||{},this._eventMap[t]||(this._eventMap[t]=new Map),this._eventMap[t].set(c,l),r.apply(this,[a,l])};const o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==t||!this._eventMap||!this._eventMap[t])return o.apply(this,arguments);if(!this._eventMap[t].has(c))return o.apply(this,arguments);const l=this._eventMap[t].get(c);return this._eventMap[t].delete(c),this._eventMap[t].size===0&&delete this._eventMap[t],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,l])},Object.defineProperty(s,"on"+t,{get(){return this["_on"+t]},set(a){this["_on"+t]&&(this.removeEventListener(t,this["_on"+t]),delete this["_on"+t]),a&&this.addEventListener(t,this["_on"+t]=a)},enumerable:!0,configurable:!0})}function xR(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Hh=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function UR(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Gh=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function pc(){if(typeof window=="object"){if(Hh)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function mc(i,t){Gh&&console.warn(i+" is deprecated, please use "+t+" instead.")}function _R(i){const t={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return t.browser="Not a browser.",t;const{navigator:e}=i;if(e.userAgentData&&e.userAgentData.brands){const n=e.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(e.mozGetUserMedia)t.browser="firefox",t.version=parseInt(ws(e.userAgent,/Firefox\/(\d+)\./,1));else if(e.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)t.browser="chrome",t.version=parseInt(ws(e.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&e.userAgent.match(/AppleWebKit\/(\d+)\./))t.browser="safari",t.version=parseInt(ws(e.userAgent,/AppleWebKit\/(\d+)\./,1)),t.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,t._safariVersion=ws(e.userAgent,/Version\/(\d+(\.?\d+))/,1);else return t.browser="Not a supported browser.",t;return t}function Ol(i){return Object.prototype.toString.call(i)==="[object Object]"}function Jh(i){return Ol(i)?Object.keys(i).reduce(function(t,e){const n=Ol(i[e]),s=n?Jh(i[e]):i[e],r=n&&!Object.keys(s).length;return s===void 0||r?t:Object.assign(t,{[e]:s})},{}):i}function Ba(i,t,e){!t||e.has(t.id)||(e.set(t.id,t),Object.keys(t).forEach(n=>{n.endsWith("Id")?Ba(i,i.get(t[n]),e):n.endsWith("Ids")&&t[n].forEach(s=>{Ba(i,i.get(s),e)})}))}function Al(i,t,e){const n=e?"outbound-rtp":"inbound-rtp",s=new Map;if(t===null)return s;const r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===t.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Ba(i,a,s)})}),s}const Cl=pc;function Zh(i,t){if(t.version>=64)return;const e=i&&i.navigator;if(!e.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;const h=typeof a[l]=="object"?a[l]:{ideal:a[l]};h.exact!==void 0&&typeof h.exact=="number"&&(h.min=h.max=h.exact);const d=function(u,f){return u?u+f.charAt(0).toUpperCase()+f.slice(1):f==="deviceId"?"sourceId":f};if(h.ideal!==void 0){c.optional=c.optional||[];let u={};typeof h.ideal=="number"?(u[d("min",l)]=h.ideal,c.optional.push(u),u={},u[d("max",l)]=h.ideal,c.optional.push(u)):(u[d("",l)]=h.ideal,c.optional.push(u))}h.exact!==void 0&&typeof h.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[d("",l)]=h.exact):["min","max"].forEach(u=>{h[u]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[d(u,l)]=h[u])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(t.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const l=function(h,d,u){d in h&&!(u in h)&&(h[u]=h[d],delete h[d])};a=JSON.parse(JSON.stringify(a)),l(a.audio,"autoGainControl","googAutoGainControl"),l(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let l=a.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});const h=t.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(e.mediaDevices.getSupportedConstraints&&e.mediaDevices.getSupportedConstraints().facingMode&&!h)){delete a.video.facingMode;let d;if(l.exact==="environment"||l.ideal==="environment"?d=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(d=["front"]),d)return e.mediaDevices.enumerateDevices().then(u=>{u=u.filter(E=>E.kind==="videoinput");let f=u.find(E=>d.some(T=>E.label.toLowerCase().includes(T)));return!f&&u.length&&d.includes("back")&&(f=u[u.length-1]),f&&(a.video.deviceId=l.exact?{exact:f.deviceId}:{ideal:f.deviceId}),a.video=n(a.video),Cl("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Cl("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return t.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,l){s(a,h=>{e.webkitGetUserMedia(h,c,d=>{l&&l(r(d))})})};if(e.getUserMedia=o.bind(e),e.mediaDevices.getUserMedia){const a=e.mediaDevices.getUserMedia.bind(e.mediaDevices);e.mediaDevices.getUserMedia=function(c){return s(c,l=>a(l).then(h=>{if(l.audio&&!h.getAudioTracks().length||l.video&&!h.getVideoTracks().length)throw h.getTracks().forEach(d=>{d.stop()}),new DOMException("","NotFoundError");return h},h=>Promise.reject(r(h))))}}}function Wh(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Yh(i,t){if(!(t.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),e.apply(this,arguments)}}else bi(i,"track",e=>(e.transceiver||Object.defineProperty(e,"transceiver",{value:{receiver:e.receiver}}),e))}function Xh(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const t=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let l=s.apply(this,arguments);return l||(l=t(this,a),this._senders.push(l)),l};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],e.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(t(this,o))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const t=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Kh(i,t){if(t.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>Al(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),bi(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>Al(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const e=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return e.apply(this,arguments)}}function $h(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return t.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=t.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const e=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(l=>{if(this.getSenders().find(d=>d.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();e.apply(this,arguments);const c=this.getSenders().filter(l=>a.indexOf(l)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function qh(i,t){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&t.version>=65)return $h(i);const e=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const h=e.apply(this);return this._reverseStreams=this._reverseStreams||{},h.map(d=>this._reverseStreams[d.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(h){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},h.getTracks().forEach(d=>{if(this.getSenders().find(f=>f.track===d))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[h.id]){const d=new i.MediaStream(h.getTracks());this._streams[h.id]=d,this._reverseStreams[d.id]=h,h=d}n.apply(this,[h])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(h){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[h.id]||h]),delete this._reverseStreams[this._streams[h.id]?this._streams[h.id].id:h.id],delete this._streams[h.id]},i.RTCPeerConnection.prototype.addTrack=function(h,d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(T=>T===h))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(T=>T.track===h))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const E=this._streams[d.id];if(E)E.addTrack(h),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const T=new i.MediaStream([h]);this._streams[d.id]=T,this._reverseStreams[T.id]=d,this.addStream(T)}return this.getSenders().find(T=>T.track===h)};function r(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],E=l._streams[f.id];d=d.replace(new RegExp(E.id,"g"),f.id)}),new RTCSessionDescription({type:h.type,sdp:d})}function o(l,h){let d=h.sdp;return Object.keys(l._reverseStreams||[]).forEach(u=>{const f=l._reverseStreams[u],E=l._streams[f.id];d=d.replace(new RegExp(f.id,"g"),E.id)}),new RTCSessionDescription({type:h.type,sdp:d})}["createOffer","createAnswer"].forEach(function(l){const h=i.RTCPeerConnection.prototype[l],d={[l](){const u=arguments;return arguments.length&&typeof arguments[0]=="function"?h.apply(this,[E=>{const T=r(this,E);u[0].apply(null,[T])},E=>{u[1]&&u[1].apply(null,E)},arguments[2]]):h.apply(this,arguments).then(E=>r(this,E))}};i.RTCPeerConnection.prototype[l]=d[l]});const a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const l=c.get.apply(this);return l.type===""?l:r(this,l)}}),i.RTCPeerConnection.prototype.removeTrack=function(h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!h._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(h._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(f=>{this._streams[f].getTracks().find(T=>h.track===T)&&(u=this._streams[f])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(h.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Va(i,t){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]})}function td(i,t){t.version>102||bi(i,"negotiationneeded",e=>{const n=e.target;if(!((t.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return e})}const bl=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:td,shimAddTrackRemoveTrack:qh,shimAddTrackRemoveTrackWithNative:$h,shimGetSendersWithDtmf:Xh,shimGetUserMedia:Zh,shimMediaStream:Wh,shimOnTrack:Yh,shimPeerConnection:Va,shimSenderReceiverGetStats:Kh},Symbol.toStringTag,{value:"Module"}));function ed(i,t){const e=i&&i.navigator;if(!e.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(e.getUserMedia=function(s,r,o){mc("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),e.mediaDevices.getUserMedia(s).then(r,o)},!(t.version>55&&"autoGainControl"in e.mediaDevices.getSupportedConstraints())){const s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=e.mediaDevices.getUserMedia.bind(e.mediaDevices);if(e.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function vR(i,t){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:t}:n.video.mediaSource=t,i.navigator.mediaDevices.getUserMedia(n)}))}function nd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function ja(i,t){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),t.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(e){const n=i.RTCPeerConnection.prototype[e],s={[e](){return arguments[0]=new(e==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[e]=s[e]}))}function id(i,t){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||t.version>=151)return;const e={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(t.version<53&&!o)try{c.forEach(l=>{l.type=e[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((h,d)=>{c.set(d,Object.assign({},h,{type:e[h.type]||h.type}))})}return c}).then(o,a)}}function sd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const t=i.RTCPeerConnection.prototype.getSenders;t&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=t.apply(this,[]);return s.forEach(r=>r._pc=this),s});const e=i.RTCPeerConnection.prototype.addTrack;e&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=e.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function rd(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const t=i.RTCPeerConnection.prototype.getReceivers;t&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=t.apply(this,[]);return n.forEach(s=>s._pc=this),n}),bi(i,"track",e=>(e.receiver._pc=e.srcElement,e)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function od(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){mc("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&e.getTracks().includes(n.track)&&this.removeTrack(n)})})}function ad(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function cd(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.addTransceiver;e&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=e.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function ld(i,t){if(!(typeof i=="object"&&i.RTCRtpSender)||t.version>=110)return;const e=i.RTCRtpSender.prototype.getParameters;e&&(i.RTCRtpSender.prototype.getParameters=function(){const s=e.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function hd(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}function dd(i,t){if(!(typeof i=="object"&&i.RTCPeerConnection)||t.version>=110)return;const e=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>e.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):e.apply(this,arguments)}}const Ql=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:cd,shimCreateAnswer:dd,shimCreateOffer:hd,shimGetDisplayMedia:vR,shimGetParameters:ld,shimGetStats:id,shimGetUserMedia:ed,shimOnTrack:nd,shimPeerConnection:ja,shimRTCDataChannel:ad,shimReceiverGetStats:rd,shimRemoveStream:od,shimSenderGetStats:sd},Symbol.toStringTag,{value:"Module"}));function ud(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const t=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>t.call(this,s,n)),n.getVideoTracks().forEach(s=>t.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),t.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(e){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(e);if(n===-1)return;this._localStreams.splice(n,1);const s=e.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function fd(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(e){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=e),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),t.apply(n,arguments)}}}function pd(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const t=i.RTCPeerConnection.prototype,e=t.createOffer,n=t.createAnswer,s=t.setLocalDescription,r=t.setRemoteDescription,o=t.addIceCandidate;t.createOffer=function(l,h){const d=arguments.length>=2?arguments[2]:arguments[0],u=e.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u},t.createAnswer=function(l,h){const d=arguments.length>=2?arguments[2]:arguments[0],u=n.apply(this,[d]);return h?(u.then(l,h),Promise.resolve()):u};let a=function(c,l,h){const d=s.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d};t.setLocalDescription=a,a=function(c,l,h){const d=r.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},t.setRemoteDescription=a,a=function(c,l,h){const d=o.apply(this,[c]);return h?(d.then(l,h),Promise.resolve()):d},t.addIceCandidate=a}function md(i){const t=i&&i.navigator;if(t.mediaDevices&&t.mediaDevices.getUserMedia){const e=t.mediaDevices,n=e.getUserMedia.bind(e);t.mediaDevices.getUserMedia=s=>n(Ed(s))}!t.getUserMedia&&t.mediaDevices&&t.mediaDevices.getUserMedia&&(t.getUserMedia=(function(n,s,r){t.mediaDevices.getUserMedia(n).then(s,r)}).bind(t))}function Ed(i){return i&&i.video!==void 0?Object.assign({},i,{video:Jh(i.video)}):i}function Td(i){if(!i.RTCPeerConnection)return;const t=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(mc("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new t(n,s)},i.RTCPeerConnection.prototype=t.prototype,"generateCertificate"in t&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return t.generateCertificate}})}function Rd(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function gd(i){const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return t.apply(this,arguments)}}function Sd(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const zl=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:Sd,shimCallbacksAPI:pd,shimConstraints:Ed,shimCreateOfferLegacy:gd,shimGetUserMedia:md,shimLocalStreamsAPI:ud,shimRTCIceServerUrls:Td,shimRemoteStreamsAPI:fd,shimTrackEventTransceiver:Rd},Symbol.toStringTag,{value:"Module"}));function DR(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Ho={exports:{}},wl;function yR(){return wl||(wl=1,(function(i){const t={};t.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},t.localCName=t.generateIdentifier(),t.splitLines=function(e){return e.trim().split(`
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
`),n.headerExtensions&&n.headerExtensions.forEach(o=>{s+=t.writeExtmap(o)}),s},t.parseRtpEncodingParameters=function(e){const n=[],s=t.parseRtpParameters(e),r=s.fecMechanisms.indexOf("RED")!==-1,o=s.fecMechanisms.indexOf("ULPFEC")!==-1,a=t.matchPrefix(e,"a=ssrc:").map(u=>t.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),c=a.length>0&&a[0].ssrc;let l;const h=t.matchPrefix(e,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(E=>parseInt(E,10)));h.length>0&&h[0].length>1&&h[0][0]===c&&(l=h[0][1]),s.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let f={ssrc:c,codecPayloadType:parseInt(u.parameters.apt,10)};c&&l&&(f.rtx={ssrc:l}),n.push(f),r&&(f=JSON.parse(JSON.stringify(f)),f.fec={ssrc:c,mechanism:o?"red+ulpfec":"red"},n.push(f))}}),n.length===0&&c&&n.push({ssrc:c});let d=t.matchPrefix(e,"b=");return d.length&&(d[0].indexOf("b=TIAS:")===0?d=parseInt(d[0].substring(7),10):d[0].indexOf("b=AS:")===0?d=parseInt(d[0].substring(5),10)*1e3*.95-2e3*8:d=void 0,n.forEach(u=>{u.maxBitrate=d})),n},t.parseRtcpParameters=function(e){const n={},s=t.matchPrefix(e,"a=ssrc:").map(a=>t.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=t.matchPrefix(e,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const o=t.matchPrefix(e,"a=rtcp-mux");return n.mux=o.length>0,n},t.writeRtcpParameters=function(e){let n="";return e.reducedSize&&(n+=`a=rtcp-rsize\r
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
`},t.getDirection=function(e,n){const s=t.splitLines(e);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?t.getDirection(n):"sendrecv"},t.getKind=function(e){return t.splitLines(e)[0].split(" ")[0].substring(2)},t.isRejected=function(e){return e.split(" ",2)[1]==="0"},t.parseMLine=function(e){const s=t.splitLines(e)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},t.parseOLine=function(e){const s=t.matchPrefix(e,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},t.isValidSDP=function(e){if(typeof e!="string"||e.length===0)return!1;const n=t.splitLines(e);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=t})(Ho)),Ho.exports}var Pd=yR();const cs=DR(Pd),kR=bd({__proto__:null,default:cs},[Pd]);function Lr(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const t=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new t(n),r=cs.parseCandidate(n.candidate);for(const o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new t(n)},i.RTCIceCandidate.prototype=t.prototype,bi(i,"icecandidate",e=>(e.candidate&&Object.defineProperty(e,"candidate",{value:new i.RTCIceCandidate(e.candidate),writable:"false"}),e))}function Ha(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||bi(i,"icecandidate",t=>{if(t.candidate){const e=cs.parseCandidate(t.candidate.candidate);e.type==="relay"&&(t.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[e.priority>>24])}return t})}function Ir(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>102||t.browser==="firefox"&&t.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const e=function(a){if(!a||!a.sdp)return!1;const c=cs.splitSections(a.sdp);return c.shift(),c.some(l=>{const h=cs.parseMLine(l);return h&&h.kind==="application"&&h.protocol.indexOf("SCTP")!==-1})},n=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const l=parseInt(c[1],10);return l!==l?-1:l},s=function(a){let c=65536;return t.browser==="firefox"&&(t.version<57?a===-1?c=16384:c=2147483637:t.version<60?c=t.version===57?65535:65536:c=2147483637),c},r=function(a,c){let l=65536;t.browser==="firefox"&&t.version===57&&(l=65535);const h=cs.matchPrefix(a.sdp,"a=max-message-size:");return h.length>0?l=parseInt(h[0].substring(19),10):t.browser==="firefox"&&c!==-1&&(l=2147483637),l},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,t.browser==="chrome"&&t.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(e(arguments[0])){const c=n(arguments[0]),l=s(c),h=r(arguments[0],c);let d;l===0&&h===0?d=Number.POSITIVE_INFINITY:l===0||h===0?d=Math.max(l,h):d=Math.min(l,h);const u={};Object.defineProperty(u,"maxMessageSize",{get(){return d}}),this._sctp=u}return o.apply(this,arguments)}}function Br(i,t){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||t.browser==="chrome"&&t.version>=149||t.browser==="firefox"&&t.version>60)return;function e(s,r){const o=s.send;s.send=function(){const c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return e(r,this),r},bi(i,"datachannel",s=>(e(s.channel,s.target),s))}function Ga(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const t=i.RTCPeerConnection.prototype;Object.defineProperty(t,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(t,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(e){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),e&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=e)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(e=>{const n=t[e];t[e]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Ja(i,t){if(!i.RTCPeerConnection||t.browser==="chrome"&&t.version>=71||t.browser==="safari"&&t._safariVersion>=13.1)return;const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return e.apply(this,arguments)}}function Vr(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.addIceCandidate;!e||e.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(t.browser==="chrome"&&t.version<78||t.browser==="firefox"&&t.version<68||t.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():e.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function jr(i,t){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const e=i.RTCPeerConnection.prototype.setLocalDescription;!e||e.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return e.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?e.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>e.apply(this,[o]))})}const NR=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Ja,shimAddIceCandidateNullOrEmpty:Vr,shimConnectionState:Ga,shimMaxMessageSize:Ir,shimParameterlessSetLocalDescription:jr,shimRTCIceCandidate:Lr,shimRTCIceCandidateRelayProtocol:Ha,shimSendThrowTypeError:Br},Symbol.toStringTag,{value:"Module"}));function OR({window:i}={},t={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const e=pc,n=_R(i),s={browserDetails:n,commonShim:NR,extractVersion:ws,disableLog:xR,disableWarnings:UR,sdp:kR};switch(n.browser){case"chrome":if(!bl||!Va||!t.shimChrome)return e("Chrome shim is not included in this adapter release."),s;if(n.version===null)return e("Chrome shim can not determine version, not shimming."),s;e("adapter.js shimming chrome."),s.browserShim=bl,Vr(i,n),jr(i),Zh(i,n),Wh(i),Va(i,n),Yh(i,n),qh(i,n),Xh(i),Kh(i,n),td(i,n),Lr(i),Ha(i),Ga(i),Ir(i,n),Br(i,n),Ja(i,n);break;case"firefox":if(!Ql||!ja||!t.shimFirefox)return e("Firefox shim is not included in this adapter release."),s;e("adapter.js shimming firefox."),s.browserShim=Ql,Vr(i,n),jr(i),ed(i,n),ja(i,n),id(i,n),nd(i),od(i),sd(i),rd(i),ad(i),cd(i,n),ld(i,n),hd(i,n),dd(i,n),Lr(i),Ga(i),Ir(i,n),Br(i,n);break;case"safari":if(!zl||!t.shimSafari)return e("Safari shim is not included in this adapter release."),s;e("adapter.js shimming safari."),s.browserShim=zl,Vr(i,n),jr(i),Td(i),gd(i),pd(i),ud(i),fd(i),Rd(i),md(i),Sd(i),Lr(i),Ha(i),Ir(i,n),Br(i,n),Ja(i,n);break;default:e("Unsupported browser!");break}return s}const Fl=OR({window:typeof window>"u"?void 0:window});function Qi(i,t,e,n){Object.defineProperty(i,t,{get:e,set:n,enumerable:!0,configurable:!0})}class Md{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=t=>{const e=[],n=t.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),c=t.slice(o,a),l={__peerData:this._dataCount,n:r,data:c,total:s};e.push(l),o=a,r++}return this._dataCount++,e}}}function AR(i){let t=0;for(const s of i)t+=s.byteLength;const e=new Uint8Array(t);let n=0;for(const s of i)e.set(s,n),n+=s.byteLength;return e}const Go=Fl.default||Fl,Cs=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),t=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?t>=this.minChromeVersion:i==="firefox"?t>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&t>=this.minSafariVersion:!1:!1}getBrowser(){return Go.browserDetails.browser}getVersion(){return Go.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),t=Go.browserDetails.version||0;if(i==="chrome"&&t<this.minChromeVersion)return!1;if(i==="firefox"&&t>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let e,n=!1;try{e=new RTCPeerConnection,e.addTransceiver("audio"),n=!0}catch{}finally{e&&e.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},CR=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),xd=()=>Math.random().toString(36).slice(2),Ll={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class bR extends Md{noop(){}blobToArrayBuffer(t,e){const n=new FileReader;return n.onload=function(s){s.target&&e(s.target.result)},n.readAsArrayBuffer(t),n}binaryStringToArrayBuffer(t){const e=new Uint8Array(t.length);for(let n=0;n<t.length;n++)e[n]=t.charCodeAt(n)&255;return e.buffer}isSecure(){return location.protocol==="https:"}constructor(...t){super(...t),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=Ll,this.browser=Cs.getBrowser(),this.browserVersion=Cs.getVersion(),this.pack=jh,this.unpack=Vh,this.supports=(function(){const e={browser:Cs.isBrowserSupported(),webRTC:Cs.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!e.webRTC)return e;let n;try{n=new RTCPeerConnection(Ll),e.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),e.data=!0,e.reliable=!!s.ordered;try{s.binaryType="blob",e.binaryBlob=!Cs.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return e})(),this.validateId=CR,this.randomToken=xd}}const nn=new bR,QR="PeerJS: ";class zR{get logLevel(){return this._logLevel}set logLevel(t){this._logLevel=t}log(...t){this._logLevel>=3&&this._print(3,...t)}warn(...t){this._logLevel>=2&&this._print(2,...t)}error(...t){this._logLevel>=1&&this._print(1,...t)}setLogFunction(t){this._print=t}_print(t,...e){const n=[QR,...e];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);t>=3?console.log(...n):t>=2?console.warn("WARNING",...n):t>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var It=new zR,Ec={},wR=Object.prototype.hasOwnProperty,Ke="~";function Xs(){}Object.create&&(Xs.prototype=Object.create(null),new Xs().__proto__||(Ke=!1));function FR(i,t,e){this.fn=i,this.context=t,this.once=e||!1}function Ud(i,t,e,n,s){if(typeof e!="function")throw new TypeError("The listener must be a function");var r=new FR(e,n||i,s),o=Ke?Ke+t:t;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function Hr(i,t){--i._eventsCount===0?i._events=new Xs:delete i._events[t]}function Ge(){this._events=new Xs,this._eventsCount=0}Ge.prototype.eventNames=function(){var t=[],e,n;if(this._eventsCount===0)return t;for(n in e=this._events)wR.call(e,n)&&t.push(Ke?n.slice(1):n);return Object.getOwnPropertySymbols?t.concat(Object.getOwnPropertySymbols(e)):t};Ge.prototype.listeners=function(t){var e=Ke?Ke+t:t,n=this._events[e];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};Ge.prototype.listenerCount=function(t){var e=Ke?Ke+t:t,n=this._events[e];return n?n.fn?1:n.length:0};Ge.prototype.emit=function(t,e,n,s,r,o){var a=Ke?Ke+t:t;if(!this._events[a])return!1;var c=this._events[a],l=arguments.length,h,d;if(c.fn){switch(c.once&&this.removeListener(t,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,e),!0;case 3:return c.fn.call(c.context,e,n),!0;case 4:return c.fn.call(c.context,e,n,s),!0;case 5:return c.fn.call(c.context,e,n,s,r),!0;case 6:return c.fn.call(c.context,e,n,s,r,o),!0}for(d=1,h=new Array(l-1);d<l;d++)h[d-1]=arguments[d];c.fn.apply(c.context,h)}else{var u=c.length,f;for(d=0;d<u;d++)switch(c[d].once&&this.removeListener(t,c[d].fn,void 0,!0),l){case 1:c[d].fn.call(c[d].context);break;case 2:c[d].fn.call(c[d].context,e);break;case 3:c[d].fn.call(c[d].context,e,n);break;case 4:c[d].fn.call(c[d].context,e,n,s);break;default:if(!h)for(f=1,h=new Array(l-1);f<l;f++)h[f-1]=arguments[f];c[d].fn.apply(c[d].context,h)}}return!0};Ge.prototype.on=function(t,e,n){return Ud(this,t,e,n,!1)};Ge.prototype.once=function(t,e,n){return Ud(this,t,e,n,!0)};Ge.prototype.removeListener=function(t,e,n,s){var r=Ke?Ke+t:t;if(!this._events[r])return this;if(!e)return Hr(this,r),this;var o=this._events[r];if(o.fn)o.fn===e&&(!s||o.once)&&(!n||o.context===n)&&Hr(this,r);else{for(var a=0,c=[],l=o.length;a<l;a++)(o[a].fn!==e||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Hr(this,r)}return this};Ge.prototype.removeAllListeners=function(t){var e;return t?(e=Ke?Ke+t:t,this._events[e]&&Hr(this,e)):(this._events=new Xs,this._eventsCount=0),this};Ge.prototype.off=Ge.prototype.removeListener;Ge.prototype.addListener=Ge.prototype.on;Ge.prefixed=Ke;Ge.EventEmitter=Ge;Ec=Ge;var zi={};Qi(zi,"ConnectionType",()=>ai);Qi(zi,"PeerErrorType",()=>ke);Qi(zi,"BaseConnectionErrorType",()=>Za);Qi(zi,"DataConnectionErrorType",()=>Tc);Qi(zi,"SerializationType",()=>eo);Qi(zi,"SocketEventType",()=>si);Qi(zi,"ServerMessageType",()=>Ve);var ai=(function(i){return i.Data="data",i.Media="media",i})({}),ke=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Za=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),Tc=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),eo=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),si=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),Ve=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({});const _d="1.5.5";class LR extends Ec.EventEmitter{constructor(t,e,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=t?"wss://":"ws://";this._baseUrl=a+e+":"+n+s+"peerjs?key="+r}start(t,e){this._id=t;const n=`${this._baseUrl}&id=${t}&token=${e}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+_d),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),It.log("Server message received:",r)}catch{It.log("Invalid server message",s.data);return}this.emit(si.Message,r)},this._socket.onclose=s=>{this._disconnected||(It.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(si.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),It.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){It.log("Cannot send heartbeat, because socket closed");return}const t=JSON.stringify({type:Ve.Heartbeat});this._socket.send(t),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const t=[...this._messagesQueue];this._messagesQueue=[];for(const e of t)this.send(e)}send(t){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(t);return}if(!t.type){this.emit(si.Error,"Invalid message");return}if(!this._wsOpen())return;const e=JSON.stringify(t);this._socket.send(e)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class vd{constructor(t){this.connection=t}startConnection(t){const e=this._startPeerConnection();if(this.connection.peerConnection=e,this.connection.type===ai.Media&&t._stream&&this._addTracksToConnection(t._stream,e),t.originator){const n=this.connection,s={ordered:!!t.reliable},r=e.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",t.sdp)}_startPeerConnection(){It.log("Creating RTCPeerConnection.");const t=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(t),t}_setupListeners(t){const e=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;It.log("Listening for ICE candidates."),t.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(It.log(`Received ICE candidates for ${e}:`,o.candidate),r.socket.send({type:Ve.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:e}))},t.oniceconnectionstatechange=()=>{switch(t.iceConnectionState){case"failed":It.log("iceConnectionState is failed, closing connections to "+e),this.connection.emitError(Za.NegotiationFailed,"Negotiation of connection to "+e+" failed."),this.connection.close();break;case"closed":It.log("iceConnectionState is closed, closing connections to "+e),this.connection.emitError(Za.ConnectionClosed,"Connection to "+e+" closed."),this.connection.close();break;case"disconnected":It.log("iceConnectionState changed to disconnected on the connection with "+e);break;case"completed":t.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",t.iceConnectionState)},It.log("Listening for data channel"),t.ondatachannel=o=>{It.log("Received data channel");const a=o.channel;r.getConnection(e,n)._initializeDataChannel(a)},It.log("Listening for remote stream"),t.ontrack=o=>{It.log("Received remote stream");const a=o.streams[0],c=r.getConnection(e,n);if(c.type===ai.Media){const l=c;this._addStreamToMediaConnection(a,l)}}}cleanup(){It.log("Cleaning up PeerConnection to "+this.connection.peer);const t=this.connection.peerConnection;if(!t)return;this.connection.peerConnection=null,t.onicecandidate=t.oniceconnectionstatechange=t.ondatachannel=t.ontrack=()=>{};const e=t.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(e||n)&&t.close()}async _makeOffer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createOffer(this.connection.options.constraints);It.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),It.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ai.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}e.socket.send({type:Ve.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(e.emitError(ke.WebRTC,s),It.log("Failed to setLocalDescription, ",s))}}catch(n){e.emitError(ke.WebRTC,n),It.log("Failed to createOffer, ",n)}}async _makeAnswer(){const t=this.connection.peerConnection,e=this.connection.provider;try{const n=await t.createAnswer();It.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await t.setLocalDescription(n),It.log("Set localDescription:",n,`for:${this.connection.peer}`),e.socket.send({type:Ve.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){e.emitError(ke.WebRTC,s),It.log("Failed to setLocalDescription, ",s)}}catch(n){e.emitError(ke.WebRTC,n),It.log("Failed to create answer, ",n)}}async handleSDP(t,e){e=new RTCSessionDescription(e);const n=this.connection.peerConnection,s=this.connection.provider;It.log("Setting remote description",e);const r=this;try{await n.setRemoteDescription(e),It.log(`Set remoteDescription:${t} for:${this.connection.peer}`),t==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(ke.WebRTC,o),It.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(t){It.log("handleCandidate:",t);try{await this.connection.peerConnection.addIceCandidate(t),It.log(`Added ICE candidate for:${this.connection.peer}`)}catch(e){this.connection.provider.emitError(ke.WebRTC,e),It.log("Failed to handleCandidate, ",e)}}_addTracksToConnection(t,e){if(It.log(`add tracks from stream ${t.id} to peer connection`),!e.addTrack)return It.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");t.getTracks().forEach(n=>{e.addTrack(n,t)})}_addStreamToMediaConnection(t,e){It.log(`add stream ${t.id} to media connection ${e.connectionId}`),e.addStream(t)}}class Dd extends Ec.EventEmitter{emitError(t,e){It.error("Error:",e),this.emit("error",new IR(`${t}`,e))}}class IR extends Error{constructor(t,e){typeof e=="string"?super(e):(super(),Object.assign(this,e)),this.type=t}}class yd extends Dd{get open(){return this._open}constructor(t,e,n){super(),this.peer=t,this.provider=e,this.options=n,this._open=!1,this.metadata=n.metadata}}class Xr extends yd{static#t=this.ID_PREFIX="mc_";get type(){return ai.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(t,e,n){super(t,e,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||Xr.ID_PREFIX+nn.randomToken(),this._negotiator=new vd(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{It.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{It.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(t){It.log("Receiving stream",t),this._remoteStream=t,super.emit("stream",t)}handleMessage(t){const e=t.type,n=t.payload;switch(t.type){case Ve.Answer:this._negotiator.handleSDP(e,n.sdp),this._open=!0;break;case Ve.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:It.warn(`Unrecognized message type:${e} from peer:${this.peer}`);break}}answer(t,e={}){if(this._localStream){It.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=t,e&&e.sdpTransform&&(this.options.sdpTransform=e.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:t});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}}class BR{constructor(t){this._options=t}_buildRequest(t){const e=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${e}://${n}:${s}${r}${o}/${t}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",_d),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const t=await this._buildRequest("id");if(t.status!==200)throw new Error(`Error. Status:${t.status}`);return t.text()}catch(t){It.error("Error retrieving ID",t);let e="";throw this._options.path==="/"&&this._options.host!==nn.CLOUD_HOST&&(e=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+e)}}async listAllPeers(){try{const t=await this._buildRequest("peers");if(t.status!==200){if(t.status===401){let e="";throw this._options.host===nn.CLOUD_HOST?e="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":e="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+e)}throw new Error(`Error. Status:${t.status}`)}return t.json()}catch(t){throw It.error("Error retrieving list peers",t),new Error("Could not get list peers from the server."+t)}}}class Kr extends yd{static#t=this.ID_PREFIX="dc_";static#e=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return ai.Data}constructor(t,e,n){super(t,e,n),this.connectionId=this.options.connectionId||Kr.ID_PREFIX+xd(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new vd(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(t){this.dataChannel=t,this.dataChannel.onopen=()=>{It.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=e=>{It.log(`DC#${this.connectionId} dc onmessage:`,e.data)},this.dataChannel.onclose=()=>{It.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(t,e=!1){if(!this.open){this.emitError(Tc.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(t,e)}async handleMessage(t){const e=t.payload;switch(t.type){case Ve.Answer:await this._negotiator.handleSDP(t.type,e.sdp);break;case Ve.Candidate:await this._negotiator.handleCandidate(e.candidate);break;default:It.warn("Unrecognized message type:",t.type,"from peer:",this.peer);break}}}class Rc extends Kr{get bufferSize(){return this._bufferSize}_initializeDataChannel(t){super._initializeDataChannel(t),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",e=>this._handleDataMessage(e))}_bufferedSend(t){(this._buffering||!this._trySend(t))&&(this._buffer.push(t),this._bufferSize=this._buffer.length)}_trySend(t){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>Kr.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(t)}catch(e){return It.error(`DC#:${this.connectionId} Error when sending:`,e),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const t=this._buffer[0];this._trySend(t)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(t){if(t?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...t){super(...t),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class Jo extends Rc{close(t){super.close(t),this._chunkedData={}}constructor(t,e,n){super(t,e,n),this.chunker=new Md,this.serialization=eo.Binary,this._chunkedData={}}_handleDataMessage({data:t}){const e=Vh(t),n=e.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(e);return}this.emit("data",e)}_handleChunk(t){const e=t.__peerData,n=this._chunkedData[e]||{data:[],count:0,total:t.total};if(n.data[t.n]=new Uint8Array(t.data),n.count++,this._chunkedData[e]=n,n.total===n.count){delete this._chunkedData[e];const s=AR(n.data);this._handleDataMessage({data:s})}}_send(t,e){const n=jh(t);if(n instanceof Promise)return this._send_blob(n);if(!e&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(t){const e=await t;if(e.byteLength>this.chunker.chunkedMTU){this._sendChunks(e);return}this._bufferedSend(e)}_sendChunks(t){const e=this.chunker.chunk(t);It.log(`DC#${this.connectionId} Try to send ${e.length} chunks...`);for(const n of e)this.send(n,!0)}}class VR extends Rc{_handleDataMessage({data:t}){super.emit("data",t)}_send(t,e){this._bufferedSend(t)}constructor(...t){super(...t),this.serialization=eo.None}}class jR extends Rc{_handleDataMessage({data:t}){const e=this.parse(this.decoder.decode(t)),n=e.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",e)}_send(t,e){const n=this.encoder.encode(this.stringify(t));if(n.byteLength>=nn.chunkedMTU){this.emitError(Tc.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...t){super(...t),this.serialization=eo.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}class $r extends Dd{static#t=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const t=Object.create(null);for(const[e,n]of this._connections)t[e]=n;return t}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(t,e){super(),this._serializers={raw:VR,json:jR,binary:Jo,"binary-utf8":Jo,default:Jo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(t&&t.constructor==Object?e=t:t&&(n=t.toString()),e={debug:0,host:nn.CLOUD_HOST,port:nn.CLOUD_PORT,path:"/",key:$r.DEFAULT_KEY,token:nn.randomToken(),config:nn.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...e},this._options=e,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==nn.CLOUD_HOST?this._options.secure=nn.isSecure():this._options.host==nn.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&It.setLogFunction(this._options.logFunction),It.logLevel=this._options.debug||0,this._api=new BR(e),this._socket=this._createServerConnection(),!nn.supports.audioVideo&&!nn.supports.data){this._delayedAbort(ke.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!nn.validateId(n)){this._delayedAbort(ke.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(ke.ServerError,s))}_createServerConnection(){const t=new LR(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return t.on(si.Message,e=>{this._handleMessage(e)}),t.on(si.Error,e=>{this._abort(ke.SocketError,e)}),t.on(si.Disconnected,()=>{this.disconnected||(this.emitError(ke.Network,"Lost connection to server."),this.disconnect())}),t.on(si.Close,()=>{this.disconnected||this._abort(ke.SocketClosed,"Underlying socket is already closed.")}),t}_initialize(t){this._id=t,this.socket.start(t,this._options.token)}_handleMessage(t){const e=t.type,n=t.payload,s=t.src;switch(e){case Ve.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Ve.Error:this._abort(ke.ServerError,n.msg);break;case Ve.IdTaken:this._abort(ke.UnavailableID,`ID "${this.id}" is taken`);break;case Ve.InvalidKey:this._abort(ke.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Ve.Leave:It.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Ve.Expire:this.emitError(ke.PeerUnavailable,`Could not connect to peer ${s}`);break;case Ve.Offer:{const r=n.connectionId;let o=this.getConnection(s,r);if(o&&(o.close(),It.warn(`Offer received for existing Connection ID:${r}`)),n.type===ai.Media){const c=new Xr(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===ai.Data){const c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{It.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!n){It.warn(`You received a malformed message from ${s} of type ${e}`);return}const r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(t):r?this._storeMessage(r,t):It.warn("You received an unrecognized message:",t);break}}}_storeMessage(t,e){this._lostMessages.has(t)||this._lostMessages.set(t,[]),this._lostMessages.get(t).push(e)}_getMessages(t){const e=this._lostMessages.get(t);return e?(this._lostMessages.delete(t),e):[]}connect(t,e={}){if(e={serialization:"default",...e},this.disconnected){It.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(ke.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[e.serialization](t,this,e);return this._addConnection(t,n),n}call(t,e,n={}){if(this.disconnected){It.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(ke.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!e){It.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new Xr(t,this,{...n,_stream:e});return this._addConnection(t,s),s}_addConnection(t,e){It.log(`add connection ${e.type}:${e.connectionId} to peerId:${t}`),this._connections.has(t)||this._connections.set(t,[]),this._connections.get(t).push(e)}_removeConnection(t){const e=this._connections.get(t.peer);if(e){const n=e.indexOf(t);n!==-1&&e.splice(n,1)}this._lostMessages.delete(t.connectionId)}getConnection(t,e){const n=this._connections.get(t);if(!n)return null;for(const s of n)if(s.connectionId===e)return s;return null}_delayedAbort(t,e){setTimeout(()=>{this._abort(t,e)},0)}_abort(t,e){It.error("Aborting!"),this.emitError(t,e),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(It.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const t of this._connections.keys())this._cleanupPeer(t),this._connections.delete(t);this.socket.removeAllListeners()}_cleanupPeer(t){const e=this._connections.get(t);if(e)for(const n of e)n.close()}disconnect(){if(this.disconnected)return;const t=this.id;It.log(`Disconnect peer with ID:${t}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=t,this._id=null,this.emit("disconnected",t)}reconnect(){if(this.disconnected&&!this.destroyed)It.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)It.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(t=e=>{}){this._api.listAllPeers().then(e=>t(e)).catch(e=>this._abort(ke.ServerError,e))}}const Il=[3046763,11883055,3495055,9385311,8030762,14256683,6262686,10500650];function Zo(i){let t=0;for(let e=0;e<i.length;e++)t=t*31+i.charCodeAt(e)|0;return Il[Math.abs(t)%Il.length]}const Bl="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";function HR(i=6){const t=new Uint32Array(i);return crypto.getRandomValues(t),Array.from(t,e=>Bl[e%Bl.length]).join("")}const Vl=i=>`gtb-${i.toLowerCase()}`;class GR{constructor(t,e,n,s){this.cb=s,this.isHost=t==="host";const r={config:{iceServers:aT}};this.isHost?(this.peer=new $r(Vl(e),r),this.peer.on("open",()=>!this.destroyed&&this.cb.onHostCode?.(e)),this.peer.on("connection",o=>this.accept(o)),this.peer.on("error",o=>{this.destroyed||(o.type==="unavailable-id"?this.cb.onError?.("That room code is taken — go back and Host again for a fresh code."):this.cb.onStatus?.(`Connection issue: ${o.message??"unknown"}`))})):(this.peer=new $r(r),this.peer.on("open",()=>{if(this.destroyed)return;this.cb.onStatus?.("Contacting host…");const o=this.peer.connect(Vl(e),{reliable:!0});this.hostConn=o,o.on("open",()=>{this.sendToHost({t:"hello",name:n}),this.cb.onConnected?.()}),o.on("data",a=>this.onHostData(a)),o.on("close",()=>{this.destroyed||this.cb.onError?.("Connection to host lost. The host may have left the game.")}),o.on("error",()=>{this.destroyed||this.cb.onError?.("Could not reach that host. Check the code and that the host is online.")})}),this.peer.on("error",o=>{this.destroyed||(o.type==="peer-unavailable"?this.cb.onError?.("No host found with that code. Ask your friend to Host again and re-share the code."):this.cb.onStatus?.(`Connection issue: ${o.message??"unknown"}`))}))}cb;isHost;peer;conns=new Map;hostConn=null;destroyed=!1;accept(t){this.conns.set(t.peer,t),t.on("data",n=>{const s=n;s.t==="hello"?(this.cb.onPeerJoined?.(t.peer,s.name),t.open&&t.send({t:"welcome",yourId:t.peer})):s.t==="input"&&this.cb.onRemoteInput?.(t.peer,{moveX:s.moveX,moveZ:s.moveZ,camYaw:s.camYaw,camPitch:s.camPitch??0,run:s.run,jump:s.jump,jumpHeld:s.jumpHeld??!1})});const e=()=>{this.conns.delete(t.peer),this.cb.onPeerLeft?.(t.peer)};t.on("close",e),t.on("error",e)}onHostData(t){t.t==="snap"?this.cb.onSnapshot?.(t):t.t==="welcome"&&this.cb.onWelcome?.(t.yourId)}sendInput(t){this.sendToHost({t:"input",...t})}sendToHost(t){this.hostConn?.open&&this.hostConn.send(t)}broadcast(t){for(const e of this.conns.values())e.open&&e.send(t)}get peerCount(){return this.isHost?this.conns.size:this.hostConn?.open?1:0}destroy(){this.destroyed=!0,this.conns.forEach(t=>t.close()),this.hostConn?.close(),this.peer.destroy()}}function kd(i,t){return tR(Bh(),i,t)}const JR="#827b63",ZR="#5e7f4b",WR="#9a988c",YR="#1d6280",XR="#8b919a",KR="#757c86",$R="#b3a487",qR="#b3b4b0",tg="rgba(214, 206, 190, 0.92)",eg="#d9bd88",ng="rgba(150, 158, 168, 0.9)",ig="rgba(28, 32, 38, 0.75)",sg="rgba(64, 110, 58, 0.9)",rg="rgba(255, 180, 77, 0.22)",og="rgba(255, 180, 77, 0.80)",ag="#ffffff",jl="rgba(0, 0, 0, 0.85)",cg=new Set(["highway","ring","arterial","bridge","runway"]);function Hl(i,t,e,n,s,r){const o=Math.min(r,n/2,s/2);i.beginPath(),i.moveTo(t+o,e),i.lineTo(t+n-o,e),i.arcTo(t+n,e,t+n,e+o,o),i.lineTo(t+n,e+s-o),i.arcTo(t+n,e+s,t+n-o,e+s,o),i.lineTo(t+o,e+s),i.arcTo(t,e+s,t,e+s-o,o),i.lineTo(t,e+o),i.arcTo(t,e,t+o,e,o),i.closePath()}function lg(i){return`#${(i&16777215).toString(16).padStart(6,"0")}`}function hg(i){switch(i){case"path":return $R;case"runway":return qR;case"bridge":return"#a9b0b8";case"street":case"alley":return XR;default:return KR}}class dg{constructor(t,e,n){this.canvas=t,this.map=e,this.range=n;const s=t.getContext("2d");if(!s)throw new Error("2D canvas is not available for the minimap");this.ctx=s}canvas;map;range;ctx;blipBuf=[];blipCount=0;addBlip(t,e,n){const s=this.blipBuf[this.blipCount];s?(s.x=t,s.z=e,s.color=n):this.blipBuf.push({x:t,z:e,color:n}),this.blipCount++}render(t,e,n,s){const r=this.canvas.clientWidth,o=this.canvas.clientHeight;if(r<8||o<8)return;const a=Math.min(window.devicePixelRatio||1,2),c=Math.round(r*a),l=Math.round(o*a);(this.canvas.width!==c||this.canvas.height!==l)&&(this.canvas.width=c,this.canvas.height=l);const h=this.ctx;h.setTransform(a,0,0,a,0,0),h.clearRect(0,0,r,o);const d=r/2,u=o/2,f=Math.min(r,o)/2,E=f/this.range,T=Math.sin(s),m=Math.cos(s),p=-m,R=T,U=T,g=m,y=(Q,D)=>d+((Q-t)*p+(D-e)*R)*E,_=(Q,D)=>u-((Q-t)*U+(D-e)*g)*E,v=this.range,C=(Q,D,B)=>Math.abs(Q-t)<=v+B&&Math.abs(D-e)<=v+B,P=Math.min(11,f);h.save(),Hl(h,0,0,r,o,P),h.clip(),h.fillStyle=JR,h.fillRect(0,0,r,o);for(const Q of this.map.districts){const D=Q.radius;Math.hypot(Q.x-t,Q.z-e)>D+v+20||(h.fillStyle=Q.style==="park"?ZR:Q.style==="airport"?WR:"rgba(138, 130, 106, 0.65)",h.beginPath(),h.arc(y(Q.x,Q.z),_(Q.x,Q.z),D*E,0,Math.PI*2),h.fill())}const M=e-v-120,O=e+v+120;h.strokeStyle=YR,h.lineWidth=this.map.riverHalf*2*E,h.lineJoin="round",h.lineCap="butt",h.beginPath();let b=!1;for(let Q=Math.floor(M/20)*20;Q<=O;Q+=20){const D=this.map.tigrisX(Q);b?h.lineTo(y(D,Q),_(D,Q)):(h.moveTo(y(D,Q),_(D,Q)),b=!0)}h.stroke(),h.lineCap="round",h.lineJoin="round";const L=Q=>{for(const D of this.map.roads){if(!ug(D,t,e,v+40))continue;const B=cg.has(D.kind);if(!(Q==="casing"&&!B)){h.strokeStyle=Q==="casing"?"rgba(24, 30, 36, 0.78)":hg(D.kind),h.lineWidth=Q==="casing"?Math.max(2.2,D.width*E+2.2):Math.max(.9,D.width*E),h.beginPath(),h.moveTo(y(D.points[0][0],D.points[0][1]),_(D.points[0][0],D.points[0][1]));for(let Z=1;Z<D.points.length;Z++)h.lineTo(y(D.points[Z][0],D.points[Z][1]),_(D.points[Z][0],D.points[Z][1]));h.stroke()}}};L("casing"),L("fill"),h.lineWidth=1;for(const Q of this.map.colliders){if(Q.maxX<t-v-4||Q.minX>t+v+4||Q.maxZ<e-v-4||Q.minZ>e+v+4||Q.kind==="bridge")continue;if(Q.kind==="tree"){const pt=y((Q.minX+Q.maxX)/2,(Q.minZ+Q.maxZ)/2),rt=_((Q.minX+Q.maxX)/2,(Q.minZ+Q.maxZ)/2);h.fillStyle=sg,h.beginPath(),h.arc(pt,rt,2.2,0,Math.PI*2),h.fill();continue}const D=y(Q.minX,Q.minZ),B=_(Q.minX,Q.minZ),Z=y(Q.maxX,Q.minZ),$=_(Q.maxX,Q.minZ),it=y(Q.maxX,Q.maxZ),gt=_(Q.maxX,Q.maxZ),N=y(Q.minX,Q.maxZ),Tt=_(Q.minX,Q.maxZ);h.beginPath(),h.moveTo(D,B),h.lineTo(Z,$),h.lineTo(it,gt),h.lineTo(N,Tt),h.closePath(),h.fillStyle=Q.kind==="building"?tg:Q.kind==="landmark"?eg:ng,h.fill(),h.strokeStyle=ig,h.stroke()}const w=this.map.spawn;C(w.x,w.z,10)&&(h.beginPath(),h.arc(y(w.x,w.z),_(w.x,w.z),Math.max(2,3.4*E),0,Math.PI*2),h.fillStyle=rg,h.fill(),h.strokeStyle=og,h.lineWidth=1.2,h.stroke());const J=10;for(let Q=0;Q<this.blipCount;Q++){const D=this.blipBuf[Q],B=y(D.x,D.z),Z=_(D.x,D.z),$=B<J||B>r-J||Z<J||Z>o-J,it=Gl(B,J,r-J),gt=Gl(Z,J,o-J);h.globalAlpha=$?.62:1,h.beginPath(),h.arc(it,gt,$?3.3:4.3,0,Math.PI*2),h.fillStyle=lg(D.color),h.fill(),h.lineWidth=1.6,h.strokeStyle=jl,h.stroke()}h.globalAlpha=1,this.blipCount=0;const G=Math.sin(n),tt=Math.cos(n),z=G*p+tt*R,V=-(G*U+tt*g),et=Math.atan2(z,-V);h.save(),h.translate(d,u),h.rotate(et),h.beginPath(),h.moveTo(0,-f*.17),h.lineTo(-f*.115,f*.13),h.lineTo(0,f*.062),h.lineTo(f*.115,f*.13),h.closePath(),h.lineJoin="round",h.lineWidth=Math.max(2,f*.036),h.strokeStyle=jl,h.stroke(),h.fillStyle=ag,h.fill(),h.restore();const K=-T,Rt=m,_t=f-13,mt=d+K*_t,ht=u+Rt*_t;h.beginPath(),h.arc(mt,ht,8,0,Math.PI*2),h.fillStyle="rgba(6, 9, 13, 0.82)",h.fill(),h.strokeStyle="rgba(255, 255, 255, 0.35)",h.lineWidth=1,h.stroke(),h.fillStyle="#ffffff",h.font=`800 ${Math.round(Math.max(9,Math.min(11,f*.115)))}px -apple-system, "Segoe UI", Roboto, Arial, sans-serif`,h.textAlign="center",h.textBaseline="middle",h.fillText("N",mt,ht+.5),Hl(h,.75,.75,r-1.5,o-1.5,P),h.strokeStyle="rgba(255, 255, 255, 0.26)",h.lineWidth=1.5,h.stroke(),h.restore()}}function ug(i,t,e,n){let s=1/0,r=-1/0,o=1/0,a=-1/0;for(const[l,h]of i.points)l<s&&(s=l),l>r&&(r=l),h<o&&(o=h),h>a&&(a=h);const c=n+i.width/2;return!(r<t-c||s>t+c||a<e-c||o>e+c)}function Gl(i,t,e){return i<t?t:i>e?e:i}const fg=i=>String(i),Jl=i=>Array.isArray(i)?i:[i];class pg{constructor(t,e){this.opts=e,this.root=document.createElement("div"),this.root.className="hud",this.root.dataset.touch=e.isTouch?"true":"false",this.root.innerHTML=`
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
      <div class="subtitle" aria-live="polite"></div>`,t.appendChild(this.root);const n=r=>this.root.querySelector(r);this.speedEl=n(".stat-speed"),this.countEl=n(".stat-count"),this.bannerEl=n(".banner"),this.bannerTitleEl=n(".banner-title"),this.bannerSubEl=n(".banner-sub"),this.subEl=n(".subtitle"),this.locationEl=n(".location");const s=n(".radar-map");this.minimap=new dg(s,e.map,ce.hud.radarRange),n(".menu-btn").addEventListener("click",()=>this.opts.onPause())}opts;root;speedEl;countEl;bannerEl;bannerTitleEl;bannerSubEl;subEl;locationEl;minimap;clock=0;bannerQ=[];bannerCur=null;bannerHideAt=0;bannerNextAt=0;subQ=[];subCur=null;subHideAt=0;subNextAt=0;lastKmh=-1;lastZone="";radarAcc=1;setPlayerCount(t){this.countEl.textContent=String(t)}setPaused(t){this.root.classList.toggle("hud-hidden",t)}banner(t,e=null,n=ce.hud.bannerSeconds*1e3){this.bannerQ.push({title:t,sub:e,ms:n})}subtitle(t,e=ce.hud.subtitleSeconds*1e3){this.subQ.push({parts:Jl(t),ms:e})}fillParts(t,e){if(t.textContent="",!!e)for(const n of Jl(e)){if(typeof n=="string"){t.appendChild(document.createTextNode(n));continue}const s=document.createElement("span");n.accent&&(s.className=`hl hl-${n.accent}`),s.textContent=n.text,t.appendChild(s)}}update(t,e){const n=Math.min(Math.max(t,0),.1);if(this.clock+=n,this.bannerCur)this.clock>=this.bannerHideAt&&(this.bannerCur=null,this.bannerEl.classList.remove("show"),this.bannerNextAt=this.clock+.35);else if(this.bannerQ.length&&this.clock>=this.bannerNextAt){const o=this.bannerQ.shift();this.bannerCur=o,this.bannerTitleEl.textContent=o.title,this.fillParts(this.bannerSubEl,o.sub),this.bannerSubEl.hidden=!o.sub||Array.isArray(o.sub)&&o.sub.length===0,this.bannerEl.classList.add("show"),this.bannerHideAt=this.clock+o.ms/1e3}if(this.subCur)this.clock>=this.subHideAt&&(this.subCur=null,this.subEl.classList.remove("show"),this.subNextAt=this.clock+.25);else if(this.subQ.length&&this.clock>=this.subNextAt){const o=this.subQ.shift();this.subCur=o,this.fillParts(this.subEl,o.parts),this.subEl.classList.add("show"),this.subHideAt=this.clock+o.ms/1e3}const s=Math.round(e.kmh);s!==this.lastKmh&&(this.lastKmh=s,this.speedEl.textContent=fg(s));const r=kd(e.x,e.z);if(r!==this.lastZone&&(this.lastZone=r,this.locationEl.textContent=r,this.locationEl.classList.remove("zone-in"),this.locationEl.offsetWidth,this.locationEl.classList.add("zone-in")),this.radarAcc+=n,this.radarAcc>=1/ce.hud.radarHz){this.radarAcc=0;for(const o of e.peers)this.minimap.addBlip(o.x,o.z,o.color);this.minimap.render(e.x,e.z,e.yaw,e.camYaw)}}dispose(){this.bannerQ.length=0,this.subQ.length=0,this.root.remove()}}const mg=""+new URL("ambiance-desert-1-BfzUOFFp.mp3",import.meta.url).href,Eg=""+new URL("road-footsteps-BeREHudn.mp3",import.meta.url).href,Tg=""+new URL("sand-footsteps-BTKCo34U.mp3",import.meta.url).href,Zl={road:{url:Eg,slots:[[.146,.1],[1.047,.074],[1.844,.051],[2.632,.126],[3.351,.055],[3.989,.144],[5.688,.077],[8.491,.1],[10.299,.06]]},sand:{url:Tg,slots:[[.358,.289],[1.33,.197],[2.156,.064],[3.559,.094],[4.247,.206],[5.067,.102],[5.685,.238],[6.584,.293],[7.457,.146],[8.307,.077],[9.026,.199],[9.77,.181],[10.353,.637],[11.651,.069],[13.686,.192],[14.394,.296],[16.085,.17],[16.872,.145],[17.692,.157],[18.514,.211],[22.551,.1],[22.986,.138],[23.93,.113],[26.855,.071],[29.599,.087],[30.612,.133],[30.981,.099],[31.204,.051],[31.503,.276],[32.773,.271]]}},Rg=.34,gg=.85,Sg=1.4,Pg=2,Mg=45,xg=1.5;function Ug(){const i=typeof localStorage<"u"?localStorage.getItem("gtb-music-volume"):null,t=i==null?.5:Number(i);return Number.isFinite(t)?Math.max(0,Math.min(1,t)):.5}function _g(){let i=null,t=null,e=null,n=null,s=!1,r=!1;const o=new Map,a=new Map;function c(){if(r)return null;if(i)return i;const f=window.AudioContext??window.webkitAudioContext;if(!f)return null;try{i=new f}catch{return null}t=i.createGain(),t.gain.value=Ug(),t.connect(i.destination);const E=i.listener;return E.positionX&&(E.positionX.value=0,E.positionY.value=0,E.positionZ.value=0,E.forwardX.value=0,E.forwardY.value=0,E.forwardZ.value=-1,E.upX.value=0,E.upY.value=1,E.upZ.value=0),i}function l(f){const E=c();if(!E)return Promise.resolve(null);const T=o.get(f);if(T)return Promise.resolve(T);const m=a.get(f);if(m)return m;const p=fetch(f).then(R=>R.arrayBuffer()).then(R=>E.decodeAudioData(R)).then(R=>r?null:(o.set(f,R),R)).catch(()=>null).finally(()=>a.delete(f));return a.set(f,p),p}function h(){return s?0:Rg}function d(){const f=i,E=e;if(!f||!E)return;const T=h(),m=f.currentTime;E.gain.cancelScheduledValues(m),E.gain.setValueAtTime(Math.max(1e-4,E.gain.value),m),E.gain.linearRampToValueAtTime(Math.max(0,T),m+Sg)}async function u(){const f=c();if(!f||n)return;const E=await l(mg);!E||r||!t||n||(n=f.createBufferSource(),n.buffer=E,n.loop=!0,e=f.createGain(),e.gain.value=0,n.connect(e).connect(t),n.start(),d())}return{start(){if(r)return;const f=c();if(f){f.state==="suspended"&&f.resume(),u();for(const E of Object.values(Zl))l(E.url)}},setPaused(f){s!==f&&(s=f,d())},setListener(f,E,T,m,p,R,U,g,y){const _=i;if(!_)return;const v=_.listener,C=_.currentTime;v.positionX?(v.positionX.setTargetAtTime(f,C,.02),v.positionY.setTargetAtTime(E,C,.02),v.positionZ.setTargetAtTime(T,C,.02),v.forwardX.setTargetAtTime(m,C,.02),v.forwardY.setTargetAtTime(p,C,.02),v.forwardZ.setTargetAtTime(R,C,.02),v.upX.setTargetAtTime(U,C,.02),v.upY.setTargetAtTime(g,C,.02),v.upZ.setTargetAtTime(y,C,.02)):(v.setPosition(f,E,T),v.setOrientation(m,p,R,U,g,y))},footstep(f,E,T,m,p){const R=i;if(!R||r||s||!t||R.state!=="running")return;const U=Zl[f],g=o.get(U.url);if(!U||!g)return;const y=U.slots[Math.random()*U.slots.length|0],[_,v]=y,C=Math.min(v,g.duration-_);if(C<=.02)return;const P=R.createBufferSource();P.buffer=g,P.playbackRate.value=.94+Math.random()*.12;const M=R.createGain(),O=R.currentTime,b=gg*(.45+.55*Math.min(1,Math.max(0,(E-.8)/5.5))),L=Math.max(.02,C/P.playbackRate.value-.045);M.gain.setValueAtTime(0,O),M.gain.linearRampToValueAtTime(b,O+.006),M.gain.setValueAtTime(b,O+L),M.gain.linearRampToValueAtTime(0,O+C/P.playbackRate.value);const w=R.createPanner();w.panningModel="HRTF",w.distanceModel="inverse",w.refDistance=Pg,w.maxDistance=Mg,w.rolloffFactor=xg,w.positionX?(w.positionX.value=T,w.positionY.value=m,w.positionZ.value=p):w.setPosition(T,m,p),P.connect(M).connect(w).connect(t),P.start(O,_,C)},dispose(){if(r)return;r=!0;try{n?.stop()}catch{}n?.disconnect(),e?.disconnect(),t?.disconnect();const f=i;i=null,t=null,e=null,n=null,o.clear(),a.clear(),f&&f.close().catch(()=>{})}}}function vg(i,t){try{if(navigator.clipboard?.writeText){navigator.clipboard.writeText(i).then(t,()=>Wl(i,t));return}}catch{}Wl(i,t)}function Wl(i,t){try{const e=document.createElement("textarea");e.value=i,e.setAttribute("readonly",""),e.style.cssText="position:fixed;left:-999px;top:0;opacity:0",document.body.appendChild(e),e.select();const n=document.execCommand("copy");e.remove(),n&&t()}catch{}}const Dg={old:[207,189,157],bazaar:[211,186,152],dense:[208,192,166],midrise:[205,192,171],modern:[201,193,176],civic:[206,195,173],villa:[198,188,158],park:[150,181,123],airport:[189,188,179]};function yg(i,t,e){const n=Xe(t),s=Math.abs(i-n);if(s<je*.98){const d=un(je*.98,je*.3,s);return[Math.round(132+-80*d),Math.round(186+-58*d),Math.round(204+-40*d)]}const r=Vs(i*7e-4+2,t*7e-4-4,e+11,3);let o=202+(r-.5)*24,a=189+(r-.5)*20,c=158+(r-.5)*16;if(s<je+60){const d=un(je+60,je*.98,s);o+=(214-o)*d,a+=(201-a)*d,c+=(167-c)*d}let l=0,h=null;for(const d of An){const u=i-d.x,f=t-d.z;if(Math.abs(u)>d.radius||Math.abs(f)>d.radius)continue;const E=Math.hypot(u,f);if(E>d.radius)continue;const T=un(d.radius,d.radius*.9,E);T>l&&(l=T,h=Dg[d.style]??[180,165,142])}return h&&(o+=(h[0]-o)*l*.9,a+=(h[1]-a)*l*.9,c+=(h[2]-c)*l*.9),[Math.round(o),Math.round(a),Math.round(c)]}const Gr=1,Jr=64,kg="#0b1116",Ng="rgba(40, 32, 20, 0.65)",Tn='-apple-system, "Segoe UI", Roboto, Arial, sans-serif',Be=256,Og="#cabf9e",Ag="#cfc09e",Cg="rgba(94, 82, 63, 0.55)",bg="#f0e9d9",Qg="#d9caa6",zg="rgba(58, 48, 36, 0.62)",Yl={highway:"#f5e3ac",ring:"#f5e3ac",arterial:"#f8f3e6",street:"#f0e9d9",alley:"#f0e9d9",bridge:"#f6efdf",runway:"#dedcd2",path:"#d9c8a4"},Xl=["path","alley","street","arterial","highway","ring","runway","bridge"],wg=[[1.02,"#90becd"],[.94,"#6caac2"],[.8,"#4f95b3"],[.58,"#3f86a7"]],Fg=["#c4b79e","#bcae94","#b3a388","#a59479"],Lg="rgba(70, 56, 38, 0.5)",Ig="rgba(96, 136, 74, 0.8)",Bg="rgba(64, 52, 34, 0.09)",Vg="rgba(16, 12, 6, 0.88)",Kl="rgba(252, 247, 234, 0.94)",jg=.16,Hg=8,Gg=i=>`#${(i&16777215).toString(16).padStart(6,"0")}`,Vn=(i,t,e)=>i<t?t:i>e?e:i;function gc(i,t,e){return Math.max(1e-5,Math.min((i-28)/(2*e),(t-28)/(2*e)))}function Wa(i,t,e,n){const s=Vn(i.zoom,Gr,Jr),r=gc(t,e,n)*s,o=Math.max(0,n-t/2/r),a=Math.max(0,n-e/2/r);return{zoom:s,cx:Vn(i.cx,-o,o),cz:Vn(i.cz,-a,a)}}let Ln=null;function Jg(i,t,e,n,s,r){if(!i.terrain||typeof document>"u")return null;const o=i.half;if(Ln&&Math.abs(Ln.scale-t)<1e-9&&e>=Ln.x0-.5&&s<=Ln.x1+.5&&n>=Ln.z0-.5&&r<=Ln.z1+.5)return Ln;const c=Vn(e-(s-e)*.35,-o,o),l=Vn(s+(s-e)*.35,-o,o),h=Vn(n-(r-n)*.35,-o,o),d=Vn(r+(r-n)*.35,-o,o),u=Math.max(1,l-c),f=Math.max(1,d-h),E=160,T=Math.max(8,Math.round(u>=f?E:E*u/f)),m=Math.max(8,Math.round(f>=u?E:E*f/u)),p=document.createElement("canvas");p.width=T,p.height=m;const R=p.getContext("2d");if(!R)return null;const U=R.createImageData(T,m),g=U.data,y=i.terrain.seed;for(let _=0;_<m;_++){const v=h+(_+.5)/m*f;for(let C=0;C<T;C++){const P=c+(C+.5)/T*u,[M,O,b]=yg(P,v,y),L=(_*T+C)*4;g[L]=M,g[L+1]=O,g[L+2]=b,g[L+3]=255}}return R.putImageData(U,0,0),Ln={canvas:p,x0:c,z0:h,x1:l,z1:d,scale:t},Ln}const Fs=new Map,Wo=new Set;function $l(i,t,e){return Fs.get(`${i}:${t},${e}`)??null}function Zg(i,t,e){const n=i.terrain;if(!n)return{features:null,generated:!1};const s=n.seed,r=`${s}:${t},${e}`,o=Fs.get(r);if(o)return{features:o,generated:!1};if(Wo.has(r))return{features:null,generated:!1};Wo.add(r);const a=FT(n,t,e,s);return Wo.delete(r),Fs.size>4e3&&Fs.clear(),Fs.set(r,a),{features:a,generated:!0}}const ql=new WeakMap;function th(i){let t=ql.get(i);if(!t){let e=1/0,n=-1/0,s=1/0,r=-1/0;for(const[o,a]of i.points)o<e&&(e=o),o>n&&(n=o),a<s&&(s=a),a>r&&(r=a);t=[e,n,s,r],ql.set(i,t)}return t}function Wg(i){const t=[250,500,1e3,2e3,5e3,1e4,2e4];for(const e of t)if(e*i>=70)return e;return 2e4}function Yg(i){const t=[[2e4,"20 km"],[1e4,"10 km"],[5e3,"5 km"],[2e3,"2 km"],[1e3,"1 km"],[500,"500 m"],[200,"200 m"],[100,"100 m"],[50,"50 m"],[20,"20 m"]];for(const[e,n]of t){const s=e*i;if(s<=190)return{label:n,px:s}}return{label:"20 m",px:20*i}}function Xg(i,t,e){const n=i.getContext("2d");if(!n)return;const s=i.clientWidth,r=i.clientHeight;if(s<8||r<8)return;const o=Math.min(window.devicePixelRatio||1,2),a=Math.round(s*o),c=Math.round(r*o);(i.width!==a||i.height!==c)&&(i.width=a,i.height=c),n.setTransform(o,0,0,o,0,0),n.globalAlpha=1,n.setLineDash([]),n.imageSmoothingEnabled=!0,n.lineJoin="round",n.lineCap="round",n.clearRect(0,0,s,r),n.fillStyle=kg,n.fillRect(0,0,s,r);const l=t.half,h=Wa({cx:e.camera?.cx??0,cz:e.camera?.cz??0,zoom:e.camera?.zoom??1},s,r,l),d=h.zoom,u=gc(s,r,l)*d,f=s/2,E=r/2,T=D=>f+(D-h.cx)*u,m=D=>E+(D-h.cz)*u,p=h.cx-f/u,R=h.cx+f/u,U=h.cz-E/u,g=h.cz+E/u,y=(D,B,Z)=>{const $=T(D),it=m(B);return $>=-Z&&$<=s+Z&&it>=-Z&&it<=r+Z},_=(D,B,Z,$,it)=>!(B<p-it||D>R+it||$<U-it||Z>g+it);n.save(),n.beginPath(),n.rect(T(-l),m(-l),2*l*u,2*l*u),n.clip();const v=t.terrain,C=v?Jg(t,u,p,U,R,g):null;if(v&&C)n.imageSmoothingEnabled=!0,n.drawImage(C.canvas,T(C.x0),m(C.z0),(C.x1-C.x0)*u,(C.z1-C.z0)*u);else{n.fillStyle=Og,n.fillRect(T(-l),m(-l),2*l*u,2*l*u);for(const D of t.districts)_(D.x-D.radius,D.x+D.radius,D.z-D.radius,D.z+D.radius,0)&&(n.fillStyle=D.style==="park"?"#96b57b":D.style==="airport"?"#bdbcb2":Ag,n.beginPath(),n.arc(T(D.x),m(D.z),D.radius*u,0,Math.PI*2),n.fill())}for(const D of t.districts){if(!fc(D)||D.style==="airport")continue;const B=D.radius*.93;if(!_(D.x-B,D.x+B,D.z-B,D.z+B,0))continue;const Z=D.style==="park"?D.block*1.7:D.block,$=dc(D.style)*u,it=Math.cos(D.angle),gt=Math.sin(D.angle);let N=1/0,Tt=-1/0,pt=1/0,rt=-1/0;for(const[ft,Vt]of[[p,U],[R,U],[R,g],[p,g]]){const se=ft-D.x,re=Vt-D.z,k=se*it+re*gt,S=-se*gt+re*it;k<N&&(N=k),k>Tt&&(Tt=k),S<pt&&(pt=S),S>rt&&(rt=S)}n.save(),n.beginPath(),n.arc(T(D.x),m(D.z),B*u,0,Math.PI*2),n.clip(),n.beginPath(),n.rect(Math.max(0,T(p)),Math.max(0,m(U)),Math.min(s,T(R))-Math.max(0,T(p)),Math.min(r,m(g))-Math.max(0,m(U))),n.clip();const st=()=>{n.beginPath();for(const ft of[0,1]){const Vt=ft===0?pt:N,se=ft===0?rt:Tt,re=Math.ceil(Vt/Z),k=Math.floor(se/Z);for(let S=re;S<=k;S++){const j=S*Z;let q,at,nt,At;ft===0?(q=D.x+N*it-j*gt,at=D.z+N*gt+j*it,nt=D.x+Tt*it-j*gt,At=D.z+Tt*gt+j*it):(q=D.x+j*it-pt*gt,at=D.z+j*gt+pt*it,nt=D.x+j*it-rt*gt,At=D.z+j*gt+rt*it),n.moveTo(T(q),m(at)),n.lineTo(T(nt),m(At))}}},Ot=Math.max(.55,$);$>=1.2&&(st(),n.strokeStyle=Cg,n.lineWidth=Ot+Math.max(1.1,$*.16),n.stroke()),st(),n.strokeStyle=D.style==="park"?Qg:bg,n.globalAlpha=$<1?.62:1,n.lineWidth=Ot,n.stroke(),n.globalAlpha=1,n.restore()}let P=!1;if(v&&u>=jg){const D=Math.max(Math.floor(-l/Be),Math.floor(p/Be)),B=Math.min(Math.floor(l/Be),Math.floor(R/Be)),Z=Math.max(Math.floor(-l/Be),Math.floor(U/Be)),$=Math.min(Math.floor(l/Be),Math.floor(g/Be)),it=[];for(let rt=Z;rt<=$;rt++)for(let st=D;st<=B;st++){const Ot=(st+.5)*Be-h.cx,ft=(rt+.5)*Be-h.cz;it.push([st,rt,Ot*Ot+ft*ft])}it.sort((rt,st)=>rt[2]-st[2]);let gt=Hg;const N=[];for(const[rt,st]of it){let Ot=$l(v.seed,rt,st);if(!Ot)if(gt>0){const ft=Zg(t,rt,st);Ot=ft.features,ft.generated&&gt--}else P=!0;Ot&&N.push([rt,st])}const Tt=[],pt=[[],[],[],[]];for(const[rt,st]of N){const Ot=$l(v.seed,rt,st);if(!Ot)continue;const ft=rt*Be-12,Vt=rt*Be+Be+12,se=st*Be-12,re=st*Be+Be+12;if(!_(ft,Vt,se,re,30))continue;for(const S of Ot.footprints){const j=T(S.x),q=m(S.z),at=Math.cos(S.rot),nt=Math.sin(S.rot),At=S.w*.5*u,dt=S.d*.5*u;if(At<.35||dt<.35)continue;const Ct=At*at,bt=At*nt,ut=-dt*nt,xt=dt*at,Gt=Math.abs(Ct)+Math.abs(ut)+6;if(j<-Gt||j>s+Gt||q<-Math.abs(bt)-Math.abs(xt)-6||q>r+Math.abs(bt)+Math.abs(xt)+6)continue;const Ft=S.height<12?0:S.height<22?1:S.height<40?2:3;pt[Ft].push(j+Ct+ut,q+bt+xt,j-Ct+ut,q-bt+xt,j-Ct-ut,q-bt-xt,j+Ct-ut,q+bt-xt)}const k=Math.max(1,3*u);for(const S of Ot.trees){const j=T(S.x),q=m(S.z);j<-6||j>s+6||q<-6||q>r+6||Tt.push(j,q,k*(.82+S.scale*.25))}}if(Tt.length){n.beginPath();for(let rt=0;rt<Tt.length;rt+=3){const st=Tt[rt],Ot=Tt[rt+1],ft=Tt[rt+2];n.moveTo(st+ft,Ot),n.arc(st,Ot,ft,0,Math.PI*2)}n.fillStyle=Ig,n.fill()}for(let rt=0;rt<4;rt++){const st=pt[rt];if(st.length){n.beginPath();for(let Ot=0;Ot<st.length;Ot+=8)n.moveTo(st[Ot],st[Ot+1]),n.lineTo(st[Ot+2],st[Ot+3]),n.lineTo(st[Ot+4],st[Ot+5]),n.lineTo(st[Ot+6],st[Ot+7]),n.closePath();n.fillStyle=Fg[rt],n.fill(),n.strokeStyle=Lg,n.lineWidth=.7,n.stroke()}}}{const D=Math.max(-l,U-t.riverHalf*3),B=Math.min(l,g+t.riverHalf*3);if(B>D){const Z=Math.max(3,8/u);for(const[$,it]of wg){n.beginPath();let gt=D,N=!0;for(;;){const Tt=t.tigrisX(gt);if(N?(n.moveTo(T(Tt),m(gt)),N=!1):n.lineTo(T(Tt),m(gt)),gt>=B)break;gt=Math.min(B,gt+Z)}n.strokeStyle=it,n.lineWidth=Math.max(1,t.riverHalf*2*u*$),n.stroke()}}}const M=[...t.mainRoads].sort((D,B)=>Xl.indexOf(D.kind)-Xl.indexOf(B.kind)),O=[];for(const D of M){const[B,Z,$,it]=th(D);_(B,Z,$,it,D.width+8)&&O.push(D)}const b=D=>{n.beginPath(),n.moveTo(T(D.points[0][0]),m(D.points[0][1]));for(let B=1;B<D.points.length;B++)n.lineTo(T(D.points[B][0]),m(D.points[B][1]))};for(const D of O){const B=Math.max(.9,D.width*u);b(D),n.strokeStyle=zg,n.lineWidth=B+(B<1.5?1:Math.max(1.6,B*.2)),n.stroke()}for(const D of O){const B=Math.max(.9,D.width*u);b(D),n.strokeStyle=Yl[D.kind]??Yl.street,n.lineWidth=B,n.stroke()}for(const D of O){const B=D.width*u;if(D.kind==="path"){B>=3&&(b(D),n.setLineDash([Math.max(3,5*u),Math.max(3,4*u)]),n.strokeStyle="rgba(122, 100, 68, 0.55)",n.lineWidth=Math.max(.7,Math.min(1.2,.5*u)),n.stroke(),n.setLineDash([]));continue}if(D.kind==="runway"){B>=8&&(b(D),n.setLineDash([Math.max(5,22*u),Math.max(5,18*u)]),n.strokeStyle="rgba(255, 255, 255, 0.9)",n.lineWidth=Math.max(1,Math.min(3,.9*u)),n.stroke(),n.setLineDash([]));continue}if(D.kind==="highway"||D.kind==="ring"){B>=4.5&&(b(D),n.setLineDash([Math.max(4,.9*u*12),Math.max(4,.9*u*9)]),n.strokeStyle="rgba(148, 110, 52, 0.55)",n.lineWidth=Math.max(.9,Math.min(2.4,.45*u)),n.stroke(),n.setLineDash([]));continue}D.kind==="arterial"&&B>=6&&(b(D),n.setLineDash([Math.max(3,3*u),Math.max(3,4*u)]),n.strokeStyle="rgba(128, 106, 72, 0.42)",n.lineWidth=Math.max(.7,Math.min(1.6,.35*u)),n.stroke(),n.setLineDash([]))}for(const D of t.landmarks){const B=D.reserve;if(!B)continue;const Z=B*.42*u;if(Z<2.5)continue;const $=T(D.x),it=m(D.z);$<-Z||$>s+Z||it<-Z||it>r+Z||(n.beginPath(),n.arc($,it,Z,0,Math.PI*2),n.fillStyle="rgba(232, 198, 132, 0.34)",n.fill(),n.strokeStyle="rgba(122, 88, 38, 0.55)",n.lineWidth=1.1,n.stroke())}{const D=t.spawn;y(D.x,D.z,40)&&(n.beginPath(),n.arc(T(D.x),m(D.z),Math.max(4,18*u),0,Math.PI*2),n.fillStyle="rgba(255, 180, 77, 0.3)",n.fill(),n.strokeStyle="rgba(214, 132, 30, 0.95)",n.lineWidth=1.6,n.stroke())}{const D=Wg(u);n.strokeStyle=Bg,n.lineWidth=1;const B=Math.ceil(-l/D)*D,Z=Math.max(0,m(-l)),$=Math.min(r,m(l)),it=Math.max(0,T(-l)),gt=Math.min(s,T(l));n.beginPath();for(let N=B;N<=l;N+=D){const Tt=T(N),pt=m(N);Tt>=it&&Tt<=gt&&(n.moveTo(Tt,Z),n.lineTo(Tt,$)),pt>=Z&&pt<=$&&(n.moveTo(it,pt),n.lineTo(gt,pt))}n.stroke()}n.restore(),n.strokeStyle=Ng,n.lineWidth=1.2,n.strokeRect(T(-l)-.5,m(-l)-.5,2*l*u+1,2*l*u+1);const L=[],w=(D,B,Z,$)=>L.push({x0:D,y0:B,x1:Z,y1:$}),J=(D,B,Z,$)=>{if(D<4||B<4||Z>s-4||$>r-4)return!0;for(const it of L)if(D<it.x1&&Z>it.x0&&B<it.y1&&$>it.y0)return!0;return!1},G=(D,B,Z,$,it,gt,N)=>{n.textAlign=$,n.textBaseline="middle",n.lineJoin="round",n.lineWidth=N,n.strokeStyle=gt,n.strokeText(D,B,Z),n.fillStyle=it,n.fillText(D,B,Z)},tt=T(e.x),z=m(e.z),V=18,et=Vn(tt,V,s-V),K=Vn(z,V,r-V);w(et-9,K-10,et+9,K+8);const Rt=[];for(const D of e.peers){if(!y(D.x,D.z,30))continue;const B=T(D.x),Z=m(D.z);if(n.beginPath(),n.arc(B,Z,4.6,0,Math.PI*2),n.fillStyle=Gg(D.color),n.fill(),n.lineWidth=1.6,n.strokeStyle=Vg,n.stroke(),w(B-6,Z-6,B+6,Z+6),D.name){n.font=`700 10.5px ${Tn}`;const $=n.measureText(D.name).width;let it=B,gt=Z-11,N="center",Tt=B-$/2-4,pt=B+$/2+4,rt=gt-7,st=gt+7;Tt<4?(it=B+9,N="left",Tt=it-3,pt=it+$+3,gt=Z,rt=gt-7,st=gt+7):pt>s-4&&(it=B-9,N="right",Tt=it-$-3,pt=it+3,gt=Z,rt=gt-7,st=gt+7),J(Tt,rt,pt,st)&&(it=B,N="center",gt=Z+12,Tt=B-$/2-4,pt=B+$/2+4,rt=gt-7,st=gt+7),J(Tt,rt,pt,st)||(w(Tt,rt,pt,st),Rt.push({x:it,y:gt,name:D.name}),n.font=`700 10.5px ${Tn}`,G(D.name,it,gt,N,"#ffffff","rgba(8, 10, 8, 0.9)",3))}}const _t=d>=2.2;n.font=`700 9.5px ${Tn}`;for(const D of t.landmarks){if(!y(D.x,D.z,24))continue;const B=T(D.x),Z=m(D.z);if(B<8||B>s-8||Z<8||Z>r-8)continue;const $=d>=6?4.2:d>=2.2?3.4:2.6;if(n.beginPath(),n.arc(B,Z,$,0,Math.PI*2),n.fillStyle="#f2c463",n.fill(),n.lineWidth=1.2,n.strokeStyle="rgba(48, 34, 12, 0.92)",n.stroke(),!_t)continue;const it=D.label??D.name;n.font=`700 9.5px ${Tn}`;const gt=n.measureText(it).width,N=5,Tt=7,pt=[{x:B+$+4,y:Z,align:"left"},{x:B-$-4,y:Z,align:"center"},{x:B,y:Z-$-9,align:"center"},{x:B,y:Z+$+10,align:"center"}];let rt=!1;for(let st=0;st<pt.length&&!rt;st++){const Ot=pt[st];let ft,Vt,se,re="center";st===0?(se=Ot.x,ft=Ot.x-2,Vt=Ot.x+gt+2,re="left"):st===1?(se=B-$-4,ft=se-gt-2,Vt=se+2,re="right"):(se=B,ft=B-gt/2-N,Vt=B+gt/2+N,re="center");const k=Ot.y-Tt,S=Ot.y+Tt;J(ft,k,Vt,S)||(w(ft,k,Vt,S),n.font=`700 9.5px ${Tn}`,G(it,se,Ot.y,re,"rgba(54, 38, 14, 0.96)","rgba(250, 244, 228, 0.92)",3),rt=!0)}}if(d<=10){const D=Math.round(Math.max(9,Math.min(12.5,s*.017)));n.font=`800 ${D}px ${Tn}`;for(const B of t.districts){if(!y(B.x,B.z,70))continue;const Z=T(B.x),$=m(B.z),it=B.name.toUpperCase(),gt=n.measureText(it).width,N=Z-gt/2-6,Tt=Z+gt/2+6,pt=$-D/2-4,rt=$+D/2+4;Z<24||Z>s-24||$<14||$>r-14||J(N,pt,Tt,rt)||(w(N,pt,Tt,rt),n.font=`800 ${D}px ${Tn}`,G(it,Z,$,"center","rgba(255, 252, 242, 0.96)","rgba(34, 26, 14, 0.88)",3.2))}}if(u>=.06){const D=[];for(const Z of t.mainRoads){if(Z.kind==="path"||Z.kind==="alley"||Z.kind==="street"||!Z.name)continue;const[$,it,gt,N]=th(Z);if(!_($,it,gt,N,0))continue;let Tt=null;for(const[pt,rt]of Z.points){const st=T(pt),Ot=m(rt);if(st<50||st>s-50||Ot<40||Ot>r-40)continue;const ft=(st-f)**2+(Ot-E)**2;(!Tt||ft<Tt.d2)&&(Tt={x:pt,z:rt,d2:ft})}Tt&&D.push({text:Z.name.toUpperCase(),x:Tt.x,z:Tt.z,d2:Tt.d2})}D.sort((Z,$)=>Z.d2-$.d2);let B=0;n.font=`700 9px ${Tn}`;for(const Z of D){if(B>=10)break;const $=T(Z.x),it=m(Z.z),gt=n.measureText(Z.text).width,N=$-gt/2-5,Tt=$+gt/2+5,pt=it-7,rt=it+7;$>f-90&&$<f+90&&it>E-70&&it<E+70||J(N,pt,Tt,rt)||(w(N,pt,Tt,rt),n.font=`700 9px ${Tn}`,G(Z.text,$,it,"center","rgba(84, 64, 34, 0.95)","rgba(250, 244, 228, 0.9)",2.6),B++)}}{const D=et!==tt||K!==z,B=Math.sin(e.yaw),Z=Math.cos(e.yaw);n.save(),n.translate(et,K),n.globalAlpha=D?.82:1,n.rotate(Math.atan2(B,-Z)),n.beginPath(),n.moveTo(0,-11),n.lineTo(-7.5,8),n.lineTo(0,3.8),n.lineTo(7.5,8),n.closePath(),n.lineJoin="round",n.lineWidth=2.6,n.strokeStyle="rgba(10, 10, 10, 0.92)",n.stroke(),n.fillStyle="#ffffff",n.fill(),n.restore(),n.globalAlpha=1}n.beginPath(),n.arc(s-24,24,12,0,Math.PI*2),n.fillStyle="rgba(8, 11, 9, 0.86)",n.fill(),n.strokeStyle="rgba(255, 255, 255, 0.35)",n.lineWidth=1,n.stroke(),n.fillStyle="#ffffff",n.font=`800 11px ${Tn}`,n.textAlign="center",n.textBaseline="middle",n.fillText("N",s-24,24.5);const mt=Yg(u),ht=18,Q=r-18;return n.lineJoin="miter",n.strokeStyle=Kl,n.lineWidth=4,n.beginPath(),n.moveTo(ht,Q-5),n.lineTo(ht,Q),n.lineTo(ht+mt.px,Q),n.lineTo(ht+mt.px,Q-5),n.stroke(),n.strokeStyle="rgba(30, 24, 14, 0.92)",n.lineWidth=2,n.beginPath(),n.moveTo(ht,Q-5),n.lineTo(ht,Q),n.lineTo(ht+mt.px,Q),n.lineTo(ht+mt.px,Q-5),n.stroke(),n.font=`800 10.5px ${Tn}`,G(mt.label,ht+mt.px+8,Q-3,"left","rgba(30, 24, 14, 0.95)",Kl,3),n.strokeStyle="rgba(255, 255, 255, 0.16)",n.lineWidth=1,n.strokeRect(.5,.5,s-1,r-1),{zoom:d,scale:u,pending:P}}const bs=[{id:"map",label:"Map"},{id:"brief",label:"Brief"},{id:"stats",label:"Stats"},{id:"settings",label:"Settings"},{id:"game",label:"Game"},{id:"room",label:"Room"}],Yo=["performance","balanced","high"],Xo={performance:"Performance",balanced:"Balanced",high:"High"},js=i=>String(i).padStart(2,"0"),eh=i=>`#${(i&16777215).toString(16).padStart(6,"0")}`;function Kg(i){const t=Math.max(0,Math.floor(i)),e=Math.floor(t/3600),n=Math.floor(t%3600/60),s=t%60;return e>0?`${e}:${js(n)}:${js(s)}`:`${n}:${js(s)}`}function nh(i){return i>=1e3?`${(i/1e3).toFixed(2)} km`:`${i.toFixed(1)} m`}function Si(i){return i==="solo"?"Solo Patrol":i==="host"?"Hosting a Room":"Joined a Room"}function Bt(i,t,e){const n=document.createElement(i);return t&&(n.className=t),e!==void 0&&(n.textContent=e),n}function Wt(i,...t){for(const e of t)e==null||e===!1||i.appendChild(typeof e=="string"?document.createTextNode(e):e)}class $g{constructor(t,e){this.opts=e,this.root=Bt("div","pause"),this.root.hidden=!0,this.root.dataset.touch=e.isTouch?"true":"false",this.root.setAttribute("role","dialog"),this.root.setAttribute("aria-modal","true"),this.root.setAttribute("aria-label","Pause menu");const n=Bt("div","pause-inner"),s=Bt("header","pause-head"),r=Bt("h1","pause-title","Grand Theft Baghdad"),o=Bt("div","pause-player"),a=Bt("div","pp-text");this.nameEl=Bt("strong","pp-name",e.playerName.toUpperCase()),this.timeEl=Bt("span","pp-time"),this.metaEl=Bt("span","pp-meta"),Wt(a,this.nameEl,this.timeEl,this.metaEl),this.avatarEl=Bt("div","pp-avatar"),this.avatarEl.setAttribute("aria-hidden","true");const c=e.playerName.trim().split(/\s+/).map(E=>E[0]??"").join("").slice(0,2).toUpperCase()||"P";this.avatarEl.textContent=c,Wt(o,a,this.avatarEl),Wt(s,r,o);const l=Bt("nav","pause-tabs");l.setAttribute("role","tablist"),l.setAttribute("aria-label","Pause menu sections");const h=Bt("button","ptab-arrow","‹");h.type="button",h.dataset.tabArrow="-1",h.setAttribute("aria-label","Previous section");const d=Bt("button","ptab-arrow","›");d.type="button",d.dataset.tabArrow="1",d.setAttribute("aria-label","Next section"),this.tabsEl=Bt("div","ptabs");for(const E of bs){const T=Bt("button","ptab",E.label);T.type="button",T.setAttribute("role","tab"),T.dataset.tab=E.id,T.textContent=E.label,this.tabsEl.appendChild(T)}Wt(l,h,this.tabsEl,d),this.bodyEl=Bt("div","pause-body"),this.listEl=Bt("aside","pause-list"),this.listEl.setAttribute("role","listbox"),this.listEl.setAttribute("aria-label","Menu rows"),this.detailEl=Bt("section","pause-detail"),this.detailEl.setAttribute("role","tabpanel"),Wt(this.bodyEl,this.listEl,this.detailEl);const u=Bt("footer","pause-foot");this.hintsEl=Bt("div","pause-hints"),this.updateHints();const f=Bt("button","pause-resume");f.type="button",f.dataset.action="resume",Wt(f,document.createTextNode("Resume"),Bt("kbd","","Esc")),this.noteEl=Bt("div","pause-note"),this.noteEl.setAttribute("role","status"),Wt(u,this.hintsEl,this.noteEl,f),Wt(n,s,l,this.bodyEl,u),this.root.appendChild(n),t.appendChild(this.root),this.root.addEventListener("click",this.onClick),window.addEventListener("keydown",this.onKey,!0),window.addEventListener("resize",this.onResize)}opts;root;listEl;detailEl;bodyEl;tabsEl;nameEl;timeEl;metaEl;avatarEl;noteEl;hintsEl;visible=!1;tab="map";selected={map:0,brief:0,stats:0,settings:0,game:0,room:0};frame=null;rows=[];noteTimer=0;mapRaf=0;padRaf=0;padPrev=[];mapCam={cx:0,cz:0,zoom:1};mapPointers=new Map;mapGesture=null;mapLastTap={t:0,x:0,y:0};get isOpen(){return this.visible}open(){this.visible||(this.visible=!0,this.root.hidden=!1,this.refreshHeader(),this.render(),this.startPad())}close(){this.visible&&(this.visible=!1,this.root.hidden=!0,this.stopPad(),cancelAnimationFrame(this.mapRaf),this.mapPointers.clear(),this.mapGesture=null,this.mapLastTap.t=0,this.clearNote())}refresh(){this.visible&&(this.refreshHeader(),this.render())}dispose(){this.close(),this.root.removeEventListener("click",this.onClick),window.removeEventListener("keydown",this.onKey,!0),window.removeEventListener("resize",this.onResize),this.noteTimer&&window.clearTimeout(this.noteTimer),this.root.remove()}refreshHeader(){const t=this.opts.getFrame();this.frame=t;const e=new Date,n=e.toLocaleDateString("en-US",{weekday:"long"}).toUpperCase(),s=`${js(e.getHours())}:${js(e.getMinutes())}`;this.timeEl.textContent=`${n} ${s}`,this.metaEl.textContent=t.mode==="solo"?"FREE ROAM · SOLO":`${t.mode==="host"?"HOSTING":"JOINED"} · ${t.code||"ROOM"}`;const r=t.players.find(o=>o.me);this.avatarEl.style.setProperty("--pcolor",eh(r?.color??3046763))}rowsFor(t,e){switch(t){case"map":return[];case"brief":return[{id:"free",label:"Free Roam",value:e.zone},{id:"controls",label:"Controls"},{id:"host",label:"Hosting & Joining"}];case"stats":return[{id:"general",label:"General"},{id:"exploration",label:"Exploration"},{id:"session",label:"Session"}];case"settings":return[{id:"quality",label:"Graphics Quality",value:Xo[e.quality]},{id:"sensitivity",label:"Camera Sensitivity",value:`${e.sensitivity.toFixed(1)}×`}];case"game":return[{id:"resume",label:"Resume Game"},{id:"respawn",label:"Respawn at Tahrir Plaza"},{id:"camera",label:"Reset Camera"},{id:"exit",label:"Exit to Main Menu",danger:!0}];case"room":return e.mode==="solo"?[{id:"solo",label:"Solo Session"},{id:"players",label:"Players",value:"1"},{id:"connection",label:"Connection",value:"Local"}]:[{id:"copy",label:"Copy Room Code",value:e.code},{id:"players",label:"Players",value:String(e.players.length)},{id:"connection",label:"Connection",value:e.mode==="host"?"Hosting":"Joined"}]}}rowIdAt(t,e){return this.rowsFor(t,this.frame??this.opts.getFrame())[e]?.id??""}render(){if(!this.visible)return;this.mapPointers.clear(),this.mapGesture=null;const t=this.opts.getFrame();this.frame=t,this.refreshHeader(),this.updateHints();for(const s of this.tabsEl.querySelectorAll(".ptab")){const r=s.dataset.tab===this.tab;s.classList.toggle("active",r),s.setAttribute("aria-selected",r?"true":"false")}this.rows=this.rowsFor(this.tab,t);const e=this.rows.length>0,n=Math.max(0,Math.min(this.selected[this.tab],this.rows.length-1));this.selected[this.tab]=n,this.bodyEl.classList.toggle("no-list",!e),this.bodyEl.dataset.tab=this.tab,this.listEl.hidden=!e,this.listEl.textContent="",this.rows.forEach((s,r)=>{const o=Bt("button",`prow${r===n?" selected":""}${s.danger?" danger":""}`);o.type="button",o.setAttribute("role","option"),o.setAttribute("aria-selected",r===n?"true":"false"),o.dataset.row=s.id,o.style.setProperty("--i",String(r)),Wt(o,Bt("span","prow-label",s.label)),s.value&&Wt(o,Bt("span","prow-val",s.value)),this.listEl.appendChild(o)}),this.detailEl.textContent="",this.detailEl.appendChild(this.detailFor(this.tab,this.rows[n]?.id??"",t)),this.tab==="map"&&(cancelAnimationFrame(this.mapRaf),this.mapRaf=requestAnimationFrame(()=>this.drawMap()))}updateHints(){this.hintsEl&&(this.opts.isTouch?this.hintsEl.innerHTML=this.tab==="map"?"<span>Drag the map to pan · pinch or double-tap to zoom · buttons on the right</span>":"<span>Tap a tab or row to choose · drag inside the panel to scroll</span>":this.hintsEl.innerHTML=this.tab==="map"?"<span><kbd>Drag</kbd> Pan</span><span><kbd>Wheel</kbd> / <kbd>+</kbd><kbd>−</kbd> Zoom</span><span><kbd>Arrows</kbd> Pan</span><span><kbd>C</kbd> Centre on me</span><span><kbd>R</kbd> Whole city</span><span><kbd>Q</kbd><kbd>E</kbd> Tabs</span><span><kbd>Esc</kbd> Back</span>":"<span><kbd>↑</kbd><kbd>↓</kbd> Select</span><span><kbd>←</kbd><kbd>→</kbd> Tabs / Adjust</span><span><kbd>Enter</kbd> Choose</span><span><kbd>Esc</kbd> Back</span>")}requestMapDraw(){cancelAnimationFrame(this.mapRaf),this.mapRaf=requestAnimationFrame(()=>this.drawMap())}drawMap(){if(!this.visible||this.tab!=="map")return;const t=this.detailEl.querySelector("canvas.pause-map"),e=this.frame??this.opts.getFrame();if(!t)return;const n=Xg(t,this.opts.map,{x:e.x,z:e.z,yaw:e.yaw,peers:e.peers,camera:{...this.mapCam}});n&&(this.updateZoomBadge(n.zoom),n.pending&&this.requestMapDraw())}mapCanvas(){return!this.visible||this.tab!=="map"?null:this.detailEl.querySelector("canvas.pause-map")}mapMetrics(t){const e=t.clientWidth,n=t.clientHeight,s=gc(e,n,this.opts.map.half);return{cssW:e,cssH:n,base:s,scale:s*this.mapCam.zoom}}updateZoomBadge(t=this.mapCam.zoom){const e=this.detailEl.querySelector(".pmap-zoom");e&&(e.textContent=`${t<10?t.toFixed(1):Math.round(t)}×`)}applyMapCam(t,e){const n=e??this.mapCanvas();if(!n){this.mapCam={zoom:Math.max(Gr,Math.min(Jr,t.zoom)),cx:t.cx,cz:t.cz};return}this.mapCam=Wa(t,n.clientWidth,n.clientHeight,this.opts.map.half),this.updateZoomBadge(),this.requestMapDraw()}zoomBy(t,e,n,s){const r=s??this.mapCanvas();if(!r)return;const{cssW:o,cssH:a,base:c}=this.mapMetrics(r),l=r.getBoundingClientRect(),h=e===void 0?o/2:e-l.left,d=n===void 0?a/2:n-l.top,u=c*this.mapCam.zoom,f=Math.max(Gr,Math.min(Jr,this.mapCam.zoom*t));if(Math.abs(f-this.mapCam.zoom)<1e-5)return;const E=c*f,T=this.mapCam.cx+(h-o/2)/u,m=this.mapCam.cz+(d-a/2)/u;this.applyMapCam({zoom:f,cx:T-(h-o/2)/E,cz:m-(d-a/2)/E},r)}panViewPixels(t,e){const n=this.mapCanvas();if(!n)return;const{scale:s}=this.mapMetrics(n);this.applyMapCam({cx:this.mapCam.cx+t/s,cz:this.mapCam.cz+e/s,zoom:this.mapCam.zoom},n)}centerOnPlayer(){const t=this.frame??this.opts.getFrame();this.applyMapCam({cx:t.x,cz:t.z,zoom:Math.max(this.mapCam.zoom,6)})}resetMapView(){this.applyMapCam({cx:0,cz:0,zoom:1})}mapAction(t){t==="in"?this.zoomBy(1.4):t==="out"?this.zoomBy(1/1.4):t==="me"?this.centerOnPlayer():t==="reset"&&this.resetMapView()}bindMapCanvas(t){t.addEventListener("pointerdown",this.onMapPointerDown),t.addEventListener("pointermove",this.onMapPointerMove),t.addEventListener("pointerup",this.onMapPointerUp),t.addEventListener("pointercancel",this.onMapPointerUp),t.addEventListener("lostpointercapture",this.onMapPointerUp),t.addEventListener("wheel",this.onMapWheel,{passive:!1}),t.addEventListener("dblclick",this.onMapDblClick)}beginMapPan(t,e,n,s,r,o){const a=t.getBoundingClientRect(),{cssW:c,cssH:l,scale:h}=this.mapMetrics(t),d=e-a.left,u=n-a.top;this.mapGesture={mode:"pan",moved:s,downT:o,pointerType:r,startMidX:d,startMidY:u,startCx:this.mapCam.cx,startCz:this.mapCam.cz,startScale:h,startZoom:this.mapCam.zoom,startDist:0,anchorX:this.mapCam.cx+(d-c/2)/h,anchorZ:this.mapCam.cz+(u-l/2)/h}}async capturePointer(t,e){try{t.setPointerCapture(e)}catch{}}onMapPointerDown=t=>{const e=t.currentTarget;if(!(t.pointerType==="mouse"&&t.button!==0)){if(t.preventDefault(),this.capturePointer(e,t.pointerId),this.mapPointers.set(t.pointerId,{x:t.clientX,y:t.clientY}),e.classList.add("dragging"),this.mapPointers.size===1)this.beginMapPan(e,t.clientX,t.clientY,!1,t.pointerType,performance.now());else if(this.mapPointers.size===2){const n=[...this.mapPointers.values()],s=e.getBoundingClientRect(),{cssW:r,cssH:o,scale:a}=this.mapMetrics(e),c=(n[0].x+n[1].x)/2-s.left,l=(n[0].y+n[1].y)/2-s.top,h=Math.max(1,Math.hypot(n[0].x-n[1].x,n[0].y-n[1].y));this.mapGesture={mode:"pinch",moved:!0,downT:0,pointerType:"touch",startMidX:c,startMidY:l,startCx:this.mapCam.cx,startCz:this.mapCam.cz,startScale:a,startZoom:this.mapCam.zoom,startDist:h,anchorX:this.mapCam.cx+(c-r/2)/a,anchorZ:this.mapCam.cz+(l-o/2)/a}}}};onMapPointerMove=t=>{const e=this.mapPointers.get(t.pointerId);if(!e)return;const n=t.currentTarget;t.preventDefault(),e.x=t.clientX,e.y=t.clientY;const s=this.mapGesture;if(!s)return;const r=n.getBoundingClientRect(),{cssW:o,cssH:a,base:c}=this.mapMetrics(n);if(s.mode==="pan"&&this.mapPointers.size===1){const l=t.clientX-r.left-s.startMidX,h=t.clientY-r.top-s.startMidY;Math.hypot(l,h)>4&&(s.moved=!0),this.applyMapCam({zoom:s.startZoom,cx:s.startCx-l/s.startScale,cz:s.startCz-h/s.startScale},n)}else if(s.mode==="pinch"&&this.mapPointers.size>=2){const l=[...this.mapPointers.values()].slice(0,2),h=(l[0].x+l[1].x)/2-r.left,d=(l[0].y+l[1].y)/2-r.top,u=Math.max(1,Math.hypot(l[0].x-l[1].x,l[0].y-l[1].y)),f=Math.max(Gr,Math.min(Jr,s.startZoom*(u/s.startDist))),E=c*f;this.applyMapCam({zoom:f,cx:s.anchorX-(h-o/2)/E,cz:s.anchorZ-(d-a/2)/E},n)}};onMapPointerUp=t=>{if(!this.mapPointers.has(t.pointerId))return;const e=t.currentTarget;this.mapPointers.delete(t.pointerId);try{e.releasePointerCapture(t.pointerId)}catch{}const n=this.mapGesture;if(this.mapPointers.size===0){if(e.classList.remove("dragging"),n&&t.type==="pointerup"&&n.pointerType==="touch"&&!n.moved&&performance.now()-n.downT<320){const s=performance.now();s-this.mapLastTap.t<360&&Math.hypot(t.clientX-this.mapLastTap.x,t.clientY-this.mapLastTap.y)<36?(this.mapLastTap.t=0,this.zoomBy(1.9,t.clientX,t.clientY,e)):this.mapLastTap={t:s,x:t.clientX,y:t.clientY}}this.mapGesture=null}else if(this.mapPointers.size===1){const s=[...this.mapPointers.values()][0];this.beginMapPan(e,s.x,s.y,!0,"touch",0)}};onMapWheel=t=>{const e=t.currentTarget;t.preventDefault();const n=t.deltaMode===1?t.deltaY*18:t.deltaY,s=Math.exp(-n*(t.ctrlKey?.008:.0014));this.zoomBy(s,t.clientX,t.clientY,e)};onMapDblClick=t=>{t.preventDefault();const e=t.currentTarget;this.zoomBy(t.shiftKey?1/1.9:1.9,t.clientX,t.clientY,e)};detailHead(t,e){const n=Bt("div","pdetail-head");return e&&n.appendChild(Bt("span","pdetail-kicker",e)),n.appendChild(Bt("h2","pdetail-title",t)),n}detailRow(t,e,n=!1){const s=Bt("div","drow");return s.appendChild(Bt("span","dlabel",t)),s.appendChild(Bt("span",`dval${n?" accent":""}`,e)),s}detailText(t){return Bt("p","dtext",t)}detailList(t,e=!1){const n=Bt("div","dlist");return t.forEach(([s,r],o)=>{n.appendChild(this.detailRow(s,r,e&&o===t.length-1))}),n}detailFor(t,e,n){const s=Bt("div","pdetail");if(t==="map"){s.classList.add("pdetail-map");const r=Bt("div","pmap-wrap"),o=Bt("canvas","pause-map");o.setAttribute("aria-label","World map — drag to pan, scroll or pinch to zoom"),r.appendChild(o);const a=Bt("div","pmap-badges"),c=Bt("span","pmap-badge");Wt(c,Bt("b","","Zone")," ",n.zone);const l=Bt("span","pmap-badge");Wt(l,Bt("b","","Position")," ",`${n.x.toFixed(1)}, ${n.z.toFixed(1)}`);const h=Bt("span","pmap-badge pmap-zoom");h.textContent=`${this.mapCam.zoom<10?this.mapCam.zoom.toFixed(1):Math.round(this.mapCam.zoom)}×`,Wt(a,c,l,h),r.appendChild(a);const d=Bt("div","pmap-ctrls"),u=(E,T,m)=>{const p=Bt("button","pmap-btn",T);return p.type="button",p.dataset.mapAction=E,p.setAttribute("aria-label",m),p.title=m,p};Wt(d,u("in","+","Zoom in"),u("out","−","Zoom out"),u("me","⌖","Centre on me"),u("reset","⤢","Show whole city")),r.appendChild(d);const f=Bt("div","pmap-tip",this.opts.isTouch?"Drag to pan · pinch / double-tap to zoom":"Drag to pan · scroll or + / − to zoom");return r.appendChild(f),s.appendChild(r),this.bindMapCanvas(o),s}if(t==="brief")return e==="controls"?(Wt(s,this.detailHead("Controls")),Wt(s,this.detailList([["Move","W A S D / Arrows · left stick · joystick"],["Run","Hold Shift · RT · RUN"],["Jump / Mantle","Space · A · JUMP (hold near a ledge)"],["Camera","Click the view to lock mouse · move mouse · drag on touch · right stick"],["Zoom","Mouse wheel"],["Pause menu","Esc · Menu button · Start on gamepad"],["Settings","Graphics quality & camera sensitivity (in this menu)"]]),this.detailText("On touch devices the left stick moves, RUN and JUMP sit on the right, and dragging anywhere on the view looks around. Jump is also used to grab and climb ledges when held."))):e==="host"?(Wt(s,this.detailHead("Hosting & Joining")),Wt(s,this.detailText("Rooms are peer-to-peer: the host runs the simulation and broadcasts snapshots to everyone. There is no server and no bill — and no host migration."),this.detailList([["Mode",Si(n.mode)],...n.code?[["Room code",n.code]]:[],["Host",n.mode==="host"?"You":n.mode==="join"?"A friend (remote)":"—"],["Players",String(n.players.length)],["If the host leaves","The room ends for everyone"]]),this.detailText(n.mode==="solo"?"Host a room from the main menu to get a code you can share. Friends pick Join Game and enter that code.":"Share the room code so friends can join. Keep this tab open while paused — the room stays connected."))):(Wt(s,this.detailHead("Free Roam")),Wt(s,this.detailText("No timers, no fail states. Explore Baghdad — start at Tahrir Square, walk Rusafa’s old lanes, cross the Tigris bridges to Karkh and Kadhimiya, or head out to Karrada, Sadr City and the airport. Bring friends into a hosted room and make your own fun."),this.detailList([["Objective","Explore Baghdad"],["Session",Si(n.mode)],["Current zone",n.zone],["Players in city",String(n.players.length)]]),this.detailText("Tip: press Esc any time to return here. Pointer Lock keeps the mouse captured while you play; click the view if the cursor comes back."))),s;if(t==="stats"){const r=n.stats;return e==="exploration"?(Wt(s,this.detailHead("Exploration")),Wt(s,this.detailList([["Current zone",n.zone],["Position",`X ${n.x.toFixed(1)} · Z ${n.z.toFixed(1)}`],["Distance travelled",nh(r.distance)],["Top speed",`${r.topKmh.toFixed(1)} km/h`]]))):e==="session"?(Wt(s,this.detailHead("Session")),Wt(s,this.detailList([["Mode",Si(n.mode)],["Players in city",String(n.players.length)],["Room code",n.code||"—"],["Graphics",Xo[n.quality]],["Network",n.mode==="solo"?"Local":"P2P WebRTC (host-authoritative)"]]))):(Wt(s,this.detailHead("General")),Wt(s,this.detailList([["Time played",Kg(r.time)],["Distance travelled",nh(r.distance)],["Current speed",`${r.kmh.toFixed(0)} km/h`],["Top speed",`${r.topKmh.toFixed(1)} km/h`],["Players in city",String(n.players.length)]]))),s}if(t==="settings"){Wt(s,this.detailHead("Settings"));const r=(o,a,c,l)=>{const h=Bt("div",`pset-row${e===o?" selected":""}`),d=Bt("div","pset-text");Wt(d,Bt("div","pset-label",a),Bt("div","pset-sub",l));const u=Bt("div","pset-ctrl"),f=Bt("button","pset-btn","◀");f.type="button",f.dataset.adjust=`${o}:-1`,f.dataset.row=o,f.setAttribute("aria-label",`Decrease ${a}`);const E=Bt("button","pset-btn","▶");return E.type="button",E.dataset.adjust=`${o}:1`,E.dataset.row=o,E.setAttribute("aria-label",`Increase ${a}`),Wt(u,f,Bt("span","pset-val",c),E),Wt(h,d,u),h};return Wt(s,r("quality","Graphics Quality",Xo[n.quality],"High: sharp + real shadows · Balanced: good on most phones · Performance: light, saves battery"),r("sensitivity","Camera Sensitivity",`${n.sensitivity.toFixed(1)}×`,"Mouse look and right-stick speed · 0.5× – 2.0×"),this.detailText("Changes apply instantly and save on this device.")),s}if(t==="game"){const r={resume:{title:"Resume Game",desc:"Return to the streets. On desktop the mouse is captured again on your next click.",info:[["Session",Si(n.mode)],["Zone",n.zone]]},respawn:{title:"Respawn",desc:"Teleports you back to the orange spawn pad at Tahrir Plaza and resets your momentum and camera.",info:[["Destination","Tahrir Plaza (0, 6)"]]},camera:{title:"Reset Camera",desc:"Snaps the orbit camera behind your character at the default distance and pitch.",info:[["Returns to",`${n.zone}`]]},exit:{title:"Exit to Main Menu",desc:n.mode==="host"?"Leaves this session and returns to the main menu. As host, the room closes for everyone in it.":n.mode==="join"?"Leaves the room and returns to the main menu.":"Ends this solo session and returns to the main menu.",info:[["Ends session",Si(n.mode)]]}},o=r[e]??r.resume;return Wt(s,this.detailHead(o.title),this.detailText(o.desc),this.detailList(o.info)),Wt(s,Bt("p","dafter",this.opts.isTouch?"Tap the selected row again to choose.":"Press Enter / A to choose.")),s}return n.mode==="solo"?(Wt(s,this.detailHead(e==="players"?"Players":e==="connection"?"Connection":"Solo Session")),e==="players"?s.appendChild(this.playerList(n)):e==="connection"?Wt(s,this.detailList([["Network","Local (no room)"],["Mode","Solo Patrol"]])):Wt(s,this.detailText("You are exploring Baghdad alone. Host a room from the main menu to get a code you can share with friends.")),s):(e==="copy"?(Wt(s,this.detailHead("Room Code")),Wt(s,Bt("div","dcode",n.code||"————")),Wt(s,this.detailText("Share this code with friends — they pick Join Game in the main menu and enter it. You stay in-game as the host."),Bt("p","dafter",this.opts.isTouch?"Tap the selected row again to copy.":"Press Enter / A to copy."))):e==="players"?(Wt(s,this.detailHead("Players")),s.appendChild(this.playerList(n))):e==="connection"?(Wt(s,this.detailHead("Connection")),Wt(s,this.detailList([["Mode",Si(n.mode)],["Host",n.mode==="host"?"You":"A friend (remote)"],["Room code",n.code||"—"],["Network","P2P WebRTC (host-authoritative)"]]),this.detailText("The room stays connected while this menu is open. If the host leaves, the room ends for everyone."))):Wt(s,this.detailHead("Room"),this.detailList([["Players",String(n.players.length)],["Mode",Si(n.mode)]])),s)}playerList(t){const e=Bt("div","dplayers");for(const n of t.players){const s=Bt("div","dplayer"),r=Bt("span","dplayer-dot");r.style.background=eh(n.color),Wt(s,r,Bt("span","dplayer-name",n.name)),n.me&&s.appendChild(Bt("span","dplayer-tag","You")),e.appendChild(s)}return e}onClick=t=>{if(!this.visible)return;const e=t.target;if(!e)return;const n=e.closest(".ptab[data-tab]");if(n?.dataset.tab){this.setTab(n.dataset.tab);return}const s=e.closest("[data-tab-arrow]");if(s){this.switchTab(Number(s.dataset.tabArrow)>=0?1:-1);return}const r=e.closest("[data-map-action]");if(r?.dataset.mapAction){this.mapAction(r.dataset.mapAction);return}const o=e.closest("[data-adjust]");if(o){const[l,h]=(o.dataset.adjust??"").split(":");this.selected.settings=l==="quality"?0:1,this.adjustSetting(l,Number(h));return}if(e.closest('[data-action="resume"]')){this.opts.onResume();return}const c=e.closest("[data-row]");if(c?.dataset.row){const l=c.dataset.row,h=this.rows.findIndex(d=>d.id===l);if(h<0)return;this.selected[this.tab]!==h?(this.selected[this.tab]=h,this.render()):this.activateSelected()}};onKey=t=>{if(!this.visible)return;let e=!0;const n=this.tab==="map";switch(t.code){case"ArrowUp":n?this.panViewPixels(0,-90):this.moveRow(-1);break;case"ArrowDown":n?this.panViewPixels(0,90):this.moveRow(1);break;case"ArrowLeft":n?this.panViewPixels(-90,0):this.navHorizontal(-1);break;case"ArrowRight":n?this.panViewPixels(90,0):this.navHorizontal(1);break;case"Equal":case"NumpadAdd":n&&!t.ctrlKey&&!t.metaKey?this.zoomBy(1.3):e=!1;break;case"Minus":case"NumpadSubtract":n&&!t.ctrlKey&&!t.metaKey?this.zoomBy(1/1.3):e=!1;break;case"KeyC":n?this.centerOnPlayer():e=!1;break;case"KeyR":case"Home":n?this.resetMapView():e=!1;break;case"KeyQ":this.switchTab(-1);break;case"KeyE":this.switchTab(1);break;case"Tab":this.switchTab(t.shiftKey?-1:1);break;case"Enter":case"NumpadEnter":case"Space":this.activateSelected();break;default:e=!1}e&&(t.preventDefault(),t.stopPropagation())};onResize=()=>{if(!this.visible||this.tab!=="map")return;const t=this.mapCanvas();t&&(this.mapCam=Wa(this.mapCam,t.clientWidth,t.clientHeight,this.opts.map.half)),this.requestMapDraw()};setTab(t){this.tab!==t&&(this.tab=t,this.render())}switchTab(t){const n=(bs.findIndex(s=>s.id===this.tab)+t+bs.length)%bs.length;this.tab=bs[n].id,this.render()}moveRow(t){if(!this.rows.length)return;const e=this.selected[this.tab];this.selected[this.tab]=(e+t+this.rows.length)%this.rows.length,this.render()}navHorizontal(t){if(this.tab==="settings"){const e=this.rowIdAt("settings",this.selected.settings);this.adjustSetting(e,t)}else this.switchTab(t)}adjustSetting(t,e){const n=this.frame??this.opts.getFrame();if(t==="quality"){const s=Yo.indexOf(n.quality),r=Math.max(0,Math.min(Yo.length-1,s+e));r!==s&&this.opts.onQuality(Yo[r])}else if(t==="sensitivity"){const s=Math.round((n.sensitivity+e*.1)*10)/10,r=Math.max(.5,Math.min(2,s));Math.abs(r-n.sensitivity)>1e-6&&this.opts.onSensitivity(r)}this.render()}activateSelected(){const t=this.frame??this.opts.getFrame(),e=this.rowIdAt(this.tab,this.selected[this.tab]);this.tab==="map"?this.centerOnPlayer():this.tab==="game"?e==="resume"?this.opts.onResume():e==="respawn"?(this.opts.onRespawn(),this.opts.onResume()):e==="camera"?(this.opts.onResetCamera(),this.opts.onResume()):e==="exit"&&this.opts.onExit():this.tab==="settings"?this.adjustSetting(e,1):this.tab==="room"&&e==="copy"&&t.code&&vg(t.code,()=>this.showNote("Room code copied"))}showNote(t){this.noteEl.textContent=t,this.noteEl.classList.add("show"),this.noteTimer&&window.clearTimeout(this.noteTimer),this.noteTimer=window.setTimeout(()=>this.clearNote(),1800)}clearNote(){this.noteTimer&&(window.clearTimeout(this.noteTimer),this.noteTimer=0),this.noteEl.classList.remove("show")}startPad(){if(this.padPrev=[],this.padRaf)return;let t=!1,e=performance.now();const n=()=>{if(!this.visible){this.padRaf=0;return}this.padRaf=requestAnimationFrame(n);const s=performance.now(),r=Math.min(.05,Math.max(0,(s-e)/1e3));e=s;const o=navigator.getGamepads?.();if(!o)return;let a=null;for(const d of o)if(d){a=d;break}if(!a){this.padPrev=[],t=!1;return}const c=a.buttons,l=[];for(let d=0;d<Math.max(c.length,16);d++)l.push(!!c[d]?.pressed);if(!t){this.padPrev=l,t=!0;return}const h=d=>!!c[d]?.pressed&&!this.padPrev[d];if(h(9)||h(8))this.opts.onResume();else if(this.tab==="map"){const d=(h(15)?1:0)-(h(14)?1:0),u=(h(13)?1:0)-(h(12)?1:0),f=d||(c[15]?.pressed?1:0)-(c[14]?.pressed?1:0),E=u||(c[13]?.pressed?1:0)-(c[12]?.pressed?1:0),T=Math.abs(a.axes[0]??0)>.22?a.axes[0]:0,m=Math.abs(a.axes[1]??0)>.22?a.axes[1]:0,p=f||T,R=E||m;(p||R)&&this.panViewPixels(p*560*r,R*560*r);const U=Math.abs(a.axes[2]??0)>.15?a.axes[2]:0;U&&this.zoomBy(Math.exp(U*1.9*r));const g=Math.abs(a.axes[3]??0)>.22?a.axes[3]:0;g&&this.panViewPixels(0,g*420*r),h(0)&&this.centerOnPlayer(),h(3)&&this.resetMapView(),h(1)&&this.opts.onResume(),h(4)&&this.switchTab(-1),h(5)&&this.switchTab(1)}else h(12)&&this.moveRow(-1),h(13)&&this.moveRow(1),h(14)&&this.navHorizontal(-1),h(15)&&this.navHorizontal(1),h(0)&&this.activateSelected(),h(1)&&this.opts.onResume(),h(4)&&this.switchTab(-1),h(5)&&this.switchTab(1);this.padPrev=l};this.padRaf=requestAnimationFrame(n)}stopPad(){this.padRaf&&(cancelAnimationFrame(this.padRaf),this.padRaf=0),this.padPrev=[]}}function tS(i,t,e){let n=t.quality,s=t.sensitivity;const r=Y=>Y==="high"?2:Y==="balanced"?1.75:1,o=new oT({antialias:!0,powerPreference:"high-performance"});o.setPixelRatio(Math.min(window.devicePixelRatio,r(n))),o.setSize(i.clientWidth,i.clientHeight),o.shadowMap.enabled=n!=="performance",o.shadowMap.type=sh,o.outputColorSpace=cn,o.toneMapping=oh,o.toneMappingExposure=1.05,i.appendChild(o.domElement);const a=new hf,c=new dn(60,i.clientWidth/i.clientHeight,.1,2400),l=lR(a,{shadows:n!=="performance",quality:n}),{colliders:h,map:d}=l,u=l.ground,f=t.mode==="host",E=t.mode==="join",T=qg(),m=t.mode==="solo"?"":f?HR():t.code??"",p=new pg(i,{mode:t.mode,isTouch:T,map:d,onPause:()=>B()});t.mode==="solo"?p.banner("Solo Patrol","Baghdad — free roam"):f?p.banner("Hosting a Room",[{text:m,accent:"amber"}," — share this code with friends"]):p.banner("Joining a Room",[{text:m,accent:"amber"}," — looking for the host…"]),p.subtitle(T?[{text:"Left stick",accent:"amber"}," move · ",{text:"RUN",accent:"amber"}," sprint · ",{text:"JUMP",accent:"amber"}," hop · drag to look around"]:[{text:"WASD",accent:"amber"}," move · ",{text:"Shift",accent:"amber"}," run · ",{text:"Space",accent:"amber"}," jump · ",{text:"Click",accent:"amber"}," to lock the mouse · ",{text:"Esc",accent:"amber"}," pause"],6500);const R=new Nl(t.playerName,3046763,h,u);R.spawn(d.spawn.x,d.spawn.z,d.spawn.yaw),a.add(R.group);const U=_g();U.start(),R.onFootstep=Y=>U.footstep(l.surfaceAt(R.position.x,R.position.z),Y,R.position.x,R.position.y,R.position.z);const g=new Map;let y=0;const _=()=>{y++;const Y=y*2.4;return{x:d.spawn.x+Math.sin(Y)*2.2,z:d.spawn.z+Math.cos(Y)*2.2}},v=(Y,St)=>{const A=new Nl(St||"Player",Zo(Y),h,u),ot=_();return A.spawn(ot.x,ot.z,d.spawn.yaw),a.add(A.group),A.onFootstep=Pt=>U.footstep(l.surfaceAt(A.position.x,A.position.z),Pt,A.position.x,A.position.y,A.position.z),g.set(Y,{char:A,name:St||"Player",input:{moveX:0,moveZ:0,camYaw:d.spawn.yaw,camPitch:ce.camera.pitch,run:!1,jump:!1,jumpHeld:!1}}),M(),g.get(Y)},C=Y=>{const St=g.get(Y);St&&(St.char.dispose(a),g.delete(Y),M())};let P=null;const M=()=>{p.setPlayerCount(1+g.size),P?.refresh()};M();const O=new hT(h,u),b=new cT(o.domElement,s),L=T?new lT(i,b):null;let w=0,J=0,G=0,tt=0,z=R.position.x,V=R.position.z,et=!0,K=!1,Rt=0;const _t=()=>{R.spawn(d.spawn.x,d.spawn.z,d.spawn.yaw),O.reset(),et=!0,z=R.position.x,V=R.position.z},mt=()=>{O.reset(),et=!0},ht=Y=>{if(Y===n)return;n=Y,l.setQuality(Y);try{localStorage.setItem("gtb-quality",Y)}catch{}o.setPixelRatio(Math.min(window.devicePixelRatio||1,r(Y))),o.setSize(i.clientWidth,i.clientHeight);const St=Y!=="performance";o.shadowMap.enabled=St,o.shadowMap.needsUpdate=!0,a.traverse(A=>{if(A instanceof Nh&&(A.castShadow=St),A instanceof me){const ot=Array.isArray(A.material)?A.material:[A.material];for(const Pt of ot)Pt.needsUpdate=!0}}),K&&o.render(a,c)},Q=Y=>{if(!(Math.abs(Y-s)<1e-6)){s=Y,b.sensitivity=Y;try{localStorage.setItem("gtb-sens",String(Y))}catch{}}},D=()=>{const Y=[...g.entries()].map(([St,A])=>({name:A.name,x:A.char.position.x,z:A.char.position.z,color:Zo(St)}));return{x:R.position.x,z:R.position.z,yaw:R.yaw,zone:kd(R.position.x,R.position.z),peers:Y,players:[{name:t.playerName,me:!0,color:3046763},...Y.map(St=>({name:St.name,me:!1,color:St.color}))],mode:t.mode,code:m,quality:n,sensitivity:s,stats:{time:w,distance:J,topKmh:G,kmh:tt}}};function B(){K||ft||(K=!0,Rt=performance.now(),P?.open(),P?.refresh(),i.classList.add("is-paused"),p.setPaused(!0),L?.setEnabled(!1),b.setEnabled(!1),b.exitLock(),U.setPaused(!0))}function Z(){K&&(K=!1,U.setPaused(!1),P?.close(),i.classList.remove("is-paused"),p.setPaused(!1),L?.setEnabled(!0),b.setEnabled(!0),T||b.requestLock())}P=new $g(i,{playerName:t.playerName,isTouch:T,map:d,getFrame:D,onResume:Z,onExit:()=>e.onExit(),onRespawn:()=>{_t()},onResetCamera:()=>{mt()},onQuality:ht,onSensitivity:Q});let $=null,it=null,gt=0,N=!1,Tt=!0;t.mode!=="solo"&&($=new GR(t.mode,m,t.playerName,{onHostCode:()=>p.subtitle([{text:"Room is live",accent:"green"}," — pause menu → Room to copy the code"]),onStatus:Y=>p.subtitle(Y,4e3),onConnected:()=>p.subtitle([{text:"Connected",accent:"green"}," — entering the city…"]),onWelcome:Y=>{it=Y,g.has(Y)&&C(Y),p.subtitle([{text:"Connected",accent:"green"}," — say hi by moving around"])},onError:Y=>e.onError(Y),onPeerJoined:(Y,St)=>{const A=g.get(Y);if(A){St&&St!==A.name&&(A.name=St,A.char.name=St);return}v(Y,St||"Player"),p.banner("Player Joined",[{text:St||"A player",accent:"blue"}," dropped into Baghdad"])},onRemoteInput:(Y,St)=>{const A=g.get(Y);A&&(A.input=St)},onPeerLeft:Y=>{const St=g.get(Y);C(Y),St&&p.banner("Player Left",[{text:St.name,accent:"amber"}," left the city"])},onSnapshot:Y=>{const St=new Set;for(const A of Y.players){if(A.id===it)continue;St.add(A.id);let ot=g.get(A.id);ot||(ot=v(A.id,A.name),Tt||p.banner("Player Joined",[{text:A.name||"Player",accent:"blue"}," dropped into Baghdad"])),ot.char.name=A.name,ot.char.setNetworkPose(A)}for(const A of[...g.keys()]){if(St.has(A)||A===it)continue;const ot=g.get(A);C(A),!Tt&&ot&&p.banner("Player Left",[{text:ot.name,accent:"amber"}," left the city"])}Tt=!1}}));const pt=1/60;let rt=0,st=performance.now(),Ot=0,ft=!1,Vt=0,se=0;const re=new xf,k=new H,S=new H,j=[],q=()=>{const Y=i.clientWidth,St=i.clientHeight;c.aspect=Y/St,c.updateProjectionMatrix(),o.setSize(Y,St),K&&o.render(a,c)};window.addEventListener("resize",q);const at=Y=>Y.preventDefault();for(const Y of["gesturestart","gesturechange","gestureend"])window.addEventListener(Y,at,{passive:!1});const nt=Y=>Y.preventDefault();i.addEventListener("contextmenu",nt);const At=Y=>{if(Y.code==="Escape")if(Y.preventDefault(),K){if(performance.now()-Rt<300)return;Z()}else B()};window.addEventListener("keydown",At);const dt=t.mode==="solo",Ct=b.onLockChange(Y=>{!Y&&!K&&!ft&&dt&&B()}),bt=()=>{document.hidden&&dt&&B()};document.addEventListener("visibilitychange",bt);function ut(Y){if(b.poll(Y,(A,ot)=>O.applyDrag(A,ot)),b.consumePause()){B();return}b.cameraZoom&&(O.applyZoom(b.cameraZoom),b.cameraZoom=0);const St=b.consumeJump();if(St&&(N=!0),b.consumeFly()&&(R.flying=!R.flying,R.flying&&(R.velocity.y=Math.max(R.velocity.y,0))),R.setCameraLook(O.yaw,O.pitch),O.moveToWorld(b.state.moveX,b.state.moveZ,k),R.step(Y,k,b.state.run,St,b.state.jumpHeld,b.state.descend),w+=Y,tt=Math.hypot(R.velocity.x,R.velocity.z)*3.6,tt>G&&(G=tt),J+=Math.hypot(R.position.x-z,R.position.z-V),z=R.position.x,V=R.position.z,f){for(const A of g.values())zh(A.input.moveX,A.input.moveZ,A.input.camYaw,k),A.char.setCameraLook(A.input.camYaw,A.input.camPitch),A.char.step(Y,k,A.input.run,A.input.jump,A.input.jumpHeld),A.input.jump=!1;Vt+=Y,Vt>=1/ce.network.snapshotRate&&(Vt=0,$?.broadcast({t:"snap",tick:Date.now(),players:[{id:"host",name:t.playerName,...R.pose()},...[...g.entries()].map(([A,ot])=>({id:A,name:ot.char.name,...ot.char.pose()}))]}))}else if(E&&$){for(const A of g.values())A.char.updateRemote(Y);se+=Y,se>=1/ce.network.inputRate&&(se=0,$.sendInput({seq:gt++,moveX:b.state.moveX,moveZ:b.state.moveZ,camYaw:O.yaw,camPitch:O.pitch,run:b.state.run,jump:N,jumpHeld:b.state.jumpHeld}),N=!1)}}function xt(){const Y=performance.now();if(ft||K&&dt){st=Y,rt=0;return}let St=(Y-st)/1e3;st=Y,St>1&&(St=1),rt+=St;let A=0;for(;rt>=pt&&A<60;)rt-=pt,ut(pt),A++;A>=60&&(rt=0)}const Gt=setInterval(xt,6);function Ft(){if(ft)return;Ot=requestAnimationFrame(Ft);const Y=Math.min(re.getDelta(),.05);if(xt(),K&&dt)return;const St=[];for(const A of g.values())St.push({x:A.char.position.x,z:A.char.position.z});l.update(R.position.x,R.position.z,St),O.update(c,R.position,Y,et),et=!1,c.getWorldDirection(S),U.setListener(c.position.x,c.position.y,c.position.z,S.x,S.y,S.z,c.up.x,c.up.y,c.up.z),j.length=0;for(const[A,ot]of g)j.push({x:ot.char.position.x,z:ot.char.position.z,color:Zo(A)});p.update(Y,{x:R.position.x,z:R.position.z,yaw:R.yaw,camYaw:O.yaw,kmh:tt,peers:j}),o.render(a,c)}return Ft(),{dispose(){if(!ft){ft=!0,cancelAnimationFrame(Ot),clearInterval(Gt),window.removeEventListener("resize",q),window.removeEventListener("keydown",At),document.removeEventListener("visibilitychange",bt),Ct(),i.classList.remove("is-paused");for(const Y of["gesturestart","gesturechange","gestureend"])window.removeEventListener(Y,at);i.removeEventListener("contextmenu",nt),P?.dispose(),P=null,b.dispose(),L?.dispose(),p.dispose(),$?.destroy(),R.onFootstep=null,U.dispose(),R.dispose(a),g.forEach(Y=>Y.char.dispose(a)),a.traverse(Y=>{Y instanceof me&&(Y.geometry.dispose(),Y.material.dispose())}),o.dispose(),o.domElement.remove()}}}}function qg(){return window.matchMedia?.("(pointer: coarse)").matches||"ontouchstart"in window}export{tS as createGame};
