(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ar="172",Uc=0,zr=1,Fc=2,Ka=1,Nc=2,Nn=3,Pn=0,Qt=1,tt=2,Hn=0,_i=1,Bo=2,Gr=3,Hr=4,Oc=5,pi=100,Bc=101,kc=102,zc=103,Gc=104,Hc=200,Vc=201,Wc=202,Xc=203,ko=204,zo=205,Yc=206,qc=207,Zc=208,Kc=209,$c=210,jc=211,Jc=212,Qc=213,el=214,Go=0,Ho=1,Vo=2,Wi=3,Wo=4,Xo=5,Yo=6,qo=7,$a=0,tl=1,nl=2,Vn=0,il=1,sl=2,ol=3,rl=4,al=5,cl=6,ll=7,ja=300,Xi=301,Yi=302,Zo=303,Ko=304,Qs=306,hs=1e3,gi=1001,$o=1002,fn=1003,ul=1004,xs=1005,En=1006,so=1007,ti=1008,Xn=1009,Ja=1010,Qa=1011,ps=1012,Rr=1013,vi=1014,Cn=1015,$i=1016,Cr=1017,Pr=1018,qi=1020,ec=35902,tc=1021,nc=1022,Tn=1023,ic=1024,sc=1025,Hi=1026,Zi=1027,Dr=1028,Lr=1029,oc=1030,Ir=1031,Ur=1033,Xs=33776,Ys=33777,qs=33778,Zs=33779,jo=35840,Jo=35841,Qo=35842,er=35843,tr=36196,nr=37492,ir=37496,sr=37808,or=37809,rr=37810,ar=37811,cr=37812,lr=37813,ur=37814,dr=37815,fr=37816,hr=37817,pr=37818,mr=37819,gr=37820,_r=37821,Ks=36492,vr=36494,xr=36495,rc=36283,Mr=36284,yr=36285,Sr=36286,dl=3200,fl=3201,hl=0,pl=1,ei="",dn="srgb",xi="srgb-linear",js="linear",Tt="srgb",yi=7680,Vr=519,ml=512,gl=513,_l=514,ac=515,vl=516,xl=517,Ml=518,yl=519,Wr=35044,Xr="300 es",kn=2e3,Js=2001;class ji{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,e);e.target=null}}}const Vt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yr=1234567;const us=Math.PI/180,ms=180/Math.PI;function Ji(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vt[i&255]+Vt[i>>8&255]+Vt[i>>16&255]+Vt[i>>24&255]+"-"+Vt[e&255]+Vt[e>>8&255]+"-"+Vt[e>>16&15|64]+Vt[e>>24&255]+"-"+Vt[t&63|128]+Vt[t>>8&255]+"-"+Vt[t>>16&255]+Vt[t>>24&255]+Vt[n&255]+Vt[n>>8&255]+Vt[n>>16&255]+Vt[n>>24&255]).toLowerCase()}function gt(i,e,t){return Math.max(e,Math.min(t,i))}function Fr(i,e){return(i%e+e)%e}function Sl(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function wl(i,e,t){return i!==e?(t-i)/(e-i):0}function ds(i,e,t){return(1-t)*i+t*e}function El(i,e,t,n){return ds(i,e,1-Math.exp(-t*n))}function Tl(i,e=1){return e-Math.abs(Fr(i,e*2)-e)}function bl(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Al(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Rl(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Cl(i,e){return i+Math.random()*(e-i)}function Pl(i){return i*(.5-Math.random())}function Dl(i){i!==void 0&&(Yr=i);let e=Yr+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ll(i){return i*us}function Il(i){return i*ms}function Ul(i){return(i&i-1)===0&&i!==0}function Fl(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Nl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ol(i,e,t,n,s){const o=Math.cos,r=Math.sin,a=o(t/2),c=r(t/2),l=o((e+n)/2),u=r((e+n)/2),d=o((e-n)/2),f=r((e-n)/2),m=o((n-e)/2),_=r((n-e)/2);switch(s){case"XYX":i.set(a*u,c*d,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*d,a*l);break;case"ZXZ":i.set(c*d,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*_,c*m,a*l);break;case"YXY":i.set(c*m,a*u,c*_,a*l);break;case"ZYZ":i.set(c*_,c*m,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Bi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ms={DEG2RAD:us,RAD2DEG:ms,generateUUID:Ji,clamp:gt,euclideanModulo:Fr,mapLinear:Sl,inverseLerp:wl,lerp:ds,damp:El,pingpong:Tl,smoothstep:bl,smootherstep:Al,randInt:Rl,randFloat:Cl,randFloatSpread:Pl,seededRandom:Dl,degToRad:Ll,radToDeg:Il,isPowerOfTwo:Ul,ceilPowerOfTwo:Fl,floorPowerOfTwo:Nl,setQuaternionFromProperEuler:Ol,normalize:jt,denormalize:Bi};class mt{constructor(e=0,t=0){mt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,r=this.y-e.y;return this.x=o*n-r*s+e.x,this.y=o*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ut{constructor(e,t,n,s,o,r,a,c,l){ut.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l)}set(e,t,n,s,o,r,a,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=o,u[5]=c,u[6]=n,u[7]=r,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],m=n[5],_=n[8],x=s[0],p=s[3],h=s[6],y=s[1],E=s[4],w=s[7],D=s[2],R=s[5],C=s[8];return o[0]=r*x+a*y+c*D,o[3]=r*p+a*E+c*R,o[6]=r*h+a*w+c*C,o[1]=l*x+u*y+d*D,o[4]=l*p+u*E+d*R,o[7]=l*h+u*w+d*C,o[2]=f*x+m*y+_*D,o[5]=f*p+m*E+_*R,o[8]=f*h+m*w+_*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*r*u-t*a*l-n*o*u+n*a*c+s*o*l-s*r*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=u*r-a*l,f=a*c-u*o,m=l*o-r*c,_=t*d+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return e[0]=d*x,e[1]=(s*l-u*n)*x,e[2]=(a*n-s*r)*x,e[3]=f*x,e[4]=(u*t-s*c)*x,e[5]=(s*o-a*t)*x,e[6]=m*x,e[7]=(n*c-l*t)*x,e[8]=(r*t-n*o)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+e,-s*l,s*c,-s*(-l*r+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(oo.makeScale(e,t)),this}rotate(e){return this.premultiply(oo.makeRotation(-e)),this}translate(e,t){return this.premultiply(oo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oo=new ut;function cc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bl(){const i=gs("canvas");return i.style.display="block",i}const qr={};function ki(i){i in qr||(qr[i]=!0,console.warn(i))}function kl(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function zl(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Gl(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Zr=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kr=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hl(){const i={enabled:!0,workingColorSpace:xi,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===Tt&&(s.r=Wn(s.r),s.g=Wn(s.g),s.b=Wn(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===Tt&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?js:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xi]:{primaries:e,whitePoint:n,transfer:js,toXYZ:Zr,fromXYZ:Kr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:e,whitePoint:n,transfer:Tt,toXYZ:Zr,fromXYZ:Kr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),i}const xt=Hl();function Wn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Si;class Vl{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Si===void 0&&(Si=gs("canvas")),Si.width=e.width,Si.height=e.height;const n=Si.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Si}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=gs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Wn(o[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Wn(t[n]/255)*255):t[n]=Wn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Wl=0;class lc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wl++}),this.uuid=Ji(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ro(s[r].image)):o.push(ro(s[r]))}else o=ro(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xl=0;class qt extends ji{constructor(e=qt.DEFAULT_IMAGE,t=qt.DEFAULT_MAPPING,n=gi,s=gi,o=En,r=ti,a=Tn,c=Xn,l=qt.DEFAULT_ANISOTROPY,u=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xl++}),this.uuid=Ji(),this.name="",this.source=new lc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new mt(0,0),this.repeat=new mt(1,1),this.center=new mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ja)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hs:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case $o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hs:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case $o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=ja;qt.DEFAULT_ANISOTROPY=1;class It{constructor(e=0,t=0,n=0,s=1){It.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],m=c[5],_=c[9],x=c[2],p=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const E=(l+1)/2,w=(m+1)/2,D=(h+1)/2,R=(u+f)/4,C=(d+x)/4,I=(_+p)/4;return E>w&&E>D?E<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(E),s=R/n,o=C/n):w>D?w<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(w),n=R/s,o=I/s):D<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(D),n=C/o,s=I/o),this.set(n,s,o,t),this}let y=Math.sqrt((p-_)*(p-_)+(d-x)*(d-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(p-_)/y,this.y=(d-x)/y,this.z=(f-u)/y,this.w=Math.acos((l+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this.w=gt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this.w=gt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yl extends ji{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new lc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends Yl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class uc extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class ql extends qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=fn,this.minFilter=fn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _s{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,r,a){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3];const f=o[r+0],m=o[r+1],_=o[r+2],x=o[r+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(a===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=x;return}if(d!==x||c!==f||l!==m||u!==_){let p=1-a;const h=c*f+l*m+u*_+d*x,y=h>=0?1:-1,E=1-h*h;if(E>Number.EPSILON){const D=Math.sqrt(E),R=Math.atan2(D,h*y);p=Math.sin(p*R)/D,a=Math.sin(a*R)/D}const w=a*y;if(c=c*p+f*w,l=l*p+m*w,u=u*p+_*w,d=d*p+x*w,p===1-a){const D=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=D,l*=D,u*=D,d*=D}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=o[r],f=o[r+1],m=o[r+2],_=o[r+3];return e[t]=a*_+u*d+c*m-l*f,e[t+1]=c*_+u*f+l*d-a*m,e[t+2]=l*_+u*m+a*f-c*d,e[t+3]=u*_-a*d-c*f-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,r=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),d=a(o/2),f=c(n/2),m=c(s/2),_=c(o/2);switch(r){case"XYZ":this._x=f*u*d+l*m*_,this._y=l*m*d-f*u*_,this._z=l*u*_+f*m*d,this._w=l*u*d-f*m*_;break;case"YXZ":this._x=f*u*d+l*m*_,this._y=l*m*d-f*u*_,this._z=l*u*_-f*m*d,this._w=l*u*d+f*m*_;break;case"ZXY":this._x=f*u*d-l*m*_,this._y=l*m*d+f*u*_,this._z=l*u*_+f*m*d,this._w=l*u*d-f*m*_;break;case"ZYX":this._x=f*u*d-l*m*_,this._y=l*m*d+f*u*_,this._z=l*u*_-f*m*d,this._w=l*u*d+f*m*_;break;case"YZX":this._x=f*u*d+l*m*_,this._y=l*m*d+f*u*_,this._z=l*u*_-f*m*d,this._w=l*u*d-f*m*_;break;case"XZY":this._x=f*u*d-l*m*_,this._y=l*m*d-f*u*_,this._z=l*u*_+f*m*d,this._w=l*u*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],r=t[1],a=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(o-l)*m,this._z=(r-s)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(o+l)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(o-l)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(r-s)/m,this._x=(o+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(gt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,r=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+r*a+s*l-o*c,this._y=s*u+r*c+o*a-n*l,this._z=o*u+r*l+n*c-s*a,this._w=r*u-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*e._w+n*e._x+s*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const m=1-t;return this._w=m*r+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*o+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,a),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($r.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($r.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,r=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,r=e.y,a=e.z,c=e.w,l=2*(r*s-a*n),u=2*(a*t-o*s),d=2*(o*n-r*t);return this.x=t+c*l+r*d-a*u,this.y=n+c*u+a*l-o*d,this.z=s+c*d+o*u-r*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=gt(this.x,e.x,t.x),this.y=gt(this.y,e.y,t.y),this.z=gt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=gt(this.x,e,t),this.y=gt(this.y,e,t),this.z=gt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(gt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,r=t.x,a=t.y,c=t.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ao.copy(this).projectOnVector(e),this.sub(ao)}reflect(e){return this.sub(ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(gt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ao=new L,$r=new _s;class Mi{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)e.isMesh===!0?e.getVertexPosition(r,xn):xn.fromBufferAttribute(o,r),xn.applyMatrix4(e.matrixWorld),this.expandByPoint(xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ys.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ys.copy(n.boundingBox)),ys.applyMatrix4(e.matrixWorld),this.union(ys)}const s=e.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,xn),xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ts),Ss.subVectors(this.max,ts),wi.subVectors(e.a,ts),Ei.subVectors(e.b,ts),Ti.subVectors(e.c,ts),qn.subVectors(Ei,wi),Zn.subVectors(Ti,Ei),oi.subVectors(wi,Ti);let t=[0,-qn.z,qn.y,0,-Zn.z,Zn.y,0,-oi.z,oi.y,qn.z,0,-qn.x,Zn.z,0,-Zn.x,oi.z,0,-oi.x,-qn.y,qn.x,0,-Zn.y,Zn.x,0,-oi.y,oi.x,0];return!co(t,wi,Ei,Ti,Ss)||(t=[1,0,0,0,1,0,0,0,1],!co(t,wi,Ei,Ti,Ss))?!1:(ws.crossVectors(qn,Zn),t=[ws.x,ws.y,ws.z],co(t,wi,Ei,Ti,Ss))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Dn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Dn=[new L,new L,new L,new L,new L,new L,new L,new L],xn=new L,ys=new Mi,wi=new L,Ei=new L,Ti=new L,qn=new L,Zn=new L,oi=new L,ts=new L,Ss=new L,ws=new L,ri=new L;function co(i,e,t,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){ri.fromArray(i,o);const a=s.x*Math.abs(ri.x)+s.y*Math.abs(ri.y)+s.z*Math.abs(ri.z),c=e.dot(ri),l=t.dot(ri),u=n.dot(ri);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}const Zl=new Mi,ns=new L,lo=new L;class vs{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Zl.setFromPoints(e).getCenter(n);let s=0;for(let o=0,r=e.length;o<r;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ns.subVectors(e,this.center);const t=ns.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ns,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ns.copy(e.center).add(lo)),this.expandByPoint(ns.copy(e.center).sub(lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ln=new L,uo=new L,Es=new L,Kn=new L,fo=new L,Ts=new L,ho=new L;class Kl{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uo.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(uo);const o=e.distanceTo(t)*.5,r=-this.direction.dot(Es),a=Kn.dot(this.direction),c=-Kn.dot(Es),l=Kn.lengthSq(),u=Math.abs(1-r*r);let d,f,m,_;if(u>0)if(d=r*c-a,f=r*a-c,_=o*u,d>=0)if(f>=-_)if(f<=_){const x=1/u;d*=x,f*=x,m=d*(d+r*f+2*a)+f*(r*d+f+2*c)+l}else f=o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*c)+l;else f=-o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-r*o+a)),f=d>0?-o:Math.min(Math.max(-o,-c),o),m=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-o,-c),o),m=f*(f+2*c)+l):(d=Math.max(0,-(r*o+a)),f=d>0?o:Math.min(Math.max(-o,-c),o),m=-d*d+f*(f+2*c)+l);else f=r>0?-o:o,d=Math.max(0,-(r*f+a)),m=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(uo).addScaledVector(Es,f),m}intersectSphere(e,t){Ln.subVectors(e.center,this.origin);const n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,o=e.radius*e.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,r,a,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(o=(e.min.y-f.y)*u,r=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,r=(e.min.y-f.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,n,s,o){fo.subVectors(t,e),Ts.subVectors(n,e),ho.crossVectors(fo,Ts);let r=this.direction.dot(ho),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Kn.subVectors(this.origin,e);const c=a*this.direction.dot(Ts.crossVectors(Kn,Ts));if(c<0)return null;const l=a*this.direction.dot(fo.cross(Kn));if(l<0||c+l>r)return null;const u=-a*Kn.dot(ho);return u<0?null:this.at(u/r,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Dt{constructor(e,t,n,s,o,r,a,c,l,u,d,f,m,_,x,p){Dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,r,a,c,l,u,d,f,m,_,x,p)}set(e,t,n,s,o,r,a,c,l,u,d,f,m,_,x,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=o,h[5]=r,h[9]=a,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=m,h[7]=_,h[11]=x,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/bi.setFromMatrixColumn(e,0).length(),o=1/bi.setFromMatrixColumn(e,1).length(),r=1/bi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){const f=r*u,m=r*d,_=a*u,x=a*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=m+_*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=_+m*l,t[10]=r*c}else if(e.order==="YXZ"){const f=c*u,m=c*d,_=l*u,x=l*d;t[0]=f+x*a,t[4]=_*a-m,t[8]=r*l,t[1]=r*d,t[5]=r*u,t[9]=-a,t[2]=m*a-_,t[6]=x+f*a,t[10]=r*c}else if(e.order==="ZXY"){const f=c*u,m=c*d,_=l*u,x=l*d;t[0]=f-x*a,t[4]=-r*d,t[8]=_+m*a,t[1]=m+_*a,t[5]=r*u,t[9]=x-f*a,t[2]=-r*l,t[6]=a,t[10]=r*c}else if(e.order==="ZYX"){const f=r*u,m=r*d,_=a*u,x=a*d;t[0]=c*u,t[4]=_*l-m,t[8]=f*l+x,t[1]=c*d,t[5]=x*l+f,t[9]=m*l-_,t[2]=-l,t[6]=a*c,t[10]=r*c}else if(e.order==="YZX"){const f=r*c,m=r*l,_=a*c,x=a*l;t[0]=c*u,t[4]=x-f*d,t[8]=_*d+m,t[1]=d,t[5]=r*u,t[9]=-a*u,t[2]=-l*u,t[6]=m*d+_,t[10]=f-x*d}else if(e.order==="XZY"){const f=r*c,m=r*l,_=a*c,x=a*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+x,t[5]=r*u,t[9]=m*d-_,t[2]=_*d-m,t[6]=a*u,t[10]=x*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($l,e,jl)}lookAt(e,t,n){const s=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),$n.crossVectors(n,rn),$n.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),$n.crossVectors(n,rn)),$n.normalize(),bs.crossVectors(rn,$n),s[0]=$n.x,s[4]=bs.x,s[8]=rn.x,s[1]=$n.y,s[5]=bs.y,s[9]=rn.y,s[2]=$n.z,s[6]=bs.z,s[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],m=n[13],_=n[2],x=n[6],p=n[10],h=n[14],y=n[3],E=n[7],w=n[11],D=n[15],R=s[0],C=s[4],I=s[8],A=s[12],M=s[1],U=s[5],G=s[9],z=s[13],se=s[2],X=s[6],j=s[10],ne=s[14],W=s[3],_e=s[7],Ae=s[11],Te=s[15];return o[0]=r*R+a*M+c*se+l*W,o[4]=r*C+a*U+c*X+l*_e,o[8]=r*I+a*G+c*j+l*Ae,o[12]=r*A+a*z+c*ne+l*Te,o[1]=u*R+d*M+f*se+m*W,o[5]=u*C+d*U+f*X+m*_e,o[9]=u*I+d*G+f*j+m*Ae,o[13]=u*A+d*z+f*ne+m*Te,o[2]=_*R+x*M+p*se+h*W,o[6]=_*C+x*U+p*X+h*_e,o[10]=_*I+x*G+p*j+h*Ae,o[14]=_*A+x*z+p*ne+h*Te,o[3]=y*R+E*M+w*se+D*W,o[7]=y*C+E*U+w*X+D*_e,o[11]=y*I+E*G+w*j+D*Ae,o[15]=y*A+E*z+w*ne+D*Te,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],r=e[1],a=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],m=e[14],_=e[3],x=e[7],p=e[11],h=e[15];return _*(+o*c*d-s*l*d-o*a*f+n*l*f+s*a*m-n*c*m)+x*(+t*c*m-t*l*f+o*r*f-s*r*m+s*l*u-o*c*u)+p*(+t*l*d-t*a*m-o*r*d+n*r*m+o*a*u-n*l*u)+h*(-s*a*u-t*c*d+t*a*f+s*r*d-n*r*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],r=e[4],a=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],m=e[11],_=e[12],x=e[13],p=e[14],h=e[15],y=d*p*l-x*f*l+x*c*m-a*p*m-d*c*h+a*f*h,E=_*f*l-u*p*l-_*c*m+r*p*m+u*c*h-r*f*h,w=u*x*l-_*d*l+_*a*m-r*x*m-u*a*h+r*d*h,D=_*d*c-u*x*c-_*a*f+r*x*f+u*a*p-r*d*p,R=t*y+n*E+s*w+o*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return e[0]=y*C,e[1]=(x*f*o-d*p*o-x*s*m+n*p*m+d*s*h-n*f*h)*C,e[2]=(a*p*o-x*c*o+x*s*l-n*p*l-a*s*h+n*c*h)*C,e[3]=(d*c*o-a*f*o-d*s*l+n*f*l+a*s*m-n*c*m)*C,e[4]=E*C,e[5]=(u*p*o-_*f*o+_*s*m-t*p*m-u*s*h+t*f*h)*C,e[6]=(_*c*o-r*p*o-_*s*l+t*p*l+r*s*h-t*c*h)*C,e[7]=(r*f*o-u*c*o+u*s*l-t*f*l-r*s*m+t*c*m)*C,e[8]=w*C,e[9]=(_*d*o-u*x*o-_*n*m+t*x*m+u*n*h-t*d*h)*C,e[10]=(r*x*o-_*a*o+_*n*l-t*x*l-r*n*h+t*a*h)*C,e[11]=(u*a*o-r*d*o-u*n*l+t*d*l+r*n*m-t*a*m)*C,e[12]=D*C,e[13]=(u*x*s-_*d*s+_*n*f-t*x*f-u*n*p+t*d*p)*C,e[14]=(_*a*s-r*x*s-_*n*c+t*x*c+r*n*p-t*a*p)*C,e[15]=(r*d*s-u*a*s+u*n*c-t*d*c-r*n*f+t*a*f)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,r=e.x,a=e.y,c=e.z,l=o*r,u=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*r,0,l*c-s*a,u*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,r){return this.set(1,n,o,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,r=t._y,a=t._z,c=t._w,l=o+o,u=r+r,d=a+a,f=o*l,m=o*u,_=o*d,x=r*u,p=r*d,h=a*d,y=c*l,E=c*u,w=c*d,D=n.x,R=n.y,C=n.z;return s[0]=(1-(x+h))*D,s[1]=(m+w)*D,s[2]=(_-E)*D,s[3]=0,s[4]=(m-w)*R,s[5]=(1-(f+h))*R,s[6]=(p+y)*R,s[7]=0,s[8]=(_+E)*C,s[9]=(p-y)*C,s[10]=(1-(f+x))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let o=bi.set(s[0],s[1],s[2]).length();const r=bi.set(s[4],s[5],s[6]).length(),a=bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],Mn.copy(this);const l=1/o,u=1/r,d=1/a;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=u,Mn.elements[5]*=u,Mn.elements[6]*=u,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,t.setFromRotationMatrix(Mn),n.x=o,n.y=r,n.z=a,this}makePerspective(e,t,n,s,o,r,a=kn){const c=this.elements,l=2*o/(t-e),u=2*o/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let m,_;if(a===kn)m=-(r+o)/(r-o),_=-2*r*o/(r-o);else if(a===Js)m=-r/(r-o),_=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,o,r,a=kn){const c=this.elements,l=1/(t-e),u=1/(n-s),d=1/(r-o),f=(t+e)*l,m=(n+s)*u;let _,x;if(a===kn)_=(r+o)*d,x=-2*d;else if(a===Js)_=o*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const bi=new L,Mn=new Dt,$l=new L(0,0,0),jl=new L(1,1,1),$n=new L,bs=new L,rn=new L,jr=new Dt,Jr=new _s;class Yn{constructor(e=0,t=0,n=0,s=Yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(gt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-gt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(gt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-gt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(gt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-gt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jr.setFromEuler(this),this.setFromQuaternion(Jr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yn.DEFAULT_ORDER="XYZ";class dc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Jl=0;const Qr=new L,Ai=new _s,In=new Dt,As=new L,is=new L,Ql=new L,eu=new _s,ea=new L(1,0,0),ta=new L(0,1,0),na=new L(0,0,1),ia={type:"added"},tu={type:"removed"},Ri={type:"childadded",child:null},po={type:"childremoved",child:null};class nn extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jl++}),this.uuid=Ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=nn.DEFAULT_UP.clone();const e=new L,t=new Yn,n=new _s,s=new L(1,1,1);function o(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Dt},normalMatrix:{value:new ut}}),this.matrix=new Dt,this.matrixWorld=new Dt,this.matrixAutoUpdate=nn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(e,t){return Ai.setFromAxisAngle(e,t),this.quaternion.premultiply(Ai),this}rotateX(e){return this.rotateOnAxis(ea,e)}rotateY(e){return this.rotateOnAxis(ta,e)}rotateZ(e){return this.rotateOnAxis(na,e)}translateOnAxis(e,t){return Qr.copy(e).applyQuaternion(this.quaternion),this.position.add(Qr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ea,e)}translateY(e){return this.translateOnAxis(ta,e)}translateZ(e){return this.translateOnAxis(na,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?As.copy(e):As.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(is,As,this.up):In.lookAt(As,is,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(In),this.quaternion.premultiply(Ai.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ia),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tu),po.child=e,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),In.multiply(e.parent.matrixWorld)),e.applyMatrix4(In),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ia),Ri.child=e,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,Ql),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,eu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];o(e.shapes,d)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(e.materials,this.material[c]));s.material=a}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(e.animations,c))}}if(t){const a=r(e.geometries),c=r(e.materials),l=r(e.textures),u=r(e.images),d=r(e.shapes),f=r(e.skeletons),m=r(e.animations),_=r(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function r(a){const c=[];for(const l in a){const u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}nn.DEFAULT_UP=new L(0,1,0);nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new L,Un=new L,mo=new L,Fn=new L,Ci=new L,Pi=new L,sa=new L,go=new L,_o=new L,vo=new L,xo=new It,Mo=new It,yo=new It;class wn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){yn.subVectors(s,t),Un.subVectors(n,t),mo.subVectors(e,t);const r=yn.dot(yn),a=yn.dot(Un),c=yn.dot(mo),l=Un.dot(Un),u=Un.dot(mo),d=r*l-a*a;if(d===0)return o.set(0,0,0),null;const f=1/d,m=(l*c-a*u)*f,_=(r*u-a*c)*f;return o.set(1-m-_,_,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(e,t,n,s,o,r,a,c){return this.getBarycoord(e,t,n,s,Fn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Fn.x),c.addScaledVector(r,Fn.y),c.addScaledVector(a,Fn.z),c)}static getInterpolatedAttribute(e,t,n,s,o,r){return xo.setScalar(0),Mo.setScalar(0),yo.setScalar(0),xo.fromBufferAttribute(e,t),Mo.fromBufferAttribute(e,n),yo.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(xo,o.x),r.addScaledVector(Mo,o.y),r.addScaledVector(yo,o.z),r}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Un.subVectors(e,t),yn.cross(Un).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),yn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return wn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return wn.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let r,a;Ci.subVectors(s,n),Pi.subVectors(o,n),go.subVectors(e,n);const c=Ci.dot(go),l=Pi.dot(go);if(c<=0&&l<=0)return t.copy(n);_o.subVectors(e,s);const u=Ci.dot(_o),d=Pi.dot(_o);if(u>=0&&d<=u)return t.copy(s);const f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return r=c/(c-u),t.copy(n).addScaledVector(Ci,r);vo.subVectors(e,o);const m=Ci.dot(vo),_=Pi.dot(vo);if(_>=0&&m<=_)return t.copy(o);const x=m*l-c*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),t.copy(n).addScaledVector(Pi,a);const p=u*_-m*d;if(p<=0&&d-u>=0&&m-_>=0)return sa.subVectors(o,s),a=(d-u)/(d-u+(m-_)),t.copy(s).addScaledVector(sa,a);const h=1/(p+x+f);return r=x*h,a=f*h,t.copy(n).addScaledVector(Ci,r).addScaledVector(Pi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const fc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function So(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class it{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=xt.workingColorSpace){return this.r=e,this.g=t,this.b=n,xt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=xt.workingColorSpace){if(e=Fr(e,1),t=gt(t,0,1),n=gt(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,r=2*n-o;this.r=So(r,o,e+1/3),this.g=So(r,o,e),this.b=So(r,o,e-1/3)}return xt.toWorkingColorSpace(this,s),this}setStyle(e,t=dn){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dn){const n=fc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Wn(e.r),this.g=Wn(e.g),this.b=Wn(e.b),this}copyLinearToSRGB(e){return this.r=Vi(e.r),this.g=Vi(e.g),this.b=Vi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dn){return xt.fromWorkingColorSpace(Wt.copy(this),e),Math.round(gt(Wt.r*255,0,255))*65536+Math.round(gt(Wt.g*255,0,255))*256+Math.round(gt(Wt.b*255,0,255))}getHexString(e=dn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.fromWorkingColorSpace(Wt.copy(this),t);const n=Wt.r,s=Wt.g,o=Wt.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const u=(a+r)/2;if(a===r)c=0,l=0;else{const d=r-a;switch(l=u<=.5?d/(r+a):d/(2-r-a),r){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.fromWorkingColorSpace(Wt.copy(this),t),e.r=Wt.r,e.g=Wt.g,e.b=Wt.b,e}getStyle(e=dn){xt.fromWorkingColorSpace(Wt.copy(this),e);const t=Wt.r,n=Wt.g,s=Wt.b;return e!==dn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(jn),this.setHSL(jn.h+e,jn.s+t,jn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(jn),e.getHSL(Rs);const n=ds(jn.h,Rs.h,t),s=ds(jn.s,Rs.s,t),o=ds(jn.l,Rs.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Wt=new it;it.NAMES=fc;let nu=0;class eo extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nu++}),this.uuid=Ji(),this.name="",this.type="Material",this.blending=_i,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ko,this.blendDst=zo,this.blendEquation=pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yi,this.stencilZFail=yi,this.stencilZPass=yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_i&&(n.blending=this.blending),this.side!==Pn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ko&&(n.blendSrc=this.blendSrc),this.blendDst!==zo&&(n.blendDst=this.blendDst),this.blendEquation!==pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(t){const o=s(e.textures),r=s(e.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class hc extends eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=$a,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ut=new L,Cs=new mt;class hn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wr,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXY(t,Cs.x,Cs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix3(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyMatrix4(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.applyNormalMatrix(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ut.fromBufferAttribute(this,t),Ut.transformDirection(e),this.setXYZ(t,Ut.x,Ut.y,Ut.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bi(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bi(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bi(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),s=jt(s,this.array),o=jt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wr&&(e.usage=this.usage),e}}class pc extends hn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class mc extends hn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class _t extends hn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let iu=0;const gn=new Dt,wo=new nn,Di=new L,an=new Mi,ss=new Mi,zt=new L;class Ft extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iu++}),this.uuid=Ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cc(e)?mc:pc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ut().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gn.makeRotationFromQuaternion(e),this.applyMatrix4(gn),this}rotateX(e){return gn.makeRotationX(e),this.applyMatrix4(gn),this}rotateY(e){return gn.makeRotationY(e),this.applyMatrix4(gn),this}rotateZ(e){return gn.makeRotationZ(e),this.applyMatrix4(gn),this}translate(e,t,n){return gn.makeTranslation(e,t,n),this.applyMatrix4(gn),this}scale(e,t,n){return gn.makeScale(e,t,n),this.applyMatrix4(gn),this}lookAt(e){return wo.lookAt(e),wo.updateMatrix(),this.applyMatrix4(wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,o=e.length;s<o;s++){const r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _t(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];an.setFromBufferAttribute(o),this.morphTargetsRelative?(zt.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(zt),zt.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(zt)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(e),t)for(let o=0,r=t.length;o<r;o++){const a=t[o];ss.setFromBufferAttribute(a),this.morphTargetsRelative?(zt.addVectors(an.min,ss.min),an.expandByPoint(zt),zt.addVectors(an.max,ss.max),an.expandByPoint(zt)):(an.expandByPoint(ss.min),an.expandByPoint(ss.max))}an.getCenter(n);let s=0;for(let o=0,r=e.count;o<r;o++)zt.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(zt));if(t)for(let o=0,r=t.length;o<r;o++){const a=t[o],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)zt.fromBufferAttribute(a,l),c&&(Di.fromBufferAttribute(e,l),zt.add(Di)),s=Math.max(s,n.distanceToSquared(zt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new L,c[I]=new L;const l=new L,u=new L,d=new L,f=new mt,m=new mt,_=new mt,x=new L,p=new L;function h(I,A,M){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,M),f.fromBufferAttribute(o,I),m.fromBufferAttribute(o,A),_.fromBufferAttribute(o,M),u.sub(l),d.sub(l),m.sub(f),_.sub(f);const U=1/(m.x*_.y-_.x*m.y);isFinite(U)&&(x.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(U),p.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(U),a[I].add(x),a[A].add(x),a[M].add(x),c[I].add(p),c[A].add(p),c[M].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let I=0,A=y.length;I<A;++I){const M=y[I],U=M.start,G=M.count;for(let z=U,se=U+G;z<se;z+=3)h(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const E=new L,w=new L,D=new L,R=new L;function C(I){D.fromBufferAttribute(s,I),R.copy(D);const A=a[I];E.copy(A),E.sub(D.multiplyScalar(D.dot(A))).normalize(),w.crossVectors(R,A);const U=w.dot(c[I])<0?-1:1;r.setXYZW(I,E.x,E.y,E.z,U)}for(let I=0,A=y.length;I<A;++I){const M=y[I],U=M.start,G=M.count;for(let z=U,se=U+G;z<se;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);const s=new L,o=new L,r=new L,a=new L,c=new L,l=new L,u=new L,d=new L;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(u),c.add(u),l.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),r.fromBufferAttribute(t,f+2),u.subVectors(r,o),d.subVectors(s,o),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)zt.fromBufferAttribute(e,t),zt.normalize(),e.setXYZ(t,zt.x,zt.y,zt.z)}toNonIndexed(){function e(a,c){const l=a.array,u=a.itemSize,d=a.normalized,f=new l.constructor(c.length*u);let m=0,_=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*u;for(let h=0;h<u;h++)f[_++]=l[m++]}return new hn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ft,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=e(c,n);t.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let u=0,d=l.length;u<d;u++){const f=l[u],m=e(f,n);c.push(m)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){const m=l[d];u.push(m.toJSON(e.data))}u.length>0&&(s[c]=u,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const o=e.morphAttributes;for(const l in o){const u=[],d=o[l];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const r=e.groups;for(let l=0,u=r.length;l<u;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oa=new Dt,ai=new Kl,Ps=new vs,ra=new L,Ds=new L,Ls=new L,Is=new L,Eo=new L,Us=new L,aa=new L,Fs=new L;class b extends nn{constructor(e=new Ft,t=new hc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(o&&a){Us.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=a[c],d=o[c];u!==0&&(Eo.fromBufferAttribute(d,e),r?Us.addScaledVector(Eo,u):Us.addScaledVector(Eo.sub(t),u))}t.add(Us)}return t}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ps.copy(n.boundingSphere),Ps.applyMatrix4(o),ai.copy(e.ray).recast(e.near),!(Ps.containsPoint(ai.origin)===!1&&(ai.intersectSphere(Ps,ra)===null||ai.origin.distanceToSquared(ra)>(e.far-e.near)**2))&&(oa.copy(o).invert(),ai.copy(e.ray).applyMatrix4(oa),!(n.boundingBox!==null&&ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ai)))}_computeIntersections(e,t,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,m=o.drawRange;if(a!==null)if(Array.isArray(r))for(let _=0,x=f.length;_<x;_++){const p=f[_],h=r[p.materialIndex],y=Math.max(p.start,m.start),E=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let w=y,D=E;w<D;w+=3){const R=a.getX(w),C=a.getX(w+1),I=a.getX(w+2);s=Ns(this,h,e,n,l,u,d,R,C,I),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=_,h=x;p<h;p+=3){const y=a.getX(p),E=a.getX(p+1),w=a.getX(p+2);s=Ns(this,r,e,n,l,u,d,y,E,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let _=0,x=f.length;_<x;_++){const p=f[_],h=r[p.materialIndex],y=Math.max(p.start,m.start),E=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let w=y,D=E;w<D;w+=3){const R=w,C=w+1,I=w+2;s=Ns(this,h,e,n,l,u,d,R,C,I),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const _=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=_,h=x;p<h;p+=3){const y=p,E=p+1,w=p+2;s=Ns(this,r,e,n,l,u,d,y,E,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function su(i,e,t,n,s,o,r,a){let c;if(e.side===Qt?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,e.side===Pn,a),c===null)return null;Fs.copy(a),Fs.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Fs);return l<t.near||l>t.far?null:{distance:l,point:Fs.clone(),object:i}}function Ns(i,e,t,n,s,o,r,a,c,l){i.getVertexPosition(a,Ds),i.getVertexPosition(c,Ls),i.getVertexPosition(l,Is);const u=su(i,e,t,n,Ds,Ls,Is,aa);if(u){const d=new L;wn.getBarycoord(aa,Ds,Ls,Is,d),s&&(u.uv=wn.getInterpolatedAttribute(s,a,c,l,d,new mt)),o&&(u.uv1=wn.getInterpolatedAttribute(o,a,c,l,d,new mt)),r&&(u.normal=wn.getInterpolatedAttribute(r,a,c,l,d,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new L,materialIndex:0};wn.getNormal(Ds,Ls,Is,f.normal),u.face=f,u.barycoord=d}return u}class re extends Ft{constructor(e=1,t=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],u=[],d=[];let f=0,m=0;_("z","y","x",-1,-1,n,t,e,r,o,0),_("z","y","x",1,-1,n,t,-e,r,o,1),_("x","z","y",1,1,e,n,t,s,r,2),_("x","z","y",1,-1,e,n,-t,s,r,3),_("x","y","z",1,-1,e,t,n,s,o,4),_("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new _t(l,3)),this.setAttribute("normal",new _t(u,3)),this.setAttribute("uv",new _t(d,2));function _(x,p,h,y,E,w,D,R,C,I,A){const M=w/C,U=D/I,G=w/2,z=D/2,se=R/2,X=C+1,j=I+1;let ne=0,W=0;const _e=new L;for(let Ae=0;Ae<j;Ae++){const Te=Ae*U-z;for(let Fe=0;Fe<X;Fe++){const We=Fe*M-G;_e[x]=We*y,_e[p]=Te*E,_e[h]=se,l.push(_e.x,_e.y,_e.z),_e[x]=0,_e[p]=0,_e[h]=R>0?1:-1,u.push(_e.x,_e.y,_e.z),d.push(Fe/C),d.push(1-Ae/I),ne+=1}}for(let Ae=0;Ae<I;Ae++)for(let Te=0;Te<C;Te++){const Fe=f+Te+X*Ae,We=f+Te+X*(Ae+1),te=f+(Te+1)+X*(Ae+1),fe=f+(Te+1)+X*Ae;c.push(Fe,We,fe),c.push(We,te,fe),W+=6}a.addGroup(m,W,A),m+=W,f+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new re(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ki(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Jt(i){const e={};for(let t=0;t<i.length;t++){const n=Ki(i[t]);for(const s in n)e[s]=n[s]}return e}function ou(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function gc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const _c={clone:Ki,merge:Jt};var ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zt extends eo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ru,this.fragmentShader=au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=ou(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class vc extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Dt,this.projectionMatrix=new Dt,this.projectionMatrixInverse=new Dt,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new L,ca=new mt,la=new mt;class vn extends vc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,ca,la),t.subVectors(la,ca)}setViewOffset(e,t,n,s,o,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(us*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,t-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Li=-90,Ii=1;class cu extends nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(Li,Ii,e,t);s.layers=this.layers,this.add(s);const o=new vn(Li,Ii,e,t);o.layers=this.layers,this.add(o);const r=new vn(Li,Ii,e,t);r.layers=this.layers,this.add(r);const a=new vn(Li,Ii,e,t);a.layers=this.layers,this.add(a);const c=new vn(Li,Ii,e,t);c.layers=this.layers,this.add(c);const l=new vn(Li,Ii,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,r,a,c]=t;for(const l of t)this.remove(l);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,r),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,m),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class xc extends qt{constructor(e,t,n,s,o,r,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Xi,super(e,t,n,s,o,r,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class lu extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new re(5,5,5),o=new Zt({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qt,blending:Hn});o.uniforms.tEquirect.value=t;const r=new b(s,o),a=t.minFilter;return t.minFilter===ti&&(t.minFilter=En),new cu(1,10,this).update(e,r),t.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(e,t,n,s){const o=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(o)}}class uu extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class du extends qt{constructor(e=null,t=1,n=1,s,o,r,a,c,l=fn,u=fn,d,f){super(null,r,a,c,l,u,s,o,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class fs extends hn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Ui=new Dt,ua=new Dt,Os=[],da=new Mi,fu=new Dt,os=new b,rs=new vs;class fa extends b{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),da.copy(e.boundingBox).applyMatrix4(Ui),this.boundingBox.union(da)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new vs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ui),rs.copy(e.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(rs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=e*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rs.copy(this.boundingSphere),rs.applyMatrix4(n),e.ray.intersectsSphere(rs)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ui),ua.multiplyMatrices(n,Ui),os.matrixWorld=ua,os.raycast(e,Os);for(let r=0,a=Os.length;r<a;r++){const c=Os[r];c.instanceId=o,c.object=this,t.push(c)}Os.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new du(new Float32Array(s*this.count),s,this.count,Dr,Cn));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*e;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const To=new L,hu=new L,pu=new ut;class fi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=To.subVectors(n,t).cross(hu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(To),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||pu.getNormalMatrix(e),s=this.coplanarPoint(To).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ci=new vs,Bs=new L;class Mc{constructor(e=new fi,t=new fi,n=new fi,s=new fi,o=new fi,r=new fi){this.planes=[e,t,n,s,o,r]}set(e,t,n,s,o,r){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn){const n=this.planes,s=e.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],u=s[5],d=s[6],f=s[7],m=s[8],_=s[9],x=s[10],p=s[11],h=s[12],y=s[13],E=s[14],w=s[15];if(n[0].setComponents(c-o,f-l,p-m,w-h).normalize(),n[1].setComponents(c+o,f+l,p+m,w+h).normalize(),n[2].setComponents(c+r,f+u,p+_,w+y).normalize(),n[3].setComponents(c-r,f-u,p-_,w-y).normalize(),n[4].setComponents(c-a,f-d,p-x,w-E).normalize(),t===kn)n[5].setComponents(c+a,f+d,p+x,w+E).normalize();else if(t===Js)n[5].setComponents(a,d,x,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ci)}intersectsSprite(e){return ci.center.set(0,0,0),ci.radius=.7071067811865476,ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(ci)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Bs.x=s.normal.x>0?e.max.x:e.min.x,Bs.y=s.normal.y>0?e.max.y:e.min.y,Bs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class st extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}}class yc extends qt{constructor(e,t,n,s,o,r,a,c,l,u=Hi){if(u!==Hi&&u!==Zi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Hi&&(n=vi),n===void 0&&u===Zi&&(n=qi),super(null,s,o,r,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:fn,this.minFilter=c!==void 0?c:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ii extends Ft{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const o=[],r=[],a=[],c=[],l=new L,u=new mt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const m=n+d/t*s;l.x=e*Math.cos(m),l.y=e*Math.sin(m),r.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(r[f]/e+1)/2,u.y=(r[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new _t(r,3)),this.setAttribute("normal",new _t(a,3)),this.setAttribute("uv",new _t(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Le extends Ft{constructor(e=1,t=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],d=[],f=[],m=[];let _=0;const x=[],p=n/2;let h=0;y(),r===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new _t(d,3)),this.setAttribute("normal",new _t(f,3)),this.setAttribute("uv",new _t(m,2));function y(){const w=new L,D=new L;let R=0;const C=(t-e)/n;for(let I=0;I<=o;I++){const A=[],M=I/o,U=M*(t-e)+e;for(let G=0;G<=s;G++){const z=G/s,se=z*c+a,X=Math.sin(se),j=Math.cos(se);D.x=U*X,D.y=-M*n+p,D.z=U*j,d.push(D.x,D.y,D.z),w.set(X,C,j).normalize(),f.push(w.x,w.y,w.z),m.push(z,1-M),A.push(_++)}x.push(A)}for(let I=0;I<s;I++)for(let A=0;A<o;A++){const M=x[A][I],U=x[A+1][I],G=x[A+1][I+1],z=x[A][I+1];(e>0||A!==0)&&(u.push(M,U,z),R+=3),(t>0||A!==o-1)&&(u.push(U,G,z),R+=3)}l.addGroup(h,R,0),h+=R}function E(w){const D=_,R=new mt,C=new L;let I=0;const A=w===!0?e:t,M=w===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,p*M,0),f.push(0,M,0),m.push(.5,.5),_++;const U=_;for(let G=0;G<=s;G++){const se=G/s*c+a,X=Math.cos(se),j=Math.sin(se);C.x=A*j,C.y=p*M,C.z=A*X,d.push(C.x,C.y,C.z),f.push(0,M,0),R.x=X*.5+.5,R.y=j*.5*M+.5,m.push(R.x,R.y),_++}for(let G=0;G<s;G++){const z=D+G,se=U+G;w===!0?u.push(se,se+1,z):u.push(se+1,se,z),I+=3}l.addGroup(h,I,w===!0?1:2),h+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Le(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zn extends Le{constructor(e=1,t=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,e,t,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(e){return new zn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Nr extends Ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const o=[],r=[];a(s),l(n),u(),this.setAttribute("position",new _t(o,3)),this.setAttribute("normal",new _t(o.slice(),3)),this.setAttribute("uv",new _t(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const E=new L,w=new L,D=new L;for(let R=0;R<t.length;R+=3)m(t[R+0],E),m(t[R+1],w),m(t[R+2],D),c(E,w,D,y)}function c(y,E,w,D){const R=D+1,C=[];for(let I=0;I<=R;I++){C[I]=[];const A=y.clone().lerp(w,I/R),M=E.clone().lerp(w,I/R),U=R-I;for(let G=0;G<=U;G++)G===0&&I===R?C[I][G]=A:C[I][G]=A.clone().lerp(M,G/U)}for(let I=0;I<R;I++)for(let A=0;A<2*(R-I)-1;A++){const M=Math.floor(A/2);A%2===0?(f(C[I][M+1]),f(C[I+1][M]),f(C[I][M])):(f(C[I][M+1]),f(C[I+1][M+1]),f(C[I+1][M]))}}function l(y){const E=new L;for(let w=0;w<o.length;w+=3)E.x=o[w+0],E.y=o[w+1],E.z=o[w+2],E.normalize().multiplyScalar(y),o[w+0]=E.x,o[w+1]=E.y,o[w+2]=E.z}function u(){const y=new L;for(let E=0;E<o.length;E+=3){y.x=o[E+0],y.y=o[E+1],y.z=o[E+2];const w=p(y)/2/Math.PI+.5,D=h(y)/Math.PI+.5;r.push(w,1-D)}_(),d()}function d(){for(let y=0;y<r.length;y+=6){const E=r[y+0],w=r[y+2],D=r[y+4],R=Math.max(E,w,D),C=Math.min(E,w,D);R>.9&&C<.1&&(E<.2&&(r[y+0]+=1),w<.2&&(r[y+2]+=1),D<.2&&(r[y+4]+=1))}}function f(y){o.push(y.x,y.y,y.z)}function m(y,E){const w=y*3;E.x=e[w+0],E.y=e[w+1],E.z=e[w+2]}function _(){const y=new L,E=new L,w=new L,D=new L,R=new mt,C=new mt,I=new mt;for(let A=0,M=0;A<o.length;A+=9,M+=6){y.set(o[A+0],o[A+1],o[A+2]),E.set(o[A+3],o[A+4],o[A+5]),w.set(o[A+6],o[A+7],o[A+8]),R.set(r[M+0],r[M+1]),C.set(r[M+2],r[M+3]),I.set(r[M+4],r[M+5]),D.copy(y).add(E).add(w).divideScalar(3);const U=p(D);x(R,M+0,y,U),x(C,M+2,E,U),x(I,M+4,w,U)}}function x(y,E,w,D){D<0&&y.x===1&&(r[E]=y.x-1),w.x===0&&w.z===0&&(r[E]=D/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nr(e.vertices,e.indices,e.radius,e.details)}}class Or extends Nr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],r=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,r,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Or(e.radius,e.detail)}}class Mt extends Ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,r=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,d=e/a,f=t/c,m=[],_=[],x=[],p=[];for(let h=0;h<u;h++){const y=h*f-r;for(let E=0;E<l;E++){const w=E*d-o;_.push(w,-y,0),x.push(0,0,1),p.push(E/a),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<a;y++){const E=y+l*h,w=y+l*(h+1),D=y+1+l*(h+1),R=y+1+l*h;m.push(E,w,R),m.push(w,D,R)}this.setIndex(m),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Yt extends Ft{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const u=[],d=new L,f=new L,m=[],_=[],x=[],p=[];for(let h=0;h<=n;h++){const y=[],E=h/n;let w=0;h===0&&r===0?w=.5/t:h===n&&c===Math.PI&&(w=-.5/t);for(let D=0;D<=t;D++){const R=D/t;d.x=-e*Math.cos(s+R*o)*Math.sin(r+E*a),d.y=e*Math.cos(r+E*a),d.z=e*Math.sin(s+R*o)*Math.sin(r+E*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(R+w,1-E),y.push(l++)}u.push(y)}for(let h=0;h<n;h++)for(let y=0;y<t;y++){const E=u[h][y+1],w=u[h][y],D=u[h+1][y],R=u[h+1][y+1];(h!==0||r>0)&&m.push(E,w,R),(h!==n-1||c<Math.PI)&&m.push(w,D,R)}this.setIndex(m),this.setAttribute("position",new _t(_,3)),this.setAttribute("normal",new _t(x,3)),this.setAttribute("uv",new _t(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Xt extends Ft{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],u=new L,d=new L,f=new L;for(let m=0;m<=n;m++)for(let _=0;_<=s;_++){const x=_/s*o,p=m/n*Math.PI*2;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),a.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(_/s),l.push(m/n)}for(let m=1;m<=n;m++)for(let _=1;_<=s;_++){const x=(s+1)*m+_-1,p=(s+1)*(m-1)+_-1,h=(s+1)*(m-1)+_,y=(s+1)*m+_;r.push(x,p,y),r.push(p,h,y)}this.setIndex(r),this.setAttribute("position",new _t(a,3)),this.setAttribute("normal",new _t(c,3)),this.setAttribute("uv",new _t(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class mu extends eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gu extends eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ha={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class _u{constructor(e,t,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,o===!1&&s.onStart!==void 0&&s.onStart(u,r,a),o=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){const m=l[d],_=l[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null}}}const vu=new _u;class Br{constructor(e){this.manager=e!==void 0?e:vu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Br.DEFAULT_MATERIAL_NAME="__DEFAULT";class xu extends Br{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,r=ha.get(e);if(r!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(r),o.manager.itemEnd(e)},0),r;const a=gs("img");function c(){u(),ha.add(e,this),t&&t(this),o.manager.itemEnd(e)}function l(d){u(),s&&s(d),o.manager.itemError(e),o.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(e),a.src=e,a}}class Mu extends Br{constructor(e){super(e)}load(e,t,n,s){const o=new qt,r=new xu(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(e,function(a){o.image=a,o.needsUpdate=!0,t!==void 0&&t(o)},n,s),o}}class Sc extends vc{constructor(e=-1,t=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,r=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class yu extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class wc{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pa(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=pa();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function pa(){return performance.now()}function ma(i,e,t,n){const s=Su(n);switch(t){case tc:return i*e;case ic:return i*e;case sc:return i*e*2;case Dr:return i*e/s.components*s.byteLength;case Lr:return i*e/s.components*s.byteLength;case oc:return i*e*2/s.components*s.byteLength;case Ir:return i*e*2/s.components*s.byteLength;case nc:return i*e*3/s.components*s.byteLength;case Tn:return i*e*4/s.components*s.byteLength;case Ur:return i*e*4/s.components*s.byteLength;case Xs:case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qs:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:case er:return Math.max(i,16)*Math.max(e,8)/4;case jo:case Qo:return Math.max(i,8)*Math.max(e,8)/2;case tr:case nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case or:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rr:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ar:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case cr:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ur:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case dr:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case hr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _r:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ks:case vr:case xr:return Math.ceil(i/4)*Math.ceil(e/4)*16;case rc:case Mr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yr:case Sr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Su(i){switch(i){case Xn:case Ja:return{byteLength:1,components:1};case ps:case Qa:case $i:return{byteLength:2,components:1};case Cr:case Pr:return{byteLength:2,components:4};case vi:case Rr:case Cn:return{byteLength:4,components:1};case ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ar}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ar);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ec(){let i=null,e=!1,t=null,n=null;function s(o,r){t(o,r),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function wu(i){const e=new WeakMap;function t(a,c){const l=a.array,u=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const u=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,u);else{d.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<d.length;m++){const _=d[f],x=d[m];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++f,d[f]=x)}d.length=f+1;for(let m=0,_=d.length;m<_;m++){const x=d[m];i.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}var Eu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tu=`#ifdef USE_ALPHAHASH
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
#endif`,bu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Au=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ru=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pu=`#ifdef USE_AOMAP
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
#endif`,Du=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lu=`#ifdef USE_BATCHING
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
#endif`,Iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ou=`#ifdef USE_IRIDESCENCE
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
#endif`,Bu=`#ifdef USE_BUMPMAP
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
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,qu=`#define PI 3.141592653589793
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
} // validated`,Zu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ku=`vec3 transformedNormal = objectNormal;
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
#endif`,$u=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dd=`#ifdef USE_GRADIENTMAP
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
}`,fd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,md=`uniform bool receiveShadow;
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
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,_d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yd=`PhysicalMaterial material;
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
#endif`,Sd=`struct PhysicalMaterial {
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
}`,wd=`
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
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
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
#endif`,Td=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ad=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Pd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ld=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Id=`#if defined( USE_POINTS_UV )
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
#endif`,Ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Od=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Bd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kd=`#ifdef USE_MORPHTARGETS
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
#endif`,zd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yd=`#ifdef USE_NORMALMAP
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
#endif`,qd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$d=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ef=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,of=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lf=`float getShadowMask() {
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
}`,uf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,df=`#ifdef USE_SKINNING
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
#endif`,ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hf=`#ifdef USE_SKINNING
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
#endif`,pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_f=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vf=`#ifdef USE_TRANSMISSION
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
#endif`,xf=`#ifdef USE_TRANSMISSION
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
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ef=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tf=`uniform sampler2D t2D;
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Af=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pf=`#include <common>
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
}`,Df=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Lf=`#define DISTANCE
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
}`,If=`#define DISTANCE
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
}`,Uf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ff=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nf=`uniform float scale;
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
}`,Of=`uniform vec3 diffuse;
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
}`,Bf=`#include <common>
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
}`,kf=`uniform vec3 diffuse;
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
}`,zf=`#define LAMBERT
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
}`,Gf=`#define LAMBERT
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
}`,Hf=`#define MATCAP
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
}`,Vf=`#define MATCAP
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
}`,Wf=`#define NORMAL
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
}`,Xf=`#define NORMAL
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
}`,Yf=`#define PHONG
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
}`,qf=`#define PHONG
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
}`,Zf=`#define STANDARD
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
}`,Kf=`#define STANDARD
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
}`,$f=`#define TOON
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
}`,jf=`#define TOON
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
}`,Jf=`uniform float size;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,eh=`#include <common>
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
}`,th=`uniform vec3 color;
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
}`,nh=`uniform float rotation;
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
}`,ih=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:Eu,alphahash_pars_fragment:Tu,alphamap_fragment:bu,alphamap_pars_fragment:Au,alphatest_fragment:Ru,alphatest_pars_fragment:Cu,aomap_fragment:Pu,aomap_pars_fragment:Du,batching_pars_vertex:Lu,batching_vertex:Iu,begin_vertex:Uu,beginnormal_vertex:Fu,bsdfs:Nu,iridescence_fragment:Ou,bumpmap_pars_fragment:Bu,clipping_planes_fragment:ku,clipping_planes_pars_fragment:zu,clipping_planes_pars_vertex:Gu,clipping_planes_vertex:Hu,color_fragment:Vu,color_pars_fragment:Wu,color_pars_vertex:Xu,color_vertex:Yu,common:qu,cube_uv_reflection_fragment:Zu,defaultnormal_vertex:Ku,displacementmap_pars_vertex:$u,displacementmap_vertex:ju,emissivemap_fragment:Ju,emissivemap_pars_fragment:Qu,colorspace_fragment:ed,colorspace_pars_fragment:td,envmap_fragment:nd,envmap_common_pars_fragment:id,envmap_pars_fragment:sd,envmap_pars_vertex:od,envmap_physical_pars_fragment:gd,envmap_vertex:rd,fog_vertex:ad,fog_pars_vertex:cd,fog_fragment:ld,fog_pars_fragment:ud,gradientmap_pars_fragment:dd,lightmap_pars_fragment:fd,lights_lambert_fragment:hd,lights_lambert_pars_fragment:pd,lights_pars_begin:md,lights_toon_fragment:_d,lights_toon_pars_fragment:vd,lights_phong_fragment:xd,lights_phong_pars_fragment:Md,lights_physical_fragment:yd,lights_physical_pars_fragment:Sd,lights_fragment_begin:wd,lights_fragment_maps:Ed,lights_fragment_end:Td,logdepthbuf_fragment:bd,logdepthbuf_pars_fragment:Ad,logdepthbuf_pars_vertex:Rd,logdepthbuf_vertex:Cd,map_fragment:Pd,map_pars_fragment:Dd,map_particle_fragment:Ld,map_particle_pars_fragment:Id,metalnessmap_fragment:Ud,metalnessmap_pars_fragment:Fd,morphinstance_vertex:Nd,morphcolor_vertex:Od,morphnormal_vertex:Bd,morphtarget_pars_vertex:kd,morphtarget_vertex:zd,normal_fragment_begin:Gd,normal_fragment_maps:Hd,normal_pars_fragment:Vd,normal_pars_vertex:Wd,normal_vertex:Xd,normalmap_pars_fragment:Yd,clearcoat_normal_fragment_begin:qd,clearcoat_normal_fragment_maps:Zd,clearcoat_pars_fragment:Kd,iridescence_pars_fragment:$d,opaque_fragment:jd,packing:Jd,premultiplied_alpha_fragment:Qd,project_vertex:ef,dithering_fragment:tf,dithering_pars_fragment:nf,roughnessmap_fragment:sf,roughnessmap_pars_fragment:of,shadowmap_pars_fragment:rf,shadowmap_pars_vertex:af,shadowmap_vertex:cf,shadowmask_pars_fragment:lf,skinbase_vertex:uf,skinning_pars_vertex:df,skinning_vertex:ff,skinnormal_vertex:hf,specularmap_fragment:pf,specularmap_pars_fragment:mf,tonemapping_fragment:gf,tonemapping_pars_fragment:_f,transmission_fragment:vf,transmission_pars_fragment:xf,uv_pars_fragment:Mf,uv_pars_vertex:yf,uv_vertex:Sf,worldpos_vertex:wf,background_vert:Ef,background_frag:Tf,backgroundCube_vert:bf,backgroundCube_frag:Af,cube_vert:Rf,cube_frag:Cf,depth_vert:Pf,depth_frag:Df,distanceRGBA_vert:Lf,distanceRGBA_frag:If,equirect_vert:Uf,equirect_frag:Ff,linedashed_vert:Nf,linedashed_frag:Of,meshbasic_vert:Bf,meshbasic_frag:kf,meshlambert_vert:zf,meshlambert_frag:Gf,meshmatcap_vert:Hf,meshmatcap_frag:Vf,meshnormal_vert:Wf,meshnormal_frag:Xf,meshphong_vert:Yf,meshphong_frag:qf,meshphysical_vert:Zf,meshphysical_frag:Kf,meshtoon_vert:$f,meshtoon_frag:jf,points_vert:Jf,points_frag:Qf,shadow_vert:eh,shadow_frag:th,sprite_vert:nh,sprite_frag:ih},Ve={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Rn={basic:{uniforms:Jt([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:Jt([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new it(0)}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:Jt([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:Jt([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:Jt([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new it(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:Jt([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:Jt([Ve.points,Ve.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:Jt([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:Jt([Ve.common,Ve.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:Jt([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:Jt([Ve.sprite,Ve.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distanceRGBA:{uniforms:Jt([Ve.common,Ve.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distanceRGBA_vert,fragmentShader:dt.distanceRGBA_frag},shadow:{uniforms:Jt([Ve.lights,Ve.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Rn.physical={uniforms:Jt([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const ks={r:0,b:0,g:0},li=new Yn,sh=new Dt;function oh(i,e,t,n,s,o,r){const a=new it(0);let c=o===!0?0:1,l,u,d=null,f=0,m=null;function _(E){let w=E.isScene===!0?E.background:null;return w&&w.isTexture&&(w=(E.backgroundBlurriness>0?t:e).get(w)),w}function x(E){let w=!1;const D=_(E);D===null?h(a,c):D&&D.isColor&&(h(D,1),w=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(E,w){const D=_(w);D&&(D.isCubeTexture||D.mapping===Qs)?(u===void 0&&(u=new b(new re(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Ki(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,C,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),li.copy(w.backgroundRotation),li.x*=-1,li.y*=-1,li.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),u.material.uniforms.envMap.value=D,u.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(sh.makeRotationFromEuler(li)),u.material.toneMapped=xt.getTransfer(D.colorSpace)!==Tt,(d!==D||f!==D.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,d=D,f=D.version,m=i.toneMapping),u.layers.enableAll(),E.unshift(u,u.geometry,u.material,0,0,null)):D&&D.isTexture&&(l===void 0&&(l=new b(new Mt(2,2),new Zt({name:"BackgroundMaterial",uniforms:Ki(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=D,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=xt.getTransfer(D.colorSpace)!==Tt,D.matrixAutoUpdate===!0&&D.updateMatrix(),l.material.uniforms.uvTransform.value.copy(D.matrix),(d!==D||f!==D.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=D,f=D.version,m=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function h(E,w){E.getRGB(ks,gc(i)),n.buffers.color.setClear(ks.r,ks.g,ks.b,w,r)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),c=w,h(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,h(a,c)},render:x,addToRenderList:p,dispose:y}}function rh(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(M,U,G,z,se){let X=!1;const j=d(z,G,U);o!==j&&(o=j,l(o.object)),X=m(M,z,G,se),X&&_(M,z,G,se),se!==null&&e.update(se,i.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,w(M,U,G,z),se!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(se).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function d(M,U,G){const z=G.wireframe===!0;let se=n[M.id];se===void 0&&(se={},n[M.id]=se);let X=se[U.id];X===void 0&&(X={},se[U.id]=X);let j=X[z];return j===void 0&&(j=f(c()),X[z]=j),j}function f(M){const U=[],G=[],z=[];for(let se=0;se<t;se++)U[se]=0,G[se]=0,z[se]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:z,object:M,attributes:{},index:null}}function m(M,U,G,z){const se=o.attributes,X=U.attributes;let j=0;const ne=G.getAttributes();for(const W in ne)if(ne[W].location>=0){const Ae=se[W];let Te=X[W];if(Te===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Te=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Te=M.instanceColor)),Ae===void 0||Ae.attribute!==Te||Te&&Ae.data!==Te.data)return!0;j++}return o.attributesNum!==j||o.index!==z}function _(M,U,G,z){const se={},X=U.attributes;let j=0;const ne=G.getAttributes();for(const W in ne)if(ne[W].location>=0){let Ae=X[W];Ae===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(Ae=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(Ae=M.instanceColor));const Te={};Te.attribute=Ae,Ae&&Ae.data&&(Te.data=Ae.data),se[W]=Te,j++}o.attributes=se,o.attributesNum=j,o.index=z}function x(){const M=o.newAttributes;for(let U=0,G=M.length;U<G;U++)M[U]=0}function p(M){h(M,0)}function h(M,U){const G=o.newAttributes,z=o.enabledAttributes,se=o.attributeDivisors;G[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),se[M]!==U&&(i.vertexAttribDivisor(M,U),se[M]=U)}function y(){const M=o.newAttributes,U=o.enabledAttributes;for(let G=0,z=U.length;G<z;G++)U[G]!==M[G]&&(i.disableVertexAttribArray(G),U[G]=0)}function E(M,U,G,z,se,X,j){j===!0?i.vertexAttribIPointer(M,U,G,se,X):i.vertexAttribPointer(M,U,G,z,se,X)}function w(M,U,G,z){x();const se=z.attributes,X=G.getAttributes(),j=U.defaultAttributeValues;for(const ne in X){const W=X[ne];if(W.location>=0){let _e=se[ne];if(_e===void 0&&(ne==="instanceMatrix"&&M.instanceMatrix&&(_e=M.instanceMatrix),ne==="instanceColor"&&M.instanceColor&&(_e=M.instanceColor)),_e!==void 0){const Ae=_e.normalized,Te=_e.itemSize,Fe=e.get(_e);if(Fe===void 0)continue;const We=Fe.buffer,te=Fe.type,fe=Fe.bytesPerElement,De=te===i.INT||te===i.UNSIGNED_INT||_e.gpuType===Rr;if(_e.isInterleavedBufferAttribute){const Me=_e.data,Re=Me.stride,K=_e.offset;if(Me.isInstancedInterleavedBuffer){for(let Se=0;Se<W.locationSize;Se++)h(W.location+Se,Me.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Se=0;Se<W.locationSize;Se++)p(W.location+Se);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Se=0;Se<W.locationSize;Se++)E(W.location+Se,Te/W.locationSize,te,Ae,Re*fe,(K+Te/W.locationSize*Se)*fe,De)}else{if(_e.isInstancedBufferAttribute){for(let Me=0;Me<W.locationSize;Me++)h(W.location+Me,_e.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Me=0;Me<W.locationSize;Me++)p(W.location+Me);i.bindBuffer(i.ARRAY_BUFFER,We);for(let Me=0;Me<W.locationSize;Me++)E(W.location+Me,Te/W.locationSize,te,Ae,Te*fe,Te/W.locationSize*Me*fe,De)}}else if(j!==void 0){const Ae=j[ne];if(Ae!==void 0)switch(Ae.length){case 2:i.vertexAttrib2fv(W.location,Ae);break;case 3:i.vertexAttrib3fv(W.location,Ae);break;case 4:i.vertexAttrib4fv(W.location,Ae);break;default:i.vertexAttrib1fv(W.location,Ae)}}}}y()}function D(){I();for(const M in n){const U=n[M];for(const G in U){const z=U[G];for(const se in z)u(z[se].object),delete z[se];delete U[G]}delete n[M]}}function R(M){if(n[M.id]===void 0)return;const U=n[M.id];for(const G in U){const z=U[G];for(const se in z)u(z[se].object),delete z[se];delete U[G]}delete n[M.id]}function C(M){for(const U in n){const G=n[U];if(G[M.id]===void 0)continue;const z=G[M.id];for(const se in z)u(z[se].object),delete z[se];delete G[M.id]}}function I(){A(),r=!0,o!==s&&(o=s,l(o.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:A,dispose:D,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function ah(i,e,t){let n;function s(l){n=l}function o(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function r(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_];t.update(m,n,1)}function c(l,u,d,f){if(d===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)r(l[_],u[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let _=0;for(let x=0;x<d;x++)_+=u[x]*f[x];t.update(_,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ch(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==Tn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const I=C===$i&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Xn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Cn&&!I)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=_>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:y,maxVaryings:E,maxFragmentUniforms:w,vertexTextures:D,maxSamples:R}}function lh(i){const e=this;let t=null,n=0,s=!1,o=!1;const r=new fi,a=new ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,m){const _=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,h=i.get(d);if(!s||_===null||_.length===0||o&&!p)o?u(null):l();else{const y=o?0:n,E=y*4;let w=h.clippingState||null;c.value=w,w=u(_,f,E,m);for(let D=0;D!==E;++D)w[D]=t[D];h.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,m,_){const x=d!==null?d.length:0;let p=null;if(x!==0){if(p=c.value,_!==!0||p===null){const h=m+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<h)&&(p=new Float32Array(h));for(let E=0,w=m;E!==x;++E,w+=4)r.copy(d[E]).applyMatrix4(y,a),r.normal.toArray(p,w),p[w+3]=r.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function uh(i){let e=new WeakMap;function t(r,a){return a===Zo?r.mapping=Xi:a===Ko&&(r.mapping=Yi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Zo||a===Ko)if(e.has(r)){const c=e.get(r).texture;return t(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new lu(c.height);return l.fromEquirectangularTexture(i,r),e.set(r,l),r.addEventListener("dispose",s),t(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}const zi=4,ga=[.125,.215,.35,.446,.526,.582],mi=20,bo=new Sc,_a=new it;let Ao=null,Ro=0,Co=0,Po=!1;const hi=(1+Math.sqrt(5))/2,Fi=1/hi,va=[new L(-hi,Fi,0),new L(hi,Fi,0),new L(-Fi,0,hi),new L(Fi,0,hi),new L(0,hi,-Fi),new L(0,hi,Fi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class xa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ya(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ao,Ro,Co),this._renderer.xr.enabled=Po,e.scissorTest=!1,zs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===Yi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:$i,format:Tn,colorSpace:xi,depthBuffer:!1},s=Ma(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ma(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dh(o)),this._blurMaterial=fh(o,e,t)}return s}_compileMaterial(e){const t=new b(this._lodPlanes[0],e);this._renderer.compile(t,bo)}_sceneToCubeUV(e,t,n,s){const a=new vn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(_a),u.toneMapping=Vn,u.autoClear=!1;const m=new hc({name:"PMREM.Background",side:Qt,depthWrite:!1,depthTest:!1}),_=new b(new re,m);let x=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(_a),x=!0);for(let h=0;h<6;h++){const y=h%3;y===0?(a.up.set(0,c[h],0),a.lookAt(l[h],0,0)):y===1?(a.up.set(0,0,c[h]),a.lookAt(0,l[h],0)):(a.up.set(0,c[h],0),a.lookAt(0,0,l[h]));const E=this._cubeSize;zs(s,y*E,h>2?E:0,E,E),u.setRenderTarget(s),x&&u.render(_,a),u.render(e,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Xi||e.mapping===Yi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sa()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ya());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new b(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const c=this._cubeSize;zs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(r,bo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=va[(s-o-1)%va.length];this._blur(e,o-1,o,r,a)}t.autoClear=n}_blur(e,t,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(e,r,t,n,s,"latitudinal",o),this._halfBlur(r,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new b(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*mi-1),x=o/_,p=isFinite(o)?1+Math.floor(u*x):mi;p>mi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${mi}`);const h=[];let y=0;for(let C=0;C<mi;++C){const I=C/x,A=Math.exp(-I*I/2);h.push(A),C===0?y+=A:C<p&&(y+=2*A)}for(let C=0;C<h.length;C++)h[C]=h[C]/y;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=_,f.mipInt.value=E-n;const w=this._sizeLods[s],D=3*w*(s>E-zi?s-E+zi:0),R=4*(this._cubeSize-w);zs(t,D,R,3*w,2*w),c.setRenderTarget(t),c.render(d,bo)}}function dh(i){const e=[],t=[],n=[];let s=i;const o=i-zi+1+ga.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);t.push(a);let c=1/a;r>i-zi?c=ga[r-i+zi-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,_=6,x=3,p=2,h=1,y=new Float32Array(x*_*m),E=new Float32Array(p*_*m),w=new Float32Array(h*_*m);for(let R=0;R<m;R++){const C=R%3*2/3-1,I=R>2?0:-1,A=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];y.set(A,x*_*R),E.set(f,p*_*R);const M=[R,R,R,R,R,R];w.set(M,h*_*R)}const D=new Ft;D.setAttribute("position",new hn(y,x)),D.setAttribute("uv",new hn(E,p)),D.setAttribute("faceIndex",new hn(w,h)),e.push(D),s>zi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ma(i,e,t){const n=new ni(i,e,t);return n.texture.mapping=Qs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function zs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function fh(i,e,t){const n=new Float32Array(mi),s=new L(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kr(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function ya(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kr(),fragmentShader:`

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
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function Sa(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hn,depthTest:!1,depthWrite:!1})}function kr(){return`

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
	`}function hh(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Zo||c===Ko,u=c===Xi||c===Yi;if(l||u){let d=e.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new xa(i)),d=l?t.fromEquirectangular(a,d):t.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return l&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new xa(i)),d=l?t.fromEquirectangular(a):t.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,e.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function r(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:r}}function ph(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&ki("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mh(i,e,t,n){const s={},o=new WeakMap;function r(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",r),delete s[f.id];const m=o.get(f);m&&(e.remove(m),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,t.memory.geometries++),f}function c(d){const f=d.attributes;for(const m in f)e.update(f[m],i.ARRAY_BUFFER)}function l(d){const f=[],m=d.index,_=d.attributes.position;let x=0;if(m!==null){const y=m.array;x=m.version;for(let E=0,w=y.length;E<w;E+=3){const D=y[E+0],R=y[E+1],C=y[E+2];f.push(D,R,R,C,C,D)}}else if(_!==void 0){const y=_.array;x=_.version;for(let E=0,w=y.length/3-1;E<w;E+=3){const D=E+0,R=E+1,C=E+2;f.push(D,R,R,C,C,D)}}else return;const p=new(cc(f)?mc:pc)(f,1);p.version=x;const h=o.get(d);h&&e.remove(h),o.set(d,p)}function u(d){const f=o.get(d);if(f){const m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:u}}function gh(i,e,t){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function c(f,m){i.drawElements(n,m,o,f*r),t.update(m,n,1)}function l(f,m,_){_!==0&&(i.drawElementsInstanced(n,m,o,f*r,_),t.update(m,n,_))}function u(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,o,f,0,_);let p=0;for(let h=0;h<_;h++)p+=m[h];t.update(p,n,1)}function d(f,m,_,x){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)l(f[h]/r,m[h],x[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,o,f,0,x,0,_);let h=0;for(let y=0;y<_;y++)h+=m[y]*x[y];t.update(h,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function _h(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=a*(o/3);break;case i.LINES:t.lines+=a*(o/2);break;case i.LINE_STRIP:t.lines+=a*(o-1);break;case i.LINE_LOOP:t.lines+=a*o;break;case i.POINTS:t.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function vh(i,e,t){const n=new WeakMap,s=new It;function o(r,a,c){const l=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let M=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var m=M;f!==void 0&&f.texture.dispose();const _=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,h=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],E=a.morphAttributes.color||[];let w=0;_===!0&&(w=1),x===!0&&(w=2),p===!0&&(w=3);let D=a.attributes.position.count*w,R=1;D>e.maxTextureSize&&(R=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const C=new Float32Array(D*R*4*d),I=new uc(C,D,R,d);I.type=Cn,I.needsUpdate=!0;const A=w*4;for(let U=0;U<d;U++){const G=h[U],z=y[U],se=E[U],X=D*R*4*U;for(let j=0;j<G.count;j++){const ne=j*A;_===!0&&(s.fromBufferAttribute(G,j),C[X+ne+0]=s.x,C[X+ne+1]=s.y,C[X+ne+2]=s.z,C[X+ne+3]=0),x===!0&&(s.fromBufferAttribute(z,j),C[X+ne+4]=s.x,C[X+ne+5]=s.y,C[X+ne+6]=s.z,C[X+ne+7]=0),p===!0&&(s.fromBufferAttribute(se,j),C[X+ne+8]=s.x,C[X+ne+9]=s.y,C[X+ne+10]=s.z,C[X+ne+11]=se.itemSize===4?s.w:1)}}f={count:d,texture:I,size:new mt(D,R)},n.set(a,f),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let _=0;for(let p=0;p<l.length;p++)_+=l[p];const x=a.morphTargetsRelative?1:1-_;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function xh(i,e,t,n){let s=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:r}}const Tc=new qt,wa=new yc(1,1),bc=new uc,Ac=new ql,Rc=new xc,Ea=[],Ta=[],ba=new Float32Array(16),Aa=new Float32Array(9),Ra=new Float32Array(4);function Qi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let o=Ea[s];if(o===void 0&&(o=new Float32Array(s),Ea[s]=o),e!==0){n.toArray(o,0);for(let r=1,a=0;r!==e;++r)a+=t,i[r].toArray(o,a)}return o}function Bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function kt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function to(i,e){let t=Ta[e];t===void 0&&(t=new Int32Array(e),Ta[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Mh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function yh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2fv(this.addr,e),kt(t,e)}}function Sh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;i.uniform3fv(this.addr,e),kt(t,e)}}function wh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4fv(this.addr,e),kt(t,e)}}function Eh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Ra.set(n),i.uniformMatrix2fv(this.addr,!1,Ra),kt(t,n)}}function Th(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;Aa.set(n),i.uniformMatrix3fv(this.addr,!1,Aa),kt(t,n)}}function bh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),kt(t,e)}else{if(Bt(t,n))return;ba.set(n),i.uniformMatrix4fv(this.addr,!1,ba),kt(t,n)}}function Ah(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2iv(this.addr,e),kt(t,e)}}function Ch(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3iv(this.addr,e),kt(t,e)}}function Ph(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4iv(this.addr,e),kt(t,e)}}function Dh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Lh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;i.uniform2uiv(this.addr,e),kt(t,e)}}function Ih(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;i.uniform3uiv(this.addr,e),kt(t,e)}}function Uh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;i.uniform4uiv(this.addr,e),kt(t,e)}}function Fh(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(wa.compareFunction=ac,o=wa):o=Tc,t.setTexture2D(e||o,s)}function Nh(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Ac,s)}function Oh(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rc,s)}function Bh(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||bc,s)}function kh(i){switch(i){case 5126:return Mh;case 35664:return yh;case 35665:return Sh;case 35666:return wh;case 35674:return Eh;case 35675:return Th;case 35676:return bh;case 5124:case 35670:return Ah;case 35667:case 35671:return Rh;case 35668:case 35672:return Ch;case 35669:case 35673:return Ph;case 5125:return Dh;case 36294:return Lh;case 36295:return Ih;case 36296:return Uh;case 35678:case 36198:case 36298:case 36306:case 35682:return Fh;case 35679:case 36299:case 36307:return Nh;case 35680:case 36300:case 36308:case 36293:return Oh;case 36289:case 36303:case 36311:case 36292:return Bh}}function zh(i,e){i.uniform1fv(this.addr,e)}function Gh(i,e){const t=Qi(e,this.size,2);i.uniform2fv(this.addr,t)}function Hh(i,e){const t=Qi(e,this.size,3);i.uniform3fv(this.addr,t)}function Vh(i,e){const t=Qi(e,this.size,4);i.uniform4fv(this.addr,t)}function Wh(i,e){const t=Qi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xh(i,e){const t=Qi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Yh(i,e){const t=Qi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function qh(i,e){i.uniform1iv(this.addr,e)}function Zh(i,e){i.uniform2iv(this.addr,e)}function Kh(i,e){i.uniform3iv(this.addr,e)}function $h(i,e){i.uniform4iv(this.addr,e)}function jh(i,e){i.uniform1uiv(this.addr,e)}function Jh(i,e){i.uniform2uiv(this.addr,e)}function Qh(i,e){i.uniform3uiv(this.addr,e)}function ep(i,e){i.uniform4uiv(this.addr,e)}function tp(i,e,t){const n=this.cache,s=e.length,o=to(t,s);Bt(n,o)||(i.uniform1iv(this.addr,o),kt(n,o));for(let r=0;r!==s;++r)t.setTexture2D(e[r]||Tc,o[r])}function np(i,e,t){const n=this.cache,s=e.length,o=to(t,s);Bt(n,o)||(i.uniform1iv(this.addr,o),kt(n,o));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Ac,o[r])}function ip(i,e,t){const n=this.cache,s=e.length,o=to(t,s);Bt(n,o)||(i.uniform1iv(this.addr,o),kt(n,o));for(let r=0;r!==s;++r)t.setTextureCube(e[r]||Rc,o[r])}function sp(i,e,t){const n=this.cache,s=e.length,o=to(t,s);Bt(n,o)||(i.uniform1iv(this.addr,o),kt(n,o));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||bc,o[r])}function op(i){switch(i){case 5126:return zh;case 35664:return Gh;case 35665:return Hh;case 35666:return Vh;case 35674:return Wh;case 35675:return Xh;case 35676:return Yh;case 5124:case 35670:return qh;case 35667:case 35671:return Zh;case 35668:case 35672:return Kh;case 35669:case 35673:return $h;case 5125:return jh;case 36294:return Jh;case 36295:return Qh;case 36296:return ep;case 35678:case 36198:case 36298:case 36306:case 35682:return tp;case 35679:case 36299:case 36307:return np;case 35680:case 36300:case 36308:case 36293:return ip;case 36289:case 36303:case 36311:case 36292:return sp}}class rp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kh(t.type)}}class ap{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=op(t.type)}}class cp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(e,t[a.id],n)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function Ca(i,e){i.seq.push(e),i.map[e.id]=e}function lp(i,e,t){const n=i.name,s=n.length;for(Do.lastIndex=0;;){const o=Do.exec(n),r=Do.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Ca(t,l===void 0?new rp(a,i,e):new ap(a,i,e));break}else{let d=t.map[a];d===void 0&&(d=new cp(a),Ca(t,d)),t=d}}}class $s{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),r=e.getUniformLocation(t,o.name);lp(o,r,this)}}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,r=t.length;o!==r;++o){const a=t[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const r=e[s];r.id in t&&n.push(r)}return n}}function Pa(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const up=37297;let dp=0;function fp(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===e?">":" "} ${a}: ${t[r]}`)}return n.join(`
`)}const Da=new ut;function hp(i){xt._getMatrix(Da,xt.workingColorSpace,i);const e=`mat3( ${Da.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function La(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+fp(i.getShaderSource(e),r)}else return s}function pp(i,e){const t=hp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mp(i,e){let t;switch(e){case il:t="Linear";break;case sl:t="Reinhard";break;case ol:t="Cineon";break;case rl:t="ACESFilmic";break;case cl:t="AgX";break;case ll:t="Neutral";break;case al:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gs=new L;function gp(){xt.getLuminanceCoefficients(Gs);const i=Gs.x.toFixed(4),e=Gs.y.toFixed(4),t=Gs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _p(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function vp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function xp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(e,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),t[r]={type:o.type,location:i.getAttribLocation(e,r),locationSize:a}}return t}function ls(i){return i!==""}function Ia(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ua(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Mp=/^[ \t]*#include +<([\w\d./]+)>/gm;function wr(i){return i.replace(Mp,Sp)}const yp=new Map;function Sp(i,e){let t=dt[e];if(t===void 0){const n=yp.get(e);if(n!==void 0)t=dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wr(t)}const wp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fa(i){return i.replace(wp,Ep)}function Ep(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Na(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Tp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ka?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Nc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function bp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Xi:case Yi:e="ENVMAP_TYPE_CUBE";break;case Qs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ap(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Yi:e="ENVMAP_MODE_REFRACTION";break}return e}function Rp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $a:e="ENVMAP_BLENDING_MULTIPLY";break;case tl:e="ENVMAP_BLENDING_MIX";break;case nl:e="ENVMAP_BLENDING_ADD";break}return e}function Cp(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Pp(i,e,t,n){const s=i.getContext(),o=t.defines;let r=t.vertexShader,a=t.fragmentShader;const c=Tp(t),l=bp(t),u=Ap(t),d=Rp(t),f=Cp(t),m=_p(t),_=vp(o),x=s.createProgram();let p,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ls).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(ls).join(`
`),h.length>0&&(h+=`
`)):(p=[Na(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),h=[Na(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vn?"#define TONE_MAPPING":"",t.toneMapping!==Vn?dt.tonemapping_pars_fragment:"",t.toneMapping!==Vn?mp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,pp("linearToOutputTexel",t.outputColorSpace),gp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ls).join(`
`)),r=wr(r),r=Ia(r,t),r=Ua(r,t),a=wr(a),a=Ia(a,t),a=Ua(a,t),r=Fa(r),a=Fa(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Xr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const E=y+p+r,w=y+h+a,D=Pa(s,s.VERTEX_SHADER,E),R=Pa(s,s.FRAGMENT_SHADER,w);s.attachShader(x,D),s.attachShader(x,R),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function C(U){if(i.debug.checkShaderErrors){const G=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(D).trim(),se=s.getShaderInfoLog(R).trim();let X=!0,j=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,D,R);else{const ne=La(s,D,"vertex"),W=La(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+G+`
`+ne+`
`+W)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(z===""||se==="")&&(j=!1);j&&(U.diagnostics={runnable:X,programLog:G,vertexShader:{log:z,prefix:p},fragmentShader:{log:se,prefix:h}})}s.deleteShader(D),s.deleteShader(R),I=new $s(s,x),A=xp(s,x)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(x,up)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=dp++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=D,this.fragmentShader=R,this}let Dp=0;class Lp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(e);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Ip(e),t.set(e,n)),n}}class Ip{constructor(e){this.id=Dp++,this.code=e,this.usedTimes=0}}function Up(i,e,t,n,s,o,r){const a=new dc,c=new Lp,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let m=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return l.add(A),A===0?"uv":`uv${A}`}function p(A,M,U,G,z){const se=G.fog,X=z.geometry,j=A.isMeshStandardMaterial?G.environment:null,ne=(A.isMeshStandardMaterial?t:e).get(A.envMap||j),W=ne&&ne.mapping===Qs?ne.image.height:null,_e=_[A.type];A.precision!==null&&(m=s.getMaxPrecision(A.precision),m!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",m,"instead."));const Ae=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Te=Ae!==void 0?Ae.length:0;let Fe=0;X.morphAttributes.position!==void 0&&(Fe=1),X.morphAttributes.normal!==void 0&&(Fe=2),X.morphAttributes.color!==void 0&&(Fe=3);let We,te,fe,De;if(_e){const Ue=Rn[_e];We=Ue.vertexShader,te=Ue.fragmentShader}else We=A.vertexShader,te=A.fragmentShader,c.update(A),fe=c.getVertexShaderID(A),De=c.getFragmentShaderID(A);const Me=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),K=z.isInstancedMesh===!0,Se=z.isBatchedMesh===!0,P=!!A.map,H=!!A.matcap,N=!!ne,T=!!A.aoMap,le=!!A.lightMap,ae=!!A.bumpMap,ue=!!A.normalMap,me=!!A.displacementMap,ke=!!A.emissiveMap,Ie=!!A.metalnessMap,v=!!A.roughnessMap,g=A.anisotropy>0,O=A.clearcoat>0,J=A.dispersion>0,Q=A.iridescence>0,ee=A.sheen>0,we=A.transmission>0,ie=g&&!!A.anisotropyMap,ge=O&&!!A.clearcoatMap,Ge=O&&!!A.clearcoatNormalMap,oe=O&&!!A.clearcoatRoughnessMap,be=Q&&!!A.iridescenceMap,Oe=Q&&!!A.iridescenceThicknessMap,qe=ee&&!!A.sheenColorMap,ze=ee&&!!A.sheenRoughnessMap,de=!!A.specularMap,ye=!!A.specularColorMap,Ke=!!A.specularIntensityMap,B=we&&!!A.transmissionMap,he=we&&!!A.thicknessMap,F=!!A.gradientMap,q=!!A.alphaMap,ve=A.alphaTest>0,pe=!!A.alphaHash,Ee=!!A.extensions;let Ye=Vn;A.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(Ye=i.toneMapping);const Je={shaderID:_e,shaderType:A.type,shaderName:A.name,vertexShader:We,fragmentShader:te,defines:A.defines,customVertexShaderID:fe,customFragmentShaderID:De,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:m,batching:Se,batchingColor:Se&&z._colorsTexture!==null,instancing:K,instancingColor:K&&z.instanceColor!==null,instancingMorph:K&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Me===null?i.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:xi,alphaToCoverage:!!A.alphaToCoverage,map:P,matcap:H,envMap:N,envMapMode:N&&ne.mapping,envMapCubeUVHeight:W,aoMap:T,lightMap:le,bumpMap:ae,normalMap:ue,displacementMap:f&&me,emissiveMap:ke,normalMapObjectSpace:ue&&A.normalMapType===pl,normalMapTangentSpace:ue&&A.normalMapType===hl,metalnessMap:Ie,roughnessMap:v,anisotropy:g,anisotropyMap:ie,clearcoat:O,clearcoatMap:ge,clearcoatNormalMap:Ge,clearcoatRoughnessMap:oe,dispersion:J,iridescence:Q,iridescenceMap:be,iridescenceThicknessMap:Oe,sheen:ee,sheenColorMap:qe,sheenRoughnessMap:ze,specularMap:de,specularColorMap:ye,specularIntensityMap:Ke,transmission:we,transmissionMap:B,thicknessMap:he,gradientMap:F,opaque:A.transparent===!1&&A.blending===_i&&A.alphaToCoverage===!1,alphaMap:q,alphaTest:ve,alphaHash:pe,combine:A.combine,mapUv:P&&x(A.map.channel),aoMapUv:T&&x(A.aoMap.channel),lightMapUv:le&&x(A.lightMap.channel),bumpMapUv:ae&&x(A.bumpMap.channel),normalMapUv:ue&&x(A.normalMap.channel),displacementMapUv:me&&x(A.displacementMap.channel),emissiveMapUv:ke&&x(A.emissiveMap.channel),metalnessMapUv:Ie&&x(A.metalnessMap.channel),roughnessMapUv:v&&x(A.roughnessMap.channel),anisotropyMapUv:ie&&x(A.anisotropyMap.channel),clearcoatMapUv:ge&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:Ge&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:ze&&x(A.sheenRoughnessMap.channel),specularMapUv:de&&x(A.specularMap.channel),specularColorMapUv:ye&&x(A.specularColorMap.channel),specularIntensityMapUv:Ke&&x(A.specularIntensityMap.channel),transmissionMapUv:B&&x(A.transmissionMap.channel),thicknessMapUv:he&&x(A.thicknessMap.channel),alphaMapUv:q&&x(A.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(ue||g),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(P||q),fog:!!se,useFog:A.fog===!0,fogExp2:!!se&&se.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Re,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Fe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:P&&A.map.isVideoTexture===!0&&xt.getTransfer(A.map.colorSpace)===Tt,decodeVideoTextureEmissive:ke&&A.emissiveMap.isVideoTexture===!0&&xt.getTransfer(A.emissiveMap.colorSpace)===Tt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===tt,flipSided:A.side===Qt,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ee&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&A.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function h(A){const M=[];if(A.shaderID?M.push(A.shaderID):(M.push(A.customVertexShaderID),M.push(A.customFragmentShaderID)),A.defines!==void 0)for(const U in A.defines)M.push(U),M.push(A.defines[U]);return A.isRawShaderMaterial===!1&&(y(M,A),E(M,A),M.push(i.outputColorSpace)),M.push(A.customProgramCacheKey),M.join()}function y(A,M){A.push(M.precision),A.push(M.outputColorSpace),A.push(M.envMapMode),A.push(M.envMapCubeUVHeight),A.push(M.mapUv),A.push(M.alphaMapUv),A.push(M.lightMapUv),A.push(M.aoMapUv),A.push(M.bumpMapUv),A.push(M.normalMapUv),A.push(M.displacementMapUv),A.push(M.emissiveMapUv),A.push(M.metalnessMapUv),A.push(M.roughnessMapUv),A.push(M.anisotropyMapUv),A.push(M.clearcoatMapUv),A.push(M.clearcoatNormalMapUv),A.push(M.clearcoatRoughnessMapUv),A.push(M.iridescenceMapUv),A.push(M.iridescenceThicknessMapUv),A.push(M.sheenColorMapUv),A.push(M.sheenRoughnessMapUv),A.push(M.specularMapUv),A.push(M.specularColorMapUv),A.push(M.specularIntensityMapUv),A.push(M.transmissionMapUv),A.push(M.thicknessMapUv),A.push(M.combine),A.push(M.fogExp2),A.push(M.sizeAttenuation),A.push(M.morphTargetsCount),A.push(M.morphAttributeCount),A.push(M.numDirLights),A.push(M.numPointLights),A.push(M.numSpotLights),A.push(M.numSpotLightMaps),A.push(M.numHemiLights),A.push(M.numRectAreaLights),A.push(M.numDirLightShadows),A.push(M.numPointLightShadows),A.push(M.numSpotLightShadows),A.push(M.numSpotLightShadowsWithMaps),A.push(M.numLightProbes),A.push(M.shadowMapType),A.push(M.toneMapping),A.push(M.numClippingPlanes),A.push(M.numClipIntersection),A.push(M.depthPacking)}function E(A,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),A.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),A.push(a.mask)}function w(A){const M=_[A.type];let U;if(M){const G=Rn[M];U=_c.clone(G.uniforms)}else U=A.uniforms;return U}function D(A,M){let U;for(let G=0,z=u.length;G<z;G++){const se=u[G];if(se.cacheKey===M){U=se,++U.usedTimes;break}}return U===void 0&&(U=new Pp(i,M,A,o),u.push(U)),U}function R(A){if(--A.usedTimes===0){const M=u.indexOf(A);u[M]=u[u.length-1],u.pop(),A.destroy()}}function C(A){c.remove(A)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:w,acquireProgram:D,releaseProgram:R,releaseShaderCache:C,programs:u,dispose:I}}function Fp(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function Np(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Oa(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ba(){const i=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function r(d,f,m,_,x,p){let h=i[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:x,group:p},i[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=m,h.groupOrder=_,h.renderOrder=d.renderOrder,h.z=x,h.group=p),e++,h}function a(d,f,m,_,x,p){const h=r(d,f,m,_,x,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):t.push(h)}function c(d,f,m,_,x,p){const h=r(d,f,m,_,x,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||Np),n.length>1&&n.sort(f||Oa),s.length>1&&s.sort(f||Oa)}function u(){for(let d=e,f=i.length;d<f;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:u,sort:l}}function Op(){let i=new WeakMap;function e(n,s){const o=i.get(n);let r;return o===void 0?(r=new Ba,i.set(n,[r])):s>=o.length?(r=new Ba,o.push(r)):r=o[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new it};break;case"SpotLight":t={position:new L,direction:new L,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function kp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let zp=0;function Gp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Hp(i){const e=new Bp,t=kp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,o=new Dt,r=new Dt;function a(l){let u=0,d=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let m=0,_=0,x=0,p=0,h=0,y=0,E=0,w=0,D=0,R=0,C=0;l.sort(Gp);for(let A=0,M=l.length;A<M;A++){const U=l[A],G=U.color,z=U.intensity,se=U.distance,X=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=G.r*z,d+=G.g*z,f+=G.b*z;else if(U.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(U.sh.coefficients[j],z);C++}else if(U.isDirectionalLight){const j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const ne=U.shadow,W=t.get(U);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=U.shadow.matrix,y++}n.directional[m]=j,m++}else if(U.isSpotLight){const j=e.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(G).multiplyScalar(z),j.distance=se,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,n.spot[x]=j;const ne=U.shadow;if(U.map&&(n.spotLightMap[D]=U.map,D++,ne.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[x]=ne.matrix,U.castShadow){const W=t.get(U);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=X,w++}x++}else if(U.isRectAreaLight){const j=e.get(U);j.color.copy(G).multiplyScalar(z),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),n.rectArea[p]=j,p++}else if(U.isPointLight){const j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){const ne=U.shadow,W=t.get(U);W.shadowIntensity=ne.intensity,W.shadowBias=ne.bias,W.shadowNormalBias=ne.normalBias,W.shadowRadius=ne.radius,W.shadowMapSize=ne.mapSize,W.shadowCameraNear=ne.camera.near,W.shadowCameraFar=ne.camera.far,n.pointShadow[_]=W,n.pointShadowMap[_]=X,n.pointShadowMatrix[_]=U.shadow.matrix,E++}n.point[_]=j,_++}else if(U.isHemisphereLight){const j=e.get(U);j.skyColor.copy(U.color).multiplyScalar(z),j.groundColor.copy(U.groundColor).multiplyScalar(z),n.hemi[h]=j,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==m||I.pointLength!==_||I.spotLength!==x||I.rectAreaLength!==p||I.hemiLength!==h||I.numDirectionalShadows!==y||I.numPointShadows!==E||I.numSpotShadows!==w||I.numSpotMaps!==D||I.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=_,n.hemi.length=h,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=w,n.spotShadowMap.length=w,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=w+D-R,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,I.directionalLength=m,I.pointLength=_,I.spotLength=x,I.rectAreaLength=p,I.hemiLength=h,I.numDirectionalShadows=y,I.numPointShadows=E,I.numSpotShadows=w,I.numSpotMaps=D,I.numLightProbes=C,n.version=zp++)}function c(l,u){let d=0,f=0,m=0,_=0,x=0;const p=u.matrixWorldInverse;for(let h=0,y=l.length;h<y;h++){const E=l[h];if(E.isDirectionalLight){const w=n.directional[d];w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),d++}else if(E.isSpotLight){const w=n.spot[m];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(p),m++}else if(E.isRectAreaLight){const w=n.rectArea[_];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),r.identity(),o.copy(E.matrixWorld),o.premultiply(p),r.extractRotation(o),w.halfWidth.set(E.width*.5,0,0),w.halfHeight.set(0,E.height*.5,0),w.halfWidth.applyMatrix4(r),w.halfHeight.applyMatrix4(r),_++}else if(E.isPointLight){const w=n.point[f];w.position.setFromMatrixPosition(E.matrixWorld),w.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){const w=n.hemi[x];w.direction.setFromMatrixPosition(E.matrixWorld),w.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function ka(i){const e=new Hp(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function o(u){t.push(u)}function r(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Vp(i){let e=new WeakMap;function t(s,o=0){const r=e.get(s);let a;return r===void 0?(a=new ka(i),e.set(s,[a])):o>=r.length?(a=new ka(i),r.push(a)):a=r[o],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Wp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xp=`uniform sampler2D shadow_pass;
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
}`;function Yp(i,e,t){let n=new Mc;const s=new mt,o=new mt,r=new It,a=new mu({depthPacking:fl}),c=new gu,l={},u=t.maxTextureSize,d={[Pn]:Qt,[Qt]:Pn,[tt]:tt},f=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new mt},radius:{value:4}},vertexShader:Wp,fragmentShader:Xp}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new Ft;_.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new b(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ka;let h=this.type;this.render=function(R,C,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const A=i.getRenderTarget(),M=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Hn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const z=h!==Nn&&this.type===Nn,se=h===Nn&&this.type!==Nn;for(let X=0,j=R.length;X<j;X++){const ne=R[X],W=ne.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ne,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const _e=W.getFrameExtents();if(s.multiply(_e),o.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/_e.x),s.x=o.x*_e.x,W.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/_e.y),s.y=o.y*_e.y,W.mapSize.y=o.y)),W.map===null||z===!0||se===!0){const Te=this.type!==Nn?{minFilter:fn,magFilter:fn}:{};W.map!==null&&W.map.dispose(),W.map=new ni(s.x,s.y,Te),W.map.texture.name=ne.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const Ae=W.getViewportCount();for(let Te=0;Te<Ae;Te++){const Fe=W.getViewport(Te);r.set(o.x*Fe.x,o.y*Fe.y,o.x*Fe.z,o.y*Fe.w),G.viewport(r),W.updateMatrices(ne,Te),n=W.getFrustum(),w(C,I,W.camera,ne,this.type)}W.isPointLightShadow!==!0&&this.type===Nn&&y(W,I),W.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(A,M,U)};function y(R,C){const I=e.update(x);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ni(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,I,f,x,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,I,m,x,null)}function E(R,C,I,A){let M=null;const U=I.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)M=U;else if(M=I.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const G=M.uuid,z=C.uuid;let se=l[G];se===void 0&&(se={},l[G]=se);let X=se[z];X===void 0&&(X=M.clone(),se[z]=X,C.addEventListener("dispose",D)),M=X}if(M.visible=C.visible,M.wireframe=C.wireframe,A===Nn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,I.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const G=i.properties.get(M);G.light=I}return M}function w(R,C,I,A,M){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&M===Nn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,R.matrixWorld);const z=e.update(R),se=R.material;if(Array.isArray(se)){const X=z.groups;for(let j=0,ne=X.length;j<ne;j++){const W=X[j],_e=se[W.materialIndex];if(_e&&_e.visible){const Ae=E(R,_e,A,M);R.onBeforeShadow(i,R,C,I,z,Ae,W),i.renderBufferDirect(I,null,z,Ae,R,W),R.onAfterShadow(i,R,C,I,z,Ae,W)}}}else if(se.visible){const X=E(R,se,A,M);R.onBeforeShadow(i,R,C,I,z,X,null),i.renderBufferDirect(I,null,z,X,R,null),R.onAfterShadow(i,R,C,I,z,X,null)}}const G=R.children;for(let z=0,se=G.length;z<se;z++)w(G[z],C,I,A,M)}function D(R){R.target.removeEventListener("dispose",D);for(const I in l){const A=l[I],M=R.target.uuid;M in A&&(A[M].dispose(),delete A[M])}}}const qp={[Go]:Ho,[Vo]:Yo,[Wo]:qo,[Wi]:Xo,[Ho]:Go,[Yo]:Vo,[qo]:Wo,[Xo]:Wi};function Zp(i,e){function t(){let B=!1;const he=new It;let F=null;const q=new It(0,0,0,0);return{setMask:function(ve){F!==ve&&!B&&(i.colorMask(ve,ve,ve,ve),F=ve)},setLocked:function(ve){B=ve},setClear:function(ve,pe,Ee,Ye,Je){Je===!0&&(ve*=Ye,pe*=Ye,Ee*=Ye),he.set(ve,pe,Ee,Ye),q.equals(he)===!1&&(i.clearColor(ve,pe,Ee,Ye),q.copy(he))},reset:function(){B=!1,F=null,q.set(-1,0,0,0)}}}function n(){let B=!1,he=!1,F=null,q=null,ve=null;return{setReversed:function(pe){if(he!==pe){const Ee=e.get("EXT_clip_control");he?Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.ZERO_TO_ONE_EXT):Ee.clipControlEXT(Ee.LOWER_LEFT_EXT,Ee.NEGATIVE_ONE_TO_ONE_EXT);const Ye=ve;ve=null,this.setClear(Ye)}he=pe},getReversed:function(){return he},setTest:function(pe){pe?Me(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(pe){F!==pe&&!B&&(i.depthMask(pe),F=pe)},setFunc:function(pe){if(he&&(pe=qp[pe]),q!==pe){switch(pe){case Go:i.depthFunc(i.NEVER);break;case Ho:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Wo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case Yo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}q=pe}},setLocked:function(pe){B=pe},setClear:function(pe){ve!==pe&&(he&&(pe=1-pe),i.clearDepth(pe),ve=pe)},reset:function(){B=!1,F=null,q=null,ve=null,he=!1}}}function s(){let B=!1,he=null,F=null,q=null,ve=null,pe=null,Ee=null,Ye=null,Je=null;return{setTest:function(Ue){B||(Ue?Me(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Ue){he!==Ue&&!B&&(i.stencilMask(Ue),he=Ue)},setFunc:function(Ue,Ce,Qe){(F!==Ue||q!==Ce||ve!==Qe)&&(i.stencilFunc(Ue,Ce,Qe),F=Ue,q=Ce,ve=Qe)},setOp:function(Ue,Ce,Qe){(pe!==Ue||Ee!==Ce||Ye!==Qe)&&(i.stencilOp(Ue,Ce,Qe),pe=Ue,Ee=Ce,Ye=Qe)},setLocked:function(Ue){B=Ue},setClear:function(Ue){Je!==Ue&&(i.clearStencil(Ue),Je=Ue)},reset:function(){B=!1,he=null,F=null,q=null,ve=null,pe=null,Ee=null,Ye=null,Je=null}}}const o=new t,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let u={},d={},f=new WeakMap,m=[],_=null,x=!1,p=null,h=null,y=null,E=null,w=null,D=null,R=null,C=new it(0,0,0),I=0,A=!1,M=null,U=null,G=null,z=null,se=null;const X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,ne=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ne=parseFloat(/^WebGL (\d)/.exec(W)[1]),j=ne>=1):W.indexOf("OpenGL ES")!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),j=ne>=2);let _e=null,Ae={};const Te=i.getParameter(i.SCISSOR_BOX),Fe=i.getParameter(i.VIEWPORT),We=new It().fromArray(Te),te=new It().fromArray(Fe);function fe(B,he,F,q){const ve=new Uint8Array(4),pe=i.createTexture();i.bindTexture(B,pe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ee=0;Ee<F;Ee++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,q,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(he+Ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return pe}const De={};De[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),De[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),De[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),Me(i.DEPTH_TEST),r.setFunc(Wi),ae(!1),ue(zr),Me(i.CULL_FACE),T(Hn);function Me(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function Re(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function K(B,he){return d[B]!==he?(i.bindFramebuffer(B,he),d[B]=he,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=he),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=he),!0):!1}function Se(B,he){let F=m,q=!1;if(B){F=f.get(he),F===void 0&&(F=[],f.set(he,F));const ve=B.textures;if(F.length!==ve.length||F[0]!==i.COLOR_ATTACHMENT0){for(let pe=0,Ee=ve.length;pe<Ee;pe++)F[pe]=i.COLOR_ATTACHMENT0+pe;F.length=ve.length,q=!0}}else F[0]!==i.BACK&&(F[0]=i.BACK,q=!0);q&&i.drawBuffers(F)}function P(B){return _!==B?(i.useProgram(B),_=B,!0):!1}const H={[pi]:i.FUNC_ADD,[Bc]:i.FUNC_SUBTRACT,[kc]:i.FUNC_REVERSE_SUBTRACT};H[zc]=i.MIN,H[Gc]=i.MAX;const N={[Hc]:i.ZERO,[Vc]:i.ONE,[Wc]:i.SRC_COLOR,[ko]:i.SRC_ALPHA,[$c]:i.SRC_ALPHA_SATURATE,[Zc]:i.DST_COLOR,[Yc]:i.DST_ALPHA,[Xc]:i.ONE_MINUS_SRC_COLOR,[zo]:i.ONE_MINUS_SRC_ALPHA,[Kc]:i.ONE_MINUS_DST_COLOR,[qc]:i.ONE_MINUS_DST_ALPHA,[jc]:i.CONSTANT_COLOR,[Jc]:i.ONE_MINUS_CONSTANT_COLOR,[Qc]:i.CONSTANT_ALPHA,[el]:i.ONE_MINUS_CONSTANT_ALPHA};function T(B,he,F,q,ve,pe,Ee,Ye,Je,Ue){if(B===Hn){x===!0&&(Re(i.BLEND),x=!1);return}if(x===!1&&(Me(i.BLEND),x=!0),B!==Oc){if(B!==p||Ue!==A){if((h!==pi||w!==pi)&&(i.blendEquation(i.FUNC_ADD),h=pi,w=pi),Ue)switch(B){case _i:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bo:i.blendFunc(i.ONE,i.ONE);break;case Gr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hr:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case _i:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hr:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}y=null,E=null,D=null,R=null,C.set(0,0,0),I=0,p=B,A=Ue}return}ve=ve||he,pe=pe||F,Ee=Ee||q,(he!==h||ve!==w)&&(i.blendEquationSeparate(H[he],H[ve]),h=he,w=ve),(F!==y||q!==E||pe!==D||Ee!==R)&&(i.blendFuncSeparate(N[F],N[q],N[pe],N[Ee]),y=F,E=q,D=pe,R=Ee),(Ye.equals(C)===!1||Je!==I)&&(i.blendColor(Ye.r,Ye.g,Ye.b,Je),C.copy(Ye),I=Je),p=B,A=!1}function le(B,he){B.side===tt?Re(i.CULL_FACE):Me(i.CULL_FACE);let F=B.side===Qt;he&&(F=!F),ae(F),B.blending===_i&&B.transparent===!1?T(Hn):T(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),r.setFunc(B.depthFunc),r.setTest(B.depthTest),r.setMask(B.depthWrite),o.setMask(B.colorWrite);const q=B.stencilWrite;a.setTest(q),q&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ke(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Me(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(B){M!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),M=B)}function ue(B){B!==Uc?(Me(i.CULL_FACE),B!==U&&(B===zr?i.cullFace(i.BACK):B===Fc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),U=B}function me(B){B!==G&&(j&&i.lineWidth(B),G=B)}function ke(B,he,F){B?(Me(i.POLYGON_OFFSET_FILL),(z!==he||se!==F)&&(i.polygonOffset(he,F),z=he,se=F)):Re(i.POLYGON_OFFSET_FILL)}function Ie(B){B?Me(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function v(B){B===void 0&&(B=i.TEXTURE0+X-1),_e!==B&&(i.activeTexture(B),_e=B)}function g(B,he,F){F===void 0&&(_e===null?F=i.TEXTURE0+X-1:F=_e);let q=Ae[F];q===void 0&&(q={type:void 0,texture:void 0},Ae[F]=q),(q.type!==B||q.texture!==he)&&(_e!==F&&(i.activeTexture(F),_e=F),i.bindTexture(B,he||De[B]),q.type=B,q.texture=he)}function O(){const B=Ae[_e];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{i.texSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function we(){try{i.texSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ge(){try{i.texStorage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function be(){try{i.texImage2D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Oe(){try{i.texImage3D.apply(i,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function qe(B){We.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),We.copy(B))}function ze(B){te.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),te.copy(B))}function de(B,he){let F=l.get(he);F===void 0&&(F=new WeakMap,l.set(he,F));let q=F.get(B);q===void 0&&(q=i.getUniformBlockIndex(he,B.name),F.set(B,q))}function ye(B,he){const q=l.get(he).get(B);c.get(he)!==q&&(i.uniformBlockBinding(he,q,B.__bindingPointIndex),c.set(he,q))}function Ke(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},_e=null,Ae={},d={},f=new WeakMap,m=[],_=null,x=!1,p=null,h=null,y=null,E=null,w=null,D=null,R=null,C=new it(0,0,0),I=0,A=!1,M=null,U=null,G=null,z=null,se=null,We.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:Me,disable:Re,bindFramebuffer:K,drawBuffers:Se,useProgram:P,setBlending:T,setMaterial:le,setFlipSided:ae,setCullFace:ue,setLineWidth:me,setPolygonOffset:ke,setScissorTest:Ie,activeTexture:v,bindTexture:g,unbindTexture:O,compressedTexImage2D:J,compressedTexImage3D:Q,texImage2D:be,texImage3D:Oe,updateUBOMapping:de,uniformBlockBinding:ye,texStorage2D:Ge,texStorage3D:oe,texSubImage2D:ee,texSubImage3D:we,compressedTexSubImage2D:ie,compressedTexSubImage3D:ge,scissor:qe,viewport:ze,reset:Ke}}function Kp(i,e,t,n,s,o,r){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new mt,u=new WeakMap;let d;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(v,g){return m?new OffscreenCanvas(v,g):gs("canvas")}function x(v,g,O){let J=1;const Q=Ie(v);if((Q.width>O||Q.height>O)&&(J=O/Math.max(Q.width,Q.height)),J<1)if(typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&v instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&v instanceof ImageBitmap||typeof VideoFrame<"u"&&v instanceof VideoFrame){const ee=Math.floor(J*Q.width),we=Math.floor(J*Q.height);d===void 0&&(d=_(ee,we));const ie=g?_(ee,we):d;return ie.width=ee,ie.height=we,ie.getContext("2d").drawImage(v,0,0,ee,we),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+ee+"x"+we+")."),ie}else return"data"in v&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),v;return v}function p(v){return v.generateMipmaps}function h(v){i.generateMipmap(v)}function y(v){return v.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:v.isWebGL3DRenderTarget?i.TEXTURE_3D:v.isWebGLArrayRenderTarget||v.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(v,g,O,J,Q=!1){if(v!==null){if(i[v]!==void 0)return i[v];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+v+"'")}let ee=g;if(g===i.RED&&(O===i.FLOAT&&(ee=i.R32F),O===i.HALF_FLOAT&&(ee=i.R16F),O===i.UNSIGNED_BYTE&&(ee=i.R8)),g===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(ee=i.R8UI),O===i.UNSIGNED_SHORT&&(ee=i.R16UI),O===i.UNSIGNED_INT&&(ee=i.R32UI),O===i.BYTE&&(ee=i.R8I),O===i.SHORT&&(ee=i.R16I),O===i.INT&&(ee=i.R32I)),g===i.RG&&(O===i.FLOAT&&(ee=i.RG32F),O===i.HALF_FLOAT&&(ee=i.RG16F),O===i.UNSIGNED_BYTE&&(ee=i.RG8)),g===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(ee=i.RG8UI),O===i.UNSIGNED_SHORT&&(ee=i.RG16UI),O===i.UNSIGNED_INT&&(ee=i.RG32UI),O===i.BYTE&&(ee=i.RG8I),O===i.SHORT&&(ee=i.RG16I),O===i.INT&&(ee=i.RG32I)),g===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),O===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),O===i.UNSIGNED_INT&&(ee=i.RGB32UI),O===i.BYTE&&(ee=i.RGB8I),O===i.SHORT&&(ee=i.RGB16I),O===i.INT&&(ee=i.RGB32I)),g===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),O===i.UNSIGNED_INT&&(ee=i.RGBA32UI),O===i.BYTE&&(ee=i.RGBA8I),O===i.SHORT&&(ee=i.RGBA16I),O===i.INT&&(ee=i.RGBA32I)),g===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),g===i.RGBA){const we=Q?js:xt.getTransfer(J);O===i.FLOAT&&(ee=i.RGBA32F),O===i.HALF_FLOAT&&(ee=i.RGBA16F),O===i.UNSIGNED_BYTE&&(ee=we===Tt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function w(v,g){let O;return v?g===null||g===vi||g===qi?O=i.DEPTH24_STENCIL8:g===Cn?O=i.DEPTH32F_STENCIL8:g===ps&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===vi||g===qi?O=i.DEPTH_COMPONENT24:g===Cn?O=i.DEPTH_COMPONENT32F:g===ps&&(O=i.DEPTH_COMPONENT16),O}function D(v,g){return p(v)===!0||v.isFramebufferTexture&&v.minFilter!==fn&&v.minFilter!==En?Math.log2(Math.max(g.width,g.height))+1:v.mipmaps!==void 0&&v.mipmaps.length>0?v.mipmaps.length:v.isCompressedTexture&&Array.isArray(v.image)?g.mipmaps.length:1}function R(v){const g=v.target;g.removeEventListener("dispose",R),I(g),g.isVideoTexture&&u.delete(g)}function C(v){const g=v.target;g.removeEventListener("dispose",C),M(g)}function I(v){const g=n.get(v);if(g.__webglInit===void 0)return;const O=v.source,J=f.get(O);if(J){const Q=J[g.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&A(v),Object.keys(J).length===0&&f.delete(O)}n.remove(v)}function A(v){const g=n.get(v);i.deleteTexture(g.__webglTexture);const O=v.source,J=f.get(O);delete J[g.__cacheKey],r.memory.textures--}function M(v){const g=n.get(v);if(v.depthTexture&&(v.depthTexture.dispose(),n.remove(v.depthTexture)),v.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(g.__webglFramebuffer[J]))for(let Q=0;Q<g.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(g.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(g.__webglFramebuffer[J]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[J])}else{if(Array.isArray(g.__webglFramebuffer))for(let J=0;J<g.__webglFramebuffer.length;J++)i.deleteFramebuffer(g.__webglFramebuffer[J]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let J=0;J<g.__webglColorRenderbuffer.length;J++)g.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[J]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const O=v.textures;for(let J=0,Q=O.length;J<Q;J++){const ee=n.get(O[J]);ee.__webglTexture&&(i.deleteTexture(ee.__webglTexture),r.memory.textures--),n.remove(O[J])}n.remove(v)}let U=0;function G(){U=0}function z(){const v=U;return v>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+v+" texture units while this GPU supports only "+s.maxTextures),U+=1,v}function se(v){const g=[];return g.push(v.wrapS),g.push(v.wrapT),g.push(v.wrapR||0),g.push(v.magFilter),g.push(v.minFilter),g.push(v.anisotropy),g.push(v.internalFormat),g.push(v.format),g.push(v.type),g.push(v.generateMipmaps),g.push(v.premultiplyAlpha),g.push(v.flipY),g.push(v.unpackAlignment),g.push(v.colorSpace),g.join()}function X(v,g){const O=n.get(v);if(v.isVideoTexture&&me(v),v.isRenderTargetTexture===!1&&v.version>0&&O.__version!==v.version){const J=v.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(O,v,g);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+g)}function j(v,g){const O=n.get(v);if(v.version>0&&O.__version!==v.version){te(O,v,g);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+g)}function ne(v,g){const O=n.get(v);if(v.version>0&&O.__version!==v.version){te(O,v,g);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+g)}function W(v,g){const O=n.get(v);if(v.version>0&&O.__version!==v.version){fe(O,v,g);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+g)}const _e={[hs]:i.REPEAT,[gi]:i.CLAMP_TO_EDGE,[$o]:i.MIRRORED_REPEAT},Ae={[fn]:i.NEAREST,[ul]:i.NEAREST_MIPMAP_NEAREST,[xs]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[ti]:i.LINEAR_MIPMAP_LINEAR},Te={[ml]:i.NEVER,[yl]:i.ALWAYS,[gl]:i.LESS,[ac]:i.LEQUAL,[_l]:i.EQUAL,[Ml]:i.GEQUAL,[vl]:i.GREATER,[xl]:i.NOTEQUAL};function Fe(v,g){if(g.type===Cn&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===En||g.magFilter===so||g.magFilter===xs||g.magFilter===ti||g.minFilter===En||g.minFilter===so||g.minFilter===xs||g.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(v,i.TEXTURE_WRAP_S,_e[g.wrapS]),i.texParameteri(v,i.TEXTURE_WRAP_T,_e[g.wrapT]),(v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY)&&i.texParameteri(v,i.TEXTURE_WRAP_R,_e[g.wrapR]),i.texParameteri(v,i.TEXTURE_MAG_FILTER,Ae[g.magFilter]),i.texParameteri(v,i.TEXTURE_MIN_FILTER,Ae[g.minFilter]),g.compareFunction&&(i.texParameteri(v,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(v,i.TEXTURE_COMPARE_FUNC,Te[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===fn||g.minFilter!==xs&&g.minFilter!==ti||g.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){const O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(v,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function We(v,g){let O=!1;v.__webglInit===void 0&&(v.__webglInit=!0,g.addEventListener("dispose",R));const J=g.source;let Q=f.get(J);Q===void 0&&(Q={},f.set(J,Q));const ee=se(g);if(ee!==v.__cacheKey){Q[ee]===void 0&&(Q[ee]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,O=!0),Q[ee].usedTimes++;const we=Q[v.__cacheKey];we!==void 0&&(Q[v.__cacheKey].usedTimes--,we.usedTimes===0&&A(g)),v.__cacheKey=ee,v.__webglTexture=Q[ee].texture}return O}function te(v,g,O){let J=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(J=i.TEXTURE_3D);const Q=We(v,g),ee=g.source;t.bindTexture(J,v.__webglTexture,i.TEXTURE0+O);const we=n.get(ee);if(ee.version!==we.__version||Q===!0){t.activeTexture(i.TEXTURE0+O);const ie=xt.getPrimaries(xt.workingColorSpace),ge=g.colorSpace===ei?null:xt.getPrimaries(g.colorSpace),Ge=g.colorSpace===ei||ie===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge);let oe=x(g.image,!1,s.maxTextureSize);oe=ke(g,oe);const be=o.convert(g.format,g.colorSpace),Oe=o.convert(g.type);let qe=E(g.internalFormat,be,Oe,g.colorSpace,g.isVideoTexture);Fe(J,g);let ze;const de=g.mipmaps,ye=g.isVideoTexture!==!0,Ke=we.__version===void 0||Q===!0,B=ee.dataReady,he=D(g,oe);if(g.isDepthTexture)qe=w(g.format===Zi,g.type),Ke&&(ye?t.texStorage2D(i.TEXTURE_2D,1,qe,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,qe,oe.width,oe.height,0,be,Oe,null));else if(g.isDataTexture)if(de.length>0){ye&&Ke&&t.texStorage2D(i.TEXTURE_2D,he,qe,de[0].width,de[0].height);for(let F=0,q=de.length;F<q;F++)ze=de[F],ye?B&&t.texSubImage2D(i.TEXTURE_2D,F,0,0,ze.width,ze.height,be,Oe,ze.data):t.texImage2D(i.TEXTURE_2D,F,qe,ze.width,ze.height,0,be,Oe,ze.data);g.generateMipmaps=!1}else ye?(Ke&&t.texStorage2D(i.TEXTURE_2D,he,qe,oe.width,oe.height),B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,be,Oe,oe.data)):t.texImage2D(i.TEXTURE_2D,0,qe,oe.width,oe.height,0,be,Oe,oe.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){ye&&Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,qe,de[0].width,de[0].height,oe.depth);for(let F=0,q=de.length;F<q;F++)if(ze=de[F],g.format!==Tn)if(be!==null)if(ye){if(B)if(g.layerUpdates.size>0){const ve=ma(ze.width,ze.height,g.format,g.type);for(const pe of g.layerUpdates){const Ee=ze.data.subarray(pe*ve/ze.data.BYTES_PER_ELEMENT,(pe+1)*ve/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,pe,ze.width,ze.height,1,be,Ee)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,ze.width,ze.height,oe.depth,be,ze.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,F,qe,ze.width,ze.height,oe.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ye?B&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,F,0,0,0,ze.width,ze.height,oe.depth,be,Oe,ze.data):t.texImage3D(i.TEXTURE_2D_ARRAY,F,qe,ze.width,ze.height,oe.depth,0,be,Oe,ze.data)}else{ye&&Ke&&t.texStorage2D(i.TEXTURE_2D,he,qe,de[0].width,de[0].height);for(let F=0,q=de.length;F<q;F++)ze=de[F],g.format!==Tn?be!==null?ye?B&&t.compressedTexSubImage2D(i.TEXTURE_2D,F,0,0,ze.width,ze.height,be,ze.data):t.compressedTexImage2D(i.TEXTURE_2D,F,qe,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ye?B&&t.texSubImage2D(i.TEXTURE_2D,F,0,0,ze.width,ze.height,be,Oe,ze.data):t.texImage2D(i.TEXTURE_2D,F,qe,ze.width,ze.height,0,be,Oe,ze.data)}else if(g.isDataArrayTexture)if(ye){if(Ke&&t.texStorage3D(i.TEXTURE_2D_ARRAY,he,qe,oe.width,oe.height,oe.depth),B)if(g.layerUpdates.size>0){const F=ma(oe.width,oe.height,g.format,g.type);for(const q of g.layerUpdates){const ve=oe.data.subarray(q*F/oe.data.BYTES_PER_ELEMENT,(q+1)*F/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,q,oe.width,oe.height,1,be,Oe,ve)}g.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,be,Oe,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,oe.width,oe.height,oe.depth,0,be,Oe,oe.data);else if(g.isData3DTexture)ye?(Ke&&t.texStorage3D(i.TEXTURE_3D,he,qe,oe.width,oe.height,oe.depth),B&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,be,Oe,oe.data)):t.texImage3D(i.TEXTURE_3D,0,qe,oe.width,oe.height,oe.depth,0,be,Oe,oe.data);else if(g.isFramebufferTexture){if(Ke)if(ye)t.texStorage2D(i.TEXTURE_2D,he,qe,oe.width,oe.height);else{let F=oe.width,q=oe.height;for(let ve=0;ve<he;ve++)t.texImage2D(i.TEXTURE_2D,ve,qe,F,q,0,be,Oe,null),F>>=1,q>>=1}}else if(de.length>0){if(ye&&Ke){const F=Ie(de[0]);t.texStorage2D(i.TEXTURE_2D,he,qe,F.width,F.height)}for(let F=0,q=de.length;F<q;F++)ze=de[F],ye?B&&t.texSubImage2D(i.TEXTURE_2D,F,0,0,be,Oe,ze):t.texImage2D(i.TEXTURE_2D,F,qe,be,Oe,ze);g.generateMipmaps=!1}else if(ye){if(Ke){const F=Ie(oe);t.texStorage2D(i.TEXTURE_2D,he,qe,F.width,F.height)}B&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be,Oe,oe)}else t.texImage2D(i.TEXTURE_2D,0,qe,be,Oe,oe);p(g)&&h(J),we.__version=ee.version,g.onUpdate&&g.onUpdate(g)}v.__version=g.version}function fe(v,g,O){if(g.image.length!==6)return;const J=We(v,g),Q=g.source;t.bindTexture(i.TEXTURE_CUBE_MAP,v.__webglTexture,i.TEXTURE0+O);const ee=n.get(Q);if(Q.version!==ee.__version||J===!0){t.activeTexture(i.TEXTURE0+O);const we=xt.getPrimaries(xt.workingColorSpace),ie=g.colorSpace===ei?null:xt.getPrimaries(g.colorSpace),ge=g.colorSpace===ei||we===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const Ge=g.isCompressedTexture||g.image[0].isCompressedTexture,oe=g.image[0]&&g.image[0].isDataTexture,be=[];for(let q=0;q<6;q++)!Ge&&!oe?be[q]=x(g.image[q],!0,s.maxCubemapSize):be[q]=oe?g.image[q].image:g.image[q],be[q]=ke(g,be[q]);const Oe=be[0],qe=o.convert(g.format,g.colorSpace),ze=o.convert(g.type),de=E(g.internalFormat,qe,ze,g.colorSpace),ye=g.isVideoTexture!==!0,Ke=ee.__version===void 0||J===!0,B=Q.dataReady;let he=D(g,Oe);Fe(i.TEXTURE_CUBE_MAP,g);let F;if(Ge){ye&&Ke&&t.texStorage2D(i.TEXTURE_CUBE_MAP,he,de,Oe.width,Oe.height);for(let q=0;q<6;q++){F=be[q].mipmaps;for(let ve=0;ve<F.length;ve++){const pe=F[ve];g.format!==Tn?qe!==null?ye?B&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ve,0,0,pe.width,pe.height,qe,pe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ve,de,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ye?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ve,0,0,pe.width,pe.height,qe,ze,pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ve,de,pe.width,pe.height,0,qe,ze,pe.data)}}}else{if(F=g.mipmaps,ye&&Ke){F.length>0&&he++;const q=Ie(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,he,de,q.width,q.height)}for(let q=0;q<6;q++)if(oe){ye?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,be[q].width,be[q].height,qe,ze,be[q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,de,be[q].width,be[q].height,0,qe,ze,be[q].data);for(let ve=0;ve<F.length;ve++){const Ee=F[ve].image[q].image;ye?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ve+1,0,0,Ee.width,Ee.height,qe,ze,Ee.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ve+1,de,Ee.width,Ee.height,0,qe,ze,Ee.data)}}else{ye?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,qe,ze,be[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,de,qe,ze,be[q]);for(let ve=0;ve<F.length;ve++){const pe=F[ve];ye?B&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ve+1,0,0,qe,ze,pe.image[q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+q,ve+1,de,qe,ze,pe.image[q])}}}p(g)&&h(i.TEXTURE_CUBE_MAP),ee.__version=Q.version,g.onUpdate&&g.onUpdate(g)}v.__version=g.version}function De(v,g,O,J,Q,ee){const we=o.convert(O.format,O.colorSpace),ie=o.convert(O.type),ge=E(O.internalFormat,we,ie,O.colorSpace),Ge=n.get(g),oe=n.get(O);if(oe.__renderTarget=g,!Ge.__hasExternalTextures){const be=Math.max(1,g.width>>ee),Oe=Math.max(1,g.height>>ee);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?t.texImage3D(Q,ee,ge,be,Oe,g.depth,0,we,ie,null):t.texImage2D(Q,ee,ge,be,Oe,0,we,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,v),ue(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,Q,oe.__webglTexture,0,ae(g)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,Q,oe.__webglTexture,ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(v,g,O){if(i.bindRenderbuffer(i.RENDERBUFFER,v),g.depthBuffer){const J=g.depthTexture,Q=J&&J.isDepthTexture?J.type:null,ee=w(g.stencilBuffer,Q),we=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=ae(g);ue(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie,ee,g.width,g.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,ee,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ee,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,v)}else{const J=g.textures;for(let Q=0;Q<J.length;Q++){const ee=J[Q],we=o.convert(ee.format,ee.colorSpace),ie=o.convert(ee.type),ge=E(ee.internalFormat,we,ie,ee.colorSpace),Ge=ae(g);O&&ue(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,ge,g.width,g.height):ue(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge,ge,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,ge,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(v,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,v),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(g.depthTexture);J.__renderTarget=g,(!J.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),X(g.depthTexture,0);const Q=J.__webglTexture,ee=ae(g);if(g.depthTexture.format===Hi)ue(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(g.depthTexture.format===Zi)ue(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function K(v){const g=n.get(v),O=v.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==v.depthTexture){const J=v.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),J){const Q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,J.removeEventListener("dispose",Q)};J.addEventListener("dispose",Q),g.__depthDisposeCallback=Q}g.__boundDepthTexture=J}if(v.depthTexture&&!g.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Re(g.__webglFramebuffer,v)}else if(O){g.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[J]),g.__webglDepthbuffer[J]===void 0)g.__webglDepthbuffer[J]=i.createRenderbuffer(),Me(g.__webglDepthbuffer[J],v,!1);else{const Q=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=g.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,ee)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),Me(g.__webglDepthbuffer,v,!1);else{const J=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(v,g,O){const J=n.get(v);g!==void 0&&De(J.__webglFramebuffer,v,v.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&K(v)}function P(v){const g=v.texture,O=n.get(v),J=n.get(g);v.addEventListener("dispose",C);const Q=v.textures,ee=v.isWebGLCubeRenderTarget===!0,we=Q.length>1;if(we||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=g.version,r.memory.textures++),ee){O.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(g.mipmaps&&g.mipmaps.length>0){O.__webglFramebuffer[ie]=[];for(let ge=0;ge<g.mipmaps.length;ge++)O.__webglFramebuffer[ie][ge]=i.createFramebuffer()}else O.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){O.__webglFramebuffer=[];for(let ie=0;ie<g.mipmaps.length;ie++)O.__webglFramebuffer[ie]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(we)for(let ie=0,ge=Q.length;ie<ge;ie++){const Ge=n.get(Q[ie]);Ge.__webglTexture===void 0&&(Ge.__webglTexture=i.createTexture(),r.memory.textures++)}if(v.samples>0&&ue(v)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ie=0;ie<Q.length;ie++){const ge=Q[ie];O.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ie]);const Ge=o.convert(ge.format,ge.colorSpace),oe=o.convert(ge.type),be=E(ge.internalFormat,Ge,oe,ge.colorSpace,v.isXRRenderTarget===!0),Oe=ae(v);i.renderbufferStorageMultisample(i.RENDERBUFFER,Oe,be,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,O.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),v.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Me(O.__webglDepthRenderbuffer,v,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Fe(i.TEXTURE_CUBE_MAP,g);for(let ie=0;ie<6;ie++)if(g.mipmaps&&g.mipmaps.length>0)for(let ge=0;ge<g.mipmaps.length;ge++)De(O.__webglFramebuffer[ie][ge],v,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,ge);else De(O.__webglFramebuffer[ie],v,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);p(g)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(we){for(let ie=0,ge=Q.length;ie<ge;ie++){const Ge=Q[ie],oe=n.get(Ge);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),Fe(i.TEXTURE_2D,Ge),De(O.__webglFramebuffer,v,Ge,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,0),p(Ge)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((v.isWebGL3DRenderTarget||v.isWebGLArrayRenderTarget)&&(ie=v.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,J.__webglTexture),Fe(ie,g),g.mipmaps&&g.mipmaps.length>0)for(let ge=0;ge<g.mipmaps.length;ge++)De(O.__webglFramebuffer[ge],v,g,i.COLOR_ATTACHMENT0,ie,ge);else De(O.__webglFramebuffer,v,g,i.COLOR_ATTACHMENT0,ie,0);p(g)&&h(ie),t.unbindTexture()}v.depthBuffer&&K(v)}function H(v){const g=v.textures;for(let O=0,J=g.length;O<J;O++){const Q=g[O];if(p(Q)){const ee=y(v),we=n.get(Q).__webglTexture;t.bindTexture(ee,we),h(ee),t.unbindTexture()}}}const N=[],T=[];function le(v){if(v.samples>0){if(ue(v)===!1){const g=v.textures,O=v.width,J=v.height;let Q=i.COLOR_BUFFER_BIT;const ee=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(v),ie=g.length>1;if(ie)for(let ge=0;ge<g.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ge=0;ge<g.length;ge++){if(v.resolveDepthBuffer&&(v.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),v.stencilBuffer&&v.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[ge]);const Ge=n.get(g[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ge,0)}i.blitFramebuffer(0,0,O,J,0,0,O,J,Q,i.NEAREST),c===!0&&(N.length=0,T.length=0,N.push(i.COLOR_ATTACHMENT0+ge),v.depthBuffer&&v.resolveDepthBuffer===!1&&(N.push(ee),T.push(ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,N))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let ge=0;ge<g.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,we.__webglColorRenderbuffer[ge]);const Ge=n.get(g[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,Ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(v.depthBuffer&&v.resolveDepthBuffer===!1&&c){const g=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function ae(v){return Math.min(s.maxSamples,v.samples)}function ue(v){const g=n.get(v);return v.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function me(v){const g=r.render.frame;u.get(v)!==g&&(u.set(v,g),v.update())}function ke(v,g){const O=v.colorSpace,J=v.format,Q=v.type;return v.isCompressedTexture===!0||v.isVideoTexture===!0||O!==xi&&O!==ei&&(xt.getTransfer(O)===Tt?(J!==Tn||Q!==Xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),g}function Ie(v){return typeof HTMLImageElement<"u"&&v instanceof HTMLImageElement?(l.width=v.naturalWidth||v.width,l.height=v.naturalHeight||v.height):typeof VideoFrame<"u"&&v instanceof VideoFrame?(l.width=v.displayWidth,l.height=v.displayHeight):(l.width=v.width,l.height=v.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=G,this.setTexture2D=X,this.setTexture2DArray=j,this.setTexture3D=ne,this.setTextureCube=W,this.rebindTextures=Se,this.setupRenderTarget=P,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=De,this.useMultisampledRTT=ue}function $p(i,e){function t(n,s=ei){let o;const r=xt.getTransfer(s);if(n===Xn)return i.UNSIGNED_BYTE;if(n===Cr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ja)return i.BYTE;if(n===Qa)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===Rr)return i.INT;if(n===vi)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===$i)return i.HALF_FLOAT;if(n===tc)return i.ALPHA;if(n===nc)return i.RGB;if(n===Tn)return i.RGBA;if(n===ic)return i.LUMINANCE;if(n===sc)return i.LUMINANCE_ALPHA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Zi)return i.DEPTH_STENCIL;if(n===Dr)return i.RED;if(n===Lr)return i.RED_INTEGER;if(n===oc)return i.RG;if(n===Ir)return i.RG_INTEGER;if(n===Ur)return i.RGBA_INTEGER;if(n===Xs||n===Ys||n===qs||n===Zs)if(r===Tt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Xs)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ys)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Xs)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ys)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qs)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===jo||n===Jo||n===Qo||n===er)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===jo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===er)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tr||n===nr||n===ir)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===tr||n===nr)return r===Tt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ir)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sr||n===or||n===rr||n===ar||n===cr||n===lr||n===ur||n===dr||n===fr||n===hr||n===pr||n===mr||n===gr||n===_r)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===sr)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===or)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rr)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ar)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cr)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lr)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ur)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===dr)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fr)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hr)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pr)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mr)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gr)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_r)return r===Tt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ks||n===vr||n===xr)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===Ks)return r===Tt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===Mr||n===yr||n===Sr)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ks)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Mr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===qi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const jp={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new st,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new st,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new st,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){r=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),h=this._getHandJoint(l,x);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,_=.005;l.inputState.pinching&&f>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(jp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new st;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Jp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qp=`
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

}`;class e0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new qt,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Zt({vertexShader:Jp,fragmentShader:Qp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new b(new Mt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class t0 extends ji{constructor(e,t){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,u=null,d=null,f=null,m=null,_=null;const x=new e0,p=t.getContextAttributes();let h=null,y=null;const E=[],w=[],D=new mt;let R=null;const C=new vn;C.viewport=new It;const I=new vn;I.viewport=new It;const A=[C,I],M=new yu;let U=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let fe=E[te];return fe===void 0&&(fe=new Lo,E[te]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(te){let fe=E[te];return fe===void 0&&(fe=new Lo,E[te]=fe),fe.getGripSpace()},this.getHand=function(te){let fe=E[te];return fe===void 0&&(fe=new Lo,E[te]=fe),fe.getHandSpace()};function z(te){const fe=w.indexOf(te.inputSource);if(fe===-1)return;const De=E[fe];De!==void 0&&(De.update(te.inputSource,te.frame,l||r),De.dispatchEvent({type:te.type,data:te.inputSource}))}function se(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",se),s.removeEventListener("inputsourceschange",X);for(let te=0;te<E.length;te++){const fe=w[te];fe!==null&&(w[te]=null,E[te].disconnect(fe))}U=null,G=null,x.reset(),e.setRenderTarget(h),m=null,f=null,d=null,s=null,y=null,We.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){o=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",se),s.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(D),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let De=null,Me=null,Re=null;p.depth&&(Re=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,De=p.stencil?Zi:Hi,Me=p.stencil?qi:vi);const K={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:o};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(K),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new ni(f.textureWidth,f.textureHeight,{format:Tn,type:Xn,depthTexture:new yc(f.textureWidth,f.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,De),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const De={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(s,t,De),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new ni(m.framebufferWidth,m.framebufferHeight,{format:Tn,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),We.setContext(s),We.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(te){for(let fe=0;fe<te.removed.length;fe++){const De=te.removed[fe],Me=w.indexOf(De);Me>=0&&(w[Me]=null,E[Me].disconnect(De))}for(let fe=0;fe<te.added.length;fe++){const De=te.added[fe];let Me=w.indexOf(De);if(Me===-1){for(let K=0;K<E.length;K++)if(K>=w.length){w.push(De),Me=K;break}else if(w[K]===null){w[K]=De,Me=K;break}if(Me===-1)break}const Re=E[Me];Re&&Re.connect(De)}}const j=new L,ne=new L;function W(te,fe,De){j.setFromMatrixPosition(fe.matrixWorld),ne.setFromMatrixPosition(De.matrixWorld);const Me=j.distanceTo(ne),Re=fe.projectionMatrix.elements,K=De.projectionMatrix.elements,Se=Re[14]/(Re[10]-1),P=Re[14]/(Re[10]+1),H=(Re[9]+1)/Re[5],N=(Re[9]-1)/Re[5],T=(Re[8]-1)/Re[0],le=(K[8]+1)/K[0],ae=Se*T,ue=Se*le,me=Me/(-T+le),ke=me*-T;if(fe.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(ke),te.translateZ(me),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Re[10]===-1)te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Ie=Se+me,v=P+me,g=ae-ke,O=ue+(Me-ke),J=H*P/v*Ie,Q=N*P/v*Ie;te.projectionMatrix.makePerspective(g,O,J,Q,Ie,v),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function _e(te,fe){fe===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(fe.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let fe=te.near,De=te.far;x.texture!==null&&(x.depthNear>0&&(fe=x.depthNear),x.depthFar>0&&(De=x.depthFar)),M.near=I.near=C.near=fe,M.far=I.far=C.far=De,(U!==M.near||G!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),U=M.near,G=M.far),C.layers.mask=te.layers.mask|2,I.layers.mask=te.layers.mask|4,M.layers.mask=C.layers.mask|I.layers.mask;const Me=te.parent,Re=M.cameras;_e(M,Me);for(let K=0;K<Re.length;K++)_e(Re[K],Me);Re.length===2?W(M,C,I):M.projectionMatrix.copy(C.projectionMatrix),Ae(te,M,Me)};function Ae(te,fe,De){De===null?te.matrix.copy(fe.matrixWorld):(te.matrix.copy(De.matrixWorld),te.matrix.invert(),te.matrix.multiply(fe.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(fe.projectionMatrix),te.projectionMatrixInverse.copy(fe.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=ms*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(te){c=te,f!==null&&(f.fixedFoveation=te),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let Te=null;function Fe(te,fe){if(u=fe.getViewerPose(l||r),_=fe,u!==null){const De=u.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let Me=!1;De.length!==M.cameras.length&&(M.cameras.length=0,Me=!0);for(let K=0;K<De.length;K++){const Se=De[K];let P=null;if(m!==null)P=m.getViewport(Se);else{const N=d.getViewSubImage(f,Se);P=N.viewport,K===0&&(e.setRenderTargetTextures(y,N.colorTexture,f.ignoreDepthValues?void 0:N.depthStencilTexture),e.setRenderTarget(y))}let H=A[K];H===void 0&&(H=new vn,H.layers.enable(K),H.viewport=new It,A[K]=H),H.matrix.fromArray(Se.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(Se.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(P.x,P.y,P.width,P.height),K===0&&(M.matrix.copy(H.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),Me===!0&&M.cameras.push(H)}const Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){const K=d.getDepthInformation(De[0]);K&&K.isValid&&K.texture&&x.init(e,K,s.renderState)}}for(let De=0;De<E.length;De++){const Me=w[De],Re=E[De];Me!==null&&Re!==void 0&&Re.update(Me,fe,l||r)}Te&&Te(te,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),_=null}const We=new Ec;We.setAnimationLoop(Fe),this.setAnimationLoop=function(te){Te=te},this.dispose=function(){}}}const ui=new Yn,n0=new Dt;function i0(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,gc(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,y,E,w){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(p,h):h.isMeshToonMaterial?(o(p,h),d(p,h)):h.isMeshPhongMaterial?(o(p,h),u(p,h)):h.isMeshStandardMaterial?(o(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,w)):h.isMeshMatcapMaterial?(o(p,h),_(p,h)):h.isMeshDepthMaterial?o(p,h):h.isMeshDistanceMaterial?(o(p,h),x(p,h)):h.isMeshNormalMaterial?o(p,h):h.isLineBasicMaterial?(r(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?c(p,h,y,E):h.isSpriteMaterial?l(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Qt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Qt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const y=e.get(h),E=y.envMap,w=y.envMapRotation;E&&(p.envMap.value=E,ui.copy(w),ui.x*=-1,ui.y*=-1,ui.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),p.envMapRotation.value.setFromMatrix4(n0.makeRotationFromEuler(ui)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function r(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,y,E){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*y,p.scale.value=E*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function d(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,y){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Qt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,h){h.matcap&&(p.matcap.value=h.matcap)}function x(p,h){const y=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function s0(i,e,t,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,E){const w=E.program;n.uniformBlockBinding(y,w)}function l(y,E){let w=s[y.id];w===void 0&&(_(y),w=u(y),s[y.id]=w,y.addEventListener("dispose",p));const D=E.program;n.updateUBOMapping(y,D);const R=e.render.frame;o[y.id]!==R&&(f(y),o[y.id]=R)}function u(y){const E=d();y.__bindingPointIndex=E;const w=i.createBuffer(),D=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,D,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,E,w),w}function d(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const E=s[y.id],w=y.uniforms,D=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let R=0,C=w.length;R<C;R++){const I=Array.isArray(w[R])?w[R]:[w[R]];for(let A=0,M=I.length;A<M;A++){const U=I[A];if(m(U,R,A,D)===!0){const G=U.__offset,z=Array.isArray(U.value)?U.value:[U.value];let se=0;for(let X=0;X<z.length;X++){const j=z[X],ne=x(j);typeof j=="number"||typeof j=="boolean"?(U.__data[0]=j,i.bufferSubData(i.UNIFORM_BUFFER,G+se,U.__data)):j.isMatrix3?(U.__data[0]=j.elements[0],U.__data[1]=j.elements[1],U.__data[2]=j.elements[2],U.__data[3]=0,U.__data[4]=j.elements[3],U.__data[5]=j.elements[4],U.__data[6]=j.elements[5],U.__data[7]=0,U.__data[8]=j.elements[6],U.__data[9]=j.elements[7],U.__data[10]=j.elements[8],U.__data[11]=0):(j.toArray(U.__data,se),se+=ne.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,G,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,E,w,D){const R=y.value,C=E+"_"+w;if(D[C]===void 0)return typeof R=="number"||typeof R=="boolean"?D[C]=R:D[C]=R.clone(),!0;{const I=D[C];if(typeof R=="number"||typeof R=="boolean"){if(I!==R)return D[C]=R,!0}else if(I.equals(R)===!1)return I.copy(R),!0}return!1}function _(y){const E=y.uniforms;let w=0;const D=16;for(let C=0,I=E.length;C<I;C++){const A=Array.isArray(E[C])?E[C]:[E[C]];for(let M=0,U=A.length;M<U;M++){const G=A[M],z=Array.isArray(G.value)?G.value:[G.value];for(let se=0,X=z.length;se<X;se++){const j=z[se],ne=x(j),W=w%D,_e=W%ne.boundary,Ae=W+_e;w+=_e,Ae!==0&&D-Ae<ne.storage&&(w+=D-Ae),G.__data=new Float32Array(ne.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=w,w+=ne.storage}}}const R=w%D;return R>0&&(w+=D-R),y.__size=w,y.__cache={},this}function x(y){const E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=48,E.storage=48):y.isMatrix4?(E.boundary=64,E.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),E}function p(y){const E=y.target;E.removeEventListener("dispose",p);const w=r.indexOf(E.__bindingPointIndex);r.splice(w,1),i.deleteBuffer(s[E.id]),delete s[E.id],delete o[E.id]}function h(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:h}}class o0{constructor(e={}){const{canvas:t=Bl(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const _=new Uint32Array(4),x=new Int32Array(4);let p=null,h=null;const y=[],E=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=Vn,this.toneMappingExposure=1;const w=this;let D=!1,R=0,C=0,I=null,A=-1,M=null;const U=new It,G=new It;let z=null;const se=new it(0);let X=0,j=t.width,ne=t.height,W=1,_e=null,Ae=null;const Te=new It(0,0,j,ne),Fe=new It(0,0,j,ne);let We=!1;const te=new Mc;let fe=!1,De=!1;this.transmissionResolutionScale=1;const Me=new Dt,Re=new Dt,K=new L,Se=new It,P={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let H=!1;function N(){return I===null?W:1}let T=n;function le(S,k){return t.getContext(S,k)}try{const S={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ar}`),t.addEventListener("webglcontextlost",q,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",pe,!1),T===null){const k="webgl2";if(T=le(k,S),T===null)throw le(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let ae,ue,me,ke,Ie,v,g,O,J,Q,ee,we,ie,ge,Ge,oe,be,Oe,qe,ze,de,ye,Ke,B;function he(){ae=new ph(T),ae.init(),ye=new $p(T,ae),ue=new ch(T,ae,e,ye),me=new Zp(T,ae),ue.reverseDepthBuffer&&f&&me.buffers.depth.setReversed(!0),ke=new _h(T),Ie=new Fp,v=new Kp(T,ae,me,Ie,ue,ye,ke),g=new uh(w),O=new hh(w),J=new wu(T),Ke=new rh(T,J),Q=new mh(T,J,ke,Ke),ee=new xh(T,Q,J,ke),qe=new vh(T,ue,v),oe=new lh(Ie),we=new Up(w,g,O,ae,ue,Ke,oe),ie=new i0(w,Ie),ge=new Op,Ge=new Vp(ae),Oe=new oh(w,g,O,me,ee,m,c),be=new Yp(w,ee,ue),B=new s0(T,ke,ue,me),ze=new ah(T,ae,ke),de=new gh(T,ae,ke),ke.programs=we.programs,w.capabilities=ue,w.extensions=ae,w.properties=Ie,w.renderLists=ge,w.shadowMap=be,w.state=me,w.info=ke}he();const F=new t0(w,T);this.xr=F,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const S=ae.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ae.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(S){S!==void 0&&(W=S,this.setSize(j,ne,!1))},this.getSize=function(S){return S.set(j,ne)},this.setSize=function(S,k,Y=!0){if(F.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}j=S,ne=k,t.width=Math.floor(S*W),t.height=Math.floor(k*W),Y===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(j*W,ne*W).floor()},this.setDrawingBufferSize=function(S,k,Y){j=S,ne=k,W=Y,t.width=Math.floor(S*Y),t.height=Math.floor(k*Y),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(U)},this.getViewport=function(S){return S.copy(Te)},this.setViewport=function(S,k,Y,$){S.isVector4?Te.set(S.x,S.y,S.z,S.w):Te.set(S,k,Y,$),me.viewport(U.copy(Te).multiplyScalar(W).round())},this.getScissor=function(S){return S.copy(Fe)},this.setScissor=function(S,k,Y,$){S.isVector4?Fe.set(S.x,S.y,S.z,S.w):Fe.set(S,k,Y,$),me.scissor(G.copy(Fe).multiplyScalar(W).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(S){me.setScissorTest(We=S)},this.setOpaqueSort=function(S){_e=S},this.setTransparentSort=function(S){Ae=S},this.getClearColor=function(S){return S.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(S=!0,k=!0,Y=!0){let $=0;if(S){let V=!1;if(I!==null){const ce=I.texture.format;V=ce===Ur||ce===Ir||ce===Lr}if(V){const ce=I.texture.type,xe=ce===Xn||ce===vi||ce===ps||ce===qi||ce===Cr||ce===Pr,He=Oe.getClearColor(),Xe=Oe.getClearAlpha(),nt=He.r,ot=He.g,$e=He.b;xe?(_[0]=nt,_[1]=ot,_[2]=$e,_[3]=Xe,T.clearBufferuiv(T.COLOR,0,_)):(x[0]=nt,x[1]=ot,x[2]=$e,x[3]=Xe,T.clearBufferiv(T.COLOR,0,x))}else $|=T.COLOR_BUFFER_BIT}k&&($|=T.DEPTH_BUFFER_BIT),Y&&($|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",q,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Oe.dispose(),ge.dispose(),Ge.dispose(),Ie.dispose(),g.dispose(),O.dispose(),ee.dispose(),Ke.dispose(),B.dispose(),we.dispose(),F.dispose(),F.removeEventListener("sessionstart",St),F.removeEventListener("sessionend",rt),wt.stop()};function q(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const S=ke.autoReset,k=be.enabled,Y=be.autoUpdate,$=be.needsUpdate,V=be.type;he(),ke.autoReset=S,be.enabled=k,be.autoUpdate=Y,be.needsUpdate=$,be.type=V}function pe(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ee(S){const k=S.target;k.removeEventListener("dispose",Ee),Ye(k)}function Ye(S){Je(S),Ie.remove(S)}function Je(S){const k=Ie.get(S).programs;k!==void 0&&(k.forEach(function(Y){we.releaseProgram(Y)}),S.isShaderMaterial&&we.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,Y,$,V,ce){k===null&&(k=P);const xe=V.isMesh&&V.matrixWorld.determinant()<0,He=Kt(S,k,Y,$,V);me.setMaterial($,xe);let Xe=Y.index,nt=1;if($.wireframe===!0){if(Xe=Q.getWireframeAttribute(Y),Xe===void 0)return;nt=2}const ot=Y.drawRange,$e=Y.attributes.position;let ct=ot.start*nt,vt=(ot.start+ot.count)*nt;ce!==null&&(ct=Math.max(ct,ce.start*nt),vt=Math.min(vt,(ce.start+ce.count)*nt)),Xe!==null?(ct=Math.max(ct,0),vt=Math.min(vt,Xe.count)):$e!=null&&(ct=Math.max(ct,0),vt=Math.min(vt,$e.count));const lt=vt-ct;if(lt<0||lt===1/0)return;Ke.setup(V,$,He,Y,Xe);let at,ft=ze;if(Xe!==null&&(at=J.get(Xe),ft=de,ft.setIndex(at)),V.isMesh)$.wireframe===!0?(me.setLineWidth($.wireframeLinewidth*N()),ft.setMode(T.LINES)):ft.setMode(T.TRIANGLES);else if(V.isLine){let je=$.linewidth;je===void 0&&(je=1),me.setLineWidth(je*N()),V.isLineSegments?ft.setMode(T.LINES):V.isLineLoop?ft.setMode(T.LINE_LOOP):ft.setMode(T.LINE_STRIP)}else V.isPoints?ft.setMode(T.POINTS):V.isSprite&&ft.setMode(T.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ft.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))ft.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const je=V._multiDrawStarts,bt=V._multiDrawCounts,pt=V._multiDrawCount,sn=Xe?J.get(Xe).bytesPerElement:1,bn=Ie.get($).currentProgram.getUniforms();for(let on=0;on<pt;on++)bn.setValue(T,"_gl_DrawID",on),ft.render(je[on]/sn,bt[on])}else if(V.isInstancedMesh)ft.renderInstances(ct,lt,V.count);else if(Y.isInstancedBufferGeometry){const je=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,bt=Math.min(Y.instanceCount,je);ft.renderInstances(ct,lt,bt)}else ft.render(ct,lt)};function Ue(S,k,Y){S.transparent===!0&&S.side===tt&&S.forceSinglePass===!1?(S.side=Qt,S.needsUpdate=!0,yt(S,k,Y),S.side=Pn,S.needsUpdate=!0,yt(S,k,Y),S.side=tt):yt(S,k,Y)}this.compile=function(S,k,Y=null){Y===null&&(Y=S),h=Ge.get(Y),h.init(k),E.push(h),Y.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),S!==Y&&S.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(h.pushLight(V),V.castShadow&&h.pushShadow(V))}),h.setupLights();const $=new Set;return S.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ce=V.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){const He=ce[xe];Ue(He,Y,V),$.add(He)}else Ue(ce,Y,V),$.add(ce)}),E.pop(),h=null,$},this.compileAsync=function(S,k,Y=null){const $=this.compile(S,k,Y);return new Promise(V=>{function ce(){if($.forEach(function(xe){Ie.get(xe).currentProgram.isReady()&&$.delete(xe)}),$.size===0){V(S);return}setTimeout(ce,10)}ae.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let Ce=null;function Qe(S){Ce&&Ce(S)}function St(){wt.stop()}function rt(){wt.start()}const wt=new Ec;wt.setAnimationLoop(Qe),typeof self<"u"&&wt.setContext(self),this.setAnimationLoop=function(S){Ce=S,F.setAnimationLoop(S),S===null?wt.stop():wt.start()},F.addEventListener("sessionstart",St),F.addEventListener("sessionend",rt),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),F.enabled===!0&&F.isPresenting===!0&&(F.cameraAutoUpdate===!0&&F.updateCamera(k),k=F.getCamera()),S.isScene===!0&&S.onBeforeRender(w,S,k,I),h=Ge.get(S,E.length),h.init(k),E.push(h),Re.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),te.setFromProjectionMatrix(Re),De=this.localClippingEnabled,fe=oe.init(this.clippingPlanes,De),p=ge.get(S,y.length),p.init(),y.push(p),F.enabled===!0&&F.isPresenting===!0){const ce=w.xr.getDepthSensingMesh();ce!==null&&Gt(ce,k,-1/0,w.sortObjects)}Gt(S,k,0,w.sortObjects),p.finish(),w.sortObjects===!0&&p.sort(_e,Ae),H=F.enabled===!1||F.isPresenting===!1||F.hasDepthSensing()===!1,H&&Oe.addToRenderList(p,S),this.info.render.frame++,fe===!0&&oe.beginShadows();const Y=h.state.shadowsArray;be.render(Y,S,k),fe===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=p.opaque,V=p.transmissive;if(h.setupLights(),k.isArrayCamera){const ce=k.cameras;if(V.length>0)for(let xe=0,He=ce.length;xe<He;xe++){const Xe=ce[xe];Pt($,V,S,Xe)}H&&Oe.render(S);for(let xe=0,He=ce.length;xe<He;xe++){const Xe=ce[xe];At(p,S,Xe,Xe.viewport)}}else V.length>0&&Pt($,V,S,k),H&&Oe.render(S),At(p,S,k);I!==null&&C===0&&(v.updateMultisampleRenderTarget(I),v.updateRenderTargetMipmap(I)),S.isScene===!0&&S.onAfterRender(w,S,k),Ke.resetDefaultState(),A=-1,M=null,E.pop(),E.length>0?(h=E[E.length-1],fe===!0&&oe.setGlobalState(w.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Gt(S,k,Y,$){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)h.pushLight(S),S.castShadow&&h.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||te.intersectsSprite(S)){$&&Se.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Re);const xe=ee.update(S),He=S.material;He.visible&&p.push(S,xe,He,Y,Se.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||te.intersectsObject(S))){const xe=ee.update(S),He=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Se.copy(S.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Se.copy(xe.boundingSphere.center)),Se.applyMatrix4(S.matrixWorld).applyMatrix4(Re)),Array.isArray(He)){const Xe=xe.groups;for(let nt=0,ot=Xe.length;nt<ot;nt++){const $e=Xe[nt],ct=He[$e.materialIndex];ct&&ct.visible&&p.push(S,xe,ct,Y,Se.z,$e)}}else He.visible&&p.push(S,xe,He,Y,Se.z,null)}}const ce=S.children;for(let xe=0,He=ce.length;xe<He;xe++)Gt(ce[xe],k,Y,$)}function At(S,k,Y,$){const V=S.opaque,ce=S.transmissive,xe=S.transparent;h.setupLightsView(Y),fe===!0&&oe.setGlobalState(w.clippingPlanes,Y),$&&me.viewport(U.copy($)),V.length>0&&Rt(V,k,Y),ce.length>0&&Rt(ce,k,Y),xe.length>0&&Rt(xe,k,Y),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Pt(S,k,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[$.id]===void 0&&(h.state.transmissionRenderTarget[$.id]=new ni(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?$i:Xn,minFilter:ti,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));const ce=h.state.transmissionRenderTarget[$.id],xe=$.viewport||U;ce.setSize(xe.z*w.transmissionResolutionScale,xe.w*w.transmissionResolutionScale);const He=w.getRenderTarget();w.setRenderTarget(ce),w.getClearColor(se),X=w.getClearAlpha(),X<1&&w.setClearColor(16777215,.5),w.clear(),H&&Oe.render(Y);const Xe=w.toneMapping;w.toneMapping=Vn;const nt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),h.setupLightsView($),fe===!0&&oe.setGlobalState(w.clippingPlanes,$),Rt(S,Y,$),v.updateMultisampleRenderTarget(ce),v.updateRenderTargetMipmap(ce),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ot=!1;for(let $e=0,ct=k.length;$e<ct;$e++){const vt=k[$e],lt=vt.object,at=vt.geometry,ft=vt.material,je=vt.group;if(ft.side===tt&&lt.layers.test($.layers)){const bt=ft.side;ft.side=Qt,ft.needsUpdate=!0,Lt(lt,Y,$,at,ft,je),ft.side=bt,ft.needsUpdate=!0,ot=!0}}ot===!0&&(v.updateMultisampleRenderTarget(ce),v.updateRenderTargetMipmap(ce))}w.setRenderTarget(He),w.setClearColor(se,X),nt!==void 0&&($.viewport=nt),w.toneMapping=Xe}function Rt(S,k,Y){const $=k.isScene===!0?k.overrideMaterial:null;for(let V=0,ce=S.length;V<ce;V++){const xe=S[V],He=xe.object,Xe=xe.geometry,nt=$===null?xe.material:$,ot=xe.group;He.layers.test(Y.layers)&&Lt(He,k,Y,Xe,nt,ot)}}function Lt(S,k,Y,$,V,ce){S.onBeforeRender(w,k,Y,$,V,ce),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),V.onBeforeRender(w,k,Y,$,S,ce),V.transparent===!0&&V.side===tt&&V.forceSinglePass===!1?(V.side=Qt,V.needsUpdate=!0,w.renderBufferDirect(Y,k,$,V,S,ce),V.side=Pn,V.needsUpdate=!0,w.renderBufferDirect(Y,k,$,V,S,ce),V.side=tt):w.renderBufferDirect(Y,k,$,V,S,ce),S.onAfterRender(w,k,Y,$,V,ce)}function yt(S,k,Y){k.isScene!==!0&&(k=P);const $=Ie.get(S),V=h.state.lights,ce=h.state.shadowsArray,xe=V.state.version,He=we.getParameters(S,V.state,ce,k,Y),Xe=we.getProgramCacheKey(He);let nt=$.programs;$.environment=S.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(S.isMeshStandardMaterial?O:g).get(S.envMap||$.environment),$.envMapRotation=$.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,nt===void 0&&(S.addEventListener("dispose",Ee),nt=new Map,$.programs=nt);let ot=nt.get(Xe);if(ot!==void 0){if($.currentProgram===ot&&$.lightsStateVersion===xe)return Nt(S,He),ot}else He.uniforms=we.getUniforms(S),S.onBeforeCompile(He,w),ot=we.acquireProgram(He,Xe),nt.set(Xe,ot),$.uniforms=He.uniforms;const $e=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&($e.clippingPlanes=oe.uniform),Nt(S,He),$.needsLights=Pe(S),$.lightsStateVersion=xe,$.needsLights&&($e.ambientLightColor.value=V.state.ambient,$e.lightProbe.value=V.state.probe,$e.directionalLights.value=V.state.directional,$e.directionalLightShadows.value=V.state.directionalShadow,$e.spotLights.value=V.state.spot,$e.spotLightShadows.value=V.state.spotShadow,$e.rectAreaLights.value=V.state.rectArea,$e.ltc_1.value=V.state.rectAreaLTC1,$e.ltc_2.value=V.state.rectAreaLTC2,$e.pointLights.value=V.state.point,$e.pointLightShadows.value=V.state.pointShadow,$e.hemisphereLights.value=V.state.hemi,$e.directionalShadowMap.value=V.state.directionalShadowMap,$e.directionalShadowMatrix.value=V.state.directionalShadowMatrix,$e.spotShadowMap.value=V.state.spotShadowMap,$e.spotLightMatrix.value=V.state.spotLightMatrix,$e.spotLightMap.value=V.state.spotLightMap,$e.pointShadowMap.value=V.state.pointShadowMap,$e.pointShadowMatrix.value=V.state.pointShadowMatrix),$.currentProgram=ot,$.uniformsList=null,ot}function Et(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=$s.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function Nt(S,k){const Y=Ie.get(S);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function Kt(S,k,Y,$,V){k.isScene!==!0&&(k=P),v.resetTextureUnits();const ce=k.fog,xe=$.isMeshStandardMaterial?k.environment:null,He=I===null?w.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:xi,Xe=($.isMeshStandardMaterial?O:g).get($.envMap||xe),nt=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,ot=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),$e=!!Y.morphAttributes.position,ct=!!Y.morphAttributes.normal,vt=!!Y.morphAttributes.color;let lt=Vn;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(lt=w.toneMapping);const at=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ft=at!==void 0?at.length:0,je=Ie.get($),bt=h.state.lights;if(fe===!0&&(De===!0||S!==M)){const $t=S===M&&$.id===A;oe.setState($,S,$t)}let pt=!1;$.version===je.__version?(je.needsLights&&je.lightsStateVersion!==bt.state.version||je.outputColorSpace!==He||V.isBatchedMesh&&je.batching===!1||!V.isBatchedMesh&&je.batching===!0||V.isBatchedMesh&&je.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&je.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&je.instancing===!1||!V.isInstancedMesh&&je.instancing===!0||V.isSkinnedMesh&&je.skinning===!1||!V.isSkinnedMesh&&je.skinning===!0||V.isInstancedMesh&&je.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&je.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&je.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&je.instancingMorph===!1&&V.morphTexture!==null||je.envMap!==Xe||$.fog===!0&&je.fog!==ce||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==oe.numPlanes||je.numIntersection!==oe.numIntersection)||je.vertexAlphas!==nt||je.vertexTangents!==ot||je.morphTargets!==$e||je.morphNormals!==ct||je.morphColors!==vt||je.toneMapping!==lt||je.morphTargetsCount!==ft)&&(pt=!0):(pt=!0,je.__version=$.version);let sn=je.currentProgram;pt===!0&&(sn=yt($,k,V));let bn=!1,on=!1,es=!1;const Ct=sn.getUniforms(),pn=je.uniforms;if(me.useProgram(sn.program)&&(bn=!0,on=!0,es=!0),$.id!==A&&(A=$.id,on=!0),bn||M!==S){me.buffers.depth.getReversed()?(Me.copy(S.projectionMatrix),zl(Me),Gl(Me),Ct.setValue(T,"projectionMatrix",Me)):Ct.setValue(T,"projectionMatrix",S.projectionMatrix),Ct.setValue(T,"viewMatrix",S.matrixWorldInverse);const en=Ct.map.cameraPosition;en!==void 0&&en.setValue(T,K.setFromMatrixPosition(S.matrixWorld)),ue.logarithmicDepthBuffer&&Ct.setValue(T,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Ct.setValue(T,"isOrthographic",S.isOrthographicCamera===!0),M!==S&&(M=S,on=!0,es=!0)}if(V.isSkinnedMesh){Ct.setOptional(T,V,"bindMatrix"),Ct.setOptional(T,V,"bindMatrixInverse");const $t=V.skeleton;$t&&($t.boneTexture===null&&$t.computeBoneTexture(),Ct.setValue(T,"boneTexture",$t.boneTexture,v))}V.isBatchedMesh&&(Ct.setOptional(T,V,"batchingTexture"),Ct.setValue(T,"batchingTexture",V._matricesTexture,v),Ct.setOptional(T,V,"batchingIdTexture"),Ct.setValue(T,"batchingIdTexture",V._indirectTexture,v),Ct.setOptional(T,V,"batchingColorTexture"),V._colorsTexture!==null&&Ct.setValue(T,"batchingColorTexture",V._colorsTexture,v));const mn=Y.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&qe.update(V,Y,sn),(on||je.receiveShadow!==V.receiveShadow)&&(je.receiveShadow=V.receiveShadow,Ct.setValue(T,"receiveShadow",V.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(pn.envMap.value=Xe,pn.flipEnvMap.value=Xe.isCubeTexture&&Xe.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(pn.envMapIntensity.value=k.environmentIntensity),on&&(Ct.setValue(T,"toneMappingExposure",w.toneMappingExposure),je.needsLights&&Z(pn,es),ce&&$.fog===!0&&ie.refreshFogUniforms(pn,ce),ie.refreshMaterialUniforms(pn,$,W,ne,h.state.transmissionRenderTarget[S.id]),$s.upload(T,Et(je),pn,v)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&($s.upload(T,Et(je),pn,v),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Ct.setValue(T,"center",V.center),Ct.setValue(T,"modelViewMatrix",V.modelViewMatrix),Ct.setValue(T,"normalMatrix",V.normalMatrix),Ct.setValue(T,"modelMatrix",V.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const $t=$.uniformsGroups;for(let en=0,io=$t.length;en<io;en++){const si=$t[en];B.update(si,sn),B.bind(si,sn)}}return sn}function Z(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function Pe(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(S,k,Y){Ie.get(S.texture).__webglTexture=k,Ie.get(S.depthTexture).__webglTexture=Y;const $=Ie.get(S);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=Y===void 0,$.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){const Y=Ie.get(S);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0};const Be=T.createFramebuffer();this.setRenderTarget=function(S,k=0,Y=0){I=S,R=k,C=Y;let $=!0,V=null,ce=!1,xe=!1;if(S){const Xe=Ie.get(S);if(Xe.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(T.FRAMEBUFFER,null),$=!1;else if(Xe.__webglFramebuffer===void 0)v.setupRenderTarget(S);else if(Xe.__hasExternalTextures)v.rebindTextures(S,Ie.get(S.texture).__webglTexture,Ie.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const $e=S.depthTexture;if(Xe.__boundDepthTexture!==$e){if($e!==null&&Ie.has($e)&&(S.width!==$e.image.width||S.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");v.setupDepthRenderbuffer(S)}}const nt=S.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(xe=!0);const ot=Ie.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(ot[k])?V=ot[k][Y]:V=ot[k],ce=!0):S.samples>0&&v.useMultisampledRTT(S)===!1?V=Ie.get(S).__webglMultisampledFramebuffer:Array.isArray(ot)?V=ot[Y]:V=ot,U.copy(S.viewport),G.copy(S.scissor),z=S.scissorTest}else U.copy(Te).multiplyScalar(W).floor(),G.copy(Fe).multiplyScalar(W).floor(),z=We;if(Y!==0&&(V=Be),me.bindFramebuffer(T.FRAMEBUFFER,V)&&$&&me.drawBuffers(S,V),me.viewport(U),me.scissor(G),me.setScissorTest(z),ce){const Xe=Ie.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+k,Xe.__webglTexture,Y)}else if(xe){const Xe=Ie.get(S.texture),nt=k;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Xe.__webglTexture,Y,nt)}else if(S!==null&&Y!==0){const Xe=Ie.get(S.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,Xe.__webglTexture,Y)}A=-1},this.readRenderTargetPixels=function(S,k,Y,$,V,ce,xe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(He=He[xe]),He){me.bindFramebuffer(T.FRAMEBUFFER,He);try{const Xe=S.texture,nt=Xe.format,ot=Xe.type;if(!ue.textureFormatReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-$&&Y>=0&&Y<=S.height-V&&T.readPixels(k,Y,$,V,ye.convert(nt),ye.convert(ot),ce)}finally{const Xe=I!==null?Ie.get(I).__webglFramebuffer:null;me.bindFramebuffer(T.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(S,k,Y,$,V,ce,xe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&xe!==void 0&&(He=He[xe]),He){const Xe=S.texture,nt=Xe.format,ot=Xe.type;if(!ue.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-$&&Y>=0&&Y<=S.height-V){me.bindFramebuffer(T.FRAMEBUFFER,He);const $e=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,$e),T.bufferData(T.PIXEL_PACK_BUFFER,ce.byteLength,T.STREAM_READ),T.readPixels(k,Y,$,V,ye.convert(nt),ye.convert(ot),0);const ct=I!==null?Ie.get(I).__webglFramebuffer:null;me.bindFramebuffer(T.FRAMEBUFFER,ct);const vt=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await kl(T,vt,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,$e),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,ce),T.deleteBuffer($e),T.deleteSync(vt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,Y=0){S.isTexture!==!0&&(ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);const $=Math.pow(2,-Y),V=Math.floor(S.image.width*$),ce=Math.floor(S.image.height*$),xe=k!==null?k.x:0,He=k!==null?k.y:0;v.setTexture2D(S,0),T.copyTexSubImage2D(T.TEXTURE_2D,Y,0,0,xe,He,V,ce),me.unbindTexture()};const et=T.createFramebuffer(),Ze=T.createFramebuffer();this.copyTextureToTexture=function(S,k,Y=null,$=null,V=0,ce=null){S.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,S=arguments[1],k=arguments[2],ce=arguments[3]||0,Y=null),ce===null&&(V!==0?(ki("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=V,V=0):ce=0);let xe,He,Xe,nt,ot,$e,ct,vt,lt;const at=S.isCompressedTexture?S.mipmaps[ce]:S.image;if(Y!==null)xe=Y.max.x-Y.min.x,He=Y.max.y-Y.min.y,Xe=Y.isBox3?Y.max.z-Y.min.z:1,nt=Y.min.x,ot=Y.min.y,$e=Y.isBox3?Y.min.z:0;else{const mn=Math.pow(2,-V);xe=Math.floor(at.width*mn),He=Math.floor(at.height*mn),S.isDataArrayTexture?Xe=at.depth:S.isData3DTexture?Xe=Math.floor(at.depth*mn):Xe=1,nt=0,ot=0,$e=0}$!==null?(ct=$.x,vt=$.y,lt=$.z):(ct=0,vt=0,lt=0);const ft=ye.convert(k.format),je=ye.convert(k.type);let bt;k.isData3DTexture?(v.setTexture3D(k,0),bt=T.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(v.setTexture2DArray(k,0),bt=T.TEXTURE_2D_ARRAY):(v.setTexture2D(k,0),bt=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,k.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,k.unpackAlignment);const pt=T.getParameter(T.UNPACK_ROW_LENGTH),sn=T.getParameter(T.UNPACK_IMAGE_HEIGHT),bn=T.getParameter(T.UNPACK_SKIP_PIXELS),on=T.getParameter(T.UNPACK_SKIP_ROWS),es=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,at.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,at.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,nt),T.pixelStorei(T.UNPACK_SKIP_ROWS,ot),T.pixelStorei(T.UNPACK_SKIP_IMAGES,$e);const Ct=S.isDataArrayTexture||S.isData3DTexture,pn=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){const mn=Ie.get(S),$t=Ie.get(k),en=Ie.get(mn.__renderTarget),io=Ie.get($t.__renderTarget);me.bindFramebuffer(T.READ_FRAMEBUFFER,en.__webglFramebuffer),me.bindFramebuffer(T.DRAW_FRAMEBUFFER,io.__webglFramebuffer);for(let si=0;si<Xe;si++)Ct&&(T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ie.get(S).__webglTexture,V,$e+si),T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ie.get(k).__webglTexture,ce,lt+si)),T.blitFramebuffer(nt,ot,xe,He,ct,vt,xe,He,T.DEPTH_BUFFER_BIT,T.NEAREST);me.bindFramebuffer(T.READ_FRAMEBUFFER,null),me.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else if(V!==0||S.isRenderTargetTexture||Ie.has(S)){const mn=Ie.get(S),$t=Ie.get(k);me.bindFramebuffer(T.READ_FRAMEBUFFER,et),me.bindFramebuffer(T.DRAW_FRAMEBUFFER,Ze);for(let en=0;en<Xe;en++)Ct?T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,mn.__webglTexture,V,$e+en):T.framebufferTexture2D(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,mn.__webglTexture,V),pn?T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,$t.__webglTexture,ce,lt+en):T.framebufferTexture2D(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_2D,$t.__webglTexture,ce),V!==0?T.blitFramebuffer(nt,ot,xe,He,ct,vt,xe,He,T.COLOR_BUFFER_BIT,T.NEAREST):pn?T.copyTexSubImage3D(bt,ce,ct,vt,lt+en,nt,ot,xe,He):T.copyTexSubImage2D(bt,ce,ct,vt,nt,ot,xe,He);me.bindFramebuffer(T.READ_FRAMEBUFFER,null),me.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else pn?S.isDataTexture||S.isData3DTexture?T.texSubImage3D(bt,ce,ct,vt,lt,xe,He,Xe,ft,je,at.data):k.isCompressedArrayTexture?T.compressedTexSubImage3D(bt,ce,ct,vt,lt,xe,He,Xe,ft,at.data):T.texSubImage3D(bt,ce,ct,vt,lt,xe,He,Xe,ft,je,at):S.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,ce,ct,vt,xe,He,ft,je,at.data):S.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,ce,ct,vt,at.width,at.height,ft,at.data):T.texSubImage2D(T.TEXTURE_2D,ce,ct,vt,xe,He,ft,je,at);T.pixelStorei(T.UNPACK_ROW_LENGTH,pt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,sn),T.pixelStorei(T.UNPACK_SKIP_PIXELS,bn),T.pixelStorei(T.UNPACK_SKIP_ROWS,on),T.pixelStorei(T.UNPACK_SKIP_IMAGES,es),ce===0&&k.generateMipmaps&&T.generateMipmap(bt),me.unbindTexture()},this.copyTextureToTexture3D=function(S,k,Y=null,$=null,V=0){return S.isTexture!==!0&&(ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,$=arguments[1]||null,S=arguments[2],k=arguments[3],V=arguments[4]||0),ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,Y,$,V)},this.initRenderTarget=function(S){Ie.get(S).__webglFramebuffer===void 0&&v.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?v.setTextureCube(S,0):S.isData3DTexture?v.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?v.setTexture2DArray(S,0):v.setTexture2D(S,0),me.unbindTexture()},this.resetState=function(){R=0,C=0,I=null,me.reset(),Ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}}const r0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class no{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const a0=new Sc(-1,1,1,-1,0,1);class c0 extends Ft{constructor(){super(),this.setAttribute("position",new _t([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _t([0,2,0,0,2,0],2))}}const l0=new c0;class u0{constructor(e){this._mesh=new b(l0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,a0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Cc extends no{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=_c.clone(e.uniforms),this.material=new Zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new u0(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class za extends no{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class d0 extends no{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class f0{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new mt);this._width=n.width,this._height=n.height,t=new ni(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$i}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Cc(r0),this.copyPass.material.blending=Hn,this.clock=new wc}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){const a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}za!==void 0&&(r instanceof za?n=!0:r instanceof d0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class h0 extends no{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new it}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),e.autoClear=s}}const Gi=8;function p0(){const i=[],e=[],t=[];for(let n=0;n<Gi;n++)i.push(new L(0,-1e3,0)),e.push(new it(0)),t.push(1);return{uAmbientSky:{value:new it(10268866)},uAmbientGround:{value:new it(6051918)},uDirLightDir:{value:new L(.55,.78,-.32).normalize()},uDirLightColor:{value:new it(14470320)},uFogColor:{value:new it(10006204)},uFogDensity:{value:.0012},uAffineStrength:{value:0},uNightMix:{value:0},uPointPos:{value:i},uPointColor:{value:e},uPointRadius:{value:t},uTime:{value:0}}}function Er(i,e=1,t=1,n=!0){return i.magFilter=En,i.minFilter=ti,i.generateMipmaps=!0,i.anisotropy=4,i.wrapS=hs,i.wrapT=hs,i.repeat.set(e,t),n&&(i.colorSpace=dn),i.needsUpdate=!0,i}const m0=`
#define MAX_POINT_LIGHTS ${Gi}

uniform vec3 uAmbientSky;
uniform vec3 uAmbientGround;
uniform vec3 uDirLightDir;
uniform vec3 uDirLightColor;
uniform vec3 uPointPos[MAX_POINT_LIGHTS];
uniform vec3 uPointColor[MAX_POINT_LIGHTS];
uniform float uPointRadius[MAX_POINT_LIGHTS];
uniform vec2 uUvRepeat;
uniform vec2 uUvOffset;
uniform float uGrimeBaseY;
uniform float uGrimeHeight;
uniform float uGrimeStrength;
uniform float uWetness;
uniform vec3 uEmissive;
uniform vec3 uNightEmissive;
uniform float uNightMix;
uniform float uUnlit;

varying vec2 vUvPersp;
varying vec2 vUvAffine;
varying float vAffineW;
varying vec3 vLightColor;
varying float vFogDepth;

void main() {
  vec4 worldPos = modelMatrix * vec4(position, 1.0);
  vec3 worldNormal = normalize(mat3(modelMatrix) * normal);
  vec4 mvPos = viewMatrix * worldPos;
  vec4 clipPos = projectionMatrix * mvPos;
  gl_Position = clipPos;

  vec2 tiledUv = uv * uUvRepeat + uUvOffset;
  vUvPersp = tiledUv;

  float safeW = max(clipPos.w, 0.25);
  vUvAffine = tiledUv * safeW;
  vAffineW = safeW;
  vFogDepth = -mvPos.z;

  vec3 activeEmissive = mix(uEmissive, uNightEmissive, uNightMix);

  if (uUnlit > 0.5) {
    vLightColor = vec3(1.0) + activeEmissive;
    return;
  }

  // Baked base-of-wall grime / waterline weathering gradient
  float h = clamp((worldPos.y - uGrimeBaseY) / max(uGrimeHeight, 0.001), 0.0, 1.0);
  float grimeGrad = mix(1.0 - uGrimeStrength, 1.0, smoothstep(0.0, 1.0, h));

  // Per-vertex Gouraud hemisphere + directional sunlight / starlight
  float hemiT = worldNormal.y * 0.5 + 0.5;
  vec3 accum = mix(uAmbientGround, uAmbientSky, hemiT);

  float ndl = max(dot(worldNormal, normalize(uDirLightDir)) * 0.72 + 0.28, 0.0);
  accum += uDirLightColor * ndl;

  vec3 viewDir = normalize(cameraPosition - worldPos.xyz);

  // Localized dynamic PS2 point lights (lantern, deck bulbs, bridge lamps, funnel glow)
  for (int i = 0; i < MAX_POINT_LIGHTS; i++) {
    vec3 toLight = uPointPos[i] - worldPos.xyz;
    float dist = length(toLight);
    float radius = uPointRadius[i];
    if (dist < radius) {
      vec3 lDir = toLight / max(dist, 0.001);
      float atten = 1.0 - (dist / radius);
      atten = atten * atten;
      float diff = max(dot(worldNormal, lDir), 0.0) * 0.88 + 0.12;
      accum += uPointColor[i] * diff * atten;

      if (uWetness > 0.01) {
        vec3 halfVec = normalize(lDir + viewDir);
        float spec = pow(max(dot(worldNormal, halfVec), 0.0), 10.0);
        accum += uPointColor[i] * spec * atten * uWetness * 0.65;
      }
    }
  }

  #ifdef USE_COLOR
    accum *= color.rgb;
  #endif

  vLightColor = accum * grimeGrad + activeEmissive;
}
`,g0=`
uniform sampler2D uMap;
uniform float uHasMap;
uniform sampler2D uNightGlowMap;
uniform float uHasNightGlow;
uniform vec3 uNightGlowColor;
uniform float uNightMix;
uniform vec3 uColor;
uniform float uOpacity;
uniform float uAlphaTest;
uniform float uAffineStrength;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uFogEnabled;

varying vec2 vUvPersp;
varying vec2 vUvAffine;
varying float vAffineW;
varying vec3 vLightColor;
varying float vFogDepth;

void main() {
  vec2 affineUv = vUvAffine / max(vAffineW, 0.0001);
  vec2 finalUv = mix(vUvPersp, affineUv, uAffineStrength);

  vec4 texel = vec4(1.0);
  if (uHasMap > 0.5) {
    texel = texture2D(uMap, finalUv);
  }

  float alpha = texel.a * uOpacity;
  if (uAlphaTest > 0.0 && alpha < uAlphaTest) {
    discard;
  }

  vec3 lit = texel.rgb * uColor * vLightColor;

  // Optional warm amber porthole/window illumination mask that glows smoothly in Act 2 Midnight!
  if (uHasNightGlow > 0.5 && uNightMix > 0.01) {
    float mask = texture2D(uNightGlowMap, finalUv).r;
    lit += uNightGlowColor * mask * uNightMix;
  }

  if (uFogEnabled > 0.5) {
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth);
    fogFactor = clamp(fogFactor, 0.0, 0.94);
    lit = mix(lit, uFogColor, fogFactor);
  }

  gl_FragColor = vec4(lit, alpha);
}
`;function Ne(i,e={}){const{map:t=null,nightGlowMap:n=null,nightGlowColor:s=16756282,color:o=16777215,repeatX:r=1,repeatY:a=1,offsetX:c=0,offsetY:l=0,grimeBaseY:u=0,grimeHeight:d=1.6,grimeStrength:f=.24,wetness:m=0,emissive:_=0,nightEmissive:x=null,unlit:p=!1,opacity:h=1,transparent:y=!1,alphaTest:E=0,side:w=Pn,depthWrite:D=!0,fog:R=!0,affineScale:C=1,vertexColors:I=!1,polygonOffset:A=!1,polygonOffsetFactor:M=0,polygonOffsetUnits:U=0,blending:G=_i}=e;return t&&Er(t,1,1,!0),n&&Er(n,1,1,!1),new Zt({uniforms:{uAmbientSky:i.uAmbientSky,uAmbientGround:i.uAmbientGround,uDirLightDir:i.uDirLightDir,uDirLightColor:i.uDirLightColor,uPointPos:i.uPointPos,uPointColor:i.uPointColor,uPointRadius:i.uPointRadius,uFogColor:i.uFogColor,uFogDensity:i.uFogDensity,uNightMix:i.uNightMix,uAffineStrength:{value:i.uAffineStrength.value*C},uMap:{value:t},uHasMap:{value:t?1:0},uNightGlowMap:{value:n},uHasNightGlow:{value:n?1:0},uNightGlowColor:{value:new it(s)},uColor:{value:new it(o)},uUvRepeat:{value:new mt(r,a)},uUvOffset:{value:new mt(c,l)},uGrimeBaseY:{value:u},uGrimeHeight:{value:d},uGrimeStrength:{value:f},uWetness:{value:m},uEmissive:{value:new it(_)},uNightEmissive:{value:new it(x!==null?x:_)},uUnlit:{value:p?1:0},uOpacity:{value:h},uAlphaTest:{value:E},uFogEnabled:{value:R?1:0}},vertexShader:m0,fragmentShader:g0,transparent:y,side:w,depthWrite:D,vertexColors:I,polygonOffset:A,polygonOffsetFactor:M,polygonOffsetUnits:U,blending:G})}const _0={uniforms:{tDiffuse:{value:null},uResolution:{value:new mt(640,480)},uColorLevels:{value:31},uDitherStrength:{value:.62},uContrast:{value:1.02},uBrightness:{value:0},uVignette:{value:.14}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uColorLevels;
    uniform float uDitherStrength;
    uniform float uContrast;
    uniform float uBrightness;
    uniform float uVignette;

    varying vec2 vUv;

    float bayer4x4(vec2 pixelPos) {
      int x = int(mod(floor(pixelPos.x), 4.0));
      int y = int(mod(floor(pixelPos.y), 4.0));
      int idx = y * 4 + x;
      float v = 0.0;
      if (idx == 0)  v = 0.0;
      else if (idx == 1)  v = 8.0;
      else if (idx == 2)  v = 2.0;
      else if (idx == 3)  v = 10.0;
      else if (idx == 4)  v = 12.0;
      else if (idx == 5)  v = 4.0;
      else if (idx == 6)  v = 14.0;
      else if (idx == 7)  v = 6.0;
      else if (idx == 8)  v = 3.0;
      else if (idx == 9)  v = 11.0;
      else if (idx == 10) v = 1.0;
      else if (idx == 11) v = 9.0;
      else if (idx == 12) v = 15.0;
      else if (idx == 13) v = 7.0;
      else if (idx == 14) v = 13.0;
      else v = 5.0;
      return (v / 16.0) - 0.5;
    }

    void main() {
      vec2 pixCoord = floor(vUv * uResolution);
      vec2 snappedUv = (pixCoord + 0.5) / uResolution;
      vec3 col = texture2D(tDiffuse, snappedUv).rgb;

      // Linear -> display sRGB before Bayer dithering & RGB555 quantization
      col = pow(max(col, vec3(0.0)), vec3(1.0 / 2.2));
      col = (col - 0.5) * uContrast + 0.5 + uBrightness;

      vec2 centered = vUv - 0.5;
      float vig = 1.0 - dot(centered, centered) * uVignette;
      col *= clamp(vig, 0.78, 1.0);
      col = clamp(col, 0.0, 1.0);

      float dither = bayer4x4(pixCoord) * (uDitherStrength / uColorLevels);
      vec3 dithered = clamp(col + vec3(dither), 0.0, 1.0);
      vec3 quantized = floor(dithered * uColorLevels + 0.5) / uColorLevels;

      gl_FragColor = vec4(quantized, 1.0);
    }
  `};function v0(i,e,t){const n=new Mt(2600,2600,44,44);n.rotateX(-Math.PI/2);const s=new Zt({uniforms:{uMap:{value:e},uTime:t.uTime,uNightMix:t.uNightMix,uFogColor:t.uFogColor,uFogDensity:t.uFogDensity,uDirLightDir:t.uDirLightDir,uDayTint:{value:new it(2643565)},uNightTint:{value:new it(397340)}},vertexShader:`
      uniform float uTime;
      uniform float uNightMix;
      uniform vec3 uDirLightDir;

      varying vec2 vUv;
      varying float vFogDepth;
      varying float vCrest;
      varying float vSpec;
      varying vec3 vWorldPos;

      void main() {
        vec3 pos = position;
        // Historically flat-calm sea on April 14 night vs rolling swells on April 10 noon!
        float amp = mix(1.0, 0.22, uNightMix);
        float t = uTime;

        float w1 = sin(pos.x * 0.048 + pos.z * 0.032 + t * 1.45) * 0.55;
        float w2 = cos(pos.x * 0.092 - pos.z * 0.075 + t * 2.05) * 0.30;
        float w3 = sin(pos.z * 0.14 - t * 2.8) * 0.16;
        float waveY = (w1 + w2 + w3) * amp;

        // Dampen vertical displacement slightly right along hull waterline so waves don't poke inside lower decks
        float hullMask = smoothstep(14.0, 24.0, abs(pos.x)) + smoothstep(134.0, 148.0, abs(pos.z));
        pos.y += waveY * clamp(hullMask, 0.25, 1.0);

        vec4 worldPos = modelMatrix * vec4(pos, 1.0);
        vWorldPos = worldPos.xyz;
        vec4 mvPos = viewMatrix * worldPos;
        gl_Position = projectionMatrix * mvPos;
        vFogDepth = -mvPos.z;

        // Approximate analytic wave normal for crisp PS2 per-vertex sunlit/starlit sparkle
        float dx = (cos(pos.x * 0.048 + pos.z * 0.032 + t * 1.45) * 0.048 * 0.55 -
                    sin(pos.x * 0.092 - pos.z * 0.075 + t * 2.05) * 0.092 * 0.30) * amp;
        float dz = (cos(pos.x * 0.048 + pos.z * 0.032 + t * 1.45) * 0.032 * 0.55 +
                    sin(pos.x * 0.092 - pos.z * 0.075 + t * 2.05) * 0.075 * 0.30 +
                    cos(pos.z * 0.14 - t * 2.8) * 0.14 * 0.16) * amp;
        vec3 n = normalize(vec3(-dx, 1.0, -dz));

        vec3 viewDir = normalize(cameraPosition - worldPos.xyz);
        vec3 halfVec = normalize(normalize(uDirLightDir) + viewDir);
        vSpec = pow(max(dot(n, halfVec), 0.0), mix(36.0, 48.0, uNightMix));
        vCrest = clamp((waveY + 0.35) * 0.75, 0.0, 1.0);

        // Scroll tiled ocean UVs aft (+Z) as Titanic steams forward (-Z) at 21 knots!
        vUv = worldPos.xz * 0.055 + vec2(0.0, -t * 0.24);
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uTime;
      uniform float uNightMix;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uDayTint;
      uniform vec3 uNightTint;

      varying vec2 vUv;
      varying float vFogDepth;
      varying float vCrest;
      varying float vSpec;
      varying vec3 vWorldPos;

      void main() {
        // Carve out the exact dry interior hull footprint below waterline so ocean water never clips into F/G/Orlop decks!
        float z = vWorldPos.z;
        if (z > -128.0 && z < 123.0) {
          float innerBeam = 13.4;
          if (z < -46.0) {
            float tf = clamp((z + 128.0) / 82.0, 0.0, 1.0);
            innerBeam = 11.8 * pow(tf, 0.82);
          } else if (z > 48.0) {
            float ta = clamp((123.0 - z) / 75.0, 0.0, 1.0);
            innerBeam = 11.6 * pow(ta, 0.92);
          }
          if (abs(vWorldPos.x) < innerBeam) discard;
        }

        vec3 tex1 = texture2D(uMap, vUv).rgb;
        vec3 tex2 = texture2D(uMap, vUv * 0.55 + vec2(0.18, -uTime * 0.11)).rgb;
        vec3 waterTex = mix(tex1, tex2, 0.42);

        vec3 tint = mix(uDayTint, uNightTint, uNightMix);
        vec3 col = waterTex * tint * mix(1.45, 0.85, uNightMix);

        // Subtle sunlit Atlantic sparkle at Noon vs faint icy glint at Midnight
        vec3 specCol = mix(vec3(0.42, 0.54, 0.62), vec3(0.08, 0.14, 0.24), uNightMix);
        col += specCol * vSpec * mix(0.26, 0.30, uNightMix);

        // Rich shimmering golden light pools cast onto calm midnight Atlantic water by Titanic's portholes & windows!
        if (uNightMix > 0.05) {
          float nearHullX = 1.0 - smoothstep(12.8, 42.0, abs(vWorldPos.x));
          float nearHullZ = 1.0 - smoothstep(78.0, 128.0, abs(vWorldPos.z));
          float bands = 0.58 + 0.42 * sin(vWorldPos.z * 1.15) * sin(vWorldPos.x * 0.42 + uTime * 1.8);
          float sparkle = 0.65 + 0.35 * waterTex.r;
          float warmRefl = nearHullX * nearHullZ * max(bands, 0.34) * sparkle;
          col += vec3(0.44, 0.25, 0.075) * warmRefl * uNightMix;
        }

        // Crisp white seafoam crest highlights on larger noon waves
        col += vec3(0.24, 0.30, 0.32) * smoothstep(0.74, 0.98, vCrest * waterTex.b) * (1.0 - uNightMix * 0.85);

        float fogFactor = clamp(1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth), 0.0, 0.96);
        col = mix(col, uFogColor, fogFactor);

        // Clear translucent emerald-teal window over stern propellers & rudder so bronze blades gleam underwater!
        float sternPocket = (1.0 - smoothstep(7.5, 15.0, abs(vWorldPos.x))) *
                            (1.0 - smoothstep(9.0, 18.0, abs(vWorldPos.z - 125.0)));
        float alpha = mix(1.0, 0.52, sternPocket);

        gl_FragColor = vec4(col, alpha);
      }
    `,side:tt,transparent:!0,depthWrite:!0}),o=new b(n,s);o.position.y=0,o.renderOrder=2,o.frustumCulled=!1,i.add(o);const r=new Mt(180,180);r.rotateX(-Math.PI/2);const a=new Zt({uniforms:{uNightMix:t.uNightMix},vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uNightMix;
      void main() {
        vec3 col = mix(vec3(0.012, 0.055, 0.095), vec3(0.004, 0.010, 0.022), uNightMix);
        gl_FragColor = vec4(col, 1.0);
      }
    `,side:tt}),c=new b(r,a);return c.position.set(0,-10.5,125),c.renderOrder=-2,c.frustumCulled=!1,i.add(c),o}const x0={hullBlackPortholes:["hull_black_portholes.png",!0],hullPortholesGlow:["hull_portholes_glow.png",!1],hullBlackPlain:["hull_black_plain.png",!0],hullRed:["hull_red_antifouling.png",!0],superWhite:["superstructure_white.png",!0],deckWindowsWhite:["deck_windows_white.png",!0],deckWindowsGlow:["deck_windows_glow.png",!1],promenadeEnclosed:["promenade_enclosed.png",!0],promenadeGlow:["promenade_glow.png",!1],adeckCeilingSteel:["adeck_ceiling_steel.png",!0],deckTeak:["deck_teak.png",!0],funnelBuffBlack:["funnel_buff_black.png",!0],lifeboatClinker:["lifeboat_clinker.png",!0],lifeboatCanvas:["lifeboat_canvas.png",!0],davitGearMetal:["davit_gear_metal.png",!0],cabinInteriorRoom:["cabin_interior_room.png",!0],cabinLaceCurtain:["cabin_lace_curtain.png",!0],telegraphDial:["telegraph_dial.png",!0],clockInclinometer:["clock_inclinometer.png",!0],lifeboatOarsWood:["lifeboat_oars_wood.png",!0],intOakCarved:["int_oak_carved.png",!0],intMarbleLinoleum:["int_marble_linoleum.png",!0],intCeilingPlaster:["int_ceiling_plaster.png",!0],intReceptionWhite:["int_reception_white.png",!0],intCafeTrellis:["int_cafe_trellis.png",!0],intScotlandRoad:["int_scotland_road.png",!0],intTurkishTile:["int_turkish_tile.png",!0],intMailHold:["int_mail_hold.png",!0],intBoilerSteel:["int_boiler_steel.png",!0],intFurnaceGlow:["int_furnace_glow.png",!0],intCarpetCrimson:["int_carpet_crimson.png",!0],brassMetal:["brass_metal.png",!0],mastWood:["mast_wood.png",!0],ropeHemp:["rope_hemp.png",!0],chainIron:["chain_iron.png",!0],lifebuoyTitanic:["lifebuoy_titanic.png",!0],steamerTrunk:["steamer_trunk.png",!0],fireHoseBox:["fire_hose_box.png",!0],grandDomeGlass:["grand_dome_glass.png",!0],grandDomeGlow:["grand_dome_glow.png",!1],wheelhouseWood:["wheelhouse_wood.png",!0],wheelhouseGlow:["wheelhouse_glow.png",!1],decalBow:["decal_titanic_bow.png",!0],decalStern:["decal_titanic_stern.png",!0],flagWhiteStar:["flag_white_star.png",!0],flagRedEnsign:["flag_red_ensign.png",!0],fxCoalSmoke:["fx_coal_smoke.png",!0],fxWakeFoam:["fx_wake_foam.png",!0],bowSprayFx:["bow_spray_fx.png",!0],oceanAtlantic:["ocean_atlantic.png",!0],skyNoon:["sky_noon.png",!0],skyMidnight:["sky_midnight.png",!0],icebergIce:["iceberg_ice.png",!0],officerCoat:["officer_coat.png",!0]};async function M0(){const i=new Mu,e={};return await Promise.all(Object.entries(x0).map(([t,[n,s]])=>new Promise((o,r)=>{i.load(`./textures/${n}`,a=>{Er(a,1,1,s),e[t]=a,o()},void 0,a=>r(new Error(`Failed loading ${n}: ${a}`)))}))),e}const Tr=134.5,Io=14.1,y0={ORLOP_TANKTOP:{y:-4.2}};function ht(i,e=8){const t=-134.5+Math.max(0,(14.5-e)*.24),n=e<4.5?124.5+Math.max(0,e+4.5)*.55:134.5-Math.max(0,(15-e)*.45);if(i<=t)return .02;if(i>=n)return .14;if(i>=-46&&i<=48){const r=e<0?.9+.1*((e+4.5)/4.5):1;return Io*r}if(i<-46){const r=Math.max(0,Math.min(1,(i-t)/(-46-t))),a=e>6?1+(e-6)*.011*(1-r):.85+.15*((e+4.5)/10.5);return Math.max(.02,Io*Math.pow(r,.78)*a)}const s=Math.max(0,Math.min(1,(n-i)/(n-48))),o=e<4?Math.pow(s,.88)*.86:Math.pow(s,.56);return Math.max(.2,Io*o)}function On(i){if(i<-50){const e=Math.min(1,(-50-i)/84.5);return 2.55*e*e}if(i>55){const e=Math.min(1,(i-55)/79.5);return 1.65*e*e}return 0}function tn(i){const e=On(i);return i<=-96.5?12.6+e+2.4:i<-95?12.6+e+2.4*((-95-i)/1.5):i>=98?12.6+e+2.1:i>96.5?12.6+e+2.1*((i-96.5)/1.5):12.6+e}function Gn(i,e,t,n,s,o,r,a,c,l){const u=s-t,d=o-n,f=Math.hypot(u,d),m=Math.max(4,Math.round(Math.abs(d)/.24)),_=r*.5,x=Math.abs(u)/m;for(let y=0;y<=m;y++){const E=y/m,w=n+d*E,D=t+u*E,R=new b(new re(r,.09,Math.max(.28,x*1.18)),a.teakTrimMat);R.position.set(e,w-.03,D),i.add(R);const C=new b(new re(r+.02,.035,.055),a.brassMat);C.position.set(e,w+.015,D+(u>0?-x*.45:x*.45)),i.add(C)}const p=(y,E,w,D)=>{const R=new L().subVectors(E,y),C=R.length();if(C<.05)return;const I=new b(new Le(w,w,C,5),D);I.position.addVectors(y,E).multiplyScalar(.5),I.quaternion.setFromUnitVectors(new L(0,1,0),R.normalize()),i.add(I)};for(const y of[-_-.05,_+.05]){p(new L(e+y,n-.08,t),new L(e+y,o-.08,s),.075,a.whiteMat),p(new L(e+y,n+.96,t),new L(e+y,o+.96,s),.042,a.teakTrimMat),p(new L(e+y,n+.48,t),new L(e+y,o+.48,s),.026,a.whiteMat);const E=Math.max(2,Math.round(f/1.4));for(let w=0;w<=E;w++){const D=w/E,R=new b(new re(.055,1.02,.055),a.whiteMat);R.position.set(e+y,n+d*D+.48,t+u*D),i.add(R)}}const h=a.aoMat;if(h){const y=new b(new Mt(r+.55,Math.abs(u)+.65),h);y.rotation.x=-Math.PI/2,y.position.set(e,Math.min(n,o)+.025,(t+s)*.5),i.add(y)}return{minX:e-_-.15,maxX:e+_+.15,minZ:Math.min(t,s),maxZ:Math.max(t,s),zStart:t,yStart:n,zEnd:s,yEnd:o,isRamp:!0,deck:c,fromZone:c,toZone:l}}function Uo(i,e,t,n,s,o=.08,r=.34,a=.24){const c=[],l=[],u=[];for(const m of[-1,1]){const _=c.length/3;for(let p=0;p<=t;p++){const h=i+(e-i)*p/t,y=Math.max(s+.05,ht(h,n)-o),E=m<0?-y:s,w=m<0?-s:y;for(let D=0;D<=4;D++){const R=E+(w-E)*D/4;c.push(R,n,h),l.push(R*r,h*a)}}const x=5;for(let p=0;p<t;p++)for(let h=0;h<4;h++){const y=_+p*x+h,E=_+(p+1)*x+h,w=_+(p+1)*x+(h+1),D=_+p*x+(h+1);u.push(y,E,D,E,w,D)}}const f=new Ft;return f.setAttribute("position",new _t(c,3)),f.setAttribute("uv",new _t(l,2)),f.setIndex(u),f.computeVertexNormals(),f}function Hs(i,e,t,n=.045,s=1){const o=[],r=[],a=[],c=i.length,l=4;for(let d=0;d<2;d++){const f=d===0?1:-1,m=o.length/3;for(let x=0;x<c;x++){const p=i[x],h=e(p),y=t(p),E=(p+Tr)*n;for(let w=0;w<=l;w++){const D=w/l,R=h+(y-h)*D,C=f*ht(p,R);o.push(C,R,p),r.push(E,D*s)}}const _=l+1;for(let x=0;x<c-1;x++)for(let p=0;p<l;p++){const h=m+x*_+p,y=m+(x+1)*_+p,E=m+(x+1)*_+(p+1),w=m+x*_+(p+1);f>0?a.push(h,w,y,y,w,E):a.push(h,y,w,y,E,w)}}const u=new Ft;return u.setAttribute("position",new _t(o,3)),u.setAttribute("uv",new _t(r,2)),u.setIndex(a),u.computeVertexNormals(),u}function Sn(i,e,t,n,s=0,o=.34,r=.24){const a=[],c=[],l=[];for(let m=0;m<=t;m++){const _=i+(e-i)*m/t,x=n(_),p=Math.max(.1,ht(_,x)-s);for(let h=0;h<=12;h++){const y=h/12,E=-p+p*2*y;a.push(E,x,_),c.push(E*o,_*r)}}const d=13;for(let m=0;m<t;m++)for(let _=0;_<12;_++){const x=m*d+_,p=(m+1)*d+_,h=(m+1)*d+(_+1),y=m*d+(_+1);l.push(x,p,y,p,h,y)}const f=new Ft;return f.setAttribute("position",new _t(a,3)),f.setAttribute("uv",new _t(c,2)),f.setIndex(l),f.computeVertexNormals(),f}function Qn(i,e,t,n,s,o,r=0){const a=new st;a.position.set(n,s,o),a.rotation.y=r;const c=Ne(e,{map:t.superWhite,grimeBaseY:s,grimeHeight:.9,grimeStrength:.22}),l=Ne(e,{map:t.chainIron,color:7501952}),u=Ne(e,{map:t.brassMetal}),d=new b(new Le(.68,.78,.35,8),l);d.position.y=.18,a.add(d);const f=new b(new Le(.46,.58,2.1,8),c);f.position.y=1.25,a.add(f);const m=new b(new re(1.15,1.35,1.5),c);m.position.set(0,2.85,-.2),a.add(m);const _=new b(new Le(.28,.28,.9,8),l);_.rotation.z=Math.PI/2,_.position.set(0,2.65,.65),a.add(_);const x=new b(new re(.3,.34,9.4),c);x.position.set(0,5.5,3.6),x.rotation.x=-.58,a.add(x);const p=new b(new Le(.18,.18,.22,8),u);p.rotation.z=Math.PI/2,p.position.set(0,7.9,7.25),a.add(p);const h=new b(new Le(.032,.032,5.2,4),l);h.position.set(0,5.3,7.25),a.add(h);const y=new b(new re(.26,.38,.18),l);y.position.set(0,2.75,7.25),a.add(y),i.add(a)}function as(i,e,t,n,s,o,r,a){const c=new st;c.position.set(e,t,n),c.rotation.y=s;const l=new b(new re(2.1,.22,1.35),o);l.position.y=.11,c.add(l);for(const f of[-.82,.82]){const m=new b(new re(.22,.95,1.05),o);m.position.set(f,.62,0),c.add(m);const _=new b(new Le(.22,.26,.42,8),o);_.rotation.z=Math.PI/2,_.position.set(f*1.35,.68,0),c.add(_)}const u=new b(new Le(.32,.32,1.4,10),r);u.rotation.z=Math.PI/2,u.position.y=.68,c.add(u);const d=new b(new Le(.42,.42,.12,10),a);d.rotation.z=Math.PI/2,d.position.set(.55,.68,0),c.add(d),i.add(c)}function Fo(i,e,t,n,s,o){const r=new st;r.position.set(e,t,n),r.scale.setScalar(s);for(let a=0;a<3;a++){const c=new b(new Xt(.34-a*.04,.085,6,12),o);c.rotation.x=Math.PI/2,c.position.y=.08+a*.12,r.add(c)}i.add(r)}function cs(i,e,t,n,s,o){const r=new st;r.position.set(e,t,n),r.rotation.y=s;const a=new b(new re(.65,.12,1.65),o);a.position.y=.06,r.add(a);for(const c of[-.46,.46]){const l=new b(new Le(.18,.21,.65,8),o);l.position.set(0,.42,c),r.add(l);const u=new b(new Le(.24,.2,.12,8),o);u.position.set(0,.74,c),r.add(u)}i.add(r)}function Ga(i,e,t){const n=new st,s=new b(new zn(e*.22,e*.55,8),t);s.rotation.x=Math.PI/2,n.add(s);for(let o=0;o<i;o++){const r=o*Math.PI*2/i,a=new st;a.rotation.z=r;const c=new b(new re(e*.34,e*.88,.14),t);c.position.y=e*.52,c.rotation.y=.48,a.add(c),n.add(a)}return n}function S0(i,e,t){const n=new st;i.add(n);const s=[],o=[];for(let K=0;K<=48;K++){const Se=K/48,P=Se<.5?.5*Math.pow(Se*2,.85):1-.5*Math.pow((1-Se)*2,.85);o.push(-Tr+P*Tr*2)}const r=Ne(t,{map:e.hullRed,grimeBaseY:-4.5,grimeHeight:2,grimeStrength:.25,wetness:.45,side:tt});n.add(new b(Hs(o,()=>-4.5,K=>1.75+On(K)*.22,.055,1),r));for(const K of[-1,1]){const Se=new b(new re(.85,.24,92),r);Se.position.set(K*13.75,-2.4,2),Se.rotation.z=K*-.35,n.add(Se)}const a=Ne(t,{map:e.hullBlackPortholes,nightGlowMap:e.hullPortholesGlow,nightGlowColor:16758856,grimeBaseY:1.6,grimeHeight:1.8,grimeStrength:.22,wetness:.35,side:tt});n.add(new b(Hs(o,K=>1.72+On(K)*.22,tn,.062,1),a));const c=Ne(t,{color:2237995,grimeStrength:.2,affineScale:0});n.add(new b(Sn(-118,118,14,()=>y0.ORLOP_TANKTOP.y-.15,.4,.1,.1),c));const l=Ne(t,{map:e.superWhite,grimeBaseY:14.2,grimeHeight:1.2,grimeStrength:.16,side:tt}),u=Ne(t,{map:e.hullBlackPlain}),d=new b(new re(.18,21.8,.48),u);d.position.set(0,8.3,-133.9),d.rotation.x=-.14,n.add(d);const f=o.filter(K=>K<=-95.5);f.push(-95.5),n.add(new b(Hs(f,K=>tn(K)-.1,K=>tn(K)+1.05,.08,.35),l));const m=[96.5,...o.filter(K=>K>=96.8)];n.add(new b(Hs(m,K=>tn(K)-.1,K=>tn(K)+1,.08,.35),l));const _=new b(new Le(3.2,1.4,10.5,10),u);_.scale.set(1,1,.55),_.position.set(0,10.8,132.2),n.add(_);const x=Ne(t,{map:e.brassMetal,emissive:2497800,nightEmissive:657412}),p=[];for(const K of[-1,1]){const Se=new b(new Le(.65,1.45,12.5,8),r);Se.rotation.x=Math.PI/2,Se.position.set(K*4.4,-2.5,114.5),n.add(Se);const P=Ga(3,3.55,x);P.position.set(K*4.4,-2.5,121),n.add(P),p.push({mesh:P,speed:K*3.8})}const h=Ga(4,2.55,x);h.position.set(0,-2.6,125.8),n.add(h),p.push({mesh:h,speed:5.2});const y=new st;y.position.set(0,-1.8,129.6);const E=new b(new re(.48,8.2,4.4),r);y.add(E);for(const K of[-3,-1.5,0,1.5,3]){const Se=new b(new re(.78,.36,4.3),r);Se.position.y=K,y.add(Se);const P=new b(new Le(.32,.32,.65,6),u);P.position.set(0,K,-2.25),y.add(P)}n.add(y);const w=Ne(t,{map:e.deckTeak,grimeStrength:0,wetness:.22,affineScale:0,side:tt}),D=Ne(t,{map:e.mastWood,color:10251586,grimeStrength:.1,affineScale:0}),R=Ne(t,{color:1446156,transparent:!0,opacity:.34,depthWrite:!1,unlit:!0,polygonOffset:!0,polygonOffsetFactor:-1,side:tt});n.add(new b(Sn(-134,-96,20,K=>tn(K)-.08,.15,.34,.24),w)),n.add(new b(Sn(-96,-74.5,12,K=>12.6+On(K),.15,.34,.24),w)),n.add(new b(Sn(72.6,97,12,K=>12.6+On(K),.15,.34,.24),w)),n.add(new b(Sn(97,134,20,K=>tn(K)-.08,.15,.34,.24),w));const C=new b(new re(9.6,2.7,.5),l);C.position.set(0,14.3,-96),n.add(C);for(const K of[-1,1]){const Se=new b(new re(2.8,2.7,.5),l);Se.position.set(K*8.1,14.3,-96),n.add(Se);const P=new b(new re(3.2,2.5,.5),l);P.position.set(K*8.5,14.1,97),n.add(P)}const I=new b(new re(9.6,2.5,.5),l);I.position.set(0,14.1,97),n.add(I);const A={whiteMat:l,teakTrimMat:D,brassMat:x,aoMat:R};for(const K of[-1,1])s.push(Gn(n,K*5.8,-91.4,12.6+On(-91.4),-96.2,tn(-96.2)-.06,1.45,A,"FWD_WELL","FORECASTLE")),s.push(Gn(n,K*5.8,92.6,12.6+On(92.6),97.4,tn(97.4)-.06,1.45,A,"AFT_WELL","POOP"));const M=Ne(t,{map:e.decalBow,alphaTest:.45,emissive:3811850,nightEmissive:1051652,side:tt,polygonOffset:!0,polygonOffsetFactor:-2});for(const K of[-1,1]){const P=K*(ht(-118.5,14.5)+.16),H=ht(-112.5,14.5)-ht(-124.5,14.5),N=Math.atan2(H,12)*K,T=new b(new Mt(12.6,5.2),M);T.position.set(P,14.65,-118.5),T.rotation.y=K>0?Math.PI/2-N:-Math.PI/2-N,n.add(T)}const U=Ne(t,{map:e.decalStern,alphaTest:.45,emissive:3417608,side:tt,polygonOffset:!0,polygonOffsetFactor:-2}),G=new b(new Mt(6.8,3.8),U);G.position.set(0,13.8,134.15),n.add(G);const z=Ne(t,{map:e.chainIron,color:7501952,grimeStrength:.15}),se=Ne(t,{map:e.chainIron,repeatX:1,repeatY:11,grimeStrength:.1,side:tt}),X=Ne(t,{map:e.ropeHemp,repeatX:2,repeatY:2}),j=Ne(t,{map:e.lifeboatCanvas,color:12564130});for(const K of[-1,1]){const P=K*(ht(-124.5,12.2)+.25),H=new b(new Xt(.62,.16,6,10),z);H.rotation.y=Math.PI/2,H.position.set(P-K*.15,13.4,-124.5),n.add(H);const N=new b(new re(.45,3.4,.55),z);N.position.set(P,12,-124.5),n.add(N);const T=new b(new re(.68,1.45,2.3),z);T.position.set(P,10.3,-124.5),n.add(T)}const ne=K=>tn(K)-.05,W=new b(new re(.55,.55,4.4),z);W.position.set(0,ne(-122)+.38,-122),n.add(W);const _e=new b(new re(2.8,.62,1.45),z);_e.position.set(0,ne(-124)+.42,-124),n.add(_e);const Ae=new b(new Le(.2,.26,4.8,8),l);Ae.position.set(0,ne(-125.5)+2.4,-125.5),n.add(Ae);const Te=new b(new re(.24,.28,4.4),l);Te.position.set(0,ne(-125.5)+4.4,-123.6),Te.rotation.x=.25,n.add(Te);for(const[K,Se,P]of[[-1.65,-125.5,-112.5],[1.65,-125.5,-112.5],[0,-121,-113.5]]){const H=P-Se,N=(Se+P)*.5,T=ne(N)+.14,le=Math.atan2(ne(P)-ne(Se),H),ae=new b(new re(.46,.2,H),se);ae.position.set(K,T,N),ae.rotation.x=-le,n.add(ae);const ue=new b(new Le(.36,.42,.55,8),z);ue.position.set(K,ne(P)+.26,P),n.add(ue)}for(const[K,Se]of[[-2.2,-115.5],[2.2,-115.5],[0,-119],[-3.4,-111.5],[3.4,-111.5]]){const P=ne(Se),H=new b(new Le(.82,1.04,1.15,10),z);H.position.set(K,P+.58,Se),n.add(H);const N=new b(new Le(.92,.78,.24,10),x);N.position.set(K,P+1.24,Se),n.add(N)}for(const K of[-1,1])cs(n,K*2.8,ne(-127),-127,K*.25,z),cs(n,K*6,ne(-116),-116,K*.15,z),cs(n,K*8.2,ne(-103),-103,0,z),Fo(n,K*4.5,ne(-120.5),-120.5,1.35,X),Fo(n,K*6.8,ne(-106),-106,1.2,X);as(n,0,ne(-101),-101,0,z,X,x);for(const K of[-1,1])cs(n,K*7.8,ne(105),105,0,z),cs(n,K*5.2,ne(122),122,K*-.22,z),Fo(n,K*4.2,ne(119.5),119.5,1.35,X),as(n,K*4.8,12.65,86.5,Math.PI/2,z,X,x);as(n,0,ne(124),124,0,z,X,x),as(n,-4.6,12.7,-87.5,0,z,X,x),as(n,4.6,12.7,-87.5,0,z,X,x);for(const K of[-1,1]){const Se=new b(new re(6.6,1.28,.28),l);Se.position.set(K*3.1,ne(-104.5)+.64,-104.5),Se.rotation.y=K*.34,n.add(Se)}for(const[K,Se,P,H]of[[-108,ne(-108)+.55,5.2,6.4],[-83.5,13.35,6.2,7.6],[83,13.35,5.8,6.6],[92,13.35,5.6,5.8]]){const N=new b(new re(P+.45,1.15,H+.45),l);N.position.set(0,Se,K),n.add(N);const T=new b(new re(P,.38,H),j);T.position.set(0,Se+.72,K),n.add(T)}Qn(n,t,e,-8.2,12.8,-86,.4),Qn(n,t,e,8.2,12.8,-86,-.4),Qn(n,t,e,-8.8,12.8,84,2.6),Qn(n,t,e,8.8,12.8,84,-2.6),Qn(n,t,e,-8.2,12.8,93,2.2),Qn(n,t,e,8.2,12.8,93,-2.2),Qn(n,t,e,-6.2,15.1,108,2.8),Qn(n,t,e,6.2,15.1,108,-2.8);const Fe=new b(new re(16.4,.34,2.4),l);Fe.position.set(0,18.2,113.5),n.add(Fe);const We=new b(new re(16.4,.95,.14),l);We.position.set(0,18.85,114.65),n.add(We);for(const K of[-7.5,-2.5,2.5,7.5]){const Se=new b(new Le(.12,.14,3,6),l);Se.position.set(K,16.7,113.5),n.add(Se)}const te=Ne(t,{map:e.mastWood}),fe=new b(new Le(.06,.1,7.2,6),te);fe.position.set(0,21.2,-133.5),n.add(fe);const De=new b(new Le(.06,.1,8.2,6),te);De.position.set(0,19.4,133.2),De.rotation.x=.24,n.add(De);const Me=Ne(t,{map:e.flagRedEnsign,side:tt}),Re=new b(new Mt(5.2,2.8,4,2),Me);return Re.rotation.y=Math.PI/2,Re.position.set(0,21.8,136.6),n.add(Re),{hullGroup:n,redEnsign:Re,propellers:p,rudderGroup:y,hullStairRamps:s}}function Bn(i,e,t,n,s){const o=new L().subVectors(t,e),r=o.length();if(r<.03)return null;const a=new b(new Le(n,n,r,5,1),s);return a.position.addVectors(e,t).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new L(0,1,0),o.normalize()),i.add(a),a}function Pc(i,e,t){const n=i*.5,s=e*.5,o=16,r=4,a=[],c=[],l=[];for(let d=0;d<2;d++){const f=d===0?1:-1,m=a.length/3;for(let x=0;x<=o;x++){const p=x/o,h=p*2-1,y=h*n,E=Math.pow(Math.max(0,1-h*h),.72),w=.24*h*h,D=.2*Math.pow(Math.abs(h),3);for(let R=0;R<=r;R++){const C=R/r,I=Math.sin(C*Math.PI*.52),A=1-Math.cos(C*Math.PI*.5),M=f*Math.max(.025,s*E*I),U=-t*.48+D+(t*.96+w-D)*A;a.push(M,U,y),c.push(p*2.5,1-C)}}const _=r+1;for(let x=0;x<o;x++)for(let p=0;p<r;p++){const h=m+x*_+p,y=m+(x+1)*_+p,E=m+(x+1)*_+(p+1),w=m+x*_+(p+1);f>0?l.push(h,w,y,y,w,E):l.push(h,y,w,y,E,w)}}const u=new Ft;return u.setAttribute("position",new _t(a,3)),u.setAttribute("uv",new _t(c,2)),u.setIndex(l),u.computeVertexNormals(),u}function w0(i,e,t,n){const s=new st,o=i<8?.96:1.16,r=i*.5,a=e*.5,c=new b(Pc(i,e,o),n.clinkerMat);s.add(c);const l=new b(new re(.14,.2,i*.86),n.keelMat);l.position.y=-o*.52,s.add(l);for(const x of[-1,1]){const p=new b(new re(.12,o*.96,.16),n.teakMat);p.position.set(0,.08,x*(r-.06)),p.rotation.x=x*.2,s.add(p)}const u=new b(new re(.08,o*.72,.52),n.teakMat);u.position.set(0,-o*.12,r+.16),s.add(u);const d=new b(new re(.06,.06,.68),n.teakMat);d.position.set(0,o*.36,r-.18),s.add(d);const f=10;for(const x of[-1,1])for(let p=0;p<f;p++){const h=p/f*2-1,y=(p+1)/f*2-1,E=Math.pow(Math.max(0,1-h*h),.72),w=Math.pow(Math.max(0,1-y*y),.72),D=new L(x*Math.max(.04,a*E),o*.48+.24*h*h,h*r),R=new L(x*Math.max(.04,a*w),o*.48+.24*y*y,y*r);if(Bn(s,D,R,.055,n.teakMat),p>=2&&p<=7){const C=D.clone().add(new L(x*.04,-.26,0)),I=R.clone().add(new L(x*.04,-.26,0));Bn(s,C,I,.022,n.ropeMat)}}const m=new b(new re(e*.56,.07,i*.68),n.oarWoodMat);m.position.y=-o*.3,s.add(m);for(const x of[-1,1]){const p=new b(new re(e*.48,.28,i*.14),n.oarWoodMat);p.position.set(0,.08,x*(r*.74)),s.add(p)}const _=i<8?5:7;for(let x=0;x<_;x++){const h=(x+1)/(_+1)*2-1,y=e*Math.pow(Math.max(.05,1-h*h),.72)*.92,E=new b(new re(y,.06,.26),n.oarWoodMat);E.position.set(0,o*.16,h*r*.76),s.add(E)}for(const x of[-.36,-.24,.24,.36]){const p=new b(new Le(.024,.026,i*.54,5),n.oarWoodMat);p.rotation.x=Math.PI/2,p.position.set(x,o*.24,0),s.add(p);const h=new b(new re(.11,.022,.66),n.oarWoodMat);h.position.set(x,o*.24,i*.26),s.add(h)}if(t==="rolled"){const x=new b(new Le(.18,.18,i*.58,8),n.canvasMat);x.rotation.x=Math.PI/2,x.position.set(-a*.42,o*.34,0),s.add(x);for(const p of[-i*.22,0,i*.22]){const h=new b(new Xt(.19,.022,5,8),n.ropeMat);h.position.set(-a*.42,o*.34,p),s.add(h)}}else{const x=i*.76,p=new Le(e*.08,e*.47,x,6,1);p.rotateX(Math.PI/2),p.scale(1,.3,1);const h=new b(p,n.canvasMat);h.position.y=o*.58,s.add(h);for(let y=-3;y<=3;y++){const E=y*(x/7.2),w=E/r,D=Math.pow(Math.max(.1,1-w*w),.72),R=a*D*.96,C=new L(0,o*.72,E);Bn(s,C,new L(R,o*.42,E+.22),.018,n.ropeMat),Bn(s,C,new L(-R,o*.42,E+.22),.018,n.ropeMat)}}return s}function Ha(i,e,t,n){const s=new st,o=new b(Pc(i,e,.42),n.oarWoodMat);s.add(o);const r=new b(new re(e*.62,.08,i*.72),n.teakMat);r.position.y=.14,s.add(r);for(const c of[-1,1]){const l=new b(new re(.24,.22,i*.78),n.canvasMat);l.position.set(c*(e*.36),.26,0),s.add(l);for(const u of[-i*.28,0,i*.28]){const d=new b(new re(.28,.25,.05),n.ropeMat);d.position.set(c*(e*.36),.26,u),s.add(d)}}const a=new b(new re(.18,.12,i*.85),n.keelMat);return a.position.y=-.22,s.add(a),t&&(s.rotation.z=Math.PI),s}function An(i,e,t,n,s,o,r,a=!1){const c=new st,l=18.5,u=t*13.55,d=n*.43,f=u-t*.36,m=l+.56,_=[];for(const D of[-d,d]){const R=e+D,C=new b(new re(1.52,.68,.48),r.davitGearMat);C.position.set(u-t*.42,l+.34,R),c.add(C);const I=new b(new Le(.042,.042,1.38,6),r.brassMat);I.rotation.z=Math.PI/2,I.position.set(u-t*.42,l+.56,R),c.add(I);const A=new st;A.position.set(u-t*1.15,l+.62,R+(D>0?.24:-.24));const M=new b(new Xt(.26,.04,6,10),a?r.brassMat:r.ironMat);A.add(M);const U=new b(new re(.5,.04,.04),r.ironMat);A.add(U);const G=new b(new re(.04,.5,.04),r.ironMat);A.add(G);const z=new b(new Le(.025,.025,.16,5),r.teakMat);z.rotation.x=Math.PI/2,z.position.set(.24,0,.08),A.add(z),c.add(A),_.push(A)}if(!s){for(const R of[-d*.62,d*.62]){const C=new b(new re(2.45,.46,.26),r.teakMat);C.position.set(t*12.05,l+.23,e+R),c.add(C)}const D=new b(new Mt(3.1,n*.92),r.aoMat);D.rotation.x=-Math.PI/2,D.position.set(t*12.05,l+.02,e),c.add(D)}const x=new b(new Xt(.28,.075,6,10),r.ropeMat);x.rotation.x=Math.PI/2,x.position.set(u-t*1.68,l+.08,e-d-.52),c.add(x);const p=new st;p.position.set(f,m,e),c.add(p);const h=s?t*1.15:t*-1.1,y=3.05;for(const D of[-d,d]){const R=new L(0,0,D),C=new L(h*.42,1.88,D),I=new L(h,y,D);Bn(p,R,C,.11,r.whiteMat),Bn(p,C,I,.095,r.whiteMat),Bn(p,new L(t*-.22,.05,D),C,.065,r.whiteMat);const A=new b(new re(.24,.3,.2),r.teakMat);A.position.set(h,y-.18,D),p.add(A);const M=s?1.05:.68,U=new b(new re(.22,.26,.18),r.teakMat);U.position.set(h,M+.68,D),p.add(U);for(const G of[-.06,0,.06])Bn(p,new L(h+G,y-.22,D),new L(h+G,M+.68,D),.02,r.ropeMat)}Bn(p,new L(h,y,-d),new L(h,y,d),.024,r.ropeMat);const E=new st;E.position.set(h,s?1.05:.68,0);const w=w0(n,s?2.22:2.8,o,r);return E.add(w),p.add(E),i.add(c),a?{station:c,swingGroup:p,boatPivot:E,crankWheels:_,signX:t,crankWorldPos:new L(u-t*1.15,l+.9,e-d),targetProgress:0,progress:0}:null}function E0(i,e,t){const n={whiteMat:Ne(t,{map:e.superWhite,grimeBaseY:18.5,grimeHeight:1,grimeStrength:.18,side:tt}),davitGearMat:Ne(t,{map:e.davitGearMetal,grimeStrength:.14}),clinkerMat:Ne(t,{map:e.lifeboatClinker,grimeStrength:.1,side:tt}),oarWoodMat:Ne(t,{map:e.lifeboatOarsWood,grimeStrength:.08,side:tt}),teakMat:Ne(t,{map:e.mastWood,color:10250296,grimeStrength:.1}),canvasMat:Ne(t,{map:e.lifeboatCanvas,color:15459540,grimeStrength:.1,side:tt}),keelMat:Ne(t,{color:6431770}),ropeMat:Ne(t,{map:e.ropeHemp,repeatX:2,repeatY:2}),brassMat:Ne(t,{map:e.brassMetal,emissive:2103302}),ironMat:Ne(t,{map:e.chainIron,color:8159882}),aoMat:Ne(t,{color:1446156,transparent:!0,opacity:.34,depthWrite:!1,unlit:!0,polygonOffset:!0,polygonOffsetFactor:-1,side:tt})};An(i,-65,1,7.6,!0,"rolled",n,!1),An(i,-65,-1,7.6,!0,"rolled",n,!1);for(const r of[-1,1]){const a=Ha(7.6,2.24,!1,n);a.position.set(r*11.75,18.78,-64.5),i.add(a);const c=new b(new Mt(2.5,7.2),n.aoMat);c.rotation.x=-Math.PI/2,c.position.set(r*11.75,18.52,-64.5),i.add(c)}An(i,-54,1,9.1,!1,"laced",n,!1),An(i,-54,-1,9.1,!1,"rolled",n,!1),An(i,-42,1,9.1,!1,"rolled",n,!1);const s=An(i,-42,-1,9.1,!1,"rolled",n,!0);An(i,-30,1,9.1,!1,"laced",n,!1),An(i,-30,-1,9.1,!1,"laced",n,!1);for(const r of[24,36,48,60])An(i,r,1,9.1,!1,r===24?"rolled":"laced",n,!1),An(i,r,-1,9.1,!1,r===24?"rolled":"laced",n,!1);for(const r of[-1,1]){const a=Ha(8.2,2.4,!0,n);a.position.set(r*4.4,22.05,-58.5),i.add(a)}function o(r){if(!s)return;const a=s.targetProgress-s.progress;if(Math.abs(a)>.002){const c=Math.sign(a)*Math.min(Math.abs(a),r*.55);s.progress+=c;const l=s.progress*.72*-s.signX;s.swingGroup.rotation.z=l,s.boatPivot.rotation.z=-l,s.crankWheels.forEach(u=>{u.rotation.z+=c*18})}}return{boat6Davit:s,update:o}}const _n=9*Math.PI/180;function Ht(i,e,t,n=6,s=3){const o=new re(i,e,t),r=o.attributes.uv,a=o.attributes.normal;for(let c=0;c<r.count;c++){const l=Math.abs(a.getX(c)),u=Math.abs(a.getY(c)),d=r.getX(c),f=r.getY(c);l>.5?r.setXY(c,d*(t/n),f*(e/s)):u>.5?r.setXY(c,d*(i/n),f*(t/n)):r.setXY(c,d*(i/n),f*(e/s))}return r.needsUpdate=!0,o}function Ni(i,e,t,n,s,o=.08,r=.14,a=1){const c=[],l=[],u=[];for(let m=0;m<2;m++){const _=m===0?1:-1,x=c.length/3;for(let h=0;h<=t;h++){const y=i+(e-i)*h/t,E=(y-i)*r;for(let w=0;w<=2;w++){const D=w/2,R=n+(s-n)*D,C=_*Math.max(.2,ht(y,R)-o);c.push(C,R,y),l.push(E,D*a)}}const p=3;for(let h=0;h<t;h++)for(let y=0;y<2;y++){const E=x+h*p+y,w=x+(h+1)*p+y,D=x+(h+1)*p+(y+1),R=x+h*p+(y+1);_>0?u.push(E,R,w,w,R,D):u.push(E,w,R,w,D,R)}}const f=new Ft;return f.setAttribute("position",new _t(c,3)),f.setAttribute("uv",new _t(l,2)),f.setIndex(u),f.computeVertexNormals(),f}function cn(i,e,t,n,s){const o=new L().subVectors(t,e),r=o.length();if(r<.04)return null;const a=new b(new Le(n,n,r,4,1),s);return a.position.addVectors(e,t).multiplyScalar(.5),a.quaternion.setFromUnitVectors(new L(0,1,0),o.normalize()),i.add(a),a}function No(i,e,t,n,s,o,r,a,c,l){const d=s-n,f=Math.max(1,Math.round(d/3.2)),m=d/f,_=1.2,x=1.3,p=1,h=o-(p+x),y=.45,E=.16,w=new b(new Mt(.64,d),a.aoMat);w.rotation.x=-Math.PI/2,w.position.set(e+r*.34,t+.025,(n+s)*.5),i.add(w);for(let D=0;D<f;D++){const R=n+D*m,C=R+m*.5,I=Math.abs(C- -29.5)<m*.58,A=I||l==="BOAT"&&(D===1||D%7===6)||l==="A"&&D%7===4,M=I?Math.min(m-.12,2.85):A?1.06:_,U=Math.max(.06,(m-M)*.5);if(!A){const Fe=new b(new Le(.032,.032,m,5),a.teakTrimMat);Fe.rotation.x=Math.PI/2,Fe.position.set(e+r*.14,t+.96,C),i.add(Fe)}if(U>.08)for(const Fe of[R+U*.5,R+m-U*.5]){const We=new b(Ht(E,o,U,4,o),a.wallMat);We.position.set(e-r*(E*.5),t+o*.5,Fe),i.add(We)}const G=I?Math.max(.28,o-2.48):A?o-2.16:h,z=new b(Ht(E,G,M+.04,4,G),a.wallMat);if(z.position.set(e-r*(E*.5),t+o-G*.5,C),i.add(z),I){const Fe=new b(new re(.22,2.48,.16),a.teakTrimMat);Fe.position.set(e,t+1.24,C-M*.5),i.add(Fe);const We=new b(new re(.22,2.48,.16),a.teakTrimMat);We.position.set(e,t+1.24,C+M*.5),i.add(We);const te=new b(new re(.26,.16,M+.2),a.brassMat);te.position.set(e,t+2.48,C),i.add(te);continue}const se=e-r*(y*.5+E),X=m-.14,j=o-.14,ne=(D*3+(r>0?1:0))%5!==0?a.cabinRoomLitMat:a.cabinRoomWarmMat,W=new b(new Mt(X,j),ne);W.position.set(e-r*(y+E),t+j*.5+.05,C),W.rotation.y=r>0?Math.PI/2:-Math.PI/2,i.add(W);for(const Fe of[-X*.5,X*.5]){const We=new b(new Mt(y,j),ne);We.position.set(se,t+j*.5+.05,C+Fe),We.rotation.y=Fe<0?0:Math.PI,i.add(We)}const _e=new b(new Mt(y,X),a.carpetMat);_e.rotation.x=-Math.PI/2,_e.position.set(se,t+.05,C),i.add(_e);const Ae=new b(new Mt(y,X),a.cabinCeilMat);Ae.rotation.x=Math.PI/2,Ae.position.set(se,t+j,C),i.add(Ae);const Te=new b(new Yt(.09,6,4),a.bulbMat);if(Te.position.set(se,t+j-.14,C),i.add(Te),A){const Fe=new b(new re(.24,.12,M+.08),a.wallMat);Fe.position.set(e-r*.06,t+.06,C),i.add(Fe);const We=new st;We.position.set(e+r*.02,t+.12,C-M*.5),i.add(We);const te=new b(new re(.08,2.02,M-.04),a.teakTrimMat);te.position.set(0,1.01,M*.5),We.add(te);const fe=new b(new Xt(.18,.036,6,10),a.brassMat);fe.rotation.y=Math.PI/2,fe.position.set(r*.05,1.54,M*.5),We.add(fe);const De=new b(new ii(.15,8),a.cabinRoomLitMat);De.rotation.y=r>0?Math.PI/2:-Math.PI/2,De.position.set(r*.045,1.54,M*.5),We.add(De);const Me=new b(new re(.14,.045,.12),a.brassMat);Me.position.set(r*.06,.94,M-.16),We.add(Me);let Re=`${l}-DECK CABIN DOOR`;if(l==="BOAT"&&C<-56&&C>-68){Re=r>0?"CAPTAIN SMITH'S CABIN DOOR":"2ND OFFICER LIGHTOLLER'S QUARTERS";const K=new b(new re(.05,.14,.52),a.brassMat);K.position.set(e+r*.03,t+2.28,C),i.add(K)}c.push({label:Re,hinge:We,signX:r,worldPos:new L(e+r*.15,t+1.2,C),isOpen:!1,angle:0})}else{const Fe=new b(Ht(E,p,M+.04,4,p),a.wallMat);Fe.position.set(e-r*(E*.5),t+p*.5,C),i.add(Fe);const We=t+p+x*.5,te=new st;te.position.set(e,We,C),te.rotation.y=r>0?Math.PI/2:-Math.PI/2;const fe=.24,De=new b(new re(_+.12,.09,fe),a.teakTrimMat);De.position.set(0,x*.5+.02,-.02),te.add(De);const Me=new b(new re(_+.16,.09,fe+.06),a.teakTrimMat);Me.position.set(0,-x*.5-.02,.01),te.add(Me);const Re=new b(new re(_+.14,.035,.06),a.brassMat);Re.position.set(0,-x*.5-.06,.12),te.add(Re);for(const H of[-1,1]){const N=new b(new re(.09,x+.06,fe),a.teakTrimMat);N.position.set(H*(_*.5+.02),0,-.02),te.add(N)}const K=new b(new re(.042,x-.04,.04),a.whiteMat);K.position.z=.04,te.add(K);for(const H of[.22,-.22]){const N=new b(new re(_-.04,.038,.04),a.whiteMat);N.position.set(0,H,.04),te.add(N)}const Se=new b(new Mt(_-.06,x-.06),a.curtainMat);Se.position.z=-.1,te.add(Se);const P=new b(new Mt(_-.04,x-.04),a.glassPaneMat);P.position.z=.02,te.add(P),i.add(te)}if(D%3===1){const Fe=new b(new Le(.044,.044,o,6),a.whiteMat);Fe.position.set(e+r*.06,t+o*.5,R+.14),i.add(Fe)}if(D%7===2){const Fe=new b(new re(.18,.72,.56),a.fireHoseMat);Fe.position.set(e+r*.1,t+1.15,R+.36),i.add(Fe)}}}function Va(i,e,t,n,s,o,r,a,c=null){const l=new st;l.position.set(e,t,n),l.rotation.y=s;for(const m of[-.27,.27]){const _=new b(new re(.045,.92,.045),o);_.position.set(-.22,.56,m),_.rotation.z=.42,l.add(_);const x=new b(new re(1.18,.045,.045),o);x.position.set(.22,.34,m),x.rotation.z=-.14,l.add(x);const p=new b(new re(.04,.56,.04),o);p.position.set(.16,.24,m),p.rotation.z=-.46,l.add(p);const h=new b(new re(.56,.035,.055),o);h.position.set(-.04,.56,m),l.add(h)}const u=new b(new re(.035,.72,.5),o);u.position.set(-.22,.58,0),u.rotation.z=.42,l.add(u);const d=new b(new re(.95,.04,.48),r);d.position.set(.24,.37,0),d.rotation.z=-.14,l.add(d);const f=new b(new re(.06,.05,.6),a);if(f.position.set(-.04,.36,0),l.add(f),c){const m=new b(new Mt(1.15,.72),c);m.rotation.x=-Math.PI/2,m.position.set(.08,.02,0),l.add(m)}i.add(l)}function T0(i,e,t,n,s,o,r,a=null){const c=new st;c.position.set(e,t,n),c.rotation.y=s;for(let l=0;l<3;l++){const u=new b(new re(.14,.04,2.05),o);u.position.set(-.16+l*.17,.44,0),c.add(u);const d=new b(new re(.04,.13,2.05),o);d.position.set(-.27-l*.025,.6+l*.16,0),d.rotation.z=.16,c.add(d)}for(const l of[-.88,0,.88]){const u=new b(new re(.52,.44,.07),r);if(u.position.set(0,.22,l),c.add(u),l!==0){const d=new b(new re(.54,.05,.06),r);d.position.set(-.02,.64,l),c.add(d)}}if(a){const l=new b(new Mt(.75,2.25),a);l.rotation.x=-Math.PI/2,l.position.set(-.05,.02,0),c.add(l)}i.add(c)}function b0(i,e,t,n,s,o,r,a,c,l){const u=new st;u.position.set(e,t,n),u.scale.setScalar(s);const d=new b(new Le(.36,.4,.14,8),c);d.position.y=.07,u.add(d);const f=new b(new Le(.24,.29,1.48,8),r);f.position.y=.82,u.add(f);const m=new st;m.position.set(0,1.62,0),m.rotation.y=o,m.add(new b(new Yt(.29,8,6),r));const _=new b(new Le(.49,.28,.68,10,1,!0),r);_.rotation.x=Math.PI/2,_.position.set(0,.04,-.26),m.add(_);const x=new b(new Xt(.48,.045,6,10),r);x.position.set(0,.04,-.58),m.add(x);const p=new b(new ii(.45,10),a);p.rotation.y=Math.PI,p.position.set(0,.04,-.56),m.add(p),u.add(m),i.add(u),l&&l.push({head:m,baseRot:o,phase:e*.4+n*.2})}function Dc(i){const e=new st,t=new b(new Mt(.84,.84),i);t.position.z=.012,e.add(t);const n=new b(new Mt(.84,.84),i);return n.rotation.y=Math.PI,n.position.z=-.012,e.add(n),e}function Vs(i,e,t,n,s,o,r=null,a=null){const c=new L().subVectors(t,e),l=c.length();if(l<.2)return;const u=new L().addVectors(e,t).multiplyScalar(.5),d=Math.atan2(c.x,c.z),f=new st;f.position.set(u.x,u.y,u.z),f.rotation.y=d;const m=new b(new re(.11,.08,l),o);m.position.y=n,f.add(m);for(const x of[.28,.54,.78]){const p=new b(new re(.048,.045,l),s);p.position.y=n*x,f.add(p)}const _=Math.max(2,Math.round(l/2.4));for(let x=0;x<=_;x++){const p=-l*.5+l*x/_,h=new b(new re(.06,n,.06),s);h.position.set(0,n*.5,p),f.add(h)}if(r&&l>14){const x=Math.max(1,Math.floor(l/18));for(let p=0;p<x;p++){const h=-l*.36+p/Math.max(1,x-1||1)*(l*.72),y=Dc(r);if(y.rotation.y=Math.PI/2,y.position.set(.08,n*.56,h),f.add(y),a){const E=new L(.08,n*.56,h).applyAxisAngle(new L(0,1,0),d).add(u);a.push(E)}}}i.add(f)}function Oo(i,e,t,n,s,o,r,a){const c=new st;c.position.set(e,t,n);const l=new b(new Le(.19,.24,.14,8),r);l.position.y=.07,c.add(l);const u=new b(new Le(.085,.14,1.05,8),s);u.position.y=.62,c.add(u);const d=new b(new Le(.24,.24,.16,12),s);d.rotation.z=Math.PI/2,d.position.y=1.24,c.add(d);for(const m of[-.085,.085]){const _=new b(new ii(.2,12),o);_.rotation.y=m>0?Math.PI/2:-Math.PI/2,_.position.set(m,1.24,0),c.add(_)}const f=new st;f.position.set(0,1.24,0);for(const m of[-.11,.11]){const _=new b(new re(.028,.34,.036),s);_.position.set(m,.16,0),f.add(_);const x=new b(new Le(.025,.025,.09,6),r);x.rotation.z=Math.PI/2,x.position.set(m*1.22,.32,0),f.add(x)}f.rotation.x=-.65,c.add(f),i.add(c),a.push({leverPivot:f,worldPos:new L(e,t+1.24,n)})}function Wa(i,e,t,n,s,o,r,a,c){const l=new st;l.position.set(e,t,n);const u=new b(new Le(.18,.26,1.02,8),o);u.position.y=.51,l.add(u);const d=new b(new Le(.24,.2,.22,10),s);d.position.y=1.12,l.add(d);const f=new b(new Yt(.24,10,6,0,Math.PI*2,0,Math.PI*.55),s);f.position.y=1.2,l.add(f);const m=new b(new ii(.13,8),c);m.position.set(0,1.22,.21),l.add(m);const _=new b(new re(.86,.05,.05),s);_.position.y=1.06,l.add(_);const x=new b(new Yt(.13,8,6),r);x.position.set(-.42,1.1,0),l.add(x);const p=new b(new Yt(.13,8,6),a);p.position.set(.42,1.1,0),l.add(p),i.add(l)}function Xa(i,e,t,n,s){const o=new st;o.position.set(e,t,n);const r=new b(new Le(.032,.038,1.18,6),s);r.position.y=.59,o.add(r);const a=new b(new zn(.085,.16,8,1,!0),s);a.rotation.x=Math.PI*.65,a.position.set(0,1.22,.05),o.add(a),i.add(o)}function A0(i,e,t){const n=new st;i.add(n);const s=[],o=[],r=[],a=[],c=[],l=[],u=[],d=[],f=Ne(t,{map:e.superWhite,grimeBaseY:18.5,grimeHeight:1,grimeStrength:.22,affineScale:0,side:tt}),m=Ne(t,{map:e.superWhite,grimeBaseY:15.4,grimeHeight:1,grimeStrength:.24,affineScale:0,side:tt}),_=Ne(t,{map:e.deckWindowsWhite,nightGlowMap:e.deckWindowsGlow,nightGlowColor:16759368,grimeBaseY:12.6,grimeHeight:1.1,grimeStrength:.2,affineScale:0,side:tt}),x=Ne(t,{map:e.promenadeEnclosed,nightGlowMap:e.promenadeGlow,nightGlowColor:16757830,alphaTest:.45,grimeBaseY:15.4,grimeHeight:.7,grimeStrength:.16,affineScale:0,side:tt}),p=Ne(t,{color:9221324,transparent:!0,opacity:.14,depthWrite:!1,affineScale:0,side:tt,grimeStrength:0}),h=Ne(t,{map:e.adeckCeilingSteel,grimeStrength:.06,affineScale:0,side:tt}),y=Ne(t,{map:e.deckTeak,grimeStrength:0,wetness:.22,affineScale:0,side:tt}),E=Ne(t,{map:e.mastWood,color:10251586,grimeStrength:.1,affineScale:0}),w=Ne(t,{color:1446156,transparent:!0,opacity:.34,depthWrite:!1,unlit:!0,polygonOffset:!0,polygonOffsetFactor:-1,side:tt}),D=Ne(t,{map:e.lifeboatCanvas,color:12630444,grimeStrength:.14,affineScale:.35,side:tt}),R=Ne(t,{map:e.wheelhouseWood,nightGlowMap:e.wheelhouseGlow,nightGlowColor:16755256,grimeBaseY:19.3,grimeHeight:.8,grimeStrength:.14,side:tt}),C=Ne(t,{map:e.grandDomeGlass,nightGlowMap:e.grandDomeGlow,nightGlowColor:16764002,grimeStrength:.05,side:tt}),I=Ne(t,{map:e.funnelBuffBlack,grimeBaseY:20.5,grimeHeight:2.2,grimeStrength:.16,side:tt}),A=Ne(t,{map:e.mastWood,grimeStrength:.1}),M=Ne(t,{map:e.brassMetal,emissive:2103302,nightEmissive:2628616}),U=Ne(t,{map:e.brassMetal,color:13929044,emissive:1313284}),G=Ne(t,{map:e.chainIron,color:8159882,grimeStrength:.14}),z=Ne(t,{color:1448479,grimeStrength:0}),se=Ne(t,{color:9314846,grimeStrength:.2,side:tt}),X=Ne(t,{map:e.ropeHemp,repeatX:2,repeatY:2}),j=Ne(t,{map:e.lifebuoyTitanic,alphaTest:.45,side:Pn,grimeStrength:.08}),ne=Ne(t,{map:e.fireHoseBox,grimeStrength:.1}),W=Ne(t,{map:e.steamerTrunk,grimeStrength:.14}),_e=Ne(t,{map:e.telegraphDial,emissive:1577992,nightEmissive:8021032,side:tt}),Ae=Ne(t,{map:e.clockInclinometer,emissive:1577480,nightEmissive:6442018,side:tt}),Te=Ne(t,{map:e.lifeboatCanvas,color:15459540,grimeStrength:.1,side:tt}),Fe=Ne(t,{map:e.cabinInteriorRoom,emissive:10252850,nightEmissive:16762454,grimeStrength:0,side:tt}),We=Ne(t,{map:e.cabinInteriorRoom,emissive:6439964,nightEmissive:13404208,grimeStrength:0,side:tt}),te=Ne(t,{map:e.cabinLaceCurtain,alphaTest:.45,emissive:3812376,nightEmissive:12752978,side:tt,grimeStrength:0}),fe=Ne(t,{color:7218208,emissive:2362378,nightEmissive:6038036,side:tt}),De=Ne(t,{color:15919830,emissive:4339234,nightEmissive:11175494,side:tt}),Me=Ne(t,{color:8169154,transparent:!0,opacity:.22,depthWrite:!1,side:tt,grimeStrength:0}),Re=Ne(t,{color:16769174,emissive:4732954,nightEmissive:16765032,unlit:!0}),K=Ne(t,{color:16721952,emissive:4458502,nightEmissive:16721944,unlit:!0}),Se=Ne(t,{color:2420312,emissive:410644,nightEmissive:2162512,unlit:!0}),P={wallMat:f,whiteMat:f,teakTrimMat:E,brassMat:M,fireHoseMat:ne,cabinRoomLitMat:Fe,cabinRoomWarmMat:We,curtainMat:te,carpetMat:fe,cabinCeilMat:De,glassPaneMat:Me,bulbMat:Re,aoMat:w},H={...P,wallMat:m},N={whiteMat:f,teakTrimMat:E,brassMat:M,aoMat:w};n.add(new b(Ni(-74.5,72.6,30,12.6,15.45,.08,.11,1),_));const T=ht(-74.5,14)*2-.16,le=new b(Ht(T,2.85,.4,6.4,2.85),_);le.position.set(0,14.02,-74.4),n.add(le);const ae=ht(72.6,14)*2-.16,ue=new b(Ht(ae,2.85,.4,6.4,2.85),_);ue.position.set(0,14.02,72.5),n.add(ue),n.add(new b(Sn(-75.4,-70,4,()=>15.4,.12,.34,.24),y)),n.add(new b(Sn(64,72.8,5,()=>15.4,.12,.34,.24),y)),n.add(new b(Uo(-70,64,28,15.4,10,.12,.34,.24),y)),n.add(new b(Sn(-75.4,-70,3,()=>18.2,.14,.24,.26),h)),n.add(new b(Sn(64,67.4,3,()=>18.2,.14,.24,.26),h)),n.add(new b(Uo(-70,64,24,18.2,10,.14,.24,.26),h));for(const Z of[-70,64]){const Pe=new b(Ht(20,2.8,.28,5,2.8),m);Pe.position.set(0,16.8,Z),n.add(Pe)}for(const Z of[-1,1]){const Pe=Z*10;s.push({minX:Pe-.28,maxX:Pe+.28,minY:15.3,maxY:18.2,minZ:-70.2,maxZ:-31}),s.push({minX:Pe-.28,maxX:Pe+.28,minY:15.3,maxY:18.2,minZ:-28,maxZ:64.2})}s.push({minX:-10.2,maxX:10.2,minY:15.3,maxY:18.2,minZ:-70.2,maxZ:-69.7}),s.push({minX:-10.2,maxX:10.2,minY:15.3,maxY:18.2,minZ:63.7,maxZ:64.2});for(const Z of[-1,1]){No(n,Z*10,15.4,-70,64,2.96,Z,H,l,"A");const Pe=new b(new Le(.11,.11,140,8),f);Pe.rotation.x=Math.PI/2,Pe.position.set(Z*11.45,18.18,-4),n.add(Pe);const Be=new b(new Le(.035,.035,140,6),G);Be.rotation.x=Math.PI/2,Be.position.set(Z*10.65,18.24,-4),n.add(Be)}let me=0;for(let Z=-68;Z<=62;Z+=4.2){me++;const Pe=ht(Z,17)-.18;for(const Be of[-1,1]){const et=Math.max(1.2,Pe-9.9),Ze=new b(new re(et,.16,.14),f);if(Ze.position.set(Be*(10+et*.5),18.26,Z),n.add(Ze),me%2===1&&Z>-64&&Z<56&&Math.abs(Z- -29.5)>4.2&&Math.abs(Z-26.5)>3.5&&(Va(n,Be*10.68,15.4,Z-.5,Be>0?0:Math.PI,E,Te,M,w),Va(n,Be*10.68,15.4,Z+.65,Be>0?0:Math.PI,E,Te,M,w)),me%7===1){const S=new b(new re(.56,.5,.92),W);S.position.set(Be*10.55,15.65,Z+1.85),S.rotation.y=Be*.08,n.add(S)}if(me%2===0&&Z>-66&&Z<60){const S=Be*11.95,k=new b(new Le(.12,.14,.08,8),M);k.position.set(S,18.3,Z),n.add(k);const Y=new b(new Yt(.13,6,5),Re);Y.position.set(S,18.18,Z),n.add(Y),me%4===0&&r.push(new L(S,17.95,Z))}}}const ke=new b(Ht(11.4,2.98,.26,6.4,2.98),x);ke.position.set(0,16.9,-75.4),n.add(ke);for(const Z of[-1,1]){const Pe=new b(Ht(4.2,2.98,.26,4.2,2.98),x);Pe.position.set(Z*10,16.9,-75.4),n.add(Pe)}n.add(new b(Ni(-75.5,-10,16,15.4,18.42,.12,.155,1),x)),n.add(new b(Ni(-75.5,-10,14,16.3,18.15,.15,.15,1),p)),n.add(new b(Ni(-10,73,16,15.4,16.38,.12,.14,.35),m)),n.add(new b(Ni(-10,73,16,18.16,18.44,.1,.14,.15),f));for(let Z=-9.5;Z<=72;Z+=3.6){const Pe=ht(Z,17)-.2;for(const Be of[-1,1]){const et=new b(new re(.18,2.05,.22),f);et.position.set(Be*Pe,17.28,Z),n.add(et);const Ze=new b(new re(.28,.14,.3),G);Ze.position.set(Be*Pe,16.38,Z),n.add(Ze);const S=new b(new re(.22,.08,3.65),E);S.position.set(Be*Pe,16.42,Z),n.add(S)}}Vs(n,new L(-5.6,15.4,72.8),new L(5.6,15.4,72.8),1.05,f,E,j,d),n.add(new b(Sn(-75.5,-70,4,()=>18.5,.08,.34,.24),y)),n.add(new b(Sn(64,67.5,3,()=>18.5,.08,.34,.24),y)),n.add(new b(Uo(-70,64,28,18.5,8,.08,.34,.24),y)),n.add(new b(Ni(-75.5,67.5,26,18.22,18.52,.06,.1,.1),f));for(const Z of[-1,1])o.push(Gn(n,Z*9.4,-68.2,18.5,-70.6,19.3,1.35,N,"BOAT","BRIDGE")),o.push(Gn(n,Z*6.8,-75.4,15.4,-79.8,12.65,1.4,N,"A","FWD_WELL")),o.push(Gn(n,Z*9.2,67.5,18.5,72.5,15.4,1.45,N,"BOAT","A")),o.push(Gn(n,Z*6.8,72.8,15.4,77.2,12.65,1.4,N,"A","AFT_WELL"));const Ie=[[-70.5,-24],[-24,22],[22,67.2]];for(const Z of[-1,1])for(const[Pe,Be]of Ie){const et=Z*(ht(Pe,18.5)-.18),Ze=Z*(ht(Be,18.5)-.18);Vs(n,new L(et,18.5,Pe),new L(Ze,18.5,Be),1.08,f,E,j,d)}Vs(n,new L(-8.4,18.5,67.3),new L(8.4,18.5,67.3),1.08,f,E,j,d);const v=19.3,g=new st;n.add(g);const O=new b(Ht(31.6,.82,5.1,1.6,.82),y);O.position.set(0,18.9,-73.05),g.add(O);const J=new b(new re(31.6,1.24,.24),f);J.position.set(0,v+.62,-75.52),g.add(J);for(const Z of[-1,1]){const Pe=new b(new re(7.2,.82,.08),Te);Pe.position.set(Z*7.4,v+1.15,-75.38),g.add(Pe)}const Q=new b(new re(28,.65,.08),p);Q.position.set(0,v+1.56,-75.52),g.add(Q);for(const Z of[-1,1]){const Pe=Z*14.95,Be=new b(new re(2.35,.18,4.7),f);Be.position.set(Pe,v+2.52,-73.3),g.add(Be);const et=new b(new re(.22,2.48,4.7),f);et.position.set(Z*15.84,v+1.24,-73.3),g.add(et);const Ze=new b(new re(2.15,1.25,.2),f);Ze.position.set(Pe,v+.62,-70.95),g.add(Ze);const S=Dc(j);S.position.set(Pe,v+.72,-70.82),g.add(S),d.push(new L(Pe,v+.72,-70.82));for(const xe of[-74.4,-71.8]){const He=ht(xe,16.8)-.15;cn(g,new L(Z*15.2,18.85,xe),new L(Z*He,16.8,xe),.11,f)}const k=new b(new re(.45,.62,.65),G);k.position.set(Z*16.04,v+1.55,-74.6),g.add(k);const Y=new b(new re(.22,.44,.25),Z<0?K:Se);Y.position.set(Z*16.12,v+1.55,-74.92),g.add(Y);const $=new b(new Le(.05,.06,.65,6),M);$.position.set(Z*15.5,v+2.88,-75),g.add($);const V=new b(new Le(.18,.18,.34,8),M);V.rotation.x=Math.PI/2,V.position.set(Z*15.5,v+3.24,-75),g.add(V);const ce=new b(new ii(.14,8),Re);ce.rotation.y=Math.PI,ce.position.set(Z*15.5,v+3.24,-75.18),g.add(ce),Xa(g,Z*13.6,v,-74.9,M),Oo(g,Z*14.2,v,-73.8,M,_e,G,u)}const ee=new L(14.5,v+1.24,-74.85),we=new b(new Le(.045,.075,1.2,6),M);we.position.set(ee.x,v+.6,ee.z),g.add(we);for(const Z of[-.075,.075]){const Pe=new b(new Le(.052,.036,.34,8),M);Pe.rotation.x=Math.PI/2,Pe.position.set(ee.x+Z,ee.y,ee.z-.05),g.add(Pe)}const ie=6.8,ge=3.8,Ge=-72.7,oe=2.75,be=new b(Ht(ie,1.12,.18,3,1.12),R);be.position.set(0,v+.56,Ge-ge*.5),g.add(be);const Oe=new b(new re(ie,.28,.2),f);Oe.position.set(0,v+oe-.14,Ge-ge*.5),g.add(Oe);for(const Z of[-3.3,-1.65,0,1.65,3.3]){const Pe=new b(new re(.11,1.4,.12),M);Pe.position.set(Z,v+1.82,Ge-ge*.5),g.add(Pe)}const qe=new b(new Mt(ie-.24,1.36),Me);qe.position.set(0,v+1.82,Ge-ge*.5),g.add(qe);const ze=new b(Ht(ie,oe,.18,3,oe),R);ze.position.set(0,v+oe*.5,Ge+ge*.5),g.add(ze);const de=new b(new re(1.45,.72,.08),Ae);de.position.set(0,v+1.78,Ge+ge*.5-.12),g.add(de);for(const Z of[-1,1]){const Pe=Z*(ie*.5),Be=new b(Ht(.18,oe,1.7,2,oe),R);Be.position.set(Pe,v+oe*.5,Ge-1.05),g.add(Be);const et=new b(new re(.2,.58,2.1),f);et.position.set(Pe,v+oe-.29,Ge+.85),g.add(et)}const ye=new b(new re(ie+.45,.24,ge+.45),D);ye.position.set(0,v+oe+.12,Ge),g.add(ye),Wa(g,0,v+oe+.24,Ge-.35,M,E,K,Se,Re);const Ke=new b(new Yt(.14,6,4),Re);Ke.position.set(0,v+oe-.14,Ge),g.add(Ke),r.push(new L(0,v+oe-.35,Ge));const B=new L(0,v+1.18,Ge-.15),he=new b(new re(.32,1.12,.44),E);he.position.set(B.x,v+.56,B.z-.16),g.add(he);const F=new st;F.position.copy(B),F.add(new b(new Xt(.56,.055,6,12),E));const q=new b(new Le(.11,.11,.18,8),M);q.rotation.x=Math.PI/2,F.add(q);for(let Z=0;Z<8;Z++){const Pe=new b(new Le(.024,.024,1.44,4),E);Pe.rotation.z=Z*Math.PI/4,F.add(Pe)}g.add(F),Wa(g,0,v,Ge-1.25,M,E,K,Se,Re),Oo(g,-1.65,v,Ge-.65,M,_e,G,u),Oo(g,1.65,v,Ge-.65,M,_e,G,u),Xa(g,-2.55,v,Ge-1.25,M);const ve=new L(1.15,v+1.55,Ge-1.25),pe=new b(new Le(.016,.016,1.15,4),X);pe.position.set(ve.x,v+2.12,ve.z),g.add(pe);const Ee=new b(new Le(.045,.032,.22,6),M);Ee.position.copy(ve),g.add(Ee),s.push({minX:-3.55,maxX:3.55,minY:19.2,maxY:22.1,minZ:Ge-ge*.5-.22,maxZ:Ge-ge*.5+.22}),s.push({minX:-3.55,maxX:3.55,minY:19.2,maxY:22.1,minZ:Ge+ge*.5-.22,maxZ:Ge+ge*.5+.22});for(const Z of[-1,1]){const Pe=Z*(ie*.5);s.push({minX:Pe-.22,maxX:Pe+.22,minY:19.2,maxY:22.1,minZ:Ge-ge*.5,maxZ:Ge-.2})}function Ye(Z,Pe,Be,et,Ze=3.05,S=!0){const k=Pe-et*.5,Y=Pe+et*.5,$=Be*.5;if(!(Math.abs(Pe- -37.5)<4||Math.abs(Pe-27)<4)){const ce=S?Math.max(1.2,Be-3.9):Be,xe=new b(Ht(ce,Ze,et-.2,6,Ze),f);xe.position.set(Z,18.5+Ze*.5,Pe),n.add(xe)}for(const ce of[k,Y]){const xe=new b(Ht(Be,Ze,.22,5,Ze),f);xe.position.set(Z,18.5+Ze*.5,ce),n.add(xe)}if(S&&(No(n,Z+$,18.5,k+.2,Y-.2,Ze,1,P,l,"BOAT"),No(n,Z-$,18.5,k+.2,Y-.2,Ze,-1,P,l,"BOAT")),Math.abs(Pe- -37.5)<2){const ce=18.5+Ze+.11,xe=Math.max(1,-40.8-(k-.19)),He=Math.max(1,Y+.19- -30.8),Xe=new b(new re(Be+.38,.22,xe),D);Xe.position.set(Z,ce,k-.19+xe*.5),n.add(Xe);const nt=new b(new re(Be+.38,.22,He),D);nt.position.set(Z,ce,-30.8+He*.5),n.add(nt);const ot=(Be+.38-11.2)*.5;for(const $e of[-1,1]){const ct=new b(new re(ot,.22,10),D);ct.position.set(Z+$e*(5.6+ot*.5),ce,-35.8),n.add(ct)}}else{const ce=new b(new re(Be+.38,.22,et+.38),D);ce.position.set(Z,18.5+Ze+.11,Pe),n.add(ce)}for(const ce of[-1,1]){const xe=Z+ce*$;Vs(n,new L(xe,18.5+Ze+.2,k+.4),new L(xe,18.5+Ze+.2,Y-.4),.92,f,f)}if(Math.abs(Pe- -37.5)<4){for(const ce of[-1,1]){const xe=Z+ce*$;s.push({minX:xe-.28,maxX:xe+.28,minY:18.4,maxY:21.6,minZ:k-.2,maxZ:-31}),s.push({minX:xe-.28,maxX:xe+.28,minY:18.4,maxY:21.6,minZ:-28,maxZ:Y+.2})}s.push({minX:Z-$-.2,maxX:Z+$+.2,minY:18.4,maxY:21.6,minZ:k-.25,maxZ:k+.25}),s.push({minX:Z-$-.2,maxX:Z+$+.2,minY:18.4,maxY:21.6,minZ:Y-.25,maxZ:Y+.25})}else s.push({minX:Z-$-.28,maxX:Z+$+.28,minY:18.4,maxY:21.6,minZ:k-.28,maxZ:Y+.28})}Ye(0,-60,16.4,20,3.05,!0);const Je=new b(new re(3.2,1.15,2.8),f);Je.position.set(-1.5,22.1,-56),n.add(Je),Ye(0,-37.5,16,25,3.05,!0),Ye(0,-2.5,16.4,45,3.05,!0),Ye(0,27,15.6,14,3.05,!0),Ye(0,49,15.4,30,3.05,!0);function Ue(Z,Pe,Be){const et=new b(new Le(Pe,Pe+.32,.95,14),f);et.scale.set(.88,1,1.28),et.position.set(0,22.05,Z),n.add(et);const Ze=new b(new Xt(Pe,.12,6,16),M);Ze.rotation.x=Math.PI/2,Ze.scale.set(.88,1.28,1),Ze.position.set(0,22.52,Z),n.add(Ze);const S=new b(new Yt(Pe-.04,14,8,0,Math.PI*2,0,Math.PI*.5),C);S.scale.set(.88,Be,1.28),S.position.set(0,22.52,Z),n.add(S);for(let k=0;k<6;k++){const Y=new b(new Xt(Pe,.06,4,14,Math.PI),G);Y.rotation.y=k*Math.PI/6,Y.scale.set(.88,Be,1),Y.position.set(0,22.52,Z),n.add(Y)}r.push(new L(0,24.4,Z))}Ue(-35.8,5.85,.52),Ue(26.5,3.25,.54);const Ce=new b(Ht(11.4,1.35,16.5,5.8,1.35),_);Ce.position.set(0,22.3,-4.5),n.add(Ce);const Qe=new b(new re(11.8,.18,16.9),D);Qe.position.set(0,23.02,-4.5),n.add(Qe);const St=new b(Ht(10.8,1.25,12,5.6,1.25),_);St.position.set(0,22.25,53),n.add(St);const rt=new b(new re(11.2,.18,12.4),D);rt.position.set(0,22.92,53),n.add(rt);let wt=0;for(let Z=-66;Z<=60;Z+=4.5){wt++;let Pe=8.2;Z>-50&&Z<-25?Pe=8:Z>20&&Z<34?Pe=7.8:Z>=34&&(Pe=7.7);for(const Be of[-1,1]){const et=Be*Pe;if(wt%3===1&&Z>-58&&Z<56&&Math.abs(Z- -29.5)>4.2&&Math.abs(Z-26.5)>3.5&&T0(n,et+Be*.52,18.5,Z,Be>0?0:Math.PI,E,G,w),wt%2===0){const Ze=et+Be*.22,S=new b(new Le(.08,.06,.18,6),M);S.position.set(Ze,21.18,Z+1.5),n.add(S);const k=new b(new Yt(.14,6,5),Re);k.position.set(Ze,21.02,Z+1.5),n.add(k),r.push(new L(Ze+Be*.45,20.9,Z+1.5))}}}for(const Z of[-51,-21,21])for(const Pe of[-1,1]){const Be=Pe*8.35;for(let et=0;et<9;et++){const Ze=new b(new re(.06,.04,.48),G);Ze.position.set(Be,18.75+et*.34,Z),n.add(Ze)}for(const et of[-.25,.25]){const Ze=new b(new re(.06,3.4,.06),f);Ze.position.set(Be,20.2,Z+et),n.add(Ze)}}for(const Z of[-48,-28,30,50])for(const Pe of[-1,1]){const Be=new b(new re(1.15,.85,1.45),f);Be.position.set(Pe*6.4,22.05,Z),n.add(Be);const et=new b(new Le(.24,.24,1.25,8),X);et.rotation.z=Math.PI/2,et.position.set(Pe*6.4,22.35,Z),n.add(et)}const Gt=[-48,-19,10,39];let At=new L(0,36.8,-50.2);Gt.forEach((Z,Pe)=>{const Be=new st;Be.position.set(0,21.5,Z);const et=new b(Ht(7.2,2.2,10.4,4.5,2.2),f);et.position.y=.85,Be.add(et);const Ze=new st;Ze.position.set(0,1.35,0),Ze.rotation.x=_n,Be.add(Ze);const S=21.2,k=new Le(3.06,3.14,S,18,6,!0);k.scale(1,1,1.26);const Y=new b(k,I);Y.position.y=S*.5,Ze.add(Y);for(const lt of[.14,.28,.44,.6,.74,.88]){const at=new b(new Xt(3.12,.065,5,18),lt>=.74?G:M);at.rotation.x=Math.PI/2,at.scale.set(1,1.26,1),at.position.y=S*lt,Ze.add(at)}const $=new Le(2.94,2.94,.35,14);$.scale(1,1,1.24);const V=new b($,G);V.position.y=S-.55,Ze.add(V);const ce=new Xt(3.08,.16,6,18);ce.rotateX(Math.PI/2),ce.scale(1,1,1.26);const xe=new b(ce,G);xe.position.y=S-.08,Ze.add(xe);for(const lt of[-1,1]){const at=lt*4.02,ft=new b(new Le(.14,.16,S-.5,6),f);ft.position.set(0,S*.49,at),Ze.add(ft);for(const je of[-.46,.46]){const bt=new b(new Le(.085,.095,S*.44,6),U);bt.position.set(je,S*.22,at+lt*.06),Ze.add(bt);const pt=new b(new re(.48,.14,.14),U);pt.position.set(je*.5,S*.44,at+lt*.04),Ze.add(pt)}for(const je of[3.5,8.5,13.5,17.5]){const bt=new b(new re(1.15,.12,.24),G);bt.position.set(0,je,at-lt*.08),Ze.add(bt)}}const He=2.65,Xe=2.25;for(const lt of[-.22,.22]){const at=new b(new Le(.032,.032,S-.8,4),G);at.position.set(He+lt*.6,S*.49,Xe-lt*.8),Ze.add(at)}for(let lt=.8;lt<S-.8;lt+=.55){const at=new b(new re(.42,.04,.06),G);at.rotation.y=-.7,at.position.set(He,lt,Xe),Ze.add(at)}if(Pe<2){for(const lt of[-.28,0,.28]){const at=new b(new Le(.11,.11,1.35+(lt===0?.25:0),8),M);at.position.set(lt,S*.68,-4.34),Ze.add(at)}Pe===0&&At.set(0,21.5+1.35+Math.cos(_n)*(S*.72),Z+Math.sin(_n)*(S*.72)-4.4)}n.add(Be);const nt=21.5+1.35+Math.cos(_n)*S,ot=Z+Math.sin(_n)*S;a.push({index:Pe,isDummy:Pe===3,position:new L(0,nt,ot)});const $e=21.5+1.35+Math.cos(_n)*(S*.78),ct=Z+Math.sin(_n)*(S*.78),vt=[[-8.3,21.6,Z-8.5],[8.3,21.6,Z-8.5],[-13.4,19.6,Z-1.5],[13.4,19.6,Z-1.5],[-13.4,19.6,Z+6.5],[13.4,19.6,Z+6.5],[-8.3,21.6,Z+12.5],[8.3,21.6,Z+12.5]];for(const[lt,at,ft]of vt){const je=lt<0?-1:1,bt=new L(je*3.04,$e,ct+(ft-Z)*.14),pt=new L(lt,at,ft);cn(n,bt,pt,.022,z);const sn=new L().lerpVectors(pt,bt,.045),bn=new b(new Le(.06,.06,.55,6),M);bn.position.copy(sn),bn.quaternion.setFromUnitVectors(new L(0,1,0),new L().subVectors(bt,pt).normalize()),n.add(bn)}});const Pt=E0(n,e,t),Rt=[[-7.6,21.7,-67,1,0],[7.6,21.7,-67,1,0],[-6.2,21.7,-42,1.18,.4],[6.2,21.7,-42,1.18,-.4],[-6.6,21.7,-26,1.12,0],[6.6,21.7,-26,1.12,0],[-6.8,21.7,-12,1.24,.3],[6.8,21.7,-12,1.24,-.3],[-6.8,21.7,3,1.18,0],[6.8,21.7,3,1.18,0],[-6.5,21.7,18,1.12,-.2],[6.5,21.7,18,1.12,.2],[-6.4,21.7,33,1.18,0],[6.4,21.7,33,1.18,0],[-6.4,21.7,46,1.12,.3],[6.4,21.7,46,1.12,-.3],[-5.8,21.7,61,1,Math.PI],[5.8,21.7,61,1,Math.PI],[-9.5,18.5,-16,.92,.15],[9.5,18.5,-16,.92,-.15],[-9.5,18.5,12,.92,.1],[9.5,18.5,12,.92,-.1],[-3.2,16.5,-104,.95,0],[3.2,16.5,-104,.95,0],[-4.5,15.1,102,.95,Math.PI],[4.5,15.1,102,.95,Math.PI]];for(const[Z,Pe,Be,et,Ze]of Rt)b0(n,Z,Pe,Be,et,Ze,f,se,G,c);function Lt(Z,Pe){const Be=new st;Be.position.set(0,12.6,Z),Be.rotation.x=_n;const et=44.8,Ze=new b(new Le(.18,.58,et,10),A);Ze.position.y=et*.5,Be.add(Ze);const S=new b(new Le(.76,.94,4.2,10),f);S.position.y=2.1,Be.add(S);const k=new b(new Le(.09,.09,9.6,6),A);if(k.rotation.z=Math.PI/2,k.position.y=et-3.6,Be.add(k),Pe){const xe=new b(new Le(.12,.16,13.5,6),f);xe.position.set(0,8.8,-1.6),xe.rotation.x=-.28,Be.add(xe);for(let ct=4.2;ct<=18.2;ct+=.55){const vt=new b(new re(.42,.045,.08),G);vt.position.set(0,ct,.55-ct/et*.25),Be.add(vt)}const He=new b(new Le(.95,.8,1.52,10),f);He.position.set(0,18.4,-.95),Be.add(He);const Xe=new b(new Xt(.95,.085,6,10),E);Xe.rotation.x=Math.PI/2,Xe.position.set(0,19.18,-.95),Be.add(Xe);const nt=new b(new re(.08,.52,.28),M);nt.position.set(0,19.45,-1.85),Be.add(nt);const ot=new b(new zn(.18,.28,8),M);ot.position.set(0,19.48,-2.02),Be.add(ot);const $e=new b(new Yt(.28,6,6),Ne(t,{color:16774360,emissive:4471332,nightEmissive:16773826,unlit:!0}));$e.position.set(0,26.2,-.58),Be.add($e)}n.add(Be);const Y=12.6+Math.cos(_n)*et,$=Z+Math.sin(_n)*et,V=12.6+Math.cos(_n)*(et-3.6),ce=Z+Math.sin(_n)*(et-3.6);return{tip:new L(0,Y,$),yardY:V,yardZ:ce}}const yt=Lt(-89.5,!0),Et=Lt(88.5,!1);cn(n,new L(0,yt.yardY-4,yt.yardZ-.6),new L(0,17.6,-133.2),.055,z),cn(n,new L(0,yt.yardY-12,yt.yardZ-1.8),new L(0,16.6,-118),.05,z);for(const Z of[-1,1])cn(n,new L(Z*.4,yt.yardY-6,yt.yardZ),new L(Z*11.5,13,-86),.045,z),cn(n,new L(Z*.4,yt.yardY-6,yt.yardZ),new L(Z*12.6,19.3,-74),.045,z),cn(n,new L(Z*.4,Et.yardY-6,Et.yardZ),new L(Z*11.4,13,91.5),.045,z),cn(n,new L(Z*.4,Et.yardY-6,Et.yardZ),new L(Z*12.2,18.6,72),.045,z);cn(n,new L(0,Et.yardY-6,Et.yardZ),new L(0,16,131.5),.055,z);for(const Z of[-3.6,-1.2,1.2,3.6]){const Pe=new L(Z,yt.yardY,yt.yardZ),Be=new L(Z,(yt.yardY+Et.yardY)*.5-3.4,(yt.yardZ+Et.yardZ)*.5),et=new L(Z,Et.yardY,Et.yardZ);cn(n,Pe,Be,.036,z),cn(n,Be,et,.036,z)}cn(n,new L(-1.2,yt.yardY-1.2,-32),new L(-1.5,22.65,-56),.04,z),cn(n,new L(1.2,yt.yardY-1.2,-32),new L(-1.1,22.65,-56),.04,z);const Nt=Ne(t,{map:e.flagWhiteStar,alphaTest:.45,side:tt}),Kt=new b(new Mt(6.4,3.2,4,2),Nt);return Kt.rotation.y=Math.PI/2,Kt.position.set(0,Et.tip.y-1.6,Et.tip.z+3.2),n.add(Kt),{superGroup:n,funnelMouths:a,whiteStarFlag:Kt,deckLampPositions:r,deckHouseColliders:s,stairRamps:o,rotatingVents:c,interactiveProps:{helmWheelMesh:F,helmPos:B,telegraphLevers:u,whistleCordPos:ve,whistleWorldPos:At,binoPos:ee,boat6Davit:Pt.boat6Davit,updateLifeboats:Pt.update,interactiveDoors:l,lifebuoyPositions:d}}}function Lc(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Ft;let l=0;for(let u=0;u<i.length;++u){const d=i[u];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in d.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.morphAttributes[m])}if(e){let m;if(t)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,m,u),l+=m}}if(t){let u=0;const d=[];for(let f=0;f<i.length;++f){const m=i[f].index;for(let _=0;_<m.count;++_)d.push(m.getX(_)+u);u+=i[f].attributes.position.count}c.setIndex(d)}for(const u in o){const d=Ya(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in r){const d=r[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){const m=[];for(let x=0;x<r[u].length;++x)m.push(r[u][x][f]);const _=Ya(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(_)}}return c}function Ya(i){let e,t,n,s=-1,o=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*t}const r=new e(o),a=new hn(r,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const d=c/t;for(let f=0,m=u.count;f<m;f++)for(let _=0;_<t;_++){const x=u.getComponent(f,_);a.setComponent(f+d,_,x)}}else r.set(u.array,c);c+=u.count*t}return s!==void 0&&(a.gpuType=s),a}function Ic(i,e=[]){i.updateMatrixWorld(!0);const t=new Set;for(const a of e)a&&a.traverse(c=>t.add(c));const n=new Map;let s=0;i.traverse(a=>{if(!a.isMesh||a.isInstancedMesh||t.has(a)||!a.geometry||!a.material||Array.isArray(a.material)||!a.geometry.attributes.position)return;s++;const c=a.material;n.has(c)||n.set(c,{geoms:[],meshes:[]});const l=n.get(c),u=a.geometry.index?a.geometry.toNonIndexed():a.geometry.clone();if(u.applyMatrix4(a.matrixWorld),u.attributes.normal||u.computeVertexNormals(),!u.attributes.uv){const d=u.attributes.position.count;u.setAttribute("uv",new hn(new Float32Array(d*2),2))}for(const d of Object.keys(u.attributes))d!=="position"&&d!=="normal"&&d!=="uv"&&u.deleteAttribute(d);u.morphAttributes={},u.clearGroups(),l.geoms.push(u),l.meshes.push(a)});const o=new st;o.name="BatchedStaticTitanic";let r=0;for(const[a,{geoms:c,meshes:l}]of n.entries()){if(c.length<2){c.forEach(f=>f.dispose());continue}const u=Lc(c,!1);if(c.forEach(f=>f.dispose()),!u)continue;u.computeBoundingSphere();const d=new b(u,a);d.frustumCulled=!1,o.add(d),r++;for(const f of l)f.parent&&f.parent.remove(f),f.geometry&&f.geometry.dispose()}return i.add(o),{originalMeshCount:s,mergedDrawCalls:r}}function R0(i,e,t){const n=new st;n.name="Titanic9DeckInteriors",i.add(n);const s={BOAT:new st,A:new st,B:new st,C:new st,D:new st,E:new st,F:new st,G:new st,ORLOP:new st};Object.entries(s).forEach(([P,H])=>{H.name=`InteriorDeck_${P}`,n.add(H)});const o=[],r=[],a=[],c=P=>Ne(t,{affineScale:0,side:tt,...P}),l=c({map:e.intOakCarved,emissive:3679250,nightEmissive:6044700}),u=c({map:e.intMarbleLinoleum,emissive:2499614,nightEmissive:4340786}),d=c({map:e.intCeilingPlaster,emissive:3551786,nightEmissive:5656128}),f=c({map:e.intReceptionWhite,emissive:3551786,nightEmissive:6181956}),m=c({map:e.intCafeTrellis,emissive:3157540,nightEmissive:5524538}),_=c({map:e.intScotlandRoad,emissive:2763302,nightEmissive:4999230}),x=c({map:e.intTurkishTile,emissive:1453102,nightEmissive:2774104}),p=c({map:e.intMailHold,emissive:2760210,nightEmissive:4731934}),h=c({map:e.intBoilerSteel,emissive:1446416,nightEmissive:2365970}),y=c({map:e.intFurnaceGlow,emissive:13126162,nightEmissive:16738844,unlit:!0}),E=c({map:e.intCarpetCrimson,emissive:2494478,nightEmissive:4594196,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),w=c({map:e.deckTeak,emissive:2365452,nightEmissive:4074006}),D=c({map:e.mastWood,color:9329714,emissive:2101768,nightEmissive:3678736}),R=c({map:e.brassMetal,emissive:3549198,nightEmissive:5784084}),C=c({color:14998992,emissive:3420200,nightEmissive:5787714}),I=c({color:3712184,emissive:1727596,nightEmissive:2259084,transparent:!0,opacity:.72,depthWrite:!1}),A=c({color:4748862,emissive:1188366,nightEmissive:1980440}),M=c({map:e.lifeboatCanvas,color:13813936,emissive:2235926,nightEmissive:3813926}),U=c({color:16770208,emissive:16769170,nightEmissive:16765546,unlit:!0}),G=c({color:2367518,emissive:789e3}),z=c({map:e.chainIron,color:6975092,emissive:1447448}),se=c({color:1446156,transparent:!0,opacity:.28,depthWrite:!1,unlit:!0,polygonOffset:!0,polygonOffsetFactor:-1});function X(P,H,N,T,le,ae,ue,me,ke=3.6,Ie=2.6){if(H<=.01||N<=.01||T<=.01)return null;const v=new re(H,N,T),g=v.attributes.uv,O=v.attributes.normal;for(let Q=0;Q<g.count;Q++){const ee=Math.abs(O.getX(Q)),we=Math.abs(O.getY(Q)),ie=g.getX(Q),ge=g.getY(Q);ee>.5?g.setXY(Q,ie*(T/ke),ge*(N/Ie)):we>.5?g.setXY(Q,ie*(H/ke),ge*(T/ke)):g.setXY(Q,ie*(H/ke),ge*(N/Ie))}g.needsUpdate=!0;const J=new b(v,me);return J.position.set(le,ae,ue),P.add(J),J}function j(P,H,N,T,le,ae,ue,me,ke={}){const Ie=N-H,v=le-T;if(Ie<=.05||v<=.05)return;const g=ke.thickness||.28;X(P,Ie,g,v,(H+N)*.5,ae-g*.5,(T+le)*.5,ue,3.2,3.2),ke.nonWalkable||o.push({minX:H-.08,maxX:N+.08,minZ:T-.08,maxZ:le+.08,yStart:ae,yEnd:ae,zStart:T,zEnd:le,isRamp:!1,deck:me})}function ne(P,H,N,T,le,ae,ue){const me=N-H,ke=le-T;me<=.05||ke<=.05||X(P,me,.08,ke,(H+N)*.5,ae+.04,(T+le)*.5,ue,3.6,3.6)}function W(P,H,N,T,le,ae,ue,me,ke=!1){const Ie=N-H,v=le-T,g=ue-ae;Ie<=.01||v<=.01||g<=.01||(X(P,Ie,v,g,(H+N)*.5,(T+le)*.5,(ae+ue)*.5,me,3.6,Math.max(v,2.5)),ke||r.push({minX:H,maxX:N,minY:T,maxY:le,minZ:ae,maxZ:ue}))}function _e(P,H,N,T,le,ae,ue,me,ke){const v=ae-.11,g=ae+.22*.5,O=Math.min(le-.14,2.42);ue>H+.05&&W(P,H,ue,T,T+le,v,g,ke),N>me+.05&&W(P,me,N,T,T+le,v,g,ke),le>O+.06&&W(P,ue,me,T+O,T+le,v,g,ke,!0),X(P,.14,O,.28,ue,T+O*.5,ae,D,1,2.4),X(P,.14,O,.28,me,T+O*.5,ae,D,1,2.4)}function Ae(P,H,N,T,le,ae,ue,me,ke){const v=H-.11,g=H+.22*.5,O=Math.min(T-.14,2.42);W(P,v,g,N,N+T,le,ue,ke),W(P,v,g,N,N+T,me,ae,ke),T>O+.06&&W(P,v,g,N+O,N+T,ue,me,ke,!0),X(P,.28,O,.14,H,N+O*.5,ue,D,1,2.4),X(P,.28,O,.14,H,N+O*.5,me,D,1,2.4)}function Te(P,H,N,T,le,ae,ue,me,ke,Ie,v,g={}){const O=ae*.5,J=H-O,Q=H+O;if(g.skipFloor||j(P,J,Q,T,le,N,me,v),g.skipCeiling||ne(P,J,Q,T,le,N+ue,Ie),g.carpetMat&&X(P,ae-.8,.02,le-T-.8,H,N+.02,(T+le)*.5,g.carpetMat,3,3),g.openPort||W(P,J-.12,J+.12,N,N+ue,T,le,ke),g.openStbd||W(P,Q-.12,Q+.12,N,N+ue,T,le,ke),g.closeFwd&&W(P,J,Q,N,N+ue,T-.12,T+.12,ke),g.closeAft&&W(P,J,Q,N,N+ue,le-.12,le+.12,ke),!g.noCeilingLamps){const ee=Math.max(7,g.lampSpacing||9);for(let we=T+ee*.5;we<le-1.5;we+=ee){const ie=new b(new Yt(.16,6,5),U);ie.position.set(H,N+ue-.18,we),P.add(ie),a.push(new L(H,N+ue-.35,we))}}}function Fe(P,H,N,T){const le=new b(new Le(.26,.2,.44,8),R);le.position.set(H,N+.22,T),P.add(le);const ae=new b(new Le(.05,.08,.68,6),D);ae.position.set(H,N+.72,T),P.add(ae);for(let ue=0;ue<6;ue++){const me=ue*Math.PI*2/6+.25,ke=new b(new Mt(.3,.88),A);ke.position.set(H+Math.cos(me)*.32,N+1.18,T+Math.sin(me)*.32),ke.rotation.order="YXZ",ke.rotation.y=-me+Math.PI/2,ke.rotation.x=.88,P.add(ke)}}function We(P,H,N,T,le=1.6,ae=1.2,ue=!1){const me=ue?M:C,ke=new b(new Le(.13,.22,.72,6),D);ke.position.set(H,N+.36,T),P.add(ke);const Ie=new b(new re(le,.09,ae),me);Ie.position.set(H,N+.76,T),P.add(Ie);for(const[v,g]of[[-le*.52,-.25],[-le*.52,.25],[le*.52,-.25],[le*.52,.25]]){const O=new b(new re(.4,.44,.4),ue?M:E);O.position.set(H+v,N+.22,T+g),P.add(O);const J=new b(new re(.08,.48,.4),D);J.position.set(H+v+Math.sign(v)*.18,N+.64,T+g),P.add(J)}}function te(P,H,N,T,le,ae,ue){const me=le-N,ke=ae-T,Ie=Math.max(4,Math.round(Math.abs(ke)/.24)),v=Math.max(.26,Math.abs(me)/Ie*1.08);for(let g=0;g<=Ie;g++){const O=g/Ie,J=new b(new re(ue,.024,v),E);J.position.set(H,T+ke*O+.026,N+me*O),P.add(J)}}const fe={whiteMat:l,teakTrimMat:D,brassMat:R,aoMat:se};[{key:"BOAT",y:18.5,clearH:2.9,nextKey:"A",nextY:15.4},{key:"A",y:15.4,clearH:2.8,nextKey:"B",nextY:12.6},{key:"B",y:12.6,clearH:2.5,nextKey:"C",nextY:9.8},{key:"C",y:9.8,clearH:2.5,nextKey:"D",nextY:7},{key:"D",y:7,clearH:2.5,nextKey:"E",nextY:4.2},{key:"E",y:4.2,clearH:2.5,nextKey:null,nextY:null}].forEach(P=>{const H=s[P.key],N=P.clearH;if(W(H,-7.5,7.5,P.y,P.y+N+.32,-40.95,-40.7,l),P.key==="BOAT"||P.key==="A"){const T=P.key==="BOAT"?8:10;for(const le of[-1,1]){Ae(H,le*7.4,P.y,N+.25,-40.8,-28,-31,-28.2,l);const ae=le<0?-T:7.4,ue=le<0?-7.4:T;j(H,ae,ue,-31,-28.2,P.y,u,P.key),ne(H,ae,ue,-31,-28.2,P.y+Math.min(N,2.65),d),W(H,ae,ue,P.y,P.y+N,-31.18,-30.98,l),W(H,ae,ue,P.y,P.y+N,-28.22,-28.02,l)}}else P.key==="E"?(Ae(H,-7.4,P.y,N+.25,-40.8,-28,-31,-28.2,l),W(H,7.28,7.52,P.y,P.y+N+.25,-40.8,-28,l)):(W(H,-7.52,-7.28,P.y,P.y+N+.25,-40.8,-28,l),W(H,7.28,7.52,P.y,P.y+N+.25,-40.8,-28,l));P.key==="BOAT"||P.key==="E"?W(H,-7.4,7.4,P.y,P.y+N,-28.12,-27.88,l):_e(H,-7.4,7.4,P.y,N,-28,-2.4,2.4,l),j(H,-7.4,7.4,-31,-28,P.y,u,P.key),j(H,-7.4,-5.5,-40.7,-31,P.y,u,P.key),j(H,5.5,7.4,-40.7,-31,P.y,u,P.key),P.key==="E"&&j(H,-5.5,5.5,-40.7,-31,P.y,u,"E"),P.key!=="BOAT"&&(ne(H,-7.4,7.4,-31,-28,P.y+N,d),ne(H,-7.4,-5.6,-40.7,-31,P.y+N,d),ne(H,5.6,7.4,-40.7,-31,P.y+N,d));for(const T of[-1,1]){W(H,T*5.55-.08,T*5.55+.08,P.y,P.y+.96,-40.6,-31,l),X(H,.22,.08,9.6,T*5.55,P.y+.98,-35.8,R,2,.2);const le=T<0?-2.75:1.65,ae=T<0?-1.65:2.75;W(H,le,ae,P.y,P.y+.96,-31.12,-30.92,l),X(H,1.1,.08,.22,(le+ae)*.5,P.y+.98,-31.02,R,1,.2);const ue=T<0?-5.55:5.05,me=T<0?-5.05:5.55;W(H,ue,me,P.y,P.y+.96,-31.12,-30.92,l)}if(P.key==="BOAT"){W(H,-1.65,1.65,P.y,P.y+.96,-31.12,-30.92,l),X(H,3.3,.08,.22,0,P.y+.98,-31.02,R,2,.2);const T=new b(new Xt(4.1,.14,6,16),R);T.rotation.x=Math.PI/2,T.scale.set(1,1.22,1),T.position.set(0,21.55,-35.8),H.add(T);const le=new b(new Le(.04,.04,2,5),R);le.position.set(0,22.8,-35.8),H.add(le);const ae=new b(new Yt(.46,8,6),U);ae.position.set(0,21.75,-35.8),H.add(ae)}if(P.key==="E")for(const T of[-1,1]){const le=T<0?-5.05:2.75,ae=T<0?-2.75:5.05;W(H,le,ae,P.y,P.y+.96,-31.12,-30.92,l)}for(const T of[-1,1])X(H,1.5,Math.min(N-.35,2.25),.12,T*6.45,P.y+1.15,-40.64,R,1.4,2.2),X(H,1.15,Math.min(N-.55,2.05),.16,T*6.45,P.y+1.05,-40.62,D,1.2,2);if(a.push(new L(0,P.y+N-.35,-29.5)),a.push(new L(0,P.y+N-.35,-38.5)),P.nextKey){const T=(P.y+P.nextY)*.5;if(j(H,-5.45,5.45,-40.7,-37.5,T,u,P.key,{thickness:.24}),P.key==="BOAT"||P.key==="A"){X(H,3,2.2,.24,0,T+1.35,-40.62,l,2,2);const ae=new b(new Le(.42,.42,.1,12),R);ae.rotation.x=Math.PI/2,ae.position.set(0,T+1.55,-40.46),H.add(ae);const ue=new b(new ii(.33,12),C);ue.position.set(0,T+1.55,-40.4),H.add(ue)}for(const ae of[-1,1]){const ue=ae*3.9,me=Gn(H,ue,-31,P.y,-37.6,T,2.1,fe,P.key,P.key);te(H,ue,-31,P.y,-37.6,T,1.35),o.push({...me,minX:ue-1.08,maxX:ue+1.08,minZ:-37.75,maxZ:-30.85})}const le=Gn(H,0,-37.6,T,-31,P.nextY,3,fe,P.key,P.nextKey);if(te(H,0,-37.6,T,-31,P.nextY,1.9),o.push({...le,minX:-1.55,maxX:1.55,minZ:-37.75,maxZ:-30.85}),P.key==="BOAT"){const ae=new b(new Le(.16,.22,1.05,8),R);ae.position.set(-1.85,P.nextY+.52,-30.85),H.add(ae);const ue=new b(new Yt(.16,8,6),U);ue.position.set(-1.85,P.nextY+1.15,-30.85),H.add(ue)}}});{const P=s.A;Te(P,0,15.4,-28,8,14.8,2.8,u,l,d,"A",{carpetMat:E,closeAft:!0,lampSpacing:8.5});for(const H of[-22,-14,-6,2])We(P,-4.9,15.4,H,1.3,1.1,!1),We(P,4.9,15.4,H,1.3,1.1,!1),Fe(P,-6.4,15.4,H+3.5),Fe(P,6.4,15.4,H+3.5)}{const P=s.B;Te(P,0,12.6,-28,50,14.8,2.5,u,f,d,"B",{carpetMat:E,lampSpacing:10});for(const H of[-22,-12,36,44])We(P,-5,12.6,H,1.4,1.1,!1),We(P,5,12.6,H,1.4,1.1,!1);_e(P,-7.4,7.4,12.6,2.5,50,2.2,6.6,f),W(P,7.4,12,12.6,15.1,49.88,50.12,m),Te(P,6.9,12.6,50,66,10.2,2.5,u,m,d,"B",{closeAft:!0,lampSpacing:7});for(const H of[54,59,63.5])We(P,4,12.6,H,1.15,1.15,!0),We(P,9.6,12.6,H,1.15,1.15,!0),Fe(P,10.8,12.6,H-1.5)}{const P=s.C;Te(P,0,9.8,-28,34,14.8,2.5,u,f,d,"C",{closeAft:!0,lampSpacing:10}),X(P,1.2,1.1,6.2,-6.2,10.35,-22.5,D,2,1),X(P,.14,1.05,6.2,-5.65,11.4,-22.5,R,2,1),r.push({minX:-7.2,maxX:-5.5,minY:9.8,maxY:12.3,minZ:-25.7,maxZ:-19.3})}{const P=s.D;Te(P,0,7,-28,24,22.8,2.5,u,f,d,"D",{closeAft:!0,lampSpacing:8}),W(P,-11.4,-7.35,7,9.5,-28.12,-27.88,f),W(P,7.35,11.4,7,9.5,-28.12,-27.88,f);for(const T of[-25,-20]){for(const le of[-7.8,-3.8,3.8,7.8])X(P,.44,2.48,.44,le,8.24,T,f,1,2.5),X(P,.54,.18,.54,le,9.38,T,R,1,.25),r.push({minX:le-.26,maxX:le+.26,minY:7,maxY:9.5,minZ:T-.26,maxZ:T+.26});Fe(P,-9.8,7,T),Fe(P,9.8,7,T)}X(P,1.65,.3,2.2,0,7.92,-22.8,G,1,1),X(P,1.45,.06,1.9,0,8.08,-22.9,R,1,1);const H=new b(new re(1.62,.05,2.1),G);H.position.set(-.35,8.46,-22.85),H.rotation.z=-.52,P.add(H);const N=new b(new Le(.02,.02,.82,5),R);N.position.set(.55,8.4,-22.85),N.rotation.z=-.25,P.add(N),X(P,1.42,.08,.32,0,7.82,-21.65,C,1,1),X(P,.95,.48,.4,0,7.24,-21,G,1,1);for(const[T,le]of[[-.68,-21.9],[.68,-21.9],[0,-23.7]])X(P,.13,.8,.13,T,7.4,le,G,1,1);r.push({minX:-.95,maxX:.95,minY:7,maxY:9,minZ:-24,maxZ:-20.8});for(let T=-14;T<=20;T+=6.5){for(const le of[-8.4,-3.6,3.6,8.4])We(P,le,7,T,1.8,1.3,!1);for(const le of[-6,6])X(P,.42,2.48,.42,le,8.24,T+2.8,f,1,2.5)}}{const P=s.E;Te(P,-9,4.2,-68,68,3.2,2.5,u,_,d,"E",{openStbd:!0,closeFwd:!0,closeAft:!0,lampSpacing:10}),W(P,-7.5,-7.3,4.2,6.7,-68,-31,_),W(P,-7.5,-7.3,4.2,6.7,-28.2,68,_);const H=new b(new Le(.1,.1,134,6),_);H.rotation.x=Math.PI/2,H.position.set(-10,6.42,0),P.add(H);const N=new b(new Le(.05,.05,134,5),R);N.rotation.x=Math.PI/2,N.position.set(-9.6,6.46,0),P.add(N);for(let le=-60;le<=60;le+=22)Math.abs(le- -29.5)<4||(X(P,.36,2.5,.3,-10.35,5.45,le,z,1,2.5),X(P,.36,2.5,.3,-7.65,5.45,le,z,1,2.5),X(P,3.2,.38,.3,-9,6.5,le,z,3,.4));const T=Gn(P,-9,12,4.2,17.5,1.4,1.6,fe,"E","F");o.push({...T,minX:-9.9,maxX:-8.1,minZ:11.8,maxZ:17.7})}{const P=s.F;Te(P,6.5,1.4,17.5,36,10,2.5,u,x,d,"F",{openPort:!0,closeFwd:!0,closeAft:!0,lampSpacing:7}),Te(P,-6.5,1.4,17.5,36,10,2.5,u,x,d,"F",{skipFloor:!0,openStbd:!0,closeFwd:!0,closeAft:!0,lampSpacing:7}),j(P,-1.5,1.5,17.5,36,1.4,u,"F"),ne(P,-1.5,1.5,17.5,36,3.9,d),W(P,-1.5,1.5,1.4,3.9,17.38,17.62,x),W(P,-1.5,1.5,1.4,3.9,35.88,36.12,x),j(P,-11.5,-9.3,17.5,36,1.4,u,"F"),j(P,-3.7,-1.5,17.5,36,1.4,u,"F"),j(P,-9.3,-3.7,17.5,21.2,1.4,u,"F"),j(P,-9.3,-3.7,32.8,36,1.4,u,"F"),X(P,5.8,.18,11.6,-6.5,-.25,27,x,3,3),X(P,.18,1.65,11.6,-9.35,.56,27,x,3,1.6),X(P,.18,1.65,11.6,-3.65,.56,27,x,3,1.6),X(P,5.8,1.65,.18,-6.5,.56,21.25,x,3,1.6),X(P,5.8,1.65,.18,-6.5,.56,32.75,x,3,1.6);const H=new b(new Mt(5.6,11.4),I);H.rotation.x=-Math.PI/2,H.position.set(-6.5,1.18,27),P.add(H);for(const T of[-7.2,-5.8])X(P,.06,1.85,.06,T,1.25,21.4,R,1,1);for(const T of[21.5,25.5,29.5,33])X(P,1.8,.42,.78,9.2,1.61,T,D,2,1),X(P,1.6,.12,.68,9.2,1.88,T,E,2,1);const N=new b(new Le(.6,.42,.92,8),f);N.position.set(5.2,1.86,27),P.add(N)}{const P=s.G;Te(P,0,-1.4,-86,-56,10.6,2.5,w,p,d,"G",{closeFwd:!0,closeAft:!0,lampSpacing:7.5});for(const H of[-82,-76]){X(P,3.2,.88,1,0,-.96,H,D,2,1);for(let N=0;N<4;N++){const T=new b(new Le(.26,.32,.74,7),M);T.position.set(-3.8+N*.72,-1.03,H+N%2*.42),P.add(T)}}X(P,9.6,.14,.08,0,-.65,-56.2,E,4,.2)}{const P=s.ORLOP;Te(P,0,-4.2,-72,-56,16.4,4.8,z,h,h,"ORLOP",{closeFwd:!0,lampSpacing:12}),Te(P,0,-4.2,-56,54,18.8,4.8,z,h,h,"ORLOP",{closeAft:!0,lampSpacing:14}),[-64,-48,-32,-16,0,16].forEach((N,T)=>{const le=T===0?5.1:6,ae=T===0?16.4:18.8;for(const ue of[-le,0,le]){const me=new b(new Le(2.1,2.1,6,12),h);me.rotation.x=Math.PI/2,me.position.set(ue,-1.65,N),P.add(me);for(const ke of[-.86,.86]){const Ie=new b(new Mt(.98,1.12),y);Ie.position.set(ue+ke,-3.15,N-3.04),P.add(Ie)}}X(P,ae-1.2,.14,1.3,0,-.5,N-4.2,z,8,1),_e(P,-ae*.5,ae*.5,-4.2,4.8,N+8,-1.8,1.8,h),a.push(new L(0,-1.8,N-4.4))});for(const N of[-1,1]){X(P,4,1.3,18,N*4.6,-3.55,40,z,4,1);for(const T of[33,37.5,42,46.5]){const le=new b(new Le(1.38,1.48,5.6,10),h);le.position.set(N*4.6,-.4,T),P.add(le);const ae=new b(new Le(1.52,1.52,.28,10),R);ae.position.set(N*4.6,2.45,T),P.add(ae)}}}const Me={};Object.entries(s).forEach(([P,H])=>{Me[P]=Ic(H,[]),H.visible=!1});const Re=["BOAT","A","B","C","D","E","F","G","ORLOP"],K={BOAT:18.5,A:15.4,B:12.6,C:9.8,D:7,E:4.2,F:1.4,G:-1.4,ORLOP:-4.2};function Se(P,H,N){const T=Math.abs(N.x)<13.8&&N.z>-115&&N.z<105&&N.y<22.8;if(H==="freefly"&&!T){for(const ae of Re)s[ae].visible=ae==="BOAT"||ae==="A";return}let le=Re.indexOf(P);if(H==="freefly"||le<0){let ae=1/0;le=0,Re.forEach((ue,me)=>{const ke=Math.abs(N.y-(K[ue]+1.4));ke<ae&&(ae=ke,le=me)})}for(let ae=0;ae<Re.length;ae++)s[Re[ae]].visible=Math.abs(ae-le)<=1}return{interiorRoot:n,deckGroups:s,interiorWalkSurfaces:o,interiorWallColliders:r,interiorLampPositions:a,deckBatchStats:Me,updateVisibility:Se}}function C0(i,e,t,n,s,o,r){const a=Ne(s,{map:n.officerCoat,grimeStrength:.1}),c=Ne(s,{color:14461060,grimeStrength:.08}),l=Ne(s,{color:15789280,grimeStrength:.08}),u=Ne(s,{color:1447964,grimeStrength:.12}),d=Ne(s,{map:n.brassMetal,emissive:1971718,nightEmissive:3153928}),f=Ne(s,{color:16765030,emissive:7226380,nightEmissive:16758840,unlit:!0});function m(de=1){const ye=new st;ye.scale.setScalar(de),ye.add(new b(new Le(.09,.11,.08,6),d));const Ke=new b(new Le(.072,.072,.17,6),f);Ke.position.y=.125,ye.add(Ke);const B=new b(new zn(.11,.09,6),d);B.position.y=.245,ye.add(B);for(let he=0;he<4;he++){const F=he*Math.PI/2,q=new b(new re(.015,.19,.015),d);q.position.set(Math.cos(F)*.086,.125,Math.sin(F)*.086),ye.add(q)}return ye}const _=new st;t.add(_);const x=new b(new re(.13,.13,.44),a);x.position.set(.25,-.22,-.34),x.rotation.set(.16,-.14,-.1),_.add(x);for(const de of[-.07,-.12]){const ye=new b(new re(.138,.138,.022),d);ye.position.set(.23,-.19,-.43+de),ye.rotation.set(.16,-.14,-.1),_.add(ye)}const p=new b(new re(.085,.085,.1),c);p.position.set(.21,-.15,-.57),_.add(p);const h=m(.84);h.position.set(.21,-.36,-.59),_.add(h);const y=new st;e.add(y);const E=new b(new re(.46,.66,.26),a);E.position.y=1.15,y.add(E);const w=new b(new re(.48,.28,.28),a);w.position.y=.72,y.add(w);const D=new b(new re(.23,.25,.23),c);D.position.y=1.62,y.add(D);const R=new b(new Le(.14,.135,.07,8),a);R.position.y=1.73,y.add(R);const C=new b(new Le(.175,.145,.075,8),l);C.position.y=1.79,y.add(C);const I=new b(new re(.18,.028,.12),u);I.position.set(0,1.71,-.14),I.rotation.x=.22,y.add(I);const A=new b(new re(.05,.05,.02),d);A.position.set(0,1.75,-.145),y.add(A);function M(de,ye,Ke,B,he,F){const q=new st;q.position.y=he;const ve=new b(new re(de,ye,Ke),B);return ve.position.y=F,q.add(ve),q}const U=M(.17,.74,.18,u,.74,-.37);U.position.x=-.13,y.add(U);const G=M(.17,.74,.18,u,.74,-.37);G.position.x=.13,y.add(G);const z=M(.14,.62,.14,a,1.44,-.28);z.position.x=-.31,y.add(z);const se=M(.14,.62,.14,a,1.44,-.28);se.position.x=.31,y.add(se);const X=m(1);X.position.set(0,-.78,-.1),se.add(X);const j=[];o.forEach(de=>{const ye=de.isDummy?4:12;for(let Ke=0;Ke<ye;Ke++)j.push({origin:de.position.clone(),isDummy:de.isDummy,age:Ke/ye,speed:de.isDummy?.16+Math.random()*.05:.11+Math.random()*.035,driftX:(Math.random()-.5)*4.5,frameSeed:Math.floor(Math.random()*8)})});const ne=j.length,W=new Mt(1,1),_e=new Float32Array(ne),Ae=new Float32Array(ne),Te=new Float32Array(ne*3);for(let de=0;de<ne;de++){const ye=j[de];_e[de]=ye.frameSeed,Ae[de]=ye.isDummy?.25:.72;const Ke=ye.isDummy?[.85,.88,.92]:[.36,.34,.32];Te[de*3]=Ke[0],Te[de*3+1]=Ke[1],Te[de*3+2]=Ke[2]}const Fe=new fs(_e,1),We=new fs(Ae,1);W.setAttribute("aFrame",Fe),W.setAttribute("aAlpha",We),W.setAttribute("aTint",new fs(Te,3));const te=new Zt({uniforms:{uMap:{value:n.fxCoalSmoke},uNightMix:s.uNightMix,uFogColor:s.uFogColor,uFogDensity:s.uFogDensity},vertexShader:`
      attribute float aFrame;
      attribute float aAlpha;
      attribute vec3 aTint;
      varying vec2 vUv;
      varying float vAlpha;
      varying vec3 vTint;
      varying float vFogDepth;

      void main() {
        vUv = vec2((uv.x + aFrame) / 8.0, uv.y);
        vAlpha = aAlpha;
        vTint = aTint;
        vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
        vFogDepth = -mvPos.z;
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      uniform float uNightMix;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec2 vUv;
      varying float vAlpha;
      varying vec3 vTint;
      varying float vFogDepth;

      void main() {
        vec4 tex = texture2D(uMap, vUv);
        float a = tex.a * vAlpha;
        if (a < 0.08) discard;
        vec3 col = tex.rgb * vTint * mix(1.0, 0.32, uNightMix);
        float fogFactor = clamp(1.0 - exp(-uFogDensity * uFogDensity * vFogDepth * vFogDepth), 0.0, 0.92);
        col = mix(col, uFogColor, fogFactor);
        gl_FragColor = vec4(col, a);
      }
    `,transparent:!0,depthWrite:!1,side:tt}),fe=new fa(W,te,ne);fe.frustumCulled=!1,e.add(fe);const De=Ne(s,{map:n.fxWakeFoam,repeatX:1,repeatY:7,transparent:!0,opacity:.76,depthWrite:!1,side:tt,grimeStrength:0,emissive:1450536,nightEmissive:33e4}),Me=new Mt(34,175,4,12);Me.rotateX(-Math.PI/2);const Re=Me.attributes.position;for(let de=0;de<Re.count;de++){const ye=(Re.getZ(de)+87.5)/175;Re.setX(de,Re.getX(de)*(.45+ye*1.15))}Me.computeVertexNormals();const K=new b(Me,De);K.position.set(0,.26,212),e.add(K);const Se=Ne(s,{map:n.fxWakeFoam,repeatX:1,repeatY:10,transparent:!0,opacity:.72,depthWrite:!1,side:tt,grimeStrength:0,emissive:1582638,nightEmissive:330258}),P=[],H=[],N=[];for(let de=0;de<2;de++){const ye=de===0?1:-1,Ke=P.length/3,B=24;for(let he=0;he<=B;he++){const F=-134+264*he/B,q=ht(F,.5),ve=2.4+Math.max(0,(F+134)/264)*5.8;P.push(ye*(q-.1),.34,F),H.push(.15,he/B),P.push(ye*(q+ve),.18,F),H.push(.95,he/B)}for(let he=0;he<B;he++){const F=Ke+he*2,q=Ke+he*2+1,ve=Ke+(he+1)*2+1,pe=Ke+(he+1)*2;N.push(F,q,pe,q,ve,pe)}}const T=new Ft;T.setAttribute("position",new _t(P,3)),T.setAttribute("uv",new _t(H,2)),T.setIndex(N),T.computeVertexNormals(),e.add(new b(T,Se));const le=18,ae=Ne(s,{map:n.bowSprayFx,transparent:!0,opacity:.78,depthWrite:!1,side:tt,grimeStrength:0,emissive:2240568,nightEmissive:396052}),ue=new fa(new Mt(1,1),ae,le);ue.frustumCulled=!1,e.add(ue);const me=[];for(let de=0;de<le;de++)me.push({signX:de%2===0?1:-1,age:de/le,speed:.42+de%5*.07,zOff:de%7*2.8});const ke=Ne(s,{map:n.bowSprayFx,color:16054524,transparent:!0,opacity:.85,depthWrite:!1,side:tt,grimeStrength:0,emissive:3817542,nightEmissive:1448996}),Ie=new Mt(1,1),v=[];for(let de=0;de<10;de++){const ye=new b(Ie,ke);ye.visible=!1,ye.frustumCulled=!1,e.add(ye),v.push({mesh:ye,age:2,origin:new L,driftX:(de%3-1)*1.4})}function g(de){v.forEach((ye,Ke)=>{ye.origin.copy(de),ye.age=-(Ke*.16),ye.mesh.visible=!1})}const O=new st;O.position.set(42,-2.5,-218);const J=Ne(s,{map:n.icebergIce,repeatX:2,repeatY:2,grimeBaseY:-2,grimeHeight:4.5,grimeStrength:.22,emissive:264724,nightEmissive:858924}),Q=new b(new zn(22,31,6),J);Q.position.set(0,14,0),Q.scale.set(1.3,1,.9),Q.rotation.y=.4,O.add(Q);const ee=new b(new zn(16,22,5),J);ee.position.set(-16,9.5,6),ee.rotation.set(.08,1.1,.14),O.add(ee);const we=new b(new Or(15,0),J);we.position.set(14,5.2,-5),we.scale.set(1.5,.62,1.15),O.add(we),O.visible=!1,i.add(O);const ie=new Zt({uniforms:{uNightMix:s.uNightMix,uColor:{value:new it(16757830)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uNightMix;
      uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float fade = pow(vUv.y, 1.6) * (1.0 - abs(vUv.x - 0.5) * 0.4);
        float alpha = fade * 0.22 * uNightMix;
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:Bo,side:tt}),ge=[],Ge=new zn(1.75,2.8,7,1,!0);r.forEach(de=>{const ye=Ge.clone();ye.translate(de.x,de.y-1.38,de.z),ge.push(ye)}),Ge.dispose();let oe=null;if(ge.length>0){const de=Lc(ge,!1);ge.forEach(ye=>ye.dispose()),oe=new b(de,ie),oe.frustumCulled=!1,e.add(oe)}function be(de,ye){if(!de)return;const Ke=de.geometry.attributes.position;for(let B=0;B<Ke.count;B++){const he=Ke.getX(B),F=Math.max(0,(he+3.2)/6.4);Ke.setZ(B,Math.sin(ye*5.2-F*4.5)*.42*F)}Ke.needsUpdate=!0}const Oe=new nn,qe=new L;function ze(de,ye,Ke,B,he,F={}){const q=typeof F.engineSpeedFactor=="number"?F.engineSpeedFactor:1,ve=.35+Math.abs(q)*.75;for(let Ue=0;Ue<ne;Ue++){const Ce=j[Ue];Ce.age+=de*Ce.speed*ve,Ce.age>=1&&(Ce.age-=1);const Qe=Ce.age,St=Ce.isDummy?Qe*11:Math.pow(Qe,.72)*19.5,rt=Ce.isDummy?Qe*26:Qe*(24+Math.max(.1,q)*52),wt=Ce.driftX*Qe+Math.sin(ye*.8+Ce.frameSeed)*1.4*Qe;Oe.position.set(Ce.origin.x+wt,Ce.origin.y+St,Ce.origin.z+rt),Oe.quaternion.copy(B.quaternion);const Gt=Ce.isDummy?2.8+Qe*7.2:5.2+Qe*18;Oe.scale.set(Gt,Gt,1),Oe.updateMatrix(),fe.setMatrixAt(Ue,Oe.matrix);const At=Math.min(1,Qe*5.5),Pt=Math.pow(Math.max(0,1-Qe),1.35);Ae[Ue]=At*Pt*(Ce.isDummy?.28:.48+Math.abs(q)*.34),_e[Ue]=Math.floor((Ce.frameSeed+Qe*10)%8)}fe.instanceMatrix.needsUpdate=!0,We.needsUpdate=!0,Fe.needsUpdate=!0;for(let Ue=0;Ue<v.length;Ue++){const Ce=v[Ue];if(Ce.age<1.2)if(Ce.age+=de*.85,Ce.age>=0&&Ce.age<1.15){Ce.mesh.visible=!0;const Qe=Ce.age/1.15;Ce.mesh.position.set(Ce.origin.x+Ce.driftX*Qe,Ce.origin.y+Qe*9.5,Ce.origin.z+Qe*14),Ce.mesh.quaternion.copy(B.quaternion);const St=2+Qe*7.8;Ce.mesh.scale.set(St,St,1)}else Ce.mesh.visible=!1;else Ce.mesh.visible=!1}De.uniforms.uUvOffset.value.y-=de*.55*q,Se.uniforms.uUvOffset.value.y-=de*.72*q;const pe=Math.abs(q)>.12;if(ue.visible=pe,pe){for(let Ue=0;Ue<le;Ue++){const Ce=me[Ue];Ce.age+=de*Ce.speed*Math.max(.25,Math.abs(q)),Ce.age>=1&&(Ce.age-=1);const Qe=Ce.age,St=-133.5+Ce.zOff+Qe*18,rt=ht(St,1);Oe.position.set(Ce.signX*(rt+.5+Qe*4.8),.4+Math.sin(Qe*Math.PI)*(3.6-Ke*2),St),Oe.quaternion.copy(B.quaternion);const wt=(1.8+Qe*4.2)*(1-Ke*.45);Oe.scale.set(wt,wt,1),Oe.updateMatrix(),ue.setMatrixAt(Ue,Oe.matrix)}ue.instanceMatrix.needsUpdate=!0}if(oe&&(oe.visible=Ke>.03),F.propellers)for(const Ue of F.propellers)Ue.mesh.rotation.z+=de*Ue.speed*q;if(F.rotatingVents)for(let Ue=0;Ue<F.rotatingVents.length;Ue+=4){const Ce=F.rotatingVents[Ue];Ce.head.rotation.y=Ce.baseRot+Math.sin(ye*.35+Ce.phase)*.16}const Ee=he.lanternOn!==!1;f.uniforms.uColor.value.setHex(Ee?16765030:2500652),f.uniforms.uEmissive.value.setHex(Ee?7226380:0),f.uniforms.uNightEmissive.value.setHex(Ee?16758840:0),O.visible=Ke>.08,O.visible&&(O.position.y=-2.5+Math.sin(ye*.45)*.25),be(F.whiteStarFlag,ye),be(F.redEnsign,ye+1.4);const Ye=he.isMoving?1:0,Je=ye*(he.isSprinting?10.5:7);if(_.visible=he.mode==="walk"&&!he.thirdPerson&&!he.binocularActive,y.visible=he.thirdPerson||he.mode==="freefly",_.visible&&(_.position.x=Math.sin(Je*.5)*.015*Ye,_.position.y=Math.abs(Math.cos(Je*.5))*-.02*Ye,h.rotation.z=Math.sin(ye*2.4)*.04+Math.cos(Je*.5)*.09*Ye,h.rotation.x=Math.sin(Je*.5)*.07*Ye),y.visible){y.position.set(he.playerPos.x,he.playerPos.y-1.65,he.playerPos.z),y.rotation.y=he.playerYaw;const Ue=Math.sin(Je)*.48*Ye;U.rotation.x=Ue,G.rotation.x=-Ue,z.rotation.x=-Ue*.75,se.rotation.x=.25+Ue*.3,X.rotation.x=-.25-Ue*.2}return _.visible?h.getWorldPosition(qe):X.getWorldPosition(qe),qe}return{fpRig:_,tpRig:y,icebergGroup:O,triggerWhistleSteam:g,update:ze}}const Ot=1.65,br=19.3,ln=18.5,un=15.4,qa=12.6,P0=7,D0=4.2,L0=1.4,I0=-1.4,Za=-4.2,U0=[{id:"boat-deck",label:"1 · BOAT DECK",mode:"walk",deck:"BOAT",pos:[9.8,ln+Ot,-45.5],yaw:.1,pitch:.01},{id:"wheelhouse",label:"2 · WHEELHOUSE",mode:"walk",deck:"BRIDGE",pos:[0,br+Ot,-71.8],yaw:0,pitch:-.04},{id:"a-deck",label:"3 · A-DECK PROM",mode:"walk",deck:"A",pos:[12,un+Ot,-24],yaw:Math.PI-.04,pitch:0},{id:"forecastle",label:"4 · BOW FORECASTLE",mode:"walk",deck:"FORECASTLE",pos:[4.2,tn(-112)+Ot,-112],yaw:.15,pitch:-.08},{id:"grand-staircase",label:"5 · GRAND STAIRCASE",mode:"walk",deck:"A",pos:[0,un+Ot,-29.4],yaw:0,pitch:.22},{id:"lounge",label:"6 · 1ST-CLASS LOUNGE",mode:"walk",deck:"A",pos:[0,un+Ot,-18],yaw:Math.PI,pitch:-.02},{id:"millionaire",label:"7 · PARLOUR HALL (B)",mode:"walk",deck:"B",pos:[0,qa+Ot,-20],yaw:Math.PI,pitch:-.04},{id:"cafe-parisien",label:"8 · CAFÉ PARISIEN (B)",mode:"walk",deck:"B",pos:[6.8,qa+Ot,51.5],yaw:Math.PI,pitch:-.05},{id:"dining-saloon",label:"9 · DINING SALOON (D)",mode:"walk",deck:"D",pos:[2.4,P0+Ot,-26.8],yaw:Math.PI+.12,pitch:-.04},{id:"scotland-road",label:"10 · SCOTLAND RD (E)",mode:"walk",deck:"E",pos:[-9,D0+Ot,-18],yaw:Math.PI,pitch:-.02},{id:"turkish-pool",label:"11 · BATHS & POOL (F)",mode:"walk",deck:"F",pos:[-2.4,L0+Ot,19.6],yaw:Math.PI-.34,pitch:-.14},{id:"mail-squash",label:"12 · MAIL & SQUASH (G)",mode:"walk",deck:"G",pos:[0,I0+Ot,-73],yaw:0,pitch:-.06},{id:"boiler-room-6",label:"13 · BOILER ROOM 6",mode:"walk",deck:"ORLOP",pos:[0,Za+Ot,-70.4],yaw:Math.PI,pitch:.02},{id:"engine-room",label:"14 · ENGINE ROOM",mode:"walk",deck:"ORLOP",pos:[0,Za+Ot,29],yaw:Math.PI,pitch:.14},{id:"poop-deck",label:"15 · STERN POOP",mode:"walk",deck:"POOP",pos:[4.8,tn(106)+Ot,106],yaw:Math.PI+.18,pitch:-.06},{id:"profile",label:"16 · FULL SHIP CAM",mode:"freefly",pos:[220,28,6],lookAt:[0,17.5,-2]}];function F0(i,e,t,n,s={}){const o=new Set,r="ontouchstart"in window||navigator.maxTouchPoints>0;r&&document.body.classList.add("is-touch");const a=[...n,{minX:-15.35,maxX:15.35,minZ:-75.25,maxZ:-70.45,yStart:br,yEnd:br,zStart:-75.25,zEnd:-70.45,isRamp:!1,deck:"BRIDGE"},{minZ:-75.4,maxZ:-69.9,yFn:()=>ln,minXFn:v=>-(ht(v,ln)-.65),maxXFn:v=>ht(v,ln)-.65,deck:"BOAT"},{minZ:63.9,maxZ:67.6,yFn:()=>ln,minXFn:v=>-(ht(v,ln)-.65),maxXFn:v=>ht(v,ln)-.65,deck:"BOAT"},{minZ:-70.1,maxZ:64.1,yFn:()=>ln,minXFn:v=>-(ht(v,ln)-.65),maxXFn:()=>-7.9,deck:"BOAT"},{minZ:-70.1,maxZ:64.1,yFn:()=>ln,minXFn:()=>7.9,maxXFn:v=>ht(v,ln)-.65,deck:"BOAT"},{minZ:-75.4,maxZ:-69.9,yFn:()=>un,minXFn:v=>-(ht(v,un)-.65),maxXFn:v=>ht(v,un)-.65,deck:"A"},{minZ:63.9,maxZ:72.9,yFn:()=>un,minXFn:v=>-(ht(v,un)-.65),maxXFn:v=>ht(v,un)-.65,deck:"A"},{minZ:-70.1,maxZ:64.1,yFn:()=>un,minXFn:v=>-(ht(v,un)-.65),maxXFn:()=>-9.9,deck:"A"},{minZ:-70.1,maxZ:64.1,yFn:()=>un,minXFn:()=>9.9,maxXFn:v=>ht(v,un)-.65,deck:"A"},{minZ:-96,maxZ:-74.6,yFn:v=>12.6+On(v),minXFn:v=>-(ht(v,12.6)-.72),maxXFn:v=>ht(v,12.6)-.72,deck:"FWD_WELL"},{minZ:-132.5,maxZ:-95.8,yFn:v=>tn(v)-.06,minXFn:v=>-(ht(v,15.2)-.75),maxXFn:v=>ht(v,15.2)-.75,deck:"FORECASTLE"},{minZ:72.4,maxZ:97,yFn:v=>12.6+On(v),minXFn:v=>-(ht(v,12.6)-.72),maxXFn:v=>ht(v,12.6)-.72,deck:"AFT_WELL"},{minZ:96.8,maxZ:132,yFn:v=>tn(v)-.06,minXFn:v=>-(ht(v,15)-.75),maxXFn:v=>ht(v,15)-.75,deck:"POOP"}],c={mode:"walk",thirdPerson:!1,nightMode:!1,lanternOn:!0,binocularActive:!1,leaningOnRail:!1,flyFast:!1,currentDeck:"BOAT",footY:ln,playerPos:new L(9.8,ln+Ot,-45.5),playerYaw:.1,playerPitch:.01,flyPos:new L(92,21,-192),flyYaw:0,flyPitch:0,isMoving:!1,isSprinting:!1,menuOpen:!1};i.rotation.order="YXZ";const l=new L,u=new L,d=new L,f=new L;function m(v,g){const O=new L(...v),J=new L(...g),Q=new L().subVectors(J,O).normalize(),ee=Math.atan2(-Q.x,-Q.z),we=Math.asin(Math.max(-.98,Math.min(.98,Q.y)));return{pos:O,yaw:ee,pitch:we}}const _=document.getElementById("debug-menu"),x=document.getElementById("dbg-list"),p=document.getElementById("dbg-status"),h=document.getElementById("btn-freecam"),y=document.getElementById("btn-time"),E=document.getElementById("btn-view"),w=document.getElementById("btn-decks"),D=document.getElementById("btn-close-menu"),R=document.getElementById("btn-lantern"),C=document.getElementById("freecam-vert"),I=document.getElementById("btn-fly-up"),A=document.getElementById("btn-fly-down"),M=document.getElementById("btn-fly-fast"),U=document.getElementById("joy-knob");function G(){const v=c.mode==="freefly";if(h&&(h.textContent=v?"WALK":"FREE CAM",h.classList.toggle("active",v)),C&&C.classList.toggle("hidden",!v),M&&M.classList.toggle("active",c.flyFast),y&&(y.textContent=c.nightMode?"NIGHT":"NOON",y.classList.toggle("active",c.nightMode)),E&&(E.textContent=c.thirdPerson?"3RD":"1ST",E.classList.toggle("active",c.thirdPerson&&!v)),R&&R.classList.toggle("active",c.lanternOn),p){const g=c.nightMode?"ACT 2: MIDNIGHT":"ACT 1: NOON",O=v?"FREE-CAM DRONE":`DECK: ${c.currentDeck}`;p.textContent=`${g} · ${O}`}}function z(v){if(c.binocularActive=!1,c.leaningOnRail=!1,s.onBinocularChange&&s.onBinocularChange(!1),v.mode==="walk")c.mode="walk",c.currentDeck=v.deck||"BOAT",c.footY=v.pos[1]-Ot,c.playerPos.set(...v.pos),c.playerYaw=v.yaw,c.playerPitch=v.pitch;else{c.mode="freefly";const g=m(v.pos,v.lookAt);c.flyPos.copy(g.pos),c.flyYaw=g.yaw,c.flyPitch=g.pitch}G()}function se(v){c.menuOpen=typeof v=="boolean"?v:!c.menuOpen,_&&_.classList.toggle("hidden",!c.menuOpen),c.menuOpen&&document.pointerLockElement&&document.exitPointerLock(),G()}function X(v){c.nightMode=typeof v=="boolean"?v:!c.nightMode,s.onNightToggle&&s.onNightToggle(c.nightMode),G()}function j(){c.mode==="freefly"&&(c.mode="walk"),c.thirdPerson=!c.thirdPerson,G()}function ne(){c.binocularActive=!1,s.onBinocularChange&&s.onBinocularChange(!1),c.mode==="walk"?(c.mode="freefly",c.flyPos.copy(c.playerPos),c.flyPos.y+=1.4,c.flyYaw=c.playerYaw,c.flyPitch=c.playerPitch):c.mode="walk",G()}function W(){c.lanternOn=!c.lanternOn,s.onLanternToggle&&s.onLanternToggle(c.lanternOn),G()}const _e=(v,g)=>{v&&v.addEventListener("click",O=>{O.stopPropagation(),g()})};_e(h,ne),_e(y,()=>X()),_e(E,j),_e(w,()=>se()),_e(D,()=>se(!1)),_e(R,W),_e(M,()=>{c.flyFast=!c.flyFast,G()});let Ae=!1,Te=!1;const Fe=(v,g)=>{if(!v)return;v.addEventListener("pointerdown",J=>{J.stopPropagation(),g(!0),v.classList.add("active")});const O=()=>{g(!1),v.classList.remove("active")};v.addEventListener("pointerup",O),v.addEventListener("pointercancel",O),v.addEventListener("pointerleave",O)};Fe(I,v=>Ae=v),Fe(A,v=>Te=v),x&&(x.innerHTML="",U0.forEach(v=>{const g=document.createElement("button");g.className="dbg-btn",g.textContent=v.label,g.addEventListener("click",()=>{z(v),se(!1)}),x.appendChild(g)})),window.addEventListener("keydown",v=>{const g=v.code;if(g==="KeyM")return se();if(g==="KeyT")return X();if(g==="KeyV")return j();if(g==="KeyF")return ne();if(g==="KeyL")return W();if(g==="KeyE"){c.mode==="walk"&&s.onInteract?s.onInteract():o.add(g);return}if(g==="Escape"){if(c.binocularActive){c.binocularActive=!1,s.onBinocularChange&&s.onBinocularChange(!1);return}if(c.menuOpen)return se(!1)}o.add(g)}),window.addEventListener("keyup",v=>o.delete(v.code));let We=!1,te=0,fe=0;e.addEventListener("mousedown",v=>{if(!c.menuOpen&&(We=!0,te=v.clientX,fe=v.clientY,e.requestPointerLock))try{e.requestPointerLock()}catch{}}),window.addEventListener("mouseup",()=>{We=!1}),window.addEventListener("mousemove",v=>{if(c.menuOpen)return;let g=0,O=0;if(document.pointerLockElement===e)g=v.movementX,O=v.movementY;else if(We)g=v.clientX-te,O=v.clientY-fe,te=v.clientX,fe=v.clientY;else return;const J=c.binocularActive?9e-4:.0024;c.mode==="walk"?(c.playerYaw-=g*J,c.playerPitch=Math.max(-1.35,Math.min(1.35,c.playerPitch-O*J))):(c.flyYaw-=g*J,c.flyPitch=Math.max(-1.45,Math.min(1.45,c.flyPitch-O*J)))});let De=null,Me=null;const Re={x:0,y:0},K={x:0,y:0},Se={x:0,y:0};function P(v,g){U&&(U.style.transform=`translate3d(${(v*30).toFixed(1)}px, ${(g*30).toFixed(1)}px, 0)`)}e.addEventListener("touchstart",v=>{if(!c.menuOpen)for(const g of v.changedTouches)g.clientX<window.innerWidth*.45&&De===null?(De=g.identifier,Re.x=g.clientX,Re.y=g.clientY,K.x=0,K.y=0,P(0,0)):Me===null&&(Me=g.identifier,Se.x=g.clientX,Se.y=g.clientY)},{passive:!0}),e.addEventListener("touchmove",v=>{if(!c.menuOpen){for(const g of v.changedTouches)if(g.identifier===De){const O=g.clientX-Re.x,J=g.clientY-Re.y,Q=Math.hypot(O,J),ee=40,we=Math.min(Q,ee),ie=Q>3?O/Q*(we/ee):0,ge=Q>3?J/Q*(we/ee):0;K.x=ie,K.y=ge,P(ie,ge)}else if(g.identifier===Me){const O=g.clientX-Se.x,J=g.clientY-Se.y;Se.x=g.clientX,Se.y=g.clientY;const Q=c.binocularActive?.002:.0056;c.mode==="walk"?(c.playerYaw-=O*Q,c.playerPitch=Math.max(-1.35,Math.min(1.35,c.playerPitch-J*Q))):(c.flyYaw-=O*Q,c.flyPitch=Math.max(-1.45,Math.min(1.45,c.flyPitch-J*Q)))}}},{passive:!0});const H=v=>{for(const g of v.changedTouches)g.identifier===De?(De=null,K.x=0,K.y=0,P(0,0)):g.identifier===Me&&(Me=null)};e.addEventListener("touchend",H,{passive:!0}),e.addEventListener("touchcancel",H,{passive:!0});const N=document.getElementById("rotate-overlay"),T=document.getElementById("btn-force-landscape");function le(v){if(!N)return;const g=!v&&r&&window.innerHeight>window.innerWidth;N.classList.toggle("hidden",!g)}T&&T.addEventListener("click",async()=>{try{document.documentElement.requestFullscreen&&await document.documentElement.requestFullscreen(),screen.orientation&&screen.orientation.lock&&await screen.orientation.lock("landscape")}catch{}});function ae(v,g,O){let J=null,Q=c.currentDeck,ee=1/0;for(let we=0;we<a.length;we++){const ie=a[we];if(g<ie.minZ||g>ie.maxZ)continue;const ge=ie.minXFn?ie.minXFn(g):ie.minX,Ge=ie.maxXFn?ie.maxXFn(g):ie.maxX;if(v<ge||v>Ge)continue;let oe;if(ie.yFn)oe=ie.yFn(g);else if(ie.isRamp){const qe=ie.zEnd-ie.zStart,ze=Math.abs(qe)>.001?Math.max(0,Math.min(1,(g-ie.zStart)/qe)):0;oe=ie.yStart+(ie.yEnd-ie.yStart)*ze}else oe=ie.yStart;const be=oe-O;if(be>.58||be<-.88)continue;const Oe=Math.abs(be)-(ie.isRamp?.04:0);Oe<ee&&(ee=Oe,J=oe,Q=ie.isRamp?Math.abs(oe-ie.yEnd)<Math.abs(oe-ie.yStart)?ie.toZone||ie.deck:ie.fromZone||ie.deck:ie.deck)}return J!==null?{y:J,deck:Q}:null}function ue(v,g,O){const Q=O+.28,ee=O+1.68;let we=v,ie=g;for(let ge=0;ge<2;ge++)for(let Ge=0;Ge<t.length;Ge++){const oe=t[Ge];if(!(oe.maxY<=Q||oe.minY>=ee)&&we+.35>oe.minX&&we-.35<oe.maxX&&ie+.35>oe.minZ&&ie-.35<oe.maxZ){const be=we+.35-oe.minX,Oe=oe.maxX-(we-.35),qe=ie+.35-oe.minZ,ze=oe.maxZ-(ie-.35),de=Math.min(be,Oe,qe,ze);de===be?we=oe.minX-.35:de===Oe?we=oe.maxX+.35:de===qe?ie=oe.minZ-.35:ie=oe.maxZ+.35}}return[we,ie]}function me(v,g){const O=c.playerPos.x,J=c.playerPos.z,Q=c.footY,[ee,we]=ue(v,g,Q);let ie=ae(ee,we,Q),ge=ee,Ge=we;if(!ie){const[be,Oe]=ue(v,J,Q),qe=ae(be,Oe,Q);if(qe)ie=qe,ge=be,Ge=Oe;else{const[ze,de]=ue(O,g,Q),ye=ae(ze,de,Q);ye?(ie=ye,ge=ze,Ge=de):(ge=O,Ge=J,ie={y:Q,deck:c.currentDeck})}}c.footY=ie.y,ie.deck&&ie.deck!==c.currentDeck&&(c.currentDeck=ie.deck,G());const oe=c.leaningOnRail?Ot-.34:Ot;c.playerPos.set(ge,c.footY+oe,Ge)}function ke(v,g){me(c.playerPos.x+v,c.playerPos.z+g)}function Ie(v){const g=(o.has("KeyW")||o.has("ArrowUp")?1:0)-(o.has("KeyS")||o.has("ArrowDown")?1:0)-K.y,O=(o.has("KeyD")||o.has("ArrowRight")?1:0)-(o.has("KeyA")||o.has("ArrowLeft")?1:0)+K.x,J=(o.has("Space")||o.has("KeyE")||Ae?1:0)-(o.has("KeyC")||o.has("KeyQ")||Te?1:0);if(c.isSprinting=o.has("ShiftLeft")||o.has("ShiftRight")||c.flyFast,c.mode==="walk"){const Q=c.isSprinting?7.8:4.8;l.set(-Math.sin(c.playerYaw),0,-Math.cos(c.playerYaw)),u.set(Math.cos(c.playerYaw),0,-Math.sin(c.playerYaw)),d.set(0,0,0).addScaledVector(l,g).addScaledVector(u,O);const ee=d.lengthSq();if(c.isMoving=ee>.008&&!c.binocularActive,c.isMoving){c.leaningOnRail&&(c.leaningOnRail=!1);const we=Math.min(1,Math.sqrt(ee));d.normalize().multiplyScalar(Q*we*v);const ie=d.length(),ge=Math.max(1,Math.ceil(ie/.18)),Ge=d.x/ge,oe=d.z/ge;for(let be=0;be<ge;be++)me(c.playerPos.x+Ge,c.playerPos.z+oe)}else me(c.playerPos.x,c.playerPos.z);c.thirdPerson&&!c.binocularActive?(f.set(Math.sin(c.playerYaw)*Math.cos(c.playerPitch),-Math.sin(c.playerPitch),Math.cos(c.playerYaw)*Math.cos(c.playerPitch)),i.position.copy(c.playerPos),i.position.y+=.26,i.position.addScaledVector(f,2.55),i.rotation.set(c.playerPitch,c.playerYaw,0,"YXZ")):(i.position.copy(c.playerPos),i.rotation.set(c.playerPitch,c.playerYaw,0,"YXZ"))}else{const Q=c.isSprinting?82:28;l.set(-Math.sin(c.flyYaw)*Math.cos(c.flyPitch),Math.sin(c.flyPitch),-Math.cos(c.flyYaw)*Math.cos(c.flyPitch)),u.set(Math.cos(c.flyYaw),0,-Math.sin(c.flyYaw)),d.set(0,0,0).addScaledVector(l,g).addScaledVector(u,O),d.y+=J,c.isMoving=!1;const ee=d.lengthSq();if(ee>.001){const we=Math.min(1,Math.sqrt(ee));d.normalize().multiplyScalar(Q*we*v),c.flyPos.add(d);const ie=Math.abs(c.flyPos.x)<13.5&&c.flyPos.z>-110&&c.flyPos.z<85;c.flyPos.y=Math.max(ie?-3.6:1.5,Math.min(280,c.flyPos.y))}i.position.copy(c.flyPos),i.rotation.set(c.flyPitch,c.flyYaw,0,"YXZ")}}return G(),{state:c,update:Ie,stepWalkVector:ke,applyPreset:z,toggleNight:X,toggleThirdPerson:j,toggleFreeFly:ne,toggleLantern:W,toggleMenu:se,checkOrientation:le,setLookAt:m}}class N0{constructor(){this.ctx=null}ensure(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}playTelegraphBell(){const e=this.ensure();if(!e)return;const t=e.currentTime;[0,.14].forEach(n=>{[880,1760,2637].forEach((s,o)=>{const r=e.createOscillator(),a=e.createGain();r.type=o===0?"triangle":"sine",r.frequency.setValueAtTime(s,t+n),a.gain.setValueAtTime(.14/(o+1),t+n),a.gain.exponentialRampToValueAtTime(.001,t+n+.55),r.connect(a),a.connect(e.destination),r.start(t+n),r.stop(t+n+.58)})})}playSteamWhistle(){const e=this.ensure();if(!e)return;const t=e.currentTime,n=2.6;[110,138.6,164.8,220].forEach((u,d)=>{const f=e.createOscillator(),m=e.createBiquadFilter(),_=e.createGain();f.type="sawtooth",f.frequency.setValueAtTime(u*.96,t),f.frequency.linearRampToValueAtTime(u,t+.18),f.frequency.setValueAtTime(u,t+n-.35),f.frequency.linearRampToValueAtTime(u*.94,t+n),m.type="lowpass",m.frequency.setValueAtTime(520,t),_.gain.setValueAtTime(.001,t),_.gain.linearRampToValueAtTime(.075/(d*.45+1),t+.14),_.gain.setValueAtTime(.07/(d*.45+1),t+n-.45),_.gain.exponentialRampToValueAtTime(.001,t+n),f.connect(m),m.connect(_),_.connect(e.destination),f.start(t),f.stop(t+n+.05)});const s=Math.floor(e.sampleRate*n),o=e.createBuffer(1,s,e.sampleRate),r=o.getChannelData(0);for(let u=0;u<s;u++)r[u]=Math.random()*2-1;const a=e.createBufferSource();a.buffer=o;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=1800;const l=e.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.05,t+.12),l.gain.exponentialRampToValueAtTime(.001,t+n),a.connect(c),c.connect(l),l.connect(e.destination),a.start(t),a.stop(t+n)}playHelmClick(){const e=this.ensure();if(!e)return;const t=e.currentTime,n=e.createOscillator(),s=e.createGain();n.type="square",n.frequency.setValueAtTime(190,t),n.frequency.exponentialRampToValueAtTime(85,t+.07),s.gain.setValueAtTime(.09,t),s.gain.exponentialRampToValueAtTime(.001,t+.08),n.connect(s),s.connect(e.destination),n.start(t),n.stop(t+.09)}playDavitRatchet(){const e=this.ensure();if(!e)return;const t=e.currentTime;for(let n=0;n<6;n++){const s=t+n*.11,o=e.createOscillator(),r=e.createGain();o.type="triangle",o.frequency.setValueAtTime(240+n%2*40,s),o.frequency.exponentialRampToValueAtTime(95,s+.06),r.gain.setValueAtTime(.11,s),r.gain.exponentialRampToValueAtTime(.001,s+.07),o.connect(r),r.connect(e.destination),o.start(s),o.stop(s+.08)}}playDoorLatch(){const e=this.ensure();if(!e)return;const t=e.currentTime,n=e.createOscillator(),s=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(140,t),n.frequency.linearRampToValueAtTime(110,t+.18),s.gain.setValueAtTime(.07,t),s.gain.exponentialRampToValueAtTime(.001,t+.22),n.connect(s),s.connect(e.destination),n.start(t),n.stop(t+.24)}}const di=new N0;function O0(i,e,t,n){const s=new Yt(1200,20,12,0,Math.PI*2,0,Math.PI*.56),o=new Zt({uniforms:{uSkyNoon:{value:e},uSkyNight:{value:t},uNightMix:n.uNightMix,uFogColor:n.uFogColor},vertexShader:`
      varying vec2 vUv;
      varying float vElev;
      void main() {
        vUv = uv;
        vElev = normalize(position).y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uSkyNoon;
      uniform sampler2D uSkyNight;
      uniform float uNightMix;
      uniform vec3 uFogColor;
      varying vec2 vUv;
      varying float vElev;

      void main() {
        vec2 skyUv = vec2(vUv.x * 2.0, clamp(1.0 - vUv.y, 0.01, 0.99));
        vec3 noonCol = texture2D(uSkyNoon, skyUv).rgb * 1.12;
        vec3 nightCol = texture2D(uSkyNight, skyUv).rgb * 1.05;
        vec3 col = mix(noonCol, nightCol, uNightMix);
        float horizonBlend = 1.0 - smoothstep(0.0, 0.30, max(vElev, 0.0));
        col = mix(col, uFogColor, horizonBlend);
        gl_FragColor = vec4(col, 1.0);
      }
    `,side:Qt,depthWrite:!1}),r=new b(s,o);return r.position.y=-32,r.frustumCulled=!1,i.add(r),r}const Oi=[{name:"FULL AHEAD",speed:1,leverAngle:-.68},{name:"HALF AHEAD",speed:.55,leverAngle:-.34},{name:"STOP",speed:.04,leverAngle:0},{name:"FULL ASTERN",speed:-.45,leverAngle:.65}],Ws=[{label:"AMIDSHIPS (0°)",deg:0},{label:"STBD 15°",deg:15},{label:"HARD STBD 35°",deg:35},{label:"AMIDSHIPS (0°)",deg:0},{label:"PORT 15°",deg:-15},{label:"HARD PORT 35°",deg:-35}];async function B0(){const i=new URLSearchParams(window.location.search),e=i.get("qa"),t=i.get("res"),n="ontouchstart"in window||navigator.maxTouchPoints>0;let s=n?448:512,o=n?252:288;if(t&&t.includes("x")){const[F,q]=t.split("x").map(ve=>parseInt(ve,10));F>=240&&q>=180&&(s=F,o=q)}const r=document.getElementById("ps2-canvas"),a=new o0({canvas:r,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e});a.setPixelRatio(1),a.setSize(s,o,!1),a.outputColorSpace=xi,a.toneMapping=Vn;function c(){if(e)return;const F=window.innerWidth,q=window.innerHeight,ve=s/o;let pe=F,Ee=F/ve;Ee>q&&(Ee=q,pe=q*ve),r.style.width=`${Math.floor(pe)}px`,r.style.height=`${Math.floor(Ee)}px`}c();const l=new uu,u=new vn(56,s/o,.05,2800);l.add(u);const d=p0(),f=await M0();O0(l,f.skyNoon,f.skyMidnight,d),v0(l,f.oceanAtlantic,d);const m=new st;l.add(m);const{redEnsign:_,propellers:x,rudderGroup:p,hullStairRamps:h}=S0(m,f,d),{funnelMouths:y,whiteStarFlag:E,deckLampPositions:w,deckHouseColliders:D,stairRamps:R,rotatingVents:C,interactiveProps:I}=A0(m,f,d),A=[_,E,p,...x.map(F=>F.mesh),I.helmWheelMesh,...I.telegraphLevers.map(F=>F.leverPivot),...I.interactiveDoors.map(F=>F.hinge)];I.boat6Davit&&A.push(I.boat6Davit.swingGroup,...I.boat6Davit.crankWheels);for(let F=0;F<C.length;F+=4)A.push(C[F].head);const M=Ic(m,A),U=R0(m,f,d),G=[...R,...h,...U.interiorWalkSurfaces],z=[...D,...U.interiorWallColliders],se=[...w,...U.interiorLampPositions],X=C0(l,m,u,f,d,y,w);l.traverse(F=>{(F.isMesh||F.isInstancedMesh)&&(F.frustumCulled=!1)});const j=new f0(a);j.setPixelRatio(1),j.setSize(s,o),j.addPass(new h0(l,u));const ne=new Cc(_0);ne.uniforms.uResolution.value.set(s,o),j.addPass(ne);const W=document.getElementById("action-prompt"),_e=document.getElementById("telemetry-readout"),Ae=document.getElementById("binocular-overlay");let Te=0,Fe=Oi[0].leverAngle,We=0,te=0,fe=0,De=null,Me="";function Re(F){F===Me||!W||(Me=F,F?(W.textContent=F,W.classList.remove("hidden")):W.classList.add("hidden"))}function K(F,q=3){_e&&(_e.textContent=F,_e.classList.remove("hidden"),fe=q)}function Se(F){N.state.binocularActive=F,Ae&&Ae.classList.toggle("hidden",!F),u.fov=F?16:56,u.updateProjectionMatrix(),F&&K("8x BRASS BINOCULARS · SCANNING HORIZON",3)}let P=i.get("night")==="1"||e==="night"?1:0;d.uNightMix.value=P;function H(){if(N.state.binocularActive){Se(!1);return}if(N.state.leaningOnRail){N.state.leaningOnRail=!1,K("STANDING AT DECK RAIL",1.6);return}De&&De.action()}const N=F0(u,r,z,G,{onNightToggle:F=>{P=F?1:0,K(F?"ACT 2 · APRIL 14, 1912 · MIDNIGHT":"ACT 1 · APRIL 10, 1912 · NOON",2.4)},onLanternToggle:F=>{di.playHelmClick(),K(F?"BRASS LANTERN · LIT":"BRASS LANTERN · OFF",1.8)},onBinocularChange:F=>{Ae&&Ae.classList.toggle("hidden",!F),u.fov=F?16:56,u.updateProjectionMatrix()},onInteract:H});if(N.checkOrientation(e),window.addEventListener("resize",()=>{c(),N.checkOrientation(e)}),W&&W.addEventListener("click",F=>{F.stopPropagation(),H()}),P>.5&&(N.state.nightMode=!0),e){const F=document.getElementById("hud-top-bar"),q=document.getElementById("hud-bottom-right"),ve=document.getElementById("touch-joy-zone");F&&(F.style.display="none"),q&&(q.style.display="none"),ve&&(ve.style.display="none")}const T=new L,le=new L;let ae=0;function ue(){if(e||N.state.mode!=="walk"||N.state.menuOpen){De=null,Re("");return}if(N.state.binocularActive){Re("[E] LOWER BINOCULARS");return}if(N.state.leaningOnRail){Re("[E] STAND UP");return}u.getWorldDirection(T);const F=u.position;let q=null,ve=1/0;const pe=(Ee,Ye,Je,Ue,Ce)=>{le.subVectors(Ee,F);const Qe=le.length();if(Qe>Ye)return;const St=le.normalize().dot(T);if(St<Je)return;const rt=Qe*(1.35-St);rt<ve&&(ve=rt,q={label:Ue,action:Ce})};pe(I.helmPos,2.8,.55,`[E] TURN HELM (${Ws[We].label})`,()=>{We=(We+1)%Ws.length,di.playHelmClick(),K(`HELM · RUDDER ${Ws[We].label}`,3.2)});for(let Ee=0;Ee<I.telegraphLevers.length;Ee++){const Ye=I.telegraphLevers[Ee],Je=Oi[(Te+1)%Oi.length];pe(Ye.worldPos,2.8,.55,`[E] TELEGRAPH -> ${Je.name}`,()=>{Te=(Te+1)%Oi.length;const Ue=Oi[Te];di.playTelegraphBell(),K(`TELEGRAPH · ${Ue.name}`,3.4)})}if(pe(I.whistleCordPos,2.8,.5,"[E] SOUND STEAM WHISTLE",()=>{di.playSteamWhistle(),X.triggerWhistleSteam(I.whistleWorldPos),K("STEAM WHISTLE · FUNNEL 1",3)}),pe(I.binoPos,3,.55,"[E] BRASS BINOCULARS",()=>{di.playHelmClick(),Se(!0)}),I.boat6Davit){const Ee=I.boat6Davit,Ye=Ee.targetProgress<.5?"SWING BOAT #6 OUT":"HAUL BOAT #6 IN";pe(Ee.crankWorldPos,3.6,.45,`[E] ${Ye}`,()=>{Ee.targetProgress=Ee.targetProgress<.5?1:0,di.playDavitRatchet(),K(Ee.targetProgress>.5?"BOAT #6 · SWINGING OUTBOARD":"BOAT #6 · STOWING INBOARD",3)})}for(let Ee=0;Ee<I.interactiveDoors.length;Ee++){const Ye=I.interactiveDoors[Ee],Je=Ye.isOpen?"CLOSE":"OPEN";pe(Ye.worldPos,2.7,.52,`[E] ${Je} ${Ye.label}`,()=>{Ye.isOpen=!Ye.isOpen,di.playDoorLatch(),K(`${Ye.label} · ${Ye.isOpen?"OPEN":"CLOSED"}`,2)})}for(let Ee=0;Ee<I.lifebuoyPositions.length;Ee++)pe(I.lifebuoyPositions[Ee],2.4,.65,"[E] INSPECT LIFEBUOY",()=>{K('"RMS TITANIC — LIVERPOOL"',2.8)});if(!q&&(N.state.currentDeck==="BOAT"||N.state.currentDeck==="A")){const Ee=ht(N.state.playerPos.z,18.5);Math.abs(N.state.playerPos.x)>Ee-1.55&&(q={label:"[E] LEAN ON RAIL",action:()=>{N.state.leaningOnRail=!0,K("OVERLOOKING THE ATLANTIC",2.2)}})}De=q,Re(q?q.label:"")}const me=new it(10268866),ke=new it(6051918),Ie=new it(14470320),v=new it(10006204),g=new L(.58,.72,-.38).normalize(),O=new it(726568),J=new it(330260),Q=new it(2637922),ee=new it(330518),we=new L(-.35,.85,.42).normalize(),ie=new it(16757844),ge=new it(16735778),Ge=new it(16760402),oe=new it(0),be=new Float32Array(Gi),Oe=new Int32Array(Gi);function qe(F,q,ve){const pe=u.position.x,Ee=u.position.y,Ye=u.position.z,Je=N.state.mode==="walk"&&N.state.currentDeck!=="BRIDGE"&&N.state.currentDeck!=="FWD_WELL"&&N.state.currentDeck!=="FORECASTLE"&&N.state.currentDeck!=="AFT_WELL"&&N.state.currentDeck!=="POOP"&&(N.state.currentDeck!=="BOAT"&&N.state.currentDeck!=="A"?!0:Math.abs(pe)<8.2)||N.state.mode==="freefly"&&Ee<15&&Math.abs(pe)<13&&Ye>-106&&Ye<80,Ue=Ee<-.5;d.uNightMix.value=F,d.uAmbientSky.value.copy(me).lerp(O,F),d.uAmbientGround.value.copy(ke).lerp(J,F),d.uDirLightColor.value.copy(Ie).lerp(Q,F),Je&&F<.5&&(d.uAmbientSky.value.multiplyScalar(Ue?.42:.72),d.uAmbientGround.value.multiplyScalar(Ue?.48:.82),d.uDirLightColor.value.multiplyScalar(Ue?.25:.45)),d.uDirLightDir.value.copy(g).lerp(we,F).normalize(),d.uFogColor.value.copy(v).lerp(ee,F),d.uFogDensity.value=Ms.lerp(Je?.0018:72e-5,.00142,F),ne.uniforms.uContrast.value=Ms.lerp(1.01,1.09,F),ne.uniforms.uDitherStrength.value=Ms.lerp(.58,.88,F);const Ce=d.uPointPos.value,Qe=d.uPointColor.value,St=d.uPointRadius.value,rt=.94+Math.sin(q*9.5)*.04+Math.cos(q*17.3)*.02,wt=N.state.lanternOn?(Je?.52:.16)+F*1.35*rt:0;Ce[0].copy(ve),Qe[0].copy(Ge).multiplyScalar(wt),St[0]=12.5;const Gt=Je?Math.max(.95,F*1.4):F*1.45,At=Je?U.interiorLampPositions:se;if(Gt>.02&&At.length>0){const Pt=Gi-1;for(let Rt=0;Rt<Pt;Rt++)be[Rt]=1e12,Oe[Rt]=-1;for(let Rt=0;Rt<At.length;Rt++){const Lt=At[Rt],yt=Lt.x-pe,Et=Lt.y-Ee,Nt=Lt.z-Ye,Kt=yt*yt+Et*Et*4.5+Nt*Nt;if(Kt<be[Pt-1]){let Z=Pt-1;for(;Z>0&&Kt<be[Z-1];)be[Z]=be[Z-1],Oe[Z]=Oe[Z-1],Z--;be[Z]=Kt,Oe[Z]=Rt}}for(let Rt=0;Rt<Pt;Rt++){const Lt=Rt+1,yt=Oe[Rt];if(yt>=0){const Et=At[yt];Ce[Lt].copy(Et);const Nt=Et.y<-1.2&&Et.z>-72&&Et.z<24;Qe[Lt].copy(Nt?ge:ie).multiplyScalar(Nt?1.55*rt:Gt),St[Lt]=Je?16.5:18}else Ce[Lt].set(0,-1e3,0),Qe[Lt].copy(oe),St[Lt]=1}}else for(let Pt=1;Pt<Gi;Pt++)Ce[Pt].set(0,-1e3,0),Qe[Pt].copy(oe),St[Pt]=1}if(e==="walkthrough"){let rt=function(At,Pt,Rt){let Lt=0;for(;Lt<600;){Lt++;const yt=At-N.state.playerPos.x,Et=Pt-N.state.playerPos.z,Nt=Math.hypot(yt,Et);if(Nt<.16)break;const Kt=Math.min(.14,Nt),Z=N.state.playerPos.x,Pe=N.state.footY,Be=N.state.playerPos.z;N.stepWalkVector(yt/Nt*Kt,Et/Nt*Kt);const et=Math.hypot(N.state.playerPos.x-Z,N.state.playerPos.z-Be),Ze=Math.abs(N.state.footY-Pe);if(Ze>Ue&&(Ue=Ze),Ce+=et,et<.01){Qe++,console.error(`[WALKTHROUGH BLOCKED] Stuck heading to ${Rt} at (${Z.toFixed(2)}, Y=${Pe.toFixed(2)}, ${Be.toFixed(2)}) -> target (${At}, ${Pt})`);break}}},wt=function(At,Pt,Rt){N.state.playerYaw=Pt,N.state.playerPitch=Rt,N.update(0),u.updateMatrixWorld(),U.updateVisibility(N.state.currentDeck,"walk",u.position);const Lt=X.update(.016,3.2,0,u,N.state,{whiteStarFlag:E,redEnsign:_,propellers:x,rotatingVents:C,engineSpeedFactor:1});qe(0,3.2,Lt),j.render();const yt=St.length,Et=yt%q,Nt=Math.floor(yt/q);Je.drawImage(r,Et*pe,Nt*Ee,pe,Ee),Je.fillStyle="rgba(0, 0, 0, 0.78)",Je.fillRect(Et*pe+6,Nt*Ee+6,400,22),Je.fillStyle="#f4c860",Je.font="bold 12px monospace";const Kt=`Y=${N.state.footY.toFixed(1)}m`;Je.fillText(`${At} (${Kt})`,Et*pe+12,Nt*Ee+21),St.push({label:At,deck:N.state.currentDeck,x:+N.state.playerPos.x.toFixed(2),y:+N.state.footY.toFixed(2),z:+N.state.playerPos.z.toFixed(2)})};var B=rt,he=wt;const F=document.getElementById("crosshair");F&&(F.style.display="none");const q=3,ve=2,pe=512,Ee=288,Ye=document.createElement("canvas");Ye.width=q*pe,Ye.height=ve*Ee,Ye.style.width="100vw",Ye.style.height="100vh",Ye.style.objectFit="contain",Ye.style.imageRendering="pixelated",r.style.display="none",document.getElementById("viewport").appendChild(Ye);const Je=Ye.getContext("2d");Je.imageSmoothingEnabled=!1,d.uTime.value=3.2,N.state.mode="walk",N.state.thirdPerson=!1,N.state.footY=18.5,N.state.currentDeck="BOAT",N.state.playerPos.set(9.4,18.5+1.65,-45);let Ue=0,Ce=0,Qe=0;const St=[];rt(9.4,-67.8,"Bridge Stair Foot"),rt(9.4,-71.8,"Bridge Deck"),rt(0,-71.8,"Inside Wheelhouse"),wt("1. WALKED INTO WHEELHOUSE",0,-.05),rt(9.4,-71.8,"Bridge Stair Top"),rt(9.4,-67.8,"Back to Boat Deck"),rt(9.4,-29.5,"Grand Staircase Exterior Arch"),rt(3.9,-29.5,"Inside Boat Deck Grand Lobby"),wt("2. BOAT DECK GRAND LOBBY",.35,.14),rt(3.9,-39,"Boat-A Mid Landing"),rt(0,-39,"Boat-A Center Flight Top"),rt(0,-29.5,"A-Deck Grand Gallery"),wt("3. WALKED TO A-DECK GALLERY",0,.22),rt(3.9,-29.5,"A Side Flight Top"),rt(3.9,-39,"A-B Mid Landing"),rt(0,-39,"A-B Center Top"),rt(0,-29.5,"B-Deck Gallery"),rt(3.9,-29.5,"B Side Flight Top"),rt(3.9,-39,"B-C Mid Landing"),rt(0,-39,"B-C Center Top"),rt(0,-29.5,"C-Deck Gallery"),wt("4. WALKED TO C-DECK PURSER",Math.PI-.18,-.04),rt(3.9,-29.5,"C Side Flight Top"),rt(3.9,-39,"C-D Mid Landing"),rt(0,-39,"C-D Center Top"),rt(0,-29.5,"D-Deck Gallery"),rt(2.4,-26.5,"D-Deck Reception Room"),wt("5. WALKED TO D-DECK RECEPTION",Math.PI+.14,-.04),rt(0,-29.5,"D Gallery Return"),rt(3.9,-29.5,"D Side Flight Top"),rt(3.9,-39,"D-E Mid Landing"),rt(0,-39,"D-E Center Top"),rt(0,-29.5,"E-Deck Grand Landing"),rt(-9,-29.5,"Turn Into Scotland Road"),rt(-9,-18,"Walk Down Scotland Road"),wt("6. WALKED TO E-DECK SCOTLAND RD",Math.PI,-.02);const Gt=`[WALKTHROUGH QA] Total walked: ${Ce.toFixed(1)}m | Max single-step dY: ${Ue.toFixed(3)}m | Stuck stops: ${Qe} | Landings: ${JSON.stringify(St)}`;console.log(Gt),document.title=`WALK_OK_${Qe}_DY_${Ue.toFixed(2)}`;return}if(e==="verify"||e==="exterior_fix"||e==="interiors"||e==="exterior"||e==="night"){const F=e==="exterior_fix"?[{label:"1. READABLE RMS TITANIC LIFEBUOY",mode:"freefly",night:0,pos:[11.9,19.45,27.6],lookAt:[13.95,19.12,28.33]},{label:"2. FIXED BRIDGE & FWD WELL STAIRS",mode:"freefly",night:0,pos:[16.5,21.6,-86.5],lookAt:[6.8,17,-74]},{label:"3. FIXED AFT STAIRS & OPEN B-DECK",mode:"freefly",night:0,pos:[15,20.2,86],lookAt:[7.5,15.8,72.5]},{label:"4. OPEN CABIN DOOR (CLEAR RAIL)",mode:"walk",deck:"BOAT",night:0,pos:[10.35,20.1,-63.92],yaw:Math.PI/2,pitch:-.06,openDoors:!0},{label:"5. WARM HONEY TEAK FORECASTLE",mode:"walk",deck:"FORECASTLE",night:0,pos:[3.2,16.9,-104],yaw:.1,pitch:-.11},{label:"6. SOFT CREAM A-DECK PROMENADE",mode:"walk",deck:"A",night:0,pos:[12,17.05,-24],yaw:Math.PI-.05,pitch:-.04}]:e==="interiors"?[{label:"1. FORWARD GRAND STAIRCASE & DOME",mode:"walk",deck:"A",night:0,pos:[0,17.05,-29.4],yaw:0,pitch:.24},{label:"2. D-DECK RECEPTION & DINING SALOON",mode:"walk",deck:"D",night:0,pos:[2.4,8.65,-26.8],yaw:Math.PI+.14,pitch:-.04},{label:"3. B-DECK CAFÉ PARISIEN (TRELLIS)",mode:"walk",deck:"B",night:0,pos:[6.8,14.25,51.5],yaw:Math.PI,pitch:-.06},{label:"4. E-DECK SCOTLAND ROAD (PIPES)",mode:"walk",deck:"E",night:0,pos:[-9,5.85,-18],yaw:Math.PI,pitch:-.02},{label:"5. F-DECK TURKISH BATHS & POOL",mode:"walk",deck:"F",night:0,pos:[-2.4,3.05,19.6],yaw:Math.PI-.34,pitch:-.14},{label:"6. ORLOP BOILER ROOM 6 (FURNACES)",mode:"walk",deck:"ORLOP",night:0,pos:[0,-2.55,-70.4],yaw:Math.PI,pitch:.02}]:e==="verify"?[{label:"1. STRAIGHT TEAK (16:9 A-DECK)",mode:"walk",deck:"A",night:0,pos:[12,17.05,-26],yaw:Math.PI-.04,pitch:-.08},{label:"2. 3D ENCLOSED CABIN INTERIOR",mode:"freefly",night:0,pos:[9.85,20.12,-56.45],lookAt:[6.8,19.95,-56.08]},{label:"3. DOUBLE-ENDED CLINKER BOAT",mode:"freefly",night:0,pos:[9.4,21.8,-36.5],lookAt:[12.4,19.7,-42.2]},{label:"4. INSIDE WHEELHOUSE OVER BOW",mode:"walk",deck:"BRIDGE",night:0,pos:[0,20.95,-71.5],yaw:0,pitch:-.06},{label:"5. MULTI-DECK EXTERIOR STAIRS",mode:"freefly",night:0,pos:[16.8,22.8,-86.8],lookAt:[9.6,16.5,-76.5]},{label:"6. MIDNIGHT STARBOARD PROFILE",mode:"freefly",night:1,pos:[248,28,4],lookAt:[0,17,-2]}]:[{label:"1. STARBOARD PROFILE (269M)",mode:"freefly",night:0,pos:[252,27,4],lookAt:[0,17,-2]},{label:"2. BOW 3/4 (1912 HERO)",mode:"freefly",night:0,pos:[92,20,-190],lookAt:[0,17,-50]},{label:"3. STERN, RUDDER & BRONZE PROPS",mode:"freefly",night:0,pos:[-26,8.5,148],lookAt:[0,2,122]},{label:"4. AERIAL 4 FUNNELS & 20 BOATS",mode:"freefly",night:0,pos:[126,94,-104],lookAt:[0,18,6]}],q=e==="exterior"||e==="night"?2:3,ve=2,pe=512,Ee=288,Ye=document.getElementById("crosshair");Ye&&(Ye.style.display="none");const Je=document.createElement("canvas");Je.width=q*pe,Je.height=ve*Ee,Je.style.width="100vw",Je.style.height="100vh",Je.style.objectFit="contain",Je.style.imageRendering="pixelated",r.style.display="none",document.getElementById("viewport").appendChild(Je);const Ue=Je.getContext("2d");Ue.imageSmoothingEnabled=!1,d.uTime.value=3.2,F.forEach((Ce,Qe)=>{const St=Ce.night||0;if(Ce.openDoors&&I.interactiveDoors.forEach(At=>{At.hinge.rotation.y=-At.signX*1.48}),Ce.mode==="freefly"){N.state.mode="freefly",N.state.thirdPerson=!1;const At=N.setLookAt(Ce.pos,Ce.lookAt);u.position.copy(At.pos),u.rotation.set(At.pitch,At.yaw,0,"YXZ")}else N.state.mode="walk",N.state.currentDeck=Ce.deck||"BOAT",N.state.thirdPerson=!1,N.state.footY=Ce.pos[1]-1.65,N.state.playerPos.set(...Ce.pos),N.state.playerYaw=Ce.yaw,N.state.playerPitch=Ce.pitch,N.update(0);u.updateMatrixWorld(),U.updateVisibility(N.state.currentDeck,N.state.mode,u.position);const rt=X.update(.016,3.2+Qe*.15,St,u,N.state,{whiteStarFlag:E,redEnsign:_,propellers:x,rotatingVents:C,engineSpeedFactor:1});qe(St,3.2,rt),j.render();const wt=Qe%q,Gt=Math.floor(Qe/q);Ue.drawImage(r,wt*pe,Gt*Ee,pe,Ee),Ue.fillStyle="rgba(0, 0, 0, 0.78)",Ue.fillRect(wt*pe+6,Gt*Ee+6,345,22),Ue.fillStyle="#f4c860",Ue.font="bold 13px monospace",Ue.fillText(Ce.label,wt*pe+12,Gt*Ee+21)}),console.log(`[TITANIC PERF] Batched ${M.originalMeshCount} ext meshes + 9 interior decks -> ${a.info.render.calls} total draw calls, ${a.info.render.triangles} tris`);return}const ze=new wc;let de=0,ye=!1;function Ke(){requestAnimationFrame(Ke);const F=Math.min(ze.getDelta(),.05);de+=F,d.uTime.value=de;const q=d.uNightMix.value,ve=q+(P-q)*Math.min(1,F*3.2),pe=Oi[Te];Fe+=(pe.leverAngle-Fe)*Math.min(1,F*7.5);for(let Ce=0;Ce<I.telegraphLevers.length;Ce++)I.telegraphLevers[Ce].leverPivot.rotation.x=Fe;const Ee=Ws[We].deg;te+=(Ee-te)*Math.min(1,F*4.2),I.helmWheelMesh.rotation.z=-(te*Math.PI)/45,p&&(p.rotation.y=te*Math.PI/180);for(let Ce=0;Ce<I.interactiveDoors.length;Ce++){const Qe=I.interactiveDoors[Ce],St=Qe.isOpen?-Qe.signX*1.48:0;Qe.angle+=(St-Qe.angle)*Math.min(1,F*6.5),Qe.hinge.rotation.y=Qe.angle}I.updateLifeboats(F);const Ye=Ms.lerp(1,.12,ve),Je=Math.sin(de*42)*.008*Math.abs(pe.speed);m.position.y=Math.sin(de*.55)*.18*Ye+Je,m.rotation.z=Math.sin(de*.38)*.0045*Ye,N.update(F),u.updateMatrixWorld(),U.updateVisibility(N.state.currentDeck,N.state.mode,u.position),++ae%4===0&&ue(),fe>0&&(fe-=F,fe<=0&&_e&&_e.classList.add("hidden"));const Ue=X.update(F,de,ve,u,N.state,{whiteStarFlag:E,redEnsign:_,propellers:x,rotatingVents:C,engineSpeedFactor:pe.speed});qe(ve,de,Ue),j.render(),ye||(ye=!0,console.log(`[TITANIC 60FPS PERF] Static meshes batched: ${M.originalMeshCount} -> ${M.mergedDrawCalls} static batches | Frame draw calls: ${a.info.render.calls} | Tris: ${a.info.render.triangles} | Res: ${s}x${o}`))}Ke()}B0().catch(i=>{console.error("RMS Titanic init error:",i)});
