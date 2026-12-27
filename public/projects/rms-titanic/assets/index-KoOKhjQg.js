(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bo="172",Pc=0,zo=1,Dc=2,Ya=1,Lc=2,wn=3,Ln=0,Wt=1,Ke=2,Cn=0,ui=1,Fr=2,ko=3,Go=4,Ic=5,ri=100,Uc=101,Nc=102,Fc=103,Oc=104,Bc=200,zc=201,kc=202,Gc=203,Or=204,Br=205,Hc=206,Vc=207,Wc=208,Xc=209,Yc=210,qc=211,Zc=212,Kc=213,$c=214,zr=0,kr=1,Gr=2,Gi=3,Hr=4,Vr=5,Wr=6,Xr=7,qa=0,jc=1,Jc=2,Pn=0,Qc=1,el=2,tl=3,nl=4,il=5,sl=6,rl=7,Za=300,Hi=301,Vi=302,Yr=303,qr=304,Js=306,fs=1e3,ci=1001,Zr=1002,Xt=1003,ol=1004,xs=1005,_n=1006,sr=1007,li=1008,In=1009,Ka=1010,$a=1011,hs=1012,Ao=1013,di=1014,vn=1015,qi=1016,Ro=1017,Co=1018,Wi=1020,ja=35902,Ja=1021,Qa=1022,fn=1023,ec=1024,tc=1025,zi=1026,Xi=1027,Po=1028,Do=1029,nc=1030,Lo=1031,Io=1033,Ws=33776,Xs=33777,Ys=33778,qs=33779,Kr=35840,$r=35841,jr=35842,Jr=35843,Qr=36196,eo=37492,to=37496,no=37808,io=37809,so=37810,ro=37811,oo=37812,ao=37813,co=37814,lo=37815,uo=37816,fo=37817,ho=37818,po=37819,mo=37820,go=37821,Zs=36492,_o=36494,vo=36495,ic=36283,xo=36284,Mo=36285,So=36286,al=3200,cl=3201,ll=0,ul=1,Wn="",Qt="srgb",fi="srgb-linear",$s="linear",gt="srgb",_i=7680,Ho=519,dl=512,fl=513,hl=514,sc=515,pl=516,ml=517,gl=518,_l=519,Vo=35044,Wo="300 es",An=2e3,js=2001;class Zi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xo=1234567;const cs=Math.PI/180,ps=180/Math.PI;function Ki(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Uo(i,e){return(i%e+e)%e}function vl(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function xl(i,e,t){return i!==e?(t-i)/(e-i):0}function ls(i,e,t){return(1-t)*i+t*e}function Ml(i,e,t,n){return ls(i,e,1-Math.exp(-t*n))}function Sl(i,e=1){return e-Math.abs(Uo(i,e*2)-e)}function yl(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function El(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function wl(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Tl(i,e){return i+Math.random()*(e-i)}function bl(i){return i*(.5-Math.random())}function Al(i){i!==void 0&&(Xo=i);let e=Xo+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Rl(i){return i*cs}function Cl(i){return i*ps}function Pl(i){return(i&i-1)===0&&i!==0}function Dl(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ll(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Il(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),u=r((e+n)/2),l=a((e+n)/2),f=r((e-n)/2),d=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*l,c*f,c*d,o*u);break;case"YZY":i.set(c*d,o*l,c*f,o*u);break;case"ZXZ":i.set(c*f,c*d,o*l,o*u);break;case"XZX":i.set(o*l,c*g,c*m,o*u);break;case"YXY":i.set(c*m,o*l,c*g,o*u);break;case"ZYZ":i.set(c*g,c*m,o*l,o*u);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ni(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Gt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ms={DEG2RAD:cs,RAD2DEG:ps,generateUUID:Ki,clamp:ft,euclideanModulo:Uo,mapLinear:vl,inverseLerp:xl,lerp:ls,damp:Ml,pingpong:Sl,smoothstep:yl,smootherstep:El,randInt:wl,randFloat:Tl,randFloatSpread:bl,seededRandom:Al,degToRad:Rl,radToDeg:Cl,isPowerOfTwo:Pl,ceilPowerOfTwo:Dl,floorPowerOfTwo:Ll,setQuaternionFromProperEuler:Il,normalize:Gt,denormalize:Ni};class dt{constructor(e=0,t=0){dt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class st{constructor(e,t,n,s,r,a,o,c,u){st.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,u)}set(e,t,n,s,r,a,o,c,u){const l=this.elements;return l[0]=e,l[1]=s,l[2]=o,l[3]=t,l[4]=r,l[5]=c,l[6]=n,l[7]=a,l[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],u=n[1],l=n[4],f=n[7],d=n[2],m=n[5],g=n[8],_=s[0],p=s[3],h=s[6],y=s[1],w=s[4],M=s[7],P=s[2],R=s[5],A=s[8];return r[0]=a*_+o*y+c*P,r[3]=a*p+o*w+c*R,r[6]=a*h+o*M+c*A,r[1]=u*_+l*y+f*P,r[4]=u*p+l*w+f*R,r[7]=u*h+l*M+f*A,r[2]=d*_+m*y+g*P,r[5]=d*p+m*w+g*R,r[8]=d*h+m*M+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],l=e[8];return t*a*l-t*o*u-n*r*l+n*o*c+s*r*u-s*a*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],l=e[8],f=l*a-o*u,d=o*c-l*r,m=u*r-a*c,g=t*f+n*d+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=f*_,e[1]=(s*u-l*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(l*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*c-u*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*a+u*o)+a+e,-s*u,s*c,-s*(-u*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(rr.makeScale(e,t)),this}rotate(e){return this.premultiply(rr.makeRotation(-e)),this}translate(e,t){return this.premultiply(rr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const rr=new st;function rc(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Ul(){const i=ms("canvas");return i.style.display="block",i}const Yo={};function Fi(i){i in Yo||(Yo[i]=!0,console.warn(i))}function Nl(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Fl(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ol(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const qo=new st().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zo=new st().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bl(){const i={enabled:!0,workingColorSpace:fi,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===gt&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===gt&&(s.r=ki(s.r),s.g=ki(s.g),s.b=ki(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?$s:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fi]:{primaries:e,whitePoint:n,transfer:$s,toXYZ:qo,fromXYZ:Zo,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Qt},outputColorSpaceConfig:{drawingBufferColorSpace:Qt}},[Qt]:{primaries:e,whitePoint:n,transfer:gt,toXYZ:qo,fromXYZ:Zo,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Qt}}}),i}const pt=Bl();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ki(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let vi;class zl{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{vi===void 0&&(vi=ms("canvas")),vi.width=e.width,vi.height=e.height;const n=vi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=ms("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Dn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let kl=0;class oc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kl++}),this.uuid=Ki(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(or(s[a].image)):r.push(or(s[a]))}else r=or(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function or(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gl=0;class Ot extends Zi{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,n=ci,s=ci,r=_n,a=li,o=fn,c=In,u=Ot.DEFAULT_ANISOTROPY,l=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=Ki(),this.name="",this.source=new oc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new dt(0,0),this.repeat=new dt(1,1),this.center=new dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new st,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Za)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case fs:e.x=e.x-Math.floor(e.x);break;case ci:e.x=e.x<0?0:1;break;case Zr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case fs:e.y=e.y-Math.floor(e.y);break;case ci:e.y=e.y<0?0:1;break;case Zr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Za;Ot.DEFAULT_ANISOTROPY=1;class Et{constructor(e=0,t=0,n=0,s=1){Et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,u=c[0],l=c[4],f=c[8],d=c[1],m=c[5],g=c[9],_=c[2],p=c[6],h=c[10];if(Math.abs(l-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(l+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(u+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(u+1)/2,M=(m+1)/2,P=(h+1)/2,R=(l+d)/4,A=(f+_)/4,D=(g+p)/4;return w>M&&w>P?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=R/n,r=A/n):M>P?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=D/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=D/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(d-l)*(d-l));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(f-_)/y,this.z=(d-l)/y,this.w=Math.acos((u+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hl extends Zi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Et(0,0,e,t),this.scissorTest=!1,this.viewport=new Et(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ot(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new oc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends Hl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class ac extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vl extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gs{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],u=n[s+1],l=n[s+2],f=n[s+3];const d=r[a+0],m=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=c,e[t+1]=u,e[t+2]=l,e[t+3]=f;return}if(o===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=_;return}if(f!==_||c!==d||u!==m||l!==g){let p=1-o;const h=c*d+u*m+l*g+f*_,y=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){const P=Math.sqrt(w),R=Math.atan2(P,h*y);p=Math.sin(p*R)/P,o=Math.sin(o*R)/P}const M=o*y;if(c=c*p+d*M,u=u*p+m*M,l=l*p+g*M,f=f*p+_*M,p===1-o){const P=1/Math.sqrt(c*c+u*u+l*l+f*f);c*=P,u*=P,l*=P,f*=P}}e[t]=c,e[t+1]=u,e[t+2]=l,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],c=n[s+1],u=n[s+2],l=n[s+3],f=r[a],d=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+l*f+c*m-u*d,e[t+1]=c*g+l*d+u*f-o*m,e[t+2]=u*g+l*m+o*d-c*f,e[t+3]=l*g-o*f-c*d-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,u=o(n/2),l=o(s/2),f=o(r/2),d=c(n/2),m=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*l*f+u*m*g,this._y=u*m*f-d*l*g,this._z=u*l*g+d*m*f,this._w=u*l*f-d*m*g;break;case"YXZ":this._x=d*l*f+u*m*g,this._y=u*m*f-d*l*g,this._z=u*l*g-d*m*f,this._w=u*l*f+d*m*g;break;case"ZXY":this._x=d*l*f-u*m*g,this._y=u*m*f+d*l*g,this._z=u*l*g+d*m*f,this._w=u*l*f-d*m*g;break;case"ZYX":this._x=d*l*f-u*m*g,this._y=u*m*f+d*l*g,this._z=u*l*g-d*m*f,this._w=u*l*f+d*m*g;break;case"YZX":this._x=d*l*f+u*m*g,this._y=u*m*f+d*l*g,this._z=u*l*g-d*m*f,this._w=u*l*f-d*m*g;break;case"XZY":this._x=d*l*f-u*m*g,this._y=u*m*f-d*l*g,this._z=u*l*g+d*m*f,this._w=u*l*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],u=t[2],l=t[6],f=t[10],d=n+o+f;if(d>0){const m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(l-c)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>o&&n>f){const m=2*Math.sqrt(1+n-o-f);this._w=(l-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(o>f){const m=2*Math.sqrt(1+o-n-f);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+l)/m}else{const m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(c+l)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,u=t._z,l=t._w;return this._x=n*l+a*o+s*u-r*c,this._y=s*l+a*c+r*o-n*u,this._z=r*l+a*u+n*c-s*o,this._w=a*l-n*o-s*c-r*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}const u=Math.sqrt(c),l=Math.atan2(u,o),f=Math.sin((1-t)*l)/u,d=Math.sin(t*l)/u;return this._w=a*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class C{constructor(e=0,t=0,n=0){C.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ko.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ko.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,u=2*(a*s-o*n),l=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*u+a*f-o*l,this.y=n+c*l+o*u-r*f,this.z=s+c*f+r*l-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ar.copy(this).projectOnVector(e),this.sub(ar)}reflect(e){return this.sub(ar.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ar=new C,Ko=new gs;class hi{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(cn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(cn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=cn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,cn):cn.fromBufferAttribute(r,a),cn.applyMatrix4(e.matrixWorld),this.expandByPoint(cn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ss.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ss.copy(n.boundingBox)),Ss.applyMatrix4(e.matrixWorld),this.union(Ss)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,cn),cn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ji),ys.subVectors(this.max,Ji),xi.subVectors(e.a,Ji),Mi.subVectors(e.b,Ji),Si.subVectors(e.c,Ji),Fn.subVectors(Mi,xi),On.subVectors(Si,Mi),$n.subVectors(xi,Si);let t=[0,-Fn.z,Fn.y,0,-On.z,On.y,0,-$n.z,$n.y,Fn.z,0,-Fn.x,On.z,0,-On.x,$n.z,0,-$n.x,-Fn.y,Fn.x,0,-On.y,On.x,0,-$n.y,$n.x,0];return!cr(t,xi,Mi,Si,ys)||(t=[1,0,0,0,1,0,0,0,1],!cr(t,xi,Mi,Si,ys))?!1:(Es.crossVectors(Fn,On),t=[Es.x,Es.y,Es.z],cr(t,xi,Mi,Si,ys))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,cn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(cn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xn=[new C,new C,new C,new C,new C,new C,new C,new C],cn=new C,Ss=new hi,xi=new C,Mi=new C,Si=new C,Fn=new C,On=new C,$n=new C,Ji=new C,ys=new C,Es=new C,jn=new C;function cr(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){jn.fromArray(i,r);const o=s.x*Math.abs(jn.x)+s.y*Math.abs(jn.y)+s.z*Math.abs(jn.z),c=e.dot(jn),u=t.dot(jn),l=n.dot(jn);if(Math.max(-Math.max(c,u,l),Math.min(c,u,l))>o)return!1}return!0}const Wl=new hi,Qi=new C,lr=new C;class _s{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Wl.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qi.subVectors(e,this.center);const t=Qi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qi.copy(e.center).add(lr)),this.expandByPoint(Qi.copy(e.center).sub(lr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Mn=new C,ur=new C,ws=new C,Bn=new C,dr=new C,Ts=new C,fr=new C;class Xl{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Mn.copy(this.origin).addScaledVector(this.direction,t),Mn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ur.copy(e).add(t).multiplyScalar(.5),ws.copy(t).sub(e).normalize(),Bn.copy(this.origin).sub(ur);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ws),o=Bn.dot(this.direction),c=-Bn.dot(ws),u=Bn.lengthSq(),l=Math.abs(1-a*a);let f,d,m,g;if(l>0)if(f=a*c-o,d=a*o-c,g=r*l,f>=0)if(d>=-g)if(d<=g){const _=1/l;f*=_,d*=_,m=f*(f+a*d+2*o)+d*(a*f+d+2*c)+u}else d=r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+u;else d=-r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+u;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+u):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),m=d*(d+2*c)+u):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+d*(d+2*c)+u);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),m=-f*f+d*(d+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ur).addScaledVector(ws,d),m}intersectSphere(e,t){Mn.subVectors(e.center,this.origin);const n=Mn.dot(this.direction),s=Mn.dot(Mn)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c;const u=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(n=(e.min.x-d.x)*u,s=(e.max.x-d.x)*u):(n=(e.max.x-d.x)*u,s=(e.min.x-d.x)*u),l>=0?(r=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(r=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(o=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Mn)!==null}intersectTriangle(e,t,n,s,r){dr.subVectors(t,e),Ts.subVectors(n,e),fr.crossVectors(dr,Ts);let a=this.direction.dot(fr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bn.subVectors(this.origin,e);const c=o*this.direction.dot(Ts.crossVectors(Bn,Ts));if(c<0)return null;const u=o*this.direction.dot(dr.cross(Bn));if(u<0||c+u>a)return null;const l=-o*Bn.dot(fr);return l<0?null:this.at(l/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class yt{constructor(e,t,n,s,r,a,o,c,u,l,f,d,m,g,_,p){yt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,u,l,f,d,m,g,_,p)}set(e,t,n,s,r,a,o,c,u,l,f,d,m,g,_,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=s,h[1]=r,h[5]=a,h[9]=o,h[13]=c,h[2]=u,h[6]=l,h[10]=f,h[14]=d,h[3]=m,h[7]=g,h[11]=_,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yt().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/yi.setFromMatrixColumn(e,0).length(),r=1/yi.setFromMatrixColumn(e,1).length(),a=1/yi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),u=Math.sin(s),l=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){const d=a*l,m=a*f,g=o*l,_=o*f;t[0]=c*l,t[4]=-c*f,t[8]=u,t[1]=m+g*u,t[5]=d-_*u,t[9]=-o*c,t[2]=_-d*u,t[6]=g+m*u,t[10]=a*c}else if(e.order==="YXZ"){const d=c*l,m=c*f,g=u*l,_=u*f;t[0]=d+_*o,t[4]=g*o-m,t[8]=a*u,t[1]=a*f,t[5]=a*l,t[9]=-o,t[2]=m*o-g,t[6]=_+d*o,t[10]=a*c}else if(e.order==="ZXY"){const d=c*l,m=c*f,g=u*l,_=u*f;t[0]=d-_*o,t[4]=-a*f,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*l,t[9]=_-d*o,t[2]=-a*u,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const d=a*l,m=a*f,g=o*l,_=o*f;t[0]=c*l,t[4]=g*u-m,t[8]=d*u+_,t[1]=c*f,t[5]=_*u+d,t[9]=m*u-g,t[2]=-u,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const d=a*c,m=a*u,g=o*c,_=o*u;t[0]=c*l,t[4]=_-d*f,t[8]=g*f+m,t[1]=f,t[5]=a*l,t[9]=-o*l,t[2]=-u*l,t[6]=m*f+g,t[10]=d-_*f}else if(e.order==="XZY"){const d=a*c,m=a*u,g=o*c,_=o*u;t[0]=c*l,t[4]=-f,t[8]=u*l,t[1]=d*f+_,t[5]=a*l,t[9]=m*f-g,t[2]=g*f-m,t[6]=o*l,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yl,e,ql)}lookAt(e,t,n){const s=this.elements;return Kt.subVectors(e,t),Kt.lengthSq()===0&&(Kt.z=1),Kt.normalize(),zn.crossVectors(n,Kt),zn.lengthSq()===0&&(Math.abs(n.z)===1?Kt.x+=1e-4:Kt.z+=1e-4,Kt.normalize(),zn.crossVectors(n,Kt)),zn.normalize(),bs.crossVectors(Kt,zn),s[0]=zn.x,s[4]=bs.x,s[8]=Kt.x,s[1]=zn.y,s[5]=bs.y,s[9]=Kt.y,s[2]=zn.z,s[6]=bs.z,s[10]=Kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],u=n[12],l=n[1],f=n[5],d=n[9],m=n[13],g=n[2],_=n[6],p=n[10],h=n[14],y=n[3],w=n[7],M=n[11],P=n[15],R=s[0],A=s[4],D=s[8],S=s[12],E=s[1],L=s[5],O=s[9],z=s[13],q=s[2],$=s[6],V=s[10],re=s[14],Y=s[3],Me=s[7],ve=s[11],De=s[15];return r[0]=a*R+o*E+c*q+u*Y,r[4]=a*A+o*L+c*$+u*Me,r[8]=a*D+o*O+c*V+u*ve,r[12]=a*S+o*z+c*re+u*De,r[1]=l*R+f*E+d*q+m*Y,r[5]=l*A+f*L+d*$+m*Me,r[9]=l*D+f*O+d*V+m*ve,r[13]=l*S+f*z+d*re+m*De,r[2]=g*R+_*E+p*q+h*Y,r[6]=g*A+_*L+p*$+h*Me,r[10]=g*D+_*O+p*V+h*ve,r[14]=g*S+_*z+p*re+h*De,r[3]=y*R+w*E+M*q+P*Y,r[7]=y*A+w*L+M*$+P*Me,r[11]=y*D+w*O+M*V+P*ve,r[15]=y*S+w*z+M*re+P*De,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],u=e[13],l=e[2],f=e[6],d=e[10],m=e[14],g=e[3],_=e[7],p=e[11],h=e[15];return g*(+r*c*f-s*u*f-r*o*d+n*u*d+s*o*m-n*c*m)+_*(+t*c*m-t*u*d+r*a*d-s*a*m+s*u*l-r*c*l)+p*(+t*u*f-t*o*m-r*a*f+n*a*m+r*o*l-n*u*l)+h*(-s*o*l-t*c*f+t*o*d+s*a*f-n*a*d+n*c*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],u=e[7],l=e[8],f=e[9],d=e[10],m=e[11],g=e[12],_=e[13],p=e[14],h=e[15],y=f*p*u-_*d*u+_*c*m-o*p*m-f*c*h+o*d*h,w=g*d*u-l*p*u-g*c*m+a*p*m+l*c*h-a*d*h,M=l*_*u-g*f*u+g*o*m-a*_*m-l*o*h+a*f*h,P=g*f*c-l*_*c-g*o*d+a*_*d+l*o*p-a*f*p,R=t*y+n*w+s*M+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/R;return e[0]=y*A,e[1]=(_*d*r-f*p*r-_*s*m+n*p*m+f*s*h-n*d*h)*A,e[2]=(o*p*r-_*c*r+_*s*u-n*p*u-o*s*h+n*c*h)*A,e[3]=(f*c*r-o*d*r-f*s*u+n*d*u+o*s*m-n*c*m)*A,e[4]=w*A,e[5]=(l*p*r-g*d*r+g*s*m-t*p*m-l*s*h+t*d*h)*A,e[6]=(g*c*r-a*p*r-g*s*u+t*p*u+a*s*h-t*c*h)*A,e[7]=(a*d*r-l*c*r+l*s*u-t*d*u-a*s*m+t*c*m)*A,e[8]=M*A,e[9]=(g*f*r-l*_*r-g*n*m+t*_*m+l*n*h-t*f*h)*A,e[10]=(a*_*r-g*o*r+g*n*u-t*_*u-a*n*h+t*o*h)*A,e[11]=(l*o*r-a*f*r-l*n*u+t*f*u+a*n*m-t*o*m)*A,e[12]=P*A,e[13]=(l*_*s-g*f*s+g*n*d-t*_*d-l*n*p+t*f*p)*A,e[14]=(g*o*s-a*_*s-g*n*c+t*_*c+a*n*p-t*o*p)*A,e[15]=(a*f*s-l*o*s+l*n*c-t*f*c-a*n*d+t*o*d)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,u=r*a,l=r*o;return this.set(u*a+n,u*o-s*c,u*c+s*o,0,u*o+s*c,l*o+n,l*c-s*a,0,u*c-s*o,l*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,u=r+r,l=a+a,f=o+o,d=r*u,m=r*l,g=r*f,_=a*l,p=a*f,h=o*f,y=c*u,w=c*l,M=c*f,P=n.x,R=n.y,A=n.z;return s[0]=(1-(_+h))*P,s[1]=(m+M)*P,s[2]=(g-w)*P,s[3]=0,s[4]=(m-M)*R,s[5]=(1-(d+h))*R,s[6]=(p+y)*R,s[7]=0,s[8]=(g+w)*A,s[9]=(p-y)*A,s[10]=(1-(d+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=yi.set(s[0],s[1],s[2]).length();const a=yi.set(s[4],s[5],s[6]).length(),o=yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ln.copy(this);const u=1/r,l=1/a,f=1/o;return ln.elements[0]*=u,ln.elements[1]*=u,ln.elements[2]*=u,ln.elements[4]*=l,ln.elements[5]*=l,ln.elements[6]*=l,ln.elements[8]*=f,ln.elements[9]*=f,ln.elements[10]*=f,t.setFromRotationMatrix(ln),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=An){const c=this.elements,u=2*r/(t-e),l=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s);let m,g;if(o===An)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===js)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=l,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=An){const c=this.elements,u=1/(t-e),l=1/(n-s),f=1/(a-r),d=(t+e)*u,m=(n+s)*l;let g,_;if(o===An)g=(a+r)*f,_=-2*f;else if(o===js)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const yi=new C,ln=new yt,Yl=new C(0,0,0),ql=new C(1,1,1),zn=new C,bs=new C,Kt=new C,$o=new yt,jo=new gs;class Un{constructor(e=0,t=0,n=0,s=Un.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],u=s[5],l=s[9],f=s[2],d=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return $o.makeRotationFromQuaternion(e),this.setFromRotationMatrix($o,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return jo.setFromEuler(this),this.setFromQuaternion(jo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Un.DEFAULT_ORDER="XYZ";class cc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Zl=0;const Jo=new C,Ei=new gs,Sn=new yt,As=new C,es=new C,Kl=new C,$l=new gs,Qo=new C(1,0,0),ea=new C(0,1,0),ta=new C(0,0,1),na={type:"added"},jl={type:"removed"},wi={type:"childadded",child:null},hr={type:"childremoved",child:null};class qt extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zl++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=qt.DEFAULT_UP.clone();const e=new C,t=new Un,n=new gs,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new st}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.multiply(Ei),this}rotateOnWorldAxis(e,t){return Ei.setFromAxisAngle(e,t),this.quaternion.premultiply(Ei),this}rotateX(e){return this.rotateOnAxis(Qo,e)}rotateY(e){return this.rotateOnAxis(ea,e)}rotateZ(e){return this.rotateOnAxis(ta,e)}translateOnAxis(e,t){return Jo.copy(e).applyQuaternion(this.quaternion),this.position.add(Jo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qo,e)}translateY(e){return this.translateOnAxis(ea,e)}translateZ(e){return this.translateOnAxis(ta,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?As.copy(e):As.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(es,As,this.up):Sn.lookAt(As,es,this.up),this.quaternion.setFromRotationMatrix(Sn),s&&(Sn.extractRotation(s.matrixWorld),Ei.setFromRotationMatrix(Sn),this.quaternion.premultiply(Ei.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(na),wi.child=e,this.dispatchEvent(wi),wi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jl),hr.child=e,this.dispatchEvent(hr),hr.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(na),wi.child=e,this.dispatchEvent(wi),wi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,e,Kl),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(es,$l,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let u=0,l=c.length;u<l;u++){const f=c[u];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),u=a(e.textures),l=a(e.images),f=a(e.shapes),d=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),l.length>0&&(n.images=l),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const u in o){const l=o[u];delete l.metadata,c.push(l)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}qt.DEFAULT_UP=new C(0,1,0);qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new C,yn=new C,pr=new C,En=new C,Ti=new C,bi=new C,ia=new C,mr=new C,gr=new C,_r=new C,vr=new Et,xr=new Et,Mr=new Et;class dn{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),un.subVectors(e,t),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){un.subVectors(s,t),yn.subVectors(n,t),pr.subVectors(e,t);const a=un.dot(un),o=un.dot(yn),c=un.dot(pr),u=yn.dot(yn),l=yn.dot(pr),f=a*u-o*o;if(f===0)return r.set(0,0,0),null;const d=1/f,m=(u*c-o*l)*d,g=(a*l-o*c)*d;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,En)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,En.x),c.addScaledVector(a,En.y),c.addScaledVector(o,En.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return vr.setScalar(0),xr.setScalar(0),Mr.setScalar(0),vr.fromBufferAttribute(e,t),xr.fromBufferAttribute(e,n),Mr.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(vr,r.x),a.addScaledVector(xr,r.y),a.addScaledVector(Mr,r.z),a}static isFrontFacing(e,t,n,s){return un.subVectors(n,t),yn.subVectors(e,t),un.cross(yn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),un.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return dn.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;Ti.subVectors(s,n),bi.subVectors(r,n),mr.subVectors(e,n);const c=Ti.dot(mr),u=bi.dot(mr);if(c<=0&&u<=0)return t.copy(n);gr.subVectors(e,s);const l=Ti.dot(gr),f=bi.dot(gr);if(l>=0&&f<=l)return t.copy(s);const d=c*f-l*u;if(d<=0&&c>=0&&l<=0)return a=c/(c-l),t.copy(n).addScaledVector(Ti,a);_r.subVectors(e,r);const m=Ti.dot(_r),g=bi.dot(_r);if(g>=0&&m<=g)return t.copy(r);const _=m*u-c*g;if(_<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(n).addScaledVector(bi,o);const p=l*g-m*f;if(p<=0&&f-l>=0&&m-g>=0)return ia.subVectors(r,s),o=(f-l)/(f-l+(m-g)),t.copy(s).addScaledVector(ia,o);const h=1/(p+_+d);return a=_*h,o=d*h,t.copy(n).addScaledVector(Ti,a).addScaledVector(bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Sr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class $e{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=pt.workingColorSpace){if(e=Uo(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Sr(a,r,e+1/3),this.g=Sr(a,r,e),this.b=Sr(a,r,e-1/3)}return pt.toWorkingColorSpace(this,s),this}setStyle(e,t=Qt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Qt){const n=lc[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=ki(e.r),this.g=ki(e.g),this.b=ki(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qt){return pt.fromWorkingColorSpace(Ft.copy(this),e),Math.round(ft(Ft.r*255,0,255))*65536+Math.round(ft(Ft.g*255,0,255))*256+Math.round(ft(Ft.b*255,0,255))}getHexString(e=Qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(Ft.copy(this),t);const n=Ft.r,s=Ft.g,r=Ft.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,u;const l=(o+a)/2;if(o===a)c=0,u=0;else{const f=a-o;switch(u=l<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=u,e.l=l,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(Ft.copy(this),t),e.r=Ft.r,e.g=Ft.g,e.b=Ft.b,e}getStyle(e=Qt){pt.fromWorkingColorSpace(Ft.copy(this),e);const t=Ft.r,n=Ft.g,s=Ft.b;return e!==Qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(Rs);const n=ls(kn.h,Rs.h,t),s=ls(kn.s,Rs.s,t),r=ls(kn.l,Rs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ft=new $e;$e.NAMES=lc;let Jl=0;class Qs extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jl++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=ui,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Or,this.blendDst=Br,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=Gi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ho,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ui&&(n.blending=this.blending),this.side!==Ln&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Or&&(n.blendSrc=this.blendSrc),this.blendDst!==Br&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ho&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class uc extends Qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=qa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wt=new C,Cs=new dt;class tn{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vo,this.updateRanges=[],this.gpuType=vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXY(t,Cs.x,Cs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ni(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ni(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ni(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ni(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Gt(t,this.array),n=Gt(n,this.array),s=Gt(s,this.array),r=Gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Vo&&(e.usage=this.usage),e}}class dc extends tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class fc extends tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ht extends tn{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Ql=0;const rn=new yt,yr=new qt,Ai=new C,$t=new hi,ts=new hi,Pt=new C;class Rt extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ql++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(rc(e)?fc:dc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new st().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return yr.lookAt(e),yr.updateMatrix(),this.applyMatrix4(yr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ai).negate(),this.translate(Ai.x,Ai.y,Ai.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];$t.setFromBufferAttribute(r),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,$t.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,$t.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint($t.min),this.boundingBox.expandByPoint($t.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){const n=this.boundingSphere.center;if($t.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors($t.min,ts.min),$t.expandByPoint(Pt),Pt.addVectors($t.max,ts.max),$t.expandByPoint(Pt)):($t.expandByPoint(ts.min),$t.expandByPoint(ts.max))}$t.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Pt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Pt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let u=0,l=o.count;u<l;u++)Pt.fromBufferAttribute(o,u),c&&(Ai.fromBufferAttribute(e,u),Pt.add(Ai)),s=Math.max(s,n.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new C,c[D]=new C;const u=new C,l=new C,f=new C,d=new dt,m=new dt,g=new dt,_=new C,p=new C;function h(D,S,E){u.fromBufferAttribute(n,D),l.fromBufferAttribute(n,S),f.fromBufferAttribute(n,E),d.fromBufferAttribute(r,D),m.fromBufferAttribute(r,S),g.fromBufferAttribute(r,E),l.sub(u),f.sub(u),m.sub(d),g.sub(d);const L=1/(m.x*g.y-g.x*m.y);isFinite(L)&&(_.copy(l).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(L),p.copy(f).multiplyScalar(m.x).addScaledVector(l,-g.x).multiplyScalar(L),o[D].add(_),o[S].add(_),o[E].add(_),c[D].add(p),c[S].add(p),c[E].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,S=y.length;D<S;++D){const E=y[D],L=E.start,O=E.count;for(let z=L,q=L+O;z<q;z+=3)h(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const w=new C,M=new C,P=new C,R=new C;function A(D){P.fromBufferAttribute(s,D),R.copy(P);const S=o[D];w.copy(S),w.sub(P.multiplyScalar(P.dot(S))).normalize(),M.crossVectors(R,S);const L=M.dot(c[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,L)}for(let D=0,S=y.length;D<S;++D){const E=y[D],L=E.start,O=E.count;for(let z=L,q=L+O;z<q;z+=3)A(e.getX(z+0)),A(e.getX(z+1)),A(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);const s=new C,r=new C,a=new C,o=new C,c=new C,u=new C,l=new C,f=new C;if(e)for(let d=0,m=e.count;d<m;d+=3){const g=e.getX(d+0),_=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),l.subVectors(a,r),f.subVectors(s,r),l.cross(f),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,p),o.add(l),c.add(l),u.add(l),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(p,u.x,u.y,u.z)}else for(let d=0,m=t.count;d<m;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),l.subVectors(a,r),f.subVectors(s,r),l.cross(f),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,c){const u=o.array,l=o.itemSize,f=o.normalized,d=new u.constructor(c.length*l);let m=0,g=0;for(let _=0,p=c.length;_<p;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*l;for(let h=0;h<l;h++)d[g++]=u[m++]}return new tn(d,l,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],u=e(c,n);t.setAttribute(o,u)}const r=this.morphAttributes;for(const o in r){const c=[],u=r[o];for(let l=0,f=u.length;l<f;l++){const d=u[l],m=e(d,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const u=n[c];e.data.attributes[c]=u.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],l=[];for(let f=0,d=u.length;f<d;f++){const m=u[f];l.push(m.toJSON(e.data))}l.length>0&&(s[c]=l,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const u in s){const l=s[u];this.setAttribute(u,l.clone(t))}const r=e.morphAttributes;for(const u in r){const l=[],f=r[u];for(let d=0,m=f.length;d<m;d++)l.push(f[d].clone(t));this.morphAttributes[u]=l}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,l=a.length;u<l;u++){const f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sa=new yt,Jn=new Xl,Ps=new _s,ra=new C,Ds=new C,Ls=new C,Is=new C,Er=new C,Us=new C,oa=new C,Ns=new C;class b extends qt{constructor(e=new Rt,t=new uc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Us.set(0,0,0);for(let c=0,u=r.length;c<u;c++){const l=o[c],f=r[c];l!==0&&(Er.fromBufferAttribute(f,e),a?Us.addScaledVector(Er,l):Us.addScaledVector(Er.sub(t),l))}t.add(Us)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ps.copy(n.boundingSphere),Ps.applyMatrix4(r),Jn.copy(e.ray).recast(e.near),!(Ps.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Ps,ra)===null||Jn.origin.distanceToSquared(ra)>(e.far-e.near)**2))&&(sa.copy(r).invert(),Jn.copy(e.ray).applyMatrix4(sa),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,u=r.attributes.uv,l=r.attributes.uv1,f=r.attributes.normal,d=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const p=d[g],h=a[p.materialIndex],y=Math.max(p.start,m.start),w=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=y,P=w;M<P;M+=3){const R=o.getX(M),A=o.getX(M+1),D=o.getX(M+2);s=Fs(this,h,e,n,u,l,f,R,A,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const y=o.getX(p),w=o.getX(p+1),M=o.getX(p+2);s=Fs(this,a,e,n,u,l,f,y,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){const p=d[g],h=a[p.materialIndex],y=Math.max(p.start,m.start),w=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let M=y,P=w;M<P;M+=3){const R=M,A=M+1,D=M+2;s=Fs(this,h,e,n,u,l,f,R,A,D),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{const g=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let p=g,h=_;p<h;p+=3){const y=p,w=p+1,M=p+2;s=Fs(this,a,e,n,u,l,f,y,w,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}}function eu(i,e,t,n,s,r,a,o){let c;if(e.side===Wt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ln,o),c===null)return null;Ns.copy(o),Ns.applyMatrix4(i.matrixWorld);const u=t.ray.origin.distanceTo(Ns);return u<t.near||u>t.far?null:{distance:u,point:Ns.clone(),object:i}}function Fs(i,e,t,n,s,r,a,o,c,u){i.getVertexPosition(o,Ds),i.getVertexPosition(c,Ls),i.getVertexPosition(u,Is);const l=eu(i,e,t,n,Ds,Ls,Is,oa);if(l){const f=new C;dn.getBarycoord(oa,Ds,Ls,Is,f),s&&(l.uv=dn.getInterpolatedAttribute(s,o,c,u,f,new dt)),r&&(l.uv1=dn.getInterpolatedAttribute(r,o,c,u,f,new dt)),a&&(l.normal=dn.getInterpolatedAttribute(a,o,c,u,f,new C),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const d={a:o,b:c,c:u,normal:new C,materialIndex:0};dn.getNormal(Ds,Ls,Is,d.normal),l.face=d,l.barycoord=f}return l}class se extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],u=[],l=[],f=[];let d=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(l,3)),this.setAttribute("uv",new ht(f,2));function g(_,p,h,y,w,M,P,R,A,D,S){const E=M/A,L=P/D,O=M/2,z=P/2,q=R/2,$=A+1,V=D+1;let re=0,Y=0;const Me=new C;for(let ve=0;ve<V;ve++){const De=ve*L-z;for(let Ue=0;Ue<$;Ue++){const ze=Ue*E-O;Me[_]=ze*y,Me[p]=De*w,Me[h]=q,u.push(Me.x,Me.y,Me.z),Me[_]=0,Me[p]=0,Me[h]=R>0?1:-1,l.push(Me.x,Me.y,Me.z),f.push(Ue/A),f.push(1-ve/D),re+=1}}for(let ve=0;ve<D;ve++)for(let De=0;De<A;De++){const Ue=d+De+$*ve,ze=d+De+$*(ve+1),Z=d+(De+1)+$*(ve+1),fe=d+(De+1)+$*ve;c.push(Ue,ze,fe),c.push(ze,Z,fe),Y+=6}o.addGroup(m,Y,S),m+=Y,d+=re}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new se(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Yi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Ht(i){const e={};for(let t=0;t<i.length;t++){const n=Yi(i[t]);for(const s in n)e[s]=n[s]}return e}function tu(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function hc(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}const pc={clone:Yi,merge:Ht};var nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bt extends Qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nu,this.fragmentShader=iu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yi(e.uniforms),this.uniformsGroups=tu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class mc extends qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=An}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Gn=new C,aa=new dt,ca=new dt;class an extends mc{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ps*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-e/Gn.z)}getViewSize(e,t){return this.getViewBounds(e,aa,ca),t.subVectors(ca,aa)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(cs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/u,s*=a.width/c,n*=a.height/u}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ri=-90,Ci=1;class su extends qt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new an(Ri,Ci,e,t);s.layers=this.layers,this.add(s);const r=new an(Ri,Ci,e,t);r.layers=this.layers,this.add(r);const a=new an(Ri,Ci,e,t);a.layers=this.layers,this.add(a);const o=new an(Ri,Ci,e,t);o.layers=this.layers,this.add(o);const c=new an(Ri,Ci,e,t);c.layers=this.layers,this.add(c);const u=new an(Ri,Ci,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(const u of t)this.remove(u);if(e===An)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,u,l]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,u),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,l),e.setRenderTarget(f,d,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class gc extends Ot{constructor(e,t,n,s,r,a,o,c,u,l){e=e!==void 0?e:[],t=t!==void 0?t:Hi,super(e,t,n,s,r,a,o,c,u,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ru extends Xn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new gc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new se(5,5,5),r=new Bt({name:"CubemapFromEquirect",uniforms:Yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wt,blending:Cn});r.uniforms.tEquirect.value=t;const a=new b(s,r),o=t.minFilter;return t.minFilter===li&&(t.minFilter=_n),new su(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}class ou extends qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class au extends Ot{constructor(e=null,t=1,n=1,s,r,a,o,c,u=Xt,l=Xt,f,d){super(null,a,o,c,u,l,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class us extends tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Pi=new yt,la=new yt,Os=[],ua=new hi,cu=new yt,ns=new b,is=new _s;class da extends b{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new us(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cu)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pi),ua.copy(e.boundingBox).applyMatrix4(Pi),this.boundingBox.union(ua)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new _s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Pi),is.copy(e.boundingSphere).applyMatrix4(Pi),this.boundingSphere.union(is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(ns.geometry=this.geometry,ns.material=this.material,ns.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),is.copy(this.boundingSphere),is.applyMatrix4(n),e.ray.intersectsSphere(is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pi),la.multiplyMatrices(n,Pi),ns.matrixWorld=la,ns.raycast(e,Os);for(let a=0,o=Os.length;a<o;a++){const c=Os[a];c.instanceId=r,c.object=this,t.push(c)}Os.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new us(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new au(new Float32Array(s*this.count),s,this.count,Po,vn));const r=this.morphTexture.source.data.data;let a=0;for(let u=0;u<n.length;u++)a+=n[u];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const wr=new C,lu=new C,uu=new st;class ii{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=wr.subVectors(n,t).cross(lu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(wr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||uu.getNormalMatrix(e),s=this.coplanarPoint(wr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new _s,Bs=new C;class _c{constructor(e=new ii,t=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=An){const n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],u=s[4],l=s[5],f=s[6],d=s[7],m=s[8],g=s[9],_=s[10],p=s[11],h=s[12],y=s[13],w=s[14],M=s[15];if(n[0].setComponents(c-r,d-u,p-m,M-h).normalize(),n[1].setComponents(c+r,d+u,p+m,M+h).normalize(),n[2].setComponents(c+a,d+l,p+g,M+y).normalize(),n[3].setComponents(c-a,d-l,p-g,M-y).normalize(),n[4].setComponents(c-o,d-f,p-_,M-w).normalize(),t===An)n[5].setComponents(c+o,d+f,p+_,M+w).normalize();else if(t===js)n[5].setComponents(o,f,_,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Bs.x=s.normal.x>0?e.max.x:e.min.x,Bs.y=s.normal.y>0?e.max.y:e.min.y,Bs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class it extends qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class vc extends Ot{constructor(e,t,n,s,r,a,o,c,u,l=zi){if(l!==zi&&l!==Xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===zi&&(n=di),n===void 0&&l===Xi&&(n=Wi),super(null,s,r,a,o,c,l,n,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xt,this.minFilter=c!==void 0?c:Xt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class pi extends Rt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],c=[],u=new C,l=new dt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){const m=n+f/t*s;u.x=e*Math.cos(m),u.y=e*Math.sin(m),a.push(u.x,u.y,u.z),o.push(0,0,1),l.x=(a[d]/e+1)/2,l.y=(a[d+1]/e+1)/2,c.push(l.x,l.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Le extends Rt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const u=this;s=Math.floor(s),r=Math.floor(r);const l=[],f=[],d=[],m=[];let g=0;const _=[],p=n/2;let h=0;y(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(l),this.setAttribute("position",new ht(f,3)),this.setAttribute("normal",new ht(d,3)),this.setAttribute("uv",new ht(m,2));function y(){const M=new C,P=new C;let R=0;const A=(t-e)/n;for(let D=0;D<=r;D++){const S=[],E=D/r,L=E*(t-e)+e;for(let O=0;O<=s;O++){const z=O/s,q=z*c+o,$=Math.sin(q),V=Math.cos(q);P.x=L*$,P.y=-E*n+p,P.z=L*V,f.push(P.x,P.y,P.z),M.set($,A,V).normalize(),d.push(M.x,M.y,M.z),m.push(z,1-E),S.push(g++)}_.push(S)}for(let D=0;D<s;D++)for(let S=0;S<r;S++){const E=_[S][D],L=_[S+1][D],O=_[S+1][D+1],z=_[S][D+1];(e>0||S!==0)&&(l.push(E,L,z),R+=3),(t>0||S!==r-1)&&(l.push(L,O,z),R+=3)}u.addGroup(h,R,0),h+=R}function w(M){const P=g,R=new dt,A=new C;let D=0;const S=M===!0?e:t,E=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,p*E,0),d.push(0,E,0),m.push(.5,.5),g++;const L=g;for(let O=0;O<=s;O++){const q=O/s*c+o,$=Math.cos(q),V=Math.sin(q);A.x=S*V,A.y=p*E,A.z=S*$,f.push(A.x,A.y,A.z),d.push(0,E,0),R.x=$*.5+.5,R.y=V*.5*E+.5,m.push(R.x,R.y),g++}for(let O=0;O<s;O++){const z=P+O,q=L+O;M===!0?l.push(q,q+1,z):l.push(q+1,q,z),D+=3}u.addGroup(h,D,M===!0?1:2),h+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Le(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Rn extends Le{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Rn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class No extends Rt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],a=[];o(s),u(n),l(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const w=new C,M=new C,P=new C;for(let R=0;R<t.length;R+=3)m(t[R+0],w),m(t[R+1],M),m(t[R+2],P),c(w,M,P,y)}function c(y,w,M,P){const R=P+1,A=[];for(let D=0;D<=R;D++){A[D]=[];const S=y.clone().lerp(M,D/R),E=w.clone().lerp(M,D/R),L=R-D;for(let O=0;O<=L;O++)O===0&&D===R?A[D][O]=S:A[D][O]=S.clone().lerp(E,O/L)}for(let D=0;D<R;D++)for(let S=0;S<2*(R-D)-1;S++){const E=Math.floor(S/2);S%2===0?(d(A[D][E+1]),d(A[D+1][E]),d(A[D][E])):(d(A[D][E+1]),d(A[D+1][E+1]),d(A[D+1][E]))}}function u(y){const w=new C;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(y),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function l(){const y=new C;for(let w=0;w<r.length;w+=3){y.x=r[w+0],y.y=r[w+1],y.z=r[w+2];const M=p(y)/2/Math.PI+.5,P=h(y)/Math.PI+.5;a.push(M,1-P)}g(),f()}function f(){for(let y=0;y<a.length;y+=6){const w=a[y+0],M=a[y+2],P=a[y+4],R=Math.max(w,M,P),A=Math.min(w,M,P);R>.9&&A<.1&&(w<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function m(y,w){const M=y*3;w.x=e[M+0],w.y=e[M+1],w.z=e[M+2]}function g(){const y=new C,w=new C,M=new C,P=new C,R=new dt,A=new dt,D=new dt;for(let S=0,E=0;S<r.length;S+=9,E+=6){y.set(r[S+0],r[S+1],r[S+2]),w.set(r[S+3],r[S+4],r[S+5]),M.set(r[S+6],r[S+7],r[S+8]),R.set(a[E+0],a[E+1]),A.set(a[E+2],a[E+3]),D.set(a[E+4],a[E+5]),P.copy(y).add(w).add(M).divideScalar(3);const L=p(P);_(R,E+0,y,L),_(A,E+2,w,L),_(D,E+4,M,L)}}function _(y,w,M,P){P<0&&y.x===1&&(a[w]=y.x-1),M.x===0&&M.z===0&&(a[w]=P/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function h(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new No(e.vertices,e.indices,e.radius,e.details)}}class Fo extends No{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fo(e.radius,e.detail)}}class St extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),u=o+1,l=c+1,f=e/o,d=t/c,m=[],g=[],_=[],p=[];for(let h=0;h<l;h++){const y=h*d-a;for(let w=0;w<u;w++){const M=w*f-r;g.push(M,-y,0),_.push(0,0,1),p.push(w/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let y=0;y<o;y++){const w=y+u*h,M=y+u*(h+1),P=y+1+u*(h+1),R=y+1+u*h;m.push(w,M,R),m.push(M,P,R)}this.setIndex(m),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new St(e.width,e.height,e.widthSegments,e.heightSegments)}}class en extends Rt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let u=0;const l=[],f=new C,d=new C,m=[],g=[],_=[],p=[];for(let h=0;h<=n;h++){const y=[],w=h/n;let M=0;h===0&&a===0?M=.5/t:h===n&&c===Math.PI&&(M=-.5/t);for(let P=0;P<=t;P++){const R=P/t;f.x=-e*Math.cos(s+R*r)*Math.sin(a+w*o),f.y=e*Math.cos(a+w*o),f.z=e*Math.sin(s+R*r)*Math.sin(a+w*o),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(R+M,1-w),y.push(u++)}l.push(y)}for(let h=0;h<n;h++)for(let y=0;y<t;y++){const w=l[h][y+1],M=l[h][y],P=l[h+1][y],R=l[h+1][y+1];(h!==0||a>0)&&m.push(w,M,R),(h!==n-1||c<Math.PI)&&m.push(M,P,R)}this.setIndex(m),this.setAttribute("position",new ht(g,3)),this.setAttribute("normal",new ht(_,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Vt extends Rt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],u=[],l=new C,f=new C,d=new C;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const _=g/s*r,p=m/n*Math.PI*2;f.x=(e+t*Math.cos(p))*Math.cos(_),f.y=(e+t*Math.cos(p))*Math.sin(_),f.z=t*Math.sin(p),o.push(f.x,f.y,f.z),l.x=e*Math.cos(_),l.y=e*Math.sin(_),d.subVectors(f,l).normalize(),c.push(d.x,d.y,d.z),u.push(g/s),u.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const _=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,h=(s+1)*(m-1)+g,y=(s+1)*m+g;a.push(_,p,y),a.push(p,h,y)}this.setIndex(a),this.setAttribute("position",new ht(o,3)),this.setAttribute("normal",new ht(c,3)),this.setAttribute("uv",new ht(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class du extends Qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=al,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fu extends Qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const fa={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class hu{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,c;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,f){return u.push(l,f),this},this.removeHandler=function(l){const f=u.indexOf(l);return f!==-1&&u.splice(f,2),this},this.getHandler=function(l){for(let f=0,d=u.length;f<d;f+=2){const m=u[f],g=u[f+1];if(m.global&&(m.lastIndex=0),m.test(l))return g}return null}}}const pu=new hu;class Oo{constructor(e){this.manager=e!==void 0?e:pu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Oo.DEFAULT_MATERIAL_NAME="__DEFAULT";class mu extends Oo{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=fa.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;const o=ms("img");function c(){l(),fa.add(e,this),t&&t(this),r.manager.itemEnd(e)}function u(f){l(),s&&s(f),r.manager.itemError(e),r.manager.itemEnd(e)}function l(){o.removeEventListener("load",c,!1),o.removeEventListener("error",u,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",u,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}}class gu extends Oo{constructor(e){super(e)}load(e,t,n,s){const r=new Ot,a=new mu(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class xc extends mc{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=l*this.view.offsetY,c=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class _u extends an{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Mc{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=ha(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=ha();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function ha(){return performance.now()}function pa(i,e,t,n){const s=vu(n);switch(t){case Ja:return i*e;case ec:return i*e;case tc:return i*e*2;case Po:return i*e/s.components*s.byteLength;case Do:return i*e/s.components*s.byteLength;case nc:return i*e*2/s.components*s.byteLength;case Lo:return i*e*2/s.components*s.byteLength;case Qa:return i*e*3/s.components*s.byteLength;case fn:return i*e*4/s.components*s.byteLength;case Io:return i*e*4/s.components*s.byteLength;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ys:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $r:case Jr:return Math.max(i,16)*Math.max(e,8)/4;case Kr:case jr:return Math.max(i,8)*Math.max(e,8)/2;case Qr:case eo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case to:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case no:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case oo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ao:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case co:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case lo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ho:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zs:case _o:case vo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ic:case xo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Mo:case So:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vu(i){switch(i){case In:case Ka:return{byteLength:1,components:1};case hs:case $a:case qi:return{byteLength:2,components:1};case Ro:case Co:return{byteLength:2,components:4};case di:case Ao:case vn:return{byteLength:4,components:1};case ja:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bo);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Sc(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function xu(i){const e=new WeakMap;function t(o,c){const u=o.array,l=o.usage,f=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,l),o.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,c,u){const l=c.array,f=c.updateRanges;if(i.bindBuffer(u,o),f.length===0)i.bufferSubData(u,0,l);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){const g=f[d],_=f[m];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,f[d]=_)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){const _=f[m];i.bufferSubData(u,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const l=e.get(o);(!l||l.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,c),u.version=o.version}}return{get:s,remove:r,update:a}}var Mu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Su=`#ifdef USE_ALPHAHASH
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
#endif`,yu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bu=`#ifdef USE_AOMAP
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
#endif`,Au=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ru=`#ifdef USE_BATCHING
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
#endif`,Cu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Du=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Iu=`#ifdef USE_IRIDESCENCE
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
#endif`,Uu=`#ifdef USE_BUMPMAP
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
#endif`,Nu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vu=`#define PI 3.141592653589793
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
} // validated`,Wu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xu=`vec3 transformedNormal = objectNormal;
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
#endif`,Yu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$u="gl_FragColor = linearToOutputTexel( gl_FragColor );",ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ju=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ed=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ad=`#ifdef USE_GRADIENTMAP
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
}`,cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ld=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dd=`uniform bool receiveShadow;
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
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,md=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_d=`PhysicalMaterial material;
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
#endif`,vd=`struct PhysicalMaterial {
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
}`,xd=`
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ed=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,bd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cd=`#if defined( USE_POINTS_UV )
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
#endif`,Pd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ld=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Id=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ud=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Nd=`#ifdef USE_MORPHTARGETS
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
#endif`,Fd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hd=`#ifdef USE_NORMALMAP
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
#endif`,Vd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,qd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$d=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Jd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,rf=`float getShadowMask() {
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
}`,of=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,af=`#ifdef USE_SKINNING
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
#endif`,cf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lf=`#ifdef USE_SKINNING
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
#endif`,uf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,df=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ff=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,hf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pf=`#ifdef USE_TRANSMISSION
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
#endif`,mf=`#ifdef USE_TRANSMISSION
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
#endif`,gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Mf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sf=`uniform sampler2D t2D;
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ef=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bf=`#include <common>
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
}`,Af=`#if DEPTH_PACKING == 3200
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
}`,Rf=`#define DISTANCE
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
}`,Cf=`#define DISTANCE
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
}`,Pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Df=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lf=`uniform float scale;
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
}`,If=`uniform vec3 diffuse;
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
}`,Uf=`#include <common>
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
}`,Nf=`uniform vec3 diffuse;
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
}`,Ff=`#define LAMBERT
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
}`,Of=`#define LAMBERT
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
}`,Bf=`#define MATCAP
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
}`,zf=`#define MATCAP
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
}`,kf=`#define NORMAL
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
}`,Gf=`#define NORMAL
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
}`,Hf=`#define PHONG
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
}`,Vf=`#define PHONG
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
}`,Wf=`#define STANDARD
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
}`,Xf=`#define STANDARD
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
}`,Yf=`#define TOON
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
}`,qf=`#define TOON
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
}`,Zf=`uniform float size;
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
}`,Kf=`uniform vec3 diffuse;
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
}`,$f=`#include <common>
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
}`,jf=`uniform vec3 color;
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
}`,Jf=`uniform float rotation;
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
}`,Qf=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Mu,alphahash_pars_fragment:Su,alphamap_fragment:yu,alphamap_pars_fragment:Eu,alphatest_fragment:wu,alphatest_pars_fragment:Tu,aomap_fragment:bu,aomap_pars_fragment:Au,batching_pars_vertex:Ru,batching_vertex:Cu,begin_vertex:Pu,beginnormal_vertex:Du,bsdfs:Lu,iridescence_fragment:Iu,bumpmap_pars_fragment:Uu,clipping_planes_fragment:Nu,clipping_planes_pars_fragment:Fu,clipping_planes_pars_vertex:Ou,clipping_planes_vertex:Bu,color_fragment:zu,color_pars_fragment:ku,color_pars_vertex:Gu,color_vertex:Hu,common:Vu,cube_uv_reflection_fragment:Wu,defaultnormal_vertex:Xu,displacementmap_pars_vertex:Yu,displacementmap_vertex:qu,emissivemap_fragment:Zu,emissivemap_pars_fragment:Ku,colorspace_fragment:$u,colorspace_pars_fragment:ju,envmap_fragment:Ju,envmap_common_pars_fragment:Qu,envmap_pars_fragment:ed,envmap_pars_vertex:td,envmap_physical_pars_fragment:fd,envmap_vertex:nd,fog_vertex:id,fog_pars_vertex:sd,fog_fragment:rd,fog_pars_fragment:od,gradientmap_pars_fragment:ad,lightmap_pars_fragment:cd,lights_lambert_fragment:ld,lights_lambert_pars_fragment:ud,lights_pars_begin:dd,lights_toon_fragment:hd,lights_toon_pars_fragment:pd,lights_phong_fragment:md,lights_phong_pars_fragment:gd,lights_physical_fragment:_d,lights_physical_pars_fragment:vd,lights_fragment_begin:xd,lights_fragment_maps:Md,lights_fragment_end:Sd,logdepthbuf_fragment:yd,logdepthbuf_pars_fragment:Ed,logdepthbuf_pars_vertex:wd,logdepthbuf_vertex:Td,map_fragment:bd,map_pars_fragment:Ad,map_particle_fragment:Rd,map_particle_pars_fragment:Cd,metalnessmap_fragment:Pd,metalnessmap_pars_fragment:Dd,morphinstance_vertex:Ld,morphcolor_vertex:Id,morphnormal_vertex:Ud,morphtarget_pars_vertex:Nd,morphtarget_vertex:Fd,normal_fragment_begin:Od,normal_fragment_maps:Bd,normal_pars_fragment:zd,normal_pars_vertex:kd,normal_vertex:Gd,normalmap_pars_fragment:Hd,clearcoat_normal_fragment_begin:Vd,clearcoat_normal_fragment_maps:Wd,clearcoat_pars_fragment:Xd,iridescence_pars_fragment:Yd,opaque_fragment:qd,packing:Zd,premultiplied_alpha_fragment:Kd,project_vertex:$d,dithering_fragment:jd,dithering_pars_fragment:Jd,roughnessmap_fragment:Qd,roughnessmap_pars_fragment:ef,shadowmap_pars_fragment:tf,shadowmap_pars_vertex:nf,shadowmap_vertex:sf,shadowmask_pars_fragment:rf,skinbase_vertex:of,skinning_pars_vertex:af,skinning_vertex:cf,skinnormal_vertex:lf,specularmap_fragment:uf,specularmap_pars_fragment:df,tonemapping_fragment:ff,tonemapping_pars_fragment:hf,transmission_fragment:pf,transmission_pars_fragment:mf,uv_pars_fragment:gf,uv_pars_vertex:_f,uv_vertex:vf,worldpos_vertex:xf,background_vert:Mf,background_frag:Sf,backgroundCube_vert:yf,backgroundCube_frag:Ef,cube_vert:wf,cube_frag:Tf,depth_vert:bf,depth_frag:Af,distanceRGBA_vert:Rf,distanceRGBA_frag:Cf,equirect_vert:Pf,equirect_frag:Df,linedashed_vert:Lf,linedashed_frag:If,meshbasic_vert:Uf,meshbasic_frag:Nf,meshlambert_vert:Ff,meshlambert_frag:Of,meshmatcap_vert:Bf,meshmatcap_frag:zf,meshnormal_vert:kf,meshnormal_frag:Gf,meshphong_vert:Hf,meshphong_frag:Vf,meshphysical_vert:Wf,meshphysical_frag:Xf,meshtoon_vert:Yf,meshtoon_frag:qf,points_vert:Zf,points_frag:Kf,shadow_vert:$f,shadow_frag:jf,sprite_vert:Jf,sprite_frag:Qf},Pe={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new st}},envmap:{envMap:{value:null},envMapRotation:{value:new st},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new st}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new st}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new st},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new st},normalScale:{value:new dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new st},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new st}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new st}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new st}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0},uvTransform:{value:new st}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new st},alphaMap:{value:null},alphaMapTransform:{value:new st},alphaTest:{value:0}}},gn={basic:{uniforms:Ht([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Ht([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new $e(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Ht([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Ht([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Ht([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new $e(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Ht([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Ht([Pe.points,Pe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Ht([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Ht([Pe.common,Pe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Ht([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Ht([Pe.sprite,Pe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new st},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new st}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Ht([Pe.common,Pe.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Ht([Pe.lights,Pe.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};gn.physical={uniforms:Ht([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new st},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new st},clearcoatNormalScale:{value:new dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new st},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new st},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new st},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new st},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new st},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new st},transmissionSamplerSize:{value:new dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new st},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new st},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new st},anisotropyVector:{value:new dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new st}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};const zs={r:0,b:0,g:0},ei=new Un,eh=new yt;function th(i,e,t,n,s,r,a){const o=new $e(0);let c=r===!0?0:1,u,l,f=null,d=0,m=null;function g(w){let M=w.isScene===!0?w.background:null;return M&&M.isTexture&&(M=(w.backgroundBlurriness>0?t:e).get(M)),M}function _(w){let M=!1;const P=g(w);P===null?h(o,c):P&&P.isColor&&(h(P,1),M=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,M){const P=g(M);P&&(P.isCubeTexture||P.mapping===Js)?(l===void 0&&(l=new b(new se(1,1,1),new Bt({name:"BackgroundCubeMaterial",uniforms:Yi(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Wt,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(R,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(l)),ei.copy(M.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),l.material.uniforms.envMap.value=P,l.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(eh.makeRotationFromEuler(ei)),l.material.toneMapped=pt.getTransfer(P.colorSpace)!==gt,(f!==P||d!==P.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=P,d=P.version,m=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):P&&P.isTexture&&(u===void 0&&(u=new b(new St(2,2),new Bt({name:"BackgroundMaterial",uniforms:Yi(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(u)),u.material.uniforms.t2D.value=P,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.toneMapped=pt.getTransfer(P.colorSpace)!==gt,P.matrixAutoUpdate===!0&&P.updateMatrix(),u.material.uniforms.uvTransform.value.copy(P.matrix),(f!==P||d!==P.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=P,d=P.version,m=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null))}function h(w,M){w.getRGB(zs,hc(i)),n.buffers.color.setClear(zs.r,zs.g,zs.b,M,a)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),c=M,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,h(o,c)},render:_,addToRenderList:p,dispose:y}}function nh(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(E,L,O,z,q){let $=!1;const V=f(z,O,L);r!==V&&(r=V,u(r.object)),$=m(E,z,O,q),$&&g(E,z,O,q),q!==null&&e.update(q,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(E,L,O,z),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function c(){return i.createVertexArray()}function u(E){return i.bindVertexArray(E)}function l(E){return i.deleteVertexArray(E)}function f(E,L,O){const z=O.wireframe===!0;let q=n[E.id];q===void 0&&(q={},n[E.id]=q);let $=q[L.id];$===void 0&&($={},q[L.id]=$);let V=$[z];return V===void 0&&(V=d(c()),$[z]=V),V}function d(E){const L=[],O=[],z=[];for(let q=0;q<t;q++)L[q]=0,O[q]=0,z[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:z,object:E,attributes:{},index:null}}function m(E,L,O,z){const q=r.attributes,$=L.attributes;let V=0;const re=O.getAttributes();for(const Y in re)if(re[Y].location>=0){const ve=q[Y];let De=$[Y];if(De===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(De=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(De=E.instanceColor)),ve===void 0||ve.attribute!==De||De&&ve.data!==De.data)return!0;V++}return r.attributesNum!==V||r.index!==z}function g(E,L,O,z){const q={},$=L.attributes;let V=0;const re=O.getAttributes();for(const Y in re)if(re[Y].location>=0){let ve=$[Y];ve===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(ve=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(ve=E.instanceColor));const De={};De.attribute=ve,ve&&ve.data&&(De.data=ve.data),q[Y]=De,V++}r.attributes=q,r.attributesNum=V,r.index=z}function _(){const E=r.newAttributes;for(let L=0,O=E.length;L<O;L++)E[L]=0}function p(E){h(E,0)}function h(E,L){const O=r.newAttributes,z=r.enabledAttributes,q=r.attributeDivisors;O[E]=1,z[E]===0&&(i.enableVertexAttribArray(E),z[E]=1),q[E]!==L&&(i.vertexAttribDivisor(E,L),q[E]=L)}function y(){const E=r.newAttributes,L=r.enabledAttributes;for(let O=0,z=L.length;O<z;O++)L[O]!==E[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function w(E,L,O,z,q,$,V){V===!0?i.vertexAttribIPointer(E,L,O,q,$):i.vertexAttribPointer(E,L,O,z,q,$)}function M(E,L,O,z){_();const q=z.attributes,$=O.getAttributes(),V=L.defaultAttributeValues;for(const re in $){const Y=$[re];if(Y.location>=0){let Me=q[re];if(Me===void 0&&(re==="instanceMatrix"&&E.instanceMatrix&&(Me=E.instanceMatrix),re==="instanceColor"&&E.instanceColor&&(Me=E.instanceColor)),Me!==void 0){const ve=Me.normalized,De=Me.itemSize,Ue=e.get(Me);if(Ue===void 0)continue;const ze=Ue.buffer,Z=Ue.type,fe=Ue.bytesPerElement,Se=Z===i.INT||Z===i.UNSIGNED_INT||Me.gpuType===Ao;if(Me.isInterleavedBufferAttribute){const he=Me.data,W=he.stride,pe=Me.offset;if(he.isInstancedInterleavedBuffer){for(let ce=0;ce<Y.locationSize;ce++)h(Y.location+ce,he.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let ce=0;ce<Y.locationSize;ce++)p(Y.location+ce);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let ce=0;ce<Y.locationSize;ce++)w(Y.location+ce,De/Y.locationSize,Z,ve,W*fe,(pe+De/Y.locationSize*ce)*fe,Se)}else{if(Me.isInstancedBufferAttribute){for(let he=0;he<Y.locationSize;he++)h(Y.location+he,Me.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let he=0;he<Y.locationSize;he++)p(Y.location+he);i.bindBuffer(i.ARRAY_BUFFER,ze);for(let he=0;he<Y.locationSize;he++)w(Y.location+he,De/Y.locationSize,Z,ve,De*fe,De/Y.locationSize*he*fe,Se)}}else if(V!==void 0){const ve=V[re];if(ve!==void 0)switch(ve.length){case 2:i.vertexAttrib2fv(Y.location,ve);break;case 3:i.vertexAttrib3fv(Y.location,ve);break;case 4:i.vertexAttrib4fv(Y.location,ve);break;default:i.vertexAttrib1fv(Y.location,ve)}}}}y()}function P(){D();for(const E in n){const L=n[E];for(const O in L){const z=L[O];for(const q in z)l(z[q].object),delete z[q];delete L[O]}delete n[E]}}function R(E){if(n[E.id]===void 0)return;const L=n[E.id];for(const O in L){const z=L[O];for(const q in z)l(z[q].object),delete z[q];delete L[O]}delete n[E.id]}function A(E){for(const L in n){const O=n[L];if(O[E.id]===void 0)continue;const z=O[E.id];for(const q in z)l(z[q].object),delete z[q];delete O[E.id]}}function D(){S(),a=!0,r!==s&&(r=s,u(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function ih(i,e,t){let n;function s(u){n=u}function r(u,l){i.drawArrays(n,u,l),t.update(l,n,1)}function a(u,l,f){f!==0&&(i.drawArraysInstanced(n,u,l,f),t.update(l,n,f))}function o(u,l,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,l,0,f);let m=0;for(let g=0;g<f;g++)m+=l[g];t.update(m,n,1)}function c(u,l,f,d){if(f===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u.length;g++)a(u[g],l[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(n,u,0,l,0,d,0,f);let g=0;for(let _=0;_<f;_++)g+=l[_]*d[_];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function sh(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==fn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const D=A===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==In&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vn&&!D)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const l=c(u);l!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",l,"instead."),u=l);const f=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:P,maxSamples:R}}function rh(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new ii,o=new st,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const m=f.length!==0||d||n!==0||s;return s=d,n=f.length,m},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=l(f,d,0)},this.setState=function(f,d,m){const g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,h=i.get(f);if(!s||g===null||g.length===0||r&&!p)r?l(null):u();else{const y=r?0:n,w=y*4;let M=h.clippingState||null;c.value=M,M=l(g,d,w,m);for(let P=0;P!==w;++P)M[P]=t[P];h.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function l(f,d,m,g){const _=f!==null?f.length:0;let p=null;if(_!==0){if(p=c.value,g!==!0||p===null){const h=m+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<h)&&(p=new Float32Array(h));for(let w=0,M=m;w!==_;++w,M+=4)a.copy(f[w]).applyMatrix4(y,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}function oh(i){let e=new WeakMap;function t(a,o){return o===Yr?a.mapping=Hi:o===qr&&(a.mapping=Vi),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Yr||o===qr)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const u=new ru(c.height);return u.fromEquirectangularTexture(i,a),e.set(a,u),a.addEventListener("dispose",s),t(u.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Oi=4,ma=[.125,.215,.35,.446,.526,.582],oi=20,Tr=new xc,ga=new $e;let br=null,Ar=0,Rr=0,Cr=!1;const si=(1+Math.sqrt(5))/2,Di=1/si,_a=[new C(-si,Di,0),new C(si,Di,0),new C(-Di,0,si),new C(Di,0,si),new C(0,si,-Di),new C(0,si,Di),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)];class va{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){br=this._renderer.getRenderTarget(),Ar=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Cr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sa(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ma(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(br,Ar,Rr),this._renderer.xr.enabled=Cr,e.scissorTest=!1,ks(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Hi||e.mapping===Vi?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),br=this._renderer.getRenderTarget(),Ar=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Cr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:qi,format:fn,colorSpace:fi,depthBuffer:!1},s=xa(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=xa(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ah(r)),this._blurMaterial=ch(r,e,t)}return s}_compileMaterial(e){const t=new b(this._lodPlanes[0],e);this._renderer.compile(t,Tr)}_sceneToCubeUV(e,t,n,s){const o=new an(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,d=l.toneMapping;l.getClearColor(ga),l.toneMapping=Pn,l.autoClear=!1;const m=new uc({name:"PMREM.Background",side:Wt,depthWrite:!1,depthTest:!1}),g=new b(new se,m);let _=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,_=!0):(m.color.copy(ga),_=!0);for(let h=0;h<6;h++){const y=h%3;y===0?(o.up.set(0,c[h],0),o.lookAt(u[h],0,0)):y===1?(o.up.set(0,0,c[h]),o.lookAt(0,u[h],0)):(o.up.set(0,c[h],0),o.lookAt(0,0,u[h]));const w=this._cubeSize;ks(s,y*w,h>2?w:0,w,w),l.setRenderTarget(s),_&&l.render(g,o),l.render(e,o)}g.geometry.dispose(),g.material.dispose(),l.toneMapping=d,l.autoClear=f,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Hi||e.mapping===Vi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sa()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ma());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new b(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const c=this._cubeSize;ks(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(a,Tr)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=_a[(s-r-1)%_a.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){const c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,f=new b(this._lodPlanes[s],u),d=u.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*oi-1),_=r/g,p=isFinite(r)?1+Math.floor(l*_):oi;p>oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${oi}`);const h=[];let y=0;for(let A=0;A<oi;++A){const D=A/_,S=Math.exp(-D*D/2);h.push(S),A===0?y+=S:A<p&&(y+=2*S)}for(let A=0;A<h.length;A++)h[A]=h[A]/y;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=h,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:w}=this;d.dTheta.value=g,d.mipInt.value=w-n;const M=this._sizeLods[s],P=3*M*(s>w-Oi?s-w+Oi:0),R=4*(this._cubeSize-M);ks(t,P,R,3*M,2*M),c.setRenderTarget(t),c.render(f,Tr)}}function ah(i){const e=[],t=[],n=[];let s=i;const r=i-Oi+1+ma.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let c=1/o;a>i-Oi?c=ma[a-i+Oi-1]:a===0&&(c=0),n.push(c);const u=1/(o-2),l=-u,f=1+u,d=[l,l,f,l,f,f,l,l,f,f,l,f],m=6,g=6,_=3,p=2,h=1,y=new Float32Array(_*g*m),w=new Float32Array(p*g*m),M=new Float32Array(h*g*m);for(let R=0;R<m;R++){const A=R%3*2/3-1,D=R>2?0:-1,S=[A,D,0,A+2/3,D,0,A+2/3,D+1,0,A,D,0,A+2/3,D+1,0,A,D+1,0];y.set(S,_*g*R),w.set(d,p*g*R);const E=[R,R,R,R,R,R];M.set(E,h*g*R)}const P=new Rt;P.setAttribute("position",new tn(y,_)),P.setAttribute("uv",new tn(w,p)),P.setAttribute("faceIndex",new tn(M,h)),e.push(P),s>Oi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function xa(i,e,t){const n=new Xn(i,e,t);return n.texture.mapping=Js,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ks(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function ch(i,e,t){const n=new Float32Array(oi),s=new C(0,1,0);return new Bt({name:"SphericalGaussianBlur",defines:{n:oi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Ma(){return new Bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bo(),fragmentShader:`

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
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Sa(){return new Bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Cn,depthTest:!1,depthWrite:!1})}function Bo(){return`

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
	`}function lh(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){const c=o.mapping,u=c===Yr||c===qr,l=c===Hi||c===Vi;if(u||l){let f=e.get(o);const d=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new va(i)),f=u?t.fromEquirectangular(o,f):t.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),f.texture;if(f!==void 0)return f.texture;{const m=o.image;return u&&m&&m.height>0||l&&m&&s(m)?(t===null&&(t=new va(i)),f=u?t.fromEquirectangular(o):t.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,e.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let c=0;const u=6;for(let l=0;l<u;l++)o[l]!==void 0&&c++;return c===u}function r(o){const c=o.target;c.removeEventListener("dispose",r);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function uh(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Fi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function dh(i,e,t,n){const s={},r=new WeakMap;function a(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];const m=r.get(d);m&&(e.remove(m),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function c(f){const d=f.attributes;for(const m in d)e.update(d[m],i.ARRAY_BUFFER)}function u(f){const d=[],m=f.index,g=f.attributes.position;let _=0;if(m!==null){const y=m.array;_=m.version;for(let w=0,M=y.length;w<M;w+=3){const P=y[w+0],R=y[w+1],A=y[w+2];d.push(P,R,R,A,A,P)}}else if(g!==void 0){const y=g.array;_=g.version;for(let w=0,M=y.length/3-1;w<M;w+=3){const P=w+0,R=w+1,A=w+2;d.push(P,R,R,A,A,P)}}else return;const p=new(rc(d)?fc:dc)(d,1);p.version=_;const h=r.get(f);h&&e.remove(h),r.set(f,p)}function l(f){const d=r.get(f);if(d){const m=f.index;m!==null&&d.version<m.version&&u(f)}else u(f);return r.get(f)}return{get:o,update:c,getWireframeAttribute:l}}function fh(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,m){i.drawElements(n,m,r,d*a),t.update(m,n,1)}function u(d,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,d*a,g),t.update(m,n,g))}function l(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,d,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,n,1)}function f(d,m,g,_){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)u(d[h]/a,m[h],_[h]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,d,0,_,0,g);let h=0;for(let y=0;y<g;y++)h+=m[y]*_[y];t.update(h,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=l,this.renderMultiDrawInstances=f}function hh(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ph(i,e,t){const n=new WeakMap,s=new Et;function r(a,o,c){const u=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=l!==void 0?l.length:0;let d=n.get(o);if(d===void 0||d.count!==f){let E=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",E)};var m=E;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,h=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),p===!0&&(M=3);let P=o.attributes.position.count*M,R=1;P>e.maxTextureSize&&(R=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const A=new Float32Array(P*R*4*f),D=new ac(A,P,R,f);D.type=vn,D.needsUpdate=!0;const S=M*4;for(let L=0;L<f;L++){const O=h[L],z=y[L],q=w[L],$=P*R*4*L;for(let V=0;V<O.count;V++){const re=V*S;g===!0&&(s.fromBufferAttribute(O,V),A[$+re+0]=s.x,A[$+re+1]=s.y,A[$+re+2]=s.z,A[$+re+3]=0),_===!0&&(s.fromBufferAttribute(z,V),A[$+re+4]=s.x,A[$+re+5]=s.y,A[$+re+6]=s.z,A[$+re+7]=0),p===!0&&(s.fromBufferAttribute(q,V),A[$+re+8]=s.x,A[$+re+9]=s.y,A[$+re+10]=s.z,A[$+re+11]=q.itemSize===4?s.w:1)}}d={count:f,texture:D,size:new dt(P,R)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let p=0;p<u.length;p++)g+=u[p];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mh(i,e,t,n){let s=new WeakMap;function r(c){const u=n.render.frame,l=c.geometry,f=e.get(c,l);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){const d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function o(c){const u=c.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:a}}const yc=new Ot,ya=new vc(1,1),Ec=new ac,wc=new Vl,Tc=new gc,Ea=[],wa=[],Ta=new Float32Array(16),ba=new Float32Array(9),Aa=new Float32Array(4);function $i(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Ea[s];if(r===void 0&&(r=new Float32Array(s),Ea[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function bt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function At(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function er(i,e){let t=wa[e];t===void 0&&(t=new Int32Array(e),wa[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function gh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _h(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2fv(this.addr,e),At(t,e)}}function vh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(bt(t,e))return;i.uniform3fv(this.addr,e),At(t,e)}}function xh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4fv(this.addr,e),At(t,e)}}function Mh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(bt(t,n))return;Aa.set(n),i.uniformMatrix2fv(this.addr,!1,Aa),At(t,n)}}function Sh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(bt(t,n))return;ba.set(n),i.uniformMatrix3fv(this.addr,!1,ba),At(t,n)}}function yh(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(bt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(bt(t,n))return;Ta.set(n),i.uniformMatrix4fv(this.addr,!1,Ta),At(t,n)}}function Eh(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function wh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2iv(this.addr,e),At(t,e)}}function Th(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3iv(this.addr,e),At(t,e)}}function bh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4iv(this.addr,e),At(t,e)}}function Ah(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Rh(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(bt(t,e))return;i.uniform2uiv(this.addr,e),At(t,e)}}function Ch(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(bt(t,e))return;i.uniform3uiv(this.addr,e),At(t,e)}}function Ph(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(bt(t,e))return;i.uniform4uiv(this.addr,e),At(t,e)}}function Dh(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ya.compareFunction=sc,r=ya):r=yc,t.setTexture2D(e||r,s)}function Lh(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wc,s)}function Ih(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Tc,s)}function Uh(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ec,s)}function Nh(i){switch(i){case 5126:return gh;case 35664:return _h;case 35665:return vh;case 35666:return xh;case 35674:return Mh;case 35675:return Sh;case 35676:return yh;case 5124:case 35670:return Eh;case 35667:case 35671:return wh;case 35668:case 35672:return Th;case 35669:case 35673:return bh;case 5125:return Ah;case 36294:return Rh;case 36295:return Ch;case 36296:return Ph;case 35678:case 36198:case 36298:case 36306:case 35682:return Dh;case 35679:case 36299:case 36307:return Lh;case 35680:case 36300:case 36308:case 36293:return Ih;case 36289:case 36303:case 36311:case 36292:return Uh}}function Fh(i,e){i.uniform1fv(this.addr,e)}function Oh(i,e){const t=$i(e,this.size,2);i.uniform2fv(this.addr,t)}function Bh(i,e){const t=$i(e,this.size,3);i.uniform3fv(this.addr,t)}function zh(i,e){const t=$i(e,this.size,4);i.uniform4fv(this.addr,t)}function kh(i,e){const t=$i(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Gh(i,e){const t=$i(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Hh(i,e){const t=$i(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Vh(i,e){i.uniform1iv(this.addr,e)}function Wh(i,e){i.uniform2iv(this.addr,e)}function Xh(i,e){i.uniform3iv(this.addr,e)}function Yh(i,e){i.uniform4iv(this.addr,e)}function qh(i,e){i.uniform1uiv(this.addr,e)}function Zh(i,e){i.uniform2uiv(this.addr,e)}function Kh(i,e){i.uniform3uiv(this.addr,e)}function $h(i,e){i.uniform4uiv(this.addr,e)}function jh(i,e,t){const n=this.cache,s=e.length,r=er(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||yc,r[a])}function Jh(i,e,t){const n=this.cache,s=e.length,r=er(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wc,r[a])}function Qh(i,e,t){const n=this.cache,s=e.length,r=er(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Tc,r[a])}function ep(i,e,t){const n=this.cache,s=e.length,r=er(t,s);bt(n,r)||(i.uniform1iv(this.addr,r),At(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ec,r[a])}function tp(i){switch(i){case 5126:return Fh;case 35664:return Oh;case 35665:return Bh;case 35666:return zh;case 35674:return kh;case 35675:return Gh;case 35676:return Hh;case 5124:case 35670:return Vh;case 35667:case 35671:return Wh;case 35668:case 35672:return Xh;case 35669:case 35673:return Yh;case 5125:return qh;case 36294:return Zh;case 36295:return Kh;case 36296:return $h;case 35678:case 36198:case 36298:case 36306:case 35682:return jh;case 35679:case 36299:case 36307:return Jh;case 35680:case 36300:case 36308:case 36293:return Qh;case 36289:case 36303:case 36311:case 36292:return ep}}class np{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Nh(t.type)}}class ip{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=tp(t.type)}}class sp{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Pr=/(\w+)(\])?(\[|\.)?/g;function Ra(i,e){i.seq.push(e),i.map[e.id]=e}function rp(i,e,t){const n=i.name,s=n.length;for(Pr.lastIndex=0;;){const r=Pr.exec(n),a=Pr.lastIndex;let o=r[1];const c=r[2]==="]",u=r[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===s){Ra(t,u===void 0?new np(o,i,e):new ip(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new sp(o),Ra(t,f)),t=f}}}class Ks{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);rp(r,a,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Ca(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const op=37297;let ap=0;function cp(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Pa=new st;function lp(i){pt._getMatrix(Pa,pt.workingColorSpace,i);const e=`mat3( ${Pa.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case $s:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Da(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+cp(i.getShaderSource(e),a)}else return s}function up(i,e){const t=lp(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function dp(i,e){let t;switch(e){case Qc:t="Linear";break;case el:t="Reinhard";break;case tl:t="Cineon";break;case nl:t="ACESFilmic";break;case sl:t="AgX";break;case rl:t="Neutral";break;case il:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Gs=new C;function fp(){pt.getLuminanceCoefficients(Gs);const i=Gs.x.toFixed(4),e=Gs.y.toFixed(4),t=Gs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function pp(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mp(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function as(i){return i!==""}function La(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ia(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gp=/^[ \t]*#include +<([\w\d./]+)>/gm;function yo(i){return i.replace(gp,vp)}const _p=new Map;function vp(i,e){let t=ot[e];if(t===void 0){const n=_p.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yo(t)}const xp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ua(i){return i.replace(xp,Mp)}function Mp(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Na(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Sp(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ya?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Lc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function yp(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hi:case Vi:e="ENVMAP_TYPE_CUBE";break;case Js:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ep(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vi:e="ENVMAP_MODE_REFRACTION";break}return e}function wp(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qa:e="ENVMAP_BLENDING_MULTIPLY";break;case jc:e="ENVMAP_BLENDING_MIX";break;case Jc:e="ENVMAP_BLENDING_ADD";break}return e}function Tp(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function bp(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Sp(t),u=yp(t),l=Ep(t),f=wp(t),d=Tp(t),m=hp(t),g=pp(r),_=s.createProgram();let p,h,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(as).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(as).join(`
`),h.length>0&&(h+=`
`)):(p=[Na(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),h=[Na(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Pn?"#define TONE_MAPPING":"",t.toneMapping!==Pn?ot.tonemapping_pars_fragment:"",t.toneMapping!==Pn?dp("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,up("linearToOutputTexel",t.outputColorSpace),fp(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(as).join(`
`)),a=yo(a),a=La(a,t),a=Ia(a,t),o=yo(o),o=La(o,t),o=Ia(o,t),a=Ua(a),o=Ua(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Wo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const w=y+p+a,M=y+h+o,P=Ca(s,s.VERTEX_SHADER,w),R=Ca(s,s.FRAGMENT_SHADER,M);s.attachShader(_,P),s.attachShader(_,R),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(L){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(P).trim(),q=s.getShaderInfoLog(R).trim();let $=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,R);else{const re=Da(s,P,"vertex"),Y=Da(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+re+`
`+Y)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||q==="")&&(V=!1);V&&(L.diagnostics={runnable:$,programLog:O,vertexShader:{log:z,prefix:p},fragmentShader:{log:q,prefix:h}})}s.deleteShader(P),s.deleteShader(R),D=new Ks(s,_),S=mp(s,_)}let D;this.getUniforms=function(){return D===void 0&&A(this),D};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(_,op)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ap++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=R,this}let Ap=0;class Rp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new Cp(e),t.set(e,n)),n}}class Cp{constructor(e){this.id=Ap++,this.code=e,this.usedTimes=0}}function Pp(i,e,t,n,s,r,a){const o=new cc,c=new Rp,u=new Set,l=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return u.add(S),S===0?"uv":`uv${S}`}function p(S,E,L,O,z){const q=O.fog,$=z.geometry,V=S.isMeshStandardMaterial?O.environment:null,re=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),Y=re&&re.mapping===Js?re.image.height:null,Me=g[S.type];S.precision!==null&&(m=s.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const ve=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,De=ve!==void 0?ve.length:0;let Ue=0;$.morphAttributes.position!==void 0&&(Ue=1),$.morphAttributes.normal!==void 0&&(Ue=2),$.morphAttributes.color!==void 0&&(Ue=3);let ze,Z,fe,Se;if(Me){const be=gn[Me];ze=be.vertexShader,Z=be.fragmentShader}else ze=S.vertexShader,Z=S.fragmentShader,c.update(S),fe=c.getVertexShaderID(S),Se=c.getFragmentShaderID(S);const he=i.getRenderTarget(),W=i.state.buffers.depth.getReversed(),pe=z.isInstancedMesh===!0,ce=z.isBatchedMesh===!0,Ge=!!S.map,Ne=!!S.matcap,je=!!re,F=!!S.aoMap,mt=!!S.lightMap,tt=!!S.bumpMap,Qe=!!S.normalMap,Be=!!S.displacementMap,ue=!!S.emissiveMap,te=!!S.metalnessMap,T=!!S.roughnessMap,v=S.anisotropy>0,U=S.clearcoat>0,ee=S.dispersion>0,oe=S.iridescence>0,J=S.sheen>0,Re=S.transmission>0,xe=v&&!!S.anisotropyMap,ae=U&&!!S.clearcoatMap,Ye=U&&!!S.clearcoatNormalMap,ie=U&&!!S.clearcoatRoughnessMap,_e=oe&&!!S.iridescenceMap,Fe=oe&&!!S.iridescenceThicknessMap,ke=J&&!!S.sheenColorMap,K=J&&!!S.sheenRoughnessMap,ne=!!S.specularMap,de=!!S.specularColorMap,ye=!!S.specularIntensityMap,I=Re&&!!S.transmissionMap,Q=Re&&!!S.thicknessMap,k=!!S.gradientMap,X=!!S.alphaMap,le=S.alphaTest>0,ge=!!S.alphaHash,He=!!S.extensions;let at=Pn;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(at=i.toneMapping);const et={shaderID:Me,shaderType:S.type,shaderName:S.name,vertexShader:ze,fragmentShader:Z,defines:S.defines,customVertexShaderID:fe,customFragmentShaderID:Se,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:ce,batchingColor:ce&&z._colorsTexture!==null,instancing:pe,instancingColor:pe&&z.instanceColor!==null,instancingMorph:pe&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:fi,alphaToCoverage:!!S.alphaToCoverage,map:Ge,matcap:Ne,envMap:je,envMapMode:je&&re.mapping,envMapCubeUVHeight:Y,aoMap:F,lightMap:mt,bumpMap:tt,normalMap:Qe,displacementMap:d&&Be,emissiveMap:ue,normalMapObjectSpace:Qe&&S.normalMapType===ul,normalMapTangentSpace:Qe&&S.normalMapType===ll,metalnessMap:te,roughnessMap:T,anisotropy:v,anisotropyMap:xe,clearcoat:U,clearcoatMap:ae,clearcoatNormalMap:Ye,clearcoatRoughnessMap:ie,dispersion:ee,iridescence:oe,iridescenceMap:_e,iridescenceThicknessMap:Fe,sheen:J,sheenColorMap:ke,sheenRoughnessMap:K,specularMap:ne,specularColorMap:de,specularIntensityMap:ye,transmission:Re,transmissionMap:I,thicknessMap:Q,gradientMap:k,opaque:S.transparent===!1&&S.blending===ui&&S.alphaToCoverage===!1,alphaMap:X,alphaTest:le,alphaHash:ge,combine:S.combine,mapUv:Ge&&_(S.map.channel),aoMapUv:F&&_(S.aoMap.channel),lightMapUv:mt&&_(S.lightMap.channel),bumpMapUv:tt&&_(S.bumpMap.channel),normalMapUv:Qe&&_(S.normalMap.channel),displacementMapUv:Be&&_(S.displacementMap.channel),emissiveMapUv:ue&&_(S.emissiveMap.channel),metalnessMapUv:te&&_(S.metalnessMap.channel),roughnessMapUv:T&&_(S.roughnessMap.channel),anisotropyMapUv:xe&&_(S.anisotropyMap.channel),clearcoatMapUv:ae&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_e&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:K&&_(S.sheenRoughnessMap.channel),specularMapUv:ne&&_(S.specularMap.channel),specularColorMapUv:de&&_(S.specularColorMap.channel),specularIntensityMapUv:ye&&_(S.specularIntensityMap.channel),transmissionMapUv:I&&_(S.transmissionMap.channel),thicknessMapUv:Q&&_(S.thicknessMap.channel),alphaMapUv:X&&_(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Qe||v),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(Ge||X),fog:!!q,useFog:S.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:W,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:De,morphTextureStride:Ue,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:Ge&&S.map.isVideoTexture===!0&&pt.getTransfer(S.map.colorSpace)===gt,decodeVideoTextureEmissive:ue&&S.emissiveMap.isVideoTexture===!0&&pt.getTransfer(S.emissiveMap.colorSpace)===gt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ke,flipSided:S.side===Wt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:He&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(He&&S.extensions.multiDraw===!0||ce)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return et.vertexUv1s=u.has(1),et.vertexUv2s=u.has(2),et.vertexUv3s=u.has(3),u.clear(),et}function h(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)E.push(L),E.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(y(E,S),w(E,S),E.push(i.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function y(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function w(S,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),S.push(o.mask)}function M(S){const E=g[S.type];let L;if(E){const O=gn[E];L=pc.clone(O.uniforms)}else L=S.uniforms;return L}function P(S,E){let L;for(let O=0,z=l.length;O<z;O++){const q=l[O];if(q.cacheKey===E){L=q,++L.usedTimes;break}}return L===void 0&&(L=new bp(i,E,S,r),l.push(L)),L}function R(S){if(--S.usedTimes===0){const E=l.indexOf(S);l[E]=l[l.length-1],l.pop(),S.destroy()}}function A(S){c.remove(S)}function D(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:M,acquireProgram:P,releaseProgram:R,releaseShaderCache:A,programs:l,dispose:D}}function Dp(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Lp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Fa(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oa(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f,d,m,g,_,p){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:_,group:p},i[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=m,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=_,h.group=p),e++,h}function o(f,d,m,g,_,p){const h=a(f,d,m,g,_,p);m.transmission>0?n.push(h):m.transparent===!0?s.push(h):t.push(h)}function c(f,d,m,g,_,p){const h=a(f,d,m,g,_,p);m.transmission>0?n.unshift(h):m.transparent===!0?s.unshift(h):t.unshift(h)}function u(f,d){t.length>1&&t.sort(f||Lp),n.length>1&&n.sort(d||Fa),s.length>1&&s.sort(d||Fa)}function l(){for(let f=e,d=i.length;f<d;f++){const m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:l,sort:u}}function Ip(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Oa,i.set(n,[a])):s>=r.length?(a=new Oa,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Up(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new $e};break;case"SpotLight":t={position:new C,direction:new C,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function Np(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let Fp=0;function Op(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bp(i){const e=new Up,t=Np(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new C);const s=new C,r=new yt,a=new yt;function o(u){let l=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let m=0,g=0,_=0,p=0,h=0,y=0,w=0,M=0,P=0,R=0,A=0;u.sort(Op);for(let S=0,E=u.length;S<E;S++){const L=u[S],O=L.color,z=L.intensity,q=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)l+=O.r*z,f+=O.g*z,d+=O.b*z;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],z);A++}else if(L.isDirectionalLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const re=L.shadow,Y=t.get(L);Y.shadowIntensity=re.intensity,Y.shadowBias=re.bias,Y.shadowNormalBias=re.normalBias,Y.shadowRadius=re.radius,Y.shadowMapSize=re.mapSize,n.directionalShadow[m]=Y,n.directionalShadowMap[m]=$,n.directionalShadowMatrix[m]=L.shadow.matrix,y++}n.directional[m]=V,m++}else if(L.isSpotLight){const V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(O).multiplyScalar(z),V.distance=q,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[_]=V;const re=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,re.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[_]=re.matrix,L.castShadow){const Y=t.get(L);Y.shadowIntensity=re.intensity,Y.shadowBias=re.bias,Y.shadowNormalBias=re.normalBias,Y.shadowRadius=re.radius,Y.shadowMapSize=re.mapSize,n.spotShadow[_]=Y,n.spotShadowMap[_]=$,M++}_++}else if(L.isRectAreaLight){const V=e.get(L);V.color.copy(O).multiplyScalar(z),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[p]=V,p++}else if(L.isPointLight){const V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){const re=L.shadow,Y=t.get(L);Y.shadowIntensity=re.intensity,Y.shadowBias=re.bias,Y.shadowNormalBias=re.normalBias,Y.shadowRadius=re.radius,Y.shadowMapSize=re.mapSize,Y.shadowCameraNear=re.camera.near,Y.shadowCameraFar=re.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=V,g++}else if(L.isHemisphereLight){const V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(z),V.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[h]=V,h++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=f,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==m||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==p||D.hemiLength!==h||D.numDirectionalShadows!==y||D.numPointShadows!==w||D.numSpotShadows!==M||D.numSpotMaps!==P||D.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=p,n.point.length=g,n.hemi.length=h,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=M+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=A,D.directionalLength=m,D.pointLength=g,D.spotLength=_,D.rectAreaLength=p,D.hemiLength=h,D.numDirectionalShadows=y,D.numPointShadows=w,D.numSpotShadows=M,D.numSpotMaps=P,D.numLightProbes=A,n.version=Fp++)}function c(u,l){let f=0,d=0,m=0,g=0,_=0;const p=l.matrixWorldInverse;for(let h=0,y=u.length;h<y;h++){const w=u[h];if(w.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),f++}else if(w.isSpotLight){const M=n.spot[m];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),m++}else if(w.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),d++}else if(w.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:o,setupView:c,state:n}}function Ba(i){const e=new Bp(i),t=[],n=[];function s(l){u.camera=l,t.length=0,n.length=0}function r(l){t.push(l)}function a(l){n.push(l)}function o(){e.setup(t)}function c(l){e.setupView(t,l)}const u={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:u,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function zp(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Ba(i),e.set(s,[o])):r>=a.length?(o=new Ba(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const kp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gp=`uniform sampler2D shadow_pass;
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
}`;function Hp(i,e,t){let n=new _c;const s=new dt,r=new dt,a=new Et,o=new du({depthPacking:cl}),c=new fu,u={},l=t.maxTextureSize,f={[Ln]:Wt,[Wt]:Ln,[Ke]:Ke},d=new Bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new dt},radius:{value:4}},vertexShader:kp,fragmentShader:Gp}),m=d.clone();m.defines.HORIZONTAL_PASS=1;const g=new Rt;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new b(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ya;let h=this.type;this.render=function(R,A,D){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||R.length===0)return;const S=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Cn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const z=h!==wn&&this.type===wn,q=h===wn&&this.type!==wn;for(let $=0,V=R.length;$<V;$++){const re=R[$],Y=re.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",re,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const Me=Y.getFrameExtents();if(s.multiply(Me),r.copy(Y.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/Me.x),s.x=r.x*Me.x,Y.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/Me.y),s.y=r.y*Me.y,Y.mapSize.y=r.y)),Y.map===null||z===!0||q===!0){const De=this.type!==wn?{minFilter:Xt,magFilter:Xt}:{};Y.map!==null&&Y.map.dispose(),Y.map=new Xn(s.x,s.y,De),Y.map.texture.name=re.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const ve=Y.getViewportCount();for(let De=0;De<ve;De++){const Ue=Y.getViewport(De);a.set(r.x*Ue.x,r.y*Ue.y,r.x*Ue.z,r.y*Ue.w),O.viewport(a),Y.updateMatrices(re,De),n=Y.getFrustum(),M(A,D,Y.camera,re,this.type)}Y.isPointLightShadow!==!0&&this.type===wn&&y(Y,D),Y.needsUpdate=!1}h=this.type,p.needsUpdate=!1,i.setRenderTarget(S,E,L)};function y(R,A){const D=e.update(_);d.defines.VSM_SAMPLES!==R.blurSamples&&(d.defines.VSM_SAMPLES=R.blurSamples,m.defines.VSM_SAMPLES=R.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Xn(s.x,s.y)),d.uniforms.shadow_pass.value=R.map.texture,d.uniforms.resolution.value=R.mapSize,d.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(A,null,D,d,_,null),m.uniforms.shadow_pass.value=R.mapPass.texture,m.uniforms.resolution.value=R.mapSize,m.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(A,null,D,m,_,null)}function w(R,A,D,S){let E=null;const L=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)E=L;else if(E=D.isPointLight===!0?c:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const O=E.uuid,z=A.uuid;let q=u[O];q===void 0&&(q={},u[O]=q);let $=q[z];$===void 0&&($=E.clone(),q[z]=$,A.addEventListener("dispose",P)),E=$}if(E.visible=A.visible,E.wireframe=A.wireframe,S===wn?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:f[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,D.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const O=i.properties.get(E);O.light=D}return E}function M(R,A,D,S,E){if(R.visible===!1)return;if(R.layers.test(A.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&E===wn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);const z=e.update(R),q=R.material;if(Array.isArray(q)){const $=z.groups;for(let V=0,re=$.length;V<re;V++){const Y=$[V],Me=q[Y.materialIndex];if(Me&&Me.visible){const ve=w(R,Me,S,E);R.onBeforeShadow(i,R,A,D,z,ve,Y),i.renderBufferDirect(D,null,z,ve,R,Y),R.onAfterShadow(i,R,A,D,z,ve,Y)}}}else if(q.visible){const $=w(R,q,S,E);R.onBeforeShadow(i,R,A,D,z,$,null),i.renderBufferDirect(D,null,z,$,R,null),R.onAfterShadow(i,R,A,D,z,$,null)}}const O=R.children;for(let z=0,q=O.length;z<q;z++)M(O[z],A,D,S,E)}function P(R){R.target.removeEventListener("dispose",P);for(const D in u){const S=u[D],E=R.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const Vp={[zr]:kr,[Gr]:Wr,[Hr]:Xr,[Gi]:Vr,[kr]:zr,[Wr]:Gr,[Xr]:Hr,[Vr]:Gi};function Wp(i,e){function t(){let I=!1;const Q=new Et;let k=null;const X=new Et(0,0,0,0);return{setMask:function(le){k!==le&&!I&&(i.colorMask(le,le,le,le),k=le)},setLocked:function(le){I=le},setClear:function(le,ge,He,at,et){et===!0&&(le*=at,ge*=at,He*=at),Q.set(le,ge,He,at),X.equals(Q)===!1&&(i.clearColor(le,ge,He,at),X.copy(Q))},reset:function(){I=!1,k=null,X.set(-1,0,0,0)}}}function n(){let I=!1,Q=!1,k=null,X=null,le=null;return{setReversed:function(ge){if(Q!==ge){const He=e.get("EXT_clip_control");Q?He.clipControlEXT(He.LOWER_LEFT_EXT,He.ZERO_TO_ONE_EXT):He.clipControlEXT(He.LOWER_LEFT_EXT,He.NEGATIVE_ONE_TO_ONE_EXT);const at=le;le=null,this.setClear(at)}Q=ge},getReversed:function(){return Q},setTest:function(ge){ge?he(i.DEPTH_TEST):W(i.DEPTH_TEST)},setMask:function(ge){k!==ge&&!I&&(i.depthMask(ge),k=ge)},setFunc:function(ge){if(Q&&(ge=Vp[ge]),X!==ge){switch(ge){case zr:i.depthFunc(i.NEVER);break;case kr:i.depthFunc(i.ALWAYS);break;case Gr:i.depthFunc(i.LESS);break;case Gi:i.depthFunc(i.LEQUAL);break;case Hr:i.depthFunc(i.EQUAL);break;case Vr:i.depthFunc(i.GEQUAL);break;case Wr:i.depthFunc(i.GREATER);break;case Xr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}X=ge}},setLocked:function(ge){I=ge},setClear:function(ge){le!==ge&&(Q&&(ge=1-ge),i.clearDepth(ge),le=ge)},reset:function(){I=!1,k=null,X=null,le=null,Q=!1}}}function s(){let I=!1,Q=null,k=null,X=null,le=null,ge=null,He=null,at=null,et=null;return{setTest:function(be){I||(be?he(i.STENCIL_TEST):W(i.STENCIL_TEST))},setMask:function(be){Q!==be&&!I&&(i.stencilMask(be),Q=be)},setFunc:function(be,Oe,lt){(k!==be||X!==Oe||le!==lt)&&(i.stencilFunc(be,Oe,lt),k=be,X=Oe,le=lt)},setOp:function(be,Oe,lt){(ge!==be||He!==Oe||at!==lt)&&(i.stencilOp(be,Oe,lt),ge=be,He=Oe,at=lt)},setLocked:function(be){I=be},setClear:function(be){et!==be&&(i.clearStencil(be),et=be)},reset:function(){I=!1,Q=null,k=null,X=null,le=null,ge=null,He=null,at=null,et=null}}}const r=new t,a=new n,o=new s,c=new WeakMap,u=new WeakMap;let l={},f={},d=new WeakMap,m=[],g=null,_=!1,p=null,h=null,y=null,w=null,M=null,P=null,R=null,A=new $e(0,0,0),D=0,S=!1,E=null,L=null,O=null,z=null,q=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,re=0;const Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),V=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),V=re>=2);let Me=null,ve={};const De=i.getParameter(i.SCISSOR_BOX),Ue=i.getParameter(i.VIEWPORT),ze=new Et().fromArray(De),Z=new Et().fromArray(Ue);function fe(I,Q,k,X){const le=new Uint8Array(4),ge=i.createTexture();i.bindTexture(I,ge),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let He=0;He<k;He++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,X,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(Q+He,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return ge}const Se={};Se[i.TEXTURE_2D]=fe(i.TEXTURE_2D,i.TEXTURE_2D,1),Se[i.TEXTURE_CUBE_MAP]=fe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[i.TEXTURE_2D_ARRAY]=fe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Se[i.TEXTURE_3D]=fe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(i.DEPTH_TEST),a.setFunc(Gi),tt(!1),Qe(zo),he(i.CULL_FACE),F(Cn);function he(I){l[I]!==!0&&(i.enable(I),l[I]=!0)}function W(I){l[I]!==!1&&(i.disable(I),l[I]=!1)}function pe(I,Q){return f[I]!==Q?(i.bindFramebuffer(I,Q),f[I]=Q,I===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Q),I===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Q),!0):!1}function ce(I,Q){let k=m,X=!1;if(I){k=d.get(Q),k===void 0&&(k=[],d.set(Q,k));const le=I.textures;if(k.length!==le.length||k[0]!==i.COLOR_ATTACHMENT0){for(let ge=0,He=le.length;ge<He;ge++)k[ge]=i.COLOR_ATTACHMENT0+ge;k.length=le.length,X=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,X=!0);X&&i.drawBuffers(k)}function Ge(I){return g!==I?(i.useProgram(I),g=I,!0):!1}const Ne={[ri]:i.FUNC_ADD,[Uc]:i.FUNC_SUBTRACT,[Nc]:i.FUNC_REVERSE_SUBTRACT};Ne[Fc]=i.MIN,Ne[Oc]=i.MAX;const je={[Bc]:i.ZERO,[zc]:i.ONE,[kc]:i.SRC_COLOR,[Or]:i.SRC_ALPHA,[Yc]:i.SRC_ALPHA_SATURATE,[Wc]:i.DST_COLOR,[Hc]:i.DST_ALPHA,[Gc]:i.ONE_MINUS_SRC_COLOR,[Br]:i.ONE_MINUS_SRC_ALPHA,[Xc]:i.ONE_MINUS_DST_COLOR,[Vc]:i.ONE_MINUS_DST_ALPHA,[qc]:i.CONSTANT_COLOR,[Zc]:i.ONE_MINUS_CONSTANT_COLOR,[Kc]:i.CONSTANT_ALPHA,[$c]:i.ONE_MINUS_CONSTANT_ALPHA};function F(I,Q,k,X,le,ge,He,at,et,be){if(I===Cn){_===!0&&(W(i.BLEND),_=!1);return}if(_===!1&&(he(i.BLEND),_=!0),I!==Ic){if(I!==p||be!==S){if((h!==ri||M!==ri)&&(i.blendEquation(i.FUNC_ADD),h=ri,M=ri),be)switch(I){case ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.ONE,i.ONE);break;case ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Go:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ko:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Go:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}y=null,w=null,P=null,R=null,A.set(0,0,0),D=0,p=I,S=be}return}le=le||Q,ge=ge||k,He=He||X,(Q!==h||le!==M)&&(i.blendEquationSeparate(Ne[Q],Ne[le]),h=Q,M=le),(k!==y||X!==w||ge!==P||He!==R)&&(i.blendFuncSeparate(je[k],je[X],je[ge],je[He]),y=k,w=X,P=ge,R=He),(at.equals(A)===!1||et!==D)&&(i.blendColor(at.r,at.g,at.b,et),A.copy(at),D=et),p=I,S=!1}function mt(I,Q){I.side===Ke?W(i.CULL_FACE):he(i.CULL_FACE);let k=I.side===Wt;Q&&(k=!k),tt(k),I.blending===ui&&I.transparent===!1?F(Cn):F(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const X=I.stencilWrite;o.setTest(X),X&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ue(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):W(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(I){E!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),E=I)}function Qe(I){I!==Pc?(he(i.CULL_FACE),I!==L&&(I===zo?i.cullFace(i.BACK):I===Dc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):W(i.CULL_FACE),L=I}function Be(I){I!==O&&(V&&i.lineWidth(I),O=I)}function ue(I,Q,k){I?(he(i.POLYGON_OFFSET_FILL),(z!==Q||q!==k)&&(i.polygonOffset(Q,k),z=Q,q=k)):W(i.POLYGON_OFFSET_FILL)}function te(I){I?he(i.SCISSOR_TEST):W(i.SCISSOR_TEST)}function T(I){I===void 0&&(I=i.TEXTURE0+$-1),Me!==I&&(i.activeTexture(I),Me=I)}function v(I,Q,k){k===void 0&&(Me===null?k=i.TEXTURE0+$-1:k=Me);let X=ve[k];X===void 0&&(X={type:void 0,texture:void 0},ve[k]=X),(X.type!==I||X.texture!==Q)&&(Me!==k&&(i.activeTexture(k),Me=k),i.bindTexture(I,Q||Se[I]),X.type=I,X.texture=Q)}function U(){const I=ve[Me];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ee(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ae(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ye(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ie(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _e(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Fe(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ke(I){ze.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ze.copy(I))}function K(I){Z.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Z.copy(I))}function ne(I,Q){let k=u.get(Q);k===void 0&&(k=new WeakMap,u.set(Q,k));let X=k.get(I);X===void 0&&(X=i.getUniformBlockIndex(Q,I.name),k.set(I,X))}function de(I,Q){const X=u.get(Q).get(I);c.get(Q)!==X&&(i.uniformBlockBinding(Q,X,I.__bindingPointIndex),c.set(Q,X))}function ye(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Me=null,ve={},f={},d=new WeakMap,m=[],g=null,_=!1,p=null,h=null,y=null,w=null,M=null,P=null,R=null,A=new $e(0,0,0),D=0,S=!1,E=null,L=null,O=null,z=null,q=null,ze.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:W,bindFramebuffer:pe,drawBuffers:ce,useProgram:Ge,setBlending:F,setMaterial:mt,setFlipSided:tt,setCullFace:Qe,setLineWidth:Be,setPolygonOffset:ue,setScissorTest:te,activeTexture:T,bindTexture:v,unbindTexture:U,compressedTexImage2D:ee,compressedTexImage3D:oe,texImage2D:_e,texImage3D:Fe,updateUBOMapping:ne,uniformBlockBinding:de,texStorage2D:Ye,texStorage3D:ie,texSubImage2D:J,texSubImage3D:Re,compressedTexSubImage2D:xe,compressedTexSubImage3D:ae,scissor:ke,viewport:K,reset:ye}}function Xp(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new dt,l=new WeakMap;let f;const d=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,v){return m?new OffscreenCanvas(T,v):ms("canvas")}function _(T,v,U){let ee=1;const oe=te(T);if((oe.width>U||oe.height>U)&&(ee=U/Math.max(oe.width,oe.height)),ee<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const J=Math.floor(ee*oe.width),Re=Math.floor(ee*oe.height);f===void 0&&(f=g(J,Re));const xe=v?g(J,Re):f;return xe.width=J,xe.height=Re,xe.getContext("2d").drawImage(T,0,0,J,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+J+"x"+Re+")."),xe}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),T;return T}function p(T){return T.generateMipmaps}function h(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,v,U,ee,oe=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=v;if(v===i.RED&&(U===i.FLOAT&&(J=i.R32F),U===i.HALF_FLOAT&&(J=i.R16F),U===i.UNSIGNED_BYTE&&(J=i.R8)),v===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(J=i.R8UI),U===i.UNSIGNED_SHORT&&(J=i.R16UI),U===i.UNSIGNED_INT&&(J=i.R32UI),U===i.BYTE&&(J=i.R8I),U===i.SHORT&&(J=i.R16I),U===i.INT&&(J=i.R32I)),v===i.RG&&(U===i.FLOAT&&(J=i.RG32F),U===i.HALF_FLOAT&&(J=i.RG16F),U===i.UNSIGNED_BYTE&&(J=i.RG8)),v===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(J=i.RG8UI),U===i.UNSIGNED_SHORT&&(J=i.RG16UI),U===i.UNSIGNED_INT&&(J=i.RG32UI),U===i.BYTE&&(J=i.RG8I),U===i.SHORT&&(J=i.RG16I),U===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(J=i.RGB8UI),U===i.UNSIGNED_SHORT&&(J=i.RGB16UI),U===i.UNSIGNED_INT&&(J=i.RGB32UI),U===i.BYTE&&(J=i.RGB8I),U===i.SHORT&&(J=i.RGB16I),U===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),U===i.UNSIGNED_INT&&(J=i.RGBA32UI),U===i.BYTE&&(J=i.RGBA8I),U===i.SHORT&&(J=i.RGBA16I),U===i.INT&&(J=i.RGBA32I)),v===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),v===i.RGBA){const Re=oe?$s:pt.getTransfer(ee);U===i.FLOAT&&(J=i.RGBA32F),U===i.HALF_FLOAT&&(J=i.RGBA16F),U===i.UNSIGNED_BYTE&&(J=Re===gt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function M(T,v){let U;return T?v===null||v===di||v===Wi?U=i.DEPTH24_STENCIL8:v===vn?U=i.DEPTH32F_STENCIL8:v===hs&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===di||v===Wi?U=i.DEPTH_COMPONENT24:v===vn?U=i.DEPTH_COMPONENT32F:v===hs&&(U=i.DEPTH_COMPONENT16),U}function P(T,v){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==Xt&&T.minFilter!==_n?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function R(T){const v=T.target;v.removeEventListener("dispose",R),D(v),v.isVideoTexture&&l.delete(v)}function A(T){const v=T.target;v.removeEventListener("dispose",A),E(v)}function D(T){const v=n.get(T);if(v.__webglInit===void 0)return;const U=T.source,ee=d.get(U);if(ee){const oe=ee[v.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(T),Object.keys(ee).length===0&&d.delete(U)}n.remove(T)}function S(T){const v=n.get(T);i.deleteTexture(v.__webglTexture);const U=T.source,ee=d.get(U);delete ee[v.__cacheKey],a.memory.textures--}function E(T){const v=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(v.__webglFramebuffer[ee]))for(let oe=0;oe<v.__webglFramebuffer[ee].length;oe++)i.deleteFramebuffer(v.__webglFramebuffer[ee][oe]);else i.deleteFramebuffer(v.__webglFramebuffer[ee]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[ee])}else{if(Array.isArray(v.__webglFramebuffer))for(let ee=0;ee<v.__webglFramebuffer.length;ee++)i.deleteFramebuffer(v.__webglFramebuffer[ee]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let ee=0;ee<v.__webglColorRenderbuffer.length;ee++)v.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[ee]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const U=T.textures;for(let ee=0,oe=U.length;ee<oe;ee++){const J=n.get(U[ee]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),a.memory.textures--),n.remove(U[ee])}n.remove(T)}let L=0;function O(){L=0}function z(){const T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function q(T){const v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function $(T,v){const U=n.get(T);if(T.isVideoTexture&&Be(T),T.isRenderTargetTexture===!1&&T.version>0&&U.__version!==T.version){const ee=T.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(U,T,v);return}}t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+v)}function V(T,v){const U=n.get(T);if(T.version>0&&U.__version!==T.version){Z(U,T,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+v)}function re(T,v){const U=n.get(T);if(T.version>0&&U.__version!==T.version){Z(U,T,v);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+v)}function Y(T,v){const U=n.get(T);if(T.version>0&&U.__version!==T.version){fe(U,T,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+v)}const Me={[fs]:i.REPEAT,[ci]:i.CLAMP_TO_EDGE,[Zr]:i.MIRRORED_REPEAT},ve={[Xt]:i.NEAREST,[ol]:i.NEAREST_MIPMAP_NEAREST,[xs]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[sr]:i.LINEAR_MIPMAP_NEAREST,[li]:i.LINEAR_MIPMAP_LINEAR},De={[dl]:i.NEVER,[_l]:i.ALWAYS,[fl]:i.LESS,[sc]:i.LEQUAL,[hl]:i.EQUAL,[gl]:i.GEQUAL,[pl]:i.GREATER,[ml]:i.NOTEQUAL};function Ue(T,v){if(v.type===vn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===_n||v.magFilter===sr||v.magFilter===xs||v.magFilter===li||v.minFilter===_n||v.minFilter===sr||v.minFilter===xs||v.minFilter===li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Me[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Me[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Me[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ve[v.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ve[v.minFilter]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,De[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xt||v.minFilter!==xs&&v.minFilter!==li||v.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ze(T,v){let U=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",R));const ee=v.source;let oe=d.get(ee);oe===void 0&&(oe={},d.set(ee,oe));const J=q(v);if(J!==T.__cacheKey){oe[J]===void 0&&(oe[J]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),oe[J].usedTimes++;const Re=oe[T.__cacheKey];Re!==void 0&&(oe[T.__cacheKey].usedTimes--,Re.usedTimes===0&&S(v)),T.__cacheKey=J,T.__webglTexture=oe[J].texture}return U}function Z(T,v,U){let ee=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(ee=i.TEXTURE_3D);const oe=ze(T,v),J=v.source;t.bindTexture(ee,T.__webglTexture,i.TEXTURE0+U);const Re=n.get(J);if(J.version!==Re.__version||oe===!0){t.activeTexture(i.TEXTURE0+U);const xe=pt.getPrimaries(pt.workingColorSpace),ae=v.colorSpace===Wn?null:pt.getPrimaries(v.colorSpace),Ye=v.colorSpace===Wn||xe===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ie=_(v.image,!1,s.maxTextureSize);ie=ue(v,ie);const _e=r.convert(v.format,v.colorSpace),Fe=r.convert(v.type);let ke=w(v.internalFormat,_e,Fe,v.colorSpace,v.isVideoTexture);Ue(ee,v);let K;const ne=v.mipmaps,de=v.isVideoTexture!==!0,ye=Re.__version===void 0||oe===!0,I=J.dataReady,Q=P(v,ie);if(v.isDepthTexture)ke=M(v.format===Xi,v.type),ye&&(de?t.texStorage2D(i.TEXTURE_2D,1,ke,ie.width,ie.height):t.texImage2D(i.TEXTURE_2D,0,ke,ie.width,ie.height,0,_e,Fe,null));else if(v.isDataTexture)if(ne.length>0){de&&ye&&t.texStorage2D(i.TEXTURE_2D,Q,ke,ne[0].width,ne[0].height);for(let k=0,X=ne.length;k<X;k++)K=ne[k],de?I&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,K.width,K.height,_e,Fe,K.data):t.texImage2D(i.TEXTURE_2D,k,ke,K.width,K.height,0,_e,Fe,K.data);v.generateMipmaps=!1}else de?(ye&&t.texStorage2D(i.TEXTURE_2D,Q,ke,ie.width,ie.height),I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ie.width,ie.height,_e,Fe,ie.data)):t.texImage2D(i.TEXTURE_2D,0,ke,ie.width,ie.height,0,_e,Fe,ie.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){de&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Q,ke,ne[0].width,ne[0].height,ie.depth);for(let k=0,X=ne.length;k<X;k++)if(K=ne[k],v.format!==fn)if(_e!==null)if(de){if(I)if(v.layerUpdates.size>0){const le=pa(K.width,K.height,v.format,v.type);for(const ge of v.layerUpdates){const He=K.data.subarray(ge*le/K.data.BYTES_PER_ELEMENT,(ge+1)*le/K.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,ge,K.width,K.height,1,_e,He)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,K.width,K.height,ie.depth,_e,K.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,ke,K.width,K.height,ie.depth,0,K.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?I&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,K.width,K.height,ie.depth,_e,Fe,K.data):t.texImage3D(i.TEXTURE_2D_ARRAY,k,ke,K.width,K.height,ie.depth,0,_e,Fe,K.data)}else{de&&ye&&t.texStorage2D(i.TEXTURE_2D,Q,ke,ne[0].width,ne[0].height);for(let k=0,X=ne.length;k<X;k++)K=ne[k],v.format!==fn?_e!==null?de?I&&t.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,K.width,K.height,_e,K.data):t.compressedTexImage2D(i.TEXTURE_2D,k,ke,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?I&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,K.width,K.height,_e,Fe,K.data):t.texImage2D(i.TEXTURE_2D,k,ke,K.width,K.height,0,_e,Fe,K.data)}else if(v.isDataArrayTexture)if(de){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Q,ke,ie.width,ie.height,ie.depth),I)if(v.layerUpdates.size>0){const k=pa(ie.width,ie.height,v.format,v.type);for(const X of v.layerUpdates){const le=ie.data.subarray(X*k/ie.data.BYTES_PER_ELEMENT,(X+1)*k/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,ie.width,ie.height,1,_e,Fe,le)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,_e,Fe,ie.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,ie.width,ie.height,ie.depth,0,_e,Fe,ie.data);else if(v.isData3DTexture)de?(ye&&t.texStorage3D(i.TEXTURE_3D,Q,ke,ie.width,ie.height,ie.depth),I&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,_e,Fe,ie.data)):t.texImage3D(i.TEXTURE_3D,0,ke,ie.width,ie.height,ie.depth,0,_e,Fe,ie.data);else if(v.isFramebufferTexture){if(ye)if(de)t.texStorage2D(i.TEXTURE_2D,Q,ke,ie.width,ie.height);else{let k=ie.width,X=ie.height;for(let le=0;le<Q;le++)t.texImage2D(i.TEXTURE_2D,le,ke,k,X,0,_e,Fe,null),k>>=1,X>>=1}}else if(ne.length>0){if(de&&ye){const k=te(ne[0]);t.texStorage2D(i.TEXTURE_2D,Q,ke,k.width,k.height)}for(let k=0,X=ne.length;k<X;k++)K=ne[k],de?I&&t.texSubImage2D(i.TEXTURE_2D,k,0,0,_e,Fe,K):t.texImage2D(i.TEXTURE_2D,k,ke,_e,Fe,K);v.generateMipmaps=!1}else if(de){if(ye){const k=te(ie);t.texStorage2D(i.TEXTURE_2D,Q,ke,k.width,k.height)}I&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,_e,Fe,ie)}else t.texImage2D(i.TEXTURE_2D,0,ke,_e,Fe,ie);p(v)&&h(ee),Re.__version=J.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function fe(T,v,U){if(v.image.length!==6)return;const ee=ze(T,v),oe=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+U);const J=n.get(oe);if(oe.version!==J.__version||ee===!0){t.activeTexture(i.TEXTURE0+U);const Re=pt.getPrimaries(pt.workingColorSpace),xe=v.colorSpace===Wn?null:pt.getPrimaries(v.colorSpace),ae=v.colorSpace===Wn||Re===xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);const Ye=v.isCompressedTexture||v.image[0].isCompressedTexture,ie=v.image[0]&&v.image[0].isDataTexture,_e=[];for(let X=0;X<6;X++)!Ye&&!ie?_e[X]=_(v.image[X],!0,s.maxCubemapSize):_e[X]=ie?v.image[X].image:v.image[X],_e[X]=ue(v,_e[X]);const Fe=_e[0],ke=r.convert(v.format,v.colorSpace),K=r.convert(v.type),ne=w(v.internalFormat,ke,K,v.colorSpace),de=v.isVideoTexture!==!0,ye=J.__version===void 0||ee===!0,I=oe.dataReady;let Q=P(v,Fe);Ue(i.TEXTURE_CUBE_MAP,v);let k;if(Ye){de&&ye&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Q,ne,Fe.width,Fe.height);for(let X=0;X<6;X++){k=_e[X].mipmaps;for(let le=0;le<k.length;le++){const ge=k[le];v.format!==fn?ke!==null?de?I&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,le,0,0,ge.width,ge.height,ke,ge.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,le,ne,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,le,0,0,ge.width,ge.height,ke,K,ge.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,le,ne,ge.width,ge.height,0,ke,K,ge.data)}}}else{if(k=v.mipmaps,de&&ye){k.length>0&&Q++;const X=te(_e[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Q,ne,X.width,X.height)}for(let X=0;X<6;X++)if(ie){de?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,_e[X].width,_e[X].height,ke,K,_e[X].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,ne,_e[X].width,_e[X].height,0,ke,K,_e[X].data);for(let le=0;le<k.length;le++){const He=k[le].image[X].image;de?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,le+1,0,0,He.width,He.height,ke,K,He.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,le+1,ne,He.width,He.height,0,ke,K,He.data)}}else{de?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ke,K,_e[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,ne,ke,K,_e[X]);for(let le=0;le<k.length;le++){const ge=k[le];de?I&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,le+1,0,0,ke,K,ge.image[X]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+X,le+1,ne,ke,K,ge.image[X])}}}p(v)&&h(i.TEXTURE_CUBE_MAP),J.__version=oe.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Se(T,v,U,ee,oe,J){const Re=r.convert(U.format,U.colorSpace),xe=r.convert(U.type),ae=w(U.internalFormat,Re,xe,U.colorSpace),Ye=n.get(v),ie=n.get(U);if(ie.__renderTarget=v,!Ye.__hasExternalTextures){const _e=Math.max(1,v.width>>J),Fe=Math.max(1,v.height>>J);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,J,ae,_e,Fe,v.depth,0,Re,xe,null):t.texImage2D(oe,J,ae,_e,Fe,0,Re,xe,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),Qe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,oe,ie.__webglTexture,0,tt(v)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,oe,ie.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function he(T,v,U){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){const ee=v.depthTexture,oe=ee&&ee.isDepthTexture?ee.type:null,J=M(v.stencilBuffer,oe),Re=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=tt(v);Qe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xe,J,v.width,v.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,xe,J,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,J,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,T)}else{const ee=v.textures;for(let oe=0;oe<ee.length;oe++){const J=ee[oe],Re=r.convert(J.format,J.colorSpace),xe=r.convert(J.type),ae=w(J.internalFormat,Re,xe,J.colorSpace),Ye=tt(v);U&&Qe(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ye,ae,v.width,v.height):Qe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ye,ae,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ae,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function W(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(v.depthTexture);ee.__renderTarget=v,(!ee.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),$(v.depthTexture,0);const oe=ee.__webglTexture,J=tt(v);if(v.depthTexture.format===zi)Qe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,oe,0);else if(v.depthTexture.format===Xi)Qe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function pe(T){const v=n.get(T),U=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){const ee=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),ee){const oe=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,ee.removeEventListener("dispose",oe)};ee.addEventListener("dispose",oe),v.__depthDisposeCallback=oe}v.__boundDepthTexture=ee}if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");W(v.__webglFramebuffer,T)}else if(U){v.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[ee]),v.__webglDepthbuffer[ee]===void 0)v.__webglDepthbuffer[ee]=i.createRenderbuffer(),he(v.__webglDepthbuffer[ee],T,!1);else{const oe=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=v.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,J)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),he(v.__webglDepthbuffer,T,!1);else{const ee=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,oe),i.framebufferRenderbuffer(i.FRAMEBUFFER,ee,i.RENDERBUFFER,oe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(T,v,U){const ee=n.get(T);v!==void 0&&Se(ee.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&pe(T)}function Ge(T){const v=T.texture,U=n.get(T),ee=n.get(v);T.addEventListener("dispose",A);const oe=T.textures,J=T.isWebGLCubeRenderTarget===!0,Re=oe.length>1;if(Re||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=v.version,a.memory.textures++),J){U.__webglFramebuffer=[];for(let xe=0;xe<6;xe++)if(v.mipmaps&&v.mipmaps.length>0){U.__webglFramebuffer[xe]=[];for(let ae=0;ae<v.mipmaps.length;ae++)U.__webglFramebuffer[xe][ae]=i.createFramebuffer()}else U.__webglFramebuffer[xe]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){U.__webglFramebuffer=[];for(let xe=0;xe<v.mipmaps.length;xe++)U.__webglFramebuffer[xe]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(Re)for(let xe=0,ae=oe.length;xe<ae;xe++){const Ye=n.get(oe[xe]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Qe(T)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let xe=0;xe<oe.length;xe++){const ae=oe[xe];U.__webglColorRenderbuffer[xe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[xe]);const Ye=r.convert(ae.format,ae.colorSpace),ie=r.convert(ae.type),_e=w(ae.internalFormat,Ye,ie,ae.colorSpace,T.isXRRenderTarget===!0),Fe=tt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe,_e,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xe,i.RENDERBUFFER,U.__webglColorRenderbuffer[xe])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),he(U.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),Ue(i.TEXTURE_CUBE_MAP,v);for(let xe=0;xe<6;xe++)if(v.mipmaps&&v.mipmaps.length>0)for(let ae=0;ae<v.mipmaps.length;ae++)Se(U.__webglFramebuffer[xe][ae],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,ae);else Se(U.__webglFramebuffer[xe],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0);p(v)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let xe=0,ae=oe.length;xe<ae;xe++){const Ye=oe[xe],ie=n.get(Ye);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture),Ue(i.TEXTURE_2D,Ye),Se(U.__webglFramebuffer,T,Ye,i.COLOR_ATTACHMENT0+xe,i.TEXTURE_2D,0),p(Ye)&&h(i.TEXTURE_2D)}t.unbindTexture()}else{let xe=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(xe=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(xe,ee.__webglTexture),Ue(xe,v),v.mipmaps&&v.mipmaps.length>0)for(let ae=0;ae<v.mipmaps.length;ae++)Se(U.__webglFramebuffer[ae],T,v,i.COLOR_ATTACHMENT0,xe,ae);else Se(U.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,xe,0);p(v)&&h(xe),t.unbindTexture()}T.depthBuffer&&pe(T)}function Ne(T){const v=T.textures;for(let U=0,ee=v.length;U<ee;U++){const oe=v[U];if(p(oe)){const J=y(T),Re=n.get(oe).__webglTexture;t.bindTexture(J,Re),h(J),t.unbindTexture()}}}const je=[],F=[];function mt(T){if(T.samples>0){if(Qe(T)===!1){const v=T.textures,U=T.width,ee=T.height;let oe=i.COLOR_BUFFER_BIT;const J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(T),xe=v.length>1;if(xe)for(let ae=0;ae<v.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let ae=0;ae<v.length;ae++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),xe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ae]);const Ye=n.get(v[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ye,0)}i.blitFramebuffer(0,0,U,ee,0,0,U,ee,oe,i.NEAREST),c===!0&&(je.length=0,F.length=0,je.push(i.COLOR_ATTACHMENT0+ae),T.depthBuffer&&T.resolveDepthBuffer===!1&&(je.push(J),F.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xe)for(let ae=0;ae<v.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,Re.__webglColorRenderbuffer[ae]);const Ye=n.get(v[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,Ye,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function tt(T){return Math.min(s.maxSamples,T.samples)}function Qe(T){const v=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Be(T){const v=a.render.frame;l.get(T)!==v&&(l.set(T,v),T.update())}function ue(T,v){const U=T.colorSpace,ee=T.format,oe=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||U!==fi&&U!==Wn&&(pt.getTransfer(U)===gt?(ee!==fn||oe!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),v}function te(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(u.width=T.naturalWidth||T.width,u.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(u.width=T.displayWidth,u.height=T.displayHeight):(u.width=T.width,u.height=T.height),u}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=V,this.setTexture3D=re,this.setTextureCube=Y,this.rebindTextures=ce,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=Ne,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Qe}function Yp(i,e){function t(n,s=Wn){let r;const a=pt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===Ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ja)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ka)return i.BYTE;if(n===$a)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===Ao)return i.INT;if(n===di)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===Ja)return i.ALPHA;if(n===Qa)return i.RGB;if(n===fn)return i.RGBA;if(n===ec)return i.LUMINANCE;if(n===tc)return i.LUMINANCE_ALPHA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Po)return i.RED;if(n===Do)return i.RED_INTEGER;if(n===nc)return i.RG;if(n===Lo)return i.RG_INTEGER;if(n===Io)return i.RGBA_INTEGER;if(n===Ws||n===Xs||n===Ys||n===qs)if(a===gt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ws)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ws)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Kr||n===$r||n===jr||n===Jr)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Kr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$r)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qr||n===eo||n===to)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qr||n===eo)return a===gt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===to)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===oo||n===ao||n===co||n===lo||n===uo||n===fo||n===ho||n===po||n===mo||n===go)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===oo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ao)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===co)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ho)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return a===gt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zs||n===_o||n===vo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zs)return a===gt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_o)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ic||n===xo||n===Mo||n===So)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zs)return r.COMPRESSED_RED_RGTC1_EXT;if(n===xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===So)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Wi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const qp={type:"move"};class Dr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new it,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new it,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new it,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const _ of e.hand.values()){const p=t.getJointPose(_,n),h=this._getHandJoint(u,_);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const l=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=l.position.distanceTo(f.position),m=.02,g=.005;u.inputState.pinching&&d>m+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=m-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new it;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Zp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kp=`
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

}`;class $p{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Ot,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Bt({vertexShader:Zp,fragmentShader:Kp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new b(new St(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jp extends Zi{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,u=null,l=null,f=null,d=null,m=null,g=null;const _=new $p,p=t.getContextAttributes();let h=null,y=null;const w=[],M=[],P=new dt;let R=null;const A=new an;A.viewport=new Et;const D=new an;D.viewport=new Et;const S=[A,D],E=new _u;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let fe=w[Z];return fe===void 0&&(fe=new Dr,w[Z]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(Z){let fe=w[Z];return fe===void 0&&(fe=new Dr,w[Z]=fe),fe.getGripSpace()},this.getHand=function(Z){let fe=w[Z];return fe===void 0&&(fe=new Dr,w[Z]=fe),fe.getHandSpace()};function z(Z){const fe=M.indexOf(Z.inputSource);if(fe===-1)return;const Se=w[fe];Se!==void 0&&(Se.update(Z.inputSource,Z.frame,u||a),Se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function q(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",$);for(let Z=0;Z<w.length;Z++){const fe=M[Z];fe!==null&&(M[Z]=null,w[Z].disconnect(fe))}L=null,O=null,_.reset(),e.setRenderTarget(h),m=null,d=null,f=null,s=null,y=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(Z){u=Z},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(h=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",$),p.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(P),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let Se=null,he=null,W=null;p.depth&&(W=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=p.stencil?Xi:zi,he=p.stencil?Wi:di);const pe={colorFormat:t.RGBA8,depthFormat:W,scaleFactor:r};f=new XRWebGLBinding(s,t),d=f.createProjectionLayer(pe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Xn(d.textureWidth,d.textureHeight,{format:fn,type:In,depthTexture:new vc(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Se),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Xn(m.framebufferWidth,m.framebufferHeight,{format:fn,type:In,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}y.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await s.requestReferenceSpace(o),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Z){for(let fe=0;fe<Z.removed.length;fe++){const Se=Z.removed[fe],he=M.indexOf(Se);he>=0&&(M[he]=null,w[he].disconnect(Se))}for(let fe=0;fe<Z.added.length;fe++){const Se=Z.added[fe];let he=M.indexOf(Se);if(he===-1){for(let pe=0;pe<w.length;pe++)if(pe>=M.length){M.push(Se),he=pe;break}else if(M[pe]===null){M[pe]=Se,he=pe;break}if(he===-1)break}const W=w[he];W&&W.connect(Se)}}const V=new C,re=new C;function Y(Z,fe,Se){V.setFromMatrixPosition(fe.matrixWorld),re.setFromMatrixPosition(Se.matrixWorld);const he=V.distanceTo(re),W=fe.projectionMatrix.elements,pe=Se.projectionMatrix.elements,ce=W[14]/(W[10]-1),Ge=W[14]/(W[10]+1),Ne=(W[9]+1)/W[5],je=(W[9]-1)/W[5],F=(W[8]-1)/W[0],mt=(pe[8]+1)/pe[0],tt=ce*F,Qe=ce*mt,Be=he/(-F+mt),ue=Be*-F;if(fe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(ue),Z.translateZ(Be),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),W[10]===-1)Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const te=ce+Be,T=Ge+Be,v=tt-ue,U=Qe+(he-ue),ee=Ne*Ge/T*te,oe=je*Ge/T*te;Z.projectionMatrix.makePerspective(v,U,ee,oe,te,T),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function Me(Z,fe){fe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(fe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let fe=Z.near,Se=Z.far;_.texture!==null&&(_.depthNear>0&&(fe=_.depthNear),_.depthFar>0&&(Se=_.depthFar)),E.near=D.near=A.near=fe,E.far=D.far=A.far=Se,(L!==E.near||O!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,O=E.far),A.layers.mask=Z.layers.mask|2,D.layers.mask=Z.layers.mask|4,E.layers.mask=A.layers.mask|D.layers.mask;const he=Z.parent,W=E.cameras;Me(E,he);for(let pe=0;pe<W.length;pe++)Me(W[pe],he);W.length===2?Y(E,A,D):E.projectionMatrix.copy(A.projectionMatrix),ve(Z,E,he)};function ve(Z,fe,Se){Se===null?Z.matrix.copy(fe.matrixWorld):(Z.matrix.copy(Se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(fe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(fe.projectionMatrix),Z.projectionMatrixInverse.copy(fe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ps*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&m===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Z)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(E)};let De=null;function Ue(Z,fe){if(l=fe.getViewerPose(u||a),g=fe,l!==null){const Se=l.views;m!==null&&(e.setRenderTargetFramebuffer(y,m.framebuffer),e.setRenderTarget(y));let he=!1;Se.length!==E.cameras.length&&(E.cameras.length=0,he=!0);for(let pe=0;pe<Se.length;pe++){const ce=Se[pe];let Ge=null;if(m!==null)Ge=m.getViewport(ce);else{const je=f.getViewSubImage(d,ce);Ge=je.viewport,pe===0&&(e.setRenderTargetTextures(y,je.colorTexture,d.ignoreDepthValues?void 0:je.depthStencilTexture),e.setRenderTarget(y))}let Ne=S[pe];Ne===void 0&&(Ne=new an,Ne.layers.enable(pe),Ne.viewport=new Et,S[pe]=Ne),Ne.matrix.fromArray(ce.transform.matrix),Ne.matrix.decompose(Ne.position,Ne.quaternion,Ne.scale),Ne.projectionMatrix.fromArray(ce.projectionMatrix),Ne.projectionMatrixInverse.copy(Ne.projectionMatrix).invert(),Ne.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),pe===0&&(E.matrix.copy(Ne.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),he===!0&&E.cameras.push(Ne)}const W=s.enabledFeatures;if(W&&W.includes("depth-sensing")){const pe=f.getDepthInformation(Se[0]);pe&&pe.isValid&&pe.texture&&_.init(e,pe,s.renderState)}}for(let Se=0;Se<w.length;Se++){const he=M[Se],W=w[Se];he!==null&&W!==void 0&&W.update(he,fe,u||a)}De&&De(Z,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),g=null}const ze=new Sc;ze.setAnimationLoop(Ue),this.setAnimationLoop=function(Z){De=Z},this.dispose=function(){}}}const ti=new Un,Jp=new yt;function Qp(i,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function n(p,h){h.color.getRGB(p.fogColor.value,hc(i)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function s(p,h,y,w,M){h.isMeshBasicMaterial||h.isMeshLambertMaterial?r(p,h):h.isMeshToonMaterial?(r(p,h),f(p,h)):h.isMeshPhongMaterial?(r(p,h),l(p,h)):h.isMeshStandardMaterial?(r(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,M)):h.isMeshMatcapMaterial?(r(p,h),g(p,h)):h.isMeshDepthMaterial?r(p,h):h.isMeshDistanceMaterial?(r(p,h),_(p,h)):h.isMeshNormalMaterial?r(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,y,w):h.isSpriteMaterial?u(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function r(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===Wt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===Wt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const y=e.get(h),w=y.envMap,M=y.envMapRotation;w&&(p.envMap.value=w,ti.copy(M),ti.x*=-1,ti.y*=-1,ti.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),p.envMapRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(ti)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,y,w){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*y,p.scale.value=w*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function l(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,y){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Wt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function _(p,h){const y=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function em(i,e,t,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,w){const M=w.program;n.uniformBlockBinding(y,M)}function u(y,w){let M=s[y.id];M===void 0&&(g(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",p));const P=w.program;n.updateUBOMapping(y,P);const R=e.render.frame;r[y.id]!==R&&(d(y),r[y.id]=R)}function l(y){const w=f();y.__bindingPointIndex=w;const M=i.createBuffer(),P=y.__size,R=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,M),M}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const w=s[y.id],M=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let R=0,A=M.length;R<A;R++){const D=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,E=D.length;S<E;S++){const L=D[S];if(m(L,R,S,P)===!0){const O=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let q=0;for(let $=0;$<z.length;$++){const V=z[$],re=_(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,O+q,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,q),q+=re.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,w,M,P){const R=y.value,A=w+"_"+M;if(P[A]===void 0)return typeof R=="number"||typeof R=="boolean"?P[A]=R:P[A]=R.clone(),!0;{const D=P[A];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return P[A]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(y){const w=y.uniforms;let M=0;const P=16;for(let A=0,D=w.length;A<D;A++){const S=Array.isArray(w[A])?w[A]:[w[A]];for(let E=0,L=S.length;E<L;E++){const O=S[E],z=Array.isArray(O.value)?O.value:[O.value];for(let q=0,$=z.length;q<$;q++){const V=z[q],re=_(V),Y=M%P,Me=Y%re.boundary,ve=Y+Me;M+=Me,ve!==0&&P-ve<re.storage&&(M+=P-ve),O.__data=new Float32Array(re.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=re.storage}}}const R=M%P;return R>0&&(M+=P-R),y.__size=M,y.__cache={},this}function _(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function p(y){const w=y.target;w.removeEventListener("dispose",p);const M=a.indexOf(w.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function h(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:u,dispose:h}}class tm{constructor(e={}){const{canvas:t=Ul(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;const g=new Uint32Array(4),_=new Int32Array(4);let p=null,h=null;const y=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Qt,this.toneMapping=Pn,this.toneMappingExposure=1;const M=this;let P=!1,R=0,A=0,D=null,S=-1,E=null;const L=new Et,O=new Et;let z=null;const q=new $e(0);let $=0,V=t.width,re=t.height,Y=1,Me=null,ve=null;const De=new Et(0,0,V,re),Ue=new Et(0,0,V,re);let ze=!1;const Z=new _c;let fe=!1,Se=!1;this.transmissionResolutionScale=1;const he=new yt,W=new yt,pe=new C,ce=new Et,Ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ne=!1;function je(){return D===null?Y:1}let F=n;function mt(x,N){return t.getContext(x,N)}try{const x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:l,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${bo}`),t.addEventListener("webglcontextlost",X,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",ge,!1),F===null){const N="webgl2";if(F=mt(N,x),F===null)throw mt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let tt,Qe,Be,ue,te,T,v,U,ee,oe,J,Re,xe,ae,Ye,ie,_e,Fe,ke,K,ne,de,ye,I;function Q(){tt=new uh(F),tt.init(),de=new Yp(F,tt),Qe=new sh(F,tt,e,de),Be=new Wp(F,tt),Qe.reverseDepthBuffer&&d&&Be.buffers.depth.setReversed(!0),ue=new hh(F),te=new Dp,T=new Xp(F,tt,Be,te,Qe,de,ue),v=new oh(M),U=new lh(M),ee=new xu(F),ye=new nh(F,ee),oe=new dh(F,ee,ue,ye),J=new mh(F,oe,ee,ue),ke=new ph(F,Qe,T),ie=new rh(te),Re=new Pp(M,v,U,tt,Qe,ye,ie),xe=new Qp(M,te),ae=new Ip,Ye=new zp(tt),Fe=new th(M,v,U,Be,J,m,c),_e=new Hp(M,J,Qe),I=new em(F,ue,Qe,Be),K=new ih(F,tt,ue),ne=new fh(F,tt,ue),ue.programs=Re.programs,M.capabilities=Qe,M.extensions=tt,M.properties=te,M.renderLists=ae,M.shadowMap=_e,M.state=Be,M.info=ue}Q();const k=new jp(M,F);this.xr=k,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const x=tt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){const x=tt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(x){x!==void 0&&(Y=x,this.setSize(V,re,!1))},this.getSize=function(x){return x.set(V,re)},this.setSize=function(x,N,G=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=x,re=N,t.width=Math.floor(x*Y),t.height=Math.floor(N*Y),G===!0&&(t.style.width=x+"px",t.style.height=N+"px"),this.setViewport(0,0,x,N)},this.getDrawingBufferSize=function(x){return x.set(V*Y,re*Y).floor()},this.setDrawingBufferSize=function(x,N,G){V=x,re=N,Y=G,t.width=Math.floor(x*G),t.height=Math.floor(N*G),this.setViewport(0,0,x,N)},this.getCurrentViewport=function(x){return x.copy(L)},this.getViewport=function(x){return x.copy(De)},this.setViewport=function(x,N,G,H){x.isVector4?De.set(x.x,x.y,x.z,x.w):De.set(x,N,G,H),Be.viewport(L.copy(De).multiplyScalar(Y).round())},this.getScissor=function(x){return x.copy(Ue)},this.setScissor=function(x,N,G,H){x.isVector4?Ue.set(x.x,x.y,x.z,x.w):Ue.set(x,N,G,H),Be.scissor(O.copy(Ue).multiplyScalar(Y).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(x){Be.setScissorTest(ze=x)},this.setOpaqueSort=function(x){Me=x},this.setTransparentSort=function(x){ve=x},this.getClearColor=function(x){return x.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(x=!0,N=!0,G=!0){let H=0;if(x){let B=!1;if(D!==null){const me=D.texture.format;B=me===Io||me===Lo||me===Do}if(B){const me=D.texture.type,Ee=me===In||me===di||me===hs||me===Wi||me===Ro||me===Co,we=Fe.getClearColor(),Ie=Fe.getClearAlpha(),Ve=we.r,Je=we.g,We=we.b;Ee?(g[0]=Ve,g[1]=Je,g[2]=We,g[3]=Ie,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Ve,_[1]=Je,_[2]=We,_[3]=Ie,F.clearBufferiv(F.COLOR,0,_))}else H|=F.COLOR_BUFFER_BIT}N&&(H|=F.DEPTH_BUFFER_BIT),G&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",X,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Fe.dispose(),ae.dispose(),Ye.dispose(),te.dispose(),v.dispose(),U.dispose(),J.dispose(),ye.dispose(),I.dispose(),Re.dispose(),k.dispose(),k.removeEventListener("sessionstart",Ut),k.removeEventListener("sessionend",Zt),_t.stop()};function X(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const x=ue.autoReset,N=_e.enabled,G=_e.autoUpdate,H=_e.needsUpdate,B=_e.type;Q(),ue.autoReset=x,_e.enabled=N,_e.autoUpdate=G,_e.needsUpdate=H,_e.type=B}function ge(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function He(x){const N=x.target;N.removeEventListener("dispose",He),at(N)}function at(x){et(x),te.remove(x)}function et(x){const N=te.get(x).programs;N!==void 0&&(N.forEach(function(G){Re.releaseProgram(G)}),x.isShaderMaterial&&Re.releaseShaderCache(x))}this.renderBufferDirect=function(x,N,G,H,B,me){N===null&&(N=Ge);const Ee=B.isMesh&&B.matrixWorld.determinant()<0,we=nr(x,N,G,H,B);Be.setMaterial(H,Ee);let Ie=G.index,Ve=1;if(H.wireframe===!0){if(Ie=oe.getWireframeAttribute(G),Ie===void 0)return;Ve=2}const Je=G.drawRange,We=G.attributes.position;let ct=Je.start*Ve,ut=(Je.start+Je.count)*Ve;me!==null&&(ct=Math.max(ct,me.start*Ve),ut=Math.min(ut,(me.start+me.count)*Ve)),Ie!==null?(ct=Math.max(ct,0),ut=Math.min(ut,Ie.count)):We!=null&&(ct=Math.max(ct,0),ut=Math.min(ut,We.count));const vt=ut-ct;if(vt<0||vt===1/0)return;ye.setup(B,H,we,G,Ie);let nt,qe=K;if(Ie!==null&&(nt=ee.get(Ie),qe=ne,qe.setIndex(nt)),B.isMesh)H.wireframe===!0?(Be.setLineWidth(H.wireframeLinewidth*je()),qe.setMode(F.LINES)):qe.setMode(F.TRIANGLES);else if(B.isLine){let Xe=H.linewidth;Xe===void 0&&(Xe=1),Be.setLineWidth(Xe*je()),B.isLineSegments?qe.setMode(F.LINES):B.isLineLoop?qe.setMode(F.LINE_LOOP):qe.setMode(F.LINE_STRIP)}else B.isPoints?qe.setMode(F.POINTS):B.isSprite&&qe.setMode(F.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)qe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))qe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Xe=B._multiDrawStarts,xt=B._multiDrawCounts,rt=B._multiDrawCount,Ct=Ie?ee.get(Ie).bytesPerElement:1,Nn=te.get(H).currentProgram.getUniforms();for(let Lt=0;Lt<rt;Lt++)Nn.setValue(F,"_gl_DrawID",Lt),qe.render(Xe[Lt]/Ct,xt[Lt])}else if(B.isInstancedMesh)qe.renderInstances(ct,vt,B.count);else if(G.isInstancedBufferGeometry){const Xe=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,xt=Math.min(G.instanceCount,Xe);qe.renderInstances(ct,vt,xt)}else qe.render(ct,vt)};function be(x,N,G){x.transparent===!0&&x.side===Ke&&x.forceSinglePass===!1?(x.side=Wt,x.needsUpdate=!0,Zn(x,N,G),x.side=Ln,x.needsUpdate=!0,Zn(x,N,G),x.side=Ke):Zn(x,N,G)}this.compile=function(x,N,G=null){G===null&&(G=x),h=Ye.get(G),h.init(N),w.push(h),G.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),x!==G&&x.traverseVisible(function(B){B.isLight&&B.layers.test(N.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),h.setupLights();const H=new Set;return x.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const me=B.material;if(me)if(Array.isArray(me))for(let Ee=0;Ee<me.length;Ee++){const we=me[Ee];be(we,G,B),H.add(we)}else be(me,G,B),H.add(me)}),w.pop(),h=null,H},this.compileAsync=function(x,N,G=null){const H=this.compile(x,N,G);return new Promise(B=>{function me(){if(H.forEach(function(Ee){te.get(Ee).currentProgram.isReady()&&H.delete(Ee)}),H.size===0){B(x);return}setTimeout(me,10)}tt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Oe=null;function lt(x){Oe&&Oe(x)}function Ut(){_t.stop()}function Zt(){_t.start()}const _t=new Sc;_t.setAnimationLoop(lt),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(x){Oe=x,k.setAnimationLoop(x),x===null?_t.stop():_t.start()},k.addEventListener("sessionstart",Ut),k.addEventListener("sessionend",Zt),this.render=function(x,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(N),N=k.getCamera()),x.isScene===!0&&x.onBeforeRender(M,x,N,D),h=Ye.get(x,w.length),h.init(N),w.push(h),W.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Z.setFromProjectionMatrix(W),Se=this.localClippingEnabled,fe=ie.init(this.clippingPlanes,Se),p=ae.get(x,y.length),p.init(),y.push(p),k.enabled===!0&&k.isPresenting===!0){const me=M.xr.getDepthSensingMesh();me!==null&&hn(me,N,-1/0,M.sortObjects)}hn(x,N,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(Me,ve),Ne=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Ne&&Fe.addToRenderList(p,x),this.info.render.frame++,fe===!0&&ie.beginShadows();const G=h.state.shadowsArray;_e.render(G,x,N),fe===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=p.opaque,B=p.transmissive;if(h.setupLights(),N.isArrayCamera){const me=N.cameras;if(B.length>0)for(let Ee=0,we=me.length;Ee<we;Ee++){const Ie=me[Ee];Yn(H,B,x,Ie)}Ne&&Fe.render(x);for(let Ee=0,we=me.length;Ee<we;Ee++){const Ie=me[Ee];mi(p,x,Ie,Ie.viewport)}}else B.length>0&&Yn(H,B,x,N),Ne&&Fe.render(x),mi(p,x,N);D!==null&&A===0&&(T.updateMultisampleRenderTarget(D),T.updateRenderTargetMipmap(D)),x.isScene===!0&&x.onAfterRender(M,x,N),ye.resetDefaultState(),S=-1,E=null,w.pop(),w.length>0?(h=w[w.length-1],fe===!0&&ie.setGlobalState(M.clippingPlanes,h.state.camera)):h=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function hn(x,N,G,H){if(x.visible===!1)return;if(x.layers.test(N.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(N);else if(x.isLight)h.pushLight(x),x.castShadow&&h.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||Z.intersectsSprite(x)){H&&ce.setFromMatrixPosition(x.matrixWorld).applyMatrix4(W);const Ee=J.update(x),we=x.material;we.visible&&p.push(x,Ee,we,G,ce.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||Z.intersectsObject(x))){const Ee=J.update(x),we=x.material;if(H&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),ce.copy(x.boundingSphere.center)):(Ee.boundingSphere===null&&Ee.computeBoundingSphere(),ce.copy(Ee.boundingSphere.center)),ce.applyMatrix4(x.matrixWorld).applyMatrix4(W)),Array.isArray(we)){const Ie=Ee.groups;for(let Ve=0,Je=Ie.length;Ve<Je;Ve++){const We=Ie[Ve],ct=we[We.materialIndex];ct&&ct.visible&&p.push(x,Ee,ct,G,ce.z,We)}}else we.visible&&p.push(x,Ee,we,G,ce.z,null)}}const me=x.children;for(let Ee=0,we=me.length;Ee<we;Ee++)hn(me[Ee],N,G,H)}function mi(x,N,G,H){const B=x.opaque,me=x.transmissive,Ee=x.transparent;h.setupLightsView(G),fe===!0&&ie.setGlobalState(M.clippingPlanes,G),H&&Be.viewport(L.copy(H)),B.length>0&&qn(B,N,G),me.length>0&&qn(me,N,G),Ee.length>0&&qn(Ee,N,G),Be.buffers.depth.setTest(!0),Be.buffers.depth.setMask(!0),Be.buffers.color.setMask(!0),Be.setPolygonOffset(!1)}function Yn(x,N,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[H.id]===void 0&&(h.state.transmissionRenderTarget[H.id]=new Xn(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?qi:In,minFilter:li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));const me=h.state.transmissionRenderTarget[H.id],Ee=H.viewport||L;me.setSize(Ee.z*M.transmissionResolutionScale,Ee.w*M.transmissionResolutionScale);const we=M.getRenderTarget();M.setRenderTarget(me),M.getClearColor(q),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Ne&&Fe.render(G);const Ie=M.toneMapping;M.toneMapping=Pn;const Ve=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),h.setupLightsView(H),fe===!0&&ie.setGlobalState(M.clippingPlanes,H),qn(x,G,H),T.updateMultisampleRenderTarget(me),T.updateRenderTargetMipmap(me),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let We=0,ct=N.length;We<ct;We++){const ut=N[We],vt=ut.object,nt=ut.geometry,qe=ut.material,Xe=ut.group;if(qe.side===Ke&&vt.layers.test(H.layers)){const xt=qe.side;qe.side=Wt,qe.needsUpdate=!0,vs(vt,G,H,nt,qe,Xe),qe.side=xt,qe.needsUpdate=!0,Je=!0}}Je===!0&&(T.updateMultisampleRenderTarget(me),T.updateRenderTargetMipmap(me))}M.setRenderTarget(we),M.setClearColor(q,$),Ve!==void 0&&(H.viewport=Ve),M.toneMapping=Ie}function qn(x,N,G){const H=N.isScene===!0?N.overrideMaterial:null;for(let B=0,me=x.length;B<me;B++){const Ee=x[B],we=Ee.object,Ie=Ee.geometry,Ve=H===null?Ee.material:H,Je=Ee.group;we.layers.test(G.layers)&&vs(we,N,G,Ie,Ve,Je)}}function vs(x,N,G,H,B,me){x.onBeforeRender(M,N,G,H,B,me),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),B.onBeforeRender(M,N,G,H,x,me),B.transparent===!0&&B.side===Ke&&B.forceSinglePass===!1?(B.side=Wt,B.needsUpdate=!0,M.renderBufferDirect(G,N,H,B,x,me),B.side=Ln,B.needsUpdate=!0,M.renderBufferDirect(G,N,H,B,x,me),B.side=Ke):M.renderBufferDirect(G,N,H,B,x,me),x.onAfterRender(M,N,G,H,B,me)}function Zn(x,N,G){N.isScene!==!0&&(N=Ge);const H=te.get(x),B=h.state.lights,me=h.state.shadowsArray,Ee=B.state.version,we=Re.getParameters(x,B.state,me,N,G),Ie=Re.getProgramCacheKey(we);let Ve=H.programs;H.environment=x.isMeshStandardMaterial?N.environment:null,H.fog=N.fog,H.envMap=(x.isMeshStandardMaterial?U:v).get(x.envMap||H.environment),H.envMapRotation=H.environment!==null&&x.envMap===null?N.environmentRotation:x.envMapRotation,Ve===void 0&&(x.addEventListener("dispose",He),Ve=new Map,H.programs=Ve);let Je=Ve.get(Ie);if(Je!==void 0){if(H.currentProgram===Je&&H.lightsStateVersion===Ee)return zt(x,we),Je}else we.uniforms=Re.getUniforms(x),x.onBeforeCompile(we,M),Je=Re.acquireProgram(we,Ie),Ve.set(Ie,Je),H.uniforms=we.uniforms;const We=H.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(We.clippingPlanes=ie.uniform),zt(x,we),H.needsLights=j(x),H.lightsStateVersion=Ee,H.needsLights&&(We.ambientLightColor.value=B.state.ambient,We.lightProbe.value=B.state.probe,We.directionalLights.value=B.state.directional,We.directionalLightShadows.value=B.state.directionalShadow,We.spotLights.value=B.state.spot,We.spotLightShadows.value=B.state.spotShadow,We.rectAreaLights.value=B.state.rectArea,We.ltc_1.value=B.state.rectAreaLTC1,We.ltc_2.value=B.state.rectAreaLTC2,We.pointLights.value=B.state.point,We.pointLightShadows.value=B.state.pointShadow,We.hemisphereLights.value=B.state.hemi,We.directionalShadowMap.value=B.state.directionalShadowMap,We.directionalShadowMatrix.value=B.state.directionalShadowMatrix,We.spotShadowMap.value=B.state.spotShadowMap,We.spotLightMatrix.value=B.state.spotLightMatrix,We.spotLightMap.value=B.state.spotLightMap,We.pointShadowMap.value=B.state.pointShadowMap,We.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Je,H.uniformsList=null,Je}function Dt(x){if(x.uniformsList===null){const N=x.currentProgram.getUniforms();x.uniformsList=Ks.seqWithValue(N.seq,x.uniforms)}return x.uniformsList}function zt(x,N){const G=te.get(x);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function nr(x,N,G,H,B){N.isScene!==!0&&(N=Ge),T.resetTextureUnits();const me=N.fog,Ee=H.isMeshStandardMaterial?N.environment:null,we=D===null?M.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:fi,Ie=(H.isMeshStandardMaterial?U:v).get(H.envMap||Ee),Ve=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Je=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),We=!!G.morphAttributes.position,ct=!!G.morphAttributes.normal,ut=!!G.morphAttributes.color;let vt=Pn;H.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(vt=M.toneMapping);const nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,qe=nt!==void 0?nt.length:0,Xe=te.get(H),xt=h.state.lights;if(fe===!0&&(Se===!0||x!==E)){const kt=x===E&&H.id===S;ie.setState(H,x,kt)}let rt=!1;H.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==xt.state.version||Xe.outputColorSpace!==we||B.isBatchedMesh&&Xe.batching===!1||!B.isBatchedMesh&&Xe.batching===!0||B.isBatchedMesh&&Xe.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Xe.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Xe.instancing===!1||!B.isInstancedMesh&&Xe.instancing===!0||B.isSkinnedMesh&&Xe.skinning===!1||!B.isSkinnedMesh&&Xe.skinning===!0||B.isInstancedMesh&&Xe.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Xe.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Xe.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Xe.instancingMorph===!1&&B.morphTexture!==null||Xe.envMap!==Ie||H.fog===!0&&Xe.fog!==me||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==ie.numPlanes||Xe.numIntersection!==ie.numIntersection)||Xe.vertexAlphas!==Ve||Xe.vertexTangents!==Je||Xe.morphTargets!==We||Xe.morphNormals!==ct||Xe.morphColors!==ut||Xe.toneMapping!==vt||Xe.morphTargetsCount!==qe)&&(rt=!0):(rt=!0,Xe.__version=H.version);let Ct=Xe.currentProgram;rt===!0&&(Ct=Zn(H,N,B));let Nn=!1,Lt=!1,ji=!1;const Mt=Ct.getUniforms(),nn=Xe.uniforms;if(Be.useProgram(Ct.program)&&(Nn=!0,Lt=!0,ji=!0),H.id!==S&&(S=H.id,Lt=!0),Nn||E!==x){Be.buffers.depth.getReversed()?(he.copy(x.projectionMatrix),Fl(he),Ol(he),Mt.setValue(F,"projectionMatrix",he)):Mt.setValue(F,"projectionMatrix",x.projectionMatrix),Mt.setValue(F,"viewMatrix",x.matrixWorldInverse);const Yt=Mt.map.cameraPosition;Yt!==void 0&&Yt.setValue(F,pe.setFromMatrixPosition(x.matrixWorld)),Qe.logarithmicDepthBuffer&&Mt.setValue(F,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Mt.setValue(F,"isOrthographic",x.isOrthographicCamera===!0),E!==x&&(E=x,Lt=!0,ji=!0)}if(B.isSkinnedMesh){Mt.setOptional(F,B,"bindMatrix"),Mt.setOptional(F,B,"bindMatrixInverse");const kt=B.skeleton;kt&&(kt.boneTexture===null&&kt.computeBoneTexture(),Mt.setValue(F,"boneTexture",kt.boneTexture,T))}B.isBatchedMesh&&(Mt.setOptional(F,B,"batchingTexture"),Mt.setValue(F,"batchingTexture",B._matricesTexture,T),Mt.setOptional(F,B,"batchingIdTexture"),Mt.setValue(F,"batchingIdTexture",B._indirectTexture,T),Mt.setOptional(F,B,"batchingColorTexture"),B._colorsTexture!==null&&Mt.setValue(F,"batchingColorTexture",B._colorsTexture,T));const sn=G.morphAttributes;if((sn.position!==void 0||sn.normal!==void 0||sn.color!==void 0)&&ke.update(B,G,Ct),(Lt||Xe.receiveShadow!==B.receiveShadow)&&(Xe.receiveShadow=B.receiveShadow,Mt.setValue(F,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(nn.envMap.value=Ie,nn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&N.environment!==null&&(nn.envMapIntensity.value=N.environmentIntensity),Lt&&(Mt.setValue(F,"toneMappingExposure",M.toneMappingExposure),Xe.needsLights&&gi(nn,ji),me&&H.fog===!0&&xe.refreshFogUniforms(nn,me),xe.refreshMaterialUniforms(nn,H,Y,re,h.state.transmissionRenderTarget[x.id]),Ks.upload(F,Dt(Xe),nn,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Ks.upload(F,Dt(Xe),nn,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Mt.setValue(F,"center",B.center),Mt.setValue(F,"modelViewMatrix",B.modelViewMatrix),Mt.setValue(F,"normalMatrix",B.normalMatrix),Mt.setValue(F,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const kt=H.uniformsGroups;for(let Yt=0,ir=kt.length;Yt<ir;Yt++){const Kn=kt[Yt];I.update(Kn,Ct),I.bind(Kn,Ct)}}return Ct}function gi(x,N){x.ambientLightColor.needsUpdate=N,x.lightProbe.needsUpdate=N,x.directionalLights.needsUpdate=N,x.directionalLightShadows.needsUpdate=N,x.pointLights.needsUpdate=N,x.pointLightShadows.needsUpdate=N,x.spotLights.needsUpdate=N,x.spotLightShadows.needsUpdate=N,x.rectAreaLights.needsUpdate=N,x.hemisphereLights.needsUpdate=N}function j(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(x,N,G){te.get(x.texture).__webglTexture=N,te.get(x.depthTexture).__webglTexture=G;const H=te.get(x);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,N){const G=te.get(x);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0};const Ce=F.createFramebuffer();this.setRenderTarget=function(x,N=0,G=0){D=x,R=N,A=G;let H=!0,B=null,me=!1,Ee=!1;if(x){const Ie=te.get(x);if(Ie.__useDefaultFramebuffer!==void 0)Be.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(Ie.__webglFramebuffer===void 0)T.setupRenderTarget(x);else if(Ie.__hasExternalTextures)T.rebindTextures(x,te.get(x.texture).__webglTexture,te.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){const We=x.depthTexture;if(Ie.__boundDepthTexture!==We){if(We!==null&&te.has(We)&&(x.width!==We.image.width||x.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(x)}}const Ve=x.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(Ee=!0);const Je=te.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Je[N])?B=Je[N][G]:B=Je[N],me=!0):x.samples>0&&T.useMultisampledRTT(x)===!1?B=te.get(x).__webglMultisampledFramebuffer:Array.isArray(Je)?B=Je[G]:B=Je,L.copy(x.viewport),O.copy(x.scissor),z=x.scissorTest}else L.copy(De).multiplyScalar(Y).floor(),O.copy(Ue).multiplyScalar(Y).floor(),z=ze;if(G!==0&&(B=Ce),Be.bindFramebuffer(F.FRAMEBUFFER,B)&&H&&Be.drawBuffers(x,B),Be.viewport(L),Be.scissor(O),Be.setScissorTest(z),me){const Ie=te.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ie.__webglTexture,G)}else if(Ee){const Ie=te.get(x.texture),Ve=N;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ie.__webglTexture,G,Ve)}else if(x!==null&&G!==0){const Ie=te.get(x.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ie.__webglTexture,G)}S=-1},this.readRenderTargetPixels=function(x,N,G,H,B,me,Ee){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=te.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee]),we){Be.bindFramebuffer(F.FRAMEBUFFER,we);try{const Ie=x.texture,Ve=Ie.format,Je=Ie.type;if(!Qe.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=x.width-H&&G>=0&&G<=x.height-B&&F.readPixels(N,G,H,B,de.convert(Ve),de.convert(Je),me)}finally{const Ie=D!==null?te.get(D).__webglFramebuffer:null;Be.bindFramebuffer(F.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(x,N,G,H,B,me,Ee){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=te.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Ee!==void 0&&(we=we[Ee]),we){const Ie=x.texture,Ve=Ie.format,Je=Ie.type;if(!Qe.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=x.width-H&&G>=0&&G<=x.height-B){Be.bindFramebuffer(F.FRAMEBUFFER,we);const We=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,We),F.bufferData(F.PIXEL_PACK_BUFFER,me.byteLength,F.STREAM_READ),F.readPixels(N,G,H,B,de.convert(Ve),de.convert(Je),0);const ct=D!==null?te.get(D).__webglFramebuffer:null;Be.bindFramebuffer(F.FRAMEBUFFER,ct);const ut=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nl(F,ut,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,We),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,me),F.deleteBuffer(We),F.deleteSync(ut),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,N=null,G=0){x.isTexture!==!0&&(Fi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,x=arguments[1]);const H=Math.pow(2,-G),B=Math.floor(x.image.width*H),me=Math.floor(x.image.height*H),Ee=N!==null?N.x:0,we=N!==null?N.y:0;T.setTexture2D(x,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,Ee,we,B,me),Be.unbindTexture()};const Te=F.createFramebuffer(),Ze=F.createFramebuffer();this.copyTextureToTexture=function(x,N,G=null,H=null,B=0,me=null){x.isTexture!==!0&&(Fi("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,x=arguments[1],N=arguments[2],me=arguments[3]||0,G=null),me===null&&(B!==0?(Fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),me=B,B=0):me=0);let Ee,we,Ie,Ve,Je,We,ct,ut,vt;const nt=x.isCompressedTexture?x.mipmaps[me]:x.image;if(G!==null)Ee=G.max.x-G.min.x,we=G.max.y-G.min.y,Ie=G.isBox3?G.max.z-G.min.z:1,Ve=G.min.x,Je=G.min.y,We=G.isBox3?G.min.z:0;else{const sn=Math.pow(2,-B);Ee=Math.floor(nt.width*sn),we=Math.floor(nt.height*sn),x.isDataArrayTexture?Ie=nt.depth:x.isData3DTexture?Ie=Math.floor(nt.depth*sn):Ie=1,Ve=0,Je=0,We=0}H!==null?(ct=H.x,ut=H.y,vt=H.z):(ct=0,ut=0,vt=0);const qe=de.convert(N.format),Xe=de.convert(N.type);let xt;N.isData3DTexture?(T.setTexture3D(N,0),xt=F.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),xt=F.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),xt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,N.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,N.unpackAlignment);const rt=F.getParameter(F.UNPACK_ROW_LENGTH),Ct=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Nn=F.getParameter(F.UNPACK_SKIP_PIXELS),Lt=F.getParameter(F.UNPACK_SKIP_ROWS),ji=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,nt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,nt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ve),F.pixelStorei(F.UNPACK_SKIP_ROWS,Je),F.pixelStorei(F.UNPACK_SKIP_IMAGES,We);const Mt=x.isDataArrayTexture||x.isData3DTexture,nn=N.isDataArrayTexture||N.isData3DTexture;if(x.isDepthTexture){const sn=te.get(x),kt=te.get(N),Yt=te.get(sn.__renderTarget),ir=te.get(kt.__renderTarget);Be.bindFramebuffer(F.READ_FRAMEBUFFER,Yt.__webglFramebuffer),Be.bindFramebuffer(F.DRAW_FRAMEBUFFER,ir.__webglFramebuffer);for(let Kn=0;Kn<Ie;Kn++)Mt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,te.get(x).__webglTexture,B,We+Kn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,te.get(N).__webglTexture,me,vt+Kn)),F.blitFramebuffer(Ve,Je,Ee,we,ct,ut,Ee,we,F.DEPTH_BUFFER_BIT,F.NEAREST);Be.bindFramebuffer(F.READ_FRAMEBUFFER,null),Be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(B!==0||x.isRenderTargetTexture||te.has(x)){const sn=te.get(x),kt=te.get(N);Be.bindFramebuffer(F.READ_FRAMEBUFFER,Te),Be.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ze);for(let Yt=0;Yt<Ie;Yt++)Mt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,sn.__webglTexture,B,We+Yt):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,sn.__webglTexture,B),nn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,kt.__webglTexture,me,vt+Yt):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,kt.__webglTexture,me),B!==0?F.blitFramebuffer(Ve,Je,Ee,we,ct,ut,Ee,we,F.COLOR_BUFFER_BIT,F.NEAREST):nn?F.copyTexSubImage3D(xt,me,ct,ut,vt+Yt,Ve,Je,Ee,we):F.copyTexSubImage2D(xt,me,ct,ut,Ve,Je,Ee,we);Be.bindFramebuffer(F.READ_FRAMEBUFFER,null),Be.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else nn?x.isDataTexture||x.isData3DTexture?F.texSubImage3D(xt,me,ct,ut,vt,Ee,we,Ie,qe,Xe,nt.data):N.isCompressedArrayTexture?F.compressedTexSubImage3D(xt,me,ct,ut,vt,Ee,we,Ie,qe,nt.data):F.texSubImage3D(xt,me,ct,ut,vt,Ee,we,Ie,qe,Xe,nt):x.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,me,ct,ut,Ee,we,qe,Xe,nt.data):x.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,me,ct,ut,nt.width,nt.height,qe,nt.data):F.texSubImage2D(F.TEXTURE_2D,me,ct,ut,Ee,we,qe,Xe,nt);F.pixelStorei(F.UNPACK_ROW_LENGTH,rt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ct),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Nn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Lt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ji),me===0&&N.generateMipmaps&&F.generateMipmap(xt),Be.unbindTexture()},this.copyTextureToTexture3D=function(x,N,G=null,H=null,B=0){return x.isTexture!==!0&&(Fi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,x=arguments[2],N=arguments[3],B=arguments[4]||0),Fi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,N,G,H,B)},this.initRenderTarget=function(x){te.get(x).__webglFramebuffer===void 0&&T.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?T.setTextureCube(x,0):x.isData3DTexture?T.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?T.setTexture2DArray(x,0):T.setTexture2D(x,0),Be.unbindTexture()},this.resetState=function(){R=0,A=0,D=null,Be.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return An}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}}const nm={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class tr{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const im=new xc(-1,1,1,-1,0,1);class sm extends Rt{constructor(){super(),this.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ht([0,2,0,0,2,0],2))}}const rm=new sm;class om{constructor(e){this._mesh=new b(rm,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,im)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class bc extends tr{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof Bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=pc.clone(e.uniforms),this.material=new Bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new om(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class za extends tr{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class am extends tr{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class cm{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new dt);this._width=n.width,this._height=n.height,t=new Xn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:qi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new bc(nm),this.copyPass.material.blending=Cn,this.clock=new Mc}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}za!==void 0&&(a instanceof za?n=!0:a instanceof am&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new dt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class lm extends tr{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new $e}render(e,t,n){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Bi=8;function um(){const i=[],e=[],t=[];for(let n=0;n<Bi;n++)i.push(new C(0,-1e3,0)),e.push(new $e(0)),t.push(1);return{uAmbientSky:{value:new $e(9876684)},uAmbientGround:{value:new $e(5003876)},uDirLightDir:{value:new C(.55,.78,-.32).normalize()},uDirLightColor:{value:new $e(14208180)},uFogColor:{value:new $e(8955064)},uFogDensity:{value:.0014},uAffineStrength:{value:.16},uNightMix:{value:0},uPointPos:{value:i},uPointColor:{value:e},uPointRadius:{value:t},uTime:{value:0}}}function Eo(i,e=1,t=1,n=!0){return i.magFilter=Xt,i.minFilter=Xt,i.generateMipmaps=!1,i.anisotropy=1,i.wrapS=fs,i.wrapT=fs,i.repeat.set(e,t),n&&(i.colorSpace=Qt),i.needsUpdate=!0,i}const dm=`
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
`,fm=`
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
`;function Ae(i,e={}){const{map:t=null,nightGlowMap:n=null,nightGlowColor:s=16756282,color:r=16777215,repeatX:a=1,repeatY:o=1,offsetX:c=0,offsetY:u=0,grimeBaseY:l=0,grimeHeight:f=1.6,grimeStrength:d=.24,wetness:m=0,emissive:g=0,nightEmissive:_=null,unlit:p=!1,opacity:h=1,transparent:y=!1,alphaTest:w=0,side:M=Ln,depthWrite:P=!0,fog:R=!0,affineScale:A=1,vertexColors:D=!1,polygonOffset:S=!1,polygonOffsetFactor:E=0,polygonOffsetUnits:L=0,blending:O=ui}=e;return t&&Eo(t,1,1,!0),n&&Eo(n,1,1,!1),new Bt({uniforms:{uAmbientSky:i.uAmbientSky,uAmbientGround:i.uAmbientGround,uDirLightDir:i.uDirLightDir,uDirLightColor:i.uDirLightColor,uPointPos:i.uPointPos,uPointColor:i.uPointColor,uPointRadius:i.uPointRadius,uFogColor:i.uFogColor,uFogDensity:i.uFogDensity,uNightMix:i.uNightMix,uAffineStrength:{value:i.uAffineStrength.value*A},uMap:{value:t},uHasMap:{value:t?1:0},uNightGlowMap:{value:n},uHasNightGlow:{value:n?1:0},uNightGlowColor:{value:new $e(s)},uColor:{value:new $e(r)},uUvRepeat:{value:new dt(a,o)},uUvOffset:{value:new dt(c,u)},uGrimeBaseY:{value:l},uGrimeHeight:{value:f},uGrimeStrength:{value:d},uWetness:{value:m},uEmissive:{value:new $e(g)},uNightEmissive:{value:new $e(_!==null?_:g)},uUnlit:{value:p?1:0},uOpacity:{value:h},uAlphaTest:{value:w},uFogEnabled:{value:R?1:0}},vertexShader:dm,fragmentShader:fm,transparent:y,side:M,depthWrite:P,vertexColors:D,polygonOffset:S,polygonOffsetFactor:E,polygonOffsetUnits:L,blending:O})}const hm={uniforms:{tDiffuse:{value:null},uResolution:{value:new dt(640,480)},uColorLevels:{value:31},uDitherStrength:{value:.85},uContrast:{value:1.05},uBrightness:{value:0},uVignette:{value:.16}},vertexShader:`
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
  `};function pm(i,e,t){const n=new St(2600,2600,44,44);n.rotateX(-Math.PI/2);const s=new Bt({uniforms:{uMap:{value:e},uTime:t.uTime,uNightMix:t.uNightMix,uFogColor:t.uFogColor,uFogDensity:t.uFogDensity,uDirLightDir:t.uDirLightDir,uDayTint:{value:new $e(2643565)},uNightTint:{value:new $e(397340)}},vertexShader:`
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
    `,side:Ke,transparent:!0,depthWrite:!0}),r=new b(n,s);r.position.y=0,r.renderOrder=2,r.frustumCulled=!1,i.add(r);const a=new St(180,180);a.rotateX(-Math.PI/2);const o=new Bt({uniforms:{uNightMix:t.uNightMix},vertexShader:"void main() { gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
      uniform float uNightMix;
      void main() {
        vec3 col = mix(vec3(0.012, 0.055, 0.095), vec3(0.004, 0.010, 0.022), uNightMix);
        gl_FragColor = vec4(col, 1.0);
      }
    `,side:Ke}),c=new b(a,o);return c.position.set(0,-10.5,125),c.renderOrder=-2,c.frustumCulled=!1,i.add(c),r}const mm={hullBlackPortholes:["hull_black_portholes.png",!0],hullPortholesGlow:["hull_portholes_glow.png",!1],hullBlackPlain:["hull_black_plain.png",!0],hullRed:["hull_red_antifouling.png",!0],superWhite:["superstructure_white.png",!0],deckWindowsWhite:["deck_windows_white.png",!0],deckWindowsGlow:["deck_windows_glow.png",!1],promenadeEnclosed:["promenade_enclosed.png",!0],promenadeGlow:["promenade_glow.png",!1],adeckCeilingSteel:["adeck_ceiling_steel.png",!0],deckTeak:["deck_teak.png",!0],funnelBuffBlack:["funnel_buff_black.png",!0],lifeboatClinker:["lifeboat_clinker.png",!0],lifeboatCanvas:["lifeboat_canvas.png",!0],davitGearMetal:["davit_gear_metal.png",!0],cabinInteriorRoom:["cabin_interior_room.png",!0],cabinLaceCurtain:["cabin_lace_curtain.png",!0],telegraphDial:["telegraph_dial.png",!0],clockInclinometer:["clock_inclinometer.png",!0],lifeboatOarsWood:["lifeboat_oars_wood.png",!0],brassMetal:["brass_metal.png",!0],mastWood:["mast_wood.png",!0],ropeHemp:["rope_hemp.png",!0],chainIron:["chain_iron.png",!0],lifebuoyTitanic:["lifebuoy_titanic.png",!0],steamerTrunk:["steamer_trunk.png",!0],fireHoseBox:["fire_hose_box.png",!0],grandDomeGlass:["grand_dome_glass.png",!0],grandDomeGlow:["grand_dome_glow.png",!1],wheelhouseWood:["wheelhouse_wood.png",!0],wheelhouseGlow:["wheelhouse_glow.png",!1],decalBow:["decal_titanic_bow.png",!0],decalStern:["decal_titanic_stern.png",!0],flagWhiteStar:["flag_white_star.png",!0],flagRedEnsign:["flag_red_ensign.png",!0],fxCoalSmoke:["fx_coal_smoke.png",!0],fxWakeFoam:["fx_wake_foam.png",!0],bowSprayFx:["bow_spray_fx.png",!0],oceanAtlantic:["ocean_atlantic.png",!0],skyNoon:["sky_noon.png",!0],skyMidnight:["sky_midnight.png",!0],icebergIce:["iceberg_ice.png",!0],officerCoat:["officer_coat.png",!0]};async function gm(){const i=new gu,e={};return await Promise.all(Object.entries(mm).map(([t,[n,s]])=>new Promise((r,a)=>{i.load(`./textures/${n}`,o=>{Eo(o,1,1,s),e[t]=o,r()},void 0,o=>a(new Error(`Failed loading ${n}: ${o}`)))}))),e}const wo=134.5,Lr=14.1,ss={D:{y:9.8},E:{y:7},F:{y:4.2},G:{y:1.4},ORLOP_TANKTOP:{y:-4.2}};function Tt(i,e=8){const t=-134.5+Math.max(0,(14.5-e)*.24),n=e<4.5?124.5+Math.max(0,e+4.5)*.55:134.5-Math.max(0,(15-e)*.45);if(i<=t)return .02;if(i>=n)return .14;if(i>=-46&&i<=48){const a=e<0?.9+.1*((e+4.5)/4.5):1;return Lr*a}if(i<-46){const a=Math.max(0,Math.min(1,(i-t)/(-46-t))),o=e>6?1+(e-6)*.011*(1-a):.85+.15*((e+4.5)/10.5);return Math.max(.02,Lr*Math.pow(a,.78)*o)}const s=Math.max(0,Math.min(1,(n-i)/(n-48))),r=e<4?Math.pow(s,.88)*.86:Math.pow(s,.56);return Math.max(.2,Lr*r)}function Vn(i){if(i<-50){const e=Math.min(1,(-50-i)/84.5);return 2.55*e*e}if(i>55){const e=Math.min(1,(i-55)/79.5);return 1.65*e*e}return 0}function Jt(i){const e=Vn(i);return i<=-96.5?12.6+e+2.4:i<-95?12.6+e+2.4*((-95-i)/1.5):i>=98?12.6+e+2.1:i>96.5?12.6+e+2.1*((i-96.5)/1.5):12.6+e}function ai(i,e,t,n,s,r,a,o,c,u){const l=s-t,f=r-n,d=Math.hypot(l,f),m=Math.max(4,Math.round(Math.abs(f)/.24)),g=a*.5,_=Math.abs(l)/m;for(let h=0;h<=m;h++){const y=h/m,w=n+f*y,M=t+l*y,P=new b(new se(a,.09,Math.max(.28,_*1.18)),o.teakTrimMat);P.position.set(e,w-.03,M),i.add(P);const R=new b(new se(a+.02,.035,.055),o.brassMat);R.position.set(e,w+.015,M+(l>0?-_*.45:_*.45)),i.add(R)}const p=(h,y,w,M)=>{const P=new C().subVectors(y,h),R=P.length();if(R<.05)return;const A=new b(new Le(w,w,R,5),M);A.position.addVectors(h,y).multiplyScalar(.5),A.quaternion.setFromUnitVectors(new C(0,1,0),P.normalize()),i.add(A)};for(const h of[-g-.05,g+.05]){p(new C(e+h,n-.08,t),new C(e+h,r-.08,s),.075,o.whiteMat),p(new C(e+h,n+.96,t),new C(e+h,r+.96,s),.042,o.teakTrimMat),p(new C(e+h,n+.48,t),new C(e+h,r+.48,s),.026,o.whiteMat);const y=Math.max(2,Math.round(d/1.4));for(let w=0;w<=y;w++){const M=w/y,P=new b(new se(.055,1.02,.055),o.whiteMat);P.position.set(e+h,n+f*M+.48,t+l*M),i.add(P)}}return{minX:e-g-.15,maxX:e+g+.15,zStart:t,yStart:n,zEnd:s,yEnd:r,fromZone:c,toZone:u}}function Hs(i,e,t,n=.045,s=1){const r=[],a=[],o=[],c=i.length,u=4;for(let f=0;f<2;f++){const d=f===0?1:-1,m=r.length/3;for(let _=0;_<c;_++){const p=i[_],h=e(p),y=t(p),w=(p+wo)*n;for(let M=0;M<=u;M++){const P=M/u,R=h+(y-h)*P,A=d*Tt(p,R);r.push(A,R,p),a.push(w,P*s)}}const g=u+1;for(let _=0;_<c-1;_++)for(let p=0;p<u;p++){const h=m+_*g+p,y=m+(_+1)*g+p,w=m+(_+1)*g+(p+1),M=m+_*g+(p+1);d>0?o.push(h,M,y,y,M,w):o.push(h,y,M,y,w,M)}}const l=new Rt;return l.setAttribute("position",new ht(r,3)),l.setAttribute("uv",new ht(a,2)),l.setIndex(o),l.computeVertexNormals(),l}function Tn(i,e,t,n,s=0,r=.62,a=.34){const o=[],c=[],u=[];for(let m=0;m<=t;m++){const g=i+(e-i)*m/t,_=n(g),p=Math.max(.1,Tt(g,_)-s);for(let h=0;h<=12;h++){const y=h/12,w=-p+p*2*y;o.push(w,_,g),c.push(w*r,g*a)}}const f=13;for(let m=0;m<t;m++)for(let g=0;g<12;g++){const _=m*f+g,p=(m+1)*f+g,h=(m+1)*f+(g+1),y=m*f+(g+1);u.push(_,p,y,p,h,y)}const d=new Rt;return d.setAttribute("position",new ht(o,3)),d.setAttribute("uv",new ht(c,2)),d.setIndex(u),d.computeVertexNormals(),d}function Hn(i,e,t,n,s,r,a=0){const o=new it;o.position.set(n,s,r),o.rotation.y=a;const c=Ae(e,{map:t.superWhite,grimeBaseY:s,grimeHeight:.9,grimeStrength:.22}),u=Ae(e,{map:t.chainIron,color:7501952}),l=Ae(e,{map:t.brassMetal}),f=new b(new Le(.68,.78,.35,8),u);f.position.y=.18,o.add(f);const d=new b(new Le(.46,.58,2.1,8),c);d.position.y=1.25,o.add(d);const m=new b(new se(1.15,1.35,1.5),c);m.position.set(0,2.85,-.2),o.add(m);const g=new b(new Le(.28,.28,.9,8),u);g.rotation.z=Math.PI/2,g.position.set(0,2.65,.65),o.add(g);const _=new b(new se(.3,.34,9.4),c);_.position.set(0,5.5,3.6),_.rotation.x=-.58,o.add(_);const p=new b(new Le(.18,.18,.22,8),l);p.rotation.z=Math.PI/2,p.position.set(0,7.9,7.25),o.add(p);const h=new b(new Le(.032,.032,5.2,4),u);h.position.set(0,5.3,7.25),o.add(h);const y=new b(new se(.26,.38,.18),u);y.position.set(0,2.75,7.25),o.add(y),i.add(o)}function rs(i,e,t,n,s,r,a,o){const c=new it;c.position.set(e,t,n),c.rotation.y=s;const u=new b(new se(2.1,.22,1.35),r);u.position.y=.11,c.add(u);for(const d of[-.82,.82]){const m=new b(new se(.22,.95,1.05),r);m.position.set(d,.62,0),c.add(m);const g=new b(new Le(.22,.26,.42,8),r);g.rotation.z=Math.PI/2,g.position.set(d*1.35,.68,0),c.add(g)}const l=new b(new Le(.32,.32,1.4,10),a);l.rotation.z=Math.PI/2,l.position.y=.68,c.add(l);const f=new b(new Le(.42,.42,.12,10),o);f.rotation.z=Math.PI/2,f.position.set(.55,.68,0),c.add(f),i.add(c)}function Ir(i,e,t,n,s,r){const a=new it;a.position.set(e,t,n),a.scale.setScalar(s);for(let o=0;o<3;o++){const c=new b(new Vt(.34-o*.04,.085,6,12),r);c.rotation.x=Math.PI/2,c.position.y=.08+o*.12,a.add(c)}i.add(a)}function os(i,e,t,n,s,r){const a=new it;a.position.set(e,t,n),a.rotation.y=s;const o=new b(new se(.65,.12,1.65),r);o.position.y=.06,a.add(o);for(const c of[-.46,.46]){const u=new b(new Le(.18,.21,.65,8),r);u.position.set(0,.42,c),a.add(u);const l=new b(new Le(.24,.2,.12,8),r);l.position.set(0,.74,c),a.add(l)}i.add(a)}function ka(i,e,t){const n=new it,s=new b(new Rn(e*.22,e*.55,8),t);s.rotation.x=Math.PI/2,n.add(s);for(let r=0;r<i;r++){const a=r*Math.PI*2/i,o=new it;o.rotation.z=a;const c=new b(new se(e*.34,e*.88,.14),t);c.position.y=e*.52,c.rotation.y=.48,o.add(c),n.add(o)}return n}function _m(i,e,t){const n=new it;i.add(n);const s=[],r=[];for(let W=0;W<=48;W++){const pe=W/48,ce=pe<.5?.5*Math.pow(pe*2,.85):1-.5*Math.pow((1-pe)*2,.85);r.push(-wo+ce*wo*2)}const a=Ae(t,{map:e.hullRed,grimeBaseY:-4.5,grimeHeight:2,grimeStrength:.25,wetness:.45,side:Ke});n.add(new b(Hs(r,()=>-4.5,W=>1.75+Vn(W)*.22,.055,1),a));for(const W of[-1,1]){const pe=new b(new se(.85,.24,92),a);pe.position.set(W*13.75,-2.4,2),pe.rotation.z=W*-.35,n.add(pe)}const o=Ae(t,{map:e.hullBlackPortholes,nightGlowMap:e.hullPortholesGlow,nightGlowColor:16758856,grimeBaseY:1.6,grimeHeight:1.8,grimeStrength:.22,wetness:.35,side:Ke});n.add(new b(Hs(r,W=>1.72+Vn(W)*.22,Jt,.062,1),o));const c=Ae(t,{color:2501424,grimeStrength:.2});for(const W of[ss.D.y,ss.E.y,ss.F.y,ss.G.y,ss.ORLOP_TANKTOP.y]){const pe=new b(Tn(-105,105,12,()=>W,.4,.1,.1),c);n.add(pe)}const u=Ae(t,{map:e.superWhite,grimeBaseY:14.2,grimeHeight:1.2,grimeStrength:.16,side:Ke}),l=Ae(t,{map:e.hullBlackPlain}),f=new b(new se(.18,21.8,.48),l);f.position.set(0,8.3,-133.9),f.rotation.x=-.14,n.add(f);const d=r.filter(W=>W<=-95.5);d.push(-95.5),n.add(new b(Hs(d,W=>Jt(W)-.1,W=>Jt(W)+1.05,.08,.35),u));const m=[96.5,...r.filter(W=>W>=96.8)];n.add(new b(Hs(m,W=>Jt(W)-.1,W=>Jt(W)+1,.08,.35),u));const g=new b(new Le(3.2,1.4,10.5,10),l);g.scale.set(1,1,.55),g.position.set(0,10.8,132.2),n.add(g);const _=Ae(t,{map:e.brassMetal,emissive:2497800,nightEmissive:657412}),p=[];for(const W of[-1,1]){const pe=new b(new Le(.65,1.45,12.5,8),a);pe.rotation.x=Math.PI/2,pe.position.set(W*4.4,-2.5,114.5),n.add(pe);const ce=ka(3,3.55,_);ce.position.set(W*4.4,-2.5,121),n.add(ce),p.push({mesh:ce,speed:W*3.8})}const h=ka(4,2.55,_);h.position.set(0,-2.6,125.8),n.add(h),p.push({mesh:h,speed:5.2});const y=new it;y.position.set(0,-1.8,129.6);const w=new b(new se(.48,8.2,4.4),a);y.add(w);for(const W of[-3,-1.5,0,1.5,3]){const pe=new b(new se(.78,.36,4.3),a);pe.position.y=W,y.add(pe);const ce=new b(new Le(.32,.32,.65,6),l);ce.position.set(0,W,-2.25),y.add(ce)}n.add(y);const M=Ae(t,{map:e.deckTeak,grimeStrength:0,wetness:.28,affineScale:.25,side:Ke}),P=Ae(t,{map:e.mastWood,color:10776640,grimeStrength:.1});n.add(new b(Tn(-134,-96,20,W=>Jt(W)-.08,.15,.62,.34),M)),n.add(new b(Tn(-96,-76.5,12,W=>12.6+Vn(W),.15,.62,.34),M)),n.add(new b(Tn(-76.5,77,28,()=>12.6,.15,.6,.32),M)),n.add(new b(Tn(77,97,12,W=>12.6+Vn(W),.15,.62,.34),M)),n.add(new b(Tn(97,134,20,W=>Jt(W)-.08,.15,.62,.34),M));const R=new b(new se(20.5,2.7,.6),u);R.position.set(0,14.3,-96),n.add(R);const A=new b(new se(22.2,2.5,.6),u);A.position.set(0,14.1,97),n.add(A);const D={whiteMat:u,teakTrimMat:P,brassMat:_};for(const W of[-1,1])s.push(ai(n,W*6.8,-91.4,12.6+Vn(-91.4),-96.2,Jt(-96.2)-.06,1.45,D,"FWD_WELL","FORECASTLE")),s.push(ai(n,W*6.8,92.6,12.6+Vn(92.6),97.4,Jt(97.4)-.06,1.45,D,"AFT_WELL","POOP"));const S=Ae(t,{map:e.decalBow,alphaTest:.45,emissive:3811850,nightEmissive:1051652,side:Ke,polygonOffset:!0,polygonOffsetFactor:-2});for(const W of[-1,1]){const ce=W*(Tt(-118.5,14.5)+.16),Ge=Tt(-112.5,14.5)-Tt(-124.5,14.5),Ne=Math.atan2(Ge,12)*W,je=new b(new St(12.6,5.2),S);je.position.set(ce,14.65,-118.5),je.rotation.y=W>0?Math.PI/2-Ne:-Math.PI/2-Ne,n.add(je)}const E=Ae(t,{map:e.decalStern,alphaTest:.45,emissive:3417608,side:Ke,polygonOffset:!0,polygonOffsetFactor:-2}),L=new b(new St(6.8,3.8),E);L.position.set(0,13.8,134.15),n.add(L);const O=Ae(t,{map:e.chainIron,color:7501952,grimeStrength:.15}),z=Ae(t,{map:e.chainIron,repeatX:1,repeatY:11,grimeStrength:.1,side:Ke}),q=Ae(t,{map:e.ropeHemp,repeatX:2,repeatY:2}),$=Ae(t,{map:e.lifeboatCanvas,color:12564130});for(const W of[-1,1]){const ce=W*(Tt(-124.5,12.2)+.25),Ge=new b(new Vt(.62,.16,6,10),O);Ge.rotation.y=Math.PI/2,Ge.position.set(ce-W*.15,13.4,-124.5),n.add(Ge);const Ne=new b(new se(.45,3.4,.55),O);Ne.position.set(ce,12,-124.5),n.add(Ne);const je=new b(new se(.68,1.45,2.3),O);je.position.set(ce,10.3,-124.5),n.add(je)}const V=W=>Jt(W)-.05,re=new b(new se(.55,.55,4.4),O);re.position.set(0,V(-122)+.38,-122),n.add(re);const Y=new b(new se(2.8,.62,1.45),O);Y.position.set(0,V(-124)+.42,-124),n.add(Y);const Me=new b(new Le(.2,.26,4.8,8),u);Me.position.set(0,V(-125.5)+2.4,-125.5),n.add(Me);const ve=new b(new se(.24,.28,4.4),u);ve.position.set(0,V(-125.5)+4.4,-123.6),ve.rotation.x=.25,n.add(ve);for(const[W,pe,ce]of[[-1.65,-125.5,-112.5],[1.65,-125.5,-112.5],[0,-121,-113.5]]){const Ge=ce-pe,Ne=(pe+ce)*.5,je=V(Ne)+.14,F=Math.atan2(V(ce)-V(pe),Ge),mt=new b(new se(.46,.2,Ge),z);mt.position.set(W,je,Ne),mt.rotation.x=-F,n.add(mt);const tt=new b(new Le(.36,.42,.55,8),O);tt.position.set(W,V(ce)+.26,ce),n.add(tt)}for(const[W,pe]of[[-2.2,-115.5],[2.2,-115.5],[0,-119],[-3.4,-111.5],[3.4,-111.5]]){const ce=V(pe),Ge=new b(new Le(.82,1.04,1.15,10),O);Ge.position.set(W,ce+.58,pe),n.add(Ge);const Ne=new b(new Le(.92,.78,.24,10),_);Ne.position.set(W,ce+1.24,pe),n.add(Ne)}for(const W of[-1,1])os(n,W*2.8,V(-127),-127,W*.25,O),os(n,W*6,V(-116),-116,W*.15,O),os(n,W*8.2,V(-103),-103,0,O),Ir(n,W*4.5,V(-120.5),-120.5,1.35,q),Ir(n,W*6.8,V(-106),-106,1.2,q);rs(n,0,V(-101),-101,0,O,q,_);for(const W of[-1,1])os(n,W*7.8,V(105),105,0,O),os(n,W*5.2,V(122),122,W*-.22,O),Ir(n,W*4.2,V(119.5),119.5,1.35,q),rs(n,W*4.8,12.65,86.5,Math.PI/2,O,q,_);rs(n,0,V(124),124,0,O,q,_),rs(n,-4.6,12.7,-87.5,0,O,q,_),rs(n,4.6,12.7,-87.5,0,O,q,_);for(const W of[-1,1]){const pe=new b(new se(6.6,1.28,.28),u);pe.position.set(W*3.1,V(-104.5)+.64,-104.5),pe.rotation.y=W*.34,n.add(pe)}for(const[W,pe,ce,Ge]of[[-108,V(-108)+.55,5.2,6.4],[-83.5,13.35,6.2,7.6],[83,13.35,5.8,6.6],[92,13.35,5.6,5.8]]){const Ne=new b(new se(ce+.45,1.15,Ge+.45),u);Ne.position.set(0,pe,W),n.add(Ne);const je=new b(new se(ce,.38,Ge),$);je.position.set(0,pe+.72,W),n.add(je)}Hn(n,t,e,-6.4,12.8,-82,.4),Hn(n,t,e,6.4,12.8,-82,-.4),Hn(n,t,e,-8.2,12.8,82,2.6),Hn(n,t,e,8.2,12.8,82,-2.6),Hn(n,t,e,-7.8,12.8,93,2.2),Hn(n,t,e,7.8,12.8,93,-2.2),Hn(n,t,e,-6.2,15.1,108,2.8),Hn(n,t,e,6.2,15.1,108,-2.8);const De=new b(new se(16.4,.34,2.4),u);De.position.set(0,18.2,113.5),n.add(De);const Ue=new b(new se(16.4,.95,.14),u);Ue.position.set(0,18.85,114.65),n.add(Ue);for(const W of[-7.5,-2.5,2.5,7.5]){const pe=new b(new Le(.12,.14,3,6),u);pe.position.set(W,16.7,113.5),n.add(pe)}const ze=Ae(t,{map:e.mastWood}),Z=new b(new Le(.06,.1,7.2,6),ze);Z.position.set(0,21.2,-133.5),n.add(Z);const fe=new b(new Le(.06,.1,8.2,6),ze);fe.position.set(0,19.4,133.2),fe.rotation.x=.24,n.add(fe);const Se=Ae(t,{map:e.flagRedEnsign,side:Ke}),he=new b(new St(5.2,2.8,4,2),Se);return he.rotation.y=Math.PI/2,he.position.set(0,21.8,136.6),n.add(he),{hullGroup:n,redEnsign:he,propellers:p,rudderGroup:y,hullStairRamps:s}}function bn(i,e,t,n,s){const r=new C().subVectors(t,e),a=r.length();if(a<.03)return null;const o=new b(new Le(n,n,a,5,1),s);return o.position.addVectors(e,t).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new C(0,1,0),r.normalize()),i.add(o),o}function Ac(i,e,t){const n=i*.5,s=e*.5,r=16,a=4,o=[],c=[],u=[];for(let f=0;f<2;f++){const d=f===0?1:-1,m=o.length/3;for(let _=0;_<=r;_++){const p=_/r,h=p*2-1,y=h*n,w=Math.pow(Math.max(0,1-h*h),.72),M=.24*h*h,P=.2*Math.pow(Math.abs(h),3);for(let R=0;R<=a;R++){const A=R/a,D=Math.sin(A*Math.PI*.52),S=1-Math.cos(A*Math.PI*.5),E=d*Math.max(.025,s*w*D),L=-t*.48+P+(t*.96+M-P)*S;o.push(E,L,y),c.push(p*2.5,1-A)}}const g=a+1;for(let _=0;_<r;_++)for(let p=0;p<a;p++){const h=m+_*g+p,y=m+(_+1)*g+p,w=m+(_+1)*g+(p+1),M=m+_*g+(p+1);d>0?u.push(h,M,y,y,M,w):u.push(h,y,M,y,w,M)}}const l=new Rt;return l.setAttribute("position",new ht(o,3)),l.setAttribute("uv",new ht(c,2)),l.setIndex(u),l.computeVertexNormals(),l}function vm(i,e,t,n){const s=new it,r=i<8?.96:1.16,a=i*.5,o=e*.5,c=new b(Ac(i,e,r),n.clinkerMat);s.add(c);const u=new b(new se(.14,.2,i*.86),n.keelMat);u.position.y=-r*.52,s.add(u);for(const _ of[-1,1]){const p=new b(new se(.12,r*.96,.16),n.teakMat);p.position.set(0,.08,_*(a-.06)),p.rotation.x=_*.2,s.add(p)}const l=new b(new se(.08,r*.72,.52),n.teakMat);l.position.set(0,-r*.12,a+.16),s.add(l);const f=new b(new se(.06,.06,.68),n.teakMat);f.position.set(0,r*.36,a-.18),s.add(f);const d=10;for(const _ of[-1,1])for(let p=0;p<d;p++){const h=p/d*2-1,y=(p+1)/d*2-1,w=Math.pow(Math.max(0,1-h*h),.72),M=Math.pow(Math.max(0,1-y*y),.72),P=new C(_*Math.max(.04,o*w),r*.48+.24*h*h,h*a),R=new C(_*Math.max(.04,o*M),r*.48+.24*y*y,y*a);if(bn(s,P,R,.055,n.teakMat),p>=2&&p<=7){const A=P.clone().add(new C(_*.04,-.26,0)),D=R.clone().add(new C(_*.04,-.26,0));bn(s,A,D,.022,n.ropeMat)}}const m=new b(new se(e*.56,.07,i*.68),n.oarWoodMat);m.position.y=-r*.3,s.add(m);for(const _ of[-1,1]){const p=new b(new se(e*.48,.28,i*.14),n.oarWoodMat);p.position.set(0,.08,_*(a*.74)),s.add(p)}const g=i<8?5:7;for(let _=0;_<g;_++){const h=(_+1)/(g+1)*2-1,y=e*Math.pow(Math.max(.05,1-h*h),.72)*.92,w=new b(new se(y,.06,.26),n.oarWoodMat);w.position.set(0,r*.16,h*a*.76),s.add(w)}for(const _ of[-.36,-.24,.24,.36]){const p=new b(new Le(.024,.026,i*.54,5),n.oarWoodMat);p.rotation.x=Math.PI/2,p.position.set(_,r*.24,0),s.add(p);const h=new b(new se(.11,.022,.66),n.oarWoodMat);h.position.set(_,r*.24,i*.26),s.add(h)}if(t==="rolled"){const _=new b(new Le(.18,.18,i*.58,8),n.canvasMat);_.rotation.x=Math.PI/2,_.position.set(-o*.42,r*.34,0),s.add(_);for(const p of[-i*.22,0,i*.22]){const h=new b(new Vt(.19,.022,5,8),n.ropeMat);h.position.set(-o*.42,r*.34,p),s.add(h)}}else{const _=i*.76,p=new Le(e*.08,e*.47,_,6,1);p.rotateX(Math.PI/2),p.scale(1,.3,1);const h=new b(p,n.canvasMat);h.position.y=r*.58,s.add(h);for(let y=-3;y<=3;y++){const w=y*(_/7.2),M=w/a,P=Math.pow(Math.max(.1,1-M*M),.72),R=o*P*.96,A=new C(0,r*.72,w);bn(s,A,new C(R,r*.42,w+.22),.018,n.ropeMat),bn(s,A,new C(-R,r*.42,w+.22),.018,n.ropeMat)}}return s}function Ga(i,e,t,n){const s=new it,r=new b(Ac(i,e,.42),n.oarWoodMat);s.add(r);const a=new b(new se(e*.62,.08,i*.72),n.teakMat);a.position.y=.14,s.add(a);for(const c of[-1,1]){const u=new b(new se(.24,.22,i*.78),n.canvasMat);u.position.set(c*(e*.36),.26,0),s.add(u);for(const l of[-i*.28,0,i*.28]){const f=new b(new se(.28,.25,.05),n.ropeMat);f.position.set(c*(e*.36),.26,l),s.add(f)}}const o=new b(new se(.18,.12,i*.85),n.keelMat);return o.position.y=-.22,s.add(o),t&&(s.rotation.z=Math.PI),s}function pn(i,e,t,n,s,r,a,o=!1){const c=new it,u=18.5,l=t*13.55,f=n*.43,d=l-t*.36,m=u+.56,g=[];for(const P of[-f,f]){const R=e+P,A=new b(new se(1.52,.68,.48),a.davitGearMat);A.position.set(l-t*.42,u+.34,R),c.add(A);const D=new b(new Le(.042,.042,1.38,6),a.brassMat);D.rotation.z=Math.PI/2,D.position.set(l-t*.42,u+.56,R),c.add(D);const S=new it;S.position.set(l-t*1.15,u+.62,R+(P>0?.24:-.24));const E=new b(new Vt(.26,.04,6,10),o?a.brassMat:a.ironMat);S.add(E);const L=new b(new se(.5,.04,.04),a.ironMat);S.add(L);const O=new b(new se(.04,.5,.04),a.ironMat);S.add(O);const z=new b(new Le(.025,.025,.16,5),a.teakMat);z.rotation.x=Math.PI/2,z.position.set(.24,0,.08),S.add(z),c.add(S),g.push(S)}if(!s)for(const P of[-f*.62,f*.62]){const R=new b(new se(2.45,.46,.26),a.teakMat);R.position.set(t*12.05,u+.23,e+P),c.add(R)}const _=new b(new Vt(.28,.075,6,10),a.ropeMat);_.rotation.x=Math.PI/2,_.position.set(l-t*1.68,u+.08,e-f-.52),c.add(_);const p=new it;p.position.set(d,m,e),c.add(p);const h=s?t*1.15:t*-1.1,y=3.05;for(const P of[-f,f]){const R=new C(0,0,P),A=new C(h*.42,1.88,P),D=new C(h,y,P);bn(p,R,A,.11,a.whiteMat),bn(p,A,D,.095,a.whiteMat),bn(p,new C(t*-.22,.05,P),A,.065,a.whiteMat);const S=new b(new se(.24,.3,.2),a.teakMat);S.position.set(h,y-.18,P),p.add(S);const E=s?1.05:.68,L=new b(new se(.22,.26,.18),a.teakMat);L.position.set(h,E+.68,P),p.add(L);for(const O of[-.06,0,.06])bn(p,new C(h+O,y-.22,P),new C(h+O,E+.68,P),.02,a.ropeMat)}bn(p,new C(h,y,-f),new C(h,y,f),.024,a.ropeMat);const w=new it;w.position.set(h,s?1.05:.68,0);const M=vm(n,s?2.22:2.8,r,a);return w.add(M),p.add(w),i.add(c),o?{station:c,swingGroup:p,boatPivot:w,crankWheels:g,signX:t,crankWorldPos:new C(l-t*1.15,u+.9,e-f),targetProgress:0,progress:0}:null}function xm(i,e,t){const n={whiteMat:Ae(t,{map:e.superWhite,grimeBaseY:18.5,grimeHeight:1,grimeStrength:.18,side:Ke}),davitGearMat:Ae(t,{map:e.davitGearMetal,grimeStrength:.14}),clinkerMat:Ae(t,{map:e.lifeboatClinker,grimeStrength:.1,side:Ke}),oarWoodMat:Ae(t,{map:e.lifeboatOarsWood,grimeStrength:.08,side:Ke}),teakMat:Ae(t,{map:e.mastWood,color:10250296,grimeStrength:.1}),canvasMat:Ae(t,{map:e.lifeboatCanvas,color:15459540,grimeStrength:.1,side:Ke}),keelMat:Ae(t,{color:6431770}),ropeMat:Ae(t,{map:e.ropeHemp,repeatX:2,repeatY:2}),brassMat:Ae(t,{map:e.brassMetal,emissive:2103302}),ironMat:Ae(t,{map:e.chainIron,color:8159882})};pn(i,-65,1,7.6,!0,"rolled",n,!1),pn(i,-65,-1,7.6,!0,"rolled",n,!1);for(const a of[-1,1]){const o=Ga(8.2,2.38,!1,n);o.position.set(a*10.65,18.78,-65),i.add(o)}pn(i,-54,1,9.1,!1,"laced",n,!1),pn(i,-54,-1,9.1,!1,"rolled",n,!1),pn(i,-42,1,9.1,!1,"rolled",n,!1);const s=pn(i,-42,-1,9.1,!1,"rolled",n,!0);pn(i,-30,1,9.1,!1,"laced",n,!1),pn(i,-30,-1,9.1,!1,"laced",n,!1);for(const a of[24,36,48,60])pn(i,a,1,9.1,!1,a===24?"rolled":"laced",n,!1),pn(i,a,-1,9.1,!1,a===24?"rolled":"laced",n,!1);for(const a of[-1,1]){const o=Ga(8.2,2.4,!0,n);o.position.set(a*4.4,22.05,-58.5),i.add(o)}function r(a){if(!s)return;const o=s.targetProgress-s.progress;if(Math.abs(o)>.002){const c=Math.sign(o)*Math.min(Math.abs(o),a*.55);s.progress+=c;const u=s.progress*.72*-s.signX;s.swingGroup.rotation.z=u,s.boatPivot.rotation.z=-u,s.crankWheels.forEach(l=>{l.rotation.z+=c*18})}}return{boat6Davit:s,update:r}}const on=9*Math.PI/180;function It(i,e,t,n=6,s=3){const r=new se(i,e,t),a=r.attributes.uv,o=r.attributes.normal;for(let c=0;c<a.count;c++){const u=Math.abs(o.getX(c)),l=Math.abs(o.getY(c)),f=a.getX(c),d=a.getY(c);u>.5?a.setXY(c,f*(t/n),d*(e/s)):l>.5?a.setXY(c,f*(i/n),d*(t/n)):a.setXY(c,f*(i/n),d*(e/s))}return a.needsUpdate=!0,r}function Li(i,e,t,n,s,r=.08,a=.14,o=1){const c=[],u=[],l=[];for(let m=0;m<2;m++){const g=m===0?1:-1,_=c.length/3;for(let h=0;h<=t;h++){const y=i+(e-i)*h/t,w=(y-i)*a;for(let M=0;M<=2;M++){const P=M/2,R=n+(s-n)*P,A=g*Math.max(.2,Tt(y,R)-r);c.push(A,R,y),u.push(w,P*o)}}const p=3;for(let h=0;h<t;h++)for(let y=0;y<2;y++){const w=_+h*p+y,M=_+(h+1)*p+y,P=_+(h+1)*p+(y+1),R=_+h*p+(y+1);g>0?l.push(w,R,M,M,R,P):l.push(w,M,R,M,P,R)}}const d=new Rt;return d.setAttribute("position",new ht(c,3)),d.setAttribute("uv",new ht(u,2)),d.setIndex(l),d.computeVertexNormals(),d}function jt(i,e,t,n,s){const r=new C().subVectors(t,e),a=r.length();if(a<.04)return null;const o=new b(new Le(n,n,a,4,1),s);return o.position.addVectors(e,t).multiplyScalar(.5),o.quaternion.setFromUnitVectors(new C(0,1,0),r.normalize()),i.add(o),o}function Ur(i,e,t,n,s,r,a,o,c,u){const f=s-n,d=Math.max(1,Math.round(f/4)),m=f/d,g=1.24,_=1.32,p=1.02,h=r-(p+_),y=1.55,w=.16,M=new b(new Le(.032,.032,f,5),o.teakTrimMat);M.rotation.x=Math.PI/2,M.position.set(e+a*.14,t+.96,(n+s)*.5),i.add(M);for(let P=0;P<d;P++){const R=n+P*m,A=R+m*.5,D=u==="BOAT"&&(P===1||P%6===5)||u==="A"&&P%6===3,S=D?1.06:g,E=Math.max(.2,(m-S)*.5);for(const Ue of[R+E*.5,R+m-E*.5]){const ze=new b(It(w,r,E,4,r),o.wallMat);ze.position.set(e-a*(w*.5),t+r*.5,Ue),i.add(ze)}const L=D?r-2.16:h,O=new b(It(w,L,S+.04,4,L),o.wallMat);O.position.set(e-a*(w*.5),t+r-L*.5,A),i.add(O);const z=e-a*(y*.5+w),q=m-.14,$=r-.14,V=(P*3+(a>0?1:0))%5!==0?o.cabinRoomLitMat:o.cabinRoomWarmMat,re=new b(new St(q,$),V);re.position.set(e-a*(y+w),t+$*.5+.05,A),re.rotation.y=a>0?Math.PI/2:-Math.PI/2,i.add(re);for(const Ue of[-q*.5,q*.5]){const ze=new b(new St(y,$),V);ze.position.set(z,t+$*.5+.05,A+Ue),ze.rotation.y=Ue<0?0:Math.PI,i.add(ze)}const Y=new b(new St(y,q),o.carpetMat);Y.rotation.x=-Math.PI/2,Y.position.set(z,t+.05,A),i.add(Y);const Me=new b(new St(y,q),o.cabinCeilMat);Me.rotation.x=Math.PI/2,Me.position.set(z,t+$,A),i.add(Me);const ve=new b(new en(.11,6,4),o.bulbMat);ve.position.set(z,t+$-.12,A),i.add(ve);const De=new b(new se(.55,.72,1.05),o.teakTrimMat);if(De.position.set(e-a*(y-.34),t+.4,A),i.add(De),D){const Ue=new b(new se(.24,.12,S+.08),o.wallMat);Ue.position.set(e-a*.06,t+.06,A),i.add(Ue);const ze=new it;ze.position.set(e+a*.02,t+.12,A-S*.5),i.add(ze);const Z=new b(new se(.08,2.02,S-.04),o.teakTrimMat);Z.position.set(0,1.01,S*.5),ze.add(Z);const fe=new b(new Vt(.18,.036,6,10),o.brassMat);fe.rotation.y=Math.PI/2,fe.position.set(a*.05,1.54,S*.5),ze.add(fe);const Se=new b(new pi(.15,8),o.cabinRoomLitMat);Se.rotation.y=a>0?Math.PI/2:-Math.PI/2,Se.position.set(a*.045,1.54,S*.5),ze.add(Se);const he=new b(new se(.14,.045,.12),o.brassMat);he.position.set(a*.06,.94,S-.16),ze.add(he);let W=`${u}-DECK CABIN DOOR`;if(u==="BOAT"&&A<-56&&A>-68){W=a>0?"CAPTAIN SMITH'S CABIN DOOR":"2ND OFFICER LIGHTOLLER'S QUARTERS";const pe=new b(new se(.05,.14,.52),o.brassMat);pe.position.set(e+a*.03,t+2.28,A),i.add(pe)}c.push({label:W,hinge:ze,signX:a,worldPos:new C(e+a*.15,t+1.2,A),isOpen:!1,angle:0})}else{const Ue=new b(It(w,p,S+.04,4,p),o.wallMat);Ue.position.set(e-a*(w*.5),t+p*.5,A),i.add(Ue);const ze=t+p+_*.5,Z=new it;Z.position.set(e,ze,A),Z.rotation.y=a>0?Math.PI/2:-Math.PI/2;const fe=.24,Se=new b(new se(g+.12,.09,fe),o.teakTrimMat);Se.position.set(0,_*.5+.02,-.02),Z.add(Se);const he=new b(new se(g+.16,.09,fe+.06),o.teakTrimMat);he.position.set(0,-_*.5-.02,.01),Z.add(he);const W=new b(new se(g+.14,.035,.06),o.brassMat);W.position.set(0,-_*.5-.06,.12),Z.add(W);for(const Ne of[-1,1]){const je=new b(new se(.09,_+.06,fe),o.teakTrimMat);je.position.set(Ne*(g*.5+.02),0,-.02),Z.add(je)}const pe=new b(new se(.042,_-.04,.04),o.whiteMat);pe.position.z=.04,Z.add(pe);for(const Ne of[.22,-.22]){const je=new b(new se(g-.04,.038,.04),o.whiteMat);je.position.set(0,Ne,.04),Z.add(je)}const ce=new b(new St(g-.06,_-.06),o.curtainMat);ce.position.z=-.1,Z.add(ce);const Ge=new b(new St(g-.04,_-.04),o.glassPaneMat);Ge.position.z=.02,Z.add(Ge),i.add(Z)}if(P%3===1){const Ue=new b(new Le(.044,.044,r,6),o.whiteMat);Ue.position.set(e+a*.06,t+r*.5,R+.14),i.add(Ue)}if(P%7===2){const Ue=new b(new se(.18,.72,.56),o.fireHoseMat);Ue.position.set(e+a*.1,t+1.15,R+.36),i.add(Ue)}}}function Ha(i,e,t,n,s,r,a,o){const c=new it;c.position.set(e,t,n),c.rotation.y=s;for(const d of[-.27,.27]){const m=new b(new se(.045,.92,.045),r);m.position.set(-.22,.56,d),m.rotation.z=.42,c.add(m);const g=new b(new se(1.18,.045,.045),r);g.position.set(.22,.34,d),g.rotation.z=-.14,c.add(g);const _=new b(new se(.04,.56,.04),r);_.position.set(.16,.24,d),_.rotation.z=-.46,c.add(_);const p=new b(new se(.56,.035,.055),r);p.position.set(-.04,.56,d),c.add(p)}const u=new b(new se(.035,.72,.5),r);u.position.set(-.22,.58,0),u.rotation.z=.42,c.add(u);const l=new b(new se(.95,.04,.48),a);l.position.set(.24,.37,0),l.rotation.z=-.14,c.add(l);const f=new b(new se(.06,.05,.6),o);f.position.set(-.04,.36,0),c.add(f),i.add(c)}function Mm(i,e,t,n,s,r,a){const o=new it;o.position.set(e,t,n),o.rotation.y=s;for(let c=0;c<3;c++){const u=new b(new se(.14,.04,2.05),r);u.position.set(-.16+c*.17,.44,0),o.add(u);const l=new b(new se(.04,.13,2.05),r);l.position.set(-.27-c*.025,.6+c*.16,0),l.rotation.z=.16,o.add(l)}for(const c of[-.88,0,.88]){const u=new b(new se(.52,.44,.07),a);if(u.position.set(0,.22,c),o.add(u),c!==0){const l=new b(new se(.54,.05,.06),a);l.position.set(-.02,.64,c),o.add(l)}}i.add(o)}function Sm(i,e,t,n,s,r,a,o,c,u){const l=new it;l.position.set(e,t,n),l.scale.setScalar(s);const f=new b(new Le(.36,.4,.14,8),c);f.position.y=.07,l.add(f);const d=new b(new Le(.24,.29,1.48,8),a);d.position.y=.82,l.add(d);const m=new it;m.position.set(0,1.62,0),m.rotation.y=r,m.add(new b(new en(.29,8,6),a));const g=new b(new Le(.49,.28,.68,10,1,!0),a);g.rotation.x=Math.PI/2,g.position.set(0,.04,-.26),m.add(g);const _=new b(new Vt(.48,.045,6,10),a);_.position.set(0,.04,-.58),m.add(_);const p=new b(new pi(.45,10),o);p.rotation.y=Math.PI,p.position.set(0,.04,-.56),m.add(p),l.add(m),i.add(l),u&&u.push({head:m,baseRot:r,phase:e*.4+n*.2})}function Ii(i,e,t,n,s,r,a=null,o=null){const c=new C().subVectors(t,e),u=c.length();if(u<.2)return;const l=new C().addVectors(e,t).multiplyScalar(.5),f=Math.atan2(c.x,c.z),d=new it;d.position.set(l.x,l.y,l.z),d.rotation.y=f;const m=new b(new se(.11,.08,u),r);m.position.y=n,d.add(m);for(const _ of[.28,.54,.78]){const p=new b(new se(.048,.045,u),s);p.position.y=n*_,d.add(p)}const g=Math.max(2,Math.round(u/2.4));for(let _=0;_<=g;_++){const p=-u*.5+u*_/g,h=new b(new se(.06,n,.06),s);h.position.set(0,n*.5,p),d.add(h)}if(a&&u>14){const _=Math.max(1,Math.floor(u/18));for(let p=0;p<_;p++){const h=-u*.36+p/Math.max(1,_-1||1)*(u*.72),y=new b(new St(.84,.84),a);if(y.rotation.y=Math.PI/2,y.position.set(.08,n*.56,h),d.add(y),o){const w=new C(.08,n*.56,h).applyAxisAngle(new C(0,1,0),f).add(l);o.push(w)}}}i.add(d)}function Nr(i,e,t,n,s,r,a,o){const c=new it;c.position.set(e,t,n);const u=new b(new Le(.19,.24,.14,8),a);u.position.y=.07,c.add(u);const l=new b(new Le(.085,.14,1.05,8),s);l.position.y=.62,c.add(l);const f=new b(new Le(.24,.24,.16,12),s);f.rotation.z=Math.PI/2,f.position.y=1.24,c.add(f);for(const m of[-.085,.085]){const g=new b(new pi(.2,12),r);g.rotation.y=m>0?Math.PI/2:-Math.PI/2,g.position.set(m,1.24,0),c.add(g)}const d=new it;d.position.set(0,1.24,0);for(const m of[-.11,.11]){const g=new b(new se(.028,.34,.036),s);g.position.set(m,.16,0),d.add(g);const _=new b(new Le(.025,.025,.09,6),a);_.rotation.z=Math.PI/2,_.position.set(m*1.22,.32,0),d.add(_)}d.rotation.x=-.65,c.add(d),i.add(c),o.push({leverPivot:d,worldPos:new C(e,t+1.24,n)})}function Va(i,e,t,n,s,r,a,o,c){const u=new it;u.position.set(e,t,n);const l=new b(new Le(.18,.26,1.02,8),r);l.position.y=.51,u.add(l);const f=new b(new Le(.24,.2,.22,10),s);f.position.y=1.12,u.add(f);const d=new b(new en(.24,10,6,0,Math.PI*2,0,Math.PI*.55),s);d.position.y=1.2,u.add(d);const m=new b(new pi(.13,8),c);m.position.set(0,1.22,.21),u.add(m);const g=new b(new se(.86,.05,.05),s);g.position.y=1.06,u.add(g);const _=new b(new en(.13,8,6),a);_.position.set(-.42,1.1,0),u.add(_);const p=new b(new en(.13,8,6),o);p.position.set(.42,1.1,0),u.add(p),i.add(u)}function Wa(i,e,t,n,s){const r=new it;r.position.set(e,t,n);const a=new b(new Le(.032,.038,1.18,6),s);a.position.y=.59,r.add(a);const o=new b(new Rn(.085,.16,8,1,!0),s);o.rotation.x=Math.PI*.65,o.position.set(0,1.22,.05),r.add(o),i.add(r)}function ym(i,e,t){const n=new it;i.add(n);const s=[],r=[],a=[],o=[],c=[],u=[],l=[],f=[],d=Ae(t,{map:e.superWhite,grimeBaseY:18.5,grimeHeight:1,grimeStrength:.2,side:Ke}),m=Ae(t,{map:e.superWhite,grimeBaseY:15.4,grimeHeight:1,grimeStrength:.22,side:Ke}),g=Ae(t,{map:e.deckWindowsWhite,nightGlowMap:e.deckWindowsGlow,nightGlowColor:16759368,grimeBaseY:12.6,grimeHeight:1.1,grimeStrength:.18,side:Ke}),_=Ae(t,{map:e.promenadeEnclosed,nightGlowMap:e.promenadeGlow,nightGlowColor:16757830,alphaTest:.45,grimeBaseY:15.4,grimeHeight:.7,grimeStrength:.14,side:Ke}),p=Ae(t,{color:9221324,transparent:!0,opacity:.16,depthWrite:!1,side:Ke,grimeStrength:0}),h=Ae(t,{map:e.adeckCeilingSteel,grimeStrength:.06,affineScale:.25,side:Ke}),y=Ae(t,{map:e.deckTeak,grimeStrength:0,wetness:.26,affineScale:.25,side:Ke}),w=Ae(t,{map:e.mastWood,color:10776640,grimeStrength:.1}),M=Ae(t,{map:e.lifeboatCanvas,color:12630444,grimeStrength:.14,affineScale:.35,side:Ke}),P=Ae(t,{map:e.wheelhouseWood,nightGlowMap:e.wheelhouseGlow,nightGlowColor:16755256,grimeBaseY:19.3,grimeHeight:.8,grimeStrength:.14,side:Ke}),R=Ae(t,{map:e.grandDomeGlass,nightGlowMap:e.grandDomeGlow,nightGlowColor:16764002,grimeStrength:.05,side:Ke}),A=Ae(t,{map:e.funnelBuffBlack,grimeBaseY:20.5,grimeHeight:2.2,grimeStrength:.16,side:Ke}),D=Ae(t,{map:e.mastWood,grimeStrength:.1}),S=Ae(t,{map:e.brassMetal,emissive:2103302,nightEmissive:2628616}),E=Ae(t,{map:e.brassMetal,color:13929044,emissive:1313284}),L=Ae(t,{map:e.chainIron,color:8159882,grimeStrength:.14}),O=Ae(t,{color:1448479,grimeStrength:0}),z=Ae(t,{color:9314846,grimeStrength:.2,side:Ke}),q=Ae(t,{map:e.ropeHemp,repeatX:2,repeatY:2}),$=Ae(t,{map:e.lifebuoyTitanic,alphaTest:.45,side:Ke,grimeStrength:.08}),V=Ae(t,{map:e.fireHoseBox,grimeStrength:.1}),re=Ae(t,{map:e.steamerTrunk,grimeStrength:.14}),Y=Ae(t,{map:e.telegraphDial,emissive:1577992,nightEmissive:8021032,side:Ke}),Me=Ae(t,{map:e.clockInclinometer,emissive:1577480,nightEmissive:6442018,side:Ke}),ve=Ae(t,{map:e.lifeboatCanvas,color:15459540,grimeStrength:.1,side:Ke}),De=Ae(t,{map:e.cabinInteriorRoom,emissive:10252850,nightEmissive:16762454,grimeStrength:0,side:Ke}),Ue=Ae(t,{map:e.cabinInteriorRoom,emissive:6439964,nightEmissive:13404208,grimeStrength:0,side:Ke}),ze=Ae(t,{map:e.cabinLaceCurtain,alphaTest:.45,emissive:3812376,nightEmissive:12752978,side:Ke,grimeStrength:0}),Z=Ae(t,{color:7218208,emissive:2362378,nightEmissive:6038036,side:Ke}),fe=Ae(t,{color:15919830,emissive:4339234,nightEmissive:11175494,side:Ke}),Se=Ae(t,{color:8169154,transparent:!0,opacity:.22,depthWrite:!1,side:Ke,grimeStrength:0}),he=Ae(t,{color:16769174,emissive:4732954,nightEmissive:16765032,unlit:!0}),W=Ae(t,{color:16721952,emissive:4458502,nightEmissive:16721944,unlit:!0}),pe=Ae(t,{color:2420312,emissive:410644,nightEmissive:2162512,unlit:!0}),ce={wallMat:d,whiteMat:d,teakTrimMat:w,brassMat:S,fireHoseMat:V,cabinRoomLitMat:De,cabinRoomWarmMat:Ue,curtainMat:ze,carpetMat:Z,cabinCeilMat:fe,glassPaneMat:Se,bulbMat:he},Ge={...ce,wallMat:m},Ne={whiteMat:d,teakTrimMat:w,brassMat:S};n.add(new b(Li(-76.5,76.8,30,12.6,15.45,.08,.11,1),g));const je=Tt(-76.5,14)*2-.16,F=new b(It(je,2.85,.5,6.4,2.85),g);F.position.set(0,14.02,-76.3),n.add(F);const mt=Tt(76.8,14)*2-.16,tt=new b(It(mt,2.85,.5,6.4,2.85),g);tt.position.set(0,14.02,76.6),n.add(tt),n.add(new b(Tn(-79.6,73,36,()=>15.4,.12,.62,.34),y)),n.add(new b(Tn(-75.4,67.4,28,()=>18.36,.14,.36,.38),h));const Qe=new b(It(16.1,2.96,134,6,2.96),m);Qe.position.set(0,16.88,-3),n.add(Qe);for(const j of[-70,64]){const Ce=new b(It(20,2.96,.28,5,2.96),m);Ce.position.set(0,16.88,j),n.add(Ce)}s.push({deck:"A",minX:-10.15,maxX:10.15,minZ:-70.2,maxZ:64.2});for(const j of[-1,1]){Ur(n,j*10,15.4,-70,64,2.96,j,Ge,u,"A");const Ce=new b(new Le(.11,.11,140,8),d);Ce.rotation.x=Math.PI/2,Ce.position.set(j*11.45,18.18,-4),n.add(Ce);const Te=new b(new Le(.035,.035,140,6),L);Te.rotation.x=Math.PI/2,Te.position.set(j*10.65,18.24,-4),n.add(Te)}let Be=0;for(let j=-68;j<=62;j+=4.2){Be++;const Ce=Tt(j,17)-.18;for(const Te of[-1,1]){const Ze=Math.max(1.2,Ce-9.9),x=new b(new se(Ze,.16,.14),d);if(x.position.set(Te*(10+Ze*.5),18.26,j),n.add(x),Be%2===1&&j>-64&&j<56&&(Ha(n,Te*10.68,15.4,j-.5,Te>0?0:Math.PI,w,ve,S),Ha(n,Te*10.68,15.4,j+.65,Te>0?0:Math.PI,w,ve,S)),Be%7===1){const N=new b(new se(.56,.5,.92),re);N.position.set(Te*10.55,15.65,j+1.85),N.rotation.y=Te*.08,n.add(N)}if(Be%2===0&&j>-66&&j<60){const N=Te*11.95,G=new b(new Le(.12,.14,.08,8),S);G.position.set(N,18.3,j),n.add(G);const H=new b(new en(.13,6,5),he);H.position.set(N,18.18,j),n.add(H),Be%4===0&&a.push(new C(N,17.95,j))}}}const ue=new b(It(19.6,2.98,.26,6.4,2.98),_);ue.position.set(0,16.9,-75.4),n.add(ue),Ii(n,new C(-6.8,15.4,-79.5),new C(6.8,15.4,-79.5),1.05,d,w,$,f);const te=new b(new se(24.2,.34,.24),d);te.position.set(0,15.26,-79.55),n.add(te);for(const j of[-11.4,-6.4,0,6.4,11.4]){const Ce=new b(new Le(.11,.13,2.75,6),d);Ce.position.set(j,14,-79.45),n.add(Ce)}for(const j of[-1,1]){const Ce=j*(Tt(-79.4,15.4)-.18),Te=j*(Tt(-75.5,15.4)-.18);Ii(n,new C(Ce,15.4,-79.5),new C(Te,15.4,-75.5),1.05,d,w)}n.add(new b(Li(-75.5,-10,16,15.4,18.42,.12,.155,1),_)),n.add(new b(Li(-75.5,-10,14,16.3,18.15,.15,.15,1),p)),n.add(new b(Li(-10,73,16,15.4,16.38,.12,.14,.35),m)),n.add(new b(Li(-10,73,16,18.16,18.44,.1,.14,.15),d));for(let j=-9.5;j<=72;j+=3.6){const Ce=Tt(j,17)-.2;for(const Te of[-1,1]){const Ze=new b(new se(.18,2.05,.22),d);Ze.position.set(Te*Ce,17.28,j),n.add(Ze);const x=new b(new se(.28,.14,.3),L);x.position.set(Te*Ce,16.38,j),n.add(x);const N=new b(new se(.22,.08,3.65),w);N.position.set(Te*Ce,16.42,j),n.add(N)}}Ii(n,new C(-5.6,15.4,72.8),new C(5.6,15.4,72.8),1.05,d,w,$,f),n.add(new b(Tn(-75.5,67.5,40,()=>18.5,.08,.62,.34),y)),n.add(new b(Li(-75.5,67.5,26,18.3,18.54,.06,.1,.1),d));for(const j of[-1,1])r.push(ai(n,j*10.2,-68.2,18.5,-70.6,19.3,1.35,Ne,"BOAT","BRIDGE")),r.push(ai(n,j*10.8,-75.5,19.3,-79.4,15.4,1.35,Ne,"BRIDGE","A")),r.push(ai(n,j*8.2,-79.5,15.4,-83.8,12.65,1.35,Ne,"A","FWD_WELL")),r.push(ai(n,j*9.8,67.5,18.5,72.5,15.4,1.45,Ne,"BOAT","A")),r.push(ai(n,j*6.8,72.8,15.4,77.2,12.65,1.4,Ne,"A","AFT_WELL"));const T=[[-70.5,-24],[-24,22],[22,67.2]];for(const j of[-1,1])for(const[Ce,Te]of T){const Ze=j*(Tt(Ce,18.5)-.18),x=j*(Tt(Te,18.5)-.18);Ii(n,new C(Ze,18.5,Ce),new C(x,18.5,Te),1.08,d,w,$,f)}Ii(n,new C(-8.4,18.5,67.3),new C(8.4,18.5,67.3),1.08,d,w,$,f);const v=19.3,U=new it;n.add(U);const ee=new b(It(31.6,.82,5.1,1.6,.82),y);ee.position.set(0,18.9,-73.05),U.add(ee);const oe=new b(new se(19.6,1.24,.24),d);oe.position.set(0,v+.62,-75.52),U.add(oe);for(const j of[-1,1]){const Ce=new b(new se(4,1.24,.24),d);Ce.position.set(j*13.8,v+.62,-75.52),U.add(Ce);const Te=new b(new se(6.2,.82,.08),ve);Te.position.set(j*6.5,v+1.15,-75.38),U.add(Te)}const J=new b(new se(19.6,.65,.08),p);J.position.set(0,v+1.56,-75.52),U.add(J);for(const j of[-1,1]){const Ce=j*14.95,Te=new b(new se(2.35,.18,4.7),d);Te.position.set(Ce,v+2.52,-73.3),U.add(Te);const Ze=new b(new se(.22,2.48,4.7),d);Ze.position.set(j*15.84,v+1.24,-73.3),U.add(Ze);const x=new b(new se(2.15,1.25,.2),d);x.position.set(Ce,v+.62,-70.95),U.add(x);const N=new b(new St(.84,.84),$);N.position.set(Ce,v+.72,-70.82),U.add(N),f.push(new C(Ce,v+.72,-70.82));for(const we of[-74.5,-72])jt(U,new C(j*15.4,18.5,we),new C(j*12.6,15.6,we),.12,d);const G=new b(new se(.45,.62,.65),L);G.position.set(j*16.04,v+1.55,-74.6),U.add(G);const H=new b(new se(.22,.44,.25),j<0?W:pe);H.position.set(j*16.12,v+1.55,-74.92),U.add(H);const B=new b(new Le(.05,.06,.65,6),S);B.position.set(j*15.5,v+2.88,-75),U.add(B);const me=new b(new Le(.18,.18,.34,8),S);me.rotation.x=Math.PI/2,me.position.set(j*15.5,v+3.24,-75),U.add(me);const Ee=new b(new pi(.14,8),he);Ee.rotation.y=Math.PI,Ee.position.set(j*15.5,v+3.24,-75.18),U.add(Ee),Wa(U,j*13.6,v,-74.9,S),Nr(U,j*14.2,v,-73.8,S,Y,L,l)}const Re=new C(14.5,v+1.24,-74.85),xe=new b(new Le(.045,.075,1.2,6),S);xe.position.set(Re.x,v+.6,Re.z),U.add(xe);for(const j of[-.075,.075]){const Ce=new b(new Le(.052,.036,.34,8),S);Ce.rotation.x=Math.PI/2,Ce.position.set(Re.x+j,Re.y,Re.z-.05),U.add(Ce)}const ae=6.8,Ye=3.8,ie=-72.7,_e=2.75,Fe=new b(It(ae,1.12,.18,3,1.12),P);Fe.position.set(0,v+.56,ie-Ye*.5),U.add(Fe);const ke=new b(new se(ae,.28,.2),d);ke.position.set(0,v+_e-.14,ie-Ye*.5),U.add(ke);for(const j of[-3.3,-1.65,0,1.65,3.3]){const Ce=new b(new se(.11,1.4,.12),S);Ce.position.set(j,v+1.82,ie-Ye*.5),U.add(Ce)}const K=new b(new St(ae-.24,1.36),Se);K.position.set(0,v+1.82,ie-Ye*.5),U.add(K);const ne=new b(It(ae,_e,.18,3,_e),P);ne.position.set(0,v+_e*.5,ie+Ye*.5),U.add(ne);const de=new b(new se(1.45,.72,.08),Me);de.position.set(0,v+1.78,ie+Ye*.5-.12),U.add(de);for(const j of[-1,1]){const Ce=j*(ae*.5),Te=new b(It(.18,_e,1.7,2,_e),P);Te.position.set(Ce,v+_e*.5,ie-1.05),U.add(Te);const Ze=new b(new se(.2,.58,2.1),d);Ze.position.set(Ce,v+_e-.29,ie+.85),U.add(Ze)}const ye=new b(new se(ae+.45,.24,Ye+.45),M);ye.position.set(0,v+_e+.12,ie),U.add(ye),Va(U,0,v+_e+.24,ie-.35,S,w,W,pe,he);const I=new b(new en(.14,6,4),he);I.position.set(0,v+_e-.14,ie),U.add(I),a.push(new C(0,v+_e-.35,ie));const Q=new C(0,v+1.18,ie-.15),k=new b(new se(.32,1.12,.44),w);k.position.set(Q.x,v+.56,Q.z-.16),U.add(k);const X=new it;X.position.copy(Q),X.add(new b(new Vt(.56,.055,6,12),w));const le=new b(new Le(.11,.11,.18,8),S);le.rotation.x=Math.PI/2,X.add(le);for(let j=0;j<8;j++){const Ce=new b(new Le(.024,.024,1.44,4),w);Ce.rotation.z=j*Math.PI/4,X.add(Ce)}U.add(X),Va(U,0,v,ie-1.25,S,w,W,pe,he),Nr(U,-1.65,v,ie-.65,S,Y,L,l),Nr(U,1.65,v,ie-.65,S,Y,L,l),Wa(U,-2.55,v,ie-1.25,S);const ge=new C(1.15,v+1.55,ie-1.25),He=new b(new Le(.016,.016,1.15,4),q);He.position.set(ge.x,v+2.12,ge.z),U.add(He);const at=new b(new Le(.045,.032,.22,6),S);at.position.copy(ge),U.add(at),s.push({deck:"BRIDGE",minX:-3.55,maxX:3.55,minZ:ie-Ye*.5-.25,maxZ:ie-Ye*.5+.25}),s.push({deck:"BRIDGE",minX:-3.55,maxX:3.55,minZ:ie+Ye*.5-.25,maxZ:ie+Ye*.5+.25});function et(j,Ce,Te,Ze,x=3.05,N=!0){const G=Ce-Ze*.5,H=Ce+Ze*.5,B=Te*.5,me=N?Math.max(1.2,Te-3.9):Te,Ee=new b(It(me,x,Ze-.2,6,x),d);Ee.position.set(j,18.5+x*.5,Ce),n.add(Ee);for(const Ie of[G,H]){const Ve=new b(It(Te,x,.22,5,x),d);Ve.position.set(j,18.5+x*.5,Ie),n.add(Ve)}N&&(Ur(n,j+B,18.5,G+.2,H-.2,x,1,ce,u,"BOAT"),Ur(n,j-B,18.5,G+.2,H-.2,x,-1,ce,u,"BOAT"));const we=new b(new se(Te+.38,.22,Ze+.38),M);we.position.set(j,18.5+x+.11,Ce),n.add(we);for(const Ie of[-1,1]){const Ve=j+Ie*B;Ii(n,new C(Ve,18.5+x+.2,G+.4),new C(Ve,18.5+x+.2,H-.4),.92,d,d)}s.push({deck:"BOAT",minX:j-B-.32,maxX:j+B+.32,minZ:G-.32,maxZ:H+.32})}et(0,-60,16.4,20,3.05,!0);const be=new b(new se(3.2,1.15,2.8),d);be.position.set(-1.5,22.1,-56),n.add(be),et(0,-37.5,16,25,3.05,!0),et(0,-2.5,16.4,45,3.05,!0),et(0,27,15.6,14,3.05,!0),et(0,49,15.4,30,3.05,!0);function Oe(j,Ce,Te){const Ze=new b(new Le(Ce,Ce+.32,.95,14),d);Ze.scale.set(.88,1,1.28),Ze.position.set(0,22.05,j),n.add(Ze);const x=new b(new Vt(Ce,.12,6,16),S);x.rotation.x=Math.PI/2,x.scale.set(.88,1.28,1),x.position.set(0,22.52,j),n.add(x);const N=new b(new en(Ce-.04,14,8,0,Math.PI*2,0,Math.PI*.5),R);N.scale.set(.88,Te,1.28),N.position.set(0,22.52,j),n.add(N);for(let G=0;G<6;G++){const H=new b(new Vt(Ce,.06,4,14,Math.PI),L);H.rotation.y=G*Math.PI/6,H.scale.set(.88,Te,1),H.position.set(0,22.52,j),n.add(H)}a.push(new C(0,24.4,j))}Oe(-35,4.25,.6),Oe(26.5,3.25,.54);const lt=new b(It(11.4,1.35,16.5,5.8,1.35),g);lt.position.set(0,22.3,-4.5),n.add(lt);const Ut=new b(new se(11.8,.18,16.9),M);Ut.position.set(0,23.02,-4.5),n.add(Ut);const Zt=new b(It(10.8,1.25,12,5.6,1.25),g);Zt.position.set(0,22.25,53),n.add(Zt);const _t=new b(new se(11.2,.18,12.4),M);_t.position.set(0,22.92,53),n.add(_t);let hn=0;for(let j=-66;j<=60;j+=4.5){hn++;let Ce=8.2;j>-50&&j<-25?Ce=8:j>20&&j<34?Ce=7.8:j>=34&&(Ce=7.7);for(const Te of[-1,1]){const Ze=Te*Ce;if(hn%3===1&&j>-58&&j<56&&Mm(n,Ze+Te*.52,18.5,j,Te>0?0:Math.PI,w,L),hn%2===0){const x=Ze+Te*.22,N=new b(new Le(.08,.06,.18,6),S);N.position.set(x,21.18,j+1.5),n.add(N);const G=new b(new en(.14,6,5),he);G.position.set(x,21.02,j+1.5),n.add(G),a.push(new C(x+Te*.45,20.9,j+1.5))}}}for(const j of[-51,-21,21])for(const Ce of[-1,1]){const Te=Ce*8.35;for(let Ze=0;Ze<9;Ze++){const x=new b(new se(.06,.04,.48),L);x.position.set(Te,18.75+Ze*.34,j),n.add(x)}for(const Ze of[-.25,.25]){const x=new b(new se(.06,3.4,.06),d);x.position.set(Te,20.2,j+Ze),n.add(x)}}for(const j of[-48,-28,30,50])for(const Ce of[-1,1]){const Te=new b(new se(1.15,.85,1.45),d);Te.position.set(Ce*6.4,22.05,j),n.add(Te);const Ze=new b(new Le(.24,.24,1.25,8),q);Ze.rotation.z=Math.PI/2,Ze.position.set(Ce*6.4,22.35,j),n.add(Ze)}const mi=[-48,-19,10,39];let Yn=new C(0,36.8,-50.2);mi.forEach((j,Ce)=>{const Te=new it;Te.position.set(0,21.5,j);const Ze=new b(It(7.2,2.2,10.4,4.5,2.2),d);Ze.position.y=.85,Te.add(Ze);const x=new it;x.position.set(0,1.35,0),x.rotation.x=on,Te.add(x);const N=21.2,G=new Le(3.06,3.14,N,18,6,!0);G.scale(1,1,1.26);const H=new b(G,A);H.position.y=N*.5,x.add(H);for(const nt of[.14,.28,.44,.6,.74,.88]){const qe=new b(new Vt(3.12,.065,5,18),nt>=.74?L:S);qe.rotation.x=Math.PI/2,qe.scale.set(1,1.26,1),qe.position.y=N*nt,x.add(qe)}const B=new Le(2.94,2.94,.35,14);B.scale(1,1,1.24);const me=new b(B,L);me.position.y=N-.55,x.add(me);const Ee=new Vt(3.08,.16,6,18);Ee.rotateX(Math.PI/2),Ee.scale(1,1,1.26);const we=new b(Ee,L);we.position.y=N-.08,x.add(we);for(const nt of[-1,1]){const qe=nt*4.02,Xe=new b(new Le(.14,.16,N-.5,6),d);Xe.position.set(0,N*.49,qe),x.add(Xe);for(const xt of[-.46,.46]){const rt=new b(new Le(.085,.095,N*.44,6),E);rt.position.set(xt,N*.22,qe+nt*.06),x.add(rt);const Ct=new b(new se(.48,.14,.14),E);Ct.position.set(xt*.5,N*.44,qe+nt*.04),x.add(Ct)}for(const xt of[3.5,8.5,13.5,17.5]){const rt=new b(new se(1.15,.12,.24),L);rt.position.set(0,xt,qe-nt*.08),x.add(rt)}}const Ie=2.65,Ve=2.25;for(const nt of[-.22,.22]){const qe=new b(new Le(.032,.032,N-.8,4),L);qe.position.set(Ie+nt*.6,N*.49,Ve-nt*.8),x.add(qe)}for(let nt=.8;nt<N-.8;nt+=.55){const qe=new b(new se(.42,.04,.06),L);qe.rotation.y=-.7,qe.position.set(Ie,nt,Ve),x.add(qe)}if(Ce<2){for(const nt of[-.28,0,.28]){const qe=new b(new Le(.11,.11,1.35+(nt===0?.25:0),8),S);qe.position.set(nt,N*.68,-4.34),x.add(qe)}Ce===0&&Yn.set(0,21.5+1.35+Math.cos(on)*(N*.72),j+Math.sin(on)*(N*.72)-4.4)}n.add(Te);const Je=21.5+1.35+Math.cos(on)*N,We=j+Math.sin(on)*N;o.push({index:Ce,isDummy:Ce===3,position:new C(0,Je,We)});const ct=21.5+1.35+Math.cos(on)*(N*.78),ut=j+Math.sin(on)*(N*.78),vt=[[-8.3,21.6,j-8.5],[8.3,21.6,j-8.5],[-13.4,19.6,j-1.5],[13.4,19.6,j-1.5],[-13.4,19.6,j+6.5],[13.4,19.6,j+6.5],[-8.3,21.6,j+12.5],[8.3,21.6,j+12.5]];for(const[nt,qe,Xe]of vt){const xt=nt<0?-1:1,rt=new C(xt*3.04,ct,ut+(Xe-j)*.14),Ct=new C(nt,qe,Xe);jt(n,rt,Ct,.022,O);const Nn=new C().lerpVectors(Ct,rt,.045),Lt=new b(new Le(.06,.06,.55,6),S);Lt.position.copy(Nn),Lt.quaternion.setFromUnitVectors(new C(0,1,0),new C().subVectors(rt,Ct).normalize()),n.add(Lt)}});const qn=xm(n,e,t),vs=[[-7.6,21.7,-67,1,0],[7.6,21.7,-67,1,0],[-6.2,21.7,-42,1.18,.4],[6.2,21.7,-42,1.18,-.4],[-6.6,21.7,-26,1.12,0],[6.6,21.7,-26,1.12,0],[-6.8,21.7,-12,1.24,.3],[6.8,21.7,-12,1.24,-.3],[-6.8,21.7,3,1.18,0],[6.8,21.7,3,1.18,0],[-6.5,21.7,18,1.12,-.2],[6.5,21.7,18,1.12,.2],[-6.4,21.7,33,1.18,0],[6.4,21.7,33,1.18,0],[-6.4,21.7,46,1.12,.3],[6.4,21.7,46,1.12,-.3],[-5.8,21.7,61,1,Math.PI],[5.8,21.7,61,1,Math.PI],[-9.5,18.5,-16,.92,.15],[9.5,18.5,-16,.92,-.15],[-9.5,18.5,12,.92,.1],[9.5,18.5,12,.92,-.1],[-3.2,16.5,-104,.95,0],[3.2,16.5,-104,.95,0],[-4.5,15.1,102,.95,Math.PI],[4.5,15.1,102,.95,Math.PI]];for(const[j,Ce,Te,Ze,x]of vs)Sm(n,j,Ce,Te,Ze,x,d,z,L,c);function Zn(j,Ce){const Te=new it;Te.position.set(0,12.6,j),Te.rotation.x=on;const Ze=44.8,x=new b(new Le(.18,.58,Ze,10),D);x.position.y=Ze*.5,Te.add(x);const N=new b(new Le(.76,.94,4.2,10),d);N.position.y=2.1,Te.add(N);const G=new b(new Le(.09,.09,9.6,6),D);if(G.rotation.z=Math.PI/2,G.position.y=Ze-3.6,Te.add(G),Ce){const we=new b(new Le(.12,.16,13.5,6),d);we.position.set(0,8.8,-1.6),we.rotation.x=-.28,Te.add(we);for(let ut=4.2;ut<=18.2;ut+=.55){const vt=new b(new se(.42,.045,.08),L);vt.position.set(0,ut,.55-ut/Ze*.25),Te.add(vt)}const Ie=new b(new Le(.95,.8,1.52,10),d);Ie.position.set(0,18.4,-.95),Te.add(Ie);const Ve=new b(new Vt(.95,.085,6,10),w);Ve.rotation.x=Math.PI/2,Ve.position.set(0,19.18,-.95),Te.add(Ve);const Je=new b(new se(.08,.52,.28),S);Je.position.set(0,19.45,-1.85),Te.add(Je);const We=new b(new Rn(.18,.28,8),S);We.position.set(0,19.48,-2.02),Te.add(We);const ct=new b(new en(.28,6,6),Ae(t,{color:16774360,emissive:4471332,nightEmissive:16773826,unlit:!0}));ct.position.set(0,26.2,-.58),Te.add(ct)}n.add(Te);const H=12.6+Math.cos(on)*Ze,B=j+Math.sin(on)*Ze,me=12.6+Math.cos(on)*(Ze-3.6),Ee=j+Math.sin(on)*(Ze-3.6);return{tip:new C(0,H,B),yardY:me,yardZ:Ee}}const Dt=Zn(-89.5,!0),zt=Zn(88.5,!1);jt(n,new C(0,Dt.yardY-4,Dt.yardZ-.6),new C(0,17.6,-133.2),.055,O),jt(n,new C(0,Dt.yardY-12,Dt.yardZ-1.8),new C(0,16.6,-118),.05,O);for(const j of[-1,1])jt(n,new C(j*.4,Dt.yardY-6,Dt.yardZ),new C(j*11.5,13,-86),.045,O),jt(n,new C(j*.4,Dt.yardY-6,Dt.yardZ),new C(j*12.6,19.3,-74),.045,O),jt(n,new C(j*.4,zt.yardY-6,zt.yardZ),new C(j*11.4,13,91.5),.045,O),jt(n,new C(j*.4,zt.yardY-6,zt.yardZ),new C(j*12.2,18.6,72),.045,O);jt(n,new C(0,zt.yardY-6,zt.yardZ),new C(0,16,131.5),.055,O);for(const j of[-3.6,-1.2,1.2,3.6]){const Ce=new C(j,Dt.yardY,Dt.yardZ),Te=new C(j,(Dt.yardY+zt.yardY)*.5-3.4,(Dt.yardZ+zt.yardZ)*.5),Ze=new C(j,zt.yardY,zt.yardZ);jt(n,Ce,Te,.036,O),jt(n,Te,Ze,.036,O)}jt(n,new C(-1.2,Dt.yardY-1.2,-32),new C(-1.5,22.65,-56),.04,O),jt(n,new C(1.2,Dt.yardY-1.2,-32),new C(-1.1,22.65,-56),.04,O);const nr=Ae(t,{map:e.flagWhiteStar,alphaTest:.45,side:Ke}),gi=new b(new St(6.4,3.2,4,2),nr);return gi.rotation.y=Math.PI/2,gi.position.set(0,zt.tip.y-1.6,zt.tip.z+3.2),n.add(gi),{superGroup:n,funnelMouths:o,whiteStarFlag:gi,deckLampPositions:a,deckHouseColliders:s,stairRamps:r,rotatingVents:c,interactiveProps:{helmWheelMesh:X,helmPos:Q,telegraphLevers:l,whistleCordPos:ge,whistleWorldPos:Yn,binoPos:Re,boat6Davit:qn.boat6Davit,updateLifeboats:qn.update,interactiveDoors:u,lifebuoyPositions:f}}}function Rc(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Rt;let u=0;for(let l=0;l<i.length;++l){const f=i[l];let d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,m,l),u+=m}}if(t){let l=0;const f=[];for(let d=0;d<i.length;++d){const m=i[d].index;for(let g=0;g<m.count;++g)f.push(m.getX(g)+l);l+=i[d].attributes.position.count}c.setIndex(f)}for(const l in r){const f=Xa(r[l]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,f)}for(const l in a){const f=a[l][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let d=0;d<f;++d){const m=[];for(let _=0;_<a[l].length;++_)m.push(a[l][_][d]);const g=Xa(m);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(g)}}return c}function Xa(i){let e,t,n,s=-1,r=0;for(let u=0;u<i.length;++u){const l=i[u];if(e===void 0&&(e=l.array.constructor),e!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=l.itemSize),t!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=l.gpuType),s!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*t}const a=new e(r),o=new tn(a,t,n);let c=0;for(let u=0;u<i.length;++u){const l=i[u];if(l.isInterleavedBufferAttribute){const f=c/t;for(let d=0,m=l.count;d<m;d++)for(let g=0;g<t;g++){const _=l.getComponent(d,g);o.setComponent(d+f,g,_)}}else a.set(l.array,c);c+=l.count*t}return s!==void 0&&(o.gpuType=s),o}function Em(i,e,t,n,s,r,a){const o=Ae(s,{map:n.officerCoat,grimeStrength:.1}),c=Ae(s,{color:14461060,grimeStrength:.08}),u=Ae(s,{color:15789280,grimeStrength:.08}),l=Ae(s,{color:1447964,grimeStrength:.12}),f=Ae(s,{map:n.brassMetal,emissive:1971718,nightEmissive:3153928}),d=Ae(s,{color:16765030,emissive:7226380,nightEmissive:16758840,unlit:!0});function m(ne=1){const de=new it;de.scale.setScalar(ne),de.add(new b(new Le(.09,.11,.08,6),f));const ye=new b(new Le(.072,.072,.17,6),d);ye.position.y=.125,de.add(ye);const I=new b(new Rn(.11,.09,6),f);I.position.y=.245,de.add(I);for(let Q=0;Q<4;Q++){const k=Q*Math.PI/2,X=new b(new se(.015,.19,.015),f);X.position.set(Math.cos(k)*.086,.125,Math.sin(k)*.086),de.add(X)}return de}const g=new it;t.add(g);const _=new b(new se(.13,.13,.44),o);_.position.set(.25,-.22,-.34),_.rotation.set(.16,-.14,-.1),g.add(_);for(const ne of[-.07,-.12]){const de=new b(new se(.138,.138,.022),f);de.position.set(.23,-.19,-.43+ne),de.rotation.set(.16,-.14,-.1),g.add(de)}const p=new b(new se(.085,.085,.1),c);p.position.set(.21,-.15,-.57),g.add(p);const h=m(.84);h.position.set(.21,-.36,-.59),g.add(h);const y=new it;e.add(y);const w=new b(new se(.46,.66,.26),o);w.position.y=1.15,y.add(w);const M=new b(new se(.48,.28,.28),o);M.position.y=.72,y.add(M);const P=new b(new se(.23,.25,.23),c);P.position.y=1.62,y.add(P);const R=new b(new Le(.14,.135,.07,8),o);R.position.y=1.73,y.add(R);const A=new b(new Le(.175,.145,.075,8),u);A.position.y=1.79,y.add(A);const D=new b(new se(.18,.028,.12),l);D.position.set(0,1.71,-.14),D.rotation.x=.22,y.add(D);const S=new b(new se(.05,.05,.02),f);S.position.set(0,1.75,-.145),y.add(S);function E(ne,de,ye,I,Q,k){const X=new it;X.position.y=Q;const le=new b(new se(ne,de,ye),I);return le.position.y=k,X.add(le),X}const L=E(.17,.74,.18,l,.74,-.37);L.position.x=-.13,y.add(L);const O=E(.17,.74,.18,l,.74,-.37);O.position.x=.13,y.add(O);const z=E(.14,.62,.14,o,1.44,-.28);z.position.x=-.31,y.add(z);const q=E(.14,.62,.14,o,1.44,-.28);q.position.x=.31,y.add(q);const $=m(1);$.position.set(0,-.78,-.1),q.add($);const V=[];r.forEach(ne=>{const de=ne.isDummy?4:12;for(let ye=0;ye<de;ye++)V.push({origin:ne.position.clone(),isDummy:ne.isDummy,age:ye/de,speed:ne.isDummy?.16+Math.random()*.05:.11+Math.random()*.035,driftX:(Math.random()-.5)*4.5,frameSeed:Math.floor(Math.random()*8)})});const re=V.length,Y=new St(1,1),Me=new Float32Array(re),ve=new Float32Array(re),De=new Float32Array(re*3);for(let ne=0;ne<re;ne++){const de=V[ne];Me[ne]=de.frameSeed,ve[ne]=de.isDummy?.25:.72;const ye=de.isDummy?[.85,.88,.92]:[.36,.34,.32];De[ne*3]=ye[0],De[ne*3+1]=ye[1],De[ne*3+2]=ye[2]}const Ue=new us(Me,1),ze=new us(ve,1);Y.setAttribute("aFrame",Ue),Y.setAttribute("aAlpha",ze),Y.setAttribute("aTint",new us(De,3));const Z=new Bt({uniforms:{uMap:{value:n.fxCoalSmoke},uNightMix:s.uNightMix,uFogColor:s.uFogColor,uFogDensity:s.uFogDensity},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,side:Ke}),fe=new da(Y,Z,re);fe.frustumCulled=!1,e.add(fe);const Se=Ae(s,{map:n.fxWakeFoam,repeatX:1,repeatY:7,transparent:!0,opacity:.76,depthWrite:!1,side:Ke,grimeStrength:0,emissive:1450536,nightEmissive:33e4}),he=new St(34,175,4,12);he.rotateX(-Math.PI/2);const W=he.attributes.position;for(let ne=0;ne<W.count;ne++){const de=(W.getZ(ne)+87.5)/175;W.setX(ne,W.getX(ne)*(.45+de*1.15))}he.computeVertexNormals();const pe=new b(he,Se);pe.position.set(0,.26,212),e.add(pe);const ce=Ae(s,{map:n.fxWakeFoam,repeatX:1,repeatY:10,transparent:!0,opacity:.72,depthWrite:!1,side:Ke,grimeStrength:0,emissive:1582638,nightEmissive:330258}),Ge=[],Ne=[],je=[];for(let ne=0;ne<2;ne++){const de=ne===0?1:-1,ye=Ge.length/3,I=24;for(let Q=0;Q<=I;Q++){const k=-134+264*Q/I,X=Tt(k,.5),le=2.4+Math.max(0,(k+134)/264)*5.8;Ge.push(de*(X-.1),.34,k),Ne.push(.15,Q/I),Ge.push(de*(X+le),.18,k),Ne.push(.95,Q/I)}for(let Q=0;Q<I;Q++){const k=ye+Q*2,X=ye+Q*2+1,le=ye+(Q+1)*2+1,ge=ye+(Q+1)*2;je.push(k,X,ge,X,le,ge)}}const F=new Rt;F.setAttribute("position",new ht(Ge,3)),F.setAttribute("uv",new ht(Ne,2)),F.setIndex(je),F.computeVertexNormals(),e.add(new b(F,ce));const mt=18,tt=Ae(s,{map:n.bowSprayFx,transparent:!0,opacity:.78,depthWrite:!1,side:Ke,grimeStrength:0,emissive:2240568,nightEmissive:396052}),Qe=new da(new St(1,1),tt,mt);Qe.frustumCulled=!1,e.add(Qe);const Be=[];for(let ne=0;ne<mt;ne++)Be.push({signX:ne%2===0?1:-1,age:ne/mt,speed:.42+ne%5*.07,zOff:ne%7*2.8});const ue=Ae(s,{map:n.bowSprayFx,color:16054524,transparent:!0,opacity:.85,depthWrite:!1,side:Ke,grimeStrength:0,emissive:3817542,nightEmissive:1448996}),te=new St(1,1),T=[];for(let ne=0;ne<10;ne++){const de=new b(te,ue);de.visible=!1,de.frustumCulled=!1,e.add(de),T.push({mesh:de,age:2,origin:new C,driftX:(ne%3-1)*1.4})}function v(ne){T.forEach((de,ye)=>{de.origin.copy(ne),de.age=-(ye*.16),de.mesh.visible=!1})}const U=new it;U.position.set(42,-2.5,-218);const ee=Ae(s,{map:n.icebergIce,repeatX:2,repeatY:2,grimeBaseY:-2,grimeHeight:4.5,grimeStrength:.22,emissive:264724,nightEmissive:858924}),oe=new b(new Rn(22,31,6),ee);oe.position.set(0,14,0),oe.scale.set(1.3,1,.9),oe.rotation.y=.4,U.add(oe);const J=new b(new Rn(16,22,5),ee);J.position.set(-16,9.5,6),J.rotation.set(.08,1.1,.14),U.add(J);const Re=new b(new Fo(15,0),ee);Re.position.set(14,5.2,-5),Re.scale.set(1.5,.62,1.15),U.add(Re),U.visible=!1,i.add(U);const xe=new Bt({uniforms:{uNightMix:s.uNightMix,uColor:{value:new $e(16757830)}},vertexShader:`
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
    `,transparent:!0,depthWrite:!1,blending:Fr,side:Ke}),ae=[],Ye=new Rn(1.75,2.8,7,1,!0);a.forEach(ne=>{const de=Ye.clone();de.translate(ne.x,ne.y-1.38,ne.z),ae.push(de)}),Ye.dispose();let ie=null;if(ae.length>0){const ne=Rc(ae,!1);ae.forEach(de=>de.dispose()),ie=new b(ne,xe),ie.frustumCulled=!1,e.add(ie)}function _e(ne,de){if(!ne)return;const ye=ne.geometry.attributes.position;for(let I=0;I<ye.count;I++){const Q=ye.getX(I),k=Math.max(0,(Q+3.2)/6.4);ye.setZ(I,Math.sin(de*5.2-k*4.5)*.42*k)}ye.needsUpdate=!0}const Fe=new qt,ke=new C;function K(ne,de,ye,I,Q,k={}){const X=typeof k.engineSpeedFactor=="number"?k.engineSpeedFactor:1,le=.35+Math.abs(X)*.75;for(let be=0;be<re;be++){const Oe=V[be];Oe.age+=ne*Oe.speed*le,Oe.age>=1&&(Oe.age-=1);const lt=Oe.age,Ut=Oe.isDummy?lt*11:Math.pow(lt,.72)*19.5,Zt=Oe.isDummy?lt*26:lt*(24+Math.max(.1,X)*52),_t=Oe.driftX*lt+Math.sin(de*.8+Oe.frameSeed)*1.4*lt;Fe.position.set(Oe.origin.x+_t,Oe.origin.y+Ut,Oe.origin.z+Zt),Fe.quaternion.copy(I.quaternion);const hn=Oe.isDummy?2.8+lt*7.2:5.2+lt*18;Fe.scale.set(hn,hn,1),Fe.updateMatrix(),fe.setMatrixAt(be,Fe.matrix);const mi=Math.min(1,lt*5.5),Yn=Math.pow(Math.max(0,1-lt),1.35);ve[be]=mi*Yn*(Oe.isDummy?.28:.48+Math.abs(X)*.34),Me[be]=Math.floor((Oe.frameSeed+lt*10)%8)}fe.instanceMatrix.needsUpdate=!0,ze.needsUpdate=!0,Ue.needsUpdate=!0;for(let be=0;be<T.length;be++){const Oe=T[be];if(Oe.age<1.2)if(Oe.age+=ne*.85,Oe.age>=0&&Oe.age<1.15){Oe.mesh.visible=!0;const lt=Oe.age/1.15;Oe.mesh.position.set(Oe.origin.x+Oe.driftX*lt,Oe.origin.y+lt*9.5,Oe.origin.z+lt*14),Oe.mesh.quaternion.copy(I.quaternion);const Ut=2+lt*7.8;Oe.mesh.scale.set(Ut,Ut,1)}else Oe.mesh.visible=!1;else Oe.mesh.visible=!1}Se.uniforms.uUvOffset.value.y-=ne*.55*X,ce.uniforms.uUvOffset.value.y-=ne*.72*X;const ge=Math.abs(X)>.12;if(Qe.visible=ge,ge){for(let be=0;be<mt;be++){const Oe=Be[be];Oe.age+=ne*Oe.speed*Math.max(.25,Math.abs(X)),Oe.age>=1&&(Oe.age-=1);const lt=Oe.age,Ut=-133.5+Oe.zOff+lt*18,Zt=Tt(Ut,1);Fe.position.set(Oe.signX*(Zt+.5+lt*4.8),.4+Math.sin(lt*Math.PI)*(3.6-ye*2),Ut),Fe.quaternion.copy(I.quaternion);const _t=(1.8+lt*4.2)*(1-ye*.45);Fe.scale.set(_t,_t,1),Fe.updateMatrix(),Qe.setMatrixAt(be,Fe.matrix)}Qe.instanceMatrix.needsUpdate=!0}if(ie&&(ie.visible=ye>.03),k.propellers)for(const be of k.propellers)be.mesh.rotation.z+=ne*be.speed*X;if(k.rotatingVents)for(let be=0;be<k.rotatingVents.length;be+=4){const Oe=k.rotatingVents[be];Oe.head.rotation.y=Oe.baseRot+Math.sin(de*.35+Oe.phase)*.16}const He=Q.lanternOn!==!1;d.uniforms.uColor.value.setHex(He?16765030:2500652),d.uniforms.uEmissive.value.setHex(He?7226380:0),d.uniforms.uNightEmissive.value.setHex(He?16758840:0),U.visible=ye>.08,U.visible&&(U.position.y=-2.5+Math.sin(de*.45)*.25),_e(k.whiteStarFlag,de),_e(k.redEnsign,de+1.4);const at=Q.isMoving?1:0,et=de*(Q.isSprinting?10.5:7);if(g.visible=Q.mode==="walk"&&!Q.thirdPerson&&!Q.binocularActive,y.visible=Q.thirdPerson||Q.mode==="freefly",g.visible&&(g.position.x=Math.sin(et*.5)*.015*at,g.position.y=Math.abs(Math.cos(et*.5))*-.02*at,h.rotation.z=Math.sin(de*2.4)*.04+Math.cos(et*.5)*.09*at,h.rotation.x=Math.sin(et*.5)*.07*at),y.visible){y.position.set(Q.playerPos.x,Q.playerPos.y-1.65,Q.playerPos.z),y.rotation.y=Q.playerYaw;const be=Math.sin(et)*.48*at;L.rotation.x=be,O.rotation.x=-be,z.rotation.x=-be*.75,q.rotation.x=.25+be*.3,$.rotation.x=-.25-be*.2}return g.visible?h.getWorldPosition(ke):$.getWorldPosition(ke),ke}return{fpRig:g,tpRig:y,icebergGroup:U,triggerWhistleSteam:v,update:K}}function wm(i,e=[]){i.updateMatrixWorld(!0);const t=new Set;for(const o of e)o&&o.traverse(c=>t.add(c));const n=new Map;let s=0;i.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||t.has(o)||!o.geometry||!o.material||Array.isArray(o.material)||!o.geometry.attributes.position)return;s++;const c=o.material;n.has(c)||n.set(c,{geoms:[],meshes:[]});const u=n.get(c),l=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();if(l.applyMatrix4(o.matrixWorld),l.attributes.normal||l.computeVertexNormals(),!l.attributes.uv){const f=l.attributes.position.count;l.setAttribute("uv",new tn(new Float32Array(f*2),2))}for(const f of Object.keys(l.attributes))f!=="position"&&f!=="normal"&&f!=="uv"&&l.deleteAttribute(f);l.morphAttributes={},l.clearGroups(),u.geoms.push(l),u.meshes.push(o)});const r=new it;r.name="BatchedStaticTitanic";let a=0;for(const[o,{geoms:c,meshes:u}]of n.entries()){if(c.length<2){c.forEach(d=>d.dispose());continue}const l=Rc(c,!1);if(c.forEach(d=>d.dispose()),!l)continue;l.computeBoundingSphere();const f=new b(l,o);f.frustumCulled=!1,r.add(f),a++;for(const d of u)d.parent&&d.parent.remove(d),d.geometry&&d.geometry.dispose()}return i.add(r),{originalMeshCount:s,mergedDrawCalls:a}}const mn=1.65,To=19.3,ds=18.5,Cc=15.4,Tm=[{id:"boat-deck",label:"1 · BOAT DECK",mode:"walk",deck:"BOAT",pos:[9.8,ds+mn,-45.5],yaw:.1,pitch:.01},{id:"wheelhouse",label:"2 · WHEELHOUSE",mode:"walk",deck:"BRIDGE",pos:[0,To+mn,-71.55],yaw:0,pitch:-.04},{id:"bridge-wing",label:"3 · BRIDGE WING",mode:"walk",deck:"BRIDGE",pos:[13.9,To+mn,-73.4],yaw:.12,pitch:-.06},{id:"a-deck",label:"4 · A-DECK PROM",mode:"walk",deck:"A",pos:[12,Cc+mn,-24],yaw:Math.PI-.04,pitch:0},{id:"boat6-davit",label:"5 · BOAT #6 DAVIT",mode:"walk",deck:"BOAT",pos:[-10.6,ds+mn,-46.8],yaw:-2.45,pitch:-.1},{id:"forecastle",label:"6 · BOW FORECASTLE",mode:"walk",deck:"FORECASTLE",pos:[4.2,Jt(-112)+mn,-112],yaw:.15,pitch:-.08},{id:"poop-deck",label:"7 · STERN POOP",mode:"walk",deck:"POOP",pos:[4.8,Jt(106)+mn,106],yaw:Math.PI+.18,pitch:-.06},{id:"profile",label:"8 · FULL SHIP CAM",mode:"freefly",pos:[220,28,6],lookAt:[0,17.5,-2]}];function bm(i,e,t,n,s={}){const r=new Set,a="ontouchstart"in window||navigator.maxTouchPoints>0;a&&document.body.classList.add("is-touch");const o={mode:"walk",thirdPerson:!1,nightMode:!1,lanternOn:!0,binocularActive:!1,leaningOnRail:!1,flyFast:!1,currentDeck:"BOAT",playerPos:new C(9.8,ds+mn,-45.5),playerYaw:.1,playerPitch:.01,flyPos:new C(92,21,-192),flyYaw:0,flyPitch:0,isMoving:!1,isSprinting:!1,menuOpen:!1};i.rotation.order="YXZ";const c=new C,u=new C,l=new C,f=new C;function d(ue,te){const T=new C(...ue),v=new C(...te),U=new C().subVectors(v,T).normalize(),ee=Math.atan2(-U.x,-U.z),oe=Math.asin(Math.max(-.98,Math.min(.98,U.y)));return{pos:T,yaw:ee,pitch:oe}}function m(ue,te){return ue==="BRIDGE"?To:ue==="BOAT"?ds:ue==="A"?Cc:ue==="FWD_WELL"||ue==="AFT_WELL"?12.6+Vn(te):ue==="FORECASTLE"||ue==="POOP"?Jt(te)-.06:ds}function g(ue){switch(ue){case"BRIDGE":return[-75.3,-70.6];case"BOAT":return[-70.5,67.6];case"A":return[-79.5,72.9];case"FWD_WELL":return[-95.5,-77];case"FORECASTLE":return[-132.5,-96];case"AFT_WELL":return[76.8,96.6];case"POOP":return[97,132];default:return[-70.5,67.6]}}const _=document.getElementById("debug-menu"),p=document.getElementById("dbg-list"),h=document.getElementById("dbg-status"),y=document.getElementById("btn-freecam"),w=document.getElementById("btn-time"),M=document.getElementById("btn-view"),P=document.getElementById("btn-decks"),R=document.getElementById("btn-close-menu"),A=document.getElementById("btn-lantern"),D=document.getElementById("freecam-vert"),S=document.getElementById("btn-fly-up"),E=document.getElementById("btn-fly-down"),L=document.getElementById("btn-fly-fast"),O=document.getElementById("joy-knob");function z(){const ue=o.mode==="freefly";if(y&&(y.textContent=ue?"WALK":"FREE CAM",y.classList.toggle("active",ue)),D&&D.classList.toggle("hidden",!ue),L&&L.classList.toggle("active",o.flyFast),w&&(w.textContent=o.nightMode?"NIGHT":"NOON",w.classList.toggle("active",o.nightMode)),M&&(M.textContent=o.thirdPerson?"3RD":"1ST",M.classList.toggle("active",o.thirdPerson&&!ue)),A&&A.classList.toggle("active",o.lanternOn),h){const te=o.nightMode?"ACT 2: MIDNIGHT":"ACT 1: NOON",T=ue?"FREE-CAM DRONE":`DECK: ${o.currentDeck}`;h.textContent=`${te} · ${T}`}}function q(ue){if(o.binocularActive=!1,o.leaningOnRail=!1,s.onBinocularChange&&s.onBinocularChange(!1),ue.mode==="walk")o.mode="walk",o.currentDeck=ue.deck||"BOAT",o.playerPos.set(...ue.pos),o.playerYaw=ue.yaw,o.playerPitch=ue.pitch;else{o.mode="freefly";const te=d(ue.pos,ue.lookAt);o.flyPos.copy(te.pos),o.flyYaw=te.yaw,o.flyPitch=te.pitch}z()}function $(ue){o.menuOpen=typeof ue=="boolean"?ue:!o.menuOpen,_&&_.classList.toggle("hidden",!o.menuOpen),o.menuOpen&&document.pointerLockElement&&document.exitPointerLock(),z()}function V(ue){o.nightMode=typeof ue=="boolean"?ue:!o.nightMode,s.onNightToggle&&s.onNightToggle(o.nightMode),z()}function re(){o.mode==="freefly"&&(o.mode="walk"),o.thirdPerson=!o.thirdPerson,z()}function Y(){o.binocularActive=!1,s.onBinocularChange&&s.onBinocularChange(!1),o.mode==="walk"?(o.mode="freefly",o.flyPos.copy(o.playerPos),o.flyPos.y+=1.6,o.flyYaw=o.playerYaw,o.flyPitch=o.playerPitch):o.mode="walk",z()}function Me(){o.lanternOn=!o.lanternOn,s.onLanternToggle&&s.onLanternToggle(o.lanternOn),z()}const ve=(ue,te)=>{ue&&ue.addEventListener("click",T=>{T.stopPropagation(),te()})};ve(y,Y),ve(w,()=>V()),ve(M,re),ve(P,()=>$()),ve(R,()=>$(!1)),ve(A,Me),ve(L,()=>{o.flyFast=!o.flyFast,z()});let De=!1,Ue=!1;const ze=(ue,te)=>{if(!ue)return;ue.addEventListener("pointerdown",v=>{v.stopPropagation(),te(!0),ue.classList.add("active")});const T=()=>{te(!1),ue.classList.remove("active")};ue.addEventListener("pointerup",T),ue.addEventListener("pointercancel",T),ue.addEventListener("pointerleave",T)};ze(S,ue=>De=ue),ze(E,ue=>Ue=ue),p&&(p.innerHTML="",Tm.forEach(ue=>{const te=document.createElement("button");te.className="dbg-btn",te.textContent=ue.label,te.addEventListener("click",()=>{q(ue),$(!1)}),p.appendChild(te)})),window.addEventListener("keydown",ue=>{const te=ue.code;if(te==="KeyM")return $();if(te==="KeyT")return V();if(te==="KeyV")return re();if(te==="KeyF")return Y();if(te==="KeyL")return Me();if(te==="KeyE"){o.mode==="walk"&&s.onInteract?s.onInteract():r.add(te);return}if(te==="Escape"){if(o.binocularActive){o.binocularActive=!1,s.onBinocularChange&&s.onBinocularChange(!1);return}if(o.menuOpen)return $(!1)}r.add(te)}),window.addEventListener("keyup",ue=>r.delete(ue.code));let Z=!1,fe=0,Se=0;e.addEventListener("mousedown",ue=>{if(!o.menuOpen&&(Z=!0,fe=ue.clientX,Se=ue.clientY,e.requestPointerLock))try{e.requestPointerLock()}catch{}}),window.addEventListener("mouseup",()=>{Z=!1}),window.addEventListener("mousemove",ue=>{if(o.menuOpen)return;let te=0,T=0;if(document.pointerLockElement===e)te=ue.movementX,T=ue.movementY;else if(Z)te=ue.clientX-fe,T=ue.clientY-Se,fe=ue.clientX,Se=ue.clientY;else return;const v=o.binocularActive?9e-4:.0024;o.mode==="walk"?(o.playerYaw-=te*v,o.playerPitch=Math.max(-1.35,Math.min(1.35,o.playerPitch-T*v))):(o.flyYaw-=te*v,o.flyPitch=Math.max(-1.45,Math.min(1.45,o.flyPitch-T*v)))});let he=null,W=null;const pe={x:0,y:0},ce={x:0,y:0},Ge={x:0,y:0};function Ne(ue,te){O&&(O.style.transform=`translate3d(${(ue*30).toFixed(1)}px, ${(te*30).toFixed(1)}px, 0)`)}e.addEventListener("touchstart",ue=>{if(!o.menuOpen)for(const te of ue.changedTouches)te.clientX<window.innerWidth*.45&&he===null?(he=te.identifier,pe.x=te.clientX,pe.y=te.clientY,ce.x=0,ce.y=0,Ne(0,0)):W===null&&(W=te.identifier,Ge.x=te.clientX,Ge.y=te.clientY)},{passive:!0}),e.addEventListener("touchmove",ue=>{if(!o.menuOpen){for(const te of ue.changedTouches)if(te.identifier===he){const T=te.clientX-pe.x,v=te.clientY-pe.y,U=Math.hypot(T,v),ee=40,oe=Math.min(U,ee),J=U>3?T/U*(oe/ee):0,Re=U>3?v/U*(oe/ee):0;ce.x=J,ce.y=Re,Ne(J,Re)}else if(te.identifier===W){const T=te.clientX-Ge.x,v=te.clientY-Ge.y;Ge.x=te.clientX,Ge.y=te.clientY;const U=o.binocularActive?.002:.0056;o.mode==="walk"?(o.playerYaw-=T*U,o.playerPitch=Math.max(-1.35,Math.min(1.35,o.playerPitch-v*U))):(o.flyYaw-=T*U,o.flyPitch=Math.max(-1.45,Math.min(1.45,o.flyPitch-v*U)))}}},{passive:!0});const je=ue=>{for(const te of ue.changedTouches)te.identifier===he?(he=null,ce.x=0,ce.y=0,Ne(0,0)):te.identifier===W&&(W=null)};e.addEventListener("touchend",je,{passive:!0}),e.addEventListener("touchcancel",je,{passive:!0});const F=document.getElementById("rotate-overlay"),mt=document.getElementById("btn-force-landscape");function tt(ue){if(!F)return;const te=!ue&&a&&window.innerHeight>window.innerWidth;F.classList.toggle("hidden",!te)}mt&&mt.addEventListener("click",async()=>{try{document.documentElement.requestFullscreen&&await document.documentElement.requestFullscreen(),screen.orientation&&screen.orientation.lock&&await screen.orientation.lock("landscape")}catch{}});function Qe(ue,te){let T=ue,v=te,U=m(o.currentDeck,v),ee=!1;for(let xe=0;xe<n.length;xe++){const ae=n[xe];if(o.currentDeck!==ae.fromZone&&o.currentDeck!==ae.toZone)continue;const Ye=Math.min(ae.zStart,ae.zEnd)-.55,ie=Math.max(ae.zStart,ae.zEnd)+.55;if(T>=ae.minX&&T<=ae.maxX&&v>=Ye&&v<=ie){ee=!0;const _e=Math.max(0,Math.min(1,(v-ae.zStart)/(ae.zEnd-ae.zStart)));U=ae.yStart+(ae.yEnd-ae.yStart)*_e,_e<=.25&&o.currentDeck!==ae.fromZone?(o.currentDeck=ae.fromZone,z()):_e>=.75&&o.currentDeck!==ae.toZone&&(o.currentDeck=ae.toZone,z());break}}if(!ee){const[xe,ae]=g(o.currentDeck);v=Math.max(xe,Math.min(ae,v)),U=m(o.currentDeck,v)}const oe=o.currentDeck==="BRIDGE"?15.25:Math.max(1.2,Tt(v,U)-.72);T=Math.max(-oe,Math.min(oe,T));const J=.36;for(let xe=0;xe<t.length;xe++){const ae=t[xe];if(ae.deck===o.currentDeck&&T+J>ae.minX&&T-J<ae.maxX&&v+J>ae.minZ&&v-J<ae.maxZ){const Ye=Math.abs(T+J-ae.minX),ie=Math.abs(ae.maxX-(T-J)),_e=Math.abs(v+J-ae.minZ),Fe=Math.abs(ae.maxZ-(v-J)),ke=Math.min(Ye,ie,_e,Fe);ke===Ye?T=ae.minX-J:ke===ie?T=ae.maxX+J:ke===_e?v=ae.minZ-J:v=ae.maxZ+J}}const Re=o.leaningOnRail?mn-.34:mn;o.playerPos.set(T,U+Re,v)}function Be(ue){const te=(r.has("KeyW")||r.has("ArrowUp")?1:0)-(r.has("KeyS")||r.has("ArrowDown")?1:0)-ce.y,T=(r.has("KeyD")||r.has("ArrowRight")?1:0)-(r.has("KeyA")||r.has("ArrowLeft")?1:0)+ce.x,v=(r.has("Space")||r.has("KeyE")||De?1:0)-(r.has("KeyC")||r.has("KeyQ")||Ue?1:0);if(o.isSprinting=r.has("ShiftLeft")||r.has("ShiftRight")||o.flyFast,o.mode==="walk"){const U=o.isSprinting?8:4.8;c.set(-Math.sin(o.playerYaw),0,-Math.cos(o.playerYaw)),u.set(Math.cos(o.playerYaw),0,-Math.sin(o.playerYaw)),l.set(0,0,0).addScaledVector(c,te).addScaledVector(u,T);const ee=l.lengthSq();if(o.isMoving=ee>.008&&!o.binocularActive,o.isMoving){o.leaningOnRail&&(o.leaningOnRail=!1);const oe=Math.min(1,Math.sqrt(ee));l.normalize().multiplyScalar(U*oe*ue)}else l.set(0,0,0);Qe(o.playerPos.x+l.x,o.playerPos.z+l.z),o.thirdPerson&&!o.binocularActive?(f.set(Math.sin(o.playerYaw)*Math.cos(o.playerPitch),-Math.sin(o.playerPitch),Math.cos(o.playerYaw)*Math.cos(o.playerPitch)),i.position.copy(o.playerPos),i.position.y+=.26,i.position.addScaledVector(f,2.55),i.rotation.set(o.playerPitch,o.playerYaw,0,"YXZ")):(i.position.copy(o.playerPos),i.rotation.set(o.playerPitch,o.playerYaw,0,"YXZ"))}else{const U=o.isSprinting?82:28;c.set(-Math.sin(o.flyYaw)*Math.cos(o.flyPitch),Math.sin(o.flyPitch),-Math.cos(o.flyYaw)*Math.cos(o.flyPitch)),u.set(Math.cos(o.flyYaw),0,-Math.sin(o.flyYaw)),l.set(0,0,0).addScaledVector(c,te).addScaledVector(u,T),l.y+=v,o.isMoving=!1;const ee=l.lengthSq();if(ee>.001){const oe=Math.min(1,Math.sqrt(ee));l.normalize().multiplyScalar(U*oe*ue),o.flyPos.add(l),o.flyPos.y=Math.max(1.5,Math.min(280,o.flyPos.y))}i.position.copy(o.flyPos),i.rotation.set(o.flyPitch,o.flyYaw,0,"YXZ")}}return z(),{state:o,update:Be,applyPreset:q,toggleNight:V,toggleThirdPerson:re,toggleFreeFly:Y,toggleLantern:Me,toggleMenu:$,checkOrientation:tt,setLookAt:d}}class Am{constructor(){this.ctx=null}ensure(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;e&&(this.ctx=new e)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}playTelegraphBell(){const e=this.ensure();if(!e)return;const t=e.currentTime;[0,.14].forEach(n=>{[880,1760,2637].forEach((s,r)=>{const a=e.createOscillator(),o=e.createGain();a.type=r===0?"triangle":"sine",a.frequency.setValueAtTime(s,t+n),o.gain.setValueAtTime(.14/(r+1),t+n),o.gain.exponentialRampToValueAtTime(.001,t+n+.55),a.connect(o),o.connect(e.destination),a.start(t+n),a.stop(t+n+.58)})})}playSteamWhistle(){const e=this.ensure();if(!e)return;const t=e.currentTime,n=2.6;[110,138.6,164.8,220].forEach((l,f)=>{const d=e.createOscillator(),m=e.createBiquadFilter(),g=e.createGain();d.type="sawtooth",d.frequency.setValueAtTime(l*.96,t),d.frequency.linearRampToValueAtTime(l,t+.18),d.frequency.setValueAtTime(l,t+n-.35),d.frequency.linearRampToValueAtTime(l*.94,t+n),m.type="lowpass",m.frequency.setValueAtTime(520,t),g.gain.setValueAtTime(.001,t),g.gain.linearRampToValueAtTime(.075/(f*.45+1),t+.14),g.gain.setValueAtTime(.07/(f*.45+1),t+n-.45),g.gain.exponentialRampToValueAtTime(.001,t+n),d.connect(m),m.connect(g),g.connect(e.destination),d.start(t),d.stop(t+n+.05)});const s=Math.floor(e.sampleRate*n),r=e.createBuffer(1,s,e.sampleRate),a=r.getChannelData(0);for(let l=0;l<s;l++)a[l]=Math.random()*2-1;const o=e.createBufferSource();o.buffer=r;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=1800;const u=e.createGain();u.gain.setValueAtTime(.001,t),u.gain.linearRampToValueAtTime(.05,t+.12),u.gain.exponentialRampToValueAtTime(.001,t+n),o.connect(c),c.connect(u),u.connect(e.destination),o.start(t),o.stop(t+n)}playHelmClick(){const e=this.ensure();if(!e)return;const t=e.currentTime,n=e.createOscillator(),s=e.createGain();n.type="square",n.frequency.setValueAtTime(190,t),n.frequency.exponentialRampToValueAtTime(85,t+.07),s.gain.setValueAtTime(.09,t),s.gain.exponentialRampToValueAtTime(.001,t+.08),n.connect(s),s.connect(e.destination),n.start(t),n.stop(t+.09)}playDavitRatchet(){const e=this.ensure();if(!e)return;const t=e.currentTime;for(let n=0;n<6;n++){const s=t+n*.11,r=e.createOscillator(),a=e.createGain();r.type="triangle",r.frequency.setValueAtTime(240+n%2*40,s),r.frequency.exponentialRampToValueAtTime(95,s+.06),a.gain.setValueAtTime(.11,s),a.gain.exponentialRampToValueAtTime(.001,s+.07),r.connect(a),a.connect(e.destination),r.start(s),r.stop(s+.08)}}playDoorLatch(){const e=this.ensure();if(!e)return;const t=e.currentTime,n=e.createOscillator(),s=e.createGain();n.type="sawtooth",n.frequency.setValueAtTime(140,t),n.frequency.linearRampToValueAtTime(110,t+.18),s.gain.setValueAtTime(.07,t),s.gain.exponentialRampToValueAtTime(.001,t+.22),n.connect(s),s.connect(e.destination),n.start(t),n.stop(t+.24)}}const ni=new Am;function Rm(i,e,t,n){const s=new en(1200,20,12,0,Math.PI*2,0,Math.PI*.56),r=new Bt({uniforms:{uSkyNoon:{value:e},uSkyNight:{value:t},uNightMix:n.uNightMix,uFogColor:n.uFogColor},vertexShader:`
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
    `,side:Wt,depthWrite:!1}),a=new b(s,r);return a.position.y=-32,a.frustumCulled=!1,i.add(a),a}const Ui=[{name:"FULL AHEAD",speed:1,leverAngle:-.68},{name:"HALF AHEAD",speed:.55,leverAngle:-.34},{name:"STOP",speed:.04,leverAngle:0},{name:"FULL ASTERN",speed:-.45,leverAngle:.65}],Vs=[{label:"AMIDSHIPS (0°)",deg:0},{label:"STBD 15°",deg:15},{label:"HARD STBD 35°",deg:35},{label:"AMIDSHIPS (0°)",deg:0},{label:"PORT 15°",deg:-15},{label:"HARD PORT 35°",deg:-35}];async function Cm(){const i=new URLSearchParams(window.location.search),e=i.get("qa"),t=i.get("res"),n="ontouchstart"in window||navigator.maxTouchPoints>0;let s=n?448:512,r=n?252:288;if(t&&t.includes("x")){const[K,ne]=t.split("x").map(de=>parseInt(de,10));K>=240&&ne>=180&&(s=K,r=ne)}const a=document.getElementById("ps2-canvas"),o=new tm({canvas:a,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!!e});o.setPixelRatio(1),o.setSize(s,r,!1),o.outputColorSpace=fi,o.toneMapping=Pn;function c(){if(e)return;const K=window.innerWidth,ne=window.innerHeight,de=s/r;let ye=K,I=K/de;I>ne&&(I=ne,ye=ne*de),a.style.width=`${Math.floor(ye)}px`,a.style.height=`${Math.floor(I)}px`}c();const u=new ou,l=new an(56,s/r,.05,2800);u.add(l);const f=um(),d=await gm();Rm(u,d.skyNoon,d.skyMidnight,f),pm(u,d.oceanAtlantic,f);const m=new it;u.add(m);const{redEnsign:g,propellers:_,rudderGroup:p,hullStairRamps:h}=_m(m,d,f),{funnelMouths:y,whiteStarFlag:w,deckLampPositions:M,deckHouseColliders:P,stairRamps:R,rotatingVents:A,interactiveProps:D}=ym(m,d,f),S=[g,w,p,..._.map(K=>K.mesh),D.helmWheelMesh,...D.telegraphLevers.map(K=>K.leverPivot),...D.interactiveDoors.map(K=>K.hinge)];D.boat6Davit&&S.push(D.boat6Davit.swingGroup,...D.boat6Davit.crankWheels);for(let K=0;K<A.length;K+=4)S.push(A[K].head);const E=wm(m,S),L=[...R,...h],O=Em(u,m,l,d,f,y,M);u.traverse(K=>{(K.isMesh||K.isInstancedMesh)&&(K.frustumCulled=!1)});const z=new cm(o);z.setPixelRatio(1),z.setSize(s,r),z.addPass(new lm(u,l));const q=new bc(hm);q.uniforms.uResolution.value.set(s,r),z.addPass(q);const $=document.getElementById("action-prompt"),V=document.getElementById("telemetry-readout"),re=document.getElementById("binocular-overlay");let Y=0,Me=Ui[0].leverAngle,ve=0,De=0,Ue=0,ze=null,Z="";function fe(K){K===Z||!$||(Z=K,K?($.textContent=K,$.classList.remove("hidden")):$.classList.add("hidden"))}function Se(K,ne=3){V&&(V.textContent=K,V.classList.remove("hidden"),Ue=ne)}function he(K){ce.state.binocularActive=K,re&&re.classList.toggle("hidden",!K),l.fov=K?16:56,l.updateProjectionMatrix(),K&&Se("8x BRASS BINOCULARS · SCANNING HORIZON",3)}let W=i.get("night")==="1"||e==="night"?1:0;f.uNightMix.value=W;function pe(){if(ce.state.binocularActive){he(!1);return}if(ce.state.leaningOnRail){ce.state.leaningOnRail=!1,Se("STANDING AT DECK RAIL",1.6);return}ze&&ze.action()}const ce=bm(l,a,P,L,{onNightToggle:K=>{W=K?1:0,Se(K?"ACT 2 · APRIL 14, 1912 · MIDNIGHT":"ACT 1 · APRIL 10, 1912 · NOON",2.4)},onLanternToggle:K=>{ni.playHelmClick(),Se(K?"BRASS LANTERN · LIT":"BRASS LANTERN · OFF",1.8)},onBinocularChange:K=>{re&&re.classList.toggle("hidden",!K),l.fov=K?16:56,l.updateProjectionMatrix()},onInteract:pe});if(ce.checkOrientation(e),window.addEventListener("resize",()=>{c(),ce.checkOrientation(e)}),$&&$.addEventListener("click",K=>{K.stopPropagation(),pe()}),W>.5&&(ce.state.nightMode=!0),e){const K=document.getElementById("hud-top-bar"),ne=document.getElementById("hud-bottom-right"),de=document.getElementById("touch-joy-zone");K&&(K.style.display="none"),ne&&(ne.style.display="none"),de&&(de.style.display="none")}const Ge=new C,Ne=new C;let je=0;function F(){if(e||ce.state.mode!=="walk"||ce.state.menuOpen){ze=null,fe("");return}if(ce.state.binocularActive){fe("[E] LOWER BINOCULARS");return}if(ce.state.leaningOnRail){fe("[E] STAND UP");return}l.getWorldDirection(Ge);const K=l.position;let ne=null,de=1/0;const ye=(I,Q,k,X,le)=>{Ne.subVectors(I,K);const ge=Ne.length();if(ge>Q)return;const He=Ne.normalize().dot(Ge);if(He<k)return;const at=ge*(1.35-He);at<de&&(de=at,ne={label:X,action:le})};ye(D.helmPos,2.8,.55,`[E] TURN HELM (${Vs[ve].label})`,()=>{ve=(ve+1)%Vs.length,ni.playHelmClick(),Se(`HELM · RUDDER ${Vs[ve].label}`,3.2)});for(let I=0;I<D.telegraphLevers.length;I++){const Q=D.telegraphLevers[I],k=Ui[(Y+1)%Ui.length];ye(Q.worldPos,2.8,.55,`[E] TELEGRAPH -> ${k.name}`,()=>{Y=(Y+1)%Ui.length;const X=Ui[Y];ni.playTelegraphBell(),Se(`TELEGRAPH · ${X.name}`,3.4)})}if(ye(D.whistleCordPos,2.8,.5,"[E] SOUND STEAM WHISTLE",()=>{ni.playSteamWhistle(),O.triggerWhistleSteam(D.whistleWorldPos),Se("STEAM WHISTLE · FUNNEL 1",3)}),ye(D.binoPos,3,.55,"[E] BRASS BINOCULARS",()=>{ni.playHelmClick(),he(!0)}),D.boat6Davit){const I=D.boat6Davit,Q=I.targetProgress<.5?"SWING BOAT #6 OUT":"HAUL BOAT #6 IN";ye(I.crankWorldPos,3.6,.45,`[E] ${Q}`,()=>{I.targetProgress=I.targetProgress<.5?1:0,ni.playDavitRatchet(),Se(I.targetProgress>.5?"BOAT #6 · SWINGING OUTBOARD":"BOAT #6 · STOWING INBOARD",3)})}for(let I=0;I<D.interactiveDoors.length;I++){const Q=D.interactiveDoors[I],k=Q.isOpen?"CLOSE":"OPEN";ye(Q.worldPos,2.7,.52,`[E] ${k} ${Q.label}`,()=>{Q.isOpen=!Q.isOpen,ni.playDoorLatch(),Se(`${Q.label} · ${Q.isOpen?"OPEN":"CLOSED"}`,2)})}for(let I=0;I<D.lifebuoyPositions.length;I++)ye(D.lifebuoyPositions[I],2.4,.65,"[E] INSPECT LIFEBUOY",()=>{Se('"S.S. TITANIC — LIVERPOOL"',2.8)});if(!ne&&(ce.state.currentDeck==="BOAT"||ce.state.currentDeck==="A")){const I=Tt(ce.state.playerPos.z,18.5);Math.abs(ce.state.playerPos.x)>I-1.55&&(ne={label:"[E] LEAN ON RAIL",action:()=>{ce.state.leaningOnRail=!0,Se("OVERLOOKING THE ATLANTIC",2.2)}})}ze=ne,fe(ne?ne.label:"")}const mt=new $e(10007754),tt=new $e(4938856),Qe=new $e(15392972),Be=new $e(10400964),ue=new C(.58,.72,-.38).normalize(),te=new $e(726568),T=new $e(330260),v=new $e(2637922),U=new $e(330518),ee=new C(-.35,.85,.42).normalize(),oe=new $e(16754748),J=new $e(16760402),Re=new $e(0),xe=new Float32Array(Bi),ae=new Int32Array(Bi);function Ye(K,ne,de){f.uNightMix.value=K,f.uAmbientSky.value.copy(mt).lerp(te,K),f.uAmbientGround.value.copy(tt).lerp(T,K),f.uDirLightColor.value.copy(Qe).lerp(v,K),f.uDirLightDir.value.copy(ue).lerp(ee,K).normalize(),f.uFogColor.value.copy(Be).lerp(U,K),f.uFogDensity.value=Ms.lerp(68e-5,.00142,K),q.uniforms.uContrast.value=Ms.lerp(1.04,1.12,K),q.uniforms.uDitherStrength.value=Ms.lerp(.75,.96,K);const ye=f.uPointPos.value,I=f.uPointColor.value,Q=f.uPointRadius.value,k=.94+Math.sin(ne*9.5)*.04+Math.cos(ne*17.3)*.02,X=ce.state.lanternOn?(.2+K*1.55)*k:0;if(ye[0].copy(de),I[0].copy(J).multiplyScalar(X),Q[0]=12.5,K>.02){const le=Bi-1;for(let et=0;et<le;et++)xe[et]=1e12,ae[et]=-1;const ge=l.position.x,He=l.position.y,at=l.position.z;for(let et=0;et<M.length;et++){const be=M[et],Oe=be.x-ge,lt=be.y-He,Ut=be.z-at,Zt=Oe*Oe+lt*lt+Ut*Ut;if(Zt<xe[le-1]){let _t=le-1;for(;_t>0&&Zt<xe[_t-1];)xe[_t]=xe[_t-1],ae[_t]=ae[_t-1],_t--;xe[_t]=Zt,ae[_t]=et}}for(let et=0;et<le;et++){const be=et+1,Oe=ae[et];Oe>=0?(ye[be].copy(M[Oe]),I[be].copy(oe).multiplyScalar(K*1.45),Q[be]=18):(ye[be].set(0,-1e3,0),I[be].copy(Re),Q[be]=1)}}else for(let le=1;le<Bi;le++)ye[le].set(0,-1e3,0),I[le].copy(Re),Q[le]=1}if(e==="verify"||e==="exterior"||e==="night"){const K=e==="verify"?[{label:"1. STRAIGHT TEAK (16:9 A-DECK)",mode:"walk",deck:"A",night:0,pos:[12,17.05,-26],yaw:Math.PI-.04,pitch:-.08},{label:"2. 3D ENCLOSED CABIN INTERIOR",mode:"freefly",night:0,pos:[9.85,20.12,-56.45],lookAt:[6.8,19.95,-56.08]},{label:"3. DOUBLE-ENDED CLINKER BOAT",mode:"freefly",night:0,pos:[9.4,21.8,-36.5],lookAt:[12.4,19.7,-42.2]},{label:"4. INSIDE WHEELHOUSE OVER BOW",mode:"walk",deck:"BRIDGE",night:0,pos:[0,20.95,-71.5],yaw:0,pitch:-.06},{label:"5. MULTI-DECK EXTERIOR STAIRS",mode:"freefly",night:0,pos:[16.8,22.8,-86.8],lookAt:[9.6,16.5,-76.5]},{label:"6. MIDNIGHT STARBOARD PROFILE",mode:"freefly",night:1,pos:[248,28,4],lookAt:[0,17,-2]}]:[{label:"1. STARBOARD PROFILE (269M)",mode:"freefly",night:0,pos:[252,27,4],lookAt:[0,17,-2]},{label:"2. BOW 3/4 (1912 HERO)",mode:"freefly",night:0,pos:[92,20,-190],lookAt:[0,17,-50]},{label:"3. STERN, RUDDER & BRONZE PROPS",mode:"freefly",night:0,pos:[-26,8.5,148],lookAt:[0,2,122]},{label:"4. AERIAL 4 FUNNELS & 20 BOATS",mode:"freefly",night:0,pos:[126,94,-104],lookAt:[0,18,6]}],ne=e==="verify"?3:2,de=2,ye=512,I=288,Q=document.getElementById("crosshair");Q&&(Q.style.display="none");const k=document.createElement("canvas");k.width=ne*ye,k.height=de*I,k.style.width="100vw",k.style.height="100vh",k.style.objectFit="contain",k.style.imageRendering="pixelated",a.style.display="none",document.getElementById("viewport").appendChild(k);const X=k.getContext("2d");X.imageSmoothingEnabled=!1,f.uTime.value=3.2,K.forEach((le,ge)=>{const He=le.night||0;if(le.mode==="freefly"){ce.state.mode="freefly",ce.state.thirdPerson=!1;const Oe=ce.setLookAt(le.pos,le.lookAt);l.position.copy(Oe.pos),l.rotation.set(Oe.pitch,Oe.yaw,0,"YXZ")}else ce.state.mode="walk",ce.state.currentDeck=le.deck||"BOAT",ce.state.thirdPerson=!1,ce.state.playerPos.set(...le.pos),ce.state.playerYaw=le.yaw,ce.state.playerPitch=le.pitch,ce.update(0);l.updateMatrixWorld();const at=O.update(.016,3.2+ge*.15,He,l,ce.state,{whiteStarFlag:w,redEnsign:g,propellers:_,rotatingVents:A,engineSpeedFactor:1});Ye(He,3.2,at),z.render();const et=ge%ne,be=Math.floor(ge/ne);X.drawImage(a,et*ye,be*I,ye,I),X.fillStyle="rgba(0, 0, 0, 0.76)",X.fillRect(et*ye+6,be*I+6,330,22),X.fillStyle="#f4c860",X.font="bold 13px monospace",X.fillText(le.label,et*ye+12,be*I+21)}),console.log(`[TITANIC PERF] Batched ${E.originalMeshCount} meshes -> ${o.info.render.calls} total draw calls, ${o.info.render.triangles} tris`);return}const ie=new Mc;let _e=0,Fe=!1;function ke(){requestAnimationFrame(ke);const K=Math.min(ie.getDelta(),.05);_e+=K,f.uTime.value=_e;const ne=f.uNightMix.value,de=ne+(W-ne)*Math.min(1,K*3.2),ye=Ui[Y];Me+=(ye.leverAngle-Me)*Math.min(1,K*7.5);for(let le=0;le<D.telegraphLevers.length;le++)D.telegraphLevers[le].leverPivot.rotation.x=Me;const I=Vs[ve].deg;De+=(I-De)*Math.min(1,K*4.2),D.helmWheelMesh.rotation.z=-(De*Math.PI)/45,p&&(p.rotation.y=De*Math.PI/180);for(let le=0;le<D.interactiveDoors.length;le++){const ge=D.interactiveDoors[le],He=ge.isOpen?-ge.signX*1.48:0;ge.angle+=(He-ge.angle)*Math.min(1,K*6.5),ge.hinge.rotation.y=ge.angle}D.updateLifeboats(K);const Q=Ms.lerp(1,.12,de),k=Math.sin(_e*42)*.008*Math.abs(ye.speed);m.position.y=Math.sin(_e*.55)*.18*Q+k,m.rotation.z=Math.sin(_e*.38)*.0045*Q,ce.update(K),l.updateMatrixWorld(),++je%4===0&&F(),Ue>0&&(Ue-=K,Ue<=0&&V&&V.classList.add("hidden"));const X=O.update(K,_e,de,l,ce.state,{whiteStarFlag:w,redEnsign:g,propellers:_,rotatingVents:A,engineSpeedFactor:ye.speed});Ye(de,_e,X),z.render(),Fe||(Fe=!0,console.log(`[TITANIC 60FPS PERF] Static meshes batched: ${E.originalMeshCount} -> ${E.mergedDrawCalls} static batches | Frame draw calls: ${o.info.render.calls} | Tris: ${o.info.render.triangles} | Res: ${s}x${r}`))}ke()}Cm().catch(i=>{console.error("RMS Titanic init error:",i)});
