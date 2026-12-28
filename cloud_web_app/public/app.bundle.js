var Qd=()=>{};var Xd=function(n){let e=[],t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},dy=function(n){let e=[],t=0,s=0;for(;t<n.length;){let r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){let i=n[t++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){let i=n[t++],a=n[t++],c=n[t++],u=((r&7)<<18|(i&63)<<12|(a&63)<<6|c&63)-65536;e[s++]=String.fromCharCode(55296+(u>>10)),e[s++]=String.fromCharCode(56320+(u&1023))}else{let i=n[t++],a=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|a&63)}}return e.join("")},Zd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){let i=n[r],a=r+1<n.length,c=a?n[r+1]:0,u=r+2<n.length,d=u?n[r+2]:0,f=i>>2,g=(i&3)<<4|c>>4,_=(c&15)<<2|d>>6,I=d&63;u||(I=64,a||(_=64)),s.push(t[f],t[g],t[_],t[I])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Xd(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):dy(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){let i=t[n.charAt(r++)],c=r<n.length?t[n.charAt(r)]:0;++r;let d=r<n.length?t[n.charAt(r)]:64;++r;let g=r<n.length?t[n.charAt(r)]:64;if(++r,i==null||c==null||d==null||g==null)throw new aa;let _=i<<2|c>>4;if(s.push(_),d!==64){let I=c<<4&240|d>>2;if(s.push(I),g!==64){let N=d<<6&192|g;s.push(N)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},aa=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},hy=function(n){let e=Xd(n);return Zd.encodeByteArray(e,!0)},Ns=function(n){return hy(n).replace(/\./g,"")},Hr=function(n){try{return Zd.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function eh(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var fy=()=>eh().__FIREBASE_DEFAULTS__,py=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},my=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Hr(n[1]);return e&&JSON.parse(e)},Wr=()=>{try{return Qd()||fy()||py()||my()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},la=n=>{var e,t;return(t=(e=Wr())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},th=n=>{let e=la(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},ua=()=>{var n;return(n=Wr())===null||n===void 0?void 0:n.config},da=n=>{var e;return(e=Wr())===null||e===void 0?void 0:e[`_${n}`]};var Gr=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}};function Pt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Kr(n){return(await fetch(n,{credentials:"include"})).ok}function nh(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},s=e||"demo-project",r=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Ns(JSON.stringify(t)),Ns(JSON.stringify(a)),""].join(".")}var Cs={};function gy(){let n={prod:[],emulator:[]};for(let e of Object.keys(Cs))Cs[e]?n.emulator.push(e):n.prod.push(e);return n}function yy(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var Jd=!1;function Qr(n,e){if(typeof window>"u"||typeof document>"u"||!Pt(window.location.host)||Cs[n]===e||Cs[n]||Jd)return;Cs[n]=e;function t(_){return`__firebase__banner__${_}`}let s="__firebase__banner",i=gy().prod.length>0;function a(){let _=document.getElementById(s);_&&_.remove()}function c(_){_.style.display="flex",_.style.background="#7faaf0",_.style.position="fixed",_.style.bottom="5px",_.style.left="5px",_.style.padding=".5em",_.style.borderRadius="5px",_.style.alignItems="center"}function u(_,I){_.setAttribute("width","24"),_.setAttribute("id",I),_.setAttribute("height","24"),_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("fill","none"),_.style.marginLeft="-6px"}function d(){let _=document.createElement("span");return _.style.cursor="pointer",_.style.marginLeft="16px",_.style.fontSize="24px",_.innerHTML=" &times;",_.onclick=()=>{Jd=!0,a()},_}function f(_,I){_.setAttribute("id",I),_.innerText="Learn more",_.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",_.setAttribute("target","__blank"),_.style.paddingLeft="5px",_.style.textDecoration="underline"}function g(){let _=yy(s),I=t("text"),N=document.getElementById(I)||document.createElement("span"),C=t("learnmore"),S=document.getElementById(C)||document.createElement("a"),O=t("preprendIcon"),k=document.getElementById(O)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(_.created){let L=_.element;c(L),f(S,C);let $=d();u(k,O),L.append(k,N,S,$),document.body.appendChild(L)}i?(N.innerText="Preview backend disconnected.",k.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(k.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,N.innerText="Preview backend running in this workspace."),N.setAttribute("id",I)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}function be(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function sh(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(be())}function _y(){var n;let e=(n=Wr())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function rh(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function ih(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function oh(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function ah(){let n=be();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function ch(){return!_y()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function ha(){try{return typeof indexedDB=="object"}catch{return!1}}function lh(){return new Promise((n,e)=>{try{let t=!0,s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{var i;e(((i=r.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}var vy="FirebaseError",Le=class n extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=vy,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ut.prototype.create)}},ut=class{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){let s=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],a=i?by(i,s):"Error",c=`${this.serviceName}: ${a} (${r}).`;return new Le(r,c,s)}};function by(n,e){return n.replace(wy,(t,s)=>{let r=e[s];return r!=null?String(r):`<${s}?>`})}var wy=/\{\$([^}]+)}/g;function uh(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Xe(n,e){if(n===e)return!0;let t=Object.keys(n),s=Object.keys(e);for(let r of t){if(!s.includes(r))return!1;let i=n[r],a=e[r];if(Yd(i)&&Yd(a)){if(!Xe(i,a))return!1}else if(i!==a)return!1}for(let r of s)if(!t.includes(r))return!1;return!0}function Yd(n){return n!==null&&typeof n=="object"}function Pn(n){let e=[];for(let[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function kn(n){let e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){let[r,i]=s.split("=");e[decodeURIComponent(r)]=decodeURIComponent(i)}}),e}function xn(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function dh(n,e){let t=new ca(n,e);return t.subscribe.bind(t)}var ca=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let r;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");Iy(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:s},r.next===void 0&&(r.next=oa),r.error===void 0&&(r.error=oa),r.complete===void 0&&(r.complete=oa);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Iy(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function oa(){}var YI=14400*1e3;function fe(n){return n&&n._delegate?n._delegate:n}var Be=class{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Yt="[DEFAULT]";var fa=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let s=new Gr;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{let r=this.getOrInitializeService({instanceIdentifier:t});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let s=this.normalizeInstanceIdentifier(e?.identifier),r=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Ty(e))try{this.getOrInitializeService({instanceIdentifier:Yt})}catch{}for(let[t,s]of this.instancesDeferred.entries()){let r=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=Yt){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Yt){return this.instances.has(e)}getOptions(e=Yt){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:s,options:t});for(let[i,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(i);s===c&&a.resolve(r)}return r}onInit(e,t){var s;let r=this.normalizeInstanceIdentifier(t),i=(s=this.onInitCallbacks.get(r))!==null&&s!==void 0?s:new Set;i.add(e),this.onInitCallbacks.set(r,i);let a=this.instances.get(r);return a&&e(a,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let s=this.onInitCallbacks.get(t);if(s)for(let r of s)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:Ey(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Yt){return this.component?this.component.multipleInstances?e:Yt:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Ey(n){return n===Yt?void 0:n}function Ty(n){return n.instantiationMode==="EAGER"}var Jr=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new fa(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var Ay=[],X;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(X||(X={}));var Sy={debug:X.DEBUG,verbose:X.VERBOSE,info:X.INFO,warn:X.WARN,error:X.ERROR,silent:X.SILENT},Ry=X.INFO,Py={[X.DEBUG]:"log",[X.VERBOSE]:"log",[X.INFO]:"info",[X.WARN]:"warn",[X.ERROR]:"error"},ky=(n,e,...t)=>{if(e<n.logLevel)return;let s=new Date().toISOString(),r=Py[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},kt=class{constructor(e){this.name=e,this._logLevel=Ry,this._logHandler=ky,this._userLogHandler=null,Ay.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in X))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Sy[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,X.DEBUG,...e),this._logHandler(this,X.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,X.VERBOSE,...e),this._logHandler(this,X.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,X.INFO,...e),this._logHandler(this,X.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,X.WARN,...e),this._logHandler(this,X.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,X.ERROR,...e),this._logHandler(this,X.ERROR,...e)}};var xy=(n,e)=>e.some(t=>n instanceof t),hh,fh;function Cy(){return hh||(hh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Ny(){return fh||(fh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var ph=new WeakMap,ma=new WeakMap,mh=new WeakMap,pa=new WeakMap,ya=new WeakMap;function Dy(n){let e=new Promise((t,s)=>{let r=()=>{n.removeEventListener("success",i),n.removeEventListener("error",a)},i=()=>{t(Ze(n.result)),r()},a=()=>{s(n.error),r()};n.addEventListener("success",i),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&ph.set(t,n)}).catch(()=>{}),ya.set(e,n),e}function Oy(n){if(ma.has(n))return;let e=new Promise((t,s)=>{let r=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",a),n.removeEventListener("abort",a)},i=()=>{t(),r()},a=()=>{s(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",i),n.addEventListener("error",a),n.addEventListener("abort",a)});ma.set(n,e)}var ga={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return ma.get(n);if(e==="objectStoreNames")return n.objectStoreNames||mh.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ze(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function gh(n){ga=n(ga)}function Ly(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let s=n.call(Yr(this),e,...t);return mh.set(s,e.sort?e.sort():[e]),Ze(s)}:Ny().includes(n)?function(...e){return n.apply(Yr(this),e),Ze(ph.get(this))}:function(...e){return Ze(n.apply(Yr(this),e))}}function Vy(n){return typeof n=="function"?Ly(n):(n instanceof IDBTransaction&&Oy(n),xy(n,Cy())?new Proxy(n,ga):n)}function Ze(n){if(n instanceof IDBRequest)return Dy(n);if(pa.has(n))return pa.get(n);let e=Vy(n);return e!==n&&(pa.set(n,e),ya.set(e,n)),e}var Yr=n=>ya.get(n);function _h(n,e,{blocked:t,upgrade:s,blocking:r,terminated:i}={}){let a=indexedDB.open(n,e),c=Ze(a);return s&&a.addEventListener("upgradeneeded",u=>{s(Ze(a.result),u.oldVersion,u.newVersion,Ze(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),r&&u.addEventListener("versionchange",d=>r(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}var $y=["get","getKey","getAll","getAllKeys","count"],My=["put","add","delete","clear"],_a=new Map;function yh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(_a.get(e))return _a.get(e);let t=e.replace(/FromIndex$/,""),s=e!==t,r=My.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(r||$y.includes(t)))return;let i=async function(a,...c){let u=this.transaction(a,r?"readwrite":"readonly"),d=u.store;return s&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),r&&u.done]))[0]};return _a.set(e,i),i}gh(n=>({...n,get:(e,t,s)=>yh(e,t)||n.get(e,t,s),has:(e,t)=>!!yh(e,t)||n.has(e,t)}));var ba=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Fy(t)){let s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}};function Fy(n){let e=n.getComponent();return e?.type==="VERSION"}var wa="@firebase/app",vh="0.13.2";var dt=new kt("@firebase/app"),Uy="@firebase/app-compat",By="@firebase/analytics-compat",jy="@firebase/analytics",qy="@firebase/app-check-compat",zy="@firebase/app-check",Gy="@firebase/auth",Hy="@firebase/auth-compat",Wy="@firebase/database",Ky="@firebase/data-connect",Qy="@firebase/database-compat",Jy="@firebase/functions",Yy="@firebase/functions-compat",Xy="@firebase/installations",Zy="@firebase/installations-compat",e_="@firebase/messaging",t_="@firebase/messaging-compat",n_="@firebase/performance",s_="@firebase/performance-compat",r_="@firebase/remote-config",i_="@firebase/remote-config-compat",o_="@firebase/storage",a_="@firebase/storage-compat",c_="@firebase/firestore",l_="@firebase/ai",u_="@firebase/firestore-compat",d_="firebase",h_="11.10.0";var Ia="[DEFAULT]",f_={[wa]:"fire-core",[Uy]:"fire-core-compat",[jy]:"fire-analytics",[By]:"fire-analytics-compat",[zy]:"fire-app-check",[qy]:"fire-app-check-compat",[Gy]:"fire-auth",[Hy]:"fire-auth-compat",[Wy]:"fire-rtdb",[Ky]:"fire-data-connect",[Qy]:"fire-rtdb-compat",[Jy]:"fire-fn",[Yy]:"fire-fn-compat",[Xy]:"fire-iid",[Zy]:"fire-iid-compat",[e_]:"fire-fcm",[t_]:"fire-fcm-compat",[n_]:"fire-perf",[s_]:"fire-perf-compat",[r_]:"fire-rc",[i_]:"fire-rc-compat",[o_]:"fire-gcs",[a_]:"fire-gcs-compat",[c_]:"fire-fst",[u_]:"fire-fst-compat",[l_]:"fire-vertex","fire-js":"fire-js",[d_]:"fire-js-all"};var Xr=new Map,p_=new Map,Ea=new Map;function bh(n,e){try{n.container.addComponent(e)}catch(t){dt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Ct(n){let e=n.name;if(Ea.has(e))return dt.debug(`There were multiple attempts to register component ${e}.`),!1;Ea.set(e,n);for(let t of Xr.values())bh(t,n);for(let t of p_.values())bh(t,n);return!0}function Os(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Ve(n){return n==null?!1:n.settings!==void 0}var m_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},xt=new ut("app","Firebase",m_);var Ta=class{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Be("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw xt.create("app-deleted",{appName:this._name})}};var Nt=h_;function Ra(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let s=Object.assign({name:Ia,automaticDataCollectionEnabled:!0},e),r=s.name;if(typeof r!="string"||!r)throw xt.create("bad-app-name",{appName:String(r)});if(t||(t=ua()),!t)throw xt.create("no-options");let i=Xr.get(r);if(i){if(Xe(t,i.options)&&Xe(s,i.config))return i;throw xt.create("duplicate-app",{appName:r})}let a=new Jr(r);for(let u of Ea.values())a.addComponent(u);let c=new Ta(t,s,a);return Xr.set(r,c),c}function Zr(n=Ia){let e=Xr.get(n);if(!e&&n===Ia&&ua())return Ra();if(!e)throw xt.create("no-app",{appName:n});return e}function He(n,e,t){var s;let r=(s=f_[n])!==null&&s!==void 0?s:n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),a=e.match(/\s|\//);if(i||a){let c=[`Unable to register library "${r}" with version "${e}":`];i&&c.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),dt.warn(c.join(" "));return}Ct(new Be(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}var g_="firebase-heartbeat-database",y_=1,Ds="firebase-heartbeat-store",va=null;function Th(){return va||(va=_h(g_,y_,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Ds)}catch(t){console.warn(t)}}}}).catch(n=>{throw xt.create("idb-open",{originalErrorMessage:n.message})})),va}async function __(n){try{let t=(await Th()).transaction(Ds),s=await t.objectStore(Ds).get(Ah(n));return await t.done,s}catch(e){if(e instanceof Le)dt.warn(e.message);else{let t=xt.create("idb-get",{originalErrorMessage:e?.message});dt.warn(t.message)}}}async function wh(n,e){try{let s=(await Th()).transaction(Ds,"readwrite");await s.objectStore(Ds).put(e,Ah(n)),await s.done}catch(t){if(t instanceof Le)dt.warn(t.message);else{let s=xt.create("idb-set",{originalErrorMessage:t?.message});dt.warn(s.message)}}}function Ah(n){return`${n.name}!${n.options.appId}`}var v_=1024,b_=30,Aa=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Sa(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{let r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Ih();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(a=>a.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:r}),this._heartbeatsCache.heartbeats.length>b_){let a=I_(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){dt.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Ih(),{heartbeatsToSend:s,unsentEntries:r}=w_(this._heartbeatsCache.heartbeats),i=Ns(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return dt.warn(t),""}}};function Ih(){return new Date().toISOString().substring(0,10)}function w_(n,e=v_){let t=[],s=n.slice();for(let r of n){let i=t.find(a=>a.agent===r.agent);if(i){if(i.dates.push(r.date),Eh(t)>e){i.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),Eh(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}var Sa=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return ha()?lh().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await __(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let r=await this.read();return wh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let r=await this.read();return wh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function Eh(n){return Ns(JSON.stringify({version:2,heartbeats:n})).length}function I_(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}function E_(n){Ct(new Be("platform-logger",e=>new ba(e),"PRIVATE")),Ct(new Be("heartbeat",e=>new Aa(e),"PRIVATE")),He(wa,vh,n),He(wa,vh,"esm2017"),He("fire-js","")}E_("");var T_="firebase",A_="11.10.0";He(T_,A_,"app");function ei(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(n);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(n,s[r])&&(t[s[r]]=n[s[r]]);return t}function zh(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Gh=zh,Hh=new ut("auth","Firebase",zh());var ai=new kt("@firebase/auth");function S_(n,...e){ai.logLevel<=X.WARN&&ai.warn(`Auth (${Nt}): ${n}`,...e)}function ni(n,...e){ai.logLevel<=X.ERROR&&ai.error(`Auth (${Nt}): ${n}`,...e)}function je(n,...e){throw Xa(n,...e)}function We(n,...e){return Xa(n,...e)}function Ya(n,e,t){let s=Object.assign(Object.assign({},Gh()),{[e]:t});return new ut("auth","Firebase",s).create(e,{appName:n.name})}function Xt(n){return Ya(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function R_(n,e,t){let s=t;if(!(e instanceof s))throw s.name!==e.constructor.name&&je(n,"argument-error"),Ya(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Xa(n,...e){if(typeof n!="string"){let t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return Hh.create(n,...e)}function q(n,e,...t){if(!n)throw Xa(e,...t)}function et(n){let e="INTERNAL ASSERTION FAILED: "+n;throw ni(e),new Error(e)}function ft(n,e){n||et(e)}function Da(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function P_(){return Sh()==="http:"||Sh()==="https:"}function Sh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function k_(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(P_()||ih()||"connection"in navigator)?navigator.onLine:!0}function x_(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var Zt=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,ft(t>e,"Short delay should be less than long delay!"),this.isMobile=sh()||oh()}get(){return k_()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function Za(n,e){ft(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var ci=class{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;et("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;et("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;et("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var C_={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var N_=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],D_=new Zt(3e4,6e4);function we(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function ke(n,e,t,s,r={}){return Wh(n,r,async()=>{let i={},a={};s&&(e==="GET"?a=s:i={body:JSON.stringify(s)});let c=Pn(Object.assign({key:n.config.apiKey},a)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let d=Object.assign({method:e,headers:u},i);return rh()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&Pt(n.emulatorConfig.host)&&(d.credentials="include"),ci.fetch()(await Kh(n,n.config.apiHost,t,c),d)})}async function Wh(n,e,t){n._canInitEmulator=!1;let s=Object.assign(Object.assign({},C_),e);try{let r=new Oa(n),i=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw Vs(n,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let c=i.ok?a.errorMessage:a.error.message,[u,d]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Vs(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw Vs(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw Vs(n,"user-disabled",a);let f=s[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw Ya(n,f,d);je(n,f)}}catch(r){if(r instanceof Le)throw r;je(n,"network-request-failed",{message:String(r)})}}async function on(n,e,t,s,r={}){let i=await ke(n,e,t,s,r);return"mfaPendingCredential"in i&&je(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function Kh(n,e,t,s){let r=`${e}${t}?${s}`,i=n,a=i.config.emulator?Za(n.config,r):`${n.config.apiScheme}://${r}`;return N_.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function O_(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Oa=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(We(this.auth,"network-request-failed")),D_.get())})}};function Vs(n,e,t){let s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);let r=We(n,e,s);return r.customData._tokenResponse=t,r}function Rh(n){return n!==void 0&&n.enterprise!==void 0}var li=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return O_(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function Qh(n,e){return ke(n,"GET","/v2/recaptchaConfig",we(n,e))}async function L_(n,e){return ke(n,"POST","/v1/accounts:delete",e)}async function ui(n,e){return ke(n,"POST","/v1/accounts:lookup",e)}function $s(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Jh(n,e=!1){let t=fe(n),s=await t.getIdToken(e),r=ec(s);q(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");let i=typeof r.firebase=="object"?r.firebase:void 0,a=i?.sign_in_provider;return{claims:r,token:s,authTime:$s(Pa(r.auth_time)),issuedAtTime:$s(Pa(r.iat)),expirationTime:$s(Pa(r.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Pa(n){return Number(n)*1e3}function ec(n){let[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return ni("JWT malformed, contained fewer than 3 sections"),null;try{let r=Hr(t);return r?JSON.parse(r):(ni("Failed to decode base64 JWT payload"),null)}catch(r){return ni("Caught error parsing JWT payload as JSON",r?.toString()),null}}function Ph(n){let e=ec(n);return q(e,"internal-error"),q(typeof e.exp<"u","internal-error"),q(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Bs(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof Le&&V_(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function V_({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var La=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;let r=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var js=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=$s(this.lastLoginAt),this.creationTime=$s(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function di(n){var e;let t=n.auth,s=await n.getIdToken(),r=await Bs(n,ui(t,{idToken:s}));q(r?.users.length,t,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let a=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Xh(i.providerUserInfo):[],c=$_(n.providerData,a),u=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!c?.length,f=u?d:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new js(i.createdAt,i.lastLoginAt),isAnonymous:f};Object.assign(n,g)}async function Yh(n){let e=fe(n);await di(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function $_(n,e){return[...n.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function Xh(n){return n.map(e=>{var{providerId:t}=e,s=ei(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}async function M_(n,e){let t=await Wh(n,{},async()=>{let s=Pn({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=n.config,a=await Kh(n,r,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:s};return n.emulatorConfig&&Pt(n.emulatorConfig.host)&&(u.credentials="include"),ci.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function F_(n,e){return ke(n,"POST","/v2/accounts:revokeToken",we(n,e))}var Ms=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){q(e.idToken,"internal-error"),q(typeof e.idToken<"u","internal-error"),q(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Ph(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){q(e.length!==0,"internal-error");let t=Ph(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(q(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:s,refreshToken:r,expiresIn:i}=await M_(e,t);this.updateTokensAndExpiration(s,r,Number(i))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){let{refreshToken:s,accessToken:r,expirationTime:i}=t,a=new n;return s&&(q(typeof s=="string","internal-error",{appName:e}),a.refreshToken=s),r&&(q(typeof r=="string","internal-error",{appName:e}),a.accessToken=r),i&&(q(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return et("not implemented")}};function Dt(n,e){q(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Ot=class n{constructor(e){var{uid:t,auth:s,stsTokenManager:r}=e,i=ei(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new La(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new js(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await Bs(this,this.stsTokenManager.getToken(this.auth,e));return q(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Jh(this,e)}reload(){return Yh(this)}_assign(e){this!==e&&(q(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){q(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await di(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ve(this.auth.app))return Promise.reject(Xt(this.auth));let e=await this.getIdToken();return await Bs(this,L_(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,r,i,a,c,u,d,f;let g=(s=t.displayName)!==null&&s!==void 0?s:void 0,_=(r=t.email)!==null&&r!==void 0?r:void 0,I=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,N=(a=t.photoURL)!==null&&a!==void 0?a:void 0,C=(c=t.tenantId)!==null&&c!==void 0?c:void 0,S=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,O=(d=t.createdAt)!==null&&d!==void 0?d:void 0,k=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:L,emailVerified:$,isAnonymous:J,providerData:j,stsTokenManager:T}=t;q(L&&T,e,"internal-error");let v=Ms.fromJSON(this.name,T);q(typeof L=="string",e,"internal-error"),Dt(g,e.name),Dt(_,e.name),q(typeof $=="boolean",e,"internal-error"),q(typeof J=="boolean",e,"internal-error"),Dt(I,e.name),Dt(N,e.name),Dt(C,e.name),Dt(S,e.name),Dt(O,e.name),Dt(k,e.name);let b=new n({uid:L,auth:e,email:_,emailVerified:$,displayName:g,isAnonymous:J,photoURL:N,phoneNumber:I,tenantId:C,stsTokenManager:v,createdAt:O,lastLoginAt:k});return j&&Array.isArray(j)&&(b.providerData=j.map(E=>Object.assign({},E))),S&&(b._redirectEventId=S),b}static async _fromIdTokenResponse(e,t,s=!1){let r=new Ms;r.updateFromServerResponse(t);let i=new n({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await di(i),i}static async _fromGetAccountInfoResponse(e,t,s){let r=t.users[0];q(r.localId!==void 0,"internal-error");let i=r.providerUserInfo!==void 0?Xh(r.providerUserInfo):[],a=!(r.email&&r.passwordHash)&&!i?.length,c=new Ms;c.updateFromIdToken(s);let u=new n({uid:r.localId,auth:e,stsTokenManager:c,isAnonymous:a}),d={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new js(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!i?.length};return Object.assign(u,d),u}};var kh=new Map;function ht(n){ft(n instanceof Function,"Expected a class definition");let e=kh.get(n);return e?(ft(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,kh.set(n,e),e)}var hi=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};hi.type="NONE";var Va=hi;function si(n,e,t){return`firebase:${n}:${e}:${t}`}var fi=class n{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;let{config:r,name:i}=this.auth;this.fullUserKey=si(this.userKey,r.apiKey,i),this.fullPersistenceKey=si("persistence",r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await ui(this.auth,{idToken:e}).catch(()=>{});return t?Ot._fromGetAccountInfoResponse(this.auth,t,e):null}return Ot._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new n(ht(Va),e,s);let r=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d),i=r[0]||ht(Va),a=si(s,e.config.apiKey,e.name),c=null;for(let d of t)try{let f=await d._get(a);if(f){let g;if(typeof f=="string"){let _=await ui(e,{idToken:f}).catch(()=>{});if(!_)break;g=await Ot._fromGetAccountInfoResponse(e,_,f)}else g=Ot._fromJSON(e,f);d!==i&&(c=g),i=d;break}}catch{}let u=r.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new n(i,e,s):(i=u[0],c&&await i._set(a,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(a)}catch{}})),new n(i,e,s))}};function xh(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(nf(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Zh(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(rf(e))return"Blackberry";if(of(e))return"Webos";if(ef(e))return"Safari";if((e.includes("chrome/")||tf(e))&&!e.includes("edge/"))return"Chrome";if(sf(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if(s?.length===2)return s[1]}return"Other"}function Zh(n=be()){return/firefox\//i.test(n)}function ef(n=be()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function tf(n=be()){return/crios\//i.test(n)}function nf(n=be()){return/iemobile/i.test(n)}function sf(n=be()){return/android/i.test(n)}function rf(n=be()){return/blackberry/i.test(n)}function of(n=be()){return/webos/i.test(n)}function tc(n=be()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function U_(n=be()){var e;return tc(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function B_(){return ah()&&document.documentMode===10}function af(n=be()){return tc(n)||sf(n)||of(n)||rf(n)||/windows phone/i.test(n)||nf(n)}function cf(n,e=[]){let t;switch(n){case"Browser":t=xh(be());break;case"Worker":t=`${xh(be())}-${n}`;break;default:t=n}let s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Nt}/${s}`}var $a=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let s=i=>new Promise((a,c)=>{try{let u=e(i);a(u)}catch(u){c(u)}});s.onAbort=t,this.queue.push(s);let r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(let r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}};async function j_(n,e={}){return ke(n,"GET","/v2/passwordPolicy",we(n,e))}var q_=6,Ma=class{constructor(e){var t,s,r,i;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:q_,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(r=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&r!==void 0?r:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,r,i,a,c;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(s=u.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(r=u.containsLowercaseLetter)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsUppercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(a=u.containsNumericCharacter)!==null&&a!==void 0?a:!0),u.isValid&&(u.isValid=(c=u.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),u}validatePasswordLengthOptions(e,t){let s=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let r=0;r<e.length;r++)s=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};var Fa=class{constructor(e,t,s,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new pi(this),this.idTokenSubscription=new pi(this),this.beforeStateQueue=new $a(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Hh,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ht(t)),this._initializationPromise=this.queue(async()=>{var s,r,i;if(!this._deleted&&(this.persistenceManager=await fi.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await ui(this,{idToken:e}),s=await Ot._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ve(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}let s=await this.assertedPersistence.getCurrentUser(),r=s,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=r?._redirectEventId,u=await this.tryRedirectSignIn(e);(!a||a===c)&&u?.user&&(r=u.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(a){r=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return q(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await di(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=x_()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ve(this.app))return Promise.reject(Xt(this));let t=e?fe(e):null;return t&&q(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&q(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ve(this.app)?Promise.reject(Xt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ve(this.app)?Promise.reject(Xt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ht(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await j_(this),t=new Ma(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ut("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await F_(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&ht(e)||this._popupRedirectResolver;q(t,this,"argument-error"),this.redirectPersistenceManager=await fi.create(this,[ht(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,r){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(q(c,this,"internal-error"),c.then(()=>{a||i(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,s,r);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return q(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=cf(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);let r=await this._getAppCheckToken();return r&&(t["X-Firebase-AppCheck"]=r),t}async _getAppCheckToken(){var e;if(Ve(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&S_(`Error while retrieving App Check token: ${t.error}`),t?.token}};function an(n){return fe(n)}var pi=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=dh(t=>this.observer=t)}get next(){return q(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Ni={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function z_(n){Ni=n}function lf(n){return Ni.loadJS(n)}function G_(){return Ni.recaptchaEnterpriseScript}function H_(){return Ni.gapiScript}function uf(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var Ua=class{constructor(){this.enterprise=new Ba}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Ba=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var W_="recaptcha-enterprise",Fs="NO_RECAPTCHA",mi=class{constructor(e){this.type=W_,this.auth=an(e)}async verify(e="verify",t=!1){async function s(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,c)=>{Qh(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let d=new li(u);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,a(d.siteKey)}}).catch(u=>{c(u)})})}function r(i,a,c){let u=window.grecaptcha;Rh(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(d=>{a(d)}).catch(()=>{a(Fs)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Ua().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{s(this.auth).then(c=>{if(!t&&Rh(window.grecaptcha))r(c,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=G_();u.length!==0&&(u+=c),lf(u).then(()=>{r(c,i,a)}).catch(d=>{a(d)})}}).catch(c=>{a(c)})})}};async function Ls(n,e,t,s=!1,r=!1){let i=new mi(n),a;if(r)a=Fs;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,d=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:d,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return s?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Us(n,e,t,s,r){var i,a;if(r==="EMAIL_PASSWORD_PROVIDER")if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await Ls(n,e,t,t==="getOobCode");return s(n,c)}else return s(n,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let u=await Ls(n,e,t,t==="getOobCode");return s(n,u)}else return Promise.reject(c)});else if(r==="PHONE_PROVIDER")if(!((a=n._getRecaptchaConfig())===null||a===void 0)&&a.isProviderEnabled("PHONE_PROVIDER")){let c=await Ls(n,e,t);return s(n,c).catch(async u=>{var d;if(((d=n._getRecaptchaConfig())===null||d===void 0?void 0:d.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(u.code==="auth/missing-recaptcha-token"||u.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let f=await Ls(n,e,t,!1,!0);return s(n,f)}return Promise.reject(u)})}else{let c=await Ls(n,e,t,!1,!0);return s(n,c)}else return Promise.reject(r+" provider is not supported.")}async function K_(n){let e=an(n),t=await Qh(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),s=new li(t);e.tenantId==null?e._agentRecaptchaConfig=s:e._tenantRecaptchaConfigs[e.tenantId]=s,s.isAnyProviderEnabled()&&new mi(e).verify()}function df(n,e){let t=Os(n,"auth");if(t.isInitialized()){let r=t.getImmediate(),i=t.getOptions();if(Xe(i,e??{}))return r;je(r,"already-initialized")}return t.initialize({options:e})}function Q_(n,e){let t=e?.persistence||[],s=(Array.isArray(t)?t:[t]).map(ht);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e?.popupRedirectResolver)}function hf(n,e,t){let s=an(n);q(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");let r=!!t?.disableWarnings,i=ff(e),{host:a,port:c}=J_(e),u=c===null?"":`:${c}`,d={url:`${i}//${a}${u}/`},f=Object.freeze({host:a,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!s._canInitEmulator){q(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),q(Xe(d,s.config.emulator)&&Xe(f,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=d,s.emulatorConfig=f,s.settings.appVerificationDisabledForTesting=!0,Pt(a)?(Kr(`${i}//${a}${u}`),Qr("Auth",!0)):r||Y_()}function ff(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function J_(n){let e=ff(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let s=t[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){let i=r[1];return{host:i,port:Ch(s.substr(i.length+1))}}else{let[i,a]=s.split(":");return{host:i,port:Ch(a)}}}function Ch(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function Y_(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var en=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return et("not implemented")}_getIdTokenResponse(e){return et("not implemented")}_linkToIdToken(e,t){return et("not implemented")}_getReauthenticationResolver(e){return et("not implemented")}};async function X_(n,e){return ke(n,"POST","/v1/accounts:signUp",e)}async function Z_(n,e){return on(n,"POST","/v1/accounts:signInWithPassword",we(n,e))}async function ev(n,e){return on(n,"POST","/v1/accounts:signInWithEmailLink",we(n,e))}async function tv(n,e){return on(n,"POST","/v1/accounts:signInWithEmailLink",we(n,e))}var qs=class n extends en{constructor(e,t,s,r=null){super("password",s),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new n(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Us(e,t,"signInWithPassword",Z_,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return ev(e,{email:this._email,oobCode:this._password});default:je(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Us(e,s,"signUpPassword",X_,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return tv(e,{idToken:t,email:this._email,oobCode:this._password});default:je(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function Cn(n,e){return on(n,"POST","/v1/accounts:signInWithIdp",we(n,e))}var nv="http://localhost",tn=class n extends en{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):je("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r}=t,i=ei(t,["providerId","signInMethod"]);if(!s||!r)return null;let a=new n(s,r);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Cn(e,t)}_linkToIdToken(e,t){let s=this.buildRequest();return s.idToken=t,Cn(e,s)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Cn(e,t)}buildRequest(){let e={requestUri:nv,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Pn(t)}return e}};async function Nh(n,e){return ke(n,"POST","/v1/accounts:sendVerificationCode",we(n,e))}async function sv(n,e){return on(n,"POST","/v1/accounts:signInWithPhoneNumber",we(n,e))}async function rv(n,e){let t=await on(n,"POST","/v1/accounts:signInWithPhoneNumber",we(n,e));if(t.temporaryProof)throw Vs(n,"account-exists-with-different-credential",t);return t}var iv={USER_NOT_FOUND:"user-not-found"};async function ov(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return on(n,"POST","/v1/accounts:signInWithPhoneNumber",we(n,t),iv)}var zs=class n extends en{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return sv(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return rv(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return ov(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:s,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:s,code:r}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:s,phoneNumber:r,temporaryProof:i}=e;return!s&&!t&&!r&&!i?null:new n({verificationId:t,verificationCode:s,phoneNumber:r,temporaryProof:i})}};function av(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function cv(n){let e=kn(xn(n)).link,t=e?kn(xn(e)).deep_link_id:null,s=kn(xn(n)).deep_link_id;return(s?kn(xn(s)).link:null)||s||t||e||n}var gi=class n{constructor(e){var t,s,r,i,a,c;let u=kn(xn(e)),d=(t=u.apiKey)!==null&&t!==void 0?t:null,f=(s=u.oobCode)!==null&&s!==void 0?s:null,g=av((r=u.mode)!==null&&r!==void 0?r:null);q(d&&f&&g,"argument-error"),this.apiKey=d,this.operation=g,this.code=f,this.continueUrl=(i=u.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(a=u.lang)!==null&&a!==void 0?a:null,this.tenantId=(c=u.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=cv(e);try{return new n(t)}catch{return null}}};var Nn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return qs._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let s=gi.parseLink(t);return q(s,"argument-error"),qs._fromEmailAndCode(e,s.code,s.tenantId)}};Nn.PROVIDER_ID="password";Nn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Nn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var Gs=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var nn=class extends Gs{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var Hs=class n extends nn{constructor(){super("facebook.com")}static credential(e){return tn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Hs.FACEBOOK_SIGN_IN_METHOD="facebook.com";Hs.PROVIDER_ID="facebook.com";var sn=class n extends nn{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return tn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return n.credential(t,s)}catch{return null}}};sn.GOOGLE_SIGN_IN_METHOD="google.com";sn.PROVIDER_ID="google.com";var Ws=class n extends nn{constructor(){super("github.com")}static credential(e){return tn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ws.GITHUB_SIGN_IN_METHOD="github.com";Ws.PROVIDER_ID="github.com";var Ks=class n extends nn{constructor(){super("twitter.com")}static credential(e,t){return tn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return n.credential(t,s)}catch{return null}}};Ks.TWITTER_SIGN_IN_METHOD="twitter.com";Ks.PROVIDER_ID="twitter.com";var Qs=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,r=!1){let i=await Ot._fromIdTokenResponse(e,s,r),a=Dh(s);return new n({user:i,providerId:a,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);let r=Dh(s);return new n({user:e,providerId:r,_tokenResponse:s,operationType:t})}};function Dh(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var ja=class n extends Le{constructor(e,t,s,r){var i;super(t.code,t.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,r){return new n(e,t,s,r)}};function pf(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?ja._fromErrorAndOperation(n,i,e,s):i})}async function lv(n,e,t=!1){let s=await Bs(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Qs._forOperation(n,"link",s)}async function uv(n,e,t=!1){let{auth:s}=n;if(Ve(s.app))return Promise.reject(Xt(s));let r="reauthenticate";try{let i=await Bs(n,pf(s,r,e,n),t);q(i.idToken,s,"internal-error");let a=ec(i.idToken);q(a,s,"internal-error");let{sub:c}=a;return q(n.uid===c,s,"user-mismatch"),Qs._forOperation(n,r,i)}catch(i){throw i?.code==="auth/user-not-found"&&je(s,"user-mismatch"),i}}async function dv(n,e,t=!1){if(Ve(n.app))return Promise.reject(Xt(n));let s="signIn",r=await pf(n,s,e),i=await Qs._fromIdTokenResponse(n,s,r);return t||await n._updateCurrentUser(i.user),i}function mf(n,e,t,s){return fe(n).onIdTokenChanged(e,t,s)}function gf(n,e,t){return fe(n).beforeAuthStateChanged(e,t)}function nc(n,e,t,s){return fe(n).onAuthStateChanged(e,t,s)}function sc(n){return fe(n).signOut()}function Oh(n,e){return ke(n,"POST","/v2/accounts/mfaEnrollment:start",we(n,e))}function hv(n,e){return ke(n,"POST","/v2/accounts/mfaEnrollment:finalize",we(n,e))}function fv(n,e){return ke(n,"POST","/v2/accounts/mfaEnrollment:start",we(n,e))}function pv(n,e){return ke(n,"POST","/v2/accounts/mfaEnrollment:finalize",we(n,e))}var yi="__sak";var _i=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(yi,"1"),this.storage.removeItem(yi),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var mv=1e3,gv=10,vi=class extends _i{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=af(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let s=this.storage.getItem(t),r=this.localCache[t];s!==r&&e(t,r,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let s=e.key;t?this.detachListener():this.stopPolling();let r=()=>{let a=this.storage.getItem(s);!t&&this.localCache[s]===a||this.notifyListeners(s,a)},i=this.storage.getItem(s);B_()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,gv):r()}notifyListeners(e,t){this.localCache[e]=t;let s=this.listeners[e];if(s)for(let r of Array.from(s))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},mv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};vi.type="LOCAL";var yf=vi;var yv=1e3;function ka(n){var e,t;let s=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),r=RegExp(`${s}=([^;]+)`);return(t=(e=document.cookie.match(r))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function xa(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var qa=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=xa(e);if(window.cookieStore){let s=await window.cookieStore.get(t);return s?.value}return ka(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let s=xa(e);document.cookie=`${s}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let s=xa(e);if(window.cookieStore){let c=(d=>{let f=d.changed.find(_=>_.name===s);f&&t(f.value),d.deleted.find(_=>_.name===s)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let r=ka(s),i=setInterval(()=>{let c=ka(s);c!==r&&(t(c),r=c)},yv),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let s=this.listenerUnsubscribes.get(t);s&&(s(),this.listenerUnsubscribes.delete(t))}};qa.type="COOKIE";var bi=class extends _i{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};bi.type="SESSION";var rc=bi;function _v(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var wi=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;let s=new n(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:s,eventType:r,data:i}=t.data,a=this.handlersMap[r];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:r});let c=Array.from(a).map(async d=>d(t.origin,i)),u=await _v(c);t.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};wi.receivers=[];function ic(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}var za=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){let r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,a;return new Promise((c,u)=>{let d=ic("",20);r.port1.start();let f=setTimeout(()=>{u(new Error("unsupported_event"))},s);a={messageChannel:r,onMessage(g){let _=g;if(_.data.eventId===d)switch(_.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(_.data.response);break;default:clearTimeout(f),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(a),r.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[r.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function tt(){return window}function vv(n){tt().location.href=n}function _f(){return typeof tt().WorkerGlobalScope<"u"&&typeof tt().importScripts=="function"}async function bv(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function wv(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Iv(){return _f()?self:null}var vf="firebaseLocalStorageDb",Ev=1,Ii="firebaseLocalStorage",bf="fbase_key",rn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Di(n,e){return n.transaction([Ii],e?"readwrite":"readonly").objectStore(Ii)}function Tv(){let n=indexedDB.deleteDatabase(vf);return new rn(n).toPromise()}function Ga(){let n=indexedDB.open(vf,Ev);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let s=n.result;try{s.createObjectStore(Ii,{keyPath:bf})}catch(r){t(r)}}),n.addEventListener("success",async()=>{let s=n.result;s.objectStoreNames.contains(Ii)?e(s):(s.close(),await Tv(),e(await Ga()))})})}async function Lh(n,e,t){let s=Di(n,!0).put({[bf]:e,value:t});return new rn(s).toPromise()}async function Av(n,e){let t=Di(n,!1).get(e),s=await new rn(t).toPromise();return s===void 0?null:s.value}function Vh(n,e){let t=Di(n,!0).delete(e);return new rn(t).toPromise()}var Sv=800,Rv=3,Ei=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ga(),this.db)}async _withRetries(e){let t=0;for(;;)try{let s=await this._openDb();return await e(s)}catch(s){if(t++>Rv)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return _f()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=wi._getInstance(Iv()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await bv(),!this.activeServiceWorker)return;this.sender=new za(this.activeServiceWorker);let s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||wv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Ga();return await Lh(e,yi,"1"),await Vh(e,yi),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>Lh(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(s=>Av(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Vh(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(r=>{let i=Di(r,!1).getAll();return new rn(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],s=new Set;if(e.length!==0)for(let{fbase_key:r,value:i}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(let r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),t.push(r));return t}notifyListeners(e,t){this.localCache[e]=t;let s=this.listeners[e];if(s)for(let r of Array.from(s))r(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Sv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Ei.type="LOCAL";var wf=Ei;function $h(n,e){return ke(n,"POST","/v2/accounts/mfaSignIn:start",we(n,e))}function Pv(n,e){return ke(n,"POST","/v2/accounts/mfaSignIn:finalize",we(n,e))}function kv(n,e){return ke(n,"POST","/v2/accounts/mfaSignIn:finalize",we(n,e))}var AE=uf("rcb"),SE=new Zt(3e4,6e4);var ri="recaptcha";async function xv(n,e,t){var s;if(!n._getRecaptchaConfig())try{await K_(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){q(i.type==="enroll",n,"internal-error");let a={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Us(n,a,"mfaSmsEnrollment",async(f,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===Fs){q(t?.type===ri,f,"argument-error");let _=await Ca(f,g,t);return Oh(f,_)}return Oh(f,g)},"PHONE_PROVIDER").catch(f=>Promise.reject(f))).phoneSessionInfo.sessionInfo}else{q(i.type==="signin",n,"internal-error");let a=((s=r.multiFactorHint)===null||s===void 0?void 0:s.uid)||r.multiFactorUid;q(a,n,"missing-multi-factor-info");let c={mfaPendingCredential:i.credential,mfaEnrollmentId:a,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Us(n,c,"mfaSmsSignIn",async(g,_)=>{if(_.phoneSignInInfo.captchaResponse===Fs){q(t?.type===ri,g,"argument-error");let I=await Ca(g,_,t);return $h(g,I)}return $h(g,_)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Us(n,i,"sendVerificationCode",async(d,f)=>{if(f.captchaResponse===Fs){q(t?.type===ri,d,"argument-error");let g=await Ca(d,f,t);return Nh(d,g)}return Nh(d,f)},"PHONE_PROVIDER").catch(d=>Promise.reject(d))).sessionInfo}}finally{t?._reset()}}async function Ca(n,e,t){q(t.type===ri,n,"argument-error");let s=await t.verify();q(typeof s=="string",n,"argument-error");let r=Object.assign({},e);if("phoneEnrollmentInfo"in r){let i=r.phoneEnrollmentInfo.phoneNumber,a=r.phoneEnrollmentInfo.captchaResponse,c=r.phoneEnrollmentInfo.clientType,u=r.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(r,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:s,captchaResponse:a,clientType:c,recaptchaVersion:u}}),r}else if("phoneSignInInfo"in r){let i=r.phoneSignInInfo.captchaResponse,a=r.phoneSignInInfo.clientType,c=r.phoneSignInInfo.recaptchaVersion;return Object.assign(r,{phoneSignInInfo:{recaptchaToken:s,captchaResponse:i,clientType:a,recaptchaVersion:c}}),r}else return Object.assign(r,{recaptchaToken:s}),r}var Js=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=an(e)}verifyPhoneNumber(e,t){return xv(this.auth,e,fe(t))}static credential(e,t){return zs._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:s}=e;return t&&s?zs._fromTokenResponse(t,s):null}};Js.PROVIDER_ID="phone";Js.PHONE_SIGN_IN_METHOD="phone";function If(n,e){return e?ht(e):(q(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}var Ys=class extends en{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Cn(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Cn(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Cn(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Cv(n){return dv(n.auth,new Ys(n),n.bypassAuthState)}function Nv(n){let{auth:e,user:t}=n;return q(t,e,"internal-error"),uv(t,new Ys(n),n.bypassAuthState)}async function Dv(n){let{auth:e,user:t}=n;return q(t,e,"internal-error"),lv(t,new Ys(n),n.bypassAuthState)}var Ti=class{constructor(e,t,s,r,i=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:s,postBody:r,tenantId:i,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:s,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Cv;case"linkViaPopup":case"linkViaRedirect":return Dv;case"reauthViaPopup":case"reauthViaRedirect":return Nv;default:je(this.auth,"internal-error")}}resolve(e){ft(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){ft(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var Ov=new Zt(2e3,1e4);async function oc(n,e,t){if(Ve(n.app))return Promise.reject(We(n,"operation-not-supported-in-this-environment"));let s=an(n);R_(n,e,Gs);let r=If(s,t);return new Ai(s,"signInViaPopup",e,r).executeNotNull()}var Ai=class n extends Ti{constructor(e,t,s,r,i){super(e,t,r,i),this.provider=s,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return q(e,this.auth,"internal-error"),e}async onExecution(){ft(this.filter.length===1,"Popup operations only handle one event");let e=ic();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(We(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(We(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(We(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Ov.get())};e()}};Ai.currentPopupAction=null;var Lv="pendingRedirect",ii=new Map,Ha=class extends Ti{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=ii.get(this.auth._key());if(!e){try{let s=await Vv(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}ii.set(this.auth._key(),e)}return this.bypassAuthState||ii.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function Vv(n,e){let t=Fv(e),s=Mv(n);if(!await s._isAvailable())return!1;let r=await s._get(t)==="true";return await s._remove(t),r}function $v(n,e){ii.set(n._key(),e)}function Mv(n){return ht(n._redirectPersistence)}function Fv(n){return si(Lv,n.config.apiKey,n.name)}async function Uv(n,e,t=!1){if(Ve(n.app))return Promise.reject(Xt(n));let s=an(n),r=If(s,e),a=await new Ha(s,r,t).execute();return a&&!t&&(delete a.user._redirectEventId,await s._persistUserIfCurrent(a.user),await s._setRedirectUser(null,e)),a}var Bv=600*1e3,Wa=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!jv(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!Ef(e)){let r=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(We(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Bv&&this.cachedEventUids.clear(),this.cachedEventUids.has(Mh(e))}saveEventToCache(e){this.cachedEventUids.add(Mh(e)),this.lastProcessedEventTime=Date.now()}};function Mh(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Ef({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function jv(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Ef(n);default:return!1}}async function qv(n,e={}){return ke(n,"GET","/v1/projects",e)}var zv=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Gv=/^https?/;async function Hv(n){if(n.config.emulator)return;let{authorizedDomains:e}=await qv(n);for(let t of e)try{if(Wv(t))return}catch{}je(n,"unauthorized-domain")}function Wv(n){let e=Da(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){let a=new URL(n);return a.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===s}if(!Gv.test(t))return!1;if(zv.test(n))return s===n;let r=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}var Kv=new Zt(3e4,6e4);function Fh(){let n=tt().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Qv(n){return new Promise((e,t)=>{var s,r,i;function a(){Fh(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Fh(),t(We(n,"network-request-failed"))},timeout:Kv.get()})}if(!((r=(s=tt().gapi)===null||s===void 0?void 0:s.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((i=tt().gapi)===null||i===void 0)&&i.load)a();else{let c=uf("iframefcb");return tt()[c]=()=>{gapi.load?a():t(We(n,"network-request-failed"))},lf(`${H_()}?onload=${c}`).catch(u=>t(u))}}).catch(e=>{throw oi=null,e})}var oi=null;function Jv(n){return oi=oi||Qv(n),oi}var Yv=new Zt(5e3,15e3),Xv="__/auth/iframe",Zv="emulator/auth/iframe",eb={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},tb=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function nb(n){let e=n.config;q(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?Za(e,Zv):`https://${n.config.authDomain}/${Xv}`,s={apiKey:e.apiKey,appName:n.name,v:Nt},r=tb.get(n.config.apiHost);r&&(s.eid=r);let i=n._getFrameworks();return i.length&&(s.fw=i.join(",")),`${t}?${Pn(s).slice(1)}`}async function sb(n){let e=await Jv(n),t=tt().gapi;return q(t,n,"internal-error"),e.open({where:document.body,url:nb(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:eb,dontclear:!0},s=>new Promise(async(r,i)=>{await s.restyle({setHideOnLeave:!1});let a=We(n,"network-request-failed"),c=tt().setTimeout(()=>{i(a)},Yv.get());function u(){tt().clearTimeout(c),r(s)}s.ping(u).then(u,()=>{i(a)})}))}var rb={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ib=500,ob=600,ab="_blank",cb="http://localhost",Si=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function lb(n,e,t,s=ib,r=ob){let i=Math.max((window.screen.availHeight-r)/2,0).toString(),a=Math.max((window.screen.availWidth-s)/2,0).toString(),c="",u=Object.assign(Object.assign({},rb),{width:s.toString(),height:r.toString(),top:i,left:a}),d=be().toLowerCase();t&&(c=tf(d)?ab:t),Zh(d)&&(e=e||cb,u.scrollbars="yes");let f=Object.entries(u).reduce((_,[I,N])=>`${_}${I}=${N},`,"");if(U_(d)&&c!=="_self")return ub(e||"",c),new Si(null);let g=window.open(e||"",c,f);q(g,n,"popup-blocked");try{g.focus()}catch{}return new Si(g)}function ub(n,e){let t=document.createElement("a");t.href=n,t.target=e;let s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}var db="__/auth/handler",hb="emulator/auth/handler",fb=encodeURIComponent("fac");async function Uh(n,e,t,s,r,i){q(n.config.authDomain,n,"auth-domain-config-required"),q(n.config.apiKey,n,"invalid-api-key");let a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:Nt,eventId:r};if(e instanceof Gs){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",uh(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[f,g]of Object.entries(i||{}))a[f]=g}if(e instanceof nn){let f=e.getScopes().filter(g=>g!=="");f.length>0&&(a.scopes=f.join(","))}n.tenantId&&(a.tid=n.tenantId);let c=a;for(let f of Object.keys(c))c[f]===void 0&&delete c[f];let u=await n._getAppCheckToken(),d=u?`#${fb}=${encodeURIComponent(u)}`:"";return`${pb(n)}?${Pn(c).slice(1)}${d}`}function pb({config:n}){return n.emulator?Za(n,hb):`https://${n.authDomain}/${db}`}var Na="webStorageSupport",Ka=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=rc,this._completeRedirectFn=Uv,this._overrideRedirectResult=$v}async _openPopup(e,t,s,r){var i;ft((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");let a=await Uh(e,t,s,Da(),r);return lb(e,a,ic())}async _openRedirect(e,t,s,r){await this._originValidation(e);let i=await Uh(e,t,s,Da(),r);return vv(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:r,promise:i}=this.eventManagers[t];return r?Promise.resolve(r):(ft(i,"If manager is not set, promise should be"),i)}let s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){let t=await sb(e),s=new Wa(e);return t.register("authEvent",r=>(q(r?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Na,{type:Na},r=>{var i;let a=(i=r?.[0])===null||i===void 0?void 0:i[Na];a!==void 0&&t(!!a),je(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Hv(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return af()||ef()||tc()}},Tf=Ka,Ri=class{constructor(e){this.factorId=e}_process(e,t,s){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,s);case"signin":return this._finalizeSignIn(e,t.credential);default:return et("unexpected MultiFactorSessionType")}}},Qa=class n extends Ri{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,s){return hv(e,{idToken:t,displayName:s,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Pv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Pi=class{constructor(){}static assertion(e){return Qa._fromCredential(e)}};Pi.FACTOR_ID="phone";var ki=class{static assertionForEnrollment(e,t){return xi._fromSecret(e,t)}static assertionForSignIn(e,t){return xi._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let s=e;q(typeof((t=s.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let r=await fv(s.user.auth,{idToken:s.credential,totpEnrollmentInfo:{}});return Ci._fromStartTotpMfaEnrollmentResponse(r,s.user.auth)}};ki.FACTOR_ID="totp";var xi=class n extends Ri{constructor(e,t,s){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=s}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,s){return q(typeof this.secret<"u",e,"argument-error"),pv(e,{idToken:t,displayName:s,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){q(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let s={verificationCode:this.otp};return kv(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:s})}},Ci=class n{constructor(e,t,s,r,i,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=s,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var s;let r=!1;return(ti(e)||ti(t))&&(r=!0),r&&(ti(e)&&(e=((s=this.auth.currentUser)===null||s===void 0?void 0:s.email)||"unknownuser"),ti(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function ti(n){return typeof n>"u"||n?.length===0}var Bh="@firebase/auth",jh="1.10.8";var Ja=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){q(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function mb(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function gb(n){Ct(new Be("auth",(e,{options:t})=>{let s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=s.options;q(a&&!a.includes(":"),"invalid-api-key",{appName:s.name});let u={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:cf(n)},d=new Fa(s,r,i,u);return Q_(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),Ct(new Be("auth-internal",e=>{let t=an(e.getProvider("auth").getImmediate());return(s=>new Ja(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),He(Bh,jh,mb(n)),He(Bh,jh,"esm2017")}var yb=300,_b=da("authIdTokenMaxAge")||yb,qh=null,vb=n=>async e=>{let t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>_b)return;let r=t?.token;qh!==r&&(qh=r,await fetch(n,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function ac(n=Zr()){let e=Os(n,"auth");if(e.isInitialized())return e.getImmediate();let t=df(n,{popupRedirectResolver:Tf,persistence:[wf,yf,rc]}),s=da("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(s,location.origin);if(location.origin===i.origin){let a=vb(i.toString());gf(t,a,()=>a(t.currentUser)),mf(t,c=>a(c))}}let r=la("auth");return r&&hf(t,`http://${r}`),t}function bb(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}z_({loadJS(n){return new Promise((e,t)=>{let s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=r=>{let i=We("internal-error");i.customData=r,t(i)},s.type="text/javascript",s.charset="UTF-8",bb().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});gb("Browser");var Af=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Sf={};var pt,cc;(function(){var n;function e(T,v){function b(){}b.prototype=v.prototype,T.D=v.prototype,T.prototype=new b,T.prototype.constructor=T,T.C=function(E,A,P){for(var w=Array(arguments.length-2),ve=2;ve<arguments.length;ve++)w[ve-2]=arguments[ve];return v.prototype[A].apply(E,w)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(T,v,b){b||(b=0);var E=Array(16);if(typeof v=="string")for(var A=0;16>A;++A)E[A]=v.charCodeAt(b++)|v.charCodeAt(b++)<<8|v.charCodeAt(b++)<<16|v.charCodeAt(b++)<<24;else for(A=0;16>A;++A)E[A]=v[b++]|v[b++]<<8|v[b++]<<16|v[b++]<<24;v=T.g[0],b=T.g[1],A=T.g[2];var P=T.g[3],w=v+(P^b&(A^P))+E[0]+3614090360&4294967295;v=b+(w<<7&4294967295|w>>>25),w=P+(A^v&(b^A))+E[1]+3905402710&4294967295,P=v+(w<<12&4294967295|w>>>20),w=A+(b^P&(v^b))+E[2]+606105819&4294967295,A=P+(w<<17&4294967295|w>>>15),w=b+(v^A&(P^v))+E[3]+3250441966&4294967295,b=A+(w<<22&4294967295|w>>>10),w=v+(P^b&(A^P))+E[4]+4118548399&4294967295,v=b+(w<<7&4294967295|w>>>25),w=P+(A^v&(b^A))+E[5]+1200080426&4294967295,P=v+(w<<12&4294967295|w>>>20),w=A+(b^P&(v^b))+E[6]+2821735955&4294967295,A=P+(w<<17&4294967295|w>>>15),w=b+(v^A&(P^v))+E[7]+4249261313&4294967295,b=A+(w<<22&4294967295|w>>>10),w=v+(P^b&(A^P))+E[8]+1770035416&4294967295,v=b+(w<<7&4294967295|w>>>25),w=P+(A^v&(b^A))+E[9]+2336552879&4294967295,P=v+(w<<12&4294967295|w>>>20),w=A+(b^P&(v^b))+E[10]+4294925233&4294967295,A=P+(w<<17&4294967295|w>>>15),w=b+(v^A&(P^v))+E[11]+2304563134&4294967295,b=A+(w<<22&4294967295|w>>>10),w=v+(P^b&(A^P))+E[12]+1804603682&4294967295,v=b+(w<<7&4294967295|w>>>25),w=P+(A^v&(b^A))+E[13]+4254626195&4294967295,P=v+(w<<12&4294967295|w>>>20),w=A+(b^P&(v^b))+E[14]+2792965006&4294967295,A=P+(w<<17&4294967295|w>>>15),w=b+(v^A&(P^v))+E[15]+1236535329&4294967295,b=A+(w<<22&4294967295|w>>>10),w=v+(A^P&(b^A))+E[1]+4129170786&4294967295,v=b+(w<<5&4294967295|w>>>27),w=P+(b^A&(v^b))+E[6]+3225465664&4294967295,P=v+(w<<9&4294967295|w>>>23),w=A+(v^b&(P^v))+E[11]+643717713&4294967295,A=P+(w<<14&4294967295|w>>>18),w=b+(P^v&(A^P))+E[0]+3921069994&4294967295,b=A+(w<<20&4294967295|w>>>12),w=v+(A^P&(b^A))+E[5]+3593408605&4294967295,v=b+(w<<5&4294967295|w>>>27),w=P+(b^A&(v^b))+E[10]+38016083&4294967295,P=v+(w<<9&4294967295|w>>>23),w=A+(v^b&(P^v))+E[15]+3634488961&4294967295,A=P+(w<<14&4294967295|w>>>18),w=b+(P^v&(A^P))+E[4]+3889429448&4294967295,b=A+(w<<20&4294967295|w>>>12),w=v+(A^P&(b^A))+E[9]+568446438&4294967295,v=b+(w<<5&4294967295|w>>>27),w=P+(b^A&(v^b))+E[14]+3275163606&4294967295,P=v+(w<<9&4294967295|w>>>23),w=A+(v^b&(P^v))+E[3]+4107603335&4294967295,A=P+(w<<14&4294967295|w>>>18),w=b+(P^v&(A^P))+E[8]+1163531501&4294967295,b=A+(w<<20&4294967295|w>>>12),w=v+(A^P&(b^A))+E[13]+2850285829&4294967295,v=b+(w<<5&4294967295|w>>>27),w=P+(b^A&(v^b))+E[2]+4243563512&4294967295,P=v+(w<<9&4294967295|w>>>23),w=A+(v^b&(P^v))+E[7]+1735328473&4294967295,A=P+(w<<14&4294967295|w>>>18),w=b+(P^v&(A^P))+E[12]+2368359562&4294967295,b=A+(w<<20&4294967295|w>>>12),w=v+(b^A^P)+E[5]+4294588738&4294967295,v=b+(w<<4&4294967295|w>>>28),w=P+(v^b^A)+E[8]+2272392833&4294967295,P=v+(w<<11&4294967295|w>>>21),w=A+(P^v^b)+E[11]+1839030562&4294967295,A=P+(w<<16&4294967295|w>>>16),w=b+(A^P^v)+E[14]+4259657740&4294967295,b=A+(w<<23&4294967295|w>>>9),w=v+(b^A^P)+E[1]+2763975236&4294967295,v=b+(w<<4&4294967295|w>>>28),w=P+(v^b^A)+E[4]+1272893353&4294967295,P=v+(w<<11&4294967295|w>>>21),w=A+(P^v^b)+E[7]+4139469664&4294967295,A=P+(w<<16&4294967295|w>>>16),w=b+(A^P^v)+E[10]+3200236656&4294967295,b=A+(w<<23&4294967295|w>>>9),w=v+(b^A^P)+E[13]+681279174&4294967295,v=b+(w<<4&4294967295|w>>>28),w=P+(v^b^A)+E[0]+3936430074&4294967295,P=v+(w<<11&4294967295|w>>>21),w=A+(P^v^b)+E[3]+3572445317&4294967295,A=P+(w<<16&4294967295|w>>>16),w=b+(A^P^v)+E[6]+76029189&4294967295,b=A+(w<<23&4294967295|w>>>9),w=v+(b^A^P)+E[9]+3654602809&4294967295,v=b+(w<<4&4294967295|w>>>28),w=P+(v^b^A)+E[12]+3873151461&4294967295,P=v+(w<<11&4294967295|w>>>21),w=A+(P^v^b)+E[15]+530742520&4294967295,A=P+(w<<16&4294967295|w>>>16),w=b+(A^P^v)+E[2]+3299628645&4294967295,b=A+(w<<23&4294967295|w>>>9),w=v+(A^(b|~P))+E[0]+4096336452&4294967295,v=b+(w<<6&4294967295|w>>>26),w=P+(b^(v|~A))+E[7]+1126891415&4294967295,P=v+(w<<10&4294967295|w>>>22),w=A+(v^(P|~b))+E[14]+2878612391&4294967295,A=P+(w<<15&4294967295|w>>>17),w=b+(P^(A|~v))+E[5]+4237533241&4294967295,b=A+(w<<21&4294967295|w>>>11),w=v+(A^(b|~P))+E[12]+1700485571&4294967295,v=b+(w<<6&4294967295|w>>>26),w=P+(b^(v|~A))+E[3]+2399980690&4294967295,P=v+(w<<10&4294967295|w>>>22),w=A+(v^(P|~b))+E[10]+4293915773&4294967295,A=P+(w<<15&4294967295|w>>>17),w=b+(P^(A|~v))+E[1]+2240044497&4294967295,b=A+(w<<21&4294967295|w>>>11),w=v+(A^(b|~P))+E[8]+1873313359&4294967295,v=b+(w<<6&4294967295|w>>>26),w=P+(b^(v|~A))+E[15]+4264355552&4294967295,P=v+(w<<10&4294967295|w>>>22),w=A+(v^(P|~b))+E[6]+2734768916&4294967295,A=P+(w<<15&4294967295|w>>>17),w=b+(P^(A|~v))+E[13]+1309151649&4294967295,b=A+(w<<21&4294967295|w>>>11),w=v+(A^(b|~P))+E[4]+4149444226&4294967295,v=b+(w<<6&4294967295|w>>>26),w=P+(b^(v|~A))+E[11]+3174756917&4294967295,P=v+(w<<10&4294967295|w>>>22),w=A+(v^(P|~b))+E[2]+718787259&4294967295,A=P+(w<<15&4294967295|w>>>17),w=b+(P^(A|~v))+E[9]+3951481745&4294967295,T.g[0]=T.g[0]+v&4294967295,T.g[1]=T.g[1]+(A+(w<<21&4294967295|w>>>11))&4294967295,T.g[2]=T.g[2]+A&4294967295,T.g[3]=T.g[3]+P&4294967295}s.prototype.u=function(T,v){v===void 0&&(v=T.length);for(var b=v-this.blockSize,E=this.B,A=this.h,P=0;P<v;){if(A==0)for(;P<=b;)r(this,T,P),P+=this.blockSize;if(typeof T=="string"){for(;P<v;)if(E[A++]=T.charCodeAt(P++),A==this.blockSize){r(this,E),A=0;break}}else for(;P<v;)if(E[A++]=T[P++],A==this.blockSize){r(this,E),A=0;break}}this.h=A,this.o+=v},s.prototype.v=function(){var T=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);T[0]=128;for(var v=1;v<T.length-8;++v)T[v]=0;var b=8*this.o;for(v=T.length-8;v<T.length;++v)T[v]=b&255,b/=256;for(this.u(T),T=Array(16),v=b=0;4>v;++v)for(var E=0;32>E;E+=8)T[b++]=this.g[v]>>>E&255;return T};function i(T,v){var b=c;return Object.prototype.hasOwnProperty.call(b,T)?b[T]:b[T]=v(T)}function a(T,v){this.h=v;for(var b=[],E=!0,A=T.length-1;0<=A;A--){var P=T[A]|0;E&&P==v||(b[A]=P,E=!1)}this.g=b}var c={};function u(T){return-128<=T&&128>T?i(T,function(v){return new a([v|0],0>v?-1:0)}):new a([T|0],0>T?-1:0)}function d(T){if(isNaN(T)||!isFinite(T))return g;if(0>T)return S(d(-T));for(var v=[],b=1,E=0;T>=b;E++)v[E]=T/b|0,b*=4294967296;return new a(v,0)}function f(T,v){if(T.length==0)throw Error("number format error: empty string");if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(T.charAt(0)=="-")return S(f(T.substring(1),v));if(0<=T.indexOf("-"))throw Error('number format error: interior "-" character');for(var b=d(Math.pow(v,8)),E=g,A=0;A<T.length;A+=8){var P=Math.min(8,T.length-A),w=parseInt(T.substring(A,A+P),v);8>P?(P=d(Math.pow(v,P)),E=E.j(P).add(d(w))):(E=E.j(b),E=E.add(d(w)))}return E}var g=u(0),_=u(1),I=u(16777216);n=a.prototype,n.m=function(){if(C(this))return-S(this).m();for(var T=0,v=1,b=0;b<this.g.length;b++){var E=this.i(b);T+=(0<=E?E:4294967296+E)*v,v*=4294967296}return T},n.toString=function(T){if(T=T||10,2>T||36<T)throw Error("radix out of range: "+T);if(N(this))return"0";if(C(this))return"-"+S(this).toString(T);for(var v=d(Math.pow(T,6)),b=this,E="";;){var A=$(b,v).g;b=O(b,A.j(v));var P=((0<b.g.length?b.g[0]:b.h)>>>0).toString(T);if(b=A,N(b))return P+E;for(;6>P.length;)P="0"+P;E=P+E}},n.i=function(T){return 0>T?0:T<this.g.length?this.g[T]:this.h};function N(T){if(T.h!=0)return!1;for(var v=0;v<T.g.length;v++)if(T.g[v]!=0)return!1;return!0}function C(T){return T.h==-1}n.l=function(T){return T=O(this,T),C(T)?-1:N(T)?0:1};function S(T){for(var v=T.g.length,b=[],E=0;E<v;E++)b[E]=~T.g[E];return new a(b,~T.h).add(_)}n.abs=function(){return C(this)?S(this):this},n.add=function(T){for(var v=Math.max(this.g.length,T.g.length),b=[],E=0,A=0;A<=v;A++){var P=E+(this.i(A)&65535)+(T.i(A)&65535),w=(P>>>16)+(this.i(A)>>>16)+(T.i(A)>>>16);E=w>>>16,P&=65535,w&=65535,b[A]=w<<16|P}return new a(b,b[b.length-1]&-2147483648?-1:0)};function O(T,v){return T.add(S(v))}n.j=function(T){if(N(this)||N(T))return g;if(C(this))return C(T)?S(this).j(S(T)):S(S(this).j(T));if(C(T))return S(this.j(S(T)));if(0>this.l(I)&&0>T.l(I))return d(this.m()*T.m());for(var v=this.g.length+T.g.length,b=[],E=0;E<2*v;E++)b[E]=0;for(E=0;E<this.g.length;E++)for(var A=0;A<T.g.length;A++){var P=this.i(E)>>>16,w=this.i(E)&65535,ve=T.i(A)>>>16,Je=T.i(A)&65535;b[2*E+2*A]+=w*Je,k(b,2*E+2*A),b[2*E+2*A+1]+=P*Je,k(b,2*E+2*A+1),b[2*E+2*A+1]+=w*ve,k(b,2*E+2*A+1),b[2*E+2*A+2]+=P*ve,k(b,2*E+2*A+2)}for(E=0;E<v;E++)b[E]=b[2*E+1]<<16|b[2*E];for(E=v;E<2*v;E++)b[E]=0;return new a(b,0)};function k(T,v){for(;(T[v]&65535)!=T[v];)T[v+1]+=T[v]>>>16,T[v]&=65535,v++}function L(T,v){this.g=T,this.h=v}function $(T,v){if(N(v))throw Error("division by zero");if(N(T))return new L(g,g);if(C(T))return v=$(S(T),v),new L(S(v.g),S(v.h));if(C(v))return v=$(T,S(v)),new L(S(v.g),v.h);if(30<T.g.length){if(C(T)||C(v))throw Error("slowDivide_ only works with positive integers.");for(var b=_,E=v;0>=E.l(T);)b=J(b),E=J(E);var A=j(b,1),P=j(E,1);for(E=j(E,2),b=j(b,2);!N(E);){var w=P.add(E);0>=w.l(T)&&(A=A.add(b),P=w),E=j(E,1),b=j(b,1)}return v=O(T,A.j(v)),new L(A,v)}for(A=g;0<=T.l(v);){for(b=Math.max(1,Math.floor(T.m()/v.m())),E=Math.ceil(Math.log(b)/Math.LN2),E=48>=E?1:Math.pow(2,E-48),P=d(b),w=P.j(v);C(w)||0<w.l(T);)b-=E,P=d(b),w=P.j(v);N(P)&&(P=_),A=A.add(P),T=O(T,w)}return new L(A,T)}n.A=function(T){return $(this,T).h},n.and=function(T){for(var v=Math.max(this.g.length,T.g.length),b=[],E=0;E<v;E++)b[E]=this.i(E)&T.i(E);return new a(b,this.h&T.h)},n.or=function(T){for(var v=Math.max(this.g.length,T.g.length),b=[],E=0;E<v;E++)b[E]=this.i(E)|T.i(E);return new a(b,this.h|T.h)},n.xor=function(T){for(var v=Math.max(this.g.length,T.g.length),b=[],E=0;E<v;E++)b[E]=this.i(E)^T.i(E);return new a(b,this.h^T.h)};function J(T){for(var v=T.g.length+1,b=[],E=0;E<v;E++)b[E]=T.i(E)<<1|T.i(E-1)>>>31;return new a(b,T.h)}function j(T,v){var b=v>>5;v%=32;for(var E=T.g.length-b,A=[],P=0;P<E;P++)A[P]=0<v?T.i(P+b)>>>v|T.i(P+b+1)<<32-v:T.i(P+b);return new a(A,T.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,cc=Sf.Md5=s,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=d,a.fromString=f,pt=Sf.Integer=a}).apply(typeof Af<"u"?Af:typeof self<"u"?self:typeof window<"u"?window:{});var Oi=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},mt={};var lc,wb,Dn,uc,Xs,Li,dc,hc,fc;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,l,h){return o==Array.prototype||o==Object.prototype||(o[l]=h.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Oi=="object"&&Oi];for(var l=0;l<o.length;++l){var h=o[l];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var s=t(this);function r(o,l){if(l)e:{var h=s;o=o.split(".");for(var m=0;m<o.length-1;m++){var R=o[m];if(!(R in h))break e;h=h[R]}o=o[o.length-1],m=h[o],l=l(m),l!=m&&l!=null&&e(h,o,{configurable:!0,writable:!0,value:l})}}function i(o,l){o instanceof String&&(o+="");var h=0,m=!1,R={next:function(){if(!m&&h<o.length){var x=h++;return{value:l(x,o[x]),done:!1}}return m=!0,{done:!0,value:void 0}}};return R[Symbol.iterator]=function(){return R},R}r("Array.prototype.values",function(o){return o||function(){return i(this,function(l,h){return h})}});var a=a||{},c=this||self;function u(o){var l=typeof o;return l=l!="object"?l:o?Array.isArray(o)?"array":l:"null",l=="array"||l=="object"&&typeof o.length=="number"}function d(o){var l=typeof o;return l=="object"&&o!=null||l=="function"}function f(o,l,h){return o.call.apply(o.bind,arguments)}function g(o,l,h){if(!o)throw Error();if(2<arguments.length){var m=Array.prototype.slice.call(arguments,2);return function(){var R=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(R,m),o.apply(l,R)}}return function(){return o.apply(l,arguments)}}function _(o,l,h){return _=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:g,_.apply(null,arguments)}function I(o,l){var h=Array.prototype.slice.call(arguments,1);return function(){var m=h.slice();return m.push.apply(m,arguments),o.apply(this,m)}}function N(o,l){function h(){}h.prototype=l.prototype,o.aa=l.prototype,o.prototype=new h,o.prototype.constructor=o,o.Qb=function(m,R,x){for(var F=Array(arguments.length-2),ie=2;ie<arguments.length;ie++)F[ie-2]=arguments[ie];return l.prototype[R].apply(m,F)}}function C(o){let l=o.length;if(0<l){let h=Array(l);for(let m=0;m<l;m++)h[m]=o[m];return h}return[]}function S(o,l){for(let h=1;h<arguments.length;h++){let m=arguments[h];if(u(m)){let R=o.length||0,x=m.length||0;o.length=R+x;for(let F=0;F<x;F++)o[R+F]=m[F]}else o.push(m)}}class O{constructor(l,h){this.i=l,this.j=h,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function k(o){return/^[\s\xa0]*$/.test(o)}function L(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function $(o){return $[" "](o),o}$[" "]=function(){};var J=L().indexOf("Gecko")!=-1&&!(L().toLowerCase().indexOf("webkit")!=-1&&L().indexOf("Edge")==-1)&&!(L().indexOf("Trident")!=-1||L().indexOf("MSIE")!=-1)&&L().indexOf("Edge")==-1;function j(o,l,h){for(let m in o)l.call(h,o[m],m,o)}function T(o,l){for(let h in o)l.call(void 0,o[h],h,o)}function v(o){let l={};for(let h in o)l[h]=o[h];return l}let b="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function E(o,l){let h,m;for(let R=1;R<arguments.length;R++){m=arguments[R];for(h in m)o[h]=m[h];for(let x=0;x<b.length;x++)h=b[x],Object.prototype.hasOwnProperty.call(m,h)&&(o[h]=m[h])}}function A(o){var l=1;o=o.split(":");let h=[];for(;0<l&&o.length;)h.push(o.shift()),l--;return o.length&&h.push(o.join(":")),h}function P(o){c.setTimeout(()=>{throw o},0)}function w(){var o=Ye;let l=null;return o.g&&(l=o.g,o.g=o.g.next,o.g||(o.h=null),l.next=null),l}class ve{constructor(){this.h=this.g=null}add(l,h){let m=Je.get();m.set(l,h),this.h?this.h.next=m:this.g=m,this.h=m}}var Je=new O(()=>new Lo,o=>o.reset());class Lo{constructor(){this.next=this.g=this.h=null}set(l,h){this.h=l,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let Fe,Ue=!1,Ye=new ve,M=()=>{let o=c.Promise.resolve(void 0);Fe=()=>{o.then(ne)}};var ne=()=>{for(var o;o=w();){try{o.h.call(o.g)}catch(h){P(h)}var l=Je;l.j(o),100>l.h&&(l.h++,o.next=l.g,l.g=o)}Ue=!1};function H(){this.s=this.s,this.C=this.C}H.prototype.s=!1,H.prototype.ma=function(){this.s||(this.s=!0,this.N())},H.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function oe(o,l){this.type=o,this.g=this.target=l,this.defaultPrevented=!1}oe.prototype.h=function(){this.defaultPrevented=!0};var Ht=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,l=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let h=()=>{};c.addEventListener("test",h,l),c.removeEventListener("test",h,l)}catch{}return o})();function Tt(o,l){if(oe.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var h=this.type=o.type,m=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=l,l=o.relatedTarget){if(J){e:{try{$(l.nodeName);var R=!0;break e}catch{}R=!1}R||(l=null)}}else h=="mouseover"?l=o.fromElement:h=="mouseout"&&(l=o.toElement);this.relatedTarget=l,m?(this.clientX=m.clientX!==void 0?m.clientX:m.pageX,this.clientY=m.clientY!==void 0?m.clientY:m.pageY,this.screenX=m.screenX||0,this.screenY=m.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:Og[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&Tt.aa.h.call(this)}}N(Tt,oe);var Og={2:"touch",3:"pen",4:"mouse"};Tt.prototype.h=function(){Tt.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var gs="closure_listenable_"+(1e6*Math.random()|0),Lg=0;function Vg(o,l,h,m,R){this.listener=o,this.proxy=null,this.src=l,this.type=h,this.capture=!!m,this.ha=R,this.key=++Lg,this.da=this.fa=!1}function Pr(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function kr(o){this.src=o,this.g={},this.h=0}kr.prototype.add=function(o,l,h,m,R){var x=o.toString();o=this.g[x],o||(o=this.g[x]=[],this.h++);var F=$o(o,l,m,R);return-1<F?(l=o[F],h||(l.fa=!1)):(l=new Vg(l,this.src,x,!!m,R),l.fa=h,o.push(l)),l};function Vo(o,l){var h=l.type;if(h in o.g){var m=o.g[h],R=Array.prototype.indexOf.call(m,l,void 0),x;(x=0<=R)&&Array.prototype.splice.call(m,R,1),x&&(Pr(l),o.g[h].length==0&&(delete o.g[h],o.h--))}}function $o(o,l,h,m){for(var R=0;R<o.length;++R){var x=o[R];if(!x.da&&x.listener==l&&x.capture==!!h&&x.ha==m)return R}return-1}var Mo="closure_lm_"+(1e6*Math.random()|0),Fo={};function Qu(o,l,h,m,R){if(m&&m.once)return Yu(o,l,h,m,R);if(Array.isArray(l)){for(var x=0;x<l.length;x++)Qu(o,l[x],h,m,R);return null}return h=qo(h),o&&o[gs]?o.K(l,h,d(m)?!!m.capture:!!m,R):Ju(o,l,h,!1,m,R)}function Ju(o,l,h,m,R,x){if(!l)throw Error("Invalid event type");var F=d(R)?!!R.capture:!!R,ie=Bo(o);if(ie||(o[Mo]=ie=new kr(o)),h=ie.add(l,h,m,F,x),h.proxy)return h;if(m=$g(),h.proxy=m,m.src=o,m.listener=h,o.addEventListener)Ht||(R=F),R===void 0&&(R=!1),o.addEventListener(l.toString(),m,R);else if(o.attachEvent)o.attachEvent(Zu(l.toString()),m);else if(o.addListener&&o.removeListener)o.addListener(m);else throw Error("addEventListener and attachEvent are unavailable.");return h}function $g(){function o(h){return l.call(o.src,o.listener,h)}let l=Mg;return o}function Yu(o,l,h,m,R){if(Array.isArray(l)){for(var x=0;x<l.length;x++)Yu(o,l[x],h,m,R);return null}return h=qo(h),o&&o[gs]?o.L(l,h,d(m)?!!m.capture:!!m,R):Ju(o,l,h,!0,m,R)}function Xu(o,l,h,m,R){if(Array.isArray(l))for(var x=0;x<l.length;x++)Xu(o,l[x],h,m,R);else m=d(m)?!!m.capture:!!m,h=qo(h),o&&o[gs]?(o=o.i,l=String(l).toString(),l in o.g&&(x=o.g[l],h=$o(x,h,m,R),-1<h&&(Pr(x[h]),Array.prototype.splice.call(x,h,1),x.length==0&&(delete o.g[l],o.h--)))):o&&(o=Bo(o))&&(l=o.g[l.toString()],o=-1,l&&(o=$o(l,h,m,R)),(h=-1<o?l[o]:null)&&Uo(h))}function Uo(o){if(typeof o!="number"&&o&&!o.da){var l=o.src;if(l&&l[gs])Vo(l.i,o);else{var h=o.type,m=o.proxy;l.removeEventListener?l.removeEventListener(h,m,o.capture):l.detachEvent?l.detachEvent(Zu(h),m):l.addListener&&l.removeListener&&l.removeListener(m),(h=Bo(l))?(Vo(h,o),h.h==0&&(h.src=null,l[Mo]=null)):Pr(o)}}}function Zu(o){return o in Fo?Fo[o]:Fo[o]="on"+o}function Mg(o,l){if(o.da)o=!0;else{l=new Tt(l,this);var h=o.listener,m=o.ha||o.src;o.fa&&Uo(o),o=h.call(m,l)}return o}function Bo(o){return o=o[Mo],o instanceof kr?o:null}var jo="__closure_events_fn_"+(1e9*Math.random()>>>0);function qo(o){return typeof o=="function"?o:(o[jo]||(o[jo]=function(l){return o.handleEvent(l)}),o[jo])}function Se(){H.call(this),this.i=new kr(this),this.M=this,this.F=null}N(Se,H),Se.prototype[gs]=!0,Se.prototype.removeEventListener=function(o,l,h,m){Xu(this,o,l,h,m)};function Ne(o,l){var h,m=o.F;if(m)for(h=[];m;m=m.F)h.push(m);if(o=o.M,m=l.type||l,typeof l=="string")l=new oe(l,o);else if(l instanceof oe)l.target=l.target||o;else{var R=l;l=new oe(m,o),E(l,R)}if(R=!0,h)for(var x=h.length-1;0<=x;x--){var F=l.g=h[x];R=xr(F,m,!0,l)&&R}if(F=l.g=o,R=xr(F,m,!0,l)&&R,R=xr(F,m,!1,l)&&R,h)for(x=0;x<h.length;x++)F=l.g=h[x],R=xr(F,m,!1,l)&&R}Se.prototype.N=function(){if(Se.aa.N.call(this),this.i){var o=this.i,l;for(l in o.g){for(var h=o.g[l],m=0;m<h.length;m++)Pr(h[m]);delete o.g[l],o.h--}}this.F=null},Se.prototype.K=function(o,l,h,m){return this.i.add(String(o),l,!1,h,m)},Se.prototype.L=function(o,l,h,m){return this.i.add(String(o),l,!0,h,m)};function xr(o,l,h,m){if(l=o.i.g[String(l)],!l)return!0;l=l.concat();for(var R=!0,x=0;x<l.length;++x){var F=l[x];if(F&&!F.da&&F.capture==h){var ie=F.listener,Te=F.ha||F.src;F.fa&&Vo(o.i,F),R=ie.call(Te,m)!==!1&&R}}return R&&!m.defaultPrevented}function ed(o,l,h){if(typeof o=="function")h&&(o=_(o,h));else if(o&&typeof o.handleEvent=="function")o=_(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(o,l||0)}function td(o){o.g=ed(()=>{o.g=null,o.i&&(o.i=!1,td(o))},o.l);let l=o.h;o.h=null,o.m.apply(null,l)}class Fg extends H{constructor(l,h){super(),this.m=l,this.l=h,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:td(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ys(o){H.call(this),this.h=o,this.g={}}N(ys,H);var nd=[];function sd(o){j(o.g,function(l,h){this.g.hasOwnProperty(h)&&Uo(l)},o),o.g={}}ys.prototype.N=function(){ys.aa.N.call(this),sd(this)},ys.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var zo=c.JSON.stringify,Ug=c.JSON.parse,Bg=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function Go(){}Go.prototype.h=null;function rd(o){return o.h||(o.h=o.i())}function id(){}var _s={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Ho(){oe.call(this,"d")}N(Ho,oe);function Wo(){oe.call(this,"c")}N(Wo,oe);var Wt={},od=null;function Cr(){return od=od||new Se}Wt.La="serverreachability";function ad(o){oe.call(this,Wt.La,o)}N(ad,oe);function vs(o){let l=Cr();Ne(l,new ad(l))}Wt.STAT_EVENT="statevent";function cd(o,l){oe.call(this,Wt.STAT_EVENT,o),this.stat=l}N(cd,oe);function De(o){let l=Cr();Ne(l,new cd(l,o))}Wt.Ma="timingevent";function ld(o,l){oe.call(this,Wt.Ma,o),this.size=l}N(ld,oe);function bs(o,l){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},l)}function ws(){this.g=!0}ws.prototype.xa=function(){this.g=!1};function jg(o,l,h,m,R,x){o.info(function(){if(o.g)if(x)for(var F="",ie=x.split("&"),Te=0;Te<ie.length;Te++){var te=ie[Te].split("=");if(1<te.length){var Re=te[0];te=te[1];var Pe=Re.split("_");F=2<=Pe.length&&Pe[1]=="type"?F+(Re+"="+te+"&"):F+(Re+"=redacted&")}}else F=null;else F=x;return"XMLHTTP REQ ("+m+") [attempt "+R+"]: "+l+`
`+h+`
`+F})}function qg(o,l,h,m,R,x,F){o.info(function(){return"XMLHTTP RESP ("+m+") [ attempt "+R+"]: "+l+`
`+h+`
`+x+" "+F})}function Tn(o,l,h,m){o.info(function(){return"XMLHTTP TEXT ("+l+"): "+Gg(o,h)+(m?" "+m:"")})}function zg(o,l){o.info(function(){return"TIMEOUT: "+l})}ws.prototype.info=function(){};function Gg(o,l){if(!o.g)return l;if(!l)return null;try{var h=JSON.parse(l);if(h){for(o=0;o<h.length;o++)if(Array.isArray(h[o])){var m=h[o];if(!(2>m.length)){var R=m[1];if(Array.isArray(R)&&!(1>R.length)){var x=R[0];if(x!="noop"&&x!="stop"&&x!="close")for(var F=1;F<R.length;F++)R[F]=""}}}}return zo(h)}catch{return l}}var Nr={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},ud={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Ko;function Dr(){}N(Dr,Go),Dr.prototype.g=function(){return new XMLHttpRequest},Dr.prototype.i=function(){return{}},Ko=new Dr;function At(o,l,h,m){this.j=o,this.i=l,this.l=h,this.R=m||1,this.U=new ys(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new dd}function dd(){this.i=null,this.g="",this.h=!1}var hd={},Qo={};function Jo(o,l,h){o.L=1,o.v=$r(ct(l)),o.m=h,o.P=!0,fd(o,null)}function fd(o,l){o.F=Date.now(),Or(o),o.A=ct(o.v);var h=o.A,m=o.R;Array.isArray(m)||(m=[String(m)]),Rd(h.i,"t",m),o.C=0,h=o.j.J,o.h=new dd,o.g=Gd(o.j,h?l:null,!o.m),0<o.O&&(o.M=new Fg(_(o.Y,o,o.g),o.O)),l=o.U,h=o.g,m=o.ca;var R="readystatechange";Array.isArray(R)||(R&&(nd[0]=R.toString()),R=nd);for(var x=0;x<R.length;x++){var F=Qu(h,R[x],m||l.handleEvent,!1,l.h||l);if(!F)break;l.g[F.key]=F}l=o.H?v(o.H):{},o.m?(o.u||(o.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,l)):(o.u="GET",o.g.ea(o.A,o.u,null,l)),vs(),jg(o.i,o.u,o.A,o.l,o.R,o.m)}At.prototype.ca=function(o){o=o.target;let l=this.M;l&&lt(o)==3?l.j():this.Y(o)},At.prototype.Y=function(o){try{if(o==this.g)e:{let Pe=lt(this.g);var l=this.g.Ba();let Rn=this.g.Z();if(!(3>Pe)&&(Pe!=3||this.g&&(this.h.h||this.g.oa()||Od(this.g)))){this.J||Pe!=4||l==7||(l==8||0>=Rn?vs(3):vs(2)),Yo(this);var h=this.g.Z();this.X=h;t:if(pd(this)){var m=Od(this.g);o="";var R=m.length,x=lt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Kt(this),Is(this);var F="";break t}this.h.i=new c.TextDecoder}for(l=0;l<R;l++)this.h.h=!0,o+=this.h.i.decode(m[l],{stream:!(x&&l==R-1)});m.length=0,this.h.g+=o,this.C=0,F=this.h.g}else F=this.g.oa();if(this.o=h==200,qg(this.i,this.u,this.A,this.l,this.R,Pe,h),this.o){if(this.T&&!this.K){t:{if(this.g){var ie,Te=this.g;if((ie=Te.g?Te.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!k(ie)){var te=ie;break t}}te=null}if(h=te)Tn(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Xo(this,h);else{this.o=!1,this.s=3,De(12),Kt(this),Is(this);break e}}if(this.P){h=!0;let Ge;for(;!this.J&&this.C<F.length;)if(Ge=Hg(this,F),Ge==Qo){Pe==4&&(this.s=4,De(14),h=!1),Tn(this.i,this.l,null,"[Incomplete Response]");break}else if(Ge==hd){this.s=4,De(15),Tn(this.i,this.l,F,"[Invalid Chunk]"),h=!1;break}else Tn(this.i,this.l,Ge,null),Xo(this,Ge);if(pd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Pe!=4||F.length!=0||this.h.h||(this.s=1,De(16),h=!1),this.o=this.o&&h,!h)Tn(this.i,this.l,F,"[Invalid Chunked Response]"),Kt(this),Is(this);else if(0<F.length&&!this.W){this.W=!0;var Re=this.j;Re.g==this&&Re.ba&&!Re.M&&(Re.j.info("Great, no buffering proxy detected. Bytes received: "+F.length),ra(Re),Re.M=!0,De(11))}}else Tn(this.i,this.l,F,null),Xo(this,F);Pe==4&&Kt(this),this.o&&!this.J&&(Pe==4?Bd(this.j,this):(this.o=!1,Or(this)))}else ly(this.g),h==400&&0<F.indexOf("Unknown SID")?(this.s=3,De(12)):(this.s=0,De(13)),Kt(this),Is(this)}}}catch{}finally{}};function pd(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Hg(o,l){var h=o.C,m=l.indexOf(`
`,h);return m==-1?Qo:(h=Number(l.substring(h,m)),isNaN(h)?hd:(m+=1,m+h>l.length?Qo:(l=l.slice(m,m+h),o.C=m+h,l)))}At.prototype.cancel=function(){this.J=!0,Kt(this)};function Or(o){o.S=Date.now()+o.I,md(o,o.I)}function md(o,l){if(o.B!=null)throw Error("WatchDog timer not null");o.B=bs(_(o.ba,o),l)}function Yo(o){o.B&&(c.clearTimeout(o.B),o.B=null)}At.prototype.ba=function(){this.B=null;let o=Date.now();0<=o-this.S?(zg(this.i,this.A),this.L!=2&&(vs(),De(17)),Kt(this),this.s=2,Is(this)):md(this,this.S-o)};function Is(o){o.j.G==0||o.J||Bd(o.j,o)}function Kt(o){Yo(o);var l=o.M;l&&typeof l.ma=="function"&&l.ma(),o.M=null,sd(o.U),o.g&&(l=o.g,o.g=null,l.abort(),l.ma())}function Xo(o,l){try{var h=o.j;if(h.G!=0&&(h.g==o||Zo(h.h,o))){if(!o.K&&Zo(h.h,o)&&h.G==3){try{var m=h.Da.g.parse(l)}catch{m=null}if(Array.isArray(m)&&m.length==3){var R=m;if(R[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<o.F)jr(h),Ur(h);else break e;sa(h),De(18)}}else h.za=R[1],0<h.za-h.T&&37500>R[2]&&h.F&&h.v==0&&!h.C&&(h.C=bs(_(h.Za,h),6e3));if(1>=_d(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else Jt(h,11)}else if((o.K||h.g==o)&&jr(h),!k(l))for(R=h.Da.g.parse(l),l=0;l<R.length;l++){let te=R[l];if(h.T=te[0],te=te[1],h.G==2)if(te[0]=="c"){h.K=te[1],h.ia=te[2];let Re=te[3];Re!=null&&(h.la=Re,h.j.info("VER="+h.la));let Pe=te[4];Pe!=null&&(h.Aa=Pe,h.j.info("SVER="+h.Aa));let Rn=te[5];Rn!=null&&typeof Rn=="number"&&0<Rn&&(m=1.5*Rn,h.L=m,h.j.info("backChannelRequestTimeoutMs_="+m)),m=h;let Ge=o.g;if(Ge){let zr=Ge.g?Ge.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(zr){var x=m.h;x.g||zr.indexOf("spdy")==-1&&zr.indexOf("quic")==-1&&zr.indexOf("h2")==-1||(x.j=x.l,x.g=new Set,x.h&&(ea(x,x.h),x.h=null))}if(m.D){let ia=Ge.g?Ge.g.getResponseHeader("X-HTTP-Session-Id"):null;ia&&(m.ya=ia,ae(m.I,m.D,ia))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-o.F,h.j.info("Handshake RTT: "+h.R+"ms")),m=h;var F=o;if(m.qa=zd(m,m.J?m.ia:null,m.W),F.K){vd(m.h,F);var ie=F,Te=m.L;Te&&(ie.I=Te),ie.B&&(Yo(ie),Or(ie)),m.g=F}else Fd(m);0<h.i.length&&Br(h)}else te[0]!="stop"&&te[0]!="close"||Jt(h,7);else h.G==3&&(te[0]=="stop"||te[0]=="close"?te[0]=="stop"?Jt(h,7):na(h):te[0]!="noop"&&h.l&&h.l.ta(te),h.v=0)}}vs(4)}catch{}}var Wg=class{constructor(o,l){this.g=o,this.map=l}};function gd(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function yd(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function _d(o){return o.h?1:o.g?o.g.size:0}function Zo(o,l){return o.h?o.h==l:o.g?o.g.has(l):!1}function ea(o,l){o.g?o.g.add(l):o.h=l}function vd(o,l){o.h&&o.h==l?o.h=null:o.g&&o.g.has(l)&&o.g.delete(l)}gd.prototype.cancel=function(){if(this.i=bd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function bd(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let l=o.i;for(let h of o.g.values())l=l.concat(h.D);return l}return C(o.i)}function Kg(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(u(o)){for(var l=[],h=o.length,m=0;m<h;m++)l.push(o[m]);return l}l=[],h=0;for(m in o)l[h++]=o[m];return l}function Qg(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(u(o)||typeof o=="string"){var l=[];o=o.length;for(var h=0;h<o;h++)l.push(h);return l}l=[],h=0;for(let m in o)l[h++]=m;return l}}}function wd(o,l){if(o.forEach&&typeof o.forEach=="function")o.forEach(l,void 0);else if(u(o)||typeof o=="string")Array.prototype.forEach.call(o,l,void 0);else for(var h=Qg(o),m=Kg(o),R=m.length,x=0;x<R;x++)l.call(void 0,m[x],h&&h[x],o)}var Id=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Jg(o,l){if(o){o=o.split("&");for(var h=0;h<o.length;h++){var m=o[h].indexOf("="),R=null;if(0<=m){var x=o[h].substring(0,m);R=o[h].substring(m+1)}else x=o[h];l(x,R?decodeURIComponent(R.replace(/\+/g," ")):"")}}}function Qt(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof Qt){this.h=o.h,Lr(this,o.j),this.o=o.o,this.g=o.g,Vr(this,o.s),this.l=o.l;var l=o.i,h=new As;h.i=l.i,l.g&&(h.g=new Map(l.g),h.h=l.h),Ed(this,h),this.m=o.m}else o&&(l=String(o).match(Id))?(this.h=!1,Lr(this,l[1]||"",!0),this.o=Es(l[2]||""),this.g=Es(l[3]||"",!0),Vr(this,l[4]),this.l=Es(l[5]||"",!0),Ed(this,l[6]||"",!0),this.m=Es(l[7]||"")):(this.h=!1,this.i=new As(null,this.h))}Qt.prototype.toString=function(){var o=[],l=this.j;l&&o.push(Ts(l,Td,!0),":");var h=this.g;return(h||l=="file")&&(o.push("//"),(l=this.o)&&o.push(Ts(l,Td,!0),"@"),o.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&o.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&o.push("/"),o.push(Ts(h,h.charAt(0)=="/"?Zg:Xg,!0))),(h=this.i.toString())&&o.push("?",h),(h=this.m)&&o.push("#",Ts(h,ty)),o.join("")};function ct(o){return new Qt(o)}function Lr(o,l,h){o.j=h?Es(l,!0):l,o.j&&(o.j=o.j.replace(/:$/,""))}function Vr(o,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);o.s=l}else o.s=null}function Ed(o,l,h){l instanceof As?(o.i=l,ny(o.i,o.h)):(h||(l=Ts(l,ey)),o.i=new As(l,o.h))}function ae(o,l,h){o.i.set(l,h)}function $r(o){return ae(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Es(o,l){return o?l?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Ts(o,l,h){return typeof o=="string"?(o=encodeURI(o).replace(l,Yg),h&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function Yg(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Td=/[#\/\?@]/g,Xg=/[#\?:]/g,Zg=/[#\?]/g,ey=/[#\?@]/g,ty=/#/g;function As(o,l){this.h=this.g=null,this.i=o||null,this.j=!!l}function St(o){o.g||(o.g=new Map,o.h=0,o.i&&Jg(o.i,function(l,h){o.add(decodeURIComponent(l.replace(/\+/g," ")),h)}))}n=As.prototype,n.add=function(o,l){St(this),this.i=null,o=An(this,o);var h=this.g.get(o);return h||this.g.set(o,h=[]),h.push(l),this.h+=1,this};function Ad(o,l){St(o),l=An(o,l),o.g.has(l)&&(o.i=null,o.h-=o.g.get(l).length,o.g.delete(l))}function Sd(o,l){return St(o),l=An(o,l),o.g.has(l)}n.forEach=function(o,l){St(this),this.g.forEach(function(h,m){h.forEach(function(R){o.call(l,R,m,this)},this)},this)},n.na=function(){St(this);let o=Array.from(this.g.values()),l=Array.from(this.g.keys()),h=[];for(let m=0;m<l.length;m++){let R=o[m];for(let x=0;x<R.length;x++)h.push(l[m])}return h},n.V=function(o){St(this);let l=[];if(typeof o=="string")Sd(this,o)&&(l=l.concat(this.g.get(An(this,o))));else{o=Array.from(this.g.values());for(let h=0;h<o.length;h++)l=l.concat(o[h])}return l},n.set=function(o,l){return St(this),this.i=null,o=An(this,o),Sd(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[l]),this.h+=1,this},n.get=function(o,l){return o?(o=this.V(o),0<o.length?String(o[0]):l):l};function Rd(o,l,h){Ad(o,l),0<h.length&&(o.i=null,o.g.set(An(o,l),C(h)),o.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],l=Array.from(this.g.keys());for(var h=0;h<l.length;h++){var m=l[h];let x=encodeURIComponent(String(m)),F=this.V(m);for(m=0;m<F.length;m++){var R=x;F[m]!==""&&(R+="="+encodeURIComponent(String(F[m]))),o.push(R)}}return this.i=o.join("&")};function An(o,l){return l=String(l),o.j&&(l=l.toLowerCase()),l}function ny(o,l){l&&!o.j&&(St(o),o.i=null,o.g.forEach(function(h,m){var R=m.toLowerCase();m!=R&&(Ad(this,m),Rd(this,R,h))},o)),o.j=l}function sy(o,l){let h=new ws;if(c.Image){let m=new Image;m.onload=I(Rt,h,"TestLoadImage: loaded",!0,l,m),m.onerror=I(Rt,h,"TestLoadImage: error",!1,l,m),m.onabort=I(Rt,h,"TestLoadImage: abort",!1,l,m),m.ontimeout=I(Rt,h,"TestLoadImage: timeout",!1,l,m),c.setTimeout(function(){m.ontimeout&&m.ontimeout()},1e4),m.src=o}else l(!1)}function ry(o,l){let h=new ws,m=new AbortController,R=setTimeout(()=>{m.abort(),Rt(h,"TestPingServer: timeout",!1,l)},1e4);fetch(o,{signal:m.signal}).then(x=>{clearTimeout(R),x.ok?Rt(h,"TestPingServer: ok",!0,l):Rt(h,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(R),Rt(h,"TestPingServer: error",!1,l)})}function Rt(o,l,h,m,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),m(h)}catch{}}function iy(){this.g=new Bg}function oy(o,l,h){let m=h||"";try{wd(o,function(R,x){let F=R;d(R)&&(F=zo(R)),l.push(m+x+"="+encodeURIComponent(F))})}catch(R){throw l.push(m+"type="+encodeURIComponent("_badmap")),R}}function Ss(o){this.l=o.Ub||null,this.j=o.eb||!1}N(Ss,Go),Ss.prototype.g=function(){return new Mr(this.l,this.j)},Ss.prototype.i=(function(o){return function(){return o}})({});function Mr(o,l){Se.call(this),this.D=o,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}N(Mr,Se),n=Mr.prototype,n.open=function(o,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=l,this.readyState=1,Ps(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(l.body=o),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Rs(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Ps(this)),this.g&&(this.readyState=3,Ps(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Pd(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Pd(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var l=o.value?o.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!o.done}))&&(this.response=this.responseText+=l)}o.done?Rs(this):Ps(this),this.readyState==3&&Pd(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Rs(this))},n.Qa=function(o){this.g&&(this.response=o,Rs(this))},n.ga=function(){this.g&&Rs(this)};function Rs(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Ps(o)}n.setRequestHeader=function(o,l){this.u.append(o,l)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],l=this.h.entries();for(var h=l.next();!h.done;)h=h.value,o.push(h[0]+": "+h[1]),h=l.next();return o.join(`\r
`)};function Ps(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Mr.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function kd(o){let l="";return j(o,function(h,m){l+=m,l+=":",l+=h,l+=`\r
`}),l}function ta(o,l,h){e:{for(m in h){var m=!1;break e}m=!0}m||(h=kd(h),typeof o=="string"?h!=null&&encodeURIComponent(String(h)):ae(o,l,h))}function ue(o){Se.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}N(ue,Se);var ay=/^https?$/i,cy=["POST","PUT"];n=ue.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,l,h,m){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);l=l?l.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Ko.g(),this.v=this.o?rd(this.o):rd(Ko),this.g.onreadystatechange=_(this.Ea,this);try{this.B=!0,this.g.open(l,String(o),!0),this.B=!1}catch(x){xd(this,x);return}if(o=h||"",h=new Map(this.headers),m)if(Object.getPrototypeOf(m)===Object.prototype)for(var R in m)h.set(R,m[R]);else if(typeof m.keys=="function"&&typeof m.get=="function")for(let x of m.keys())h.set(x,m.get(x));else throw Error("Unknown input type for opt_headers: "+String(m));m=Array.from(h.keys()).find(x=>x.toLowerCase()=="content-type"),R=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(cy,l,void 0))||m||R||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[x,F]of h)this.g.setRequestHeader(x,F);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Dd(this),this.u=!0,this.g.send(o),this.u=!1}catch(x){xd(this,x)}};function xd(o,l){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=l,o.m=5,Cd(o),Fr(o)}function Cd(o){o.A||(o.A=!0,Ne(o,"complete"),Ne(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Ne(this,"complete"),Ne(this,"abort"),Fr(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Fr(this,!0)),ue.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Nd(this):this.bb())},n.bb=function(){Nd(this)};function Nd(o){if(o.h&&typeof a<"u"&&(!o.v[1]||lt(o)!=4||o.Z()!=2)){if(o.u&&lt(o)==4)ed(o.Ea,0,o);else if(Ne(o,"readystatechange"),lt(o)==4){o.h=!1;try{let F=o.Z();e:switch(F){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var h;if(!(h=l)){var m;if(m=F===0){var R=String(o.D).match(Id)[1]||null;!R&&c.self&&c.self.location&&(R=c.self.location.protocol.slice(0,-1)),m=!ay.test(R?R.toLowerCase():"")}h=m}if(h)Ne(o,"complete"),Ne(o,"success");else{o.m=6;try{var x=2<lt(o)?o.g.statusText:""}catch{x=""}o.l=x+" ["+o.Z()+"]",Cd(o)}}finally{Fr(o)}}}}function Fr(o,l){if(o.g){Dd(o);let h=o.g,m=o.v[0]?()=>{}:null;o.g=null,o.v=null,l||Ne(o,"ready");try{h.onreadystatechange=m}catch{}}}function Dd(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function lt(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<lt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var l=this.g.responseText;return o&&l.indexOf(o)==0&&(l=l.substring(o.length)),Ug(l)}};function Od(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function ly(o){let l={};o=(o.g&&2<=lt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let m=0;m<o.length;m++){if(k(o[m]))continue;var h=A(o[m]);let R=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();let x=l[R]||[];l[R]=x,x.push(h)}T(l,function(m){return m.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function ks(o,l,h){return h&&h.internalChannelParams&&h.internalChannelParams[o]||l}function Ld(o){this.Aa=0,this.i=[],this.j=new ws,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=ks("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=ks("baseRetryDelayMs",5e3,o),this.cb=ks("retryDelaySeedMs",1e4,o),this.Wa=ks("forwardChannelMaxRetries",2,o),this.wa=ks("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new gd(o&&o.concurrentRequestLimit),this.Da=new iy,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Ld.prototype,n.la=8,n.G=1,n.connect=function(o,l,h,m){De(0),this.W=o,this.H=l||{},h&&m!==void 0&&(this.H.OSID=h,this.H.OAID=m),this.F=this.X,this.I=zd(this,null,this.W),Br(this)};function na(o){if(Vd(o),o.G==3){var l=o.U++,h=ct(o.I);if(ae(h,"SID",o.K),ae(h,"RID",l),ae(h,"TYPE","terminate"),xs(o,h),l=new At(o,o.j,l),l.L=2,l.v=$r(ct(h)),h=!1,c.navigator&&c.navigator.sendBeacon)try{h=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!h&&c.Image&&(new Image().src=l.v,h=!0),h||(l.g=Gd(l.j,null),l.g.ea(l.v)),l.F=Date.now(),Or(l)}qd(o)}function Ur(o){o.g&&(ra(o),o.g.cancel(),o.g=null)}function Vd(o){Ur(o),o.u&&(c.clearTimeout(o.u),o.u=null),jr(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function Br(o){if(!yd(o.h)&&!o.s){o.s=!0;var l=o.Ga;Fe||M(),Ue||(Fe(),Ue=!0),Ye.add(l,o),o.B=0}}function uy(o,l){return _d(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=l.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=bs(_(o.Ga,o,l),jd(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;let R=new At(this,this.j,o),x=this.o;if(this.S&&(x?(x=v(x),E(x,this.S)):x=this.S),this.m!==null||this.O||(R.H=x,x=null),this.P)e:{for(var l=0,h=0;h<this.i.length;h++){t:{var m=this.i[h];if("__data__"in m.map&&(m=m.map.__data__,typeof m=="string")){m=m.length;break t}m=void 0}if(m===void 0)break;if(l+=m,4096<l){l=h;break e}if(l===4096||h===this.i.length-1){l=h+1;break e}}l=1e3}else l=1e3;l=Md(this,R,l),h=ct(this.I),ae(h,"RID",o),ae(h,"CVER",22),this.D&&ae(h,"X-HTTP-Session-Id",this.D),xs(this,h),x&&(this.O?l="headers="+encodeURIComponent(String(kd(x)))+"&"+l:this.m&&ta(h,this.m,x)),ea(this.h,R),this.Ua&&ae(h,"TYPE","init"),this.P?(ae(h,"$req",l),ae(h,"SID","null"),R.T=!0,Jo(R,h,null)):Jo(R,h,l),this.G=2}}else this.G==3&&(o?$d(this,o):this.i.length==0||yd(this.h)||$d(this))};function $d(o,l){var h;l?h=l.l:h=o.U++;let m=ct(o.I);ae(m,"SID",o.K),ae(m,"RID",h),ae(m,"AID",o.T),xs(o,m),o.m&&o.o&&ta(m,o.m,o.o),h=new At(o,o.j,h,o.B+1),o.m===null&&(h.H=o.o),l&&(o.i=l.D.concat(o.i)),l=Md(o,h,1e3),h.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),ea(o.h,h),Jo(h,m,l)}function xs(o,l){o.H&&j(o.H,function(h,m){ae(l,m,h)}),o.l&&wd({},function(h,m){ae(l,m,h)})}function Md(o,l,h){h=Math.min(o.i.length,h);var m=o.l?_(o.l.Na,o.l,o):null;e:{var R=o.i;let x=-1;for(;;){let F=["count="+h];x==-1?0<h?(x=R[0].g,F.push("ofs="+x)):x=0:F.push("ofs="+x);let ie=!0;for(let Te=0;Te<h;Te++){let te=R[Te].g,Re=R[Te].map;if(te-=x,0>te)x=Math.max(0,R[Te].g-100),ie=!1;else try{oy(Re,F,"req"+te+"_")}catch{m&&m(Re)}}if(ie){m=F.join("&");break e}}}return o=o.i.splice(0,h),l.D=o,m}function Fd(o){if(!o.g&&!o.u){o.Y=1;var l=o.Fa;Fe||M(),Ue||(Fe(),Ue=!0),Ye.add(l,o),o.v=0}}function sa(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=bs(_(o.Fa,o),jd(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,Ud(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=bs(_(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,De(10),Ur(this),Ud(this))};function ra(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function Ud(o){o.g=new At(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var l=ct(o.qa);ae(l,"RID","rpc"),ae(l,"SID",o.K),ae(l,"AID",o.T),ae(l,"CI",o.F?"0":"1"),!o.F&&o.ja&&ae(l,"TO",o.ja),ae(l,"TYPE","xmlhttp"),xs(o,l),o.m&&o.o&&ta(l,o.m,o.o),o.L&&(o.g.I=o.L);var h=o.g;o=o.ia,h.L=1,h.v=$r(ct(l)),h.m=null,h.P=!0,fd(h,o)}n.Za=function(){this.C!=null&&(this.C=null,Ur(this),sa(this),De(19))};function jr(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function Bd(o,l){var h=null;if(o.g==l){jr(o),ra(o),o.g=null;var m=2}else if(Zo(o.h,l))h=l.D,vd(o.h,l),m=1;else return;if(o.G!=0){if(l.o)if(m==1){h=l.m?l.m.length:0,l=Date.now()-l.F;var R=o.B;m=Cr(),Ne(m,new ld(m,h)),Br(o)}else Fd(o);else if(R=l.s,R==3||R==0&&0<l.X||!(m==1&&uy(o,l)||m==2&&sa(o)))switch(h&&0<h.length&&(l=o.h,l.i=l.i.concat(h)),R){case 1:Jt(o,5);break;case 4:Jt(o,10);break;case 3:Jt(o,6);break;default:Jt(o,2)}}}function jd(o,l){let h=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(h*=2),h*l}function Jt(o,l){if(o.j.info("Error code "+l),l==2){var h=_(o.fb,o),m=o.Xa;let R=!m;m=new Qt(m||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Lr(m,"https"),$r(m),R?sy(m.toString(),h):ry(m.toString(),h)}else De(2);o.G=0,o.l&&o.l.sa(l),qd(o),Vd(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),De(2)):(this.j.info("Failed to ping google.com"),De(1))};function qd(o){if(o.G=0,o.ka=[],o.l){let l=bd(o.h);(l.length!=0||o.i.length!=0)&&(S(o.ka,l),S(o.ka,o.i),o.h.i.length=0,C(o.i),o.i.length=0),o.l.ra()}}function zd(o,l,h){var m=h instanceof Qt?ct(h):new Qt(h);if(m.g!="")l&&(m.g=l+"."+m.g),Vr(m,m.s);else{var R=c.location;m=R.protocol,l=l?l+"."+R.hostname:R.hostname,R=+R.port;var x=new Qt(null);m&&Lr(x,m),l&&(x.g=l),R&&Vr(x,R),h&&(x.l=h),m=x}return h=o.D,l=o.ya,h&&l&&ae(m,h,l),ae(m,"VER",o.la),xs(o,m),m}function Gd(o,l,h){if(l&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=o.Ca&&!o.pa?new ue(new Ss({eb:h})):new ue(o.pa),l.Ha(o.J),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Hd(){}n=Hd.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function qr(){}qr.prototype.g=function(o,l){return new Oe(o,l)};function Oe(o,l){Se.call(this),this.g=new Ld(l),this.l=o,this.h=l&&l.messageUrlParams||null,o=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(o?o["X-WebChannel-Content-Type"]=l.messageContentType:o={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(o?o["X-WebChannel-Client-Profile"]=l.va:o={"X-WebChannel-Client-Profile":l.va}),this.g.S=o,(o=l&&l.Sb)&&!k(o)&&(this.g.m=o),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!k(l)&&(this.g.D=l,o=this.h,o!==null&&l in o&&(o=this.h,l in o&&delete o[l])),this.j=new Sn(this)}N(Oe,Se),Oe.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Oe.prototype.close=function(){na(this.g)},Oe.prototype.o=function(o){var l=this.g;if(typeof o=="string"){var h={};h.__data__=o,o=h}else this.u&&(h={},h.__data__=zo(o),o=h);l.i.push(new Wg(l.Ya++,o)),l.G==3&&Br(l)},Oe.prototype.N=function(){this.g.l=null,delete this.j,na(this.g),delete this.g,Oe.aa.N.call(this)};function Wd(o){Ho.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var l=o.__sm__;if(l){e:{for(let h in l){o=h;break e}o=void 0}(this.i=o)&&(o=this.i,l=l!==null&&o in l?l[o]:void 0),this.data=l}else this.data=o}N(Wd,Ho);function Kd(){Wo.call(this),this.status=1}N(Kd,Wo);function Sn(o){this.g=o}N(Sn,Hd),Sn.prototype.ua=function(){Ne(this.g,"a")},Sn.prototype.ta=function(o){Ne(this.g,new Wd(o))},Sn.prototype.sa=function(o){Ne(this.g,new Kd)},Sn.prototype.ra=function(){Ne(this.g,"b")},qr.prototype.createWebChannel=qr.prototype.g,Oe.prototype.send=Oe.prototype.o,Oe.prototype.open=Oe.prototype.m,Oe.prototype.close=Oe.prototype.close,fc=mt.createWebChannelTransport=function(){return new qr},hc=mt.getStatEventTarget=function(){return Cr()},dc=mt.Event=Wt,Li=mt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Nr.NO_ERROR=0,Nr.TIMEOUT=8,Nr.HTTP_ERROR=6,Xs=mt.ErrorCode=Nr,ud.COMPLETE="complete",uc=mt.EventType=ud,id.EventType=_s,_s.OPEN="a",_s.CLOSE="b",_s.ERROR="c",_s.MESSAGE="d",Se.prototype.listen=Se.prototype.K,Dn=mt.WebChannel=id,wb=mt.FetchXmlHttpFactory=Ss,ue.prototype.listenOnce=ue.prototype.L,ue.prototype.getLastError=ue.prototype.Ka,ue.prototype.getLastErrorCode=ue.prototype.Ba,ue.prototype.getStatus=ue.prototype.Z,ue.prototype.getResponseJson=ue.prototype.Oa,ue.prototype.getResponseText=ue.prototype.oa,ue.prototype.send=ue.prototype.ea,ue.prototype.setWithCredentials=ue.prototype.Ha,lc=mt.XhrIo=ue}).apply(typeof Oi<"u"?Oi:typeof self<"u"?self:typeof window<"u"?window:{});var Rf="@firebase/firestore",Pf="4.8.0";var Ie=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Ie.UNAUTHENTICATED=new Ie(null),Ie.GOOGLE_CREDENTIALS=new Ie("google-credentials-uid"),Ie.FIRST_PARTY=new Ie("first-party-uid"),Ie.MOCK_USER=new Ie("mock-user");var rs="11.10.0";var hn=new kt("@firebase/firestore");function On(){return hn.logLevel}function B(n,...e){if(hn.logLevel<=X.DEBUG){let t=e.map(su);hn.debug(`Firestore (${rs}): ${n}`,...t)}}function _t(n,...e){if(hn.logLevel<=X.ERROR){let t=e.map(su);hn.error(`Firestore (${rs}): ${n}`,...t)}}function Ut(n,...e){if(hn.logLevel<=X.WARN){let t=e.map(su);hn.warn(`Firestore (${rs}): ${n}`,...t)}}function su(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function W(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,wp(n,s,t)}function wp(n,e,t){let s=`FIRESTORE (${rs}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw _t(s),new Error(s)}function re(n,e,t,s){let r="Unexpected state";typeof t=="string"?r=t:s=t,n||wp(e,r,s)}function K(n,e){return n}var D={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},U=class extends Le{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var gt=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};var ji=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},_c=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ie.UNAUTHENTICATED)))}shutdown(){}},vc=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},bc=class{constructor(e){this.t=e,this.currentUser=Ie.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){re(this.o===void 0,42304);let s=this.i,r=u=>this.i!==s?(s=this.i,t(u)):Promise.resolve(),i=new gt;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new gt,e.enqueueRetryable((()=>r(this.currentUser)))};let a=()=>{let u=i;e.enqueueRetryable((async()=>{await u.promise,await r(this.currentUser)}))},c=u=>{B("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((u=>c(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(B("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new gt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?(B("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(re(typeof s.accessToken=="string",31837,{l:s}),new ji(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return re(e===null||typeof e=="string",2055,{h:e}),new Ie(e)}},wc=class{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=Ie.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Ic=class{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new wc(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ie.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},qi=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Ec=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ve(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){re(this.o===void 0,3512);let s=i=>{i.error!=null&&B("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);let a=i.token!==this.m;return this.m=i.token,B("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>s(i)))};let r=i=>{B("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){let i=this.V.getImmediate({optional:!0});i?r(i):B("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new qi(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(re(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new qi(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function Ib(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}function Ip(){return new TextEncoder}var rr=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),s="";for(;s.length<20;){let r=Ib(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<t&&(s+=e.charAt(r[i]%62))}return s}};function Y(n,e){return n<e?-1:n>e?1:0}function Tc(n,e){let t=0;for(;t<n.length&&t<e.length;){let s=n.codePointAt(t),r=e.codePointAt(t);if(s!==r){if(s<128&&r<128)return Y(s,r);{let i=Ip(),a=Eb(i.encode(kf(n,t)),i.encode(kf(e,t)));return a!==0?a:Y(s,r)}}t+=s>65535?2:1}return Y(n.length,e.length)}function kf(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function Eb(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return Y(n[t],e[t]);return Y(n.length,e.length)}function jn(n,e,t){return n.length===e.length&&n.every(((s,r)=>t(s,e[r])))}var xf="__name__",zi=class n{constructor(e,t,s){t===void 0?t=0:t>e.length&&W(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&W(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let s=Math.min(e.length,t.length);for(let r=0;r<s;r++){let i=n.compareSegments(e.get(r),t.get(r));if(i!==0)return i}return Y(e.length,t.length)}static compareSegments(e,t){let s=n.isNumericId(e),r=n.isNumericId(t);return s&&!r?-1:!s&&r?1:s&&r?n.extractNumericId(e).compare(n.extractNumericId(t)):Tc(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return pt.fromString(e.substring(4,e.length-2))}},le=class n extends zi{construct(e,t,s){return new n(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let s of e){if(s.indexOf("//")>=0)throw new U(D.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((r=>r.length>0)))}return new n(t)}static emptyPath(){return new n([])}},Tb=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Me=class n extends zi{construct(e,t,s){return new n(e,t,s)}static isValidIdentifier(e){return Tb.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===xf}static keyField(){return new n([xf])}static fromServerFormat(e){let t=[],s="",r=0,i=()=>{if(s.length===0)throw new U(D.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""},a=!1;for(;r<e.length;){let c=e[r];if(c==="\\"){if(r+1===e.length)throw new U(D.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new U(D.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=u,r+=2}else c==="`"?(a=!a,r++):c!=="."||a?(s+=c,r++):(i(),r++)}if(i(),a)throw new U(D.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var G=class n{constructor(e){this.path=e}static fromPath(e){return new n(le.fromString(e))}static fromName(e){return new n(le.fromString(e).popFirst(5))}static empty(){return new n(le.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&le.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return le.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new le(e.slice()))}};function Ep(n,e,t){if(!t)throw new U(D.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Ab(n,e,t,s){if(e===!0&&s===!0)throw new U(D.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Cf(n){if(!G.isDocumentKey(n))throw new U(D.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Nf(n){if(G.isDocumentKey(n))throw new U(D.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Tp(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Io(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":W(12329,{type:typeof n})}function Lt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new U(D.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Io(n);throw new U(D.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function ye(n,e){let t={typeString:n};return e&&(t.value=e),t}function yr(n,e){if(!Tp(n))throw new U(D.INVALID_ARGUMENT,"JSON must be an object");let t;for(let s in e)if(e[s]){let r=e[s].typeString,i="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}let a=n[s];if(r&&typeof a!==r){t=`JSON field '${s}' must be a ${r}.`;break}if(i!==void 0&&a!==i.value){t=`Expected '${s}' field to equal '${i.value}'`;break}}if(t)throw new U(D.INVALID_ARGUMENT,t);return!0}var Df=-62135596800,Of=1e6,_e=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*Of);return new n(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new U(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new U(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Df)throw new U(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new U(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Of}_compareTo(e){return this.seconds===e.seconds?Y(this.nanoseconds,e.nanoseconds):Y(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(yr(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Df;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};_e._jsonSchemaVersion="firestore/timestamp/1.0",_e._jsonSchema={type:ye("string",_e._jsonSchemaVersion),seconds:ye("number"),nanoseconds:ye("number")};var Q=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new _e(0,0))}static max(){return new n(new _e(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var ir=-1,Ac=class{constructor(e,t,s,r){this.indexId=e,this.collectionGroup=t,this.fields=s,this.indexState=r}};Ac.UNKNOWN_ID=-1;function Sb(n,e){let t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,r=Q.fromTimestamp(s===1e9?new _e(t+1,0):new _e(t,s));return new fn(r,G.empty(),e)}function Rb(n){return new fn(n.readTime,n.key,ir)}var fn=class n{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new n(Q.min(),G.empty(),ir)}static max(){return new n(Q.max(),G.empty(),ir)}};function Pb(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=G.comparator(n.documentKey,e.documentKey),t!==0?t:Y(n.largestBatchId,e.largestBatchId))}var kb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Sc=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};async function is(n){if(n.code!==D.FAILED_PRECONDITION||n.message!==kb)throw n;B("LocalStore","Unexpectedly lost primary lease")}var V=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&W(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(t,i).next(s,r)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,s)=>{t(e)}))}static reject(e){return new n(((t,s)=>{s(e)}))}static waitFor(e){return new n(((t,s)=>{let r=0,i=0,a=!1;e.forEach((c=>{++r,c.next((()=>{++i,a&&i===r&&t()}),(u=>s(u)))})),a=!0,i===r&&t()}))}static or(e){let t=n.resolve(!1);for(let s of e)t=t.next((r=>r?n.resolve(r):s()));return t}static forEach(e,t){let s=[];return e.forEach(((r,i)=>{s.push(t.call(this,r,i))})),this.waitFor(s)}static mapArray(e,t){return new n(((s,r)=>{let i=e.length,a=new Array(i),c=0;for(let u=0;u<i;u++){let d=u;t(e[d]).next((f=>{a[d]=f,++c,c===i&&s(a)}),(f=>r(f)))}}))}static doWhile(e,t){return new n(((s,r)=>{let i=()=>{e()===!0?t().next((()=>{i()}),r):s()};i()}))}};function xb(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function os(n){return n.name==="IndexedDbTransactionError"}var qn=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};qn.ue=-1;var ru=-1;function Eo(n){return n==null}function or(n){return n===0&&1/n==-1/0}function Cb(n){return typeof n=="number"&&Number.isInteger(n)&&!or(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var Ap="";function Nb(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Lf(e)),e=Db(n.get(t),e);return Lf(e)}function Db(n,e){let t=e,s=n.length;for(let r=0;r<s;r++){let i=n.charAt(r);switch(i){case"\0":t+="";break;case Ap:t+="";break;default:t+=i}}return t}function Lf(n){return n+Ap+""}var Ob="remoteDocuments",Sp="owner";var Rp="mutationQueues";var Pp="mutations";var kp="documentMutations",Lb="remoteDocumentsV14";var xp="remoteDocumentGlobal";var Cp="targets";var Np="targetDocuments";var Dp="targetGlobal",Op="collectionParents";var Lp="clientMetadata";var Vp="bundles";var $p="namedQueries";var Vb="indexConfiguration";var $b="indexState";var Mb="indexEntries";var Mp="documentOverlays";var Fb="globals";var Ub=[Rp,Pp,kp,Ob,Cp,Sp,Dp,Np,Lp,xp,Op,Vp,$p],QT=[...Ub,Mp],Bb=[Rp,Pp,kp,Lb,Cp,Sp,Dp,Np,Lp,xp,Op,Vp,$p,Mp],jb=Bb,qb=[...jb,Vb,$b,Mb];var JT=[...qb,Fb];function Vf(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Gt(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Fp(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var de=class n{constructor(e,t){this.comparator=e,this.root=t||nt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,nt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,nt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){let r=this.comparator(e,s.key);if(r===0)return t+s.left.size;r<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){let e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Mn(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Mn(this.root,e,this.comparator,!1)}getReverseIterator(){return new Mn(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Mn(this.root,e,this.comparator,!0)}},Mn=class{constructor(e,t,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?s(e.key,t):1,t&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},nt=class n{constructor(e,t,s,r,i){this.key=e,this.value=t,this.color=s??n.RED,this.left=r??n.EMPTY,this.right=i??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,r,i){return new n(e??this.key,t??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let r=this,i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,s),null):i===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return n.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw W(43730,{key:this.key,value:this.value});if(this.right.isRed())throw W(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw W(27949);return e+(this.isRed()?0:1)}};nt.EMPTY=null,nt.RED=!0,nt.BLACK=!1;nt.EMPTY=new class{constructor(){this.size=0}get key(){throw W(57766)}get value(){throw W(16141)}get color(){throw W(16727)}get left(){throw W(29726)}get right(){throw W(36894)}copy(e,t,s,r,i){return this}insert(e,t,s){return new nt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var Ee=class n{constructor(e){this.comparator=e,this.data=new de(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){let s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){let r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Gi(this.data.getIterator())}getIteratorFrom(e){return new Gi(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){let r=t.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},Gi=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var ze=class n{constructor(e){this.fields=e,e.sort(Me.comparator)}static empty(){return new n([])}unionWith(e){let t=new Ee(Me.comparator);for(let s of this.fields)t=t.add(s);for(let s of e)t=t.add(s);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return jn(this.fields,e.fields,((t,s)=>t.isEqual(s)))}};var Hi=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Ce=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Hi("Invalid base64 string: "+i):i}})(e);return new n(t)}static fromUint8Array(e){let t=(function(r){let i="";for(let a=0;a<r.length;++a)i+=String.fromCharCode(r[a]);return i})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let s=new Uint8Array(t.length);for(let r=0;r<t.length;r++)s[r]=t.charCodeAt(r);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Y(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ce.EMPTY_BYTE_STRING=new Ce("");var zb=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function vt(n){if(re(!!n,39018),typeof n=="string"){let e=0,t=zb.exec(n);if(re(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}let s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:ce(n.seconds),nanos:ce(n.nanos)}}function ce(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function bt(n){return typeof n=="string"?Ce.fromBase64String(n):Ce.fromUint8Array(n)}var Up="server_timestamp",Bp="__type__",jp="__previous_value__",qp="__local_write_time__";function iu(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Bp])===null||t===void 0?void 0:t.stringValue)===Up}function To(n){let e=n.mapValue.fields[jp];return iu(e)?To(e):e}function ar(n){let e=vt(n.mapValue.fields[qp].timestampValue);return new _e(e.seconds,e.nanos)}var Rc=class{constructor(e,t,s,r,i,a,c,u,d,f){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=f}},Wi="(default)",Ki=class n{constructor(e,t){this.projectId=e,this.database=t||Wi}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Wi}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var ou="__type__",zp="__max__",Vi={mapValue:{fields:{__type__:{stringValue:zp}}}},au="__vector__",zn="value";function Bt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?iu(n)?4:Hp(n)?9007199254740991:Gp(n)?10:11:W(28295,{value:n})}function it(n,e){if(n===e)return!0;let t=Bt(n);if(t!==Bt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return ar(n).isEqual(ar(e));case 3:return(function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;let a=vt(r.timestampValue),c=vt(i.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(r,i){return bt(r.bytesValue).isEqual(bt(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(r,i){return ce(r.geoPointValue.latitude)===ce(i.geoPointValue.latitude)&&ce(r.geoPointValue.longitude)===ce(i.geoPointValue.longitude)})(n,e);case 2:return(function(r,i){if("integerValue"in r&&"integerValue"in i)return ce(r.integerValue)===ce(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){let a=ce(r.doubleValue),c=ce(i.doubleValue);return a===c?or(a)===or(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return jn(n.arrayValue.values||[],e.arrayValue.values||[],it);case 10:case 11:return(function(r,i){let a=r.mapValue.fields||{},c=i.mapValue.fields||{};if(Vf(a)!==Vf(c))return!1;for(let u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!it(a[u],c[u])))return!1;return!0})(n,e);default:return W(52216,{left:n})}}function cr(n,e){return(n.values||[]).find((t=>it(t,e)))!==void 0}function Gn(n,e){if(n===e)return 0;let t=Bt(n),s=Bt(e);if(t!==s)return Y(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return Y(n.booleanValue,e.booleanValue);case 2:return(function(i,a){let c=ce(i.integerValue||i.doubleValue),u=ce(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1})(n,e);case 3:return $f(n.timestampValue,e.timestampValue);case 4:return $f(ar(n),ar(e));case 5:return Tc(n.stringValue,e.stringValue);case 6:return(function(i,a){let c=bt(i),u=bt(a);return c.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(i,a){let c=i.split("/"),u=a.split("/");for(let d=0;d<c.length&&d<u.length;d++){let f=Y(c[d],u[d]);if(f!==0)return f}return Y(c.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,a){let c=Y(ce(i.latitude),ce(a.latitude));return c!==0?c:Y(ce(i.longitude),ce(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Mf(n.arrayValue,e.arrayValue);case 10:return(function(i,a){var c,u,d,f;let g=i.fields||{},_=a.fields||{},I=(c=g[zn])===null||c===void 0?void 0:c.arrayValue,N=(u=_[zn])===null||u===void 0?void 0:u.arrayValue,C=Y(((d=I?.values)===null||d===void 0?void 0:d.length)||0,((f=N?.values)===null||f===void 0?void 0:f.length)||0);return C!==0?C:Mf(I,N)})(n.mapValue,e.mapValue);case 11:return(function(i,a){if(i===Vi.mapValue&&a===Vi.mapValue)return 0;if(i===Vi.mapValue)return 1;if(a===Vi.mapValue)return-1;let c=i.fields||{},u=Object.keys(c),d=a.fields||{},f=Object.keys(d);u.sort(),f.sort();for(let g=0;g<u.length&&g<f.length;++g){let _=Tc(u[g],f[g]);if(_!==0)return _;let I=Gn(c[u[g]],d[f[g]]);if(I!==0)return I}return Y(u.length,f.length)})(n.mapValue,e.mapValue);default:throw W(23264,{le:t})}}function $f(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Y(n,e);let t=vt(n),s=vt(e),r=Y(t.seconds,s.seconds);return r!==0?r:Y(t.nanos,s.nanos)}function Mf(n,e){let t=n.values||[],s=e.values||[];for(let r=0;r<t.length&&r<s.length;++r){let i=Gn(t[r],s[r]);if(i)return i}return Y(t.length,s.length)}function Hn(n){return Pc(n)}function Pc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let s=vt(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return bt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return G.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",r=!0;for(let i of t.values||[])r?r=!1:s+=",",s+=Pc(i);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){let s=Object.keys(t.fields||{}).sort(),r="{",i=!0;for(let a of s)i?i=!1:r+=",",r+=`${a}:${Pc(t.fields[a])}`;return r+"}"})(n.mapValue):W(61005,{value:n})}function Fi(n){switch(Bt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=To(n);return e?16+Fi(e):16;case 5:return 2*n.stringValue.length;case 6:return bt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((r,i)=>r+Fi(i)),0)})(n.arrayValue);case 10:case 11:return(function(s){let r=0;return Gt(s.fields,((i,a)=>{r+=i.length+Fi(a)})),r})(n.mapValue);default:throw W(13486,{value:n})}}function Ff(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function kc(n){return!!n&&"integerValue"in n}function cu(n){return!!n&&"arrayValue"in n}function Uf(n){return!!n&&"nullValue"in n}function Bf(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Ui(n){return!!n&&"mapValue"in n}function Gp(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[ou])===null||t===void 0?void 0:t.stringValue)===au}function er(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return Gt(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=er(s))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=er(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Hp(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===zp}var XT={mapValue:{fields:{[ou]:{stringValue:au},[zn]:{arrayValue:{}}}}};var $e=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!Ui(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=er(t)}setAll(e){let t=Me.emptyPath(),s={},r=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,s,r),s={},r=[],t=c.popLast()}a?s[c.lastSegment()]=er(a):r.push(c.lastSegment())}));let i=this.getFieldsMap(t);this.applyChanges(i,s,r)}delete(e){let t=this.field(e.popLast());Ui(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return it(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=t.mapValue.fields[e.get(s)];Ui(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,s){Gt(t,((r,i)=>e[r]=i));for(let r of s)delete e[r]}clone(){return new n(er(this.value))}};function Wp(n){let e=[];return Gt(n.fields,((t,s)=>{let r=new Me([t]);if(Ui(s)){let i=Wp(s.mapValue).fields;if(i.length===0)e.push(r);else for(let a of i)e.push(r.child(a))}else e.push(r)})),new ze(e)}var Ke=class n{constructor(e,t,s,r,i,a,c){this.key=e,this.documentType=t,this.version=s,this.readTime=r,this.createTime=i,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,Q.min(),Q.min(),Q.min(),$e.empty(),0)}static newFoundDocument(e,t,s,r){return new n(e,1,t,Q.min(),s,r,0)}static newNoDocument(e,t){return new n(e,2,t,Q.min(),Q.min(),$e.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,Q.min(),Q.min(),$e.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(Q.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=$e.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=$e.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Q.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Wn=class{constructor(e,t){this.position=e,this.inclusive=t}};function jf(n,e,t){let s=0;for(let r=0;r<n.position.length;r++){let i=e[r],a=n.position[r];if(i.field.isKeyField()?s=G.comparator(G.fromName(a.referenceValue),t.key):s=Gn(a,t.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function qf(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!it(n.position[t],e.position[t]))return!1;return!0}var Kn=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function Gb(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var Qi=class{},ge=class n extends Qi{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new Cc(e,t,s):t==="array-contains"?new Oc(e,s):t==="in"?new Lc(e,s):t==="not-in"?new Vc(e,s):t==="array-contains-any"?new $c(e,s):new n(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new Nc(e,s):new Dc(e,s)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Gn(t,this.value)):t!==null&&Bt(this.value)===Bt(t)&&this.matchesComparison(Gn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return W(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Qe=class n extends Qi{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return Kp(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function Kp(n){return n.op==="and"}function Qp(n){return Hb(n)&&Kp(n)}function Hb(n){for(let e of n.filters)if(e instanceof Qe)return!1;return!0}function xc(n){if(n instanceof ge)return n.field.canonicalString()+n.op.toString()+Hn(n.value);if(Qp(n))return n.filters.map((e=>xc(e))).join(",");{let e=n.filters.map((t=>xc(t))).join(",");return`${n.op}(${e})`}}function Jp(n,e){return n instanceof ge?(function(s,r){return r instanceof ge&&s.op===r.op&&s.field.isEqual(r.field)&&it(s.value,r.value)})(n,e):n instanceof Qe?(function(s,r){return r instanceof Qe&&s.op===r.op&&s.filters.length===r.filters.length?s.filters.reduce(((i,a,c)=>i&&Jp(a,r.filters[c])),!0):!1})(n,e):void W(19439)}function Yp(n){return n instanceof ge?(function(t){return`${t.field.canonicalString()} ${t.op} ${Hn(t.value)}`})(n):n instanceof Qe?(function(t){return t.op.toString()+" {"+t.getFilters().map(Yp).join(" ,")+"}"})(n):"Filter"}var Cc=class extends ge{constructor(e,t,s){super(e,t,s),this.key=G.fromName(s.referenceValue)}matches(e){let t=G.comparator(e.key,this.key);return this.matchesComparison(t)}},Nc=class extends ge{constructor(e,t){super(e,"in",t),this.keys=Xp("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},Dc=class extends ge{constructor(e,t){super(e,"not-in",t),this.keys=Xp("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function Xp(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>G.fromName(s.referenceValue)))}var Oc=class extends ge{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return cu(t)&&cr(t.arrayValue,this.value)}},Lc=class extends ge{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&cr(this.value.arrayValue,t)}},Vc=class extends ge{constructor(e,t){super(e,"not-in",t)}matches(e){if(cr(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!cr(this.value.arrayValue,t)}},$c=class extends ge{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!cu(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>cr(this.value.arrayValue,s)))}};var Mc=class{constructor(e,t=null,s=[],r=[],i=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=a,this.endAt=c,this.Pe=null}};function zf(n,e=null,t=[],s=[],r=null,i=null,a=null){return new Mc(n,e,t,s,r,i,a)}function lu(n){let e=K(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>xc(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(i){return i.field.canonicalString()+i.dir})(s))).join(","),Eo(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>Hn(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>Hn(s))).join(",")),e.Pe=t}return e.Pe}function uu(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Gb(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Jp(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!qf(n.startAt,e.startAt)&&qf(n.endAt,e.endAt)}function Fc(n){return G.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var pn=class{constructor(e,t=null,s=[],r=[],i=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=a,this.startAt=c,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function Wb(n,e,t,s,r,i,a,c){return new pn(n,e,t,s,r,i,a,c)}function du(n){return new pn(n)}function Gf(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Zp(n){return n.collectionGroup!==null}function tr(n){let e=K(n);if(e.Te===null){e.Te=[];let t=new Set;for(let i of e.explicitOrderBy)e.Te.push(i),t.add(i.field.canonicalString());let s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Ee(Me.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((d=>{d.isInequality()&&(c=c.add(d.field))}))})),c})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.Te.push(new Kn(i,s))})),t.has(Me.keyField().canonicalString())||e.Te.push(new Kn(Me.keyField(),s))}return e.Te}function st(n){let e=K(n);return e.Ie||(e.Ie=Kb(e,tr(n))),e.Ie}function Kb(n,e){if(n.limitType==="F")return zf(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((r=>{let i=r.dir==="desc"?"asc":"desc";return new Kn(r.field,i)}));let t=n.endAt?new Wn(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new Wn(n.startAt.position,n.startAt.inclusive):null;return zf(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function Uc(n,e){let t=n.filters.concat([e]);return new pn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Bc(n,e,t){return new pn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Ao(n,e){return uu(st(n),st(e))&&n.limitType===e.limitType}function em(n){return`${lu(st(n))}|lt:${n.limitType}`}function Ln(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((r=>Yp(r))).join(", ")}]`),Eo(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((r=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(r))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((r=>Hn(r))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((r=>Hn(r))).join(",")),`Target(${s})`})(st(n))}; limitType=${n.limitType})`}function So(n,e){return e.isFoundDocument()&&(function(s,r){let i=r.key.path;return s.collectionGroup!==null?r.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(i):G.isDocumentKey(s.path)?s.path.isEqual(i):s.path.isImmediateParentOf(i)})(n,e)&&(function(s,r){for(let i of tr(s))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(s,r){for(let i of s.filters)if(!i.matches(r))return!1;return!0})(n,e)&&(function(s,r){return!(s.startAt&&!(function(a,c,u){let d=jf(a,c,u);return a.inclusive?d<=0:d<0})(s.startAt,tr(s),r)||s.endAt&&!(function(a,c,u){let d=jf(a,c,u);return a.inclusive?d>=0:d>0})(s.endAt,tr(s),r))})(n,e)}function Qb(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function tm(n){return(e,t)=>{let s=!1;for(let r of tr(n)){let i=Jb(r,e,t);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function Jb(n,e,t){let s=n.field.isKeyField()?G.comparator(e.key,t.key):(function(i,a,c){let u=a.data.field(i),d=c.data.field(i);return u!==null&&d!==null?Gn(u,d):W(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return W(19790,{direction:n.dir})}}var wt=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(let[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[t]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){Gt(this.inner,((t,s)=>{for(let[r,i]of s)e(r,i)}))}isEmpty(){return Fp(this.inner)}size(){return this.innerSize}};var Yb=new de(G.comparator);function It(){return Yb}var nm=new de(G.comparator);function Zs(...n){let e=nm;for(let t of n)e=e.insert(t.key,t);return e}function sm(n){let e=nm;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function cn(){return nr()}function rm(){return nr()}function nr(){return new wt((n=>n.toString()),((n,e)=>n.isEqual(e)))}var Xb=new de(G.comparator),Zb=new Ee(G.comparator);function Z(...n){let e=Zb;for(let t of n)e=e.add(t);return e}var ew=new Ee(Y);function tw(){return ew}function hu(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:or(e)?"-0":e}}function im(n){return{integerValue:""+n}}function nw(n,e){return Cb(e)?im(e):hu(n,e)}var Qn=class{constructor(){this._=void 0}};function sw(n,e,t){return n instanceof Jn?(function(r,i){let a={fields:{[Bp]:{stringValue:Up},[qp]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&iu(i)&&(i=To(i)),i&&(a.fields[jp]=i),{mapValue:a}})(t,e):n instanceof mn?am(n,e):n instanceof gn?cm(n,e):(function(r,i){let a=om(r,i),c=Hf(a)+Hf(r.Ee);return kc(a)&&kc(r.Ee)?im(c):hu(r.serializer,c)})(n,e)}function rw(n,e,t){return n instanceof mn?am(n,e):n instanceof gn?cm(n,e):t}function om(n,e){return n instanceof Yn?(function(s){return kc(s)||(function(i){return!!i&&"doubleValue"in i})(s)})(e)?e:{integerValue:0}:null}var Jn=class extends Qn{},mn=class extends Qn{constructor(e){super(),this.elements=e}};function am(n,e){let t=lm(e);for(let s of n.elements)t.some((r=>it(r,s)))||t.push(s);return{arrayValue:{values:t}}}var gn=class extends Qn{constructor(e){super(),this.elements=e}};function cm(n,e){let t=lm(e);for(let s of n.elements)t=t.filter((r=>!it(r,s)));return{arrayValue:{values:t}}}var Yn=class extends Qn{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function Hf(n){return ce(n.integerValue||n.doubleValue)}function lm(n){return cu(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function iw(n,e){return n.field.isEqual(e.field)&&(function(s,r){return s instanceof mn&&r instanceof mn||s instanceof gn&&r instanceof gn?jn(s.elements,r.elements,it):s instanceof Yn&&r instanceof Yn?it(s.Ee,r.Ee):s instanceof Jn&&r instanceof Jn})(n.transform,e.transform)}var jc=class{constructor(e,t){this.version=e,this.transformResults=t}},yt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Bi(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Xn=class{};function um(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new lr(n.key,yt.none()):new yn(n.key,n.data,yt.none());{let t=n.data,s=$e.empty(),r=new Ee(Me.comparator);for(let i of e.fields)if(!r.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?s.delete(i):s.set(i,a),r=r.add(i)}return new ot(n.key,s,new ze(r.toArray()),yt.none())}}function ow(n,e,t){n instanceof yn?(function(r,i,a){let c=r.value.clone(),u=Kf(r.fieldTransforms,i,a.transformResults);c.setAll(u),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof ot?(function(r,i,a){if(!Bi(r.precondition,i))return void i.convertToUnknownDocument(a.version);let c=Kf(r.fieldTransforms,i,a.transformResults),u=i.data;u.setAll(dm(r)),u.setAll(c),i.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(n,e,t):(function(r,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function sr(n,e,t,s){return n instanceof yn?(function(i,a,c,u){if(!Bi(i.precondition,a))return c;let d=i.value.clone(),f=Qf(i.fieldTransforms,u,a);return d.setAll(f),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),null})(n,e,t,s):n instanceof ot?(function(i,a,c,u){if(!Bi(i.precondition,a))return c;let d=Qf(i.fieldTransforms,u,a),f=a.data;return f.setAll(dm(i)),f.setAll(d),a.convertToFoundDocument(a.version,f).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((g=>g.field)))})(n,e,t,s):(function(i,a,c){return Bi(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function aw(n,e){let t=null;for(let s of n.fieldTransforms){let r=e.data.field(s.field),i=om(s.transform,r||null);i!=null&&(t===null&&(t=$e.empty()),t.set(s.field,i))}return t||null}function Wf(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,r){return s===void 0&&r===void 0||!(!s||!r)&&jn(s,r,((i,a)=>iw(i,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var yn=class extends Xn{constructor(e,t,s,r=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}},ot=class extends Xn{constructor(e,t,s,r,i=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function dm(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let s=n.data.field(t);e.set(t,s)}})),e}function Kf(n,e,t){let s=new Map;re(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let r=0;r<t.length;r++){let i=n[r],a=i.transform,c=e.data.field(i.field);s.set(i.field,rw(a,c,t[r]))}return s}function Qf(n,e,t){let s=new Map;for(let r of n){let i=r.transform,a=t.data.field(r.field);s.set(r.field,sw(i,a,e))}return s}var lr=class extends Xn{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},qc=class extends Xn{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var zc=class{constructor(e,t,s,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,t){let s=t.mutationResults;for(let r=0;r<this.mutations.length;r++){let i=this.mutations[r];i.key.isEqual(e.key)&&ow(i,e,s[r])}}applyToLocalView(e,t){for(let s of this.baseMutations)s.key.isEqual(e.key)&&(t=sr(s,e,t,this.localWriteTime));for(let s of this.mutations)s.key.isEqual(e.key)&&(t=sr(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let s=rm();return this.mutations.forEach((r=>{let i=e.get(r.key),a=i.overlayedDocument,c=this.applyToLocalView(a,i.mutatedFields);c=t.has(r.key)?null:c;let u=um(a,c);u!==null&&s.set(r.key,u),a.isValidDocument()||a.convertToNoDocument(Q.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),Z())}isEqual(e){return this.batchId===e.batchId&&jn(this.mutations,e.mutations,((t,s)=>Wf(t,s)))&&jn(this.baseMutations,e.baseMutations,((t,s)=>Wf(t,s)))}},Gc=class n{constructor(e,t,s,r){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=r}static from(e,t,s){re(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let r=(function(){return Xb})(),i=e.mutations;for(let a=0;a<i.length;a++)r=r.insert(i[a].key,s[a].version);return new n(e,t,s,r)}};var Hc=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var Wc=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var pe,ee;function cw(n){switch(n){case D.OK:return W(64938);case D.CANCELLED:case D.UNKNOWN:case D.DEADLINE_EXCEEDED:case D.RESOURCE_EXHAUSTED:case D.INTERNAL:case D.UNAVAILABLE:case D.UNAUTHENTICATED:return!1;case D.INVALID_ARGUMENT:case D.NOT_FOUND:case D.ALREADY_EXISTS:case D.PERMISSION_DENIED:case D.FAILED_PRECONDITION:case D.ABORTED:case D.OUT_OF_RANGE:case D.UNIMPLEMENTED:case D.DATA_LOSS:return!0;default:return W(15467,{code:n})}}function hm(n){if(n===void 0)return _t("GRPC error has no .code"),D.UNKNOWN;switch(n){case pe.OK:return D.OK;case pe.CANCELLED:return D.CANCELLED;case pe.UNKNOWN:return D.UNKNOWN;case pe.DEADLINE_EXCEEDED:return D.DEADLINE_EXCEEDED;case pe.RESOURCE_EXHAUSTED:return D.RESOURCE_EXHAUSTED;case pe.INTERNAL:return D.INTERNAL;case pe.UNAVAILABLE:return D.UNAVAILABLE;case pe.UNAUTHENTICATED:return D.UNAUTHENTICATED;case pe.INVALID_ARGUMENT:return D.INVALID_ARGUMENT;case pe.NOT_FOUND:return D.NOT_FOUND;case pe.ALREADY_EXISTS:return D.ALREADY_EXISTS;case pe.PERMISSION_DENIED:return D.PERMISSION_DENIED;case pe.FAILED_PRECONDITION:return D.FAILED_PRECONDITION;case pe.ABORTED:return D.ABORTED;case pe.OUT_OF_RANGE:return D.OUT_OF_RANGE;case pe.UNIMPLEMENTED:return D.UNIMPLEMENTED;case pe.DATA_LOSS:return D.DATA_LOSS;default:return W(39323,{code:n})}}(ee=pe||(pe={}))[ee.OK=0]="OK",ee[ee.CANCELLED=1]="CANCELLED",ee[ee.UNKNOWN=2]="UNKNOWN",ee[ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ee[ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ee[ee.NOT_FOUND=5]="NOT_FOUND",ee[ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",ee[ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",ee[ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",ee[ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ee[ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ee[ee.ABORTED=10]="ABORTED",ee[ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",ee[ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",ee[ee.INTERNAL=13]="INTERNAL",ee[ee.UNAVAILABLE=14]="UNAVAILABLE",ee[ee.DATA_LOSS=15]="DATA_LOSS";var Jf=null;var lw=new pt([4294967295,4294967295],0);function Yf(n){let e=Ip().encode(n),t=new cc;return t.update(e),new Uint8Array(t.digest())}function Xf(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new pt([t,s],0),new pt([r,i],0)]}var Kc=class n{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new ln(`Invalid padding: ${t}`);if(s<0)throw new ln(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new ln(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new ln(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=pt.fromNumber(this.fe)}pe(e,t,s){let r=e.add(t.multiply(pt.fromNumber(s)));return r.compare(lw)===1&&(r=new pt([r.getBits(0),r.getBits(1)],0)),r.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=Yf(e),[s,r]=Xf(t);for(let i=0;i<this.hashCount;i++){let a=this.pe(s,r,i);if(!this.ye(a))return!1}return!0}static create(e,t,s){let r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new n(i,r,t);return s.forEach((c=>a.insert(c))),a}insert(e){if(this.fe===0)return;let t=Yf(e),[s,r]=Xf(t);for(let i=0;i<this.hashCount;i++){let a=this.pe(s,r,i);this.we(a)}}we(e){let t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}},ln=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Ji=class n{constructor(e,t,s,r,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,s){let r=new Map;return r.set(e,ur.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new n(Q.min(),r,new de(Y),It(),Z())}},ur=class n{constructor(e,t,s,r,i){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new n(s,t,Z(),Z(),Z())}};var Fn=class{constructor(e,t,s,r){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=r}},Yi=class{constructor(e,t){this.targetId=e,this.De=t}},Xi=class{constructor(e,t,s=Ce.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=r}},Zi=class{constructor(){this.ve=0,this.Ce=Zf(),this.Fe=Ce.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=Z(),t=Z(),s=Z();return this.Ce.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:s=s.add(r);break;default:W(38017,{changeType:i})}})),new ur(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=Zf()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,re(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},Qc=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=It(),this.je=$i(),this.Je=$i(),this.He=new de(Y)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{let s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:W(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,r)=>{this.nt(r)&&t(r)}))}it(e){let t=e.targetId,s=e.De.count,r=this.st(t);if(r){let i=r.target;if(Fc(i))if(s===0){let a=new G(i.path);this.Xe(t,a,Ke.newNoDocument(a,Q.min()))}else re(s===1,20013,{expectedCount:s});else{let a=this.ot(t);if(a!==s){let c=this._t(e),u=c?this.ut(c,e,a):1;if(u!==0){this.rt(t);let d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,d)}Jf?.ct((function(f,g,_,I,N){var C,S,O,k,L,$;let J={localCacheCount:f,existenceFilterCount:g.count,databaseId:_.database,projectId:_.projectId},j=g.unchangedNames;return j&&(J.bloomFilter={applied:N===0,hashCount:(C=j?.hashCount)!==null&&C!==void 0?C:0,bitmapLength:(k=(O=(S=j?.bits)===null||S===void 0?void 0:S.bitmap)===null||O===void 0?void 0:O.length)!==null&&k!==void 0?k:0,padding:($=(L=j?.bits)===null||L===void 0?void 0:L.padding)!==null&&$!==void 0?$:0,mightContain:T=>{var v;return(v=I?.mightContain(T))!==null&&v!==void 0&&v}}),J})(a,e.De,this.We.lt(),c,u))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:s="",padding:r=0},hashCount:i=0}=t,a,c;try{a=bt(s).toUint8Array()}catch(u){if(u instanceof Hi)return Ut("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new Kc(a,r,i)}catch(u){return Ut(u instanceof ln?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.fe===0?null:c}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){let s=this.We.getRemoteKeysForTarget(t),r=0;return s.forEach((i=>{let a=this.We.lt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,i,null),r++)})),r}Pt(e){let t=new Map;this.Ge.forEach(((i,a)=>{let c=this.st(a);if(c){if(i.current&&Fc(c.target)){let u=new G(c.target.path);this.Tt(u).has(a)||this.It(a,u)||this.Xe(a,u,Ke.newNoDocument(u,e))}i.Ne&&(t.set(a,i.Le()),i.ke())}}));let s=Z();this.Je.forEach(((i,a)=>{let c=!0;a.forEachWhile((u=>{let d=this.st(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(s=s.add(i))})),this.ze.forEach(((i,a)=>a.setReadTime(e)));let r=new Ji(e,t,this.He,this.ze,s);return this.ze=It(),this.je=$i(),this.Je=$i(),this.He=new de(Y),r}Ze(e,t){if(!this.nt(e))return;let s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;let r=this.tt(e);this.It(e,t)?r.qe(t,1):r.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new Zi,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Ee(Y),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Ee(Y),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||B("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Zi),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function $i(){return new de(G.comparator)}function Zf(){return new de(G.comparator)}var uw={asc:"ASCENDING",desc:"DESCENDING"},dw={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},hw={and:"AND",or:"OR"},Jc=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Yc(n,e){return n.useProto3Json||Eo(e)?e:{value:e}}function eo(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function fm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function fw(n,e){return eo(n,e.toTimestamp())}function rt(n){return re(!!n,49232),Q.fromTimestamp((function(t){let s=vt(t);return new _e(s.seconds,s.nanos)})(n))}function fu(n,e){return Xc(n,e).canonicalString()}function Xc(n,e){let t=(function(r){return new le(["projects",r.projectId,"databases",r.database])})(n).child("documents");return e===void 0?t:t.child(e)}function pm(n){let e=le.fromString(n);return re(vm(e),10190,{key:e.toString()}),e}function Zc(n,e){return fu(n.databaseId,e.path)}function pc(n,e){let t=pm(e);if(t.get(1)!==n.databaseId.projectId)throw new U(D.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new U(D.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new G(gm(t))}function mm(n,e){return fu(n.databaseId,e)}function pw(n){let e=pm(n);return e.length===4?le.emptyPath():gm(e)}function el(n){return new le(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function gm(n){return re(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function ep(n,e,t){return{name:Zc(n,e),fields:t.value.mapValue.fields}}function mw(n,e){let t;if("targetChange"in e){e.targetChange;let s=(function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:W(39313,{state:d})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(d,f){return d.useProto3Json?(re(f===void 0||typeof f=="string",58123),Ce.fromBase64String(f||"")):(re(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),Ce.fromUint8Array(f||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(d){let f=d.code===void 0?D.UNKNOWN:hm(d.code);return new U(f,d.message||"")})(a);t=new Xi(s,r,i,c||null)}else if("documentChange"in e){e.documentChange;let s=e.documentChange;s.document,s.document.name,s.document.updateTime;let r=pc(n,s.document.name),i=rt(s.document.updateTime),a=s.document.createTime?rt(s.document.createTime):Q.min(),c=new $e({mapValue:{fields:s.document.fields}}),u=Ke.newFoundDocument(r,i,a,c),d=s.targetIds||[],f=s.removedTargetIds||[];t=new Fn(d,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;let s=e.documentDelete;s.document;let r=pc(n,s.document),i=s.readTime?rt(s.readTime):Q.min(),a=Ke.newNoDocument(r,i),c=s.removedTargetIds||[];t=new Fn([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let s=e.documentRemove;s.document;let r=pc(n,s.document),i=s.removedTargetIds||[];t=new Fn([],i,r,null)}else{if(!("filter"in e))return W(11601,{At:e});{e.filter;let s=e.filter;s.targetId;let{count:r=0,unchangedNames:i}=s,a=new Wc(r,i),c=s.targetId;t=new Yi(c,a)}}return t}function gw(n,e){let t;if(e instanceof yn)t={update:ep(n,e.key,e.value)};else if(e instanceof lr)t={delete:Zc(n,e.key)};else if(e instanceof ot)t={update:ep(n,e.key,e.data),updateMask:Aw(e.fieldMask)};else{if(!(e instanceof qc))return W(16599,{Rt:e.type});t={verify:Zc(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(i,a){let c=a.transform;if(c instanceof Jn)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof mn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof gn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Yn)return{fieldPath:a.field.canonicalString(),increment:c.Ee};throw W(20930,{transform:a.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:fw(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:W(27497)})(n,e.precondition)),t}function yw(n,e){return n&&n.length>0?(re(e!==void 0,14353),n.map((t=>(function(r,i){let a=r.updateTime?rt(r.updateTime):rt(i);return a.isEqual(Q.min())&&(a=rt(i)),new jc(a,r.transformResults||[])})(t,e)))):[]}function _w(n,e){return{documents:[mm(n,e.path)]}}function vw(n,e){let t={structuredQuery:{}},s=e.path,r;e.collectionGroup!==null?(r=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=mm(n,r);let i=(function(d){if(d.length!==0)return _m(Qe.create(d,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(d){if(d.length!==0)return d.map((f=>(function(_){return{field:Vn(_.field),direction:Iw(_.dir)}})(f)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=Yc(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(d){return{before:d.inclusive,values:d.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(d){return{before:!d.inclusive,values:d.position}})(e.endAt)),{Vt:t,parent:r}}function bw(n){let e=pw(n.parent),t=n.structuredQuery,s=t.from?t.from.length:0,r=null;if(s>0){re(s===1,65062);let f=t.from[0];f.allDescendants?r=f.collectionId:e=e.child(f.collectionId)}let i=[];t.where&&(i=(function(g){let _=ym(g);return _ instanceof Qe&&Qp(_)?_.getFilters():[_]})(t.where));let a=[];t.orderBy&&(a=(function(g){return g.map((_=>(function(N){return new Kn($n(N.field),(function(S){switch(S){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(N.direction))})(_)))})(t.orderBy));let c=null;t.limit&&(c=(function(g){let _;return _=typeof g=="object"?g.value:g,Eo(_)?null:_})(t.limit));let u=null;t.startAt&&(u=(function(g){let _=!!g.before,I=g.values||[];return new Wn(I,_)})(t.startAt));let d=null;return t.endAt&&(d=(function(g){let _=!g.before,I=g.values||[];return new Wn(I,_)})(t.endAt)),Wb(e,r,a,i,c,"F",u,d)}function ww(n,e){let t=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return W(28987,{purpose:r})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function ym(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let s=$n(t.unaryFilter.field);return ge.create(s,"==",{doubleValue:NaN});case"IS_NULL":let r=$n(t.unaryFilter.field);return ge.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=$n(t.unaryFilter.field);return ge.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=$n(t.unaryFilter.field);return ge.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return W(61313);default:return W(60726)}})(n):n.fieldFilter!==void 0?(function(t){return ge.create($n(t.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return W(58110);default:return W(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Qe.create(t.compositeFilter.filters.map((s=>ym(s))),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return W(1026)}})(t.compositeFilter.op))})(n):W(30097,{filter:n})}function Iw(n){return uw[n]}function Ew(n){return dw[n]}function Tw(n){return hw[n]}function Vn(n){return{fieldPath:n.canonicalString()}}function $n(n){return Me.fromServerFormat(n.fieldPath)}function _m(n){return n instanceof ge?(function(t){if(t.op==="=="){if(Bf(t.value))return{unaryFilter:{field:Vn(t.field),op:"IS_NAN"}};if(Uf(t.value))return{unaryFilter:{field:Vn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Bf(t.value))return{unaryFilter:{field:Vn(t.field),op:"IS_NOT_NAN"}};if(Uf(t.value))return{unaryFilter:{field:Vn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Vn(t.field),op:Ew(t.op),value:t.value}}})(n):n instanceof Qe?(function(t){let s=t.getFilters().map((r=>_m(r)));return s.length===1?s[0]:{compositeFilter:{op:Tw(t.op),filters:s}}})(n):W(54877,{filter:n})}function Aw(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function vm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var dr=class n{constructor(e,t,s,r,i=Q.min(),a=Q.min(),c=Ce.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var tl=class{constructor(e){this.gt=e}};function Sw(n){let e=bw({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Bc(e,e.limit,"L"):e}var to=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(ce(e.integerValue));else if("doubleValue"in e){let s=ce(e.doubleValue);isNaN(s)?this.Ct(t,13):(this.Ct(t,15),or(s)?t.Ft(0):t.Ft(s))}else if("timestampValue"in e){let s=e.timestampValue;this.Ct(t,20),typeof s=="string"&&(s=vt(s)),t.Mt(`${s.seconds||""}`),t.Ft(s.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(bt(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let s=e.geoPointValue;this.Ct(t,45),t.Ft(s.latitude||0),t.Ft(s.longitude||0)}else"mapValue"in e?Hp(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):Gp(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):W(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let s=e.fields||{};this.Ct(t,55);for(let r of Object.keys(s))this.xt(r,t),this.Dt(s[r],t)}Lt(e,t){var s,r;let i=e.fields||{};this.Ct(t,53);let a=zn,c=((r=(s=i[a].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.length)||0;this.Ct(t,15),t.Ft(ce(c)),this.xt(a,t),this.Dt(i[a],t)}qt(e,t){let s=e.values||[];this.Ct(t,50);for(let r of s)this.Dt(r,t)}Bt(e,t){this.Ct(t,37),G.fromName(e).path.forEach((s=>{this.Ct(t,60),this.$t(s,t)}))}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};to.Ut=new to;var nl=class{constructor(){this.Dn=new sl}addToCollectionParentIndex(e,t){return this.Dn.add(t),V.resolve()}getCollectionParents(e,t){return V.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return V.resolve()}deleteFieldIndex(e,t){return V.resolve()}deleteAllFieldIndexes(e){return V.resolve()}createTargetIndexes(e,t){return V.resolve()}getDocumentsMatchingTarget(e,t){return V.resolve(null)}getIndexType(e,t){return V.resolve(0)}getFieldIndexes(e,t){return V.resolve([])}getNextCollectionGroupToUpdate(e){return V.resolve(null)}getMinOffset(e,t){return V.resolve(fn.min())}getMinOffsetFromCollectionGroup(e,t){return V.resolve(fn.min())}updateCollectionGroup(e,t,s){return V.resolve()}updateIndexEntries(e,t){return V.resolve()}},sl=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),s=e.popLast(),r=this.index[t]||new Ee(le.comparator),i=!r.has(s);return this.index[t]=r.add(s),i}has(e){let t=e.lastSegment(),s=e.popLast(),r=this.index[t];return r&&r.has(s)}getEntries(e){return(this.index[e]||new Ee(le.comparator)).toArray()}};var ZT=new Uint8Array(0);var tp={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},bm=41943040,qe=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}};qe.DEFAULT_COLLECTION_PERCENTILE=10,qe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,qe.DEFAULT=new qe(bm,qe.DEFAULT_COLLECTION_PERCENTILE,qe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),qe.DISABLED=new qe(-1,0,0);var hr=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var np="LruGarbageCollector",Rw=1048576;function sp([n,e],[t,s]){let r=Y(n,t);return r===0?Y(e,s):r}var rl=class{constructor(e){this.Tr=e,this.buffer=new Ee(sp),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let s=this.buffer.last();sp(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}},il=class{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){B(np,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){os(t)?B(np,"Ignoring IndexedDB error during garbage collection: ",t):await is(t)}await this.Rr(3e5)}))}},ol=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return V.resolve(qn.ue);let s=new rl(t);return this.Vr.forEachTarget(e,(r=>s.Er(r.sequenceNumber))).next((()=>this.Vr.gr(e,(r=>s.Er(r))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(B("LruGarbageCollector","Garbage collection skipped; disabled"),V.resolve(tp)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(B("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),tp):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,r,i,a,c,u,d,f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(B("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),r=this.params.maximumSequenceNumbersToCollect):r=g,a=Date.now(),this.nthSequenceNumber(e,r)))).next((g=>(s=g,c=Date.now(),this.removeTargets(e,s,t)))).next((g=>(i=g,u=Date.now(),this.removeOrphanedDocuments(e,s)))).next((g=>(d=Date.now(),On()<=X.DEBUG&&B("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-f}ms
	Determined least recently used ${r} in `+(c-a)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${g} documents in `+(d-u)+`ms
Total Duration: ${d-f}ms`),V.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:g}))))}};function Pw(n,e){return new ol(n,e)}var al=class{constructor(){this.changes=new wt((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Ke.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let s=this.changes.get(t);return s!==void 0?V.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var cl=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var ll=class{constructor(e,t,s,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((r=>(s=r,this.remoteDocumentCache.getEntry(e,t)))).next((r=>(s!==null&&sr(s.mutation,r,ze.empty(),_e.now()),r)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,Z()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=Z()){let r=cn();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,s).next((i=>{let a=Zs();return i.forEach(((c,u)=>{a=a.insert(c,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let s=cn();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,Z())))}populateOverlays(e,t,s){let r=[];return s.forEach((i=>{t.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,s,r){let i=It(),a=nr(),c=(function(){return nr()})();return t.forEach(((u,d)=>{let f=s.get(d.key);r.has(d.key)&&(f===void 0||f.mutation instanceof ot)?i=i.insert(d.key,d):f!==void 0?(a.set(d.key,f.mutation.getFieldMask()),sr(f.mutation,d,f.mutation.getFieldMask(),_e.now())):a.set(d.key,ze.empty())})),this.recalculateAndSaveOverlays(e,i).next((u=>(u.forEach(((d,f)=>a.set(d,f))),t.forEach(((d,f)=>{var g;return c.set(d,new cl(f,(g=a.get(d))!==null&&g!==void 0?g:null))})),c)))}recalculateAndSaveOverlays(e,t){let s=nr(),r=new de(((a,c)=>a-c)),i=Z();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((u=>{let d=t.get(u);if(d===null)return;let f=s.get(u)||ze.empty();f=c.applyToLocalView(d,f),s.set(u,f);let g=(r.get(c.batchId)||Z()).add(u);r=r.insert(c.batchId,g)}))})).next((()=>{let a=[],c=r.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),d=u.key,f=u.value,g=rm();f.forEach((_=>{if(!i.has(_)){let I=um(t.get(_),s.get(_));I!==null&&g.set(_,I),i=i.add(_)}})),a.push(this.documentOverlayCache.saveOverlays(e,d,g))}return V.waitFor(a)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,r){return(function(a){return G.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Zp(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,r):this.getDocumentsMatchingCollectionQuery(e,t,s,r)}getNextDocuments(e,t,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,r).next((i=>{let a=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,r-i.size):V.resolve(cn()),c=ir,u=i;return a.next((d=>V.forEach(d,((f,g)=>(c<g.largestBatchId&&(c=g.largestBatchId),i.get(f)?V.resolve():this.remoteDocumentCache.getEntry(e,f).next((_=>{u=u.insert(f,_)}))))).next((()=>this.populateOverlays(e,d,i))).next((()=>this.computeViews(e,u,d,Z()))).next((f=>({batchId:c,changes:sm(f)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new G(t)).next((s=>{let r=Zs();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,r){let i=t.collectionGroup,a=Zs();return this.indexManager.getCollectionParents(e,i).next((c=>V.forEach(c,(u=>{let d=(function(g,_){return new pn(_,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,s,r).next((f=>{f.forEach(((g,_)=>{a=a.insert(g,_)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,s,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,i,r)))).next((a=>{i.forEach(((u,d)=>{let f=d.getKey();a.get(f)===null&&(a=a.insert(f,Ke.newInvalidDocument(f)))}));let c=Zs();return a.forEach(((u,d)=>{let f=i.get(u);f!==void 0&&sr(f.mutation,d,ze.empty(),_e.now()),So(t,d)&&(c=c.insert(u,d))})),c}))}};var ul=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return V.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(r){return{id:r.id,version:r.version,createTime:rt(r.createTime)}})(t)),V.resolve()}getNamedQuery(e,t){return V.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(r){return{name:r.name,query:Sw(r.bundledQuery),readTime:rt(r.readTime)}})(t)),V.resolve()}};var dl=class{constructor(){this.overlays=new de(G.comparator),this.kr=new Map}getOverlay(e,t){return V.resolve(this.overlays.get(t))}getOverlays(e,t){let s=cn();return V.forEach(t,(r=>this.getOverlay(e,r).next((i=>{i!==null&&s.set(r,i)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((r,i)=>{this.wt(e,t,i)})),V.resolve()}removeOverlaysForBatchId(e,t,s){let r=this.kr.get(s);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(s)),V.resolve()}getOverlaysForCollection(e,t,s){let r=cn(),i=t.length+1,a=new G(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,d=u.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&u.largestBatchId>s&&r.set(u.getKey(),u)}return V.resolve(r)}getOverlaysForCollectionGroup(e,t,s,r){let i=new de(((d,f)=>d-f)),a=this.overlays.getIterator();for(;a.hasNext();){let d=a.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>s){let f=i.get(d.largestBatchId);f===null&&(f=cn(),i=i.insert(d.largestBatchId,f)),f.set(d.getKey(),d)}}let c=cn(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((d,f)=>c.set(d,f))),!(c.size()>=r)););return V.resolve(c)}wt(e,t,s){let r=this.overlays.get(s.key);if(r!==null){let a=this.kr.get(r.largestBatchId).delete(s.key);this.kr.set(r.largestBatchId,a)}this.overlays=this.overlays.insert(s.key,new Hc(t,s));let i=this.kr.get(t);i===void 0&&(i=Z(),this.kr.set(t,i)),this.kr.set(t,i.add(s.key))}};var hl=class{constructor(){this.sessionToken=Ce.EMPTY_BYTE_STRING}getSessionToken(e){return V.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,V.resolve()}};var fr=class{constructor(){this.qr=new Ee(me.Qr),this.$r=new Ee(me.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let s=new me(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new me(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){let t=new G(new le([])),s=new me(t,e),r=new me(t,e+1),i=[];return this.$r.forEachInRange([s,r],(a=>{this.Wr(a),i.push(a.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new G(new le([])),s=new me(t,e),r=new me(t,e+1),i=Z();return this.$r.forEachInRange([s,r],(a=>{i=i.add(a.key)})),i}containsKey(e){let t=new me(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}},me=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return G.comparator(e.key,t.key)||Y(e.Hr,t.Hr)}static Ur(e,t){return Y(e.Hr,t.Hr)||G.comparator(e.key,t.key)}};var fl=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Ee(me.Qr)}checkEmpty(e){return V.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,r){let i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new zc(i,t,s,r);this.mutationQueue.push(a);for(let c of r)this.Yr=this.Yr.add(new me(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return V.resolve(a)}lookupMutationBatch(e,t){return V.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let s=t+1,r=this.Xr(s),i=r<0?0:r;return V.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return V.resolve(this.mutationQueue.length===0?ru:this.er-1)}getAllMutationBatches(e){return V.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let s=new me(t,0),r=new me(t,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([s,r],(a=>{let c=this.Zr(a.Hr);i.push(c)})),V.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new Ee(Y);return t.forEach((r=>{let i=new me(r,0),a=new me(r,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,a],(c=>{s=s.add(c.Hr)}))})),V.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){let s=t.path,r=s.length+1,i=s;G.isDocumentKey(i)||(i=i.child(""));let a=new me(new G(i),0),c=new Ee(Y);return this.Yr.forEachWhile((u=>{let d=u.key.path;return!!s.isPrefixOf(d)&&(d.length===r&&(c=c.add(u.Hr)),!0)}),a),V.resolve(this.ei(c))}ei(e){let t=[];return e.forEach((s=>{let r=this.Zr(s);r!==null&&t.push(r)})),t}removeMutationBatch(e,t){re(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return V.forEach(t.mutations,(r=>{let i=new me(r.key,t.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){let s=new me(t,0),r=this.Yr.firstAfterOrEqual(s);return V.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,V.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var pl=class{constructor(e){this.ni=e,this.docs=(function(){return new de(G.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let s=t.key,r=this.docs.get(s),i=r?r.size:0,a=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let s=this.docs.get(t);return V.resolve(s?s.document.mutableCopy():Ke.newInvalidDocument(t))}getEntries(e,t){let s=It();return t.forEach((r=>{let i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():Ke.newInvalidDocument(r))})),V.resolve(s)}getDocumentsMatchingQuery(e,t,s,r){let i=It(),a=t.path,c=new G(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:d,value:{document:f}}=u.getNext();if(!a.isPrefixOf(d.path))break;d.path.length>a.length+1||Pb(Rb(f),s)<=0||(r.has(f.key)||So(t,f))&&(i=i.insert(f.key,f.mutableCopy()))}return V.resolve(i)}getAllFromCollectionGroup(e,t,s,r){W(9500)}ri(e,t){return V.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new ml(this)}getSize(e){return V.resolve(this.size)}},ml=class extends al{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach(((s,r)=>{r.isValidDocument()?t.push(this.Or.addEntry(e,r)):this.Or.removeEntry(s)})),V.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var gl=class{constructor(e){this.persistence=e,this.ii=new wt((t=>lu(t)),uu),this.lastRemoteSnapshotVersion=Q.min(),this.highestTargetId=0,this.si=0,this.oi=new fr,this.targetCount=0,this._i=hr.ar()}forEachTarget(e,t){return this.ii.forEach(((s,r)=>t(r))),V.resolve()}getLastRemoteSnapshotVersion(e){return V.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return V.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),V.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),V.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new hr(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,V.resolve()}updateTargetData(e,t){return this.hr(t),V.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,V.resolve()}removeTargets(e,t,s){let r=0,i=[];return this.ii.forEach(((a,c)=>{c.sequenceNumber<=t&&s.get(c.targetId)===null&&(this.ii.delete(a),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),r++)})),V.waitFor(i).next((()=>r))}getTargetCount(e){return V.resolve(this.targetCount)}getTargetData(e,t){let s=this.ii.get(t)||null;return V.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),V.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);let r=this.persistence.referenceDelegate,i=[];return r&&t.forEach((a=>{i.push(r.markPotentiallyOrphaned(e,a))})),V.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),V.resolve()}getMatchingKeysForTargetId(e,t){let s=this.oi.Jr(t);return V.resolve(s)}containsKey(e,t){return V.resolve(this.oi.containsKey(t))}};var no=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new qn(0),this.ci=!1,this.ci=!0,this.li=new hl,this.referenceDelegate=e(this),this.hi=new gl(this),this.indexManager=new nl,this.remoteDocumentCache=(function(r){return new pl(r)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new tl(t),this.Ti=new ul(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new dl,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new fl(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){B("MemoryPersistence","Starting transaction:",e);let r=new yl(this.ui.next());return this.referenceDelegate.Ii(),s(r).next((i=>this.referenceDelegate.di(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ei(e,t){return V.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}},yl=class extends Sc{constructor(e){super(),this.currentSequenceNumber=e}},_l=class n{constructor(e){this.persistence=e,this.Ai=new fr,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw W(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),V.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),V.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),V.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((r=>this.mi.add(r.toString())));let s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((r=>{r.forEach((i=>this.mi.add(i.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return V.forEach(this.mi,(s=>{let r=G.fromPath(s);return this.fi(e,r).next((i=>{i||t.removeEntry(r,Q.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return V.or([()=>V.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},so=class n{constructor(e,t){this.persistence=e,this.gi=new wt((s=>Nb(s.path)),((s,r)=>s.isEqual(r))),this.garbageCollector=Pw(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return V.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((r=>s+r))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return V.forEach(this.gi,((s,r)=>this.Sr(e,s,r).next((i=>i?V.resolve():t(r)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0,r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ri(e,(a=>this.Sr(e,a,t).next((c=>{c||(s++,i.removeEntry(a,Q.min()))})))).next((()=>i.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),V.resolve()}removeTarget(e,t){let s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),V.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),V.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),V.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Fi(e.data.value)),t}Sr(e,t,s){return V.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let r=this.gi.get(t);return V.resolve(r!==void 0&&r>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var vl=class n{constructor(e,t,s,r){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=r}static Es(e,t){let s=Z(),r=Z();for(let i of t.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new n(e,t.fromCache,s,r)}};var bl=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var wl=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return ch()?8:xb(be())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,r){let i={result:null};return this.ps(e,t).next((a=>{i.result=a})).next((()=>{if(!i.result)return this.ys(e,t,r,s).next((a=>{i.result=a}))})).next((()=>{if(i.result)return;let a=new bl;return this.ws(e,t,a).next((c=>{if(i.result=c,this.Rs)return this.Ss(e,t,a,c.size)}))})).next((()=>i.result))}Ss(e,t,s,r){return s.documentReadCount<this.Vs?(On()<=X.DEBUG&&B("QueryEngine","SDK will not create cache indexes for query:",Ln(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),V.resolve()):(On()<=X.DEBUG&&B("QueryEngine","Query:",Ln(t),"scans",s.documentReadCount,"local documents and returns",r,"documents as results."),s.documentReadCount>this.fs*r?(On()<=X.DEBUG&&B("QueryEngine","The SDK decides to create cache indexes for query:",Ln(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,st(t))):V.resolve())}ps(e,t){if(Gf(t))return V.resolve(null);let s=st(t);return this.indexManager.getIndexType(e,s).next((r=>r===0?null:(t.limit!==null&&r===1&&(t=Bc(t,null,"F"),s=st(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((i=>{let a=Z(...i);return this.gs.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,s).next((u=>{let d=this.bs(t,c);return this.Ds(t,d,a,u.readTime)?this.ps(e,Bc(t,null,"F")):this.vs(e,d,t,u)}))))})))))}ys(e,t,s,r){return Gf(t)||r.isEqual(Q.min())?V.resolve(null):this.gs.getDocuments(e,s).next((i=>{let a=this.bs(t,i);return this.Ds(t,a,s,r)?V.resolve(null):(On()<=X.DEBUG&&B("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),Ln(t)),this.vs(e,a,t,Sb(r,ir)).next((c=>c)))}))}bs(e,t){let s=new Ee(tm(e));return t.forEach(((r,i)=>{So(e,i)&&(s=s.add(i))})),s}Ds(e,t,s,r){if(e.limit===null)return!1;if(s.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}ws(e,t,s){return On()<=X.DEBUG&&B("QueryEngine","Using full collection scan to execute query:",Ln(t)),this.gs.getDocumentsMatchingQuery(e,t,fn.min(),s)}vs(e,t,s,r){return this.gs.getDocumentsMatchingQuery(e,s,r).next((i=>(t.forEach((a=>{i=i.insert(a.key,a)})),i)))}};var pu="LocalStore",kw=3e8,Il=class{constructor(e,t,s,r){this.persistence=e,this.Cs=t,this.serializer=r,this.Fs=new de(Y),this.Ms=new wt((i=>lu(i)),uu),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new ll(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}};function xw(n,e,t,s){return new Il(n,e,t,s)}async function wm(n,e){let t=K(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let r;return t.mutationQueue.getAllMutationBatches(s).next((i=>(r=i,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((i=>{let a=[],c=[],u=Z();for(let d of r){a.push(d.batchId);for(let f of d.mutations)u=u.add(f.key)}for(let d of i){c.push(d.batchId);for(let f of d.mutations)u=u.add(f.key)}return t.localDocuments.getDocuments(s,u).next((d=>({Bs:d,removedBatchIds:a,addedBatchIds:c})))}))}))}function Cw(n,e){let t=K(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{let r=e.batch.keys(),i=t.Os.newChangeBuffer({trackRemovals:!0});return(function(c,u,d,f){let g=d.batch,_=g.keys(),I=V.resolve();return _.forEach((N=>{I=I.next((()=>f.getEntry(u,N))).next((C=>{let S=d.docVersions.get(N);re(S!==null,48541),C.version.compareTo(S)<0&&(g.applyToRemoteDocument(C,d),C.isValidDocument()&&(C.setReadTime(d.commitVersion),f.addEntry(C)))}))})),I.next((()=>c.mutationQueue.removeMutationBatch(u,g)))})(t,s,e,i).next((()=>i.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(c){let u=Z();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(u=u.add(c.batch.mutations[d].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(s,r)))}))}function Im(n){let e=K(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function Nw(n,e){let t=K(n),s=e.snapshotVersion,r=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{let a=t.Os.newChangeBuffer({trackRemovals:!0});r=t.Fs;let c=[];e.targetChanges.forEach(((f,g)=>{let _=r.get(g);if(!_)return;c.push(t.hi.removeMatchingKeys(i,f.removedDocuments,g).next((()=>t.hi.addMatchingKeys(i,f.addedDocuments,g))));let I=_.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(g)!==null?I=I.withResumeToken(Ce.EMPTY_BYTE_STRING,Q.min()).withLastLimboFreeSnapshotVersion(Q.min()):f.resumeToken.approximateByteSize()>0&&(I=I.withResumeToken(f.resumeToken,s)),r=r.insert(g,I),(function(C,S,O){return C.resumeToken.approximateByteSize()===0||S.snapshotVersion.toMicroseconds()-C.snapshotVersion.toMicroseconds()>=kw?!0:O.addedDocuments.size+O.modifiedDocuments.size+O.removedDocuments.size>0})(_,I,f)&&c.push(t.hi.updateTargetData(i,I))}));let u=It(),d=Z();if(e.documentUpdates.forEach((f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,f))})),c.push(Dw(i,a,e.documentUpdates).next((f=>{u=f.Ls,d=f.ks}))),!s.isEqual(Q.min())){let f=t.hi.getLastRemoteSnapshotVersion(i).next((g=>t.hi.setTargetsMetadata(i,i.currentSequenceNumber,s)));c.push(f)}return V.waitFor(c).next((()=>a.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,u,d))).next((()=>u))})).then((i=>(t.Fs=r,i)))}function Dw(n,e,t){let s=Z(),r=Z();return t.forEach((i=>s=s.add(i))),e.getEntries(n,s).next((i=>{let a=It();return t.forEach(((c,u)=>{let d=i.get(c);u.isFoundDocument()!==d.isFoundDocument()&&(r=r.add(c)),u.isNoDocument()&&u.version.isEqual(Q.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):B(pu,"Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",u.version)})),{Ls:a,ks:r}}))}function Ow(n,e){let t=K(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=ru),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function Lw(n,e){let t=K(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let r;return t.hi.getTargetData(s,e).next((i=>i?(r=i,V.resolve(r)):t.hi.allocateTargetId(s).next((a=>(r=new dr(e,a,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,r).next((()=>r)))))))})).then((s=>{let r=t.Fs.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function El(n,e,t){let s=K(n),r=s.Fs.get(e),i=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",i,(a=>s.persistence.referenceDelegate.removeTarget(a,r)))}catch(a){if(!os(a))throw a;B(pu,`Failed to update sequence numbers for target ${e}: ${a}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(r.target)}function rp(n,e,t){let s=K(n),r=Q.min(),i=Z();return s.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,d,f){let g=K(u),_=g.Ms.get(f);return _!==void 0?V.resolve(g.Fs.get(_)):g.hi.getTargetData(d,f)})(s,a,st(e)).next((c=>{if(c)return r=c.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(a,c.targetId).next((u=>{i=u}))})).next((()=>s.Cs.getDocumentsMatchingQuery(a,e,t?r:Q.min(),t?i:Z()))).next((c=>(Vw(s,Qb(e),c),{documents:c,qs:i})))))}function Vw(n,e,t){let s=n.xs.get(e)||Q.min();t.forEach(((r,i)=>{i.readTime.compareTo(s)>0&&(s=i.readTime)})),n.xs.set(e,s)}var ro=class{constructor(){this.activeTargetIds=tw()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Tl=class{constructor(){this.Fo=new ro,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new ro,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var Al=class{xo(e){}shutdown(){}};var ip="ConnectivityMonitor",io=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){B(ip,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){B(ip,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Mi=null;function Sl(){return Mi===null?Mi=(function(){return 268435456+Math.round(2147483648*Math.random())})():Mi++,"0x"+Mi.toString(16)}var mc="RestConnection",$w={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Rl=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${r}`,this.Ko=this.databaseId.database===Wi?`project_id=${s}`:`project_id=${s}&database_id=${r}`}Wo(e,t,s,r,i){let a=Sl(),c=this.Go(e,t.toUriEncodedString());B(mc,`Sending RPC '${e}' ${a}:`,c,s);let u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,r,i);let{host:d}=new URL(c),f=Pt(d);return this.jo(e,c,u,s,f).then((g=>(B(mc,`Received RPC '${e}' ${a}: `,g),g)),(g=>{throw Ut(mc,`RPC '${e}' ${a} failed with error: `,g,"url: ",c,"request:",s),g}))}Jo(e,t,s,r,i,a){return this.Wo(e,t,s,r,i)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+rs})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((r,i)=>e[i]=r)),s&&s.headers.forEach(((r,i)=>e[i]=r))}Go(e,t){let s=$w[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}};var Pl=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var xe="WebChannelConnection",kl=class extends Rl{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,r,i){let a=Sl();return new Promise(((c,u)=>{let d=new lc;d.setWithCredentials(!0),d.listenOnce(uc.COMPLETE,(()=>{try{switch(d.getLastErrorCode()){case Xs.NO_ERROR:let g=d.getResponseJson();B(xe,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(g)),c(g);break;case Xs.TIMEOUT:B(xe,`RPC '${e}' ${a} timed out`),u(new U(D.DEADLINE_EXCEEDED,"Request time out"));break;case Xs.HTTP_ERROR:let _=d.getStatus();if(B(xe,`RPC '${e}' ${a} failed with status:`,_,"response text:",d.getResponseText()),_>0){let I=d.getResponseJson();Array.isArray(I)&&(I=I[0]);let N=I?.error;if(N&&N.status&&N.message){let C=(function(O){let k=O.toLowerCase().replace(/_/g,"-");return Object.values(D).indexOf(k)>=0?k:D.UNKNOWN})(N.status);u(new U(C,N.message))}else u(new U(D.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new U(D.UNAVAILABLE,"Connection failed."));break;default:W(9055,{c_:e,streamId:a,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{B(xe,`RPC '${e}' ${a} completed.`)}}));let f=JSON.stringify(r);B(xe,`RPC '${e}' ${a} sending request:`,r),d.send(t,"POST",f,s,15)}))}P_(e,t,s){let r=Sl(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=fc(),c=hc(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(u.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,s),u.encodeInitMessageHeaders=!0;let f=i.join("");B(xe,`Creating RPC '${e}' stream ${r}: ${f}`,u);let g=a.createWebChannel(f,u);this.T_(g);let _=!1,I=!1,N=new Pl({Ho:S=>{I?B(xe,`Not sending because RPC '${e}' stream ${r} is closed:`,S):(_||(B(xe,`Opening RPC '${e}' stream ${r} transport.`),g.open(),_=!0),B(xe,`RPC '${e}' stream ${r} sending:`,S),g.send(S))},Yo:()=>g.close()}),C=(S,O,k)=>{S.listen(O,(L=>{try{k(L)}catch($){setTimeout((()=>{throw $}),0)}}))};return C(g,Dn.EventType.OPEN,(()=>{I||(B(xe,`RPC '${e}' stream ${r} transport opened.`),N.s_())})),C(g,Dn.EventType.CLOSE,(()=>{I||(I=!0,B(xe,`RPC '${e}' stream ${r} transport closed`),N.__(),this.I_(g))})),C(g,Dn.EventType.ERROR,(S=>{I||(I=!0,Ut(xe,`RPC '${e}' stream ${r} transport errored. Name:`,S.name,"Message:",S.message),N.__(new U(D.UNAVAILABLE,"The operation could not be completed")))})),C(g,Dn.EventType.MESSAGE,(S=>{var O;if(!I){let k=S.data[0];re(!!k,16349);let L=k,$=L?.error||((O=L[0])===null||O===void 0?void 0:O.error);if($){B(xe,`RPC '${e}' stream ${r} received error:`,$);let J=$.status,j=(function(b){let E=pe[b];if(E!==void 0)return hm(E)})(J),T=$.message;j===void 0&&(j=D.INTERNAL,T="Unknown error status: "+J+" with message "+$.message),I=!0,N.__(new U(j,T)),g.close()}else B(xe,`RPC '${e}' stream ${r} received:`,k),N.a_(k)}})),C(c,dc.STAT_EVENT,(S=>{S.stat===Li.PROXY?B(xe,`RPC '${e}' stream ${r} detected buffering proxy`):S.stat===Li.NOPROXY&&B(xe,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{N.o_()}),0),N}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}};function gc(){return typeof document<"u"?document:null}function Ro(n){return new Jc(n,!0)}var oo=class{constructor(e,t,s=1e3,r=1.5,i=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=r,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),r=Math.max(0,t-s);r>0&&B("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,r,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var op="PersistentStream",ao=class{constructor(e,t,s,r,i,a,c,u){this.Fi=e,this.w_=s,this.S_=r,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new oo(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===D.RESOURCE_EXHAUSTED?(_t(t.toString()),_t("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===D.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,r])=>{this.b_===t&&this.W_(s,r)}),(s=>{e((()=>{let r=new U(D.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(r)}))}))}W_(e,t){let s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((r=>{s((()=>this.G_(r)))})),this.stream.onMessage((r=>{s((()=>++this.C_==1?this.j_(r):this.onNext(r)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return B(op,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(B(op,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},xl=class extends ao{constructor(e,t,s,r,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,r,a),this.serializer=i}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=mw(this.serializer,e),s=(function(i){if(!("targetChange"in i))return Q.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?Q.min():a.readTime?rt(a.readTime):Q.min()})(e);return this.listener.J_(t,s)}H_(e){let t={};t.database=el(this.serializer),t.addTarget=(function(i,a){let c,u=a.target;if(c=Fc(u)?{documents:_w(i,u)}:{query:vw(i,u).Vt},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=fm(i,a.resumeToken);let d=Yc(i,a.expectedCount);d!==null&&(c.expectedCount=d)}else if(a.snapshotVersion.compareTo(Q.min())>0){c.readTime=eo(i,a.snapshotVersion.toTimestamp());let d=Yc(i,a.expectedCount);d!==null&&(c.expectedCount=d)}return c})(this.serializer,e);let s=ww(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){let t={};t.database=el(this.serializer),t.removeTarget=e,this.k_(t)}},Cl=class extends ao{constructor(e,t,s,r,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,r,a),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return re(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,re(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){re(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=yw(e.writeResults,e.commitTime),s=rt(e.commitTime);return this.listener.ta(s,t)}na(){let e={};e.database=el(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map((s=>gw(this.serializer,s)))};this.k_(t)}};var Nl=class{},Dl=class extends Nl{constructor(e,t,s,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=r,this.ra=!1}ia(){if(this.ra)throw new U(D.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,a])=>this.connection.Wo(e,Xc(t,s),r,i,a))).catch((i=>{throw i.name==="FirebaseError"?(i.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new U(D.UNKNOWN,i.toString())}))}Jo(e,t,s,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Jo(e,Xc(t,s),r,a,c,i))).catch((a=>{throw a.name==="FirebaseError"?(a.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new U(D.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}},Ol=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(_t(t),this._a=!1):B("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var _n="RemoteStore",Ll=class{constructor(e,t,s,r,i){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((a=>{s.enqueueAndForget((async()=>{vn(this)&&(B(_n,"Restarting streams for network reachability change."),await(async function(u){let d=K(u);d.Ia.add(4),await _r(d),d.Aa.set("Unknown"),d.Ia.delete(4),await Po(d)})(this))}))})),this.Aa=new Ol(s,r)}};async function Po(n){if(vn(n))for(let e of n.da)await e(!0)}async function _r(n){for(let e of n.da)await e(!1)}function Em(n,e){let t=K(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),_u(t)?yu(t):as(t).x_()&&gu(t,e))}function mu(n,e){let t=K(n),s=as(t);t.Ta.delete(e),s.x_()&&Tm(t,e),t.Ta.size===0&&(s.x_()?s.B_():vn(t)&&t.Aa.set("Unknown"))}function gu(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Q.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}as(n).H_(e)}function Tm(n,e){n.Ra.$e(e),as(n).Y_(e)}function yu(n){n.Ra=new Qc({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),as(n).start(),n.Aa.aa()}function _u(n){return vn(n)&&!as(n).M_()&&n.Ta.size>0}function vn(n){return K(n).Ia.size===0}function Am(n){n.Ra=void 0}async function Mw(n){n.Aa.set("Online")}async function Fw(n){n.Ta.forEach(((e,t)=>{gu(n,e)}))}async function Uw(n,e){Am(n),_u(n)?(n.Aa.la(e),yu(n)):n.Aa.set("Unknown")}async function Bw(n,e,t){if(n.Aa.set("Online"),e instanceof Xi&&e.state===2&&e.cause)try{await(async function(r,i){let a=i.cause;for(let c of i.targetIds)r.Ta.has(c)&&(await r.remoteSyncer.rejectListen(c,a),r.Ta.delete(c),r.Ra.removeTarget(c))})(n,e)}catch(s){B(_n,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await co(n,s)}else if(e instanceof Fn?n.Ra.Ye(e):e instanceof Yi?n.Ra.it(e):n.Ra.et(e),!t.isEqual(Q.min()))try{let s=await Im(n.localStore);t.compareTo(s)>=0&&await(function(i,a){let c=i.Ra.Pt(a);return c.targetChanges.forEach(((u,d)=>{if(u.resumeToken.approximateByteSize()>0){let f=i.Ta.get(d);f&&i.Ta.set(d,f.withResumeToken(u.resumeToken,a))}})),c.targetMismatches.forEach(((u,d)=>{let f=i.Ta.get(u);if(!f)return;i.Ta.set(u,f.withResumeToken(Ce.EMPTY_BYTE_STRING,f.snapshotVersion)),Tm(i,u);let g=new dr(f.target,u,d,f.sequenceNumber);gu(i,g)})),i.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(s){B(_n,"Failed to raise snapshot:",s),await co(n,s)}}async function co(n,e,t){if(!os(e))throw e;n.Ia.add(1),await _r(n),n.Aa.set("Offline"),t||(t=()=>Im(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{B(_n,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Po(n)}))}function Sm(n,e){return e().catch((t=>co(n,t,e)))}async function ko(n){let e=K(n),t=jt(e),s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:ru;for(;jw(e);)try{let r=await Ow(e.localStore,s);if(r===null){e.Pa.length===0&&t.B_();break}s=r.batchId,qw(e,r)}catch(r){await co(e,r)}Rm(e)&&Pm(e)}function jw(n){return vn(n)&&n.Pa.length<10}function qw(n,e){n.Pa.push(e);let t=jt(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function Rm(n){return vn(n)&&!jt(n).M_()&&n.Pa.length>0}function Pm(n){jt(n).start()}async function zw(n){jt(n).na()}async function Gw(n){let e=jt(n);for(let t of n.Pa)e.X_(t.mutations)}async function Hw(n,e,t){let s=n.Pa.shift(),r=Gc.from(s,e,t);await Sm(n,(()=>n.remoteSyncer.applySuccessfulWrite(r))),await ko(n)}async function Ww(n,e){e&&jt(n).Z_&&await(async function(s,r){if((function(a){return cw(a)&&a!==D.ABORTED})(r.code)){let i=s.Pa.shift();jt(s).N_(),await Sm(s,(()=>s.remoteSyncer.rejectFailedWrite(i.batchId,r))),await ko(s)}})(n,e),Rm(n)&&Pm(n)}async function ap(n,e){let t=K(n);t.asyncQueue.verifyOperationInProgress(),B(_n,"RemoteStore received new credentials");let s=vn(t);t.Ia.add(3),await _r(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Po(t)}async function Kw(n,e){let t=K(n);e?(t.Ia.delete(2),await Po(t)):e||(t.Ia.add(2),await _r(t),t.Aa.set("Unknown"))}function as(n){return n.Va||(n.Va=(function(t,s,r){let i=K(t);return i.ia(),new xl(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:Mw.bind(null,n),e_:Fw.bind(null,n),n_:Uw.bind(null,n),J_:Bw.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),_u(n)?yu(n):n.Aa.set("Unknown")):(await n.Va.stop(),Am(n))}))),n.Va}function jt(n){return n.ma||(n.ma=(function(t,s,r){let i=K(t);return i.ia(),new Cl(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:zw.bind(null,n),n_:Ww.bind(null,n),ea:Gw.bind(null,n),ta:Hw.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await ko(n)):(await n.ma.stop(),n.Pa.length>0&&(B(_n,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}var Vl=class n{constructor(e,t,s,r,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new gt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,r,i){let a=Date.now()+s,c=new n(e,t,a,r,i);return c.start(s),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new U(D.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function vu(n,e){if(_t("AsyncQueue",`${e}: ${n}`),os(n))return new U(D.UNAVAILABLE,`${e}: ${n}`);throw n}var lo=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||G.comparator(t.key,s.key):(t,s)=>G.comparator(t.key,s.key),this.keyedMap=Zs(),this.sortedSet=new de(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){let r=t.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let s=new n;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}};var uo=class{constructor(){this.fa=new de(G.comparator)}track(e){let t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):W(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}},Zn=class n{constructor(e,t,s,r,i,a,c,u,d){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,t,s,r,i){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,lo.emptySet(t),a,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ao(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let r=0;r<t.length;r++)if(t[r].type!==s[r].type||!t[r].doc.isEqual(s[r].doc))return!1;return!0}};var $l=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}},Ml=class{constructor(){this.queries=cp(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){let r=K(t),i=r.queries;r.queries=cp(),i.forEach(((a,c)=>{for(let u of c.wa)u.onError(s)}))})(this,new U(D.ABORTED,"Firestore shutting down"))}};function cp(){return new wt((n=>em(n)),Ao)}async function Qw(n,e){let t=K(n),s=3,r=e.query,i=t.queries.get(r);i?!i.Sa()&&e.ba()&&(s=2):(i=new $l,s=e.ba()?0:1);try{switch(s){case 0:i.ya=await t.onListen(r,!0);break;case 1:i.ya=await t.onListen(r,!1);break;case 2:await t.onFirstRemoteStoreListen(r)}}catch(a){let c=vu(a,`Initialization of query '${Ln(e.query)}' failed`);return void e.onError(c)}t.queries.set(r,i),i.wa.push(e),e.va(t.onlineState),i.ya&&e.Ca(i.ya)&&bu(t)}async function Jw(n,e){let t=K(n),s=e.query,r=3,i=t.queries.get(s);if(i){let a=i.wa.indexOf(e);a>=0&&(i.wa.splice(a,1),i.wa.length===0?r=e.ba()?0:1:!i.Sa()&&e.ba()&&(r=2))}switch(r){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function Yw(n,e){let t=K(n),s=!1;for(let r of e){let i=r.query,a=t.queries.get(i);if(a){for(let c of a.wa)c.Ca(r)&&(s=!0);a.ya=r}}s&&bu(t)}function Xw(n,e,t){let s=K(n),r=s.queries.get(e);if(r)for(let i of r.wa)i.onError(t);s.queries.delete(e)}function bu(n){n.Da.forEach((e=>{e.next()}))}var Fl,lp;(lp=Fl||(Fl={})).Fa="default",lp.Cache="cache";var Ul=class{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){let s=[];for(let r of e.docChanges)r.type!==3&&s.push(r);e=new Zn(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Zn.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==Fl.Cache}};var ho=class{constructor(e){this.key=e}},fo=class{constructor(e){this.key=e}},Bl=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=Z(),this.mutatedKeys=Z(),this.Xa=tm(e),this.eu=new lo(this.Xa)}get tu(){return this.Ha}nu(e,t){let s=t?t.ru:new uo,r=t?t.eu:this.eu,i=t?t.mutatedKeys:this.mutatedKeys,a=r,c=!1,u=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,d=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((f,g)=>{let _=r.get(f),I=So(this.query,g)?g:null,N=!!_&&this.mutatedKeys.has(_.key),C=!!I&&(I.hasLocalMutations||this.mutatedKeys.has(I.key)&&I.hasCommittedMutations),S=!1;_&&I?_.data.isEqual(I.data)?N!==C&&(s.track({type:3,doc:I}),S=!0):this.iu(_,I)||(s.track({type:2,doc:I}),S=!0,(u&&this.Xa(I,u)>0||d&&this.Xa(I,d)<0)&&(c=!0)):!_&&I?(s.track({type:0,doc:I}),S=!0):_&&!I&&(s.track({type:1,doc:_}),S=!0,(u||d)&&(c=!0)),S&&(I?(a=a.add(I),i=C?i.add(f):i.delete(f)):(a=a.delete(f),i=i.delete(f)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let f=this.query.limitType==="F"?a.last():a.first();a=a.delete(f.key),i=i.delete(f.key),s.track({type:1,doc:f})}return{eu:a,ru:s,Ds:c,mutatedKeys:i}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,r){let i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let a=e.ru.pa();a.sort(((f,g)=>(function(I,N){let C=S=>{switch(S){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return W(20277,{At:S})}};return C(I)-C(N)})(f.type,g.type)||this.Xa(f.doc,g.doc))),this.su(s),r=r!=null&&r;let c=t&&!r?this.ou():[],u=this.Za.size===0&&this.current&&!r?1:0,d=u!==this.Ya;return this.Ya=u,a.length!==0||d?{snapshot:new Zn(this.query,e.eu,i,a,e.mutatedKeys,u===0,d,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new uo,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=Z(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));let t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new fo(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new ho(s))})),t}uu(e){this.Ha=e.qs,this.Za=Z();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Zn.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},wu="SyncEngine",jl=class{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}},ql=class{constructor(e){this.key=e,this.lu=!1}},zl=class{constructor(e,t,s,r,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new wt((c=>em(c)),Ao),this.Tu=new Map,this.Iu=new Set,this.du=new de(G.comparator),this.Eu=new Map,this.Au=new fr,this.Ru={},this.Vu=new Map,this.mu=hr.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function Zw(n,e,t=!0){let s=Om(n),r,i=s.Pu.get(e);return i?(s.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.cu()):r=await km(s,e,t,!0),r}async function eI(n,e){let t=Om(n);await km(t,e,!0,!1)}async function km(n,e,t,s){let r=await Lw(n.localStore,st(e)),i=r.targetId,a=n.sharedClientState.addLocalQueryTarget(i,t),c;return s&&(c=await tI(n,e,i,a==="current",r.resumeToken)),n.isPrimaryClient&&t&&Em(n.remoteStore,r),c}async function tI(n,e,t,s,r){n.gu=(g,_,I)=>(async function(C,S,O,k){let L=S.view.nu(O);L.Ds&&(L=await rp(C.localStore,S.query,!1).then((({documents:T})=>S.view.nu(T,L))));let $=k&&k.targetChanges.get(S.targetId),J=k&&k.targetMismatches.get(S.targetId)!=null,j=S.view.applyChanges(L,C.isPrimaryClient,$,J);return dp(C,S.targetId,j._u),j.snapshot})(n,g,_,I);let i=await rp(n.localStore,e,!0),a=new Bl(e,i.qs),c=a.nu(i.documents),u=ur.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",r),d=a.applyChanges(c,n.isPrimaryClient,u);dp(n,t,d._u);let f=new jl(e,t,a);return n.Pu.set(e,f),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),d.snapshot}async function nI(n,e,t){let s=K(n),r=s.Pu.get(e),i=s.Tu.get(r.targetId);if(i.length>1)return s.Tu.set(r.targetId,i.filter((a=>!Ao(a,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(r.targetId),s.sharedClientState.isActiveQueryTarget(r.targetId)||await El(s.localStore,r.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(r.targetId),t&&mu(s.remoteStore,r.targetId),Gl(s,r.targetId)})).catch(is)):(Gl(s,r.targetId),await El(s.localStore,r.targetId,!0))}async function sI(n,e){let t=K(n),s=t.Pu.get(e),r=t.Tu.get(s.targetId);t.isPrimaryClient&&r.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),mu(t.remoteStore,s.targetId))}async function rI(n,e,t){let s=dI(n);try{let r=await(function(a,c){let u=K(a),d=_e.now(),f=c.reduce(((I,N)=>I.add(N.key)),Z()),g,_;return u.persistence.runTransaction("Locally write mutations","readwrite",(I=>{let N=It(),C=Z();return u.Os.getEntries(I,f).next((S=>{N=S,N.forEach(((O,k)=>{k.isValidDocument()||(C=C.add(O))}))})).next((()=>u.localDocuments.getOverlayedDocuments(I,N))).next((S=>{g=S;let O=[];for(let k of c){let L=aw(k,g.get(k.key).overlayedDocument);L!=null&&O.push(new ot(k.key,L,Wp(L.value.mapValue),yt.exists(!0)))}return u.mutationQueue.addMutationBatch(I,d,O,c)})).next((S=>{_=S;let O=S.applyToLocalDocumentSet(g,C);return u.documentOverlayCache.saveOverlays(I,S.batchId,O)}))})).then((()=>({batchId:_.batchId,changes:sm(g)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),(function(a,c,u){let d=a.Ru[a.currentUser.toKey()];d||(d=new de(Y)),d=d.insert(c,u),a.Ru[a.currentUser.toKey()]=d})(s,r.batchId,t),await vr(s,r.changes),await ko(s.remoteStore)}catch(r){let i=vu(r,"Failed to persist write");t.reject(i)}}async function xm(n,e){let t=K(n);try{let s=await Nw(t.localStore,e);e.targetChanges.forEach(((r,i)=>{let a=t.Eu.get(i);a&&(re(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?a.lu=!0:r.modifiedDocuments.size>0?re(a.lu,14607):r.removedDocuments.size>0&&(re(a.lu,42227),a.lu=!1))})),await vr(t,s,e)}catch(s){await is(s)}}function up(n,e,t){let s=K(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){let r=[];s.Pu.forEach(((i,a)=>{let c=a.view.va(e);c.snapshot&&r.push(c.snapshot)})),(function(a,c){let u=K(a);u.onlineState=c;let d=!1;u.queries.forEach(((f,g)=>{for(let _ of g.wa)_.va(c)&&(d=!0)})),d&&bu(u)})(s.eventManager,e),r.length&&s.hu.J_(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function iI(n,e,t){let s=K(n);s.sharedClientState.updateQueryState(e,"rejected",t);let r=s.Eu.get(e),i=r&&r.key;if(i){let a=new de(G.comparator);a=a.insert(i,Ke.newNoDocument(i,Q.min()));let c=Z().add(i),u=new Ji(Q.min(),new Map,new de(Y),a,c);await xm(s,u),s.du=s.du.remove(i),s.Eu.delete(e),Iu(s)}else await El(s.localStore,e,!1).then((()=>Gl(s,e,t))).catch(is)}async function oI(n,e){let t=K(n),s=e.batch.batchId;try{let r=await Cw(t.localStore,e);Nm(t,s,null),Cm(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await vr(t,r)}catch(r){await is(r)}}async function aI(n,e,t){let s=K(n);try{let r=await(function(a,c){let u=K(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",(d=>{let f;return u.mutationQueue.lookupMutationBatch(d,c).next((g=>(re(g!==null,37113),f=g.keys(),u.mutationQueue.removeMutationBatch(d,g)))).next((()=>u.mutationQueue.performConsistencyCheck(d))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(d,f,c))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,f))).next((()=>u.localDocuments.getDocuments(d,f)))}))})(s.localStore,e);Nm(s,e,t),Cm(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await vr(s,r)}catch(r){await is(r)}}function Cm(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function Nm(n,e,t){let s=K(n),r=s.Ru[s.currentUser.toKey()];if(r){let i=r.get(e);i&&(t?i.reject(t):i.resolve(),r=r.remove(e)),s.Ru[s.currentUser.toKey()]=r}}function Gl(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||Dm(n,s)}))}function Dm(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(mu(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Iu(n))}function dp(n,e,t){for(let s of t)s instanceof ho?(n.Au.addReference(s.key,e),cI(n,s)):s instanceof fo?(B(wu,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||Dm(n,s.key)):W(19791,{yu:s})}function cI(n,e){let t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||(B(wu,"New document in limbo: "+t),n.Iu.add(s),Iu(n))}function Iu(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new G(le.fromString(e)),s=n.mu.next();n.Eu.set(s,new ql(t)),n.du=n.du.insert(t,s),Em(n.remoteStore,new dr(st(du(t.path)),s,"TargetPurposeLimboResolution",qn.ue))}}async function vr(n,e,t){let s=K(n),r=[],i=[],a=[];s.Pu.isEmpty()||(s.Pu.forEach(((c,u)=>{a.push(s.gu(u,e,t).then((d=>{var f;if((d||t)&&s.isPrimaryClient){let g=d?!d.fromCache:(f=t?.targetChanges.get(u.targetId))===null||f===void 0?void 0:f.current;s.sharedClientState.updateQueryState(u.targetId,g?"current":"not-current")}if(d){r.push(d);let g=vl.Es(u.targetId,d);i.push(g)}})))})),await Promise.all(a),s.hu.J_(r),await(async function(u,d){let f=K(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>V.forEach(d,(_=>V.forEach(_.Is,(I=>f.persistence.referenceDelegate.addReference(g,_.targetId,I))).next((()=>V.forEach(_.ds,(I=>f.persistence.referenceDelegate.removeReference(g,_.targetId,I)))))))))}catch(g){if(!os(g))throw g;B(pu,"Failed to update sequence numbers: "+g)}for(let g of d){let _=g.targetId;if(!g.fromCache){let I=f.Fs.get(_),N=I.snapshotVersion,C=I.withLastLimboFreeSnapshotVersion(N);f.Fs=f.Fs.insert(_,C)}}})(s.localStore,i))}async function lI(n,e){let t=K(n);if(!t.currentUser.isEqual(e)){B(wu,"User change. New user:",e.toKey());let s=await wm(t.localStore,e);t.currentUser=e,(function(i,a){i.Vu.forEach((c=>{c.forEach((u=>{u.reject(new U(D.CANCELLED,a))}))})),i.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await vr(t,s.Bs)}}function uI(n,e){let t=K(n),s=t.Eu.get(e);if(s&&s.lu)return Z().add(s.key);{let r=Z(),i=t.Tu.get(e);if(!i)return r;for(let a of i){let c=t.Pu.get(a);r=r.unionWith(c.view.tu)}return r}}function Om(n){let e=K(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=xm.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=uI.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=iI.bind(null,e),e.hu.J_=Yw.bind(null,e.eventManager),e.hu.pu=Xw.bind(null,e.eventManager),e}function dI(n){let e=K(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=oI.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=aI.bind(null,e),e}var es=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Ro(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return xw(this.persistence,new wl,e.initialUser,this.serializer)}Du(e){return new no(_l.Vi,this.serializer)}bu(e){return new Tl}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};es.provider={build:()=>new es};var Hl=class extends es{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){re(this.persistence.referenceDelegate instanceof so,46915);let s=this.persistence.referenceDelegate.garbageCollector;return new il(s,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?qe.withCacheSize(this.cacheSizeBytes):qe.DEFAULT;return new no((s=>so.Vi(s,t)),this.serializer)}};var pr=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>up(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=lI.bind(null,this.syncEngine),await Kw(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Ml})()}createDatastore(e){let t=Ro(e.databaseInfo.databaseId),s=(function(i){return new kl(i)})(e.databaseInfo);return(function(i,a,c,u){return new Dl(i,a,c,u)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,r,i,a,c){return new Ll(s,r,i,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>up(this.syncEngine,t,0)),(function(){return io.C()?new io:new Al})())}createSyncEngine(e,t){return(function(r,i,a,c,u,d,f){let g=new zl(r,i,a,c,u,d);return f&&(g.fu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(r){let i=K(r);B(_n,"RemoteStore shutting down."),i.Ia.add(5),await _r(i),i.Ea.shutdown(),i.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};pr.provider={build:()=>new pr};var Wl=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):_t("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};var qt="FirestoreClient",Kl=class{constructor(e,t,s,r,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=r,this.user=Ie.UNAUTHENTICATED,this.clientId=rr.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(s,(async a=>{B(qt,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(s,(a=>(B(qt,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new gt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let s=vu(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}};async function yc(n,e){n.asyncQueue.verifyOperationInProgress(),B(qt,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async r=>{s.isEqual(r)||(await wm(e.localStore,r),s=r)})),e.persistence.setDatabaseDeletedListener((()=>{Ut("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{B("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((r=>{Ut("Terminating Firestore due to IndexedDb database deletion failed",r)}))})),n._offlineComponents=e}async function hp(n,e){n.asyncQueue.verifyOperationInProgress();let t=await hI(n);B(qt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>ap(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,r)=>ap(e.remoteStore,r))),n._onlineComponents=e}async function hI(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){B(qt,"Using user provided OfflineComponentProvider");try{await yc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(r){return r.name==="FirebaseError"?r.code===D.FAILED_PRECONDITION||r.code===D.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(t))throw t;Ut("Error using user provided cache. Falling back to memory cache: "+t),await yc(n,new es)}}else B(qt,"Using default OfflineComponentProvider"),await yc(n,new Hl(void 0));return n._offlineComponents}async function Lm(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(B(qt,"Using user provided OnlineComponentProvider"),await hp(n,n._uninitializedComponentsProvider._online)):(B(qt,"Using default OnlineComponentProvider"),await hp(n,new pr))),n._onlineComponents}function fI(n){return Lm(n).then((e=>e.syncEngine))}async function fp(n){let e=await Lm(n),t=e.eventManager;return t.onListen=Zw.bind(null,e.syncEngine),t.onUnlisten=nI.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=eI.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=sI.bind(null,e.syncEngine),t}function Vm(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var pp=new Map;var $m="firestore.googleapis.com",mp=!0,po=class{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new U(D.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=$m,this.ssl=mp}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:mp;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=bm;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Rw)throw new U(D.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Ab("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Vm((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new U(D.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new U(D.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new U(D.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,r){return s.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},ts=class{constructor(e,t,s,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new po({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new U(D.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new U(D.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new po(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new _c;switch(s.type){case"firstParty":return new Ic(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new U(D.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let s=pp.get(t);s&&(B("ComponentProvider","Removing Datastore"),pp.delete(t),s.terminate())})(this),Promise.resolve()}};function pI(n,e,t,s={}){var r;n=Lt(n,ts);let i=Pt(e),a=n._getSettings(),c=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),u=`${e}:${t}`;i&&(Kr(`https://${u}`),Qr("Firestore",!0)),a.host!==$m&&a.host!==u&&Ut("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let d=Object.assign(Object.assign({},a),{host:u,ssl:i,emulatorOptions:s});if(!Xe(d,c)&&(n._setSettings(d),s.mockUserToken)){let f,g;if(typeof s.mockUserToken=="string")f=s.mockUserToken,g=Ie.MOCK_USER;else{f=nh(s.mockUserToken,(r=n._app)===null||r===void 0?void 0:r.options.projectId);let _=s.mockUserToken.sub||s.mockUserToken.user_id;if(!_)throw new U(D.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new Ie(_)}n._authCredentials=new vc(new ji(f,g))}}var ns=class n{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Ae=class n{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Vt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(yr(t,n._jsonSchema))return new n(e,s||null,new G(le.fromString(t.referencePath)))}};Ae._jsonSchemaVersion="firestore/documentReference/1.0",Ae._jsonSchema={type:ye("string",Ae._jsonSchemaVersion),referencePath:ye("string")};var Vt=class n extends ns{constructor(e,t,s){super(e,t,du(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ae(this.firestore,null,new G(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function br(n,e,...t){if(n=fe(n),Ep("collection","path",e),n instanceof ts){let s=le.fromString(e,...t);return Nf(s),new Vt(n,null,s)}{if(!(n instanceof Ae||n instanceof Vt))throw new U(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(le.fromString(e,...t));return Nf(s),new Vt(n.firestore,null,s)}}function wr(n,e,...t){if(n=fe(n),arguments.length===1&&(e=rr.newId()),Ep("doc","path",e),n instanceof ts){let s=le.fromString(e,...t);return Cf(s),new Ae(n,null,new G(s))}{if(!(n instanceof Ae||n instanceof Vt))throw new U(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(le.fromString(e,...t));return Cf(s),new Ae(n.firestore,n instanceof Vt?n.converter:null,new G(s))}}var gp="AsyncQueue",mo=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new oo(this,"async_queue_retry"),this.oc=()=>{let s=gc();s&&B(gp,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;let t=gc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=gc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));let t=new gt;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!os(e))throw e;B(gp,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){let t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,_t("INTERNAL UNHANDLED ERROR: ",yp(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let r=Vl.createAndSchedule(this,e,t,s,(i=>this.lc(i)));return this.ec.push(r),r}ac(){this.tc&&W(47125,{hc:yp(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function yp(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function _p(n){return(function(t,s){if(typeof t!="object"||t===null)return!1;let r=t;for(let i of s)if(i in r&&typeof r[i]=="function")return!0;return!1})(n,["next","error","complete"])}var zt=class extends ts{constructor(e,t,s,r){super(e,t,s,r),this.type="firestore",this._queue=new mo,this._persistenceKey=r?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new mo(e),this._firestoreClient=void 0,await e}}};function Mm(n,e){let t=typeof n=="object"?n:Zr(),s=typeof n=="string"?n:e||Wi,r=Os(t,"firestore").getImmediate({identifier:s});if(!r._initialized){let i=th("firestore");i&&pI(r,...i)}return r}function Fm(n){if(n._terminated)throw new U(D.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||mI(n),n._firestoreClient}function mI(n){var e,t,s;let r=n._freezeSettings(),i=(function(c,u,d,f){return new Rc(c,u,d,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Vm(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,r);n._componentsProvider||!((t=r.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=r.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:r.localCache._offlineComponentProvider,_online:r.localCache._onlineComponentProvider}),n._firestoreClient=new Kl(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(c){let u=c?._online.build();return{_offline:c?._offline.build(u),_online:u}})(n._componentsProvider))}var $t=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(Ce.fromBase64String(e))}catch(t){throw new U(D.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(Ce.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(yr(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};$t._jsonSchemaVersion="firestore/bytes/1.0",$t._jsonSchema={type:ye("string",$t._jsonSchemaVersion),bytes:ye("string")};var ss=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new U(D.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Me(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var mr=class{constructor(e){this._methodName=e}};var Mt=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new U(D.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new U(D.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Y(this._lat,e._lat)||Y(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(yr(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Mt._jsonSchemaVersion="firestore/geoPoint/1.0",Mt._jsonSchema={type:ye("string",Mt._jsonSchemaVersion),latitude:ye("number"),longitude:ye("number")};var Ft=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,r){if(s.length!==r.length)return!1;for(let i=0;i<s.length;++i)if(s[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(yr(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new U(D.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Ft._jsonSchemaVersion="firestore/vectorValue/1.0",Ft._jsonSchema={type:ye("string",Ft._jsonSchemaVersion),vectorValues:ye("object")};var gI=/^__.*__$/,Ql=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new ot(e,this.data,this.fieldMask,t,this.fieldTransforms):new yn(e,this.data,t,this.fieldTransforms)}},go=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return new ot(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function Um(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw W(40011,{Ec:n})}}var Jl=class n{constructor(e,t,s,r,i,a){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=r,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.fc(e),r}gc(e){var t;let s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.Ac(),r}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return _o(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Um(this.Ec)&&gI.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},Yl=class{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||Ro(e)}Dc(e,t,s,r=!1){return new Jl({Ec:e,methodName:t,bc:s,path:Me.emptyPath(),mc:!1,Sc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Eu(n){let e=n._freezeSettings(),t=Ro(n._databaseId);return new Yl(n._databaseId,!!e.ignoreUndefinedProperties,t)}function yI(n,e,t,s,r,i={}){let a=n.Dc(i.merge||i.mergeFields?2:0,e,t,r);Tu("Data must be an object, but it was:",a,s);let c=Bm(s,a),u,d;if(i.merge)u=new ze(a.fieldMask),d=a.fieldTransforms;else if(i.mergeFields){let f=[];for(let g of i.mergeFields){let _=Xl(e,g,t);if(!a.contains(_))throw new U(D.INVALID_ARGUMENT,`Field '${_}' is specified in your field mask but missing from your input data.`);qm(f,_)||f.push(_)}u=new ze(f),d=a.fieldTransforms.filter((g=>u.covers(g.field)))}else u=null,d=a.fieldTransforms;return new Ql(new $e(c),u,d)}var yo=class n extends mr{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function _I(n,e,t,s){let r=n.Dc(1,e,t);Tu("Data must be an object, but it was:",r,s);let i=[],a=$e.empty();Gt(s,((u,d)=>{let f=Au(e,u,t);d=fe(d);let g=r.gc(f);if(d instanceof yo)i.push(f);else{let _=Ir(d,g);_!=null&&(i.push(f),a.set(f,_))}}));let c=new ze(i);return new go(a,c,r.fieldTransforms)}function vI(n,e,t,s,r,i){let a=n.Dc(1,e,t),c=[Xl(e,s,t)],u=[r];if(i.length%2!=0)throw new U(D.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let _=0;_<i.length;_+=2)c.push(Xl(e,i[_])),u.push(i[_+1]);let d=[],f=$e.empty();for(let _=c.length-1;_>=0;--_)if(!qm(d,c[_])){let I=c[_],N=u[_];N=fe(N);let C=a.gc(I);if(N instanceof yo)d.push(I);else{let S=Ir(N,C);S!=null&&(d.push(I),f.set(I,S))}}let g=new ze(d);return new go(f,g,a.fieldTransforms)}function bI(n,e,t,s=!1){return Ir(t,n.Dc(s?4:3,e))}function Ir(n,e){if(jm(n=fe(n)))return Tu("Unsupported field value:",e,n),Bm(n,e);if(n instanceof mr)return(function(s,r){if(!Um(r.Ec))throw r.wc(`${s._methodName}() can only be used with update() and set()`);if(!r.path)throw r.wc(`${s._methodName}() is not currently supported inside arrays`);let i=s._toFieldTransform(r);i&&r.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,r){let i=[],a=0;for(let c of s){let u=Ir(c,r.yc(a));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),a++}return{arrayValue:{values:i}}})(n,e)}return(function(s,r){if((s=fe(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return nw(r.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let i=_e.fromDate(s);return{timestampValue:eo(r.serializer,i)}}if(s instanceof _e){let i=new _e(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:eo(r.serializer,i)}}if(s instanceof Mt)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof $t)return{bytesValue:fm(r.serializer,s._byteString)};if(s instanceof Ae){let i=r.databaseId,a=s.firestore._databaseId;if(!a.isEqual(i))throw r.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:fu(s.firestore._databaseId||r.databaseId,s._key.path)}}if(s instanceof Ft)return(function(a,c){return{mapValue:{fields:{[ou]:{stringValue:au},[zn]:{arrayValue:{values:a.toArray().map((d=>{if(typeof d!="number")throw c.wc("VectorValues must only contain numeric values.");return hu(c.serializer,d)}))}}}}}})(s,r);throw r.wc(`Unsupported field value: ${Io(s)}`)})(n,e)}function Bm(n,e){let t={};return Fp(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Gt(n,((s,r)=>{let i=Ir(r,e.Vc(s));i!=null&&(t[s]=i)})),{mapValue:{fields:t}}}function jm(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof _e||n instanceof Mt||n instanceof $t||n instanceof Ae||n instanceof mr||n instanceof Ft)}function Tu(n,e,t){if(!jm(t)||!Tp(t)){let s=Io(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function Xl(n,e,t){if((e=fe(e))instanceof ss)return e._internalPath;if(typeof e=="string")return Au(n,e);throw _o("Field path arguments must be of type string or ",n,!1,void 0,t)}var wI=new RegExp("[~\\*/\\[\\]]");function Au(n,e,t){if(e.search(wI)>=0)throw _o(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new ss(...e.split("."))._internalPath}catch{throw _o(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function _o(n,e,t,s,r){let i=s&&!s.isEmpty(),a=r!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||a)&&(u+=" (found",i&&(u+=` in field ${s}`),a&&(u+=` in document ${r}`),u+=")"),new U(D.INVALID_ARGUMENT,c+n+u)}function qm(n,e){return n.some((t=>t.isEqual(e)))}var vo=class{constructor(e,t,s,r,i){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Ae(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Zl(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Su("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Zl=class extends vo{data(){return super.data()}};function Su(n,e){return typeof e=="string"?Au(n,e):e instanceof ss?e._internalPath:e._delegate._internalPath}function II(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new U(D.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var gr=class{},eu=class extends gr{};function Ru(n,e,...t){let s=[];e instanceof gr&&s.push(e),s=s.concat(t),(function(i){let a=i.filter((u=>u instanceof tu)).length,c=i.filter((u=>u instanceof bo)).length;if(a>1||a>0&&c>0)throw new U(D.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(let r of s)n=r._apply(n);return n}var bo=class n extends eu{constructor(e,t,s){super(),this._field=e,this._op=t,this._value=s,this.type="where"}static _create(e,t,s){return new n(e,t,s)}_apply(e){let t=this._parse(e);return zm(e._query,t),new ns(e.firestore,e.converter,Uc(e._query,t))}_parse(e){let t=Eu(e.firestore);return(function(i,a,c,u,d,f,g){let _;if(d.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new U(D.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){bp(g,f);let N=[];for(let C of g)N.push(vp(u,i,C));_={arrayValue:{values:N}}}else _=vp(u,i,g)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||bp(g,f),_=bI(c,a,g,f==="in"||f==="not-in");return ge.create(d,f,_)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Pu(n,e,t){let s=e,r=Su("where",n);return bo._create(r,s,t)}var tu=class n extends gr{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((s=>s._parse(e))).filter((s=>s.getFilters().length>0));return t.length===1?t[0]:Qe.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(r,i){let a=r,c=i.getFlattenedFilters();for(let u of c)zm(a,u),a=Uc(a,u)})(e._query,t),new ns(e.firestore,e.converter,Uc(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function vp(n,e,t){if(typeof(t=fe(t))=="string"){if(t==="")throw new U(D.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Zp(e)&&t.indexOf("/")!==-1)throw new U(D.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let s=e.path.child(le.fromString(t));if(!G.isDocumentKey(s))throw new U(D.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return Ff(n,new G(s))}if(t instanceof Ae)return Ff(n,t._key);throw new U(D.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Io(t)}.`)}function bp(n,e){if(!Array.isArray(n)||n.length===0)throw new U(D.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function zm(n,e){let t=(function(r,i){for(let a of r)for(let c of a.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new U(D.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new U(D.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var nu=class{convertValue(e,t="none"){switch(Bt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ce(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(bt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw W(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let s={};return Gt(e,((r,i)=>{s[r]=this.convertValue(i,t)})),s}convertVectorValue(e){var t,s,r;let i=(r=(s=(t=e.fields)===null||t===void 0?void 0:t[zn].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.map((a=>ce(a.doubleValue)));return new Ft(i)}convertGeoPoint(e){return new Mt(ce(e.latitude),ce(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let s=To(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(ar(e));default:return null}}convertTimestamp(e){let t=vt(e);return new _e(t.seconds,t.nanos)}convertDocumentKey(e,t){let s=le.fromString(e);re(vm(s),9688,{name:e});let r=new Ki(s.get(1),s.get(3)),i=new G(s.popFirst(5));return r.isEqual(t)||_t(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};function EI(n,e,t){let s;return s=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,s}var un=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},dn=class n extends vo{constructor(e,t,s,r,i,a){super(e,t,s,r,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Un(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let s=this._document.data.field(Su("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new U(D.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};dn._jsonSchemaVersion="firestore/documentSnapshot/1.0",dn._jsonSchema={type:ye("string",dn._jsonSchemaVersion),bundleSource:ye("string","DocumentSnapshot"),bundleName:ye("string"),bundle:ye("string")};var Un=class extends dn{data(e={}){return super.data(e)}},Bn=class n{constructor(e,t,s,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new un(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new Un(this._firestore,this._userDataWriter,s.key,s,new un(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new U(D.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let a=0;return r._snapshot.docChanges.map((c=>{let u=new Un(r._firestore,r._userDataWriter,c.doc.key,c.doc,new un(r._snapshot.mutatedKeys.has(c.doc.key),r._snapshot.fromCache),r.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=r._snapshot.oldDocs;return r._snapshot.docChanges.filter((c=>i||c.type!==3)).map((c=>{let u=new Un(r._firestore,r._userDataWriter,c.doc.key,c.doc,new un(r._snapshot.mutatedKeys.has(c.doc.key),r._snapshot.fromCache),r.query.converter),d=-1,f=-1;return c.type!==0&&(d=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),f=a.indexOf(c.doc.key)),{type:TI(c.type),doc:u,oldIndex:d,newIndex:f}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new U(D.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=rr.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],s=[],r=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),s.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function TI(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return W(61501,{type:n})}}Bn._jsonSchemaVersion="firestore/querySnapshot/1.0",Bn._jsonSchema={type:ye("string",Bn._jsonSchemaVersion),bundleSource:ye("string","QuerySnapshot"),bundleName:ye("string"),bundle:ye("string")};var wo=class extends nu{constructor(e){super(),this.firestore=e}convertBytes(e){return new $t(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ae(this.firestore,null,t)}};function Gm(n,e,t,...s){n=Lt(n,Ae);let r=Lt(n.firestore,zt),i=Eu(r),a;return a=typeof(e=fe(e))=="string"||e instanceof ss?vI(i,"updateDoc",n._key,e,t,s):_I(i,"updateDoc",n._key,e),Nu(r,[a.toMutation(n._key,yt.exists(!0))])}function ku(n){return Nu(Lt(n.firestore,zt),[new lr(n._key,yt.none())])}function xu(n,e){let t=Lt(n.firestore,zt),s=wr(n),r=EI(n.converter,e);return Nu(t,[yI(Eu(n.firestore),"addDoc",s._key,r,n.converter!==null,{}).toMutation(s._key,yt.exists(!1))]).then((()=>s))}function Cu(n,...e){var t,s,r;n=fe(n);let i={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||_p(e[a])||(i=e[a++]);let c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(_p(e[a])){let g=e[a];e[a]=(t=g.next)===null||t===void 0?void 0:t.bind(g),e[a+1]=(s=g.error)===null||s===void 0?void 0:s.bind(g),e[a+2]=(r=g.complete)===null||r===void 0?void 0:r.bind(g)}let u,d,f;if(n instanceof Ae)d=Lt(n.firestore,zt),f=du(n._key.path),u={next:g=>{e[a]&&e[a](AI(d,n,g))},error:e[a+1],complete:e[a+2]};else{let g=Lt(n,ns);d=Lt(g.firestore,zt),f=g._query;let _=new wo(d);u={next:I=>{e[a]&&e[a](new Bn(d,_,g,I))},error:e[a+1],complete:e[a+2]},II(n._query)}return(function(_,I,N,C){let S=new Wl(C),O=new Ul(I,S,N);return _.asyncQueue.enqueueAndForget((async()=>Qw(await fp(_),O))),()=>{S.Ou(),_.asyncQueue.enqueueAndForget((async()=>Jw(await fp(_),O)))}})(Fm(d),f,c,u)}function Nu(n,e){return(function(s,r){let i=new gt;return s.asyncQueue.enqueueAndForget((async()=>rI(await fI(s),r,i))),i.promise})(Fm(n),e)}function AI(n,e,t){let s=t.docs.get(e._key),r=new wo(n);return new dn(n,r,e._key,s,new un(t.hasPendingWrites,t.fromCache),e.converter)}(function(e,t=!0){(function(r){rs=r})(Nt),Ct(new Be("firestore",((s,{instanceIdentifier:r,options:i})=>{let a=s.getProvider("app").getImmediate(),c=new zt(new bc(s.getProvider("auth-internal")),new Ec(a,s.getProvider("app-check-internal")),(function(d,f){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new U(D.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ki(d.options.projectId,f)})(a,r),a);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c}),"PUBLIC").setMultipleInstances(!0)),He(Rf,Pf,e),He(Rf,Pf,"esm2017")})();var Du={apiKey:"AIzaSyA4xqPpLmVWDmozxSEiXi8CRpNlQW_c4PQ",appId:"1:639999146694:web:6017805d70549227c5f5c7",authDomain:"inner-tube-94flp.firebaseapp.com",messagingSenderId:"639999146694",projectId:"inner-tube-94flp",projectNumber:"639999146694",storageBucket:"inner-tube-94flp.firebasestorage.app",version:"2",firestoreDatabaseId:"quant-terminal-db"};function Hm(){let n=new URL(window.location.href);return n.hostname==="127.0.0.1"?(n.hostname="localhost",window.location.replace(n.toString()),!0):!1}var Wm=Ra(Du),bn=Mm(Wm,Du.firestoreDatabaseId),Et=ac(Wm),wn={CREATE:"create",UPDATE:"update",DELETE:"delete",LIST:"list",GET:"get",WRITE:"write"};function In(n,e,t){let s=Et.currentUser,r={error:n instanceof Error?n.message:String(n),operationType:e,path:t,authInfo:{userId:s?.uid||null,email:s?.email||null,emailVerified:s?.emailVerified??null,isAnonymous:s?.isAnonymous??null,tenantId:s?.tenantId||null,providerInfo:s?.providerData?.map(i=>({providerId:i.providerId,email:i.email}))||[]}};throw console.error("Firestore Error: ",JSON.stringify(r)),new Error(JSON.stringify(r))}async function Km(){let n=new sn;return n.setCustomParameters({prompt:"select_account"}),oc(Et,n)}async function Qm(){return sc(Et)}function Jm(n){return nc(Et,n)}async function Ou(){let n=Et.currentUser;return n?{Authorization:`Bearer ${await n.getIdToken()}`}:{}}function Ym(){try{return window.self!==window.top}catch{return!0}}function Xm(n){let e=n?.code||"";return["auth/popup-blocked","auth/popup-closed-by-user","auth/cancelled-popup-request","auth/unauthorized-domain"].includes(e)}function Zm(n,e,t){let s=Ru(br(bn,"watchlist"),Pu("ownerId","==",n));return Cu(s,r=>{let i=r.docs.map(a=>({id:a.id,...a.data()})).sort((a,c)=>String(c.updatedAt||"").localeCompare(String(a.updatedAt||"")));e(i)},r=>{try{In(r,wn.LIST,"watchlist")}catch(i){t?.(i)}})}function eg(n,e,t){let s=Ru(br(bn,"notes"),Pu("ownerId","==",n));return Cu(s,r=>{let i=r.docs.map(a=>({id:a.id,...a.data()})).sort((a,c)=>String(c.tradeDate||"").localeCompare(String(a.tradeDate||""))||String(c.updatedAt||"").localeCompare(String(a.updatedAt||"")));e(i)},r=>{try{In(r,wn.LIST,"notes")}catch(i){t?.(i)}})}async function cs(n){let e=Et.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),s={ownerId:e.uid,code:String(n.code||"").trim().slice(0,20),name:String(n.name||"").trim().slice(0,60),sector:String(n.sector||"").trim().slice(0,60),entryPlan:String(n.entryPlan||"").trim().slice(0,300),stopLoss:String(n.stopLoss||"").trim().slice(0,200),positionPlan:String(n.positionPlan||"").trim().slice(0,80),status:["watching","holding","exited","skipped"].includes(n.status)?n.status:"watching",note:String(n.note||"").trim().slice(0,600),createdAt:t,updatedAt:t};try{return await xu(br(bn,"watchlist"),s)}catch(r){In(r,wn.CREATE,"watchlist")}}async function Lu(n,e){let t=new Date().toISOString(),s={...e.sector!==void 0?{sector:String(e.sector).trim().slice(0,60)}:{},...e.entryPlan!==void 0?{entryPlan:String(e.entryPlan).trim().slice(0,300)}:{},...e.stopLoss!==void 0?{stopLoss:String(e.stopLoss).trim().slice(0,200)}:{},...e.positionPlan!==void 0?{positionPlan:String(e.positionPlan).trim().slice(0,80)}:{},...e.status!==void 0&&["watching","holding","exited","skipped"].includes(e.status)?{status:e.status}:{},...e.note!==void 0?{note:String(e.note).trim().slice(0,600)}:{},updatedAt:t};try{return await Gm(wr(bn,"watchlist",n),s)}catch(r){In(r,wn.UPDATE,`watchlist/${n}`)}}async function tg(n){try{return await ku(wr(bn,"watchlist",n))}catch(e){In(e,wn.DELETE,`watchlist/${n}`)}}async function ng(n){let e=Et.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),s=Math.min(100,Math.max(0,Math.round(Number(n.moodScore)||50))),r={ownerId:e.uid,tradeDate:String(n.tradeDate||"").trim().slice(0,10),title:String(n.title||"").trim().slice(0,120),content:String(n.content||"").trim().slice(0,3e3),discipline:["followed","partial","violated"].includes(n.discipline)?n.discipline:"followed",moodScore:s,createdAt:t,updatedAt:t};try{return await xu(br(bn,"notes"),r)}catch(i){In(i,wn.CREATE,"notes")}}async function sg(n){try{return await ku(wr(bn,"notes",n))}catch(e){In(e,wn.DELETE,`notes/${n}`)}}if(Hm())throw new Error("Redirecting to localhost for authentication");var y={tab:"fupan",snapshot:null,latestSnapshot:null,fupanla:null,fupanSub:"market",fupanMarketMode:"tianti",fupanHighlightMode:"highlights",fupanPoolMode:"zb",clsFundDays:"d1",clsFeedFilter:"all",clsFeedQuery:"",fupanLhbMode:"matrix",fupanLhbCat:"all",lhbStockSort:{col:"net_amt",dir:"desc"},lhbRangeDays:5,lhbRangeData:null,lhbRangeLoading:!1,lhbRangeSort:"days",historyLhbData:null,historyPoolsData:null,lhbModal:{code:null,date:null,data:null,loading:!1},selectedLhbStock:null,fupanDrawdownSort:"dd",fupanThemeFilter:null,fupanReasonQuery:"",selectedFupanStock:null,activeHistoryDate:null,selectedLadderStock:null,selectedFocusCode:null,confirmDeleteKey:null,confirmDeleteTimer:null,user:null,profile:null,proData:null,watchlist:[],notes:[],unsubWatchlist:null,unsubNotes:null,calc:{name:"\u8363\u8054\u79D1\u6280",close:12.6,ret10:90.91,ret30:85.29,limitPct:10},charts:{},theme:localStorage.getItem("qt_theme")||"dark"},xo={watching:{label:"\u89C2\u5BDF\u4E2D",cls:"badge-accent"},holding:{label:"\u5DF2\u4ECB\u5165",cls:"badge-up"},exited:{label:"\u5DF2\u6B62\u76C8/\u51FA",cls:"badge-down"},skipped:{label:"\u5DF2\u653E\u5F03",cls:"badge-neutral"}},Uu={followed:{label:"\u4E25\u683C\u9075\u5B88",cls:"badge-down"},partial:{label:"\u57FA\u672C\u9075\u5B88",cls:"badge-warn"},violated:{label:"\u8FDD\u80CC\u7EAA\u5F8B",cls:"badge-up"}},Tr={free:{label:"\u4F53\u9A8C\u7248",cls:"badge-neutral"},standard:{label:"\u6807\u51C6\u4F1A\u5458",cls:"badge-accent"},vip:{label:"VIP \u4F1A\u5458",cls:"badge-up"}};function p(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function z(n,e=2800){let t=document.getElementById("toast");t&&(t.textContent=n,t.classList.remove("hidden"),clearTimeout(z._timer),z._timer=setTimeout(()=>t.classList.add("hidden"),e))}function rg(n){let e=document.getElementById("popup-fallback-banner"),t=document.getElementById("popup-fallback-text"),s=document.getElementById("open-browser-link");!e||!s||(n&&t&&(t.textContent=n),s.href=window.location.href,e.classList.remove("hidden"))}function RI(){document.getElementById("popup-fallback-banner")?.classList.add("hidden")}function ig(n){y.theme=n==="light"?"light":"dark",document.documentElement.setAttribute("data-theme",y.theme),localStorage.setItem("qt_theme",y.theme);let e=document.getElementById("theme-toggle");e&&(e.textContent=y.theme==="dark"?"\u2600":"\u263E");let t=document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",y.theme==="dark"?"#09090b":"#f4f4f5"),Oo()}function se(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}function hs(n){if(y.charts[n]){try{y.charts[n].dispose()}catch{}delete y.charts[n]}}function Sr(n){if(!n)return"--:--";let e=new Date(Number(n)*1e3);return Number.isNaN(e.getTime())?"--:--":e.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:!1,timeZone:"Asia/Shanghai"})}function mg(n,e){return n==="danger"?`<span class="badge badge-up">${p(e||"\u6781\u5EA6\u5371\u9669")}</span>`:n==="warn"||n==="warning"?`<span class="badge badge-warn">${p(e||"\u8B66\u6212\u9632\u65AD\u677F")}</span>`:`<span class="badge badge-down">${p(e||"\u5B89\u5168\u57AB\u5145\u88D5")}</span>`}async function ps(){Ym()&&rg("\u68C0\u6D4B\u5230\u5904\u4E8E\u5185\u5D4C\u9884\u89C8\u7A97\u53E3\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002");try{return await Km(),RI(),z("\u5DF2\u767B\u5F55 Google \u8D26\u53F7"),!0}catch(n){if(console.warn("Google \u767B\u5F55\u5F02\u5E38:",n),Xm(n)){let t=(n?.code||"")==="auth/unauthorized-domain"?"\u5F53\u524D\u57DF\u540D\u767B\u5F55\u6388\u6743\u6B63\u5728\u751F\u6548\u4E2D\uFF08\u7EA6\u9700 1 \u5206\u949F\uFF09\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u6216\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u7A97\u53E3\u6253\u5F00\u3002":"\u767B\u5F55\u5F39\u7A97\u88AB\u62E6\u622A\u6216\u5DF2\u5173\u95ED\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002";rg(t),z(t,4200)}else z(`\u767B\u5F55\u5931\u8D25\uFF1A${n?.message||"\u8BF7\u7A0D\u540E\u91CD\u8BD5"}`,3500);return!1}}async function En(){return Et.currentUser?!0:ps()}function Bu(){let n=document.getElementById("auth-btn");if(n)if(y.user){let e=Tr[y.profile?.tier||"free"]||Tr.free,t=(y.user.displayName||y.user.email||"\u5DF2\u767B\u5F55").slice(0,8);n.classList.add("signed-in"),n.textContent=`${t} \xB7 ${e.label}`}else n.classList.remove("signed-in"),n.textContent="Google \u767B\u5F55"}function gg(n){return n==="github-pages"?"\u6700\u65B0\u5B9E\u65F6\u6E90":n==="cloud"?"\u4E91\u7AEF\u540C\u6B65":"\u5185\u7F6E\u57FA\u51C6"}function PI(){let n=document.getElementById("history-mode-banner"),e=document.getElementById("history-mode-text");!n||!e||(y.activeHistoryDate?(e.textContent=`\u6B63\u5728\u56DE\u770B\u5386\u53F2\u4EA4\u6613\u65E5 ${y.activeHistoryDate}\uFF08\u590D\u76D8\u65F6\u5149\u673A\u6A21\u5F0F\uFF0C\u89C2\u5BDF\u6C60\u4E0E\u7B14\u8BB0\u4ECD\u4E3A\u60A8\u5F53\u524D\u8D26\u6237\u6570\u636E\uFF09`,n.classList.remove("hidden")):n.classList.add("hidden"))}function kI(n){let e=Number(n)||0;return e<=0?"--":e>=1e8?`${(e/1e8).toFixed(2)}\u4EBF`:`${Math.round(e/1e4)}\u4E07`}function og(n){let e=n?.mood||{},t=Array.isArray(e.tianti_stocks)?e.tianti_stocks:[],s=new Map;t.forEach(a=>{let c=a.plate_name||a.sector||"\u5176\u4ED6";s.has(c)||s.set(c,{name:c,count:0,amount_yi:0,codes:[]});let u=s.get(c);u.count+=1,u.codes.push(String(a.code||""))});let r=[...s.values()].sort((a,c)=>c.count-a.count).slice(0,6),i=new Map;return r.forEach((a,c)=>a.codes.forEach(u=>i.set(u,{name:a.name,idx:c}))),{source:y.activeHistoryDate?"history-snapshot":"bundle-fallback",date:n?.meta?.report_date||"",market_stats:{up_count:Number(e.up_count)||0,down_count:Number(e.down_count)||0,zt_count:Number(e.zt_count)||t.length,dt_count:Number(e.dt_count)||0,broken_ratio:Number(e.broken_ratio)||0,yesterday_zt_perf:Number(e.yesterday_zt_perf)||0},theme_summary:r,ladder_stocks:t.map(a=>{let c=String(a.code||""),u=i.get(c),d=!!a.is_first_board;return{code:c,symbol:a.symbol||c,name:a.name||"",height:Number(a.height)||1,time_sec:Number(a.first_limit_time)||0,time_label:d?"\u4E00\u5B57":Sr(a.first_limit_time),is_one_word:d,plate_name:a.plate_name||a.sector||"",theme_name:u?.name||a.plate_name||"\u5176\u4ED6",theme_idx:u?u.idx:5,float_yi:kI(a.float_market_val),order_yi:"--",limit_reason:a.limit_reason||""}}),plate_reasons:[],panmian_highlights:(e.panmian_events||[]).map(a=>({time_sec:Number(a.time_sec)||0,time_label:Sr(a.time_sec),tag_name:a.tag_name||"\u5F02\u52A8",tag_type:Number(a.tag_type)||1,plate_name:a.plate_name||"",detail:a.detail||"",stocks:a.stocks||[]})),abnormal:n?.dingpan_lite?.abnormal||null,dist_bins:e.distribution_bins||{}}}function xI(){return y.activeHistoryDate?{...og(y.snapshot),lhb:y.historyLhbData||null,pools:y.historyPoolsData||null}:y.fupanla?{...y.fupanla,abnormal:y.fupanla.abnormal||y.snapshot?.dingpan_lite?.abnormal||null,dist_bins:y.fupanla.dist_bins||y.snapshot?.mood?.distribution_bins||{}}:og(y.snapshot)}function No(n,e=!1){y.snapshot=n,y.selectedLadderStock=null,y.selectedFupanStock=null;let t=n.meta||{},s=document.getElementById("header-date");if(s){let a=e?"\u5386\u53F2\u56DE\u653E":gg(n.source),c=!e&&t.stale_warning?` \xB7 \u6EDE\u540E${t.stale_days}\u5929`:"";s.textContent=`${t.report_date||"--"} \u2192 ${t.target_date||"--"} \xB7 ${a}${c}`}let r=n.strategy?.abnormal_radar||[];if(r.length>0){let a=r[0];y.calc={name:a.name||"\u793A\u4F8B\u6807\u7684",close:Number(a.latest_close)||10,ret10:Number(a.ret10)||0,ret30:Number(a.ret30)||0,limitPct:a.is_20cm?20:10}}let i=n.focus||[];i.length>0&&!i.some(a=>a.code===y.selectedFocusCode)&&(y.selectedFocusCode=i[0].code),PI()}function fs(){he(),Rr(),Do(),Ku(),Oo()}var yg="qt_cache_snapshot_v1",_g="qt_cache_fupanla_v1";function vg(n,e){try{localStorage.setItem(n,JSON.stringify({savedAt:Date.now(),data:e}))}catch{}}function ag(n){try{let e=localStorage.getItem(n);if(!e)return null;let t=JSON.parse(e);return!t||!t.data||typeof t.data!="object"||Date.now()-(Number(t.savedAt)||0)>7*86400*1e3?null:t.data}catch{return null}}async function qu(){let n=await fetch("/api/snapshot");if(!n.ok)throw new Error("\u5FEB\u7167\u52A0\u8F7D\u5931\u8D25");let e=await n.json();y.latestSnapshot=e,y.activeHistoryDate=null,vg(yg,e),No(e,!1),e.meta?.stale_warning&&z(`\u63D0\u793A\uFF1A\u5F53\u524D\u5FEB\u7167\u57FA\u51C6\u65E5\u4E3A ${e.meta.report_date}\uFF08\u8DDD\u4ECA ${e.meta.stale_days} \u5929\uFF09\uFF0C\u53EF\u524D\u5F80\u300C\u60C5\u7EEA\u8D26\u6237\u300D\u68C0\u67E5\u66F4\u65B0`,4500)}async function zu(n=!1){try{let t=await fetch(n?"/api/fupanla?force=1":"/api/fupanla");if(!t.ok)throw new Error(`HTTP ${t.status}`);let s=await t.json();y.fupanla=s,vg(_g,s)}catch(e){console.warn("\u83B7\u53D6 /api/fupanla \u5931\u8D25\uFF0C\u4FDD\u7559\u73B0\u6709\u7F13\u5B58/\u5FEB\u7167\u56DE\u9000:",e?.message||e),y.fupanla||(y.fupanla=null)}}async function cg(n=5){let e=y.activeHistoryDate||y.fupanla?.lhb?.date||y.fupanla?.date||"";y.lhbRangeDays=n,y.lhbRangeLoading=!0,y.tab==="fupan"&&y.fupanSub==="market"&&y.fupanMarketMode==="lhb"&&y.fupanLhbMode==="range"&&he();try{let t=e?`?days=${n}&end=${encodeURIComponent(e)}`:`?days=${n}`,s=await fetch(`/api/lhb/range${t}`),r=await s.json();y.lhbRangeData=s.ok?r:null}catch{y.lhbRangeData=null}finally{y.lhbRangeLoading=!1,y.tab==="fupan"&&y.fupanSub==="market"&&y.fupanMarketMode==="lhb"&&y.fupanLhbMode==="range"&&he()}}async function us(n){let e=String(n||"").trim(),t=y.latestSnapshot?.meta?.report_date||"";if(!e||e===t){bg();return}z(`\u6B63\u5728\u52A0\u8F7D ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C...`,2e3);try{let[s,r]=await Promise.all([fetch(`/api/snapshot/${encodeURIComponent(e)}`),fetch(`/api/lhb/by-date?date=${encodeURIComponent(e)}`).catch(()=>null)]),i=await s.json();if(!s.ok){z(i.error||`\u672A\u627E\u5230 ${e} \u7684\u5386\u53F2\u5F52\u6863`,3500);return}if(y.activeHistoryDate=e,y.lhbRangeData=null,r&&r.ok){let a=await r.json().catch(()=>null);y.historyLhbData=a?.lhb||null,y.historyPoolsData=a?.pools||null}else y.historyLhbData=null,y.historyPoolsData=null;No(i,!0),fs(),z(`\u5DF2\u5207\u6362\u81F3 ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C`,2500)}catch{z("\u52A0\u8F7D\u5386\u53F2\u5FEB\u7167\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}}function bg(){y.latestSnapshot&&(y.activeHistoryDate=null,y.historyLhbData=null,y.historyPoolsData=null,y.lhbRangeData=null,No(y.latestSnapshot,!1),fs(),z(`\u5DF2\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5 ${y.latestSnapshot.meta?.report_date||""}`,2200))}async function wg(){if(!y.user){y.profile=null,y.proData=null,Bu();return}try{let n=await Ou(),[e,t]=await Promise.all([fetch("/api/membership",{headers:n}),fetch("/api/strategy/pro",{headers:n})]);e.ok&&(y.profile=await e.json()),t.ok&&(y.proData=await t.json())}catch(n){console.warn("\u83B7\u53D6\u8D26\u6237\u4E0E\u8FDB\u9636\u9884\u6848\u5931\u8D25:",n)}Bu(),Rr(),Ku()}function CI(){y.unsubWatchlist?.(),y.unsubNotes?.(),y.unsubWatchlist=null,y.unsubNotes=null,y.watchlist=[],y.notes=[]}function NI(n){CI(),n&&(y.unsubWatchlist=Zm(n.uid,e=>{y.watchlist=e,y.tab==="focus"&&Hu()},e=>{z("\u89C2\u5BDF\u6C60\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}),y.unsubNotes=eg(n.uid,e=>{y.notes=e,y.tab==="notes"&&Ng()},e=>{z("\u590D\u76D8\u7B14\u8BB0\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}))}function Ig(n,e,t){let s=String(e||"").replace(/^(sh|sz|bj)/i,"").padStart(6,"0");for(let r of n.plate_reasons||[])for(let i of r.stocks||[])if(s&&i.code===s||t&&i.name===t)return{...i,group_plate:r.plate_name||""};return null}function DI(n){return n==="kaipanla-live"?{text:"\u5F00\u76D8\u5566\u76F4\u8FDE",cls:"badge-up"}:n==="history-snapshot"?{text:"\u5386\u53F2\u56DE\u653E",cls:"badge-accent"}:{text:"\u5FEB\u7167\u56DE\u9000",cls:"badge-neutral"}}function OI(n){if(!n||!n.available)return"";let e=[],t=new Set,s=(d,f)=>{(d||[]).forEach(g=>{let _=`${g.code}|${g.rule_short}`;t.has(_)||(t.add(_),e.push({...g,_label:f}))})};if(s(n.tomorrow_triggers,"\u660E\u65E5\u9884\u8B66"),s(n.today_triggers,"\u4ECA\u65E5\u89E6\u7EBF"),!e.length)return"";let r=e[0],i=Number(r.required_change_pct),a=Number.isFinite(i)?`${i>=0?"+":""}${i.toFixed(2)}%`:"--",c=Number(r.trigger_price)>0?`${Number(r.trigger_price).toFixed(2)}\u5143`:"--";return`
    <div class="fp-abn-strip">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">
        <span class="badge badge-up">${n.source==="kaipanla-live"?"\u5F00\u76D8\u5566\u5B9E\u65F6\u5F02\u52A8":"\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8"}</span>
        <strong>${p(r.name)}</strong>
        <span class="muted mono">${p(r.rule_short||"")} \xB7 \u504F\u79BB${Number(r.deviation_pct||0).toFixed(1)}%</span>
        <span>\u518D\u6DA8 <strong class="up mono">${a}</strong>\uFF08<span class="mono">${c}</span>\uFF09\u89E6\u7EBF${e.length>1?` \xB7 \u5171 ${e.length} \u53EA`:""}</span>
      </div>
      <button type="button" class="btn btn-sm" id="fp-goto-abnormal">\u67E5\u770B\u8FDB\u5EA6\u6761 \u2192</button>
    </div>`}function Eg(n,e=!1){let t=Array.isArray(n)?n:[];return t.length?e?`
      <div class="panel" style="padding:8px 10px;margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11px">
          <span class="badge badge-accent">\u9694\u591C\u7F8E\u80A1</span>
          ${t.slice(0,6).map(s=>`<span class="mono" style="white-space:nowrap">${p(s.name)} <strong class="${s.chg_pct>=0?"up":"down"}">${p(s.chg_str)}</strong></span>`).join('<span class="dim">\xB7</span>')}
        </div>
      </div>`:`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px">
          <div class="panel-title">\u9694\u591C\u7F8E\u80A1 \u2192 A \u80A1\u9898\u6750\u6620\u5C04</div>
          <span class="badge badge-accent">\u817E\u8BAF\u7F8E\u80A1\u76F4\u8FDE</span>
        </div>
        <span class="panel-sub">\u65E9\u76D8\u7ADE\u4EF7\u98CE\u5411\u6807 \xB7 \u7EA2\u6DA8\u7EFF\u8DCC</span>
      </div>
      <div class="cls-us-grid">
        ${t.map(s=>`
          <div class="cls-us-card">
            <div class="cls-us-card-top">
              <strong>${p(s.name)}</strong>
              <span class="mono ${s.chg_pct>=0?"up":"down"}" style="font-weight:800">${p(s.chg_str)}</span>
            </div>
            <div class="mono dim" style="font-size:10px">${Number(s.last_px||0).toFixed(2)}</div>
            <div style="font-size:10px;color:var(--accent);margin-top:2px">${p(s.a_theme||"")}</div>
          </div>`).join("")}
      </div>
    </div>`:""}function LI(n){let e=n.cls||{};if(!e.available)return`
      <div class="fp-empty-card">
        <strong>\u98CE\u53E3\u4E0E\u8D44\u91D1\u70ED\u529B\u56FE \xB7 \u6682\u65E0\u8D22\u8054\u793E\u5B9E\u65F6\u6570\u636E</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">
          \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u4E0B\u4E0D\u5C55\u793A\u76D8\u4E2D\u5B9E\u65F6\u4E3B\u7EBF\u98CE\u53E3\u4E0E\u8D44\u91D1\u6D41\uFF1B\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u5373\u53EF\u83B7\u53D6\u3002
        </p>
      </div>`;let t=e.mainline||{},s=Array.isArray(t.chances)?t.chances:[],r=Array.isArray(t.winds)?t.winds:[],i=t.styles||null,a=y.clsFundDays==="d5"?"d5":"d1",c=e.fund_heat?.[a]||{inflow:[],outflow:[]},u=Array.isArray(c.inflow)?c.inflow:[],d=Array.isArray(c.outflow)?c.outflow:[],f=Math.max(1,...u.map(S=>Math.abs(Number(S.inflow_num)||0))),g=Math.max(1,...d.map(S=>Math.abs(Number(S.inflow_num)||0))),_=`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u677F\u5757\u8D44\u91D1\u70ED\u529B\u56FE</div>
          <span class="badge badge-accent">\u8D22\u8054\u793E\u76F4\u8FDE</span>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="chip ${a==="d1"?"active":""}" data-cls-fdays="d1">\u4ECA\u65E5</button>
          <button type="button" class="chip ${a==="d5"?"active":""}" data-cls-fdays="d5">5\u65E5</button>
        </div>
      </div>
      <div class="cls-fund-grid">
        <div class="cls-fund-col">
          <div class="cls-fund-hdr"><span class="up">\u4E3B\u529B\u51C0\u6D41\u5165 Top ${u.length}</span><span class="dim mono" style="font-weight:500">\u6DA8\u8DCC / \u51C0\u989D</span></div>
          ${u.length?u.map(S=>`
                  <div class="cls-fund-row">
                    <div class="cls-fund-bar inflow" style="width:${Math.min(100,Math.round(Math.abs(Number(S.inflow_num)||0)/f*100))}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p(S.plate_name)}</strong>
                    <span class="mono ${Number(S.change_num)>=0?"up":"down"}" style="text-align:right">${p(S.change_str||"--")}</span>
                    <span class="mono up" style="text-align:right;font-weight:700">${p(S.inflow_str||"--")}</span>
                  </div>`).join(""):'<div class="muted" style="padding:12px;font-size:12px">\u6682\u65E0\u51C0\u6D41\u5165\u6570\u636E</div>'}
        </div>
        <div class="cls-fund-col">
          <div class="cls-fund-hdr"><span class="down">\u4E3B\u529B\u51C0\u6D41\u51FA Top ${d.length}</span><span class="dim mono" style="font-weight:500">\u6DA8\u8DCC / \u51C0\u989D</span></div>
          ${d.length?d.map(S=>`
                  <div class="cls-fund-row">
                    <div class="cls-fund-bar outflow" style="width:${Math.min(100,Math.round(Math.abs(Number(S.inflow_num)||0)/g*100))}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p(S.plate_name)}</strong>
                    <span class="mono ${Number(S.change_num)>=0?"up":"down"}" style="text-align:right">${p(S.change_str||"--")}</span>
                    <span class="mono down" style="text-align:right;font-weight:700">${p(S.inflow_str||"--")}</span>
                  </div>`).join(""):'<div class="muted" style="padding:12px;font-size:12px">\u6682\u65E0\u51C0\u6D41\u51FA\u6570\u636E</div>'}
        </div>
      </div>
    </div>`,I=s.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u4E3B\u7EBF\u673A\u4F1A \xB7 \u8D44\u91D1\u4E3B\u6218\u573A</div>
          <span class="badge badge-up">\u8D22\u8054\u793E\u4E3B\u7EBF</span>
        </div>
        <span class="panel-sub">\u70B9\u51FB\u9F99\u5934\u4E00\u952E\u8DF3 K \u7EBF</span>
      </div>
      ${s.map(S=>`
        <div class="cls-wind-card" style="margin-bottom:8px;border-left:3px solid var(--up)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <strong style="font-size:14px">${p(S.title)}</strong>
            <div style="display:flex;gap:5px">
              ${S.hot?`<span class="badge badge-up mono">\u70ED\u5EA6 ${p(S.hot)}</span>`:""}
              ${S.continued?`<span class="badge badge-warn mono">\u6301\u7EED ${p(S.continued)}</span>`:""}
            </div>
          </div>
          ${S.desc?`<div class="muted" style="font-size:12px;line-height:1.5">${p(S.desc)}</div>`:""}
          ${(S.plates||[]).map(O=>`
            <div style="padding-top:6px;border-top:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:5px">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:12px">
                <div>
                  <strong style="color:var(--accent)">${p(O.plate_name)}</strong>
                  ${O.rise_count?`<span class="badge badge-up mono" style="margin-left:5px">${p(O.rise_count)}\u6DA8\u505C</span>`:""}
                  ${O.rise_range!==null?`<span class="mono ${Number(O.rise_range)>=0?"up":"down"}" style="margin-left:5px;font-weight:700">${Number(O.rise_range)>=0?"+":""}${Number(O.rise_range).toFixed(2)}%</span>`:""}
                </div>
                ${O.reason?`<span class="dim" style="font-size:11px">${p(O.reason)}</span>`:""}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px">
                ${(O.faucets||[]).map(k=>`
                  <button type="button" class="stock-pill" data-jump-name="${p(k.name)}" data-jump-code="${p(k.symbol||k.code)}">
                    <span>${p(k.name)}</span>
                    ${k.rise_range!==null?`<span class="mono ${Number(k.rise_range)>=0?"up":"down"}" style="font-size:10px;margin-left:3px">${Number(k.rise_range)>=0?"+":""}${Number(k.rise_range).toFixed(1)}%</span>`:""}
                    ${k.reason?`<span class="stock-pill-plate">${p(k.reason)}</span>`:""}
                  </button>`).join("")}
              </div>
            </div>`).join("")}
        </div>`).join("")}
    </div>`:"",N=r.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u4ECA\u65E5\u98CE\u53E3 \xB7 \u9F99\u5934\u68AF\u961F</div>
          <span class="badge badge-warn">${r.length} \u5927\u65B9\u5411</span>
        </div>
        <span class="panel-sub">\u5DF2\u5408\u5E76\u50AC\u5316\u89E3\u8BFB\u4E0E\u524D\u6392\u6838\u5FC3\u80A1</span>
      </div>
      <div class="cls-wind-grid">
        ${r.map(S=>`
          <div class="cls-wind-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
              <strong style="font-size:13px">${p(S.title)}</strong>
              ${S.hot?`<span class="badge badge-up mono">\u70ED\u5EA6 ${p(S.hot)}</span>`:""}
            </div>
            ${S.interpret?`<div class="muted" style="font-size:11.5px;line-height:1.45">${p(S.interpret)}</div>`:""}
            ${Array.isArray(S.faucets)&&S.faucets.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:2px">
                    ${S.faucets.map(O=>`
                      <button type="button" class="stock-pill" data-jump-name="${p(O.name)}" data-jump-code="${p(O.symbol||O.code)}">
                        <span>${p(O.name)}</span>
                        ${O.rise_range!==null?`<span class="mono ${Number(O.rise_range)>=0?"up":"down"}" style="font-size:10px;margin-left:3px">${Number(O.rise_range)>=0?"+":""}${Number(O.rise_range).toFixed(1)}%</span>`:""}
                      </button>`).join("")}
                  </div>`:""}
          </div>`).join("")}
      </div>
    </div>`:"",C=i?`
    <div class="panel" style="padding:10px 12px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge badge-neutral">\u5E02\u573A\u98CE\u683C</span>
          <strong style="font-size:13px">${p(i.title||i.index_name)}</strong>
          ${i.index_name?`<span class="mono dim" style="font-size:11px">${p(i.index_name)} 30\u65E5</span>`:""}
          ${i.index_change30?`<span class="mono ${String(i.index_change30).startsWith("-")?"down":"up"}" style="font-weight:700;font-size:12px">${p(i.index_change30)}</span>`:""}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px">
          ${(i.stacks||[]).map(S=>`
            <button type="button" class="stock-pill" data-jump-name="${p(S.name)}" data-jump-code="${p(S.symbol||S.code)}">
              ${p(S.name)} <span class="mono ${String(S.rise_range).startsWith("-")?"down":"up"}" style="font-size:10px">${p(S.rise_range)}</span>
            </button>`).join("")}
        </div>
      </div>
      ${i.interpret?`<div class="muted" style="font-size:11.5px;line-height:1.45">${p(i.interpret)}</div>`:""}
    </div>`:"";return`${I}${N}${C}${_}${Eg(e.us_quotes,!1)}`}function VI(n){let e=y.fupanMarketMode,t=`
    <div class="fp-radios fp-radios-3">
      <button type="button" class="fp-radio ${e==="tianti"?"active":""}" data-fp-mmode="tianti">
        <span>${e==="tianti"?"\u25CF":"\u25CB"}</span> \u6DA8\u505C\u5929\u68AF
      </button>
      <button type="button" class="fp-radio ${e==="lhb"?"active":""}" data-fp-mmode="lhb">
        <span>${e==="lhb"?"\u25CF":"\u25CB"}</span> \u9F99\u864E\u699C\u52A8\u5411
      </button>
      <button type="button" class="fp-radio ${e==="cls"?"active":""}" data-fp-mmode="cls">
        <span>${e==="cls"?"\u25CF":"\u25CB"}</span> \u98CE\u53E3\u8D44\u91D1
      </button>
    </div>`;if(e==="cls")return`${t}${LI(n)}`;if(e==="lhb"){let S=n.lhb||{},O=Array.isArray(S.items)?[...S.items]:[],k=Array.isArray(S.seat_matrix)?S.seat_matrix:[],L=S.stock_seats||{},$=y.fupanLhbMode||"matrix",J=y.fupanLhbCat||"all";if(!S.available||!O.length&&!k.length)return`
        ${t}
        <div class="fp-empty-card">
          <strong>\u9F99\u864E\u699C\u52A8\u5411 \xB7 \u6682\u65E0\u5F53\u65E5\u699C\u5355\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6216\u76D8\u540E\u699C\u5355\u5C1A\u672A\u53D1\u5E03\u65F6\u6682\u4E0D\u5C55\u793A\uFF0C\u56DE\u5230\u6700\u65B0\u6536\u76D8\u540E\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u3002
          </p>
        </div>`;let j=M=>{let ne=Number(M)||0,H=Math.abs(ne),oe=ne<0?"-":"";if(H>=1e8)return`${oe}${(H/1e8).toFixed(2)}\u4EBF`;if(H>=1e4){let Ht=H/1e4;return`${oe}${Ht>=100?Math.round(Ht):Ht.toFixed(1)}\u4E07`}return`${oe}${Math.round(H)}\u5143`},T={inst:{text:"\u673A\u6784",cls:"lhb-cat-inst"},north:{text:"\u5317\u5411",cls:"lhb-cat-north"},youzi:{text:"\u6E38\u8D44",cls:"lhb-cat-youzi"},foreign:{text:"\u5916\u8D44",cls:"lhb-cat-foreign"},quant:{text:"\u91CF\u5316",cls:"lhb-cat-quant"},retail:{text:"\u6563\u6237",cls:"lhb-cat-retail"}},v=k.filter(M=>J==="all"?!0:J==="inst"?M.category==="inst"||M.category==="north":J==="quant"?M.category==="quant"||M.category==="foreign":M.category===J),b=y.selectedLhbStock,E=b?O.find(M=>M.code===b):null,A=b?L[b]:null,P=b?`
        <div id="lhb-stock-drawer" class="panel" style="border-left:3px solid var(--accent)">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:15px">${p(E?.name||b)}</strong>
              <span class="mono dim" style="margin-left:6px">${p(E?.symbol||b)}</span>
              ${E?.is_3day?'<span class="lhb-tag-3d" style="margin-left:5px;padding:1px 4px">3\u65E5</span>':""}
              ${E?`<span class="mono ${E.change_pct>=0?"up":"down"}" style="margin-left:8px;font-weight:700">${E.change_pct>=0?"+":""}${E.change_pct.toFixed(2)}%</span>`:""}
            </div>
            <button type="button" class="icon-btn" id="lhb-close-drawer" aria-label="\u5173\u95ED\u5E2D\u4F4D\u8BE6\u60C5">\u2715</button>
          </div>
          ${E?.reason?`<div class="item-desc" style="margin-top:4px">${p(E.reason)}</div>`:""}
          ${(E?.seat_tags||[]).length?`<div class="lhb-seat-row-tags" style="margin-top:6px">
                  ${E.seat_tags.map(M=>`<span class="lhb-cat-badge ${T[M.category]?.cls||"lhb-cat-quant"}">${p(M.label)}</span>`).join("")}
                </div>`:""}
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="up">\u4E70\u5165\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(A?.buy||[]).slice(0,5).map(M=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${M.tag?`<span class="lhb-cat-badge ${T[M.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${p(M.tag)}</span>`:""}
                    <span class="muted">${p(M.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono up" style="white-space:nowrap">${j(M.buy_amt)}</strong>
                </div>`).join("")||'<div class="dim" style="font-size:11px">\u6682\u65E0\u660E\u7EC6</div>'}
            </div>
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="down">\u5356\u51FA\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(A?.sell||[]).slice(0,5).map(M=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${M.tag?`<span class="lhb-cat-badge ${T[M.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${p(M.tag)}</span>`:""}
                    <span class="muted">${p(M.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono down" style="white-space:nowrap">-${j(M.sell_amt)}</strong>
                </div>`).join("")||'<div class="dim" style="font-size:11px">\u6682\u65E0\u660E\u7EC6</div>'}
            </div>
          </div>
          <div class="drawer-actions">
            <button type="button" class="btn btn-sm" id="lhb-open-kline">\u770B\u65E5 K \u7EBF \u2192</button>
            <button type="button" class="btn btn-primary btn-sm" id="lhb-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
          </div>
        </div>`:"",w=`
      <div class="panel" style="padding:10px 12px">
        <div class="panel-header" style="margin-bottom:8px;flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u9F99\u864E\u699C\u52A8\u5411</div>
            <span class="badge badge-accent">${y.activeHistoryDate?"\u5386\u53F2\u56DE\u653E":"\u5F53\u65E5\u4E0A\u699C"} ${O.length} \u53EA \xB7 ${p(S.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="chip ${$==="matrix"?"active":""}" data-fp-lhb="matrix">\u5E2D\u4F4D\u77E9\u9635</button>
            <button type="button" class="chip ${$==="stocks"?"active":""}" data-fp-lhb="stocks">\u80A1\u7968</button>
            <button type="button" class="chip ${$==="dept"?"active":""}" data-fp-lhb="dept">\u8425\u4E1A\u90E8</button>
            <button type="button" class="chip ${$==="range"?"active":""}" data-fp-lhb="range">\u533A\u95F4\u699C</button>
          </div>
        </div>
        ${$==="matrix"?`<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px">
                ${[["all",`\u5168\u90E8(${k.length})`],["inst","\u673A\u6784/\u5317\u5411"],["youzi","\u4E00\u7EBF\u6E38\u8D44"],["quant","\u5916\u8D44/\u91CF\u5316"],["retail","\u6563\u6237\u5E2D\u4F4D"]].map(([M,ne])=>`<button type="button" class="btn btn-sm ${J===M?"btn-primary":""}" style="padding:3px 9px;font-size:11px;white-space:nowrap" data-fp-lhbcat="${M}">${ne}</button>`).join("")}
              </div>`:$==="range"?`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                  ${[3,5,10].map(M=>`<button type="button" class="btn btn-sm ${y.lhbRangeDays===M?"btn-primary":""}" style="padding:3px 10px;font-size:11px" data-lhb-rdays="${M}">\u8FD1${M}\u65E5</button>`).join("")}
                  <span class="dim" style="font-size:11px;margin-left:4px">\u6392\u5E8F\uFF1A</span>
                  <button type="button" class="btn btn-sm ${y.lhbRangeSort==="days"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="days">\u6309\u4E0A\u699C\u5929\u6570</button>
                  <button type="button" class="btn btn-sm ${y.lhbRangeSort==="net"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="net">\u6309\u533A\u95F4\u51C0\u4E70</button>
                </div>`:""}
        <div class="dim" style="font-size:10px;margin-top:6px">
          \u6E38\u8D44\u6807\u7B7E\u6309\u8FD1\u4E00\u5E74\u516C\u5F00\u62A5\u9053\u6574\u7406\uFF08\u5DF2\u9002\u914D\u56FD\u6CF0\u6D77\u901A\u66F4\u540D\uFF09\uFF1B\u70B9\u51FB\u4EFB\u610F\u80A1\u7968\u5F39\u51FA <strong>65\u65E5 K \u7EBF\u7EA2\u300C\u699C\u300D\u6253\u70B9 + \u4E70\u5356\u8425\u4E1A\u90E8\u53CC\u884C\u91D1\u989D</strong> \u8BE6\u60C5\u3002
        </div>
      </div>`;if($==="matrix")return`
        ${t}
        ${w}
        <div class="lhb-matrix">
          ${v.map(M=>{let ne=T[M.category]||T.quant;return`
                <div class="lhb-row">
                  <div class="lhb-seat-col" title="${p(M.tag_note||"")}">
                    <div class="lhb-seat-sticky">
                      <span class="lhb-cat-badge ${ne.cls}">${ne.text}</span>
                      <div class="lhb-seat-name">${p(M.label)}</div>
                      ${M.buy_total>0?`<div class="lhb-seat-stat mono up">\u4E70: ${j(M.buy_total)}</div>`:""}
                      ${M.sell_total<0?`<div class="lhb-seat-stat mono down">\u5356: ${j(M.sell_total)}</div>`:""}
                    </div>
                  </div>
                  <div class="lhb-stocks-grid">
                    ${(M.stocks||[]).map(H=>`
                      <button type="button" class="lhb-stock-cell" data-lhb-open="${p(H.code)}">
                        <span class="lhb-sname-wrap">
                          <span class="lhb-sname">${p(H.name)}</span>
                          ${H.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </span>
                        <span class="lhb-amt mono ${H.amount>=0?"up":"down"}">(${j(H.amount)})</span>
                      </button>`).join("")}
                  </div>
                </div>`}).join("")}
        </div>`;if($==="range"){if(y.lhbRangeLoading)return`${t}${w}<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u805A\u5408\u8FD1 ${y.lhbRangeDays} \u65E5\u9F99\u864E\u699C\u4E0A\u699C\u9891\u6B21...</p></div>`;let M=y.lhbRangeData,ne=Array.isArray(M?.items)?[...M.items]:[];return ne.length?(ne.sort((H,oe)=>y.lhbRangeSort==="net"?oe.net_total-H.net_total:oe.days_count-H.days_count||oe.net_total-H.net_total),`
        ${t}
        ${w}
        <div class="panel">
          <div class="panel-header" style="flex-wrap:wrap">
            <div class="panel-title">\u8FD1 ${p(M.days)} \u65E5\u53CD\u590D\u4E0A\u699C\u62B1\u56E2\u699C</div>
            <span class="panel-sub mono">${p(M.start_date)} ~ ${p(M.end_date)}</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>\u80A1\u7968\u540D\u79F0</th>
                  <th style="text-align:center">\u4E0A\u699C\u5929\u6570</th>
                  <th style="text-align:right">\u533A\u95F4\u51C0\u4E70</th>
                  <th style="text-align:right">\u4E70/\u5356(\u4EBF)</th>
                  <th style="text-align:right">\u6700\u8FD1\u6DA8\u5E45</th>
                </tr>
              </thead>
              <tbody>
                ${ne.map(H=>`
                  <tr class="clickable" data-lhb-open="${p(H.code)}" data-lhb-date="${p(H.latest_date)}">
                    <td>
                      <div class="lhb-sname-wrap">
                        <strong>${p(H.name)}</strong>
                        ${H.has_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                      </div>
                      <div class="mono dim" style="font-size:10px">${p(H.code)} \xB7 \u6700\u8FD1 ${p(String(H.latest_date).slice(5))}</div>
                    </td>
                    <td style="text-align:center"><span class="badge ${H.days_count>=3?"badge-up":"badge-warn"} mono">${p(H.days_count)}\u5929</span></td>
                    <td class="mono ${H.net_total>=0?"up":"down"}" style="text-align:right"><strong>${H.net_total>=0?"+":""}${j(H.net_total)}</strong></td>
                    <td class="mono muted" style="text-align:right">${(H.buy_total/1e8).toFixed(2)}/${(H.sell_total/1e8).toFixed(2)}</td>
                    <td class="mono ${H.latest_pct>=0?"up":"down"}" style="text-align:right">${H.latest_pct>=0?"+":""}${H.latest_pct.toFixed(2)}%</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`):`${t}${w}<div class="fp-empty-card">\u6682\u65E0\u533A\u95F4\u9F99\u864E\u699C\u6570\u636E</div>`}if($==="dept"){let M=Array.isArray(S.dept_ranking)?S.dept_ranking:[];return`
        ${t}
        ${w}
        <div class="panel">
          <div class="panel-header">
            <div class="panel-title">\u6D3B\u8DC3\u8425\u4E1A\u90E8\u6392\u884C</div>
            <span class="panel-sub mono">Top ${M.length}\uFF08\u6309\u603B\u6210\u4EA4\u989D\uFF09</span>
          </div>
          ${M.map(ne=>`
            <div class="list-item">
              <div class="item-top" style="flex-wrap:wrap;gap:6px">
                <div style="min-width:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  ${ne.tag?`<span class="lhb-cat-badge ${T[ne.category]?.cls||"lhb-cat-quant"}">${p(ne.tag)}</span>`:""}
                  <strong style="font-size:12px">${p(ne.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</strong>
                </div>
                <div class="mono" style="font-size:11px;display:flex;gap:8px;white-space:nowrap">
                  <span class="up">\u4E70 ${j(ne.buy_total)}</span>
                  <span class="down">\u5356 ${j(ne.sell_total)}</span>
                  <strong class="${ne.net_total>=0?"up":"down"}">\u51C0 ${ne.net_total>=0?"+":""}${j(ne.net_total)}</strong>
                </div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                ${(ne.stocks||[]).map(H=>`
                  <button type="button" class="stock-pill" data-lhb-open="${p(H.code)}">
                    <span>${p(H.name)}</span>
                    ${H.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                    <span class="mono ${H.net_amt>=0?"up":"down"}" style="font-size:10px">${H.net_amt>=0?"+":""}${j(H.net_amt)}</span>
                  </button>`).join("")}
              </div>
            </div>`).join("")}
        </div>`}let ve=y.lhbStockSort||{col:"net_amt",dir:"desc"},Je=(M,ne)=>Number(M[ne])||0,Lo=[...O].sort((M,ne)=>ve.dir==="asc"?Je(M,ve.col)-Je(ne,ve.col):Je(ne,ve.col)-Je(M,ve.col)),Fe=M=>ve.col===M?ve.dir==="asc"?" \u25B2":" \u25BC":" \u2195",Ue=M=>ve.col===M?"active":"",Ye=M=>ve.col===M?"lhb-sort-col-active":"";return`
      ${t}
      ${w}
      <div class="panel">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>\u80A1\u7968 / \u884C\u4E1A / \u5E2D\u4F4D</th>
                <th class="lhb-sort-th ${Ue("change_pct")}" data-lhb-sort="change_pct" style="text-align:right">\u6DA8\u5E45${Fe("change_pct")}</th>
                <th class="lhb-sort-th ${Ue("net_amt")}" data-lhb-sort="net_amt" style="text-align:right">\u51C0\u4E70\u5165${Fe("net_amt")}</th>
                <th class="lhb-sort-th ${Ue("turnover_pct")}" data-lhb-sort="turnover_pct" style="text-align:right">\u6362\u624B${Fe("turnover_pct")}</th>
                <th class="lhb-sort-th ${Ue("accum_amount")}" data-lhb-sort="accum_amount" style="text-align:right">\u6210\u4EA4\u989D${Fe("accum_amount")}</th>
                <th class="lhb-sort-th ${Ue("free_cap")}" data-lhb-sort="free_cap" style="text-align:right">\u6D41\u901A\u5E02\u503C${Fe("free_cap")}</th>
                <th class="lhb-sort-th ${Ue("total_cap")}" data-lhb-sort="total_cap" style="text-align:right">\u603B\u5E02\u503C${Fe("total_cap")}</th>
              </tr>
            </thead>
            <tbody>
              ${Lo.map(M=>{let ne=`${M.net_amt>=0?"+":""}${j(M.net_amt)}`,H=M.accum_amount>0?j(M.accum_amount):"--",oe=M.free_cap>0?j(M.free_cap):"--",Ht=M.total_cap>0?j(M.total_cap):"--";return`
                    <tr class="clickable" data-lhb-open="${p(M.code)}">
                      <td>
                        <div class="lhb-sname-wrap">
                          <strong>${p(M.name)}</strong>
                          ${M.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </div>
                        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:10px">
                          <span class="mono dim">${p(M.code)}</span>
                          ${M.industry?`<span style="color:var(--accent)">${p(M.industry)}</span>`:""}
                        </div>
                        ${(M.seat_tags||[]).length?`<div class="lhb-seat-row-tags">
                                ${M.seat_tags.map(Tt=>`<span class="lhb-cat-badge ${T[Tt.category]?.cls||"lhb-cat-quant"}">${p(Tt.label)}</span>`).join("")}
                              </div>`:""}
                      </td>
                      <td class="mono ${Ye("change_pct")} ${M.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${M.change_pct>=0?"+":""}${M.change_pct.toFixed(2)}%</strong></td>
                      <td class="mono ${Ye("net_amt")} ${M.net_amt>=0?"up":"down"}" style="text-align:right"><strong>${ne}</strong></td>
                      <td class="mono ${Ye("turnover_pct")} muted" style="text-align:right">${M.turnover_pct>0?`${M.turnover_pct.toFixed(1)}%`:"--"}</td>
                      <td class="mono ${Ye("accum_amount")}" style="text-align:right">${H}</td>
                      <td class="mono ${Ye("free_cap")} muted" style="text-align:right">${oe}</td>
                      <td class="mono ${Ye("total_cap")} muted" style="text-align:right">${Ht}</td>
                    </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>`}let s=Array.isArray(n.theme_summary)?n.theme_summary.slice(0,6):[],r=Array.isArray(n.ladder_stocks)?n.ladder_stocks:[],i=y.fupanThemeFilter,a=s.length?`
      <div class="fp-theme-grid">
        ${s.map((S,O)=>{let k=i===S.name,L=Number(S.amount_yi)||0,$=L>0?`\u6210\u4EA4\u989D${Math.floor(L)}\u4EBF`:"\u70B9\u51FB\u7B5B\u9009\u9AD8\u4EAE";return`
              <button type="button" class="fp-theme-card ${k?"active":""}" data-fp-theme="${p(S.name)}">
                <div class="fp-theme-name tc-${O%6}">${p(S.name)}(${p(S.count)})</div>
                <div class="fp-theme-amt mono">${$}</div>
              </button>`}).join("")}
      </div>
      ${i?`<div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;padding:0 2px">
               <span class="muted">\u5DF2\u7B5B\u9009\u9AD8\u4EAE\u9898\u6750\uFF1A<strong class="up">${p(i)}</strong></span>
               <button type="button" class="btn btn-sm" id="fp-clear-theme">\u6E05\u9664\u7B5B\u9009</button>
             </div>`:""}`:"",c=new Map;r.forEach(S=>{let O=Math.max(1,Number(S.height)||1);c.has(O)||c.set(O,[]),c.get(O).push(S)});let u=[...c.keys()].sort((S,O)=>O-S);u.forEach(S=>{c.get(S).sort((O,k)=>O.is_one_word!==k.is_one_word?O.is_one_word?-1:1:(Number(O.time_sec)||0)-(Number(k.time_sec)||0))});let d=u.length?`
      <div class="fp-matrix">
        ${u.map(S=>{let O=S===1?"\u9996\u677F":`${S}\u677F`,k=c.get(S);return`
              <div class="fp-row">
                <div class="fp-row-label mono">${O}</div>
                <div class="fp-row-cells">
                  ${k.map(L=>{let $=y.selectedFupanStock===L.code,J=!i||L.theme_name===i||L.plate_name===i,j=`tc-${Math.min(5,Math.max(0,Number(L.theme_idx??5)))}`;return`
                        <button type="button" class="fp-cell ${$?"selected":""} ${J?"":"dimmed"}" data-fp-stock="${p(L.code)}">
                          <span class="fp-time mono ${L.is_one_word?"oneword":""}">${p(L.time_label||"--:--")}</span>
                          <span class="fp-sname">${p(L.name)}</span>
                          <span class="fp-splate ${j}">${p(L.plate_name||L.theme_name||"")}</span>
                        </button>`}).join("")}
                </div>
              </div>`}).join("")}
      </div>`:'<div class="fp-empty-card">\u6682\u65E0\u6DA8\u505C\u5929\u68AF\u6570\u636E</div>',f=r.find(S=>S.code===y.selectedFupanStock),g=f?Ig(n,f.code,f.name):null,_=Array.isArray(y.snapshot?.focus)?y.snapshot.focus:[],I=f?_.find(S=>S.name===f.name||S.code===f.symbol||String(S.code||"").endsWith(f.code)):null,N=f?`
      <div id="fp-stock-drawer" class="panel" style="border-left:3px solid var(--up)">
        <div class="item-top" style="flex-wrap:wrap">
          <div>
            <strong style="font-size:15px">${p(f.name)}</strong>
            <span class="mono dim" style="margin-left:6px">${p(f.symbol||f.code)}</span>
            <span class="badge badge-up mono" style="margin-left:6px">${p(g?.height_desc||(f.height===1?"\u9996\u677F":`${f.height}\u677F`))}</span>
            <span class="badge badge-neutral" style="margin-left:4px">${p(f.plate_name||f.theme_name||"")}</span>
          </div>
          <button type="button" class="icon-btn" id="fp-close-drawer" aria-label="\u5173\u95ED\u8BE6\u60C5">\u2715</button>
        </div>
        <div class="sub-facts">
          <span class="sub-fact-pill mono">\u5C01\u677F\uFF1A${p(f.time_label||"--:--")}</span>
          <span class="sub-fact-pill mono">\u5B9E\u9645\u6D41\u901A\uFF1A${p(g?.float_yi||f.float_yi||"--")}</span>
          <span class="sub-fact-pill mono">\u5C01\u5355\uFF1A${p(g?.order_yi||f.order_yi||"--")}</span>
          ${g?`<span class="sub-fact-pill">\u5F00\u677F\uFF1A${p(g.opened||"--")}</span>`:""}
          ${g?.turnover_pct?`<span class="sub-fact-pill mono">\u6362\u624B\uFF1A${g.turnover_pct.toFixed(1)}%</span>`:""}
        </div>
        <div class="fp-reason-body">${p(g?.reason_text||f.limit_reason||"\u6682\u65E0\u8BE6\u7EC6\u6DA8\u505C\u903B\u8F91\u8BF4\u660E\uFF0C\u53EF\u5207\u6362\u81F3\u300C\u6DA8\u505C\u539F\u56E0\u300D\u6216\u70B9\u51FB\u4E0B\u65B9\u67E5\u770B K \u7EBF")}</div>
        <div class="drawer-actions">
          <button type="button" class="btn btn-sm" id="fp-open-kline">${I?"\u770B\u65E5 K \u7EBF \u2192":"\u9884\u586B\u89C2\u5BDF\u6C60 \u2192"}</button>
          <button type="button" class="btn btn-primary btn-sm" id="fp-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
        </div>
      </div>`:"",C=Array.isArray(y.snapshot?.history)&&y.snapshot.history.length?`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">\u8FD1 30 \u65E5\u6700\u9AD8\u8FDE\u677F\u9AD8\u5EA6\u6298\u7EBF\u56FE</div>
          <span class="panel-sub">\u6298\u7EBF=\u5386\u53F2\u6700\u9AD8\u677F\u53E3\u5F84 \xB7 \u67F1\u72B6=\u6DA8\u505C\u5BB6\u6570\uFF08\u6781\u503C\u5DF2\u622A\u9876\uFF09\xB7 \u70B9\u51FB\u65E5\u671F\u56DE\u6EAF</span>
        </div>
        <div id="chart-height-fp" class="chart-box" style="height:210px"></div>
      </div>`:"";return`${t}${a}${d}${N}${C}`}function $I(n){let e=Array.isArray(n.cls?.telegraph)?n.cls.telegraph:[],t=Array.isArray(n.panmian_highlights)?n.panmian_highlights:[],s=[];return e.forEach(r=>{s.push({origin:"cls",is_red:!!r.is_red,time_sec:Number(r.time_sec)||0,time_label:r.time_label||Sr(r.time_sec),badge:r.is_red?"\u52A0\u7EA2\u5FEB\u8BAF":"\u8D22\u8054\u793E",badge_cls:r.is_red?"badge-up":"badge-accent",title:r.title||"",body:r.brief||"",plates:(r.plates||[]).map(i=>i.name).filter(Boolean),stocks:(r.stocks||[]).map(i=>({name:i.name,code:i.symbol||i.code}))})}),t.forEach(r=>{let i=(Array.isArray(r.stocks)?r.stocks:[]).slice(0,6).map(a=>({name:Array.isArray(a)?a[1]:a?.name||a?.Name||"",code:Array.isArray(a)?a[0]:a?.code||a?.Code||""})).filter(a=>a.name);s.push({origin:"kpl",is_red:Number(r.tag_type)===2,time_sec:Number(r.time_sec)||0,time_label:r.time_label||Sr(r.time_sec),badge:r.tag_name||"\u76D8\u9762\u5F02\u52A8",badge_cls:Number(r.tag_type)===2?"badge-warn":"badge-neutral",title:r.plate_name||"",body:r.detail||"",plates:r.plate_name?[r.plate_name]:[],stocks:i})}),s.sort((r,i)=>(i.time_sec||0)-(r.time_sec||0)),s}function Gu(n){let e=y.clsFeedFilter||"all",t=String(y.clsFeedQuery||"").trim().toLowerCase(),s=$I(n),r=s.filter(i=>!(e==="red"&&!i.is_red||e==="cls"&&i.origin!=="cls"||e==="kpl"&&i.origin!=="kpl"||t&&![i.title,i.body,...i.plates,...i.stocks.map(c=>`${c.name} ${c.code}`)].join(" ").toLowerCase().includes(t)));return{total:s.length,filtered:r}}function Tg(n,e){return e<n?`${e} / ${n} \u6761`:`${n} \u6761`}function Ag(n,e=null){let t=e||Gu(n).filtered;return t.length?t.slice(0,60).map(s=>`
    <div class="list-item ${s.is_red&&s.origin==="cls"?"cls-red-item":""}">
      <div class="item-top" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="mono dim">${p(s.time_label||"--:--")}</span>
          <span class="badge ${s.badge_cls}">${p(s.badge)}</span>
          ${s.title?`<strong style="font-size:12.5px;${s.is_red&&s.origin==="cls"?"color:var(--up)":""}">${p(s.title)}</strong>`:""}
        </div>
        ${s.plates.length&&s.origin==="cls"?`<div style="display:flex;gap:4px;flex-wrap:wrap">${s.plates.slice(0,2).map(r=>`<span class="badge badge-neutral" style="font-size:10px">${p(r)}</span>`).join("")}</div>`:""}
      </div>
      ${s.body&&s.body!==s.title?`<div class="item-desc" style="margin-top:4px">${p(s.body)}</div>`:""}
      ${s.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
              ${s.stocks.slice(0,6).map(r=>`<button type="button" class="stock-pill" data-jump-name="${p(r.name)}" data-jump-code="${p(r.code)}">${p(r.name)}</button>`).join("")}
            </div>`:""}
    </div>`).join(""):'<div class="fp-empty-card" style="margin:8px 0">\u672A\u5339\u914D\u5230\u76F8\u5173\u7535\u62A5\u6216\u76D8\u9762\u5F02\u52A8\uFF08\u53EF\u6E05\u7A7A\u5173\u952E\u8BCD\u6216\u5207\u6362\u7B5B\u9009\uFF09</div>'}function MI(n){let e=y.fupanHighlightMode,t=n.pools||{},s=(t.zb_count||0)+(t.dt_count||0),r=(n.cls?.telegraph?.length||0)+(n.panmian_highlights?.length||0),i=`
    <div class="fp-radios fp-radios-4">
      <button type="button" class="fp-radio ${e==="highlights"?"active":""}" data-fp-hmode="highlights">
        <span>${e==="highlights"?"\u25CF":"\u25CB"}</span> \u76D8\u9762\u4EAE\u70B9
      </button>
      <button type="button" class="fp-radio ${e==="drawdown"?"active":""}" data-fp-hmode="drawdown">
        <span>${e==="drawdown"?"\u25CF":"\u25CB"}</span> \u5927\u5E45\u56DE\u64A4
      </button>
      <button type="button" class="fp-radio ${e==="pools"?"active":""}" data-fp-hmode="pools">
        <span>${e==="pools"?"\u25CF":"\u25CB"}</span> \u70B8\u677F/\u8DCC\u505C${s>0?`<span class="mono muted" style="font-size:10px;margin-left:2px">${s}</span>`:""}
      </button>
      <button type="button" class="fp-radio ${e==="feed"?"active":""}" data-fp-hmode="feed">
        <span>${e==="feed"?"\u25CF":"\u25CB"}</span> \u7535\u62A5\u878D\u5408${r>0?`<span class="mono muted" style="font-size:10px;margin-left:2px">${r}</span>`:""}
      </button>
    </div>`;if(e==="feed"){let c=y.clsFeedFilter||"all",{total:u,filtered:d}=Gu(n);return`
      ${i}
      ${Eg(n.cls?.us_quotes,!0)}
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u8D22\u8054\u793E\u7535\u62A5 \xD7 \u5F00\u76D8\u5566\u5F02\u52A8 \u878D\u5408\u76F4\u64AD\u6D41</div>
            <span class="badge badge-up">\u52A0\u7EA2\u50AC\u5316 + \u4E2A\u80A1\u53CD\u67E5</span>
          </div>
          <span class="panel-sub mono" id="cls-feed-count">${Tg(u,d.length)}</span>
        </div>
        <div class="cls-filter-bar">
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            ${[["all","\u5168\u90E8"],["red","\u4EC5\u52A0\u7EA2"],["cls","\u8D22\u8054\u793E\u5FEB\u8BAF"],["kpl","\u76D8\u9762\u5F02\u52A8"]].map(([f,g])=>`<button type="button" class="chip ${c===f?"active":""}" data-cls-ffilter="${f}">${g}</button>`).join("")}
          </div>
          <input id="cls-feed-search" class="input cls-search-input" type="search" value="${p(y.clsFeedQuery||"")}" placeholder="\u641C\u4E2A\u80A1/\u677F\u5757/\u5173\u952E\u8BCD\u53CD\u67E5\u50AC\u5316..." />
        </div>
        <div id="cls-feed-list">${Ag(n,d)}</div>
      </div>`}if(e==="pools"){let c=y.fupanPoolMode==="dt"?"dt":"zb",u=Array.isArray(t.zb)?t.zb:[],d=Array.isArray(t.dt)?t.dt:[],f=Number(t.zb_count??u.length)||0,g=Number(t.dt_count??d.length)||0;if(!t.available&&!u.length&&!d.length)return`
        ${i}
        <div class="fp-empty-card">
          <strong>\u70B8\u677F/\u8DCC\u505C\u6C60 \xB7 \u6682\u65E0\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5F53\u524D\u65E5\u671F\u6682\u672A\u8FD4\u56DE\u4E1C\u8D22\u70B8\u677F\u6216\u8DCC\u505C\u6C60\u6570\u636E\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u91CD\u8BD5\u3002
          </p>
        </div>`;let _=`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">${c==="zb"?"\u4ECA\u65E5\u70B8\u677F\u6C60\uFF08\u89E6\u677F\u672A\u5C01\uFF09":"\u4ECA\u65E5\u8DCC\u505C\u6C60\uFF08\u6309\u5C01\u5355\u964D\u5E8F\uFF09"}</div>
            <span class="badge ${c==="zb"?"badge-warn":"badge-down"}">\u4E1C\u8D22\u76F4\u8FDE ${p(t.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="chip ${c==="zb"?"active":""}" data-fp-pool="zb">\u70B8\u677F\u6C60 (${f})</button>
            <button type="button" class="chip ${c==="dt"?"active":""}" data-fp-pool="dt">\u8DCC\u505C\u6C60 (${g})</button>
          </div>
        </div>
        ${c==="zb"?u.length?`
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>\u80A1\u7968 / \u884C\u4E1A</th>
                  <th style="text-align:right">\u73B0\u4EF7 / \u6DA8\u5E45</th>
                  <th style="text-align:center">\u9996\u5C01\u65F6\u95F4</th>
                  <th style="text-align:center">\u70B8\u677F / \u57FA\u56E0</th>
                  <th style="text-align:right">\u6210\u4EA4 / \u6362\u624B</th>
                </tr>
              </thead>
              <tbody>
                ${u.map(I=>`
                  <tr class="clickable" data-jump-name="${p(I.name)}" data-jump-code="${p(I.symbol||I.code)}">
                    <td>
                      <strong>${p(I.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${p(I.code)}</span>
                        ${I.plate?` \xB7 <span style="color:var(--accent)">${p(I.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(I.price||0).toFixed(2)}</div>
                      <div class="${I.change_pct>=0?"up":"down"}" style="font-weight:700">${I.change_pct>=0?"+":""}${Number(I.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono muted" style="text-align:center">${p(I.first_time||"--:--")}</td>
                    <td style="text-align:center;font-size:11px">
                      <span class="badge badge-warn mono">${p(I.open_count||0)}\u6B21</span>
                      ${I.zt_stat?`<div class="dim mono" style="margin-top:2px;font-size:10px">${p(I.zt_stat)}</div>`:""}
                    </td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(I.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(I.turnover_pct||0).toFixed(1)}%</div>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:'<div class="fp-empty-card">\u5F53\u65E5\u6682\u65E0\u70B8\u677F\u4E2A\u80A1</div>':d.length?`
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>\u80A1\u7968 / \u884C\u4E1A</th>
                  <th style="text-align:right">\u73B0\u4EF7 / \u8DCC\u5E45</th>
                  <th style="text-align:center">\u672B\u5C01 / \u8FDE\u8DCC</th>
                  <th style="text-align:right">\u5C01\u5355(\u4E07)</th>
                  <th style="text-align:center">\u5F00\u677F</th>
                  <th style="text-align:right">\u6210\u4EA4 / \u6362\u624B</th>
                </tr>
              </thead>
              <tbody>
                ${d.map(I=>`
                  <tr class="clickable" data-jump-name="${p(I.name)}" data-jump-code="${p(I.symbol||I.code)}">
                    <td>
                      <strong>${p(I.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${p(I.code)}</span>
                        ${I.plate?` \xB7 <span style="color:var(--accent)">${p(I.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(I.price||0).toFixed(2)}</div>
                      <div class="down" style="font-weight:700">${Number(I.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono" style="text-align:center;font-size:11px">
                      <div class="muted">${p(I.last_time||"--:--")}</div>
                      <div class="down" style="font-size:10px">${Number(I.days||1)>1?`\u8FDE\u8DCC${I.days}\u5929`:"\u9996\u677F\u8DCC\u505C"}</div>
                    </td>
                    <td class="mono down" style="text-align:right"><strong>${Number(I.fund_wan||0).toLocaleString("zh-CN")}</strong></td>
                    <td class="mono muted" style="text-align:center">${p(I.open_count||0)}</td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(I.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(I.turnover_pct||0).toFixed(1)}%</div>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:'<div class="fp-empty-card">\u5F53\u65E5\u6682\u65E0\u8DCC\u505C\u4E2A\u80A1</div>'}
      </div>`;return`${i}${_}`}if(e==="drawdown"){let c=n.drawdown||{},u=Array.isArray(c.items)?[...c.items]:[],d=y.fupanDrawdownSort||"dd",f=u.sort((g,_)=>d==="pct"?g.change_pct-_.change_pct:g.max_drawdown_pct-_.max_drawdown_pct);return!c.available||!f.length?`
        ${i}
        <div class="fp-empty-card">
          <strong>\u5927\u5E45\u56DE\u64A4 \xB7 \u6682\u65E0\u5F53\u65E5\u5B9E\u7B97\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6682\u4E0D\u56DE\u7B97\u76D8\u4E2D\u6700\u9AD8\u4EF7\u56DE\u64A4\uFF1B\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5373\u53EF\u5B9E\u65F6\u8BA1\u7B97\u6628\u65E5\u6DA8\u505C + \u4ECA\u65E5\u70B8\u677F\u80A1\u7684\u6700\u5927\u56DE\u64A4\u3002
          </p>
        </div>`:`
      ${i}
      <div class="alert-bar amber" style="font-size:12px">
        <strong>(${f.length}\u4E2A)</strong> \u7EDF\u8BA1\u53E3\u5F84\uFF1A\u6628\u65E5\u6DA8\u505C(${p(c.prev_date||"")}) + \u4ECA\u65E5\u70B8\u677F\u80A1\uFF08\u5171 ${p(c.pool_count||f.length)} \u53EA\uFF09\uFF0C\u6309 <strong>(\u6536\u76D8\u4EF7 / \u5F53\u65E5\u6700\u9AD8\u4EF7 - 1)</strong> \u5B9E\u65F6\u8BA1\u7B97\uFF08\u4E0E\u5F00\u76D8\u5566\u516C\u5F0F\u4E00\u81F4\uFF09\u3002
      </div>
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u5927\u5E45\u56DE\u64A4\u699C</div>
            <span class="badge badge-warn">\u4E1C\u8D22+\u817E\u8BAF\u5B9E\u7B97</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="chip ${d==="dd"?"active":""}" data-fp-ddsort="dd">\u6309\u6700\u5927\u56DE\u64A4</button>
            <button type="button" class="chip ${d==="pct"?"active":""}" data-fp-ddsort="pct">\u6309\u5F53\u65E5\u6DA8\u5E45</button>
          </div>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>\u80A1\u7968\u540D\u79F0</th>
                <th style="text-align:right">\u6DA8\u5E45</th>
                <th style="text-align:right">\u6700\u5927\u56DE\u64A4</th>
                <th>\u884C\u4E1A/\u6765\u6E90</th>
              </tr>
            </thead>
            <tbody>
              ${f.map(g=>`
                <tr class="clickable" data-jump-name="${p(g.name)}" data-jump-code="${p(g.symbol||g.code)}">
                  <td><strong>${p(g.name)}</strong><div class="mono dim" style="font-size:10px">${p(g.code)}</div></td>
                  <td class="mono ${g.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${g.change_pct>=0?"+":""}${g.change_pct.toFixed(2)}%</strong></td>
                  <td class="mono down" style="text-align:right"><strong>${g.max_drawdown_pct.toFixed(2)}%</strong></td>
                  <td style="font-size:11px">
                    <span style="color:var(--accent)">${p(g.plate||"--")}</span>
                    <div class="dim">${p(g.source_tag||"")}</div>
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`}let a=Array.isArray(n.panmian_highlights)?n.panmian_highlights:[];return a.length?`
    ${i}
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u76D8\u9762\u4EAE\u70B9\u65F6\u95F4\u7EBF</div>
        <span class="panel-sub mono">${a.length} \u6761</span>
      </div>
      ${a.map(c=>`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <span class="mono dim">${p(c.time_label||Sr(c.time_sec))}</span>
              <span class="badge ${c.tag_type===2?"badge-up":"badge-neutral"}" style="margin-left:6px">${p(c.tag_name||"\u5F02\u52A8")}</span>
              ${c.plate_name?`<strong style="margin-left:6px;font-size:12px">${p(c.plate_name)}</strong>`:""}
            </div>
          </div>
          <div class="item-desc">${p(c.detail||"")}</div>
          ${Array.isArray(c.stocks)&&c.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                  ${c.stocks.slice(0,6).map(u=>{let d=Array.isArray(u)?u[1]:u?.name||u?.Name||"",f=Array.isArray(u)?u[0]:u?.code||u?.Code||"";return d?`<button type="button" class="stock-pill" data-jump-name="${p(d)}" data-jump-code="${p(f)}">${p(d)}</button>`:""}).join("")}
                </div>`:""}
        </div>`).join("")}
    </div>`:`${i}<div class="fp-empty-card">\u6682\u65E0\u76D8\u9762\u4EAE\u70B9\u65F6\u95F4\u7EBF\u6570\u636E</div>`}function FI(n){let e=n.market_stats||{},t=n.dist_bins||{},s=Number(t.up_num)||Number(e.zt_count)||0,r=Number(t.down_num)||Number(e.dt_count)||0,i=Number(e.yesterday_zt_perf||0),a=String(y.fupanReasonQuery||"").trim().toLowerCase(),c=Array.isArray(n.plate_reasons)?n.plate_reasons:[],u=c.map(d=>{if(!a)return d;let f=String(d.plate_name||"").toLowerCase().includes(a),g=(d.stocks||[]).filter(_=>f||String(_.name||"").toLowerCase().includes(a)||String(_.code||"").toLowerCase().includes(a)||String(_.plate_tag||"").toLowerCase().includes(a)||String(_.reason_text||"").toLowerCase().includes(a));return{...d,stocks:g}}).filter(d=>(d.stocks||[]).length>0);return`
    <div style="display:flex;gap:8px;align-items:center">
      <input id="fp-reason-search" class="input" type="search" placeholder="\u8BF7\u8F93\u5165\u677F\u5757/\u4E2A\u80A1/\u6DA8\u505C\u5173\u952E\u5B57\uFF08\u5982 \u91CF\u5B50 / \u6052\u5B9D / \u673A\u5668\u4EBA\uFF09" value="${p(y.fupanReasonQuery)}" />
      ${y.fupanReasonQuery?'<button type="button" class="btn btn-sm" id="fp-reason-clear">\u6E05\u7A7A</button>':""}
    </div>

    <div class="fp-summary-grid">
      <div class="fp-summary-cell">
        <span class="muted">\u6DA8\u8DCC\u5BF9\u6BD4</span>
        <span class="mono"><strong class="up">${p(e.up_count??0)}</strong> : <strong class="down">${p(e.down_count??0)}</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">\u6628\u65E5\u6DA8\u505C\u8868\u73B0</span>
        <span class="mono ${i>=0?"up":"down"}"><strong>${i>=0?"+":""}${i.toFixed(2)}%</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">\u6DA8\u8DCC\u505C(\u542BST/\u5317\u4EA4)</span>
        <span class="mono"><strong class="up">${p(s)}</strong> : <strong class="down">${p(r)}</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">\u7834\u677F\u7387</span>
        <span class="mono up"><strong>${Number(e.broken_ratio||0).toFixed(2)}%</strong></span>
      </div>
    </div>

    <div id="fp-reasons-list">
      ${Sg(u,c.length>0,a)}
    </div>`}function Sg(n,e,t){return e?n.length?n.map(s=>`
      <div class="fp-reason-card">
        <div class="fp-plate-bar">
          <span>${p(s.plate_name)} <span style="font-size:12px;font-weight:500;opacity:0.9">${p(s.stocks.length)}\u5BB6\u6DA8\u505C</span></span>
          <span style="font-size:11px;font-weight:500;opacity:0.9">\u70B9\u51FB\u4E2A\u80A1\u770BK\u7EBF</span>
        </div>
        <div class="fp-reason-scroll">
          <div class="fp-reason-colhdr">
            <span>\u80A1\u7968\u540D\u79F0</span>
            <span class="r-center">\u6DA8\u505C\u65F6\u95F4</span>
            <span class="r-center">\u72B6\u6001</span>
            <span class="r-right">\u5B9E\u9645\u6D41\u901A</span>
            <span class="r-center">\u677F\u5757</span>
            <span class="r-center">\u5F00\u677F</span>
            <span class="r-right">\u5C01\u5355</span>
          </div>
          ${(s.stocks||[]).map(r=>`
            <div class="fp-reason-item">
              <div class="fp-reason-head">
                <button type="button" class="fp-reason-stock-btn" data-jump-name="${p(r.name)}" data-jump-code="${p(r.symbol||r.code)}">
                  <strong>${p(r.name)}</strong>
                  <span class="mono dim" style="font-size:10px">${p(r.code)}</span>
                </button>
                <span class="mono r-center">${p(r.time_label||"--:--")}</span>
                <span class="r-center" style="color:var(--accent);font-weight:600;font-size:11px">${p(r.height_desc||"\u9996\u677F")}</span>
                <span class="mono r-right">${p(r.float_yi||"--")}</span>
                <span class="r-center" style="font-size:11px;color:var(--accent);line-height:1.25">${p(r.plate_tag||s.plate_name||"--")}</span>
                <span class="r-center ${r.opened==="\u662F"?"warn":""}">${p(r.opened||"\u5426")}</span>
                <span class="mono r-right">${p(r.order_yi||"--")}</span>
              </div>
              <div class="fp-reason-body">${p(r.reason_text||"\u6682\u65E0\u8BE6\u7EC6\u6DA8\u505C\u903B\u8F91")}</div>
            </div>`).join("")}
        </div>
      </div>`).join(""):`<div class="fp-empty-card">\u672A\u627E\u5230\u5339\u914D\u300C${p(t)}\u300D\u7684\u6DA8\u505C\u677F\u5757\u6216\u903B\u8F91</div>`:`
      <div class="fp-empty-card">
        <strong>\u5F53\u524D\u4E3A\u5FEB\u7167/\u5386\u53F2\u6A21\u5F0F\uFF0C\u672A\u5305\u542B\u5B8C\u6574\u677F\u5757\u6DA8\u505C\u539F\u56E0\u660E\u7EC6</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u786E\u4FDD\u76F4\u8FDE\u5F00\u76D8\u5566\u590D\u76D8\u5566\u63A5\u53E3\u6B63\u5E38\uFF0C\u5373\u53EF\u67E5\u770B 1./2. \u5B8C\u6574\u6DA8\u505C\u903B\u8F91\u3002</p>
      </div>`}function Vu(n){n?.querySelectorAll("[data-jump-name]").forEach(e=>{e.addEventListener("click",()=>ms(e.getAttribute("data-jump-name"),e.getAttribute("data-jump-code")||""))})}function he(){let n=document.getElementById("tab-fupan");if(!n||!y.snapshot&&!y.fupanla)return;let e=xI(),t=e.market_stats||{},s=DI(e.source),r=y.fupanSub,i=Number(t.yesterday_zt_perf||0),a=e.date||y.snapshot?.meta?.report_date||"--",c=(y.snapshot?.history||[]).map(k=>String(k.date||"").trim()).filter(Boolean);a&&a!=="--"&&!c.includes(a)&&c.push(a);let u=[...new Set(c)].sort((k,L)=>k<L?1:k>L?-1:0),d=u.indexOf(a),f=d>=0&&d+1<u.length?u[d+1]:"",g=d>0?u[d-1]:"",_=r==="highlights"?MI(e):r==="reasons"?FI(e):VI(e),I=e.cls?.emotion||null,N=String(e.cls?.commentary||"").trim(),C=I?`
        ${I.turnover_str?`<span class="dim">|</span><span>\u5B9E\u65F6\u91CF\u80FD <strong class="mono">${p(I.turnover_str)}</strong>${I.turnover_change_str?`<span class="mono ${String(I.turnover_change_str).startsWith("-")?"down":"up"}" style="font-size:11px;margin-left:2px">(${p(I.turnover_change_str)})</span>`:""}</span>`:""}
        ${I.preview_energy_str?`<span class="dim">|</span><span>\u9884\u6D4B <strong class="mono">${p(I.preview_energy_str)}</strong></span>`:""}
        ${I.up_ratio_str?`<span class="dim">|</span><span>\u5C01\u677F <strong class="mono up">${p(I.up_ratio_str)}</strong></span>`:""}
        ${I.market_degree?`<span class="dim">|</span><span>\u6E29\u5EA6 <strong class="mono ${Number(I.market_degree)>=50?"up":"down"}">${p(I.market_degree)}</strong></span>`:""}`:"",S=N?`
    <div class="cls-commentary-bar">
      <span class="badge badge-accent" style="flex-shrink:0">\u8D22\u8054\u793E\u76D8\u8BC4</span>
      <span class="cls-c-txt">${p(N)}</span>
    </div>`:"";n.innerHTML=`
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        <span>\u6DA8\u505C<b class="up mono">${p(t.zt_count??0)}</b></span>
        <span class="dim">/</span>
        <span>\u8DCC\u505C<b class="down mono">${p(t.dt_count??0)}</b></span>
        <span class="dim">|</span>
        <span>\u6DA8\u8DCC <strong class="up mono">${p(t.up_count??0)}</strong>:<strong class="down mono">${p(t.down_count??0)}</strong></span>
        <span class="dim">|</span>
        <span>\u6628\u677F <strong class="mono ${i>=0?"up":"down"}">${i>=0?"+":""}${i.toFixed(2)}%</strong></span>
        <span class="dim">|</span>
        <span>\u7834\u677F <strong class="mono up">${Number(t.broken_ratio||0).toFixed(1)}%</strong></span>
        ${C}
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <span class="badge ${s.cls}">${s.text}</span>
        <div class="fp-date-switcher" style="display:inline-flex;align-items:center;gap:4px">
          <button type="button" class="btn btn-sm" id="fp-date-prev" ${f?"":"disabled"} title="${f?`\u4E0A\u4E00\u4EA4\u6613\u65E5 ${f}`:"\u5DF2\u662F\u8BB0\u5F55\u6700\u65E9\u65E5\u671F"}" style="padding:2px 6px">\u25C0</button>
          <select id="fp-date-select" class="select mono" aria-label="\u5207\u6362\u590D\u76D8\u4EA4\u6613\u65E5" style="height:26px;padding:0 6px;font-size:12px;width:auto;min-width:108px">
            ${u.length?u.map(k=>`<option value="${p(k)}" ${k===a?"selected":""}>${p(k)}</option>`).join(""):`<option value="${p(a)}" selected>${p(a)}</option>`}
          </select>
          <button type="button" class="btn btn-sm" id="fp-date-next" ${g?"":"disabled"} title="${g?`\u4E0B\u4E00\u4EA4\u6613\u65E5 ${g}`:"\u5DF2\u662F\u6700\u65B0\u4EA4\u6613\u65E5"}" style="padding:2px 6px">\u25B6</button>
        </div>
        <button type="button" class="btn btn-sm" id="fp-refresh-btn" title="\u5237\u65B0\u590D\u76D8\u5566\u6570\u636E">\u21BB</button>
      </div>
    </div>

    ${S}
    ${OI(e.abnormal)}

    <div class="fp-subtabs" role="tablist" aria-label="\u590D\u76D8\u5566\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${r==="highlights"?"active":""}" data-fp-sub="highlights">\u76D8\u9762\u68B3\u7406</button>
      <button type="button" class="fp-subtab ${r==="market"?"active":""}" data-fp-sub="market">\u5E02\u573A\u52A8\u5411</button>
      <button type="button" class="fp-subtab ${r==="reasons"?"active":""}" data-fp-sub="reasons">\u6DA8\u505C\u539F\u56E0</button>
    </div>

    ${_}
  `,document.getElementById("fp-goto-abnormal")?.addEventListener("click",()=>at("strategy")),document.getElementById("fp-date-prev")?.addEventListener("click",()=>{f&&us(f)}),document.getElementById("fp-date-next")?.addEventListener("click",()=>{g&&us(g)}),document.getElementById("fp-date-select")?.addEventListener("change",k=>{let L=k.target.value;L&&us(L)}),document.getElementById("fp-refresh-btn")?.addEventListener("click",async k=>{let L=k.currentTarget;L.disabled=!0,L.textContent="\u2026";try{y.lhbRangeData=null,await Promise.all([qu(),zu(!0)]),fs(),z("\u5DF2\u5237\u65B0\u590D\u76D8\u5566\u6700\u65B0\u76D8\u9762")}catch{z("\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{L.disabled=!1,L.textContent="\u21BB"}}),n.querySelectorAll("[data-fp-sub]").forEach(k=>{k.addEventListener("click",()=>{y.fupanSub=k.getAttribute("data-fp-sub"),he()})}),n.querySelectorAll("[data-fp-mmode]").forEach(k=>{k.addEventListener("click",()=>{y.fupanMarketMode=k.getAttribute("data-fp-mmode"),y.selectedFupanStock=null,he()})}),n.querySelectorAll("[data-fp-hmode]").forEach(k=>{k.addEventListener("click",()=>{y.fupanHighlightMode=k.getAttribute("data-fp-hmode"),he()})}),n.querySelectorAll("[data-fp-pool]").forEach(k=>{k.addEventListener("click",()=>{y.fupanPoolMode=k.getAttribute("data-fp-pool")==="dt"?"dt":"zb",he()})}),n.querySelectorAll("[data-cls-fdays]").forEach(k=>{k.addEventListener("click",()=>{y.clsFundDays=k.getAttribute("data-cls-fdays")==="d5"?"d5":"d1",he()})}),n.querySelectorAll("[data-cls-ffilter]").forEach(k=>{k.addEventListener("click",()=>{y.clsFeedFilter=k.getAttribute("data-cls-ffilter")||"all",he()})}),document.getElementById("cls-feed-search")?.addEventListener("input",k=>{y.clsFeedQuery=k.target.value||"";let{total:L,filtered:$}=Gu(e),J=document.getElementById("cls-feed-count");J&&(J.textContent=Tg(L,$.length));let j=document.getElementById("cls-feed-list");j&&(j.innerHTML=Ag(e,$),Vu(j))}),n.querySelectorAll("[data-fp-lhb]").forEach(k=>{k.addEventListener("click",()=>{let L=k.getAttribute("data-fp-lhb");if(y.fupanLhbMode=L,y.selectedLhbStock=null,L==="range"&&!y.lhbRangeData&&!y.lhbRangeLoading){cg(y.lhbRangeDays||5);return}he()})}),n.querySelectorAll("[data-lhb-rdays]").forEach(k=>{k.addEventListener("click",()=>{let L=Number(k.getAttribute("data-lhb-rdays"))||5;cg(L)})}),n.querySelectorAll("[data-lhb-rsort]").forEach(k=>{k.addEventListener("click",()=>{y.lhbRangeSort=k.getAttribute("data-lhb-rsort")==="net"?"net":"days",he()})}),n.querySelectorAll("[data-fp-lhbcat]").forEach(k=>{k.addEventListener("click",()=>{y.fupanLhbCat=k.getAttribute("data-fp-lhbcat"),he()})}),n.querySelectorAll("[data-lhb-sort]").forEach(k=>{k.addEventListener("click",()=>{let L=k.getAttribute("data-lhb-sort"),$=y.lhbStockSort||{col:"net_amt",dir:"desc"},J=$.col===L&&$.dir==="desc"?"asc":"desc";y.lhbStockSort={col:L,dir:J},he()})}),n.querySelectorAll("[data-lhb-open]").forEach(k=>{k.addEventListener("click",()=>{let L=k.getAttribute("data-lhb-open"),$=k.getAttribute("data-lhb-date")||e.lhb?.date||e.date||"";L&&ds(L,$)})}),n.querySelectorAll("[data-fp-ddsort]").forEach(k=>{k.addEventListener("click",()=>{y.fupanDrawdownSort=k.getAttribute("data-fp-ddsort"),he()})}),n.querySelectorAll("[data-fp-theme]").forEach(k=>{k.addEventListener("click",()=>{let L=k.getAttribute("data-fp-theme");y.fupanThemeFilter=y.fupanThemeFilter===L?null:L,he()})}),document.getElementById("fp-clear-theme")?.addEventListener("click",()=>{y.fupanThemeFilter=null,he()}),n.querySelectorAll("[data-fp-stock]").forEach(k=>{k.addEventListener("click",()=>{let L=k.getAttribute("data-fp-stock"),$=y.selectedFupanStock===L?null:L;y.selectedFupanStock=$,he(),$&&setTimeout(()=>{document.getElementById("fp-stock-drawer")?.scrollIntoView({behavior:"smooth",block:"nearest"})},40)})}),document.getElementById("fp-close-drawer")?.addEventListener("click",()=>{y.selectedFupanStock=null,he()}),document.getElementById("fp-open-kline")?.addEventListener("click",()=>{let k=(e.ladder_stocks||[]).find(L=>L.code===y.selectedFupanStock);k&&ms(k.name,k.symbol||k.code)}),document.getElementById("fp-add-wl")?.addEventListener("click",async()=>{let k=(e.ladder_stocks||[]).find($=>$.code===y.selectedFupanStock);if(!k||!await En())return;let L=Ig(e,k.code,k.name);try{await cs({code:k.symbol||k.code,name:k.name,sector:k.plate_name||k.theme_name||"",entryPlan:`${k.height===1?"\u9996\u677F":`${k.height}\u677F`}\u68AF\u961F\u89C2\u5BDF\uFF0C\u6838\u9A8C\u5206\u65F6\u627F\u63A5\u4E0E\u5C01\u5355\u8D28\u91CF`,stopLoss:"\u8DCC\u7834\u6628\u65E5\u6DA8\u505C\u6536\u76D8\u4EF7\u9632\u5B88",positionPlan:"\u5F85\u5B9A",status:"watching",note:String(L?.reason_text||k.limit_reason||"").slice(0,180)}),z(`\u5DF2\u5C06 ${k.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}});let O=document.getElementById("fp-reason-search");O&&O.addEventListener("input",k=>{y.fupanReasonQuery=k.target.value;let L=String(y.fupanReasonQuery||"").trim().toLowerCase(),$=Array.isArray(e.plate_reasons)?e.plate_reasons:[],J=$.map(T=>{if(!L)return T;let v=String(T.plate_name||"").toLowerCase().includes(L),b=(T.stocks||[]).filter(E=>v||String(E.name||"").toLowerCase().includes(L)||String(E.code||"").toLowerCase().includes(L)||String(E.plate_tag||"").toLowerCase().includes(L)||String(E.reason_text||"").toLowerCase().includes(L));return{...T,stocks:b}}).filter(T=>(T.stocks||[]).length>0),j=document.getElementById("fp-reasons-list");j&&(j.innerHTML=Sg(J,$.length>0,L),Vu(j))}),document.getElementById("fp-reason-clear")?.addEventListener("click",()=>{y.fupanReasonQuery="",he()}),Vu(n),y.tab==="fupan"&&y.fupanSub==="market"&&y.fupanMarketMode==="tianti"&&setTimeout(()=>ju("chart-height-fp","heightFp"),20)}function ls(n){return((Number(n)||0)/1e4).toFixed(2)}function $u(n){let e=Number(n)||0,t=Math.abs(e),s=e<0?"-":"";return t>=1e8?`${s}${(t/1e8).toFixed(2)}\u4EBF`:t>=1e4?`${s}${(t/1e4).toFixed(2)}\u4E07`:`${s}${Math.round(t)}\u5143`}function Mu(n,e){return n.map((t,s)=>{if(s<e-1)return null;let r=0;for(let i=s-e+1;i<=s;i+=1)r+=n[i].close;return Number((r/e).toFixed(2))})}function UI(n){if(!window.echarts)return;let e=document.getElementById("chart-lhb-kline");if(!e)return;let t=Array.isArray(n?.klines)?n.klines:[];if(!t.length)return;hs("lhbKline");let s=window.echarts.init(e);y.charts.lhbKline=s;let r=se("--text-muted"),i=se("--border"),a=se("--up"),c=se("--down"),u=se("--warn"),d=se("--accent"),f=t.map(C=>C.date),g=new Map(f.map((C,S)=>[C,S])),_=t.map(C=>[C.open,C.close,C.low,C.high]),I=n.date||"",N=(n.lhb_history||[]).filter(C=>g.has(C.date)).map(C=>{let S=g.get(C.date),O=C.date===I;return{name:C.date,value:"\u699C",coord:[S,t[S].high],symbol:"circle",symbolSize:O?22:17,symbolOffset:[0,-12],itemStyle:{color:O?"#e11d48":"rgba(244, 63, 94, 0.85)",borderColor:O?"#fff":"rgba(255,255,255,0.6)",borderWidth:O?1.5:.8},label:{show:!0,color:"#fff",fontSize:O?10:9,fontWeight:700,formatter:"\u699C"}}});s.setOption({animation:!1,grid:{left:42,right:12,top:30,bottom:26},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:se("--surface-3"),borderColor:i,textStyle:{color:se("--text"),fontSize:11}},xAxis:{type:"category",data:f.map(C=>C.slice(5)),axisLabel:{color:r,fontSize:9},axisLine:{lineStyle:{color:i}}},yAxis:{scale:!0,axisLabel:{color:r,fontSize:9},splitLine:{lineStyle:{color:i,type:"dashed",opacity:.4}}},series:[{name:"\u65E5K",type:"candlestick",data:_,itemStyle:{color:a,color0:c,borderColor:a,borderColor0:c},markPoint:{data:N},markArea:I&&g.has(I)?{silent:!0,itemStyle:{color:"rgba(244, 63, 94, 0.12)"},data:[[{xAxis:g.get(I)},{xAxis:g.get(I)}]]}:void 0},{name:"MA5",type:"line",data:Mu(t,5),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:u}},{name:"MA10",type:"line",data:Mu(t,10),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:d}},{name:"MA20",type:"line",data:Mu(t,20),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:"#a78bfa"}}]}),s.on("click",C=>{C.componentType==="markPoint"&&C.name&&ds(n.code,C.name)})}function Fu(){let n=document.getElementById("lhb-modal-body"),e=document.getElementById("lhb-modal-title"),t=document.getElementById("lhb-modal-code");if(!n)return;let{code:s,loading:r,data:i}=y.lhbModal;if(e&&(e.textContent=i?.name||s||"--"),t&&(t.textContent=i?.symbol||s||"--"),r){n.innerHTML='<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u62C9\u53D6 65 \u65E5 K \u7EBF\u4E0E\u5E2D\u4F4D\u660E\u7EC6...</p></div>';return}if(!i){n.innerHTML='<div class="fp-empty-card">\u6682\u672A\u83B7\u53D6\u5230\u8BE5\u80A1\u9F99\u864E\u699C\u8BE6\u60C5</div>';return}let a=i.active||{},c=Array.isArray(i.lhb_history)?i.lhb_history:[],u=c.findIndex(C=>C.date===i.date),d=u>=0&&u+1<c.length?c[u+1].date:"",f=u>0?c[u-1].date:"",g={inst:"lhb-cat-inst",north:"lhb-cat-north",youzi:"lhb-cat-youzi",foreign:"lhb-cat-foreign",quant:"lhb-cat-quant",retail:"lhb-cat-retail"},_=(C,S)=>!C||!C.length?'<div class="dim" style="padding:10px;font-size:12px;text-align:center">\u6682\u65E0\u5E2D\u4F4D\u660E\u7EC6</div>':C.map(O=>{let k=String(O.name||"").replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""),L=S==="buy"?`<span class="up mono"><strong>${ls(O.buy_amt)}</strong></span>`:`<span class="down mono"><strong>${ls(O.sell_amt)}</strong></span>`,$=S==="buy"?O.sell_amt>0?`<span class="down mono">${ls(O.sell_amt)}</span>`:'<span class="dim mono">0.00</span>':O.buy_amt>0?`<span class="up mono">${ls(O.buy_amt)}</span>`:'<span class="dim mono">0.00</span>';return`
          <div class="lhb-seat-line">
            <div style="min-width:0;display:flex;align-items:center;gap:5px;flex-wrap:wrap">
              ${O.tag?`<span class="lhb-cat-badge ${g[O.category]||"lhb-cat-quant"}">${p(O.tag)}</span>`:""}
              <span style="line-height:1.3">${p(k)}</span>
            </div>
            <div class="lhb-seat-amounts">${L}${$}</div>
          </div>`}).join(""),I=Number(a.change_pct||0),N=Number(i.net_total||0);n.innerHTML=`
    <div id="chart-lhb-kline" style="width:100%;height:205px"></div>

    <div class="lhb-date-nav">
      <div style="display:flex;align-items:center;gap:8px;font-size:13px">
        <span class="muted">\u6536\u76D8</span>
        <strong class="mono ${I>=0?"up":"down"}">${Number(a.close||0).toFixed(2)}</strong>
        <strong class="mono ${I>=0?"up":"down"}">${I>=0?"+":""}${I.toFixed(2)}%</strong>
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="lhb-date-older" ${d?"":"disabled"} style="padding:2px 8px" title="\u4E0A\u4E00\u4E0A\u699C\u65E5">\u25C0</button>
        <select id="lhb-date-select" class="select date-picker-select mono" style="padding:3px 6px;font-size:11px">
          ${c.map(C=>`<option value="${p(C.date)}" ${C.date===i.date?"selected":""}>${p(C.date)}${C.is_3day?" (3\u65E5)":""}</option>`).join("")}
        </select>
        <button type="button" class="btn btn-sm" id="lhb-date-newer" ${f?"":"disabled"} style="padding:2px 8px" title="\u4E0B\u4E00\u4E0A\u699C\u65E5">\u25B6</button>
      </div>
    </div>

    <div class="lhb-kpi-strip">
      <div><span class="muted">\u6D41\u901A\u5E02\u503C</span> <strong class="mono">${a.free_cap?$u(a.free_cap):"--"}</strong></div>
      <div><span class="muted">\u6362\u624B\u7387</span> <strong class="mono">${a.turnover_pct?`${a.turnover_pct.toFixed(2)}%`:"--"}</strong></div>
      <div><span class="muted">\u4ECA\u65E5\u51C0\u4E70</span> <strong class="mono ${N>=0?"up":"down"}">${N>=0?"+":""}${$u(N)}</strong></div>
      <div><span class="muted">\u6210\u4EA4\u989D</span> <strong class="mono">${a.accum_amount?$u(a.accum_amount):"--"}</strong></div>
    </div>

    ${a.reason?`<div class="dim" style="font-size:11px;padding:0 2px">\u4E0A\u699C\u7406\u7531\uFF1A<span style="color:var(--text-muted)">${p(a.reason)}</span>\uFF08\u5171 ${c.length} \u6B21\u4E0A\u699C \xB7 \u53EF\u70B9 K \u7EBF\u4E0A\u7EA2\u300C\u699C\u300D\u5207\u6362\u65E5\u671F\uFF09</div>`:""}

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u4E70\u5165\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u4E70\u4E0B\u5356</span>
      </div>
      ${_(i.seats?.buy,"buy")}
      <div class="lhb-seat-footer">
        <span class="muted">\u4E70\u5165\u603B\u8BA1</span>
        <span class="up mono">${ls(i.buy_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u5356\u51FA\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u5356\u4E0B\u4E70</span>
      </div>
      ${_(i.seats?.sell,"sell")}
      <div class="lhb-seat-footer">
        <span class="muted">\u5356\u51FA\u603B\u8BA1</span>
        <span class="down mono">${ls(i.sell_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="drawer-actions" style="justify-content:flex-end">
      <button type="button" class="btn btn-sm" id="lhb-modal-kline">\u770B\u5B8C\u6574 K \u7EBF\u5206\u6790 \u2192</button>
      <button type="button" class="btn btn-primary btn-sm" id="lhb-modal-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
    </div>
  `,document.getElementById("lhb-date-older")?.addEventListener("click",()=>{d&&ds(i.code,d)}),document.getElementById("lhb-date-newer")?.addEventListener("click",()=>{f&&ds(i.code,f)}),document.getElementById("lhb-date-select")?.addEventListener("change",C=>{C.target.value&&ds(i.code,C.target.value)}),document.getElementById("lhb-modal-kline")?.addEventListener("click",()=>{Co(),ms(i.name,i.symbol)}),document.getElementById("lhb-modal-wl")?.addEventListener("click",async()=>{if(!await En())return;let C=[...new Set([...i.seats?.buy||[],...i.seats?.sell||[]].map(S=>S.tag).filter(Boolean))];try{await cs({code:i.symbol||i.code,name:i.name,sector:C.length?`\u9F99\u864E\u699C:${C.slice(0,3).join("/")}`:"\u9F99\u864E\u699C",entryPlan:"\u6838\u9A8C\u6B21\u65E5\u6EA2\u4EF7\u4E0E\u673A\u6784/\u6E38\u8D44\u627F\u63A5\u529B\u5EA6",stopLoss:`\u8DCC\u7834\u9F99\u864E\u699C\u5F53\u65E5\u6536\u76D8\u4EF7 ${Number(a.close||0).toFixed(2)} \u5143\u9632\u5B88`,positionPlan:"\u5F85\u5B9A",status:"watching",note:String(a.reason||"").slice(0,180)}),z(`\u5DF2\u5C06 ${i.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}}),setTimeout(()=>UI(i),30)}async function ds(n,e=""){let t=document.getElementById("lhb-detail-modal");if(!t)return;let s=String(n||"").replace(/^(sh|sz|bj)/i,"").trim();if(s){t.classList.remove("hidden"),y.lhbModal={code:s,date:e,data:y.lhbModal.code===s?y.lhbModal.data:null,loading:!0},Fu();try{let r=e?`?date=${encodeURIComponent(e)}`:"",i=await fetch(`/api/lhb/stock/${encodeURIComponent(s)}${r}`),a=await i.json();if(!i.ok)throw new Error(a.error||"\u52A0\u8F7D\u5931\u8D25");y.lhbModal={code:s,date:a.date,data:a,loading:!1},Fu()}catch(r){y.lhbModal={code:s,date:e,data:null,loading:!1},Fu(),z(r?.message||"\u83B7\u53D6\u5355\u80A1\u9F99\u864E\u699C\u8BE6\u60C5\u5931\u8D25",3e3)}}}function Co(){document.getElementById("lhb-detail-modal")?.classList.add("hidden"),hs("lhbKline")}function lg(n){let e=y.fupanla?.lhb?.items||[];if(!e.length||!y.lhbModal.code)return;let t=e.findIndex(r=>r.code===y.lhbModal.code),s=t<0?0:(t+n+e.length)%e.length;ds(e[s].code,y.fupanla?.lhb?.date||"")}function ug(n){let e=String(n??"").match(/(\d+)/);return e?Number(e[1]):0}function ju(n,e){if(!window.echarts||!y.snapshot)return;let t=document.getElementById(n);if(!t)return;let s=[...y.snapshot.history||[]].reverse();if(!s.length)return;hs(e);let r=window.echarts.init(t);y.charts[e]=r;let i=se("--text-muted"),a=se("--border"),c=se("--up"),u=se("--accent"),d=s.map(I=>Number(I.zt_count)||0),f=d.filter(I=>I>0&&I<=300),g=f.length?Math.max(...f):120,_=Math.max(100,Math.ceil(g*1.25/20)*20);r.setOption({animation:!1,grid:{left:32,right:38,top:24,bottom:26},legend:{top:0,textStyle:{color:i,fontSize:10},data:["\u6700\u9AD8\u8FDE\u677F","\u6DA8\u505C\u5BB6\u6570"]},tooltip:{trigger:"axis",backgroundColor:se("--surface-3"),borderColor:a,textStyle:{color:se("--text"),fontSize:12},formatter:I=>{let N=I?.[0]?.dataIndex??0,C=s[N];if(!C)return"";let S=ug(C.max_height),O=Number(C.zt_count)||0,k=O>_?' <span style="color:#f59e0b">\uFF08\u4E0A\u6E38\u6781\u503C\uFF0C\u67F1\u9AD8\u5DF2\u622A\u9876\uFF09</span>':"";return`
          <div style="font-weight:700;margin-bottom:2px">${p(C.date)}</div>
          <div>\u6700\u9AD8\u8FDE\u677F\uFF1A<strong style="color:${c}">${S}\u677F</strong>${C.top_stock?`\uFF08${p(C.top_stock)}\uFF09`:""}</div>
          <div>\u6DA8\u505C\u5BB6\u6570\uFF1A<strong>${O}</strong> \u5BB6${k} \xB7 \u8DCC\u505C ${p(C.dt_count??0)} \u5BB6</div>
          <div>\u60C5\u7EEA\u5EA6\uFF1A${p(C.degree??"--")} \u5206\uFF08${p(C.status||"")}\uFF09</div>`}},xAxis:{type:"category",data:s.map(I=>String(I.date||"").slice(5)),axisLabel:{color:i,fontSize:10},axisLine:{lineStyle:{color:a}}},yAxis:[{type:"value",name:"\u677F",nameTextStyle:{color:i,fontSize:10},minInterval:1,axisLabel:{color:i,fontSize:10,formatter:"{value}"},splitLine:{lineStyle:{color:a,type:"dashed",opacity:.45}}},{type:"value",name:"\u5BB6",max:_,nameTextStyle:{color:i,fontSize:10},axisLabel:{color:i,fontSize:10},splitLine:{show:!1}}],series:[{name:"\u6DA8\u505C\u5BB6\u6570",type:"bar",yAxisIndex:1,barMaxWidth:12,data:d.map(I=>({value:Math.min(I,_),itemStyle:{color:I>_?"#f59e0b":u,opacity:I>_?.55:.3,borderRadius:[2,2,0,0]}}))},{name:"\u6700\u9AD8\u8FDE\u677F",type:"line",yAxisIndex:0,smooth:!1,symbol:"circle",symbolSize:6,lineStyle:{color:c,width:2.2},itemStyle:{color:c},label:{show:!0,position:"top",color:c,fontSize:9,formatter:I=>I.value>0?`${I.value}`:""},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(244, 63, 94, 0.22)"},{offset:1,color:"rgba(244, 63, 94, 0.02)"}])},data:s.map(I=>ug(I.max_height))}]}),r.on("click",I=>{let N=s[I.dataIndex];N&&N.date&&us(N.date)})}function ms(n,e=""){let s=(Array.isArray(y.snapshot?.focus)?y.snapshot.focus:[]).find(r=>e&&r.code===e||n&&r.name===n);s?(y.selectedFocusCode=s.code,Do(),at("focus"),z(`\u5DF2\u5B9A\u4F4D ${s.name} \u65E5 K \u7EBF`)):(at("focus"),setTimeout(()=>{let r=document.getElementById("wl-code"),i=document.getElementById("wl-name");r&&e&&(r.value=e),i&&n&&(i.value=n)},60),z(`${n||e} \u6682\u672A\u542B K \u7EBF\u5FEB\u7167\uFF0C\u5DF2\u4E3A\u4F60\u9884\u586B\u81F3\u65B0\u589E\u89C2\u5BDF\u6C60\u8868\u5355`,3500))}function BI(){if(!window.echarts||!y.snapshot)return;let n=se("--text-muted"),e=se("--border"),t=se("--up"),s=se("--down"),r=se("--warn"),i=document.getElementById("chart-history");if(i){hs("history");let c=[...y.snapshot.history||[]].reverse(),u=window.echarts.init(i);y.charts.history=u,u.setOption({animation:!1,grid:{left:32,right:14,top:18,bottom:26},tooltip:{trigger:"axis",backgroundColor:se("--surface-3"),borderColor:e,textStyle:{color:se("--text"),fontSize:12}},xAxis:{type:"category",data:c.map(d=>String(d.date||"").slice(5)),axisLabel:{color:n,fontSize:10},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",min:0,max:100,axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{name:"\u60C5\u7EEA\u5EA6",type:"line",smooth:!0,symbolSize:5,data:c.map(d=>Number(d.degree)||0),lineStyle:{color:r,width:2},itemStyle:{color:r},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(245, 158, 11, 0.28)"},{offset:1,color:"rgba(245, 158, 11, 0.02)"}])},markLine:{silent:!0,symbol:"none",label:{show:!1},data:[{yAxis:80,lineStyle:{color:t,type:"dashed",width:1}},{yAxis:25,lineStyle:{color:s,type:"dashed",width:1}}]}}]}),u.on("click",d=>{let f=c[d.dataIndex];f&&f.date&&us(f.date)})}let a=document.getElementById("chart-dist");if(a){hs("dist");let c=y.snapshot.mood?.distribution_bins||{},u=["\u8DCC\u505C","<-8","-8~-6","-6~-4","-4~-2","-2~0","\u5E73","0~2","2~4","4~6","6~8",">8","\u6DA8\u505C"],d=[c.down_num||0,c.down_10||0,c.down_8||0,c.down_6||0,c.down_4||0,c.down_2||0,c.flat_num||0,c.up_2||0,c.up_4||0,c.up_6||0,c.up_8||0,c.up_10||0,c.up_num||0],f=window.echarts.init(a);y.charts.dist=f,f.setOption({animation:!1,grid:{left:36,right:12,top:18,bottom:28},tooltip:{trigger:"axis",backgroundColor:se("--surface-3"),borderColor:e,textStyle:{color:se("--text"),fontSize:12}},xAxis:{type:"category",data:u,axisLabel:{color:n,fontSize:9,interval:0,rotate:28},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{type:"bar",data:d.map((g,_)=>({value:g,itemStyle:{color:_<6?s:_===6?n:t,borderRadius:[3,3,0,0]}}))}]})}}function jI(){let n=y.fupanla?.abnormal||y.snapshot?.dingpan_lite?.abnormal||null;if(!n||!n.available)return`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8\u89E6\u7EBF\u8FDB\u5EA6\u6761</div>
          <span class="badge badge-neutral">\u6682\u65E0\u76F4\u8FDE\u6570\u636E</span>
        </div>
        <div class="muted" style="font-size:12px">\u5F53\u524D\u4EA4\u6613\u65E5\u5FEB\u7167\u6682\u672A\u9644\u5E26\u4E25\u91CD\u5F02\u52A8\u504F\u79BB\u503C\u5217\u8868\uFF0C\u53EF\u4F7F\u7528\u4E0B\u65B9\u901F\u7B97\u5668\u6D4B\u7B97\u3002</div>
      </div>`;let e=new Set,t=[],s=(r,i)=>{(r||[]).forEach(a=>{let c=`${a.code}|${a.rule_short}|${a.window_days}`;e.has(c)||(e.add(c),t.push({...a,_badge:i}))})};return s(n.tomorrow_triggers,"\u660E\u65E5\u9884\u8B66"),s(n.today_triggers,"\u4ECA\u65E5\u89E6\u7EBF"),s(n.hot_deviation,"\u9AD8\u504F\u79BB"),s(n.zdjk_list,"\u91CD\u70B9\u76D1\u63A7"),t.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">\u5F00\u76D8\u5566\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8\u89E6\u7EBF\u8FDB\u5EA6\u6761</div>
        <span class="panel-sub mono">\u57FA\u51C6 ${p(n.date||"--")} \xB7 \u5171 ${p(t.length)} \u6761</span>
      </div>
      <div class="grid-2">
        ${t.map(r=>{let i=String(r.rule_short||""),a=i.includes("200")?200:100,c=Math.max(0,Number(r.deviation_pct)||0),u=Math.min(100,c/a*100),d=u>=90||r.is_triggered?"danger":u>=75?"warn":"",f=Number(r.required_change_pct),g=Number.isFinite(f)?`${f>=0?"+":""}${f.toFixed(2)}%`:"--",_=Number(r.trigger_price)>0?`${Number(r.trigger_price).toFixed(2)}\u5143`:"--";return`
              <div class="mini-card clickable" data-jump-name="${p(r.name)}" data-jump-code="${p(r.symbol||r.code)}" style="cursor:pointer">
                <div class="item-top" style="flex-wrap:wrap">
                  <div>
                    <strong>${p(r.name)}</strong>
                    <span class="mono dim" style="margin-left:5px">${p(r.code)}</span>
                    ${r.tag?`<span class="badge badge-neutral" style="margin-left:5px">${p(r.tag)}</span>`:""}
                  </div>
                  <span class="badge ${d==="danger"?"badge-up":d==="warn"?"badge-warn":"badge-down"}">${p(r._badge)}</span>
                </div>
                <div class="item-desc mono" style="margin-top:6px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <span>${p(i||`${a}%\u89C4\u5219`)}\uFF08\u7B2C${p(r.window_days||"--")}\u65E5\uFF09</span>
                  <strong class="${d==="danger"?"up":d==="warn"?"warn":"down"}">${c.toFixed(2)}% / ${a}%</strong>
                </div>
                <div class="abn-bar-track">
                  <div class="abn-bar-fill ${d}" style="width:${u.toFixed(1)}%"></div>
                </div>
                <div class="item-desc" style="margin-top:6px">
                  \u89E6\u7EBF\u6DA8\u5E45\uFF1A<strong class="up mono">${g}</strong> \xB7 \u89E6\u7EBF\u4EF7\uFF1A<strong class="mono">${_}</strong>
                  ${r.space_pct!=null?` \xB7 \u5269\u4F59\u7A7A\u95F4 <span class="mono">${Number(r.space_pct).toFixed(2)}%</span>`:""}
                </div>
              </div>`}).join("")}
      </div>
    </div>`:`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8\u89E6\u7EBF\u8FDB\u5EA6\u6761</div>
          <span class="badge badge-down">\u4ECA\u65E5\u65E0\u903C\u8FD1\u7EA2\u7EBF\u6807\u7684</span>
        </div>
        <div class="muted" style="font-size:12px">\u57FA\u51C6\u65E5 ${p(n.date||"--")} \xB7 \u5168\u5E02\u573A\u6682\u65E0\u4E25\u91CD\u5F02\u52A8\u5373\u5C06\u89E6\u7EBF\u9884\u8B66\u3002</div>
      </div>`}function qI(){let e=(y.snapshot?.crowding||{}).monitor_tracks||{},t=y.snapshot?.strategy?.crowding_monitor_plan||null,s=e.sectors_ranked||[],r=e.space_dragons||[],i=e.trend_cores||[],a=e.broken_recovery||[],c=e.speculative_bonds||[],u=t&&t.headline?`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">${p(t.title||"\u62B1\u56E2\u65B9\u5411\u4E0E\u98CE\u63A7\u951A\u70B9")}</div>
          ${t.primary_sector?`<span class="badge badge-warn">\u89C2\u5BDF\u4E3B\u7EBF \xB7 ${p(t.primary_sector)}</span>`:""}
        </div>
        <div class="alert-bar amber"><strong>${p(t.headline)}</strong></div>
        ${t.stance?`<p class="item-desc" style="margin-top:8px">${p(t.stance)}</p>`:""}
        ${(t.stock_rows||[]).length?`
          <div class="table-wrap" style="margin-top:10px">
            <table class="data-table">
              <thead><tr><th>\u951A\u5B9A\u6807\u7684</th><th>\u5B9A\u4F4D</th><th>\u5224\u65AD\u7ED3\u8BBA</th><th>\u4E3B\u89E6\u53D1\u6761\u4EF6</th></tr></thead>
              <tbody>
                ${t.stock_rows.map(f=>`
                  <tr class="clickable" data-jump-name="${p(f.name)}" data-jump-code="${p(f.code||"")}">
                    <td><strong>${p(f.name)}</strong> <span class="mono dim">${p(f.code||"")}</span></td>
                    <td><span class="badge badge-neutral">${p(f.sector||"")}</span></td>
                    <td style="font-size:12px">${p(f.verdict||"")}</td>
                    <td style="font-size:12px" class="muted">${p(f.trigger||"")}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:""}
        ${(t.opp_scenarios||[]).length?`
          <div class="grid-2" style="margin-top:10px">
            ${t.opp_scenarios.map(f=>`
              <div class="mini-card">
                <div class="item-top">
                  <strong>${p(f.title)}</strong>
                  <span class="badge badge-accent">${p(f.action||"")}</span>
                </div>
                <div class="item-desc">\u89E6\u53D1\uFF1A${p(f.trigger||"")}</div>
                ${f.invalid?`<div class="item-desc down">\u5931\u6548\uFF1A${p(f.invalid)}</div>`:""}
              </div>`).join("")}
          </div>`:""}
      </div>`:"",d=r.length||i.length||a.length||c.length||s.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u62B1\u56E2\u68AF\u961F\u4E0E\u677F\u5757\u5F3A\u5EA6</div>
          <span class="panel-sub mono">\u57FA\u51C6 ${p(e.baseline_date||"")}</span>
        </div>
        ${s.length?`
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>\u677F\u5757\u540D\u79F0</th><th>\u9636\u6BB5\u5B9A\u6027</th><th>\u6DA8\u505C/\u664B\u7EA7</th><th>\u6700\u9AD8\u677F</th><th>\u4E0A\u6DA8\u5360\u6BD4</th><th>\u5F3A\u5EA6\u5206</th></tr></thead>
              <tbody>
                ${s.slice(0,8).map(f=>`
                  <tr>
                    <td><strong>${p(f.name)}</strong></td>
                    <td><span class="badge ${String(f.sector_type||"").includes("\u4E3B\u5347")?"badge-up":"badge-warn"}">${p(f.sector_type||"--")}</span></td>
                    <td class="mono">${p(f.count??0)} / ${p(f.continuation_count??0)}</td>
                    <td class="mono">${p(f.max_height??0)}\u677F</td>
                    <td class="mono ${Number(f.sector_up_ratio_pct)>=50?"up":"down"}">${Number(f.sector_up_ratio_pct||0).toFixed(1)}%</td>
                    <td class="mono"><strong>${Number(f.composite_score||0).toFixed(1)}</strong></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:""}
        ${r.length?`
          <details class="details-toggle" open>
            <summary>\u7A7A\u95F4\u9F99\u68AF\u961F\uFF08${r.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${r.slice(0,6).map(f=>`
                <div class="mini-card clickable" data-jump-name="${p(f.name)}" data-jump-code="${p(f.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${p(f.name)} <span class="mono dim">${p(f.limit_streak||"")}\u677F</span></strong>
                    <span class="mono ${Number(f.r1)>=0?"up":"down"}">${Number(f.r1)>=0?"+":""}${Number(f.r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${p(f.sector||"")} \xB7 \u6210\u4EA4 ${Number(f.amount_yi||0).toFixed(2)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${i.length?`
          <details class="details-toggle">
            <summary>\u5BB9\u91CF\u4E2D\u519B\u6838\u5FC3\uFF08${i.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${i.slice(0,6).map(f=>`
                <div class="mini-card clickable" data-jump-name="${p(f.name)}" data-jump-code="${p(f.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${p(f.name)}</strong>
                    <span class="mono ${Number(f.r1)>=0?"up":"down"}">${Number(f.r1)>=0?"+":""}${Number(f.r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${p(f.sector||"")} \xB7 5\u65E5 ${Number(f.r5||0).toFixed(1)}% \xB7 \u6210\u4EA4 ${Number(f.amount_yi||0).toFixed(2)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${a.length?`
          <details class="details-toggle">
            <summary>\u65AD\u677F\u6838\u5FC3\u89C2\u5BDF\uFF08${a.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${a.slice(0,6).map(f=>`
                <div class="mini-card clickable" data-jump-name="${p(f.name)}" data-jump-code="${p(f.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${p(f.name)}</strong>
                    <span class="badge badge-neutral">${p(f.stage||"\u5F85\u9A8C")}</span>
                  </div>
                  <div class="item-desc">\u5F53\u65E5 <span class="${Number(f.r1)>=0?"up":"down"}">${Number(f.r1||0).toFixed(2)}%</span> \xB7 5\u65E5 ${Number(f.r5||0).toFixed(1)}%</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${c.length?`
          <details class="details-toggle">
            <summary>\u6D3B\u8DC3\u6295\u673A\u8F6C\u503A\u4E0E\u5F3A\u8D4E\u76D1\u6D4B\uFF08${c.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${c.map(f=>`
                <div class="mini-card">
                  <div class="item-top">
                    <strong>${p(f.name)} <span class="mono dim">${p(f.code||"")}</span></strong>
                    <span class="mono ${Number(f.bond_r1)>=0?"up":"down"}">${Number(f.bond_r1)>=0?"+":""}${Number(f.bond_r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${p(f.stock_name||"")} \xB7 \u6EA2\u4EF7 ${Number(f.premium_pct||0).toFixed(1)}% \xB7 \u6210\u4EA4 ${Number(f.amount_yi||0).toFixed(1)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
      </div>`:"";return u+d}function zI(n){let e=n.limitPct/100,t=Math.max(.01,Number(n.close)||10),s=Number(n.ret10)||0,r=Number(n.ret30)||0,i=t/(1+s/100),a=t/(1+r/100),c=[];for(let u=1;u<=3;u+=1){let d=t*Math.pow(1+e,u),f=(d/i-1)*100,g=(d/a-1)*100,_=100-f,I=200-g,N="safe",C="\u5B89\u5168\u57AB\u5145\u88D5";_<=0||I<=0?(N="danger",C="\u89E6\u53D1\u4E25\u91CD\u5F02\u52A8\u7EA2\u7EBF"):(_<15||I<25)&&(N="warn",C="\u903C\u8FD1\u7EA2\u7EBF\xB7\u9632\u4E3B\u52A8\u65AD\u677F"),c.push({n:u,simPx:d,simRet10:f,simRet30:g,safety10:_,safety30:I,level:N,label:C})}return c}function dg(){return zI(y.calc).map(e=>`
    <div class="calc-card ${e.level}">
      <div class="item-top">
        <strong class="mono">+${e.n} \u677F</strong>
        <span class="mono ${e.level==="danger"?"up":e.level==="warn"?"warn":"down"}">${e.simPx.toFixed(2)}\u5143</span>
      </div>
      <div class="item-desc mono">10\u65E5 ${e.simRet10>=0?"+":""}${e.simRet10.toFixed(1)}% (\u4F59${e.safety10.toFixed(1)}%)</div>
      <div class="item-desc mono">30\u65E5 ${e.simRet30>=0?"+":""}${e.simRet30.toFixed(1)}% (\u4F59${e.safety30.toFixed(1)}%)</div>
      <div style="margin-top:6px"><span class="badge ${e.level==="danger"?"badge-up":e.level==="warn"?"badge-warn":"badge-down"}">${e.label}</span></div>
    </div>`).join("")}function GI(n){let e=n.pro_counts||{};if(!y.user)return`
      <div class="locked-box">
        <strong>\u767B\u5F55\u540E\u89E3\u9501\u5B8C\u6574\u4E09\u6218\u6CD5\u4F5C\u6218\u5BA4</strong>
        <p class="muted" style="font-size:12px">\u5305\u542B ${p(e.stockTargets||0)} \u7EC4\u80A1\u7968\u6838\u5FC3\u4E70\u70B9/\u6B62\u635F\u9884\u6848\u3001${p(e.cbTargets||0)} \u53EA\u53EF\u8F6C\u503A T+0 \u5957\u5229\u6C60\u4E0E\u6668\u4F1A\u4F5C\u6218\u5361\u7247\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="pro-signin-btn">\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55\u89E3\u9501</button>
      </div>`;let t=y.proData;if(!t)return'<div class="muted" style="font-size:12px;padding:8px 0">\u6B63\u5728\u6838\u9A8C\u4F1A\u5458\u6743\u9650...</div>';if(!t.unlocked){let a=t.previewStockTargets?.[0];return`
      ${a?`
        <div class="mini-card" style="margin-bottom:10px">
          <div class="item-top">
            <strong>\u3010\u793A\u4F8B\u9884\u89C8\u3011${p(a.role)} \xB7 ${p(a.name)}</strong>
            <span class="badge badge-neutral">\u4F53\u9A8C\u7248\u4EC5\u5F00\u653E1\u6761</span>
          </div>
          <div class="item-desc">${p(a.metric||"")}</div>
        </div>`:""}
      <div class="locked-box">
        <strong>\u5347\u7EA7\u6807\u51C6/VIP \u89E3\u9501\u5168\u90E8 ${p(e.stockTargets||0)} \u7EC4\u6218\u6CD5 + \u8F6C\u503A T+0 + \u6668\u4F1A\u4F5C\u6218\u5361</strong>
        <p class="muted" style="font-size:12px">\u5F53\u524D\u8D26\u6237\u7B49\u7EA7\uFF1A\u4F53\u9A8C\u7248\uFF08free\uFF09\u3002\u8BF7\u524D\u5F80\u300C\u590D\u76D8\u8D26\u6237\u300D\u9875\u9762\u8F93\u5165\u6FC0\u6D3B\u7801\u5347\u7EA7\uFF0C\u5B9E\u65F6\u751F\u6548\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="go-redeem-btn">\u53BB\u8F93\u5165\u6FC0\u6D3B\u7801\u5347\u7EA7</button>
      </div>`}let s=(t.baotuan_stock_targets||[]).map(a=>`
    <div class="mini-card" style="margin-bottom:8px">
      <div class="item-top">
        <strong>${p(a.role)} \xB7 ${p(a.name)}</strong>
        <span class="badge badge-up">${p(a.sector||"")}</span>
      </div>
      <div class="item-desc">${p(a.metric||"")}</div>
      ${(a.stock_details||[]).map(c=>`
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);font-size:12px">
          <div class="item-top">
            <strong>${p(c.name)} <span class="mono dim">${p(c.code)}</span></strong>
            <span class="badge badge-neutral">${p(c.badge||"")}</span>
          </div>
          <div class="item-desc mono">${p(c.metrics||"")}</div>
          <div class="item-desc"><span class="up"><strong>\u4E70\u5165\u89E6\u53D1\uFF1A</strong></span>${p(c.buy_trigger||"")}</div>
          <div class="item-desc"><span class="down"><strong>\u6B62\u635F\u5E95\u7EBF\uFF1A</strong></span>${p(c.stop_loss||"")}</div>
        </div>`).join("")}
    </div>`).join(""),r=t.vipUnlocked&&(t.baotuan_cb_targets||[]).length?`
    <div style="margin-top:12px">
      <h4 style="font-size:13px;margin-bottom:8px">VIP \xB7 \u53EF\u8F6C\u503A T+0 \u5957\u5229\u5171\u632F\u6C60</h4>
      <div class="grid-2">
        ${t.baotuan_cb_targets.map(a=>`
          <div class="mini-card">
            <div class="item-top">
              <strong>${p(a.bond_name)} <span class="mono dim">${p(a.bond_code)}</span></strong>
              <span class="badge badge-up">${p(a.pos||"T+0")}</span>
            </div>
            <div class="item-desc">${p(a.stock_name)} \xB7 ${p(a.stock_pct)}</div>
            <div class="item-desc mono">${p(a.bond_metrics)}</div>
            <div class="item-desc"><span class="up"><strong>\u6267\u884C\uFF1A</strong></span>${p(a.action)}</div>
            <div class="item-desc"><span class="down"><strong>\u6B62\u635F\uFF1A</strong></span>${p(a.stop)}</div>
          </div>`).join("")}
      </div>
    </div>`:t.vipUnlocked?"":'<div class="alert-bar amber" style="margin-top:10px">\u5F53\u524D\u4E3A\u6807\u51C6\u4F1A\u5458\uFF0C\u5347\u7EA7 <strong>VIP \u4F1A\u5458</strong> \u53EF\u8FDB\u4E00\u6B65\u89E3\u9501\u53EF\u8F6C\u503A T+0 \u6C60\u4E0E\u6668\u4F1A\u4F5C\u6218\u5361\u7247\u3002</div>',i=t.vipUnlocked&&t.morning_card?`
    <div style="margin-top:12px">
      <h4 style="font-size:13px;margin-bottom:8px">VIP \xB7 \u6668\u4F1A\u64CD\u76D8\u4F5C\u6218\u5361\u7247</h4>
      <pre class="morning-pre mono">${p(t.morning_card)}</pre>
    </div>`:"";return s+r+i}function Rr(){let n=document.getElementById("tab-strategy");if(!n||!y.snapshot)return;let e=y.snapshot.strategy||{},t=e.conditional_execution_plan||null,s=e.adaptive_tactics_plan||null,r=e.abnormal_radar||[],i=e.iron_rules||[],a=e.action_timeline||e.checklist||[],c=e.scenarios||[],u=e.avoid_list||[];n.innerHTML=`
    ${jI()}

    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">${p(e.title||"\u660E\u65E5\u5B9E\u6218\u63A8\u6F14")}</div>
        <span class="badge badge-warn">\u4ED3\u4F4D ${p(e.recommended_position||"--")}</span>
      </div>
      ${e.melt_text?`<div class="alert-bar">${p(e.melt_text)}</div>`:""}
      ${i.length?`<details class="details-toggle">
               <summary>\u5C55\u5F00\u98CE\u63A7\u94C1\u5F8B\u6458\u8981\uFF08${i.length} \u6761\uFF09</summary>
               <div style="margin-top:6px">
                 ${i.map(d=>`
                   <div class="list-item">
                     <strong style="font-size:13px">${p(d.tag)}</strong>
                     <div class="item-desc">${p(d.sub||d.detail||"")}</div>
                   </div>`).join("")}
               </div>
             </details>`:""}
    </div>

    ${qI()}

    ${t&&Array.isArray(t.rows)&&t.rows.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">${p(t.title||"\u660E\u65E5\u6761\u4EF6\u6267\u884C\u8BA1\u5212\u4E0E\u951A\u5B9A\u6807\u7684")}</div>
          <span class="badge badge-up">${p(t.position_summary||"")}</span>
        </div>
        <div class="grid-2">
          ${t.rows.map(d=>`
            <div class="mini-card">
              <div class="item-top">
                <div>
                  <span class="badge ${d.role_tone==="attack"?"badge-up":"badge-accent"}">${p(d.marker||"\u89C2\u5BDF")}</span>
                  <strong style="margin-left:6px">${p(d.name)}</strong>
                  <span class="mono dim">${p(d.code||"")}</span>
                </div>
                <span class="mono muted" style="font-size:11px">${p(d.meta||"")}</span>
              </div>
              <div class="item-desc" style="margin-top:6px"><strong class="up">\u6267\u884C\uFF1A</strong>${p(d.action||"")}</div>
              <div class="item-desc"><strong>\u89E6\u53D1\uFF1A</strong>${p(d.trigger||"")}</div>
              <div class="item-desc"><strong class="down">\u5931\u6548\uFF1A</strong>${p(d.invalid||"")}</div>
              ${Array.isArray(d.catalyst_news)&&d.catalyst_news.length?`<div class="item-desc"><span class="badge badge-neutral">\u7535\u62A5</span> ${p(d.catalyst_news[0].title)}</div>`:""}
              <div class="drawer-actions">
                <button type="button" class="btn btn-sm" data-jump-name="${p(d.name)}" data-jump-code="${p(d.code||"")}">\u770B K \u7EBF \u2192</button>
                <button type="button" class="btn btn-primary btn-sm" data-cep-add="${p(d.code||"")}">+ \u89C2\u5BDF\u6C60</button>
              </div>
            </div>`).join("")}
        </div>
      </div>`:""}

    ${s&&Array.isArray(s.cards)&&s.cards.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">${p(s.title||"\u56DB\u5927\u6218\u6CD5\u81EA\u9002\u5E94\u63A8\u6F14")}</div>
          <span class="panel-sub">${p(s.subtitle||"")}</span>
        </div>
        <div class="grid-2">
          ${s.cards.map(d=>`
            <div class="tactic-card ${p(d.tone||"")}">
              <div class="item-top">
                <strong style="font-size:13px">${p(d.name)}</strong>
                <span class="badge ${d.badge_tone==="purple"?"badge-purple":d.badge_tone==="gold"?"badge-warn":"badge-neutral"}">${p(d.badge||"")}</span>
              </div>
              ${(d.bullets||[]).map(f=>`
                <div class="item-desc" style="margin-top:6px">
                  <strong>${p(f.label||"")}\uFF1A</strong>${p(f.text||"")}
                </div>`).join("")}
            </div>`).join("")}
        </div>
        ${Array.isArray(s.checklist_rows)&&s.checklist_rows.length?`
          <details class="details-toggle">
            <summary>\u5C55\u5F00\u56DB\u6218\u6CD5\u5BF9\u7167\u6E05\u5355\uFF08${s.checklist_rows.length} \u6761\uFF09</summary>
            <div class="table-wrap" style="margin-top:6px">
              <table class="data-table">
                <thead><tr><th>\u6218\u6CD5</th><th>\u6807\u7684</th><th>\u72B6\u6001</th><th>\u52A8\u4F5C</th><th>\u6B62\u635F</th></tr></thead>
                <tbody>
                  ${s.checklist_rows.map(d=>`
                    <tr>
                      <td><strong>${p(d.tactic)}</strong></td>
                      <td>${p(d.targets)}</td>
                      <td><span class="badge badge-neutral">${p(d.state)}</span></td>
                      <td class="muted">${p(d.action)}</td>
                      <td class="down">${p(d.stop)}</td>
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </details>`:""}
      </div>`:""}

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E25\u91CD\u5F02\u52A8\u5B89\u5168\u96F7\u8FBE</div>
        <span class="panel-sub">\u70B9\u51FB\u4EFB\u610F\u884C\u586B\u5165\u4E0B\u65B9\u901F\u7B97\u5668</span>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>\u6807\u7684</th>
              <th>\u677F\u5757</th>
              <th>\u73B0\u4EF7</th>
              <th>10\u65E5\u6DA8\u5E45</th>
              <th>30\u65E5\u6DA8\u5E45</th>
              <th>\u9884\u8B66\u7B49\u7EA7</th>
            </tr>
          </thead>
          <tbody>
            ${r.map((d,f)=>`
              <tr class="clickable" data-radar-idx="${f}">
                <td><strong>${p(d.name)}</strong> <span class="mono dim">${p(d.code)}</span></td>
                <td>${p(d.sector||"--")}</td>
                <td class="mono">${Number(d.latest_close||0).toFixed(2)}</td>
                <td class="mono up">+${Number(d.ret10||0).toFixed(1)}%</td>
                <td class="mono">${Number(d.ret30||0).toFixed(1)}%</td>
                <td>${mg(d.risk_level,d.risk_text)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E25\u91CD\u5F02\u52A8\u6DA8\u5E45\u901F\u7B97\u5668</div>
        <span class="panel-sub" id="calc-target-label">\u5F53\u524D\uFF1A${p(y.calc.name)}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label for="calc-close">\u6700\u65B0\u6536\u76D8\u4EF7 (\u5143)</label>
          <input id="calc-close" class="input mono" type="number" step="0.01" value="${p(y.calc.close)}" />
        </div>
        <div class="field">
          <label for="calc-ret10">\u5F53\u524D 10 \u65E5\u6DA8\u5E45 (%)</label>
          <input id="calc-ret10" class="input mono" type="number" step="0.1" value="${p(y.calc.ret10)}" />
        </div>
        <div class="field">
          <label for="calc-ret30">\u5F53\u524D 30 \u65E5\u6DA8\u5E45 (%)</label>
          <input id="calc-ret30" class="input mono" type="number" step="0.1" value="${p(y.calc.ret30)}" />
        </div>
        <div class="field">
          <label for="calc-limit">\u6DA8\u505C\u677F\u5E45\u5EA6</label>
          <select id="calc-limit" class="select">
            <option value="10" ${y.calc.limitPct===10?"selected":""}>\u4E3B\u677F (+10%)</option>
            <option value="20" ${y.calc.limitPct===20?"selected":""}>\u521B\u4E1A / \u79D1\u521B (+20%)</option>
          </select>
        </div>
      </div>
      <div id="calc-results" class="calc-results">${dg()}</div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E09\u6218\u6CD5\u9884\u6848\u4F5C\u6218\u5BA4</div>
        <span class="badge ${y.proData?.vipUnlocked?"badge-up":y.proData?.unlocked?"badge-accent":"badge-neutral"}">
          ${y.proData?.vipUnlocked?"VIP \u5DF2\u89E3\u9501":y.proData?.unlocked?"\u6807\u51C6\u5DF2\u89E3\u9501":"\u6743\u9650\u5206\u5C42"}
        </span>
      </div>
      ${GI(e)}
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u660E\u65E5\u4E09\u60C5\u666F\u63A8\u6F14</div>
        </div>
        ${c.map(d=>`
          <div class="list-item">
            <div class="item-top">
              <strong>${p(d.name)}</strong>
              <span class="badge ${d.color==="rose"?"badge-up":d.color==="emerald"?"badge-down":"badge-warn"}">${p(d.pos||"")}</span>
            </div>
            <div class="item-desc">${p(d.premise||"")}</div>
          </div>`).join("")}
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u7ADE\u4EF7\u4E0E\u76D8\u4E2D\u884C\u52A8\u68C0\u67E5\u8868</div>
        </div>
        ${a.map(d=>`
          <div class="list-item">
            <strong class="mono" style="font-size:12px">${p(d.time)}</strong>
            <div class="item-desc">${p(d.focus)}</div>
            <div class="item-desc"><span class="up">\u901A\u8FC7\uFF1A</span>${p(d.pass_cond||"")}</div>
            <div class="item-desc"><span class="down">\u653E\u5F03\uFF1A</span>${p(d.fail_cond||"")}</div>
          </div>`).join("")}
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u907F\u5751\u4E0E\u65AD\u677F\u8B66\u793A\u6E05\u5355</div>
        <span class="panel-sub">${u.length} \u53EA</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${u.slice(0,12).map(d=>`<span class="badge badge-down" style="white-space:normal;text-align:left;line-height:1.4">${p(d)}</span>`).join("")}
      </div>
    </div>
  `,n.querySelectorAll("[data-radar-idx]").forEach(d=>{d.addEventListener("click",()=>{let f=r[Number(d.getAttribute("data-radar-idx"))];f&&(y.calc={name:f.name,close:Number(f.latest_close)||10,ret10:Number(f.ret10)||0,ret30:Number(f.ret30)||0,limitPct:f.is_20cm?20:10},Rr(),z(`\u5DF2\u5C06 ${f.name} \u586B\u5165\u901F\u7B97\u5668`))})}),["calc-close","calc-ret10","calc-ret30","calc-limit"].forEach(d=>{let f=document.getElementById(d);f&&f.addEventListener("input",()=>{y.calc.close=Number(document.getElementById("calc-close")?.value)||0,y.calc.ret10=Number(document.getElementById("calc-ret10")?.value)||0,y.calc.ret30=Number(document.getElementById("calc-ret30")?.value)||0,y.calc.limitPct=Number(document.getElementById("calc-limit")?.value)||10;let g=document.getElementById("calc-results");g&&(g.innerHTML=dg())})}),document.getElementById("pro-signin-btn")?.addEventListener("click",ps),document.getElementById("go-redeem-btn")?.addEventListener("click",()=>at("notes")),n.querySelectorAll("[data-jump-name]").forEach(d=>{d.addEventListener("click",()=>ms(d.getAttribute("data-jump-name"),d.getAttribute("data-jump-code")||""))}),n.querySelectorAll("[data-cep-add]").forEach(d=>{d.addEventListener("click",async()=>{let f=d.getAttribute("data-cep-add"),g=(t?.rows||[]).find(_=>_.code===f);if(g&&await En())try{await cs({code:g.code,name:g.name,sector:g.plate_name||g.sector||"",entryPlan:g.trigger||g.action||"",stopLoss:g.invalid||"",positionPlan:t.position_summary||"\u5F85\u5B9A",status:"watching",note:`${g.marker||""} \xB7 ${g.action||""}`.slice(0,180)}),z(`\u5DF2\u5C06 ${g.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}})})}function Rg(n,e){return y.confirmDeleteKey===n?(clearTimeout(y.confirmDeleteTimer),y.confirmDeleteKey=null,!0):(y.confirmDeleteKey=n,clearTimeout(y.confirmDeleteTimer),e(),y.confirmDeleteTimer=setTimeout(()=>{y.confirmDeleteKey===n&&(y.confirmDeleteKey=null,e())},3e3),!1)}function HI(n){let e=document.getElementById("wl-edit-modal");!e||!n||(document.getElementById("wl-edit-title").textContent=`\u7F16\u8F91 \xB7 ${n.name} (${n.code})`,document.getElementById("wl-edit-id").value=n.id,document.getElementById("wl-edit-sector").value=n.sector||"",document.getElementById("wl-edit-pos").value=n.positionPlan||"",document.getElementById("wl-edit-status").value=n.status||"watching",document.getElementById("wl-edit-entry").value=n.entryPlan||"",document.getElementById("wl-edit-stop").value=n.stopLoss||"",document.getElementById("wl-edit-note").value=n.note||"",e.classList.remove("hidden"))}function Er(){document.getElementById("wl-edit-modal")?.classList.add("hidden")}function Pg(){return y.user?y.watchlist.length?y.watchlist.map(n=>{let e=xo[n.status]||xo.watching,t=y.confirmDeleteKey===`wl:${n.id}`;return`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong>${p(n.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${p(n.code)}</span>
              ${n.sector?`<span class="badge badge-neutral" style="margin-left:6px">${p(n.sector)}</span>`:""}
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <select class="select" style="width:auto;padding:3px 6px;font-size:11px" data-wl-status="${p(n.id)}">
                ${Object.entries(xo).map(([s,r])=>`<option value="${s}" ${n.status===s?"selected":""}>${r.label}</option>`).join("")}
              </select>
              <button type="button" class="btn btn-edit-sm" data-wl-edit="${p(n.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn ${t?"btn-confirm-del":"btn-ghost-danger"}" data-wl-del="${p(n.id)}">${t?"\u786E\u8BA4\u5220?":"\u5220\u9664"}</button>
            </div>
          </div>
          <div class="item-desc">
            <span class="badge ${e.cls}" style="margin-right:6px">${e.label}</span>
            ${n.positionPlan?`\u8BA1\u5212\u4ED3\u4F4D\uFF1A<strong>${p(n.positionPlan)}</strong>`:""}
          </div>
          ${n.entryPlan?`<div class="item-desc"><span class="up">\u4E70\u5165\u89E6\u53D1\uFF1A</span>${p(n.entryPlan)}</div>`:""}
          ${n.stopLoss?`<div class="item-desc"><span class="down">\u786C\u6027\u6B62\u635F\uFF1A</span>${p(n.stopLoss)}</div>`:""}
          ${n.note?`<div class="item-desc">\u5907\u6CE8\uFF1A${p(n.note)}</div>`:""}
        </div>`}).join(""):'<div class="muted" style="font-size:12px;padding:8px 0">\u89C2\u5BDF\u6C60\u6682\u65E0\u8BB0\u5F55\uFF0C\u70B9\u51FB\u4E0A\u65B9\u300C\u52A0\u5165\u6211\u7684\u89C2\u5BDF\u6C60\u300D\u6216\u5728\u53F3\u4FA7\u8868\u5355\u624B\u52A8\u6DFB\u52A0\u3002</div>':`
      <div class="locked-box">
        <strong>\u6211\u7684\u4E91\u7AEF\u89C2\u5BDF\u6C60</strong>
        <p class="muted" style="font-size:12px">\u767B\u5F55 Google \u8D26\u53F7\u540E\uFF0C\u53EF\u4E00\u952E\u6536\u85CF\u4E0A\u65B9\u6807\u7684\u5E76\u8BB0\u5F55\u4E2A\u4EBA\u4E70\u5165\u89E6\u53D1\u4EF7\u3001\u786C\u6027\u6B62\u635F\u4E0E\u4ED3\u4F4D\u8BA1\u5212\uFF0C\u624B\u673A\u7535\u8111\u5B9E\u65F6\u540C\u6B65\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="wl-signin-btn">\u767B\u5F55\u542F\u7528\u89C2\u5BDF\u6C60</button>
      </div>`}function kg(){document.getElementById("wl-signin-btn")?.addEventListener("click",ps),document.querySelectorAll("[data-wl-edit]").forEach(n=>{n.addEventListener("click",()=>{let e=n.getAttribute("data-wl-edit"),t=y.watchlist.find(s=>s.id===e);t&&HI(t)})}),document.querySelectorAll("[data-wl-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-wl-del");if(e){if(!Rg(`wl:${e}`,Hu)){z("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u79FB\u9664",2800);return}try{await tg(e),z("\u5DF2\u4ECE\u89C2\u5BDF\u6C60\u79FB\u9664")}catch{z("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})}),document.querySelectorAll("[data-wl-status]").forEach(n=>{n.addEventListener("change",async()=>{let e=n.getAttribute("data-wl-status");try{await Lu(e,{status:n.value}),z("\u72B6\u6001\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{z("\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}})})}function Hu(){let n=document.getElementById("wl-list-container");n&&(n.innerHTML=Pg(),kg(),Wu())}function Do(){let n=document.getElementById("tab-focus");if(!n||!y.snapshot)return;let e=y.snapshot.focus||[],t=e.find(s=>s.code===y.selectedFocusCode)||e[0];n.innerHTML=`
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u91CD\u70B9\u89C2\u5BDF\u6C60\u4E0E\u65E5 K \u7EBF\u7ED3\u6784</div>
        <span class="panel-sub">${e.length} \u53EA\u6838\u5FC3\u6807\u7684</span>
      </div>
      <div class="chip-strip">
        ${e.map(s=>{let r=Number(s.height),i=String(s.pool_type||"").match(/(\d+)\s*板/),a=r>0?`${r}\u677F`:i?`${i[1]}\u677F`:"\u89C2\u5BDF";return`
          <button type="button" class="chip ${t&&s.code===t.code?"active":""}" data-focus-code="${p(s.code)}">
            ${p(s.name)} \xB7 ${p(a)}
          </button>`}).join("")}
      </div>
      ${t?`
        <div style="margin-top:12px">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:16px">${p(t.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${p(t.code)}</span>
              <span class="badge badge-neutral" style="margin-left:6px">${p(t.sector_label||t.sector||"")}</span>
              ${t.abnormal?mg(t.abnormal.risk_level,t.abnormal.risk_text):""}
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <span class="mono up" style="font-size:18px;font-weight:800">${Number(t.latest_close||0).toFixed(2)}\u5143</span>
              <button type="button" class="btn btn-primary btn-sm" id="quick-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
            </div>
          </div>
          <div id="chart-kline" class="chart-box-tall" style="margin-top:10px"></div>
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc"><span class="up"><strong>\u4ECB\u5165\u6838\u9A8C\uFF1A</strong></span>${p(t.entry_rule||"--")}</div>
              <div class="item-desc" style="margin-top:6px"><span class="down"><strong>\u9632\u5B88\u5E95\u7EBF\uFF1A</strong></span>${p(t.defense_rule||"--")}</div>
            </div>
            <div class="mini-card">
              <div class="item-desc"><strong>\u6DA8\u505C\u903B\u8F91\uFF1A</strong>${p(t.limit_reason||"--")}</div>
              ${Array.isArray(t.catalyst_news)&&t.catalyst_news.length?`
                <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle)">
                  <div class="item-desc" style="margin-bottom:4px"><span class="badge badge-accent">\u50AC\u5316\u7535\u62A5</span> <strong>\u6700\u65B0\u76F8\u5173\u8D44\u8BAF</strong></div>
                  ${t.catalyst_news.slice(0,3).map(s=>`
                    <div class="item-desc" style="margin-top:4px">
                      <span class="mono dim">${p(s.time_str||"")}</span>
                      <strong style="margin-left:4px">${p(s.title||"")}</strong>
                      ${s.brief?`<div class="dim" style="margin-top:2px;line-height:1.45">${p(s.brief)}</div>`:""}
                    </div>`).join("")}
                </div>`:""}
            </div>
          </div>
        </div>`:'<div class="muted">\u6682\u65E0\u91CD\u70B9\u6807\u7684</div>'}
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u6211\u7684\u4E91\u7AEF\u89C2\u5BDF\u6C60</div>
          <span class="panel-sub mono">${y.watchlist.length} \u53EA</span>
        </div>
        <div id="wl-list-container">${Pg()}</div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u65B0\u589E / \u5B9A\u5236\u89C2\u5BDF\u9884\u6848</div>
        </div>
        <form id="wl-form" class="form-grid" style="grid-template-columns:1fr 1fr">
          <div class="field">
            <label for="wl-code">\u80A1\u7968 / \u8F6C\u503A\u4EE3\u7801</label>
            <input id="wl-code" class="input mono" required maxlength="20" placeholder="\u5982 sz000158" value="${p(t?.code||"")}" />
          </div>
          <div class="field">
            <label for="wl-name">\u6807\u7684\u540D\u79F0</label>
            <input id="wl-name" class="input" required maxlength="60" placeholder="\u5982 \u5E38\u5C71\u5317\u660E" value="${p(t?.name||"")}" />
          </div>
          <div class="field">
            <label for="wl-sector">\u4E3B\u7EBF\u677F\u5757</label>
            <input id="wl-sector" class="input" maxlength="60" placeholder="\u5982 AI\u7B97\u529B" value="${p(t?.sector_label||t?.sector||"")}" />
          </div>
          <div class="field">
            <label for="wl-pos">\u8BA1\u5212\u4ED3\u4F4D</label>
            <input id="wl-pos" class="input" maxlength="80" placeholder="\u5982 1\u6210\u8BD5\u9519" />
          </div>
          <div class="field full">
            <label for="wl-entry">\u4E70\u5165\u89E6\u53D1\u4EF7 / \u6761\u4EF6</label>
            <input id="wl-entry" class="input" maxlength="300" placeholder="\u5982 \u56DE\u8E29MA5\u627F\u63A5\u653E\u91CF\u8F6C\u5F3A" />
          </div>
          <div class="field full">
            <label for="wl-stop">\u786C\u6027\u6B62\u635F / \u9632\u5B88\u4F4D</label>
            <input id="wl-stop" class="input" maxlength="200" placeholder="\u5982 \u8DCC\u7834\u6628\u65E5\u6536\u76D8\u4EF7\u575A\u51B3\u79BB\u573A" />
          </div>
          <div class="field full">
            <label for="wl-note">\u4E2A\u4EBA\u5907\u6CE8</label>
            <textarea id="wl-note" class="textarea" maxlength="600" placeholder="\u8BB0\u5F55\u6838\u5FC3\u903B\u8F91\u4E0E\u7EAA\u5F8B\u63D0\u9192"></textarea>
          </div>
          <div class="field full">
            <button type="submit" class="btn btn-primary">\u4FDD\u5B58\u5230\u4E91\u7AEF\u89C2\u5BDF\u6C60</button>
          </div>
        </form>
      </div>
    </div>
  `,n.querySelectorAll("[data-focus-code]").forEach(s=>{s.addEventListener("click",()=>{y.selectedFocusCode=s.getAttribute("data-focus-code"),Do(),Wu()})}),document.getElementById("quick-add-wl")?.addEventListener("click",async()=>{if(t&&await En())try{await cs({code:t.code,name:t.name,sector:t.sector_label||t.sector||"",entryPlan:t.entry_rule||"",stopLoss:t.defense_rule||"",positionPlan:"\u5F85\u5B9A",status:"watching",note:`\u5F02\u52A8\u53C2\u8003\uFF1A${t.abnormal?.risk_text||"--"}`}),z(`\u5DF2\u5C06 ${t.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u6DFB\u52A0\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u4EE3\u7801\u683C\u5F0F\u6216\u767B\u5F55\u72B6\u6001",3500)}}),document.getElementById("wl-form")?.addEventListener("submit",async s=>{if(s.preventDefault(),!await En())return;let r=document.getElementById("wl-code").value.trim(),i=document.getElementById("wl-name").value.trim();if(!/^[a-zA-Z0-9.]+$/.test(r)){z("\u4EE3\u7801\u53EA\u80FD\u5305\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u5C0F\u6570\u70B9");return}try{await cs({code:r,name:i,sector:document.getElementById("wl-sector").value,positionPlan:document.getElementById("wl-pos").value,entryPlan:document.getElementById("wl-entry").value,stopLoss:document.getElementById("wl-stop").value,note:document.getElementById("wl-note").value,status:"watching"}),s.target.reset(),z(`\u5DF2\u4FDD\u5B58 ${i} \u81F3\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),kg()}function hg(n){let e=String(n||"").match(/([0-9]+(?:\.[0-9]{1,3})?)/);if(!e)return null;let t=Number(e[1]);return Number.isFinite(t)&&t>0?t:null}function Wu(){if(!window.echarts||!y.snapshot)return;let n=document.getElementById("chart-kline");if(!n)return;let e=y.snapshot.focus||[],t=e.find($=>$.code===y.selectedFocusCode)||e[0];if(!t||!Array.isArray(t.candles)||!t.candles.length)return;hs("kline");let s=window.echarts.init(n);y.charts.kline=s;let r=se("--text-muted"),i=se("--border"),a=se("--up"),c=se("--down"),u=se("--warn"),d=se("--accent"),f=t.candles.map($=>String($.time||"").slice(5)),g=t.candles.map($=>[$.open,$.close,$.low,$.high]),_=t.candles.map($=>({value:$.volume||0,itemStyle:{color:$.close>=$.open?a:c,opacity:.55}})),I=new Map((t.ema5||[]).map($=>[$.time,$.value])),N=new Map((t.ema20||[]).map($=>[$.time,$.value])),C=t.candles.map($=>I.get($.time)??null),S=t.candles.map($=>N.get($.time)??null),O=String(t.code||"").toLowerCase(),k=(y.watchlist||[]).find($=>{let J=String($.code||"").toLowerCase();return J&&(J===O||O.endsWith(J)||J.endsWith(O))}),L=[];if(k){let $=hg(k.entryPlan),J=hg(k.stopLoss),j=Number(t.latest_close)||0;$&&(!j||$>j*.4&&$<j*2.2)&&L.push({yAxis:$,name:"\u4E70\u5165\u53C2\u8003",lineStyle:{color:a,type:"dashed",width:1.5},label:{formatter:`\u4E70\u70B9 ${$}`,color:a,fontSize:10}}),J&&(!j||J>j*.4&&J<j*2.2)&&L.push({yAxis:J,name:"\u6B62\u635F\u53C2\u8003",lineStyle:{color:c,type:"dashed",width:1.5},label:{formatter:`\u6B62\u635F ${J}`,color:c,fontSize:10}})}s.setOption({animation:!1,legend:{top:0,textStyle:{color:r,fontSize:11},data:["K\u7EBF","EMA5","EMA20"]},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:se("--surface-3"),borderColor:i,textStyle:{color:se("--text"),fontSize:11}},axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:42,right:12,top:28,height:"58%"},{left:42,right:12,top:"74%",height:"18%"}],xAxis:[{type:"category",data:f,axisLabel:{show:!1},axisLine:{lineStyle:{color:i}}},{type:"category",gridIndex:1,data:f,axisLabel:{color:r,fontSize:10},axisLine:{lineStyle:{color:i}}}],yAxis:[{scale:!0,axisLabel:{color:r,fontSize:10},splitLine:{lineStyle:{color:i,type:"dashed",opacity:.4}}},{scale:!0,gridIndex:1,splitNumber:2,axisLabel:{show:!1},splitLine:{show:!1}}],dataZoom:[{type:"inside",xAxisIndex:[0,1],start:20,end:100}],series:[{name:"K\u7EBF",type:"candlestick",data:g,itemStyle:{color:a,color0:c,borderColor:a,borderColor0:c},markLine:L.length?{silent:!0,symbol:"none",data:L}:void 0},{name:"EMA5",type:"line",data:C,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:u}},{name:"EMA20",type:"line",data:S,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:d}},{name:"\u6210\u4EA4\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:_}]})}function xg(){return y.user?y.notes.length?y.notes.map(n=>{let e=Uu[n.discipline]||Uu.followed,t=y.confirmDeleteKey===`note:${n.id}`;return`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <span class="mono dim">${p(n.tradeDate)}</span>
              <strong style="margin-left:6px">${p(n.title)}</strong>
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <span class="badge ${e.cls}">${e.label}</span>
              <span class="badge badge-neutral mono">${p(n.moodScore)}\u5206</span>
              <button type="button" class="btn ${t?"btn-confirm-del":"btn-ghost-danger"}" data-note-del="${p(n.id)}">${t?"\u786E\u8BA4\u5220?":"\u5220\u9664"}</button>
            </div>
          </div>
          <p class="item-desc" style="white-space:pre-wrap">${p(n.content)}</p>
        </div>`}).join(""):'<div class="muted" style="font-size:12px;padding:8px 0">\u6682\u65E0\u590D\u76D8\u8BB0\u5F55\uFF0C\u5199\u4E0B\u4ECA\u5929\u7B2C\u4E00\u7BC7\u76D8\u540E\u590D\u76D8\u5427\u3002</div>':`
      <div class="locked-box">
        <strong>\u767B\u5F55\u4FDD\u5B58\u6BCF\u65E5\u590D\u76D8\u7B14\u8BB0</strong>
        <p class="muted" style="font-size:12px">\u76D8\u540E\u60C5\u7EEA\u6253\u5206\u3001\u7EAA\u5F8B\u6253\u5361\u4E0E\u590D\u76D8\u603B\u7ED3\u5C06\u5B9E\u65F6\u540C\u6B65\u81F3\u4E2A\u4EBA\u4E91\u7AEF\u7A7A\u95F4\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="notes-signin-btn">\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55</button>
      </div>`}function Cg(){document.getElementById("notes-signin-btn")?.addEventListener("click",ps),document.querySelectorAll("[data-note-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-note-del");if(e){if(!Rg(`note:${e}`,Ng)){z("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u5220\u9664\u7B14\u8BB0",2800);return}try{await sg(e),z("\u590D\u76D8\u8BB0\u5F55\u5DF2\u5220\u9664")}catch{z("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})})}function Ng(){let n=document.getElementById("notes-list-container");n&&(n.innerHTML=xg(),Cg())}function Ku(){let n=document.getElementById("tab-notes");if(!n)return;let e=y.snapshot?.meta||{},t=y.snapshot?.mood||{},s=y.snapshot?.strategy||{},r=s.headline_scope||null,i=t.color_tag||"amber",a=e.report_date||new Date().toISOString().slice(0,10),c=Tr[y.profile?.tier||"free"]||Tr.free,u=y.profile?.expiresAt?y.profile.expiresAt.slice(0,10):"\u957F\u671F\u4F53\u9A8C";n.innerHTML=`
    ${r?`
      <div class="anchor-strip">
        <div class="anchor-left">
          <span class="badge badge-accent">\u4ECA\u65E5\u951A\u70B9</span>
          <strong>${p(r.label||"\u7B49\u5F85\u786E\u8BA4")}</strong>
          <span class="muted">\u5EFA\u8BAE\u4ED3\u4F4D\uFF1A<strong class="mono">${p(r.position||s.recommended_position||"--")}</strong></span>
        </div>
        <div class="anchor-links">
          ${(r.names||[]).map(d=>`<button type="button" class="stock-pill" data-jump-name="${p(d)}">${p(d)} <span class="stock-pill-plate">\u770BK\u7EBF \u2192</span></button>`).join("")}
        </div>
      </div>`:""}

    <div class="hero-grid">
      <div class="panel mood-hero">
        <div class="degree-ring ${p(i)}">
          <div class="degree-val mono ${i==="rose"?"up":i==="emerald"?"down":"warn"}">${p(t.degree??"--")}</div>
          <div class="degree-unit">\u60C5\u7EEA\u5EA6</div>
        </div>
        <div class="mood-meta">
          <div class="mood-status">${p(t.status_text||"\u76D8\u540E\u590D\u76D8")}</div>
          <div>
            <span class="badge ${i==="rose"?"badge-up":i==="emerald"?"badge-down":"badge-warn"}">
              ${i==="rose"?"\u987A\u52BF\u8FDB\u653B":i==="emerald"?"\u51B0\u70B9\u9632\u5B88":"\u5206\u6B67\u8BD5\u9519"}
            </span>
          </div>
          <div class="mood-pos">\u5EFA\u8BAE\u4ED3\u4F4D\uFF1A<strong>${p(s.recommended_position||"\u63A7\u4ED3\u89C2\u5BDF")}</strong></div>
        </div>
      </div>

      <div class="panel">
        <div class="kpi-grid">
          <div class="kpi-cell">
            <div class="kpi-label">\u4E24\u5E02\u6210\u4EA4</div>
            <div class="kpi-value mono">${p(t.turnover||"--")}</div>
            <div class="kpi-sub mono">${p(t.turnover_change||"")}</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">\u6DA8\u505C / \u8DCC\u505C</div>
            <div class="kpi-value mono"><span class="up">${p(t.zt_count??0)}</span> / <span class="down">${p(t.dt_count??0)}</span></div>
            <div class="kpi-sub mono">\u70B8\u677F\u7387 ${p(t.broken_ratio??0)}%</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">\u4E0A\u6DA8 / \u4E0B\u8DCC</div>
            <div class="kpi-value mono"><span class="up">${p(t.up_count??0)}</span>/<span class="down">${p(t.down_count??0)}</span></div>
            <div class="kpi-sub mono">\u6628\u677F\u6EA2\u4EF7 <span class="${Number(t.yesterday_zt_perf)>=0?"up":"down"}">${Number(t.yesterday_zt_perf)>=0?"+":""}${Number(t.yesterday_zt_perf||0).toFixed(2)}%</span></div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">\u8FD1 30 \u65E5\u60C5\u7EEA\u5468\u671F\u66F2\u7EBF</div>
          <select id="history-date-select" class="select date-picker-select mono" aria-label="\u5207\u6362\u5386\u53F2\u4EA4\u6613\u65E5">
            ${(y.snapshot?.history||[]).map(d=>`<option value="${p(d.date)}" ${d.date===(e.report_date||"")?"selected":""}>${p(d.date)} (${p(d.degree)}\u5206)</option>`).join("")}
          </select>
        </div>
        <div id="chart-history" class="chart-box"></div>
        <div class="panel-sub" style="margin-top:4px">\u70B9\u51FB\u66F2\u7EBF\u4EFB\u610F\u4E00\u5929\u6216\u4E0B\u62C9\u9009\u62E9\uFF0C\u4E00\u952E\u56DE\u6EAF\u5F53\u5929\u5B8C\u6574\u590D\u76D8</div>
      </div>

      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">\u8FD1 30 \u65E5\u6700\u9AD8\u8FDE\u677F\u9AD8\u5EA6\u6298\u7EBF\u56FE</div>
          <span class="panel-sub">\u6298\u7EBF=\u6700\u9AD8\u677F \xB7 \u67F1\u72B6=\u6DA8\u505C\u5BB6\u6570</span>
        </div>
        <div id="chart-height-notes" class="chart-box"></div>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u5168\u5E02\u573A\u6DA8\u8DCC\u5206\u5E03</div>
        <span class="panel-sub">\u7EA2\u6DA8\u7EFF\u8DCC \xB7 \u542BST/\u5317\u4EA4\u6240\u53E3\u5F84</span>
      </div>
      <div id="chart-dist" class="chart-box"></div>
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u8D26\u6237\u4E0E\u4F1A\u5458\u6743\u76CA</div>
          <span class="badge ${c.cls}">${c.label}</span>
        </div>
        ${y.user?`
          <div class="item-top" style="margin-bottom:10px">
            <div>
              <strong>${p(y.user.displayName||"Google \u7528\u6237")}</strong>
              <div class="item-desc mono">${p(y.user.email||"")}</div>
              <div class="item-desc">\u6743\u76CA\u5230\u671F\uFF1A${p(u)}</div>
            </div>
            <button type="button" class="btn btn-sm" id="logout-btn">\u9000\u51FA\u767B\u5F55</button>
          </div>
          <form id="redeem-form" style="display:flex;gap:8px;margin-top:8px">
            <input id="redeem-input" class="input mono" required minlength="6" maxlength="64" placeholder="\u8F93\u5165\u6FC0\u6D3B\u7801\u5347\u7EA7\u6807\u51C6/VIP" />
            <button type="submit" class="btn btn-primary btn-sm" style="white-space:nowrap">\u5151\u6362\u5347\u7EA7</button>
          </form>`:`
          <div class="locked-box">
            <strong>\u5C1A\u672A\u767B\u5F55</strong>
            <p class="muted" style="font-size:12px">\u767B\u5F55\u540E\u53EF\u540C\u6B65\u89C2\u5BDF\u6C60\u3001\u4FDD\u5B58\u590D\u76D8\u7B14\u8BB0\u3001\u5151\u6362\u4F1A\u5458\u6FC0\u6D3B\u7801\u89E3\u9501\u5B8C\u6574\u4E09\u6218\u6CD5\u9884\u6848\u3002</p>
            <button type="button" class="btn btn-primary btn-sm" id="acct-signin-btn">\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55</button>
          </div>`}
        <div class="item-top" style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border-subtle);flex-wrap:wrap">
          <div class="item-desc" style="margin-top:0">
            \u57FA\u51C6\uFF1A<span class="mono">${p(e.report_date||"--")}</span> \u2192 <span class="mono">${p(e.target_date||"--")}</span> \xB7 \u6765\u6E90\uFF1A${gg(y.snapshot?.source)}
            ${e.updated_at?`<br />\u66F4\u65B0\u65F6\u95F4\uFF1A<span class="mono">${p(e.updated_at)}</span>`:""}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <button type="button" class="btn btn-sm" id="refresh-snapshot-btn">\u68C0\u67E5\u6700\u65B0\u6570\u636E</button>
            <button type="button" class="btn btn-sm" id="export-json-btn">\u5BFC\u51FA JSON</button>
            <button type="button" class="btn btn-sm" id="export-md-btn">\u5BFC\u51FA MD</button>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u5199\u76D8\u540E\u590D\u76D8\u4E0E\u7EAA\u5F8B\u6253\u5361</div>
        </div>
        <form id="note-form" class="form-grid" style="grid-template-columns:1fr 1fr">
          <div class="field">
            <label for="note-date">\u4EA4\u6613\u65E5\u671F</label>
            <input id="note-date" class="input mono" type="date" required value="${p(a)}" />
          </div>
          <div class="field">
            <label for="note-disc">\u6267\u884C\u7EAA\u5F8B</label>
            <select id="note-disc" class="select">
              <option value="followed">\u4E25\u683C\u9075\u5B88\u9884\u6848</option>
              <option value="partial">\u57FA\u672C\u9075\u5B88\uFF08\u5C0F\u504F\u5DEE\uFF09</option>
              <option value="violated">\u8FDD\u80CC\u7EAA\u5F8B\uFF08\u9700\u590D\u76D8\uFF09</option>
            </select>
          </div>
          <div class="field full">
            <label for="note-title">\u590D\u76D8\u6807\u9898</label>
            <input id="note-title" class="input" required maxlength="120" placeholder="\u5982\uFF1AAI\u7B97\u529B\u5206\u6B67\u627F\u63A5\u4E0E\u660E\u65E5\u8282\u594F" />
          </div>
          <div class="field full">
            <label for="note-mood">\u4E3B\u89C2\u60C5\u7EEA\u6253\u5206\uFF1A<span id="note-mood-val" class="mono">60</span> \u5206</label>
            <input id="note-mood" type="range" min="0" max="100" value="60" />
          </div>
          <div class="field full">
            <label for="note-content">\u590D\u76D8\u5185\u5BB9</label>
            <textarea id="note-content" class="textarea" required maxlength="3000" placeholder="\u8BB0\u5F55\u4ECA\u65E5\u505A\u5BF9/\u505A\u9519\u7684\u64CD\u4F5C\u3001\u5E02\u573A\u4E3B\u7EBF\u53D8\u5316\u53CA\u660E\u65E5\u5E94\u5BF9\u7EAA\u5F8B"></textarea>
          </div>
          <div class="field full">
            <button type="submit" class="btn btn-primary">\u4FDD\u5B58\u590D\u76D8\u7B14\u8BB0</button>
          </div>
        </form>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u6211\u7684\u5386\u53F2\u590D\u76D8\u8BB0\u5F55</div>
        <span class="panel-sub mono">${y.notes.length} \u7BC7</span>
      </div>
      <div id="notes-list-container">${xg()}</div>
    </div>
  `,document.getElementById("acct-signin-btn")?.addEventListener("click",ps),document.getElementById("logout-btn")?.addEventListener("click",async()=>{await Qm(),z("\u5DF2\u9000\u51FA\u767B\u5F55")}),document.getElementById("export-json-btn")?.addEventListener("click",()=>{if(!y.watchlist.length&&!y.notes.length){z("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let d={exportedAt:new Date().toISOString(),account:y.user?.email||"",reportDate:e.report_date||"",watchlist:y.watchlist,notes:y.notes};fg(`\u91CF\u5316\u7EC8\u7AEF\u5907\u4EFD_${e.report_date||"latest"}.json`,JSON.stringify(d,null,2),"application/json;charset=utf-8"),z("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD\u6587\u4EF6")}),document.getElementById("export-md-btn")?.addEventListener("click",()=>{if(!y.watchlist.length&&!y.notes.length){z("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let d=[`# \u91CF\u5316\u6295\u7814\u4E2A\u4EBA\u590D\u76D8\u5907\u4EFD\uFF08${e.report_date||""}\uFF09`,"",`> \u5BFC\u51FA\u65F6\u95F4\uFF1A${new Date().toLocaleString("zh-CN")}`,"",`## \u4E00\u3001\u4E2A\u4EBA\u89C2\u5BDF\u6C60\uFF08${y.watchlist.length} \u53EA\uFF09`,"",...y.watchlist.map(f=>`- **${f.name} (${f.code})** [${(xo[f.status]||{}).label||f.status}] \u677F\u5757\uFF1A${f.sector||"--"} | \u4ED3\u4F4D\uFF1A${f.positionPlan||"--"}
  - \u4E70\u5165\u89E6\u53D1\uFF1A${f.entryPlan||"--"}
  - \u786C\u6027\u6B62\u635F\uFF1A${f.stopLoss||"--"}
  - \u5907\u6CE8\uFF1A${f.note||"--"}`),"",`## \u4E8C\u3001\u6BCF\u65E5\u590D\u76D8\u7B14\u8BB0\uFF08${y.notes.length} \u7BC7\uFF09`,"",...y.notes.map(f=>`### ${f.tradeDate} \xB7 ${f.title}\uFF08${(Uu[f.discipline]||{}).label||f.discipline} \xB7 \u60C5\u7EEA ${f.moodScore}\u5206\uFF09

${f.content}
`)];fg(`\u91CF\u5316\u590D\u76D8\u5F52\u6863_${e.report_date||"latest"}.md`,d.join(`
`),"text/markdown;charset=utf-8"),z("\u5DF2\u5BFC\u51FA Markdown \u590D\u76D8\u5F52\u6863")}),document.getElementById("history-date-select")?.addEventListener("change",d=>{us(d.target.value)}),n.querySelectorAll("[data-jump-name]").forEach(d=>{d.addEventListener("click",()=>ms(d.getAttribute("data-jump-name")))}),document.getElementById("refresh-snapshot-btn")?.addEventListener("click",async d=>{let f=d.currentTarget;f.disabled=!0,f.textContent="\u68C0\u67E5\u4E2D...";try{let g=await fetch("/api/snapshot/refresh",{method:"POST"}),_=await g.json();if(!g.ok){z(_.error||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25",3500);return}y.lhbRangeData=null,await Promise.all([qu(),zu(!0)]),fs(),z(_.updated?`\u5DF2\u540C\u6B65\u6700\u65B0\u6570\u636E\uFF1A${_.reportDate}\uFF08${_.updatedAt||""}\uFF09`:`\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u6570\u636E\uFF1A${_.reportDate}\uFF08${_.updatedAt||""}\uFF09`,3500)}catch{z("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}finally{f.disabled=!1,f.textContent="\u68C0\u67E5\u6700\u65B0\u6570\u636E"}}),document.getElementById("note-mood")?.addEventListener("input",d=>{let f=document.getElementById("note-mood-val");f&&(f.textContent=d.target.value)}),document.getElementById("redeem-form")?.addEventListener("submit",async d=>{if(d.preventDefault(),!await En())return;let f=document.getElementById("redeem-input").value.trim();try{let g={"Content-Type":"application/json",...await Ou()},_=await fetch("/api/redeem",{method:"POST",headers:g,body:JSON.stringify({code:f})}),I=await _.json();if(!_.ok){z(I.error||"\u5151\u6362\u5931\u8D25",3500);return}y.profile=I.profile,z(`\u5151\u6362\u6210\u529F\uFF01\u5F53\u524D\u7B49\u7EA7\uFF1A${Tr[I.profile.tier]?.label||I.profile.tier}`,3500),await wg()}catch{z("\u7F51\u7EDC\u5F02\u5E38\uFF0C\u5151\u6362\u5931\u8D25",3500)}}),document.getElementById("note-form")?.addEventListener("submit",async d=>{if(d.preventDefault(),!!await En())try{await ng({tradeDate:document.getElementById("note-date").value,discipline:document.getElementById("note-disc").value,title:document.getElementById("note-title").value,moodScore:Number(document.getElementById("note-mood").value),content:document.getElementById("note-content").value}),d.target.reset(),document.getElementById("note-date").value=a,document.getElementById("note-mood").value="60",document.getElementById("note-mood-val").textContent="60",z("\u590D\u76D8\u7B14\u8BB0\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{z("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),Cg()}function fg(n,e,t){let s=new Blob([e],{type:t}),r=URL.createObjectURL(s),i=document.createElement("a");i.href=r,i.download=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function Oo(){y.tab==="fupan"&&y.fupanSub==="market"&&y.fupanMarketMode==="tianti"&&ju("chart-height-fp","heightFp"),y.tab==="notes"&&(BI(),ju("chart-height-notes","heightNotes")),y.tab==="focus"&&Wu()}function at(n){y.tab=n,document.querySelectorAll(".tab-panel").forEach(e=>e.classList.add("hidden")),document.getElementById(`tab-${n}`)?.classList.remove("hidden"),document.querySelectorAll("[data-tab]").forEach(e=>{e.classList.toggle("active",e.getAttribute("data-tab")===n)}),setTimeout(Oo,40)}function WI(){let n=new Map,e=(i,a,c,u,d={})=>{let f=String(i||"").trim(),g=String(a||"").trim();if(!f&&!g)return;let _=f||g;n.has(_)||n.set(_,{name:f||g,code:g,sector:c||"",tags:new Set,radar:null,hasKline:!1});let I=n.get(_);!I.code&&g&&(I.code=g),!I.sector&&c&&(I.sector=c),u&&I.tags.add(u),d.radar&&(I.radar=d.radar),d.hasKline&&(I.hasKline=!0)},t=y.snapshot||{},s=y.fupanla||{};(t.focus||[]).forEach(i=>e(i.name,i.code,i.sector_label||i.sector,"\u542BK\u7EBF",{hasKline:!0})),(s.ladder_stocks||t.mood?.tianti_stocks||[]).forEach(i=>e(i.name,i.symbol||i.code,i.plate_name||i.theme_name||i.sector,`${i.height||1}\u677F\u68AF\u961F`)),(s.drawdown?.items||[]).forEach(i=>e(i.name,i.symbol||i.code,i.plate,`\u56DE\u64A4${i.max_drawdown_pct}%`)),(s.lhb?.items||[]).forEach(i=>e(i.name,i.symbol||i.code,"",i.net_amt>=0?"\u9F99\u864E\u51C0\u4E70":"\u9F99\u864E\u51C0\u5356")),(t.strategy?.abnormal_radar||[]).forEach(i=>e(i.name,i.code,i.sector,i.risk_level==="danger"?"\u5F02\u52A8\u5371\u9669":i.risk_level==="warning"?"\u5F02\u52A8\u8B66\u6212":"\u5F02\u52A8\u96F7\u8FBE",{radar:i})),(t.strategy?.conditional_execution_plan?.rows||[]).forEach(i=>e(i.name,i.code,i.plate_name||i.sector,i.marker?`\u6267\u884C:${i.marker}`:"\u6761\u4EF6\u8BA1\u5212"));let r=t.crowding?.monitor_tracks||{};return(r.space_dragons||[]).forEach(i=>e(i.name,i.code,i.sector,"\u7A7A\u95F4\u9F99")),(r.trend_cores||[]).forEach(i=>e(i.name,i.code,i.sector,"\u5BB9\u91CF\u4E2D\u519B")),(r.broken_recovery||[]).forEach(i=>e(i.name,i.code,i.sector,"\u65AD\u677F\u6838\u5FC3")),(y.watchlist||[]).forEach(i=>e(i.name,i.code,i.sector,"\u6211\u7684\u89C2\u5BDF\u6C60")),[...n.values()].map(i=>({...i,tags:[...i.tags]}))}function Dg(n=""){let e=document.getElementById("search-results");if(!e)return;let t=String(n||"").trim().toLowerCase(),s=WI(),r=t?s.filter(i=>i.name.toLowerCase().includes(t)||i.code.toLowerCase().includes(t)||i.sector.toLowerCase().includes(t)||i.tags.some(a=>a.toLowerCase().includes(t))):s.slice(0,12);if(!r.length){e.innerHTML=`<div class="muted" style="padding:14px;text-align:center;font-size:12px">\u672A\u627E\u5230\u5339\u914D\u300C${p(n)}\u300D\u7684\u6807\u7684</div>`;return}e.innerHTML=r.slice(0,24).map((i,a)=>`
    <div class="search-item">
      <div class="item-top" style="flex-wrap:wrap">
        <div>
          <strong>${p(i.name)}</strong>
          <span class="mono dim" style="margin-left:6px">${p(i.code)}</span>
          ${i.sector?`<span class="muted" style="margin-left:6px;font-size:11px">${p(i.sector)}</span>`:""}
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-sm" data-sr-kline="${a}">${i.hasKline?"\u770BK\u7EBF":"\u53BB\u89C2\u5BDF\u6C60"}</button>
          ${i.radar?`<button type="button" class="btn btn-primary btn-sm" data-sr-calc="${a}">\u586B\u901F\u7B97\u5668</button>`:""}
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:4px">
        ${i.tags.map(c=>`<span class="badge ${c.includes("\u5371\u9669")?"badge-up":c.includes("\u89C2\u5BDF\u6C60")?"badge-accent":c.includes("\u8B66\u6212")?"badge-warn":"badge-neutral"}">${p(c)}</span>`).join("")}
      </div>
    </div>`).join(""),e.querySelectorAll("[data-sr-kline]").forEach(i=>{i.addEventListener("click",()=>{let a=r[Number(i.getAttribute("data-sr-kline"))];Ar(),a&&ms(a.name,a.code)})}),e.querySelectorAll("[data-sr-calc]").forEach(i=>{i.addEventListener("click",()=>{let a=r[Number(i.getAttribute("data-sr-calc"))];if(Ar(),a?.radar){let c=a.radar;y.calc={name:c.name,close:Number(c.latest_close)||10,ret10:Number(c.ret10)||0,ret30:Number(c.ret30)||0,limitPct:c.is_20cm?20:10},Rr(),at("strategy"),z(`\u5DF2\u5C06 ${c.name} \u586B\u5165\u901F\u7B97\u5668`)}})})}function pg(){let n=document.getElementById("search-modal"),e=document.getElementById("search-input");!n||!e||(n.classList.remove("hidden"),e.value="",Dg(""),setTimeout(()=>e.focus(),40))}function Ar(){document.getElementById("search-modal")?.classList.add("hidden")}async function KI(){ig(y.theme),"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{}),document.getElementById("theme-toggle")?.addEventListener("click",()=>{ig(y.theme==="dark"?"light":"dark")}),document.getElementById("search-open-btn")?.addEventListener("click",pg),document.getElementById("search-close-btn")?.addEventListener("click",Ar),document.getElementById("search-modal")?.addEventListener("click",i=>{i.target.id==="search-modal"&&Ar()}),document.getElementById("search-input")?.addEventListener("input",i=>{Dg(i.target.value)}),document.getElementById("wl-edit-close-btn")?.addEventListener("click",Er),document.getElementById("wl-edit-cancel-btn")?.addEventListener("click",Er),document.getElementById("wl-edit-modal")?.addEventListener("click",i=>{i.target.id==="wl-edit-modal"&&Er()}),document.getElementById("wl-edit-form")?.addEventListener("submit",async i=>{i.preventDefault();let a=document.getElementById("wl-edit-id").value;if(a)try{await Lu(a,{sector:document.getElementById("wl-edit-sector").value,positionPlan:document.getElementById("wl-edit-pos").value,status:document.getElementById("wl-edit-status").value,entryPlan:document.getElementById("wl-edit-entry").value,stopLoss:document.getElementById("wl-edit-stop").value,note:document.getElementById("wl-edit-note").value}),Er(),z("\u89C2\u5BDF\u6C60\u9884\u6848\u5DF2\u66F4\u65B0\u5E76\u540C\u6B65\u4E91\u7AEF")}catch{z("\u4FDD\u5B58\u4FEE\u6539\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),document.getElementById("back-to-latest-btn")?.addEventListener("click",bg),document.getElementById("lhb-modal-close")?.addEventListener("click",Co),document.getElementById("lhb-modal-prev")?.addEventListener("click",()=>lg(-1)),document.getElementById("lhb-modal-next")?.addEventListener("click",()=>lg(1)),document.getElementById("lhb-detail-modal")?.addEventListener("click",i=>{i.target.id==="lhb-detail-modal"&&Co()}),document.addEventListener("keydown",i=>{(i.metaKey||i.ctrlKey)&&i.key.toLowerCase()==="k"?(i.preventDefault(),pg()):i.key==="Escape"&&(Ar(),Er(),Co())}),document.getElementById("auth-btn")?.addEventListener("click",async()=>{y.user?at("notes"):await ps()}),document.querySelectorAll("[data-tab]").forEach(i=>{i.addEventListener("click",()=>at(i.getAttribute("data-tab")))}),window.addEventListener("resize",()=>{Object.values(y.charts).forEach(i=>{try{i.resize()}catch{}})}),Jm(async i=>{y.user=i||null,NI(y.user),Bu(),await wg(),y.tab==="focus"&&Hu()});let n=ag(yg),e=ag(_g),t=!1;(n||e)&&(e&&(y.fupanla=e),n&&(y.latestSnapshot=n,No(n,!1)),document.getElementById("loading-view")?.classList.add("hidden"),fs(),at("fupan"),t=!0);let s=qu().then(()=>{t?y.activeHistoryDate||(Rr(),Do(),Ku(),y.tab==="fupan"&&he(),Oo()):(document.getElementById("loading-view")?.classList.add("hidden"),fs(),at("fupan"),t=!0)}).catch(i=>{if(!t){let a=document.getElementById("loading-view");a&&(a.innerHTML=`<p class="up">\u52A0\u8F7D\u884C\u60C5\u5FEB\u7167\u5931\u8D25\uFF1A${p(i?.message||"\u8BF7\u7A0D\u540E\u5237\u65B0")}</p>`)}}),r=zu().then(()=>{y.fupanla&&(t?!y.activeHistoryDate&&y.tab==="fupan"&&document.activeElement?.id!=="fp-reason-search"&&he():(document.getElementById("loading-view")?.classList.add("hidden"),he(),at("fupan"),t=!0))}).catch(()=>{});t||await Promise.race([s,r])}window.addEventListener("DOMContentLoaded",KI);
/*! Bundled license information:

@firebase/util/dist/postinstall.mjs:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/logger/dist/esm/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/component/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
firebase/app/dist/esm/index.esm.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/util/dist/index.esm2017.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/app/dist/esm/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/auth/dist/esm2017/index-35c79a8a.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC.
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/webchannel-wrapper/dist/bloom-blob/esm/bloom_blob_es2018.js:
@firebase/webchannel-wrapper/dist/webchannel-blob/esm/webchannel_blob_es2018.js:
  (** @license
  Copyright The Closure Library Authors.
  SPDX-License-Identifier: Apache-2.0
  *)
  (** @license
  
   Copyright The Closure Library Authors.
   SPDX-License-Identifier: Apache-2.0
  *)

@firebase/firestore/dist/index.esm2017.js:
  (**
  * @license
  * Copyright 2020 Google LLC
  *
  * Licensed under the Apache License, Version 2.0 (the "License");
  * you may not use this file except in compliance with the License.
  * You may obtain a copy of the License at
  *
  *   http://www.apache.org/licenses/LICENSE-2.0
  *
  * Unless required by applicable law or agreed to in writing, software
  * distributed under the License is distributed on an "AS IS" BASIS,
  * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
  * See the License for the specific language governing permissions and
  * limitations under the License.
  *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2021 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law | agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2017 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2024 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2025 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)

@firebase/firestore/dist/index.esm2017.js:
@firebase/firestore/dist/index.esm2017.js:
  (**
   * @license
   * Copyright 2023 Google LLC
   *
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   *   http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   *)
*/
