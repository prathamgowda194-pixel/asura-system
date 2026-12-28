(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ar="172",Oc=0,kr=1,Bc=2,qa=1,zc=2,In=3,An=0,Zt=1,je=2,On=0,hi=1,Oo=2,Gr=3,Hr=4,kc=5,li=100,Gc=101,Hc=102,Vc=103,Wc=104,Xc=200,Yc=201,qc=202,Zc=203,Bo=204,zo=205,Kc=206,$c=207,jc=208,Jc=209,Qc=210,el=211,tl=212,nl=213,il=214,ko=0,Go=1,Ho=2,Gi=3,Vo=4,Wo=5,Xo=6,Yo=7,Za=0,sl=1,ol=2,Bn=0,rl=1,al=2,cl=3,ll=4,ul=5,dl=6,fl=7,Ka=300,Hi=301,Vi=302,qo=303,Zo=304,Qs=306,us=1e3,di=1001,Ko=1002,Kt=1003,hl=1004,_s=1005,En=1006,so=1007,fi=1008,kn=1009,$a=1010,ja=1011,ds=1012,Rr=1013,pi=1014,Tn=1015,qi=1016,Cr=1017,Pr=1018,Wi=1020,Ja=35902,Qa=1021,ec=1022,Mn=1023,tc=1024,nc=1025,zi=1026,Xi=1027,Dr=1028,Lr=1029,ic=1030,Ir=1031,Ur=1033,Vs=33776,Ws=33777,Xs=33778,Ys=33779,$o=35840,jo=35841,Jo=35842,Qo=35843,er=36196,tr=37492,nr=37496,ir=37808,sr=37809,or=37810,rr=37811,ar=37812,cr=37813,lr=37814,ur=37815,dr=37816,fr=37817,hr=37818,pr=37819,mr=37820,gr=37821,qs=36492,_r=36494,vr=36495,sc=36283,xr=36284,Mr=36285,Sr=36286,pl=3200,ml=3201,gl=0,_l=1,$n="",an="srgb",mi="srgb-linear",js="linear",xt="srgb",vi=7680,Vr=519,vl=512,xl=513,Ml=514,oc=515,Sl=516,wl=517,yl=518,El=519,Wr=35044,Xr="300 es",Nn=2e3,Js=2001;class Zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let o=0,a=s.length;o<a;o++)s[o].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Yr=1234567;const as=Math.PI/180,fs=180/Math.PI;function Ki(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function pt(i,e,t){return Math.max(e,Math.min(t,i))}function Nr(i,e){return(i%e+e)%e}function Tl(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function bl(i,e,t){return i!==e?(t-i)/(e-i):0}function cs(i,e,t){return(1-t)*i+t*e}function Al(i,e,t,n){return cs(i,e,1-Math.exp(-t*n))}function Rl(i,e=1){return e-Math.abs(Nr(i,e*2)-e)}function Cl(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Pl(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Dl(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Ll(i,e){return i+Math.random()*(e-i)}function Il(i){return i*(.5-Math.random())}function Ul(i){i!==void 0&&(Yr=i);let e=Yr+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nl(i){return i*as}function Fl(i){return i*fs}function Ol(i){return(i&i-1)===0&&i!==0}function Bl(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zl(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kl(i,e,t,n,s){const o=Math.cos,a=Math.sin,r=o(t/2),c=a(t/2),l=o((e+n)/2),u=a((e+n)/2),d=o((e-n)/2),f=a((e-n)/2),p=o((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(r*u,c*d,c*f,r*l);break;case"YZY":i.set(c*f,r*u,c*d,r*l);break;case"ZXZ":i.set(c*d,c*f,r*u,r*l);break;case"XZX":i.set(r*u,c*g,c*p,r*l);break;case"YXY":i.set(c*p,r*u,c*g,r*l);break;case"ZYZ":i.set(c*g,c*p,r*u,r*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Yt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const vs={DEG2RAD:as,RAD2DEG:fs,generateUUID:Ki,clamp:pt,euclideanModulo:Nr,mapLinear:Tl,inverseLerp:bl,lerp:cs,damp:Al,pingpong:Rl,smoothstep:Cl,smootherstep:Pl,randInt:Dl,randFloat:Ll,randFloatSpread:Il,seededRandom:Ul,degToRad:Nl,radToDeg:Fl,isPowerOfTwo:Ol,ceilPowerOfTwo:Bl,floorPowerOfTwo:zl,setQuaternionFromProperEuler:kl,normalize:Yt,denormalize:Ni};class ht{constructor(e=0,t=0){ht.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),o=this.x-e.x,a=this.y-e.y;return this.x=o*n-a*s+e.x,this.y=o*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ct{constructor(e,t,n,s,o,a,r,c,l){ct.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,a,r,c,l)}set(e,t,n,s,o,a,r,c,l){const u=this.elements;return u[0]=e,u[1]=s,u[2]=r,u[3]=t,u[4]=o,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,a=n[0],r=n[3],c=n[6],l=n[1],u=n[4],d=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],h=s[6],S=s[1],y=s[4],M=s[7],P=s[2],R=s[5],C=s[8];return o[0]=a*_+r*S+c*P,o[3]=a*m+r*y+c*R,o[6]=a*h+r*M+c*C,o[1]=l*_+u*S+d*P,o[4]=l*m+u*y+d*R,o[7]=l*h+u*M+d*C,o[2]=f*_+p*S+g*P,o[5]=f*m+p*y+g*R,o[8]=f*h+p*M+g*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],a=e[4],r=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*r*l-n*o*u+n*r*c+s*o*l-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],a=e[4],r=e[5],c=e[6],l=e[7],u=e[8],d=u*a-r*l,f=r*c-u*o,p=l*o-a*c,g=t*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=d*_,e[1]=(s*l-u*n)*_,e[2]=(r*n-s*a)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*o-r*t)*_,e[6]=p*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*o)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,o,a,r){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*a+l*r)+a+e,-s*l,s*c,-s*(-l*a+c*r)+r+t,0,0,1),this}scale(e,t){return this.premultiply(oo.makeScale(e,t)),this}rotate(e){return this.premultiply(oo.makeRotation(-e)),this}translate(e,t){return this.premultiply(oo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oo=new ct;function rc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function hs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gl(){const i=hs("canvas");return i.style.display="block",i}const qr={};function Fi(i){i in qr||(qr[i]=!0,console.warn(i))}function Hl(i,e,t){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:n()}}setTimeout(o,t)})}function Vl(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Wl(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Zr=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kr=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xl(){const i={enabled:!0,workingColorSpace:mi,spaces:{},convert:function(s,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===xt&&(s.r=zn(s.r),s.g=zn(s.g),s.b=zn(s.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===xt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===$n?js:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,a){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mi]:{primaries:e,whitePoint:n,transfer:js,toXYZ:Zr,fromXYZ:Kr,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:e,whitePoint:n,transfer:xt,toXYZ:Zr,fromXYZ:Kr,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:an}}}),i}const _t=Xl();function zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let xi;class Yl{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{xi===void 0&&(xi=hs("canvas")),xi.width=e.width,xi.height=e.height;const n=xi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=xi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hs("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),o=s.data;for(let a=0;a<o.length;a++)o[a]=zn(o[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zn(t[n]/255)*255):t[n]=zn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ql=0;class ac{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ql++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let a=0,r=s.length;a<r;a++)s[a].isDataTexture?o.push(ro(s[a].image)):o.push(ro(s[a]))}else o=ro(s);n.url=o}return t||(e.images[this.uuid]=n),n}}function ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Zl=0;class Vt extends Zi{constructor(e=Vt.DEFAULT_IMAGE,t=Vt.DEFAULT_MAPPING,n=di,s=di,o=En,a=fi,r=Mn,c=kn,l=Vt.DEFAULT_ANISOTROPY,u=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zl++}),this.uuid=Ki(),this.name="",this.source=new ac(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ka)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case us:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case Ko:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case us:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case Ko:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Vt.DEFAULT_IMAGE=null;Vt.DEFAULT_MAPPING=Ka;Vt.DEFAULT_ANISOTROPY=1;class Rt{constructor(e=0,t=0,n=0,s=1){Rt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*o,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*o,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*o,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,o;const c=e.elements,l=c[0],u=c[4],d=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],h=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const y=(l+1)/2,M=(p+1)/2,P=(h+1)/2,R=(u+f)/4,C=(d+_)/4,L=(g+m)/4;return y>M&&y>P?y<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(y),s=R/n,o=C/n):M>P?M<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),n=R/s,o=L/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=C/o,s=L/o),this.set(n,s,o,t),this}let S=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(d-_)/S,this.z=(f-u)/S,this.w=Math.acos((l+p+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kl extends Zi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Vt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new ac(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class jn extends Kl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class cc extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $l extends Vt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Kt,this.minFilter=Kt,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ps{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,o,a,r){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3];const f=o[a+0],p=o[a+1],g=o[a+2],_=o[a+3];if(r===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d;return}if(r===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=_;return}if(d!==_||c!==f||l!==p||u!==g){let m=1-r;const h=c*f+l*p+u*g+d*_,S=h>=0?1:-1,y=1-h*h;if(y>Number.EPSILON){const P=Math.sqrt(y),R=Math.atan2(P,h*S);m=Math.sin(m*R)/P,r=Math.sin(r*R)/P}const M=r*S;if(c=c*m+f*M,l=l*m+p*M,u=u*m+g*M,d=d*m+_*M,m===1-r){const P=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=P,l*=P,u*=P,d*=P}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,o,a){const r=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=o[a],f=o[a+1],p=o[a+2],g=o[a+3];return e[t]=r*g+u*d+c*p-l*f,e[t+1]=c*g+u*f+l*d-r*p,e[t+2]=l*g+u*p+r*f-c*d,e[t+3]=u*g-r*d-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,o=e._z,a=e._order,r=Math.cos,c=Math.sin,l=r(n/2),u=r(s/2),d=r(o/2),f=c(n/2),p=c(s/2),g=c(o/2);switch(a){case"XYZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"YXZ":this._x=f*u*d+l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"ZXY":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d-f*p*g;break;case"ZYX":this._x=f*u*d-l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d+f*p*g;break;case"YZX":this._x=f*u*d+l*p*g,this._y=l*p*d+f*u*g,this._z=l*u*g-f*p*d,this._w=l*u*d-f*p*g;break;case"XZY":this._x=f*u*d-l*p*g,this._y=l*p*d-f*u*g,this._z=l*u*g+f*p*d,this._w=l*u*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],o=t[8],a=t[1],r=t[5],c=t[9],l=t[2],u=t[6],d=t[10],f=n+r+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(o-l)*p,this._z=(a-s)*p}else if(n>r&&n>d){const p=2*Math.sqrt(1+n-r-d);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(o+l)/p}else if(r>d){const p=2*Math.sqrt(1+r-n-d);this._w=(o-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{const p=2*Math.sqrt(1+d-n-r);this._w=(a-s)/p,this._x=(o+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,o=e._z,a=e._w,r=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*r+s*l-o*c,this._y=s*u+a*c+o*r-n*l,this._z=o*u+a*l+n*c-s*r,this._w=a*u-n*r-s*c-o*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,o=this._z,a=this._w;let r=a*e._w+n*e._x+s*e._y+o*e._z;if(r<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,r=-r):this.copy(e),r>=1)return this._w=a,this._x=n,this._y=s,this._z=o,this;const c=1-r*r;if(c<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*o+t*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,r),d=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,n=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($r.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($r.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*n+o[6]*s,this.y=o[1]*t+o[4]*n+o[7]*s,this.z=o[2]*t+o[5]*n+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,o=e.elements,a=1/(o[3]*t+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*n+o[8]*s+o[12])*a,this.y=(o[1]*t+o[5]*n+o[9]*s+o[13])*a,this.z=(o[2]*t+o[6]*n+o[10]*s+o[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,o=e.x,a=e.y,r=e.z,c=e.w,l=2*(a*s-r*n),u=2*(r*t-o*s),d=2*(o*n-a*t);return this.x=t+c*l+a*d-r*u,this.y=n+c*u+r*l-o*d,this.z=s+c*d+o*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s,this.y=o[1]*t+o[5]*n+o[9]*s,this.z=o[2]*t+o[6]*n+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,o=e.z,a=t.x,r=t.y,c=t.z;return this.x=s*c-o*r,this.y=o*a-n*c,this.z=n*r-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ao.copy(this).projectOnVector(e),this.sub(ao)}reflect(e){return this.sub(ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ao=new D,$r=new ps;class gi{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const o=n.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)e.isMesh===!0?e.getVertexPosition(a,mn):mn.fromBufferAttribute(o,a),mn.applyMatrix4(e.matrixWorld),this.expandByPoint(mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),xs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xs.copy(n.boundingBox)),xs.applyMatrix4(e.matrixWorld),this.union(xs)}const s=e.children;for(let o=0,a=s.length;o<a;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,mn),mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ji),Ms.subVectors(this.max,Ji),Mi.subVectors(e.a,Ji),Si.subVectors(e.b,Ji),wi.subVectors(e.c,Ji),Hn.subVectors(Si,Mi),Vn.subVectors(wi,Si),ei.subVectors(Mi,wi);let t=[0,-Hn.z,Hn.y,0,-Vn.z,Vn.y,0,-ei.z,ei.y,Hn.z,0,-Hn.x,Vn.z,0,-Vn.x,ei.z,0,-ei.x,-Hn.y,Hn.x,0,-Vn.y,Vn.x,0,-ei.y,ei.x,0];return!co(t,Mi,Si,wi,Ms)||(t=[1,0,0,0,1,0,0,0,1],!co(t,Mi,Si,wi,Ms))?!1:(Ss.crossVectors(Hn,Vn),t=[Ss.x,Ss.y,Ss.z],co(t,Mi,Si,wi,Ms))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Rn=[new D,new D,new D,new D,new D,new D,new D,new D],mn=new D,xs=new gi,Mi=new D,Si=new D,wi=new D,Hn=new D,Vn=new D,ei=new D,Ji=new D,Ms=new D,Ss=new D,ti=new D;function co(i,e,t,n,s){for(let o=0,a=i.length-3;o<=a;o+=3){ti.fromArray(i,o);const r=s.x*Math.abs(ti.x)+s.y*Math.abs(ti.y)+s.z*Math.abs(ti.z),c=e.dot(ti),l=t.dot(ti),u=n.dot(ti);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>r)return!1}return!0}const jl=new gi,Qi=new D,lo=new D;class ms{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):jl.setFromPoints(e).getCenter(n);let s=0;for(let o=0,a=e.length;o<a;o++)s=Math.max(s,n.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qi.subVectors(e,this.center);const t=Qi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qi.copy(e.center).add(lo)),this.expandByPoint(Qi.copy(e.center).sub(lo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Cn=new D,uo=new D,ws=new D,Wn=new D,fo=new D,ys=new D,ho=new D;class Jl{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){uo.copy(e).add(t).multiplyScalar(.5),ws.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(uo);const o=e.distanceTo(t)*.5,a=-this.direction.dot(ws),r=Wn.dot(this.direction),c=-Wn.dot(ws),l=Wn.lengthSq(),u=Math.abs(1-a*a);let d,f,p,g;if(u>0)if(d=a*c-r,f=a*r-c,g=o*u,d>=0)if(f>=-g)if(f<=g){const _=1/u;d*=_,f*=_,p=d*(d+a*f+2*r)+f*(a*d+f+2*c)+l}else f=o,d=Math.max(0,-(a*f+r)),p=-d*d+f*(f+2*c)+l;else f=-o,d=Math.max(0,-(a*f+r)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-a*o+r)),f=d>0?-o:Math.min(Math.max(-o,-c),o),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-o,-c),o),p=f*(f+2*c)+l):(d=Math.max(0,-(a*o+r)),f=d>0?o:Math.min(Math.max(-o,-c),o),p=-d*d+f*(f+2*c)+l);else f=a>0?-o:o,d=Math.max(0,-(a*f+r)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(uo).addScaledVector(ws,f),p}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);const n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,o=e.radius*e.radius;if(s>o)return null;const a=Math.sqrt(o-s),r=n-a,c=n+a;return c<0?null:r<0?this.at(c,t):this.at(r,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,o,a,r,c;const l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(o=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(o=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||o>s||((o>n||isNaN(n))&&(n=o),(a<s||isNaN(s))&&(s=a),d>=0?(r=(e.min.z-f.z)*d,c=(e.max.z-f.z)*d):(r=(e.max.z-f.z)*d,c=(e.min.z-f.z)*d),n>c||r>s)||((r>n||n!==n)&&(n=r),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,s,o){fo.subVectors(t,e),ys.subVectors(n,e),ho.crossVectors(fo,ys);let a=this.direction.dot(ho),r;if(a>0){if(s)return null;r=1}else if(a<0)r=-1,a=-a;else return null;Wn.subVectors(this.origin,e);const c=r*this.direction.dot(ys.crossVectors(Wn,ys));if(c<0)return null;const l=r*this.direction.dot(fo.cross(Wn));if(l<0||c+l>a)return null;const u=-r*Wn.dot(ho);return u<0?null:this.at(u/a,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class bt{constructor(e,t,n,s,o,a,r,c,l,u,d,f,p,g,_,m){bt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,o,a,r,c,l,u,d,f,p,g,_,m)}set(e,t,n,s,o,a,r,c,l,u,d,f,p,g,_,m){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=o,h[5]=a,h[9]=r,h[13]=c,h[2]=l,h[6]=u,h[10]=d,h[14]=f,h[3]=p,h[7]=g,h[11]=_,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new bt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/yi.setFromMatrixColumn(e,0).length(),o=1/yi.setFromMatrixColumn(e,1).length(),a=1/yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*o,t[5]=n[5]*o,t[6]=n[6]*o,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,o=e.z,a=Math.cos(n),r=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(o),d=Math.sin(o);if(e.order==="XYZ"){const f=a*u,p=a*d,g=r*u,_=r*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=p+g*l,t[5]=f-_*l,t[9]=-r*c,t[2]=_-f*l,t[6]=g+p*l,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,p=c*d,g=l*u,_=l*d;t[0]=f+_*r,t[4]=g*r-p,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-r,t[2]=p*r-g,t[6]=_+f*r,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,p=c*d,g=l*u,_=l*d;t[0]=f-_*r,t[4]=-a*d,t[8]=g+p*r,t[1]=p+g*r,t[5]=a*u,t[9]=_-f*r,t[2]=-a*l,t[6]=r,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,p=a*d,g=r*u,_=r*d;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+_,t[1]=c*d,t[5]=_*l+f,t[9]=p*l-g,t[2]=-l,t[6]=r*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,p=a*l,g=r*c,_=r*l;t[0]=c*u,t[4]=_-f*d,t[8]=g*d+p,t[1]=d,t[5]=a*u,t[9]=-r*u,t[2]=-l*u,t[6]=p*d+g,t[10]=f-_*d}else if(e.order==="XZY"){const f=a*c,p=a*l,g=r*c,_=r*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=f*d+_,t[5]=a*u,t[9]=p*d-g,t[2]=g*d-p,t[6]=r*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ql,e,eu)}lookAt(e,t,n){const s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),Xn.crossVectors(n,nn),Xn.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),Xn.crossVectors(n,nn)),Xn.normalize(),Es.crossVectors(nn,Xn),s[0]=Xn.x,s[4]=Es.x,s[8]=nn.x,s[1]=Xn.y,s[5]=Es.y,s[9]=nn.y,s[2]=Xn.z,s[6]=Es.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,o=this.elements,a=n[0],r=n[4],c=n[8],l=n[12],u=n[1],d=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],h=n[14],S=n[3],y=n[7],M=n[11],P=n[15],R=s[0],C=s[4],L=s[8],A=s[12],x=s[1],U=s[5],k=s[9],z=s[13],O=s[2],V=s[6],Q=s[10],$=s[14],j=s[3],ve=s[7],we=s[11],be=s[15];return o[0]=a*R+r*x+c*O+l*j,o[4]=a*C+r*U+c*V+l*ve,o[8]=a*L+r*k+c*Q+l*we,o[12]=a*A+r*z+c*$+l*be,o[1]=u*R+d*x+f*O+p*j,o[5]=u*C+d*U+f*V+p*ve,o[9]=u*L+d*k+f*Q+p*we,o[13]=u*A+d*z+f*$+p*be,o[2]=g*R+_*x+m*O+h*j,o[6]=g*C+_*U+m*V+h*ve,o[10]=g*L+_*k+m*Q+h*we,o[14]=g*A+_*z+m*$+h*be,o[3]=S*R+y*x+M*O+P*j,o[7]=S*C+y*U+M*V+P*ve,o[11]=S*L+y*k+M*Q+P*we,o[15]=S*A+y*z+M*$+P*be,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],o=e[12],a=e[1],r=e[5],c=e[9],l=e[13],u=e[2],d=e[6],f=e[10],p=e[14],g=e[3],_=e[7],m=e[11],h=e[15];return g*(+o*c*d-s*l*d-o*r*f+n*l*f+s*r*p-n*c*p)+_*(+t*c*p-t*l*f+o*a*f-s*a*p+s*l*u-o*c*u)+m*(+t*l*d-t*r*p-o*a*d+n*a*p+o*r*u-n*l*u)+h*(-s*r*u-t*c*d+t*r*f+s*a*d-n*a*f+n*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],o=e[3],a=e[4],r=e[5],c=e[6],l=e[7],u=e[8],d=e[9],f=e[10],p=e[11],g=e[12],_=e[13],m=e[14],h=e[15],S=d*m*l-_*f*l+_*c*p-r*m*p-d*c*h+r*f*h,y=g*f*l-u*m*l-g*c*p+a*m*p+u*c*h-a*f*h,M=u*_*l-g*d*l+g*r*p-a*_*p-u*r*h+a*d*h,P=g*d*c-u*_*c-g*r*f+a*_*f+u*r*m-a*d*m,R=t*S+n*y+s*M+o*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return e[0]=S*C,e[1]=(_*f*o-d*m*o-_*s*p+n*m*p+d*s*h-n*f*h)*C,e[2]=(r*m*o-_*c*o+_*s*l-n*m*l-r*s*h+n*c*h)*C,e[3]=(d*c*o-r*f*o-d*s*l+n*f*l+r*s*p-n*c*p)*C,e[4]=y*C,e[5]=(u*m*o-g*f*o+g*s*p-t*m*p-u*s*h+t*f*h)*C,e[6]=(g*c*o-a*m*o-g*s*l+t*m*l+a*s*h-t*c*h)*C,e[7]=(a*f*o-u*c*o+u*s*l-t*f*l-a*s*p+t*c*p)*C,e[8]=M*C,e[9]=(g*d*o-u*_*o-g*n*p+t*_*p+u*n*h-t*d*h)*C,e[10]=(a*_*o-g*r*o+g*n*l-t*_*l-a*n*h+t*r*h)*C,e[11]=(u*r*o-a*d*o-u*n*l+t*d*l+a*n*p-t*r*p)*C,e[12]=P*C,e[13]=(u*_*s-g*d*s+g*n*f-t*_*f-u*n*m+t*d*m)*C,e[14]=(g*r*s-a*_*s-g*n*c+t*_*c+a*n*m-t*r*m)*C,e[15]=(a*d*s-u*r*s+u*n*c-t*d*c-a*n*f+t*r*f)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,o=e.z;return t[0]*=n,t[4]*=s,t[8]*=o,t[1]*=n,t[5]*=s,t[9]*=o,t[2]*=n,t[6]*=s,t[10]*=o,t[3]*=n,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),o=1-n,a=e.x,r=e.y,c=e.z,l=o*a,u=o*r;return this.set(l*a+n,l*r-s*c,l*c+s*r,0,l*r+s*c,u*r+n,u*c-s*a,0,l*c-s*r,u*c+s*a,o*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,o,a){return this.set(1,n,o,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,o=t._x,a=t._y,r=t._z,c=t._w,l=o+o,u=a+a,d=r+r,f=o*l,p=o*u,g=o*d,_=a*u,m=a*d,h=r*d,S=c*l,y=c*u,M=c*d,P=n.x,R=n.y,C=n.z;return s[0]=(1-(_+h))*P,s[1]=(p+M)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(f+h))*R,s[6]=(m+S)*R,s[7]=0,s[8]=(g+y)*C,s[9]=(m-S)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let o=yi.set(s[0],s[1],s[2]).length();const a=yi.set(s[4],s[5],s[6]).length(),r=yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),e.x=s[12],e.y=s[13],e.z=s[14],gn.copy(this);const l=1/o,u=1/a,d=1/r;return gn.elements[0]*=l,gn.elements[1]*=l,gn.elements[2]*=l,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,t.setFromRotationMatrix(gn),n.x=o,n.y=a,n.z=r,this}makePerspective(e,t,n,s,o,a,r=Nn){const c=this.elements,l=2*o/(t-e),u=2*o/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,g;if(r===Nn)p=-(a+o)/(a-o),g=-2*a*o/(a-o);else if(r===Js)p=-a/(a-o),g=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,o,a,r=Nn){const c=this.elements,l=1/(t-e),u=1/(n-s),d=1/(a-o),f=(t+e)*l,p=(n+s)*u;let g,_;if(r===Nn)g=(a+o)*d,_=-2*d;else if(r===Js)g=o*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const yi=new D,gn=new bt,Ql=new D(0,0,0),eu=new D(1,1,1),Xn=new D,Es=new D,nn=new D,jr=new bt,Jr=new ps;class Gn{constructor(e=0,t=0,n=0,s=Gn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,o=s[0],a=s[4],r=s[8],c=s[1],l=s[5],u=s[9],d=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return jr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Jr.setFromEuler(this),this.setFromQuaternion(Jr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Gn.DEFAULT_ORDER="XYZ";class lc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let tu=0;const Qr=new D,Ei=new ps,Pn=new bt,Ts=new D,es=new D,nu=new D,iu=new ps,ea=new D(1,0,0),ta=new D(0,1,0),na=new D(0,0,1),ia={type:"added"},su={type:"removed"},Ti={type:"childadded",child:null},po={type:"childremoved",child:null};class Jt extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new D,t=new Gn,n=new ps,s=new D(1,1,1);function o(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new ct}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(ea,e)}rotateY(e){return this.rotateOnAxis(ta,e)}rotateZ(e){return this.rotateOnAxis(na,e)}translateOnAxis(e,t){return Qr.copy(e).applyQuaternion(this.quaternion),this.position.add(Qr.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ea,e)}translateY(e){return this.translateOnAxis(ta,e)}translateZ(e){return this.translateOnAxis(na,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ts.copy(e):Ts.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(es,Ts,this.up):Pn.lookAt(Ts,es,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Pn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ia),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(su),po.child=e,this.dispatchEvent(po),po.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ia),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,e,nu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,iu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const d=c[l];o(e.shapes,d)}else o(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(o(e.materials,this.material[c]));s.material=r}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];s.animations.push(o(e.animations,c))}}if(t){const r=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(r){const c=[];for(const l in r){const u=r[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}Jt.DEFAULT_UP=new D(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new D,Dn=new D,mo=new D,Ln=new D,bi=new D,Ai=new D,sa=new D,go=new D,_o=new D,vo=new D,xo=new Rt,Mo=new Rt,So=new Rt;class xn{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),_n.subVectors(e,t),s.cross(_n);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,n,s,o){_n.subVectors(s,t),Dn.subVectors(n,t),mo.subVectors(e,t);const a=_n.dot(_n),r=_n.dot(Dn),c=_n.dot(mo),l=Dn.dot(Dn),u=Dn.dot(mo),d=a*l-r*r;if(d===0)return o.set(0,0,0),null;const f=1/d,p=(l*c-r*u)*f,g=(a*u-r*c)*f;return o.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,s,o,a,r,c){return this.getBarycoord(e,t,n,s,Ln)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Ln.x),c.addScaledVector(a,Ln.y),c.addScaledVector(r,Ln.z),c)}static getInterpolatedAttribute(e,t,n,s,o,a){return xo.setScalar(0),Mo.setScalar(0),So.setScalar(0),xo.fromBufferAttribute(e,t),Mo.fromBufferAttribute(e,n),So.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(xo,o.x),a.addScaledVector(Mo,o.y),a.addScaledVector(So,o.z),a}static isFrontFacing(e,t,n,s){return _n.subVectors(n,t),Dn.subVectors(e,t),_n.cross(Dn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return _n.subVectors(this.c,this.b),Dn.subVectors(this.a,this.b),_n.cross(Dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return xn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return xn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,o){return xn.getInterpolation(e,this.a,this.b,this.c,t,n,s,o)}containsPoint(e){return xn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return xn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,o=this.c;let a,r;bi.subVectors(s,n),Ai.subVectors(o,n),go.subVectors(e,n);const c=bi.dot(go),l=Ai.dot(go);if(c<=0&&l<=0)return t.copy(n);_o.subVectors(e,s);const u=bi.dot(_o),d=Ai.dot(_o);if(u>=0&&d<=u)return t.copy(s);const f=c*d-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(n).addScaledVector(bi,a);vo.subVectors(e,o);const p=bi.dot(vo),g=Ai.dot(vo);if(g>=0&&p<=g)return t.copy(o);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return r=l/(l-g),t.copy(n).addScaledVector(Ai,r);const m=u*g-p*d;if(m<=0&&d-u>=0&&p-g>=0)return sa.subVectors(o,s),r=(d-u)/(d-u+(p-g)),t.copy(s).addScaledVector(sa,r);const h=1/(m+_+f);return a=_*h,r=f*h,t.copy(n).addScaledVector(bi,a).addScaledVector(Ai,r)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const uc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},bs={h:0,s:0,l:0};function wo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class et{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=n,_t.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=_t.workingColorSpace){if(e=Nr(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+t):n+t-n*t,a=2*n-o;this.r=wo(a,o,e+1/3),this.g=wo(a,o,e),this.b=wo(a,o,e-1/3)}return _t.toWorkingColorSpace(this,s),this}setStyle(e,t=an){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const a=s[1],r=s[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(o,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){const n=uc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}copyLinearToSRGB(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return _t.fromWorkingColorSpace(Gt.copy(this),e),Math.round(pt(Gt.r*255,0,255))*65536+Math.round(pt(Gt.g*255,0,255))*256+Math.round(pt(Gt.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.fromWorkingColorSpace(Gt.copy(this),t);const n=Gt.r,s=Gt.g,o=Gt.b,a=Math.max(n,s,o),r=Math.min(n,s,o);let c,l;const u=(r+a)/2;if(r===a)c=0,l=0;else{const d=a-r;switch(l=u<=.5?d/(a+r):d/(2-a-r),a){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.fromWorkingColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=an){_t.fromWorkingColorSpace(Gt.copy(this),e);const t=Gt.r,n=Gt.g,s=Gt.b;return e!==an?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Yn),this.setHSL(Yn.h+e,Yn.s+t,Yn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yn),e.getHSL(bs);const n=cs(Yn.h,bs.h,t),s=cs(Yn.s,bs.s,t),o=cs(Yn.l,bs.l,t);return this.setHSL(n,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*n+o[6]*s,this.g=o[1]*t+o[4]*n+o[7]*s,this.b=o[2]*t+o[5]*n+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Gt=new et;et.NAMES=uc;let ou=0;class eo extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=hi,this.side=An,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=zo,this.blendEquation=li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vi,this.stencilZFail=vi,this.stencilZPass=vi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==hi&&(n.blending=this.blending),this.side!==An&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bo&&(n.blendSrc=this.blendSrc),this.blendDst!==zo&&(n.blendDst=this.blendDst),this.blendEquation!==li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==vi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==vi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==vi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const a=[];for(const r in o){const c=o[r];delete c.metadata,a.push(c)}return a}if(t){const o=s(e.textures),a=s(e.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=t[o].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dc extends eo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=Za,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Pt=new D,As=new ht;class cn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Wr,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Yt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,o){return e*=this.itemSize,this.normalized&&(t=Yt(t,this.array),n=Yt(n,this.array),s=Yt(s,this.array),o=Yt(o,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wr&&(e.usage=this.usage),e}}class fc extends cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class hc extends cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class gt extends cn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let ru=0;const dn=new bt,yo=new Jt,Ri=new D,sn=new gi,ts=new gi,Ft=new D;class Ut extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rc(e)?hc:fc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ct().getNormalMatrix(e);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return yo.lookAt(e),yo.updateMatrix(),this.applyMatrix4(yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ri).negate(),this.translate(Ri.x,Ri.y,Ri.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,o=e.length;s<o;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const o=t[n];sn.setFromBufferAttribute(o),this.morphTargetsRelative?(Ft.addVectors(this.boundingBox.min,sn.min),this.boundingBox.expandByPoint(Ft),Ft.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(Ft)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let o=0,a=t.length;o<a;o++){const r=t[o];ts.setFromBufferAttribute(r),this.morphTargetsRelative?(Ft.addVectors(sn.min,ts.min),sn.expandByPoint(Ft),Ft.addVectors(sn.max,ts.max),sn.expandByPoint(Ft)):(sn.expandByPoint(ts.min),sn.expandByPoint(ts.max))}sn.getCenter(n);let s=0;for(let o=0,a=e.count;o<a;o++)Ft.fromBufferAttribute(e,o),s=Math.max(s,n.distanceToSquared(Ft));if(t)for(let o=0,a=t.length;o<a;o++){const r=t[o],c=this.morphTargetsRelative;for(let l=0,u=r.count;l<u;l++)Ft.fromBufferAttribute(r,l),c&&(Ri.fromBufferAttribute(e,l),Ft.add(Ri)),s=Math.max(s,n.distanceToSquared(Ft))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],c=[];for(let L=0;L<n.count;L++)r[L]=new D,c[L]=new D;const l=new D,u=new D,d=new D,f=new ht,p=new ht,g=new ht,_=new D,m=new D;function h(L,A,x){l.fromBufferAttribute(n,L),u.fromBufferAttribute(n,A),d.fromBufferAttribute(n,x),f.fromBufferAttribute(o,L),p.fromBufferAttribute(o,A),g.fromBufferAttribute(o,x),u.sub(l),d.sub(l),p.sub(f),g.sub(f);const U=1/(p.x*g.y-g.x*p.y);isFinite(U)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(U),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(U),r[L].add(_),r[A].add(_),r[x].add(_),c[L].add(m),c[A].add(m),c[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,A=S.length;L<A;++L){const x=S[L],U=x.start,k=x.count;for(let z=U,O=U+k;z<O;z+=3)h(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const y=new D,M=new D,P=new D,R=new D;function C(L){P.fromBufferAttribute(s,L),R.copy(P);const A=r[L];y.copy(A),y.sub(P.multiplyScalar(P.dot(A))).normalize(),M.crossVectors(R,A);const U=M.dot(c[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,U)}for(let L=0,A=S.length;L<A;++L){const x=S[L],U=x.start,k=x.count;for(let z=U,O=U+k;z<O;z+=3)C(e.getX(z+0)),C(e.getX(z+1)),C(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new D,o=new D,a=new D,r=new D,c=new D,l=new D,u=new D,d=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),u.subVectors(a,o),d.subVectors(s,o),u.cross(d),r.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),r.add(u),c.add(u),l.add(u),n.setXYZ(g,r.x,r.y,r.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),o.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,o),d.subVectors(s,o),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ft.fromBufferAttribute(e,t),Ft.normalize(),e.setXYZ(t,Ft.x,Ft.y,Ft.z)}toNonIndexed(){function e(r,c){const l=r.array,u=r.itemSize,d=r.normalized,f=new l.constructor(c.length*u);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){r.isInterleavedBufferAttribute?p=c[_]*r.data.stride+r.offset:p=c[_]*u;for(let h=0;h<u;h++)f[g++]=l[p++]}return new cn(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ut,n=this.index.array,s=this.attributes;for(const r in s){const c=s[r],l=e(c,n);t.setAttribute(r,l)}const o=this.morphAttributes;for(const r in o){const c=[],l=o[r];for(let u=0,d=l.length;u<d;u++){const f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[r]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,c=a.length;r<c;r++){const l=a[r];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let d=0,f=l.length;d<f;d++){const p=l[d];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(e.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const l in s){const u=s[l];this.setAttribute(l,u.clone(t))}const o=e.morphAttributes;for(const l in o){const u=[],d=o[l];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,u=a.length;l<u;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const r=e.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oa=new bt,ni=new Jl,Rs=new ms,ra=new D,Cs=new D,Ps=new D,Ds=new D,Eo=new D,Ls=new D,aa=new D,Is=new D;class b extends Jt{constructor(e=new Ut,t=new dc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=s.length;o<a;o++){const r=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const r=this.morphTargetInfluences;if(o&&r){Ls.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const u=r[c],d=o[c];u!==0&&(Eo.fromBufferAttribute(d,e),a?Ls.addScaledVector(Eo,u):Ls.addScaledVector(Eo.sub(t),u))}t.add(Ls)}return t}raycast(e,t){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(o),ni.copy(e.ray).recast(e.near),!(Rs.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Rs,ra)===null||ni.origin.distanceToSquared(ra)>(e.far-e.near)**2))&&(oa.copy(o).invert(),ni.copy(e.ray).applyMatrix4(oa),!(n.boundingBox!==null&&ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,n){let s;const o=this.geometry,a=this.material,r=o.index,c=o.attributes.position,l=o.attributes.uv,u=o.attributes.uv1,d=o.attributes.normal,f=o.groups,p=o.drawRange;if(r!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=a[m.materialIndex],S=Math.max(m.start,p.start),y=Math.min(r.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,P=y;M<P;M+=3){const R=r.getX(M),C=r.getX(M+1),L=r.getX(M+2);s=Us(this,h,e,n,l,u,d,R,C,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(r.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const S=r.getX(m),y=r.getX(m+1),M=r.getX(m+2);s=Us(this,a,e,n,l,u,d,S,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],h=a[m.materialIndex],S=Math.max(m.start,p.start),y=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=S,P=y;M<P;M+=3){const R=M,C=M+1,L=M+2;s=Us(this,h,e,n,l,u,d,R,C,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,h=_;m<h;m+=3){const S=m,y=m+1,M=m+2;s=Us(this,a,e,n,l,u,d,S,y,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function au(i,e,t,n,s,o,a,r){let c;if(e.side===Zt?c=n.intersectTriangle(a,o,s,!0,r):c=n.intersectTriangle(s,o,a,e.side===An,r),c===null)return null;Is.copy(r),Is.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Is);return l<t.near||l>t.far?null:{distance:l,point:Is.clone(),object:i}}function Us(i,e,t,n,s,o,a,r,c,l){i.getVertexPosition(r,Cs),i.getVertexPosition(c,Ps),i.getVertexPosition(l,Ds);const u=au(i,e,t,n,Cs,Ps,Ds,aa);if(u){const d=new D;xn.getBarycoord(aa,Cs,Ps,Ds,d),s&&(u.uv=xn.getInterpolatedAttribute(s,r,c,l,d,new ht)),o&&(u.uv1=xn.getInterpolatedAttribute(o,r,c,l,d,new ht)),a&&(u.normal=xn.getInterpolatedAttribute(a,r,c,l,d,new D),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:r,b:c,c:l,normal:new D,materialIndex:0};xn.getNormal(Cs,Ps,Ds,f.normal),u.face=f,u.barycoord=d}return u}class se extends Ut{constructor(e=1,t=1,n=1,s=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:o,depthSegments:a};const r=this;s=Math.floor(s),o=Math.floor(o),a=Math.floor(a);const c=[],l=[],u=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,o,0),g("z","y","x",1,-1,n,t,-e,a,o,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,o,4),g("x","y","z",-1,-1,e,t,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(d,2));function g(_,m,h,S,y,M,P,R,C,L,A){const x=M/C,U=P/L,k=M/2,z=P/2,O=R/2,V=C+1,Q=L+1;let $=0,j=0;const ve=new D;for(let we=0;we<Q;we++){const be=we*U-z;for(let Ze=0;Ze<V;Ze++){const ze=Ze*x-k;ve[_]=ze*S,ve[m]=be*y,ve[h]=O,l.push(ve.x,ve.y,ve.z),ve[_]=0,ve[m]=0,ve[h]=R>0?1:-1,u.push(ve.x,ve.y,ve.z),d.push(Ze/C),d.push(1-we/L),$+=1}}for(let we=0;we<L;we++)for(let be=0;be<C;be++){const Ze=f+be+V*we,ze=f+be+V*(we+1),E=f+(be+1)+V*(we+1),F=f+(be+1)+V*we;c.push(Ze,ze,F),c.push(ze,E,F),j+=6}r.addGroup(p,j,A),p+=j,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new se(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Yi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function qt(i){const e={};for(let t=0;t<i.length;t++){const n=Yi(i[t]);for(const s in n)e[s]=n[s]}return e}function cu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const mc={clone:Yi,merge:qt};var lu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,uu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends eo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lu,this.fragmentShader=uu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=cu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class gc extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=Nn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new D,ca=new ht,la=new ht;class hn extends gc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=fs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(as*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fs*2*Math.atan(Math.tan(as*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,ca,la),t.subVectors(la,ca)}setViewOffset(e,t,n,s,o,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(as*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,o=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;o+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const r=this.filmOffset;r!==0&&(o+=e*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ci=-90,Pi=1;class du extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new hn(Ci,Pi,e,t);s.layers=this.layers,this.add(s);const o=new hn(Ci,Pi,e,t);o.layers=this.layers,this.add(o);const a=new hn(Ci,Pi,e,t);a.layers=this.layers,this.add(a);const r=new hn(Ci,Pi,e,t);r.layers=this.layers,this.add(r);const c=new hn(Ci,Pi,e,t);c.layers=this.layers,this.add(c);const l=new hn(Ci,Pi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,o,a,r,c]=t;for(const l of t)this.remove(l);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,c,l,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,o),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,r),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(d,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class _c extends Vt{constructor(e,t,n,s,o,a,r,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Hi,super(e,t,n,s,o,a,r,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class fu extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new _c(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:En}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new se(5,5,5),o=new Wt({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:On});o.uniforms.tEquirect.value=t;const a=new b(s,o),r=t.minFilter;return t.minFilter===fi&&(t.minFilter=En),new du(1,10,this).update(e,a),t.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const o=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(o)}}class hu extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class pu extends Vt{constructor(e=null,t=1,n=1,s,o,a,r,c,l=Kt,u=Kt,d,f){super(null,a,r,c,l,u,s,o,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ls extends cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Di=new bt,ua=new bt,Ns=[],da=new gi,mu=new bt,ns=new b,is=new ms;class fa extends b{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,mu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),da.copy(e.boundingBox).applyMatrix4(Di),this.boundingBox.union(da)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Di),is.copy(e.boundingSphere).applyMatrix4(Di),this.boundingSphere.union(is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,a=e*o+1;for(let r=0;r<n.length;r++)n[r]=s[a+r]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ns.geometry=this.geometry,ns.material=this.material,ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),is.copy(this.boundingSphere),is.applyMatrix4(n),e.ray.intersectsSphere(is)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Di),ua.multiplyMatrices(n,Di),ns.matrixWorld=ua,ns.raycast(e,Ns);for(let a=0,r=Ns.length;a<r;a++){const c=Ns[a];c.instanceId=o,c.object=this,t.push(c)}Ns.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new pu(new Float32Array(s*this.count),s,this.count,Dr,Tn));const o=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const r=this.geometry.morphTargetsRelative?1:1-a,c=s*e;o[c]=r,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const To=new D,gu=new D,_u=new ct;class ai{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=To.subVectors(n,t).cross(gu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(To),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||_u.getNormalMatrix(e),s=this.coplanarPoint(To).applyMatrix4(e),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new ms,Fs=new D;class vc{constructor(e=new ai,t=new ai,n=new ai,s=new ai,o=new ai,a=new ai){this.planes=[e,t,n,s,o,a]}set(e,t,n,s,o,a){const r=this.planes;return r[0].copy(e),r[1].copy(t),r[2].copy(n),r[3].copy(s),r[4].copy(o),r[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn){const n=this.planes,s=e.elements,o=s[0],a=s[1],r=s[2],c=s[3],l=s[4],u=s[5],d=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],h=s[12],S=s[13],y=s[14],M=s[15];if(n[0].setComponents(c-o,f-l,m-p,M-h).normalize(),n[1].setComponents(c+o,f+l,m+p,M+h).normalize(),n[2].setComponents(c+a,f+u,m+g,M+S).normalize(),n[3].setComponents(c-a,f-u,m-g,M-S).normalize(),n[4].setComponents(c-r,f-d,m-_,M-y).normalize(),t===Nn)n[5].setComponents(c+r,f+d,m+_,M+y).normalize();else if(t===Js)n[5].setComponents(r,d,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Fs.x=s.normal.x>0?e.max.x:e.min.x,Fs.y=s.normal.y>0?e.max.y:e.min.y,Fs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Fs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class tt extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class xc extends Vt{constructor(e,t,n,s,o,a,r,c,l,u=zi){if(u!==zi&&u!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===zi&&(n=pi),n===void 0&&u===Xi&&(n=Wi),super(null,s,o,a,r,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=r!==void 0?r:Kt,this.minFilter=c!==void 0?c:Kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Jn extends Ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const o=[],a=[],r=[],c=[],l=new D,u=new ht;a.push(0,0,0),r.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=t;d++,f+=3){const p=n+d/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),r.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(r,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Jn(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ye extends Ut{constructor(e=1,t=1,n=1,s=32,o=1,a=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const u=[],d=[],f=[],p=[];let g=0;const _=[],m=n/2;let h=0;S(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new gt(d,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(p,2));function S(){const M=new D,P=new D;let R=0;const C=(t-e)/n;for(let L=0;L<=o;L++){const A=[],x=L/o,U=x*(t-e)+e;for(let k=0;k<=s;k++){const z=k/s,O=z*c+r,V=Math.sin(O),Q=Math.cos(O);P.x=U*V,P.y=-x*n+m,P.z=U*Q,d.push(P.x,P.y,P.z),M.set(V,C,Q).normalize(),f.push(M.x,M.y,M.z),p.push(z,1-x),A.push(g++)}_.push(A)}for(let L=0;L<s;L++)for(let A=0;A<o;A++){const x=_[A][L],U=_[A+1][L],k=_[A+1][L+1],z=_[A][L+1];(e>0||A!==0)&&(u.push(x,U,z),R+=3),(t>0||A!==o-1)&&(u.push(U,k,z),R+=3)}l.addGroup(h,R,0),h+=R}function y(M){const P=g,R=new ht,C=new D;let L=0;const A=M===!0?e:t,x=M===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*x,0),f.push(0,x,0),p.push(.5,.5),g++;const U=g;for(let k=0;k<=s;k++){const O=k/s*c+r,V=Math.cos(O),Q=Math.sin(O);C.x=A*Q,C.y=m*x,C.z=A*V,d.push(C.x,C.y,C.z),f.push(0,x,0),R.x=V*.5+.5,R.y=Q*.5*x+.5,p.push(R.x,R.y),g++}for(let k=0;k<s;k++){const z=P+k,O=U+k;M===!0?u.push(O,O+1,z):u.push(O+1,O,z),L+=3}l.addGroup(h,L,M===!0?1:2),h+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ye(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fn extends ye{constructor(e=1,t=1,n=32,s=1,o=!1,a=0,r=Math.PI*2){super(0,e,t,n,s,o,a,r),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(e){return new Fn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Fr extends Ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const o=[],a=[];r(s),l(n),u(),this.setAttribute("position",new gt(o,3)),this.setAttribute("normal",new gt(o.slice(),3)),this.setAttribute("uv",new gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(S){const y=new D,M=new D,P=new D;for(let R=0;R<t.length;R+=3)p(t[R+0],y),p(t[R+1],M),p(t[R+2],P),c(y,M,P,S)}function c(S,y,M,P){const R=P+1,C=[];for(let L=0;L<=R;L++){C[L]=[];const A=S.clone().lerp(M,L/R),x=y.clone().lerp(M,L/R),U=R-L;for(let k=0;k<=U;k++)k===0&&L===R?C[L][k]=A:C[L][k]=A.clone().lerp(x,k/U)}for(let L=0;L<R;L++)for(let A=0;A<2*(R-L)-1;A++){const x=Math.floor(A/2);A%2===0?(f(C[L][x+1]),f(C[L+1][x]),f(C[L][x])):(f(C[L][x+1]),f(C[L+1][x+1]),f(C[L+1][x]))}}function l(S){const y=new D;for(let M=0;M<o.length;M+=3)y.x=o[M+0],y.y=o[M+1],y.z=o[M+2],y.normalize().multiplyScalar(S),o[M+0]=y.x,o[M+1]=y.y,o[M+2]=y.z}function u(){const S=new D;for(let y=0;y<o.length;y+=3){S.x=o[y+0],S.y=o[y+1],S.z=o[y+2];const M=m(S)/2/Math.PI+.5,P=h(S)/Math.PI+.5;a.push(M,1-P)}g(),d()}function d(){for(let S=0;S<a.length;S+=6){const y=a[S+0],M=a[S+2],P=a[S+4],R=Math.max(y,M,P),C=Math.min(y,M,P);R>.9&&C<.1&&(y<.2&&(a[S+0]+=1),M<.2&&(a[S+2]+=1),P<.2&&(a[S+4]+=1))}}function f(S){o.push(S.x,S.y,S.z)}function p(S,y){const M=S*3;y.x=e[M+0],y.y=e[M+1],y.z=e[M+2]}function g(){const S=new D,y=new D,M=new D,P=new D,R=new ht,C=new ht,L=new ht;for(let A=0,x=0;A<o.length;A+=9,x+=6){S.set(o[A+0],o[A+1],o[A+2]),y.set(o[A+3],o[A+4],o[A+5]),M.set(o[A+6],o[A+7],o[A+8]),R.set(a[x+0],a[x+1]),C.set(a[x+2],a[x+3]),L.set(a[x+4],a[x+5]),P.copy(S).add(y).add(M).divideScalar(3);const U=m(P);_(R,x+0,S,U),_(C,x+2,y,U),_(L,x+4,M,U)}}function _(S,y,M,P){P<0&&S.x===1&&(a[y]=S.x-1),M.x===0&&M.z===0&&(a[y]=P/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function h(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fr(e.vertices,e.indices,e.radius,e.details)}}class Or extends Fr{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Or(e.radius,e.detail)}}class vt extends Ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const o=e/2,a=t/2,r=Math.floor(n),c=Math.floor(s),l=r+1,u=c+1,d=e/r,f=t/c,p=[],g=[],_=[],m=[];for(let h=0;h<u;h++){const S=h*f-a;for(let y=0;y<l;y++){const M=y*d-o;g.push(M,-S,0),_.push(0,0,1),m.push(y/r),m.push(1-h/c)}}for(let h=0;h<c;h++)for(let S=0;S<r;S++){const y=S+l*h,M=S+l*(h+1),P=S+1+l*(h+1),R=S+1+l*h;p.push(y,M,R),p.push(M,P,R)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vt(e.width,e.height,e.widthSegments,e.heightSegments)}}class Ht extends Ut{constructor(e=1,t=32,n=16,s=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:o,thetaStart:a,thetaLength:r},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+r,Math.PI);let l=0;const u=[],d=new D,f=new D,p=[],g=[],_=[],m=[];for(let h=0;h<=n;h++){const S=[],y=h/n;let M=0;h===0&&a===0?M=.5/t:h===n&&c===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){const R=P/t;d.x=-e*Math.cos(s+R*o)*Math.sin(a+y*r),d.y=e*Math.cos(a+y*r),d.z=e*Math.sin(s+R*o)*Math.sin(a+y*r),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(R+M,1-y),S.push(l++)}u.push(S)}for(let h=0;h<n;h++)for(let S=0;S<t;S++){const y=u[h][S+1],M=u[h][S],P=u[h+1][S],R=u[h+1][S+1];(h!==0||a>0)&&p.push(y,M,R),(h!==n-1||c<Math.PI)&&p.push(M,P,R)}this.setIndex(p),this.setAttribute("position",new gt(g,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class zt extends Ut{constructor(e=1,t=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const a=[],r=[],c=[],l=[],u=new D,d=new D,f=new D;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const _=g/s*o,m=p/n*Math.PI*2;d.x=(e+t*Math.cos(m))*Math.cos(_),d.y=(e+t*Math.cos(m))*Math.sin(_),d.z=t*Math.sin(m),r.push(d.x,d.y,d.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),f.subVectors(d,u).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,h=(s+1)*(p-1)+g,S=(s+1)*p+g;a.push(_,m,S),a.push(m,h,S)}this.setIndex(a),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(c,3)),this.setAttribute("uv",new gt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class vu extends eo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class xu extends eo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ha={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Mu{constructor(e,t,n){const s=this;let o=!1,a=0,r=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){r++,o===!1&&s.onStart!==void 0&&s.onStart(u,a,r),o=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,r),a===r&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){const d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=l.length;d<f;d+=2){const p=l[d],g=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}}const Su=new Mu;class Br{constructor(e){this.manager=e!==void 0?e:Su,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,o){n.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Br.DEFAULT_MATERIAL_NAME="__DEFAULT";class wu extends Br{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,a=ha.get(e);if(a!==void 0)return o.manager.itemStart(e),setTimeout(function(){t&&t(a),o.manager.itemEnd(e)},0),a;const r=hs("img");function c(){u(),ha.add(e,this),t&&t(this),o.manager.itemEnd(e)}function l(d){u(),s&&s(d),o.manager.itemError(e),o.manager.itemEnd(e)}function u(){r.removeEventListener("load",c,!1),r.removeEventListener("error",l,!1)}return r.addEventListener("load",c,!1),r.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),o.manager.itemStart(e),r.src=e,r}}class yu extends Br{constructor(e){super(e)}load(e,t,n,s){const o=new Vt,a=new wu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(r){o.image=r,o.needsUpdate=!0,t!==void 0&&t(o)},n,s),o}}class Mc extends gc{constructor(e=-1,t=1,n=1,s=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-e,a=n+e,r=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,a=o+l*this.view.width,r-=u*this.view.offsetY,c=r-u*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Eu extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Sc{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pa(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=pa();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function pa(){return performance.now()}function ma(i,e,t,n){const s=Tu(n);switch(t){case Qa:return i*e;case tc:return i*e;case nc:return i*e*2;case Dr:return i*e/s.components*s.byteLength;case Lr:return i*e/s.components*s.byteLength;case ic:return i*e*2/s.components*s.byteLength;case Ir:return i*e*2/s.components*s.byteLength;case ec:return i*e*3/s.components*s.byteLength;case Mn:return i*e*4/s.components*s.byteLength;case Ur:return i*e*4/s.components*s.byteLength;case Vs:case Ws:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xs:case Ys:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:case Qo:return Math.max(i,16)*Math.max(e,8)/4;case $o:case Jo:return Math.max(i,8)*Math.max(e,8)/2;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sr:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case or:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case rr:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ar:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cr:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case lr:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ur:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case dr:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fr:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case hr:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case pr:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mr:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gr:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qs:case _r:case vr:return Math.ceil(i/4)*Math.ceil(e/4)*16;case sc:case xr:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mr:case Sr:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tu(i){switch(i){case kn:case $a:return{byteLength:1,components:1};case ds:case ja:case qi:return{byteLength:2,components:1};case Cr:case Pr:return{byteLength:2,components:4};case pi:case Rr:case Tn:return{byteLength:4,components:1};case Ja:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ar}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ar);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function wc(){let i=null,e=!1,t=null,n=null;function s(o,a){t(o,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){i=o}}}function bu(i){const e=new WeakMap;function t(r,c){const l=r.array,u=r.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),r.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,c,l){const u=c.array,d=c.updateRanges;if(i.bindBuffer(l,r),d.length===0)i.bufferSubData(l,0,u);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),e.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=e.get(r);c&&(i.deleteBuffer(c.buffer),e.delete(r))}function a(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const u=e.get(r);(!u||u.version<r.version)&&e.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=e.get(r);if(l===void 0)e.set(r,t(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,r,c),l.version=r.version}}return{get:s,remove:o,update:a}}var Au=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ru=`#ifdef USE_ALPHAHASH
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
#endif`,Cu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Du=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Iu=`#ifdef USE_AOMAP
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
#endif`,Uu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nu=`#ifdef USE_BATCHING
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
#endif`,Fu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ou=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ku=`#ifdef USE_IRIDESCENCE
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
#endif`,Gu=`#ifdef USE_BUMPMAP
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
#endif`,Hu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$u=`#define PI 3.141592653589793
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
} // validated`,ju=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ju=`vec3 transformedNormal = objectNormal;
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
#endif`,Qu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ed=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,td=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,id="gl_FragColor = linearToOutputTexel( gl_FragColor );",sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,od=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pd=`#ifdef USE_GRADIENTMAP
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
}`,md=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_d=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vd=`uniform bool receiveShadow;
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
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,Md=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ed=`PhysicalMaterial material;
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
#endif`,Td=`struct PhysicalMaterial {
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
}`,bd=`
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
#endif`,Ad=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ld=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Id=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ud=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fd=`#if defined( USE_POINTS_UV )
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
#endif`,Od=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hd=`#ifdef USE_MORPHTARGETS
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
#endif`,Vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kd=`#ifdef USE_NORMALMAP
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
#endif`,$d=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ef=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,of=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,af=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ff=`float getShadowMask() {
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
}`,hf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pf=`#ifdef USE_SKINNING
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
#endif`,mf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gf=`#ifdef USE_SKINNING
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
#endif`,_f=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sf=`#ifdef USE_TRANSMISSION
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
#endif`,wf=`#ifdef USE_TRANSMISSION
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
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ef=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Af=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rf=`uniform sampler2D t2D;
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
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`#include <common>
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
}`,Uf=`#if DEPTH_PACKING == 3200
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
}`,Nf=`#define DISTANCE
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
}`,Ff=`#define DISTANCE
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
}`,Of=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zf=`uniform float scale;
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
}`,kf=`uniform vec3 diffuse;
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
}`,Gf=`#include <common>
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
}`,Hf=`uniform vec3 diffuse;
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
}`,Vf=`#define LAMBERT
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
}`,Wf=`#define LAMBERT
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
}`,Xf=`#define MATCAP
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
}`,Yf=`#define MATCAP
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
}`,qf=`#define NORMAL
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
}`,Zf=`#define NORMAL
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
}`,Kf=`#define PHONG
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
}`,$f=`#define PHONG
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
}`,jf=`#define STANDARD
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
}`,Jf=`#define STANDARD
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
}`,Qf=`#define TOON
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
}`,eh=`#define TOON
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
}`,th=`uniform float size;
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
}`,nh=`uniform vec3 diffuse;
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
}`,ih=`#include <common>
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
}`,sh=`uniform vec3 color;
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
}`,oh=`uniform float rotation;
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
}`,rh=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Au,alphahash_pars_fragment:Ru,alphamap_fragment:Cu,alphamap_pars_fragment:Pu,alphatest_fragment:Du,alphatest_pars_fragment:Lu,aomap_fragment:Iu,aomap_pars_fragment:Uu,batching_pars_vertex:Nu,batching_vertex:Fu,begin_vertex:Ou,beginnormal_vertex:Bu,bsdfs:zu,iridescence_fragment:ku,bumpmap_pars_fragment:Gu,clipping_planes_fragment:Hu,clipping_planes_pars_fragment:Vu,clipping_planes_pars_vertex:Wu,clipping_planes_vertex:Xu,color_fragment:Yu,color_pars_fragment:qu,color_pars_vertex:Zu,color_vertex:Ku,common:$u,cube_uv_reflection_fragment:ju,defaultnormal_vertex:Ju,displacementmap_pars_vertex:Qu,displacementmap_vertex:ed,emissivemap_fragment:td,emissivemap_pars_fragment:nd,colorspace_fragment:id,colorspace_pars_fragment:sd,envmap_fragment:od,envmap_common_pars_fragment:rd,envmap_pars_fragment:ad,envmap_pars_vertex:cd,envmap_physical_pars_fragment:xd,envmap_vertex:ld,fog_vertex:ud,fog_pars_vertex:dd,fog_fragment:fd,fog_pars_fragment:hd,gradientmap_pars_fragment:pd,lightmap_pars_fragment:md,lights_lambert_fragment:gd,lights_lambert_pars_fragment:_d,lights_pars_begin:vd,lights_toon_fragment:Md,lights_toon_pars_fragment:Sd,lights_phong_fragment:wd,lights_phong_pars_fragment:yd,lights_physical_fragment:Ed,lights_physical_pars_fragment:Td,lights_fragment_begin:bd,lights_fragment_maps:Ad,lights_fragment_end:Rd,logdepthbuf_fragment:Cd,logdepthbuf_pars_fragment:Pd,logdepthbuf_pars_vertex:Dd,logdepthbuf_vertex:Ld,map_fragment:Id,map_pars_fragment:Ud,map_particle_fragment:Nd,map_particle_pars_fragment:Fd,metalnessmap_fragment:Od,metalnessmap_pars_fragment:Bd,morphinstance_vertex:zd,morphcolor_vertex:kd,morphnormal_vertex:Gd,morphtarget_pars_vertex:Hd,morphtarget_vertex:Vd,normal_fragment_begin:Wd,normal_fragment_maps:Xd,normal_pars_fragment:Yd,normal_pars_vertex:qd,normal_vertex:Zd,normalmap_pars_fragment:Kd,clearcoat_normal_fragment_begin:$d,clearcoat_normal_fragment_maps:jd,clearcoat_pars_fragment:Jd,iridescence_pars_fragment:Qd,opaque_fragment:ef,packing:tf,premultiplied_alpha_fragment:nf,project_vertex:sf,dithering_fragment:of,dithering_pars_fragment:rf,roughnessmap_fragment:af,roughnessmap_pars_fragment:cf,shadowmap_pars_fragment:lf,shadowmap_pars_vertex:uf,shadowmap_vertex:df,shadowmask_pars_fragment:ff,skinbase_vertex:hf,skinning_pars_vertex:pf,skinning_vertex:mf,skinnormal_vertex:gf,specularmap_fragment:_f,specularmap_pars_fragment:vf,tonemapping_fragment:xf,tonemapping_pars_fragment:Mf,transmission_fragment:Sf,transmission_pars_fragment:wf,uv_pars_fragment:yf,uv_pars_vertex:Ef,uv_vertex:Tf,worldpos_vertex:bf,background_vert:Af,background_frag:Rf,backgroundCube_vert:Cf,backgroundCube_frag:Pf,cube_vert:Df,cube_frag:Lf,depth_vert:If,depth_frag:Uf,distanceRGBA_vert:Nf,distanceRGBA_frag:Ff,equirect_vert:Of,equirect_frag:Bf,linedashed_vert:zf,linedashed_frag:kf,meshbasic_vert:Gf,meshbasic_frag:Hf,meshlambert_vert:Vf,meshlambert_frag:Wf,meshmatcap_vert:Xf,meshmatcap_frag:Yf,meshnormal_vert:qf,meshnormal_frag:Zf,meshphong_vert:Kf,meshphong_frag:$f,meshphysical_vert:jf,meshphysical_frag:Jf,meshtoon_vert:Qf,meshtoon_frag:eh,points_vert:th,points_frag:nh,shadow_vert:ih,shadow_frag:sh,sprite_vert:oh,sprite_frag:rh},Ie={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},yn={basic:{uniforms:qt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:qt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:qt([Ie.common,Ie.specularmap,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:qt([Ie.common,Ie.envmap,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.roughnessmap,Ie.metalnessmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:qt([Ie.common,Ie.aomap,Ie.lightmap,Ie.emissivemap,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.gradientmap,Ie.fog,Ie.lights,{emissive:{value:new et(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:qt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,Ie.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:qt([Ie.points,Ie.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:qt([Ie.common,Ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:qt([Ie.common,Ie.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:qt([Ie.common,Ie.bumpmap,Ie.normalmap,Ie.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:qt([Ie.sprite,Ie.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distanceRGBA:{uniforms:qt([Ie.common,Ie.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distanceRGBA_vert,fragmentShader:ut.distanceRGBA_frag},shadow:{uniforms:qt([Ie.lights,Ie.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};yn.physical={uniforms:qt([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Os={r:0,b:0,g:0},si=new Gn,ah=new bt;function ch(i,e,t,n,s,o,a){const r=new et(0);let c=o===!0?0:1,l,u,d=null,f=0,p=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?t:e).get(M)),M}function _(y){let M=!1;const P=g(y);P===null?h(r,c):P&&P.isColor&&(h(P,1),M=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,M){const P=g(M);P&&(P.isCubeTexture||P.mapping===Qs)?(u===void 0&&(u=new b(new se(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:Yi(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,C,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),si.copy(M.backgroundRotation),si.x*=-1,si.y*=-1,si.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),u.material.uniforms.envMap.value=P,u.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ah.makeRotationFromEuler(si)),u.material.toneMapped=_t.getTransfer(P.colorSpace)!==xt,(d!==P||f!==P.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,d=P,f=P.version,p=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):P&&P.isTexture&&(l===void 0&&(l=new b(new vt(2,2),new Wt({name:"BackgroundMaterial",uniforms:Yi(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=P,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=_t.getTransfer(P.colorSpace)!==xt,P.matrixAutoUpdate===!0&&P.updateMatrix(),l.material.uniforms.uvTransform.value.copy(P.matrix),(d!==P||f!==P.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=P,f=P.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function h(y,M){y.getRGB(Os,pc(i)),n.buffers.color.setClear(Os.r,Os.g,Os.b,M,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return r},setClearColor:function(y,M=1){r.set(y),c=M,h(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,h(r,c)},render:_,addToRenderList:m,dispose:S}}function lh(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,a=!1;function r(x,U,k,z,O){let V=!1;const Q=d(z,k,U);o!==Q&&(o=Q,l(o.object)),V=p(x,z,k,O),V&&g(x,z,k,O),O!==null&&e.update(O,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,M(x,U,k,z),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function d(x,U,k){const z=k.wireframe===!0;let O=n[x.id];O===void 0&&(O={},n[x.id]=O);let V=O[U.id];V===void 0&&(V={},O[U.id]=V);let Q=V[z];return Q===void 0&&(Q=f(c()),V[z]=Q),Q}function f(x){const U=[],k=[],z=[];for(let O=0;O<t;O++)U[O]=0,k[O]=0,z[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:k,attributeDivisors:z,object:x,attributes:{},index:null}}function p(x,U,k,z){const O=o.attributes,V=U.attributes;let Q=0;const $=k.getAttributes();for(const j in $)if($[j].location>=0){const we=O[j];let be=V[j];if(be===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(be=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(be=x.instanceColor)),we===void 0||we.attribute!==be||be&&we.data!==be.data)return!0;Q++}return o.attributesNum!==Q||o.index!==z}function g(x,U,k,z){const O={},V=U.attributes;let Q=0;const $=k.getAttributes();for(const j in $)if($[j].location>=0){let we=V[j];we===void 0&&(j==="instanceMatrix"&&x.instanceMatrix&&(we=x.instanceMatrix),j==="instanceColor"&&x.instanceColor&&(we=x.instanceColor));const be={};be.attribute=we,we&&we.data&&(be.data=we.data),O[j]=be,Q++}o.attributes=O,o.attributesNum=Q,o.index=z}function _(){const x=o.newAttributes;for(let U=0,k=x.length;U<k;U++)x[U]=0}function m(x){h(x,0)}function h(x,U){const k=o.newAttributes,z=o.enabledAttributes,O=o.attributeDivisors;k[x]=1,z[x]===0&&(i.enableVertexAttribArray(x),z[x]=1),O[x]!==U&&(i.vertexAttribDivisor(x,U),O[x]=U)}function S(){const x=o.newAttributes,U=o.enabledAttributes;for(let k=0,z=U.length;k<z;k++)U[k]!==x[k]&&(i.disableVertexAttribArray(k),U[k]=0)}function y(x,U,k,z,O,V,Q){Q===!0?i.vertexAttribIPointer(x,U,k,O,V):i.vertexAttribPointer(x,U,k,z,O,V)}function M(x,U,k,z){_();const O=z.attributes,V=k.getAttributes(),Q=U.defaultAttributeValues;for(const $ in V){const j=V[$];if(j.location>=0){let ve=O[$];if(ve===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(ve=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(ve=x.instanceColor)),ve!==void 0){const we=ve.normalized,be=ve.itemSize,Ze=e.get(ve);if(Ze===void 0)continue;const ze=Ze.buffer,E=Ze.type,F=Ze.bytesPerElement,ie=E===i.INT||E===i.UNSIGNED_INT||ve.gpuType===Rr;if(ve.isInterleavedBufferAttribute){const Y=ve.data,ee=Y.stride,H=ve.offset;if(Y.isInstancedInterleavedBuffer){for(let ne=0;ne<j.locationSize;ne++)h(j.location+ne,Y.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ne=0;ne<j.locationSize;ne++)m(j.location+ne);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let ne=0;ne<j.locationSize;ne++)y(j.location+ne,be/j.locationSize,E,we,ee*F,(H+be/j.locationSize*ne)*F,ie)}else{if(ve.isInstancedBufferAttribute){for(let Y=0;Y<j.locationSize;Y++)h(j.location+Y,ve.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Y=0;Y<j.locationSize;Y++)m(j.location+Y);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let Y=0;Y<j.locationSize;Y++)y(j.location+Y,be/j.locationSize,E,we,be*F,be/j.locationSize*Y*F,ie)}}else if(Q!==void 0){const we=Q[$];if(we!==void 0)switch(we.length){case 2:i.vertexAttrib2fv(j.location,we);break;case 3:i.vertexAttrib3fv(j.location,we);break;case 4:i.vertexAttrib4fv(j.location,we);break;default:i.vertexAttrib1fv(j.location,we)}}}}S()}function P(){L();for(const x in n){const U=n[x];for(const k in U){const z=U[k];for(const O in z)u(z[O].object),delete z[O];delete U[k]}delete n[x]}}function R(x){if(n[x.id]===void 0)return;const U=n[x.id];for(const k in U){const z=U[k];for(const O in z)u(z[O].object),delete z[O];delete U[k]}delete n[x.id]}function C(x){for(const U in n){const k=n[U];if(k[x.id]===void 0)continue;const z=k[x.id];for(const O in z)u(z[O].object),delete z[O];delete k[x.id]}}function L(){A(),a=!0,o!==s&&(o=s,l(o.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:L,resetDefaultState:A,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function uh(i,e,t){let n;function s(l){n=l}function o(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function a(l,u,d){d!==0&&(i.drawArraysInstanced(n,l,u,d),t.update(u,n,d))}function r(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let g=0;g<d;g++)p+=u[g];t.update(p,n,1)}function c(l,u,d,f){if(d===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)a(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_]*f[_];t.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function dh(i,e,t,n){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(C){return!(C!==Mn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(C){const L=C===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==kn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Tn&&!L)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const d=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:P,maxSamples:R}}function fh(i){const e=this;let t=null,n=0,s=!1,o=!1;const a=new ai,r=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,h=i.get(d);if(!s||g===null||g.length===0||o&&!m)o?u(null):l();else{const S=o?0:n,y=S*4;let M=h.clippingState||null;c.value=M,M=u(g,f,y,p);for(let P=0;P!==y;++P)M[P]=t[P];h.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const h=p+_*4,S=f.matrixWorldInverse;r.getNormalMatrix(S),(m===null||m.length<h)&&(m=new Float32Array(h));for(let y=0,M=p;y!==_;++y,M+=4)a.copy(d[y]).applyMatrix4(S,r),a.normal.toArray(m,M),m[M+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function hh(i){let e=new WeakMap;function t(a,r){return r===qo?a.mapping=Hi:r===Zo&&(a.mapping=Vi),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===qo||r===Zo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new fu(c.height);return l.fromEquirectangularTexture(i,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){const r=a.target;r.removeEventListener("dispose",s);const c=e.get(r);c!==void 0&&(e.delete(r),c.dispose())}function o(){e=new WeakMap}return{get:n,dispose:o}}const Oi=4,ga=[.125,.215,.35,.446,.526,.582],ui=20,bo=new Mc,_a=new et;let Ao=null,Ro=0,Co=0,Po=!1;const ci=(1+Math.sqrt(5))/2,Li=1/ci,va=[new D(-ci,Li,0),new D(ci,Li,0),new D(-Li,0,ci),new D(Li,0,ci),new D(0,ci,-Li),new D(0,ci,Li),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class xa{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(e,n,s,o),t>0&&this._blur(o,0,0,t),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sa(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ao,Ro,Co),this._renderer.xr.enabled=Po,e.scissorTest=!1,Bs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===Vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ao=this._renderer.getRenderTarget(),Ro=this._renderer.getActiveCubeFace(),Co=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:qi,format:Mn,colorSpace:mi,depthBuffer:!1},s=Ma(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ma(e,t,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ph(o)),this._blurMaterial=mh(o,e,t)}return s}_compileMaterial(e){const t=new b(this._lodPlanes[0],e);this._renderer.compile(t,bo)}_sceneToCubeUV(e,t,n,s){const r=new hn(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(_a),u.toneMapping=Bn,u.autoClear=!1;const p=new dc({name:"PMREM.Background",side:Zt,depthWrite:!1,depthTest:!1}),g=new b(new se,p);let _=!1;const m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,_=!0):(p.color.copy(_a),_=!0);for(let h=0;h<6;h++){const S=h%3;S===0?(r.up.set(0,c[h],0),r.lookAt(l[h],0,0)):S===1?(r.up.set(0,0,c[h]),r.lookAt(0,l[h],0)):(r.up.set(0,c[h],0),r.lookAt(0,0,l[h]));const y=this._cubeSize;Bs(s,S*y,h>2?y:0,y,y),u.setRenderTarget(s),_&&u.render(g,r),u.render(e,r)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Hi||e.mapping===Vi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wa()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sa());const o=s?this._cubemapMaterial:this._equirectMaterial,a=new b(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=e;const c=this._cubeSize;Bs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,bo)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=va[(s-o-1)%va.length];this._blur(e,o-1,o,a,r)}t.autoClear=n}_blur(e,t,n,s,o){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",o),this._halfBlur(a,e,n,n,s,"longitudinal",o)}_halfBlur(e,t,n,s,o,a,r){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new b(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*ui-1),_=o/g,m=isFinite(o)?1+Math.floor(u*_):ui;m>ui&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);const h=[];let S=0;for(let C=0;C<ui;++C){const L=C/_,A=Math.exp(-L*L/2);h.push(A),C===0?S+=A:C<m&&(S+=2*A)}for(let C=0;C<h.length;C++)h[C]=h[C]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=h,f.latitudinal.value=a==="latitudinal",r&&(f.poleAxis.value=r);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const M=this._sizeLods[s],P=3*M*(s>y-Oi?s-y+Oi:0),R=4*(this._cubeSize-M);Bs(t,P,R,3*M,2*M),c.setRenderTarget(t),c.render(d,bo)}}function ph(i){const e=[],t=[],n=[];let s=i;const o=i-Oi+1+ga.length;for(let a=0;a<o;a++){const r=Math.pow(2,s);t.push(r);let c=1/r;a>i-Oi?c=ga[a-i+Oi-1]:a===0&&(c=0),n.push(c);const l=1/(r-2),u=-l,d=1+l,f=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,g=6,_=3,m=2,h=1,S=new Float32Array(_*g*p),y=new Float32Array(m*g*p),M=new Float32Array(h*g*p);for(let R=0;R<p;R++){const C=R%3*2/3-1,L=R>2?0:-1,A=[C,L,0,C+2/3,L,0,C+2/3,L+1,0,C,L,0,C+2/3,L+1,0,C,L+1,0];S.set(A,_*g*R),y.set(f,m*g*R);const x=[R,R,R,R,R,R];M.set(x,h*g*R)}const P=new Ut;P.setAttribute("position",new cn(S,_)),P.setAttribute("uv",new cn(y,m)),P.setAttribute("faceIndex",new cn(M,h)),e.push(P),s>Oi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ma(i,e,t){const n=new jn(i,e,t);return n.texture.mapping=Qs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Bs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function mh(i,e,t){const n=new Float32Array(ui),s=new D(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zr(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function Sa(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zr(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function wa(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function zr(){return`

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
	`}function gh(i){let e=new WeakMap,t=null;function n(r){if(r&&r.isTexture){const c=r.mapping,l=c===qo||c===Zo,u=c===Hi||c===Vi;if(l||u){let d=e.get(r);const f=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return t===null&&(t=new xa(i)),d=l?t.fromEquirectangular(r,d):t.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,e.set(r,d),d.texture;if(d!==void 0)return d.texture;{const p=r.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new xa(i)),d=l?t.fromEquirectangular(r):t.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,e.set(r,d),r.addEventListener("dispose",o),d.texture):null}}}return r}function s(r){let c=0;const l=6;for(let u=0;u<l;u++)r[u]!==void 0&&c++;return c===l}function o(r){const c=r.target;c.removeEventListener("dispose",o);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function _h(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Fi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vh(i,e,t,n){const s={},o=new WeakMap;function a(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const p=o.get(f);p&&(e.remove(p),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function r(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(d){const f=d.attributes;for(const p in f)e.update(f[p],i.ARRAY_BUFFER)}function l(d){const f=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const S=p.array;_=p.version;for(let y=0,M=S.length;y<M;y+=3){const P=S[y+0],R=S[y+1],C=S[y+2];f.push(P,R,R,C,C,P)}}else if(g!==void 0){const S=g.array;_=g.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const P=y+0,R=y+1,C=y+2;f.push(P,R,R,C,C,P)}}else return;const m=new(rc(f)?hc:fc)(f,1);m.version=_;const h=o.get(d);h&&e.remove(h),o.set(d,m)}function u(d){const f=o.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return o.get(d)}return{get:r,update:c,getWireframeAttribute:u}}function xh(i,e,t){let n;function s(f){n=f}let o,a;function r(f){o=f.type,a=f.bytesPerElement}function c(f,p){i.drawElements(n,p,o,f*a),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,o,f*a,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,f,0,g);let m=0;for(let h=0;h<g;h++)m+=p[h];t.update(m,n,1)}function d(f,p,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<f.length;h++)l(f[h]/a,p[h],_[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,o,f,0,_,0,g);let h=0;for(let S=0;S<g;S++)h+=p[S]*_[S];t.update(h,n,1)}}this.setMode=s,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Mh(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=r*(o/3);break;case i.LINES:t.lines+=r*(o/2);break;case i.LINE_STRIP:t.lines+=r*(o-1);break;case i.LINE_LOOP:t.lines+=r*o;break;case i.POINTS:t.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Sh(i,e,t){const n=new WeakMap,s=new Rt;function o(a,r,c){const l=a.morphTargetInfluences,u=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=u!==void 0?u.length:0;let f=n.get(r);if(f===void 0||f.count!==d){let x=function(){L.dispose(),n.delete(r),r.removeEventListener("dispose",x)};var p=x;f!==void 0&&f.texture.dispose();const g=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,h=r.morphAttributes.position||[],S=r.morphAttributes.normal||[],y=r.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let P=r.attributes.position.count*M,R=1;P>e.maxTextureSize&&(R=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const C=new Float32Array(P*R*4*d),L=new cc(C,P,R,d);L.type=Tn,L.needsUpdate=!0;const A=M*4;for(let U=0;U<d;U++){const k=h[U],z=S[U],O=y[U],V=P*R*4*U;for(let Q=0;Q<k.count;Q++){const $=Q*A;g===!0&&(s.fromBufferAttribute(k,Q),C[V+$+0]=s.x,C[V+$+1]=s.y,C[V+$+2]=s.z,C[V+$+3]=0),_===!0&&(s.fromBufferAttribute(z,Q),C[V+$+4]=s.x,C[V+$+5]=s.y,C[V+$+6]=s.z,C[V+$+7]=0),m===!0&&(s.fromBufferAttribute(O,Q),C[V+$+8]=s.x,C[V+$+9]=s.y,C[V+$+10]=s.z,C[V+$+11]=O.itemSize===4?s.w:1)}}f={count:d,texture:L,size:new ht(P,R)},n.set(r,f),r.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=r.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function wh(i,e,t,n){let s=new WeakMap;function o(c){const l=n.render.frame,u=c.geometry,d=e.get(c,u);if(s.get(d)!==l&&(e.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:o,dispose:a}}const yc=new Vt,ya=new xc(1,1),Ec=new cc,Tc=new $l,bc=new _c,Ea=[],Ta=[],ba=new Float32Array(16),Aa=new Float32Array(9),Ra=new Float32Array(4);function $i(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let o=Ea[s];if(o===void 0&&(o=new Float32Array(s),Ea[s]=o),e!==0){n.toArray(o,0);for(let a=1,r=0;a!==e;++a)r+=t,i[a].toArray(o,r)}return o}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function It(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function to(i,e){let t=Ta[e];t===void 0&&(t=new Int32Array(e),Ta[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Eh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),It(t,e)}}function Th(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),It(t,e)}}function bh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),It(t,e)}}function Ah(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;Ra.set(n),i.uniformMatrix2fv(this.addr,!1,Ra),It(t,n)}}function Rh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;Aa.set(n),i.uniformMatrix3fv(this.addr,!1,Aa),It(t,n)}}function Ch(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,n))return;ba.set(n),i.uniformMatrix4fv(this.addr,!1,ba),It(t,n)}}function Ph(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Dh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),It(t,e)}}function Lh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),It(t,e)}}function Ih(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),It(t,e)}}function Uh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),It(t,e)}}function Fh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),It(t,e)}}function Oh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),It(t,e)}}function Bh(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(ya.compareFunction=oc,o=ya):o=yc,t.setTexture2D(e||o,s)}function zh(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Tc,s)}function kh(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||bc,s)}function Gh(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ec,s)}function Hh(i){switch(i){case 5126:return yh;case 35664:return Eh;case 35665:return Th;case 35666:return bh;case 35674:return Ah;case 35675:return Rh;case 35676:return Ch;case 5124:case 35670:return Ph;case 35667:case 35671:return Dh;case 35668:case 35672:return Lh;case 35669:case 35673:return Ih;case 5125:return Uh;case 36294:return Nh;case 36295:return Fh;case 36296:return Oh;case 35678:case 36198:case 36298:case 36306:case 35682:return Bh;case 35679:case 36299:case 36307:return zh;case 35680:case 36300:case 36308:case 36293:return kh;case 36289:case 36303:case 36311:case 36292:return Gh}}function Vh(i,e){i.uniform1fv(this.addr,e)}function Wh(i,e){const t=$i(e,this.size,2);i.uniform2fv(this.addr,t)}function Xh(i,e){const t=$i(e,this.size,3);i.uniform3fv(this.addr,t)}function Yh(i,e){const t=$i(e,this.size,4);i.uniform4fv(this.addr,t)}function qh(i,e){const t=$i(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zh(i,e){const t=$i(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Kh(i,e){const t=$i(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function $h(i,e){i.uniform1iv(this.addr,e)}function jh(i,e){i.uniform2iv(this.addr,e)}function Jh(i,e){i.uniform3iv(this.addr,e)}function Qh(i,e){i.uniform4iv(this.addr,e)}function ep(i,e){i.uniform1uiv(this.addr,e)}function tp(i,e){i.uniform2uiv(this.addr,e)}function np(i,e){i.uniform3uiv(this.addr,e)}function ip(i,e){i.uniform4uiv(this.addr,e)}function sp(i,e,t){const n=this.cache,s=e.length,o=to(t,s);Lt(n,o)||(i.uniform1iv(this.addr,o),It(n,o));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||yc,o[a])}function op(i,e,t){const n=this.cache,s=e.length,o=to(t,s);Lt(n,o)||(i.uniform1iv(this.addr,o),It(n,o));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Tc,o[a])}function rp(i,e,t){const n=this.cache,s=e.length,o=to(t,s);Lt(n,o)||(i.uniform1iv(this.addr,o),It(n,o));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||bc,o[a])}function ap(i,e,t){const n=this.cache,s=e.length,o=to(t,s);Lt(n,o)||(i.uniform1iv(this.addr,o),It(n,o));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ec,o[a])}function cp(i){switch(i){case 5126:return Vh;case 35664:return Wh;case 35665:return Xh;case 35666:return Yh;case 35674:return qh;case 35675:return Zh;case 35676:return Kh;case 5124:case 35670:return $h;case 35667:case 35671:return jh;case 35668:case 35672:return Jh;case 35669:case 35673:return Qh;case 5125:return ep;case 36294:return tp;case 36295:return np;case 36296:return ip;case 35678:case 36198:case 36298:case 36306:case 35682:return sp;case 35679:case 36299:case 36307:return op;case 35680:case 36300:case 36308:case 36293:return rp;case 36289:case 36303:case 36311:case 36292:return ap}}class lp{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Hh(t.type)}}class up{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cp(t.type)}}class dp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let o=0,a=s.length;o!==a;++o){const r=s[o];r.setValue(e,t[r.id],n)}}}const Do=/(\w+)(\])?(\[|\.)?/g;function Ca(i,e){i.seq.push(e),i.map[e.id]=e}function fp(i,e,t){const n=i.name,s=n.length;for(Do.lastIndex=0;;){const o=Do.exec(n),a=Do.lastIndex;let r=o[1];const c=o[2]==="]",l=o[3];if(c&&(r=r|0),l===void 0||l==="["&&a+2===s){Ca(t,l===void 0?new lp(r,i,e):new up(r,i,e));break}else{let d=t.map[r];d===void 0&&(d=new dp(r),Ca(t,d)),t=d}}}class Zs{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=e.getActiveUniform(t,s),a=e.getUniformLocation(t,o.name);fp(o,a,this)}}setValue(e,t,n,s){const o=this.map[t];o!==void 0&&o.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let o=0,a=t.length;o!==a;++o){const r=t[o],c=n[r.id];c.needsUpdate!==!1&&r.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,o=e.length;s!==o;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Pa(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const hp=37297;let pp=0;function mp(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let a=s;a<o;a++){const r=a+1;n.push(`${r===e?">":" "} ${r}: ${t[a]}`)}return n.join(`
`)}const Da=new ct;function gp(i){_t._getMatrix(Da,_t.workingColorSpace,i);const e=`mat3( ${Da.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(i)){case js:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function La(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+mp(i.getShaderSource(e),a)}else return s}function _p(i,e){const t=gp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function vp(i,e){let t;switch(e){case rl:t="Linear";break;case al:t="Reinhard";break;case cl:t="Cineon";break;case ll:t="ACESFilmic";break;case dl:t="AgX";break;case fl:t="Neutral";break;case ul:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const zs=new D;function xp(){_t.getLuminanceCoefficients(zs);const i=zs.x.toFixed(4),e=zs.y.toFixed(4),t=zs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rs).join(`
`)}function Sp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(e,s),a=o.name;let r=1;o.type===i.FLOAT_MAT2&&(r=2),o.type===i.FLOAT_MAT3&&(r=3),o.type===i.FLOAT_MAT4&&(r=4),t[a]={type:o.type,location:i.getAttribLocation(e,a),locationSize:r}}return t}function rs(i){return i!==""}function Ia(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ua(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const yp=/^[ \t]*#include +<([\w\d./]+)>/gm;function wr(i){return i.replace(yp,Tp)}const Ep=new Map;function Tp(i,e){let t=ut[e];if(t===void 0){const n=Ep.get(e);if(n!==void 0)t=ut[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return wr(t)}const bp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Na(i){return i.replace(bp,Ap)}function Ap(i,e,t,n){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Fa(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Rp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===zc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function Cp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hi:case Vi:e="ENVMAP_TYPE_CUBE";break;case Qs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Pp(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vi:e="ENVMAP_MODE_REFRACTION";break}return e}function Dp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Za:e="ENVMAP_BLENDING_MULTIPLY";break;case sl:e="ENVMAP_BLENDING_MIX";break;case ol:e="ENVMAP_BLENDING_ADD";break}return e}function Lp(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Ip(i,e,t,n){const s=i.getContext(),o=t.defines;let a=t.vertexShader,r=t.fragmentShader;const c=Rp(t),l=Cp(t),u=Pp(t),d=Dp(t),f=Lp(t),p=Mp(t),g=Sp(o),_=s.createProgram();let m,h,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rs).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rs).join(`
`),h.length>0&&(h+=`
`)):(m=[Fa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),h=[Fa(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Bn?"#define TONE_MAPPING":"",t.toneMapping!==Bn?ut.tonemapping_pars_fragment:"",t.toneMapping!==Bn?vp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,_p("linearToOutputTexel",t.outputColorSpace),xp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rs).join(`
`)),a=wr(a),a=Ia(a,t),a=Ua(a,t),r=wr(r),r=Ia(r,t),r=Ua(r,t),a=Na(a),r=Na(r),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Xr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const y=S+m+a,M=S+h+r,P=Pa(s,s.VERTEX_SHADER,y),R=Pa(s,s.FRAGMENT_SHADER,M);s.attachShader(_,P),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(U){if(i.debug.checkShaderErrors){const k=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(P).trim(),O=s.getShaderInfoLog(R).trim();let V=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,R);else{const $=La(s,P,"vertex"),j=La(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+k+`
`+$+`
`+j)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(z===""||O==="")&&(Q=!1);Q&&(U.diagnostics={runnable:V,programLog:k,vertexShader:{log:z,prefix:m},fragmentShader:{log:O,prefix:h}})}s.deleteShader(P),s.deleteShader(R),L=new Zs(s,_),A=wp(s,_)}let L;this.getUniforms=function(){return L===void 0&&C(this),L};let A;this.getAttributes=function(){return A===void 0&&C(this),A};let x=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,hp)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=pp++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=R,this}let Up=0;class Np{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Fp(e),t.set(e,n)),n}}class Fp{constructor(e){this.id=Up++,this.code=e,this.usedTimes=0}}function Op(i,e,t,n,s,o,a){const r=new lc,c=new Np,l=new Set,u=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(A){return l.add(A),A===0?"uv":`uv${A}`}function m(A,x,U,k,z){const O=k.fog,V=z.geometry,Q=A.isMeshStandardMaterial?k.environment:null,$=(A.isMeshStandardMaterial?t:e).get(A.envMap||Q),j=$&&$.mapping===Qs?$.image.height:null,ve=g[A.type];A.precision!==null&&(p=s.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));const we=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,be=we!==void 0?we.length:0;let Ze=0;V.morphAttributes.position!==void 0&&(Ze=1),V.morphAttributes.normal!==void 0&&(Ze=2),V.morphAttributes.color!==void 0&&(Ze=3);let ze,E,F,ie;if(ve){const Ue=yn[ve];ze=Ue.vertexShader,E=Ue.fragmentShader}else ze=A.vertexShader,E=A.fragmentShader,c.update(A),F=c.getVertexShaderID(A),ie=c.getFragmentShaderID(A);const Y=i.getRenderTarget(),ee=i.state.buffers.depth.getReversed(),H=z.isInstancedMesh===!0,ne=z.isBatchedMesh===!0,_e=!!A.map,oe=!!A.matcap,ke=!!$,I=!!A.aoMap,it=!!A.lightMap,We=!!A.bumpMap,Xe=!!A.normalMap,Ce=!!A.displacementMap,de=!!A.emissiveMap,ce=!!A.metalnessMap,T=!!A.roughnessMap,v=A.anisotropy>0,G=A.clearcoat>0,le=A.dispersion>0,fe=A.iridescence>0,re=A.sheen>0,Oe=A.transmission>0,xe=v&&!!A.anisotropyMap,Ee=G&&!!A.clearcoatMap,Fe=G&&!!A.clearcoatNormalMap,te=G&&!!A.clearcoatRoughnessMap,Ae=fe&&!!A.iridescenceMap,Be=fe&&!!A.iridescenceThicknessMap,Ve=re&&!!A.sheenColorMap,Pe=re&&!!A.sheenRoughnessMap,me=!!A.specularMap,Me=!!A.specularColorMap,ae=!!A.specularIntensityMap,N=Oe&&!!A.transmissionMap,ue=Oe&&!!A.thicknessMap,W=!!A.gradientMap,Z=!!A.alphaMap,pe=A.alphaTest>0,ge=!!A.alphaHash,Ge=!!A.extensions;let Ye=Bn;A.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Ye=i.toneMapping);const st={shaderID:ve,shaderType:A.type,shaderName:A.name,vertexShader:ze,fragmentShader:E,defines:A.defines,customVertexShaderID:F,customFragmentShaderID:ie,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:ne,batchingColor:ne&&z._colorsTexture!==null,instancing:H,instancingColor:H&&z.instanceColor!==null,instancingMorph:H&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:mi,alphaToCoverage:!!A.alphaToCoverage,map:_e,matcap:oe,envMap:ke,envMapMode:ke&&$.mapping,envMapCubeUVHeight:j,aoMap:I,lightMap:it,bumpMap:We,normalMap:Xe,displacementMap:f&&Ce,emissiveMap:de,normalMapObjectSpace:Xe&&A.normalMapType===_l,normalMapTangentSpace:Xe&&A.normalMapType===gl,metalnessMap:ce,roughnessMap:T,anisotropy:v,anisotropyMap:xe,clearcoat:G,clearcoatMap:Ee,clearcoatNormalMap:Fe,clearcoatRoughnessMap:te,dispersion:le,iridescence:fe,iridescenceMap:Ae,iridescenceThicknessMap:Be,sheen:re,sheenColorMap:Ve,sheenRoughnessMap:Pe,specularMap:me,specularColorMap:Me,specularIntensityMap:ae,transmission:Oe,transmissionMap:N,thicknessMap:ue,gradientMap:W,opaque:A.transparent===!1&&A.blending===hi&&A.alphaToCoverage===!1,alphaMap:Z,alphaTest:pe,alphaHash:ge,combine:A.combine,mapUv:_e&&_(A.map.channel),aoMapUv:I&&_(A.aoMap.channel),lightMapUv:it&&_(A.lightMap.channel),bumpMapUv:We&&_(A.bumpMap.channel),normalMapUv:Xe&&_(A.normalMap.channel),displacementMapUv:Ce&&_(A.displacementMap.channel),emissiveMapUv:de&&_(A.emissiveMap.channel),metalnessMapUv:ce&&_(A.metalnessMap.channel),roughnessMapUv:T&&_(A.roughnessMap.channel),anisotropyMapUv:xe&&_(A.anisotropyMap.channel),clearcoatMapUv:Ee&&_(A.clearcoatMap.channel),clearcoatNormalMapUv:Fe&&_(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&_(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&_(A.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&_(A.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&_(A.sheenColorMap.channel),sheenRoughnessMapUv:Pe&&_(A.sheenRoughnessMap.channel),specularMapUv:me&&_(A.specularMap.channel),specularColorMapUv:Me&&_(A.specularColorMap.channel),specularIntensityMapUv:ae&&_(A.specularIntensityMap.channel),transmissionMapUv:N&&_(A.transmissionMap.channel),thicknessMapUv:ue&&_(A.thicknessMap.channel),alphaMapUv:Z&&_(A.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Xe||v),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(_e||Z),fog:!!O,useFog:A.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:A.flatShading===!0,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ee,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:Ze,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:A.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ye,decodeVideoTexture:_e&&A.map.isVideoTexture===!0&&_t.getTransfer(A.map.colorSpace)===xt,decodeVideoTextureEmissive:de&&A.emissiveMap.isVideoTexture===!0&&_t.getTransfer(A.emissiveMap.colorSpace)===xt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===je,flipSided:A.side===Zt,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:Ge&&A.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&A.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function h(A){const x=[];if(A.shaderID?x.push(A.shaderID):(x.push(A.customVertexShaderID),x.push(A.customFragmentShaderID)),A.defines!==void 0)for(const U in A.defines)x.push(U),x.push(A.defines[U]);return A.isRawShaderMaterial===!1&&(S(x,A),y(x,A),x.push(i.outputColorSpace)),x.push(A.customProgramCacheKey),x.join()}function S(A,x){A.push(x.precision),A.push(x.outputColorSpace),A.push(x.envMapMode),A.push(x.envMapCubeUVHeight),A.push(x.mapUv),A.push(x.alphaMapUv),A.push(x.lightMapUv),A.push(x.aoMapUv),A.push(x.bumpMapUv),A.push(x.normalMapUv),A.push(x.displacementMapUv),A.push(x.emissiveMapUv),A.push(x.metalnessMapUv),A.push(x.roughnessMapUv),A.push(x.anisotropyMapUv),A.push(x.clearcoatMapUv),A.push(x.clearcoatNormalMapUv),A.push(x.clearcoatRoughnessMapUv),A.push(x.iridescenceMapUv),A.push(x.iridescenceThicknessMapUv),A.push(x.sheenColorMapUv),A.push(x.sheenRoughnessMapUv),A.push(x.specularMapUv),A.push(x.specularColorMapUv),A.push(x.specularIntensityMapUv),A.push(x.transmissionMapUv),A.push(x.thicknessMapUv),A.push(x.combine),A.push(x.fogExp2),A.push(x.sizeAttenuation),A.push(x.morphTargetsCount),A.push(x.morphAttributeCount),A.push(x.numDirLights),A.push(x.numPointLights),A.push(x.numSpotLights),A.push(x.numSpotLightMaps),A.push(x.numHemiLights),A.push(x.numRectAreaLights),A.push(x.numDirLightShadows),A.push(x.numPointLightShadows),A.push(x.numSpotLightShadows),A.push(x.numSpotLightShadowsWithMaps),A.push(x.numLightProbes),A.push(x.shadowMapType),A.push(x.toneMapping),A.push(x.numClippingPlanes),A.push(x.numClipIntersection),A.push(x.depthPacking)}function y(A,x){r.disableAll(),x.supportsVertexTextures&&r.enable(0),x.instancing&&r.enable(1),x.instancingColor&&r.enable(2),x.instancingMorph&&r.enable(3),x.matcap&&r.enable(4),x.envMap&&r.enable(5),x.normalMapObjectSpace&&r.enable(6),x.normalMapTangentSpace&&r.enable(7),x.clearcoat&&r.enable(8),x.iridescence&&r.enable(9),x.alphaTest&&r.enable(10),x.vertexColors&&r.enable(11),x.vertexAlphas&&r.enable(12),x.vertexUv1s&&r.enable(13),x.vertexUv2s&&r.enable(14),x.vertexUv3s&&r.enable(15),x.vertexTangents&&r.enable(16),x.anisotropy&&r.enable(17),x.alphaHash&&r.enable(18),x.batching&&r.enable(19),x.dispersion&&r.enable(20),x.batchingColor&&r.enable(21),A.push(r.mask),r.disableAll(),x.fog&&r.enable(0),x.useFog&&r.enable(1),x.flatShading&&r.enable(2),x.logarithmicDepthBuffer&&r.enable(3),x.reverseDepthBuffer&&r.enable(4),x.skinning&&r.enable(5),x.morphTargets&&r.enable(6),x.morphNormals&&r.enable(7),x.morphColors&&r.enable(8),x.premultipliedAlpha&&r.enable(9),x.shadowMapEnabled&&r.enable(10),x.doubleSided&&r.enable(11),x.flipSided&&r.enable(12),x.useDepthPacking&&r.enable(13),x.dithering&&r.enable(14),x.transmission&&r.enable(15),x.sheen&&r.enable(16),x.opaque&&r.enable(17),x.pointsUvs&&r.enable(18),x.decodeVideoTexture&&r.enable(19),x.decodeVideoTextureEmissive&&r.enable(20),x.alphaToCoverage&&r.enable(21),A.push(r.mask)}function M(A){const x=g[A.type];let U;if(x){const k=yn[x];U=mc.clone(k.uniforms)}else U=A.uniforms;return U}function P(A,x){let U;for(let k=0,z=u.length;k<z;k++){const O=u[k];if(O.cacheKey===x){U=O,++U.usedTimes;break}}return U===void 0&&(U=new Ip(i,x,A,o),u.push(U)),U}function R(A){if(--A.usedTimes===0){const x=u.indexOf(A);u[x]=u[u.length-1],u.pop(),A.destroy()}}function C(A){c.remove(A)}function L(){c.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:M,acquireProgram:P,releaseProgram:R,releaseShaderCache:C,programs:u,dispose:L}}function Bp(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let r=i.get(a);return r===void 0&&(r={},i.set(a,r)),r}function n(a){i.delete(a)}function s(a,r,c){i.get(a)[r]=c}function o(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:o}}function zp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Oa(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Ba(){const i=[];let e=0;const t=[],n=[],s=[];function o(){e=0,t.length=0,n.length=0,s.length=0}function a(d,f,p,g,_,m){let h=i[e];return h===void 0?(h={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[e]=h):(h.id=d.id,h.object=d,h.geometry=f,h.material=p,h.groupOrder=g,h.renderOrder=d.renderOrder,h.z=_,h.group=m),e++,h}function r(d,f,p,g,_,m){const h=a(d,f,p,g,_,m);p.transmission>0?n.push(h):p.transparent===!0?s.push(h):t.push(h)}function c(d,f,p,g,_,m){const h=a(d,f,p,g,_,m);p.transmission>0?n.unshift(h):p.transparent===!0?s.unshift(h):t.unshift(h)}function l(d,f){t.length>1&&t.sort(d||zp),n.length>1&&n.sort(f||Oa),s.length>1&&s.sort(f||Oa)}function u(){for(let d=e,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:o,push:r,unshift:c,finish:u,sort:l}}function kp(){let i=new WeakMap;function e(n,s){const o=i.get(n);let a;return o===void 0?(a=new Ba,i.set(n,[a])):s>=o.length?(a=new Ba,o.push(a)):a=o[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new et};break;case"SpotLight":t={position:new D,direction:new D,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Hp(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Vp=0;function Wp(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xp(i){const e=new Gp,t=Hp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,o=new bt,a=new bt;function r(l){let u=0,d=0,f=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let p=0,g=0,_=0,m=0,h=0,S=0,y=0,M=0,P=0,R=0,C=0;l.sort(Wp);for(let A=0,x=l.length;A<x;A++){const U=l[A],k=U.color,z=U.intensity,O=U.distance,V=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)u+=k.r*z,d+=k.g*z,f+=k.b*z;else if(U.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(U.sh.coefficients[Q],z);C++}else if(U.isDirectionalLight){const Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const $=U.shadow,j=t.get(U);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=V,n.directionalShadowMatrix[p]=U.shadow.matrix,S++}n.directional[p]=Q,p++}else if(U.isSpotLight){const Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(k).multiplyScalar(z),Q.distance=O,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,n.spot[_]=Q;const $=U.shadow;if(U.map&&(n.spotLightMap[P]=U.map,P++,$.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[_]=$.matrix,U.castShadow){const j=t.get(U);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=V,M++}_++}else if(U.isRectAreaLight){const Q=e.get(U);Q.color.copy(k).multiplyScalar(z),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),n.rectArea[m]=Q,m++}else if(U.isPointLight){const Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){const $=U.shadow,j=t.get(U);j.shadowIntensity=$.intensity,j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=U.shadow.matrix,y++}n.point[g]=Q,g++}else if(U.isHemisphereLight){const Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(z),Q.groundColor.copy(U.groundColor).multiplyScalar(z),n.hemi[h]=Q,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ie.LTC_FLOAT_1,n.rectAreaLTC2=Ie.LTC_FLOAT_2):(n.rectAreaLTC1=Ie.LTC_HALF_1,n.rectAreaLTC2=Ie.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==h||L.numDirectionalShadows!==S||L.numPointShadows!==y||L.numSpotShadows!==M||L.numSpotMaps!==P||L.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=h,L.numDirectionalShadows=S,L.numPointShadows=y,L.numSpotShadows=M,L.numSpotMaps=P,L.numLightProbes=C,n.version=Vp++)}function c(l,u){let d=0,f=0,p=0,g=0,_=0;const m=u.matrixWorldInverse;for(let h=0,S=l.length;h<S;h++){const y=l[h];if(y.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(y.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),a.identity(),o.copy(y.matrixWorld),o.premultiply(m),a.extractRotation(o),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:r,setupView:c,state:n}}function za(i){const e=new Xp(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function o(u){t.push(u)}function a(u){n.push(u)}function r(){e.setup(t)}function c(u){e.setupView(t,u)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:r,setupLightsView:c,pushLight:o,pushShadow:a}}function Yp(i){let e=new WeakMap;function t(s,o=0){const a=e.get(s);let r;return a===void 0?(r=new za(i),e.set(s,[r])):o>=a.length?(r=new za(i),a.push(r)):r=a[o],r}function n(){e=new WeakMap}return{get:t,dispose:n}}const qp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zp=`uniform sampler2D shadow_pass;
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
}`;function Kp(i,e,t){let n=new vc;const s=new ht,o=new ht,a=new Rt,r=new vu({depthPacking:ml}),c=new xu,l={},u=t.maxTextureSize,d={[An]:Zt,[Zt]:An,[je]:je},f=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:qp,fragmentShader:Zp}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Ut;g.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new b(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let h=this.type;this.render=function(R,C,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const A=i.getRenderTarget(),x=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),k=i.state;k.setBlending(On),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const z=h!==In&&this.type===In,O=h===In&&this.type!==In;for(let V=0,Q=R.length;V<Q;V++){const $=R[V],j=$.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const ve=j.getFrameExtents();if(s.multiply(ve),o.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/ve.x),s.x=o.x*ve.x,j.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/ve.y),s.y=o.y*ve.y,j.mapSize.y=o.y)),j.map===null||z===!0||O===!0){const be=this.type!==In?{minFilter:Kt,magFilter:Kt}:{};j.map!==null&&j.map.dispose(),j.map=new jn(s.x,s.y,be),j.map.texture.name=$.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();const we=j.getViewportCount();for(let be=0;be<we;be++){const Ze=j.getViewport(be);a.set(o.x*Ze.x,o.y*Ze.y,o.x*Ze.z,o.y*Ze.w),k.viewport(a),j.updateMatrices($,be),n=j.getFrustum(),M(C,L,j.camera,$,this.type)}j.isPointLightShadow!==!0&&this.type===In&&S(j,L),j.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(A,x,U)};function S(R,C){const L=e.update(_);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new jn(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,L,f,_,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,L,p,_,null)}function y(R,C,L,A){let x=null;const U=L.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(U!==void 0)x=U;else if(x=L.isPointLight===!0?c:r,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const k=x.uuid,z=C.uuid;let O=l[k];O===void 0&&(O={},l[k]=O);let V=O[z];V===void 0&&(V=x.clone(),O[z]=V,C.addEventListener("dispose",P)),x=V}if(x.visible=C.visible,x.wireframe=C.wireframe,A===In?x.side=C.shadowSide!==null?C.shadowSide:C.side:x.side=C.shadowSide!==null?C.shadowSide:d[C.side],x.alphaMap=C.alphaMap,x.alphaTest=C.alphaTest,x.map=C.map,x.clipShadows=C.clipShadows,x.clippingPlanes=C.clippingPlanes,x.clipIntersection=C.clipIntersection,x.displacementMap=C.displacementMap,x.displacementScale=C.displacementScale,x.displacementBias=C.displacementBias,x.wireframeLinewidth=C.wireframeLinewidth,x.linewidth=C.linewidth,L.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const k=i.properties.get(x);k.light=L}return x}function M(R,C,L,A,x){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&x===In)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,R.matrixWorld);const z=e.update(R),O=R.material;if(Array.isArray(O)){const V=z.groups;for(let Q=0,$=V.length;Q<$;Q++){const j=V[Q],ve=O[j.materialIndex];if(ve&&ve.visible){const we=y(R,ve,A,x);R.onBeforeShadow(i,R,C,L,z,we,j),i.renderBufferDirect(L,null,z,we,R,j),R.onAfterShadow(i,R,C,L,z,we,j)}}}else if(O.visible){const V=y(R,O,A,x);R.onBeforeShadow(i,R,C,L,z,V,null),i.renderBufferDirect(L,null,z,V,R,null),R.onAfterShadow(i,R,C,L,z,V,null)}}const k=R.children;for(let z=0,O=k.length;z<O;z++)M(k[z],C,L,A,x)}function P(R){R.target.removeEventListener("dispose",P);for(const L in l){const A=l[L],x=R.target.uuid;x in A&&(A[x].dispose(),delete A[x])}}}const $p={[ko]:Go,[Ho]:Xo,[Vo]:Yo,[Gi]:Wo,[Go]:ko,[Xo]:Ho,[Yo]:Vo,[Wo]:Gi};function jp(i,e){function t(){let N=!1;const ue=new Rt;let W=null;const Z=new Rt(0,0,0,0);return{setMask:function(pe){W!==pe&&!N&&(i.colorMask(pe,pe,pe,pe),W=pe)},setLocked:function(pe){N=pe},setClear:function(pe,ge,Ge,Ye,st){st===!0&&(pe*=Ye,ge*=Ye,Ge*=Ye),ue.set(pe,ge,Ge,Ye),Z.equals(ue)===!1&&(i.clearColor(pe,ge,Ge,Ye),Z.copy(ue))},reset:function(){N=!1,W=null,Z.set(-1,0,0,0)}}}function n(){let N=!1,ue=!1,W=null,Z=null,pe=null;return{setReversed:function(ge){if(ue!==ge){const Ge=e.get("EXT_clip_control");ue?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const Ye=pe;pe=null,this.setClear(Ye)}ue=ge},getReversed:function(){return ue},setTest:function(ge){ge?Y(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(ge){W!==ge&&!N&&(i.depthMask(ge),W=ge)},setFunc:function(ge){if(ue&&(ge=$p[ge]),Z!==ge){switch(ge){case ko:i.depthFunc(i.NEVER);break;case Go:i.depthFunc(i.ALWAYS);break;case Ho:i.depthFunc(i.LESS);break;case Gi:i.depthFunc(i.LEQUAL);break;case Vo:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case Xo:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ge}},setLocked:function(ge){N=ge},setClear:function(ge){pe!==ge&&(ue&&(ge=1-ge),i.clearDepth(ge),pe=ge)},reset:function(){N=!1,W=null,Z=null,pe=null,ue=!1}}}function s(){let N=!1,ue=null,W=null,Z=null,pe=null,ge=null,Ge=null,Ye=null,st=null;return{setTest:function(Ue){N||(Ue?Y(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(Ue){ue!==Ue&&!N&&(i.stencilMask(Ue),ue=Ue)},setFunc:function(Ue,He,lt){(W!==Ue||Z!==He||pe!==lt)&&(i.stencilFunc(Ue,He,lt),W=Ue,Z=He,pe=lt)},setOp:function(Ue,He,lt){(ge!==Ue||Ge!==He||Ye!==lt)&&(i.stencilOp(Ue,He,lt),ge=Ue,Ge=He,Ye=lt)},setLocked:function(Ue){N=Ue},setClear:function(Ue){st!==Ue&&(i.clearStencil(Ue),st=Ue)},reset:function(){N=!1,ue=null,W=null,Z=null,pe=null,ge=null,Ge=null,Ye=null,st=null}}}const o=new t,a=new n,r=new s,c=new WeakMap,l=new WeakMap;let u={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,S=null,y=null,M=null,P=null,R=null,C=new et(0,0,0),L=0,A=!1,x=null,U=null,k=null,z=null,O=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Q=!1,$=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(j)[1]),Q=$>=1):j.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Q=$>=2);let ve=null,we={};const be=i.getParameter(i.SCISSOR_BOX),Ze=i.getParameter(i.VIEWPORT),ze=new Rt().fromArray(be),E=new Rt().fromArray(Ze);function F(N,ue,W,Z){const pe=new Uint8Array(4),ge=i.createTexture();i.bindTexture(N,ge),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<W;Ge++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ue,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,pe):i.texImage2D(ue+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,pe);return ge}const ie={};ie[i.TEXTURE_2D]=F(i.TEXTURE_2D,i.TEXTURE_2D,1),ie[i.TEXTURE_CUBE_MAP]=F(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ie[i.TEXTURE_2D_ARRAY]=F(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ie[i.TEXTURE_3D]=F(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),Y(i.DEPTH_TEST),a.setFunc(Gi),We(!1),Xe(kr),Y(i.CULL_FACE),I(On);function Y(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function ee(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function H(N,ue){return d[N]!==ue?(i.bindFramebuffer(N,ue),d[N]=ue,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ue),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ue),!0):!1}function ne(N,ue){let W=p,Z=!1;if(N){W=f.get(ue),W===void 0&&(W=[],f.set(ue,W));const pe=N.textures;if(W.length!==pe.length||W[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,Ge=pe.length;ge<Ge;ge++)W[ge]=i.COLOR_ATTACHMENT0+ge;W.length=pe.length,Z=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,Z=!0);Z&&i.drawBuffers(W)}function _e(N){return g!==N?(i.useProgram(N),g=N,!0):!1}const oe={[li]:i.FUNC_ADD,[Gc]:i.FUNC_SUBTRACT,[Hc]:i.FUNC_REVERSE_SUBTRACT};oe[Vc]=i.MIN,oe[Wc]=i.MAX;const ke={[Xc]:i.ZERO,[Yc]:i.ONE,[qc]:i.SRC_COLOR,[Bo]:i.SRC_ALPHA,[Qc]:i.SRC_ALPHA_SATURATE,[jc]:i.DST_COLOR,[Kc]:i.DST_ALPHA,[Zc]:i.ONE_MINUS_SRC_COLOR,[zo]:i.ONE_MINUS_SRC_ALPHA,[Jc]:i.ONE_MINUS_DST_COLOR,[$c]:i.ONE_MINUS_DST_ALPHA,[el]:i.CONSTANT_COLOR,[tl]:i.ONE_MINUS_CONSTANT_COLOR,[nl]:i.CONSTANT_ALPHA,[il]:i.ONE_MINUS_CONSTANT_ALPHA};function I(N,ue,W,Z,pe,ge,Ge,Ye,st,Ue){if(N===On){_===!0&&(ee(i.BLEND),_=!1);return}if(_===!1&&(Y(i.BLEND),_=!0),N!==kc){if(N!==m||Ue!==A){if((h!==li||M!==li)&&(i.blendEquation(i.FUNC_ADD),h=li,M=li),Ue)switch(N){case hi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.ONE,i.ONE);break;case Gr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hr:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Oo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Gr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hr:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}S=null,y=null,P=null,R=null,C.set(0,0,0),L=0,m=N,A=Ue}return}pe=pe||ue,ge=ge||W,Ge=Ge||Z,(ue!==h||pe!==M)&&(i.blendEquationSeparate(oe[ue],oe[pe]),h=ue,M=pe),(W!==S||Z!==y||ge!==P||Ge!==R)&&(i.blendFuncSeparate(ke[W],ke[Z],ke[ge],ke[Ge]),S=W,y=Z,P=ge,R=Ge),(Ye.equals(C)===!1||st!==L)&&(i.blendColor(Ye.r,Ye.g,Ye.b,st),C.copy(Ye),L=st),m=N,A=!1}function it(N,ue){N.side===je?ee(i.CULL_FACE):Y(i.CULL_FACE);let W=N.side===Zt;ue&&(W=!W),We(W),N.blending===hi&&N.transparent===!1?I(On):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),o.setMask(N.colorWrite);const Z=N.stencilWrite;r.setTest(Z),Z&&(r.setMask(N.stencilWriteMask),r.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),r.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),de(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function We(N){x!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),x=N)}function Xe(N){N!==Oc?(Y(i.CULL_FACE),N!==U&&(N===kr?i.cullFace(i.BACK):N===Bc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),U=N}function Ce(N){N!==k&&(Q&&i.lineWidth(N),k=N)}function de(N,ue,W){N?(Y(i.POLYGON_OFFSET_FILL),(z!==ue||O!==W)&&(i.polygonOffset(ue,W),z=ue,O=W)):ee(i.POLYGON_OFFSET_FILL)}function ce(N){N?Y(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function T(N){N===void 0&&(N=i.TEXTURE0+V-1),ve!==N&&(i.activeTexture(N),ve=N)}function v(N,ue,W){W===void 0&&(ve===null?W=i.TEXTURE0+V-1:W=ve);let Z=we[W];Z===void 0&&(Z={type:void 0,texture:void 0},we[W]=Z),(Z.type!==N||Z.texture!==ue)&&(ve!==W&&(i.activeTexture(W),ve=W),i.bindTexture(N,ue||ie[N]),Z.type=N,Z.texture=ue)}function G(){const N=we[ve];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function le(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function fe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Oe(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ee(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Fe(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function te(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ae(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Be(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ve(N){ze.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ze.copy(N))}function Pe(N){E.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),E.copy(N))}function me(N,ue){let W=l.get(ue);W===void 0&&(W=new WeakMap,l.set(ue,W));let Z=W.get(N);Z===void 0&&(Z=i.getUniformBlockIndex(ue,N.name),W.set(N,Z))}function Me(N,ue){const Z=l.get(ue).get(N);c.get(ue)!==Z&&(i.uniformBlockBinding(ue,Z,N.__bindingPointIndex),c.set(ue,Z))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ve=null,we={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,h=null,S=null,y=null,M=null,P=null,R=null,C=new et(0,0,0),L=0,A=!1,x=null,U=null,k=null,z=null,O=null,ze.set(0,0,i.canvas.width,i.canvas.height),E.set(0,0,i.canvas.width,i.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:Y,disable:ee,bindFramebuffer:H,drawBuffers:ne,useProgram:_e,setBlending:I,setMaterial:it,setFlipSided:We,setCullFace:Xe,setLineWidth:Ce,setPolygonOffset:de,setScissorTest:ce,activeTexture:T,bindTexture:v,unbindTexture:G,compressedTexImage2D:le,compressedTexImage3D:fe,texImage2D:Ae,texImage3D:Be,updateUBOMapping:me,uniformBlockBinding:Me,texStorage2D:Fe,texStorage3D:te,texSubImage2D:re,texSubImage3D:Oe,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ee,scissor:Ve,viewport:Pe,reset:ae}}function Jp(i,e,t,n,s,o,a){const r=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ht,u=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return p?new OffscreenCanvas(T,v):hs("canvas")}function _(T,v,G){let le=1;const fe=ce(T);if((fe.width>G||fe.height>G)&&(le=G/Math.max(fe.width,fe.height)),le<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const re=Math.floor(le*fe.width),Oe=Math.floor(le*fe.height);d===void 0&&(d=g(re,Oe));const xe=v?g(re,Oe):d;return xe.width=re,xe.height=Oe,xe.getContext("2d").drawImage(T,0,0,re,Oe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+re+"x"+Oe+")."),xe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),T;return T}function m(T){return T.generateMipmaps}function h(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(T,v,G,le,fe=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let re=v;if(v===i.RED&&(G===i.FLOAT&&(re=i.R32F),G===i.HALF_FLOAT&&(re=i.R16F),G===i.UNSIGNED_BYTE&&(re=i.R8)),v===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(re=i.R8UI),G===i.UNSIGNED_SHORT&&(re=i.R16UI),G===i.UNSIGNED_INT&&(re=i.R32UI),G===i.BYTE&&(re=i.R8I),G===i.SHORT&&(re=i.R16I),G===i.INT&&(re=i.R32I)),v===i.RG&&(G===i.FLOAT&&(re=i.RG32F),G===i.HALF_FLOAT&&(re=i.RG16F),G===i.UNSIGNED_BYTE&&(re=i.RG8)),v===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(re=i.RG8UI),G===i.UNSIGNED_SHORT&&(re=i.RG16UI),G===i.UNSIGNED_INT&&(re=i.RG32UI),G===i.BYTE&&(re=i.RG8I),G===i.SHORT&&(re=i.RG16I),G===i.INT&&(re=i.RG32I)),v===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(re=i.RGB8UI),G===i.UNSIGNED_SHORT&&(re=i.RGB16UI),G===i.UNSIGNED_INT&&(re=i.RGB32UI),G===i.BYTE&&(re=i.RGB8I),G===i.SHORT&&(re=i.RGB16I),G===i.INT&&(re=i.RGB32I)),v===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(re=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(re=i.RGBA16UI),G===i.UNSIGNED_INT&&(re=i.RGBA32UI),G===i.BYTE&&(re=i.RGBA8I),G===i.SHORT&&(re=i.RGBA16I),G===i.INT&&(re=i.RGBA32I)),v===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(re=i.RGB9_E5),v===i.RGBA){const Oe=fe?js:_t.getTransfer(le);G===i.FLOAT&&(re=i.RGBA32F),G===i.HALF_FLOAT&&(re=i.RGBA16F),G===i.UNSIGNED_BYTE&&(re=Oe===xt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(re=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(re=i.RGB5_A1)}return(re===i.R16F||re===i.R32F||re===i.RG16F||re===i.RG32F||re===i.RGBA16F||re===i.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function M(T,v){let G;return T?v===null||v===pi||v===Wi?G=i.DEPTH24_STENCIL8:v===Tn?G=i.DEPTH32F_STENCIL8:v===ds&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===pi||v===Wi?G=i.DEPTH_COMPONENT24:v===Tn?G=i.DEPTH_COMPONENT32F:v===ds&&(G=i.DEPTH_COMPONENT16),G}function P(T,v){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Kt&&T.minFilter!==En?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function R(T){const v=T.target;v.removeEventListener("dispose",R),L(v),v.isVideoTexture&&u.delete(v)}function C(T){const v=T.target;v.removeEventListener("dispose",C),x(v)}function L(T){const v=n.get(T);if(v.__webglInit===void 0)return;const G=T.source,le=f.get(G);if(le){const fe=le[v.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&A(T),Object.keys(le).length===0&&f.delete(G)}n.remove(T)}function A(T){const v=n.get(T);i.deleteTexture(v.__webglTexture);const G=T.source,le=f.get(G);delete le[v.__cacheKey],a.memory.textures--}function x(T){const v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(v.__webglFramebuffer[le]))for(let fe=0;fe<v.__webglFramebuffer[le].length;fe++)i.deleteFramebuffer(v.__webglFramebuffer[le][fe]);else i.deleteFramebuffer(v.__webglFramebuffer[le]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[le])}else{if(Array.isArray(v.__webglFramebuffer))for(let le=0;le<v.__webglFramebuffer.length;le++)i.deleteFramebuffer(v.__webglFramebuffer[le]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let le=0;le<v.__webglColorRenderbuffer.length;le++)v.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[le]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const G=T.textures;for(let le=0,fe=G.length;le<fe;le++){const re=n.get(G[le]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove(G[le])}n.remove(T)}let U=0;function k(){U=0}function z(){const T=U;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),U+=1,T}function O(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function V(T,v){const G=n.get(T);if(T.isVideoTexture&&Ce(T),T.isRenderTargetTexture===!1&&T.version>0&&G.__version!==T.version){const le=T.image;if(le===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(le.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{E(G,T,v);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+v)}function Q(T,v){const G=n.get(T);if(T.version>0&&G.__version!==T.version){E(G,T,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+v)}function $(T,v){const G=n.get(T);if(T.version>0&&G.__version!==T.version){E(G,T,v);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+v)}function j(T,v){const G=n.get(T);if(T.version>0&&G.__version!==T.version){F(G,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+v)}const ve={[us]:i.REPEAT,[di]:i.CLAMP_TO_EDGE,[Ko]:i.MIRRORED_REPEAT},we={[Kt]:i.NEAREST,[hl]:i.NEAREST_MIPMAP_NEAREST,[_s]:i.NEAREST_MIPMAP_LINEAR,[En]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[fi]:i.LINEAR_MIPMAP_LINEAR},be={[vl]:i.NEVER,[El]:i.ALWAYS,[xl]:i.LESS,[oc]:i.LEQUAL,[Ml]:i.EQUAL,[yl]:i.GEQUAL,[Sl]:i.GREATER,[wl]:i.NOTEQUAL};function Ze(T,v){if(v.type===Tn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===En||v.magFilter===so||v.magFilter===_s||v.magFilter===fi||v.minFilter===En||v.minFilter===so||v.minFilter===_s||v.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ve[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ve[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ve[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,we[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,we[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,be[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Kt||v.minFilter!==_s&&v.minFilter!==fi||v.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ze(T,v){let G=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",R));const le=v.source;let fe=f.get(le);fe===void 0&&(fe={},f.set(le,fe));const re=O(v);if(re!==T.__cacheKey){fe[re]===void 0&&(fe[re]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),fe[re].usedTimes++;const Oe=fe[T.__cacheKey];Oe!==void 0&&(fe[T.__cacheKey].usedTimes--,Oe.usedTimes===0&&A(v)),T.__cacheKey=re,T.__webglTexture=fe[re].texture}return G}function E(T,v,G){let le=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(le=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(le=i.TEXTURE_3D);const fe=ze(T,v),re=v.source;t.bindTexture(le,T.__webglTexture,i.TEXTURE0+G);const Oe=n.get(re);if(re.version!==Oe.__version||fe===!0){t.activeTexture(i.TEXTURE0+G);const xe=_t.getPrimaries(_t.workingColorSpace),Ee=v.colorSpace===$n?null:_t.getPrimaries(v.colorSpace),Fe=v.colorSpace===$n||xe===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);let te=_(v.image,!1,s.maxTextureSize);te=de(v,te);const Ae=o.convert(v.format,v.colorSpace),Be=o.convert(v.type);let Ve=y(v.internalFormat,Ae,Be,v.colorSpace,v.isVideoTexture);Ze(le,v);let Pe;const me=v.mipmaps,Me=v.isVideoTexture!==!0,ae=Oe.__version===void 0||fe===!0,N=re.dataReady,ue=P(v,te);if(v.isDepthTexture)Ve=M(v.format===Xi,v.type),ae&&(Me?t.texStorage2D(i.TEXTURE_2D,1,Ve,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Ve,te.width,te.height,0,Ae,Be,null));else if(v.isDataTexture)if(me.length>0){Me&&ae&&t.texStorage2D(i.TEXTURE_2D,ue,Ve,me[0].width,me[0].height);for(let W=0,Z=me.length;W<Z;W++)Pe=me[W],Me?N&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Pe.width,Pe.height,Ae,Be,Pe.data):t.texImage2D(i.TEXTURE_2D,W,Ve,Pe.width,Pe.height,0,Ae,Be,Pe.data);v.generateMipmaps=!1}else Me?(ae&&t.texStorage2D(i.TEXTURE_2D,ue,Ve,te.width,te.height),N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,Ae,Be,te.data)):t.texImage2D(i.TEXTURE_2D,0,Ve,te.width,te.height,0,Ae,Be,te.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Me&&ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ve,me[0].width,me[0].height,te.depth);for(let W=0,Z=me.length;W<Z;W++)if(Pe=me[W],v.format!==Mn)if(Ae!==null)if(Me){if(N)if(v.layerUpdates.size>0){const pe=ma(Pe.width,Pe.height,v.format,v.type);for(const ge of v.layerUpdates){const Ge=Pe.data.subarray(ge*pe/Pe.data.BYTES_PER_ELEMENT,(ge+1)*pe/Pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,ge,Pe.width,Pe.height,1,Ae,Ge)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Pe.width,Pe.height,te.depth,Ae,Pe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Ve,Pe.width,Pe.height,te.depth,0,Pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?N&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,Pe.width,Pe.height,te.depth,Ae,Be,Pe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Ve,Pe.width,Pe.height,te.depth,0,Ae,Be,Pe.data)}else{Me&&ae&&t.texStorage2D(i.TEXTURE_2D,ue,Ve,me[0].width,me[0].height);for(let W=0,Z=me.length;W<Z;W++)Pe=me[W],v.format!==Mn?Ae!==null?Me?N&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,Pe.width,Pe.height,Ae,Pe.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Ve,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?N&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Pe.width,Pe.height,Ae,Be,Pe.data):t.texImage2D(i.TEXTURE_2D,W,Ve,Pe.width,Pe.height,0,Ae,Be,Pe.data)}else if(v.isDataArrayTexture)if(Me){if(ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ue,Ve,te.width,te.height,te.depth),N)if(v.layerUpdates.size>0){const W=ma(te.width,te.height,v.format,v.type);for(const Z of v.layerUpdates){const pe=te.data.subarray(Z*W/te.data.BYTES_PER_ELEMENT,(Z+1)*W/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,te.width,te.height,1,Ae,Be,pe)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,Ae,Be,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ve,te.width,te.height,te.depth,0,Ae,Be,te.data);else if(v.isData3DTexture)Me?(ae&&t.texStorage3D(i.TEXTURE_3D,ue,Ve,te.width,te.height,te.depth),N&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,Ae,Be,te.data)):t.texImage3D(i.TEXTURE_3D,0,Ve,te.width,te.height,te.depth,0,Ae,Be,te.data);else if(v.isFramebufferTexture){if(ae)if(Me)t.texStorage2D(i.TEXTURE_2D,ue,Ve,te.width,te.height);else{let W=te.width,Z=te.height;for(let pe=0;pe<ue;pe++)t.texImage2D(i.TEXTURE_2D,pe,Ve,W,Z,0,Ae,Be,null),W>>=1,Z>>=1}}else if(me.length>0){if(Me&&ae){const W=ce(me[0]);t.texStorage2D(i.TEXTURE_2D,ue,Ve,W.width,W.height)}for(let W=0,Z=me.length;W<Z;W++)Pe=me[W],Me?N&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,Ae,Be,Pe):t.texImage2D(i.TEXTURE_2D,W,Ve,Ae,Be,Pe);v.generateMipmaps=!1}else if(Me){if(ae){const W=ce(te);t.texStorage2D(i.TEXTURE_2D,ue,Ve,W.width,W.height)}N&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,Be,te)}else t.texImage2D(i.TEXTURE_2D,0,Ve,Ae,Be,te);m(v)&&h(le),Oe.__version=re.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function F(T,v,G){if(v.image.length!==6)return;const le=ze(T,v),fe=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+G);const re=n.get(fe);if(fe.version!==re.__version||le===!0){t.activeTexture(i.TEXTURE0+G);const Oe=_t.getPrimaries(_t.workingColorSpace),xe=v.colorSpace===$n?null:_t.getPrimaries(v.colorSpace),Ee=v.colorSpace===$n||Oe===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const Fe=v.isCompressedTexture||v.image[0].isCompressedTexture,te=v.image[0]&&v.image[0].isDataTexture,Ae=[];for(let Z=0;Z<6;Z++)!Fe&&!te?Ae[Z]=_(v.image[Z],!0,s.maxCubemapSize):Ae[Z]=te?v.image[Z].image:v.image[Z],Ae[Z]=de(v,Ae[Z]);const Be=Ae[0],Ve=o.convert(v.format,v.colorSpace),Pe=o.convert(v.type),me=y(v.internalFormat,Ve,Pe,v.colorSpace),Me=v.isVideoTexture!==!0,ae=re.__version===void 0||le===!0,N=fe.dataReady;let ue=P(v,Be);Ze(i.TEXTURE_CUBE_MAP,v);let W;if(Fe){Me&&ae&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,me,Be.width,Be.height);for(let Z=0;Z<6;Z++){W=Ae[Z].mipmaps;for(let pe=0;pe<W.length;pe++){const ge=W[pe];v.format!==Mn?Ve!==null?Me?N&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,0,0,ge.width,ge.height,Ve,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,me,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,0,0,ge.width,ge.height,Ve,Pe,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe,me,ge.width,ge.height,0,Ve,Pe,ge.data)}}}else{if(W=v.mipmaps,Me&&ae){W.length>0&&ue++;const Z=ce(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ue,me,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(te){Me?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ae[Z].width,Ae[Z].height,Ve,Pe,Ae[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,me,Ae[Z].width,Ae[Z].height,0,Ve,Pe,Ae[Z].data);for(let pe=0;pe<W.length;pe++){const Ge=W[pe].image[Z].image;Me?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,0,0,Ge.width,Ge.height,Ve,Pe,Ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,me,Ge.width,Ge.height,0,Ve,Pe,Ge.data)}}else{Me?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ve,Pe,Ae[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,me,Ve,Pe,Ae[Z]);for(let pe=0;pe<W.length;pe++){const ge=W[pe];Me?N&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,0,0,Ve,Pe,ge.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,pe+1,me,Ve,Pe,ge.image[Z])}}}m(v)&&h(i.TEXTURE_CUBE_MAP),re.__version=fe.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ie(T,v,G,le,fe,re){const Oe=o.convert(G.format,G.colorSpace),xe=o.convert(G.type),Ee=y(G.internalFormat,Oe,xe,G.colorSpace),Fe=n.get(v),te=n.get(G);if(te.__renderTarget=v,!Fe.__hasExternalTextures){const Ae=Math.max(1,v.width>>re),Be=Math.max(1,v.height>>re);fe===i.TEXTURE_3D||fe===i.TEXTURE_2D_ARRAY?t.texImage3D(fe,re,Ee,Ae,Be,v.depth,0,Oe,xe,null):t.texImage2D(fe,re,Ee,Ae,Be,0,Oe,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Xe(v)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,le,fe,te.__webglTexture,0,We(v)):(fe===i.TEXTURE_2D||fe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,le,fe,te.__webglTexture,re),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(T,v,G){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){const le=v.depthTexture,fe=le&&le.isDepthTexture?le.type:null,re=M(v.stencilBuffer,fe),Oe=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=We(v);Xe(v)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,re,v.width,v.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,re,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,re,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,T)}else{const le=v.textures;for(let fe=0;fe<le.length;fe++){const re=le[fe],Oe=o.convert(re.format,re.colorSpace),xe=o.convert(re.type),Ee=y(re.internalFormat,Oe,xe,re.colorSpace),Fe=We(v);G&&Xe(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,Ee,v.width,v.height):Xe(v)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe,Ee,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ee(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const le=n.get(v.depthTexture);le.__renderTarget=v,(!le.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),V(v.depthTexture,0);const fe=le.__webglTexture,re=We(v);if(v.depthTexture.format===zi)Xe(v)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,fe,0);else if(v.depthTexture.format===Xi)Xe(v)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0,re):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function H(T){const v=n.get(T),G=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const le=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),le){const fe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,le.removeEventListener("dispose",fe)};le.addEventListener("dispose",fe),v.__depthDisposeCallback=fe}v.__boundDepthTexture=le}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ee(v.__webglFramebuffer,T)}else if(G){v.__webglDepthbuffer=[];for(let le=0;le<6;le++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[le]),v.__webglDepthbuffer[le]===void 0)v.__webglDepthbuffer[le]=i.createRenderbuffer(),Y(v.__webglDepthbuffer[le],T,!1);else{const fe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=v.__webglDepthbuffer[le];i.bindRenderbuffer(i.RENDERBUFFER,re),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,re)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Y(v.__webglDepthbuffer,T,!1);else{const le=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,fe),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,fe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(T,v,G){const le=n.get(T);v!==void 0&&ie(le.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&H(T)}function _e(T){const v=T.texture,G=n.get(T),le=n.get(v);T.addEventListener("dispose",C);const fe=T.textures,re=T.isWebGLCubeRenderTarget===!0,Oe=fe.length>1;if(Oe||(le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture()),le.__version=v.version,a.memory.textures++),re){G.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer[xe]=[];for(let Ee=0;Ee<v.mipmaps.length;Ee++)G.__webglFramebuffer[xe][Ee]=i.createFramebuffer()}else G.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){G.__webglFramebuffer=[];for(let xe=0;xe<v.mipmaps.length;xe++)G.__webglFramebuffer[xe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let xe=0,Ee=fe.length;xe<Ee;xe++){const Fe=n.get(fe[xe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Xe(T)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let xe=0;xe<fe.length;xe++){const Ee=fe[xe];G.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[xe]);const Fe=o.convert(Ee.format,Ee.colorSpace),te=o.convert(Ee.type),Ae=y(Ee.internalFormat,Fe,te,Ee.colorSpace,T.isXRRenderTarget===!0),Be=We(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Be,Ae,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,G.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(G.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(re){t.bindTexture(i.TEXTURE_CUBE_MAP,le.__webglTexture),Ze(i.TEXTURE_CUBE_MAP,v);for(let xe=0;xe<6;xe++)if(v.mipmaps&&v.mipmaps.length>0)for(let Ee=0;Ee<v.mipmaps.length;Ee++)ie(G.__webglFramebuffer[xe][Ee],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ee);else ie(G.__webglFramebuffer[xe],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);m(v)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Oe){for(let xe=0,Ee=fe.length;xe<Ee;xe++){const Fe=fe[xe],te=n.get(Fe);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),Ze(i.TEXTURE_2D,Fe),ie(G.__webglFramebuffer,T,Fe,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),m(Fe)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,le.__webglTexture),Ze(xe,v),v.mipmaps&&v.mipmaps.length>0)for(let Ee=0;Ee<v.mipmaps.length;Ee++)ie(G.__webglFramebuffer[Ee],T,v,i.COLOR_ATTACHMENT0,xe,Ee);else ie(G.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,xe,0);m(v)&&h(xe),t.unbindTexture()}T.depthBuffer&&H(T)}function oe(T){const v=T.textures;for(let G=0,le=v.length;G<le;G++){const fe=v[G];if(m(fe)){const re=S(T),Oe=n.get(fe).__webglTexture;t.bindTexture(re,Oe),h(re),t.unbindTexture()}}}const ke=[],I=[];function it(T){if(T.samples>0){if(Xe(T)===!1){const v=T.textures,G=T.width,le=T.height;let fe=i.COLOR_BUFFER_BIT;const re=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(T),xe=v.length>1;if(xe)for(let Ee=0;Ee<v.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ee=0;Ee<v.length;Ee++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(fe|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(fe|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ee]);const Fe=n.get(v[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Fe,0)}i.blitFramebuffer(0,0,G,le,0,0,G,le,fe,i.NEAREST),c===!0&&(ke.length=0,I.length=0,ke.push(i.COLOR_ATTACHMENT0+Ee),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ke.push(re),I.push(re),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ke))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let Ee=0;Ee<v.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ee]);const Fe=n.get(v[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,Fe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function We(T){return Math.min(s.maxSamples,T.samples)}function Xe(T){const v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ce(T){const v=a.render.frame;u.get(T)!==v&&(u.set(T,v),T.update())}function de(T,v){const G=T.colorSpace,le=T.format,fe=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||G!==mi&&G!==$n&&(_t.getTransfer(G)===xt?(le!==Mn||fe!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),v}function ce(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=k,this.setTexture2D=V,this.setTexture2DArray=Q,this.setTexture3D=$,this.setTextureCube=j,this.rebindTextures=ne,this.setupRenderTarget=_e,this.updateRenderTargetMipmap=oe,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=H,this.setupFrameBufferTexture=ie,this.useMultisampledRTT=Xe}function Qp(i,e){function t(n,s=$n){let o;const a=_t.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Cr)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pr)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ja)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$a)return i.BYTE;if(n===ja)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===Rr)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Tn)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===Qa)return i.ALPHA;if(n===ec)return i.RGB;if(n===Mn)return i.RGBA;if(n===tc)return i.LUMINANCE;if(n===nc)return i.LUMINANCE_ALPHA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Dr)return i.RED;if(n===Lr)return i.RED_INTEGER;if(n===ic)return i.RG;if(n===Ir)return i.RG_INTEGER;if(n===Ur)return i.RGBA_INTEGER;if(n===Vs||n===Ws||n===Xs||n===Ys)if(a===xt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Vs)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ws)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ys)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Vs)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ws)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xs)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ys)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===jo||n===Jo||n===Qo)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===$o)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===er||n===tr||n===nr)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(n===er||n===tr)return a===xt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===nr)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ir||n===sr||n===or||n===rr||n===ar||n===cr||n===lr||n===ur||n===dr||n===fr||n===hr||n===pr||n===mr||n===gr)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ir)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sr)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===or)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rr)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ar)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cr)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lr)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ur)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dr)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fr)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hr)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===pr)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mr)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gr)return a===xt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qs||n===_r||n===vr)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(n===qs)return a===xt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_r)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sc||n===xr||n===Mr||n===Sr)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(n===qs)return o.COMPRESSED_RED_RGTC1_EXT;if(n===xr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const e0={type:"move"};class Lo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,o=null,a=null;const r=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),h=this._getHandJoint(l,_);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}const u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(e0)))}return r!==null&&(r.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const t0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n0=`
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

}`;class i0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Vt,o=e.properties.get(s);o.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Wt({vertexShader:t0,fragmentShader:n0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new b(new vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s0 extends Zi{constructor(e,t){super();const n=this;let s=null,o=1,a=null,r="local-floor",c=1,l=null,u=null,d=null,f=null,p=null,g=null;const _=new i0,m=t.getContextAttributes();let h=null,S=null;const y=[],M=[],P=new ht;let R=null;const C=new hn;C.viewport=new Rt;const L=new hn;L.viewport=new Rt;const A=[C,L],x=new Eu;let U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(E){let F=y[E];return F===void 0&&(F=new Lo,y[E]=F),F.getTargetRaySpace()},this.getControllerGrip=function(E){let F=y[E];return F===void 0&&(F=new Lo,y[E]=F),F.getGripSpace()},this.getHand=function(E){let F=y[E];return F===void 0&&(F=new Lo,y[E]=F),F.getHandSpace()};function z(E){const F=M.indexOf(E.inputSource);if(F===-1)return;const ie=y[F];ie!==void 0&&(ie.update(E.inputSource,E.frame,l||a),ie.dispatchEvent({type:E.type,data:E.inputSource}))}function O(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",V);for(let E=0;E<y.length;E++){const F=M[E];F!==null&&(M[E]=null,y[E].disconnect(F))}U=null,k=null,_.reset(),e.setRenderTarget(h),p=null,f=null,d=null,s=null,S=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(E){o=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(E){r=E,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(E){l=E},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(E){if(s=E,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",O),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(P),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let ie=null,Y=null,ee=null;m.depth&&(ee=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?Xi:zi,Y=m.stencil?Wi:pi);const H={colorFormat:t.RGBA8,depthFormat:ee,scaleFactor:o};d=new XRWebGLBinding(s,t),f=d.createProjectionLayer(H),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new jn(f.textureWidth,f.textureHeight,{format:Mn,type:kn,depthTexture:new xc(f.textureWidth,f.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,t,ie),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new jn(p.framebufferWidth,p.framebufferHeight,{format:Mn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(r),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V(E){for(let F=0;F<E.removed.length;F++){const ie=E.removed[F],Y=M.indexOf(ie);Y>=0&&(M[Y]=null,y[Y].disconnect(ie))}for(let F=0;F<E.added.length;F++){const ie=E.added[F];let Y=M.indexOf(ie);if(Y===-1){for(let H=0;H<y.length;H++)if(H>=M.length){M.push(ie),Y=H;break}else if(M[H]===null){M[H]=ie,Y=H;break}if(Y===-1)break}const ee=y[Y];ee&&ee.connect(ie)}}const Q=new D,$=new D;function j(E,F,ie){Q.setFromMatrixPosition(F.matrixWorld),$.setFromMatrixPosition(ie.matrixWorld);const Y=Q.distanceTo($),ee=F.projectionMatrix.elements,H=ie.projectionMatrix.elements,ne=ee[14]/(ee[10]-1),_e=ee[14]/(ee[10]+1),oe=(ee[9]+1)/ee[5],ke=(ee[9]-1)/ee[5],I=(ee[8]-1)/ee[0],it=(H[8]+1)/H[0],We=ne*I,Xe=ne*it,Ce=Y/(-I+it),de=Ce*-I;if(F.matrixWorld.decompose(E.position,E.quaternion,E.scale),E.translateX(de),E.translateZ(Ce),E.matrixWorld.compose(E.position,E.quaternion,E.scale),E.matrixWorldInverse.copy(E.matrixWorld).invert(),ee[10]===-1)E.projectionMatrix.copy(F.projectionMatrix),E.projectionMatrixInverse.copy(F.projectionMatrixInverse);else{const ce=ne+Ce,T=_e+Ce,v=We-de,G=Xe+(Y-de),le=oe*_e/T*ce,fe=ke*_e/T*ce;E.projectionMatrix.makePerspective(v,G,le,fe,ce,T),E.projectionMatrixInverse.copy(E.projectionMatrix).invert()}}function ve(E,F){F===null?E.matrixWorld.copy(E.matrix):E.matrixWorld.multiplyMatrices(F.matrixWorld,E.matrix),E.matrixWorldInverse.copy(E.matrixWorld).invert()}this.updateCamera=function(E){if(s===null)return;let F=E.near,ie=E.far;_.texture!==null&&(_.depthNear>0&&(F=_.depthNear),_.depthFar>0&&(ie=_.depthFar)),x.near=L.near=C.near=F,x.far=L.far=C.far=ie,(U!==x.near||k!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),U=x.near,k=x.far),C.layers.mask=E.layers.mask|2,L.layers.mask=E.layers.mask|4,x.layers.mask=C.layers.mask|L.layers.mask;const Y=E.parent,ee=x.cameras;ve(x,Y);for(let H=0;H<ee.length;H++)ve(ee[H],Y);ee.length===2?j(x,C,L):x.projectionMatrix.copy(C.projectionMatrix),we(E,x,Y)};function we(E,F,ie){ie===null?E.matrix.copy(F.matrixWorld):(E.matrix.copy(ie.matrixWorld),E.matrix.invert(),E.matrix.multiply(F.matrixWorld)),E.matrix.decompose(E.position,E.quaternion,E.scale),E.updateMatrixWorld(!0),E.projectionMatrix.copy(F.projectionMatrix),E.projectionMatrixInverse.copy(F.projectionMatrixInverse),E.isPerspectiveCamera&&(E.fov=fs*2*Math.atan(1/E.projectionMatrix.elements[5]),E.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(E){c=E,f!==null&&(f.fixedFoveation=E),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=E)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let be=null;function Ze(E,F){if(u=F.getViewerPose(l||a),g=F,u!==null){const ie=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let Y=!1;ie.length!==x.cameras.length&&(x.cameras.length=0,Y=!0);for(let H=0;H<ie.length;H++){const ne=ie[H];let _e=null;if(p!==null)_e=p.getViewport(ne);else{const ke=d.getViewSubImage(f,ne);_e=ke.viewport,H===0&&(e.setRenderTargetTextures(S,ke.colorTexture,f.ignoreDepthValues?void 0:ke.depthStencilTexture),e.setRenderTarget(S))}let oe=A[H];oe===void 0&&(oe=new hn,oe.layers.enable(H),oe.viewport=new Rt,A[H]=oe),oe.matrix.fromArray(ne.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ne.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(_e.x,_e.y,_e.width,_e.height),H===0&&(x.matrix.copy(oe.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Y===!0&&x.cameras.push(oe)}const ee=s.enabledFeatures;if(ee&&ee.includes("depth-sensing")){const H=d.getDepthInformation(ie[0]);H&&H.isValid&&H.texture&&_.init(e,H,s.renderState)}}for(let ie=0;ie<y.length;ie++){const Y=M[ie],ee=y[ie];Y!==null&&ee!==void 0&&ee.update(Y,F,l||a)}be&&be(E,F),F.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:F}),g=null}const ze=new wc;ze.setAnimationLoop(Ze),this.setAnimationLoop=function(E){be=E},this.dispose=function(){}}}const oi=new Gn,o0=new bt;function r0(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,pc(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function s(m,h,S,y,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?o(m,h):h.isMeshToonMaterial?(o(m,h),d(m,h)):h.isMeshPhongMaterial?(o(m,h),u(m,h)):h.isMeshStandardMaterial?(o(m,h),f(m,h),h.isMeshPhysicalMaterial&&p(m,h,M)):h.isMeshMatcapMaterial?(o(m,h),g(m,h)):h.isMeshDepthMaterial?o(m,h):h.isMeshDistanceMaterial?(o(m,h),_(m,h)):h.isMeshNormalMaterial?o(m,h):h.isLineBasicMaterial?(a(m,h),h.isLineDashedMaterial&&r(m,h)):h.isPointsMaterial?c(m,h,S,y):h.isSpriteMaterial?l(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function o(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===Zt&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===Zt&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);const S=e.get(h),y=S.envMap,M=S.envMapRotation;y&&(m.envMap.value=y,oi.copy(M),oi.x*=-1,oi.y*=-1,oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(o0.makeRotationFromEuler(oi)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function a(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function r(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function c(m,h,S,y){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*S,m.scale.value=y*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function l(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function d(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function f(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,S){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Zt&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,h){h.matcap&&(m.matcap.value=h.matcap)}function _(m,h){const S=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a0(i,e,t,n){let s={},o={},a=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const M=y.program;n.uniformBlockBinding(S,M)}function l(S,y){let M=s[S.id];M===void 0&&(g(S),M=u(S),s[S.id]=M,S.addEventListener("dispose",m));const P=y.program;n.updateUBOMapping(S,P);const R=e.render.frame;o[S.id]!==R&&(f(S),o[S.id]=R)}function u(S){const y=d();S.__bindingPointIndex=y;const M=i.createBuffer(),P=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function d(){for(let S=0;S<r;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const y=s[S.id],M=S.uniforms,P=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,C=M.length;R<C;R++){const L=Array.isArray(M[R])?M[R]:[M[R]];for(let A=0,x=L.length;A<x;A++){const U=L[A];if(p(U,R,A,P)===!0){const k=U.__offset,z=Array.isArray(U.value)?U.value:[U.value];let O=0;for(let V=0;V<z.length;V++){const Q=z[V],$=_(Q);typeof Q=="number"||typeof Q=="boolean"?(U.__data[0]=Q,i.bufferSubData(i.UNIFORM_BUFFER,k+O,U.__data)):Q.isMatrix3?(U.__data[0]=Q.elements[0],U.__data[1]=Q.elements[1],U.__data[2]=Q.elements[2],U.__data[3]=0,U.__data[4]=Q.elements[3],U.__data[5]=Q.elements[4],U.__data[6]=Q.elements[5],U.__data[7]=0,U.__data[8]=Q.elements[6],U.__data[9]=Q.elements[7],U.__data[10]=Q.elements[8],U.__data[11]=0):(Q.toArray(U.__data,O),O+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,U.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,y,M,P){const R=S.value,C=y+"_"+M;if(P[C]===void 0)return typeof R=="number"||typeof R=="boolean"?P[C]=R:P[C]=R.clone(),!0;{const L=P[C];if(typeof R=="number"||typeof R=="boolean"){if(L!==R)return P[C]=R,!0}else if(L.equals(R)===!1)return L.copy(R),!0}return!1}function g(S){const y=S.uniforms;let M=0;const P=16;for(let C=0,L=y.length;C<L;C++){const A=Array.isArray(y[C])?y[C]:[y[C]];for(let x=0,U=A.length;x<U;x++){const k=A[x],z=Array.isArray(k.value)?k.value:[k.value];for(let O=0,V=z.length;O<V;O++){const Q=z[O],$=_(Q),j=M%P,ve=j%$.boundary,we=j+ve;M+=ve,we!==0&&P-we<$.storage&&(M+=P-we),k.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=M,M+=$.storage}}}const R=M%P;return R>0&&(M+=P-R),S.__size=M,S.__cache={},this}function _(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){const y=S.target;y.removeEventListener("dispose",m);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete o[y.id]}function h(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},o={}}return{bind:c,update:l,dispose:h}}class c0{constructor(e={}){const{canvas:t=Gl(),context:n=null,depth:s=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,h=null;const S=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=Bn,this.toneMappingExposure=1;const M=this;let P=!1,R=0,C=0,L=null,A=-1,x=null;const U=new Rt,k=new Rt;let z=null;const O=new et(0);let V=0,Q=t.width,$=t.height,j=1,ve=null,we=null;const be=new Rt(0,0,Q,$),Ze=new Rt(0,0,Q,$);let ze=!1;const E=new vc;let F=!1,ie=!1;this.transmissionResolutionScale=1;const Y=new bt,ee=new bt,H=new D,ne=new Rt,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let oe=!1;function ke(){return L===null?j:1}let I=n;function it(w,B){return t.getContext(w,B)}try{const w={alpha:!0,depth:s,stencil:o,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ar}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",ge,!1),I===null){const B="webgl2";if(I=it(B,w),I===null)throw it(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let We,Xe,Ce,de,ce,T,v,G,le,fe,re,Oe,xe,Ee,Fe,te,Ae,Be,Ve,Pe,me,Me,ae,N;function ue(){We=new _h(I),We.init(),Me=new Qp(I,We),Xe=new dh(I,We,e,Me),Ce=new jp(I,We),Xe.reverseDepthBuffer&&f&&Ce.buffers.depth.setReversed(!0),de=new Mh(I),ce=new Bp,T=new Jp(I,We,Ce,ce,Xe,Me,de),v=new hh(M),G=new gh(M),le=new bu(I),ae=new lh(I,le),fe=new vh(I,le,de,ae),re=new wh(I,fe,le,de),Ve=new Sh(I,Xe,T),te=new fh(ce),Oe=new Op(M,v,G,We,Xe,ae,te),xe=new r0(M,ce),Ee=new kp,Fe=new Yp(We),Be=new ch(M,v,G,Ce,re,p,c),Ae=new Kp(M,re,Xe),N=new a0(I,de,Xe,Ce),Pe=new uh(I,We,de),me=new xh(I,We,de),de.programs=Oe.programs,M.capabilities=Xe,M.extensions=We,M.properties=ce,M.renderLists=Ee,M.shadowMap=Ae,M.state=Ce,M.info=de}ue();const W=new s0(M,I);this.xr=W,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const w=We.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=We.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(w){w!==void 0&&(j=w,this.setSize(Q,$,!1))},this.getSize=function(w){return w.set(Q,$)},this.setSize=function(w,B,q=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Q=w,$=B,t.width=Math.floor(w*j),t.height=Math.floor(B*j),q===!0&&(t.style.width=w+"px",t.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(Q*j,$*j).floor()},this.setDrawingBufferSize=function(w,B,q){Q=w,$=B,j=q,t.width=Math.floor(w*q),t.height=Math.floor(B*q),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(U)},this.getViewport=function(w){return w.copy(be)},this.setViewport=function(w,B,q,K){w.isVector4?be.set(w.x,w.y,w.z,w.w):be.set(w,B,q,K),Ce.viewport(U.copy(be).multiplyScalar(j).round())},this.getScissor=function(w){return w.copy(Ze)},this.setScissor=function(w,B,q,K){w.isVector4?Ze.set(w.x,w.y,w.z,w.w):Ze.set(w,B,q,K),Ce.scissor(k.copy(Ze).multiplyScalar(j).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(w){Ce.setScissorTest(ze=w)},this.setOpaqueSort=function(w){ve=w},this.setTransparentSort=function(w){we=w},this.getClearColor=function(w){return w.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor.apply(Be,arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha.apply(Be,arguments)},this.clear=function(w=!0,B=!0,q=!0){let K=0;if(w){let X=!1;if(L!==null){const he=L.texture.format;X=he===Ur||he===Ir||he===Lr}if(X){const he=L.texture.type,Se=he===kn||he===pi||he===ds||he===Wi||he===Cr||he===Pr,Le=Be.getClearColor(),Ne=Be.getClearAlpha(),Qe=Le.r,nt=Le.g,Ke=Le.b;Se?(g[0]=Qe,g[1]=nt,g[2]=Ke,g[3]=Ne,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=Qe,_[1]=nt,_[2]=Ke,_[3]=Ne,I.clearBufferiv(I.COLOR,0,_))}else K|=I.COLOR_BUFFER_BIT}B&&(K|=I.DEPTH_BUFFER_BIT),q&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Be.dispose(),Ee.dispose(),Fe.dispose(),ce.dispose(),v.dispose(),G.dispose(),re.dispose(),ae.dispose(),N.dispose(),Oe.dispose(),W.dispose(),W.removeEventListener("sessionstart",Ct),W.removeEventListener("sessionend",At),Mt.stop()};function Z(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const w=de.autoReset,B=Ae.enabled,q=Ae.autoUpdate,K=Ae.needsUpdate,X=Ae.type;ue(),de.autoReset=w,Ae.enabled=B,Ae.autoUpdate=q,Ae.needsUpdate=K,Ae.type=X}function ge(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ge(w){const B=w.target;B.removeEventListener("dispose",Ge),Ye(B)}function Ye(w){st(w),ce.remove(w)}function st(w){const B=ce.get(w).programs;B!==void 0&&(B.forEach(function(q){Oe.releaseProgram(q)}),w.isShaderMaterial&&Oe.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,q,K,X,he){B===null&&(B=_e);const Se=X.isMesh&&X.matrixWorld.determinant()<0,Le=_i(w,B,q,K,X);Ce.setMaterial(K,Se);let Ne=q.index,Qe=1;if(K.wireframe===!0){if(Ne=fe.getWireframeAttribute(q),Ne===void 0)return;Qe=2}const nt=q.drawRange,Ke=q.attributes.position;let rt=nt.start*Qe,mt=(nt.start+nt.count)*Qe;he!==null&&(rt=Math.max(rt,he.start*Qe),mt=Math.min(mt,(he.start+he.count)*Qe)),Ne!==null?(rt=Math.max(rt,0),mt=Math.min(mt,Ne.count)):Ke!=null&&(rt=Math.max(rt,0),mt=Math.min(mt,Ke.count));const at=mt-rt;if(at<0||at===1/0)return;ae.setup(X,K,Le,q,Ne);let ot,dt=Pe;if(Ne!==null&&(ot=le.get(Ne),dt=me,dt.setIndex(ot)),X.isMesh)K.wireframe===!0?(Ce.setLineWidth(K.wireframeLinewidth*ke()),dt.setMode(I.LINES)):dt.setMode(I.TRIANGLES);else if(X.isLine){let $e=K.linewidth;$e===void 0&&($e=1),Ce.setLineWidth($e*ke()),X.isLineSegments?dt.setMode(I.LINES):X.isLineLoop?dt.setMode(I.LINE_LOOP):dt.setMode(I.LINE_STRIP)}else X.isPoints?dt.setMode(I.POINTS):X.isSprite&&dt.setMode(I.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)dt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))dt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const $e=X._multiDrawStarts,St=X._multiDrawCounts,ft=X._multiDrawCount,en=Ne?le.get(Ne).bytesPerElement:1,Sn=ce.get(K).currentProgram.getUniforms();for(let tn=0;tn<ft;tn++)Sn.setValue(I,"_gl_DrawID",tn),dt.render($e[tn]/en,St[tn])}else if(X.isInstancedMesh)dt.renderInstances(rt,at,X.count);else if(q.isInstancedBufferGeometry){const $e=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,St=Math.min(q.instanceCount,$e);dt.renderInstances(rt,at,St)}else dt.render(rt,at)};function Ue(w,B,q){w.transparent===!0&&w.side===je&&w.forceSinglePass===!1?(w.side=Zt,w.needsUpdate=!0,Tt(w,B,q),w.side=An,w.needsUpdate=!0,Tt(w,B,q),w.side=je):Tt(w,B,q)}this.compile=function(w,B,q=null){q===null&&(q=w),h=Fe.get(q),h.init(B),y.push(h),q.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),w!==q&&w.traverseVisible(function(X){X.isLight&&X.layers.test(B.layers)&&(h.pushLight(X),X.castShadow&&h.pushShadow(X))}),h.setupLights();const K=new Set;return w.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const he=X.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){const Le=he[Se];Ue(Le,q,X),K.add(Le)}else Ue(he,q,X),K.add(he)}),y.pop(),h=null,K},this.compileAsync=function(w,B,q=null){const K=this.compile(w,B,q);return new Promise(X=>{function he(){if(K.forEach(function(Se){ce.get(Se).currentProgram.isReady()&&K.delete(Se)}),K.size===0){X(w);return}setTimeout(he,10)}We.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let He=null;function lt(w){He&&He(w)}function Ct(){Mt.stop()}function At(){Mt.start()}const Mt=new wc;Mt.setAnimationLoop(lt),typeof self<"u"&&Mt.setContext(self),this.setAnimationLoop=function(w){He=w,W.setAnimationLoop(w),w===null?Mt.stop():Mt.start()},W.addEventListener("sessionstart",Ct),W.addEventListener("sessionend",At),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(B),B=W.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,B,L),h=Fe.get(w,y.length),h.init(B),y.push(h),ee.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),E.setFromProjectionMatrix(ee),ie=this.localClippingEnabled,F=te.init(this.clippingPlanes,ie),m=Ee.get(w,S.length),m.init(),S.push(m),W.enabled===!0&&W.isPresenting===!0){const he=M.xr.getDepthSensingMesh();he!==null&&Et(he,B,-1/0,M.sortObjects)}Et(w,B,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ve,we),oe=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,oe&&Be.addToRenderList(m,w),this.info.render.frame++,F===!0&&te.beginShadows();const q=h.state.shadowsArray;Ae.render(q,w,B),F===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,X=m.transmissive;if(h.setupLights(),B.isArrayCamera){const he=B.cameras;if(X.length>0)for(let Se=0,Le=he.length;Se<Le;Se++){const Ne=he[Se];Qt(K,X,w,Ne)}oe&&Be.render(w);for(let Se=0,Le=he.length;Se<Le;Se++){const Ne=he[Se];Nt(m,w,Ne,Ne.viewport)}}else X.length>0&&Qt(K,X,w,B),oe&&Be.render(w),Nt(m,w,B);L!==null&&C===0&&(T.updateMultisampleRenderTarget(L),T.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(M,w,B),ae.resetDefaultState(),A=-1,x=null,y.pop(),y.length>0?(h=y[y.length-1],F===!0&&te.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function Et(w,B,q,K){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)q=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)h.pushLight(w),w.castShadow&&h.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||E.intersectsSprite(w)){K&&ne.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ee);const Se=re.update(w),Le=w.material;Le.visible&&m.push(w,Se,Le,q,ne.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||E.intersectsObject(w))){const Se=re.update(w),Le=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ne.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),ne.copy(Se.boundingSphere.center)),ne.applyMatrix4(w.matrixWorld).applyMatrix4(ee)),Array.isArray(Le)){const Ne=Se.groups;for(let Qe=0,nt=Ne.length;Qe<nt;Qe++){const Ke=Ne[Qe],rt=Le[Ke.materialIndex];rt&&rt.visible&&m.push(w,Se,rt,q,ne.z,Ke)}}else Le.visible&&m.push(w,Se,Le,q,ne.z,null)}}const he=w.children;for(let Se=0,Le=he.length;Se<Le;Se++)Et(he[Se],B,q,K)}function Nt(w,B,q,K){const X=w.opaque,he=w.transmissive,Se=w.transparent;h.setupLightsView(q),F===!0&&te.setGlobalState(M.clippingPlanes,q),K&&Ce.viewport(U.copy(K)),X.length>0&&$t(X,B,q),he.length>0&&$t(he,B,q),Se.length>0&&$t(Se,B,q),Ce.buffers.depth.setTest(!0),Ce.buffers.depth.setMask(!0),Ce.buffers.color.setMask(!0),Ce.setPolygonOffset(!1)}function Qt(w,B,q,K){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[K.id]===void 0&&(h.state.transmissionRenderTarget[K.id]=new jn(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?qi:kn,minFilter:fi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));const he=h.state.transmissionRenderTarget[K.id],Se=K.viewport||U;he.setSize(Se.z*M.transmissionResolutionScale,Se.w*M.transmissionResolutionScale);const Le=M.getRenderTarget();M.setRenderTarget(he),M.getClearColor(O),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),oe&&Be.render(q);const Ne=M.toneMapping;M.toneMapping=Bn;const Qe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),h.setupLightsView(K),F===!0&&te.setGlobalState(M.clippingPlanes,K),$t(w,q,K),T.updateMultisampleRenderTarget(he),T.updateRenderTargetMipmap(he),We.has("WEBGL_multisampled_render_to_texture")===!1){let nt=!1;for(let Ke=0,rt=B.length;Ke<rt;Ke++){const mt=B[Ke],at=mt.object,ot=mt.geometry,dt=mt.material,$e=mt.group;if(dt.side===je&&at.layers.test(K.layers)){const St=dt.side;dt.side=Zt,dt.needsUpdate=!0,pn(at,q,K,ot,dt,$e),dt.side=St,dt.needsUpdate=!0,nt=!0}}nt===!0&&(T.updateMultisampleRenderTarget(he),T.updateRenderTargetMipmap(he))}M.setRenderTarget(Le),M.setClearColor(O,V),Qe!==void 0&&(K.viewport=Qe),M.toneMapping=Ne}function $t(w,B,q){const K=B.isScene===!0?B.overrideMaterial:null;for(let X=0,he=w.length;X<he;X++){const Se=w[X],Le=Se.object,Ne=Se.geometry,Qe=K===null?Se.material:K,nt=Se.group;Le.layers.test(q.layers)&&pn(Le,B,q,Ne,Qe,nt)}}function pn(w,B,q,K,X,he){w.onBeforeRender(M,B,q,K,X,he),w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),X.onBeforeRender(M,B,q,K,w,he),X.transparent===!0&&X.side===je&&X.forceSinglePass===!1?(X.side=Zt,X.needsUpdate=!0,M.renderBufferDirect(q,B,K,X,w,he),X.side=An,X.needsUpdate=!0,M.renderBufferDirect(q,B,K,X,w,he),X.side=je):M.renderBufferDirect(q,B,K,X,w,he),w.onAfterRender(M,B,q,K,X,he)}function Tt(w,B,q){B.isScene!==!0&&(B=_e);const K=ce.get(w),X=h.state.lights,he=h.state.shadowsArray,Se=X.state.version,Le=Oe.getParameters(w,X.state,he,B,q),Ne=Oe.getProgramCacheKey(Le);let Qe=K.programs;K.environment=w.isMeshStandardMaterial?B.environment:null,K.fog=B.fog,K.envMap=(w.isMeshStandardMaterial?G:v).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Qe===void 0&&(w.addEventListener("dispose",Ge),Qe=new Map,K.programs=Qe);let nt=Qe.get(Ne);if(nt!==void 0){if(K.currentProgram===nt&&K.lightsStateVersion===Se)return gs(w,Le),nt}else Le.uniforms=Oe.getUniforms(w),w.onBeforeCompile(Le,M),nt=Oe.acquireProgram(Le,Ne),Qe.set(Ne,nt),K.uniforms=Le.uniforms;const Ke=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ke.clippingPlanes=te.uniform),gs(w,Le),K.needsLights=Te(w),K.lightsStateVersion=Se,K.needsLights&&(Ke.ambientLightColor.value=X.state.ambient,Ke.lightProbe.value=X.state.probe,Ke.directionalLights.value=X.state.directional,Ke.directionalLightShadows.value=X.state.directionalShadow,Ke.spotLights.value=X.state.spot,Ke.spotLightShadows.value=X.state.spotShadow,Ke.rectAreaLights.value=X.state.rectArea,Ke.ltc_1.value=X.state.rectAreaLTC1,Ke.ltc_2.value=X.state.rectAreaLTC2,Ke.pointLights.value=X.state.point,Ke.pointLightShadows.value=X.state.pointShadow,Ke.hemisphereLights.value=X.state.hemi,Ke.directionalShadowMap.value=X.state.directionalShadowMap,Ke.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Ke.spotShadowMap.value=X.state.spotShadowMap,Ke.spotLightMatrix.value=X.state.spotLightMatrix,Ke.spotLightMap.value=X.state.spotLightMap,Ke.pointShadowMap.value=X.state.pointShadowMap,Ke.pointShadowMatrix.value=X.state.pointShadowMatrix),K.currentProgram=nt,K.uniformsList=null,nt}function wt(w){if(w.uniformsList===null){const B=w.currentProgram.getUniforms();w.uniformsList=Zs.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function gs(w,B){const q=ce.get(w);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function _i(w,B,q,K,X){B.isScene!==!0&&(B=_e),T.resetTextureUnits();const he=B.fog,Se=K.isMeshStandardMaterial?B.environment:null,Le=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:mi,Ne=(K.isMeshStandardMaterial?G:v).get(K.envMap||Se),Qe=K.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,nt=!!q.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Ke=!!q.morphAttributes.position,rt=!!q.morphAttributes.normal,mt=!!q.morphAttributes.color;let at=Bn;K.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(at=M.toneMapping);const ot=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,dt=ot!==void 0?ot.length:0,$e=ce.get(K),St=h.state.lights;if(F===!0&&(ie===!0||w!==x)){const Xt=w===x&&K.id===A;te.setState(K,w,Xt)}let ft=!1;K.version===$e.__version?($e.needsLights&&$e.lightsStateVersion!==St.state.version||$e.outputColorSpace!==Le||X.isBatchedMesh&&$e.batching===!1||!X.isBatchedMesh&&$e.batching===!0||X.isBatchedMesh&&$e.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&$e.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&$e.instancing===!1||!X.isInstancedMesh&&$e.instancing===!0||X.isSkinnedMesh&&$e.skinning===!1||!X.isSkinnedMesh&&$e.skinning===!0||X.isInstancedMesh&&$e.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&$e.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&$e.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&$e.instancingMorph===!1&&X.morphTexture!==null||$e.envMap!==Ne||K.fog===!0&&$e.fog!==he||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==te.numPlanes||$e.numIntersection!==te.numIntersection)||$e.vertexAlphas!==Qe||$e.vertexTangents!==nt||$e.morphTargets!==Ke||$e.morphNormals!==rt||$e.morphColors!==mt||$e.toneMapping!==at||$e.morphTargetsCount!==dt)&&(ft=!0):(ft=!0,$e.__version=K.version);let en=$e.currentProgram;ft===!0&&(en=Tt(K,B,X));let Sn=!1,tn=!1,ji=!1;const yt=en.getUniforms(),ln=$e.uniforms;if(Ce.useProgram(en.program)&&(Sn=!0,tn=!0,ji=!0),K.id!==A&&(A=K.id,tn=!0),Sn||x!==w){Ce.buffers.depth.getReversed()?(Y.copy(w.projectionMatrix),Vl(Y),Wl(Y),yt.setValue(I,"projectionMatrix",Y)):yt.setValue(I,"projectionMatrix",w.projectionMatrix),yt.setValue(I,"viewMatrix",w.matrixWorldInverse);const jt=yt.map.cameraPosition;jt!==void 0&&jt.setValue(I,H.setFromMatrixPosition(w.matrixWorld)),Xe.logarithmicDepthBuffer&&yt.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&yt.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),x!==w&&(x=w,tn=!0,ji=!0)}if(X.isSkinnedMesh){yt.setOptional(I,X,"bindMatrix"),yt.setOptional(I,X,"bindMatrixInverse");const Xt=X.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),yt.setValue(I,"boneTexture",Xt.boneTexture,T))}X.isBatchedMesh&&(yt.setOptional(I,X,"batchingTexture"),yt.setValue(I,"batchingTexture",X._matricesTexture,T),yt.setOptional(I,X,"batchingIdTexture"),yt.setValue(I,"batchingIdTexture",X._indirectTexture,T),yt.setOptional(I,X,"batchingColorTexture"),X._colorsTexture!==null&&yt.setValue(I,"batchingColorTexture",X._colorsTexture,T));const un=q.morphAttributes;if((un.position!==void 0||un.normal!==void 0||un.color!==void 0)&&Ve.update(X,q,en),(tn||$e.receiveShadow!==X.receiveShadow)&&($e.receiveShadow=X.receiveShadow,yt.setValue(I,"receiveShadow",X.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(ln.envMap.value=Ne,ln.flipEnvMap.value=Ne.isCubeTexture&&Ne.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&B.environment!==null&&(ln.envMapIntensity.value=B.environmentIntensity),tn&&(yt.setValue(I,"toneMappingExposure",M.toneMappingExposure),$e.needsLights&&J(ln,ji),he&&K.fog===!0&&xe.refreshFogUniforms(ln,he),xe.refreshMaterialUniforms(ln,K,j,$,h.state.transmissionRenderTarget[w.id]),Zs.upload(I,wt($e),ln,T)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Zs.upload(I,wt($e),ln,T),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&yt.setValue(I,"center",X.center),yt.setValue(I,"modelViewMatrix",X.modelViewMatrix),yt.setValue(I,"normalMatrix",X.normalMatrix),yt.setValue(I,"modelMatrix",X.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Xt=K.uniformsGroups;for(let jt=0,io=Xt.length;jt<io;jt++){const Qn=Xt[jt];N.update(Qn,en),N.bind(Qn,en)}}return en}function J(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function Te(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,B,q){ce.get(w.texture).__webglTexture=B,ce.get(w.depthTexture).__webglTexture=q;const K=ce.get(w);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=q===void 0,K.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){const q=ce.get(w);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};const De=I.createFramebuffer();this.setRenderTarget=function(w,B=0,q=0){L=w,R=B,C=q;let K=!0,X=null,he=!1,Se=!1;if(w){const Ne=ce.get(w);if(Ne.__useDefaultFramebuffer!==void 0)Ce.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(Ne.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(Ne.__hasExternalTextures)T.rebindTextures(w,ce.get(w.texture).__webglTexture,ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ke=w.depthTexture;if(Ne.__boundDepthTexture!==Ke){if(Ke!==null&&ce.has(Ke)&&(w.width!==Ke.image.width||w.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}const Qe=w.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(Se=!0);const nt=ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(nt[B])?X=nt[B][q]:X=nt[B],he=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?X=ce.get(w).__webglMultisampledFramebuffer:Array.isArray(nt)?X=nt[q]:X=nt,U.copy(w.viewport),k.copy(w.scissor),z=w.scissorTest}else U.copy(be).multiplyScalar(j).floor(),k.copy(Ze).multiplyScalar(j).floor(),z=ze;if(q!==0&&(X=De),Ce.bindFramebuffer(I.FRAMEBUFFER,X)&&K&&Ce.drawBuffers(w,X),Ce.viewport(U),Ce.scissor(k),Ce.setScissorTest(z),he){const Ne=ce.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ne.__webglTexture,q)}else if(Se){const Ne=ce.get(w.texture),Qe=B;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ne.__webglTexture,q,Qe)}else if(w!==null&&q!==0){const Ne=ce.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ne.__webglTexture,q)}A=-1},this.readRenderTargetPixels=function(w,B,q,K,X,he,Se){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Le=Le[Se]),Le){Ce.bindFramebuffer(I.FRAMEBUFFER,Le);try{const Ne=w.texture,Qe=Ne.format,nt=Ne.type;if(!Xe.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-K&&q>=0&&q<=w.height-X&&I.readPixels(B,q,K,X,Me.convert(Qe),Me.convert(nt),he)}finally{const Ne=L!==null?ce.get(L).__webglFramebuffer:null;Ce.bindFramebuffer(I.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,B,q,K,X,he,Se){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Se!==void 0&&(Le=Le[Se]),Le){const Ne=w.texture,Qe=Ne.format,nt=Ne.type;if(!Xe.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=w.width-K&&q>=0&&q<=w.height-X){Ce.bindFramebuffer(I.FRAMEBUFFER,Le);const Ke=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Ke),I.bufferData(I.PIXEL_PACK_BUFFER,he.byteLength,I.STREAM_READ),I.readPixels(B,q,K,X,Me.convert(Qe),Me.convert(nt),0);const rt=L!==null?ce.get(L).__webglFramebuffer:null;Ce.bindFramebuffer(I.FRAMEBUFFER,rt);const mt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Hl(I,mt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Ke),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,he),I.deleteBuffer(Ke),I.deleteSync(mt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,B=null,q=0){w.isTexture!==!0&&(Fi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,w=arguments[1]);const K=Math.pow(2,-q),X=Math.floor(w.image.width*K),he=Math.floor(w.image.height*K),Se=B!==null?B.x:0,Le=B!==null?B.y:0;T.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,Se,Le,X,he),Ce.unbindTexture()};const Je=I.createFramebuffer(),qe=I.createFramebuffer();this.copyTextureToTexture=function(w,B,q=null,K=null,X=0,he=null){w.isTexture!==!0&&(Fi("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,w=arguments[1],B=arguments[2],he=arguments[3]||0,q=null),he===null&&(X!==0?(Fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),he=X,X=0):he=0);let Se,Le,Ne,Qe,nt,Ke,rt,mt,at;const ot=w.isCompressedTexture?w.mipmaps[he]:w.image;if(q!==null)Se=q.max.x-q.min.x,Le=q.max.y-q.min.y,Ne=q.isBox3?q.max.z-q.min.z:1,Qe=q.min.x,nt=q.min.y,Ke=q.isBox3?q.min.z:0;else{const un=Math.pow(2,-X);Se=Math.floor(ot.width*un),Le=Math.floor(ot.height*un),w.isDataArrayTexture?Ne=ot.depth:w.isData3DTexture?Ne=Math.floor(ot.depth*un):Ne=1,Qe=0,nt=0,Ke=0}K!==null?(rt=K.x,mt=K.y,at=K.z):(rt=0,mt=0,at=0);const dt=Me.convert(B.format),$e=Me.convert(B.type);let St;B.isData3DTexture?(T.setTexture3D(B,0),St=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(T.setTexture2DArray(B,0),St=I.TEXTURE_2D_ARRAY):(T.setTexture2D(B,0),St=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const ft=I.getParameter(I.UNPACK_ROW_LENGTH),en=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Sn=I.getParameter(I.UNPACK_SKIP_PIXELS),tn=I.getParameter(I.UNPACK_SKIP_ROWS),ji=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ot.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ot.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qe),I.pixelStorei(I.UNPACK_SKIP_ROWS,nt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ke);const yt=w.isDataArrayTexture||w.isData3DTexture,ln=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){const un=ce.get(w),Xt=ce.get(B),jt=ce.get(un.__renderTarget),io=ce.get(Xt.__renderTarget);Ce.bindFramebuffer(I.READ_FRAMEBUFFER,jt.__webglFramebuffer),Ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,io.__webglFramebuffer);for(let Qn=0;Qn<Ne;Qn++)yt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ce.get(w).__webglTexture,X,Ke+Qn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ce.get(B).__webglTexture,he,at+Qn)),I.blitFramebuffer(Qe,nt,Se,Le,rt,mt,Se,Le,I.DEPTH_BUFFER_BIT,I.NEAREST);Ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(X!==0||w.isRenderTargetTexture||ce.has(w)){const un=ce.get(w),Xt=ce.get(B);Ce.bindFramebuffer(I.READ_FRAMEBUFFER,Je),Ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,qe);for(let jt=0;jt<Ne;jt++)yt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,un.__webglTexture,X,Ke+jt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,un.__webglTexture,X),ln?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Xt.__webglTexture,he,at+jt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Xt.__webglTexture,he),X!==0?I.blitFramebuffer(Qe,nt,Se,Le,rt,mt,Se,Le,I.COLOR_BUFFER_BIT,I.NEAREST):ln?I.copyTexSubImage3D(St,he,rt,mt,at+jt,Qe,nt,Se,Le):I.copyTexSubImage2D(St,he,rt,mt,Qe,nt,Se,Le);Ce.bindFramebuffer(I.READ_FRAMEBUFFER,null),Ce.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ln?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(St,he,rt,mt,at,Se,Le,Ne,dt,$e,ot.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(St,he,rt,mt,at,Se,Le,Ne,dt,ot.data):I.texSubImage3D(St,he,rt,mt,at,Se,Le,Ne,dt,$e,ot):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,he,rt,mt,Se,Le,dt,$e,ot.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,he,rt,mt,ot.width,ot.height,dt,ot.data):I.texSubImage2D(I.TEXTURE_2D,he,rt,mt,Se,Le,dt,$e,ot);I.pixelStorei(I.UNPACK_ROW_LENGTH,ft),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,en),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Sn),I.pixelStorei(I.UNPACK_SKIP_ROWS,tn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ji),he===0&&B.generateMipmaps&&I.generateMipmap(St),Ce.unbindTexture()},this.copyTextureToTexture3D=function(w,B,q=null,K=null,X=0){return w.isTexture!==!0&&(Fi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,K=arguments[1]||null,w=arguments[2],B=arguments[3],X=arguments[4]||0),Fi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,B,q,K,X)},this.initRenderTarget=function(w){ce.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),Ce.unbindTexture()},this.resetState=function(){R=0,C=0,L=null,Ce.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}const l0={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class no{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const u0=new Mc(-1,1,1,-1,0,1);class d0 extends Ut{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}}const f0=new d0;class h0{constructor(e){this._mesh=new b(f0,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,u0)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ac extends no{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Wt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=mc.clone(e.uniforms),this.material=new Wt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new h0(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class ka extends no{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let a,r;this.inverse?(a=0,r=1):(a=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class p0 extends no{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class m0{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new ht);this._width=n.width,this._height=n.height,t=new jn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ac(l0),this.copyPass.material.blending=On,this.clock=new Sc}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const r=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}ka!==void 0&&(a instanceof ka?n=!0:a instanceof p0&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class g0 extends no{constructor(e,t,n=null,s=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new et}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let o,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Bi=8;function _0(){const i=[],e=[],t=[];for(let n=0;n<Bi;n++)i.push(new D(0,-1e3,0)),e.push(new et(0)),t.push(1);return{uAmbientSky:{value:new et(10268866)},uAmbientGround:{value:new et(6051918)},uDirLightDir:{value:new D(.55,.78,-.32).normalize()},uDirLightColor:{value:new et(14470320)},uFogColor:{value:new et(10006204)},uFogDensity:{value:.0012},uAffineStrength:{value:.02},uNightMix:{value:0},uPointPos:{value:i},uPointColor:{value:e},uPointRadius:{value:t},uTime:{value:0}}}function yr(i,e=1,t=1,n=!0){return i.magFilter=Kt,i.minFilter=Kt,i.generateMipmaps=!1,i.anisotropy=1,i.wrapS=us,i.wrapT=us,i.repeat.set(e,t),n&&(i.colorSpace=an),i.needsUpdate=!0,i}const v0=`
#define MAX_POINT_LIGHTS ${Bi}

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
`,x0=`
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
`;function Re(i,e={}){const{map:t=null,nightGlowMap:n=null,nightGlowColor:s=16756282,color:o=16777215,repeatX:a=1,repeatY:r=1,offsetX:c=0,offsetY:l=0,grimeBaseY:u=0,grimeHeight:d=1.6,grimeStrength:f=.24,wetness:p=0,emissive:g=0,nightEmissive:_=null,unlit:m=!1,opacity:h=1,transparent:S=!1,alphaTest:y=0,side:M=An,depthWrite:P=!0,fog:R=!0,affineScale:C=1,vertexColors:L=!1,polygonOffset:A=!1,polygonOffsetFactor:x=0,polygonOffsetUnits:U=0,blending:k=hi}=e;return t&&yr(t,1,1,!0),n&&yr(n,1,1,!1),new Wt({uniforms:{uAmbientSky:i.uAmbientSky,uAmbientGround:i.uAmbientGround,uDirLightDir:i.uDirLightDir,uDirLightColor:i.uDirLightColor,uPointPos:i.uPointPos,uPointColor:i.uPointColor,uPointRadius:i.uPointRadius,uFogColor:i.uFogColor,uFogDensity:i.uFogDensity,uNightMix:i.uNightMix,uAffineStrength:{value:i.uAffineStrength.value*C},uMap:{value:t},uHasMap:{value:t?1:0},uNightGlowMap:{value:n},uHasNightGlow:{value:n?1:0},uNightGlowColor:{value:new et(s)},uColor:{value:new et(o)},uUvRepeat:{value:new ht(a,r)},uUvOffset:{value:new ht(c,l)},uGrimeBaseY:{value:u},uGrimeHeight:{value:d},uGrimeStrength:{value:f},uWetness:{value:p},uEmissive:{value:new et(g)},uNightEmissive:{value:new et(_!==null?_:g)},uUnlit:{value:m?1:0},uOpacity:{value:h},uAlphaTest:{value:y},uFogEnabled:{value:R?1:0}},vertexShader:v0,fragmentShader:x0,transparent:S,side:M,depthWrite:P,vertexColors:L,polygonOffset:A,polygonOffsetFactor:x,polygonOffsetUnits:U,blending:k})}const M0={uniforms:{tDiffuse:{value:null},uResolution:{value:new ht(640,480)},uColorLevels:{value:31},uDitherStrength:{value:.62},uContrast:{value:1.02},uBrightness:{value:0},uVignette:{value:.14}},vertexShader:`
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
  `};function S0(i,e,t){const n=new vt(2600,2600,44,44);n.rotateX(-Math.PI/2);const s=new Wt({uniforms:{uMap:{value:e},uTime:t.uTime,uNightMix:t.uNightMix,uFogColor:t.uFogColor,uFogDensity:t.uFogDensity,uDirLightDir:t.uDirLightDir,uDayTint:{value:new et(2643565)},uNightTint:{value:new et(397340)}},vertexShader:`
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
    `,side:je,transparent:!0,depthWrite:!0}),o=new b(n,s);o.position.y=0,o.renderOrder=2,o.frustumCulled=!1,i.add(o);const a=new vt(180,180);a.rotateX(-Math.PI/2);const r=new Wt({uniforms:{uNightMix:t.uNightMix},vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uNightMix;
      void main() {
        vec3 col = mix(vec3(0.012, 0.055, 0.095), vec3(0.004, 0.010, 0.022), uNightMix);
        gl_FragColor = vec4(col, 1.0);
      }
    `,side:je}),c=new b(a,r);return c.position.set(0,-10.5,125),c.renderOrder=-2,c.frustumCulled=!1,i.add(c),o}const w0={hullBlackPortholes:["hull_black_portholes.png",!0],hullPortholesGlow:["hull_portholes_glow.png",!1],hullBlackPlain:["hull_black_plain.png",!0],hullRed:["hull_red_antifouling.png",!0],superWhite:["superstructure_white.png",!0],deckWindowsWhite:["deck_windows_white.png",!0],deckWindowsGlow:["deck_windows_glow.png",!1],promenadeEnclosed:["promenade_enclosed.png",!0],promenadeGlow:["promenade_glow.png",!1],adeckCeilingSteel:["adeck_ceiling_steel.png",!0],deckTeak:["deck_teak.png",!0],funnelBuffBlack:["funnel_buff_black.png",!0],lifeboatClinker:["lifeboat_clinker.png",!0],lifeboatCanvas:["lifeboat_canvas.png",!0],davitGearMetal:["davit_gear_metal.png",!0],cabinInteriorRoom:["cabin_interior_room.png",!0],cabinLaceCurtain:["cabin_lace_curtain.png",!0],telegraphDial:["telegraph_dial.png",!0],clockInclinometer:["clock_inclinometer.png",!0],lifeboatOarsWood:["lifeboat_oars_wood.png",!0],intOakCarved:["int_oak_carved.png",!0],intMarbleLinoleum:["int_marble_linoleum.png",!0],intReceptionWhite:["int_reception_white.png",!0],intCafeTrellis:["int_cafe_trellis.png",!0],intScotlandRoad:["int_scotland_road.png",!0],intTurkishTile:["int_turkish_tile.png",!0],intMailHold:["int_mail_hold.png",!0],intBoilerSteel:["int_boiler_steel.png",!0],intFurnaceGlow:["int_furnace_glow.png",!0],intCarpetCrimson:["int_carpet_crimson.png",!0],brassMetal:["brass_metal.png",!0],mastWood:["mast_wood.png",!0],ropeHemp:["rope_hemp.png",!0],chainIron:["chain_iron.png",!0],lifebuoyTitanic:["lifebuoy_titanic.png",!0],steamerTrunk:["steamer_trunk.png",!0],fireHoseBox:["fire_hose_box.png",!0],grandDomeGlass:["grand_dome_glass.png",!0],grandDomeGlow:["grand_dome_glow.png",!1],wheelhouseWood:["wheelhouse_wood.png",!0],wheelhouseGlow:["wheelhouse_glow.png",!1],decalBow:["decal_titanic_bow.png",!0],decalStern:["decal_titanic_stern.png",!0],flagWhiteStar:["flag_white_star.png",!0],flagRedEnsign:["flag_red_ensign.png",!0],fxCoalSmoke:["fx_coal_smoke.png",!0],fxWakeFoam:["fx_wake_foam.png",!0],bowSprayFx:["bow_spray_fx.png",!0],oceanAtlantic:["ocean_atlantic.png",!0],skyNoon:["sky_noon.png",!0],skyMidnight:["sky_midnight.png",!0],icebergIce:["iceberg_ice.png",!0],officerCoat:["officer_coat.png",!0]};async function y0(){const i=new yu,e={};return await Promise.all(Object.entries(w0).map(([t,[n,s]])=>new Promise((o,a)=>{i.load(`./textures/${n}`,r=>{yr(r,1,1,s),e[t]=r,o()},void 0,r=>a(new Error(`Failed loading ${n}: ${r}`)))}))),e}const Er=134.5,Io=14.1,E0={ORLOP_TANKTOP:{y:-4.2}};function Bt(i,e=8){const t=-134.5+Math.max(0,(14.5-e)*.24),n=e<4.5?124.5+Math.max(0,e+4.5)*.55:134.5-Math.max(0,(15-e)*.45);if(i<=t)return .02;if(i>=n)return .14;if(i>=-46&&i<=48){const a=e<0?.9+.1*((e+4.5)/4.5):1;return Io*a}if(i<-46){const a=Math.max(0,Math.min(1,(i-t)/(-46-t))),r=e>6?1+(e-6)*.011*(1-a):.85+.15*((e+4.5)/10.5);return Math.max(.02,Io*Math.pow(a,.78)*r)}const s=Math.max(0,Math.min(1,(n-i)/(n-48))),o=e<4?Math.pow(s,.88)*.86:Math.pow(s,.56);return Math.max(.2,Io*o)}function Kn(i){if(i<-50){const e=Math.min(1,(-50-i)/84.5);return 2.55*e*e}if(i>55){const e=Math.min(1,(i-55)/79.5);return 1.65*e*e}return 0}function rn(i){const e=Kn(i);return i<=-96.5?12.6+e+2.4:i<-95?12.6+e+2.4*((-95-i)/1.5):i>=98?12.6+e+2.1:i>96.5?12.6+e+2.1*((i-96.5)/1.5):12.6+e}function bn(i,e,t,n,s,o,a,r,c,l){const u=s-t,d=o-n,f=Math.hypot(u,d),p=Math.max(4,Math.round(Math.abs(d)/.24)),g=a*.5,_=Math.abs(u)/p;for(let S=0;S<=p;S++){const y=S/p,M=n+d*y,P=t+u*y,R=new b(new se(a,.09,Math.max(.28,_*1.18)),r.teakTrimMat);R.position.set(e,M-.03,P),i.add(R);const C=new b(new se(a+.02,.035,.055),r.brassMat);C.position.set(e,M+.015,P+(u>0?-_*.45:_*.45)),i.add(C)}const m=(S,y,M,P)=>{const R=new D().subVectors(y,S),C=R.length();if(C<.05)return;const L=new b(new ye(M,M,C,5),P);L.position.addVectors(S,y).multiplyScalar(.5),L.quaternion.setFromUnitVectors(new D(0,1,0),R.normalize()),i.add(L)};for(const S of[-g-.05,g+.05]){m(new D(e+S,n-.08,t),new D(e+S,o-.08,s),.075,r.whiteMat),m(new D(e+S,n+.96,t),new D(e+S,o+.96,s),.042,r.teakTrimMat),m(new D(e+S,n+.48,t),new D(e+S,o+.48,s),.026,r.whiteMat);const y=Math.max(2,Math.round(f/1.4));for(let M=0;M<=y;M++){const P=M/y,R=new b(new se(.055,1.02,.055),r.whiteMat);R.position.set(e+S,n+d*P+.48,t+u*P),i.add(R)}}const h=r.aoMat;if(h){const S=new b(new vt(a+.55,Math.abs(u)+.65),h);S.rotation.x=-Math.PI/2,S.position.set(e,Math.min(n,o)+.025,(t+s)*.5),i.add(S)}return{minX:e-g-.15,maxX:e+g+.15,zStart:t,yStart:n,zEnd:s,yEnd:o,fromZone:c,toZone:l}}function ks(i,e,t,n=.045,s=1){const o=[],a=[],r=[],c=i.length,l=4;for(let d=0;d<2;d++){const f=d===0?1:-1,p=o.length/3;for(let _=0;_<c;_++){const m=i[_],h=e(m),S=t(m),y=(m+Er)*n;for(let M=0;M<=l;M++){const P=M/l,R=h+(S-h)*P,C=f*Bt(m,R);o.push(C,R,m),a.push(y,P*s)}}const g=l+1;for(let _=0;_<c-1;_++)for(let m=0;m<l;m++){const h=p+_*g+m,S=p+(_+1)*g+m,y=p+(_+1)*g+(m+1),M=p+_*g+(m+1);f>0?r.push(h,M,S,S,M,y):r.push(h,S,M,S,y,M)}}const u=new Ut;return u.setAttribute("position",new gt(o,3)),u.setAttribute("uv",new gt(a,2)),u.setIndex(r),u.computeVertexNormals(),u}function vn(i,e,t,n,s=0,o=.34,a=.24){const r=[],c=[],l=[];for(let p=0;p<=t;p++){const g=i+(e-i)*p/t,_=n(g),m=Math.max(.1,Bt(g,_)-s);for(let h=0;h<=12;h++){const S=h/12,y=-m+m*2*S;r.push(y,_,g),c.push(y*o,g*a)}}const d=13;for(let p=0;p<t;p++)for(let g=0;g<12;g++){const _=p*d+g,m=(p+1)*d+g,h=(p+1)*d+(g+1),S=p*d+(g+1);l.push(_,m,S,m,h,S)}const f=new Ut;return f.setAttribute("position",new gt(r,3)),f.setAttribute("uv",new gt(c,2)),f.setIndex(l),f.computeVertexNormals(),f}function Zn(i,e,t,n,s,o,a=0){const r=new tt;r.position.set(n,s,o),r.rotation.y=a;const c=Re(e,{map:t.superWhite,grimeBaseY:s,grimeHeight:.9,grimeStrength:.22}),l=Re(e,{map:t.chainIron,color:7501952}),u=Re(e,{map:t.brassMetal}),d=new b(new ye(.68,.78,.35,8),l);d.position.y=.18,r.add(d);const f=new b(new ye(.46,.58,2.1,8),c);f.position.y=1.25,r.add(f);const p=new b(new se(1.15,1.35,1.5),c);p.position.set(0,2.85,-.2),r.add(p);const g=new b(new ye(.28,.28,.9,8),l);g.rotation.z=Math.PI/2,g.position.set(0,2.65,.65),r.add(g);const _=new b(new se(.3,.34,9.4),c);_.position.set(0,5.5,3.6),_.rotation.x=-.58,r.add(_);const m=new b(new ye(.18,.18,.22,8),u);m.rotation.z=Math.PI/2,m.position.set(0,7.9,7.25),r.add(m);const h=new b(new ye(.032,.032,5.2,4),l);h.position.set(0,5.3,7.25),r.add(h);const S=new b(new se(.26,.38,.18),l);S.position.set(0,2.75,7.25),r.add(S),i.add(r)}function ss(i,e,t,n,s,o,a,r){const c=new tt;c.position.set(e,t,n),c.rotation.y=s;const l=new b(new se(2.1,.22,1.35),o);l.position.y=.11,c.add(l);for(const f of[-.82,.82]){const p=new b(new se(.22,.95,1.05),o);p.position.set(f,.62,0),c.add(p);const g=new b(new ye(.22,.26,.42,8),o);g.rotation.z=Math.PI/2,g.position.set(f*1.35,.68,0),c.add(g)}const u=new b(new ye(.32,.32,1.4,10),a);u.rotation.z=Math.PI/2,u.position.y=.68,c.add(u);const d=new b(new ye(.42,.42,.12,10),r);d.rotation.z=Math.PI/2,d.position.set(.55,.68,0),c.add(d),i.add(c)}function Uo(i,e,t,n,s,o){const a=new tt;a.position.set(e,t,n),a.scale.setScalar(s);for(let r=0;r<3;r++){const c=new b(new zt(.34-r*.04,.085,6,12),o);c.rotation.x=Math.PI/2,c.position.y=.08+r*.12,a.add(c)}i.add(a)}function os(i,e,t,n,s,o){const a=new tt;a.position.set(e,t,n),a.rotation.y=s;const r=new b(new se(.65,.12,1.65),o);r.position.y=.06,a.add(r);for(const c of[-.46,.46]){const l=new b(new ye(.18,.21,.65,8),o);l.position.set(0,.42,c),a.add(l);const u=new b(new ye(.24,.2,.12,8),o);u.position.set(0,.74,c),a.add(u)}i.add(a)}function Ga(i,e,t){const n=new tt,s=new b(new Fn(e*.22,e*.55,8),t);s.rotation.x=Math.PI/2,n.add(s);for(let o=0;o<i;o++){const a=o*Math.PI*2/i,r=new tt;r.rotation.z=a;const c=new b(new se(e*.34,e*.88,.14),t);c.position.y=e*.52,c.rotation.y=.48,r.add(c),n.add(r)}return n}function T0(i,e,t){const n=new tt;i.add(n);const s=[],o=[];for(let H=0;H<=48;H++){const ne=H/48,_e=ne<.5?.5*Math.pow(ne*2,.85):1-.5*Math.pow((1-ne)*2,.85);o.push(-Er+_e*Er*2)}const a=Re(t,{map:e.hullRed,grimeBaseY:-4.5,grimeHeight:2,grimeStrength:.25,wetness:.45,side:je});n.add(new b(ks(o,()=>-4.5,H=>1.75+Kn(H)*.22,.055,1),a));for(const H of[-1,1]){const ne=new b(new se(.85,.24,92),a);ne.position.set(H*13.75,-2.4,2),ne.rotation.z=H*-.35,n.add(ne)}const r=Re(t,{map:e.hullBlackPortholes,nightGlowMap:e.hullPortholesGlow,nightGlowColor:16758856,grimeBaseY:1.6,grimeHeight:1.8,grimeStrength:.22,wetness:.35,side:je});n.add(new b(ks(o,H=>1.72+Kn(H)*.22,rn,.062,1),r));const c=Re(t,{color:2237995,grimeStrength:.2,affineScale:0});n.add(new b(vn(-118,118,14,()=>E0.ORLOP_TANKTOP.y-.15,.4,.1,.1),c));const l=Re(t,{map:e.superWhite,grimeBaseY:14.2,grimeHeight:1.2,grimeStrength:.16,side:je}),u=Re(t,{map:e.hullBlackPlain}),d=new b(new se(.18,21.8,.48),u);d.position.set(0,8.3,-133.9),d.rotation.x=-.14,n.add(d);const f=o.filter(H=>H<=-95.5);f.push(-95.5),n.add(new b(ks(f,H=>rn(H)-.1,H=>rn(H)+1.05,.08,.35),l));const p=[96.5,...o.filter(H=>H>=96.8)];n.add(new b(ks(p,H=>rn(H)-.1,H=>rn(H)+1,.08,.35),l));const g=new b(new ye(3.2,1.4,10.5,10),u);g.scale.set(1,1,.55),g.position.set(0,10.8,132.2),n.add(g);const _=Re(t,{map:e.brassMetal,emissive:2497800,nightEmissive:657412}),m=[];for(const H of[-1,1]){const ne=new b(new ye(.65,1.45,12.5,8),a);ne.rotation.x=Math.PI/2,ne.position.set(H*4.4,-2.5,114.5),n.add(ne);const _e=Ga(3,3.55,_);_e.position.set(H*4.4,-2.5,121),n.add(_e),m.push({mesh:_e,speed:H*3.8})}const h=Ga(4,2.55,_);h.position.set(0,-2.6,125.8),n.add(h),m.push({mesh:h,speed:5.2});const S=new tt;S.position.set(0,-1.8,129.6);const y=new b(new se(.48,8.2,4.4),a);S.add(y);for(const H of[-3,-1.5,0,1.5,3]){const ne=new b(new se(.78,.36,4.3),a);ne.position.y=H,S.add(ne);const _e=new b(new ye(.32,.32,.65,6),u);_e.position.set(0,H,-2.25),S.add(_e)}n.add(S);const M=Re(t,{map:e.deckTeak,grimeStrength:0,wetness:.22,affineScale:0,side:je}),P=Re(t,{map:e.mastWood,color:10251586,grimeStrength:.1,affineScale:0}),R=Re(t,{color:1446156,transparent:!0,opacity:.34,depthWrite:!1,unlit:!0,polygonOffset:!0,polygonOffsetFactor:-1,side:je});n.add(new b(vn(-134,-96,20,H=>rn(H)-.08,.15,.34,.24),M)),n.add(new b(vn(-96,-74.5,12,H=>12.6+Kn(H),.15,.34,.24),M)),n.add(new b(vn(72.6,97,12,H=>12.6+Kn(H),.15,.34,.24),M)),n.add(new b(vn(97,134,20,H=>rn(H)-.08,.15,.34,.24),M));const C=new b(new se(9.6,2.7,.5),l);C.position.set(0,14.3,-96),n.add(C);for(const H of[-1,1]){const ne=new b(new se(2.8,2.7,.5),l);ne.position.set(H*8.1,14.3,-96),n.add(ne);const _e=new b(new se(3.2,2.5,.5),l);_e.position.set(H*8.5,14.1,97),n.add(_e)}const L=new b(new se(9.6,2.5,.5),l);L.position.set(0,14.1,97),n.add(L);const A={whiteMat:l,teakTrimMat:P,brassMat:_,aoMat:R};for(const H of[-1,1])s.push(bn(n,H*5.8,-91.4,12.6+Kn(-91.4),-96.2,rn(-96.2)-.06,1.45,A,"FWD_WELL","FORECASTLE")),s.push(bn(n,H*5.8,92.6,12.6+Kn(92.6),97.4,rn(97.4)-.06,1.45,A,"AFT_WELL","POOP"));const x=Re(t,{map:e.decalBow,alphaTest:.45,emissive:3811850,nightEmissive:1051652,side:je,polygonOffset:!0,polygonOffsetFactor:-2});for(const H of[-1,1]){const _e=H*(Bt(-118.5,14.5)+.16),oe=Bt(-112.5,14.5)-Bt(-124.5,14.5),ke=Math.atan2(oe,12)*H,I=new b(new vt(12.6,5.2),x);I.position.set(_e,14.65,-118.5),I.rotation.y=H>0?Math.PI/2-ke:-Math.PI/2-ke,n.add(I)}const U=Re(t,{map:e.decalStern,alphaTest:.45,emissive:3417608,side:je,polygonOffset:!0,polygonOffsetFactor:-2}),k=new b(new vt(6.8,3.8),U);k.position.set(0,13.8,134.15),n.add(k);const z=Re(t,{map:e.chainIron,color:7501952,grimeStrength:.15}),O=Re(t,{map:e.chainIron,repeatX:1,repeatY:11,grimeStrength:.1,side:je}),V=Re(t,{map:e.ropeHemp,repeatX:2,repeatY:2}),Q=Re(t,{map:e.lifeboatCanvas,color:12564130});for(const H of[-1,1]){const _e=H*(Bt(-124.5,12.2)+.25),oe=new b(new zt(.62,.16,6,10),z);oe.rotation.y=Math.PI/2,oe.position.set(_e-H*.15,13.4,-124.5),n.add(oe);const ke=new b(new se(.45,3.4,.55),z);ke.position.set(_e,12,-124.5),n.add(ke);const I=new b(new se(.68,1.45,2.3),z);I.position.set(_e,10.3,-124.5),n.add(I)}const $=H=>rn(H)-.05,j=new b(new se(.55,.55,4.4),z);j.position.set(0,$(-122)+.38,-122),n.add(j);const ve=new b(new se(2.8,.62,1.45),z);ve.position.set(0,$(-124)+.42,-124),n.add(ve);const we=new b(new ye(.2,.26,4.8,8),l);we.position.set(0,$(-125.5)+2.4,-125.5),n.add(we);const be=new b(new se(.24,.28,4.4),l);be.position.set(0,$(-125.5)+4.4,-123.6),be.rotation.x=.25,n.add(be);for(const[H,ne,_e]of[[-1.65,-125.5,-112.5],[1.65,-125.5,-112.5],[0,-121,-113.5]]){const oe=_e-ne,ke=(ne+_e)*.5,I=$(ke)+.14,it=Math.atan2($(_e)-$(ne),oe),We=new b(new se(.46,.2,oe),O);We.position.set(H,I,ke),We.rotation.x=-it,n.add(We);const Xe=new b(new ye(.36,.42,.55,8),z);Xe.position.set(H,$(_e)+.26,_e),n.add(Xe)}for(const[H,ne]of[[-2.2,-115.5],[2.2,-115.5],[0,-119],[-3.4,-111.5],[3.4,-111.5]]){const _e=$(ne),oe=new b(new ye(.82,1.04,1.15,10),z);oe.position.set(H,_e+.58,ne),n.add(oe);const ke=new b(new ye(.92,.78,.24,10),_);ke.position.set(H,_e+1.24,ne),n.add(ke)}for(const H of[-1,1])os(n,H*2.8,$(-127),-127,H*.25,z),os(n,H*6,$(-116),-116,H*.15,z),os(n,H*8.2,$(-103),-103,0,z),Uo(n,H*4.5,$(-120.5),-120.5,1.35,V),Uo(n,H*6.8,$(-106),-106,1.2,V);ss(n,0,$(-101),-101,0,z,V,_);for(const H of[-1,1])os(n,H*7.8,$(105),105,0,z),os(n,H*5.2,$(122),122,H*-.22,z),Uo(n,H*4.2,$(119.5),119.5,1.35,V),ss(n,H*4.8,12.65,86.5,Math.PI/2,z,V,_);ss(n,0,$(124),124,0,z,V,_),ss(n,-4.6,12.7,-87.5,0,z,V,_),ss(n,4.6,12.7,-87.5,0,z,V,_);for(const H of[-1,1]){const ne=new b(new se(6.6,1.28,.28),l);ne.position.set(H*3.1,$(-104.5)+.64,-104.5),ne.rotation.y=H*.34,n.add(ne)}for(const[H,ne,_e,oe]of[[-108,$(-108)+.55,5.2,6.4],[-83.5,13.35,6.2,7.6],[83,13.35,5.8,6.6],[92,13.35,5.6,5.8]]){const ke=new b(new se(_e+.45,1.15,oe+.45),l);ke.position.set(0,ne,H),n.add(ke);const I=new b(new se(_e,.38,oe),Q);I.position.set(0,ne+.72,H),n.add(I)}Zn(n,t,e,-8.2,12.8,-86,.4),Zn(n,t,e,8.2,12.8,-86,-.4),Zn(n,t,e,-8.8,12.8,84,2.6),Zn(n,t,e,8.8,12.8,84,-2.6),Zn(n,t,e,-8.2,12.8,93,2.2),Zn(n,t,e,8.2,12.8,93,-2.2),Zn(n,t,e,-6.2,15.1,108,2.8),Zn(n,t,e,6.2,15.1,108,-2.8);const Ze=new b(new se(16.4,.34,2.4),l);Ze.position.set(0,18.2,113.5),n.add(Ze);const ze=new b(new se(16.4,.95,.14),l);ze.position.set(0,18.85,114.65),n.add(ze);for(const H of[-7.5,-2.5,2.5,7.5]){const ne=new b(new ye(.12,.14,3,6),l);ne.position.set(H,16.7,113.5),n.add(ne)}const E=Re(t,{map:e.mastWood}),F=new b(new ye(.06,.1,7.2,6),E);F.position.set(0,21.2,-133.5),n.add(F);const ie=new b(new ye(.06,.1,8.2,6),E);ie.position.set(0,19.4,133.2),ie.rotation.x=.24,n.add(ie);const Y=Re(t,{map:e.flagRedEnsign,side:je}),ee=new b(new vt(5.2,2.8,4,2),Y);return ee.rotation.y=Math.PI/2,ee.position.set(0,21.8,136.6),n.add(ee),{hullGroup:n,redEnsign:ee,propellers:m,rudderGroup:S,hullStairRamps:s}}function Un(i,e,t,n,s){const o=new D().subVectors(t,e),a=o.length();if(a<.03)return null;const r=new b(new ye(n,n,a,5,1),s);return r.position.addVectors(e,t).multiplyScalar(.5),r.quaternion.setFromUnitVectors(new D(0,1,0),o.normalize()),i.add(r),r}function Rc(i,e,t){const n=i*.5,s=e*.5,o=16,a=4,r=[],c=[],l=[];for(let d=0;d<2;d++){const f=d===0?1:-1,p=r.length/3;for(let _=0;_<=o;_++){const m=_/o,h=m*2-1,S=h*n,y=Math.pow(Math.max(0,1-h*h),.72),M=.24*h*h,P=.2*Math.pow(Math.abs(h),3);for(let R=0;R<=a;R++){const C=R/a,L=Math.sin(C*Math.PI*.52),A=1-Math.cos(C*Math.PI*.5),x=f*Math.max(.025,s*y*L),U=-t*.48+P+(t*.96+M-P)*A;r.push(x,U,S),c.push(m*2.5,1-C)}}const g=a+1;for(let _=0;_<o;_++)for(let m=0;m<a;m++){const h=p+_*g+m,S=p+(_+1)*g+m,y=p+(_+1)*g+(m+1),M=p+_*g+(m+1);f>0?l.push(h,M,S,S,M,y):l.push(h,S,M,S,y,M)}}const u=new Ut;return u.setAttribute("position",new gt(r,3)),u.setAttribute("uv",new gt(c,2)),u.setIndex(l),u.computeVertexNormals(),u}function b0(i,e,t,n){const s=new tt,o=i<8?.96:1.16,a=i*.5,r=e*.5,c=new b(Rc(i,e,o),n.clinkerMat);s.add(c);const l=new b(new se(.14,.2,i*.86),n.keelMat);l.position.y=-o*.52,s.add(l);for(const _ of[-1,1]){const m=new b(new se(.12,o*.96,.16),n.teakMat);m.position.set(0,.08,_*(a-.06)),m.rotation.x=_*.2,s.add(m)}const u=new b(new se(.08,o*.72,.52),n.teakMat);u.position.set(0,-o*.12,a+.16),s.add(u);const d=new b(new se(.06,.06,.68),n.teakMat);d.position.set(0,o*.36,a-.18),s.add(d);const f=10;for(const _ of[-1,1])for(let m=0;m<f;m++){const h=m/f*2-1,S=(m+1)/f*2-1,y=Math.pow(Math.max(0,1-h*h),.72),M=Math.pow(Math.max(0,1-S*S),.72),P=new D(_*Math.max(.04,r*y),o*.48+.24*h*h,h*a),R=new D(_*Math.max(.04,r*M),o*.48+.24*S*S,S*a);if(Un(s,P,R,.055,n.teakMat),m>=2&&m<=7){const C=P.clone().add(new D(_*.04,-.26,0)),L=R.clone().add(new D(_*.04,-.26,0));Un(s,C,L,.022,n.ropeMat)}}const p=new b(new se(e*.56,.07,i*.68),n.oarWoodMat);p.position.y=-o*.3,s.add(p);for(const _ of[-1,1]){const m=new b(new se(e*.48,.28,i*.14),n.oarWoodMat);m.position.set(0,.08,_*(a*.74)),s.add(m)}const g=i<8?5:7;for(let _=0;_<g;_++){const h=(_+1)/(g+1)*2-1,S=e*Math.pow(Math.max(.05,1-h*h),.72)*.92,y=new b(new se(S,.06,.26),n.oarWoodMat);y.position.set(0,o*.16,h*a*.76),s.add(y)}for(const _ of[-.36,-.24,.24,.36]){const m=new b(new ye(.024,.026,i*.54,5),n.oarWoodMat);m.rotation.x=Math.PI/2,m.position.set(_,o*.24,0),s.add(m);const h=new b(new se(.11,.022,.66),n.oarWoodMat);h.position.set(_,o*.24,i*.26),s.add(h)}if(t==="rolled"){const _=new b(new ye(.18,.18,i*.58,8),n.canvasMat);_.rotation.x=Math.PI/2,_.position.set(-r*.42,o*.34,0),s.add(_);for(const m of[-i*.22,0,i*.22]){const h=new b(new zt(.19,.022,5,8),n.ropeMat);h.position.set(-r*.42,o*.34,m),s.add(h)}}else{const _=i*.76,m=new ye(e*.08,e*.47,_,6,1);m.rotateX(Math.PI/2),m.scale(1,.3,1);const h=new b(m,n.canvasMat);h.position.y=o*.58,s.add(h);for(let S=-3;S<=3;S++){const y=S*(_/7.2),M=y/a,P=Math.pow(Math.max(.1,1-M*M),.72),R=r*P*.96,C=new D(0,o*.72,y);Un(s,C,new D(R,o*.42,y+.22),.018,n.ropeMat),Un(s,C,new D(-R,o*.42,y+.22),.018,n.ropeMat)}}return s}function Ha(i,e,t,n){const s=new tt,o=new b(Rc(i,e,.42),n.oarWoodMat);s.add(o);const a=new b(new se(e*.62,.08,i*.72),n.teakMat);a.position.y=.14,s.add(a);for(const c of[-1,1]){const l=new b(new se(.24,.22,i*.78),n.canvasMat);l.position.set(c*(e*.36),.26,0),s.add(l);for(const u of[-i*.28,0,i*.28]){const d=new b(new se(.28,.25,.05),n.ropeMat);d.position.set(c*(e*.36),.26,u),s.add(d)}}const r=new b(new se(.18,.12,i*.85),n.keelMat);return r.position.y=-.22,s.add(r),t&&(s.rotation.z=Math.PI),s}function wn(i,e,t,n,s,o,a,r=!1){const c=new tt,l=18.5,u=t*13.55,d=n*.43,f=u-t*.36,p=l+.56,g=[];for(const P of[-d,d]){const R=e+P,C=new b(new se(1.52,.68,.48),a.davitGearMat);C.position.set(u-t*.42,l+.34,R),c.add(C);const L=new b(new ye(.042,.042,1.38,6),a.brassMat);L.rotation.z=Math.PI/2,L.position.set(u-t*.42,l+.56,R),c.add(L);const A=new tt;A.position.set(u-t*1.15,l+.62,R+(P>0?.24:-.24));const x=new b(new zt(.26,.04,6,10),r?a.brassMat:a.ironMat);A.add(x);const U=new b(new se(.5,.04,.04),a.ironMat);A.add(U);const k=new b(new se(.04,.5,.04),a.ironMat);A.add(k);const z=new b(new ye(.025,.025,.16,5),a.teakMat);z.rotation.x=Math.PI/2,z.position.set(.24,0,.08),A.add(z),c.add(A),g.push(A)}if(!s){for(const R of[-d*.62,d*.62]){const C=new b(new se(2.45,.46,.26),a.teakMat);C.position.set(t*12.05,l+.23,e+R),c.add(C)}const P=new b(new vt(3.1,n*.92),a.aoMat);P.rotation.x=-Math.PI/2,P.position.set(t*12.05,l+.02,e),c.add(P)}const _=new b(new zt(.28,.075,6,10),a.ropeMat);_.rotation.x=Math.PI/2,_.position.set(u-t*1.68,l+.08,e-d-.52),c.add(_);const m=new tt;m.position.set(f,p,e),c.add(m);const h=s?t*1.15:t*-1.1,S=3.05;for(const P of[-d,d]){const R=new D(0,0,P),C=new D(h*.42,1.88,P),L=new D(h,S,P);Un(m,R,C,.11,a.whiteMat),Un(m,C,L,.095,a.whiteMat),Un(m,new D(t*-.22,.05,P),C,.065,a.whiteMat);const A=new b(new se(.24,.3,.2),a.teakMat);A.position.set(h,S-.18,P),m.add(A);const x=s?1.05:.68,U=new b(new se(.22,.26,.18),a.teakMat);U.position.set(h,x+.68,P),m.add(U);for(const k of[-.06,0,.06])Un(m,new D(h+k,S-.22,P),new D(h+k,x+.68,P),.02,a.ropeMat)}Un(m,new D(h,S,-d),new D(h,S,d),.024,a.ropeMat);const y=new tt;y.position.set(h,s?1.05:.68,0);const M=b0(n,s?2.22:2.8,o,a);return y.add(M),m.add(y),i.add(c),r?{station:c,swingGroup:m,boatPivot:y,crankWheels:g,signX:t,crankWorldPos:new D(u-t*1.15,l+.9,e-d),targetProgress:0,progress:0}:null}function A0(i,e,t){const n={whiteMat:Re(t,{map:e.superWhite,grimeBaseY:18.5,grimeHeight:1,grimeStrength:.18,side:je}),davitGearMat:Re(t,{map:e.davitGearMetal,grimeStrength:.14}),clinkerMat:Re(t,{map:e.lifeboatClinker,grimeStrength:.1,side:je}),oarWoodMat:Re(t,{map:e.lifeboatOarsWood,grimeStrength:.08,side:je}),teakMat:Re(t,{map:e.mastWood,color:10250296,grimeStrength:.1}),canvasMat:Re(t,{map:e.lifeboatCanvas,color:15459540,grimeStrength:.1,side:je}),keelMat:Re(t,{color:6431770}),ropeMat:Re(t,{map:e.ropeHemp,repeatX:2,repeatY:2}),brassMat:Re(t,{map:e.brassMetal,emissive:2103302}),ironMat:Re(t,{map:e.chainIron,color:8159882}),aoMat:Re(t,{color:1446156,transparent:!0,opacity:.34,depthWrite:!1,unlit:!0,polygonOffset:!0,polygonOffsetFactor:-1,side:je})};wn(i,-65,1,7.6,!0,"rolled",n,!1),wn(i,-65,-1,7.6,!0,"rolled",n,!1);for(const a of[-1,1]){const r=Ha(7.6,2.24,!1,n);r.position.set(a*11.75,18.78,-64.5),i.add(r);const c=new b(new vt(2.5,7.2),n.aoMat);c.rotation.x=-Math.PI/2,c.position.set(a*11.75,18.52,-64.5),i.add(c)}wn(i,-54,1,9.1,!1,"laced",n,!1),wn(i,-54,-1,9.1,!1,"rolled",n,!1),wn(i,-42,1,9.1,!1,"rolled",n,!1);const s=wn(i,-42,-1,9.1,!1,"rolled",n,!0);wn(i,-30,1,9.1,!1,"laced",n,!1),wn(i,-30,-1,9.1,!1,"laced",n,!1);for(const a of[24,36,48,60])wn(i,a,1,9.1,!1,a===24?"rolled":"laced",n,!1),wn(i,a,-1,9.1,!1,a===24?"rolled":"laced",n,!1);for(const a of[-1,1]){const r=Ha(8.2,2.4,!0,n);r.position.set(a*4.4,22.05,-58.5),i.add(r)}function o(a){if(!s)return;const r=s.targetProgress-s.progress;if(Math.abs(r)>.002){const c=Math.sign(r)*Math.min(Math.abs(r),a*.55);s.progress+=c;const l=s.progress*.72*-s.signX;s.swingGroup.rotation.z=l,s.boatPivot.rotation.z=-l,s.crankWheels.forEach(u=>{u.rotation.z+=c*18})}}return{boat6Davit:s,update:o}}const fn=9*Math.PI/180;function Dt(i,e,t,n=6,s=3){const o=new se(i,e,t),a=o.attributes.uv,r=o.attributes.normal;for(let c=0;c<a.count;c++){const l=Math.abs(r.getX(c)),u=Math.abs(r.getY(c)),d=a.getX(c),f=a.getY(c);l>.5?a.setXY(c,d*(t/n),f*(e/s)):u>.5?a.setXY(c,d*(i/n),f*(t/n)):a.setXY(c,d*(i/n),f*(e/s))}return a.needsUpdate=!0,o}function Ii(i,e,t,n,s,o=.08,a=.14,r=1){const c=[],l=[],u=[];for(let p=0;p<2;p++){const g=p===0?1:-1,_=c.length/3;for(let h=0;h<=t;h++){const S=i+(e-i)*h/t,y=(S-i)*a;for(let M=0;M<=2;M++){const P=M/2,R=n+(s-n)*P,C=g*Math.max(.2,Bt(S,R)-o);c.push(C,R,S),l.push(y,P*r)}}const m=3;for(let h=0;h<t;h++)for(let S=0;S<2;S++){const y=_+h*m+S,M=_+(h+1)*m+S,P=_+(h+1)*m+(S+1),R=_+h*m+(S+1);g>0?u.push(y,R,M,M,R,P):u.push(y,M,R,M,P,R)}}const f=new Ut;return f.setAttribute("position",new gt(c,3)),f.setAttribute("uv",new gt(l,2)),f.setIndex(u),f.computeVertexNormals(),f}function on(i,e,t,n,s){const o=new D().subVectors(t,e),a=o.length();if(a<.04)return null;const r=new b(new ye(n,n,a,4,1),s);return r.position.addVectors(e,t).multiplyScalar(.5),r.quaternion.setFromUnitVectors(new D(0,1,0),o.normalize()),i.add(r),r}function No(i,e,t,n,s,o,a,r,c,l){const d=s-n,f=Math.max(1,Math.round(d/4)),p=d/f,g=1.24,_=1.32,m=1.02,h=o-(m+_),S=1.55,y=.16,M=new b(new vt(.68,d),r.aoMat);M.rotation.x=-Math.PI/2,M.position.set(e+a*.34,t+.02,(n+s)*.5),i.add(M);for(let P=0;P<f;P++){const R=n+P*p,C=R+p*.5,L=Math.abs(C- -35)<p*.55||Math.abs(C-26.5)<p*.55,A=L||l==="BOAT"&&(P===1||P%6===5)||l==="A"&&P%6===3,x=L?1.85:A?1.06:g,U=Math.max(.2,(p-x)*.5);if(!A){const ze=new b(new ye(.032,.032,p,5),r.teakTrimMat);ze.rotation.x=Math.PI/2,ze.position.set(e+a*.14,t+.96,C),i.add(ze)}for(const ze of[R+U*.5,R+p-U*.5]){const E=new b(Dt(y,o,U,4,o),r.wallMat);E.position.set(e-a*(y*.5),t+o*.5,ze),i.add(E)}const k=A?o-2.16:h,z=new b(Dt(y,k,x+.04,4,k),r.wallMat);if(z.position.set(e-a*(y*.5),t+o-k*.5,C),i.add(z),L){const ze=new b(new se(.22,2.24,.14),r.teakTrimMat);ze.position.set(e,t+1.12,C-x*.5),i.add(ze);const E=new b(new se(.22,2.24,.14),r.teakTrimMat);E.position.set(e,t+1.12,C+x*.5),i.add(E);const F=new b(new se(.26,.16,x+.2),r.brassMat);F.position.set(e,t+2.26,C),i.add(F);continue}const O=e-a*(S*.5+y),V=p-.14,Q=o-.14,$=(P*3+(a>0?1:0))%5!==0?r.cabinRoomLitMat:r.cabinRoomWarmMat,j=new b(new vt(V,Q),$);j.position.set(e-a*(S+y),t+Q*.5+.05,C),j.rotation.y=a>0?Math.PI/2:-Math.PI/2,i.add(j);for(const ze of[-V*.5,V*.5]){const E=new b(new vt(S,Q),$);E.position.set(O,t+Q*.5+.05,C+ze),E.rotation.y=ze<0?0:Math.PI,i.add(E)}const ve=new b(new vt(S,V),r.carpetMat);ve.rotation.x=-Math.PI/2,ve.position.set(O,t+.05,C),i.add(ve);const we=new b(new vt(S,V),r.cabinCeilMat);we.rotation.x=Math.PI/2,we.position.set(O,t+Q,C),i.add(we);const be=new b(new Ht(.11,6,4),r.bulbMat);be.position.set(O,t+Q-.12,C),i.add(be);const Ze=new b(new se(.55,.72,1.05),r.teakTrimMat);if(Ze.position.set(e-a*(S-.34),t+.4,C),i.add(Ze),A){const ze=new b(new se(.24,.12,x+.08),r.wallMat);ze.position.set(e-a*.06,t+.06,C),i.add(ze);const E=new tt;E.position.set(e+a*.02,t+.12,C-x*.5),i.add(E);const F=new b(new se(.08,2.02,x-.04),r.teakTrimMat);F.position.set(0,1.01,x*.5),E.add(F);const ie=new b(new zt(.18,.036,6,10),r.brassMat);ie.rotation.y=Math.PI/2,ie.position.set(a*.05,1.54,x*.5),E.add(ie);const Y=new b(new Jn(.15,8),r.cabinRoomLitMat);Y.rotation.y=a>0?Math.PI/2:-Math.PI/2,Y.position.set(a*.045,1.54,x*.5),E.add(Y);const ee=new b(new se(.14,.045,.12),r.brassMat);ee.position.set(a*.06,.94,x-.16),E.add(ee);let H=`${l}-DECK CABIN DOOR`;if(l==="BOAT"&&C<-56&&C>-68){H=a>0?"CAPTAIN SMITH'S CABIN DOOR":"2ND OFFICER LIGHTOLLER'S QUARTERS";const ne=new b(new se(.05,.14,.52),r.brassMat);ne.position.set(e+a*.03,t+2.28,C),i.add(ne)}c.push({label:H,hinge:E,signX:a,worldPos:new D(e+a*.15,t+1.2,C),isOpen:!1,angle:0})}else{const ze=new b(Dt(y,m,x+.04,4,m),r.wallMat);ze.position.set(e-a*(y*.5),t+m*.5,C),i.add(ze);const E=t+m+_*.5,F=new tt;F.position.set(e,E,C),F.rotation.y=a>0?Math.PI/2:-Math.PI/2;const ie=.24,Y=new b(new se(g+.12,.09,ie),r.teakTrimMat);Y.position.set(0,_*.5+.02,-.02),F.add(Y);const ee=new b(new se(g+.16,.09,ie+.06),r.teakTrimMat);ee.position.set(0,-_*.5-.02,.01),F.add(ee);const H=new b(new se(g+.14,.035,.06),r.brassMat);H.position.set(0,-_*.5-.06,.12),F.add(H);for(const ke of[-1,1]){const I=new b(new se(.09,_+.06,ie),r.teakTrimMat);I.position.set(ke*(g*.5+.02),0,-.02),F.add(I)}const ne=new b(new se(.042,_-.04,.04),r.whiteMat);ne.position.z=.04,F.add(ne);for(const ke of[.22,-.22]){const I=new b(new se(g-.04,.038,.04),r.whiteMat);I.position.set(0,ke,.04),F.add(I)}const _e=new b(new vt(g-.06,_-.06),r.curtainMat);_e.position.z=-.1,F.add(_e);const oe=new b(new vt(g-.04,_-.04),r.glassPaneMat);oe.position.z=.02,F.add(oe),i.add(F)}if(P%3===1){const ze=new b(new ye(.044,.044,o,6),r.whiteMat);ze.position.set(e+a*.06,t+o*.5,R+.14),i.add(ze)}if(P%7===2){const ze=new b(new se(.18,.72,.56),r.fireHoseMat);ze.position.set(e+a*.1,t+1.15,R+.36),i.add(ze)}}}function Va(i,e,t,n,s,o,a,r,c=null){const l=new tt;l.position.set(e,t,n),l.rotation.y=s;for(const p of[-.27,.27]){const g=new b(new se(.045,.92,.045),o);g.position.set(-.22,.56,p),g.rotation.z=.42,l.add(g);const _=new b(new se(1.18,.045,.045),o);_.position.set(.22,.34,p),_.rotation.z=-.14,l.add(_);const m=new b(new se(.04,.56,.04),o);m.position.set(.16,.24,p),m.rotation.z=-.46,l.add(m);const h=new b(new se(.56,.035,.055),o);h.position.set(-.04,.56,p),l.add(h)}const u=new b(new se(.035,.72,.5),o);u.position.set(-.22,.58,0),u.rotation.z=.42,l.add(u);const d=new b(new se(.95,.04,.48),a);d.position.set(.24,.37,0),d.rotation.z=-.14,l.add(d);const f=new b(new se(.06,.05,.6),r);if(f.position.set(-.04,.36,0),l.add(f),c){const p=new b(new vt(1.15,.72),c);p.rotation.x=-Math.PI/2,p.position.set(.08,.02,0),l.add(p)}i.add(l)}function R0(i,e,t,n,s,o,a,r=null){const c=new tt;c.position.set(e,t,n),c.rotation.y=s;for(let l=0;l<3;l++){const u=new b(new se(.14,.04,2.05),o);u.position.set(-.16+l*.17,.44,0),c.add(u);const d=new b(new se(.04,.13,2.05),o);d.position.set(-.27-l*.025,.6+l*.16,0),d.rotation.z=.16,c.add(d)}for(const l of[-.88,0,.88]){const u=new b(new se(.52,.44,.07),a);if(u.position.set(0,.22,l),c.add(u),l!==0){const d=new b(new se(.54,.05,.06),a);d.position.set(-.02,.64,l),c.add(d)}}if(r){const l=new b(new vt(.75,2.25),r);l.rotation.x=-Math.PI/2,l.position.set(-.05,.02,0),c.add(l)}i.add(c)}function C0(i,e,t,n,s,o,a,r,c,l){const u=new tt;u.position.set(e,t,n),u.scale.setScalar(s);const d=new b(new ye(.36,.4,.14,8),c);d.position.y=.07,u.add(d);const f=new b(new ye(.24,.29,1.48,8),a);f.position.y=.82,u.add(f);const p=new tt;p.position.set(0,1.62,0),p.rotation.y=o,p.add(new b(new Ht(.29,8,6),a));const g=new b(new ye(.49,.28,.68,10,1,!0),a);g.rotation.x=Math.PI/2,g.position.set(0,.04,-.26),p.add(g);const _=new b(new zt(.48,.045,6,10),a);_.position.set(0,.04,-.58),p.add(_);const m=new b(new Jn(.45,10),r);m.rotation.y=Math.PI,m.position.set(0,.04,-.56),p.add(m),u.add(p),i.add(u),l&&l.push({head:p,baseRot:o,phase:e*.4+n*.2})}function Cc(i){const e=new tt,t=new b(new vt(.84,.84),i);t.position.z=.012,e.add(t);const n=new b(new vt(.84,.84),i);return n.rotation.y=Math.PI,n.position.z=-.012,e.add(n),e}function Gs(i,e,t,n,s,o,a=null,r=null){const c=new D().subVectors(t,e),l=c.length();if(l<.2)return;const u=new D().addVectors(e,t).multiplyScalar(.5),d=Math.atan2(c.x,c.z),f=new tt;f.position.set(u.x,u.y,u.z),f.rotation.y=d;const p=new b(new se(.11,.08,l),o);p.position.y=n,f.add(p);for(const _ of[.28,.54,.78]){const m=new b(new se(.048,.045,l),s);m.position.y=n*_,f.add(m)}const g=Math.max(2,Math.round(l/2.4));for(let _=0;_<=g;_++){const m=-l*.5+l*_/g,h=new b(new se(.06,n,.06),s);h.position.set(0,n*.5,m),f.add(h)}if(a&&l>14){const _=Math.max(1,Math.floor(l/18));for(let m=0;m<_;m++){const h=-l*.36+m/Math.max(1,_-1||1)*(l*.72),S=Cc(a);if(S.rotation.y=Math.PI/2,S.position.set(.08,n*.56,h),f.add(S),r){const y=new D(.08,n*.56,h).applyAxisAngle(new D(0,1,0),d).add(u);r.push(y)}}}i.add(f)}function Fo(i,e,t,n,s,o,a,r){const c=new tt;c.position.set(e,t,n);const l=new b(new ye(.19,.24,.14,8),a);l.position.y=.07,c.add(l);const u=new b(new ye(.085,.14,1.05,8),s);u.position.y=.62,c.add(u);const d=new b(new ye(.24,.24,.16,12),s);d.rotation.z=Math.PI/2,d.position.y=1.24,c.add(d);for(const p of[-.085,.085]){const g=new b(new Jn(.2,12),o);g.rotation.y=p>0?Math.PI/2:-Math.PI/2,g.position.set(p,1.24,0),c.add(g)}const f=new tt;f.position.set(0,1.24,0);for(const p of[-.11,.11]){const g=new b(new se(.028,.34,.036),s);g.position.set(p,.16,0),f.add(g);const _=new b(new ye(.025,.025,.09,6),a);_.rotation.z=Math.PI/2,_.position.set(p*1.22,.32,0),f.add(_)}f.rotation.x=-.65,c.add(f),i.add(c),r.push({leverPivot:f,worldPos:new D(e,t+1.24,n)})}function Wa(i,e,t,n,s,o,a,r,c){const l=new tt;l.position.set(e,t,n);const u=new b(new ye(.18,.26,1.02,8),o);u.position.y=.51,l.add(u);const d=new b(new ye(.24,.2,.22,10),s);d.position.y=1.12,l.add(d);const f=new b(new Ht(.24,10,6,0,Math.PI*2,0,Math.PI*.55),s);f.position.y=1.2,l.add(f);const p=new b(new Jn(.13,8),c);p.position.set(0,1.22,.21),l.add(p);const g=new b(new se(.86,.05,.05),s);g.position.y=1.06,l.add(g);const _=new b(new Ht(.13,8,6),a);_.position.set(-.42,1.1,0),l.add(_);const m=new b(new Ht(.13,8,6),r);m.position.set(.42,1.1,0),l.add(m),i.add(l)}function Xa(i,e,t,n,s){const o=new tt;o.position.set(e,t,n);const a=new b(new ye(.032,.038,1.18,6),s);a.position.y=.59,o.add(a);const r=new b(new Fn(.085,.16,8,1,!0),s);r.rotation.x=Math.PI*.65,r.position.set(0,1.22,.05),o.add(r),i.add(o)}function P0(i,e,t){const n=new tt;i.add(n);const s=[],o=[],a=[],r=[],c=[],l=[],u=[],d=[],f=Re(t,{map:e.superWhite,grimeBaseY:18.5,grimeHeight:1,grimeStrength:.22,affineScale:0,side:je}),p=Re(t,{map:e.superWhite,grimeBaseY:15.4,grimeHeight:1,grimeStrength:.24,affineScale:0,side:je}),g=Re(t,{map:e.deckWindowsWhite,nightGlowMap:e.deckWindowsGlow,nightGlowColor:16759368,grimeBaseY:12.6,grimeHeight:1.1,grimeStrength:.2,affineScale:0,side:je}),_=Re(t,{map:e.promenadeEnclosed,nightGlowMap:e.promenadeGlow,nightGlowColor:16757830,alphaTest:.45,grimeBaseY:15.4,grimeHeight:.7,grimeStrength:.16,affineScale:0,side:je}),m=Re(t,{color:9221324,transparent:!0,opacity:.14,depthWrite:!1,affineScale:0,side:je,grimeStrength:0}),h=Re(t,{map:e.adeckCeilingSteel,grimeStrength:.06,affineScale:0,side:je}),S=Re(t,{map:e.deckTeak,grimeStrength:0,wetness:.22,affineScale:0,side:je}),y=Re(t,{map:e.mastWood,color:10251586,grimeStrength:.1,affineScale:0}),M=Re(t,{color:1446156,transparent:!0,opacity:.34,depthWrite:!1,unlit:!0,polygonOffset:!0,polygonOffsetFactor:-1,side:je}),P=Re(t,{map:e.lifeboatCanvas,color:12630444,grimeStrength:.14,affineScale:.35,side:je}),R=Re(t,{map:e.wheelhouseWood,nightGlowMap:e.wheelhouseGlow,nightGlowColor:16755256,grimeBaseY:19.3,grimeHeight:.8,grimeStrength:.14,side:je}),C=Re(t,{map:e.grandDomeGlass,nightGlowMap:e.grandDomeGlow,nightGlowColor:16764002,grimeStrength:.05,side:je}),L=Re(t,{map:e.funnelBuffBlack,grimeBaseY:20.5,grimeHeight:2.2,grimeStrength:.16,side:je}),A=Re(t,{map:e.mastWood,grimeStrength:.1}),x=Re(t,{map:e.brassMetal,emissive:2103302,nightEmissive:2628616}),U=Re(t,{map:e.brassMetal,color:13929044,emissive:1313284}),k=Re(t,{map:e.chainIron,color:8159882,grimeStrength:.14}),z=Re(t,{color:1448479,grimeStrength:0}),O=Re(t,{color:9314846,grimeStrength:.2,side:je}),V=Re(t,{map:e.ropeHemp,repeatX:2,repeatY:2}),Q=Re(t,{map:e.lifebuoyTitanic,alphaTest:.45,side:An,grimeStrength:.08}),$=Re(t,{map:e.fireHoseBox,grimeStrength:.1}),j=Re(t,{map:e.steamerTrunk,grimeStrength:.14}),ve=Re(t,{map:e.telegraphDial,emissive:1577992,nightEmissive:8021032,side:je}),we=Re(t,{map:e.clockInclinometer,emissive:1577480,nightEmissive:6442018,side:je}),be=Re(t,{map:e.lifeboatCanvas,color:15459540,grimeStrength:.1,side:je}),Ze=Re(t,{map:e.cabinInteriorRoom,emissive:10252850,nightEmissive:16762454,grimeStrength:0,side:je}),ze=Re(t,{map:e.cabinInteriorRoom,emissive:6439964,nightEmissive:13404208,grimeStrength:0,side:je}),E=Re(t,{map:e.cabinLaceCurtain,alphaTest:.45,emissive:3812376,nightEmissive:12752978,side:je,grimeStrength:0}),F=Re(t,{color:7218208,emissive:2362378,nightEmissive:6038036,side:je}),ie=Re(t,{color:15919830,emissive:4339234,nightEmissive:11175494,side:je}),Y=Re(t,{color:8169154,transparent:!0,opacity:.22,depthWrite:!1,side:je,grimeStrength:0}),ee=Re(t,{color:16769174,emissive:4732954,nightEmissive:16765032,unlit:!0}),H=Re(t,{color:16721952,emissive:4458502,nightEmissive:16721944,unlit:!0}),ne=Re(t,{color:2420312,emissive:410644,nightEmissive:2162512,unlit:!0}),_e={wallMat:f,whiteMat:f,teakTrimMat:y,brassMat:x,fireHoseMat:$,cabinRoomLitMat:Ze,cabinRoomWarmMat:ze,curtainMat:E,carpetMat:F,cabinCeilMat:ie,glassPaneMat:Y,bulbMat:ee,aoMat:M},oe={..._e,wallMat:p},ke={whiteMat:f,teakTrimMat:y,brassMat:x,aoMat:M};n.add(new b(Ii(-74.5,72.6,30,12.6,15.45,.08,.11,1),g));const I=Bt(-74.5,14)*2-.16,it=new b(Dt(I,2.85,.4,6.4,2.85),g);it.position.set(0,14.02,-74.4),n.add(it);const We=Bt(72.6,14)*2-.16,Xe=new b(Dt(We,2.85,.4,6.4,2.85),g);Xe.position.set(0,14.02,72.5),n.add(Xe),n.add(new b(vn(-75.4,-40.5,10,()=>15.4,.12,.34,.24),S)),n.add(new b(vn(-29.5,72.8,24,()=>15.4,.12,.34,.24),S)),n.add(new b(vn(-75.4,-40.5,8,()=>18.36,.14,.24,.26),h)),n.add(new b(vn(-29.5,67.4,20,()=>18.36,.14,.24,.26),h));for(const J of[-1,1]){const Te=new b(Dt(7.2,.12,11.2,2.4,.2),S);Te.position.set(J*10.6,15.34,-35),n.add(Te);const De=new b(Dt(7.2,.14,11.2,3,.2),h);De.position.set(J*10.6,18.36,-35),n.add(De)}for(const J of[-70,64]){const Te=new b(Dt(20,2.96,.28,5,2.96),p);Te.position.set(0,16.88,J),n.add(Te)}s.push({deck:"A",minX:-10.15,maxX:10.15,minZ:-70.2,maxZ:-37.2}),s.push({deck:"A",minX:-10.15,maxX:10.15,minZ:-32.8,maxZ:24.3}),s.push({deck:"A",minX:-10.15,maxX:10.15,minZ:28.7,maxZ:64.2});for(const J of[-1,1]){No(n,J*10,15.4,-70,64,2.96,J,oe,l,"A");const Te=new b(new ye(.11,.11,140,8),f);Te.rotation.x=Math.PI/2,Te.position.set(J*11.45,18.18,-4),n.add(Te);const De=new b(new ye(.035,.035,140,6),k);De.rotation.x=Math.PI/2,De.position.set(J*10.65,18.24,-4),n.add(De)}let Ce=0;for(let J=-68;J<=62;J+=4.2){Ce++;const Te=Bt(J,17)-.18;for(const De of[-1,1]){const Je=Math.max(1.2,Te-9.9),qe=new b(new se(Je,.16,.14),f);if(qe.position.set(De*(10+Je*.5),18.26,J),n.add(qe),Ce%2===1&&J>-64&&J<56&&Math.abs(J- -35)>3.5&&Math.abs(J-26.5)>3.5&&(Va(n,De*10.68,15.4,J-.5,De>0?0:Math.PI,y,be,x,M),Va(n,De*10.68,15.4,J+.65,De>0?0:Math.PI,y,be,x,M)),Ce%7===1){const w=new b(new se(.56,.5,.92),j);w.position.set(De*10.55,15.65,J+1.85),w.rotation.y=De*.08,n.add(w)}if(Ce%2===0&&J>-66&&J<60){const w=De*11.95,B=new b(new ye(.12,.14,.08,8),x);B.position.set(w,18.3,J),n.add(B);const q=new b(new Ht(.13,6,5),ee);q.position.set(w,18.18,J),n.add(q),Ce%4===0&&a.push(new D(w,17.95,J))}}}const de=new b(Dt(11.4,2.98,.26,6.4,2.98),_);de.position.set(0,16.9,-75.4),n.add(de);for(const J of[-1,1]){const Te=new b(Dt(4.2,2.98,.26,4.2,2.98),_);Te.position.set(J*10,16.9,-75.4),n.add(Te)}n.add(new b(Ii(-75.5,-10,16,15.4,18.42,.12,.155,1),_)),n.add(new b(Ii(-75.5,-10,14,16.3,18.15,.15,.15,1),m)),n.add(new b(Ii(-10,73,16,15.4,16.38,.12,.14,.35),p)),n.add(new b(Ii(-10,73,16,18.16,18.44,.1,.14,.15),f));for(let J=-9.5;J<=72;J+=3.6){const Te=Bt(J,17)-.2;for(const De of[-1,1]){const Je=new b(new se(.18,2.05,.22),f);Je.position.set(De*Te,17.28,J),n.add(Je);const qe=new b(new se(.28,.14,.3),k);qe.position.set(De*Te,16.38,J),n.add(qe);const w=new b(new se(.22,.08,3.65),y);w.position.set(De*Te,16.42,J),n.add(w)}}Gs(n,new D(-5.6,15.4,72.8),new D(5.6,15.4,72.8),1.05,f,y,Q,d),n.add(new b(vn(-75.5,-40.5,10,()=>18.5,.08,.34,.24),S)),n.add(new b(vn(-29.5,67.5,24,()=>18.5,.08,.34,.24),S));for(const J of[-1,1]){const Te=new b(Dt(7.2,.12,11.2,2.4,.2),S);Te.position.set(J*10.6,18.44,-35),n.add(Te)}n.add(new b(Ii(-75.5,67.5,26,18.3,18.54,.06,.1,.1),f));for(const J of[-1,1])o.push(bn(n,J*9.4,-68.2,18.5,-70.6,19.3,1.35,ke,"BOAT","BRIDGE")),o.push(bn(n,J*6.8,-75.4,15.4,-79.8,12.65,1.4,ke,"A","FWD_WELL")),o.push(bn(n,J*9.2,67.5,18.5,72.5,15.4,1.45,ke,"BOAT","A")),o.push(bn(n,J*6.8,72.8,15.4,77.2,12.65,1.4,ke,"A","AFT_WELL"));const ce=[[-70.5,-24],[-24,22],[22,67.2]];for(const J of[-1,1])for(const[Te,De]of ce){const Je=J*(Bt(Te,18.5)-.18),qe=J*(Bt(De,18.5)-.18);Gs(n,new D(Je,18.5,Te),new D(qe,18.5,De),1.08,f,y,Q,d)}Gs(n,new D(-8.4,18.5,67.3),new D(8.4,18.5,67.3),1.08,f,y,Q,d);const T=19.3,v=new tt;n.add(v);const G=new b(Dt(31.6,.82,5.1,1.6,.82),S);G.position.set(0,18.9,-73.05),v.add(G);const le=new b(new se(31.6,1.24,.24),f);le.position.set(0,T+.62,-75.52),v.add(le);for(const J of[-1,1]){const Te=new b(new se(7.2,.82,.08),be);Te.position.set(J*7.4,T+1.15,-75.38),v.add(Te)}const fe=new b(new se(28,.65,.08),m);fe.position.set(0,T+1.56,-75.52),v.add(fe);for(const J of[-1,1]){const Te=J*14.95,De=new b(new se(2.35,.18,4.7),f);De.position.set(Te,T+2.52,-73.3),v.add(De);const Je=new b(new se(.22,2.48,4.7),f);Je.position.set(J*15.84,T+1.24,-73.3),v.add(Je);const qe=new b(new se(2.15,1.25,.2),f);qe.position.set(Te,T+.62,-70.95),v.add(qe);const w=Cc(Q);w.position.set(Te,T+.72,-70.82),v.add(w),d.push(new D(Te,T+.72,-70.82));for(const Se of[-74.4,-71.8]){const Le=Bt(Se,16.8)-.15;on(v,new D(J*15.2,18.85,Se),new D(J*Le,16.8,Se),.11,f)}const B=new b(new se(.45,.62,.65),k);B.position.set(J*16.04,T+1.55,-74.6),v.add(B);const q=new b(new se(.22,.44,.25),J<0?H:ne);q.position.set(J*16.12,T+1.55,-74.92),v.add(q);const K=new b(new ye(.05,.06,.65,6),x);K.position.set(J*15.5,T+2.88,-75),v.add(K);const X=new b(new ye(.18,.18,.34,8),x);X.rotation.x=Math.PI/2,X.position.set(J*15.5,T+3.24,-75),v.add(X);const he=new b(new Jn(.14,8),ee);he.rotation.y=Math.PI,he.position.set(J*15.5,T+3.24,-75.18),v.add(he),Xa(v,J*13.6,T,-74.9,x),Fo(v,J*14.2,T,-73.8,x,ve,k,u)}const re=new D(14.5,T+1.24,-74.85),Oe=new b(new ye(.045,.075,1.2,6),x);Oe.position.set(re.x,T+.6,re.z),v.add(Oe);for(const J of[-.075,.075]){const Te=new b(new ye(.052,.036,.34,8),x);Te.rotation.x=Math.PI/2,Te.position.set(re.x+J,re.y,re.z-.05),v.add(Te)}const xe=6.8,Ee=3.8,Fe=-72.7,te=2.75,Ae=new b(Dt(xe,1.12,.18,3,1.12),R);Ae.position.set(0,T+.56,Fe-Ee*.5),v.add(Ae);const Be=new b(new se(xe,.28,.2),f);Be.position.set(0,T+te-.14,Fe-Ee*.5),v.add(Be);for(const J of[-3.3,-1.65,0,1.65,3.3]){const Te=new b(new se(.11,1.4,.12),x);Te.position.set(J,T+1.82,Fe-Ee*.5),v.add(Te)}const Ve=new b(new vt(xe-.24,1.36),Y);Ve.position.set(0,T+1.82,Fe-Ee*.5),v.add(Ve);const Pe=new b(Dt(xe,te,.18,3,te),R);Pe.position.set(0,T+te*.5,Fe+Ee*.5),v.add(Pe);const me=new b(new se(1.45,.72,.08),we);me.position.set(0,T+1.78,Fe+Ee*.5-.12),v.add(me);for(const J of[-1,1]){const Te=J*(xe*.5),De=new b(Dt(.18,te,1.7,2,te),R);De.position.set(Te,T+te*.5,Fe-1.05),v.add(De);const Je=new b(new se(.2,.58,2.1),f);Je.position.set(Te,T+te-.29,Fe+.85),v.add(Je)}const Me=new b(new se(xe+.45,.24,Ee+.45),P);Me.position.set(0,T+te+.12,Fe),v.add(Me),Wa(v,0,T+te+.24,Fe-.35,x,y,H,ne,ee);const ae=new b(new Ht(.14,6,4),ee);ae.position.set(0,T+te-.14,Fe),v.add(ae),a.push(new D(0,T+te-.35,Fe));const N=new D(0,T+1.18,Fe-.15),ue=new b(new se(.32,1.12,.44),y);ue.position.set(N.x,T+.56,N.z-.16),v.add(ue);const W=new tt;W.position.copy(N),W.add(new b(new zt(.56,.055,6,12),y));const Z=new b(new ye(.11,.11,.18,8),x);Z.rotation.x=Math.PI/2,W.add(Z);for(let J=0;J<8;J++){const Te=new b(new ye(.024,.024,1.44,4),y);Te.rotation.z=J*Math.PI/4,W.add(Te)}v.add(W),Wa(v,0,T,Fe-1.25,x,y,H,ne,ee),Fo(v,-1.65,T,Fe-.65,x,ve,k,u),Fo(v,1.65,T,Fe-.65,x,ve,k,u),Xa(v,-2.55,T,Fe-1.25,x);const pe=new D(1.15,T+1.55,Fe-1.25),ge=new b(new ye(.016,.016,1.15,4),V);ge.position.set(pe.x,T+2.12,pe.z),v.add(ge);const Ge=new b(new ye(.045,.032,.22,6),x);Ge.position.copy(pe),v.add(Ge),s.push({deck:"BRIDGE",minX:-3.55,maxX:3.55,minZ:Fe-Ee*.5-.25,maxZ:Fe-Ee*.5+.25}),s.push({deck:"BRIDGE",minX:-3.55,maxX:3.55,minZ:Fe+Ee*.5-.25,maxZ:Fe+Ee*.5+.25});function Ye(J,Te,De,Je,qe=3.05,w=!0){const B=Te-Je*.5,q=Te+Je*.5,K=De*.5;if(!(Math.abs(Te- -37.5)<4||Math.abs(Te-27)<4)){const he=w?Math.max(1.2,De-3.9):De,Se=new b(Dt(he,qe,Je-.2,6,qe),f);Se.position.set(J,18.5+qe*.5,Te),n.add(Se)}for(const he of[B,q]){const Se=new b(Dt(De,qe,.22,5,qe),f);Se.position.set(J,18.5+qe*.5,he),n.add(Se)}if(w&&(No(n,J+K,18.5,B+.2,q-.2,qe,1,_e,l,"BOAT"),No(n,J-K,18.5,B+.2,q-.2,qe,-1,_e,l,"BOAT")),Math.abs(Te- -37.5)<2){const he=18.5+qe+.11,Se=Math.max(1,-40.4-(B-.19)),Le=Math.max(1,q+.19- -29.6),Ne=new b(new se(De+.38,.22,Se),P);Ne.position.set(J,he,B-.19+Se*.5),n.add(Ne);const Qe=new b(new se(De+.38,.22,Le),P);Qe.position.set(J,he,-29.6+Le*.5),n.add(Qe);const nt=(De+.38-7.6)*.5;for(const Ke of[-1,1]){const rt=new b(new se(nt,.22,10.8),P);rt.position.set(J+Ke*(3.8+nt*.5),he,-35),n.add(rt)}}else{const he=new b(new se(De+.38,.22,Je+.38),P);he.position.set(J,18.5+qe+.11,Te),n.add(he)}for(const he of[-1,1]){const Se=J+he*K;Gs(n,new D(Se,18.5+qe+.2,B+.4),new D(Se,18.5+qe+.2,q-.4),.92,f,f)}Math.abs(Te- -37.5)<4?(s.push({deck:"BOAT",minX:J-K-.32,maxX:J+K+.32,minZ:B-.32,maxZ:-37.2}),s.push({deck:"BOAT",minX:J-K-.32,maxX:J+K+.32,minZ:-32.8,maxZ:q+.32})):Math.abs(Te-27)<4?(s.push({deck:"BOAT",minX:J-K-.32,maxX:J+K+.32,minZ:B-.32,maxZ:24.3}),s.push({deck:"BOAT",minX:J-K-.32,maxX:J+K+.32,minZ:28.7,maxZ:q+.32})):s.push({deck:"BOAT",minX:J-K-.32,maxX:J+K+.32,minZ:B-.32,maxZ:q+.32})}Ye(0,-60,16.4,20,3.05,!0);const st=new b(new se(3.2,1.15,2.8),f);st.position.set(-1.5,22.1,-56),n.add(st),Ye(0,-37.5,16,25,3.05,!0),Ye(0,-2.5,16.4,45,3.05,!0),Ye(0,27,15.6,14,3.05,!0),Ye(0,49,15.4,30,3.05,!0);function Ue(J,Te,De){const Je=new b(new ye(Te,Te+.32,.95,14),f);Je.scale.set(.88,1,1.28),Je.position.set(0,22.05,J),n.add(Je);const qe=new b(new zt(Te,.12,6,16),x);qe.rotation.x=Math.PI/2,qe.scale.set(.88,1.28,1),qe.position.set(0,22.52,J),n.add(qe);const w=new b(new Ht(Te-.04,14,8,0,Math.PI*2,0,Math.PI*.5),C);w.scale.set(.88,De,1.28),w.position.set(0,22.52,J),n.add(w);for(let B=0;B<6;B++){const q=new b(new zt(Te,.06,4,14,Math.PI),k);q.rotation.y=B*Math.PI/6,q.scale.set(.88,De,1),q.position.set(0,22.52,J),n.add(q)}a.push(new D(0,24.4,J))}Ue(-35,4.25,.6),Ue(26.5,3.25,.54);const He=new b(Dt(11.4,1.35,16.5,5.8,1.35),g);He.position.set(0,22.3,-4.5),n.add(He);const lt=new b(new se(11.8,.18,16.9),P);lt.position.set(0,23.02,-4.5),n.add(lt);const Ct=new b(Dt(10.8,1.25,12,5.6,1.25),g);Ct.position.set(0,22.25,53),n.add(Ct);const At=new b(new se(11.2,.18,12.4),P);At.position.set(0,22.92,53),n.add(At);let Mt=0;for(let J=-66;J<=60;J+=4.5){Mt++;let Te=8.2;J>-50&&J<-25?Te=8:J>20&&J<34?Te=7.8:J>=34&&(Te=7.7);for(const De of[-1,1]){const Je=De*Te;if(Mt%3===1&&J>-58&&J<56&&Math.abs(J- -35)>3.5&&Math.abs(J-26.5)>3.5&&R0(n,Je+De*.52,18.5,J,De>0?0:Math.PI,y,k,M),Mt%2===0){const qe=Je+De*.22,w=new b(new ye(.08,.06,.18,6),x);w.position.set(qe,21.18,J+1.5),n.add(w);const B=new b(new Ht(.14,6,5),ee);B.position.set(qe,21.02,J+1.5),n.add(B),a.push(new D(qe+De*.45,20.9,J+1.5))}}}for(const J of[-51,-21,21])for(const Te of[-1,1]){const De=Te*8.35;for(let Je=0;Je<9;Je++){const qe=new b(new se(.06,.04,.48),k);qe.position.set(De,18.75+Je*.34,J),n.add(qe)}for(const Je of[-.25,.25]){const qe=new b(new se(.06,3.4,.06),f);qe.position.set(De,20.2,J+Je),n.add(qe)}}for(const J of[-48,-28,30,50])for(const Te of[-1,1]){const De=new b(new se(1.15,.85,1.45),f);De.position.set(Te*6.4,22.05,J),n.add(De);const Je=new b(new ye(.24,.24,1.25,8),V);Je.rotation.z=Math.PI/2,Je.position.set(Te*6.4,22.35,J),n.add(Je)}const Et=[-48,-19,10,39];let Nt=new D(0,36.8,-50.2);Et.forEach((J,Te)=>{const De=new tt;De.position.set(0,21.5,J);const Je=new b(Dt(7.2,2.2,10.4,4.5,2.2),f);Je.position.y=.85,De.add(Je);const qe=new tt;qe.position.set(0,1.35,0),qe.rotation.x=fn,De.add(qe);const w=21.2,B=new ye(3.06,3.14,w,18,6,!0);B.scale(1,1,1.26);const q=new b(B,L);q.position.y=w*.5,qe.add(q);for(const at of[.14,.28,.44,.6,.74,.88]){const ot=new b(new zt(3.12,.065,5,18),at>=.74?k:x);ot.rotation.x=Math.PI/2,ot.scale.set(1,1.26,1),ot.position.y=w*at,qe.add(ot)}const K=new ye(2.94,2.94,.35,14);K.scale(1,1,1.24);const X=new b(K,k);X.position.y=w-.55,qe.add(X);const he=new zt(3.08,.16,6,18);he.rotateX(Math.PI/2),he.scale(1,1,1.26);const Se=new b(he,k);Se.position.y=w-.08,qe.add(Se);for(const at of[-1,1]){const ot=at*4.02,dt=new b(new ye(.14,.16,w-.5,6),f);dt.position.set(0,w*.49,ot),qe.add(dt);for(const $e of[-.46,.46]){const St=new b(new ye(.085,.095,w*.44,6),U);St.position.set($e,w*.22,ot+at*.06),qe.add(St);const ft=new b(new se(.48,.14,.14),U);ft.position.set($e*.5,w*.44,ot+at*.04),qe.add(ft)}for(const $e of[3.5,8.5,13.5,17.5]){const St=new b(new se(1.15,.12,.24),k);St.position.set(0,$e,ot-at*.08),qe.add(St)}}const Le=2.65,Ne=2.25;for(const at of[-.22,.22]){const ot=new b(new ye(.032,.032,w-.8,4),k);ot.position.set(Le+at*.6,w*.49,Ne-at*.8),qe.add(ot)}for(let at=.8;at<w-.8;at+=.55){const ot=new b(new se(.42,.04,.06),k);ot.rotation.y=-.7,ot.position.set(Le,at,Ne),qe.add(ot)}if(Te<2){for(const at of[-.28,0,.28]){const ot=new b(new ye(.11,.11,1.35+(at===0?.25:0),8),x);ot.position.set(at,w*.68,-4.34),qe.add(ot)}Te===0&&Nt.set(0,21.5+1.35+Math.cos(fn)*(w*.72),J+Math.sin(fn)*(w*.72)-4.4)}n.add(De);const Qe=21.5+1.35+Math.cos(fn)*w,nt=J+Math.sin(fn)*w;r.push({index:Te,isDummy:Te===3,position:new D(0,Qe,nt)});const Ke=21.5+1.35+Math.cos(fn)*(w*.78),rt=J+Math.sin(fn)*(w*.78),mt=[[-8.3,21.6,J-8.5],[8.3,21.6,J-8.5],[-13.4,19.6,J-1.5],[13.4,19.6,J-1.5],[-13.4,19.6,J+6.5],[13.4,19.6,J+6.5],[-8.3,21.6,J+12.5],[8.3,21.6,J+12.5]];for(const[at,ot,dt]of mt){const $e=at<0?-1:1,St=new D($e*3.04,Ke,rt+(dt-J)*.14),ft=new D(at,ot,dt);on(n,St,ft,.022,z);const en=new D().lerpVectors(ft,St,.045),Sn=new b(new ye(.06,.06,.55,6),x);Sn.position.copy(en),Sn.quaternion.setFromUnitVectors(new D(0,1,0),new D().subVectors(St,ft).normalize()),n.add(Sn)}});const Qt=A0(n,e,t),$t=[[-7.6,21.7,-67,1,0],[7.6,21.7,-67,1,0],[-6.2,21.7,-42,1.18,.4],[6.2,21.7,-42,1.18,-.4],[-6.6,21.7,-26,1.12,0],[6.6,21.7,-26,1.12,0],[-6.8,21.7,-12,1.24,.3],[6.8,21.7,-12,1.24,-.3],[-6.8,21.7,3,1.18,0],[6.8,21.7,3,1.18,0],[-6.5,21.7,18,1.12,-.2],[6.5,21.7,18,1.12,.2],[-6.4,21.7,33,1.18,0],[6.4,21.7,33,1.18,0],[-6.4,21.7,46,1.12,.3],[6.4,21.7,46,1.12,-.3],[-5.8,21.7,61,1,Math.PI],[5.8,21.7,61,1,Math.PI],[-9.5,18.5,-16,.92,.15],[9.5,18.5,-16,.92,-.15],[-9.5,18.5,12,.92,.1],[9.5,18.5,12,.92,-.1],[-3.2,16.5,-104,.95,0],[3.2,16.5,-104,.95,0],[-4.5,15.1,102,.95,Math.PI],[4.5,15.1,102,.95,Math.PI]];for(const[J,Te,De,Je,qe]of $t)C0(n,J,Te,De,Je,qe,f,O,k,c);function pn(J,Te){const De=new tt;De.position.set(0,12.6,J),De.rotation.x=fn;const Je=44.8,qe=new b(new ye(.18,.58,Je,10),A);qe.position.y=Je*.5,De.add(qe);const w=new b(new ye(.76,.94,4.2,10),f);w.position.y=2.1,De.add(w);const B=new b(new ye(.09,.09,9.6,6),A);if(B.rotation.z=Math.PI/2,B.position.y=Je-3.6,De.add(B),Te){const Se=new b(new ye(.12,.16,13.5,6),f);Se.position.set(0,8.8,-1.6),Se.rotation.x=-.28,De.add(Se);for(let rt=4.2;rt<=18.2;rt+=.55){const mt=new b(new se(.42,.045,.08),k);mt.position.set(0,rt,.55-rt/Je*.25),De.add(mt)}const Le=new b(new ye(.95,.8,1.52,10),f);Le.position.set(0,18.4,-.95),De.add(Le);const Ne=new b(new zt(.95,.085,6,10),y);Ne.rotation.x=Math.PI/2,Ne.position.set(0,19.18,-.95),De.add(Ne);const Qe=new b(new se(.08,.52,.28),x);Qe.position.set(0,19.45,-1.85),De.add(Qe);const nt=new b(new Fn(.18,.28,8),x);nt.position.set(0,19.48,-2.02),De.add(nt);const Ke=new b(new Ht(.28,6,6),Re(t,{color:16774360,emissive:4471332,nightEmissive:16773826,unlit:!0}));Ke.position.set(0,26.2,-.58),De.add(Ke)}n.add(De);const q=12.6+Math.cos(fn)*Je,K=J+Math.sin(fn)*Je,X=12.6+Math.cos(fn)*(Je-3.6),he=J+Math.sin(fn)*(Je-3.6);return{tip:new D(0,q,K),yardY:X,yardZ:he}}const Tt=pn(-89.5,!0),wt=pn(88.5,!1);on(n,new D(0,Tt.yardY-4,Tt.yardZ-.6),new D(0,17.6,-133.2),.055,z),on(n,new D(0,Tt.yardY-12,Tt.yardZ-1.8),new D(0,16.6,-118),.05,z);for(const J of[-1,1])on(n,new D(J*.4,Tt.yardY-6,Tt.yardZ),new D(J*11.5,13,-86),.045,z),on(n,new D(J*.4,Tt.yardY-6,Tt.yardZ),new D(J*12.6,19.3,-74),.045,z),on(n,new D(J*.4,wt.yardY-6,wt.yardZ),new D(J*11.4,13,91.5),.045,z),on(n,new D(J*.4,wt.yardY-6,wt.yardZ),new D(J*12.2,18.6,72),.045,z);on(n,new D(0,wt.yardY-6,wt.yardZ),new D(0,16,131.5),.055,z);for(const J of[-3.6,-1.2,1.2,3.6]){const Te=new D(J,Tt.yardY,Tt.yardZ),De=new D(J,(Tt.yardY+wt.yardY)*.5-3.4,(Tt.yardZ+wt.yardZ)*.5),Je=new D(J,wt.yardY,wt.yardZ);on(n,Te,De,.036,z),on(n,De,Je,.036,z)}on(n,new D(-1.2,Tt.yardY-1.2,-32),new D(-1.5,22.65,-56),.04,z),on(n,new D(1.2,Tt.yardY-1.2,-32),new D(-1.1,22.65,-56),.04,z);const gs=Re(t,{map:e.flagWhiteStar,alphaTest:.45,side:je}),_i=new b(new vt(6.4,3.2,4,2),gs);return _i.rotation.y=Math.PI/2,_i.position.set(0,wt.tip.y-1.6,wt.tip.z+3.2),n.add(_i),{superGroup:n,funnelMouths:r,whiteStarFlag:_i,deckLampPositions:a,deckHouseColliders:s,stairRamps:o,rotatingVents:c,interactiveProps:{helmWheelMesh:W,helmPos:N,telegraphLevers:u,whistleCordPos:pe,whistleWorldPos:Nt,binoPos:re,boat6Davit:Qt.boat6Davit,updateLifeboats:Qt.update,interactiveDoors:l,lifebuoyPositions:d}}}function Pc(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},a={},r=i[0].morphTargetsRelative,c=new Ut;let l=0;for(let u=0;u<i.length;++u){const d=i[u];let f=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(r!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p])}if(e){let p;if(t)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,u),l+=p}}if(t){let u=0;const d=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+u);u+=i[f].attributes.position.count}c.setIndex(d)}for(const u in o){const d=Ya(o[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(const u in a){const d=a[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){const p=[];for(let _=0;_<a[u].length;++_)p.push(a[u][_][f]);const g=Ya(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function Ya(i){let e,t,n,s=-1,o=0;for(let l=0;l<i.length;++l){const u=i[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=u.count*t}const a=new e(o),r=new cn(a,t,n);let c=0;for(let l=0;l<i.length;++l){const u=i[l];if(u.isInterleavedBufferAttribute){const d=c/t;for(let f=0,p=u.count;f<p;f++)for(let g=0;g<t;g++){const _=u.getComponent(f,g);r.setComponent(f+d,g,_)}}else a.set(u.array,c);c+=u.count*t}return s!==void 0&&(r.gpuType=s),r}function Dc(i,e=[]){i.updateMatrixWorld(!0);const t=new Set;for(const r of e)r&&r.traverse(c=>t.add(c));const n=new Map;let s=0;i.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||t.has(r)||!r.geometry||!r.material||Array.isArray(r.material)||!r.geometry.attributes.position)return;s++;const c=r.material;n.has(c)||n.set(c,{geoms:[],meshes:[]});const l=n.get(c),u=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone();if(u.applyMatrix4(r.matrixWorld),u.attributes.normal||u.computeVertexNormals(),!u.attributes.uv){const d=u.attributes.position.count;u.setAttribute("uv",new cn(new Float32Array(d*2),2))}for(const d of Object.keys(u.attributes))d!=="position"&&d!=="normal"&&d!=="uv"&&u.deleteAttribute(d);u.morphAttributes={},u.clearGroups(),l.geoms.push(u),l.meshes.push(r)});const o=new tt;o.name="BatchedStaticTitanic";let a=0;for(const[r,{geoms:c,meshes:l}]of n.entries()){if(c.length<2){c.forEach(f=>f.dispose());continue}const u=Pc(c,!1);if(c.forEach(f=>f.dispose()),!u)continue;u.computeBoundingSphere();const d=new b(u,r);d.frustumCulled=!1,o.add(d),a++;for(const f of l)f.parent&&f.parent.remove(f),f.geometry&&f.geometry.dispose()}return i.add(o),{originalMeshCount:s,mergedDrawCalls:a}}function D0(i,e,t){const n=new tt;n.name="Titanic9DeckInteriors",i.add(n);const s={BOAT:new tt,A:new tt,B:new tt,C:new tt,D:new tt,E:new tt,F:new tt,G:new tt,ORLOP:new tt};Object.entries(s).forEach(([E,F])=>{F.name=`InteriorDeck_${E}`,n.add(F)});const o=[],a=[],r=E=>Re(t,{affineScale:0,side:je,...E}),c=r({map:e.intOakCarved,emissive:3416592,nightEmissive:6044700}),l=r({map:e.intMarbleLinoleum,emissive:2499614,nightEmissive:4603956}),u=r({map:e.intReceptionWhite,emissive:3551786,nightEmissive:6445128}),d=r({map:e.intCafeTrellis,emissive:3289126,nightEmissive:5919294}),f=r({map:e.intScotlandRoad,emissive:2763302,nightEmissive:5130816}),p=r({map:e.intTurkishTile,emissive:1453102,nightEmissive:2905690}),g=r({map:e.intMailHold,emissive:2760210,nightEmissive:4863006}),_=r({map:e.intBoilerSteel,emissive:1446416,nightEmissive:2497042}),m=r({map:e.intFurnaceGlow,emissive:13126162,nightEmissive:16738844,unlit:!0}),h=r({map:e.intCarpetCrimson,emissive:2494478,nightEmissive:4725268}),S=r({map:e.deckTeak,emissive:2365452,nightEmissive:4336662}),y=r({map:e.mastWood,color:9329714,emissive:2233352,nightEmissive:3941392}),M=r({map:e.brassMetal,emissive:3680782,nightEmissive:6046740}),P=r({color:15130576,emissive:3814958,nightEmissive:6577228}),R=r({color:14472646,emissive:3814958,nightEmissive:6445640}),C=r({color:3712184,emissive:1727596,nightEmissive:2259084,transparent:!0,opacity:.72,depthWrite:!1}),L=r({color:4617788,emissive:1188366,nightEmissive:1980440}),A=r({map:e.lifeboatCanvas,color:13945522,emissive:2367512,nightEmissive:4077096}),x=r({color:16770208,emissive:16769170,nightEmissive:16765546,unlit:!0}),U=r({color:2235932,emissive:789e3}),k=r({map:e.chainIron,color:6975092,emissive:1447448}),z=r({color:1446156,transparent:!0,opacity:.32,depthWrite:!1,unlit:!0,polygonOffset:!0,polygonOffsetFactor:-1});function O(E,F,ie,Y,ee,H,ne,_e,oe=4,ke=2.8){const I=new se(F,ie,Y),it=I.attributes.uv,We=I.attributes.normal;for(let Ce=0;Ce<it.count;Ce++){const de=Math.abs(We.getX(Ce)),ce=Math.abs(We.getY(Ce)),T=it.getX(Ce),v=it.getY(Ce);de>.5?it.setXY(Ce,T*(Y/oe),v*(ie/ke)):ce>.5?it.setXY(Ce,T*(F/oe),v*(Y/oe)):it.setXY(Ce,T*(F/oe),v*(ie/ke))}it.needsUpdate=!0;const Xe=new b(I,_e);return Xe.position.set(ee,H,ne),E.add(Xe),Xe}function V(E,F,ie,Y,ee,H,ne,_e,oe,ke,I={}){const it=ee-Y,We=(Y+ee)*.5,Xe=H*.5;if(I.skipFloor||O(E,H,.14,it,F,ie-.07,We,_e,3.2,3.2),I.skipCeiling||O(E,H,.14,it,F,ie+ne-.05,We,ke,4,4),I.openPort||O(E,.18,ne,it,F-Xe,ie+ne*.5,We,oe,3.6,ne),I.openStbd||O(E,.18,ne,it,F+Xe,ie+ne*.5,We,oe,3.6,ne),!I.noCeilingLamps){const Ce=Math.max(7,I.lampSpacing||9);for(let de=Y+Ce*.5;de<ee-1.5;de+=Ce){const ce=new b(new Ht(.18,6,5),x);ce.position.set(F,ie+ne-.28,de),E.add(ce),a.push(new D(F,ie+ne-.45,de))}}}function Q(E,F,ie,Y){const ee=new b(new ye(.28,.21,.46,8),M);ee.position.set(F,ie+.23,Y),E.add(ee);const H=new b(new ye(.055,.085,.72,6),y);H.position.set(F,ie+.76,Y),E.add(H);for(let ne=0;ne<6;ne++){const _e=ne*Math.PI*2/6+.25,oe=new b(new vt(.32,.92),L);oe.position.set(F+Math.cos(_e)*.34,ie+1.24,Y+Math.sin(_e)*.34),oe.rotation.order="YXZ",oe.rotation.y=-_e+Math.PI/2,oe.rotation.x=.88,E.add(oe)}}function $(E,F,ie,Y,ee=1.6,H=1.2,ne=!1){const _e=ne?A:P,oe=new b(new ye(.14,.24,.74,6),y);oe.position.set(F,ie+.37,Y),E.add(oe);const ke=new b(new se(ee,.1,H),_e);ke.position.set(F,ie+.78,Y),E.add(ke);for(const[I,it]of[[-ee*.52,-.25],[-ee*.52,.25],[ee*.52,-.25],[ee*.52,.25]]){const We=new b(new se(.42,.46,.42),ne?A:h);We.position.set(F+I,ie+.23,Y+it),E.add(We);const Xe=new b(new se(.08,.52,.42),y);Xe.position.set(F+I+Math.sign(I)*.18,ie+.68,Y+it),E.add(Xe)}}const j={whiteMat:c,teakTrimMat:y,brassMat:M,aoMat:z};[{key:"BOAT",y:18.5,nextKey:"A",nextY:15.4},{key:"A",y:15.4,nextKey:"B",nextY:12.6},{key:"B",y:12.6,nextKey:"C",nextY:9.8},{key:"C",y:9.8,nextKey:"D",nextY:7},{key:"D",y:7,nextKey:"E",nextY:4.2},{key:"E",y:4.2,nextKey:null,nextY:null}].forEach(E=>{const F=s[E.key],ie=E.key==="BOAT"?3.1:2.8;V(F,0,E.y,-41,-29,14.8,ie,l,c,R,{skipFloor:E.key!=="E",skipCeiling:E.key!=="E",openPort:E.key==="BOAT"||E.key==="A",openStbd:E.key==="BOAT"||E.key==="A",noCeilingLamps:!0}),a.push(new D(0,E.y+ie-.35,-35)),O(F,3.6,.16,12,-5.6,E.y-.08,-35,l,2.5,2.5),O(F,3.6,.16,12,5.6,E.y-.08,-35,l,2.5,2.5),O(F,7.6,.16,3.2,0,E.y-.08,-39.4,l,2.5,2.5),O(F,7.6,.16,3.2,0,E.y-.08,-30.6,l,2.5,2.5);for(const Y of[-3.75,3.75])O(F,.14,.96,6.2,Y,E.y+.48,-35,c,2,1),O(F,.22,.08,6.2,Y,E.y+.98,-35,M,2,.2);if(E.key==="BOAT"||E.key==="A"){O(F,3.2,2.4,.32,0,E.y+1.45,-40.8,c,2,2);const Y=new b(new ye(.46,.46,.12,12),M);Y.rotation.x=Math.PI/2,Y.position.set(0,E.y+1.65,-40.58),F.add(Y);const ee=new b(new Jn(.36,12),P);ee.position.set(0,E.y+1.65,-40.51),F.add(ee);const H=new b(new ye(.22,.3,1.15,8),M);H.position.set(0,E.y+.58,-31.8),F.add(H);const ne=new b(new Ht(.22,8,6),x);ne.position.set(0,E.y+1.32,-31.8),F.add(ne)}if(E.key==="BOAT"){const Y=new b(new zt(3.85,.14,6,16),M);Y.rotation.x=Math.PI/2,Y.scale.set(1,1.32,1),Y.position.set(0,21.62,-35),F.add(Y);const ee=new b(new ye(.04,.04,2.2,5),M);ee.position.set(0,23.1,-35),F.add(ee);const H=new b(new Ht(.46,8,6),x);H.position.set(0,21.95,-35),F.add(H);const ne=new b(new zt(.56,.06,5,10),M);ne.rotation.x=Math.PI/2,ne.position.set(0,22.05,-35),F.add(ne)}for(const Y of[-2.8,0,2.8])O(F,2.1,ie-.2,.16,Y,E.y+ie*.5,-40.95,M,1.4,2.4),O(F,1.6,ie-.5,.2,Y,E.y+ie*.46,-40.92,c,1.4,2.2);if(E.nextKey){o.push(bn(F,0,-37.6,E.y,-32.2,E.nextY,3.2,j,E.key,E.nextKey));const Y=E.nextY-E.y,ee=5.4,H=Math.max(4,Math.round(Math.abs(Y)/.24)),ne=Math.max(.28,ee/H*1.12);for(let _e=0;_e<=H;_e++){const oe=_e/H,ke=new b(new se(1.95,.024,ne),h);ke.position.set(0,E.y+Y*oe+.028,-37.6+ee*oe),F.add(ke)}}});{const E=s.BOAT;V(E,0,18.5,-70,-66.5,11.8,3,S,c,R),O(E,2.4,.85,1.4,0,18.92,-68.2,y,2,1),O(E,1.9,.04,1.1,0,19.37,-68.2,P,2,1),V(E,0,18.5,-66.5,-51.5,12.2,3,h,u,R),O(E,2.2,.82,.9,-3.6,18.91,-54,y,2,1),O(E,.55,.45,.42,-3.8,19.52,-54,M,1,1),O(E,.35,.08,.25,-3.1,19.36,-54,M,1,1),O(E,3.2,.14,9.2,5.8,18.43,-34.2,l,2.5,2.5);for(const F of[-37,-34.2,-31.5])O(E,.52,.95,1.25,6.2,18.98,F,y,1,1),O(E,.45,.22,.65,6.2,19.55,F,h,1,1);V(E,0,18.5,22,31,12,3,l,c,R,{openPort:!0,openStbd:!0}),V(E,0,18.5,56,63,11.4,3,l,u,R)}{const E=s.A;V(E,0,15.4,-29,8,14.8,2.95,h,c,R);for(const F of[-26,-21.5,-17.5])O(E,1.1,.78,.72,-5.2,15.79,F,y,1,1),Q(E,5.4,15.4,F);O(E,2.8,2.2,.75,0,16.5,-15.6,u,2,2),O(E,1.2,.9,.32,0,15.85,-15.2,m,1,1);for(const F of[-10,-4,2])$(E,-4.2,15.4,F,1.3,1.1,!1),$(E,4.2,15.4,F,1.3,1.1,!1);V(E,0,15.4,22,31,12.6,2.95,l,c,R,{openPort:!0,openStbd:!0}),V(E,0,15.4,36,54,14,2.95,l,c,R);for(const F of[40,46,51])$(E,-4,15.4,F,1.4,1.2,!1),$(E,4,15.4,F,1.4,1.2,!1);V(E,0,15.4,54,64,13.6,2.95,l,d,R);for(const F of[56.5,61])$(E,-3.6,15.4,F,1.2,1.2,!0),$(E,3.6,15.4,F,1.2,1.2,!0),Q(E,0,15.4,F)}{const E=s.B;V(E,0,12.6,-29,-10,22,2.8,h,u,R);for(const F of[-1,1])O(E,2.4,.72,2.2,F*6.4,12.96,-24,P,2,1),O(E,1.9,.68,.95,F*6.4,12.94,-14.5,u,2,1),$(E,F*4.2,12.6,-19,1.4,1.1,!1),Q(E,F*9.5,12.6,-20);V(E,0,12.6,-10,32,10,2.8,h,c,R),V(E,0,12.6,32,50,18,2.8,h,c,R);for(const F of[35.5,41,46.5])$(E,-5.5,12.6,F,1.5,1.3,!1),$(E,0,12.6,F,1.5,1.3,!1),$(E,5.5,12.6,F,1.5,1.3,!1);V(E,7,12.6,50,66,10.6,2.8,l,d,R);for(const F of[53,57.5,62])$(E,4.6,12.6,F,1.15,1.15,!0),$(E,9.2,12.6,F,1.15,1.15,!0),Q(E,6.8,12.6,F+1.4)}{const E=s.C;V(E,0,9.8,-94,-70,10.6,2.75,S,f,R);for(const F of[-90,-82,-75])O(E,3.2,.76,1,-3.2,10.18,F,y,2,1),O(E,3.2,.76,1,3.2,10.18,F,y,2,1);V(E,0,9.8,-29,34,16,2.75,l,u,R),O(E,5.4,1.15,.85,-3.6,10.38,-24.5,y,3,1),O(E,5.4,1.1,.14,-3.6,11.45,-24.1,M,3,1),O(E,1.2,1.5,1,-5.8,10.55,-26.5,k,1,1),O(E,.8,.95,.8,5.2,10.28,-17,h,1,1),O(E,.12,1.4,2.2,7.7,11.1,-17,M,1,1),V(E,0,9.8,34,52,16,2.75,h,c,R);for(const F of[38,44,49])$(E,-4,9.8,F,1.6,1.1,!1),$(E,4,9.8,F,1.6,1.1,!1);V(E,0,9.8,74,98,14,2.75,S,f,R)}{const E=s.D;V(E,0,7,-82,-60,13.4,2.75,S,f,R),V(E,-9.4,7,-41,-29,4.2,2.85,l,u,R,{openStbd:!0,lampSpacing:8}),V(E,9.4,7,-41,-29,4.2,2.85,l,u,R,{openPort:!0,lampSpacing:8}),V(E,0,7,-29,-18,23,2.85,l,u,R,{skipFloor:!1,lampSpacing:6.5});for(const Y of[-28,-21]){for(const ee of[-7.8,-3.6,3.6,7.8])O(E,.45,2.8,.45,ee,8.4,Y,u,1,2.8),O(E,.56,.22,.56,ee,9.65,Y,M,1,.3);Q(E,-9.8,7,Y),Q(E,9.8,7,Y)}O(E,1.65,.3,2.25,0,7.92,-24.5,U,1,1),O(E,1.45,.06,1.95,0,8.08,-24.6,M,1,1);const F=new b(new se(1.62,.05,2.15),U);F.position.set(-.35,8.48,-24.55),F.rotation.z=-.52,E.add(F);const ie=new b(new ye(.02,.02,.85,5),M);ie.position.set(.55,8.42,-24.55),ie.rotation.z=-.25,E.add(ie),O(E,1.42,.08,.34,0,7.82,-23.32,P,1,1),O(E,.95,.48,.42,0,7.24,-22.65,U,1,1);for(const[Y,ee]of[[-.68,-23.6],[.68,-23.6],[0,-25.4]])O(E,.13,.8,.13,Y,7.4,ee,U,1,1);V(E,0,7,-18,24,23,2.85,l,u,R,{lampSpacing:8});for(let Y=-14;Y<=20;Y+=6.5){for(const ee of[-8.2,-3.2,3.2,8.2])$(E,ee,7,Y,1.85,1.35,!1);for(const ee of[-5.8,5.8])O(E,.44,2.8,.44,ee,8.4,Y+2.8,u,1,2.8)}V(E,0,7,24,46,20,2.75,l,f,R);for(const Y of[29,36,42])O(E,5.2,.92,1.4,0,7.46,Y,k,3,1),O(E,1.8,.45,.32,0,7.35,Y-.72,m,1,1);V(E,0,7,46,72,19,2.75,l,c,R);for(const Y of[51,58,65])$(E,-5.2,7,Y,2,1.2,!1),$(E,5.2,7,Y,2,1.2,!1)}{const E=s.E;V(E,-8.9,4.2,-68,68,3.2,2.75,l,f,R,{openStbd:!0,lampSpacing:10}),O(E,.18,2.75,30.5,-7.3,5.575,-52.75,f,3.6,2.75),O(E,.18,2.75,100.5,-7.3,5.575,17.75,f,3.6,2.75);const F=new b(new ye(.11,.11,134,6),f);F.rotation.x=Math.PI/2,F.position.set(-9.8,6.68,0),E.add(F);const ie=new b(new ye(.055,.055,134,5),M);ie.rotation.x=Math.PI/2,ie.position.set(-9.4,6.72,0),E.add(ie);for(let Y=-60;Y<=60;Y+=22)O(E,.45,2.75,.35,-10.2,5.58,Y,k,1,2.7),O(E,.45,2.75,.35,-7.6,5.58,Y,k,1,2.7),O(E,3.2,.55,.35,-8.9,6.65,Y,k,3,.6);V(E,-4,4.2,-37.5,-32.5,9.5,2.75,l,f,R,{openPort:!0,openStbd:!0}),V(E,6.8,4.2,-66,66,4,2.75,S,f,R,{lampSpacing:14}),o.push(bn(E,-8.9,12,4.2,17.5,1.4,1.6,j,"E","F"))}{const E=s.F;V(E,0,1.4,-12,18,20,2.75,S,f,R,{lampSpacing:9});for(let Y=-8;Y<=14;Y+=5.5)for(const ee of[-6,0,6])O(E,3.8,.78,.95,ee,1.79,Y,y,3,1),O(E,3.8,.45,.34,ee,1.62,Y-.75,y,3,.5),O(E,3.8,.45,.34,ee,1.62,Y+.75,y,3,.5);V(E,6.5,1.4,18,36,10,2.75,l,p,R,{openPort:!0,lampSpacing:7}),O(E,23,2.75,.22,0,2.775,36,p,3.6,2.75),O(E,9,2.75,.22,-7,2.775,18,p,3.6,2.75),O(E,9,2.75,.22,7,2.775,18,p,3.6,2.75),O(E,3.4,.16,18,0,1.32,27,l,2,4),O(E,3.4,.14,18,0,4.1,27,R,3,4);for(const Y of[21.5,25.5,29.5,33])O(E,1.9,.42,.78,9.2,1.62,Y,y,2,1),O(E,1.7,.14,.7,9.2,1.88,Y,h,2,1);const F=new b(new ye(.65,.45,.95,8),u);F.position.set(5.2,1.88,27),E.add(F),V(E,-6.5,1.4,18,36,10,2.75,l,p,R,{skipFloor:!0,openStbd:!0,lampSpacing:7}),O(E,2.2,.16,18,-10.4,1.32,27,l,2,4),O(E,2.2,.16,18,-2.6,1.32,27,l,2,4),O(E,6.2,.16,3.2,-6.5,1.32,19.6,l,2,2),O(E,6.2,.16,3.2,-6.5,1.32,34.4,l,2,2),O(E,5.8,.18,11.6,-6.5,-.25,27,p,3,3),O(E,.18,1.65,11.6,-9.35,.56,27,p,3,1.6),O(E,.18,1.65,11.6,-3.65,.56,27,p,3,1.6),O(E,5.8,1.65,.18,-6.5,.56,21.25,p,3,1.6),O(E,5.8,1.65,.18,-6.5,.56,32.75,p,3,1.6);const ie=new b(new vt(5.6,11.4),C);ie.rotation.x=-Math.PI/2,ie.position.set(-6.5,1.18,27),E.add(ie);for(const Y of[-7.2,-5.8])O(E,.06,1.9,.06,Y,1.25,21.4,M,1,1);V(E,0,1.4,36,68,14,2.75,h,u,R),o.push(bn(E,-6.8,-56,1.4,-61.5,-1.4,1.5,j,"F","G"))}{const E=s.G;V(E,0,-1.4,-100,-86,8.6,2.75,S,f,R),V(E,0,-1.4,-86,-72,12.2,2.75,S,g,R,{lampSpacing:6.5});for(const F of[-82.5,-76.5]){O(E,3.6,.9,1.1,0,-.95,F,y,2,1);for(let ie=0;ie<4;ie++){const Y=new b(new ye(.28,.34,.78,7),A);Y.position.set(-4+ie*.75,-1,F+ie%2*.45),E.add(Y)}}V(E,0,-1.4,-72,-68,11.4,2.75,S,f,R),V(E,0,-1.4,-68,-56,9.6,5.4,S,u,R,{lampSpacing:6}),O(E,9.2,.14,.08,0,-.65,-67.85,h,4,.2),o.push(bn(E,-4.5,-65,-1.4,-70.5,-4.2,1.5,j,"G","ORLOP"))}{const E=s.ORLOP;V(E,0,-4.2,-104,-72,7.2,3.6,k,_,_,{lampSpacing:14});for(const ee of[-98,-88,-78])O(E,1.8,1.6,2,-2,-3.4,ee,y,1,1),O(E,1.9,1.9,1.9,2.1,-3.25,ee+1.8,y,1,1);V(E,0,-4.2,-72,-56,16.6,5.2,k,_,_,{lampSpacing:12}),V(E,0,-4.2,-56,26,20,5.2,k,_,_,{lampSpacing:14}),[-64,-48,-32,-16,0,16].forEach((ee,H)=>{const ne=H===0?5.2:6.2,_e=H===0?16.6:20,oe=(_e-3.8)*.5;for(const ke of[-ne,0,ne]){const I=new b(new ye(2.15,2.15,6.2,12),_);I.rotation.x=Math.PI/2,I.position.set(ke,-1.55,ee),E.add(I);for(const it of[-.88,.88]){const We=new b(new vt(1,1.15),m);We.position.set(ke+it,-3.1,ee-3.14),E.add(We)}}O(E,_e-1.2,.14,1.35,0,-.5,ee-4.2,k,8,1),O(E,oe,5.2,.36,-(1.9+oe*.5),-1.6,ee+8,_,4,3),O(E,oe,5.2,.36,1.9+oe*.5,-1.6,ee+8,_,4,3),O(E,3.8,2.4,.38,0,-.2,ee+8,_,2,1.5),a.push(new D(0,-1.8,ee-4.4))}),V(E,0,-4.2,26,54,18.8,10.5,k,_,_,{lampSpacing:10});for(const ee of[-1,1]){O(E,4.2,1.4,19,ee*4.5,-3.5,40,k,4,1);for(const H of[33,37.5,42,46.5]){const ne=new b(new ye(1.42,1.52,7.6,10),_);ne.position.set(ee*4.5,1,H),E.add(ne);const _e=new b(new ye(1.56,1.56,.32,10),M);_e.position.set(ee*4.5,4.9,H),E.add(_e)}O(E,2,.14,24,ee*8.2,1.2,40,k,2,10)}V(E,0,-4.2,54,76,14.2,6.2,k,_,_,{lampSpacing:10});const ie=new b(new ye(3.1,3.1,11.5,14),_);ie.rotation.x=Math.PI/2,ie.position.set(0,-1.2,64),E.add(ie);const Y=new b(new ye(.52,.52,16,8),M);Y.rotation.x=Math.PI/2,Y.position.set(0,-2.6,74),E.add(Y)}const we={};Object.entries(s).forEach(([E,F])=>{we[E]=Dc(F,[]),F.visible=!1});const be=["BOAT","A","B","C","D","E","F","G","ORLOP"],Ze={BOAT:18.5,A:15.4,B:12.6,C:9.8,D:7,E:4.2,F:1.4,G:-1.4,ORLOP:-4.2};function ze(E,F,ie){const Y=Math.abs(ie.x)<13.8&&ie.z>-115&&ie.z<105&&ie.y<22.5;if(F==="freefly"&&!Y){for(const H of be)s[H].visible=H==="BOAT"||H==="A";return}let ee=be.indexOf(E);if(F==="freefly"||ee<0){let H=1/0;ee=0,be.forEach((ne,_e)=>{const oe=Math.abs(ie.y-(Ze[ne]+1.4));oe<H&&(H=oe,ee=_e)})}for(let H=0;H<be.length;H++)s[be[H]].visible=Math.abs(H-ee)<=1}return{interiorRoot:n,deckGroups:s,interiorStairRamps:o,interiorLampPositions:a,deckBatchStats:we,updateVisibility:ze}}function L0(i,e,t,n,s,o,a){const r=Re(s,{map:n.officerCoat,grimeStrength:.1}),c=Re(s,{color:14461060,grimeStrength:.08}),l=Re(s,{color:15789280,grimeStrength:.08}),u=Re(s,{color:1447964,grimeStrength:.12}),d=Re(s,{map:n.brassMetal,emissive:1971718,nightEmissive:3153928}),f=Re(s,{color:16765030,emissive:7226380,nightEmissive:16758840,unlit:!0});function p(me=1){const Me=new tt;Me.scale.setScalar(me),Me.add(new b(new ye(.09,.11,.08,6),d));const ae=new b(new ye(.072,.072,.17,6),f);ae.position.y=.125,Me.add(ae);const N=new b(new Fn(.11,.09,6),d);N.position.y=.245,Me.add(N);for(let ue=0;ue<4;ue++){const W=ue*Math.PI/2,Z=new b(new se(.015,.19,.015),d);Z.position.set(Math.cos(W)*.086,.125,Math.sin(W)*.086),Me.add(Z)}return Me}const g=new tt;t.add(g);const _=new b(new se(.13,.13,.44),r);_.position.set(.25,-.22,-.34),_.rotation.set(.16,-.14,-.1),g.add(_);for(const me of[-.07,-.12]){const Me=new b(new se(.138,.138,.022),d);Me.position.set(.23,-.19,-.43+me),Me.rotation.set(.16,-.14,-.1),g.add(Me)}const m=new b(new se(.085,.085,.1),c);m.position.set(.21,-.15,-.57),g.add(m);const h=p(.84);h.position.set(.21,-.36,-.59),g.add(h);const S=new tt;e.add(S);const y=new b(new se(.46,.66,.26),r);y.position.y=1.15,S.add(y);const M=new b(new se(.48,.28,.28),r);M.position.y=.72,S.add(M);const P=new b(new se(.23,.25,.23),c);P.position.y=1.62,S.add(P);const R=new b(new ye(.14,.135,.07,8),r);R.position.y=1.73,S.add(R);const C=new b(new ye(.175,.145,.075,8),l);C.position.y=1.79,S.add(C);const L=new b(new se(.18,.028,.12),u);L.position.set(0,1.71,-.14),L.rotation.x=.22,S.add(L);const A=new b(new se(.05,.05,.02),d);A.position.set(0,1.75,-.145),S.add(A);function x(me,Me,ae,N,ue,W){const Z=new tt;Z.position.y=ue;const pe=new b(new se(me,Me,ae),N);return pe.position.y=W,Z.add(pe),Z}const U=x(.17,.74,.18,u,.74,-.37);U.position.x=-.13,S.add(U);const k=x(.17,.74,.18,u,.74,-.37);k.position.x=.13,S.add(k);const z=x(.14,.62,.14,r,1.44,-.28);z.position.x=-.31,S.add(z);const O=x(.14,.62,.14,r,1.44,-.28);O.position.x=.31,S.add(O);const V=p(1);V.position.set(0,-.78,-.1),O.add(V);const Q=[];o.forEach(me=>{const Me=me.isDummy?4:12;for(let ae=0;ae<Me;ae++)Q.push({origin:me.position.clone(),isDummy:me.isDummy,age:ae/Me,speed:me.isDummy?.16+Math.random()*.05:.11+Math.random()*.035,driftX:(Math.random()-.5)*4.5,frameSeed:Math.floor(Math.random()*8)})});const $=Q.length,j=new vt(1,1),ve=new Float32Array($),we=new Float32Array($),be=new Float32Array($*3);for(let me=0;me<$;me++){const Me=Q[me];ve[me]=Me.frameSeed,we[me]=Me.isDummy?.25:.72;const ae=Me.isDummy?[.85,.88,.92]:[.36,.34,.32];be[me*3]=ae[0],be[me*3+1]=ae[1],be[me*3+2]=ae[2]}const Ze=new ls(ve,1),ze=new ls(we,1);j.setAttribute("aFrame",Ze),j.setAttribute("aAlpha",ze),j.setAttribute("aTint",new ls(be,3));const E=new Wt({uniforms:{uMap:{value:n.fxCoalSmoke},uNightMix:s.uNightMix,uFogColor:s.uFogColor,uFogDensity:s.uFogDensity},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:je}),F=new fa(j,E,$);F.frustumCulled=!1,e.add(F);const ie=Re(s,{map:n.fxWakeFoam,repeatX:1,repeatY:7,transparent:!0,opacity:.76,depthWrite:!1,side:je,grimeStrength:0,emissive:1450536,nightEmissive:33e4}),Y=new vt(34,175,4,12);Y.rotateX(-Math.PI/2);const ee=Y.attributes.position;for(let me=0;me<ee.count;me++){const Me=(ee.getZ(me)+87.5)/175;ee.setX(me,ee.getX(me)*(.45+Me*1.15))}Y.computeVertexNormals();const H=new b(Y,ie);H.position.set(0,.26,212),e.add(H);const ne=Re(s,{map:n.fxWakeFoam,repeatX:1,repeatY:10,transparent:!0,opacity:.72,depthWrite:!1,side:je,grimeStrength:0,emissive:1582638,nightEmissive:330258}),_e=[],oe=[],ke=[];for(let me=0;me<2;me++){const Me=me===0?1:-1,ae=_e.length/3,N=24;for(let ue=0;ue<=N;ue++){const W=-134+264*ue/N,Z=Bt(W,.5),pe=2.4+Math.max(0,(W+134)/264)*5.8;_e.push(Me*(Z-.1),.34,W),oe.push(.15,ue/N),_e.push(Me*(Z+pe),.18,W),oe.push(.95,ue/N)}for(let ue=0;ue<N;ue++){const W=ae+ue*2,Z=ae+ue*2+1,pe=ae+(ue+1)*2+1,ge=ae+(ue+1)*2;ke.push(W,Z,ge,Z,pe,ge)}}const I=new Ut;I.setAttribute("position",new gt(_e,3)),I.setAttribute("uv",new gt(oe,2)),I.setIndex(ke),I.computeVertexNormals(),e.add(new b(I,ne));const it=18,We=Re(s,{map:n.bowSprayFx,transparent:!0,opacity:.78,depthWrite:!1,side:je,grimeStrength:0,emissive:2240568,nightEmissive:396052}),Xe=new fa(new vt(1,1),We,it);Xe.frustumCulled=!1,e.add(Xe);const Ce=[];for(let me=0;me<it;me++)Ce.push({signX:me%2===0?1:-1,age:me/it,speed:.42+me%5*.07,zOff:me%7*2.8});const de=Re(s,{map:n.bowSprayFx,color:16054524,transparent:!0,opacity:.85,depthWrite:!1,side:je,grimeStrength:0,emissive:3817542,nightEmissive:1448996}),ce=new vt(1,1),T=[];for(let me=0;me<10;me++){const Me=new b(ce,de);Me.visible=!1,Me.frustumCulled=!1,e.add(Me),T.push({mesh:Me,age:2,origin:new D,driftX:(me%3-1)*1.4})}function v(me){T.forEach((Me,ae)=>{Me.origin.copy(me),Me.age=-(ae*.16),Me.mesh.visible=!1})}const G=new tt;G.position.set(42,-2.5,-218);const le=Re(s,{map:n.icebergIce,repeatX:2,repeatY:2,grimeBaseY:-2,grimeHeight:4.5,grimeStrength:.22,emissive:264724,nightEmissive:858924}),fe=new b(new Fn(22,31,6),le);fe.position.set(0,14,0),fe.scale.set(1.3,1,.9),fe.rotation.y=.4,G.add(fe);const re=new b(new Fn(16,22,5),le);re.position.set(-16,9.5,6),re.rotation.set(.08,1.1,.14),G.add(re);const Oe=new b(new Or(15,0),le);Oe.position.set(14,5.2,-5),Oe.scale.set(1.5,.62,1.15),G.add(Oe),G.visible=!1,i.add(G);const xe=new Wt({uniforms:{uNightMix:s.uNightMix,uColor:{value:new et(16757830)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Oo,side:je}),Ee=[],Fe=new Fn(1.75,2.8,7,1,!0);a.forEach(me=>{const Me=Fe.clone();Me.translate(me.x,me.y-1.38,me.z),Ee.push(Me)}),Fe.dispose();let te=null;if(Ee.length>0){const me=Pc(Ee,!1);Ee.forEach(Me=>Me.dispose()),te=new b(me,xe),te.frustumCulled=!1,e.add(te)}function Ae(me,Me){if(!me)return;const ae=me.geometry.attributes.position;for(let N=0;N<ae.count;N++){const ue=ae.getX(N),W=Math.max(0,(ue+3.2)/6.4);ae.setZ(N,Math.sin(Me*5.2-W*4.5)*.42*W)}ae.needsUpdate=!0}const Be=new Jt,Ve=new D;function Pe(me,Me,ae,N,ue,W={}){const Z=typeof W.engineSpeedFactor=="number"?W.engineSpeedFactor:1,pe=.35+Math.abs(Z)*.75;for(let Ue=0;Ue<$;Ue++){const He=Q[Ue];He.age+=me*He.speed*pe,He.age>=1&&(He.age-=1);const lt=He.age,Ct=He.isDummy?lt*11:Math.pow(lt,.72)*19.5,At=He.isDummy?lt*26:lt*(24+Math.max(.1,Z)*52),Mt=He.driftX*lt+Math.sin(Me*.8+He.frameSeed)*1.4*lt;Be.position.set(He.origin.x+Mt,He.origin.y+Ct,He.origin.z+At),Be.quaternion.copy(N.quaternion);const Et=He.isDummy?2.8+lt*7.2:5.2+lt*18;Be.scale.set(Et,Et,1),Be.updateMatrix(),F.setMatrixAt(Ue,Be.matrix);const Nt=Math.min(1,lt*5.5),Qt=Math.pow(Math.max(0,1-lt),1.35);we[Ue]=Nt*Qt*(He.isDummy?.28:.48+Math.abs(Z)*.34),ve[Ue]=Math.floor((He.frameSeed+lt*10)%8)}F.instanceMatrix.needsUpdate=!0,ze.needsUpdate=!0,Ze.needsUpdate=!0;for(let Ue=0;Ue<T.length;Ue++){const He=T[Ue];if(He.age<1.2)if(He.age+=me*.85,He.age>=0&&He.age<1.15){He.mesh.visible=!0;const lt=He.age/1.15;He.mesh.position.set(He.origin.x+He.driftX*lt,He.origin.y+lt*9.5,He.origin.z+lt*14),He.mesh.quaternion.copy(N.quaternion);const Ct=2+lt*7.8;He.mesh.scale.set(Ct,Ct,1)}else He.mesh.visible=!1;else He.mesh.visible=!1}ie.uniforms.uUvOffset.value.y-=me*.55*Z,ne.uniforms.uUvOffset.value.y-=me*.72*Z;const ge=Math.abs(Z)>.12;if(Xe.visible=ge,ge){for(let Ue=0;Ue<it;Ue++){const He=Ce[Ue];He.age+=me*He.speed*Math.max(.25,Math.abs(Z)),He.age>=1&&(He.age-=1);const lt=He.age,Ct=-133.5+He.zOff+lt*18,At=Bt(Ct,1);Be.position.set(He.signX*(At+.5+lt*4.8),.4+Math.sin(lt*Math.PI)*(3.6-ae*2),Ct),Be.quaternion.copy(N.quaternion);const Mt=(1.8+lt*4.2)*(1-ae*.45);Be.scale.set(Mt,Mt,1),Be.updateMatrix(),Xe.setMatrixAt(Ue,Be.matrix)}Xe.instanceMatrix.needsUpdate=!0}if(te&&(te.visible=ae>.03),W.propellers)for(const Ue of W.propellers)Ue.mesh.rotation.z+=me*Ue.speed*Z;if(W.rotatingVents)for(let Ue=0;Ue<W.rotatingVents.length;Ue+=4){const He=W.rotatingVents[Ue];He.head.rotation.y=He.baseRot+Math.sin(Me*.35+He.phase)*.16}const Ge=ue.lanternOn!==!1;f.uniforms.uColor.value.setHex(Ge?16765030:2500652),f.uniforms.uEmissive.value.setHex(Ge?7226380:0),f.uniforms.uNightEmissive.value.setHex(Ge?16758840:0),G.visible=ae>.08,G.visible&&(G.position.y=-2.5+Math.sin(Me*.45)*.25),Ae(W.whiteStarFlag,Me),Ae(W.redEnsign,Me+1.4);const Ye=ue.isMoving?1:0,st=Me*(ue.isSprinting?10.5:7);if(g.visible=ue.mode==="walk"&&!ue.thirdPerson&&!ue.binocularActive,S.visible=ue.thirdPerson||ue.mode==="freefly",g.visible&&(g.position.x=Math.sin(st*.5)*.015*Ye,g.position.y=Math.abs(Math.cos(st*.5))*-.02*Ye,h.rotation.z=Math.sin(Me*2.4)*.04+Math.cos(st*.5)*.09*Ye,h.rotation.x=Math.sin(st*.5)*.07*Ye),S.visible){S.position.set(ue.playerPos.x,ue.playerPos.y-1.65,ue.playerPos.z),S.rotation.y=ue.playerYaw;const Ue=Math.sin(st)*.48*Ye;U.rotation.x=Ue,k.rotation.x=-Ue,z.rotation.x=-Ue*.75,O.rotation.x=.25+Ue*.3,V.rotation.x=-.25-Ue*.2}return g.visible?h.getWorldPosition(Ve):V.getWorldPosition(Ve),Ve}return{fpRig:g,tpRig:S,icebergGroup:G,triggerWhistleSteam:v,update:Pe}}const Ot=1.65,Lc=19.3,Ks=18.5,$s=15.4,Tr=12.6,I0=9.8,Ic=7,Uc=4.2,Nc=1.4,Fc=-1.4,br=-4.2,U0=[{id:"boat-deck",label:"1 · BOAT DECK",mode:"walk",deck:"BOAT",pos:[9.8,Ks+Ot,-45.5],yaw:.1,pitch:.01},{id:"wheelhouse",label:"2 · WHEELHOUSE",mode:"walk",deck:"BRIDGE",pos:[0,Lc+Ot,-71.55],yaw:0,pitch:-.04},{id:"a-deck",label:"3 · A-DECK PROM",mode:"walk",deck:"A",pos:[12,$s+Ot,-24],yaw:Math.PI-.04,pitch:0},{id:"forecastle",label:"4 · BOW FORECASTLE",mode:"walk",deck:"FORECASTLE",pos:[4.2,rn(-112)+Ot,-112],yaw:.15,pitch:-.08},{id:"grand-staircase",label:"5 · GRAND STAIRCASE",mode:"walk",deck:"A",pos:[0,$s+Ot,-30.2],yaw:0,pitch:.24},{id:"lounge",label:"6 · 1ST-CLASS LOUNGE",mode:"walk",deck:"A",pos:[0,$s+Ot,-1],yaw:0,pitch:-.02},{id:"millionaire",label:"7 · PARLOUR SUITE (B)",mode:"walk",deck:"B",pos:[-5,Tr+Ot,-17],yaw:.25,pitch:-.04},{id:"cafe-parisien",label:"8 · CAFÉ PARISIEN (B)",mode:"walk",deck:"B",pos:[6.8,Tr+Ot,51],yaw:Math.PI,pitch:-.05},{id:"dining-saloon",label:"9 · DINING SALOON (D)",mode:"walk",deck:"D",pos:[2.4,Ic+Ot,-27.4],yaw:Math.PI+.14,pitch:-.04},{id:"scotland-road",label:"10 · SCOTLAND RD (E)",mode:"walk",deck:"E",pos:[-8.9,Uc+Ot,-14],yaw:Math.PI,pitch:-.02},{id:"turkish-pool",label:"11 · BATHS & POOL (F)",mode:"walk",deck:"F",pos:[-2.6,Nc+Ot,19.6],yaw:Math.PI-.36,pitch:-.14},{id:"mail-squash",label:"12 · MAIL & SQUASH (G)",mode:"walk",deck:"G",pos:[0,Fc+Ot,-73],yaw:0,pitch:-.06},{id:"boiler-room-6",label:"13 · BOILER ROOM 6",mode:"walk",deck:"ORLOP",pos:[0,br+Ot,-70.6],yaw:Math.PI,pitch:.02},{id:"engine-room",label:"14 · ENGINE ROOM",mode:"walk",deck:"ORLOP",pos:[0,br+Ot,29],yaw:Math.PI,pitch:.14},{id:"poop-deck",label:"15 · STERN POOP",mode:"walk",deck:"POOP",pos:[4.8,rn(106)+Ot,106],yaw:Math.PI+.18,pitch:-.06},{id:"profile",label:"16 · FULL SHIP CAM",mode:"freefly",pos:[220,28,6],lookAt:[0,17.5,-2]}];function N0(i,e,t,n,s={}){const o=new Set,a="ontouchstart"in window||navigator.maxTouchPoints>0;a&&document.body.classList.add("is-touch");const r={mode:"walk",thirdPerson:!1,nightMode:!1,lanternOn:!0,binocularActive:!1,leaningOnRail:!1,flyFast:!1,currentDeck:"BOAT",playerPos:new D(9.8,Ks+Ot,-45.5),playerYaw:.1,playerPitch:.01,flyPos:new D(92,21,-192),flyYaw:0,flyPitch:0,isMoving:!1,isSprinting:!1,menuOpen:!1};i.rotation.order="YXZ";const c=new D,l=new D,u=new D,d=new D;function f(de,ce){const T=new D(...de),v=new D(...ce),G=new D().subVectors(v,T).normalize(),le=Math.atan2(-G.x,-G.z),fe=Math.asin(Math.max(-.98,Math.min(.98,G.y)));return{pos:T,yaw:le,pitch:fe}}function p(de,ce){return de==="BRIDGE"?Lc:de==="BOAT"?Ks:de==="A"?$s:de==="B"?Tr:de==="C"?I0:de==="D"?Ic:de==="E"?Uc:de==="F"?Nc:de==="G"?Fc:de==="ORLOP"?br:de==="FWD_WELL"||de==="AFT_WELL"?12.6+Kn(ce):de==="FORECASTLE"||de==="POOP"?rn(ce)-.06:Ks}function g(de){switch(de){case"BRIDGE":return[-75.3,-70.6];case"BOAT":return[-70.5,67.6];case"A":return[-75.2,72.7];case"B":return[-40.5,65.5];case"C":return[-93.5,97.5];case"D":return[-81.5,71.5];case"E":return[-67.5,67.5];case"F":return[-58,67.5];case"G":return[-99.5,-56.5];case"ORLOP":return[-103.5,75.5];case"FWD_WELL":return[-95.8,-75];case"FORECASTLE":return[-132.5,-96];case"AFT_WELL":return[72.6,96.8];case"POOP":return[97,132];default:return[-70.5,67.6]}}const _=document.getElementById("debug-menu"),m=document.getElementById("dbg-list"),h=document.getElementById("dbg-status"),S=document.getElementById("btn-freecam"),y=document.getElementById("btn-time"),M=document.getElementById("btn-view"),P=document.getElementById("btn-decks"),R=document.getElementById("btn-close-menu"),C=document.getElementById("btn-lantern"),L=document.getElementById("freecam-vert"),A=document.getElementById("btn-fly-up"),x=document.getElementById("btn-fly-down"),U=document.getElementById("btn-fly-fast"),k=document.getElementById("joy-knob");function z(){const de=r.mode==="freefly";if(S&&(S.textContent=de?"WALK":"FREE CAM",S.classList.toggle("active",de)),L&&L.classList.toggle("hidden",!de),U&&U.classList.toggle("active",r.flyFast),y&&(y.textContent=r.nightMode?"NIGHT":"NOON",y.classList.toggle("active",r.nightMode)),M&&(M.textContent=r.thirdPerson?"3RD":"1ST",M.classList.toggle("active",r.thirdPerson&&!de)),C&&C.classList.toggle("active",r.lanternOn),h){const ce=r.nightMode?"ACT 2: MIDNIGHT":"ACT 1: NOON",T=de?"FREE-CAM DRONE":`DECK: ${r.currentDeck}`;h.textContent=`${ce} · ${T}`}}function O(de){if(r.binocularActive=!1,r.leaningOnRail=!1,s.onBinocularChange&&s.onBinocularChange(!1),de.mode==="walk")r.mode="walk",r.currentDeck=de.deck||"BOAT",r.playerPos.set(...de.pos),r.playerYaw=de.yaw,r.playerPitch=de.pitch;else{r.mode="freefly";const ce=f(de.pos,de.lookAt);r.flyPos.copy(ce.pos),r.flyYaw=ce.yaw,r.flyPitch=ce.pitch}z()}function V(de){r.menuOpen=typeof de=="boolean"?de:!r.menuOpen,_&&_.classList.toggle("hidden",!r.menuOpen),r.menuOpen&&document.pointerLockElement&&document.exitPointerLock(),z()}function Q(de){r.nightMode=typeof de=="boolean"?de:!r.nightMode,s.onNightToggle&&s.onNightToggle(r.nightMode),z()}function $(){r.mode==="freefly"&&(r.mode="walk"),r.thirdPerson=!r.thirdPerson,z()}function j(){r.binocularActive=!1,s.onBinocularChange&&s.onBinocularChange(!1),r.mode==="walk"?(r.mode="freefly",r.flyPos.copy(r.playerPos),r.flyPos.y+=1.6,r.flyYaw=r.playerYaw,r.flyPitch=r.playerPitch):r.mode="walk",z()}function ve(){r.lanternOn=!r.lanternOn,s.onLanternToggle&&s.onLanternToggle(r.lanternOn),z()}const we=(de,ce)=>{de&&de.addEventListener("click",T=>{T.stopPropagation(),ce()})};we(S,j),we(y,()=>Q()),we(M,$),we(P,()=>V()),we(R,()=>V(!1)),we(C,ve),we(U,()=>{r.flyFast=!r.flyFast,z()});let be=!1,Ze=!1;const ze=(de,ce)=>{if(!de)return;de.addEventListener("pointerdown",v=>{v.stopPropagation(),ce(!0),de.classList.add("active")});const T=()=>{ce(!1),de.classList.remove("active")};de.addEventListener("pointerup",T),de.addEventListener("pointercancel",T),de.addEventListener("pointerleave",T)};ze(A,de=>be=de),ze(x,de=>Ze=de),m&&(m.innerHTML="",U0.forEach(de=>{const ce=document.createElement("button");ce.className="dbg-btn",ce.textContent=de.label,ce.addEventListener("click",()=>{O(de),V(!1)}),m.appendChild(ce)})),window.addEventListener("keydown",de=>{const ce=de.code;if(ce==="KeyM")return V();if(ce==="KeyT")return Q();if(ce==="KeyV")return $();if(ce==="KeyF")return j();if(ce==="KeyL")return ve();if(ce==="KeyE"){r.mode==="walk"&&s.onInteract?s.onInteract():o.add(ce);return}if(ce==="Escape"){if(r.binocularActive){r.binocularActive=!1,s.onBinocularChange&&s.onBinocularChange(!1);return}if(r.menuOpen)return V(!1)}o.add(ce)}),window.addEventListener("keyup",de=>o.delete(de.code));let E=!1,F=0,ie=0;e.addEventListener("mousedown",de=>{if(!r.menuOpen&&(E=!0,F=de.clientX,ie=de.clientY,e.requestPointerLock))try{e.requestPointerLock()}catch{}}),window.addEventListener("mouseup",()=>{E=!1}),window.addEventListener("mousemove",de=>{if(r.menuOpen)return;let ce=0,T=0;if(document.pointerLockElement===e)ce=de.movementX,T=de.movementY;else if(E)ce=de.clientX-F,T=de.clientY-ie,F=de.clientX,ie=de.clientY;else return;const v=r.binocularActive?9e-4:.0024;r.mode==="walk"?(r.playerYaw-=ce*v,r.playerPitch=Math.max(-1.35,Math.min(1.35,r.playerPitch-T*v))):(r.flyYaw-=ce*v,r.flyPitch=Math.max(-1.45,Math.min(1.45,r.flyPitch-T*v)))});let Y=null,ee=null;const H={x:0,y:0},ne={x:0,y:0},_e={x:0,y:0};function oe(de,ce){k&&(k.style.transform=`translate3d(${(de*30).toFixed(1)}px, ${(ce*30).toFixed(1)}px, 0)`)}e.addEventListener("touchstart",de=>{if(!r.menuOpen)for(const ce of de.changedTouches)ce.clientX<window.innerWidth*.45&&Y===null?(Y=ce.identifier,H.x=ce.clientX,H.y=ce.clientY,ne.x=0,ne.y=0,oe(0,0)):ee===null&&(ee=ce.identifier,_e.x=ce.clientX,_e.y=ce.clientY)},{passive:!0}),e.addEventListener("touchmove",de=>{if(!r.menuOpen){for(const ce of de.changedTouches)if(ce.identifier===Y){const T=ce.clientX-H.x,v=ce.clientY-H.y,G=Math.hypot(T,v),le=40,fe=Math.min(G,le),re=G>3?T/G*(fe/le):0,Oe=G>3?v/G*(fe/le):0;ne.x=re,ne.y=Oe,oe(re,Oe)}else if(ce.identifier===ee){const T=ce.clientX-_e.x,v=ce.clientY-_e.y;_e.x=ce.clientX,_e.y=ce.clientY;const G=r.binocularActive?.002:.0056;r.mode==="walk"?(r.playerYaw-=T*G,r.playerPitch=Math.max(-1.35,Math.min(1.35,r.playerPitch-v*G))):(r.flyYaw-=T*G,r.flyPitch=Math.max(-1.45,Math.min(1.45,r.flyPitch-v*G)))}}},{passive:!0});const ke=de=>{for(const ce of de.changedTouches)ce.identifier===Y?(Y=null,ne.x=0,ne.y=0,oe(0,0)):ce.identifier===ee&&(ee=null)};e.addEventListener("touchend",ke,{passive:!0}),e.addEventListener("touchcancel",ke,{passive:!0});const I=document.getElementById("rotate-overlay"),it=document.getElementById("btn-force-landscape");function We(de){if(!I)return;const ce=!de&&a&&window.innerHeight>window.innerWidth;I.classList.toggle("hidden",!ce)}it&&it.addEventListener("click",async()=>{try{document.documentElement.requestFullscreen&&await document.documentElement.requestFullscreen(),screen.orientation&&screen.orientation.lock&&await screen.orientation.lock("landscape")}catch{}});function Xe(de,ce){let T=de,v=ce,G=p(r.currentDeck,v),le=!1;for(let Fe=0;Fe<n.length;Fe++){const te=n[Fe];if(r.currentDeck!==te.fromZone&&r.currentDeck!==te.toZone)continue;const Ae=Math.min(te.zStart,te.zEnd)-.55,Be=Math.max(te.zStart,te.zEnd)+.55;if(T>=te.minX&&T<=te.maxX&&v>=Ae&&v<=Be){le=!0;const Ve=Math.max(0,Math.min(1,(v-te.zStart)/(te.zEnd-te.zStart)));G=te.yStart+(te.yEnd-te.yStart)*Ve,Ve<=.25&&r.currentDeck!==te.fromZone?(r.currentDeck=te.fromZone,z()):Ve>=.75&&r.currentDeck!==te.toZone&&(r.currentDeck=te.toZone,z());break}}if(!le){const[Fe,te]=g(r.currentDeck);v=Math.max(Fe,Math.min(te,v)),G=p(r.currentDeck,v)}const re=r.currentDeck==="B"||r.currentDeck==="C"||r.currentDeck==="D"||r.currentDeck==="E"||r.currentDeck==="F"||r.currentDeck==="G"||r.currentDeck==="ORLOP"?1.55:.72,Oe=r.currentDeck==="BRIDGE"?15.25:Math.max(1.2,Bt(v,G)-re);T=Math.max(-Oe,Math.min(Oe,T));const xe=.36;for(let Fe=0;Fe<t.length;Fe++){const te=t[Fe];if(te.deck===r.currentDeck&&T+xe>te.minX&&T-xe<te.maxX&&v+xe>te.minZ&&v-xe<te.maxZ){const Ae=Math.abs(T+xe-te.minX),Be=Math.abs(te.maxX-(T-xe)),Ve=Math.abs(v+xe-te.minZ),Pe=Math.abs(te.maxZ-(v-xe)),me=Math.min(Ae,Be,Ve,Pe);me===Ae?T=te.minX-xe:me===Be?T=te.maxX+xe:me===Ve?v=te.minZ-xe:v=te.maxZ+xe}}const Ee=r.leaningOnRail?Ot-.34:Ot;r.playerPos.set(T,G+Ee,v)}function Ce(de){const ce=(o.has("KeyW")||o.has("ArrowUp")?1:0)-(o.has("KeyS")||o.has("ArrowDown")?1:0)-ne.y,T=(o.has("KeyD")||o.has("ArrowRight")?1:0)-(o.has("KeyA")||o.has("ArrowLeft")?1:0)+ne.x,v=(o.has("Space")||o.has("KeyE")||be?1:0)-(o.has("KeyC")||o.has("KeyQ")||Ze?1:0);if(r.isSprinting=o.has("ShiftLeft")||o.has("ShiftRight")||r.flyFast,r.mode==="walk"){const G=r.isSprinting?8:4.8;c.set(-Math.sin(r.playerYaw),0,-Math.cos(r.playerYaw)),l.set(Math.cos(r.playerYaw),0,-Math.sin(r.playerYaw)),u.set(0,0,0).addScaledVector(c,ce).addScaledVector(l,T);const le=u.lengthSq();if(r.isMoving=le>.008&&!r.binocularActive,r.isMoving){r.leaningOnRail&&(r.leaningOnRail=!1);const fe=Math.min(1,Math.sqrt(le));u.normalize().multiplyScalar(G*fe*de)}else u.set(0,0,0);Xe(r.playerPos.x+u.x,r.playerPos.z+u.z),r.thirdPerson&&!r.binocularActive?(d.set(Math.sin(r.playerYaw)*Math.cos(r.playerPitch),-Math.sin(r.playerPitch),Math.cos(r.playerYaw)*Math.cos(r.playerPitch)),i.position.copy(r.playerPos),i.position.y+=.26,i.position.addScaledVector(d,2.55),i.rotation.set(r.playerPitch,r.playerYaw,0,"YXZ")):(i.position.copy(r.playerPos),i.rotation.set(r.playerPitch,r.playerYaw,0,"YXZ"))}else{const G=r.isSprinting?82:28;c.set(-Math.sin(r.flyYaw)*Math.cos(r.flyPitch),Math.sin(r.flyPitch),-Math.cos(r.flyYaw)*Math.cos(r.flyPitch)),l.set(Math.cos(r.flyYaw),0,-Math.sin(r.flyYaw)),u.set(0,0,0).addScaledVector(c,ce).addScaledVector(l,T),u.y+=v,r.isMoving=!1;const le=u.lengthSq();if(le>.001){const fe=Math.min(1,Math.sqrt(le));u.normalize().multiplyScalar(G*fe*de),r.flyPos.add(u);const re=Math.abs(r.flyPos.x)<13.5&&r.flyPos.z>-110&&r.flyPos.z<85;r.flyPos.y=Math.max(re?-3.6:1.5,Math.min(280,r.flyPos.y))}i.position.copy(r.flyPos),i.rotation.set(r.flyPitch,r.flyYaw,0,"YXZ")}}return z(),{state:r,update:Ce,applyPreset:O,toggleNight:Q,toggleThirdPerson:$,toggleFreeFly:j,toggleLantern:ve,toggleMenu:V,checkOrientation:We,setLookAt:f}}class F0{constructor(){this.ctx=null}ensure(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}playTelegraphBell(){const e=this.ensure();if(!e)return;const t=e.currentTime;[0,.14].forEach(n=>{[880,1760,2637].forEach((s,o)=>{const a=e.createOscillator(),r=e.createGain();a.type=o===0?"triangle":"sine",a.frequency.setValueAtTime(s,t+n),r.gain.setValueAtTime(.14/(o+1),t+n),r.gain.exponentialRampToValueAtTime(.001,t+n+.55),a.connect(r),r.connect(e.destination),a.start(t+n),a.stop(t+n+.58)})})}playSteamWhistle(){const e=this.ensure();if(!e)return;const t=e.currentTime,n=2.6;[110,138.6,164.8,220].forEach((u,d)=>{const f=e.createOscillator(),p=e.createBiquadFilter(),g=e.createGain();f.type="sawtooth",f.frequency.setValueAtTime(u*.96,t),f.frequency.linearRampToValueAtTime(u,t+.18),f.frequency.setValueAtTime(u,t+n-.35),f.frequency.linearRampToValueAtTime(u*.94,t+n),p.type="lowpass",p.frequency.setValueAtTime(520,t),g.gain.setValueAtTime(.001,t),g.gain.linearRampToValueAtTime(.075/(d*.45+1),t+.14),g.gain.setValueAtTime(.07/(d*.45+1),t+n-.45),g.gain.exponentialRampToValueAtTime(.001,t+n),f.connect(p),p.connect(g),g.connect(e.destination),f.start(t),f.stop(t+n+.05)});const s=Math.floor(e.sampleRate*n),o=e.createBuffer(1,s,e.sampleRate),a=o.getChannelData(0);for(let u=0;u<s;u++)a[u]=Math.random()*2-1;const r=e.createBufferSource();r.buffer=o;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=1800;const l=e.createGain();l.gain.setValueAtTime(.001,t),l.gain.linearRampToValueAtTime(.05,t+.12),l.gain.exponentialRampToValueAtTime(.001,t+n),r.connect(c),c.connect(l),l.connect(e.destination),r.start(t),r.stop(t+n)}playHelmClick(){const e=this.ensure();if(!e)return;const t=e.currentTime,n=e.createOscillator(),s=e.createGain();n.type="square",n.frequency.setValueAtTime(190,t),n.frequency.exponentialRampToValueAtTime(85,t+.07),s.gain.setValueAtTime(.09,t),s.gain.exponentialRampToValueAtTime(.001,t+.08),n.connect(s),s.connect(e.destination),n.start(t),n.stop(t+.09)}playDavitRatchet(){const e=this.ensure();if(!e)return;const t=e.currentTime;for(let n=0;n<6;n++){const s=t+n*.11,o=e.createOscillator(),a=e.createGain();o.type="triangle",o.frequency.setValueAtTime(240+n%2*40,s),o.frequency.exponentialRampToValueAtTime(95,s+.06),a.gain.setValueAtTime(.11,s),a.gain.exponentialRampToValueAtTime(.001,s+.07),o.connect(a),a.connect(e.destination),o.start(s),o.stop(s+.08)}}playDoorLatch(){const e=this.ensure();if(!e)return;const t=e.currentTime,n=e.createOscillator(),s=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(140,t),n.frequency.linearRampToValueAtTime(110,t+.18),s.gain.setValueAtTime(.07,t),s.gain.exponentialRampToValueAtTime(.001,t+.22),n.connect(s),s.connect(e.destination),n.start(t),n.stop(t+.24)}}const ri=new F0;function O0(i,e,t,n){const s=new Ht(1200,20,12,0,Math.PI*2,0,Math.PI*.56),o=new Wt({uniforms:{uSkyNoon:{value:e},uSkyNight:{value:t},uNightMix:n.uNightMix,uFogColor:n.uFogColor},vertexShader:`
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
    `,side:Zt,depthWrite:!1}),a=new b(s,o);return a.position.y=-32,a.frustumCulled=!1,i.add(a),a}const Ui=[{name:"FULL AHEAD",speed:1,leverAngle:-.68},{name:"HALF AHEAD",speed:.55,leverAngle:-.34},{name:"STOP",speed:.04,leverAngle:0},{name:"FULL ASTERN",speed:-.45,leverAngle:.65}],Hs=[{label:"AMIDSHIPS (0°)",deg:0},{label:"STBD 15°",deg:15},{label:"HARD STBD 35°",deg:35},{label:"AMIDSHIPS (0°)",deg:0},{label:"PORT 15°",deg:-15},{label:"HARD PORT 35°",deg:-35}];async function B0(){const i=new URLSearchParams(window.location.search),e=i.get("qa"),t=i.get("res"),n="ontouchstart"in window||navigator.maxTouchPoints>0;let s=n?448:512,o=n?252:288;if(t&&t.includes("x")){const[ae,N]=t.split("x").map(ue=>parseInt(ue,10));ae>=240&&N>=180&&(s=ae,o=N)}const a=document.getElementById("ps2-canvas"),r=new c0({canvas:a,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e});r.setPixelRatio(1),r.setSize(s,o,!1),r.outputColorSpace=mi,r.toneMapping=Bn;function c(){if(e)return;const ae=window.innerWidth,N=window.innerHeight,ue=s/o;let W=ae,Z=ae/ue;Z>N&&(Z=N,W=N*ue),a.style.width=`${Math.floor(W)}px`,a.style.height=`${Math.floor(Z)}px`}c();const l=new hu,u=new hn(56,s/o,.05,2800);l.add(u);const d=_0(),f=await y0();O0(l,f.skyNoon,f.skyMidnight,d),S0(l,f.oceanAtlantic,d);const p=new tt;l.add(p);const{redEnsign:g,propellers:_,rudderGroup:m,hullStairRamps:h}=T0(p,f,d),{funnelMouths:S,whiteStarFlag:y,deckLampPositions:M,deckHouseColliders:P,stairRamps:R,rotatingVents:C,interactiveProps:L}=P0(p,f,d),A=[g,y,m,..._.map(ae=>ae.mesh),L.helmWheelMesh,...L.telegraphLevers.map(ae=>ae.leverPivot),...L.interactiveDoors.map(ae=>ae.hinge)];L.boat6Davit&&A.push(L.boat6Davit.swingGroup,...L.boat6Davit.crankWheels);for(let ae=0;ae<C.length;ae+=4)A.push(C[ae].head);const x=Dc(p,A),U=D0(p,f,d),k=[...R,...h,...U.interiorStairRamps],z=[...M,...U.interiorLampPositions],O=L0(l,p,u,f,d,S,M);l.traverse(ae=>{(ae.isMesh||ae.isInstancedMesh)&&(ae.frustumCulled=!1)});const V=new m0(r);V.setPixelRatio(1),V.setSize(s,o),V.addPass(new g0(l,u));const Q=new Ac(M0);Q.uniforms.uResolution.value.set(s,o),V.addPass(Q);const $=document.getElementById("action-prompt"),j=document.getElementById("telemetry-readout"),ve=document.getElementById("binocular-overlay");let we=0,be=Ui[0].leverAngle,Ze=0,ze=0,E=0,F=null,ie="";function Y(ae){ae===ie||!$||(ie=ae,ae?($.textContent=ae,$.classList.remove("hidden")):$.classList.add("hidden"))}function ee(ae,N=3){j&&(j.textContent=ae,j.classList.remove("hidden"),E=N)}function H(ae){oe.state.binocularActive=ae,ve&&ve.classList.toggle("hidden",!ae),u.fov=ae?16:56,u.updateProjectionMatrix(),ae&&ee("8x BRASS BINOCULARS · SCANNING HORIZON",3)}let ne=i.get("night")==="1"||e==="night"?1:0;d.uNightMix.value=ne;function _e(){if(oe.state.binocularActive){H(!1);return}if(oe.state.leaningOnRail){oe.state.leaningOnRail=!1,ee("STANDING AT DECK RAIL",1.6);return}F&&F.action()}const oe=N0(u,a,P,k,{onNightToggle:ae=>{ne=ae?1:0,ee(ae?"ACT 2 · APRIL 14, 1912 · MIDNIGHT":"ACT 1 · APRIL 10, 1912 · NOON",2.4)},onLanternToggle:ae=>{ri.playHelmClick(),ee(ae?"BRASS LANTERN · LIT":"BRASS LANTERN · OFF",1.8)},onBinocularChange:ae=>{ve&&ve.classList.toggle("hidden",!ae),u.fov=ae?16:56,u.updateProjectionMatrix()},onInteract:_e});if(oe.checkOrientation(e),window.addEventListener("resize",()=>{c(),oe.checkOrientation(e)}),$&&$.addEventListener("click",ae=>{ae.stopPropagation(),_e()}),ne>.5&&(oe.state.nightMode=!0),e){const ae=document.getElementById("hud-top-bar"),N=document.getElementById("hud-bottom-right"),ue=document.getElementById("touch-joy-zone");ae&&(ae.style.display="none"),N&&(N.style.display="none"),ue&&(ue.style.display="none")}const ke=new D,I=new D;let it=0;function We(){if(e||oe.state.mode!=="walk"||oe.state.menuOpen){F=null,Y("");return}if(oe.state.binocularActive){Y("[E] LOWER BINOCULARS");return}if(oe.state.leaningOnRail){Y("[E] STAND UP");return}u.getWorldDirection(ke);const ae=u.position;let N=null,ue=1/0;const W=(Z,pe,ge,Ge,Ye)=>{I.subVectors(Z,ae);const st=I.length();if(st>pe)return;const Ue=I.normalize().dot(ke);if(Ue<ge)return;const He=st*(1.35-Ue);He<ue&&(ue=He,N={label:Ge,action:Ye})};W(L.helmPos,2.8,.55,`[E] TURN HELM (${Hs[Ze].label})`,()=>{Ze=(Ze+1)%Hs.length,ri.playHelmClick(),ee(`HELM · RUDDER ${Hs[Ze].label}`,3.2)});for(let Z=0;Z<L.telegraphLevers.length;Z++){const pe=L.telegraphLevers[Z],ge=Ui[(we+1)%Ui.length];W(pe.worldPos,2.8,.55,`[E] TELEGRAPH -> ${ge.name}`,()=>{we=(we+1)%Ui.length;const Ge=Ui[we];ri.playTelegraphBell(),ee(`TELEGRAPH · ${Ge.name}`,3.4)})}if(W(L.whistleCordPos,2.8,.5,"[E] SOUND STEAM WHISTLE",()=>{ri.playSteamWhistle(),O.triggerWhistleSteam(L.whistleWorldPos),ee("STEAM WHISTLE · FUNNEL 1",3)}),W(L.binoPos,3,.55,"[E] BRASS BINOCULARS",()=>{ri.playHelmClick(),H(!0)}),L.boat6Davit){const Z=L.boat6Davit,pe=Z.targetProgress<.5?"SWING BOAT #6 OUT":"HAUL BOAT #6 IN";W(Z.crankWorldPos,3.6,.45,`[E] ${pe}`,()=>{Z.targetProgress=Z.targetProgress<.5?1:0,ri.playDavitRatchet(),ee(Z.targetProgress>.5?"BOAT #6 · SWINGING OUTBOARD":"BOAT #6 · STOWING INBOARD",3)})}for(let Z=0;Z<L.interactiveDoors.length;Z++){const pe=L.interactiveDoors[Z],ge=pe.isOpen?"CLOSE":"OPEN";W(pe.worldPos,2.7,.52,`[E] ${ge} ${pe.label}`,()=>{pe.isOpen=!pe.isOpen,ri.playDoorLatch(),ee(`${pe.label} · ${pe.isOpen?"OPEN":"CLOSED"}`,2)})}for(let Z=0;Z<L.lifebuoyPositions.length;Z++)W(L.lifebuoyPositions[Z],2.4,.65,"[E] INSPECT LIFEBUOY",()=>{ee('"RMS TITANIC — LIVERPOOL"',2.8)});if(!N&&(oe.state.currentDeck==="BOAT"||oe.state.currentDeck==="A")){const Z=Bt(oe.state.playerPos.z,18.5);Math.abs(oe.state.playerPos.x)>Z-1.55&&(N={label:"[E] LEAN ON RAIL",action:()=>{oe.state.leaningOnRail=!0,ee("OVERLOOKING THE ATLANTIC",2.2)}})}F=N,Y(N?N.label:"")}const Xe=new et(10268866),Ce=new et(6051918),de=new et(14470320),ce=new et(10006204),T=new D(.58,.72,-.38).normalize(),v=new et(726568),G=new et(330260),le=new et(2637922),fe=new et(330518),re=new D(-.35,.85,.42).normalize(),Oe=new et(16757844),xe=new et(16735778),Ee=new et(16760402),Fe=new et(0),te=new Float32Array(Bi),Ae=new Int32Array(Bi);function Be(ae,N,ue){const W=u.position.x,Z=u.position.y,pe=u.position.z,ge=oe.state.mode==="walk"&&oe.state.currentDeck!=="BRIDGE"&&oe.state.currentDeck!=="FWD_WELL"&&oe.state.currentDeck!=="FORECASTLE"&&oe.state.currentDeck!=="AFT_WELL"&&oe.state.currentDeck!=="POOP"&&(oe.state.currentDeck!=="BOAT"&&oe.state.currentDeck!=="A"?!0:Math.abs(W)<7.8)||oe.state.mode==="freefly"&&Z<15&&Math.abs(W)<13&&pe>-106&&pe<80,Ge=Z<-.5;d.uNightMix.value=ae,d.uAmbientSky.value.copy(Xe).lerp(v,ae),d.uAmbientGround.value.copy(Ce).lerp(G,ae),d.uDirLightColor.value.copy(de).lerp(le,ae),ge&&ae<.5&&(d.uAmbientSky.value.multiplyScalar(Ge?.42:.72),d.uAmbientGround.value.multiplyScalar(Ge?.48:.82),d.uDirLightColor.value.multiplyScalar(Ge?.25:.45)),d.uDirLightDir.value.copy(T).lerp(re,ae).normalize(),d.uFogColor.value.copy(ce).lerp(fe,ae),d.uFogDensity.value=vs.lerp(ge?.0018:72e-5,.00142,ae),Q.uniforms.uContrast.value=vs.lerp(1.01,1.09,ae),Q.uniforms.uDitherStrength.value=vs.lerp(.58,.88,ae);const Ye=d.uPointPos.value,st=d.uPointColor.value,Ue=d.uPointRadius.value,He=.94+Math.sin(N*9.5)*.04+Math.cos(N*17.3)*.02,lt=oe.state.lanternOn?(ge?.52:.16)+ae*1.35*He:0;Ye[0].copy(ue),st[0].copy(Ee).multiplyScalar(lt),Ue[0]=12.5;const Ct=ge?Math.max(.95,ae*1.4):ae*1.45,At=ge?U.interiorLampPositions:z;if(Ct>.02&&At.length>0){const Mt=Bi-1;for(let Et=0;Et<Mt;Et++)te[Et]=1e12,Ae[Et]=-1;for(let Et=0;Et<At.length;Et++){const Nt=At[Et],Qt=Nt.x-W,$t=Nt.y-Z,pn=Nt.z-pe,Tt=Qt*Qt+$t*$t*4.5+pn*pn;if(Tt<te[Mt-1]){let wt=Mt-1;for(;wt>0&&Tt<te[wt-1];)te[wt]=te[wt-1],Ae[wt]=Ae[wt-1],wt--;te[wt]=Tt,Ae[wt]=Et}}for(let Et=0;Et<Mt;Et++){const Nt=Et+1,Qt=Ae[Et];if(Qt>=0){const $t=At[Qt];Ye[Nt].copy($t);const pn=$t.y<-1.2&&$t.z>-72&&$t.z<24;st[Nt].copy(pn?xe:Oe).multiplyScalar(pn?1.55*He:Ct),Ue[Nt]=ge?16.5:18}else Ye[Nt].set(0,-1e3,0),st[Nt].copy(Fe),Ue[Nt]=1}}else for(let Mt=1;Mt<Bi;Mt++)Ye[Mt].set(0,-1e3,0),st[Mt].copy(Fe),Ue[Mt]=1}if(e==="verify"||e==="exterior_fix"||e==="interiors"||e==="exterior"||e==="night"){const ae=e==="exterior_fix"?[{label:"1. READABLE RMS TITANIC LIFEBUOY",mode:"freefly",night:0,pos:[11.9,19.45,27.6],lookAt:[13.95,19.12,28.33]},{label:"2. FIXED BRIDGE & FWD WELL STAIRS",mode:"freefly",night:0,pos:[16.5,21.6,-86.5],lookAt:[6.8,17,-74]},{label:"3. FIXED AFT STAIRS & OPEN B-DECK",mode:"freefly",night:0,pos:[15,20.2,86],lookAt:[7.5,15.8,72.5]},{label:"4. OPEN CABIN DOOR (CLEAR RAIL)",mode:"walk",deck:"BOAT",night:0,pos:[10.35,20.1,-63.92],yaw:Math.PI/2,pitch:-.06,openDoors:!0},{label:"5. WARM HONEY TEAK FORECASTLE",mode:"walk",deck:"FORECASTLE",night:0,pos:[3.2,16.9,-104],yaw:.1,pitch:-.11},{label:"6. SOFT CREAM A-DECK PROMENADE",mode:"walk",deck:"A",night:0,pos:[12,17.05,-24],yaw:Math.PI-.05,pitch:-.04}]:e==="interiors"?[{label:"1. FORWARD GRAND STAIRCASE & DOME",mode:"walk",deck:"A",night:0,pos:[0,17.05,-30.2],yaw:0,pitch:.28},{label:"2. D-DECK RECEPTION & DINING SALOON",mode:"walk",deck:"D",night:0,pos:[2.4,8.65,-27.4],yaw:Math.PI+.14,pitch:-.04},{label:"3. B-DECK CAFÉ PARISIEN (TRELLIS)",mode:"walk",deck:"B",night:0,pos:[6.8,14.25,51],yaw:Math.PI,pitch:-.06},{label:"4. E-DECK SCOTLAND ROAD (PIPES)",mode:"walk",deck:"E",night:0,pos:[-8.9,5.85,-18],yaw:Math.PI,pitch:-.02},{label:"5. F-DECK TURKISH BATHS & POOL",mode:"walk",deck:"F",night:0,pos:[-2.4,3.05,19.6],yaw:Math.PI-.34,pitch:-.14},{label:"6. ORLOP BOILER ROOM 6 (FURNACES)",mode:"walk",deck:"ORLOP",night:0,pos:[0,-2.55,-70.6],yaw:Math.PI,pitch:.02}]:e==="verify"?[{label:"1. STRAIGHT TEAK (16:9 A-DECK)",mode:"walk",deck:"A",night:0,pos:[12,17.05,-26],yaw:Math.PI-.04,pitch:-.08},{label:"2. 3D ENCLOSED CABIN INTERIOR",mode:"freefly",night:0,pos:[9.85,20.12,-56.45],lookAt:[6.8,19.95,-56.08]},{label:"3. DOUBLE-ENDED CLINKER BOAT",mode:"freefly",night:0,pos:[9.4,21.8,-36.5],lookAt:[12.4,19.7,-42.2]},{label:"4. INSIDE WHEELHOUSE OVER BOW",mode:"walk",deck:"BRIDGE",night:0,pos:[0,20.95,-71.5],yaw:0,pitch:-.06},{label:"5. MULTI-DECK EXTERIOR STAIRS",mode:"freefly",night:0,pos:[16.8,22.8,-86.8],lookAt:[9.6,16.5,-76.5]},{label:"6. MIDNIGHT STARBOARD PROFILE",mode:"freefly",night:1,pos:[248,28,4],lookAt:[0,17,-2]}]:[{label:"1. STARBOARD PROFILE (269M)",mode:"freefly",night:0,pos:[252,27,4],lookAt:[0,17,-2]},{label:"2. BOW 3/4 (1912 HERO)",mode:"freefly",night:0,pos:[92,20,-190],lookAt:[0,17,-50]},{label:"3. STERN, RUDDER & BRONZE PROPS",mode:"freefly",night:0,pos:[-26,8.5,148],lookAt:[0,2,122]},{label:"4. AERIAL 4 FUNNELS & 20 BOATS",mode:"freefly",night:0,pos:[126,94,-104],lookAt:[0,18,6]}],N=e==="exterior"||e==="night"?2:3,ue=2,W=512,Z=288,pe=document.getElementById("crosshair");pe&&(pe.style.display="none");const ge=document.createElement("canvas");ge.width=N*W,ge.height=ue*Z,ge.style.width="100vw",ge.style.height="100vh",ge.style.objectFit="contain",ge.style.imageRendering="pixelated",a.style.display="none",document.getElementById("viewport").appendChild(ge);const Ge=ge.getContext("2d");Ge.imageSmoothingEnabled=!1,d.uTime.value=3.2,ae.forEach((Ye,st)=>{const Ue=Ye.night||0;if(Ye.openDoors&&L.interactiveDoors.forEach(At=>{At.hinge.rotation.y=-At.signX*1.48}),Ye.mode==="freefly"){oe.state.mode="freefly",oe.state.thirdPerson=!1;const At=oe.setLookAt(Ye.pos,Ye.lookAt);u.position.copy(At.pos),u.rotation.set(At.pitch,At.yaw,0,"YXZ")}else oe.state.mode="walk",oe.state.currentDeck=Ye.deck||"BOAT",oe.state.thirdPerson=!1,oe.state.playerPos.set(...Ye.pos),oe.state.playerYaw=Ye.yaw,oe.state.playerPitch=Ye.pitch,oe.update(0);u.updateMatrixWorld(),U.updateVisibility(oe.state.currentDeck,oe.state.mode,u.position);const He=O.update(.016,3.2+st*.15,Ue,u,oe.state,{whiteStarFlag:y,redEnsign:g,propellers:_,rotatingVents:C,engineSpeedFactor:1});Be(Ue,3.2,He),V.render();const lt=st%N,Ct=Math.floor(st/N);Ge.drawImage(a,lt*W,Ct*Z,W,Z),Ge.fillStyle="rgba(0, 0, 0, 0.78)",Ge.fillRect(lt*W+6,Ct*Z+6,345,22),Ge.fillStyle="#f4c860",Ge.font="bold 13px monospace",Ge.fillText(Ye.label,lt*W+12,Ct*Z+21)}),console.log(`[TITANIC PERF] Batched ${x.originalMeshCount} ext meshes + 9 interior decks -> ${r.info.render.calls} total draw calls, ${r.info.render.triangles} tris`);return}const Ve=new Sc;let Pe=0,me=!1;function Me(){requestAnimationFrame(Me);const ae=Math.min(Ve.getDelta(),.05);Pe+=ae,d.uTime.value=Pe;const N=d.uNightMix.value,ue=N+(ne-N)*Math.min(1,ae*3.2),W=Ui[we];be+=(W.leverAngle-be)*Math.min(1,ae*7.5);for(let Ye=0;Ye<L.telegraphLevers.length;Ye++)L.telegraphLevers[Ye].leverPivot.rotation.x=be;const Z=Hs[Ze].deg;ze+=(Z-ze)*Math.min(1,ae*4.2),L.helmWheelMesh.rotation.z=-(ze*Math.PI)/45,m&&(m.rotation.y=ze*Math.PI/180);for(let Ye=0;Ye<L.interactiveDoors.length;Ye++){const st=L.interactiveDoors[Ye],Ue=st.isOpen?-st.signX*1.48:0;st.angle+=(Ue-st.angle)*Math.min(1,ae*6.5),st.hinge.rotation.y=st.angle}L.updateLifeboats(ae);const pe=vs.lerp(1,.12,ue),ge=Math.sin(Pe*42)*.008*Math.abs(W.speed);p.position.y=Math.sin(Pe*.55)*.18*pe+ge,p.rotation.z=Math.sin(Pe*.38)*.0045*pe,oe.update(ae),u.updateMatrixWorld(),U.updateVisibility(oe.state.currentDeck,oe.state.mode,u.position),++it%4===0&&We(),E>0&&(E-=ae,E<=0&&j&&j.classList.add("hidden"));const Ge=O.update(ae,Pe,ue,u,oe.state,{whiteStarFlag:y,redEnsign:g,propellers:_,rotatingVents:C,engineSpeedFactor:W.speed});Be(ue,Pe,Ge),V.render(),me||(me=!0,console.log(`[TITANIC 60FPS PERF] Static meshes batched: ${x.originalMeshCount} -> ${x.mergedDrawCalls} static batches | Frame draw calls: ${r.info.render.calls} | Tris: ${r.info.render.triangles} | Res: ${s}x${o}`))}Me()}B0().catch(i=>{console.error("RMS Titanic init error:",i)});
