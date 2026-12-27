var Hd=()=>{};var Jd=function(n){let e=[],t=0;for(let r=0;r<n.length;r++){let s=n.charCodeAt(r);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&r+1<n.length&&(n.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(n.charCodeAt(++r)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},ay=function(n){let e=[],t=0,r=0;for(;t<n.length;){let s=n[t++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){let i=n[t++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){let i=n[t++],a=n[t++],c=n[t++],u=((s&7)<<18|(i&63)<<12|(a&63)<<6|c&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{let i=n[t++],a=n[t++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|a&63)}}return e.join("")},Yd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<n.length;s+=3){let i=n[s],a=s+1<n.length,c=a?n[s+1]:0,u=s+2<n.length,d=u?n[s+2]:0,f=i>>2,g=(i&3)<<4|c>>4,y=(c&15)<<2|d>>6,S=d&63;u||(S=64,a||(y=64)),r.push(t[f],t[g],t[y],t[S])}return r.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Jd(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):ay(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<n.length;){let i=t[n.charAt(s++)],c=s<n.length?t[n.charAt(s)]:0;++s;let d=s<n.length?t[n.charAt(s)]:64;++s;let g=s<n.length?t[n.charAt(s)]:64;if(++s,i==null||c==null||d==null||g==null)throw new oa;let y=i<<2|c>>4;if(r.push(y),d!==64){let S=c<<4&240|d>>2;if(r.push(S),g!==64){let T=d<<6&192|g;r.push(T)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},oa=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},cy=function(n){let e=Jd(n);return Yd.encodeByteArray(e,!0)},Nr=function(n){return cy(n).replace(/\./g,"")},Gs=function(n){try{return Yd.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Xd(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var ly=()=>Xd().__FIREBASE_DEFAULTS__,uy=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},dy=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Gs(n[1]);return e&&JSON.parse(e)},Ks=()=>{try{return Hd()||ly()||uy()||dy()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},ca=n=>{var e,t;return(t=(e=Ks())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Zd=n=>{let e=ca(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let r=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),r]:[e.substring(0,t),r]},la=()=>{var n;return(n=Ks())===null||n===void 0?void 0:n.config},ua=n=>{var e;return(e=Ks())===null||e===void 0?void 0:e[`_${n}`]};var zs=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,r)=>{t?this.reject(t):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,r))}}};function Pt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Hs(n){return(await fetch(n,{credentials:"include"})).ok}function eh(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},r=e||"demo-project",s=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Nr(JSON.stringify(t)),Nr(JSON.stringify(a)),""].join(".")}var xr={};function hy(){let n={prod:[],emulator:[]};for(let e of Object.keys(xr))xr[e]?n.emulator.push(e):n.prod.push(e);return n}function fy(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var Wd=!1;function Ws(n,e){if(typeof window>"u"||typeof document>"u"||!Pt(window.location.host)||xr[n]===e||xr[n]||Wd)return;xr[n]=e;function t(y){return`__firebase__banner__${y}`}let r="__firebase__banner",i=hy().prod.length>0;function a(){let y=document.getElementById(r);y&&y.remove()}function c(y){y.style.display="flex",y.style.background="#7faaf0",y.style.position="fixed",y.style.bottom="5px",y.style.left="5px",y.style.padding=".5em",y.style.borderRadius="5px",y.style.alignItems="center"}function u(y,S){y.setAttribute("width","24"),y.setAttribute("id",S),y.setAttribute("height","24"),y.setAttribute("viewBox","0 0 24 24"),y.setAttribute("fill","none"),y.style.marginLeft="-6px"}function d(){let y=document.createElement("span");return y.style.cursor="pointer",y.style.marginLeft="16px",y.style.fontSize="24px",y.innerHTML=" &times;",y.onclick=()=>{Wd=!0,a()},y}function f(y,S){y.setAttribute("id",S),y.innerText="Learn more",y.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",y.setAttribute("target","__blank"),y.style.paddingLeft="5px",y.style.textDecoration="underline"}function g(){let y=fy(r),S=t("text"),T=document.getElementById(S)||document.createElement("span"),P=t("learnmore"),C=document.getElementById(P)||document.createElement("a"),O=t("preprendIcon"),B=document.getElementById(O)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(y.created){let M=y.element;c(M),f(C,P);let $=d();u(B,O),M.append(B,T,C,$),document.body.appendChild(M)}i?(T.innerText="Preview backend disconnected.",B.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(B.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,T.innerText="Preview backend running in this workspace."),T.setAttribute("id",S)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}function be(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function th(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(be())}function py(){var n;let e=(n=Ks())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function nh(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function rh(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function sh(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function ih(){let n=be();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function oh(){return!py()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function da(){try{return typeof indexedDB=="object"}catch{return!1}}function ah(){return new Promise((n,e)=>{try{let t=!0,r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(r),n(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}var my="FirebaseError",Le=class n extends Error{constructor(e,t,r){super(t),this.code=e,this.customData=r,this.name=my,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ut.prototype.create)}},ut=class{constructor(e,t,r){this.service=e,this.serviceName=t,this.errors=r}create(e,...t){let r=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],a=i?gy(i,r):"Error",c=`${this.serviceName}: ${a} (${s}).`;return new Le(s,c,r)}};function gy(n,e){return n.replace(yy,(t,r)=>{let s=e[r];return s!=null?String(s):`<${r}?>`})}var yy=/\{\$([^}]+)}/g;function ch(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Xe(n,e){if(n===e)return!0;let t=Object.keys(n),r=Object.keys(e);for(let s of t){if(!r.includes(s))return!1;let i=n[s],a=e[s];if(Qd(i)&&Qd(a)){if(!Xe(i,a))return!1}else if(i!==a)return!1}for(let s of r)if(!t.includes(s))return!1;return!0}function Qd(n){return n!==null&&typeof n=="object"}function Pn(n){let e=[];for(let[t,r]of Object.entries(n))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function kn(n){let e={};return n.replace(/^\?/,"").split("&").forEach(r=>{if(r){let[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Cn(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function lh(n,e){let t=new aa(n,e);return t.subscribe.bind(t)}var aa=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,r){let s;if(e===void 0&&t===void 0&&r===void 0)throw new Error("Missing Observer.");_y(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:r},s.next===void 0&&(s.next=ia),s.error===void 0&&(s.error=ia),s.complete===void 0&&(s.complete=ia);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function _y(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function ia(){}var GI=14400*1e3;function he(n){return n&&n._delegate?n._delegate:n}var Be=class{constructor(e,t,r){this.name=e,this.instanceFactory=t,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Yt="[DEFAULT]";var ha=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let r=new zs;if(this.instancesDeferred.set(t,r),this.isInitialized(t)||this.shouldAutoInitialize())try{let s=this.getOrInitializeService({instanceIdentifier:t});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let r=this.normalizeInstanceIdentifier(e?.identifier),s=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(by(e))try{this.getOrInitializeService({instanceIdentifier:Yt})}catch{}for(let[t,r]of this.instancesDeferred.entries()){let s=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Yt){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Yt){return this.instances.has(e)}getOptions(e=Yt){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let s=this.getOrInitializeService({instanceIdentifier:r,options:t});for(let[i,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(i);r===c&&a.resolve(s)}return s}onInit(e,t){var r;let s=this.normalizeInstanceIdentifier(t),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);let a=this.instances.get(s);return a&&e(a,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let r=this.onInitCallbacks.get(t);if(r)for(let s of r)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:vy(e),options:t}),this.instances.set(e,r),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Yt){return this.component?this.component.multipleInstances?e:Yt:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function vy(n){return n===Yt?void 0:n}function by(n){return n.instantiationMode==="EAGER"}var Qs=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new ha(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var wy=[],Y;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Y||(Y={}));var Iy={debug:Y.DEBUG,verbose:Y.VERBOSE,info:Y.INFO,warn:Y.WARN,error:Y.ERROR,silent:Y.SILENT},Ey=Y.INFO,Ty={[Y.DEBUG]:"log",[Y.VERBOSE]:"log",[Y.INFO]:"info",[Y.WARN]:"warn",[Y.ERROR]:"error"},Ay=(n,e,...t)=>{if(e<n.logLevel)return;let r=new Date().toISOString(),s=Ty[e];if(s)console[s](`[${r}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},kt=class{constructor(e){this.name=e,this._logLevel=Ey,this._logHandler=Ay,this._userLogHandler=null,wy.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Y))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Iy[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Y.DEBUG,...e),this._logHandler(this,Y.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Y.VERBOSE,...e),this._logHandler(this,Y.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Y.INFO,...e),this._logHandler(this,Y.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Y.WARN,...e),this._logHandler(this,Y.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Y.ERROR,...e),this._logHandler(this,Y.ERROR,...e)}};var Sy=(n,e)=>e.some(t=>n instanceof t),uh,dh;function Ry(){return uh||(uh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Py(){return dh||(dh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var hh=new WeakMap,pa=new WeakMap,fh=new WeakMap,fa=new WeakMap,ga=new WeakMap;function ky(n){let e=new Promise((t,r)=>{let s=()=>{n.removeEventListener("success",i),n.removeEventListener("error",a)},i=()=>{t(Ze(n.result)),s()},a=()=>{r(n.error),s()};n.addEventListener("success",i),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&hh.set(t,n)}).catch(()=>{}),ga.set(e,n),e}function Cy(n){if(pa.has(n))return;let e=new Promise((t,r)=>{let s=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",a),n.removeEventListener("abort",a)},i=()=>{t(),s()},a=()=>{r(n.error||new DOMException("AbortError","AbortError")),s()};n.addEventListener("complete",i),n.addEventListener("error",a),n.addEventListener("abort",a)});pa.set(n,e)}var ma={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return pa.get(n);if(e==="objectStoreNames")return n.objectStoreNames||fh.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ze(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function ph(n){ma=n(ma)}function xy(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let r=n.call(Js(this),e,...t);return fh.set(r,e.sort?e.sort():[e]),Ze(r)}:Py().includes(n)?function(...e){return n.apply(Js(this),e),Ze(hh.get(this))}:function(...e){return Ze(n.apply(Js(this),e))}}function Ny(n){return typeof n=="function"?xy(n):(n instanceof IDBTransaction&&Cy(n),Sy(n,Ry())?new Proxy(n,ma):n)}function Ze(n){if(n instanceof IDBRequest)return ky(n);if(fa.has(n))return fa.get(n);let e=Ny(n);return e!==n&&(fa.set(n,e),ga.set(e,n)),e}var Js=n=>ga.get(n);function gh(n,e,{blocked:t,upgrade:r,blocking:s,terminated:i}={}){let a=indexedDB.open(n,e),c=Ze(a);return r&&a.addEventListener("upgradeneeded",u=>{r(Ze(a.result),u.oldVersion,u.newVersion,Ze(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),s&&u.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}var Dy=["get","getKey","getAll","getAllKeys","count"],Oy=["put","add","delete","clear"],ya=new Map;function mh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(ya.get(e))return ya.get(e);let t=e.replace(/FromIndex$/,""),r=e!==t,s=Oy.includes(t);if(!(t in(r?IDBIndex:IDBObjectStore).prototype)||!(s||Dy.includes(t)))return;let i=async function(a,...c){let u=this.transaction(a,s?"readwrite":"readonly"),d=u.store;return r&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),s&&u.done]))[0]};return ya.set(e,i),i}ph(n=>({...n,get:(e,t,r)=>mh(e,t)||n.get(e,t,r),has:(e,t)=>!!mh(e,t)||n.has(e,t)}));var va=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(Ly(t)){let r=t.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(t=>t).join(" ")}};function Ly(n){let e=n.getComponent();return e?.type==="VERSION"}var ba="@firebase/app",yh="0.13.2";var dt=new kt("@firebase/app"),Vy="@firebase/app-compat",$y="@firebase/analytics-compat",My="@firebase/analytics",Fy="@firebase/app-check-compat",Uy="@firebase/app-check",By="@firebase/auth",jy="@firebase/auth-compat",qy="@firebase/database",zy="@firebase/data-connect",Gy="@firebase/database-compat",Ky="@firebase/functions",Hy="@firebase/functions-compat",Wy="@firebase/installations",Qy="@firebase/installations-compat",Jy="@firebase/messaging",Yy="@firebase/messaging-compat",Xy="@firebase/performance",Zy="@firebase/performance-compat",e_="@firebase/remote-config",t_="@firebase/remote-config-compat",n_="@firebase/storage",r_="@firebase/storage-compat",s_="@firebase/firestore",i_="@firebase/ai",o_="@firebase/firestore-compat",a_="firebase",c_="11.10.0";var wa="[DEFAULT]",l_={[ba]:"fire-core",[Vy]:"fire-core-compat",[My]:"fire-analytics",[$y]:"fire-analytics-compat",[Uy]:"fire-app-check",[Fy]:"fire-app-check-compat",[By]:"fire-auth",[jy]:"fire-auth-compat",[qy]:"fire-rtdb",[zy]:"fire-data-connect",[Gy]:"fire-rtdb-compat",[Ky]:"fire-fn",[Hy]:"fire-fn-compat",[Wy]:"fire-iid",[Qy]:"fire-iid-compat",[Jy]:"fire-fcm",[Yy]:"fire-fcm-compat",[Xy]:"fire-perf",[Zy]:"fire-perf-compat",[e_]:"fire-rc",[t_]:"fire-rc-compat",[n_]:"fire-gcs",[r_]:"fire-gcs-compat",[s_]:"fire-fst",[o_]:"fire-fst-compat",[i_]:"fire-vertex","fire-js":"fire-js",[a_]:"fire-js-all"};var Ys=new Map,u_=new Map,Ia=new Map;function _h(n,e){try{n.container.addComponent(e)}catch(t){dt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function xt(n){let e=n.name;if(Ia.has(e))return dt.debug(`There were multiple attempts to register component ${e}.`),!1;Ia.set(e,n);for(let t of Ys.values())_h(t,n);for(let t of u_.values())_h(t,n);return!0}function Or(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Ve(n){return n==null?!1:n.settings!==void 0}var d_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Ct=new ut("app","Firebase",d_);var Ea=class{constructor(e,t,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Be("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Ct.create("app-deleted",{appName:this._name})}};var Nt=c_;function Sa(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let r=Object.assign({name:wa,automaticDataCollectionEnabled:!0},e),s=r.name;if(typeof s!="string"||!s)throw Ct.create("bad-app-name",{appName:String(s)});if(t||(t=la()),!t)throw Ct.create("no-options");let i=Ys.get(s);if(i){if(Xe(t,i.options)&&Xe(r,i.config))return i;throw Ct.create("duplicate-app",{appName:s})}let a=new Qs(s);for(let u of Ia.values())a.addComponent(u);let c=new Ea(t,r,a);return Ys.set(s,c),c}function Xs(n=wa){let e=Ys.get(n);if(!e&&n===wa&&la())return Sa();if(!e)throw Ct.create("no-app",{appName:n});return e}function Ke(n,e,t){var r;let s=(r=l_[n])!==null&&r!==void 0?r:n;t&&(s+=`-${t}`);let i=s.match(/\s|\//),a=e.match(/\s|\//);if(i||a){let c=[`Unable to register library "${s}" with version "${e}":`];i&&c.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),dt.warn(c.join(" "));return}xt(new Be(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}var h_="firebase-heartbeat-database",f_=1,Dr="firebase-heartbeat-store",_a=null;function Ih(){return _a||(_a=gh(h_,f_,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Dr)}catch(t){console.warn(t)}}}}).catch(n=>{throw Ct.create("idb-open",{originalErrorMessage:n.message})})),_a}async function p_(n){try{let t=(await Ih()).transaction(Dr),r=await t.objectStore(Dr).get(Eh(n));return await t.done,r}catch(e){if(e instanceof Le)dt.warn(e.message);else{let t=Ct.create("idb-get",{originalErrorMessage:e?.message});dt.warn(t.message)}}}async function vh(n,e){try{let r=(await Ih()).transaction(Dr,"readwrite");await r.objectStore(Dr).put(e,Eh(n)),await r.done}catch(t){if(t instanceof Le)dt.warn(t.message);else{let r=Ct.create("idb-set",{originalErrorMessage:t?.message});dt.warn(r.message)}}}function Eh(n){return`${n.name}!${n.options.appId}`}var m_=1024,g_=30,Ta=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Aa(t),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,t;try{let s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=bh();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(a=>a.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>g_){let a=__(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){dt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=bh(),{heartbeatsToSend:r,unsentEntries:s}=y_(this._heartbeatsCache.heartbeats),i=Nr(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=t,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return dt.warn(t),""}}};function bh(){return new Date().toISOString().substring(0,10)}function y_(n,e=m_){let t=[],r=n.slice();for(let s of n){let i=t.find(a=>a.agent===s.agent);if(i){if(i.dates.push(s.date),wh(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),wh(t)>e){t.pop();break}r=r.slice(1)}return{heartbeatsToSend:t,unsentEntries:r}}var Aa=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return da()?ah().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await p_(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let s=await this.read();return vh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let s=await this.read();return vh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}};function wh(n){return Nr(JSON.stringify({version:2,heartbeats:n})).length}function __(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let r=1;r<n.length;r++)n[r].date<t&&(t=n[r].date,e=r);return e}function v_(n){xt(new Be("platform-logger",e=>new va(e),"PRIVATE")),xt(new Be("heartbeat",e=>new Ta(e),"PRIVATE")),Ke(ba,yh,n),Ke(ba,yh,"esm2017"),Ke("fire-js","")}v_("");var b_="firebase",w_="11.10.0";Ke(b_,w_,"app");function Zs(n,e){var t={};for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&e.indexOf(r)<0&&(t[r]=n[r]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(n);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(n,r[s])&&(t[r[s]]=n[r[s]]);return t}function jh(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var qh=jh,zh=new ut("auth","Firebase",jh());var oi=new kt("@firebase/auth");function I_(n,...e){oi.logLevel<=Y.WARN&&oi.warn(`Auth (${Nt}): ${n}`,...e)}function ti(n,...e){oi.logLevel<=Y.ERROR&&oi.error(`Auth (${Nt}): ${n}`,...e)}function je(n,...e){throw Ya(n,...e)}function He(n,...e){return Ya(n,...e)}function Ja(n,e,t){let r=Object.assign(Object.assign({},qh()),{[e]:t});return new ut("auth","Firebase",r).create(e,{appName:n.name})}function Xt(n){return Ja(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function E_(n,e,t){let r=t;if(!(e instanceof r))throw r.name!==e.constructor.name&&je(n,"argument-error"),Ja(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Ya(n,...e){if(typeof n!="string"){let t=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=n.name),n._errorFactory.create(t,...r)}return zh.create(n,...e)}function j(n,e,...t){if(!n)throw Ya(e,...t)}function et(n){let e="INTERNAL ASSERTION FAILED: "+n;throw ti(e),new Error(e)}function ft(n,e){n||et(e)}function Na(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function T_(){return Th()==="http:"||Th()==="https:"}function Th(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function A_(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(T_()||rh()||"connection"in navigator)?navigator.onLine:!0}function S_(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var Zt=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,ft(t>e,"Short delay should be less than long delay!"),this.isMobile=th()||sh()}get(){return A_()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function Xa(n,e){ft(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var ai=class{static initialize(e,t,r){this.fetchImpl=e,t&&(this.headersImpl=t),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;et("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;et("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;et("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var R_={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var P_=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],k_=new Zt(3e4,6e4);function we(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function ke(n,e,t,r,s={}){return Gh(n,s,async()=>{let i={},a={};r&&(e==="GET"?a=r:i={body:JSON.stringify(r)});let c=Pn(Object.assign({key:n.config.apiKey},a)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let d=Object.assign({method:e,headers:u},i);return nh()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&Pt(n.emulatorConfig.host)&&(d.credentials="include"),ai.fetch()(await Kh(n,n.config.apiHost,t,c),d)})}async function Gh(n,e,t){n._canInitEmulator=!1;let r=Object.assign(Object.assign({},R_),e);try{let s=new Da(n),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw Vr(n,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let c=i.ok?a.errorMessage:a.error.message,[u,d]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Vr(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw Vr(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw Vr(n,"user-disabled",a);let f=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw Ja(n,f,d);je(n,f)}}catch(s){if(s instanceof Le)throw s;je(n,"network-request-failed",{message:String(s)})}}async function on(n,e,t,r,s={}){let i=await ke(n,e,t,r,s);return"mfaPendingCredential"in i&&je(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function Kh(n,e,t,r){let s=`${e}${t}?${r}`,i=n,a=i.config.emulator?Xa(n.config,s):`${n.config.apiScheme}://${s}`;return P_.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function C_(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Da=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,r)=>{this.timer=setTimeout(()=>r(He(this.auth,"network-request-failed")),k_.get())})}};function Vr(n,e,t){let r={appName:n.name};t.email&&(r.email=t.email),t.phoneNumber&&(r.phoneNumber=t.phoneNumber);let s=He(n,e,r);return s.customData._tokenResponse=t,s}function Ah(n){return n!==void 0&&n.enterprise!==void 0}var ci=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return C_(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function Hh(n,e){return ke(n,"GET","/v2/recaptchaConfig",we(n,e))}async function x_(n,e){return ke(n,"POST","/v1/accounts:delete",e)}async function li(n,e){return ke(n,"POST","/v1/accounts:lookup",e)}function $r(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Wh(n,e=!1){let t=he(n),r=await t.getIdToken(e),s=Za(r);j(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");let i=typeof s.firebase=="object"?s.firebase:void 0,a=i?.sign_in_provider;return{claims:s,token:r,authTime:$r(Ra(s.auth_time)),issuedAtTime:$r(Ra(s.iat)),expirationTime:$r(Ra(s.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Ra(n){return Number(n)*1e3}function Za(n){let[e,t,r]=n.split(".");if(e===void 0||t===void 0||r===void 0)return ti("JWT malformed, contained fewer than 3 sections"),null;try{let s=Gs(t);return s?JSON.parse(s):(ti("Failed to decode base64 JWT payload"),null)}catch(s){return ti("Caught error parsing JWT payload as JSON",s?.toString()),null}}function Sh(n){let e=Za(n);return j(e,"internal-error"),j(typeof e.exp<"u","internal-error"),j(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Br(n,e,t=!1){if(t)return e;try{return await e}catch(r){throw r instanceof Le&&N_(r)&&n.auth.currentUser===n&&await n.auth.signOut(),r}}function N_({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var Oa=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;let s=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var jr=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=$r(this.lastLoginAt),this.creationTime=$r(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function ui(n){var e;let t=n.auth,r=await n.getIdToken(),s=await Br(n,li(t,{idToken:r}));j(s?.users.length,t,"internal-error");let i=s.users[0];n._notifyReloadListener(i);let a=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Jh(i.providerUserInfo):[],c=D_(n.providerData,a),u=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!c?.length,f=u?d:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new jr(i.createdAt,i.lastLoginAt),isAnonymous:f};Object.assign(n,g)}async function Qh(n){let e=he(n);await ui(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function D_(n,e){return[...n.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function Jh(n){return n.map(e=>{var{providerId:t}=e,r=Zs(e,["providerId"]);return{providerId:t,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}async function O_(n,e){let t=await Gh(n,{},async()=>{let r=Pn({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=n.config,a=await Kh(n,s,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:r};return n.emulatorConfig&&Pt(n.emulatorConfig.host)&&(u.credentials="include"),ai.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function L_(n,e){return ke(n,"POST","/v2/accounts:revokeToken",we(n,e))}var Mr=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){j(e.idToken,"internal-error"),j(typeof e.idToken<"u","internal-error"),j(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Sh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){j(e.length!==0,"internal-error");let t=Sh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(j(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:r,refreshToken:s,expiresIn:i}=await O_(e,t);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,t,r){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,t){let{refreshToken:r,accessToken:s,expirationTime:i}=t,a=new n;return r&&(j(typeof r=="string","internal-error",{appName:e}),a.refreshToken=r),s&&(j(typeof s=="string","internal-error",{appName:e}),a.accessToken=s),i&&(j(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return et("not implemented")}};function Dt(n,e){j(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Ot=class n{constructor(e){var{uid:t,auth:r,stsTokenManager:s}=e,i=Zs(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Oa(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new jr(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await Br(this,this.stsTokenManager.getToken(this.auth,e));return j(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Wh(this,e)}reload(){return Qh(this)}_assign(e){this!==e&&(j(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){j(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),t&&await ui(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ve(this.auth.app))return Promise.reject(Xt(this.auth));let e=await this.getIdToken();return await Br(this,x_(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var r,s,i,a,c,u,d,f;let g=(r=t.displayName)!==null&&r!==void 0?r:void 0,y=(s=t.email)!==null&&s!==void 0?s:void 0,S=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,T=(a=t.photoURL)!==null&&a!==void 0?a:void 0,P=(c=t.tenantId)!==null&&c!==void 0?c:void 0,C=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,O=(d=t.createdAt)!==null&&d!==void 0?d:void 0,B=(f=t.lastLoginAt)!==null&&f!==void 0?f:void 0,{uid:M,emailVerified:$,isAnonymous:X,providerData:q,stsTokenManager:E}=t;j(M&&E,e,"internal-error");let v=Mr.fromJSON(this.name,E);j(typeof M=="string",e,"internal-error"),Dt(g,e.name),Dt(y,e.name),j(typeof $=="boolean",e,"internal-error"),j(typeof X=="boolean",e,"internal-error"),Dt(S,e.name),Dt(T,e.name),Dt(P,e.name),Dt(C,e.name),Dt(O,e.name),Dt(B,e.name);let b=new n({uid:M,auth:e,email:y,emailVerified:$,displayName:g,isAnonymous:X,photoURL:T,phoneNumber:S,tenantId:P,stsTokenManager:v,createdAt:O,lastLoginAt:B});return q&&Array.isArray(q)&&(b.providerData=q.map(I=>Object.assign({},I))),C&&(b._redirectEventId=C),b}static async _fromIdTokenResponse(e,t,r=!1){let s=new Mr;s.updateFromServerResponse(t);let i=new n({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await ui(i),i}static async _fromGetAccountInfoResponse(e,t,r){let s=t.users[0];j(s.localId!==void 0,"internal-error");let i=s.providerUserInfo!==void 0?Jh(s.providerUserInfo):[],a=!(s.email&&s.passwordHash)&&!i?.length,c=new Mr;c.updateFromIdToken(r);let u=new n({uid:s.localId,auth:e,stsTokenManager:c,isAnonymous:a}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new jr(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(u,d),u}};var Rh=new Map;function ht(n){ft(n instanceof Function,"Expected a class definition");let e=Rh.get(n);return e?(ft(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Rh.set(n,e),e)}var di=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};di.type="NONE";var La=di;function ni(n,e,t){return`firebase:${n}:${e}:${t}`}var hi=class n{constructor(e,t,r){this.persistence=e,this.auth=t,this.userKey=r;let{config:s,name:i}=this.auth;this.fullUserKey=ni(this.userKey,s.apiKey,i),this.fullPersistenceKey=ni("persistence",s.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await li(this.auth,{idToken:e}).catch(()=>{});return t?Ot._fromGetAccountInfoResponse(this.auth,t,e):null}return Ot._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,r="authUser"){if(!t.length)return new n(ht(La),e,r);let s=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d),i=s[0]||ht(La),a=ni(r,e.config.apiKey,e.name),c=null;for(let d of t)try{let f=await d._get(a);if(f){let g;if(typeof f=="string"){let y=await li(e,{idToken:f}).catch(()=>{});if(!y)break;g=await Ot._fromGetAccountInfoResponse(e,y,f)}else g=Ot._fromJSON(e,f);d!==i&&(c=g),i=d;break}}catch{}let u=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new n(i,e,r):(i=u[0],c&&await i._set(a,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(a)}catch{}})),new n(i,e,r))}};function Ph(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ef(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Yh(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(nf(e))return"Blackberry";if(rf(e))return"Webos";if(Xh(e))return"Safari";if((e.includes("chrome/")||Zh(e))&&!e.includes("edge/"))return"Chrome";if(tf(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=n.match(t);if(r?.length===2)return r[1]}return"Other"}function Yh(n=be()){return/firefox\//i.test(n)}function Xh(n=be()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Zh(n=be()){return/crios\//i.test(n)}function ef(n=be()){return/iemobile/i.test(n)}function tf(n=be()){return/android/i.test(n)}function nf(n=be()){return/blackberry/i.test(n)}function rf(n=be()){return/webos/i.test(n)}function ec(n=be()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function V_(n=be()){var e;return ec(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function $_(){return ih()&&document.documentMode===10}function sf(n=be()){return ec(n)||tf(n)||rf(n)||nf(n)||/windows phone/i.test(n)||ef(n)}function of(n,e=[]){let t;switch(n){case"Browser":t=Ph(be());break;case"Worker":t=`${Ph(be())}-${n}`;break;default:t=n}let r=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Nt}/${r}`}var Va=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let r=i=>new Promise((a,c)=>{try{let u=e(i);a(u)}catch(u){c(u)}});r.onAbort=t,this.queue.push(r);let s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let r of this.queue)await r(e),r.onAbort&&t.push(r.onAbort)}catch(r){t.reverse();for(let s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r?.message})}}};async function M_(n,e={}){return ke(n,"GET","/v2/passwordPolicy",we(n,e))}var F_=6,$a=class{constructor(e){var t,r,s,i;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:F_,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,r,s,i,a,c;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(r=u.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(s=u.containsLowercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(i=u.containsUppercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(a=u.containsNumericCharacter)!==null&&a!==void 0?a:!0),u.isValid&&(u.isValid=(c=u.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),u}validatePasswordLengthOptions(e,t){let r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(t.meetsMinPasswordLength=e.length>=r),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,t,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};var Ma=class{constructor(e,t,r,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new fi(this),this.idTokenSubscription=new fi(this),this.beforeStateQueue=new Va(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=zh,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ht(t)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await hi.create(this,e),(r=this._resolvePersistenceManagerAvailable)===null||r===void 0||r.call(this),!this._deleted)){if(!((s=this._popupRedirectResolver)===null||s===void 0)&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await li(this,{idToken:e}),r=await Ot._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(r)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ve(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}let r=await this.assertedPersistence.getCurrentUser(),s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=s?._redirectEventId,u=await this.tryRedirectSignIn(e);(!a||a===c)&&u?.user&&(s=u.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(a){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return j(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await ui(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=S_()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ve(this.app))return Promise.reject(Xt(this));let t=e?he(e):null;return t&&j(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&j(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ve(this.app)?Promise.reject(Xt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ve(this.app)?Promise.reject(Xt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ht(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await M_(this),t=new $a(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ut("auth","Firebase",e())}onAuthStateChanged(e,t,r){return this.registerStateListener(this.authStateSubscription,e,t,r)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,r){return this.registerStateListener(this.idTokenSubscription,e,t,r)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let r=this.onAuthStateChanged(()=>{r(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(r.tenantId=this.tenantId),await L_(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let r=await this.getOrInitRedirectPersistenceManager(t);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&ht(e)||this._popupRedirectResolver;j(t,this,"argument-error"),this.redirectPersistenceManager=await hi.create(this,[ht(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,r;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let r=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,r,s){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(j(c,this,"internal-error"),c.then(()=>{a||i(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,r,s);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return j(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=of(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(t["X-Firebase-Client"]=r);let s=await this._getAppCheckToken();return s&&(t["X-Firebase-AppCheck"]=s),t}async _getAppCheckToken(){var e;if(Ve(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&I_(`Error while retrieving App Check token: ${t.error}`),t?.token}};function an(n){return he(n)}var fi=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=lh(t=>this.observer=t)}get next(){return j(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var xi={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function U_(n){xi=n}function af(n){return xi.loadJS(n)}function B_(){return xi.recaptchaEnterpriseScript}function j_(){return xi.gapiScript}function cf(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var Fa=class{constructor(){this.enterprise=new Ua}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},Ua=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var q_="recaptcha-enterprise",Fr="NO_RECAPTCHA",pi=class{constructor(e){this.type=q_,this.auth=an(e)}async verify(e="verify",t=!1){async function r(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,c)=>{Hh(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let d=new ci(u);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,a(d.siteKey)}}).catch(u=>{c(u)})})}function s(i,a,c){let u=window.grecaptcha;Ah(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(d=>{a(d)}).catch(()=>{a(Fr)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new Fa().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{r(this.auth).then(c=>{if(!t&&Ah(window.grecaptcha))s(c,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=B_();u.length!==0&&(u+=c),af(u).then(()=>{s(c,i,a)}).catch(d=>{a(d)})}}).catch(c=>{a(c)})})}};async function Lr(n,e,t,r=!1,s=!1){let i=new pi(n),a;if(s)a=Fr;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,d=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:d,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return r?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Ur(n,e,t,r,s){var i,a;if(s==="EMAIL_PASSWORD_PROVIDER")if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await Lr(n,e,t,t==="getOobCode");return r(n,c)}else return r(n,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let u=await Lr(n,e,t,t==="getOobCode");return r(n,u)}else return Promise.reject(c)});else if(s==="PHONE_PROVIDER")if(!((a=n._getRecaptchaConfig())===null||a===void 0)&&a.isProviderEnabled("PHONE_PROVIDER")){let c=await Lr(n,e,t);return r(n,c).catch(async u=>{var d;if(((d=n._getRecaptchaConfig())===null||d===void 0?void 0:d.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(u.code==="auth/missing-recaptcha-token"||u.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let f=await Lr(n,e,t,!1,!0);return r(n,f)}return Promise.reject(u)})}else{let c=await Lr(n,e,t,!1,!0);return r(n,c)}else return Promise.reject(s+" provider is not supported.")}async function z_(n){let e=an(n),t=await Hh(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),r=new ci(t);e.tenantId==null?e._agentRecaptchaConfig=r:e._tenantRecaptchaConfigs[e.tenantId]=r,r.isAnyProviderEnabled()&&new pi(e).verify()}function lf(n,e){let t=Or(n,"auth");if(t.isInitialized()){let s=t.getImmediate(),i=t.getOptions();if(Xe(i,e??{}))return s;je(s,"already-initialized")}return t.initialize({options:e})}function G_(n,e){let t=e?.persistence||[],r=(Array.isArray(t)?t:[t]).map(ht);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(r,e?.popupRedirectResolver)}function uf(n,e,t){let r=an(n);j(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");let s=!!t?.disableWarnings,i=df(e),{host:a,port:c}=K_(e),u=c===null?"":`:${c}`,d={url:`${i}//${a}${u}/`},f=Object.freeze({host:a,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){j(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),j(Xe(d,r.config.emulator)&&Xe(f,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=f,r.settings.appVerificationDisabledForTesting=!0,Pt(a)?(Hs(`${i}//${a}${u}`),Ws("Auth",!0)):s||H_()}function df(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function K_(n){let e=df(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let r=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){let i=s[1];return{host:i,port:kh(r.substr(i.length+1))}}else{let[i,a]=r.split(":");return{host:i,port:kh(a)}}}function kh(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function H_(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var en=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return et("not implemented")}_getIdTokenResponse(e){return et("not implemented")}_linkToIdToken(e,t){return et("not implemented")}_getReauthenticationResolver(e){return et("not implemented")}};async function W_(n,e){return ke(n,"POST","/v1/accounts:signUp",e)}async function Q_(n,e){return on(n,"POST","/v1/accounts:signInWithPassword",we(n,e))}async function J_(n,e){return on(n,"POST","/v1/accounts:signInWithEmailLink",we(n,e))}async function Y_(n,e){return on(n,"POST","/v1/accounts:signInWithEmailLink",we(n,e))}var qr=class n extends en{constructor(e,t,r,s=null){super("password",r),this._email=e,this._password=t,this._tenantId=s}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,r=null){return new n(e,t,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ur(e,t,"signInWithPassword",Q_,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return J_(e,{email:this._email,oobCode:this._password});default:je(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let r={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Ur(e,r,"signUpPassword",W_,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Y_(e,{idToken:t,email:this._email,oobCode:this._password});default:je(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function xn(n,e){return on(n,"POST","/v1/accounts:signInWithIdp",we(n,e))}var X_="http://localhost",tn=class n extends en{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):je("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=t,i=Zs(t,["providerId","signInMethod"]);if(!r||!s)return null;let a=new n(r,s);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return xn(e,t)}_linkToIdToken(e,t){let r=this.buildRequest();return r.idToken=t,xn(e,r)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,xn(e,t)}buildRequest(){let e={requestUri:X_,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Pn(t)}return e}};async function Ch(n,e){return ke(n,"POST","/v1/accounts:sendVerificationCode",we(n,e))}async function Z_(n,e){return on(n,"POST","/v1/accounts:signInWithPhoneNumber",we(n,e))}async function ev(n,e){let t=await on(n,"POST","/v1/accounts:signInWithPhoneNumber",we(n,e));if(t.temporaryProof)throw Vr(n,"account-exists-with-different-credential",t);return t}var tv={USER_NOT_FOUND:"user-not-found"};async function nv(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return on(n,"POST","/v1/accounts:signInWithPhoneNumber",we(n,t),tv)}var zr=class n extends en{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Z_(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return ev(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return nv(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:r,verificationCode:s}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:r,code:s}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:r,phoneNumber:s,temporaryProof:i}=e;return!r&&!t&&!s&&!i?null:new n({verificationId:t,verificationCode:r,phoneNumber:s,temporaryProof:i})}};function rv(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function sv(n){let e=kn(Cn(n)).link,t=e?kn(Cn(e)).deep_link_id:null,r=kn(Cn(n)).deep_link_id;return(r?kn(Cn(r)).link:null)||r||t||e||n}var mi=class n{constructor(e){var t,r,s,i,a,c;let u=kn(Cn(e)),d=(t=u.apiKey)!==null&&t!==void 0?t:null,f=(r=u.oobCode)!==null&&r!==void 0?r:null,g=rv((s=u.mode)!==null&&s!==void 0?s:null);j(d&&f&&g,"argument-error"),this.apiKey=d,this.operation=g,this.code=f,this.continueUrl=(i=u.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(a=u.lang)!==null&&a!==void 0?a:null,this.tenantId=(c=u.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=sv(e);try{return new n(t)}catch{return null}}};var Nn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return qr._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let r=mi.parseLink(t);return j(r,"argument-error"),qr._fromEmailAndCode(e,r.code,r.tenantId)}};Nn.PROVIDER_ID="password";Nn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Nn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var Gr=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var nn=class extends Gr{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var Kr=class n extends nn{constructor(){super("facebook.com")}static credential(e){return tn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Kr.FACEBOOK_SIGN_IN_METHOD="facebook.com";Kr.PROVIDER_ID="facebook.com";var rn=class n extends nn{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return tn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:r}=e;if(!t&&!r)return null;try{return n.credential(t,r)}catch{return null}}};rn.GOOGLE_SIGN_IN_METHOD="google.com";rn.PROVIDER_ID="google.com";var Hr=class n extends nn{constructor(){super("github.com")}static credential(e){return tn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Hr.GITHUB_SIGN_IN_METHOD="github.com";Hr.PROVIDER_ID="github.com";var Wr=class n extends nn{constructor(){super("twitter.com")}static credential(e,t){return tn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:r}=e;if(!t||!r)return null;try{return n.credential(t,r)}catch{return null}}};Wr.TWITTER_SIGN_IN_METHOD="twitter.com";Wr.PROVIDER_ID="twitter.com";var Qr=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,r,s=!1){let i=await Ot._fromIdTokenResponse(e,r,s),a=xh(r);return new n({user:i,providerId:a,_tokenResponse:r,operationType:t})}static async _forOperation(e,t,r){await e._updateTokensIfNecessary(r,!0);let s=xh(r);return new n({user:e,providerId:s,_tokenResponse:r,operationType:t})}};function xh(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var Ba=class n extends Le{constructor(e,t,r,s){var i;super(t.code,t.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,t,r,s){return new n(e,t,r,s)}};function hf(n,e,t,r){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Ba._fromErrorAndOperation(n,i,e,r):i})}async function iv(n,e,t=!1){let r=await Br(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Qr._forOperation(n,"link",r)}async function ov(n,e,t=!1){let{auth:r}=n;if(Ve(r.app))return Promise.reject(Xt(r));let s="reauthenticate";try{let i=await Br(n,hf(r,s,e,n),t);j(i.idToken,r,"internal-error");let a=Za(i.idToken);j(a,r,"internal-error");let{sub:c}=a;return j(n.uid===c,r,"user-mismatch"),Qr._forOperation(n,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&je(r,"user-mismatch"),i}}async function av(n,e,t=!1){if(Ve(n.app))return Promise.reject(Xt(n));let r="signIn",s=await hf(n,r,e),i=await Qr._fromIdTokenResponse(n,r,s);return t||await n._updateCurrentUser(i.user),i}function ff(n,e,t,r){return he(n).onIdTokenChanged(e,t,r)}function pf(n,e,t){return he(n).beforeAuthStateChanged(e,t)}function tc(n,e,t,r){return he(n).onAuthStateChanged(e,t,r)}function nc(n){return he(n).signOut()}function Nh(n,e){return ke(n,"POST","/v2/accounts/mfaEnrollment:start",we(n,e))}function cv(n,e){return ke(n,"POST","/v2/accounts/mfaEnrollment:finalize",we(n,e))}function lv(n,e){return ke(n,"POST","/v2/accounts/mfaEnrollment:start",we(n,e))}function uv(n,e){return ke(n,"POST","/v2/accounts/mfaEnrollment:finalize",we(n,e))}var gi="__sak";var yi=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(gi,"1"),this.storage.removeItem(gi),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var dv=1e3,hv=10,_i=class extends yi{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=sf(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let r=this.storage.getItem(t),s=this.localCache[t];r!==s&&e(t,s,r)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let r=e.key;t?this.detachListener():this.stopPolling();let s=()=>{let a=this.storage.getItem(r);!t&&this.localCache[r]===a||this.notifyListeners(r,a)},i=this.storage.getItem(r);$_()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,hv):s()}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let s of Array.from(r))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:r}),!0)})},dv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};_i.type="LOCAL";var mf=_i;var fv=1e3;function Pa(n){var e,t;let r=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),s=RegExp(`${r}=([^;]+)`);return(t=(e=document.cookie.match(s))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function ka(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var ja=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=ka(e);if(window.cookieStore){let r=await window.cookieStore.get(t);return r?.value}return Pa(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let r=ka(e);document.cookie=`${r}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let r=ka(e);if(window.cookieStore){let c=(d=>{let f=d.changed.find(y=>y.name===r);f&&t(f.value),d.deleted.find(y=>y.name===r)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let s=Pa(r),i=setInterval(()=>{let c=Pa(r);c!==s&&(t(c),s=c)},fv),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let r=this.listenerUnsubscribes.get(t);r&&(r(),this.listenerUnsubscribes.delete(t))}};ja.type="COOKIE";var vi=class extends yi{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};vi.type="SESSION";var rc=vi;function pv(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var bi=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;let r=new n(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:r,eventType:s,data:i}=t.data,a=this.handlersMap[s];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:r,eventType:s});let c=Array.from(a).map(async d=>d(t.origin,i)),u=await pv(c);t.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};bi.receivers=[];function sc(n="",e=10){let t="";for(let r=0;r<e;r++)t+=Math.floor(Math.random()*10);return n+t}var qa=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,r=50){let s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,a;return new Promise((c,u)=>{let d=sc("",20);s.port1.start();let f=setTimeout(()=>{u(new Error("unsupported_event"))},r);a={messageChannel:s,onMessage(g){let y=g;if(y.data.eventId===d)switch(y.data.status){case"ack":clearTimeout(f),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(y.data.response);break;default:clearTimeout(f),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(a),s.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[s.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function tt(){return window}function mv(n){tt().location.href=n}function gf(){return typeof tt().WorkerGlobalScope<"u"&&typeof tt().importScripts=="function"}async function gv(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function yv(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function _v(){return gf()?self:null}var yf="firebaseLocalStorageDb",vv=1,wi="firebaseLocalStorage",_f="fbase_key",sn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Ni(n,e){return n.transaction([wi],e?"readwrite":"readonly").objectStore(wi)}function bv(){let n=indexedDB.deleteDatabase(yf);return new sn(n).toPromise()}function za(){let n=indexedDB.open(yf,vv);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let r=n.result;try{r.createObjectStore(wi,{keyPath:_f})}catch(s){t(s)}}),n.addEventListener("success",async()=>{let r=n.result;r.objectStoreNames.contains(wi)?e(r):(r.close(),await bv(),e(await za()))})})}async function Dh(n,e,t){let r=Ni(n,!0).put({[_f]:e,value:t});return new sn(r).toPromise()}async function wv(n,e){let t=Ni(n,!1).get(e),r=await new sn(t).toPromise();return r===void 0?null:r.value}function Oh(n,e){let t=Ni(n,!0).delete(e);return new sn(t).toPromise()}var Iv=800,Ev=3,Ii=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await za(),this.db)}async _withRetries(e){let t=0;for(;;)try{let r=await this._openDb();return await e(r)}catch(r){if(t++>Ev)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return gf()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=bi._getInstance(_v()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await gv(),!this.activeServiceWorker)return;this.sender=new qa(this.activeServiceWorker);let r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((t=r[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||yv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await za();return await Dh(e,gi,"1"),await Oh(e,gi),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(r=>Dh(r,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(r=>wv(r,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Oh(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(s=>{let i=Ni(s,!1).getAll();return new sn(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],r=new Set;if(e.length!==0)for(let{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),t.push(s));for(let s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),t.push(s));return t}notifyListeners(e,t){this.localCache[e]=t;let r=this.listeners[e];if(r)for(let s of Array.from(r))s(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Iv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Ii.type="LOCAL";var vf=Ii;function Lh(n,e){return ke(n,"POST","/v2/accounts/mfaSignIn:start",we(n,e))}function Tv(n,e){return ke(n,"POST","/v2/accounts/mfaSignIn:finalize",we(n,e))}function Av(n,e){return ke(n,"POST","/v2/accounts/mfaSignIn:finalize",we(n,e))}var vE=cf("rcb"),bE=new Zt(3e4,6e4);var ri="recaptcha";async function Sv(n,e,t){var r;if(!n._getRecaptchaConfig())try{await z_(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let s;if(typeof e=="string"?s={phoneNumber:e}:s=e,"session"in s){let i=s.session;if("phoneNumber"in s){j(i.type==="enroll",n,"internal-error");let a={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:s.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Ur(n,a,"mfaSmsEnrollment",async(f,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===Fr){j(t?.type===ri,f,"argument-error");let y=await Ca(f,g,t);return Nh(f,y)}return Nh(f,g)},"PHONE_PROVIDER").catch(f=>Promise.reject(f))).phoneSessionInfo.sessionInfo}else{j(i.type==="signin",n,"internal-error");let a=((r=s.multiFactorHint)===null||r===void 0?void 0:r.uid)||s.multiFactorUid;j(a,n,"missing-multi-factor-info");let c={mfaPendingCredential:i.credential,mfaEnrollmentId:a,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Ur(n,c,"mfaSmsSignIn",async(g,y)=>{if(y.phoneSignInInfo.captchaResponse===Fr){j(t?.type===ri,g,"argument-error");let S=await Ca(g,y,t);return Lh(g,S)}return Lh(g,y)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:s.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Ur(n,i,"sendVerificationCode",async(d,f)=>{if(f.captchaResponse===Fr){j(t?.type===ri,d,"argument-error");let g=await Ca(d,f,t);return Ch(d,g)}return Ch(d,f)},"PHONE_PROVIDER").catch(d=>Promise.reject(d))).sessionInfo}}finally{t?._reset()}}async function Ca(n,e,t){j(t.type===ri,n,"argument-error");let r=await t.verify();j(typeof r=="string",n,"argument-error");let s=Object.assign({},e);if("phoneEnrollmentInfo"in s){let i=s.phoneEnrollmentInfo.phoneNumber,a=s.phoneEnrollmentInfo.captchaResponse,c=s.phoneEnrollmentInfo.clientType,u=s.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(s,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:r,captchaResponse:a,clientType:c,recaptchaVersion:u}}),s}else if("phoneSignInInfo"in s){let i=s.phoneSignInInfo.captchaResponse,a=s.phoneSignInInfo.clientType,c=s.phoneSignInInfo.recaptchaVersion;return Object.assign(s,{phoneSignInInfo:{recaptchaToken:r,captchaResponse:i,clientType:a,recaptchaVersion:c}}),s}else return Object.assign(s,{recaptchaToken:r}),s}var Jr=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=an(e)}verifyPhoneNumber(e,t){return Sv(this.auth,e,he(t))}static credential(e,t){return zr._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:r}=e;return t&&r?zr._fromTokenResponse(t,r):null}};Jr.PROVIDER_ID="phone";Jr.PHONE_SIGN_IN_METHOD="phone";function bf(n,e){return e?ht(e):(j(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}var Yr=class extends en{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return xn(e,this._buildIdpRequest())}_linkToIdToken(e,t){return xn(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return xn(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Rv(n){return av(n.auth,new Yr(n),n.bypassAuthState)}function Pv(n){let{auth:e,user:t}=n;return j(t,e,"internal-error"),ov(t,new Yr(n),n.bypassAuthState)}async function kv(n){let{auth:e,user:t}=n;return j(t,e,"internal-error"),iv(t,new Yr(n),n.bypassAuthState)}var Ei=class{constructor(e,t,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:r,postBody:s,tenantId:i,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Rv;case"linkViaPopup":case"linkViaRedirect":return kv;case"reauthViaPopup":case"reauthViaRedirect":return Pv;default:je(this.auth,"internal-error")}}resolve(e){ft(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){ft(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var Cv=new Zt(2e3,1e4);async function ic(n,e,t){if(Ve(n.app))return Promise.reject(He(n,"operation-not-supported-in-this-environment"));let r=an(n);E_(n,e,Gr);let s=bf(r,t);return new Ti(r,"signInViaPopup",e,s).executeNotNull()}var Ti=class n extends Ei{constructor(e,t,r,s,i){super(e,t,s,i),this.provider=r,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return j(e,this.auth,"internal-error"),e}async onExecution(){ft(this.filter.length===1,"Popup operations only handle one event");let e=sc();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(He(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(He(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,r;if(!((r=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(He(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Cv.get())};e()}};Ti.currentPopupAction=null;var xv="pendingRedirect",si=new Map,Ga=class extends Ei{constructor(e,t,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,r),this.eventId=null}async execute(){let e=si.get(this.auth._key());if(!e){try{let r=await Nv(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(t){e=()=>Promise.reject(t)}si.set(this.auth._key(),e)}return this.bypassAuthState||si.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function Nv(n,e){let t=Lv(e),r=Ov(n);if(!await r._isAvailable())return!1;let s=await r._get(t)==="true";return await r._remove(t),s}function Dv(n,e){si.set(n._key(),e)}function Ov(n){return ht(n._redirectPersistence)}function Lv(n){return ni(xv,n.config.apiKey,n.name)}async function Vv(n,e,t=!1){if(Ve(n.app))return Promise.reject(Xt(n));let r=an(n),s=bf(r,e),a=await new Ga(r,s,t).execute();return a&&!t&&(delete a.user._redirectEventId,await r._persistUserIfCurrent(a.user),await r._setRedirectUser(null,e)),a}var $v=600*1e3,Ka=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(t=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Mv(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var r;if(e.error&&!wf(e)){let s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";t.onError(He(this.auth,s))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let r=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=$v&&this.cachedEventUids.clear(),this.cachedEventUids.has(Vh(e))}saveEventToCache(e){this.cachedEventUids.add(Vh(e)),this.lastProcessedEventTime=Date.now()}};function Vh(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function wf({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function Mv(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return wf(n);default:return!1}}async function Fv(n,e={}){return ke(n,"GET","/v1/projects",e)}var Uv=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Bv=/^https?/;async function jv(n){if(n.config.emulator)return;let{authorizedDomains:e}=await Fv(n);for(let t of e)try{if(qv(t))return}catch{}je(n,"unauthorized-domain")}function qv(n){let e=Na(),{protocol:t,hostname:r}=new URL(e);if(n.startsWith("chrome-extension://")){let a=new URL(n);return a.hostname===""&&r===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===r}if(!Bv.test(t))return!1;if(Uv.test(n))return r===n;let s=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}var zv=new Zt(3e4,6e4);function $h(){let n=tt().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Gv(n){return new Promise((e,t)=>{var r,s,i;function a(){$h(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{$h(),t(He(n,"network-request-failed"))},timeout:zv.get()})}if(!((s=(r=tt().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=tt().gapi)===null||i===void 0)&&i.load)a();else{let c=cf("iframefcb");return tt()[c]=()=>{gapi.load?a():t(He(n,"network-request-failed"))},af(`${j_()}?onload=${c}`).catch(u=>t(u))}}).catch(e=>{throw ii=null,e})}var ii=null;function Kv(n){return ii=ii||Gv(n),ii}var Hv=new Zt(5e3,15e3),Wv="__/auth/iframe",Qv="emulator/auth/iframe",Jv={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Yv=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Xv(n){let e=n.config;j(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?Xa(e,Qv):`https://${n.config.authDomain}/${Wv}`,r={apiKey:e.apiKey,appName:n.name,v:Nt},s=Yv.get(n.config.apiHost);s&&(r.eid=s);let i=n._getFrameworks();return i.length&&(r.fw=i.join(",")),`${t}?${Pn(r).slice(1)}`}async function Zv(n){let e=await Kv(n),t=tt().gapi;return j(t,n,"internal-error"),e.open({where:document.body,url:Xv(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Jv,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});let a=He(n,"network-request-failed"),c=tt().setTimeout(()=>{i(a)},Hv.get());function u(){tt().clearTimeout(c),s(r)}r.ping(u).then(u,()=>{i(a)})}))}var eb={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},tb=500,nb=600,rb="_blank",sb="http://localhost",Ai=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function ib(n,e,t,r=tb,s=nb){let i=Math.max((window.screen.availHeight-s)/2,0).toString(),a=Math.max((window.screen.availWidth-r)/2,0).toString(),c="",u=Object.assign(Object.assign({},eb),{width:r.toString(),height:s.toString(),top:i,left:a}),d=be().toLowerCase();t&&(c=Zh(d)?rb:t),Yh(d)&&(e=e||sb,u.scrollbars="yes");let f=Object.entries(u).reduce((y,[S,T])=>`${y}${S}=${T},`,"");if(V_(d)&&c!=="_self")return ob(e||"",c),new Ai(null);let g=window.open(e||"",c,f);j(g,n,"popup-blocked");try{g.focus()}catch{}return new Ai(g)}function ob(n,e){let t=document.createElement("a");t.href=n,t.target=e;let r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(r)}var ab="__/auth/handler",cb="emulator/auth/handler",lb=encodeURIComponent("fac");async function Mh(n,e,t,r,s,i){j(n.config.authDomain,n,"auth-domain-config-required"),j(n.config.apiKey,n,"invalid-api-key");let a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:r,v:Nt,eventId:s};if(e instanceof Gr){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",ch(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[f,g]of Object.entries(i||{}))a[f]=g}if(e instanceof nn){let f=e.getScopes().filter(g=>g!=="");f.length>0&&(a.scopes=f.join(","))}n.tenantId&&(a.tid=n.tenantId);let c=a;for(let f of Object.keys(c))c[f]===void 0&&delete c[f];let u=await n._getAppCheckToken(),d=u?`#${lb}=${encodeURIComponent(u)}`:"";return`${ub(n)}?${Pn(c).slice(1)}${d}`}function ub({config:n}){return n.emulator?Xa(n,cb):`https://${n.authDomain}/${ab}`}var xa="webStorageSupport",Ha=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=rc,this._completeRedirectFn=Vv,this._overrideRedirectResult=Dv}async _openPopup(e,t,r,s){var i;ft((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");let a=await Mh(e,t,r,Na(),s);return ib(e,a,sc())}async _openRedirect(e,t,r,s){await this._originValidation(e);let i=await Mh(e,t,r,Na(),s);return mv(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(ft(i,"If manager is not set, promise should be"),i)}let r=this.initAndGetManager(e);return this.eventManagers[t]={promise:r},r.catch(()=>{delete this.eventManagers[t]}),r}async initAndGetManager(e){let t=await Zv(e),r=new Ka(e);return t.register("authEvent",s=>(j(s?.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=t,r}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(xa,{type:xa},s=>{var i;let a=(i=s?.[0])===null||i===void 0?void 0:i[xa];a!==void 0&&t(!!a),je(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=jv(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return sf()||Xh()||ec()}},If=Ha,Si=class{constructor(e){this.factorId=e}_process(e,t,r){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,r);case"signin":return this._finalizeSignIn(e,t.credential);default:return et("unexpected MultiFactorSessionType")}}},Wa=class n extends Si{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,r){return cv(e,{idToken:t,displayName:r,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Tv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Ri=class{constructor(){}static assertion(e){return Wa._fromCredential(e)}};Ri.FACTOR_ID="phone";var Pi=class{static assertionForEnrollment(e,t){return ki._fromSecret(e,t)}static assertionForSignIn(e,t){return ki._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let r=e;j(typeof((t=r.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let s=await lv(r.user.auth,{idToken:r.credential,totpEnrollmentInfo:{}});return Ci._fromStartTotpMfaEnrollmentResponse(s,r.user.auth)}};Pi.FACTOR_ID="totp";var ki=class n extends Si{constructor(e,t,r){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=r}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,r){return j(typeof this.secret<"u",e,"argument-error"),uv(e,{idToken:t,displayName:r,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){j(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let r={verificationCode:this.otp};return Av(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:r})}},Ci=class n{constructor(e,t,r,s,i,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=r,this.codeIntervalSeconds=s,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var r;let s=!1;return(ei(e)||ei(t))&&(s=!0),s&&(ei(e)&&(e=((r=this.auth.currentUser)===null||r===void 0?void 0:r.email)||"unknownuser"),ei(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function ei(n){return typeof n>"u"||n?.length===0}var Fh="@firebase/auth",Uh="1.10.8";var Qa=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(r=>{e(r?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){j(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function db(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function hb(n){xt(new Be("auth",(e,{options:t})=>{let r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=r.options;j(a&&!a.includes(":"),"invalid-api-key",{appName:r.name});let u={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:of(n)},d=new Ma(r,s,i,u);return G_(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,r)=>{e.getProvider("auth-internal").initialize()})),xt(new Be("auth-internal",e=>{let t=an(e.getProvider("auth").getImmediate());return(r=>new Qa(r))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ke(Fh,Uh,db(n)),Ke(Fh,Uh,"esm2017")}var fb=300,pb=ua("authIdTokenMaxAge")||fb,Bh=null,mb=n=>async e=>{let t=e&&await e.getIdTokenResult(),r=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(r&&r>pb)return;let s=t?.token;Bh!==s&&(Bh=s,await fetch(n,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function oc(n=Xs()){let e=Or(n,"auth");if(e.isInitialized())return e.getImmediate();let t=lf(n,{popupRedirectResolver:If,persistence:[vf,mf,rc]}),r=ua("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(r,location.origin);if(location.origin===i.origin){let a=mb(i.toString());pf(t,a,()=>a(t.currentUser)),ff(t,c=>a(c))}}let s=ca("auth");return s&&uf(t,`http://${s}`),t}function gb(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}U_({loadJS(n){return new Promise((e,t)=>{let r=document.createElement("script");r.setAttribute("src",n),r.onload=e,r.onerror=s=>{let i=He("internal-error");i.customData=s,t(i)},r.type="text/javascript",r.charset="UTF-8",gb().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});hb("Browser");var Ef=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Tf={};var pt,ac;(function(){var n;function e(E,v){function b(){}b.prototype=v.prototype,E.D=v.prototype,E.prototype=new b,E.prototype.constructor=E,E.C=function(I,A,k){for(var w=Array(arguments.length-2),ve=2;ve<arguments.length;ve++)w[ve-2]=arguments[ve];return v.prototype[A].apply(I,w)}}function t(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,t),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(E,v,b){b||(b=0);var I=Array(16);if(typeof v=="string")for(var A=0;16>A;++A)I[A]=v.charCodeAt(b++)|v.charCodeAt(b++)<<8|v.charCodeAt(b++)<<16|v.charCodeAt(b++)<<24;else for(A=0;16>A;++A)I[A]=v[b++]|v[b++]<<8|v[b++]<<16|v[b++]<<24;v=E.g[0],b=E.g[1],A=E.g[2];var k=E.g[3],w=v+(k^b&(A^k))+I[0]+3614090360&4294967295;v=b+(w<<7&4294967295|w>>>25),w=k+(A^v&(b^A))+I[1]+3905402710&4294967295,k=v+(w<<12&4294967295|w>>>20),w=A+(b^k&(v^b))+I[2]+606105819&4294967295,A=k+(w<<17&4294967295|w>>>15),w=b+(v^A&(k^v))+I[3]+3250441966&4294967295,b=A+(w<<22&4294967295|w>>>10),w=v+(k^b&(A^k))+I[4]+4118548399&4294967295,v=b+(w<<7&4294967295|w>>>25),w=k+(A^v&(b^A))+I[5]+1200080426&4294967295,k=v+(w<<12&4294967295|w>>>20),w=A+(b^k&(v^b))+I[6]+2821735955&4294967295,A=k+(w<<17&4294967295|w>>>15),w=b+(v^A&(k^v))+I[7]+4249261313&4294967295,b=A+(w<<22&4294967295|w>>>10),w=v+(k^b&(A^k))+I[8]+1770035416&4294967295,v=b+(w<<7&4294967295|w>>>25),w=k+(A^v&(b^A))+I[9]+2336552879&4294967295,k=v+(w<<12&4294967295|w>>>20),w=A+(b^k&(v^b))+I[10]+4294925233&4294967295,A=k+(w<<17&4294967295|w>>>15),w=b+(v^A&(k^v))+I[11]+2304563134&4294967295,b=A+(w<<22&4294967295|w>>>10),w=v+(k^b&(A^k))+I[12]+1804603682&4294967295,v=b+(w<<7&4294967295|w>>>25),w=k+(A^v&(b^A))+I[13]+4254626195&4294967295,k=v+(w<<12&4294967295|w>>>20),w=A+(b^k&(v^b))+I[14]+2792965006&4294967295,A=k+(w<<17&4294967295|w>>>15),w=b+(v^A&(k^v))+I[15]+1236535329&4294967295,b=A+(w<<22&4294967295|w>>>10),w=v+(A^k&(b^A))+I[1]+4129170786&4294967295,v=b+(w<<5&4294967295|w>>>27),w=k+(b^A&(v^b))+I[6]+3225465664&4294967295,k=v+(w<<9&4294967295|w>>>23),w=A+(v^b&(k^v))+I[11]+643717713&4294967295,A=k+(w<<14&4294967295|w>>>18),w=b+(k^v&(A^k))+I[0]+3921069994&4294967295,b=A+(w<<20&4294967295|w>>>12),w=v+(A^k&(b^A))+I[5]+3593408605&4294967295,v=b+(w<<5&4294967295|w>>>27),w=k+(b^A&(v^b))+I[10]+38016083&4294967295,k=v+(w<<9&4294967295|w>>>23),w=A+(v^b&(k^v))+I[15]+3634488961&4294967295,A=k+(w<<14&4294967295|w>>>18),w=b+(k^v&(A^k))+I[4]+3889429448&4294967295,b=A+(w<<20&4294967295|w>>>12),w=v+(A^k&(b^A))+I[9]+568446438&4294967295,v=b+(w<<5&4294967295|w>>>27),w=k+(b^A&(v^b))+I[14]+3275163606&4294967295,k=v+(w<<9&4294967295|w>>>23),w=A+(v^b&(k^v))+I[3]+4107603335&4294967295,A=k+(w<<14&4294967295|w>>>18),w=b+(k^v&(A^k))+I[8]+1163531501&4294967295,b=A+(w<<20&4294967295|w>>>12),w=v+(A^k&(b^A))+I[13]+2850285829&4294967295,v=b+(w<<5&4294967295|w>>>27),w=k+(b^A&(v^b))+I[2]+4243563512&4294967295,k=v+(w<<9&4294967295|w>>>23),w=A+(v^b&(k^v))+I[7]+1735328473&4294967295,A=k+(w<<14&4294967295|w>>>18),w=b+(k^v&(A^k))+I[12]+2368359562&4294967295,b=A+(w<<20&4294967295|w>>>12),w=v+(b^A^k)+I[5]+4294588738&4294967295,v=b+(w<<4&4294967295|w>>>28),w=k+(v^b^A)+I[8]+2272392833&4294967295,k=v+(w<<11&4294967295|w>>>21),w=A+(k^v^b)+I[11]+1839030562&4294967295,A=k+(w<<16&4294967295|w>>>16),w=b+(A^k^v)+I[14]+4259657740&4294967295,b=A+(w<<23&4294967295|w>>>9),w=v+(b^A^k)+I[1]+2763975236&4294967295,v=b+(w<<4&4294967295|w>>>28),w=k+(v^b^A)+I[4]+1272893353&4294967295,k=v+(w<<11&4294967295|w>>>21),w=A+(k^v^b)+I[7]+4139469664&4294967295,A=k+(w<<16&4294967295|w>>>16),w=b+(A^k^v)+I[10]+3200236656&4294967295,b=A+(w<<23&4294967295|w>>>9),w=v+(b^A^k)+I[13]+681279174&4294967295,v=b+(w<<4&4294967295|w>>>28),w=k+(v^b^A)+I[0]+3936430074&4294967295,k=v+(w<<11&4294967295|w>>>21),w=A+(k^v^b)+I[3]+3572445317&4294967295,A=k+(w<<16&4294967295|w>>>16),w=b+(A^k^v)+I[6]+76029189&4294967295,b=A+(w<<23&4294967295|w>>>9),w=v+(b^A^k)+I[9]+3654602809&4294967295,v=b+(w<<4&4294967295|w>>>28),w=k+(v^b^A)+I[12]+3873151461&4294967295,k=v+(w<<11&4294967295|w>>>21),w=A+(k^v^b)+I[15]+530742520&4294967295,A=k+(w<<16&4294967295|w>>>16),w=b+(A^k^v)+I[2]+3299628645&4294967295,b=A+(w<<23&4294967295|w>>>9),w=v+(A^(b|~k))+I[0]+4096336452&4294967295,v=b+(w<<6&4294967295|w>>>26),w=k+(b^(v|~A))+I[7]+1126891415&4294967295,k=v+(w<<10&4294967295|w>>>22),w=A+(v^(k|~b))+I[14]+2878612391&4294967295,A=k+(w<<15&4294967295|w>>>17),w=b+(k^(A|~v))+I[5]+4237533241&4294967295,b=A+(w<<21&4294967295|w>>>11),w=v+(A^(b|~k))+I[12]+1700485571&4294967295,v=b+(w<<6&4294967295|w>>>26),w=k+(b^(v|~A))+I[3]+2399980690&4294967295,k=v+(w<<10&4294967295|w>>>22),w=A+(v^(k|~b))+I[10]+4293915773&4294967295,A=k+(w<<15&4294967295|w>>>17),w=b+(k^(A|~v))+I[1]+2240044497&4294967295,b=A+(w<<21&4294967295|w>>>11),w=v+(A^(b|~k))+I[8]+1873313359&4294967295,v=b+(w<<6&4294967295|w>>>26),w=k+(b^(v|~A))+I[15]+4264355552&4294967295,k=v+(w<<10&4294967295|w>>>22),w=A+(v^(k|~b))+I[6]+2734768916&4294967295,A=k+(w<<15&4294967295|w>>>17),w=b+(k^(A|~v))+I[13]+1309151649&4294967295,b=A+(w<<21&4294967295|w>>>11),w=v+(A^(b|~k))+I[4]+4149444226&4294967295,v=b+(w<<6&4294967295|w>>>26),w=k+(b^(v|~A))+I[11]+3174756917&4294967295,k=v+(w<<10&4294967295|w>>>22),w=A+(v^(k|~b))+I[2]+718787259&4294967295,A=k+(w<<15&4294967295|w>>>17),w=b+(k^(A|~v))+I[9]+3951481745&4294967295,E.g[0]=E.g[0]+v&4294967295,E.g[1]=E.g[1]+(A+(w<<21&4294967295|w>>>11))&4294967295,E.g[2]=E.g[2]+A&4294967295,E.g[3]=E.g[3]+k&4294967295}r.prototype.u=function(E,v){v===void 0&&(v=E.length);for(var b=v-this.blockSize,I=this.B,A=this.h,k=0;k<v;){if(A==0)for(;k<=b;)s(this,E,k),k+=this.blockSize;if(typeof E=="string"){for(;k<v;)if(I[A++]=E.charCodeAt(k++),A==this.blockSize){s(this,I),A=0;break}}else for(;k<v;)if(I[A++]=E[k++],A==this.blockSize){s(this,I),A=0;break}}this.h=A,this.o+=v},r.prototype.v=function(){var E=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);E[0]=128;for(var v=1;v<E.length-8;++v)E[v]=0;var b=8*this.o;for(v=E.length-8;v<E.length;++v)E[v]=b&255,b/=256;for(this.u(E),E=Array(16),v=b=0;4>v;++v)for(var I=0;32>I;I+=8)E[b++]=this.g[v]>>>I&255;return E};function i(E,v){var b=c;return Object.prototype.hasOwnProperty.call(b,E)?b[E]:b[E]=v(E)}function a(E,v){this.h=v;for(var b=[],I=!0,A=E.length-1;0<=A;A--){var k=E[A]|0;I&&k==v||(b[A]=k,I=!1)}this.g=b}var c={};function u(E){return-128<=E&&128>E?i(E,function(v){return new a([v|0],0>v?-1:0)}):new a([E|0],0>E?-1:0)}function d(E){if(isNaN(E)||!isFinite(E))return g;if(0>E)return C(d(-E));for(var v=[],b=1,I=0;E>=b;I++)v[I]=E/b|0,b*=4294967296;return new a(v,0)}function f(E,v){if(E.length==0)throw Error("number format error: empty string");if(v=v||10,2>v||36<v)throw Error("radix out of range: "+v);if(E.charAt(0)=="-")return C(f(E.substring(1),v));if(0<=E.indexOf("-"))throw Error('number format error: interior "-" character');for(var b=d(Math.pow(v,8)),I=g,A=0;A<E.length;A+=8){var k=Math.min(8,E.length-A),w=parseInt(E.substring(A,A+k),v);8>k?(k=d(Math.pow(v,k)),I=I.j(k).add(d(w))):(I=I.j(b),I=I.add(d(w)))}return I}var g=u(0),y=u(1),S=u(16777216);n=a.prototype,n.m=function(){if(P(this))return-C(this).m();for(var E=0,v=1,b=0;b<this.g.length;b++){var I=this.i(b);E+=(0<=I?I:4294967296+I)*v,v*=4294967296}return E},n.toString=function(E){if(E=E||10,2>E||36<E)throw Error("radix out of range: "+E);if(T(this))return"0";if(P(this))return"-"+C(this).toString(E);for(var v=d(Math.pow(E,6)),b=this,I="";;){var A=$(b,v).g;b=O(b,A.j(v));var k=((0<b.g.length?b.g[0]:b.h)>>>0).toString(E);if(b=A,T(b))return k+I;for(;6>k.length;)k="0"+k;I=k+I}},n.i=function(E){return 0>E?0:E<this.g.length?this.g[E]:this.h};function T(E){if(E.h!=0)return!1;for(var v=0;v<E.g.length;v++)if(E.g[v]!=0)return!1;return!0}function P(E){return E.h==-1}n.l=function(E){return E=O(this,E),P(E)?-1:T(E)?0:1};function C(E){for(var v=E.g.length,b=[],I=0;I<v;I++)b[I]=~E.g[I];return new a(b,~E.h).add(y)}n.abs=function(){return P(this)?C(this):this},n.add=function(E){for(var v=Math.max(this.g.length,E.g.length),b=[],I=0,A=0;A<=v;A++){var k=I+(this.i(A)&65535)+(E.i(A)&65535),w=(k>>>16)+(this.i(A)>>>16)+(E.i(A)>>>16);I=w>>>16,k&=65535,w&=65535,b[A]=w<<16|k}return new a(b,b[b.length-1]&-2147483648?-1:0)};function O(E,v){return E.add(C(v))}n.j=function(E){if(T(this)||T(E))return g;if(P(this))return P(E)?C(this).j(C(E)):C(C(this).j(E));if(P(E))return C(this.j(C(E)));if(0>this.l(S)&&0>E.l(S))return d(this.m()*E.m());for(var v=this.g.length+E.g.length,b=[],I=0;I<2*v;I++)b[I]=0;for(I=0;I<this.g.length;I++)for(var A=0;A<E.g.length;A++){var k=this.i(I)>>>16,w=this.i(I)&65535,ve=E.i(A)>>>16,Je=E.i(A)&65535;b[2*I+2*A]+=w*Je,B(b,2*I+2*A),b[2*I+2*A+1]+=k*Je,B(b,2*I+2*A+1),b[2*I+2*A+1]+=w*ve,B(b,2*I+2*A+1),b[2*I+2*A+2]+=k*ve,B(b,2*I+2*A+2)}for(I=0;I<v;I++)b[I]=b[2*I+1]<<16|b[2*I];for(I=v;I<2*v;I++)b[I]=0;return new a(b,0)};function B(E,v){for(;(E[v]&65535)!=E[v];)E[v+1]+=E[v]>>>16,E[v]&=65535,v++}function M(E,v){this.g=E,this.h=v}function $(E,v){if(T(v))throw Error("division by zero");if(T(E))return new M(g,g);if(P(E))return v=$(C(E),v),new M(C(v.g),C(v.h));if(P(v))return v=$(E,C(v)),new M(C(v.g),v.h);if(30<E.g.length){if(P(E)||P(v))throw Error("slowDivide_ only works with positive integers.");for(var b=y,I=v;0>=I.l(E);)b=X(b),I=X(I);var A=q(b,1),k=q(I,1);for(I=q(I,2),b=q(b,2);!T(I);){var w=k.add(I);0>=w.l(E)&&(A=A.add(b),k=w),I=q(I,1),b=q(b,1)}return v=O(E,A.j(v)),new M(A,v)}for(A=g;0<=E.l(v);){for(b=Math.max(1,Math.floor(E.m()/v.m())),I=Math.ceil(Math.log(b)/Math.LN2),I=48>=I?1:Math.pow(2,I-48),k=d(b),w=k.j(v);P(w)||0<w.l(E);)b-=I,k=d(b),w=k.j(v);T(k)&&(k=y),A=A.add(k),E=O(E,w)}return new M(A,E)}n.A=function(E){return $(this,E).h},n.and=function(E){for(var v=Math.max(this.g.length,E.g.length),b=[],I=0;I<v;I++)b[I]=this.i(I)&E.i(I);return new a(b,this.h&E.h)},n.or=function(E){for(var v=Math.max(this.g.length,E.g.length),b=[],I=0;I<v;I++)b[I]=this.i(I)|E.i(I);return new a(b,this.h|E.h)},n.xor=function(E){for(var v=Math.max(this.g.length,E.g.length),b=[],I=0;I<v;I++)b[I]=this.i(I)^E.i(I);return new a(b,this.h^E.h)};function X(E){for(var v=E.g.length+1,b=[],I=0;I<v;I++)b[I]=E.i(I)<<1|E.i(I-1)>>>31;return new a(b,E.h)}function q(E,v){var b=v>>5;v%=32;for(var I=E.g.length-b,A=[],k=0;k<I;k++)A[k]=0<v?E.i(k+b)>>>v|E.i(k+b+1)<<32-v:E.i(k+b);return new a(A,E.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,ac=Tf.Md5=r,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=d,a.fromString=f,pt=Tf.Integer=a}).apply(typeof Ef<"u"?Ef:typeof self<"u"?self:typeof window<"u"?window:{});var Di=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},mt={};var cc,yb,Dn,lc,Xr,Oi,uc,dc,hc;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,l,h){return o==Array.prototype||o==Object.prototype||(o[l]=h.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Di=="object"&&Di];for(var l=0;l<o.length;++l){var h=o[l];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var r=t(this);function s(o,l){if(l)e:{var h=r;o=o.split(".");for(var p=0;p<o.length-1;p++){var R=o[p];if(!(R in h))break e;h=h[R]}o=o[o.length-1],p=h[o],l=l(p),l!=p&&l!=null&&e(h,o,{configurable:!0,writable:!0,value:l})}}function i(o,l){o instanceof String&&(o+="");var h=0,p=!1,R={next:function(){if(!p&&h<o.length){var x=h++;return{value:l(x,o[x]),done:!1}}return p=!0,{done:!0,value:void 0}}};return R[Symbol.iterator]=function(){return R},R}s("Array.prototype.values",function(o){return o||function(){return i(this,function(l,h){return h})}});var a=a||{},c=this||self;function u(o){var l=typeof o;return l=l!="object"?l:o?Array.isArray(o)?"array":l:"null",l=="array"||l=="object"&&typeof o.length=="number"}function d(o){var l=typeof o;return l=="object"&&o!=null||l=="function"}function f(o,l,h){return o.call.apply(o.bind,arguments)}function g(o,l,h){if(!o)throw Error();if(2<arguments.length){var p=Array.prototype.slice.call(arguments,2);return function(){var R=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(R,p),o.apply(l,R)}}return function(){return o.apply(l,arguments)}}function y(o,l,h){return y=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?f:g,y.apply(null,arguments)}function S(o,l){var h=Array.prototype.slice.call(arguments,1);return function(){var p=h.slice();return p.push.apply(p,arguments),o.apply(this,p)}}function T(o,l){function h(){}h.prototype=l.prototype,o.aa=l.prototype,o.prototype=new h,o.prototype.constructor=o,o.Qb=function(p,R,x){for(var V=Array(arguments.length-2),ie=2;ie<arguments.length;ie++)V[ie-2]=arguments[ie];return l.prototype[R].apply(p,V)}}function P(o){let l=o.length;if(0<l){let h=Array(l);for(let p=0;p<l;p++)h[p]=o[p];return h}return[]}function C(o,l){for(let h=1;h<arguments.length;h++){let p=arguments[h];if(u(p)){let R=o.length||0,x=p.length||0;o.length=R+x;for(let V=0;V<x;V++)o[R+V]=p[V]}else o.push(p)}}class O{constructor(l,h){this.i=l,this.j=h,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function B(o){return/^[\s\xa0]*$/.test(o)}function M(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function $(o){return $[" "](o),o}$[" "]=function(){};var X=M().indexOf("Gecko")!=-1&&!(M().toLowerCase().indexOf("webkit")!=-1&&M().indexOf("Edge")==-1)&&!(M().indexOf("Trident")!=-1||M().indexOf("MSIE")!=-1)&&M().indexOf("Edge")==-1;function q(o,l,h){for(let p in o)l.call(h,o[p],p,o)}function E(o,l){for(let h in o)l.call(void 0,o[h],h,o)}function v(o){let l={};for(let h in o)l[h]=o[h];return l}let b="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function I(o,l){let h,p;for(let R=1;R<arguments.length;R++){p=arguments[R];for(h in p)o[h]=p[h];for(let x=0;x<b.length;x++)h=b[x],Object.prototype.hasOwnProperty.call(p,h)&&(o[h]=p[h])}}function A(o){var l=1;o=o.split(":");let h=[];for(;0<l&&o.length;)h.push(o.shift()),l--;return o.length&&h.push(o.join(":")),h}function k(o){c.setTimeout(()=>{throw o},0)}function w(){var o=Ye;let l=null;return o.g&&(l=o.g,o.g=o.g.next,o.g||(o.h=null),l.next=null),l}class ve{constructor(){this.h=this.g=null}add(l,h){let p=Je.get();p.set(l,h),this.h?this.h.next=p:this.g=p,this.h=p}}var Je=new O(()=>new Oo,o=>o.reset());class Oo{constructor(){this.next=this.g=this.h=null}set(l,h){this.h=l,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let Fe,Ue=!1,Ye=new ve,L=()=>{let o=c.Promise.resolve(void 0);Fe=()=>{o.then(ne)}};var ne=()=>{for(var o;o=w();){try{o.h.call(o.g)}catch(h){k(h)}var l=Je;l.j(o),100>l.h&&(l.h++,o.next=l.g,l.g=o)}Ue=!1};function K(){this.s=this.s,this.C=this.C}K.prototype.s=!1,K.prototype.ma=function(){this.s||(this.s=!0,this.N())},K.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function oe(o,l){this.type=o,this.g=this.target=l,this.defaultPrevented=!1}oe.prototype.h=function(){this.defaultPrevented=!0};var Kt=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,l=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let h=()=>{};c.addEventListener("test",h,l),c.removeEventListener("test",h,l)}catch{}return o})();function Tt(o,l){if(oe.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var h=this.type=o.type,p=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=l,l=o.relatedTarget){if(X){e:{try{$(l.nodeName);var R=!0;break e}catch{}R=!1}R||(l=null)}}else h=="mouseover"?l=o.fromElement:h=="mouseout"&&(l=o.toElement);this.relatedTarget=l,p?(this.clientX=p.clientX!==void 0?p.clientX:p.pageX,this.clientY=p.clientY!==void 0?p.clientY:p.pageY,this.screenX=p.screenX||0,this.screenY=p.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:Cg[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&Tt.aa.h.call(this)}}T(Tt,oe);var Cg={2:"touch",3:"pen",4:"mouse"};Tt.prototype.h=function(){Tt.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var gr="closure_listenable_"+(1e6*Math.random()|0),xg=0;function Ng(o,l,h,p,R){this.listener=o,this.proxy=null,this.src=l,this.type=h,this.capture=!!p,this.ha=R,this.key=++xg,this.da=this.fa=!1}function Rs(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function Ps(o){this.src=o,this.g={},this.h=0}Ps.prototype.add=function(o,l,h,p,R){var x=o.toString();o=this.g[x],o||(o=this.g[x]=[],this.h++);var V=Vo(o,l,p,R);return-1<V?(l=o[V],h||(l.fa=!1)):(l=new Ng(l,this.src,x,!!p,R),l.fa=h,o.push(l)),l};function Lo(o,l){var h=l.type;if(h in o.g){var p=o.g[h],R=Array.prototype.indexOf.call(p,l,void 0),x;(x=0<=R)&&Array.prototype.splice.call(p,R,1),x&&(Rs(l),o.g[h].length==0&&(delete o.g[h],o.h--))}}function Vo(o,l,h,p){for(var R=0;R<o.length;++R){var x=o[R];if(!x.da&&x.listener==l&&x.capture==!!h&&x.ha==p)return R}return-1}var $o="closure_lm_"+(1e6*Math.random()|0),Mo={};function Hu(o,l,h,p,R){if(p&&p.once)return Qu(o,l,h,p,R);if(Array.isArray(l)){for(var x=0;x<l.length;x++)Hu(o,l[x],h,p,R);return null}return h=jo(h),o&&o[gr]?o.K(l,h,d(p)?!!p.capture:!!p,R):Wu(o,l,h,!1,p,R)}function Wu(o,l,h,p,R,x){if(!l)throw Error("Invalid event type");var V=d(R)?!!R.capture:!!R,ie=Uo(o);if(ie||(o[$o]=ie=new Ps(o)),h=ie.add(l,h,p,V,x),h.proxy)return h;if(p=Dg(),h.proxy=p,p.src=o,p.listener=h,o.addEventListener)Kt||(R=V),R===void 0&&(R=!1),o.addEventListener(l.toString(),p,R);else if(o.attachEvent)o.attachEvent(Yu(l.toString()),p);else if(o.addListener&&o.removeListener)o.addListener(p);else throw Error("addEventListener and attachEvent are unavailable.");return h}function Dg(){function o(h){return l.call(o.src,o.listener,h)}let l=Og;return o}function Qu(o,l,h,p,R){if(Array.isArray(l)){for(var x=0;x<l.length;x++)Qu(o,l[x],h,p,R);return null}return h=jo(h),o&&o[gr]?o.L(l,h,d(p)?!!p.capture:!!p,R):Wu(o,l,h,!0,p,R)}function Ju(o,l,h,p,R){if(Array.isArray(l))for(var x=0;x<l.length;x++)Ju(o,l[x],h,p,R);else p=d(p)?!!p.capture:!!p,h=jo(h),o&&o[gr]?(o=o.i,l=String(l).toString(),l in o.g&&(x=o.g[l],h=Vo(x,h,p,R),-1<h&&(Rs(x[h]),Array.prototype.splice.call(x,h,1),x.length==0&&(delete o.g[l],o.h--)))):o&&(o=Uo(o))&&(l=o.g[l.toString()],o=-1,l&&(o=Vo(l,h,p,R)),(h=-1<o?l[o]:null)&&Fo(h))}function Fo(o){if(typeof o!="number"&&o&&!o.da){var l=o.src;if(l&&l[gr])Lo(l.i,o);else{var h=o.type,p=o.proxy;l.removeEventListener?l.removeEventListener(h,p,o.capture):l.detachEvent?l.detachEvent(Yu(h),p):l.addListener&&l.removeListener&&l.removeListener(p),(h=Uo(l))?(Lo(h,o),h.h==0&&(h.src=null,l[$o]=null)):Rs(o)}}}function Yu(o){return o in Mo?Mo[o]:Mo[o]="on"+o}function Og(o,l){if(o.da)o=!0;else{l=new Tt(l,this);var h=o.listener,p=o.ha||o.src;o.fa&&Fo(o),o=h.call(p,l)}return o}function Uo(o){return o=o[$o],o instanceof Ps?o:null}var Bo="__closure_events_fn_"+(1e9*Math.random()>>>0);function jo(o){return typeof o=="function"?o:(o[Bo]||(o[Bo]=function(l){return o.handleEvent(l)}),o[Bo])}function Se(){K.call(this),this.i=new Ps(this),this.M=this,this.F=null}T(Se,K),Se.prototype[gr]=!0,Se.prototype.removeEventListener=function(o,l,h,p){Ju(this,o,l,h,p)};function Ne(o,l){var h,p=o.F;if(p)for(h=[];p;p=p.F)h.push(p);if(o=o.M,p=l.type||l,typeof l=="string")l=new oe(l,o);else if(l instanceof oe)l.target=l.target||o;else{var R=l;l=new oe(p,o),I(l,R)}if(R=!0,h)for(var x=h.length-1;0<=x;x--){var V=l.g=h[x];R=ks(V,p,!0,l)&&R}if(V=l.g=o,R=ks(V,p,!0,l)&&R,R=ks(V,p,!1,l)&&R,h)for(x=0;x<h.length;x++)V=l.g=h[x],R=ks(V,p,!1,l)&&R}Se.prototype.N=function(){if(Se.aa.N.call(this),this.i){var o=this.i,l;for(l in o.g){for(var h=o.g[l],p=0;p<h.length;p++)Rs(h[p]);delete o.g[l],o.h--}}this.F=null},Se.prototype.K=function(o,l,h,p){return this.i.add(String(o),l,!1,h,p)},Se.prototype.L=function(o,l,h,p){return this.i.add(String(o),l,!0,h,p)};function ks(o,l,h,p){if(l=o.i.g[String(l)],!l)return!0;l=l.concat();for(var R=!0,x=0;x<l.length;++x){var V=l[x];if(V&&!V.da&&V.capture==h){var ie=V.listener,Te=V.ha||V.src;V.fa&&Lo(o.i,V),R=ie.call(Te,p)!==!1&&R}}return R&&!p.defaultPrevented}function Xu(o,l,h){if(typeof o=="function")h&&(o=y(o,h));else if(o&&typeof o.handleEvent=="function")o=y(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(o,l||0)}function Zu(o){o.g=Xu(()=>{o.g=null,o.i&&(o.i=!1,Zu(o))},o.l);let l=o.h;o.h=null,o.m.apply(null,l)}class Lg extends K{constructor(l,h){super(),this.m=l,this.l=h,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:Zu(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function yr(o){K.call(this),this.h=o,this.g={}}T(yr,K);var ed=[];function td(o){q(o.g,function(l,h){this.g.hasOwnProperty(h)&&Fo(l)},o),o.g={}}yr.prototype.N=function(){yr.aa.N.call(this),td(this)},yr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var qo=c.JSON.stringify,Vg=c.JSON.parse,$g=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function zo(){}zo.prototype.h=null;function nd(o){return o.h||(o.h=o.i())}function rd(){}var _r={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Go(){oe.call(this,"d")}T(Go,oe);function Ko(){oe.call(this,"c")}T(Ko,oe);var Ht={},sd=null;function Cs(){return sd=sd||new Se}Ht.La="serverreachability";function id(o){oe.call(this,Ht.La,o)}T(id,oe);function vr(o){let l=Cs();Ne(l,new id(l))}Ht.STAT_EVENT="statevent";function od(o,l){oe.call(this,Ht.STAT_EVENT,o),this.stat=l}T(od,oe);function De(o){let l=Cs();Ne(l,new od(l,o))}Ht.Ma="timingevent";function ad(o,l){oe.call(this,Ht.Ma,o),this.size=l}T(ad,oe);function br(o,l){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},l)}function wr(){this.g=!0}wr.prototype.xa=function(){this.g=!1};function Mg(o,l,h,p,R,x){o.info(function(){if(o.g)if(x)for(var V="",ie=x.split("&"),Te=0;Te<ie.length;Te++){var te=ie[Te].split("=");if(1<te.length){var Re=te[0];te=te[1];var Pe=Re.split("_");V=2<=Pe.length&&Pe[1]=="type"?V+(Re+"="+te+"&"):V+(Re+"=redacted&")}}else V=null;else V=x;return"XMLHTTP REQ ("+p+") [attempt "+R+"]: "+l+`
`+h+`
`+V})}function Fg(o,l,h,p,R,x,V){o.info(function(){return"XMLHTTP RESP ("+p+") [ attempt "+R+"]: "+l+`
`+h+`
`+x+" "+V})}function Tn(o,l,h,p){o.info(function(){return"XMLHTTP TEXT ("+l+"): "+Bg(o,h)+(p?" "+p:"")})}function Ug(o,l){o.info(function(){return"TIMEOUT: "+l})}wr.prototype.info=function(){};function Bg(o,l){if(!o.g)return l;if(!l)return null;try{var h=JSON.parse(l);if(h){for(o=0;o<h.length;o++)if(Array.isArray(h[o])){var p=h[o];if(!(2>p.length)){var R=p[1];if(Array.isArray(R)&&!(1>R.length)){var x=R[0];if(x!="noop"&&x!="stop"&&x!="close")for(var V=1;V<R.length;V++)R[V]=""}}}}return qo(h)}catch{return l}}var xs={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},cd={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Ho;function Ns(){}T(Ns,zo),Ns.prototype.g=function(){return new XMLHttpRequest},Ns.prototype.i=function(){return{}},Ho=new Ns;function At(o,l,h,p){this.j=o,this.i=l,this.l=h,this.R=p||1,this.U=new yr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new ld}function ld(){this.i=null,this.g="",this.h=!1}var ud={},Wo={};function Qo(o,l,h){o.L=1,o.v=Vs(ct(l)),o.m=h,o.P=!0,dd(o,null)}function dd(o,l){o.F=Date.now(),Ds(o),o.A=ct(o.v);var h=o.A,p=o.R;Array.isArray(p)||(p=[String(p)]),Ad(h.i,"t",p),o.C=0,h=o.j.J,o.h=new ld,o.g=qd(o.j,h?l:null,!o.m),0<o.O&&(o.M=new Lg(y(o.Y,o,o.g),o.O)),l=o.U,h=o.g,p=o.ca;var R="readystatechange";Array.isArray(R)||(R&&(ed[0]=R.toString()),R=ed);for(var x=0;x<R.length;x++){var V=Hu(h,R[x],p||l.handleEvent,!1,l.h||l);if(!V)break;l.g[V.key]=V}l=o.H?v(o.H):{},o.m?(o.u||(o.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,l)):(o.u="GET",o.g.ea(o.A,o.u,null,l)),vr(),Mg(o.i,o.u,o.A,o.l,o.R,o.m)}At.prototype.ca=function(o){o=o.target;let l=this.M;l&&lt(o)==3?l.j():this.Y(o)},At.prototype.Y=function(o){try{if(o==this.g)e:{let Pe=lt(this.g);var l=this.g.Ba();let Rn=this.g.Z();if(!(3>Pe)&&(Pe!=3||this.g&&(this.h.h||this.g.oa()||Nd(this.g)))){this.J||Pe!=4||l==7||(l==8||0>=Rn?vr(3):vr(2)),Jo(this);var h=this.g.Z();this.X=h;t:if(hd(this)){var p=Nd(this.g);o="";var R=p.length,x=lt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Wt(this),Ir(this);var V="";break t}this.h.i=new c.TextDecoder}for(l=0;l<R;l++)this.h.h=!0,o+=this.h.i.decode(p[l],{stream:!(x&&l==R-1)});p.length=0,this.h.g+=o,this.C=0,V=this.h.g}else V=this.g.oa();if(this.o=h==200,Fg(this.i,this.u,this.A,this.l,this.R,Pe,h),this.o){if(this.T&&!this.K){t:{if(this.g){var ie,Te=this.g;if((ie=Te.g?Te.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!B(ie)){var te=ie;break t}}te=null}if(h=te)Tn(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Yo(this,h);else{this.o=!1,this.s=3,De(12),Wt(this),Ir(this);break e}}if(this.P){h=!0;let Ge;for(;!this.J&&this.C<V.length;)if(Ge=jg(this,V),Ge==Wo){Pe==4&&(this.s=4,De(14),h=!1),Tn(this.i,this.l,null,"[Incomplete Response]");break}else if(Ge==ud){this.s=4,De(15),Tn(this.i,this.l,V,"[Invalid Chunk]"),h=!1;break}else Tn(this.i,this.l,Ge,null),Yo(this,Ge);if(hd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Pe!=4||V.length!=0||this.h.h||(this.s=1,De(16),h=!1),this.o=this.o&&h,!h)Tn(this.i,this.l,V,"[Invalid Chunked Response]"),Wt(this),Ir(this);else if(0<V.length&&!this.W){this.W=!0;var Re=this.j;Re.g==this&&Re.ba&&!Re.M&&(Re.j.info("Great, no buffering proxy detected. Bytes received: "+V.length),ra(Re),Re.M=!0,De(11))}}else Tn(this.i,this.l,V,null),Yo(this,V);Pe==4&&Wt(this),this.o&&!this.J&&(Pe==4?Fd(this.j,this):(this.o=!1,Ds(this)))}else iy(this.g),h==400&&0<V.indexOf("Unknown SID")?(this.s=3,De(12)):(this.s=0,De(13)),Wt(this),Ir(this)}}}catch{}finally{}};function hd(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function jg(o,l){var h=o.C,p=l.indexOf(`
`,h);return p==-1?Wo:(h=Number(l.substring(h,p)),isNaN(h)?ud:(p+=1,p+h>l.length?Wo:(l=l.slice(p,p+h),o.C=p+h,l)))}At.prototype.cancel=function(){this.J=!0,Wt(this)};function Ds(o){o.S=Date.now()+o.I,fd(o,o.I)}function fd(o,l){if(o.B!=null)throw Error("WatchDog timer not null");o.B=br(y(o.ba,o),l)}function Jo(o){o.B&&(c.clearTimeout(o.B),o.B=null)}At.prototype.ba=function(){this.B=null;let o=Date.now();0<=o-this.S?(Ug(this.i,this.A),this.L!=2&&(vr(),De(17)),Wt(this),this.s=2,Ir(this)):fd(this,this.S-o)};function Ir(o){o.j.G==0||o.J||Fd(o.j,o)}function Wt(o){Jo(o);var l=o.M;l&&typeof l.ma=="function"&&l.ma(),o.M=null,td(o.U),o.g&&(l=o.g,o.g=null,l.abort(),l.ma())}function Yo(o,l){try{var h=o.j;if(h.G!=0&&(h.g==o||Xo(h.h,o))){if(!o.K&&Xo(h.h,o)&&h.G==3){try{var p=h.Da.g.parse(l)}catch{p=null}if(Array.isArray(p)&&p.length==3){var R=p;if(R[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<o.F)Bs(h),Fs(h);else break e;na(h),De(18)}}else h.za=R[1],0<h.za-h.T&&37500>R[2]&&h.F&&h.v==0&&!h.C&&(h.C=br(y(h.Za,h),6e3));if(1>=gd(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else Jt(h,11)}else if((o.K||h.g==o)&&Bs(h),!B(l))for(R=h.Da.g.parse(l),l=0;l<R.length;l++){let te=R[l];if(h.T=te[0],te=te[1],h.G==2)if(te[0]=="c"){h.K=te[1],h.ia=te[2];let Re=te[3];Re!=null&&(h.la=Re,h.j.info("VER="+h.la));let Pe=te[4];Pe!=null&&(h.Aa=Pe,h.j.info("SVER="+h.Aa));let Rn=te[5];Rn!=null&&typeof Rn=="number"&&0<Rn&&(p=1.5*Rn,h.L=p,h.j.info("backChannelRequestTimeoutMs_="+p)),p=h;let Ge=o.g;if(Ge){let qs=Ge.g?Ge.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(qs){var x=p.h;x.g||qs.indexOf("spdy")==-1&&qs.indexOf("quic")==-1&&qs.indexOf("h2")==-1||(x.j=x.l,x.g=new Set,x.h&&(Zo(x,x.h),x.h=null))}if(p.D){let sa=Ge.g?Ge.g.getResponseHeader("X-HTTP-Session-Id"):null;sa&&(p.ya=sa,ae(p.I,p.D,sa))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-o.F,h.j.info("Handshake RTT: "+h.R+"ms")),p=h;var V=o;if(p.qa=jd(p,p.J?p.ia:null,p.W),V.K){yd(p.h,V);var ie=V,Te=p.L;Te&&(ie.I=Te),ie.B&&(Jo(ie),Ds(ie)),p.g=V}else $d(p);0<h.i.length&&Us(h)}else te[0]!="stop"&&te[0]!="close"||Jt(h,7);else h.G==3&&(te[0]=="stop"||te[0]=="close"?te[0]=="stop"?Jt(h,7):ta(h):te[0]!="noop"&&h.l&&h.l.ta(te),h.v=0)}}vr(4)}catch{}}var qg=class{constructor(o,l){this.g=o,this.map=l}};function pd(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function md(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function gd(o){return o.h?1:o.g?o.g.size:0}function Xo(o,l){return o.h?o.h==l:o.g?o.g.has(l):!1}function Zo(o,l){o.g?o.g.add(l):o.h=l}function yd(o,l){o.h&&o.h==l?o.h=null:o.g&&o.g.has(l)&&o.g.delete(l)}pd.prototype.cancel=function(){if(this.i=_d(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function _d(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let l=o.i;for(let h of o.g.values())l=l.concat(h.D);return l}return P(o.i)}function zg(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(u(o)){for(var l=[],h=o.length,p=0;p<h;p++)l.push(o[p]);return l}l=[],h=0;for(p in o)l[h++]=o[p];return l}function Gg(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(u(o)||typeof o=="string"){var l=[];o=o.length;for(var h=0;h<o;h++)l.push(h);return l}l=[],h=0;for(let p in o)l[h++]=p;return l}}}function vd(o,l){if(o.forEach&&typeof o.forEach=="function")o.forEach(l,void 0);else if(u(o)||typeof o=="string")Array.prototype.forEach.call(o,l,void 0);else for(var h=Gg(o),p=zg(o),R=p.length,x=0;x<R;x++)l.call(void 0,p[x],h&&h[x],o)}var bd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Kg(o,l){if(o){o=o.split("&");for(var h=0;h<o.length;h++){var p=o[h].indexOf("="),R=null;if(0<=p){var x=o[h].substring(0,p);R=o[h].substring(p+1)}else x=o[h];l(x,R?decodeURIComponent(R.replace(/\+/g," ")):"")}}}function Qt(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof Qt){this.h=o.h,Os(this,o.j),this.o=o.o,this.g=o.g,Ls(this,o.s),this.l=o.l;var l=o.i,h=new Ar;h.i=l.i,l.g&&(h.g=new Map(l.g),h.h=l.h),wd(this,h),this.m=o.m}else o&&(l=String(o).match(bd))?(this.h=!1,Os(this,l[1]||"",!0),this.o=Er(l[2]||""),this.g=Er(l[3]||"",!0),Ls(this,l[4]),this.l=Er(l[5]||"",!0),wd(this,l[6]||"",!0),this.m=Er(l[7]||"")):(this.h=!1,this.i=new Ar(null,this.h))}Qt.prototype.toString=function(){var o=[],l=this.j;l&&o.push(Tr(l,Id,!0),":");var h=this.g;return(h||l=="file")&&(o.push("//"),(l=this.o)&&o.push(Tr(l,Id,!0),"@"),o.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&o.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&o.push("/"),o.push(Tr(h,h.charAt(0)=="/"?Qg:Wg,!0))),(h=this.i.toString())&&o.push("?",h),(h=this.m)&&o.push("#",Tr(h,Yg)),o.join("")};function ct(o){return new Qt(o)}function Os(o,l,h){o.j=h?Er(l,!0):l,o.j&&(o.j=o.j.replace(/:$/,""))}function Ls(o,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);o.s=l}else o.s=null}function wd(o,l,h){l instanceof Ar?(o.i=l,Xg(o.i,o.h)):(h||(l=Tr(l,Jg)),o.i=new Ar(l,o.h))}function ae(o,l,h){o.i.set(l,h)}function Vs(o){return ae(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Er(o,l){return o?l?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Tr(o,l,h){return typeof o=="string"?(o=encodeURI(o).replace(l,Hg),h&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function Hg(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Id=/[#\/\?@]/g,Wg=/[#\?:]/g,Qg=/[#\?]/g,Jg=/[#\?@]/g,Yg=/#/g;function Ar(o,l){this.h=this.g=null,this.i=o||null,this.j=!!l}function St(o){o.g||(o.g=new Map,o.h=0,o.i&&Kg(o.i,function(l,h){o.add(decodeURIComponent(l.replace(/\+/g," ")),h)}))}n=Ar.prototype,n.add=function(o,l){St(this),this.i=null,o=An(this,o);var h=this.g.get(o);return h||this.g.set(o,h=[]),h.push(l),this.h+=1,this};function Ed(o,l){St(o),l=An(o,l),o.g.has(l)&&(o.i=null,o.h-=o.g.get(l).length,o.g.delete(l))}function Td(o,l){return St(o),l=An(o,l),o.g.has(l)}n.forEach=function(o,l){St(this),this.g.forEach(function(h,p){h.forEach(function(R){o.call(l,R,p,this)},this)},this)},n.na=function(){St(this);let o=Array.from(this.g.values()),l=Array.from(this.g.keys()),h=[];for(let p=0;p<l.length;p++){let R=o[p];for(let x=0;x<R.length;x++)h.push(l[p])}return h},n.V=function(o){St(this);let l=[];if(typeof o=="string")Td(this,o)&&(l=l.concat(this.g.get(An(this,o))));else{o=Array.from(this.g.values());for(let h=0;h<o.length;h++)l=l.concat(o[h])}return l},n.set=function(o,l){return St(this),this.i=null,o=An(this,o),Td(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[l]),this.h+=1,this},n.get=function(o,l){return o?(o=this.V(o),0<o.length?String(o[0]):l):l};function Ad(o,l,h){Ed(o,l),0<h.length&&(o.i=null,o.g.set(An(o,l),P(h)),o.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],l=Array.from(this.g.keys());for(var h=0;h<l.length;h++){var p=l[h];let x=encodeURIComponent(String(p)),V=this.V(p);for(p=0;p<V.length;p++){var R=x;V[p]!==""&&(R+="="+encodeURIComponent(String(V[p]))),o.push(R)}}return this.i=o.join("&")};function An(o,l){return l=String(l),o.j&&(l=l.toLowerCase()),l}function Xg(o,l){l&&!o.j&&(St(o),o.i=null,o.g.forEach(function(h,p){var R=p.toLowerCase();p!=R&&(Ed(this,p),Ad(this,R,h))},o)),o.j=l}function Zg(o,l){let h=new wr;if(c.Image){let p=new Image;p.onload=S(Rt,h,"TestLoadImage: loaded",!0,l,p),p.onerror=S(Rt,h,"TestLoadImage: error",!1,l,p),p.onabort=S(Rt,h,"TestLoadImage: abort",!1,l,p),p.ontimeout=S(Rt,h,"TestLoadImage: timeout",!1,l,p),c.setTimeout(function(){p.ontimeout&&p.ontimeout()},1e4),p.src=o}else l(!1)}function ey(o,l){let h=new wr,p=new AbortController,R=setTimeout(()=>{p.abort(),Rt(h,"TestPingServer: timeout",!1,l)},1e4);fetch(o,{signal:p.signal}).then(x=>{clearTimeout(R),x.ok?Rt(h,"TestPingServer: ok",!0,l):Rt(h,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(R),Rt(h,"TestPingServer: error",!1,l)})}function Rt(o,l,h,p,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),p(h)}catch{}}function ty(){this.g=new $g}function ny(o,l,h){let p=h||"";try{vd(o,function(R,x){let V=R;d(R)&&(V=qo(R)),l.push(p+x+"="+encodeURIComponent(V))})}catch(R){throw l.push(p+"type="+encodeURIComponent("_badmap")),R}}function Sr(o){this.l=o.Ub||null,this.j=o.eb||!1}T(Sr,zo),Sr.prototype.g=function(){return new $s(this.l,this.j)},Sr.prototype.i=(function(o){return function(){return o}})({});function $s(o,l){Se.call(this),this.D=o,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}T($s,Se),n=$s.prototype,n.open=function(o,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=l,this.readyState=1,Pr(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(l.body=o),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Rr(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Pr(this)),this.g&&(this.readyState=3,Pr(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Sd(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Sd(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var l=o.value?o.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!o.done}))&&(this.response=this.responseText+=l)}o.done?Rr(this):Pr(this),this.readyState==3&&Sd(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Rr(this))},n.Qa=function(o){this.g&&(this.response=o,Rr(this))},n.ga=function(){this.g&&Rr(this)};function Rr(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Pr(o)}n.setRequestHeader=function(o,l){this.u.append(o,l)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],l=this.h.entries();for(var h=l.next();!h.done;)h=h.value,o.push(h[0]+": "+h[1]),h=l.next();return o.join(`\r
`)};function Pr(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty($s.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Rd(o){let l="";return q(o,function(h,p){l+=p,l+=":",l+=h,l+=`\r
`}),l}function ea(o,l,h){e:{for(p in h){var p=!1;break e}p=!0}p||(h=Rd(h),typeof o=="string"?h!=null&&encodeURIComponent(String(h)):ae(o,l,h))}function ue(o){Se.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}T(ue,Se);var ry=/^https?$/i,sy=["POST","PUT"];n=ue.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,l,h,p){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);l=l?l.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Ho.g(),this.v=this.o?nd(this.o):nd(Ho),this.g.onreadystatechange=y(this.Ea,this);try{this.B=!0,this.g.open(l,String(o),!0),this.B=!1}catch(x){Pd(this,x);return}if(o=h||"",h=new Map(this.headers),p)if(Object.getPrototypeOf(p)===Object.prototype)for(var R in p)h.set(R,p[R]);else if(typeof p.keys=="function"&&typeof p.get=="function")for(let x of p.keys())h.set(x,p.get(x));else throw Error("Unknown input type for opt_headers: "+String(p));p=Array.from(h.keys()).find(x=>x.toLowerCase()=="content-type"),R=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(sy,l,void 0))||p||R||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[x,V]of h)this.g.setRequestHeader(x,V);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{xd(this),this.u=!0,this.g.send(o),this.u=!1}catch(x){Pd(this,x)}};function Pd(o,l){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=l,o.m=5,kd(o),Ms(o)}function kd(o){o.A||(o.A=!0,Ne(o,"complete"),Ne(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Ne(this,"complete"),Ne(this,"abort"),Ms(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ms(this,!0)),ue.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Cd(this):this.bb())},n.bb=function(){Cd(this)};function Cd(o){if(o.h&&typeof a<"u"&&(!o.v[1]||lt(o)!=4||o.Z()!=2)){if(o.u&&lt(o)==4)Xu(o.Ea,0,o);else if(Ne(o,"readystatechange"),lt(o)==4){o.h=!1;try{let V=o.Z();e:switch(V){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var h;if(!(h=l)){var p;if(p=V===0){var R=String(o.D).match(bd)[1]||null;!R&&c.self&&c.self.location&&(R=c.self.location.protocol.slice(0,-1)),p=!ry.test(R?R.toLowerCase():"")}h=p}if(h)Ne(o,"complete"),Ne(o,"success");else{o.m=6;try{var x=2<lt(o)?o.g.statusText:""}catch{x=""}o.l=x+" ["+o.Z()+"]",kd(o)}}finally{Ms(o)}}}}function Ms(o,l){if(o.g){xd(o);let h=o.g,p=o.v[0]?()=>{}:null;o.g=null,o.v=null,l||Ne(o,"ready");try{h.onreadystatechange=p}catch{}}}function xd(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function lt(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<lt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var l=this.g.responseText;return o&&l.indexOf(o)==0&&(l=l.substring(o.length)),Vg(l)}};function Nd(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function iy(o){let l={};o=(o.g&&2<=lt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let p=0;p<o.length;p++){if(B(o[p]))continue;var h=A(o[p]);let R=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();let x=l[R]||[];l[R]=x,x.push(h)}E(l,function(p){return p.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function kr(o,l,h){return h&&h.internalChannelParams&&h.internalChannelParams[o]||l}function Dd(o){this.Aa=0,this.i=[],this.j=new wr,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=kr("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=kr("baseRetryDelayMs",5e3,o),this.cb=kr("retryDelaySeedMs",1e4,o),this.Wa=kr("forwardChannelMaxRetries",2,o),this.wa=kr("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new pd(o&&o.concurrentRequestLimit),this.Da=new ty,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Dd.prototype,n.la=8,n.G=1,n.connect=function(o,l,h,p){De(0),this.W=o,this.H=l||{},h&&p!==void 0&&(this.H.OSID=h,this.H.OAID=p),this.F=this.X,this.I=jd(this,null,this.W),Us(this)};function ta(o){if(Od(o),o.G==3){var l=o.U++,h=ct(o.I);if(ae(h,"SID",o.K),ae(h,"RID",l),ae(h,"TYPE","terminate"),Cr(o,h),l=new At(o,o.j,l),l.L=2,l.v=Vs(ct(h)),h=!1,c.navigator&&c.navigator.sendBeacon)try{h=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!h&&c.Image&&(new Image().src=l.v,h=!0),h||(l.g=qd(l.j,null),l.g.ea(l.v)),l.F=Date.now(),Ds(l)}Bd(o)}function Fs(o){o.g&&(ra(o),o.g.cancel(),o.g=null)}function Od(o){Fs(o),o.u&&(c.clearTimeout(o.u),o.u=null),Bs(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function Us(o){if(!md(o.h)&&!o.s){o.s=!0;var l=o.Ga;Fe||L(),Ue||(Fe(),Ue=!0),Ye.add(l,o),o.B=0}}function oy(o,l){return gd(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=l.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=br(y(o.Ga,o,l),Ud(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;let R=new At(this,this.j,o),x=this.o;if(this.S&&(x?(x=v(x),I(x,this.S)):x=this.S),this.m!==null||this.O||(R.H=x,x=null),this.P)e:{for(var l=0,h=0;h<this.i.length;h++){t:{var p=this.i[h];if("__data__"in p.map&&(p=p.map.__data__,typeof p=="string")){p=p.length;break t}p=void 0}if(p===void 0)break;if(l+=p,4096<l){l=h;break e}if(l===4096||h===this.i.length-1){l=h+1;break e}}l=1e3}else l=1e3;l=Vd(this,R,l),h=ct(this.I),ae(h,"RID",o),ae(h,"CVER",22),this.D&&ae(h,"X-HTTP-Session-Id",this.D),Cr(this,h),x&&(this.O?l="headers="+encodeURIComponent(String(Rd(x)))+"&"+l:this.m&&ea(h,this.m,x)),Zo(this.h,R),this.Ua&&ae(h,"TYPE","init"),this.P?(ae(h,"$req",l),ae(h,"SID","null"),R.T=!0,Qo(R,h,null)):Qo(R,h,l),this.G=2}}else this.G==3&&(o?Ld(this,o):this.i.length==0||md(this.h)||Ld(this))};function Ld(o,l){var h;l?h=l.l:h=o.U++;let p=ct(o.I);ae(p,"SID",o.K),ae(p,"RID",h),ae(p,"AID",o.T),Cr(o,p),o.m&&o.o&&ea(p,o.m,o.o),h=new At(o,o.j,h,o.B+1),o.m===null&&(h.H=o.o),l&&(o.i=l.D.concat(o.i)),l=Vd(o,h,1e3),h.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),Zo(o.h,h),Qo(h,p,l)}function Cr(o,l){o.H&&q(o.H,function(h,p){ae(l,p,h)}),o.l&&vd({},function(h,p){ae(l,p,h)})}function Vd(o,l,h){h=Math.min(o.i.length,h);var p=o.l?y(o.l.Na,o.l,o):null;e:{var R=o.i;let x=-1;for(;;){let V=["count="+h];x==-1?0<h?(x=R[0].g,V.push("ofs="+x)):x=0:V.push("ofs="+x);let ie=!0;for(let Te=0;Te<h;Te++){let te=R[Te].g,Re=R[Te].map;if(te-=x,0>te)x=Math.max(0,R[Te].g-100),ie=!1;else try{ny(Re,V,"req"+te+"_")}catch{p&&p(Re)}}if(ie){p=V.join("&");break e}}}return o=o.i.splice(0,h),l.D=o,p}function $d(o){if(!o.g&&!o.u){o.Y=1;var l=o.Fa;Fe||L(),Ue||(Fe(),Ue=!0),Ye.add(l,o),o.v=0}}function na(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=br(y(o.Fa,o),Ud(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,Md(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=br(y(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,De(10),Fs(this),Md(this))};function ra(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function Md(o){o.g=new At(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var l=ct(o.qa);ae(l,"RID","rpc"),ae(l,"SID",o.K),ae(l,"AID",o.T),ae(l,"CI",o.F?"0":"1"),!o.F&&o.ja&&ae(l,"TO",o.ja),ae(l,"TYPE","xmlhttp"),Cr(o,l),o.m&&o.o&&ea(l,o.m,o.o),o.L&&(o.g.I=o.L);var h=o.g;o=o.ia,h.L=1,h.v=Vs(ct(l)),h.m=null,h.P=!0,dd(h,o)}n.Za=function(){this.C!=null&&(this.C=null,Fs(this),na(this),De(19))};function Bs(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function Fd(o,l){var h=null;if(o.g==l){Bs(o),ra(o),o.g=null;var p=2}else if(Xo(o.h,l))h=l.D,yd(o.h,l),p=1;else return;if(o.G!=0){if(l.o)if(p==1){h=l.m?l.m.length:0,l=Date.now()-l.F;var R=o.B;p=Cs(),Ne(p,new ad(p,h)),Us(o)}else $d(o);else if(R=l.s,R==3||R==0&&0<l.X||!(p==1&&oy(o,l)||p==2&&na(o)))switch(h&&0<h.length&&(l=o.h,l.i=l.i.concat(h)),R){case 1:Jt(o,5);break;case 4:Jt(o,10);break;case 3:Jt(o,6);break;default:Jt(o,2)}}}function Ud(o,l){let h=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(h*=2),h*l}function Jt(o,l){if(o.j.info("Error code "+l),l==2){var h=y(o.fb,o),p=o.Xa;let R=!p;p=new Qt(p||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Os(p,"https"),Vs(p),R?Zg(p.toString(),h):ey(p.toString(),h)}else De(2);o.G=0,o.l&&o.l.sa(l),Bd(o),Od(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),De(2)):(this.j.info("Failed to ping google.com"),De(1))};function Bd(o){if(o.G=0,o.ka=[],o.l){let l=_d(o.h);(l.length!=0||o.i.length!=0)&&(C(o.ka,l),C(o.ka,o.i),o.h.i.length=0,P(o.i),o.i.length=0),o.l.ra()}}function jd(o,l,h){var p=h instanceof Qt?ct(h):new Qt(h);if(p.g!="")l&&(p.g=l+"."+p.g),Ls(p,p.s);else{var R=c.location;p=R.protocol,l=l?l+"."+R.hostname:R.hostname,R=+R.port;var x=new Qt(null);p&&Os(x,p),l&&(x.g=l),R&&Ls(x,R),h&&(x.l=h),p=x}return h=o.D,l=o.ya,h&&l&&ae(p,h,l),ae(p,"VER",o.la),Cr(o,p),p}function qd(o,l,h){if(l&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=o.Ca&&!o.pa?new ue(new Sr({eb:h})):new ue(o.pa),l.Ha(o.J),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function zd(){}n=zd.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function js(){}js.prototype.g=function(o,l){return new Oe(o,l)};function Oe(o,l){Se.call(this),this.g=new Dd(l),this.l=o,this.h=l&&l.messageUrlParams||null,o=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(o?o["X-WebChannel-Content-Type"]=l.messageContentType:o={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(o?o["X-WebChannel-Client-Profile"]=l.va:o={"X-WebChannel-Client-Profile":l.va}),this.g.S=o,(o=l&&l.Sb)&&!B(o)&&(this.g.m=o),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!B(l)&&(this.g.D=l,o=this.h,o!==null&&l in o&&(o=this.h,l in o&&delete o[l])),this.j=new Sn(this)}T(Oe,Se),Oe.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Oe.prototype.close=function(){ta(this.g)},Oe.prototype.o=function(o){var l=this.g;if(typeof o=="string"){var h={};h.__data__=o,o=h}else this.u&&(h={},h.__data__=qo(o),o=h);l.i.push(new qg(l.Ya++,o)),l.G==3&&Us(l)},Oe.prototype.N=function(){this.g.l=null,delete this.j,ta(this.g),delete this.g,Oe.aa.N.call(this)};function Gd(o){Go.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var l=o.__sm__;if(l){e:{for(let h in l){o=h;break e}o=void 0}(this.i=o)&&(o=this.i,l=l!==null&&o in l?l[o]:void 0),this.data=l}else this.data=o}T(Gd,Go);function Kd(){Ko.call(this),this.status=1}T(Kd,Ko);function Sn(o){this.g=o}T(Sn,zd),Sn.prototype.ua=function(){Ne(this.g,"a")},Sn.prototype.ta=function(o){Ne(this.g,new Gd(o))},Sn.prototype.sa=function(o){Ne(this.g,new Kd)},Sn.prototype.ra=function(){Ne(this.g,"b")},js.prototype.createWebChannel=js.prototype.g,Oe.prototype.send=Oe.prototype.o,Oe.prototype.open=Oe.prototype.m,Oe.prototype.close=Oe.prototype.close,hc=mt.createWebChannelTransport=function(){return new js},dc=mt.getStatEventTarget=function(){return Cs()},uc=mt.Event=Ht,Oi=mt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},xs.NO_ERROR=0,xs.TIMEOUT=8,xs.HTTP_ERROR=6,Xr=mt.ErrorCode=xs,cd.COMPLETE="complete",lc=mt.EventType=cd,rd.EventType=_r,_r.OPEN="a",_r.CLOSE="b",_r.ERROR="c",_r.MESSAGE="d",Se.prototype.listen=Se.prototype.K,Dn=mt.WebChannel=rd,yb=mt.FetchXmlHttpFactory=Sr,ue.prototype.listenOnce=ue.prototype.L,ue.prototype.getLastError=ue.prototype.Ka,ue.prototype.getLastErrorCode=ue.prototype.Ba,ue.prototype.getStatus=ue.prototype.Z,ue.prototype.getResponseJson=ue.prototype.Oa,ue.prototype.getResponseText=ue.prototype.oa,ue.prototype.send=ue.prototype.ea,ue.prototype.setWithCredentials=ue.prototype.Ha,cc=mt.XhrIo=ue}).apply(typeof Di<"u"?Di:typeof self<"u"?self:typeof window<"u"?window:{});var Af="@firebase/firestore",Sf="4.8.0";var Ie=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Ie.UNAUTHENTICATED=new Ie(null),Ie.GOOGLE_CREDENTIALS=new Ie("google-credentials-uid"),Ie.FIRST_PARTY=new Ie("first-party-uid"),Ie.MOCK_USER=new Ie("mock-user");var sr="11.10.0";var hn=new kt("@firebase/firestore");function On(){return hn.logLevel}function U(n,...e){if(hn.logLevel<=Y.DEBUG){let t=e.map(nu);hn.debug(`Firestore (${sr}): ${n}`,...t)}}function _t(n,...e){if(hn.logLevel<=Y.ERROR){let t=e.map(nu);hn.error(`Firestore (${sr}): ${n}`,...t)}}function Ut(n,...e){if(hn.logLevel<=Y.WARN){let t=e.map(nu);hn.warn(`Firestore (${sr}): ${n}`,...t)}}function nu(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function H(n,e,t){let r="Unexpected state";typeof e=="string"?r=e:t=e,vp(n,r,t)}function vp(n,e,t){let r=`FIRESTORE (${sr}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{r+=" CONTEXT: "+JSON.stringify(t)}catch{r+=" CONTEXT: "+t}throw _t(r),new Error(r)}function se(n,e,t,r){let s="Unexpected state";typeof t=="string"?s=t:r=t,n||vp(e,s,r)}function W(n,e){return n}var N={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},F=class extends Le{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var gt=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};var Bi=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},yc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ie.UNAUTHENTICATED)))}shutdown(){}},_c=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},vc=class{constructor(e){this.t=e,this.currentUser=Ie.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){se(this.o===void 0,42304);let r=this.i,s=u=>this.i!==r?(r=this.i,t(u)):Promise.resolve(),i=new gt;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new gt,e.enqueueRetryable((()=>s(this.currentUser)))};let a=()=>{let u=i;e.enqueueRetryable((async()=>{await u.promise,await s(this.currentUser)}))},c=u=>{U("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((u=>c(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(U("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new gt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((r=>this.i!==e?(U("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(se(typeof r.accessToken=="string",31837,{l:r}),new Bi(r.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return se(e===null||typeof e=="string",2055,{h:e}),new Ie(e)}},bc=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r,this.type="FirstParty",this.user=Ie.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},wc=class{constructor(e,t,r){this.P=e,this.T=t,this.I=r}getToken(){return Promise.resolve(new bc(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ie.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},ji=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Ic=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ve(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){se(this.o===void 0,3512);let r=i=>{i.error!=null&&U("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);let a=i.token!==this.m;return this.m=i.token,U("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>r(i)))};let s=i=>{U("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>s(i))),setTimeout((()=>{if(!this.appCheck){let i=this.V.getImmediate({optional:!0});i?s(i):U("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new ji(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(se(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new ji(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function _b(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let r=0;r<n;r++)t[r]=Math.floor(256*Math.random());return t}function bp(){return new TextEncoder}var ss=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),r="";for(;r.length<20;){let s=_b(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<t&&(r+=e.charAt(s[i]%62))}return r}};function J(n,e){return n<e?-1:n>e?1:0}function Ec(n,e){let t=0;for(;t<n.length&&t<e.length;){let r=n.codePointAt(t),s=e.codePointAt(t);if(r!==s){if(r<128&&s<128)return J(r,s);{let i=bp(),a=vb(i.encode(Rf(n,t)),i.encode(Rf(e,t)));return a!==0?a:J(r,s)}}t+=r>65535?2:1}return J(n.length,e.length)}function Rf(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function vb(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return J(n[t],e[t]);return J(n.length,e.length)}function jn(n,e,t){return n.length===e.length&&n.every(((r,s)=>t(r,e[s])))}var Pf="__name__",qi=class n{constructor(e,t,r){t===void 0?t=0:t>e.length&&H(637,{offset:t,range:e.length}),r===void 0?r=e.length-t:r>e.length-t&&H(1746,{length:r,range:e.length-t}),this.segments=e,this.offset=t,this.len=r}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((r=>{t.push(r)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,r=this.limit();t<r;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let r=Math.min(e.length,t.length);for(let s=0;s<r;s++){let i=n.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return J(e.length,t.length)}static compareSegments(e,t){let r=n.isNumericId(e),s=n.isNumericId(t);return r&&!s?-1:!r&&s?1:r&&s?n.extractNumericId(e).compare(n.extractNumericId(t)):Ec(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return pt.fromString(e.substring(4,e.length-2))}},le=class n extends qi{construct(e,t,r){return new n(e,t,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let r of e){if(r.indexOf("//")>=0)throw new F(N.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);t.push(...r.split("/").filter((s=>s.length>0)))}return new n(t)}static emptyPath(){return new n([])}},bb=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Me=class n extends qi{construct(e,t,r){return new n(e,t,r)}static isValidIdentifier(e){return bb.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Pf}static keyField(){return new n([Pf])}static fromServerFormat(e){let t=[],r="",s=0,i=()=>{if(r.length===0)throw new F(N.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(r),r=""},a=!1;for(;s<e.length;){let c=e[s];if(c==="\\"){if(s+1===e.length)throw new F(N.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[s+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new F(N.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,s+=2}else c==="`"?(a=!a,s++):c!=="."||a?(r+=c,s++):(i(),s++)}if(i(),a)throw new F(N.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var G=class n{constructor(e){this.path=e}static fromPath(e){return new n(le.fromString(e))}static fromName(e){return new n(le.fromString(e).popFirst(5))}static empty(){return new n(le.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&le.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return le.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new le(e.slice()))}};function wp(n,e,t){if(!t)throw new F(N.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function wb(n,e,t,r){if(e===!0&&r===!0)throw new F(N.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function kf(n){if(!G.isDocumentKey(n))throw new F(N.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Cf(n){if(G.isDocumentKey(n))throw new F(N.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Ip(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function wo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(r){return r.constructor?r.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":H(12329,{type:typeof n})}function Lt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new F(N.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=wo(n);throw new F(N.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function ge(n,e){let t={typeString:n};return e&&(t.value=e),t}function ys(n,e){if(!Ip(n))throw new F(N.INVALID_ARGUMENT,"JSON must be an object");let t;for(let r in e)if(e[r]){let s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in n)){t=`JSON missing required field: '${r}'`;break}let a=n[r];if(s&&typeof a!==s){t=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&a!==i.value){t=`Expected '${r}' field to equal '${i.value}'`;break}}if(t)throw new F(N.INVALID_ARGUMENT,t);return!0}var xf=-62135596800,Nf=1e6,ye=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),r=Math.floor((e-1e3*t)*Nf);return new n(t,r)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new F(N.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new F(N.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<xf)throw new F(N.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new F(N.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Nf}_compareTo(e){return this.seconds===e.seconds?J(this.nanoseconds,e.nanoseconds):J(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ys(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-xf;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};ye._jsonSchemaVersion="firestore/timestamp/1.0",ye._jsonSchema={type:ge("string",ye._jsonSchemaVersion),seconds:ge("number"),nanoseconds:ge("number")};var Q=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new ye(0,0))}static max(){return new n(new ye(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var is=-1,Tc=class{constructor(e,t,r,s){this.indexId=e,this.collectionGroup=t,this.fields=r,this.indexState=s}};Tc.UNKNOWN_ID=-1;function Ib(n,e){let t=n.toTimestamp().seconds,r=n.toTimestamp().nanoseconds+1,s=Q.fromTimestamp(r===1e9?new ye(t+1,0):new ye(t,r));return new fn(s,G.empty(),e)}function Eb(n){return new fn(n.readTime,n.key,is)}var fn=class n{constructor(e,t,r){this.readTime=e,this.documentKey=t,this.largestBatchId=r}static min(){return new n(Q.min(),G.empty(),is)}static max(){return new n(Q.max(),G.empty(),is)}};function Tb(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=G.comparator(n.documentKey,e.documentKey),t!==0?t:J(n.largestBatchId,e.largestBatchId))}var Ab="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Ac=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};async function ir(n){if(n.code!==N.FAILED_PRECONDITION||n.message!==Ab)throw n;U("LocalStore","Unexpectedly lost primary lease")}var D=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&H(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(r,s)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,r)=>{t(e)}))}static reject(e){return new n(((t,r)=>{r(e)}))}static waitFor(e){return new n(((t,r)=>{let s=0,i=0,a=!1;e.forEach((c=>{++s,c.next((()=>{++i,a&&i===s&&t()}),(u=>r(u)))})),a=!0,i===s&&t()}))}static or(e){let t=n.resolve(!1);for(let r of e)t=t.next((s=>s?n.resolve(s):r()));return t}static forEach(e,t){let r=[];return e.forEach(((s,i)=>{r.push(t.call(this,s,i))})),this.waitFor(r)}static mapArray(e,t){return new n(((r,s)=>{let i=e.length,a=new Array(i),c=0;for(let u=0;u<i;u++){let d=u;t(e[d]).next((f=>{a[d]=f,++c,c===i&&r(a)}),(f=>s(f)))}}))}static doWhile(e,t){return new n(((r,s)=>{let i=()=>{e()===!0?t().next((()=>{i()}),s):r()};i()}))}};function Sb(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function or(n){return n.name==="IndexedDbTransactionError"}var qn=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=r=>this._e(r),this.ae=r=>t.writeSequenceNumber(r))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};qn.ue=-1;var ru=-1;function Io(n){return n==null}function os(n){return n===0&&1/n==-1/0}function Rb(n){return typeof n=="number"&&Number.isInteger(n)&&!os(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var Ep="";function Pb(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Df(e)),e=kb(n.get(t),e);return Df(e)}function kb(n,e){let t=e,r=n.length;for(let s=0;s<r;s++){let i=n.charAt(s);switch(i){case"\0":t+="";break;case Ep:t+="";break;default:t+=i}}return t}function Df(n){return n+Ep+""}var Cb="remoteDocuments",Tp="owner";var Ap="mutationQueues";var Sp="mutations";var Rp="documentMutations",xb="remoteDocumentsV14";var Pp="remoteDocumentGlobal";var kp="targets";var Cp="targetDocuments";var xp="targetGlobal",Np="collectionParents";var Dp="clientMetadata";var Op="bundles";var Lp="namedQueries";var Nb="indexConfiguration";var Db="indexState";var Ob="indexEntries";var Vp="documentOverlays";var Lb="globals";var Vb=[Ap,Sp,Rp,Cb,kp,Tp,xp,Cp,Dp,Pp,Np,Op,Lp],qT=[...Vb,Vp],$b=[Ap,Sp,Rp,xb,kp,Tp,xp,Cp,Dp,Pp,Np,Op,Lp,Vp],Mb=$b,Fb=[...Mb,Nb,Db,Ob];var zT=[...Fb,Lb];function Of(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Gt(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function $p(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var de=class n{constructor(e,t){this.comparator=e,this.root=t||nt.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,nt.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,nt.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let r=this.comparator(e,t.key);if(r===0)return t.value;r<0?t=t.left:r>0&&(t=t.right)}return null}indexOf(e){let t=0,r=this.root;for(;!r.isEmpty();){let s=this.comparator(e,r.key);if(s===0)return t+r.left.size;s<0?r=r.left:(t+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,r)=>(e(t,r),!1)))}toString(){let e=[];return this.inorderTraversal(((t,r)=>(e.push(`${t}:${r}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Mn(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Mn(this.root,e,this.comparator,!1)}getReverseIterator(){return new Mn(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Mn(this.root,e,this.comparator,!0)}},Mn=class{constructor(e,t,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?r(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},nt=class n{constructor(e,t,r,s,i){this.key=e,this.value=t,this.color=r??n.RED,this.left=s??n.EMPTY,this.right=i??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,r,s,i){return new n(e??this.key,t??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,r){let s=this,i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,r),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let r,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return n.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw H(43730,{key:this.key,value:this.value});if(this.right.isRed())throw H(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw H(27949);return e+(this.isRed()?0:1)}};nt.EMPTY=null,nt.RED=!0,nt.BLACK=!1;nt.EMPTY=new class{constructor(){this.size=0}get key(){throw H(57766)}get value(){throw H(16141)}get color(){throw H(16727)}get left(){throw H(29726)}get right(){throw H(36894)}copy(e,t,r,s,i){return this}insert(e,t,r){return new nt(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var Ee=class n{constructor(e){this.comparator=e,this.data=new de(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,r)=>(e(t),!1)))}forEachInRange(e,t){let r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){let s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let r;for(r=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new zi(this.data.getIterator())}getIteratorFrom(e){return new zi(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((r=>{t=t.add(r)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),r=e.data.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},zi=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var ze=class n{constructor(e){this.fields=e,e.sort(Me.comparator)}static empty(){return new n([])}unionWith(e){let t=new Ee(Me.comparator);for(let r of this.fields)t=t.add(r);for(let r of e)t=t.add(r);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return jn(this.fields,e.fields,((t,r)=>t.isEqual(r)))}};var Gi=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var xe=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Gi("Invalid base64 string: "+i):i}})(e);return new n(t)}static fromUint8Array(e){let t=(function(s){let i="";for(let a=0;a<s.length;++a)i+=String.fromCharCode(s[a]);return i})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let r=new Uint8Array(t.length);for(let s=0;s<t.length;s++)r[s]=t.charCodeAt(s);return r})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return J(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};xe.EMPTY_BYTE_STRING=new xe("");var Ub=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function vt(n){if(se(!!n,39018),typeof n=="string"){let e=0,t=Ub.exec(n);if(se(!!t,46558,{timestamp:n}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}let r=new Date(n);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:ce(n.seconds),nanos:ce(n.nanos)}}function ce(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function bt(n){return typeof n=="string"?xe.fromBase64String(n):xe.fromUint8Array(n)}var Mp="server_timestamp",Fp="__type__",Up="__previous_value__",Bp="__local_write_time__";function su(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Fp])===null||t===void 0?void 0:t.stringValue)===Mp}function Eo(n){let e=n.mapValue.fields[Up];return su(e)?Eo(e):e}function as(n){let e=vt(n.mapValue.fields[Bp].timestampValue);return new ye(e.seconds,e.nanos)}var Sc=class{constructor(e,t,r,s,i,a,c,u,d,f){this.databaseId=e,this.appId=t,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=f}},Ki="(default)",Hi=class n{constructor(e,t){this.projectId=e,this.database=t||Ki}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Ki}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var iu="__type__",jp="__max__",Li={mapValue:{fields:{__type__:{stringValue:jp}}}},ou="__vector__",zn="value";function Bt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?su(n)?4:zp(n)?9007199254740991:qp(n)?10:11:H(28295,{value:n})}function it(n,e){if(n===e)return!0;let t=Bt(n);if(t!==Bt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return as(n).isEqual(as(e));case 3:return(function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;let a=vt(s.timestampValue),c=vt(i.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(s,i){return bt(s.bytesValue).isEqual(bt(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(s,i){return ce(s.geoPointValue.latitude)===ce(i.geoPointValue.latitude)&&ce(s.geoPointValue.longitude)===ce(i.geoPointValue.longitude)})(n,e);case 2:return(function(s,i){if("integerValue"in s&&"integerValue"in i)return ce(s.integerValue)===ce(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){let a=ce(s.doubleValue),c=ce(i.doubleValue);return a===c?os(a)===os(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return jn(n.arrayValue.values||[],e.arrayValue.values||[],it);case 10:case 11:return(function(s,i){let a=s.mapValue.fields||{},c=i.mapValue.fields||{};if(Of(a)!==Of(c))return!1;for(let u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!it(a[u],c[u])))return!1;return!0})(n,e);default:return H(52216,{left:n})}}function cs(n,e){return(n.values||[]).find((t=>it(t,e)))!==void 0}function Gn(n,e){if(n===e)return 0;let t=Bt(n),r=Bt(e);if(t!==r)return J(t,r);switch(t){case 0:case 9007199254740991:return 0;case 1:return J(n.booleanValue,e.booleanValue);case 2:return(function(i,a){let c=ce(i.integerValue||i.doubleValue),u=ce(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1})(n,e);case 3:return Lf(n.timestampValue,e.timestampValue);case 4:return Lf(as(n),as(e));case 5:return Ec(n.stringValue,e.stringValue);case 6:return(function(i,a){let c=bt(i),u=bt(a);return c.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(i,a){let c=i.split("/"),u=a.split("/");for(let d=0;d<c.length&&d<u.length;d++){let f=J(c[d],u[d]);if(f!==0)return f}return J(c.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,a){let c=J(ce(i.latitude),ce(a.latitude));return c!==0?c:J(ce(i.longitude),ce(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Vf(n.arrayValue,e.arrayValue);case 10:return(function(i,a){var c,u,d,f;let g=i.fields||{},y=a.fields||{},S=(c=g[zn])===null||c===void 0?void 0:c.arrayValue,T=(u=y[zn])===null||u===void 0?void 0:u.arrayValue,P=J(((d=S?.values)===null||d===void 0?void 0:d.length)||0,((f=T?.values)===null||f===void 0?void 0:f.length)||0);return P!==0?P:Vf(S,T)})(n.mapValue,e.mapValue);case 11:return(function(i,a){if(i===Li.mapValue&&a===Li.mapValue)return 0;if(i===Li.mapValue)return 1;if(a===Li.mapValue)return-1;let c=i.fields||{},u=Object.keys(c),d=a.fields||{},f=Object.keys(d);u.sort(),f.sort();for(let g=0;g<u.length&&g<f.length;++g){let y=Ec(u[g],f[g]);if(y!==0)return y;let S=Gn(c[u[g]],d[f[g]]);if(S!==0)return S}return J(u.length,f.length)})(n.mapValue,e.mapValue);default:throw H(23264,{le:t})}}function Lf(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return J(n,e);let t=vt(n),r=vt(e),s=J(t.seconds,r.seconds);return s!==0?s:J(t.nanos,r.nanos)}function Vf(n,e){let t=n.values||[],r=e.values||[];for(let s=0;s<t.length&&s<r.length;++s){let i=Gn(t[s],r[s]);if(i)return i}return J(t.length,r.length)}function Kn(n){return Rc(n)}function Rc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let r=vt(t);return`time(${r.seconds},${r.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return bt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return G.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let r="[",s=!0;for(let i of t.values||[])s?s=!1:r+=",",r+=Rc(i);return r+"]"})(n.arrayValue):"mapValue"in n?(function(t){let r=Object.keys(t.fields||{}).sort(),s="{",i=!0;for(let a of r)i?i=!1:s+=",",s+=`${a}:${Rc(t.fields[a])}`;return s+"}"})(n.mapValue):H(61005,{value:n})}function Mi(n){switch(Bt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Eo(n);return e?16+Mi(e):16;case 5:return 2*n.stringValue.length;case 6:return bt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(r){return(r.values||[]).reduce(((s,i)=>s+Mi(i)),0)})(n.arrayValue);case 10:case 11:return(function(r){let s=0;return Gt(r.fields,((i,a)=>{s+=i.length+Mi(a)})),s})(n.mapValue);default:throw H(13486,{value:n})}}function $f(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Pc(n){return!!n&&"integerValue"in n}function au(n){return!!n&&"arrayValue"in n}function Mf(n){return!!n&&"nullValue"in n}function Ff(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Fi(n){return!!n&&"mapValue"in n}function qp(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[iu])===null||t===void 0?void 0:t.stringValue)===ou}function es(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return Gt(n.mapValue.fields,((t,r)=>e.mapValue.fields[t]=es(r))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=es(n.arrayValue.values[t]);return e}return Object.assign({},n)}function zp(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===jp}var KT={mapValue:{fields:{[iu]:{stringValue:ou},[zn]:{arrayValue:{}}}}};var $e=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let r=0;r<e.length-1;++r)if(t=(t.mapValue.fields||{})[e.get(r)],!Fi(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=es(t)}setAll(e){let t=Me.emptyPath(),r={},s=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,r,s),r={},s=[],t=c.popLast()}a?r[c.lastSegment()]=es(a):s.push(c.lastSegment())}));let i=this.getFieldsMap(t);this.applyChanges(i,r,s)}delete(e){let t=this.field(e.popLast());Fi(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return it(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=t.mapValue.fields[e.get(r)];Fi(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(r)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,r){Gt(t,((s,i)=>e[s]=i));for(let s of r)delete e[s]}clone(){return new n(es(this.value))}};function Gp(n){let e=[];return Gt(n.fields,((t,r)=>{let s=new Me([t]);if(Fi(r)){let i=Gp(r.mapValue).fields;if(i.length===0)e.push(s);else for(let a of i)e.push(s.child(a))}else e.push(s)})),new ze(e)}var We=class n{constructor(e,t,r,s,i,a,c){this.key=e,this.documentType=t,this.version=r,this.readTime=s,this.createTime=i,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,Q.min(),Q.min(),Q.min(),$e.empty(),0)}static newFoundDocument(e,t,r,s){return new n(e,1,t,Q.min(),r,s,0)}static newNoDocument(e,t){return new n(e,2,t,Q.min(),Q.min(),$e.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,Q.min(),Q.min(),$e.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(Q.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=$e.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=$e.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Q.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Hn=class{constructor(e,t){this.position=e,this.inclusive=t}};function Uf(n,e,t){let r=0;for(let s=0;s<n.position.length;s++){let i=e[s],a=n.position[s];if(i.field.isKeyField()?r=G.comparator(G.fromName(a.referenceValue),t.key):r=Gn(a,t.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Bf(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!it(n.position[t],e.position[t]))return!1;return!0}var Wn=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function Bb(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var Wi=class{},me=class n extends Wi{constructor(e,t,r){super(),this.field=e,this.op=t,this.value=r}static create(e,t,r){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,r):new Cc(e,t,r):t==="array-contains"?new Dc(e,r):t==="in"?new Oc(e,r):t==="not-in"?new Lc(e,r):t==="array-contains-any"?new Vc(e,r):new n(e,t,r)}static createKeyFieldInFilter(e,t,r){return t==="in"?new xc(e,r):new Nc(e,r)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Gn(t,this.value)):t!==null&&Bt(this.value)===Bt(t)&&this.matchesComparison(Gn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return H(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Qe=class n extends Wi{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return Kp(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function Kp(n){return n.op==="and"}function Hp(n){return jb(n)&&Kp(n)}function jb(n){for(let e of n.filters)if(e instanceof Qe)return!1;return!0}function kc(n){if(n instanceof me)return n.field.canonicalString()+n.op.toString()+Kn(n.value);if(Hp(n))return n.filters.map((e=>kc(e))).join(",");{let e=n.filters.map((t=>kc(t))).join(",");return`${n.op}(${e})`}}function Wp(n,e){return n instanceof me?(function(r,s){return s instanceof me&&r.op===s.op&&r.field.isEqual(s.field)&&it(r.value,s.value)})(n,e):n instanceof Qe?(function(r,s){return s instanceof Qe&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce(((i,a,c)=>i&&Wp(a,s.filters[c])),!0):!1})(n,e):void H(19439)}function Qp(n){return n instanceof me?(function(t){return`${t.field.canonicalString()} ${t.op} ${Kn(t.value)}`})(n):n instanceof Qe?(function(t){return t.op.toString()+" {"+t.getFilters().map(Qp).join(" ,")+"}"})(n):"Filter"}var Cc=class extends me{constructor(e,t,r){super(e,t,r),this.key=G.fromName(r.referenceValue)}matches(e){let t=G.comparator(e.key,this.key);return this.matchesComparison(t)}},xc=class extends me{constructor(e,t){super(e,"in",t),this.keys=Jp("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},Nc=class extends me{constructor(e,t){super(e,"not-in",t),this.keys=Jp("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function Jp(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((r=>G.fromName(r.referenceValue)))}var Dc=class extends me{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return au(t)&&cs(t.arrayValue,this.value)}},Oc=class extends me{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&cs(this.value.arrayValue,t)}},Lc=class extends me{constructor(e,t){super(e,"not-in",t)}matches(e){if(cs(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!cs(this.value.arrayValue,t)}},Vc=class extends me{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!au(t)||!t.arrayValue.values)&&t.arrayValue.values.some((r=>cs(this.value.arrayValue,r)))}};var $c=class{constructor(e,t=null,r=[],s=[],i=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=a,this.endAt=c,this.Pe=null}};function jf(n,e=null,t=[],r=[],s=null,i=null,a=null){return new $c(n,e,t,r,s,i,a)}function cu(n){let e=W(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((r=>kc(r))).join(","),t+="|ob:",t+=e.orderBy.map((r=>(function(i){return i.field.canonicalString()+i.dir})(r))).join(","),Io(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((r=>Kn(r))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((r=>Kn(r))).join(",")),e.Pe=t}return e.Pe}function lu(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Bb(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Wp(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Bf(n.startAt,e.startAt)&&Bf(n.endAt,e.endAt)}function Mc(n){return G.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var pn=class{constructor(e,t=null,r=[],s=[],i=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=a,this.startAt=c,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function qb(n,e,t,r,s,i,a,c){return new pn(n,e,t,r,s,i,a,c)}function uu(n){return new pn(n)}function qf(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Yp(n){return n.collectionGroup!==null}function ts(n){let e=W(n);if(e.Te===null){e.Te=[];let t=new Set;for(let i of e.explicitOrderBy)e.Te.push(i),t.add(i.field.canonicalString());let r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Ee(Me.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((d=>{d.isInequality()&&(c=c.add(d.field))}))})),c})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.Te.push(new Wn(i,r))})),t.has(Me.keyField().canonicalString())||e.Te.push(new Wn(Me.keyField(),r))}return e.Te}function rt(n){let e=W(n);return e.Ie||(e.Ie=zb(e,ts(n))),e.Ie}function zb(n,e){if(n.limitType==="F")return jf(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((s=>{let i=s.dir==="desc"?"asc":"desc";return new Wn(s.field,i)}));let t=n.endAt?new Hn(n.endAt.position,n.endAt.inclusive):null,r=n.startAt?new Hn(n.startAt.position,n.startAt.inclusive):null;return jf(n.path,n.collectionGroup,e,n.filters,n.limit,t,r)}}function Fc(n,e){let t=n.filters.concat([e]);return new pn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function Uc(n,e,t){return new pn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function To(n,e){return lu(rt(n),rt(e))&&n.limitType===e.limitType}function Xp(n){return`${cu(rt(n))}|lt:${n.limitType}`}function Ln(n){return`Query(target=${(function(t){let r=t.path.canonicalString();return t.collectionGroup!==null&&(r+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(r+=`, filters: [${t.filters.map((s=>Qp(s))).join(", ")}]`),Io(t.limit)||(r+=", limit: "+t.limit),t.orderBy.length>0&&(r+=`, orderBy: [${t.orderBy.map((s=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(s))).join(", ")}]`),t.startAt&&(r+=", startAt: ",r+=t.startAt.inclusive?"b:":"a:",r+=t.startAt.position.map((s=>Kn(s))).join(",")),t.endAt&&(r+=", endAt: ",r+=t.endAt.inclusive?"a:":"b:",r+=t.endAt.position.map((s=>Kn(s))).join(",")),`Target(${r})`})(rt(n))}; limitType=${n.limitType})`}function Ao(n,e){return e.isFoundDocument()&&(function(r,s){let i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):G.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)})(n,e)&&(function(r,s){for(let i of ts(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(r,s){for(let i of r.filters)if(!i.matches(s))return!1;return!0})(n,e)&&(function(r,s){return!(r.startAt&&!(function(a,c,u){let d=Uf(a,c,u);return a.inclusive?d<=0:d<0})(r.startAt,ts(r),s)||r.endAt&&!(function(a,c,u){let d=Uf(a,c,u);return a.inclusive?d>=0:d>0})(r.endAt,ts(r),s))})(n,e)}function Gb(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Zp(n){return(e,t)=>{let r=!1;for(let s of ts(n)){let i=Kb(s,e,t);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function Kb(n,e,t){let r=n.field.isKeyField()?G.comparator(e.key,t.key):(function(i,a,c){let u=a.data.field(i),d=c.data.field(i);return u!==null&&d!==null?Gn(u,d):H(42886)})(n.field,e,t);switch(n.dir){case"asc":return r;case"desc":return-1*r;default:return H(19790,{direction:n.dir})}}var wt=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r!==void 0){for(let[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),r=this.inner[t];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[t]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Gt(this.inner,((t,r)=>{for(let[s,i]of r)e(s,i)}))}isEmpty(){return $p(this.inner)}size(){return this.innerSize}};var Hb=new de(G.comparator);function It(){return Hb}var em=new de(G.comparator);function Zr(...n){let e=em;for(let t of n)e=e.insert(t.key,t);return e}function tm(n){let e=em;return n.forEach(((t,r)=>e=e.insert(t,r.overlayedDocument))),e}function cn(){return ns()}function nm(){return ns()}function ns(){return new wt((n=>n.toString()),((n,e)=>n.isEqual(e)))}var Wb=new de(G.comparator),Qb=new Ee(G.comparator);function Z(...n){let e=Qb;for(let t of n)e=e.add(t);return e}var Jb=new Ee(J);function Yb(){return Jb}function du(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:os(e)?"-0":e}}function rm(n){return{integerValue:""+n}}function Xb(n,e){return Rb(e)?rm(e):du(n,e)}var Qn=class{constructor(){this._=void 0}};function Zb(n,e,t){return n instanceof Jn?(function(s,i){let a={fields:{[Fp]:{stringValue:Mp},[Bp]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&su(i)&&(i=Eo(i)),i&&(a.fields[Up]=i),{mapValue:a}})(t,e):n instanceof mn?im(n,e):n instanceof gn?om(n,e):(function(s,i){let a=sm(s,i),c=zf(a)+zf(s.Ee);return Pc(a)&&Pc(s.Ee)?rm(c):du(s.serializer,c)})(n,e)}function ew(n,e,t){return n instanceof mn?im(n,e):n instanceof gn?om(n,e):t}function sm(n,e){return n instanceof Yn?(function(r){return Pc(r)||(function(i){return!!i&&"doubleValue"in i})(r)})(e)?e:{integerValue:0}:null}var Jn=class extends Qn{},mn=class extends Qn{constructor(e){super(),this.elements=e}};function im(n,e){let t=am(e);for(let r of n.elements)t.some((s=>it(s,r)))||t.push(r);return{arrayValue:{values:t}}}var gn=class extends Qn{constructor(e){super(),this.elements=e}};function om(n,e){let t=am(e);for(let r of n.elements)t=t.filter((s=>!it(s,r)));return{arrayValue:{values:t}}}var Yn=class extends Qn{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function zf(n){return ce(n.integerValue||n.doubleValue)}function am(n){return au(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function tw(n,e){return n.field.isEqual(e.field)&&(function(r,s){return r instanceof mn&&s instanceof mn||r instanceof gn&&s instanceof gn?jn(r.elements,s.elements,it):r instanceof Yn&&s instanceof Yn?it(r.Ee,s.Ee):r instanceof Jn&&s instanceof Jn})(n.transform,e.transform)}var Bc=class{constructor(e,t){this.version=e,this.transformResults=t}},yt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function Ui(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var Xn=class{};function cm(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new ls(n.key,yt.none()):new yn(n.key,n.data,yt.none());{let t=n.data,r=$e.empty(),s=new Ee(Me.comparator);for(let i of e.fields)if(!s.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?r.delete(i):r.set(i,a),s=s.add(i)}return new ot(n.key,r,new ze(s.toArray()),yt.none())}}function nw(n,e,t){n instanceof yn?(function(s,i,a){let c=s.value.clone(),u=Kf(s.fieldTransforms,i,a.transformResults);c.setAll(u),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof ot?(function(s,i,a){if(!Ui(s.precondition,i))return void i.convertToUnknownDocument(a.version);let c=Kf(s.fieldTransforms,i,a.transformResults),u=i.data;u.setAll(lm(s)),u.setAll(c),i.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(n,e,t):(function(s,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function rs(n,e,t,r){return n instanceof yn?(function(i,a,c,u){if(!Ui(i.precondition,a))return c;let d=i.value.clone(),f=Hf(i.fieldTransforms,u,a);return d.setAll(f),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),null})(n,e,t,r):n instanceof ot?(function(i,a,c,u){if(!Ui(i.precondition,a))return c;let d=Hf(i.fieldTransforms,u,a),f=a.data;return f.setAll(lm(i)),f.setAll(d),a.convertToFoundDocument(a.version,f).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((g=>g.field)))})(n,e,t,r):(function(i,a,c){return Ui(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function rw(n,e){let t=null;for(let r of n.fieldTransforms){let s=e.data.field(r.field),i=sm(r.transform,s||null);i!=null&&(t===null&&(t=$e.empty()),t.set(r.field,i))}return t||null}function Gf(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&jn(r,s,((i,a)=>tw(i,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var yn=class extends Xn{constructor(e,t,r,s=[]){super(),this.key=e,this.value=t,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}},ot=class extends Xn{constructor(e,t,r,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function lm(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let r=n.data.field(t);e.set(t,r)}})),e}function Kf(n,e,t){let r=new Map;se(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let s=0;s<t.length;s++){let i=n[s],a=i.transform,c=e.data.field(i.field);r.set(i.field,ew(a,c,t[s]))}return r}function Hf(n,e,t){let r=new Map;for(let s of n){let i=s.transform,a=t.data.field(s.field);r.set(s.field,Zb(i,a,e))}return r}var ls=class extends Xn{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},jc=class extends Xn{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var qc=class{constructor(e,t,r,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,t){let r=t.mutationResults;for(let s=0;s<this.mutations.length;s++){let i=this.mutations[s];i.key.isEqual(e.key)&&nw(i,e,r[s])}}applyToLocalView(e,t){for(let r of this.baseMutations)r.key.isEqual(e.key)&&(t=rs(r,e,t,this.localWriteTime));for(let r of this.mutations)r.key.isEqual(e.key)&&(t=rs(r,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let r=nm();return this.mutations.forEach((s=>{let i=e.get(s.key),a=i.overlayedDocument,c=this.applyToLocalView(a,i.mutatedFields);c=t.has(s.key)?null:c;let u=cm(a,c);u!==null&&r.set(s.key,u),a.isValidDocument()||a.convertToNoDocument(Q.min())})),r}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),Z())}isEqual(e){return this.batchId===e.batchId&&jn(this.mutations,e.mutations,((t,r)=>Gf(t,r)))&&jn(this.baseMutations,e.baseMutations,((t,r)=>Gf(t,r)))}},zc=class n{constructor(e,t,r,s){this.batch=e,this.commitVersion=t,this.mutationResults=r,this.docVersions=s}static from(e,t,r){se(e.mutations.length===r.length,58842,{Ve:e.mutations.length,me:r.length});let s=(function(){return Wb})(),i=e.mutations;for(let a=0;a<i.length;a++)s=s.insert(i[a].key,r[a].version);return new n(e,t,r,s)}};var Gc=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var Kc=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var fe,ee;function sw(n){switch(n){case N.OK:return H(64938);case N.CANCELLED:case N.UNKNOWN:case N.DEADLINE_EXCEEDED:case N.RESOURCE_EXHAUSTED:case N.INTERNAL:case N.UNAVAILABLE:case N.UNAUTHENTICATED:return!1;case N.INVALID_ARGUMENT:case N.NOT_FOUND:case N.ALREADY_EXISTS:case N.PERMISSION_DENIED:case N.FAILED_PRECONDITION:case N.ABORTED:case N.OUT_OF_RANGE:case N.UNIMPLEMENTED:case N.DATA_LOSS:return!0;default:return H(15467,{code:n})}}function um(n){if(n===void 0)return _t("GRPC error has no .code"),N.UNKNOWN;switch(n){case fe.OK:return N.OK;case fe.CANCELLED:return N.CANCELLED;case fe.UNKNOWN:return N.UNKNOWN;case fe.DEADLINE_EXCEEDED:return N.DEADLINE_EXCEEDED;case fe.RESOURCE_EXHAUSTED:return N.RESOURCE_EXHAUSTED;case fe.INTERNAL:return N.INTERNAL;case fe.UNAVAILABLE:return N.UNAVAILABLE;case fe.UNAUTHENTICATED:return N.UNAUTHENTICATED;case fe.INVALID_ARGUMENT:return N.INVALID_ARGUMENT;case fe.NOT_FOUND:return N.NOT_FOUND;case fe.ALREADY_EXISTS:return N.ALREADY_EXISTS;case fe.PERMISSION_DENIED:return N.PERMISSION_DENIED;case fe.FAILED_PRECONDITION:return N.FAILED_PRECONDITION;case fe.ABORTED:return N.ABORTED;case fe.OUT_OF_RANGE:return N.OUT_OF_RANGE;case fe.UNIMPLEMENTED:return N.UNIMPLEMENTED;case fe.DATA_LOSS:return N.DATA_LOSS;default:return H(39323,{code:n})}}(ee=fe||(fe={}))[ee.OK=0]="OK",ee[ee.CANCELLED=1]="CANCELLED",ee[ee.UNKNOWN=2]="UNKNOWN",ee[ee.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ee[ee.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ee[ee.NOT_FOUND=5]="NOT_FOUND",ee[ee.ALREADY_EXISTS=6]="ALREADY_EXISTS",ee[ee.PERMISSION_DENIED=7]="PERMISSION_DENIED",ee[ee.UNAUTHENTICATED=16]="UNAUTHENTICATED",ee[ee.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ee[ee.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ee[ee.ABORTED=10]="ABORTED",ee[ee.OUT_OF_RANGE=11]="OUT_OF_RANGE",ee[ee.UNIMPLEMENTED=12]="UNIMPLEMENTED",ee[ee.INTERNAL=13]="INTERNAL",ee[ee.UNAVAILABLE=14]="UNAVAILABLE",ee[ee.DATA_LOSS=15]="DATA_LOSS";var Wf=null;var iw=new pt([4294967295,4294967295],0);function Qf(n){let e=bp().encode(n),t=new ac;return t.update(e),new Uint8Array(t.digest())}function Jf(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new pt([t,r],0),new pt([s,i],0)]}var Hc=class n{constructor(e,t,r){if(this.bitmap=e,this.padding=t,this.hashCount=r,t<0||t>=8)throw new ln(`Invalid padding: ${t}`);if(r<0)throw new ln(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new ln(`Invalid hash count: ${r}`);if(e.length===0&&t!==0)throw new ln(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=pt.fromNumber(this.fe)}pe(e,t,r){let s=e.add(t.multiply(pt.fromNumber(r)));return s.compare(iw)===1&&(s=new pt([s.getBits(0),s.getBits(1)],0)),s.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=Qf(e),[r,s]=Jf(t);for(let i=0;i<this.hashCount;i++){let a=this.pe(r,s,i);if(!this.ye(a))return!1}return!0}static create(e,t,r){let s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new n(i,s,t);return r.forEach((c=>a.insert(c))),a}insert(e){if(this.fe===0)return;let t=Qf(e),[r,s]=Jf(t);for(let i=0;i<this.hashCount;i++){let a=this.pe(r,s,i);this.we(a)}}we(e){let t=Math.floor(e/8),r=e%8;this.bitmap[t]|=1<<r}},ln=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Qi=class n{constructor(e,t,r,s,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,r){let s=new Map;return s.set(e,us.createSynthesizedTargetChangeForCurrentChange(e,t,r)),new n(Q.min(),s,new de(J),It(),Z())}},us=class n{constructor(e,t,r,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,r){return new n(r,t,Z(),Z(),Z())}};var Fn=class{constructor(e,t,r,s){this.Se=e,this.removedTargetIds=t,this.key=r,this.be=s}},Ji=class{constructor(e,t){this.targetId=e,this.De=t}},Yi=class{constructor(e,t,r=xe.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=r,this.cause=s}},Xi=class{constructor(){this.ve=0,this.Ce=Yf(),this.Fe=xe.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=Z(),t=Z(),r=Z();return this.Ce.forEach(((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:r=r.add(s);break;default:H(38017,{changeType:i})}})),new us(this.Fe,this.Me,e,t,r)}ke(){this.xe=!1,this.Ce=Yf()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,se(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},Wc=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=It(),this.je=Vi(),this.Je=Vi(),this.He=new de(J)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{let r=this.tt(t);switch(e.state){case 0:this.nt(t)&&r.Be(e.resumeToken);break;case 1:r.Ue(),r.Oe||r.ke(),r.Be(e.resumeToken);break;case 2:r.Ue(),r.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(r.Ke(),r.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),r.Be(e.resumeToken));break;default:H(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((r,s)=>{this.nt(s)&&t(s)}))}it(e){let t=e.targetId,r=e.De.count,s=this.st(t);if(s){let i=s.target;if(Mc(i))if(r===0){let a=new G(i.path);this.Xe(t,a,We.newNoDocument(a,Q.min()))}else se(r===1,20013,{expectedCount:r});else{let a=this.ot(t);if(a!==r){let c=this._t(e),u=c?this.ut(c,e,a):1;if(u!==0){this.rt(t);let d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,d)}Wf?.ct((function(f,g,y,S,T){var P,C,O,B,M,$;let X={localCacheCount:f,existenceFilterCount:g.count,databaseId:y.database,projectId:y.projectId},q=g.unchangedNames;return q&&(X.bloomFilter={applied:T===0,hashCount:(P=q?.hashCount)!==null&&P!==void 0?P:0,bitmapLength:(B=(O=(C=q?.bits)===null||C===void 0?void 0:C.bitmap)===null||O===void 0?void 0:O.length)!==null&&B!==void 0?B:0,padding:($=(M=q?.bits)===null||M===void 0?void 0:M.padding)!==null&&$!==void 0?$:0,mightContain:E=>{var v;return(v=S?.mightContain(E))!==null&&v!==void 0&&v}}),X})(a,e.De,this.We.lt(),c,u))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=t,a,c;try{a=bt(r).toUint8Array()}catch(u){if(u instanceof Gi)return Ut("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new Hc(a,s,i)}catch(u){return Ut(u instanceof ln?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.fe===0?null:c}ut(e,t,r){return t.De.count===r-this.ht(e,t.targetId)?0:2}ht(e,t){let r=this.We.getRemoteKeysForTarget(t),s=0;return r.forEach((i=>{let a=this.We.lt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,i,null),s++)})),s}Pt(e){let t=new Map;this.Ge.forEach(((i,a)=>{let c=this.st(a);if(c){if(i.current&&Mc(c.target)){let u=new G(c.target.path);this.Tt(u).has(a)||this.It(a,u)||this.Xe(a,u,We.newNoDocument(u,e))}i.Ne&&(t.set(a,i.Le()),i.ke())}}));let r=Z();this.Je.forEach(((i,a)=>{let c=!0;a.forEachWhile((u=>{let d=this.st(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(r=r.add(i))})),this.ze.forEach(((i,a)=>a.setReadTime(e)));let s=new Qi(e,t,this.He,this.ze,r);return this.ze=It(),this.je=Vi(),this.Je=Vi(),this.He=new de(J),s}Ze(e,t){if(!this.nt(e))return;let r=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,r),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,r){if(!this.nt(e))return;let s=this.tt(e);this.It(e,t)?s.qe(t,1):s.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),r&&(this.ze=this.ze.insert(t,r))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new Xi,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Ee(J),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Ee(J),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||U("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new Xi),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function Vi(){return new de(G.comparator)}function Yf(){return new de(G.comparator)}var ow={asc:"ASCENDING",desc:"DESCENDING"},aw={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},cw={and:"AND",or:"OR"},Qc=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Jc(n,e){return n.useProto3Json||Io(e)?e:{value:e}}function Zi(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function dm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function lw(n,e){return Zi(n,e.toTimestamp())}function st(n){return se(!!n,49232),Q.fromTimestamp((function(t){let r=vt(t);return new ye(r.seconds,r.nanos)})(n))}function hu(n,e){return Yc(n,e).canonicalString()}function Yc(n,e){let t=(function(s){return new le(["projects",s.projectId,"databases",s.database])})(n).child("documents");return e===void 0?t:t.child(e)}function hm(n){let e=le.fromString(n);return se(ym(e),10190,{key:e.toString()}),e}function Xc(n,e){return hu(n.databaseId,e.path)}function fc(n,e){let t=hm(e);if(t.get(1)!==n.databaseId.projectId)throw new F(N.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new F(N.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new G(pm(t))}function fm(n,e){return hu(n.databaseId,e)}function uw(n){let e=hm(n);return e.length===4?le.emptyPath():pm(e)}function Zc(n){return new le(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function pm(n){return se(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Xf(n,e,t){return{name:Xc(n,e),fields:t.value.mapValue.fields}}function dw(n,e){let t;if("targetChange"in e){e.targetChange;let r=(function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:H(39313,{state:d})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(d,f){return d.useProto3Json?(se(f===void 0||typeof f=="string",58123),xe.fromBase64String(f||"")):(se(f===void 0||f instanceof Buffer||f instanceof Uint8Array,16193),xe.fromUint8Array(f||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(d){let f=d.code===void 0?N.UNKNOWN:um(d.code);return new F(f,d.message||"")})(a);t=new Yi(r,s,i,c||null)}else if("documentChange"in e){e.documentChange;let r=e.documentChange;r.document,r.document.name,r.document.updateTime;let s=fc(n,r.document.name),i=st(r.document.updateTime),a=r.document.createTime?st(r.document.createTime):Q.min(),c=new $e({mapValue:{fields:r.document.fields}}),u=We.newFoundDocument(s,i,a,c),d=r.targetIds||[],f=r.removedTargetIds||[];t=new Fn(d,f,u.key,u)}else if("documentDelete"in e){e.documentDelete;let r=e.documentDelete;r.document;let s=fc(n,r.document),i=r.readTime?st(r.readTime):Q.min(),a=We.newNoDocument(s,i),c=r.removedTargetIds||[];t=new Fn([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let r=e.documentRemove;r.document;let s=fc(n,r.document),i=r.removedTargetIds||[];t=new Fn([],i,s,null)}else{if(!("filter"in e))return H(11601,{At:e});{e.filter;let r=e.filter;r.targetId;let{count:s=0,unchangedNames:i}=r,a=new Kc(s,i),c=r.targetId;t=new Ji(c,a)}}return t}function hw(n,e){let t;if(e instanceof yn)t={update:Xf(n,e.key,e.value)};else if(e instanceof ls)t={delete:Xc(n,e.key)};else if(e instanceof ot)t={update:Xf(n,e.key,e.data),updateMask:ww(e.fieldMask)};else{if(!(e instanceof jc))return H(16599,{Rt:e.type});t={verify:Xc(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((r=>(function(i,a){let c=a.transform;if(c instanceof Jn)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof mn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof gn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof Yn)return{fieldPath:a.field.canonicalString(),increment:c.Ee};throw H(20930,{transform:a.transform})})(0,r)))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:lw(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:H(27497)})(n,e.precondition)),t}function fw(n,e){return n&&n.length>0?(se(e!==void 0,14353),n.map((t=>(function(s,i){let a=s.updateTime?st(s.updateTime):st(i);return a.isEqual(Q.min())&&(a=st(i)),new Bc(a,s.transformResults||[])})(t,e)))):[]}function pw(n,e){return{documents:[fm(n,e.path)]}}function mw(n,e){let t={structuredQuery:{}},r=e.path,s;e.collectionGroup!==null?(s=r,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),t.structuredQuery.from=[{collectionId:r.lastSegment()}]),t.parent=fm(n,s);let i=(function(d){if(d.length!==0)return gm(Qe.create(d,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(d){if(d.length!==0)return d.map((f=>(function(y){return{field:Vn(y.field),direction:_w(y.dir)}})(f)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=Jc(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(d){return{before:d.inclusive,values:d.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(d){return{before:!d.inclusive,values:d.position}})(e.endAt)),{Vt:t,parent:s}}function gw(n){let e=uw(n.parent),t=n.structuredQuery,r=t.from?t.from.length:0,s=null;if(r>0){se(r===1,65062);let f=t.from[0];f.allDescendants?s=f.collectionId:e=e.child(f.collectionId)}let i=[];t.where&&(i=(function(g){let y=mm(g);return y instanceof Qe&&Hp(y)?y.getFilters():[y]})(t.where));let a=[];t.orderBy&&(a=(function(g){return g.map((y=>(function(T){return new Wn($n(T.field),(function(C){switch(C){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(T.direction))})(y)))})(t.orderBy));let c=null;t.limit&&(c=(function(g){let y;return y=typeof g=="object"?g.value:g,Io(y)?null:y})(t.limit));let u=null;t.startAt&&(u=(function(g){let y=!!g.before,S=g.values||[];return new Hn(S,y)})(t.startAt));let d=null;return t.endAt&&(d=(function(g){let y=!g.before,S=g.values||[];return new Hn(S,y)})(t.endAt)),qb(e,s,a,i,c,"F",u,d)}function yw(n,e){let t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return H(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function mm(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let r=$n(t.unaryFilter.field);return me.create(r,"==",{doubleValue:NaN});case"IS_NULL":let s=$n(t.unaryFilter.field);return me.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=$n(t.unaryFilter.field);return me.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=$n(t.unaryFilter.field);return me.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return H(61313);default:return H(60726)}})(n):n.fieldFilter!==void 0?(function(t){return me.create($n(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return H(58110);default:return H(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Qe.create(t.compositeFilter.filters.map((r=>mm(r))),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return H(1026)}})(t.compositeFilter.op))})(n):H(30097,{filter:n})}function _w(n){return ow[n]}function vw(n){return aw[n]}function bw(n){return cw[n]}function Vn(n){return{fieldPath:n.canonicalString()}}function $n(n){return Me.fromServerFormat(n.fieldPath)}function gm(n){return n instanceof me?(function(t){if(t.op==="=="){if(Ff(t.value))return{unaryFilter:{field:Vn(t.field),op:"IS_NAN"}};if(Mf(t.value))return{unaryFilter:{field:Vn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Ff(t.value))return{unaryFilter:{field:Vn(t.field),op:"IS_NOT_NAN"}};if(Mf(t.value))return{unaryFilter:{field:Vn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Vn(t.field),op:vw(t.op),value:t.value}}})(n):n instanceof Qe?(function(t){let r=t.getFilters().map((s=>gm(s)));return r.length===1?r[0]:{compositeFilter:{op:bw(t.op),filters:r}}})(n):H(54877,{filter:n})}function ww(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function ym(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var ds=class n{constructor(e,t,r,s,i=Q.min(),a=Q.min(),c=xe.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var el=class{constructor(e){this.gt=e}};function Iw(n){let e=gw({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?Uc(e,e.limit,"L"):e}var eo=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(ce(e.integerValue));else if("doubleValue"in e){let r=ce(e.doubleValue);isNaN(r)?this.Ct(t,13):(this.Ct(t,15),os(r)?t.Ft(0):t.Ft(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ct(t,20),typeof r=="string"&&(r=vt(r)),t.Mt(`${r.seconds||""}`),t.Ft(r.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(bt(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let r=e.geoPointValue;this.Ct(t,45),t.Ft(r.latitude||0),t.Ft(r.longitude||0)}else"mapValue"in e?zp(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):qp(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):H(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let r=e.fields||{};this.Ct(t,55);for(let s of Object.keys(r))this.xt(s,t),this.Dt(r[s],t)}Lt(e,t){var r,s;let i=e.fields||{};this.Ct(t,53);let a=zn,c=((s=(r=i[a].arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.length)||0;this.Ct(t,15),t.Ft(ce(c)),this.xt(a,t),this.Dt(i[a],t)}qt(e,t){let r=e.values||[];this.Ct(t,50);for(let s of r)this.Dt(s,t)}Bt(e,t){this.Ct(t,37),G.fromName(e).path.forEach((r=>{this.Ct(t,60),this.$t(r,t)}))}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};eo.Ut=new eo;var tl=class{constructor(){this.Dn=new nl}addToCollectionParentIndex(e,t){return this.Dn.add(t),D.resolve()}getCollectionParents(e,t){return D.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return D.resolve()}deleteFieldIndex(e,t){return D.resolve()}deleteAllFieldIndexes(e){return D.resolve()}createTargetIndexes(e,t){return D.resolve()}getDocumentsMatchingTarget(e,t){return D.resolve(null)}getIndexType(e,t){return D.resolve(0)}getFieldIndexes(e,t){return D.resolve([])}getNextCollectionGroupToUpdate(e){return D.resolve(null)}getMinOffset(e,t){return D.resolve(fn.min())}getMinOffsetFromCollectionGroup(e,t){return D.resolve(fn.min())}updateCollectionGroup(e,t,r){return D.resolve()}updateIndexEntries(e,t){return D.resolve()}},nl=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),r=e.popLast(),s=this.index[t]||new Ee(le.comparator),i=!s.has(r);return this.index[t]=s.add(r),i}has(e){let t=e.lastSegment(),r=e.popLast(),s=this.index[t];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Ee(le.comparator)).toArray()}};var HT=new Uint8Array(0);var Zf={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},_m=41943040,qe=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=r}};qe.DEFAULT_COLLECTION_PERCENTILE=10,qe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,qe.DEFAULT=new qe(_m,qe.DEFAULT_COLLECTION_PERCENTILE,qe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),qe.DISABLED=new qe(-1,0,0);var hs=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var ep="LruGarbageCollector",Ew=1048576;function tp([n,e],[t,r]){let s=J(n,t);return s===0?J(e,r):s}var rl=class{constructor(e){this.Tr=e,this.buffer=new Ee(tp),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let r=this.buffer.last();tp(t,r)<0&&(this.buffer=this.buffer.delete(r).add(t))}}get maxValue(){return this.buffer.last()[0]}},sl=class{constructor(e,t,r){this.garbageCollector=e,this.asyncQueue=t,this.localStore=r,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){U(ep,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){or(t)?U(ep,"Ignoring IndexedDB error during garbage collection: ",t):await ir(t)}await this.Rr(3e5)}))}},il=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((r=>Math.floor(t/100*r)))}nthSequenceNumber(e,t){if(t===0)return D.resolve(qn.ue);let r=new rl(t);return this.Vr.forEachTarget(e,(s=>r.Er(s.sequenceNumber))).next((()=>this.Vr.gr(e,(s=>r.Er(s))))).next((()=>r.maxValue))}removeTargets(e,t,r){return this.Vr.removeTargets(e,t,r)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(U("LruGarbageCollector","Garbage collection skipped; disabled"),D.resolve(Zf)):this.getCacheSize(e).next((r=>r<this.params.cacheSizeCollectionThreshold?(U("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Zf):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let r,s,i,a,c,u,d,f=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(U("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),s=this.params.maximumSequenceNumbersToCollect):s=g,a=Date.now(),this.nthSequenceNumber(e,s)))).next((g=>(r=g,c=Date.now(),this.removeTargets(e,r,t)))).next((g=>(i=g,u=Date.now(),this.removeOrphanedDocuments(e,r)))).next((g=>(d=Date.now(),On()<=Y.DEBUG&&U("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-f}ms
	Determined least recently used ${s} in `+(c-a)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${g} documents in `+(d-u)+`ms
Total Duration: ${d-f}ms`),D.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:g}))))}};function Tw(n,e){return new il(n,e)}var ol=class{constructor(){this.changes=new wt((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,We.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let r=this.changes.get(t);return r!==void 0?D.resolve(r):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var al=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var cl=class{constructor(e,t,r,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,t){let r=null;return this.documentOverlayCache.getOverlay(e,t).next((s=>(r=s,this.remoteDocumentCache.getEntry(e,t)))).next((s=>(r!==null&&rs(r.mutation,s,ze.empty(),ye.now()),s)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.getLocalViewOfDocuments(e,r,Z()).next((()=>r))))}getLocalViewOfDocuments(e,t,r=Z()){let s=cn();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,r).next((i=>{let a=Zr();return i.forEach(((c,u)=>{a=a.insert(c,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let r=cn();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,Z())))}populateOverlays(e,t,r){let s=[];return r.forEach((i=>{t.has(i)||s.push(i)})),this.documentOverlayCache.getOverlays(e,s).next((i=>{i.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,r,s){let i=It(),a=ns(),c=(function(){return ns()})();return t.forEach(((u,d)=>{let f=r.get(d.key);s.has(d.key)&&(f===void 0||f.mutation instanceof ot)?i=i.insert(d.key,d):f!==void 0?(a.set(d.key,f.mutation.getFieldMask()),rs(f.mutation,d,f.mutation.getFieldMask(),ye.now())):a.set(d.key,ze.empty())})),this.recalculateAndSaveOverlays(e,i).next((u=>(u.forEach(((d,f)=>a.set(d,f))),t.forEach(((d,f)=>{var g;return c.set(d,new al(f,(g=a.get(d))!==null&&g!==void 0?g:null))})),c)))}recalculateAndSaveOverlays(e,t){let r=ns(),s=new de(((a,c)=>a-c)),i=Z();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((u=>{let d=t.get(u);if(d===null)return;let f=r.get(u)||ze.empty();f=c.applyToLocalView(d,f),r.set(u,f);let g=(s.get(c.batchId)||Z()).add(u);s=s.insert(c.batchId,g)}))})).next((()=>{let a=[],c=s.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),d=u.key,f=u.value,g=nm();f.forEach((y=>{if(!i.has(y)){let S=cm(t.get(y),r.get(y));S!==null&&g.set(y,S),i=i.add(y)}})),a.push(this.documentOverlayCache.saveOverlays(e,d,g))}return D.waitFor(a)})).next((()=>r))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((r=>this.recalculateAndSaveOverlays(e,r)))}getDocumentsMatchingQuery(e,t,r,s){return(function(a){return G.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Yp(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,r,s):this.getDocumentsMatchingCollectionQuery(e,t,r,s)}getNextDocuments(e,t,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,r,s).next((i=>{let a=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,r.largestBatchId,s-i.size):D.resolve(cn()),c=is,u=i;return a.next((d=>D.forEach(d,((f,g)=>(c<g.largestBatchId&&(c=g.largestBatchId),i.get(f)?D.resolve():this.remoteDocumentCache.getEntry(e,f).next((y=>{u=u.insert(f,y)}))))).next((()=>this.populateOverlays(e,d,i))).next((()=>this.computeViews(e,u,d,Z()))).next((f=>({batchId:c,changes:tm(f)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new G(t)).next((r=>{let s=Zr();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s}))}getDocumentsMatchingCollectionGroupQuery(e,t,r,s){let i=t.collectionGroup,a=Zr();return this.indexManager.getCollectionParents(e,i).next((c=>D.forEach(c,(u=>{let d=(function(g,y){return new pn(y,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next((f=>{f.forEach(((g,y)=>{a=a.insert(g,y)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,r.largestBatchId).next((a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,r,i,s)))).next((a=>{i.forEach(((u,d)=>{let f=d.getKey();a.get(f)===null&&(a=a.insert(f,We.newInvalidDocument(f)))}));let c=Zr();return a.forEach(((u,d)=>{let f=i.get(u);f!==void 0&&rs(f.mutation,d,ze.empty(),ye.now()),Ao(t,d)&&(c=c.insert(u,d))})),c}))}};var ll=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return D.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:st(s.createTime)}})(t)),D.resolve()}getNamedQuery(e,t){return D.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(s){return{name:s.name,query:Iw(s.bundledQuery),readTime:st(s.readTime)}})(t)),D.resolve()}};var ul=class{constructor(){this.overlays=new de(G.comparator),this.kr=new Map}getOverlay(e,t){return D.resolve(this.overlays.get(t))}getOverlays(e,t){let r=cn();return D.forEach(t,(s=>this.getOverlay(e,s).next((i=>{i!==null&&r.set(s,i)})))).next((()=>r))}saveOverlays(e,t,r){return r.forEach(((s,i)=>{this.wt(e,t,i)})),D.resolve()}removeOverlaysForBatchId(e,t,r){let s=this.kr.get(r);return s!==void 0&&(s.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(r)),D.resolve()}getOverlaysForCollection(e,t,r){let s=cn(),i=t.length+1,a=new G(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,d=u.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&u.largestBatchId>r&&s.set(u.getKey(),u)}return D.resolve(s)}getOverlaysForCollectionGroup(e,t,r,s){let i=new de(((d,f)=>d-f)),a=this.overlays.getIterator();for(;a.hasNext();){let d=a.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>r){let f=i.get(d.largestBatchId);f===null&&(f=cn(),i=i.insert(d.largestBatchId,f)),f.set(d.getKey(),d)}}let c=cn(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((d,f)=>c.set(d,f))),!(c.size()>=s)););return D.resolve(c)}wt(e,t,r){let s=this.overlays.get(r.key);if(s!==null){let a=this.kr.get(s.largestBatchId).delete(r.key);this.kr.set(s.largestBatchId,a)}this.overlays=this.overlays.insert(r.key,new Gc(t,r));let i=this.kr.get(t);i===void 0&&(i=Z(),this.kr.set(t,i)),this.kr.set(t,i.add(r.key))}};var dl=class{constructor(){this.sessionToken=xe.EMPTY_BYTE_STRING}getSessionToken(e){return D.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,D.resolve()}};var fs=class{constructor(){this.qr=new Ee(pe.Qr),this.$r=new Ee(pe.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let r=new pe(e,t);this.qr=this.qr.add(r),this.$r=this.$r.add(r)}Kr(e,t){e.forEach((r=>this.addReference(r,t)))}removeReference(e,t){this.Wr(new pe(e,t))}Gr(e,t){e.forEach((r=>this.removeReference(r,t)))}zr(e){let t=new G(new le([])),r=new pe(t,e),s=new pe(t,e+1),i=[];return this.$r.forEachInRange([r,s],(a=>{this.Wr(a),i.push(a.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new G(new le([])),r=new pe(t,e),s=new pe(t,e+1),i=Z();return this.$r.forEachInRange([r,s],(a=>{i=i.add(a.key)})),i}containsKey(e){let t=new pe(e,0),r=this.qr.firstAfterOrEqual(t);return r!==null&&e.isEqual(r.key)}},pe=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return G.comparator(e.key,t.key)||J(e.Hr,t.Hr)}static Ur(e,t){return J(e.Hr,t.Hr)||G.comparator(e.key,t.key)}};var hl=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Ee(pe.Qr)}checkEmpty(e){return D.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,r,s){let i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new qc(i,t,r,s);this.mutationQueue.push(a);for(let c of s)this.Yr=this.Yr.add(new pe(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return D.resolve(a)}lookupMutationBatch(e,t){return D.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let r=t+1,s=this.Xr(r),i=s<0?0:s;return D.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return D.resolve(this.mutationQueue.length===0?ru:this.er-1)}getAllMutationBatches(e){return D.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let r=new pe(t,0),s=new pe(t,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([r,s],(a=>{let c=this.Zr(a.Hr);i.push(c)})),D.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let r=new Ee(J);return t.forEach((s=>{let i=new pe(s,0),a=new pe(s,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,a],(c=>{r=r.add(c.Hr)}))})),D.resolve(this.ei(r))}getAllMutationBatchesAffectingQuery(e,t){let r=t.path,s=r.length+1,i=r;G.isDocumentKey(i)||(i=i.child(""));let a=new pe(new G(i),0),c=new Ee(J);return this.Yr.forEachWhile((u=>{let d=u.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(c=c.add(u.Hr)),!0)}),a),D.resolve(this.ei(c))}ei(e){let t=[];return e.forEach((r=>{let s=this.Zr(r);s!==null&&t.push(s)})),t}removeMutationBatch(e,t){se(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Yr;return D.forEach(t.mutations,(s=>{let i=new pe(s.key,t.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)})).next((()=>{this.Yr=r}))}rr(e){}containsKey(e,t){let r=new pe(t,0),s=this.Yr.firstAfterOrEqual(r);return D.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,D.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var fl=class{constructor(e){this.ni=e,this.docs=(function(){return new de(G.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let r=t.key,s=this.docs.get(r),i=s?s.size:0,a=this.ni(t);return this.docs=this.docs.insert(r,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let r=this.docs.get(t);return D.resolve(r?r.document.mutableCopy():We.newInvalidDocument(t))}getEntries(e,t){let r=It();return t.forEach((s=>{let i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():We.newInvalidDocument(s))})),D.resolve(r)}getDocumentsMatchingQuery(e,t,r,s){let i=It(),a=t.path,c=new G(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:d,value:{document:f}}=u.getNext();if(!a.isPrefixOf(d.path))break;d.path.length>a.length+1||Tb(Eb(f),r)<=0||(s.has(f.key)||Ao(t,f))&&(i=i.insert(f.key,f.mutableCopy()))}return D.resolve(i)}getAllFromCollectionGroup(e,t,r,s){H(9500)}ri(e,t){return D.forEach(this.docs,(r=>t(r)))}newChangeBuffer(e){return new pl(this)}getSize(e){return D.resolve(this.size)}},pl=class extends ol{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach(((r,s)=>{s.isValidDocument()?t.push(this.Or.addEntry(e,s)):this.Or.removeEntry(r)})),D.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var ml=class{constructor(e){this.persistence=e,this.ii=new wt((t=>cu(t)),lu),this.lastRemoteSnapshotVersion=Q.min(),this.highestTargetId=0,this.si=0,this.oi=new fs,this.targetCount=0,this._i=hs.ar()}forEachTarget(e,t){return this.ii.forEach(((r,s)=>t(s))),D.resolve()}getLastRemoteSnapshotVersion(e){return D.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return D.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),D.resolve(this.highestTargetId)}setTargetsMetadata(e,t,r){return r&&(this.lastRemoteSnapshotVersion=r),t>this.si&&(this.si=t),D.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new hs(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,D.resolve()}updateTargetData(e,t){return this.hr(t),D.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,D.resolve()}removeTargets(e,t,r){let s=0,i=[];return this.ii.forEach(((a,c)=>{c.sequenceNumber<=t&&r.get(c.targetId)===null&&(this.ii.delete(a),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),s++)})),D.waitFor(i).next((()=>s))}getTargetCount(e){return D.resolve(this.targetCount)}getTargetData(e,t){let r=this.ii.get(t)||null;return D.resolve(r)}addMatchingKeys(e,t,r){return this.oi.Kr(t,r),D.resolve()}removeMatchingKeys(e,t,r){this.oi.Gr(t,r);let s=this.persistence.referenceDelegate,i=[];return s&&t.forEach((a=>{i.push(s.markPotentiallyOrphaned(e,a))})),D.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),D.resolve()}getMatchingKeysForTargetId(e,t){let r=this.oi.Jr(t);return D.resolve(r)}containsKey(e,t){return D.resolve(this.oi.containsKey(t))}};var to=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new qn(0),this.ci=!1,this.ci=!0,this.li=new dl,this.referenceDelegate=e(this),this.hi=new ml(this),this.indexManager=new tl,this.remoteDocumentCache=(function(s){return new fl(s)})((r=>this.referenceDelegate.Pi(r))),this.serializer=new el(t),this.Ti=new ll(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new ul,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let r=this.ai[e.toKey()];return r||(r=new hl(t,this.referenceDelegate),this.ai[e.toKey()]=r),r}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,r){U("MemoryPersistence","Starting transaction:",e);let s=new gl(this.ui.next());return this.referenceDelegate.Ii(),r(s).next((i=>this.referenceDelegate.di(s).next((()=>i)))).toPromise().then((i=>(s.raiseOnCommittedEvent(),i)))}Ei(e,t){return D.or(Object.values(this.ai).map((r=>()=>r.containsKey(e,t))))}},gl=class extends Ac{constructor(e){super(),this.currentSequenceNumber=e}},yl=class n{constructor(e){this.persistence=e,this.Ai=new fs,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw H(60996)}addReference(e,t,r){return this.Ai.addReference(r,t),this.mi.delete(r.toString()),D.resolve()}removeReference(e,t,r){return this.Ai.removeReference(r,t),this.mi.add(r.toString()),D.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),D.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((s=>this.mi.add(s.toString())));let r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,t.targetId).next((s=>{s.forEach((i=>this.mi.add(i.toString())))})).next((()=>r.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return D.forEach(this.mi,(r=>{let s=G.fromPath(r);return this.fi(e,s).next((i=>{i||t.removeEntry(s,Q.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((r=>{r?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return D.or([()=>D.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},no=class n{constructor(e,t){this.persistence=e,this.gi=new wt((r=>Pb(r.path)),((r,s)=>r.isEqual(s))),this.garbageCollector=Tw(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return D.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((r=>t.next((s=>r+s))))}yr(e){let t=0;return this.gr(e,(r=>{t++})).next((()=>t))}gr(e,t){return D.forEach(this.gi,((r,s)=>this.Sr(e,r,s).next((i=>i?D.resolve():t(s)))))}removeTargets(e,t,r){return this.persistence.getTargetCache().removeTargets(e,t,r)}removeOrphanedDocuments(e,t){let r=0,s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ri(e,(a=>this.Sr(e,a,t).next((c=>{c||(r++,i.removeEntry(a,Q.min()))})))).next((()=>i.apply(e))).next((()=>r))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),D.resolve()}removeTarget(e,t){let r=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),D.resolve()}removeReference(e,t,r){return this.gi.set(r,e.currentSequenceNumber),D.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),D.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Mi(e.data.value)),t}Sr(e,t,r){return D.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let s=this.gi.get(t);return D.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var _l=class n{constructor(e,t,r,s){this.targetId=e,this.fromCache=t,this.Is=r,this.ds=s}static Es(e,t){let r=Z(),s=Z();for(let i of t.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new n(e,t.fromCache,r,s)}};var vl=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var bl=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return oh()?8:Sb(be())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,r,s){let i={result:null};return this.ps(e,t).next((a=>{i.result=a})).next((()=>{if(!i.result)return this.ys(e,t,s,r).next((a=>{i.result=a}))})).next((()=>{if(i.result)return;let a=new vl;return this.ws(e,t,a).next((c=>{if(i.result=c,this.Rs)return this.Ss(e,t,a,c.size)}))})).next((()=>i.result))}Ss(e,t,r,s){return r.documentReadCount<this.Vs?(On()<=Y.DEBUG&&U("QueryEngine","SDK will not create cache indexes for query:",Ln(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),D.resolve()):(On()<=Y.DEBUG&&U("QueryEngine","Query:",Ln(t),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.fs*s?(On()<=Y.DEBUG&&U("QueryEngine","The SDK decides to create cache indexes for query:",Ln(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,rt(t))):D.resolve())}ps(e,t){if(qf(t))return D.resolve(null);let r=rt(t);return this.indexManager.getIndexType(e,r).next((s=>s===0?null:(t.limit!==null&&s===1&&(t=Uc(t,null,"F"),r=rt(t)),this.indexManager.getDocumentsMatchingTarget(e,r).next((i=>{let a=Z(...i);return this.gs.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,r).next((u=>{let d=this.bs(t,c);return this.Ds(t,d,a,u.readTime)?this.ps(e,Uc(t,null,"F")):this.vs(e,d,t,u)}))))})))))}ys(e,t,r,s){return qf(t)||s.isEqual(Q.min())?D.resolve(null):this.gs.getDocuments(e,r).next((i=>{let a=this.bs(t,i);return this.Ds(t,a,r,s)?D.resolve(null):(On()<=Y.DEBUG&&U("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Ln(t)),this.vs(e,a,t,Ib(s,is)).next((c=>c)))}))}bs(e,t){let r=new Ee(Zp(e));return t.forEach(((s,i)=>{Ao(e,i)&&(r=r.add(i))})),r}Ds(e,t,r,s){if(e.limit===null)return!1;if(r.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}ws(e,t,r){return On()<=Y.DEBUG&&U("QueryEngine","Using full collection scan to execute query:",Ln(t)),this.gs.getDocumentsMatchingQuery(e,t,fn.min(),r)}vs(e,t,r,s){return this.gs.getDocumentsMatchingQuery(e,r,s).next((i=>(t.forEach((a=>{i=i.insert(a.key,a)})),i)))}};var fu="LocalStore",Aw=3e8,wl=class{constructor(e,t,r,s){this.persistence=e,this.Cs=t,this.serializer=s,this.Fs=new de(J),this.Ms=new wt((i=>cu(i)),lu),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(r)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new cl(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}};function Sw(n,e,t,r){return new wl(n,e,t,r)}async function vm(n,e){let t=W(n);return await t.persistence.runTransaction("Handle user change","readonly",(r=>{let s;return t.mutationQueue.getAllMutationBatches(r).next((i=>(s=i,t.Ns(e),t.mutationQueue.getAllMutationBatches(r)))).next((i=>{let a=[],c=[],u=Z();for(let d of s){a.push(d.batchId);for(let f of d.mutations)u=u.add(f.key)}for(let d of i){c.push(d.batchId);for(let f of d.mutations)u=u.add(f.key)}return t.localDocuments.getDocuments(r,u).next((d=>({Bs:d,removedBatchIds:a,addedBatchIds:c})))}))}))}function Rw(n,e){let t=W(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(r=>{let s=e.batch.keys(),i=t.Os.newChangeBuffer({trackRemovals:!0});return(function(c,u,d,f){let g=d.batch,y=g.keys(),S=D.resolve();return y.forEach((T=>{S=S.next((()=>f.getEntry(u,T))).next((P=>{let C=d.docVersions.get(T);se(C!==null,48541),P.version.compareTo(C)<0&&(g.applyToRemoteDocument(P,d),P.isValidDocument()&&(P.setReadTime(d.commitVersion),f.addEntry(P)))}))})),S.next((()=>c.mutationQueue.removeMutationBatch(u,g)))})(t,r,e,i).next((()=>i.apply(r))).next((()=>t.mutationQueue.performConsistencyCheck(r))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,(function(c){let u=Z();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(u=u.add(c.batch.mutations[d].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(r,s)))}))}function bm(n){let e=W(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function Pw(n,e){let t=W(n),r=e.snapshotVersion,s=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{let a=t.Os.newChangeBuffer({trackRemovals:!0});s=t.Fs;let c=[];e.targetChanges.forEach(((f,g)=>{let y=s.get(g);if(!y)return;c.push(t.hi.removeMatchingKeys(i,f.removedDocuments,g).next((()=>t.hi.addMatchingKeys(i,f.addedDocuments,g))));let S=y.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(g)!==null?S=S.withResumeToken(xe.EMPTY_BYTE_STRING,Q.min()).withLastLimboFreeSnapshotVersion(Q.min()):f.resumeToken.approximateByteSize()>0&&(S=S.withResumeToken(f.resumeToken,r)),s=s.insert(g,S),(function(P,C,O){return P.resumeToken.approximateByteSize()===0||C.snapshotVersion.toMicroseconds()-P.snapshotVersion.toMicroseconds()>=Aw?!0:O.addedDocuments.size+O.modifiedDocuments.size+O.removedDocuments.size>0})(y,S,f)&&c.push(t.hi.updateTargetData(i,S))}));let u=It(),d=Z();if(e.documentUpdates.forEach((f=>{e.resolvedLimboDocuments.has(f)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,f))})),c.push(kw(i,a,e.documentUpdates).next((f=>{u=f.Ls,d=f.ks}))),!r.isEqual(Q.min())){let f=t.hi.getLastRemoteSnapshotVersion(i).next((g=>t.hi.setTargetsMetadata(i,i.currentSequenceNumber,r)));c.push(f)}return D.waitFor(c).next((()=>a.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,u,d))).next((()=>u))})).then((i=>(t.Fs=s,i)))}function kw(n,e,t){let r=Z(),s=Z();return t.forEach((i=>r=r.add(i))),e.getEntries(n,r).next((i=>{let a=It();return t.forEach(((c,u)=>{let d=i.get(c);u.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(c)),u.isNoDocument()&&u.version.isEqual(Q.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):U(fu,"Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",u.version)})),{Ls:a,ks:s}}))}function Cw(n,e){let t=W(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(r=>(e===void 0&&(e=ru),t.mutationQueue.getNextMutationBatchAfterBatchId(r,e))))}function xw(n,e){let t=W(n);return t.persistence.runTransaction("Allocate target","readwrite",(r=>{let s;return t.hi.getTargetData(r,e).next((i=>i?(s=i,D.resolve(s)):t.hi.allocateTargetId(r).next((a=>(s=new ds(e,a,"TargetPurposeListen",r.currentSequenceNumber),t.hi.addTargetData(r,s).next((()=>s)))))))})).then((r=>{let s=t.Fs.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(r.targetId,r),t.Ms.set(e,r.targetId)),r}))}async function Il(n,e,t){let r=W(n),s=r.Fs.get(e),i=t?"readwrite":"readwrite-primary";try{t||await r.persistence.runTransaction("Release target",i,(a=>r.persistence.referenceDelegate.removeTarget(a,s)))}catch(a){if(!or(a))throw a;U(fu,`Failed to update sequence numbers for target ${e}: ${a}`)}r.Fs=r.Fs.remove(e),r.Ms.delete(s.target)}function np(n,e,t){let r=W(n),s=Q.min(),i=Z();return r.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,d,f){let g=W(u),y=g.Ms.get(f);return y!==void 0?D.resolve(g.Fs.get(y)):g.hi.getTargetData(d,f)})(r,a,rt(e)).next((c=>{if(c)return s=c.lastLimboFreeSnapshotVersion,r.hi.getMatchingKeysForTargetId(a,c.targetId).next((u=>{i=u}))})).next((()=>r.Cs.getDocumentsMatchingQuery(a,e,t?s:Q.min(),t?i:Z()))).next((c=>(Nw(r,Gb(e),c),{documents:c,qs:i})))))}function Nw(n,e,t){let r=n.xs.get(e)||Q.min();t.forEach(((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)})),n.xs.set(e,r)}var ro=class{constructor(){this.activeTargetIds=Yb()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var El=class{constructor(){this.Fo=new ro,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,r){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,r){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new ro,Promise.resolve()}handleUserChange(e,t,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var Tl=class{xo(e){}shutdown(){}};var rp="ConnectivityMonitor",so=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){U(rp,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){U(rp,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var $i=null;function Al(){return $i===null?$i=(function(){return 268435456+Math.round(2147483648*Math.random())})():$i++,"0x"+$i.toString(16)}var pc="RestConnection",Dw={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Sl=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${r}/databases/${s}`,this.Ko=this.databaseId.database===Ki?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Wo(e,t,r,s,i){let a=Al(),c=this.Go(e,t.toUriEncodedString());U(pc,`Sending RPC '${e}' ${a}:`,c,r);let u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,s,i);let{host:d}=new URL(c),f=Pt(d);return this.jo(e,c,u,r,f).then((g=>(U(pc,`Received RPC '${e}' ${a}: `,g),g)),(g=>{throw Ut(pc,`RPC '${e}' ${a} failed with error: `,g,"url: ",c,"request:",r),g}))}Jo(e,t,r,s,i,a){return this.Wo(e,t,r,s,i)}zo(e,t,r){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+sr})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((s,i)=>e[i]=s)),r&&r.headers.forEach(((s,i)=>e[i]=s))}Go(e,t){let r=Dw[e];return`${this.$o}/v1/${t}:${r}`}terminate(){}};var Rl=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var Ce="WebChannelConnection",Pl=class extends Sl{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,r,s,i){let a=Al();return new Promise(((c,u)=>{let d=new cc;d.setWithCredentials(!0),d.listenOnce(lc.COMPLETE,(()=>{try{switch(d.getLastErrorCode()){case Xr.NO_ERROR:let g=d.getResponseJson();U(Ce,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(g)),c(g);break;case Xr.TIMEOUT:U(Ce,`RPC '${e}' ${a} timed out`),u(new F(N.DEADLINE_EXCEEDED,"Request time out"));break;case Xr.HTTP_ERROR:let y=d.getStatus();if(U(Ce,`RPC '${e}' ${a} failed with status:`,y,"response text:",d.getResponseText()),y>0){let S=d.getResponseJson();Array.isArray(S)&&(S=S[0]);let T=S?.error;if(T&&T.status&&T.message){let P=(function(O){let B=O.toLowerCase().replace(/_/g,"-");return Object.values(N).indexOf(B)>=0?B:N.UNKNOWN})(T.status);u(new F(P,T.message))}else u(new F(N.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new F(N.UNAVAILABLE,"Connection failed."));break;default:H(9055,{c_:e,streamId:a,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{U(Ce,`RPC '${e}' ${a} completed.`)}}));let f=JSON.stringify(s);U(Ce,`RPC '${e}' ${a} sending request:`,s),d.send(t,"POST",f,r,15)}))}P_(e,t,r){let s=Al(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=hc(),c=dc(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(u.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,r),u.encodeInitMessageHeaders=!0;let f=i.join("");U(Ce,`Creating RPC '${e}' stream ${s}: ${f}`,u);let g=a.createWebChannel(f,u);this.T_(g);let y=!1,S=!1,T=new Rl({Ho:C=>{S?U(Ce,`Not sending because RPC '${e}' stream ${s} is closed:`,C):(y||(U(Ce,`Opening RPC '${e}' stream ${s} transport.`),g.open(),y=!0),U(Ce,`RPC '${e}' stream ${s} sending:`,C),g.send(C))},Yo:()=>g.close()}),P=(C,O,B)=>{C.listen(O,(M=>{try{B(M)}catch($){setTimeout((()=>{throw $}),0)}}))};return P(g,Dn.EventType.OPEN,(()=>{S||(U(Ce,`RPC '${e}' stream ${s} transport opened.`),T.s_())})),P(g,Dn.EventType.CLOSE,(()=>{S||(S=!0,U(Ce,`RPC '${e}' stream ${s} transport closed`),T.__(),this.I_(g))})),P(g,Dn.EventType.ERROR,(C=>{S||(S=!0,Ut(Ce,`RPC '${e}' stream ${s} transport errored. Name:`,C.name,"Message:",C.message),T.__(new F(N.UNAVAILABLE,"The operation could not be completed")))})),P(g,Dn.EventType.MESSAGE,(C=>{var O;if(!S){let B=C.data[0];se(!!B,16349);let M=B,$=M?.error||((O=M[0])===null||O===void 0?void 0:O.error);if($){U(Ce,`RPC '${e}' stream ${s} received error:`,$);let X=$.status,q=(function(b){let I=fe[b];if(I!==void 0)return um(I)})(X),E=$.message;q===void 0&&(q=N.INTERNAL,E="Unknown error status: "+X+" with message "+$.message),S=!0,T.__(new F(q,E)),g.close()}else U(Ce,`RPC '${e}' stream ${s} received:`,B),T.a_(B)}})),P(c,uc.STAT_EVENT,(C=>{C.stat===Oi.PROXY?U(Ce,`RPC '${e}' stream ${s} detected buffering proxy`):C.stat===Oi.NOPROXY&&U(Ce,`RPC '${e}' stream ${s} detected no buffering proxy`)})),setTimeout((()=>{T.o_()}),0),T}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}};function mc(){return typeof document<"u"?document:null}function So(n){return new Qc(n,!0)}var io=class{constructor(e,t,r=1e3,s=1.5,i=6e4){this.Fi=e,this.timerId=t,this.d_=r,this.E_=s,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),r=Math.max(0,Date.now()-this.m_),s=Math.max(0,t-r);s>0&&U("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${r} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,s,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var sp="PersistentStream",oo=class{constructor(e,t,r,s,i,a,c,u){this.Fi=e,this.w_=r,this.S_=s,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new io(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===N.RESOURCE_EXHAUSTED?(_t(t.toString()),_t("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===N.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([r,s])=>{this.b_===t&&this.W_(r,s)}),(r=>{e((()=>{let s=new F(N.UNKNOWN,"Fetching auth token failed: "+r.message);return this.G_(s)}))}))}W_(e,t){let r=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{r((()=>this.listener.Zo()))})),this.stream.e_((()=>{r((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((s=>{r((()=>this.G_(s)))})),this.stream.onMessage((s=>{r((()=>++this.C_==1?this.j_(s):this.onNext(s)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return U(sp,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(U(sp,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},kl=class extends oo{constructor(e,t,r,s,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,r,s,a),this.serializer=i}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=dw(this.serializer,e),r=(function(i){if(!("targetChange"in i))return Q.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?Q.min():a.readTime?st(a.readTime):Q.min()})(e);return this.listener.J_(t,r)}H_(e){let t={};t.database=Zc(this.serializer),t.addTarget=(function(i,a){let c,u=a.target;if(c=Mc(u)?{documents:pw(i,u)}:{query:mw(i,u).Vt},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=dm(i,a.resumeToken);let d=Jc(i,a.expectedCount);d!==null&&(c.expectedCount=d)}else if(a.snapshotVersion.compareTo(Q.min())>0){c.readTime=Zi(i,a.snapshotVersion.toTimestamp());let d=Jc(i,a.expectedCount);d!==null&&(c.expectedCount=d)}return c})(this.serializer,e);let r=yw(this.serializer,e);r&&(t.labels=r),this.k_(t)}Y_(e){let t={};t.database=Zc(this.serializer),t.removeTarget=e,this.k_(t)}},Cl=class extends oo{constructor(e,t,r,s,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,r,s,a),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return se(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,se(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){se(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=fw(e.writeResults,e.commitTime),r=st(e.commitTime);return this.listener.ta(r,t)}na(){let e={};e.database=Zc(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map((r=>hw(this.serializer,r)))};this.k_(t)}};var xl=class{},Nl=class extends xl{constructor(e,t,r,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=r,this.serializer=s,this.ra=!1}ia(){if(this.ra)throw new F(N.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,r,s){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,a])=>this.connection.Wo(e,Yc(t,r),s,i,a))).catch((i=>{throw i.name==="FirebaseError"?(i.code===N.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new F(N.UNKNOWN,i.toString())}))}Jo(e,t,r,s,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Jo(e,Yc(t,r),s,a,c,i))).catch((a=>{throw a.name==="FirebaseError"?(a.code===N.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new F(N.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}},Dl=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(_t(t),this._a=!1):U("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var _n="RemoteStore",Ol=class{constructor(e,t,r,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=r,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((a=>{r.enqueueAndForget((async()=>{vn(this)&&(U(_n,"Restarting streams for network reachability change."),await(async function(u){let d=W(u);d.Ia.add(4),await _s(d),d.Aa.set("Unknown"),d.Ia.delete(4),await Ro(d)})(this))}))})),this.Aa=new Dl(r,s)}};async function Ro(n){if(vn(n))for(let e of n.da)await e(!0)}async function _s(n){for(let e of n.da)await e(!1)}function wm(n,e){let t=W(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),yu(t)?gu(t):ar(t).x_()&&mu(t,e))}function pu(n,e){let t=W(n),r=ar(t);t.Ta.delete(e),r.x_()&&Im(t,e),t.Ta.size===0&&(r.x_()?r.B_():vn(t)&&t.Aa.set("Unknown"))}function mu(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Q.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ar(n).H_(e)}function Im(n,e){n.Ra.$e(e),ar(n).Y_(e)}function gu(n){n.Ra=new Wc({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),ar(n).start(),n.Aa.aa()}function yu(n){return vn(n)&&!ar(n).M_()&&n.Ta.size>0}function vn(n){return W(n).Ia.size===0}function Em(n){n.Ra=void 0}async function Ow(n){n.Aa.set("Online")}async function Lw(n){n.Ta.forEach(((e,t)=>{mu(n,e)}))}async function Vw(n,e){Em(n),yu(n)?(n.Aa.la(e),gu(n)):n.Aa.set("Unknown")}async function $w(n,e,t){if(n.Aa.set("Online"),e instanceof Yi&&e.state===2&&e.cause)try{await(async function(s,i){let a=i.cause;for(let c of i.targetIds)s.Ta.has(c)&&(await s.remoteSyncer.rejectListen(c,a),s.Ta.delete(c),s.Ra.removeTarget(c))})(n,e)}catch(r){U(_n,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await ao(n,r)}else if(e instanceof Fn?n.Ra.Ye(e):e instanceof Ji?n.Ra.it(e):n.Ra.et(e),!t.isEqual(Q.min()))try{let r=await bm(n.localStore);t.compareTo(r)>=0&&await(function(i,a){let c=i.Ra.Pt(a);return c.targetChanges.forEach(((u,d)=>{if(u.resumeToken.approximateByteSize()>0){let f=i.Ta.get(d);f&&i.Ta.set(d,f.withResumeToken(u.resumeToken,a))}})),c.targetMismatches.forEach(((u,d)=>{let f=i.Ta.get(u);if(!f)return;i.Ta.set(u,f.withResumeToken(xe.EMPTY_BYTE_STRING,f.snapshotVersion)),Im(i,u);let g=new ds(f.target,u,d,f.sequenceNumber);mu(i,g)})),i.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(r){U(_n,"Failed to raise snapshot:",r),await ao(n,r)}}async function ao(n,e,t){if(!or(e))throw e;n.Ia.add(1),await _s(n),n.Aa.set("Offline"),t||(t=()=>bm(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{U(_n,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Ro(n)}))}function Tm(n,e){return e().catch((t=>ao(n,t,e)))}async function Po(n){let e=W(n),t=jt(e),r=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:ru;for(;Mw(e);)try{let s=await Cw(e.localStore,r);if(s===null){e.Pa.length===0&&t.B_();break}r=s.batchId,Fw(e,s)}catch(s){await ao(e,s)}Am(e)&&Sm(e)}function Mw(n){return vn(n)&&n.Pa.length<10}function Fw(n,e){n.Pa.push(e);let t=jt(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function Am(n){return vn(n)&&!jt(n).M_()&&n.Pa.length>0}function Sm(n){jt(n).start()}async function Uw(n){jt(n).na()}async function Bw(n){let e=jt(n);for(let t of n.Pa)e.X_(t.mutations)}async function jw(n,e,t){let r=n.Pa.shift(),s=zc.from(r,e,t);await Tm(n,(()=>n.remoteSyncer.applySuccessfulWrite(s))),await Po(n)}async function qw(n,e){e&&jt(n).Z_&&await(async function(r,s){if((function(a){return sw(a)&&a!==N.ABORTED})(s.code)){let i=r.Pa.shift();jt(r).N_(),await Tm(r,(()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s))),await Po(r)}})(n,e),Am(n)&&Sm(n)}async function ip(n,e){let t=W(n);t.asyncQueue.verifyOperationInProgress(),U(_n,"RemoteStore received new credentials");let r=vn(t);t.Ia.add(3),await _s(t),r&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Ro(t)}async function zw(n,e){let t=W(n);e?(t.Ia.delete(2),await Ro(t)):e||(t.Ia.add(2),await _s(t),t.Aa.set("Unknown"))}function ar(n){return n.Va||(n.Va=(function(t,r,s){let i=W(t);return i.ia(),new kl(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Zo:Ow.bind(null,n),e_:Lw.bind(null,n),n_:Vw.bind(null,n),J_:$w.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),yu(n)?gu(n):n.Aa.set("Unknown")):(await n.Va.stop(),Em(n))}))),n.Va}function jt(n){return n.ma||(n.ma=(function(t,r,s){let i=W(t);return i.ia(),new Cl(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:Uw.bind(null,n),n_:qw.bind(null,n),ea:Bw.bind(null,n),ta:jw.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await Po(n)):(await n.ma.stop(),n.Pa.length>0&&(U(_n,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}var Ll=class n{constructor(e,t,r,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new gt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,r,s,i){let a=Date.now()+r,c=new n(e,t,a,s,i);return c.start(r),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new F(N.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function _u(n,e){if(_t("AsyncQueue",`${e}: ${n}`),or(n))return new F(N.UNAVAILABLE,`${e}: ${n}`);throw n}var co=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,r)=>e(t,r)||G.comparator(t.key,r.key):(t,r)=>G.comparator(t.key,r.key),this.keyedMap=Zr(),this.sortedSet=new de(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,r)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;t.hasNext();){let s=t.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let r=new n;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=t,r}};var lo=class{constructor(){this.fa=new de(G.comparator)}track(e){let t=e.doc.key,r=this.fa.get(t);r?e.type!==0&&r.type===3?this.fa=this.fa.insert(t,e):e.type===3&&r.type!==1?this.fa=this.fa.insert(t,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.fa=this.fa.remove(t):e.type===1&&r.type===2?this.fa=this.fa.insert(t,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):H(63341,{At:e,ga:r}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal(((t,r)=>{e.push(r)})),e}},Zn=class n{constructor(e,t,r,s,i,a,c,u,d){this.query=e,this.docs=t,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,t,r,s,i){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,co.emptySet(t),a,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&To(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,r=e.docChanges;if(t.length!==r.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==r[s].type||!t[s].doc.isEqual(r[s].doc))return!1;return!0}};var Vl=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}},$l=class{constructor(){this.queries=op(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,r){let s=W(t),i=s.queries;s.queries=op(),i.forEach(((a,c)=>{for(let u of c.wa)u.onError(r)}))})(this,new F(N.ABORTED,"Firestore shutting down"))}};function op(){return new wt((n=>Xp(n)),To)}async function Gw(n,e){let t=W(n),r=3,s=e.query,i=t.queries.get(s);i?!i.Sa()&&e.ba()&&(r=2):(i=new Vl,r=e.ba()?0:1);try{switch(r){case 0:i.ya=await t.onListen(s,!0);break;case 1:i.ya=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(a){let c=_u(a,`Initialization of query '${Ln(e.query)}' failed`);return void e.onError(c)}t.queries.set(s,i),i.wa.push(e),e.va(t.onlineState),i.ya&&e.Ca(i.ya)&&vu(t)}async function Kw(n,e){let t=W(n),r=e.query,s=3,i=t.queries.get(r);if(i){let a=i.wa.indexOf(e);a>=0&&(i.wa.splice(a,1),i.wa.length===0?s=e.ba()?0:1:!i.Sa()&&e.ba()&&(s=2))}switch(s){case 0:return t.queries.delete(r),t.onUnlisten(r,!0);case 1:return t.queries.delete(r),t.onUnlisten(r,!1);case 2:return t.onLastRemoteStoreUnlisten(r);default:return}}function Hw(n,e){let t=W(n),r=!1;for(let s of e){let i=s.query,a=t.queries.get(i);if(a){for(let c of a.wa)c.Ca(s)&&(r=!0);a.ya=s}}r&&vu(t)}function Ww(n,e,t){let r=W(n),s=r.queries.get(e);if(s)for(let i of s.wa)i.onError(t);r.queries.delete(e)}function vu(n){n.Da.forEach((e=>{e.next()}))}var Ml,ap;(ap=Ml||(Ml={})).Fa="default",ap.Cache="cache";var Fl=class{constructor(e,t,r){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=r||{}}Ca(e){if(!this.options.includeMetadataChanges){let r=[];for(let s of e.docChanges)s.type!==3&&r.push(s);e=new Zn(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let r=t!=="Offline";return(!this.options.ka||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=Zn.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==Ml.Cache}};var uo=class{constructor(e){this.key=e}},ho=class{constructor(e){this.key=e}},Ul=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=Z(),this.mutatedKeys=Z(),this.Xa=Zp(e),this.eu=new co(this.Xa)}get tu(){return this.Ha}nu(e,t){let r=t?t.ru:new lo,s=t?t.eu:this.eu,i=t?t.mutatedKeys:this.mutatedKeys,a=s,c=!1,u=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal(((f,g)=>{let y=s.get(f),S=Ao(this.query,g)?g:null,T=!!y&&this.mutatedKeys.has(y.key),P=!!S&&(S.hasLocalMutations||this.mutatedKeys.has(S.key)&&S.hasCommittedMutations),C=!1;y&&S?y.data.isEqual(S.data)?T!==P&&(r.track({type:3,doc:S}),C=!0):this.iu(y,S)||(r.track({type:2,doc:S}),C=!0,(u&&this.Xa(S,u)>0||d&&this.Xa(S,d)<0)&&(c=!0)):!y&&S?(r.track({type:0,doc:S}),C=!0):y&&!S&&(r.track({type:1,doc:y}),C=!0,(u||d)&&(c=!0)),C&&(S?(a=a.add(S),i=P?i.add(f):i.delete(f)):(a=a.delete(f),i=i.delete(f)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let f=this.query.limitType==="F"?a.last():a.first();a=a.delete(f.key),i=i.delete(f.key),r.track({type:1,doc:f})}return{eu:a,ru:r,Ds:c,mutatedKeys:i}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,r,s){let i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let a=e.ru.pa();a.sort(((f,g)=>(function(S,T){let P=C=>{switch(C){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return H(20277,{At:C})}};return P(S)-P(T)})(f.type,g.type)||this.Xa(f.doc,g.doc))),this.su(r),s=s!=null&&s;let c=t&&!s?this.ou():[],u=this.Za.size===0&&this.current&&!s?1:0,d=u!==this.Ya;return this.Ya=u,a.length!==0||d?{snapshot:new Zn(this.query,e.eu,i,a,e.mutatedKeys,u===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new lo,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=Z(),this.eu.forEach((r=>{this.au(r.key)&&(this.Za=this.Za.add(r.key))}));let t=[];return e.forEach((r=>{this.Za.has(r)||t.push(new ho(r))})),this.Za.forEach((r=>{e.has(r)||t.push(new uo(r))})),t}uu(e){this.Ha=e.qs,this.Za=Z();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return Zn.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},bu="SyncEngine",Bl=class{constructor(e,t,r){this.query=e,this.targetId=t,this.view=r}},jl=class{constructor(e){this.key=e,this.lu=!1}},ql=class{constructor(e,t,r,s,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new wt((c=>Xp(c)),To),this.Tu=new Map,this.Iu=new Set,this.du=new de(G.comparator),this.Eu=new Map,this.Au=new fs,this.Ru={},this.Vu=new Map,this.mu=hs.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function Qw(n,e,t=!0){let r=Nm(n),s,i=r.Pu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.cu()):s=await Rm(r,e,t,!0),s}async function Jw(n,e){let t=Nm(n);await Rm(t,e,!0,!1)}async function Rm(n,e,t,r){let s=await xw(n.localStore,rt(e)),i=s.targetId,a=n.sharedClientState.addLocalQueryTarget(i,t),c;return r&&(c=await Yw(n,e,i,a==="current",s.resumeToken)),n.isPrimaryClient&&t&&wm(n.remoteStore,s),c}async function Yw(n,e,t,r,s){n.gu=(g,y,S)=>(async function(P,C,O,B){let M=C.view.nu(O);M.Ds&&(M=await np(P.localStore,C.query,!1).then((({documents:E})=>C.view.nu(E,M))));let $=B&&B.targetChanges.get(C.targetId),X=B&&B.targetMismatches.get(C.targetId)!=null,q=C.view.applyChanges(M,P.isPrimaryClient,$,X);return lp(P,C.targetId,q._u),q.snapshot})(n,g,y,S);let i=await np(n.localStore,e,!0),a=new Ul(e,i.qs),c=a.nu(i.documents),u=us.createSynthesizedTargetChangeForCurrentChange(t,r&&n.onlineState!=="Offline",s),d=a.applyChanges(c,n.isPrimaryClient,u);lp(n,t,d._u);let f=new Bl(e,t,a);return n.Pu.set(e,f),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),d.snapshot}async function Xw(n,e,t){let r=W(n),s=r.Pu.get(e),i=r.Tu.get(s.targetId);if(i.length>1)return r.Tu.set(s.targetId,i.filter((a=>!To(a,e)))),void r.Pu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Il(r.localStore,s.targetId,!1).then((()=>{r.sharedClientState.clearQueryState(s.targetId),t&&pu(r.remoteStore,s.targetId),zl(r,s.targetId)})).catch(ir)):(zl(r,s.targetId),await Il(r.localStore,s.targetId,!0))}async function Zw(n,e){let t=W(n),r=t.Pu.get(e),s=t.Tu.get(r.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(r.targetId),pu(t.remoteStore,r.targetId))}async function eI(n,e,t){let r=aI(n);try{let s=await(function(a,c){let u=W(a),d=ye.now(),f=c.reduce(((S,T)=>S.add(T.key)),Z()),g,y;return u.persistence.runTransaction("Locally write mutations","readwrite",(S=>{let T=It(),P=Z();return u.Os.getEntries(S,f).next((C=>{T=C,T.forEach(((O,B)=>{B.isValidDocument()||(P=P.add(O))}))})).next((()=>u.localDocuments.getOverlayedDocuments(S,T))).next((C=>{g=C;let O=[];for(let B of c){let M=rw(B,g.get(B.key).overlayedDocument);M!=null&&O.push(new ot(B.key,M,Gp(M.value.mapValue),yt.exists(!0)))}return u.mutationQueue.addMutationBatch(S,d,O,c)})).next((C=>{y=C;let O=C.applyToLocalDocumentSet(g,P);return u.documentOverlayCache.saveOverlays(S,C.batchId,O)}))})).then((()=>({batchId:y.batchId,changes:tm(g)})))})(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),(function(a,c,u){let d=a.Ru[a.currentUser.toKey()];d||(d=new de(J)),d=d.insert(c,u),a.Ru[a.currentUser.toKey()]=d})(r,s.batchId,t),await vs(r,s.changes),await Po(r.remoteStore)}catch(s){let i=_u(s,"Failed to persist write");t.reject(i)}}async function Pm(n,e){let t=W(n);try{let r=await Pw(t.localStore,e);e.targetChanges.forEach(((s,i)=>{let a=t.Eu.get(i);a&&(se(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?a.lu=!0:s.modifiedDocuments.size>0?se(a.lu,14607):s.removedDocuments.size>0&&(se(a.lu,42227),a.lu=!1))})),await vs(t,r,e)}catch(r){await ir(r)}}function cp(n,e,t){let r=W(n);if(r.isPrimaryClient&&t===0||!r.isPrimaryClient&&t===1){let s=[];r.Pu.forEach(((i,a)=>{let c=a.view.va(e);c.snapshot&&s.push(c.snapshot)})),(function(a,c){let u=W(a);u.onlineState=c;let d=!1;u.queries.forEach(((f,g)=>{for(let y of g.wa)y.va(c)&&(d=!0)})),d&&vu(u)})(r.eventManager,e),s.length&&r.hu.J_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function tI(n,e,t){let r=W(n);r.sharedClientState.updateQueryState(e,"rejected",t);let s=r.Eu.get(e),i=s&&s.key;if(i){let a=new de(G.comparator);a=a.insert(i,We.newNoDocument(i,Q.min()));let c=Z().add(i),u=new Qi(Q.min(),new Map,new de(J),a,c);await Pm(r,u),r.du=r.du.remove(i),r.Eu.delete(e),wu(r)}else await Il(r.localStore,e,!1).then((()=>zl(r,e,t))).catch(ir)}async function nI(n,e){let t=W(n),r=e.batch.batchId;try{let s=await Rw(t.localStore,e);Cm(t,r,null),km(t,r),t.sharedClientState.updateMutationState(r,"acknowledged"),await vs(t,s)}catch(s){await ir(s)}}async function rI(n,e,t){let r=W(n);try{let s=await(function(a,c){let u=W(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",(d=>{let f;return u.mutationQueue.lookupMutationBatch(d,c).next((g=>(se(g!==null,37113),f=g.keys(),u.mutationQueue.removeMutationBatch(d,g)))).next((()=>u.mutationQueue.performConsistencyCheck(d))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(d,f,c))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,f))).next((()=>u.localDocuments.getDocuments(d,f)))}))})(r.localStore,e);Cm(r,e,t),km(r,e),r.sharedClientState.updateMutationState(e,"rejected",t),await vs(r,s)}catch(s){await ir(s)}}function km(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function Cm(n,e,t){let r=W(n),s=r.Ru[r.currentUser.toKey()];if(s){let i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),r.Ru[r.currentUser.toKey()]=s}}function zl(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let r of n.Tu.get(e))n.Pu.delete(r),t&&n.hu.pu(r,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((r=>{n.Au.containsKey(r)||xm(n,r)}))}function xm(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(pu(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),wu(n))}function lp(n,e,t){for(let r of t)r instanceof uo?(n.Au.addReference(r.key,e),sI(n,r)):r instanceof ho?(U(bu,"Document no longer in limbo: "+r.key),n.Au.removeReference(r.key,e),n.Au.containsKey(r.key)||xm(n,r.key)):H(19791,{yu:r})}function sI(n,e){let t=e.key,r=t.path.canonicalString();n.du.get(t)||n.Iu.has(r)||(U(bu,"New document in limbo: "+t),n.Iu.add(r),wu(n))}function wu(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new G(le.fromString(e)),r=n.mu.next();n.Eu.set(r,new jl(t)),n.du=n.du.insert(t,r),wm(n.remoteStore,new ds(rt(uu(t.path)),r,"TargetPurposeLimboResolution",qn.ue))}}async function vs(n,e,t){let r=W(n),s=[],i=[],a=[];r.Pu.isEmpty()||(r.Pu.forEach(((c,u)=>{a.push(r.gu(u,e,t).then((d=>{var f;if((d||t)&&r.isPrimaryClient){let g=d?!d.fromCache:(f=t?.targetChanges.get(u.targetId))===null||f===void 0?void 0:f.current;r.sharedClientState.updateQueryState(u.targetId,g?"current":"not-current")}if(d){s.push(d);let g=_l.Es(u.targetId,d);i.push(g)}})))})),await Promise.all(a),r.hu.J_(s),await(async function(u,d){let f=W(u);try{await f.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>D.forEach(d,(y=>D.forEach(y.Is,(S=>f.persistence.referenceDelegate.addReference(g,y.targetId,S))).next((()=>D.forEach(y.ds,(S=>f.persistence.referenceDelegate.removeReference(g,y.targetId,S)))))))))}catch(g){if(!or(g))throw g;U(fu,"Failed to update sequence numbers: "+g)}for(let g of d){let y=g.targetId;if(!g.fromCache){let S=f.Fs.get(y),T=S.snapshotVersion,P=S.withLastLimboFreeSnapshotVersion(T);f.Fs=f.Fs.insert(y,P)}}})(r.localStore,i))}async function iI(n,e){let t=W(n);if(!t.currentUser.isEqual(e)){U(bu,"User change. New user:",e.toKey());let r=await vm(t.localStore,e);t.currentUser=e,(function(i,a){i.Vu.forEach((c=>{c.forEach((u=>{u.reject(new F(N.CANCELLED,a))}))})),i.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await vs(t,r.Bs)}}function oI(n,e){let t=W(n),r=t.Eu.get(e);if(r&&r.lu)return Z().add(r.key);{let s=Z(),i=t.Tu.get(e);if(!i)return s;for(let a of i){let c=t.Pu.get(a);s=s.unionWith(c.view.tu)}return s}}function Nm(n){let e=W(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Pm.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=oI.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=tI.bind(null,e),e.hu.J_=Hw.bind(null,e.eventManager),e.hu.pu=Ww.bind(null,e.eventManager),e}function aI(n){let e=W(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=nI.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=rI.bind(null,e),e}var er=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=So(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return Sw(this.persistence,new bl,e.initialUser,this.serializer)}Du(e){return new to(yl.Vi,this.serializer)}bu(e){return new El}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};er.provider={build:()=>new er};var Gl=class extends er{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){se(this.persistence.referenceDelegate instanceof no,46915);let r=this.persistence.referenceDelegate.garbageCollector;return new sl(r,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?qe.withCacheSize(this.cacheSizeBytes):qe.DEFAULT;return new to((r=>no.Vi(r,t)),this.serializer)}};var ps=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>cp(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=iI.bind(null,this.syncEngine),await zw(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new $l})()}createDatastore(e){let t=So(e.databaseInfo.databaseId),r=(function(i){return new Pl(i)})(e.databaseInfo);return(function(i,a,c,u){return new Nl(i,a,c,u)})(e.authCredentials,e.appCheckCredentials,r,t)}createRemoteStore(e){return(function(r,s,i,a,c){return new Ol(r,s,i,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>cp(this.syncEngine,t,0)),(function(){return so.C()?new so:new Tl})())}createSyncEngine(e,t){return(function(s,i,a,c,u,d,f){let g=new ql(s,i,a,c,u,d);return f&&(g.fu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(s){let i=W(s);U(_n,"RemoteStore shutting down."),i.Ia.add(5),await _s(i),i.Ea.shutdown(),i.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};ps.provider={build:()=>new ps};var Kl=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):_t("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};var qt="FirestoreClient",Hl=class{constructor(e,t,r,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=r,this.databaseInfo=s,this.user=Ie.UNAUTHENTICATED,this.clientId=ss.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,(async a=>{U(qt,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(r,(a=>(U(qt,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new gt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let r=_u(t,"Failed to shutdown persistence");e.reject(r)}})),e.promise}};async function gc(n,e){n.asyncQueue.verifyOperationInProgress(),U(qt,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let r=t.initialUser;n.setCredentialChangeListener((async s=>{r.isEqual(s)||(await vm(e.localStore,s),r=s)})),e.persistence.setDatabaseDeletedListener((()=>{Ut("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{U("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((s=>{Ut("Terminating Firestore due to IndexedDb database deletion failed",s)}))})),n._offlineComponents=e}async function up(n,e){n.asyncQueue.verifyOperationInProgress();let t=await cI(n);U(qt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((r=>ip(e.remoteStore,r))),n.setAppCheckTokenChangeListener(((r,s)=>ip(e.remoteStore,s))),n._onlineComponents=e}async function cI(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){U(qt,"Using user provided OfflineComponentProvider");try{await gc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===N.FAILED_PRECONDITION||s.code===N.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;Ut("Error using user provided cache. Falling back to memory cache: "+t),await gc(n,new er)}}else U(qt,"Using default OfflineComponentProvider"),await gc(n,new Gl(void 0));return n._offlineComponents}async function Dm(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(U(qt,"Using user provided OnlineComponentProvider"),await up(n,n._uninitializedComponentsProvider._online)):(U(qt,"Using default OnlineComponentProvider"),await up(n,new ps))),n._onlineComponents}function lI(n){return Dm(n).then((e=>e.syncEngine))}async function dp(n){let e=await Dm(n),t=e.eventManager;return t.onListen=Qw.bind(null,e.syncEngine),t.onUnlisten=Xw.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Jw.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Zw.bind(null,e.syncEngine),t}function Om(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var hp=new Map;var Lm="firestore.googleapis.com",fp=!0,fo=class{constructor(e){var t,r;if(e.host===void 0){if(e.ssl!==void 0)throw new F(N.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Lm,this.ssl=fp}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:fp;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=_m;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Ew)throw new F(N.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}wb("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Om((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new F(N.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new F(N.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new F(N.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(r,s){return r.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},tr=class{constructor(e,t,r,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new fo({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new F(N.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new F(N.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new fo(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(r){if(!r)return new yc;switch(r.type){case"firstParty":return new wc(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new F(N.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let r=hp.get(t);r&&(U("ComponentProvider","Removing Datastore"),hp.delete(t),r.terminate())})(this),Promise.resolve()}};function uI(n,e,t,r={}){var s;n=Lt(n,tr);let i=Pt(e),a=n._getSettings(),c=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),u=`${e}:${t}`;i&&(Hs(`https://${u}`),Ws("Firestore",!0)),a.host!==Lm&&a.host!==u&&Ut("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let d=Object.assign(Object.assign({},a),{host:u,ssl:i,emulatorOptions:r});if(!Xe(d,c)&&(n._setSettings(d),r.mockUserToken)){let f,g;if(typeof r.mockUserToken=="string")f=r.mockUserToken,g=Ie.MOCK_USER;else{f=eh(r.mockUserToken,(s=n._app)===null||s===void 0?void 0:s.options.projectId);let y=r.mockUserToken.sub||r.mockUserToken.user_id;if(!y)throw new F(N.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new Ie(y)}n._authCredentials=new _c(new Bi(f,g))}}var nr=class n{constructor(e,t,r){this.converter=t,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Ae=class n{constructor(e,t,r){this.converter=t,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Vt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,r){if(ys(t,n._jsonSchema))return new n(e,r||null,new G(le.fromString(t.referencePath)))}};Ae._jsonSchemaVersion="firestore/documentReference/1.0",Ae._jsonSchema={type:ge("string",Ae._jsonSchemaVersion),referencePath:ge("string")};var Vt=class n extends nr{constructor(e,t,r){super(e,t,uu(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ae(this.firestore,null,new G(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function bs(n,e,...t){if(n=he(n),wp("collection","path",e),n instanceof tr){let r=le.fromString(e,...t);return Cf(r),new Vt(n,null,r)}{if(!(n instanceof Ae||n instanceof Vt))throw new F(N.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(le.fromString(e,...t));return Cf(r),new Vt(n.firestore,null,r)}}function ws(n,e,...t){if(n=he(n),arguments.length===1&&(e=ss.newId()),wp("doc","path",e),n instanceof tr){let r=le.fromString(e,...t);return kf(r),new Ae(n,null,new G(r))}{if(!(n instanceof Ae||n instanceof Vt))throw new F(N.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let r=n._path.child(le.fromString(e,...t));return kf(r),new Ae(n.firestore,n instanceof Vt?n.converter:null,new G(r))}}var pp="AsyncQueue",po=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new io(this,"async_queue_retry"),this.oc=()=>{let r=mc();r&&U(pp,"Visibility state changed to "+r.visibilityState),this.F_.y_()},this._c=e;let t=mc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=mc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));let t=new gt;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!or(e))throw e;U(pp,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){let t=this._c.then((()=>(this.nc=!0,e().catch((r=>{throw this.tc=r,this.nc=!1,_t("INTERNAL UNHANDLED ERROR: ",mp(r)),r})).then((r=>(this.nc=!1,r))))));return this._c=t,t}enqueueAfterDelay(e,t,r){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let s=Ll.createAndSchedule(this,e,t,r,(i=>this.lc(i)));return this.ec.push(s),s}ac(){this.tc&&H(47125,{hc:mp(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,r)=>t.targetTimeMs-r.targetTimeMs));for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function mp(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function gp(n){return(function(t,r){if(typeof t!="object"||t===null)return!1;let s=t;for(let i of r)if(i in s&&typeof s[i]=="function")return!0;return!1})(n,["next","error","complete"])}var zt=class extends tr{constructor(e,t,r,s){super(e,t,r,s),this.type="firestore",this._queue=new po,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new po(e),this._firestoreClient=void 0,await e}}};function Vm(n,e){let t=typeof n=="object"?n:Xs(),r=typeof n=="string"?n:e||Ki,s=Or(t,"firestore").getImmediate({identifier:r});if(!s._initialized){let i=Zd("firestore");i&&uI(s,...i)}return s}function $m(n){if(n._terminated)throw new F(N.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||dI(n),n._firestoreClient}function dI(n){var e,t,r;let s=n._freezeSettings(),i=(function(c,u,d,f){return new Sc(c,u,d,f.host,f.ssl,f.experimentalForceLongPolling,f.experimentalAutoDetectLongPolling,Om(f.experimentalLongPollingOptions),f.useFetchStreams,f.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,s);n._componentsProvider||!((t=s.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((r=s.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(n._componentsProvider={_offline:s.localCache._offlineComponentProvider,_online:s.localCache._onlineComponentProvider}),n._firestoreClient=new Hl(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(c){let u=c?._online.build();return{_offline:c?._offline.build(u),_online:u}})(n._componentsProvider))}var $t=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(xe.fromBase64String(e))}catch(t){throw new F(N.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(xe.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ys(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};$t._jsonSchemaVersion="firestore/bytes/1.0",$t._jsonSchema={type:ge("string",$t._jsonSchemaVersion),bytes:ge("string")};var rr=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new F(N.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Me(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var ms=class{constructor(e){this._methodName=e}};var Mt=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new F(N.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new F(N.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return J(this._lat,e._lat)||J(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(ys(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Mt._jsonSchemaVersion="firestore/geoPoint/1.0",Mt._jsonSchema={type:ge("string",Mt._jsonSchemaVersion),latitude:ge("number"),longitude:ge("number")};var Ft=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ys(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new F(N.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Ft._jsonSchemaVersion="firestore/vectorValue/1.0",Ft._jsonSchema={type:ge("string",Ft._jsonSchemaVersion),vectorValues:ge("object")};var hI=/^__.*__$/,Wl=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return this.fieldMask!==null?new ot(e,this.data,this.fieldMask,t,this.fieldTransforms):new yn(e,this.data,t,this.fieldTransforms)}},mo=class{constructor(e,t,r){this.data=e,this.fieldMask=t,this.fieldTransforms=r}toMutation(e,t){return new ot(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function Mm(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw H(40011,{Ec:n})}}var Ql=class n{constructor(e,t,r,s,i,a){this.settings=e,this.databaseId=t,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Rc({path:r,mc:!1});return s.fc(e),s}gc(e){var t;let r=(t=this.path)===null||t===void 0?void 0:t.child(e),s=this.Rc({path:r,mc:!1});return s.Ac(),s}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return yo(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Mm(this.Ec)&&hI.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},Jl=class{constructor(e,t,r){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=r||So(e)}Dc(e,t,r,s=!1){return new Ql({Ec:e,methodName:t,bc:r,path:Me.emptyPath(),mc:!1,Sc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Iu(n){let e=n._freezeSettings(),t=So(n._databaseId);return new Jl(n._databaseId,!!e.ignoreUndefinedProperties,t)}function fI(n,e,t,r,s,i={}){let a=n.Dc(i.merge||i.mergeFields?2:0,e,t,s);Eu("Data must be an object, but it was:",a,r);let c=Fm(r,a),u,d;if(i.merge)u=new ze(a.fieldMask),d=a.fieldTransforms;else if(i.mergeFields){let f=[];for(let g of i.mergeFields){let y=Yl(e,g,t);if(!a.contains(y))throw new F(N.INVALID_ARGUMENT,`Field '${y}' is specified in your field mask but missing from your input data.`);Bm(f,y)||f.push(y)}u=new ze(f),d=a.fieldTransforms.filter((g=>u.covers(g.field)))}else u=null,d=a.fieldTransforms;return new Wl(new $e(c),u,d)}var go=class n extends ms{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function pI(n,e,t,r){let s=n.Dc(1,e,t);Eu("Data must be an object, but it was:",s,r);let i=[],a=$e.empty();Gt(r,((u,d)=>{let f=Tu(e,u,t);d=he(d);let g=s.gc(f);if(d instanceof go)i.push(f);else{let y=Is(d,g);y!=null&&(i.push(f),a.set(f,y))}}));let c=new ze(i);return new mo(a,c,s.fieldTransforms)}function mI(n,e,t,r,s,i){let a=n.Dc(1,e,t),c=[Yl(e,r,t)],u=[s];if(i.length%2!=0)throw new F(N.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let y=0;y<i.length;y+=2)c.push(Yl(e,i[y])),u.push(i[y+1]);let d=[],f=$e.empty();for(let y=c.length-1;y>=0;--y)if(!Bm(d,c[y])){let S=c[y],T=u[y];T=he(T);let P=a.gc(S);if(T instanceof go)d.push(S);else{let C=Is(T,P);C!=null&&(d.push(S),f.set(S,C))}}let g=new ze(d);return new mo(f,g,a.fieldTransforms)}function gI(n,e,t,r=!1){return Is(t,n.Dc(r?4:3,e))}function Is(n,e){if(Um(n=he(n)))return Eu("Unsupported field value:",e,n),Fm(n,e);if(n instanceof ms)return(function(r,s){if(!Mm(s.Ec))throw s.wc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.wc(`${r._methodName}() is not currently supported inside arrays`);let i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(r,s){let i=[],a=0;for(let c of r){let u=Is(c,s.yc(a));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),a++}return{arrayValue:{values:i}}})(n,e)}return(function(r,s){if((r=he(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Xb(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){let i=ye.fromDate(r);return{timestampValue:Zi(s.serializer,i)}}if(r instanceof ye){let i=new ye(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Zi(s.serializer,i)}}if(r instanceof Mt)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof $t)return{bytesValue:dm(s.serializer,r._byteString)};if(r instanceof Ae){let i=s.databaseId,a=r.firestore._databaseId;if(!a.isEqual(i))throw s.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:hu(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Ft)return(function(a,c){return{mapValue:{fields:{[iu]:{stringValue:ou},[zn]:{arrayValue:{values:a.toArray().map((d=>{if(typeof d!="number")throw c.wc("VectorValues must only contain numeric values.");return du(c.serializer,d)}))}}}}}})(r,s);throw s.wc(`Unsupported field value: ${wo(r)}`)})(n,e)}function Fm(n,e){let t={};return $p(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Gt(n,((r,s)=>{let i=Is(s,e.Vc(r));i!=null&&(t[r]=i)})),{mapValue:{fields:t}}}function Um(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ye||n instanceof Mt||n instanceof $t||n instanceof Ae||n instanceof ms||n instanceof Ft)}function Eu(n,e,t){if(!Um(t)||!Ip(t)){let r=wo(t);throw r==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+r)}}function Yl(n,e,t){if((e=he(e))instanceof rr)return e._internalPath;if(typeof e=="string")return Tu(n,e);throw yo("Field path arguments must be of type string or ",n,!1,void 0,t)}var yI=new RegExp("[~\\*/\\[\\]]");function Tu(n,e,t){if(e.search(yI)>=0)throw yo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new rr(...e.split("."))._internalPath}catch{throw yo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function yo(n,e,t,r,s){let i=r&&!r.isEmpty(),a=s!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||a)&&(u+=" (found",i&&(u+=` in field ${r}`),a&&(u+=` in document ${s}`),u+=")"),new F(N.INVALID_ARGUMENT,c+n+u)}function Bm(n,e){return n.some((t=>t.isEqual(e)))}var _o=class{constructor(e,t,r,s,i){this._firestore=e,this._userDataWriter=t,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Ae(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Xl(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Au("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Xl=class extends _o{data(){return super.data()}};function Au(n,e){return typeof e=="string"?Tu(n,e):e instanceof rr?e._internalPath:e._delegate._internalPath}function _I(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new F(N.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var gs=class{},Zl=class extends gs{};function Su(n,e,...t){let r=[];e instanceof gs&&r.push(e),r=r.concat(t),(function(i){let a=i.filter((u=>u instanceof eu)).length,c=i.filter((u=>u instanceof vo)).length;if(a>1||a>0&&c>0)throw new F(N.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(r);for(let s of r)n=s._apply(n);return n}var vo=class n extends Zl{constructor(e,t,r){super(),this._field=e,this._op=t,this._value=r,this.type="where"}static _create(e,t,r){return new n(e,t,r)}_apply(e){let t=this._parse(e);return jm(e._query,t),new nr(e.firestore,e.converter,Fc(e._query,t))}_parse(e){let t=Iu(e.firestore);return(function(i,a,c,u,d,f,g){let y;if(d.isKeyField()){if(f==="array-contains"||f==="array-contains-any")throw new F(N.INVALID_ARGUMENT,`Invalid Query. You can't perform '${f}' queries on documentId().`);if(f==="in"||f==="not-in"){_p(g,f);let T=[];for(let P of g)T.push(yp(u,i,P));y={arrayValue:{values:T}}}else y=yp(u,i,g)}else f!=="in"&&f!=="not-in"&&f!=="array-contains-any"||_p(g,f),y=gI(c,a,g,f==="in"||f==="not-in");return me.create(d,f,y)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Ru(n,e,t){let r=e,s=Au("where",n);return vo._create(s,r,t)}var eu=class n extends gs{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((r=>r._parse(e))).filter((r=>r.getFilters().length>0));return t.length===1?t[0]:Qe.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(s,i){let a=s,c=i.getFlattenedFilters();for(let u of c)jm(a,u),a=Fc(a,u)})(e._query,t),new nr(e.firestore,e.converter,Fc(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function yp(n,e,t){if(typeof(t=he(t))=="string"){if(t==="")throw new F(N.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Yp(e)&&t.indexOf("/")!==-1)throw new F(N.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let r=e.path.child(le.fromString(t));if(!G.isDocumentKey(r))throw new F(N.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return $f(n,new G(r))}if(t instanceof Ae)return $f(n,t._key);throw new F(N.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${wo(t)}.`)}function _p(n,e){if(!Array.isArray(n)||n.length===0)throw new F(N.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function jm(n,e){let t=(function(s,i){for(let a of s)for(let c of a.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(s){switch(s){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new F(N.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new F(N.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var tu=class{convertValue(e,t="none"){switch(Bt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ce(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(bt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw H(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let r={};return Gt(e,((s,i)=>{r[s]=this.convertValue(i,t)})),r}convertVectorValue(e){var t,r,s;let i=(s=(r=(t=e.fields)===null||t===void 0?void 0:t[zn].arrayValue)===null||r===void 0?void 0:r.values)===null||s===void 0?void 0:s.map((a=>ce(a.doubleValue)));return new Ft(i)}convertGeoPoint(e){return new Mt(ce(e.latitude),ce(e.longitude))}convertArray(e,t){return(e.values||[]).map((r=>this.convertValue(r,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let r=Eo(e);return r==null?null:this.convertValue(r,t);case"estimate":return this.convertTimestamp(as(e));default:return null}}convertTimestamp(e){let t=vt(e);return new ye(t.seconds,t.nanos)}convertDocumentKey(e,t){let r=le.fromString(e);se(ym(r),9688,{name:e});let s=new Hi(r.get(1),r.get(3)),i=new G(r.popFirst(5));return s.isEqual(t)||_t(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};function vI(n,e,t){let r;return r=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,r}var un=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},dn=class n extends _o{constructor(e,t,r,s,i,a){super(e,t,r,s,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Un(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let r=this._document.data.field(Au("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new F(N.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};dn._jsonSchemaVersion="firestore/documentSnapshot/1.0",dn._jsonSchema={type:ge("string",dn._jsonSchemaVersion),bundleSource:ge("string","DocumentSnapshot"),bundleName:ge("string"),bundle:ge("string")};var Un=class extends dn{data(e={}){return super.data(e)}},Bn=class n{constructor(e,t,r,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new un(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((r=>{e.call(t,new Un(this._firestore,this._userDataWriter,r.key,r,new un(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new F(N.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let a=0;return s._snapshot.docChanges.map((c=>{let u=new Un(s._firestore,s._userDataWriter,c.doc.key,c.doc,new un(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=s._snapshot.oldDocs;return s._snapshot.docChanges.filter((c=>i||c.type!==3)).map((c=>{let u=new Un(s._firestore,s._userDataWriter,c.doc.key,c.doc,new un(s._snapshot.mutatedKeys.has(c.doc.key),s._snapshot.fromCache),s.query.converter),d=-1,f=-1;return c.type!==0&&(d=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),f=a.indexOf(c.doc.key)),{type:bI(c.type),doc:u,oldIndex:d,newIndex:f}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new F(N.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ss.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],r=[],s=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function bI(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return H(61501,{type:n})}}Bn._jsonSchemaVersion="firestore/querySnapshot/1.0",Bn._jsonSchema={type:ge("string",Bn._jsonSchemaVersion),bundleSource:ge("string","QuerySnapshot"),bundleName:ge("string"),bundle:ge("string")};var bo=class extends tu{constructor(e){super(),this.firestore=e}convertBytes(e){return new $t(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ae(this.firestore,null,t)}};function qm(n,e,t,...r){n=Lt(n,Ae);let s=Lt(n.firestore,zt),i=Iu(s),a;return a=typeof(e=he(e))=="string"||e instanceof rr?mI(i,"updateDoc",n._key,e,t,r):pI(i,"updateDoc",n._key,e),xu(s,[a.toMutation(n._key,yt.exists(!0))])}function Pu(n){return xu(Lt(n.firestore,zt),[new ls(n._key,yt.none())])}function ku(n,e){let t=Lt(n.firestore,zt),r=ws(n),s=vI(n.converter,e);return xu(t,[fI(Iu(n.firestore),"addDoc",r._key,s,n.converter!==null,{}).toMutation(r._key,yt.exists(!1))]).then((()=>r))}function Cu(n,...e){var t,r,s;n=he(n);let i={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||gp(e[a])||(i=e[a++]);let c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(gp(e[a])){let g=e[a];e[a]=(t=g.next)===null||t===void 0?void 0:t.bind(g),e[a+1]=(r=g.error)===null||r===void 0?void 0:r.bind(g),e[a+2]=(s=g.complete)===null||s===void 0?void 0:s.bind(g)}let u,d,f;if(n instanceof Ae)d=Lt(n.firestore,zt),f=uu(n._key.path),u={next:g=>{e[a]&&e[a](wI(d,n,g))},error:e[a+1],complete:e[a+2]};else{let g=Lt(n,nr);d=Lt(g.firestore,zt),f=g._query;let y=new bo(d);u={next:S=>{e[a]&&e[a](new Bn(d,y,g,S))},error:e[a+1],complete:e[a+2]},_I(n._query)}return(function(y,S,T,P){let C=new Kl(P),O=new Fl(S,C,T);return y.asyncQueue.enqueueAndForget((async()=>Gw(await dp(y),O))),()=>{C.Ou(),y.asyncQueue.enqueueAndForget((async()=>Kw(await dp(y),O)))}})($m(d),f,c,u)}function xu(n,e){return(function(r,s){let i=new gt;return r.asyncQueue.enqueueAndForget((async()=>eI(await lI(r),s,i))),i.promise})($m(n),e)}function wI(n,e,t){let r=t.docs.get(e._key),s=new bo(n);return new dn(n,s,e._key,r,new un(t.hasPendingWrites,t.fromCache),e.converter)}(function(e,t=!0){(function(s){sr=s})(Nt),xt(new Be("firestore",((r,{instanceIdentifier:s,options:i})=>{let a=r.getProvider("app").getImmediate(),c=new zt(new vc(r.getProvider("auth-internal")),new Ic(a,r.getProvider("app-check-internal")),(function(d,f){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new F(N.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Hi(d.options.projectId,f)})(a,s),a);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c}),"PUBLIC").setMultipleInstances(!0)),Ke(Af,Sf,e),Ke(Af,Sf,"esm2017")})();var Nu={apiKey:"AIzaSyA4xqPpLmVWDmozxSEiXi8CRpNlQW_c4PQ",appId:"1:639999146694:web:6017805d70549227c5f5c7",authDomain:"inner-tube-94flp.firebaseapp.com",messagingSenderId:"639999146694",projectId:"inner-tube-94flp",projectNumber:"639999146694",storageBucket:"inner-tube-94flp.firebasestorage.app",version:"2",firestoreDatabaseId:"quant-terminal-db"};function zm(){let n=new URL(window.location.href);return n.hostname==="127.0.0.1"?(n.hostname="localhost",window.location.replace(n.toString()),!0):!1}var Gm=Sa(Nu),bn=Vm(Gm,Nu.firestoreDatabaseId),Et=oc(Gm),wn={CREATE:"create",UPDATE:"update",DELETE:"delete",LIST:"list",GET:"get",WRITE:"write"};function In(n,e,t){let r=Et.currentUser,s={error:n instanceof Error?n.message:String(n),operationType:e,path:t,authInfo:{userId:r?.uid||null,email:r?.email||null,emailVerified:r?.emailVerified??null,isAnonymous:r?.isAnonymous??null,tenantId:r?.tenantId||null,providerInfo:r?.providerData?.map(i=>({providerId:i.providerId,email:i.email}))||[]}};throw console.error("Firestore Error: ",JSON.stringify(s)),new Error(JSON.stringify(s))}async function Km(){let n=new rn;return n.setCustomParameters({prompt:"select_account"}),ic(Et,n)}async function Hm(){return nc(Et)}function Wm(n){return tc(Et,n)}async function Du(){let n=Et.currentUser;return n?{Authorization:`Bearer ${await n.getIdToken()}`}:{}}function Qm(){try{return window.self!==window.top}catch{return!0}}function Jm(n){let e=n?.code||"";return["auth/popup-blocked","auth/popup-closed-by-user","auth/cancelled-popup-request","auth/unauthorized-domain"].includes(e)}function Ym(n,e,t){let r=Su(bs(bn,"watchlist"),Ru("ownerId","==",n));return Cu(r,s=>{let i=s.docs.map(a=>({id:a.id,...a.data()})).sort((a,c)=>String(c.updatedAt||"").localeCompare(String(a.updatedAt||"")));e(i)},s=>{try{In(s,wn.LIST,"watchlist")}catch(i){t?.(i)}})}function Xm(n,e,t){let r=Su(bs(bn,"notes"),Ru("ownerId","==",n));return Cu(r,s=>{let i=s.docs.map(a=>({id:a.id,...a.data()})).sort((a,c)=>String(c.tradeDate||"").localeCompare(String(a.tradeDate||""))||String(c.updatedAt||"").localeCompare(String(a.updatedAt||"")));e(i)},s=>{try{In(s,wn.LIST,"notes")}catch(i){t?.(i)}})}async function cr(n){let e=Et.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),r={ownerId:e.uid,code:String(n.code||"").trim().slice(0,20),name:String(n.name||"").trim().slice(0,60),sector:String(n.sector||"").trim().slice(0,60),entryPlan:String(n.entryPlan||"").trim().slice(0,300),stopLoss:String(n.stopLoss||"").trim().slice(0,200),positionPlan:String(n.positionPlan||"").trim().slice(0,80),status:["watching","holding","exited","skipped"].includes(n.status)?n.status:"watching",note:String(n.note||"").trim().slice(0,600),createdAt:t,updatedAt:t};try{return await ku(bs(bn,"watchlist"),r)}catch(s){In(s,wn.CREATE,"watchlist")}}async function Ou(n,e){let t=new Date().toISOString(),r={...e.sector!==void 0?{sector:String(e.sector).trim().slice(0,60)}:{},...e.entryPlan!==void 0?{entryPlan:String(e.entryPlan).trim().slice(0,300)}:{},...e.stopLoss!==void 0?{stopLoss:String(e.stopLoss).trim().slice(0,200)}:{},...e.positionPlan!==void 0?{positionPlan:String(e.positionPlan).trim().slice(0,80)}:{},...e.status!==void 0&&["watching","holding","exited","skipped"].includes(e.status)?{status:e.status}:{},...e.note!==void 0?{note:String(e.note).trim().slice(0,600)}:{},updatedAt:t};try{return await qm(ws(bn,"watchlist",n),r)}catch(s){In(s,wn.UPDATE,`watchlist/${n}`)}}async function Zm(n){try{return await Pu(ws(bn,"watchlist",n))}catch(e){In(e,wn.DELETE,`watchlist/${n}`)}}async function eg(n){let e=Et.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),r=Math.min(100,Math.max(0,Math.round(Number(n.moodScore)||50))),s={ownerId:e.uid,tradeDate:String(n.tradeDate||"").trim().slice(0,10),title:String(n.title||"").trim().slice(0,120),content:String(n.content||"").trim().slice(0,3e3),discipline:["followed","partial","violated"].includes(n.discipline)?n.discipline:"followed",moodScore:r,createdAt:t,updatedAt:t};try{return await ku(bs(bn,"notes"),s)}catch(i){In(i,wn.CREATE,"notes")}}async function tg(n){try{return await Pu(ws(bn,"notes",n))}catch(e){In(e,wn.DELETE,`notes/${n}`)}}if(zm())throw new Error("Redirecting to localhost for authentication");var _={tab:"fupan",snapshot:null,latestSnapshot:null,fupanla:null,fupanSub:"market",fupanMarketMode:"tianti",fupanHighlightMode:"highlights",fupanPoolMode:"zb",fupanLhbMode:"matrix",fupanLhbCat:"all",lhbStockSort:{col:"net_amt",dir:"desc"},lhbRangeDays:5,lhbRangeData:null,lhbRangeLoading:!1,lhbRangeSort:"days",historyLhbData:null,historyPoolsData:null,lhbModal:{code:null,date:null,data:null,loading:!1},selectedLhbStock:null,fupanDrawdownSort:"dd",fupanThemeFilter:null,fupanReasonQuery:"",selectedFupanStock:null,activeHistoryDate:null,selectedLadderStock:null,selectedFocusCode:null,confirmDeleteKey:null,confirmDeleteTimer:null,user:null,profile:null,proData:null,watchlist:[],notes:[],unsubWatchlist:null,unsubNotes:null,calc:{name:"\u8363\u8054\u79D1\u6280",close:12.6,ret10:90.91,ret30:85.29,limitPct:10},charts:{},theme:localStorage.getItem("qt_theme")||"dark"},ko={watching:{label:"\u89C2\u5BDF\u4E2D",cls:"badge-accent"},holding:{label:"\u5DF2\u4ECB\u5165",cls:"badge-up"},exited:{label:"\u5DF2\u6B62\u76C8/\u51FA",cls:"badge-down"},skipped:{label:"\u5DF2\u653E\u5F03",cls:"badge-neutral"}},Mu={followed:{label:"\u4E25\u683C\u9075\u5B88",cls:"badge-down"},partial:{label:"\u57FA\u672C\u9075\u5B88",cls:"badge-warn"},violated:{label:"\u8FDD\u80CC\u7EAA\u5F8B",cls:"badge-up"}},Ts={free:{label:"\u4F53\u9A8C\u7248",cls:"badge-neutral"},standard:{label:"\u6807\u51C6\u4F1A\u5458",cls:"badge-accent"},vip:{label:"VIP \u4F1A\u5458",cls:"badge-up"}};function m(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function z(n,e=2800){let t=document.getElementById("toast");t&&(t.textContent=n,t.classList.remove("hidden"),clearTimeout(z._timer),z._timer=setTimeout(()=>t.classList.add("hidden"),e))}function ng(n){let e=document.getElementById("popup-fallback-banner"),t=document.getElementById("popup-fallback-text"),r=document.getElementById("open-browser-link");!e||!r||(n&&t&&(t.textContent=n),r.href=window.location.href,e.classList.remove("hidden"))}function EI(){document.getElementById("popup-fallback-banner")?.classList.add("hidden")}function rg(n){_.theme=n==="light"?"light":"dark",document.documentElement.setAttribute("data-theme",_.theme),localStorage.setItem("qt_theme",_.theme);let e=document.getElementById("theme-toggle");e&&(e.textContent=_.theme==="dark"?"\u2600":"\u263E");let t=document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",_.theme==="dark"?"#09090b":"#f4f4f5"),Do()}function re(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}function hr(n){if(_.charts[n]){try{_.charts[n].dispose()}catch{}delete _.charts[n]}}function Fu(n){if(!n)return"--:--";let e=new Date(Number(n)*1e3);return Number.isNaN(e.getTime())?"--:--":e.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:!1,timeZone:"Asia/Shanghai"})}function pg(n,e){return n==="danger"?`<span class="badge badge-up">${m(e||"\u6781\u5EA6\u5371\u9669")}</span>`:n==="warn"||n==="warning"?`<span class="badge badge-warn">${m(e||"\u8B66\u6212\u9632\u65AD\u677F")}</span>`:`<span class="badge badge-down">${m(e||"\u5B89\u5168\u57AB\u5145\u88D5")}</span>`}async function pr(){Qm()&&ng("\u68C0\u6D4B\u5230\u5904\u4E8E\u5185\u5D4C\u9884\u89C8\u7A97\u53E3\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002");try{return await Km(),EI(),z("\u5DF2\u767B\u5F55 Google \u8D26\u53F7"),!0}catch(n){if(console.warn("Google \u767B\u5F55\u5F02\u5E38:",n),Jm(n)){let t=(n?.code||"")==="auth/unauthorized-domain"?"\u5F53\u524D\u57DF\u540D\u767B\u5F55\u6388\u6743\u6B63\u5728\u751F\u6548\u4E2D\uFF08\u7EA6\u9700 1 \u5206\u949F\uFF09\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u6216\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u7A97\u53E3\u6253\u5F00\u3002":"\u767B\u5F55\u5F39\u7A97\u88AB\u62E6\u622A\u6216\u5DF2\u5173\u95ED\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002";ng(t),z(t,4200)}else z(`\u767B\u5F55\u5931\u8D25\uFF1A${n?.message||"\u8BF7\u7A0D\u540E\u91CD\u8BD5"}`,3500);return!1}}async function En(){return Et.currentUser?!0:pr()}function Uu(){let n=document.getElementById("auth-btn");if(n)if(_.user){let e=Ts[_.profile?.tier||"free"]||Ts.free,t=(_.user.displayName||_.user.email||"\u5DF2\u767B\u5F55").slice(0,8);n.classList.add("signed-in"),n.textContent=`${t} \xB7 ${e.label}`}else n.classList.remove("signed-in"),n.textContent="Google \u767B\u5F55"}function mg(n){return n==="github-pages"?"\u6700\u65B0\u5B9E\u65F6\u6E90":n==="cloud"?"\u4E91\u7AEF\u540C\u6B65":"\u5185\u7F6E\u57FA\u51C6"}function TI(){let n=document.getElementById("history-mode-banner"),e=document.getElementById("history-mode-text");!n||!e||(_.activeHistoryDate?(e.textContent=`\u6B63\u5728\u56DE\u770B\u5386\u53F2\u4EA4\u6613\u65E5 ${_.activeHistoryDate}\uFF08\u590D\u76D8\u65F6\u5149\u673A\u6A21\u5F0F\uFF0C\u89C2\u5BDF\u6C60\u4E0E\u7B14\u8BB0\u4ECD\u4E3A\u60A8\u5F53\u524D\u8D26\u6237\u6570\u636E\uFF09`,n.classList.remove("hidden")):n.classList.add("hidden"))}function AI(n){let e=Number(n)||0;return e<=0?"--":e>=1e8?`${(e/1e8).toFixed(2)}\u4EBF`:`${Math.round(e/1e4)}\u4E07`}function sg(n){let e=n?.mood||{},t=Array.isArray(e.tianti_stocks)?e.tianti_stocks:[],r=new Map;t.forEach(a=>{let c=a.plate_name||a.sector||"\u5176\u4ED6";r.has(c)||r.set(c,{name:c,count:0,amount_yi:0,codes:[]});let u=r.get(c);u.count+=1,u.codes.push(String(a.code||""))});let s=[...r.values()].sort((a,c)=>c.count-a.count).slice(0,6),i=new Map;return s.forEach((a,c)=>a.codes.forEach(u=>i.set(u,{name:a.name,idx:c}))),{source:_.activeHistoryDate?"history-snapshot":"bundle-fallback",date:n?.meta?.report_date||"",market_stats:{up_count:Number(e.up_count)||0,down_count:Number(e.down_count)||0,zt_count:Number(e.zt_count)||t.length,dt_count:Number(e.dt_count)||0,broken_ratio:Number(e.broken_ratio)||0,yesterday_zt_perf:Number(e.yesterday_zt_perf)||0},theme_summary:s,ladder_stocks:t.map(a=>{let c=String(a.code||""),u=i.get(c),d=!!a.is_first_board;return{code:c,symbol:a.symbol||c,name:a.name||"",height:Number(a.height)||1,time_sec:Number(a.first_limit_time)||0,time_label:d?"\u4E00\u5B57":Fu(a.first_limit_time),is_one_word:d,plate_name:a.plate_name||a.sector||"",theme_name:u?.name||a.plate_name||"\u5176\u4ED6",theme_idx:u?u.idx:5,float_yi:AI(a.float_market_val),order_yi:"--",limit_reason:a.limit_reason||""}}),plate_reasons:[],panmian_highlights:(e.panmian_events||[]).map(a=>({time_sec:Number(a.time_sec)||0,time_label:Fu(a.time_sec),tag_name:a.tag_name||"\u5F02\u52A8",tag_type:Number(a.tag_type)||1,plate_name:a.plate_name||"",detail:a.detail||"",stocks:a.stocks||[]})),abnormal:n?.dingpan_lite?.abnormal||null,dist_bins:e.distribution_bins||{}}}function SI(){return _.activeHistoryDate?{...sg(_.snapshot),lhb:_.historyLhbData||null,pools:_.historyPoolsData||null}:_.fupanla?{..._.fupanla,abnormal:_.fupanla.abnormal||_.snapshot?.dingpan_lite?.abnormal||null,dist_bins:_.fupanla.dist_bins||_.snapshot?.mood?.distribution_bins||{}}:sg(_.snapshot)}function xo(n,e=!1){_.snapshot=n,_.selectedLadderStock=null,_.selectedFupanStock=null;let t=n.meta||{},r=document.getElementById("header-date");if(r){let a=e?"\u5386\u53F2\u56DE\u653E":mg(n.source),c=!e&&t.stale_warning?` \xB7 \u6EDE\u540E${t.stale_days}\u5929`:"";r.textContent=`${t.report_date||"--"} \u2192 ${t.target_date||"--"} \xB7 ${a}${c}`}let s=n.strategy?.abnormal_radar||[];if(s.length>0){let a=s[0];_.calc={name:a.name||"\u793A\u4F8B\u6807\u7684",close:Number(a.latest_close)||10,ret10:Number(a.ret10)||0,ret30:Number(a.ret30)||0,limitPct:a.is_20cm?20:10}}let i=n.focus||[];i.length>0&&!i.some(a=>a.code===_.selectedFocusCode)&&(_.selectedFocusCode=i[0].code),TI()}function fr(){_e(),Ss(),No(),Ku(),Do()}var gg="qt_cache_snapshot_v1",yg="qt_cache_fupanla_v1";function _g(n,e){try{localStorage.setItem(n,JSON.stringify({savedAt:Date.now(),data:e}))}catch{}}function ig(n){try{let e=localStorage.getItem(n);if(!e)return null;let t=JSON.parse(e);return!t||!t.data||typeof t.data!="object"||Date.now()-(Number(t.savedAt)||0)>7*86400*1e3?null:t.data}catch{return null}}async function ju(){let n=await fetch("/api/snapshot");if(!n.ok)throw new Error("\u5FEB\u7167\u52A0\u8F7D\u5931\u8D25");let e=await n.json();_.latestSnapshot=e,_.activeHistoryDate=null,_g(gg,e),xo(e,!1),e.meta?.stale_warning&&z(`\u63D0\u793A\uFF1A\u5F53\u524D\u5FEB\u7167\u57FA\u51C6\u65E5\u4E3A ${e.meta.report_date}\uFF08\u8DDD\u4ECA ${e.meta.stale_days} \u5929\uFF09\uFF0C\u53EF\u524D\u5F80\u300C\u60C5\u7EEA\u8D26\u6237\u300D\u68C0\u67E5\u66F4\u65B0`,4500)}async function qu(n=!1){try{let t=await fetch(n?"/api/fupanla?force=1":"/api/fupanla");if(!t.ok)throw new Error(`HTTP ${t.status}`);let r=await t.json();_.fupanla=r,_g(yg,r)}catch(e){console.warn("\u83B7\u53D6 /api/fupanla \u5931\u8D25\uFF0C\u4FDD\u7559\u73B0\u6709\u7F13\u5B58/\u5FEB\u7167\u56DE\u9000:",e?.message||e),_.fupanla||(_.fupanla=null)}}async function og(n=5){let e=_.activeHistoryDate||_.fupanla?.lhb?.date||_.fupanla?.date||"";_.lhbRangeDays=n,_.lhbRangeLoading=!0,_.tab==="fupan"&&_.fupanSub==="market"&&_.fupanMarketMode==="lhb"&&_.fupanLhbMode==="range"&&_e();try{let t=e?`?days=${n}&end=${encodeURIComponent(e)}`:`?days=${n}`,r=await fetch(`/api/lhb/range${t}`),s=await r.json();_.lhbRangeData=r.ok?s:null}catch{_.lhbRangeData=null}finally{_.lhbRangeLoading=!1,_.tab==="fupan"&&_.fupanSub==="market"&&_.fupanMarketMode==="lhb"&&_.fupanLhbMode==="range"&&_e()}}async function ur(n){let e=String(n||"").trim(),t=_.latestSnapshot?.meta?.report_date||"";if(!e||e===t){vg();return}z(`\u6B63\u5728\u52A0\u8F7D ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C...`,2e3);try{let[r,s]=await Promise.all([fetch(`/api/snapshot/${encodeURIComponent(e)}`),fetch(`/api/lhb/by-date?date=${encodeURIComponent(e)}`).catch(()=>null)]),i=await r.json();if(!r.ok){z(i.error||`\u672A\u627E\u5230 ${e} \u7684\u5386\u53F2\u5F52\u6863`,3500);return}if(_.activeHistoryDate=e,_.lhbRangeData=null,s&&s.ok){let a=await s.json().catch(()=>null);_.historyLhbData=a?.lhb||null,_.historyPoolsData=a?.pools||null}else _.historyLhbData=null,_.historyPoolsData=null;xo(i,!0),fr(),z(`\u5DF2\u5207\u6362\u81F3 ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C`,2500)}catch{z("\u52A0\u8F7D\u5386\u53F2\u5FEB\u7167\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}}function vg(){_.latestSnapshot&&(_.activeHistoryDate=null,_.historyLhbData=null,_.historyPoolsData=null,_.lhbRangeData=null,xo(_.latestSnapshot,!1),fr(),z(`\u5DF2\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5 ${_.latestSnapshot.meta?.report_date||""}`,2200))}async function bg(){if(!_.user){_.profile=null,_.proData=null,Uu();return}try{let n=await Du(),[e,t]=await Promise.all([fetch("/api/membership",{headers:n}),fetch("/api/strategy/pro",{headers:n})]);e.ok&&(_.profile=await e.json()),t.ok&&(_.proData=await t.json())}catch(n){console.warn("\u83B7\u53D6\u8D26\u6237\u4E0E\u8FDB\u9636\u9884\u6848\u5931\u8D25:",n)}Uu(),Ss(),Ku()}function RI(){_.unsubWatchlist?.(),_.unsubNotes?.(),_.unsubWatchlist=null,_.unsubNotes=null,_.watchlist=[],_.notes=[]}function PI(n){RI(),n&&(_.unsubWatchlist=Ym(n.uid,e=>{_.watchlist=e,_.tab==="focus"&&zu()},e=>{z("\u89C2\u5BDF\u6C60\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}),_.unsubNotes=Xm(n.uid,e=>{_.notes=e,_.tab==="notes"&&Pg()},e=>{z("\u590D\u76D8\u7B14\u8BB0\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}))}function wg(n,e,t){let r=String(e||"").replace(/^(sh|sz|bj)/i,"").padStart(6,"0");for(let s of n.plate_reasons||[])for(let i of s.stocks||[])if(r&&i.code===r||t&&i.name===t)return{...i,group_plate:s.plate_name||""};return null}function kI(n){return n==="kaipanla-live"?{text:"\u5F00\u76D8\u5566\u76F4\u8FDE",cls:"badge-up"}:n==="history-snapshot"?{text:"\u5386\u53F2\u56DE\u653E",cls:"badge-accent"}:{text:"\u5FEB\u7167\u56DE\u9000",cls:"badge-neutral"}}function CI(n){if(!n||!n.available)return"";let e=[],t=new Set,r=(u,d)=>{(u||[]).forEach(f=>{let g=`${f.code}|${f.rule_short}`;t.has(g)||(t.add(g),e.push({...f,_label:d}))})};if(r(n.tomorrow_triggers,"\u660E\u65E5\u9884\u8B66"),r(n.today_triggers,"\u4ECA\u65E5\u89E6\u7EBF"),!e.length)return"";let s=e[0],i=Number(s.required_change_pct),a=Number.isFinite(i)?`${i>=0?"+":""}${i.toFixed(2)}%`:"--",c=Number(s.trigger_price)>0?`${Number(s.trigger_price).toFixed(2)}\u5143`:"--";return`
    <div class="fp-abn-strip">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">
        <span class="badge badge-up">\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8</span>
        <strong>${m(s.name)}</strong>
        <span class="muted mono">${m(s.rule_short||"")} \xB7 \u504F\u79BB${Number(s.deviation_pct||0).toFixed(1)}%</span>
        <span>\u518D\u6DA8 <strong class="up mono">${a}</strong>\uFF08<span class="mono">${c}</span>\uFF09\u89E6\u7EBF${e.length>1?` \xB7 \u5171 ${e.length} \u53EA`:""}</span>
      </div>
      <button type="button" class="btn btn-sm" id="fp-goto-abnormal">\u67E5\u770B\u8FDB\u5EA6\u6761 \u2192</button>
    </div>`}function xI(n){let e=_.fupanMarketMode,t=`
    <div class="fp-radios">
      <button type="button" class="fp-radio ${e==="tianti"?"active":""}" data-fp-mmode="tianti">
        <span>${e==="tianti"?"\u25CF":"\u25CB"}</span> \u6DA8\u505C\u5929\u68AF
      </button>
      <button type="button" class="fp-radio ${e==="lhb"?"active":""}" data-fp-mmode="lhb">
        <span>${e==="lhb"?"\u25CF":"\u25CB"}</span> \u9F99\u864E\u699C\u52A8\u5411
      </button>
    </div>`;if(e==="lhb"){let C=n.lhb||{},O=Array.isArray(C.items)?[...C.items]:[],B=Array.isArray(C.seat_matrix)?C.seat_matrix:[],M=C.stock_seats||{},$=_.fupanLhbMode||"matrix",X=_.fupanLhbCat||"all";if(!C.available||!O.length&&!B.length)return`
        ${t}
        <div class="fp-empty-card">
          <strong>\u9F99\u864E\u699C\u52A8\u5411 \xB7 \u6682\u65E0\u5F53\u65E5\u699C\u5355\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6216\u76D8\u540E\u699C\u5355\u5C1A\u672A\u53D1\u5E03\u65F6\u6682\u4E0D\u5C55\u793A\uFF0C\u56DE\u5230\u6700\u65B0\u6536\u76D8\u540E\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u3002
          </p>
        </div>`;let q=L=>{let ne=Number(L)||0,K=Math.abs(ne),oe=ne<0?"-":"";if(K>=1e8)return`${oe}${(K/1e8).toFixed(2)}\u4EBF`;if(K>=1e4){let Kt=K/1e4;return`${oe}${Kt>=100?Math.round(Kt):Kt.toFixed(1)}\u4E07`}return`${oe}${Math.round(K)}\u5143`},E={inst:{text:"\u673A\u6784",cls:"lhb-cat-inst"},north:{text:"\u5317\u5411",cls:"lhb-cat-north"},youzi:{text:"\u6E38\u8D44",cls:"lhb-cat-youzi"},foreign:{text:"\u5916\u8D44",cls:"lhb-cat-foreign"},quant:{text:"\u91CF\u5316",cls:"lhb-cat-quant"},retail:{text:"\u6563\u6237",cls:"lhb-cat-retail"}},v=B.filter(L=>X==="all"?!0:X==="inst"?L.category==="inst"||L.category==="north":X==="quant"?L.category==="quant"||L.category==="foreign":L.category===X),b=_.selectedLhbStock,I=b?O.find(L=>L.code===b):null,A=b?M[b]:null,k=b?`
        <div id="lhb-stock-drawer" class="panel" style="border-left:3px solid var(--accent)">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:15px">${m(I?.name||b)}</strong>
              <span class="mono dim" style="margin-left:6px">${m(I?.symbol||b)}</span>
              ${I?.is_3day?'<span class="lhb-tag-3d" style="margin-left:5px;padding:1px 4px">3\u65E5</span>':""}
              ${I?`<span class="mono ${I.change_pct>=0?"up":"down"}" style="margin-left:8px;font-weight:700">${I.change_pct>=0?"+":""}${I.change_pct.toFixed(2)}%</span>`:""}
            </div>
            <button type="button" class="icon-btn" id="lhb-close-drawer" aria-label="\u5173\u95ED\u5E2D\u4F4D\u8BE6\u60C5">\u2715</button>
          </div>
          ${I?.reason?`<div class="item-desc" style="margin-top:4px">${m(I.reason)}</div>`:""}
          ${(I?.seat_tags||[]).length?`<div class="lhb-seat-row-tags" style="margin-top:6px">
                  ${I.seat_tags.map(L=>`<span class="lhb-cat-badge ${E[L.category]?.cls||"lhb-cat-quant"}">${m(L.label)}</span>`).join("")}
                </div>`:""}
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="up">\u4E70\u5165\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(A?.buy||[]).slice(0,5).map(L=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${L.tag?`<span class="lhb-cat-badge ${E[L.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${m(L.tag)}</span>`:""}
                    <span class="muted">${m(L.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono up" style="white-space:nowrap">${q(L.buy_amt)}</strong>
                </div>`).join("")||'<div class="dim" style="font-size:11px">\u6682\u65E0\u660E\u7EC6</div>'}
            </div>
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="down">\u5356\u51FA\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(A?.sell||[]).slice(0,5).map(L=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${L.tag?`<span class="lhb-cat-badge ${E[L.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${m(L.tag)}</span>`:""}
                    <span class="muted">${m(L.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono down" style="white-space:nowrap">-${q(L.sell_amt)}</strong>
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
            <span class="badge badge-accent">${_.activeHistoryDate?"\u5386\u53F2\u56DE\u653E":"\u5F53\u65E5\u4E0A\u699C"} ${O.length} \u53EA \xB7 ${m(C.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="chip ${$==="matrix"?"active":""}" data-fp-lhb="matrix">\u5E2D\u4F4D\u77E9\u9635</button>
            <button type="button" class="chip ${$==="stocks"?"active":""}" data-fp-lhb="stocks">\u80A1\u7968</button>
            <button type="button" class="chip ${$==="dept"?"active":""}" data-fp-lhb="dept">\u8425\u4E1A\u90E8</button>
            <button type="button" class="chip ${$==="range"?"active":""}" data-fp-lhb="range">\u533A\u95F4\u699C</button>
          </div>
        </div>
        ${$==="matrix"?`<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px">
                ${[["all",`\u5168\u90E8(${B.length})`],["inst","\u673A\u6784/\u5317\u5411"],["youzi","\u4E00\u7EBF\u6E38\u8D44"],["quant","\u5916\u8D44/\u91CF\u5316"],["retail","\u6563\u6237\u5E2D\u4F4D"]].map(([L,ne])=>`<button type="button" class="btn btn-sm ${X===L?"btn-primary":""}" style="padding:3px 9px;font-size:11px;white-space:nowrap" data-fp-lhbcat="${L}">${ne}</button>`).join("")}
              </div>`:$==="range"?`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                  ${[3,5,10].map(L=>`<button type="button" class="btn btn-sm ${_.lhbRangeDays===L?"btn-primary":""}" style="padding:3px 10px;font-size:11px" data-lhb-rdays="${L}">\u8FD1${L}\u65E5</button>`).join("")}
                  <span class="dim" style="font-size:11px;margin-left:4px">\u6392\u5E8F\uFF1A</span>
                  <button type="button" class="btn btn-sm ${_.lhbRangeSort==="days"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="days">\u6309\u4E0A\u699C\u5929\u6570</button>
                  <button type="button" class="btn btn-sm ${_.lhbRangeSort==="net"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="net">\u6309\u533A\u95F4\u51C0\u4E70</button>
                </div>`:""}
        <div class="dim" style="font-size:10px;margin-top:6px">
          \u6E38\u8D44\u6807\u7B7E\u6309\u8FD1\u4E00\u5E74\u516C\u5F00\u62A5\u9053\u6574\u7406\uFF08\u5DF2\u9002\u914D\u56FD\u6CF0\u6D77\u901A\u66F4\u540D\uFF09\uFF1B\u70B9\u51FB\u4EFB\u610F\u80A1\u7968\u5F39\u51FA <strong>65\u65E5 K \u7EBF\u7EA2\u300C\u699C\u300D\u6253\u70B9 + \u4E70\u5356\u8425\u4E1A\u90E8\u53CC\u884C\u91D1\u989D</strong> \u8BE6\u60C5\u3002
        </div>
      </div>`;if($==="matrix")return`
        ${t}
        ${w}
        <div class="lhb-matrix">
          ${v.map(L=>{let ne=E[L.category]||E.quant;return`
                <div class="lhb-row">
                  <div class="lhb-seat-col" title="${m(L.tag_note||"")}">
                    <div class="lhb-seat-sticky">
                      <span class="lhb-cat-badge ${ne.cls}">${ne.text}</span>
                      <div class="lhb-seat-name">${m(L.label)}</div>
                      ${L.buy_total>0?`<div class="lhb-seat-stat mono up">\u4E70: ${q(L.buy_total)}</div>`:""}
                      ${L.sell_total<0?`<div class="lhb-seat-stat mono down">\u5356: ${q(L.sell_total)}</div>`:""}
                    </div>
                  </div>
                  <div class="lhb-stocks-grid">
                    ${(L.stocks||[]).map(K=>`
                      <button type="button" class="lhb-stock-cell" data-lhb-open="${m(K.code)}">
                        <span class="lhb-sname-wrap">
                          <span class="lhb-sname">${m(K.name)}</span>
                          ${K.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </span>
                        <span class="lhb-amt mono ${K.amount>=0?"up":"down"}">(${q(K.amount)})</span>
                      </button>`).join("")}
                  </div>
                </div>`}).join("")}
        </div>`;if($==="range"){if(_.lhbRangeLoading)return`${t}${w}<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u805A\u5408\u8FD1 ${_.lhbRangeDays} \u65E5\u9F99\u864E\u699C\u4E0A\u699C\u9891\u6B21...</p></div>`;let L=_.lhbRangeData,ne=Array.isArray(L?.items)?[...L.items]:[];return ne.length?(ne.sort((K,oe)=>_.lhbRangeSort==="net"?oe.net_total-K.net_total:oe.days_count-K.days_count||oe.net_total-K.net_total),`
        ${t}
        ${w}
        <div class="panel">
          <div class="panel-header" style="flex-wrap:wrap">
            <div class="panel-title">\u8FD1 ${m(L.days)} \u65E5\u53CD\u590D\u4E0A\u699C\u62B1\u56E2\u699C</div>
            <span class="panel-sub mono">${m(L.start_date)} ~ ${m(L.end_date)}</span>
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
                ${ne.map(K=>`
                  <tr class="clickable" data-lhb-open="${m(K.code)}" data-lhb-date="${m(K.latest_date)}">
                    <td>
                      <div class="lhb-sname-wrap">
                        <strong>${m(K.name)}</strong>
                        ${K.has_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                      </div>
                      <div class="mono dim" style="font-size:10px">${m(K.code)} \xB7 \u6700\u8FD1 ${m(String(K.latest_date).slice(5))}</div>
                    </td>
                    <td style="text-align:center"><span class="badge ${K.days_count>=3?"badge-up":"badge-warn"} mono">${m(K.days_count)}\u5929</span></td>
                    <td class="mono ${K.net_total>=0?"up":"down"}" style="text-align:right"><strong>${K.net_total>=0?"+":""}${q(K.net_total)}</strong></td>
                    <td class="mono muted" style="text-align:right">${(K.buy_total/1e8).toFixed(2)}/${(K.sell_total/1e8).toFixed(2)}</td>
                    <td class="mono ${K.latest_pct>=0?"up":"down"}" style="text-align:right">${K.latest_pct>=0?"+":""}${K.latest_pct.toFixed(2)}%</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`):`${t}${w}<div class="fp-empty-card">\u6682\u65E0\u533A\u95F4\u9F99\u864E\u699C\u6570\u636E</div>`}if($==="dept"){let L=Array.isArray(C.dept_ranking)?C.dept_ranking:[];return`
        ${t}
        ${w}
        <div class="panel">
          <div class="panel-header">
            <div class="panel-title">\u6D3B\u8DC3\u8425\u4E1A\u90E8\u6392\u884C</div>
            <span class="panel-sub mono">Top ${L.length}\uFF08\u6309\u603B\u6210\u4EA4\u989D\uFF09</span>
          </div>
          ${L.map(ne=>`
            <div class="list-item">
              <div class="item-top" style="flex-wrap:wrap;gap:6px">
                <div style="min-width:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  ${ne.tag?`<span class="lhb-cat-badge ${E[ne.category]?.cls||"lhb-cat-quant"}">${m(ne.tag)}</span>`:""}
                  <strong style="font-size:12px">${m(ne.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</strong>
                </div>
                <div class="mono" style="font-size:11px;display:flex;gap:8px;white-space:nowrap">
                  <span class="up">\u4E70 ${q(ne.buy_total)}</span>
                  <span class="down">\u5356 ${q(ne.sell_total)}</span>
                  <strong class="${ne.net_total>=0?"up":"down"}">\u51C0 ${ne.net_total>=0?"+":""}${q(ne.net_total)}</strong>
                </div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                ${(ne.stocks||[]).map(K=>`
                  <button type="button" class="stock-pill" data-lhb-open="${m(K.code)}">
                    <span>${m(K.name)}</span>
                    ${K.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                    <span class="mono ${K.net_amt>=0?"up":"down"}" style="font-size:10px">${K.net_amt>=0?"+":""}${q(K.net_amt)}</span>
                  </button>`).join("")}
              </div>
            </div>`).join("")}
        </div>`}let ve=_.lhbStockSort||{col:"net_amt",dir:"desc"},Je=(L,ne)=>Number(L[ne])||0,Oo=[...O].sort((L,ne)=>ve.dir==="asc"?Je(L,ve.col)-Je(ne,ve.col):Je(ne,ve.col)-Je(L,ve.col)),Fe=L=>ve.col===L?ve.dir==="asc"?" \u25B2":" \u25BC":" \u2195",Ue=L=>ve.col===L?"active":"",Ye=L=>ve.col===L?"lhb-sort-col-active":"";return`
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
              ${Oo.map(L=>{let ne=`${L.net_amt>=0?"+":""}${q(L.net_amt)}`,K=L.accum_amount>0?q(L.accum_amount):"--",oe=L.free_cap>0?q(L.free_cap):"--",Kt=L.total_cap>0?q(L.total_cap):"--";return`
                    <tr class="clickable" data-lhb-open="${m(L.code)}">
                      <td>
                        <div class="lhb-sname-wrap">
                          <strong>${m(L.name)}</strong>
                          ${L.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </div>
                        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:10px">
                          <span class="mono dim">${m(L.code)}</span>
                          ${L.industry?`<span style="color:var(--accent)">${m(L.industry)}</span>`:""}
                        </div>
                        ${(L.seat_tags||[]).length?`<div class="lhb-seat-row-tags">
                                ${L.seat_tags.map(Tt=>`<span class="lhb-cat-badge ${E[Tt.category]?.cls||"lhb-cat-quant"}">${m(Tt.label)}</span>`).join("")}
                              </div>`:""}
                      </td>
                      <td class="mono ${Ye("change_pct")} ${L.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${L.change_pct>=0?"+":""}${L.change_pct.toFixed(2)}%</strong></td>
                      <td class="mono ${Ye("net_amt")} ${L.net_amt>=0?"up":"down"}" style="text-align:right"><strong>${ne}</strong></td>
                      <td class="mono ${Ye("turnover_pct")} muted" style="text-align:right">${L.turnover_pct>0?`${L.turnover_pct.toFixed(1)}%`:"--"}</td>
                      <td class="mono ${Ye("accum_amount")}" style="text-align:right">${K}</td>
                      <td class="mono ${Ye("free_cap")} muted" style="text-align:right">${oe}</td>
                      <td class="mono ${Ye("total_cap")} muted" style="text-align:right">${Kt}</td>
                    </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>`}let r=Array.isArray(n.theme_summary)?n.theme_summary.slice(0,6):[],s=Array.isArray(n.ladder_stocks)?n.ladder_stocks:[],i=_.fupanThemeFilter,a=r.length?`
      <div class="fp-theme-grid">
        ${r.map((C,O)=>{let B=i===C.name,M=Number(C.amount_yi)||0,$=M>0?`\u6210\u4EA4\u989D${Math.floor(M)}\u4EBF`:"\u70B9\u51FB\u7B5B\u9009\u9AD8\u4EAE";return`
              <button type="button" class="fp-theme-card ${B?"active":""}" data-fp-theme="${m(C.name)}">
                <div class="fp-theme-name tc-${O%6}">${m(C.name)}(${m(C.count)})</div>
                <div class="fp-theme-amt mono">${$}</div>
              </button>`}).join("")}
      </div>
      ${i?`<div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;padding:0 2px">
               <span class="muted">\u5DF2\u7B5B\u9009\u9AD8\u4EAE\u9898\u6750\uFF1A<strong class="up">${m(i)}</strong></span>
               <button type="button" class="btn btn-sm" id="fp-clear-theme">\u6E05\u9664\u7B5B\u9009</button>
             </div>`:""}`:"",c=new Map;s.forEach(C=>{let O=Math.max(1,Number(C.height)||1);c.has(O)||c.set(O,[]),c.get(O).push(C)});let u=[...c.keys()].sort((C,O)=>O-C);u.forEach(C=>{c.get(C).sort((O,B)=>O.is_one_word!==B.is_one_word?O.is_one_word?-1:1:(Number(O.time_sec)||0)-(Number(B.time_sec)||0))});let d=u.length?`
      <div class="fp-matrix">
        ${u.map(C=>{let O=C===1?"\u9996\u677F":`${C}\u677F`,B=c.get(C);return`
              <div class="fp-row">
                <div class="fp-row-label mono">${O}</div>
                <div class="fp-row-cells">
                  ${B.map(M=>{let $=_.selectedFupanStock===M.code,X=!i||M.theme_name===i||M.plate_name===i,q=`tc-${Math.min(5,Math.max(0,Number(M.theme_idx??5)))}`;return`
                        <button type="button" class="fp-cell ${$?"selected":""} ${X?"":"dimmed"}" data-fp-stock="${m(M.code)}">
                          <span class="fp-time mono ${M.is_one_word?"oneword":""}">${m(M.time_label||"--:--")}</span>
                          <span class="fp-sname">${m(M.name)}</span>
                          <span class="fp-splate ${q}">${m(M.plate_name||M.theme_name||"")}</span>
                        </button>`}).join("")}
                </div>
              </div>`}).join("")}
      </div>`:'<div class="fp-empty-card">\u6682\u65E0\u6DA8\u505C\u5929\u68AF\u6570\u636E</div>',f=s.find(C=>C.code===_.selectedFupanStock),g=f?wg(n,f.code,f.name):null,y=Array.isArray(_.snapshot?.focus)?_.snapshot.focus:[],S=f?y.find(C=>C.name===f.name||C.code===f.symbol||String(C.code||"").endsWith(f.code)):null,T=f?`
      <div id="fp-stock-drawer" class="panel" style="border-left:3px solid var(--up)">
        <div class="item-top" style="flex-wrap:wrap">
          <div>
            <strong style="font-size:15px">${m(f.name)}</strong>
            <span class="mono dim" style="margin-left:6px">${m(f.symbol||f.code)}</span>
            <span class="badge badge-up mono" style="margin-left:6px">${m(g?.height_desc||(f.height===1?"\u9996\u677F":`${f.height}\u677F`))}</span>
            <span class="badge badge-neutral" style="margin-left:4px">${m(f.plate_name||f.theme_name||"")}</span>
          </div>
          <button type="button" class="icon-btn" id="fp-close-drawer" aria-label="\u5173\u95ED\u8BE6\u60C5">\u2715</button>
        </div>
        <div class="sub-facts">
          <span class="sub-fact-pill mono">\u5C01\u677F\uFF1A${m(f.time_label||"--:--")}</span>
          <span class="sub-fact-pill mono">\u5B9E\u9645\u6D41\u901A\uFF1A${m(g?.float_yi||f.float_yi||"--")}</span>
          <span class="sub-fact-pill mono">\u5C01\u5355\uFF1A${m(g?.order_yi||f.order_yi||"--")}</span>
          ${g?`<span class="sub-fact-pill">\u5F00\u677F\uFF1A${m(g.opened||"--")}</span>`:""}
          ${g?.turnover_pct?`<span class="sub-fact-pill mono">\u6362\u624B\uFF1A${g.turnover_pct.toFixed(1)}%</span>`:""}
        </div>
        <div class="fp-reason-body">${m(g?.reason_text||f.limit_reason||"\u6682\u65E0\u8BE6\u7EC6\u6DA8\u505C\u903B\u8F91\u8BF4\u660E\uFF0C\u53EF\u5207\u6362\u81F3\u300C\u6DA8\u505C\u539F\u56E0\u300D\u6216\u70B9\u51FB\u4E0B\u65B9\u67E5\u770B K \u7EBF")}</div>
        <div class="drawer-actions">
          <button type="button" class="btn btn-sm" id="fp-open-kline">${S?"\u770B\u65E5 K \u7EBF \u2192":"\u9884\u586B\u89C2\u5BDF\u6C60 \u2192"}</button>
          <button type="button" class="btn btn-primary btn-sm" id="fp-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
        </div>
      </div>`:"",P=Array.isArray(_.snapshot?.history)&&_.snapshot.history.length?`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">\u8FD1 30 \u65E5\u6700\u9AD8\u8FDE\u677F\u9AD8\u5EA6\u6298\u7EBF\u56FE</div>
          <span class="panel-sub">\u6298\u7EBF=\u5386\u53F2\u6700\u9AD8\u677F\u53E3\u5F84 \xB7 \u67F1\u72B6=\u6DA8\u505C\u5BB6\u6570\uFF08\u6781\u503C\u5DF2\u622A\u9876\uFF09\xB7 \u70B9\u51FB\u65E5\u671F\u56DE\u6EAF</span>
        </div>
        <div id="chart-height-fp" class="chart-box" style="height:210px"></div>
      </div>`:"";return`${t}${a}${d}${T}${P}`}function NI(n){let e=_.fupanHighlightMode,t=n.pools||{},r=(t.zb_count||0)+(t.dt_count||0),s=`
    <div class="fp-radios fp-radios-3">
      <button type="button" class="fp-radio ${e==="highlights"?"active":""}" data-fp-hmode="highlights">
        <span>${e==="highlights"?"\u25CF":"\u25CB"}</span> \u76D8\u9762\u4EAE\u70B9
      </button>
      <button type="button" class="fp-radio ${e==="drawdown"?"active":""}" data-fp-hmode="drawdown">
        <span>${e==="drawdown"?"\u25CF":"\u25CB"}</span> \u5927\u5E45\u56DE\u64A4
      </button>
      <button type="button" class="fp-radio ${e==="pools"?"active":""}" data-fp-hmode="pools">
        <span>${e==="pools"?"\u25CF":"\u25CB"}</span> \u70B8\u677F/\u8DCC\u505C${r>0?`<span class="mono muted" style="font-size:10px;margin-left:2px">${r}</span>`:""}
      </button>
    </div>`;if(e==="pools"){let a=_.fupanPoolMode==="dt"?"dt":"zb",c=Array.isArray(t.zb)?t.zb:[],u=Array.isArray(t.dt)?t.dt:[],d=Number(t.zb_count??c.length)||0,f=Number(t.dt_count??u.length)||0;if(!t.available&&!c.length&&!u.length)return`
        ${s}
        <div class="fp-empty-card">
          <strong>\u70B8\u677F/\u8DCC\u505C\u6C60 \xB7 \u6682\u65E0\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5F53\u524D\u65E5\u671F\u6682\u672A\u8FD4\u56DE\u4E1C\u8D22\u70B8\u677F\u6216\u8DCC\u505C\u6C60\u6570\u636E\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u91CD\u8BD5\u3002
          </p>
        </div>`;let g=`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">${a==="zb"?"\u4ECA\u65E5\u70B8\u677F\u6C60\uFF08\u89E6\u677F\u672A\u5C01\uFF09":"\u4ECA\u65E5\u8DCC\u505C\u6C60\uFF08\u6309\u5C01\u5355\u964D\u5E8F\uFF09"}</div>
            <span class="badge ${a==="zb"?"badge-warn":"badge-down"}">\u4E1C\u8D22\u76F4\u8FDE ${m(t.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="chip ${a==="zb"?"active":""}" data-fp-pool="zb">\u70B8\u677F\u6C60 (${d})</button>
            <button type="button" class="chip ${a==="dt"?"active":""}" data-fp-pool="dt">\u8DCC\u505C\u6C60 (${f})</button>
          </div>
        </div>
        ${a==="zb"?c.length?`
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
                ${c.map(y=>`
                  <tr class="clickable" data-jump-name="${m(y.name)}" data-jump-code="${m(y.symbol||y.code)}">
                    <td>
                      <strong>${m(y.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${m(y.code)}</span>
                        ${y.plate?` \xB7 <span style="color:var(--accent)">${m(y.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(y.price||0).toFixed(2)}</div>
                      <div class="${y.change_pct>=0?"up":"down"}" style="font-weight:700">${y.change_pct>=0?"+":""}${Number(y.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono muted" style="text-align:center">${m(y.first_time||"--:--")}</td>
                    <td style="text-align:center;font-size:11px">
                      <span class="badge badge-warn mono">${m(y.open_count||0)}\u6B21</span>
                      ${y.zt_stat?`<div class="dim mono" style="margin-top:2px;font-size:10px">${m(y.zt_stat)}</div>`:""}
                    </td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(y.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(y.turnover_pct||0).toFixed(1)}%</div>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:'<div class="fp-empty-card">\u5F53\u65E5\u6682\u65E0\u70B8\u677F\u4E2A\u80A1</div>':u.length?`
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
                ${u.map(y=>`
                  <tr class="clickable" data-jump-name="${m(y.name)}" data-jump-code="${m(y.symbol||y.code)}">
                    <td>
                      <strong>${m(y.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${m(y.code)}</span>
                        ${y.plate?` \xB7 <span style="color:var(--accent)">${m(y.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(y.price||0).toFixed(2)}</div>
                      <div class="down" style="font-weight:700">${Number(y.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono" style="text-align:center;font-size:11px">
                      <div class="muted">${m(y.last_time||"--:--")}</div>
                      <div class="down" style="font-size:10px">${Number(y.days||1)>1?`\u8FDE\u8DCC${y.days}\u5929`:"\u9996\u677F\u8DCC\u505C"}</div>
                    </td>
                    <td class="mono down" style="text-align:right"><strong>${Number(y.fund_wan||0).toLocaleString("zh-CN")}</strong></td>
                    <td class="mono muted" style="text-align:center">${m(y.open_count||0)}</td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(y.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(y.turnover_pct||0).toFixed(1)}%</div>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:'<div class="fp-empty-card">\u5F53\u65E5\u6682\u65E0\u8DCC\u505C\u4E2A\u80A1</div>'}
      </div>`;return`${s}${g}`}if(e==="drawdown"){let a=n.drawdown||{},c=Array.isArray(a.items)?[...a.items]:[],u=_.fupanDrawdownSort||"dd",d=c.sort((f,g)=>u==="pct"?f.change_pct-g.change_pct:f.max_drawdown_pct-g.max_drawdown_pct);return!a.available||!d.length?`
        ${s}
        <div class="fp-empty-card">
          <strong>\u5927\u5E45\u56DE\u64A4 \xB7 \u6682\u65E0\u5F53\u65E5\u5B9E\u7B97\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6682\u4E0D\u56DE\u7B97\u76D8\u4E2D\u6700\u9AD8\u4EF7\u56DE\u64A4\uFF1B\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5373\u53EF\u5B9E\u65F6\u8BA1\u7B97\u6628\u65E5\u6DA8\u505C + \u4ECA\u65E5\u70B8\u677F\u80A1\u7684\u6700\u5927\u56DE\u64A4\u3002
          </p>
        </div>`:`
      ${s}
      <div class="alert-bar amber" style="font-size:12px">
        <strong>(${d.length}\u4E2A)</strong> \u7EDF\u8BA1\u53E3\u5F84\uFF1A\u6628\u65E5\u6DA8\u505C(${m(a.prev_date||"")}) + \u4ECA\u65E5\u70B8\u677F\u80A1\uFF08\u5171 ${m(a.pool_count||d.length)} \u53EA\uFF09\uFF0C\u6309 <strong>(\u6536\u76D8\u4EF7 / \u5F53\u65E5\u6700\u9AD8\u4EF7 - 1)</strong> \u5B9E\u65F6\u8BA1\u7B97\uFF08\u4E0E\u5F00\u76D8\u5566\u516C\u5F0F\u4E00\u81F4\uFF09\u3002
      </div>
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u5927\u5E45\u56DE\u64A4\u699C</div>
            <span class="badge badge-warn">\u4E1C\u8D22+\u817E\u8BAF\u5B9E\u7B97</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="chip ${u==="dd"?"active":""}" data-fp-ddsort="dd">\u6309\u6700\u5927\u56DE\u64A4</button>
            <button type="button" class="chip ${u==="pct"?"active":""}" data-fp-ddsort="pct">\u6309\u5F53\u65E5\u6DA8\u5E45</button>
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
              ${d.map(f=>`
                <tr class="clickable" data-jump-name="${m(f.name)}" data-jump-code="${m(f.symbol||f.code)}">
                  <td><strong>${m(f.name)}</strong><div class="mono dim" style="font-size:10px">${m(f.code)}</div></td>
                  <td class="mono ${f.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${f.change_pct>=0?"+":""}${f.change_pct.toFixed(2)}%</strong></td>
                  <td class="mono down" style="text-align:right"><strong>${f.max_drawdown_pct.toFixed(2)}%</strong></td>
                  <td style="font-size:11px">
                    <span style="color:var(--accent)">${m(f.plate||"--")}</span>
                    <div class="dim">${m(f.source_tag||"")}</div>
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`}let i=Array.isArray(n.panmian_highlights)?n.panmian_highlights:[];return i.length?`
    ${s}
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u76D8\u9762\u4EAE\u70B9\u65F6\u95F4\u7EBF</div>
        <span class="panel-sub mono">${i.length} \u6761</span>
      </div>
      ${i.map(a=>`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <span class="mono dim">${m(a.time_label||Fu(a.time_sec))}</span>
              <span class="badge ${a.tag_type===2?"badge-up":"badge-neutral"}" style="margin-left:6px">${m(a.tag_name||"\u5F02\u52A8")}</span>
              ${a.plate_name?`<strong style="margin-left:6px;font-size:12px">${m(a.plate_name)}</strong>`:""}
            </div>
          </div>
          <div class="item-desc">${m(a.detail||"")}</div>
          ${Array.isArray(a.stocks)&&a.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                  ${a.stocks.slice(0,6).map(c=>{let u=Array.isArray(c)?c[1]:c?.name||c?.Name||"",d=Array.isArray(c)?c[0]:c?.code||c?.Code||"";return u?`<button type="button" class="stock-pill" data-jump-name="${m(u)}" data-jump-code="${m(d)}">${m(u)}</button>`:""}).join("")}
                </div>`:""}
        </div>`).join("")}
    </div>`:`${s}<div class="fp-empty-card">\u6682\u65E0\u76D8\u9762\u4EAE\u70B9\u65F6\u95F4\u7EBF\u6570\u636E</div>`}function DI(n){let e=n.market_stats||{},t=n.dist_bins||{},r=Number(t.up_num)||Number(e.zt_count)||0,s=Number(t.down_num)||Number(e.dt_count)||0,i=Number(e.yesterday_zt_perf||0),a=String(_.fupanReasonQuery||"").trim().toLowerCase(),c=Array.isArray(n.plate_reasons)?n.plate_reasons:[],u=c.map(d=>{if(!a)return d;let f=String(d.plate_name||"").toLowerCase().includes(a),g=(d.stocks||[]).filter(y=>f||String(y.name||"").toLowerCase().includes(a)||String(y.code||"").toLowerCase().includes(a)||String(y.plate_tag||"").toLowerCase().includes(a)||String(y.reason_text||"").toLowerCase().includes(a));return{...d,stocks:g}}).filter(d=>(d.stocks||[]).length>0);return`
    <div style="display:flex;gap:8px;align-items:center">
      <input id="fp-reason-search" class="input" type="search" placeholder="\u8BF7\u8F93\u5165\u677F\u5757/\u4E2A\u80A1/\u6DA8\u505C\u5173\u952E\u5B57\uFF08\u5982 \u91CF\u5B50 / \u6052\u5B9D / \u673A\u5668\u4EBA\uFF09" value="${m(_.fupanReasonQuery)}" />
      ${_.fupanReasonQuery?'<button type="button" class="btn btn-sm" id="fp-reason-clear">\u6E05\u7A7A</button>':""}
    </div>

    <div class="fp-summary-grid">
      <div class="fp-summary-cell">
        <span class="muted">\u6DA8\u8DCC\u5BF9\u6BD4</span>
        <span class="mono"><strong class="up">${m(e.up_count??0)}</strong> : <strong class="down">${m(e.down_count??0)}</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">\u6628\u65E5\u6DA8\u505C\u8868\u73B0</span>
        <span class="mono ${i>=0?"up":"down"}"><strong>${i>=0?"+":""}${i.toFixed(2)}%</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">\u6DA8\u8DCC\u505C(\u542BST/\u5317\u4EA4)</span>
        <span class="mono"><strong class="up">${m(r)}</strong> : <strong class="down">${m(s)}</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">\u7834\u677F\u7387</span>
        <span class="mono up"><strong>${Number(e.broken_ratio||0).toFixed(2)}%</strong></span>
      </div>
    </div>

    <div id="fp-reasons-list">
      ${Ig(u,c.length>0,a)}
    </div>`}function Ig(n,e,t){return e?n.length?n.map(r=>`
      <div class="fp-reason-card">
        <div class="fp-plate-bar">
          <span>${m(r.plate_name)} <span style="font-size:12px;font-weight:500;opacity:0.9">${m(r.stocks.length)}\u5BB6\u6DA8\u505C</span></span>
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
          ${(r.stocks||[]).map(s=>`
            <div class="fp-reason-item">
              <div class="fp-reason-head">
                <button type="button" class="fp-reason-stock-btn" data-jump-name="${m(s.name)}" data-jump-code="${m(s.symbol||s.code)}">
                  <strong>${m(s.name)}</strong>
                  <span class="mono dim" style="font-size:10px">${m(s.code)}</span>
                </button>
                <span class="mono r-center">${m(s.time_label||"--:--")}</span>
                <span class="r-center" style="color:var(--accent);font-weight:600;font-size:11px">${m(s.height_desc||"\u9996\u677F")}</span>
                <span class="mono r-right">${m(s.float_yi||"--")}</span>
                <span class="r-center" style="font-size:11px;color:var(--accent);line-height:1.25">${m(s.plate_tag||r.plate_name||"--")}</span>
                <span class="r-center ${s.opened==="\u662F"?"warn":""}">${m(s.opened||"\u5426")}</span>
                <span class="mono r-right">${m(s.order_yi||"--")}</span>
              </div>
              <div class="fp-reason-body">${m(s.reason_text||"\u6682\u65E0\u8BE6\u7EC6\u6DA8\u505C\u903B\u8F91")}</div>
            </div>`).join("")}
        </div>
      </div>`).join(""):`<div class="fp-empty-card">\u672A\u627E\u5230\u5339\u914D\u300C${m(t)}\u300D\u7684\u6DA8\u505C\u677F\u5757\u6216\u903B\u8F91</div>`:`
      <div class="fp-empty-card">
        <strong>\u5F53\u524D\u4E3A\u5FEB\u7167/\u5386\u53F2\u6A21\u5F0F\uFF0C\u672A\u5305\u542B\u5B8C\u6574\u677F\u5757\u6DA8\u505C\u539F\u56E0\u660E\u7EC6</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u786E\u4FDD\u76F4\u8FDE\u5F00\u76D8\u5566\u590D\u76D8\u5566\u63A5\u53E3\u6B63\u5E38\uFF0C\u5373\u53EF\u67E5\u770B 1./2. \u5B8C\u6574\u6DA8\u505C\u903B\u8F91\u3002</p>
      </div>`}function ag(n){n?.querySelectorAll("[data-jump-name]").forEach(e=>{e.addEventListener("click",()=>mr(e.getAttribute("data-jump-name"),e.getAttribute("data-jump-code")||""))})}function _e(){let n=document.getElementById("tab-fupan");if(!n||!_.snapshot&&!_.fupanla)return;let e=SI(),t=e.market_stats||{},r=kI(e.source),s=_.fupanSub,i=Number(t.yesterday_zt_perf||0),a=e.date||_.snapshot?.meta?.report_date||"--",c=(_.snapshot?.history||[]).map(T=>String(T.date||"").trim()).filter(Boolean);a&&a!=="--"&&!c.includes(a)&&c.push(a);let u=[...new Set(c)].sort((T,P)=>T<P?1:T>P?-1:0),d=u.indexOf(a),f=d>=0&&d+1<u.length?u[d+1]:"",g=d>0?u[d-1]:"",y=s==="highlights"?NI(e):s==="reasons"?DI(e):xI(e);n.innerHTML=`
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        <span>\u6DA8\u505C<b class="up mono">${m(t.zt_count??0)}</b></span>
        <span class="dim">/</span>
        <span>\u8DCC\u505C<b class="down mono">${m(t.dt_count??0)}</b></span>
        <span class="dim">|</span>
        <span>\u6DA8\u8DCC <strong class="up mono">${m(t.up_count??0)}</strong>:<strong class="down mono">${m(t.down_count??0)}</strong></span>
        <span class="dim">|</span>
        <span>\u6628\u677F <strong class="mono ${i>=0?"up":"down"}">${i>=0?"+":""}${i.toFixed(2)}%</strong></span>
        <span class="dim">|</span>
        <span>\u7834\u677F <strong class="mono up">${Number(t.broken_ratio||0).toFixed(1)}%</strong></span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <span class="badge ${r.cls}">${r.text}</span>
        <div class="fp-date-switcher" style="display:inline-flex;align-items:center;gap:4px">
          <button type="button" class="btn btn-sm" id="fp-date-prev" ${f?"":"disabled"} title="${f?`\u4E0A\u4E00\u4EA4\u6613\u65E5 ${f}`:"\u5DF2\u662F\u8BB0\u5F55\u6700\u65E9\u65E5\u671F"}" style="padding:2px 6px">\u25C0</button>
          <select id="fp-date-select" class="select mono" aria-label="\u5207\u6362\u590D\u76D8\u4EA4\u6613\u65E5" style="height:26px;padding:0 6px;font-size:12px;width:auto;min-width:108px">
            ${u.length?u.map(T=>`<option value="${m(T)}" ${T===a?"selected":""}>${m(T)}</option>`).join(""):`<option value="${m(a)}" selected>${m(a)}</option>`}
          </select>
          <button type="button" class="btn btn-sm" id="fp-date-next" ${g?"":"disabled"} title="${g?`\u4E0B\u4E00\u4EA4\u6613\u65E5 ${g}`:"\u5DF2\u662F\u6700\u65B0\u4EA4\u6613\u65E5"}" style="padding:2px 6px">\u25B6</button>
        </div>
        <button type="button" class="btn btn-sm" id="fp-refresh-btn" title="\u5237\u65B0\u590D\u76D8\u5566\u6570\u636E">\u21BB</button>
      </div>
    </div>

    ${CI(e.abnormal)}

    <div class="fp-subtabs" role="tablist" aria-label="\u590D\u76D8\u5566\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${s==="highlights"?"active":""}" data-fp-sub="highlights">\u76D8\u9762\u68B3\u7406</button>
      <button type="button" class="fp-subtab ${s==="market"?"active":""}" data-fp-sub="market">\u5E02\u573A\u52A8\u5411</button>
      <button type="button" class="fp-subtab ${s==="reasons"?"active":""}" data-fp-sub="reasons">\u6DA8\u505C\u539F\u56E0</button>
    </div>

    ${y}
  `,document.getElementById("fp-goto-abnormal")?.addEventListener("click",()=>at("strategy")),document.getElementById("fp-date-prev")?.addEventListener("click",()=>{f&&ur(f)}),document.getElementById("fp-date-next")?.addEventListener("click",()=>{g&&ur(g)}),document.getElementById("fp-date-select")?.addEventListener("change",T=>{let P=T.target.value;P&&ur(P)}),document.getElementById("fp-refresh-btn")?.addEventListener("click",async T=>{let P=T.currentTarget;P.disabled=!0,P.textContent="\u2026";try{_.lhbRangeData=null,await Promise.all([ju(),qu(!0)]),fr(),z("\u5DF2\u5237\u65B0\u590D\u76D8\u5566\u6700\u65B0\u76D8\u9762")}catch{z("\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{P.disabled=!1,P.textContent="\u21BB"}}),n.querySelectorAll("[data-fp-sub]").forEach(T=>{T.addEventListener("click",()=>{_.fupanSub=T.getAttribute("data-fp-sub"),_e()})}),n.querySelectorAll("[data-fp-mmode]").forEach(T=>{T.addEventListener("click",()=>{_.fupanMarketMode=T.getAttribute("data-fp-mmode"),_.selectedFupanStock=null,_e()})}),n.querySelectorAll("[data-fp-hmode]").forEach(T=>{T.addEventListener("click",()=>{_.fupanHighlightMode=T.getAttribute("data-fp-hmode"),_e()})}),n.querySelectorAll("[data-fp-pool]").forEach(T=>{T.addEventListener("click",()=>{_.fupanPoolMode=T.getAttribute("data-fp-pool")==="dt"?"dt":"zb",_e()})}),n.querySelectorAll("[data-fp-lhb]").forEach(T=>{T.addEventListener("click",()=>{let P=T.getAttribute("data-fp-lhb");if(_.fupanLhbMode=P,_.selectedLhbStock=null,P==="range"&&!_.lhbRangeData&&!_.lhbRangeLoading){og(_.lhbRangeDays||5);return}_e()})}),n.querySelectorAll("[data-lhb-rdays]").forEach(T=>{T.addEventListener("click",()=>{let P=Number(T.getAttribute("data-lhb-rdays"))||5;og(P)})}),n.querySelectorAll("[data-lhb-rsort]").forEach(T=>{T.addEventListener("click",()=>{_.lhbRangeSort=T.getAttribute("data-lhb-rsort")==="net"?"net":"days",_e()})}),n.querySelectorAll("[data-fp-lhbcat]").forEach(T=>{T.addEventListener("click",()=>{_.fupanLhbCat=T.getAttribute("data-fp-lhbcat"),_e()})}),n.querySelectorAll("[data-lhb-sort]").forEach(T=>{T.addEventListener("click",()=>{let P=T.getAttribute("data-lhb-sort"),C=_.lhbStockSort||{col:"net_amt",dir:"desc"},O=C.col===P&&C.dir==="desc"?"asc":"desc";_.lhbStockSort={col:P,dir:O},_e()})}),n.querySelectorAll("[data-lhb-open]").forEach(T=>{T.addEventListener("click",()=>{let P=T.getAttribute("data-lhb-open"),C=T.getAttribute("data-lhb-date")||e.lhb?.date||e.date||"";P&&dr(P,C)})}),n.querySelectorAll("[data-fp-ddsort]").forEach(T=>{T.addEventListener("click",()=>{_.fupanDrawdownSort=T.getAttribute("data-fp-ddsort"),_e()})}),n.querySelectorAll("[data-fp-theme]").forEach(T=>{T.addEventListener("click",()=>{let P=T.getAttribute("data-fp-theme");_.fupanThemeFilter=_.fupanThemeFilter===P?null:P,_e()})}),document.getElementById("fp-clear-theme")?.addEventListener("click",()=>{_.fupanThemeFilter=null,_e()}),n.querySelectorAll("[data-fp-stock]").forEach(T=>{T.addEventListener("click",()=>{let P=T.getAttribute("data-fp-stock"),C=_.selectedFupanStock===P?null:P;_.selectedFupanStock=C,_e(),C&&setTimeout(()=>{document.getElementById("fp-stock-drawer")?.scrollIntoView({behavior:"smooth",block:"nearest"})},40)})}),document.getElementById("fp-close-drawer")?.addEventListener("click",()=>{_.selectedFupanStock=null,_e()}),document.getElementById("fp-open-kline")?.addEventListener("click",()=>{let T=(e.ladder_stocks||[]).find(P=>P.code===_.selectedFupanStock);T&&mr(T.name,T.symbol||T.code)}),document.getElementById("fp-add-wl")?.addEventListener("click",async()=>{let T=(e.ladder_stocks||[]).find(C=>C.code===_.selectedFupanStock);if(!T||!await En())return;let P=wg(e,T.code,T.name);try{await cr({code:T.symbol||T.code,name:T.name,sector:T.plate_name||T.theme_name||"",entryPlan:`${T.height===1?"\u9996\u677F":`${T.height}\u677F`}\u68AF\u961F\u89C2\u5BDF\uFF0C\u6838\u9A8C\u5206\u65F6\u627F\u63A5\u4E0E\u5C01\u5355\u8D28\u91CF`,stopLoss:"\u8DCC\u7834\u6628\u65E5\u6DA8\u505C\u6536\u76D8\u4EF7\u9632\u5B88",positionPlan:"\u5F85\u5B9A",status:"watching",note:String(P?.reason_text||T.limit_reason||"").slice(0,180)}),z(`\u5DF2\u5C06 ${T.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}});let S=document.getElementById("fp-reason-search");S&&S.addEventListener("input",T=>{_.fupanReasonQuery=T.target.value;let P=String(_.fupanReasonQuery||"").trim().toLowerCase(),C=Array.isArray(e.plate_reasons)?e.plate_reasons:[],O=C.map(M=>{if(!P)return M;let $=String(M.plate_name||"").toLowerCase().includes(P),X=(M.stocks||[]).filter(q=>$||String(q.name||"").toLowerCase().includes(P)||String(q.code||"").toLowerCase().includes(P)||String(q.plate_tag||"").toLowerCase().includes(P)||String(q.reason_text||"").toLowerCase().includes(P));return{...M,stocks:X}}).filter(M=>(M.stocks||[]).length>0),B=document.getElementById("fp-reasons-list");B&&(B.innerHTML=Ig(O,C.length>0,P),ag(B))}),document.getElementById("fp-reason-clear")?.addEventListener("click",()=>{_.fupanReasonQuery="",_e()}),ag(n),_.tab==="fupan"&&_.fupanSub==="market"&&_.fupanMarketMode==="tianti"&&setTimeout(()=>Bu("chart-height-fp","heightFp"),20)}function lr(n){return((Number(n)||0)/1e4).toFixed(2)}function Lu(n){let e=Number(n)||0,t=Math.abs(e),r=e<0?"-":"";return t>=1e8?`${r}${(t/1e8).toFixed(2)}\u4EBF`:t>=1e4?`${r}${(t/1e4).toFixed(2)}\u4E07`:`${r}${Math.round(t)}\u5143`}function Vu(n,e){return n.map((t,r)=>{if(r<e-1)return null;let s=0;for(let i=r-e+1;i<=r;i+=1)s+=n[i].close;return Number((s/e).toFixed(2))})}function OI(n){if(!window.echarts)return;let e=document.getElementById("chart-lhb-kline");if(!e)return;let t=Array.isArray(n?.klines)?n.klines:[];if(!t.length)return;hr("lhbKline");let r=window.echarts.init(e);_.charts.lhbKline=r;let s=re("--text-muted"),i=re("--border"),a=re("--up"),c=re("--down"),u=re("--warn"),d=re("--accent"),f=t.map(P=>P.date),g=new Map(f.map((P,C)=>[P,C])),y=t.map(P=>[P.open,P.close,P.low,P.high]),S=n.date||"",T=(n.lhb_history||[]).filter(P=>g.has(P.date)).map(P=>{let C=g.get(P.date),O=P.date===S;return{name:P.date,value:"\u699C",coord:[C,t[C].high],symbol:"circle",symbolSize:O?22:17,symbolOffset:[0,-12],itemStyle:{color:O?"#e11d48":"rgba(244, 63, 94, 0.85)",borderColor:O?"#fff":"rgba(255,255,255,0.6)",borderWidth:O?1.5:.8},label:{show:!0,color:"#fff",fontSize:O?10:9,fontWeight:700,formatter:"\u699C"}}});r.setOption({animation:!1,grid:{left:42,right:12,top:30,bottom:26},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:re("--surface-3"),borderColor:i,textStyle:{color:re("--text"),fontSize:11}},xAxis:{type:"category",data:f.map(P=>P.slice(5)),axisLabel:{color:s,fontSize:9},axisLine:{lineStyle:{color:i}}},yAxis:{scale:!0,axisLabel:{color:s,fontSize:9},splitLine:{lineStyle:{color:i,type:"dashed",opacity:.4}}},series:[{name:"\u65E5K",type:"candlestick",data:y,itemStyle:{color:a,color0:c,borderColor:a,borderColor0:c},markPoint:{data:T},markArea:S&&g.has(S)?{silent:!0,itemStyle:{color:"rgba(244, 63, 94, 0.12)"},data:[[{xAxis:g.get(S)},{xAxis:g.get(S)}]]}:void 0},{name:"MA5",type:"line",data:Vu(t,5),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:u}},{name:"MA10",type:"line",data:Vu(t,10),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:d}},{name:"MA20",type:"line",data:Vu(t,20),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:"#a78bfa"}}]}),r.on("click",P=>{P.componentType==="markPoint"&&P.name&&dr(n.code,P.name)})}function $u(){let n=document.getElementById("lhb-modal-body"),e=document.getElementById("lhb-modal-title"),t=document.getElementById("lhb-modal-code");if(!n)return;let{code:r,loading:s,data:i}=_.lhbModal;if(e&&(e.textContent=i?.name||r||"--"),t&&(t.textContent=i?.symbol||r||"--"),s){n.innerHTML='<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u62C9\u53D6 65 \u65E5 K \u7EBF\u4E0E\u5E2D\u4F4D\u660E\u7EC6...</p></div>';return}if(!i){n.innerHTML='<div class="fp-empty-card">\u6682\u672A\u83B7\u53D6\u5230\u8BE5\u80A1\u9F99\u864E\u699C\u8BE6\u60C5</div>';return}let a=i.active||{},c=Array.isArray(i.lhb_history)?i.lhb_history:[],u=c.findIndex(P=>P.date===i.date),d=u>=0&&u+1<c.length?c[u+1].date:"",f=u>0?c[u-1].date:"",g={inst:"lhb-cat-inst",north:"lhb-cat-north",youzi:"lhb-cat-youzi",foreign:"lhb-cat-foreign",quant:"lhb-cat-quant",retail:"lhb-cat-retail"},y=(P,C)=>!P||!P.length?'<div class="dim" style="padding:10px;font-size:12px;text-align:center">\u6682\u65E0\u5E2D\u4F4D\u660E\u7EC6</div>':P.map(O=>{let B=String(O.name||"").replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""),M=C==="buy"?`<span class="up mono"><strong>${lr(O.buy_amt)}</strong></span>`:`<span class="down mono"><strong>${lr(O.sell_amt)}</strong></span>`,$=C==="buy"?O.sell_amt>0?`<span class="down mono">${lr(O.sell_amt)}</span>`:'<span class="dim mono">0.00</span>':O.buy_amt>0?`<span class="up mono">${lr(O.buy_amt)}</span>`:'<span class="dim mono">0.00</span>';return`
          <div class="lhb-seat-line">
            <div style="min-width:0;display:flex;align-items:center;gap:5px;flex-wrap:wrap">
              ${O.tag?`<span class="lhb-cat-badge ${g[O.category]||"lhb-cat-quant"}">${m(O.tag)}</span>`:""}
              <span style="line-height:1.3">${m(B)}</span>
            </div>
            <div class="lhb-seat-amounts">${M}${$}</div>
          </div>`}).join(""),S=Number(a.change_pct||0),T=Number(i.net_total||0);n.innerHTML=`
    <div id="chart-lhb-kline" style="width:100%;height:205px"></div>

    <div class="lhb-date-nav">
      <div style="display:flex;align-items:center;gap:8px;font-size:13px">
        <span class="muted">\u6536\u76D8</span>
        <strong class="mono ${S>=0?"up":"down"}">${Number(a.close||0).toFixed(2)}</strong>
        <strong class="mono ${S>=0?"up":"down"}">${S>=0?"+":""}${S.toFixed(2)}%</strong>
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="lhb-date-older" ${d?"":"disabled"} style="padding:2px 8px" title="\u4E0A\u4E00\u4E0A\u699C\u65E5">\u25C0</button>
        <select id="lhb-date-select" class="select date-picker-select mono" style="padding:3px 6px;font-size:11px">
          ${c.map(P=>`<option value="${m(P.date)}" ${P.date===i.date?"selected":""}>${m(P.date)}${P.is_3day?" (3\u65E5)":""}</option>`).join("")}
        </select>
        <button type="button" class="btn btn-sm" id="lhb-date-newer" ${f?"":"disabled"} style="padding:2px 8px" title="\u4E0B\u4E00\u4E0A\u699C\u65E5">\u25B6</button>
      </div>
    </div>

    <div class="lhb-kpi-strip">
      <div><span class="muted">\u6D41\u901A\u5E02\u503C</span> <strong class="mono">${a.free_cap?Lu(a.free_cap):"--"}</strong></div>
      <div><span class="muted">\u6362\u624B\u7387</span> <strong class="mono">${a.turnover_pct?`${a.turnover_pct.toFixed(2)}%`:"--"}</strong></div>
      <div><span class="muted">\u4ECA\u65E5\u51C0\u4E70</span> <strong class="mono ${T>=0?"up":"down"}">${T>=0?"+":""}${Lu(T)}</strong></div>
      <div><span class="muted">\u6210\u4EA4\u989D</span> <strong class="mono">${a.accum_amount?Lu(a.accum_amount):"--"}</strong></div>
    </div>

    ${a.reason?`<div class="dim" style="font-size:11px;padding:0 2px">\u4E0A\u699C\u7406\u7531\uFF1A<span style="color:var(--text-muted)">${m(a.reason)}</span>\uFF08\u5171 ${c.length} \u6B21\u4E0A\u699C \xB7 \u53EF\u70B9 K \u7EBF\u4E0A\u7EA2\u300C\u699C\u300D\u5207\u6362\u65E5\u671F\uFF09</div>`:""}

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u4E70\u5165\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u4E70\u4E0B\u5356</span>
      </div>
      ${y(i.seats?.buy,"buy")}
      <div class="lhb-seat-footer">
        <span class="muted">\u4E70\u5165\u603B\u8BA1</span>
        <span class="up mono">${lr(i.buy_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u5356\u51FA\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u5356\u4E0B\u4E70</span>
      </div>
      ${y(i.seats?.sell,"sell")}
      <div class="lhb-seat-footer">
        <span class="muted">\u5356\u51FA\u603B\u8BA1</span>
        <span class="down mono">${lr(i.sell_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="drawer-actions" style="justify-content:flex-end">
      <button type="button" class="btn btn-sm" id="lhb-modal-kline">\u770B\u5B8C\u6574 K \u7EBF\u5206\u6790 \u2192</button>
      <button type="button" class="btn btn-primary btn-sm" id="lhb-modal-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
    </div>
  `,document.getElementById("lhb-date-older")?.addEventListener("click",()=>{d&&dr(i.code,d)}),document.getElementById("lhb-date-newer")?.addEventListener("click",()=>{f&&dr(i.code,f)}),document.getElementById("lhb-date-select")?.addEventListener("change",P=>{P.target.value&&dr(i.code,P.target.value)}),document.getElementById("lhb-modal-kline")?.addEventListener("click",()=>{Co(),mr(i.name,i.symbol)}),document.getElementById("lhb-modal-wl")?.addEventListener("click",async()=>{if(!await En())return;let P=[...new Set([...i.seats?.buy||[],...i.seats?.sell||[]].map(C=>C.tag).filter(Boolean))];try{await cr({code:i.symbol||i.code,name:i.name,sector:P.length?`\u9F99\u864E\u699C:${P.slice(0,3).join("/")}`:"\u9F99\u864E\u699C",entryPlan:"\u6838\u9A8C\u6B21\u65E5\u6EA2\u4EF7\u4E0E\u673A\u6784/\u6E38\u8D44\u627F\u63A5\u529B\u5EA6",stopLoss:`\u8DCC\u7834\u9F99\u864E\u699C\u5F53\u65E5\u6536\u76D8\u4EF7 ${Number(a.close||0).toFixed(2)} \u5143\u9632\u5B88`,positionPlan:"\u5F85\u5B9A",status:"watching",note:String(a.reason||"").slice(0,180)}),z(`\u5DF2\u5C06 ${i.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}}),setTimeout(()=>OI(i),30)}async function dr(n,e=""){let t=document.getElementById("lhb-detail-modal");if(!t)return;let r=String(n||"").replace(/^(sh|sz|bj)/i,"").trim();if(r){t.classList.remove("hidden"),_.lhbModal={code:r,date:e,data:_.lhbModal.code===r?_.lhbModal.data:null,loading:!0},$u();try{let s=e?`?date=${encodeURIComponent(e)}`:"",i=await fetch(`/api/lhb/stock/${encodeURIComponent(r)}${s}`),a=await i.json();if(!i.ok)throw new Error(a.error||"\u52A0\u8F7D\u5931\u8D25");_.lhbModal={code:r,date:a.date,data:a,loading:!1},$u()}catch(s){_.lhbModal={code:r,date:e,data:null,loading:!1},$u(),z(s?.message||"\u83B7\u53D6\u5355\u80A1\u9F99\u864E\u699C\u8BE6\u60C5\u5931\u8D25",3e3)}}}function Co(){document.getElementById("lhb-detail-modal")?.classList.add("hidden"),hr("lhbKline")}function cg(n){let e=_.fupanla?.lhb?.items||[];if(!e.length||!_.lhbModal.code)return;let t=e.findIndex(s=>s.code===_.lhbModal.code),r=t<0?0:(t+n+e.length)%e.length;dr(e[r].code,_.fupanla?.lhb?.date||"")}function lg(n){let e=String(n??"").match(/(\d+)/);return e?Number(e[1]):0}function Bu(n,e){if(!window.echarts||!_.snapshot)return;let t=document.getElementById(n);if(!t)return;let r=[..._.snapshot.history||[]].reverse();if(!r.length)return;hr(e);let s=window.echarts.init(t);_.charts[e]=s;let i=re("--text-muted"),a=re("--border"),c=re("--up"),u=re("--accent"),d=r.map(S=>Number(S.zt_count)||0),f=d.filter(S=>S>0&&S<=300),g=f.length?Math.max(...f):120,y=Math.max(100,Math.ceil(g*1.25/20)*20);s.setOption({animation:!1,grid:{left:32,right:38,top:24,bottom:26},legend:{top:0,textStyle:{color:i,fontSize:10},data:["\u6700\u9AD8\u8FDE\u677F","\u6DA8\u505C\u5BB6\u6570"]},tooltip:{trigger:"axis",backgroundColor:re("--surface-3"),borderColor:a,textStyle:{color:re("--text"),fontSize:12},formatter:S=>{let T=S?.[0]?.dataIndex??0,P=r[T];if(!P)return"";let C=lg(P.max_height),O=Number(P.zt_count)||0,B=O>y?' <span style="color:#f59e0b">\uFF08\u4E0A\u6E38\u6781\u503C\uFF0C\u67F1\u9AD8\u5DF2\u622A\u9876\uFF09</span>':"";return`
          <div style="font-weight:700;margin-bottom:2px">${m(P.date)}</div>
          <div>\u6700\u9AD8\u8FDE\u677F\uFF1A<strong style="color:${c}">${C}\u677F</strong>${P.top_stock?`\uFF08${m(P.top_stock)}\uFF09`:""}</div>
          <div>\u6DA8\u505C\u5BB6\u6570\uFF1A<strong>${O}</strong> \u5BB6${B} \xB7 \u8DCC\u505C ${m(P.dt_count??0)} \u5BB6</div>
          <div>\u60C5\u7EEA\u5EA6\uFF1A${m(P.degree??"--")} \u5206\uFF08${m(P.status||"")}\uFF09</div>`}},xAxis:{type:"category",data:r.map(S=>String(S.date||"").slice(5)),axisLabel:{color:i,fontSize:10},axisLine:{lineStyle:{color:a}}},yAxis:[{type:"value",name:"\u677F",nameTextStyle:{color:i,fontSize:10},minInterval:1,axisLabel:{color:i,fontSize:10,formatter:"{value}"},splitLine:{lineStyle:{color:a,type:"dashed",opacity:.45}}},{type:"value",name:"\u5BB6",max:y,nameTextStyle:{color:i,fontSize:10},axisLabel:{color:i,fontSize:10},splitLine:{show:!1}}],series:[{name:"\u6DA8\u505C\u5BB6\u6570",type:"bar",yAxisIndex:1,barMaxWidth:12,data:d.map(S=>({value:Math.min(S,y),itemStyle:{color:S>y?"#f59e0b":u,opacity:S>y?.55:.3,borderRadius:[2,2,0,0]}}))},{name:"\u6700\u9AD8\u8FDE\u677F",type:"line",yAxisIndex:0,smooth:!1,symbol:"circle",symbolSize:6,lineStyle:{color:c,width:2.2},itemStyle:{color:c},label:{show:!0,position:"top",color:c,fontSize:9,formatter:S=>S.value>0?`${S.value}`:""},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(244, 63, 94, 0.22)"},{offset:1,color:"rgba(244, 63, 94, 0.02)"}])},data:r.map(S=>lg(S.max_height))}]}),s.on("click",S=>{let T=r[S.dataIndex];T&&T.date&&ur(T.date)})}function mr(n,e=""){let r=(Array.isArray(_.snapshot?.focus)?_.snapshot.focus:[]).find(s=>e&&s.code===e||n&&s.name===n);r?(_.selectedFocusCode=r.code,No(),at("focus"),z(`\u5DF2\u5B9A\u4F4D ${r.name} \u65E5 K \u7EBF`)):(at("focus"),setTimeout(()=>{let s=document.getElementById("wl-code"),i=document.getElementById("wl-name");s&&e&&(s.value=e),i&&n&&(i.value=n)},60),z(`${n||e} \u6682\u672A\u542B K \u7EBF\u5FEB\u7167\uFF0C\u5DF2\u4E3A\u4F60\u9884\u586B\u81F3\u65B0\u589E\u89C2\u5BDF\u6C60\u8868\u5355`,3500))}function LI(){if(!window.echarts||!_.snapshot)return;let n=re("--text-muted"),e=re("--border"),t=re("--up"),r=re("--down"),s=re("--warn"),i=document.getElementById("chart-history");if(i){hr("history");let c=[..._.snapshot.history||[]].reverse(),u=window.echarts.init(i);_.charts.history=u,u.setOption({animation:!1,grid:{left:32,right:14,top:18,bottom:26},tooltip:{trigger:"axis",backgroundColor:re("--surface-3"),borderColor:e,textStyle:{color:re("--text"),fontSize:12}},xAxis:{type:"category",data:c.map(d=>String(d.date||"").slice(5)),axisLabel:{color:n,fontSize:10},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",min:0,max:100,axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{name:"\u60C5\u7EEA\u5EA6",type:"line",smooth:!0,symbolSize:5,data:c.map(d=>Number(d.degree)||0),lineStyle:{color:s,width:2},itemStyle:{color:s},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(245, 158, 11, 0.28)"},{offset:1,color:"rgba(245, 158, 11, 0.02)"}])},markLine:{silent:!0,symbol:"none",label:{show:!1},data:[{yAxis:80,lineStyle:{color:t,type:"dashed",width:1}},{yAxis:25,lineStyle:{color:r,type:"dashed",width:1}}]}}]}),u.on("click",d=>{let f=c[d.dataIndex];f&&f.date&&ur(f.date)})}let a=document.getElementById("chart-dist");if(a){hr("dist");let c=_.snapshot.mood?.distribution_bins||{},u=["\u8DCC\u505C","<-8","-8~-6","-6~-4","-4~-2","-2~0","\u5E73","0~2","2~4","4~6","6~8",">8","\u6DA8\u505C"],d=[c.down_num||0,c.down_10||0,c.down_8||0,c.down_6||0,c.down_4||0,c.down_2||0,c.flat_num||0,c.up_2||0,c.up_4||0,c.up_6||0,c.up_8||0,c.up_10||0,c.up_num||0],f=window.echarts.init(a);_.charts.dist=f,f.setOption({animation:!1,grid:{left:36,right:12,top:18,bottom:28},tooltip:{trigger:"axis",backgroundColor:re("--surface-3"),borderColor:e,textStyle:{color:re("--text"),fontSize:12}},xAxis:{type:"category",data:u,axisLabel:{color:n,fontSize:9,interval:0,rotate:28},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{type:"bar",data:d.map((g,y)=>({value:g,itemStyle:{color:y<6?r:y===6?n:t,borderRadius:[3,3,0,0]}}))}]})}}function VI(){let n=_.fupanla?.abnormal||_.snapshot?.dingpan_lite?.abnormal||null;if(!n||!n.available)return`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8\u89E6\u7EBF\u8FDB\u5EA6\u6761</div>
          <span class="badge badge-neutral">\u6682\u65E0\u76F4\u8FDE\u6570\u636E</span>
        </div>
        <div class="muted" style="font-size:12px">\u5F53\u524D\u4EA4\u6613\u65E5\u5FEB\u7167\u6682\u672A\u9644\u5E26\u4E25\u91CD\u5F02\u52A8\u504F\u79BB\u503C\u5217\u8868\uFF0C\u53EF\u4F7F\u7528\u4E0B\u65B9\u901F\u7B97\u5668\u6D4B\u7B97\u3002</div>
      </div>`;let e=new Set,t=[],r=(s,i)=>{(s||[]).forEach(a=>{let c=`${a.code}|${a.rule_short}|${a.window_days}`;e.has(c)||(e.add(c),t.push({...a,_badge:i}))})};return r(n.tomorrow_triggers,"\u660E\u65E5\u9884\u8B66"),r(n.today_triggers,"\u4ECA\u65E5\u89E6\u7EBF"),r(n.hot_deviation,"\u9AD8\u504F\u79BB"),r(n.zdjk_list,"\u91CD\u70B9\u76D1\u63A7"),t.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">\u5F00\u76D8\u5566\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8\u89E6\u7EBF\u8FDB\u5EA6\u6761</div>
        <span class="panel-sub mono">\u57FA\u51C6 ${m(n.date||"--")} \xB7 \u5171 ${m(t.length)} \u6761</span>
      </div>
      <div class="grid-2">
        ${t.map(s=>{let i=String(s.rule_short||""),a=i.includes("200")?200:100,c=Math.max(0,Number(s.deviation_pct)||0),u=Math.min(100,c/a*100),d=u>=90||s.is_triggered?"danger":u>=75?"warn":"",f=Number(s.required_change_pct),g=Number.isFinite(f)?`${f>=0?"+":""}${f.toFixed(2)}%`:"--",y=Number(s.trigger_price)>0?`${Number(s.trigger_price).toFixed(2)}\u5143`:"--";return`
              <div class="mini-card clickable" data-jump-name="${m(s.name)}" data-jump-code="${m(s.symbol||s.code)}" style="cursor:pointer">
                <div class="item-top" style="flex-wrap:wrap">
                  <div>
                    <strong>${m(s.name)}</strong>
                    <span class="mono dim" style="margin-left:5px">${m(s.code)}</span>
                    ${s.tag?`<span class="badge badge-neutral" style="margin-left:5px">${m(s.tag)}</span>`:""}
                  </div>
                  <span class="badge ${d==="danger"?"badge-up":d==="warn"?"badge-warn":"badge-down"}">${m(s._badge)}</span>
                </div>
                <div class="item-desc mono" style="margin-top:6px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <span>${m(i||`${a}%\u89C4\u5219`)}\uFF08\u7B2C${m(s.window_days||"--")}\u65E5\uFF09</span>
                  <strong class="${d==="danger"?"up":d==="warn"?"warn":"down"}">${c.toFixed(2)}% / ${a}%</strong>
                </div>
                <div class="abn-bar-track">
                  <div class="abn-bar-fill ${d}" style="width:${u.toFixed(1)}%"></div>
                </div>
                <div class="item-desc" style="margin-top:6px">
                  \u89E6\u7EBF\u6DA8\u5E45\uFF1A<strong class="up mono">${g}</strong> \xB7 \u89E6\u7EBF\u4EF7\uFF1A<strong class="mono">${y}</strong>
                  ${s.space_pct!=null?` \xB7 \u5269\u4F59\u7A7A\u95F4 <span class="mono">${Number(s.space_pct).toFixed(2)}%</span>`:""}
                </div>
              </div>`}).join("")}
      </div>
    </div>`:`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8\u89E6\u7EBF\u8FDB\u5EA6\u6761</div>
          <span class="badge badge-down">\u4ECA\u65E5\u65E0\u903C\u8FD1\u7EA2\u7EBF\u6807\u7684</span>
        </div>
        <div class="muted" style="font-size:12px">\u57FA\u51C6\u65E5 ${m(n.date||"--")} \xB7 \u5168\u5E02\u573A\u6682\u65E0\u4E25\u91CD\u5F02\u52A8\u5373\u5C06\u89E6\u7EBF\u9884\u8B66\u3002</div>
      </div>`}function $I(){let e=(_.snapshot?.crowding||{}).monitor_tracks||{},t=_.snapshot?.strategy?.crowding_monitor_plan||null,r=e.sectors_ranked||[],s=e.space_dragons||[],i=e.trend_cores||[],a=e.broken_recovery||[],c=e.speculative_bonds||[],u=t&&t.headline?`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">${m(t.title||"\u62B1\u56E2\u65B9\u5411\u4E0E\u98CE\u63A7\u951A\u70B9")}</div>
          ${t.primary_sector?`<span class="badge badge-warn">\u89C2\u5BDF\u4E3B\u7EBF \xB7 ${m(t.primary_sector)}</span>`:""}
        </div>
        <div class="alert-bar amber"><strong>${m(t.headline)}</strong></div>
        ${t.stance?`<p class="item-desc" style="margin-top:8px">${m(t.stance)}</p>`:""}
        ${(t.stock_rows||[]).length?`
          <div class="table-wrap" style="margin-top:10px">
            <table class="data-table">
              <thead><tr><th>\u951A\u5B9A\u6807\u7684</th><th>\u5B9A\u4F4D</th><th>\u5224\u65AD\u7ED3\u8BBA</th><th>\u4E3B\u89E6\u53D1\u6761\u4EF6</th></tr></thead>
              <tbody>
                ${t.stock_rows.map(f=>`
                  <tr class="clickable" data-jump-name="${m(f.name)}" data-jump-code="${m(f.code||"")}">
                    <td><strong>${m(f.name)}</strong> <span class="mono dim">${m(f.code||"")}</span></td>
                    <td><span class="badge badge-neutral">${m(f.sector||"")}</span></td>
                    <td style="font-size:12px">${m(f.verdict||"")}</td>
                    <td style="font-size:12px" class="muted">${m(f.trigger||"")}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:""}
        ${(t.opp_scenarios||[]).length?`
          <div class="grid-2" style="margin-top:10px">
            ${t.opp_scenarios.map(f=>`
              <div class="mini-card">
                <div class="item-top">
                  <strong>${m(f.title)}</strong>
                  <span class="badge badge-accent">${m(f.action||"")}</span>
                </div>
                <div class="item-desc">\u89E6\u53D1\uFF1A${m(f.trigger||"")}</div>
                ${f.invalid?`<div class="item-desc down">\u5931\u6548\uFF1A${m(f.invalid)}</div>`:""}
              </div>`).join("")}
          </div>`:""}
      </div>`:"",d=s.length||i.length||a.length||c.length||r.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u62B1\u56E2\u68AF\u961F\u4E0E\u677F\u5757\u5F3A\u5EA6</div>
          <span class="panel-sub mono">\u57FA\u51C6 ${m(e.baseline_date||"")}</span>
        </div>
        ${r.length?`
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>\u677F\u5757\u540D\u79F0</th><th>\u9636\u6BB5\u5B9A\u6027</th><th>\u6DA8\u505C/\u664B\u7EA7</th><th>\u6700\u9AD8\u677F</th><th>\u4E0A\u6DA8\u5360\u6BD4</th><th>\u5F3A\u5EA6\u5206</th></tr></thead>
              <tbody>
                ${r.slice(0,8).map(f=>`
                  <tr>
                    <td><strong>${m(f.name)}</strong></td>
                    <td><span class="badge ${String(f.sector_type||"").includes("\u4E3B\u5347")?"badge-up":"badge-warn"}">${m(f.sector_type||"--")}</span></td>
                    <td class="mono">${m(f.count??0)} / ${m(f.continuation_count??0)}</td>
                    <td class="mono">${m(f.max_height??0)}\u677F</td>
                    <td class="mono ${Number(f.sector_up_ratio_pct)>=50?"up":"down"}">${Number(f.sector_up_ratio_pct||0).toFixed(1)}%</td>
                    <td class="mono"><strong>${Number(f.composite_score||0).toFixed(1)}</strong></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:""}
        ${s.length?`
          <details class="details-toggle" open>
            <summary>\u7A7A\u95F4\u9F99\u68AF\u961F\uFF08${s.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${s.slice(0,6).map(f=>`
                <div class="mini-card clickable" data-jump-name="${m(f.name)}" data-jump-code="${m(f.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${m(f.name)} <span class="mono dim">${m(f.limit_streak||"")}\u677F</span></strong>
                    <span class="mono ${Number(f.r1)>=0?"up":"down"}">${Number(f.r1)>=0?"+":""}${Number(f.r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${m(f.sector||"")} \xB7 \u6210\u4EA4 ${Number(f.amount_yi||0).toFixed(2)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${i.length?`
          <details class="details-toggle">
            <summary>\u5BB9\u91CF\u4E2D\u519B\u6838\u5FC3\uFF08${i.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${i.slice(0,6).map(f=>`
                <div class="mini-card clickable" data-jump-name="${m(f.name)}" data-jump-code="${m(f.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${m(f.name)}</strong>
                    <span class="mono ${Number(f.r1)>=0?"up":"down"}">${Number(f.r1)>=0?"+":""}${Number(f.r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${m(f.sector||"")} \xB7 5\u65E5 ${Number(f.r5||0).toFixed(1)}% \xB7 \u6210\u4EA4 ${Number(f.amount_yi||0).toFixed(2)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${a.length?`
          <details class="details-toggle">
            <summary>\u65AD\u677F\u6838\u5FC3\u89C2\u5BDF\uFF08${a.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${a.slice(0,6).map(f=>`
                <div class="mini-card clickable" data-jump-name="${m(f.name)}" data-jump-code="${m(f.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${m(f.name)}</strong>
                    <span class="badge badge-neutral">${m(f.stage||"\u5F85\u9A8C")}</span>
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
                    <strong>${m(f.name)} <span class="mono dim">${m(f.code||"")}</span></strong>
                    <span class="mono ${Number(f.bond_r1)>=0?"up":"down"}">${Number(f.bond_r1)>=0?"+":""}${Number(f.bond_r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${m(f.stock_name||"")} \xB7 \u6EA2\u4EF7 ${Number(f.premium_pct||0).toFixed(1)}% \xB7 \u6210\u4EA4 ${Number(f.amount_yi||0).toFixed(1)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
      </div>`:"";return u+d}function MI(n){let e=n.limitPct/100,t=Math.max(.01,Number(n.close)||10),r=Number(n.ret10)||0,s=Number(n.ret30)||0,i=t/(1+r/100),a=t/(1+s/100),c=[];for(let u=1;u<=3;u+=1){let d=t*Math.pow(1+e,u),f=(d/i-1)*100,g=(d/a-1)*100,y=100-f,S=200-g,T="safe",P="\u5B89\u5168\u57AB\u5145\u88D5";y<=0||S<=0?(T="danger",P="\u89E6\u53D1\u4E25\u91CD\u5F02\u52A8\u7EA2\u7EBF"):(y<15||S<25)&&(T="warn",P="\u903C\u8FD1\u7EA2\u7EBF\xB7\u9632\u4E3B\u52A8\u65AD\u677F"),c.push({n:u,simPx:d,simRet10:f,simRet30:g,safety10:y,safety30:S,level:T,label:P})}return c}function ug(){return MI(_.calc).map(e=>`
    <div class="calc-card ${e.level}">
      <div class="item-top">
        <strong class="mono">+${e.n} \u677F</strong>
        <span class="mono ${e.level==="danger"?"up":e.level==="warn"?"warn":"down"}">${e.simPx.toFixed(2)}\u5143</span>
      </div>
      <div class="item-desc mono">10\u65E5 ${e.simRet10>=0?"+":""}${e.simRet10.toFixed(1)}% (\u4F59${e.safety10.toFixed(1)}%)</div>
      <div class="item-desc mono">30\u65E5 ${e.simRet30>=0?"+":""}${e.simRet30.toFixed(1)}% (\u4F59${e.safety30.toFixed(1)}%)</div>
      <div style="margin-top:6px"><span class="badge ${e.level==="danger"?"badge-up":e.level==="warn"?"badge-warn":"badge-down"}">${e.label}</span></div>
    </div>`).join("")}function FI(n){let e=n.pro_counts||{};if(!_.user)return`
      <div class="locked-box">
        <strong>\u767B\u5F55\u540E\u89E3\u9501\u5B8C\u6574\u4E09\u6218\u6CD5\u4F5C\u6218\u5BA4</strong>
        <p class="muted" style="font-size:12px">\u5305\u542B ${m(e.stockTargets||0)} \u7EC4\u80A1\u7968\u6838\u5FC3\u4E70\u70B9/\u6B62\u635F\u9884\u6848\u3001${m(e.cbTargets||0)} \u53EA\u53EF\u8F6C\u503A T+0 \u5957\u5229\u6C60\u4E0E\u6668\u4F1A\u4F5C\u6218\u5361\u7247\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="pro-signin-btn">\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55\u89E3\u9501</button>
      </div>`;let t=_.proData;if(!t)return'<div class="muted" style="font-size:12px;padding:8px 0">\u6B63\u5728\u6838\u9A8C\u4F1A\u5458\u6743\u9650...</div>';if(!t.unlocked){let a=t.previewStockTargets?.[0];return`
      ${a?`
        <div class="mini-card" style="margin-bottom:10px">
          <div class="item-top">
            <strong>\u3010\u793A\u4F8B\u9884\u89C8\u3011${m(a.role)} \xB7 ${m(a.name)}</strong>
            <span class="badge badge-neutral">\u4F53\u9A8C\u7248\u4EC5\u5F00\u653E1\u6761</span>
          </div>
          <div class="item-desc">${m(a.metric||"")}</div>
        </div>`:""}
      <div class="locked-box">
        <strong>\u5347\u7EA7\u6807\u51C6/VIP \u89E3\u9501\u5168\u90E8 ${m(e.stockTargets||0)} \u7EC4\u6218\u6CD5 + \u8F6C\u503A T+0 + \u6668\u4F1A\u4F5C\u6218\u5361</strong>
        <p class="muted" style="font-size:12px">\u5F53\u524D\u8D26\u6237\u7B49\u7EA7\uFF1A\u4F53\u9A8C\u7248\uFF08free\uFF09\u3002\u8BF7\u524D\u5F80\u300C\u590D\u76D8\u8D26\u6237\u300D\u9875\u9762\u8F93\u5165\u6FC0\u6D3B\u7801\u5347\u7EA7\uFF0C\u5B9E\u65F6\u751F\u6548\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="go-redeem-btn">\u53BB\u8F93\u5165\u6FC0\u6D3B\u7801\u5347\u7EA7</button>
      </div>`}let r=(t.baotuan_stock_targets||[]).map(a=>`
    <div class="mini-card" style="margin-bottom:8px">
      <div class="item-top">
        <strong>${m(a.role)} \xB7 ${m(a.name)}</strong>
        <span class="badge badge-up">${m(a.sector||"")}</span>
      </div>
      <div class="item-desc">${m(a.metric||"")}</div>
      ${(a.stock_details||[]).map(c=>`
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);font-size:12px">
          <div class="item-top">
            <strong>${m(c.name)} <span class="mono dim">${m(c.code)}</span></strong>
            <span class="badge badge-neutral">${m(c.badge||"")}</span>
          </div>
          <div class="item-desc mono">${m(c.metrics||"")}</div>
          <div class="item-desc"><span class="up"><strong>\u4E70\u5165\u89E6\u53D1\uFF1A</strong></span>${m(c.buy_trigger||"")}</div>
          <div class="item-desc"><span class="down"><strong>\u6B62\u635F\u5E95\u7EBF\uFF1A</strong></span>${m(c.stop_loss||"")}</div>
        </div>`).join("")}
    </div>`).join(""),s=t.vipUnlocked&&(t.baotuan_cb_targets||[]).length?`
    <div style="margin-top:12px">
      <h4 style="font-size:13px;margin-bottom:8px">VIP \xB7 \u53EF\u8F6C\u503A T+0 \u5957\u5229\u5171\u632F\u6C60</h4>
      <div class="grid-2">
        ${t.baotuan_cb_targets.map(a=>`
          <div class="mini-card">
            <div class="item-top">
              <strong>${m(a.bond_name)} <span class="mono dim">${m(a.bond_code)}</span></strong>
              <span class="badge badge-up">${m(a.pos||"T+0")}</span>
            </div>
            <div class="item-desc">${m(a.stock_name)} \xB7 ${m(a.stock_pct)}</div>
            <div class="item-desc mono">${m(a.bond_metrics)}</div>
            <div class="item-desc"><span class="up"><strong>\u6267\u884C\uFF1A</strong></span>${m(a.action)}</div>
            <div class="item-desc"><span class="down"><strong>\u6B62\u635F\uFF1A</strong></span>${m(a.stop)}</div>
          </div>`).join("")}
      </div>
    </div>`:t.vipUnlocked?"":'<div class="alert-bar amber" style="margin-top:10px">\u5F53\u524D\u4E3A\u6807\u51C6\u4F1A\u5458\uFF0C\u5347\u7EA7 <strong>VIP \u4F1A\u5458</strong> \u53EF\u8FDB\u4E00\u6B65\u89E3\u9501\u53EF\u8F6C\u503A T+0 \u6C60\u4E0E\u6668\u4F1A\u4F5C\u6218\u5361\u7247\u3002</div>',i=t.vipUnlocked&&t.morning_card?`
    <div style="margin-top:12px">
      <h4 style="font-size:13px;margin-bottom:8px">VIP \xB7 \u6668\u4F1A\u64CD\u76D8\u4F5C\u6218\u5361\u7247</h4>
      <pre class="morning-pre mono">${m(t.morning_card)}</pre>
    </div>`:"";return r+s+i}function Ss(){let n=document.getElementById("tab-strategy");if(!n||!_.snapshot)return;let e=_.snapshot.strategy||{},t=e.conditional_execution_plan||null,r=e.adaptive_tactics_plan||null,s=e.abnormal_radar||[],i=e.iron_rules||[],a=e.action_timeline||e.checklist||[],c=e.scenarios||[],u=e.avoid_list||[];n.innerHTML=`
    ${VI()}

    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">${m(e.title||"\u660E\u65E5\u5B9E\u6218\u63A8\u6F14")}</div>
        <span class="badge badge-warn">\u4ED3\u4F4D ${m(e.recommended_position||"--")}</span>
      </div>
      ${e.melt_text?`<div class="alert-bar">${m(e.melt_text)}</div>`:""}
      ${i.length?`<details class="details-toggle">
               <summary>\u5C55\u5F00\u98CE\u63A7\u94C1\u5F8B\u6458\u8981\uFF08${i.length} \u6761\uFF09</summary>
               <div style="margin-top:6px">
                 ${i.map(d=>`
                   <div class="list-item">
                     <strong style="font-size:13px">${m(d.tag)}</strong>
                     <div class="item-desc">${m(d.sub||d.detail||"")}</div>
                   </div>`).join("")}
               </div>
             </details>`:""}
    </div>

    ${$I()}

    ${t&&Array.isArray(t.rows)&&t.rows.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">${m(t.title||"\u660E\u65E5\u6761\u4EF6\u6267\u884C\u8BA1\u5212\u4E0E\u951A\u5B9A\u6807\u7684")}</div>
          <span class="badge badge-up">${m(t.position_summary||"")}</span>
        </div>
        <div class="grid-2">
          ${t.rows.map(d=>`
            <div class="mini-card">
              <div class="item-top">
                <div>
                  <span class="badge ${d.role_tone==="attack"?"badge-up":"badge-accent"}">${m(d.marker||"\u89C2\u5BDF")}</span>
                  <strong style="margin-left:6px">${m(d.name)}</strong>
                  <span class="mono dim">${m(d.code||"")}</span>
                </div>
                <span class="mono muted" style="font-size:11px">${m(d.meta||"")}</span>
              </div>
              <div class="item-desc" style="margin-top:6px"><strong class="up">\u6267\u884C\uFF1A</strong>${m(d.action||"")}</div>
              <div class="item-desc"><strong>\u89E6\u53D1\uFF1A</strong>${m(d.trigger||"")}</div>
              <div class="item-desc"><strong class="down">\u5931\u6548\uFF1A</strong>${m(d.invalid||"")}</div>
              ${Array.isArray(d.catalyst_news)&&d.catalyst_news.length?`<div class="item-desc"><span class="badge badge-neutral">\u7535\u62A5</span> ${m(d.catalyst_news[0].title)}</div>`:""}
              <div class="drawer-actions">
                <button type="button" class="btn btn-sm" data-jump-name="${m(d.name)}" data-jump-code="${m(d.code||"")}">\u770B K \u7EBF \u2192</button>
                <button type="button" class="btn btn-primary btn-sm" data-cep-add="${m(d.code||"")}">+ \u89C2\u5BDF\u6C60</button>
              </div>
            </div>`).join("")}
        </div>
      </div>`:""}

    ${r&&Array.isArray(r.cards)&&r.cards.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">${m(r.title||"\u56DB\u5927\u6218\u6CD5\u81EA\u9002\u5E94\u63A8\u6F14")}</div>
          <span class="panel-sub">${m(r.subtitle||"")}</span>
        </div>
        <div class="grid-2">
          ${r.cards.map(d=>`
            <div class="tactic-card ${m(d.tone||"")}">
              <div class="item-top">
                <strong style="font-size:13px">${m(d.name)}</strong>
                <span class="badge ${d.badge_tone==="purple"?"badge-purple":d.badge_tone==="gold"?"badge-warn":"badge-neutral"}">${m(d.badge||"")}</span>
              </div>
              ${(d.bullets||[]).map(f=>`
                <div class="item-desc" style="margin-top:6px">
                  <strong>${m(f.label||"")}\uFF1A</strong>${m(f.text||"")}
                </div>`).join("")}
            </div>`).join("")}
        </div>
        ${Array.isArray(r.checklist_rows)&&r.checklist_rows.length?`
          <details class="details-toggle">
            <summary>\u5C55\u5F00\u56DB\u6218\u6CD5\u5BF9\u7167\u6E05\u5355\uFF08${r.checklist_rows.length} \u6761\uFF09</summary>
            <div class="table-wrap" style="margin-top:6px">
              <table class="data-table">
                <thead><tr><th>\u6218\u6CD5</th><th>\u6807\u7684</th><th>\u72B6\u6001</th><th>\u52A8\u4F5C</th><th>\u6B62\u635F</th></tr></thead>
                <tbody>
                  ${r.checklist_rows.map(d=>`
                    <tr>
                      <td><strong>${m(d.tactic)}</strong></td>
                      <td>${m(d.targets)}</td>
                      <td><span class="badge badge-neutral">${m(d.state)}</span></td>
                      <td class="muted">${m(d.action)}</td>
                      <td class="down">${m(d.stop)}</td>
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
            ${s.map((d,f)=>`
              <tr class="clickable" data-radar-idx="${f}">
                <td><strong>${m(d.name)}</strong> <span class="mono dim">${m(d.code)}</span></td>
                <td>${m(d.sector||"--")}</td>
                <td class="mono">${Number(d.latest_close||0).toFixed(2)}</td>
                <td class="mono up">+${Number(d.ret10||0).toFixed(1)}%</td>
                <td class="mono">${Number(d.ret30||0).toFixed(1)}%</td>
                <td>${pg(d.risk_level,d.risk_text)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E25\u91CD\u5F02\u52A8\u6DA8\u5E45\u901F\u7B97\u5668</div>
        <span class="panel-sub" id="calc-target-label">\u5F53\u524D\uFF1A${m(_.calc.name)}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label for="calc-close">\u6700\u65B0\u6536\u76D8\u4EF7 (\u5143)</label>
          <input id="calc-close" class="input mono" type="number" step="0.01" value="${m(_.calc.close)}" />
        </div>
        <div class="field">
          <label for="calc-ret10">\u5F53\u524D 10 \u65E5\u6DA8\u5E45 (%)</label>
          <input id="calc-ret10" class="input mono" type="number" step="0.1" value="${m(_.calc.ret10)}" />
        </div>
        <div class="field">
          <label for="calc-ret30">\u5F53\u524D 30 \u65E5\u6DA8\u5E45 (%)</label>
          <input id="calc-ret30" class="input mono" type="number" step="0.1" value="${m(_.calc.ret30)}" />
        </div>
        <div class="field">
          <label for="calc-limit">\u6DA8\u505C\u677F\u5E45\u5EA6</label>
          <select id="calc-limit" class="select">
            <option value="10" ${_.calc.limitPct===10?"selected":""}>\u4E3B\u677F (+10%)</option>
            <option value="20" ${_.calc.limitPct===20?"selected":""}>\u521B\u4E1A / \u79D1\u521B (+20%)</option>
          </select>
        </div>
      </div>
      <div id="calc-results" class="calc-results">${ug()}</div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E09\u6218\u6CD5\u9884\u6848\u4F5C\u6218\u5BA4</div>
        <span class="badge ${_.proData?.vipUnlocked?"badge-up":_.proData?.unlocked?"badge-accent":"badge-neutral"}">
          ${_.proData?.vipUnlocked?"VIP \u5DF2\u89E3\u9501":_.proData?.unlocked?"\u6807\u51C6\u5DF2\u89E3\u9501":"\u6743\u9650\u5206\u5C42"}
        </span>
      </div>
      ${FI(e)}
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u660E\u65E5\u4E09\u60C5\u666F\u63A8\u6F14</div>
        </div>
        ${c.map(d=>`
          <div class="list-item">
            <div class="item-top">
              <strong>${m(d.name)}</strong>
              <span class="badge ${d.color==="rose"?"badge-up":d.color==="emerald"?"badge-down":"badge-warn"}">${m(d.pos||"")}</span>
            </div>
            <div class="item-desc">${m(d.premise||"")}</div>
          </div>`).join("")}
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u7ADE\u4EF7\u4E0E\u76D8\u4E2D\u884C\u52A8\u68C0\u67E5\u8868</div>
        </div>
        ${a.map(d=>`
          <div class="list-item">
            <strong class="mono" style="font-size:12px">${m(d.time)}</strong>
            <div class="item-desc">${m(d.focus)}</div>
            <div class="item-desc"><span class="up">\u901A\u8FC7\uFF1A</span>${m(d.pass_cond||"")}</div>
            <div class="item-desc"><span class="down">\u653E\u5F03\uFF1A</span>${m(d.fail_cond||"")}</div>
          </div>`).join("")}
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u907F\u5751\u4E0E\u65AD\u677F\u8B66\u793A\u6E05\u5355</div>
        <span class="panel-sub">${u.length} \u53EA</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${u.slice(0,12).map(d=>`<span class="badge badge-down" style="white-space:normal;text-align:left;line-height:1.4">${m(d)}</span>`).join("")}
      </div>
    </div>
  `,n.querySelectorAll("[data-radar-idx]").forEach(d=>{d.addEventListener("click",()=>{let f=s[Number(d.getAttribute("data-radar-idx"))];f&&(_.calc={name:f.name,close:Number(f.latest_close)||10,ret10:Number(f.ret10)||0,ret30:Number(f.ret30)||0,limitPct:f.is_20cm?20:10},Ss(),z(`\u5DF2\u5C06 ${f.name} \u586B\u5165\u901F\u7B97\u5668`))})}),["calc-close","calc-ret10","calc-ret30","calc-limit"].forEach(d=>{let f=document.getElementById(d);f&&f.addEventListener("input",()=>{_.calc.close=Number(document.getElementById("calc-close")?.value)||0,_.calc.ret10=Number(document.getElementById("calc-ret10")?.value)||0,_.calc.ret30=Number(document.getElementById("calc-ret30")?.value)||0,_.calc.limitPct=Number(document.getElementById("calc-limit")?.value)||10;let g=document.getElementById("calc-results");g&&(g.innerHTML=ug())})}),document.getElementById("pro-signin-btn")?.addEventListener("click",pr),document.getElementById("go-redeem-btn")?.addEventListener("click",()=>at("notes")),n.querySelectorAll("[data-jump-name]").forEach(d=>{d.addEventListener("click",()=>mr(d.getAttribute("data-jump-name"),d.getAttribute("data-jump-code")||""))}),n.querySelectorAll("[data-cep-add]").forEach(d=>{d.addEventListener("click",async()=>{let f=d.getAttribute("data-cep-add"),g=(t?.rows||[]).find(y=>y.code===f);if(g&&await En())try{await cr({code:g.code,name:g.name,sector:g.plate_name||g.sector||"",entryPlan:g.trigger||g.action||"",stopLoss:g.invalid||"",positionPlan:t.position_summary||"\u5F85\u5B9A",status:"watching",note:`${g.marker||""} \xB7 ${g.action||""}`.slice(0,180)}),z(`\u5DF2\u5C06 ${g.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}})})}function Eg(n,e){return _.confirmDeleteKey===n?(clearTimeout(_.confirmDeleteTimer),_.confirmDeleteKey=null,!0):(_.confirmDeleteKey=n,clearTimeout(_.confirmDeleteTimer),e(),_.confirmDeleteTimer=setTimeout(()=>{_.confirmDeleteKey===n&&(_.confirmDeleteKey=null,e())},3e3),!1)}function UI(n){let e=document.getElementById("wl-edit-modal");!e||!n||(document.getElementById("wl-edit-title").textContent=`\u7F16\u8F91 \xB7 ${n.name} (${n.code})`,document.getElementById("wl-edit-id").value=n.id,document.getElementById("wl-edit-sector").value=n.sector||"",document.getElementById("wl-edit-pos").value=n.positionPlan||"",document.getElementById("wl-edit-status").value=n.status||"watching",document.getElementById("wl-edit-entry").value=n.entryPlan||"",document.getElementById("wl-edit-stop").value=n.stopLoss||"",document.getElementById("wl-edit-note").value=n.note||"",e.classList.remove("hidden"))}function Es(){document.getElementById("wl-edit-modal")?.classList.add("hidden")}function Tg(){return _.user?_.watchlist.length?_.watchlist.map(n=>{let e=ko[n.status]||ko.watching,t=_.confirmDeleteKey===`wl:${n.id}`;return`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong>${m(n.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${m(n.code)}</span>
              ${n.sector?`<span class="badge badge-neutral" style="margin-left:6px">${m(n.sector)}</span>`:""}
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <select class="select" style="width:auto;padding:3px 6px;font-size:11px" data-wl-status="${m(n.id)}">
                ${Object.entries(ko).map(([r,s])=>`<option value="${r}" ${n.status===r?"selected":""}>${s.label}</option>`).join("")}
              </select>
              <button type="button" class="btn btn-edit-sm" data-wl-edit="${m(n.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn ${t?"btn-confirm-del":"btn-ghost-danger"}" data-wl-del="${m(n.id)}">${t?"\u786E\u8BA4\u5220?":"\u5220\u9664"}</button>
            </div>
          </div>
          <div class="item-desc">
            <span class="badge ${e.cls}" style="margin-right:6px">${e.label}</span>
            ${n.positionPlan?`\u8BA1\u5212\u4ED3\u4F4D\uFF1A<strong>${m(n.positionPlan)}</strong>`:""}
          </div>
          ${n.entryPlan?`<div class="item-desc"><span class="up">\u4E70\u5165\u89E6\u53D1\uFF1A</span>${m(n.entryPlan)}</div>`:""}
          ${n.stopLoss?`<div class="item-desc"><span class="down">\u786C\u6027\u6B62\u635F\uFF1A</span>${m(n.stopLoss)}</div>`:""}
          ${n.note?`<div class="item-desc">\u5907\u6CE8\uFF1A${m(n.note)}</div>`:""}
        </div>`}).join(""):'<div class="muted" style="font-size:12px;padding:8px 0">\u89C2\u5BDF\u6C60\u6682\u65E0\u8BB0\u5F55\uFF0C\u70B9\u51FB\u4E0A\u65B9\u300C\u52A0\u5165\u6211\u7684\u89C2\u5BDF\u6C60\u300D\u6216\u5728\u53F3\u4FA7\u8868\u5355\u624B\u52A8\u6DFB\u52A0\u3002</div>':`
      <div class="locked-box">
        <strong>\u6211\u7684\u4E91\u7AEF\u89C2\u5BDF\u6C60</strong>
        <p class="muted" style="font-size:12px">\u767B\u5F55 Google \u8D26\u53F7\u540E\uFF0C\u53EF\u4E00\u952E\u6536\u85CF\u4E0A\u65B9\u6807\u7684\u5E76\u8BB0\u5F55\u4E2A\u4EBA\u4E70\u5165\u89E6\u53D1\u4EF7\u3001\u786C\u6027\u6B62\u635F\u4E0E\u4ED3\u4F4D\u8BA1\u5212\uFF0C\u624B\u673A\u7535\u8111\u5B9E\u65F6\u540C\u6B65\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="wl-signin-btn">\u767B\u5F55\u542F\u7528\u89C2\u5BDF\u6C60</button>
      </div>`}function Ag(){document.getElementById("wl-signin-btn")?.addEventListener("click",pr),document.querySelectorAll("[data-wl-edit]").forEach(n=>{n.addEventListener("click",()=>{let e=n.getAttribute("data-wl-edit"),t=_.watchlist.find(r=>r.id===e);t&&UI(t)})}),document.querySelectorAll("[data-wl-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-wl-del");if(e){if(!Eg(`wl:${e}`,zu)){z("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u79FB\u9664",2800);return}try{await Zm(e),z("\u5DF2\u4ECE\u89C2\u5BDF\u6C60\u79FB\u9664")}catch{z("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})}),document.querySelectorAll("[data-wl-status]").forEach(n=>{n.addEventListener("change",async()=>{let e=n.getAttribute("data-wl-status");try{await Ou(e,{status:n.value}),z("\u72B6\u6001\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{z("\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}})})}function zu(){let n=document.getElementById("wl-list-container");n&&(n.innerHTML=Tg(),Ag(),Gu())}function No(){let n=document.getElementById("tab-focus");if(!n||!_.snapshot)return;let e=_.snapshot.focus||[],t=e.find(r=>r.code===_.selectedFocusCode)||e[0];n.innerHTML=`
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u91CD\u70B9\u89C2\u5BDF\u6C60\u4E0E\u65E5 K \u7EBF\u7ED3\u6784</div>
        <span class="panel-sub">${e.length} \u53EA\u6838\u5FC3\u6807\u7684</span>
      </div>
      <div class="chip-strip">
        ${e.map(r=>{let s=Number(r.height),i=String(r.pool_type||"").match(/(\d+)\s*板/),a=s>0?`${s}\u677F`:i?`${i[1]}\u677F`:"\u89C2\u5BDF";return`
          <button type="button" class="chip ${t&&r.code===t.code?"active":""}" data-focus-code="${m(r.code)}">
            ${m(r.name)} \xB7 ${m(a)}
          </button>`}).join("")}
      </div>
      ${t?`
        <div style="margin-top:12px">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:16px">${m(t.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${m(t.code)}</span>
              <span class="badge badge-neutral" style="margin-left:6px">${m(t.sector_label||t.sector||"")}</span>
              ${t.abnormal?pg(t.abnormal.risk_level,t.abnormal.risk_text):""}
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <span class="mono up" style="font-size:18px;font-weight:800">${Number(t.latest_close||0).toFixed(2)}\u5143</span>
              <button type="button" class="btn btn-primary btn-sm" id="quick-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
            </div>
          </div>
          <div id="chart-kline" class="chart-box-tall" style="margin-top:10px"></div>
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc"><span class="up"><strong>\u4ECB\u5165\u6838\u9A8C\uFF1A</strong></span>${m(t.entry_rule||"--")}</div>
              <div class="item-desc" style="margin-top:6px"><span class="down"><strong>\u9632\u5B88\u5E95\u7EBF\uFF1A</strong></span>${m(t.defense_rule||"--")}</div>
            </div>
            <div class="mini-card">
              <div class="item-desc"><strong>\u6DA8\u505C\u903B\u8F91\uFF1A</strong>${m(t.limit_reason||"--")}</div>
              ${Array.isArray(t.catalyst_news)&&t.catalyst_news.length?`
                <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle)">
                  <div class="item-desc" style="margin-bottom:4px"><span class="badge badge-accent">\u50AC\u5316\u7535\u62A5</span> <strong>\u6700\u65B0\u76F8\u5173\u8D44\u8BAF</strong></div>
                  ${t.catalyst_news.slice(0,3).map(r=>`
                    <div class="item-desc" style="margin-top:4px">
                      <span class="mono dim">${m(r.time_str||"")}</span>
                      <strong style="margin-left:4px">${m(r.title||"")}</strong>
                      ${r.brief?`<div class="dim" style="margin-top:2px;line-height:1.45">${m(r.brief)}</div>`:""}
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
          <span class="panel-sub mono">${_.watchlist.length} \u53EA</span>
        </div>
        <div id="wl-list-container">${Tg()}</div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u65B0\u589E / \u5B9A\u5236\u89C2\u5BDF\u9884\u6848</div>
        </div>
        <form id="wl-form" class="form-grid" style="grid-template-columns:1fr 1fr">
          <div class="field">
            <label for="wl-code">\u80A1\u7968 / \u8F6C\u503A\u4EE3\u7801</label>
            <input id="wl-code" class="input mono" required maxlength="20" placeholder="\u5982 sz000158" value="${m(t?.code||"")}" />
          </div>
          <div class="field">
            <label for="wl-name">\u6807\u7684\u540D\u79F0</label>
            <input id="wl-name" class="input" required maxlength="60" placeholder="\u5982 \u5E38\u5C71\u5317\u660E" value="${m(t?.name||"")}" />
          </div>
          <div class="field">
            <label for="wl-sector">\u4E3B\u7EBF\u677F\u5757</label>
            <input id="wl-sector" class="input" maxlength="60" placeholder="\u5982 AI\u7B97\u529B" value="${m(t?.sector_label||t?.sector||"")}" />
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
  `,n.querySelectorAll("[data-focus-code]").forEach(r=>{r.addEventListener("click",()=>{_.selectedFocusCode=r.getAttribute("data-focus-code"),No(),Gu()})}),document.getElementById("quick-add-wl")?.addEventListener("click",async()=>{if(t&&await En())try{await cr({code:t.code,name:t.name,sector:t.sector_label||t.sector||"",entryPlan:t.entry_rule||"",stopLoss:t.defense_rule||"",positionPlan:"\u5F85\u5B9A",status:"watching",note:`\u5F02\u52A8\u53C2\u8003\uFF1A${t.abnormal?.risk_text||"--"}`}),z(`\u5DF2\u5C06 ${t.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u6DFB\u52A0\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u4EE3\u7801\u683C\u5F0F\u6216\u767B\u5F55\u72B6\u6001",3500)}}),document.getElementById("wl-form")?.addEventListener("submit",async r=>{if(r.preventDefault(),!await En())return;let s=document.getElementById("wl-code").value.trim(),i=document.getElementById("wl-name").value.trim();if(!/^[a-zA-Z0-9.]+$/.test(s)){z("\u4EE3\u7801\u53EA\u80FD\u5305\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u5C0F\u6570\u70B9");return}try{await cr({code:s,name:i,sector:document.getElementById("wl-sector").value,positionPlan:document.getElementById("wl-pos").value,entryPlan:document.getElementById("wl-entry").value,stopLoss:document.getElementById("wl-stop").value,note:document.getElementById("wl-note").value,status:"watching"}),r.target.reset(),z(`\u5DF2\u4FDD\u5B58 ${i} \u81F3\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),Ag()}function dg(n){let e=String(n||"").match(/([0-9]+(?:\.[0-9]{1,3})?)/);if(!e)return null;let t=Number(e[1]);return Number.isFinite(t)&&t>0?t:null}function Gu(){if(!window.echarts||!_.snapshot)return;let n=document.getElementById("chart-kline");if(!n)return;let e=_.snapshot.focus||[],t=e.find($=>$.code===_.selectedFocusCode)||e[0];if(!t||!Array.isArray(t.candles)||!t.candles.length)return;hr("kline");let r=window.echarts.init(n);_.charts.kline=r;let s=re("--text-muted"),i=re("--border"),a=re("--up"),c=re("--down"),u=re("--warn"),d=re("--accent"),f=t.candles.map($=>String($.time||"").slice(5)),g=t.candles.map($=>[$.open,$.close,$.low,$.high]),y=t.candles.map($=>({value:$.volume||0,itemStyle:{color:$.close>=$.open?a:c,opacity:.55}})),S=new Map((t.ema5||[]).map($=>[$.time,$.value])),T=new Map((t.ema20||[]).map($=>[$.time,$.value])),P=t.candles.map($=>S.get($.time)??null),C=t.candles.map($=>T.get($.time)??null),O=String(t.code||"").toLowerCase(),B=(_.watchlist||[]).find($=>{let X=String($.code||"").toLowerCase();return X&&(X===O||O.endsWith(X)||X.endsWith(O))}),M=[];if(B){let $=dg(B.entryPlan),X=dg(B.stopLoss),q=Number(t.latest_close)||0;$&&(!q||$>q*.4&&$<q*2.2)&&M.push({yAxis:$,name:"\u4E70\u5165\u53C2\u8003",lineStyle:{color:a,type:"dashed",width:1.5},label:{formatter:`\u4E70\u70B9 ${$}`,color:a,fontSize:10}}),X&&(!q||X>q*.4&&X<q*2.2)&&M.push({yAxis:X,name:"\u6B62\u635F\u53C2\u8003",lineStyle:{color:c,type:"dashed",width:1.5},label:{formatter:`\u6B62\u635F ${X}`,color:c,fontSize:10}})}r.setOption({animation:!1,legend:{top:0,textStyle:{color:s,fontSize:11},data:["K\u7EBF","EMA5","EMA20"]},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:re("--surface-3"),borderColor:i,textStyle:{color:re("--text"),fontSize:11}},axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:42,right:12,top:28,height:"58%"},{left:42,right:12,top:"74%",height:"18%"}],xAxis:[{type:"category",data:f,axisLabel:{show:!1},axisLine:{lineStyle:{color:i}}},{type:"category",gridIndex:1,data:f,axisLabel:{color:s,fontSize:10},axisLine:{lineStyle:{color:i}}}],yAxis:[{scale:!0,axisLabel:{color:s,fontSize:10},splitLine:{lineStyle:{color:i,type:"dashed",opacity:.4}}},{scale:!0,gridIndex:1,splitNumber:2,axisLabel:{show:!1},splitLine:{show:!1}}],dataZoom:[{type:"inside",xAxisIndex:[0,1],start:20,end:100}],series:[{name:"K\u7EBF",type:"candlestick",data:g,itemStyle:{color:a,color0:c,borderColor:a,borderColor0:c},markLine:M.length?{silent:!0,symbol:"none",data:M}:void 0},{name:"EMA5",type:"line",data:P,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:u}},{name:"EMA20",type:"line",data:C,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:d}},{name:"\u6210\u4EA4\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:y}]})}function Sg(){return _.user?_.notes.length?_.notes.map(n=>{let e=Mu[n.discipline]||Mu.followed,t=_.confirmDeleteKey===`note:${n.id}`;return`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <span class="mono dim">${m(n.tradeDate)}</span>
              <strong style="margin-left:6px">${m(n.title)}</strong>
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <span class="badge ${e.cls}">${e.label}</span>
              <span class="badge badge-neutral mono">${m(n.moodScore)}\u5206</span>
              <button type="button" class="btn ${t?"btn-confirm-del":"btn-ghost-danger"}" data-note-del="${m(n.id)}">${t?"\u786E\u8BA4\u5220?":"\u5220\u9664"}</button>
            </div>
          </div>
          <p class="item-desc" style="white-space:pre-wrap">${m(n.content)}</p>
        </div>`}).join(""):'<div class="muted" style="font-size:12px;padding:8px 0">\u6682\u65E0\u590D\u76D8\u8BB0\u5F55\uFF0C\u5199\u4E0B\u4ECA\u5929\u7B2C\u4E00\u7BC7\u76D8\u540E\u590D\u76D8\u5427\u3002</div>':`
      <div class="locked-box">
        <strong>\u767B\u5F55\u4FDD\u5B58\u6BCF\u65E5\u590D\u76D8\u7B14\u8BB0</strong>
        <p class="muted" style="font-size:12px">\u76D8\u540E\u60C5\u7EEA\u6253\u5206\u3001\u7EAA\u5F8B\u6253\u5361\u4E0E\u590D\u76D8\u603B\u7ED3\u5C06\u5B9E\u65F6\u540C\u6B65\u81F3\u4E2A\u4EBA\u4E91\u7AEF\u7A7A\u95F4\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="notes-signin-btn">\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55</button>
      </div>`}function Rg(){document.getElementById("notes-signin-btn")?.addEventListener("click",pr),document.querySelectorAll("[data-note-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-note-del");if(e){if(!Eg(`note:${e}`,Pg)){z("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u5220\u9664\u7B14\u8BB0",2800);return}try{await tg(e),z("\u590D\u76D8\u8BB0\u5F55\u5DF2\u5220\u9664")}catch{z("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})})}function Pg(){let n=document.getElementById("notes-list-container");n&&(n.innerHTML=Sg(),Rg())}function Ku(){let n=document.getElementById("tab-notes");if(!n)return;let e=_.snapshot?.meta||{},t=_.snapshot?.mood||{},r=_.snapshot?.strategy||{},s=r.headline_scope||null,i=t.color_tag||"amber",a=e.report_date||new Date().toISOString().slice(0,10),c=Ts[_.profile?.tier||"free"]||Ts.free,u=_.profile?.expiresAt?_.profile.expiresAt.slice(0,10):"\u957F\u671F\u4F53\u9A8C";n.innerHTML=`
    ${s?`
      <div class="anchor-strip">
        <div class="anchor-left">
          <span class="badge badge-accent">\u4ECA\u65E5\u951A\u70B9</span>
          <strong>${m(s.label||"\u7B49\u5F85\u786E\u8BA4")}</strong>
          <span class="muted">\u5EFA\u8BAE\u4ED3\u4F4D\uFF1A<strong class="mono">${m(s.position||r.recommended_position||"--")}</strong></span>
        </div>
        <div class="anchor-links">
          ${(s.names||[]).map(d=>`<button type="button" class="stock-pill" data-jump-name="${m(d)}">${m(d)} <span class="stock-pill-plate">\u770BK\u7EBF \u2192</span></button>`).join("")}
        </div>
      </div>`:""}

    <div class="hero-grid">
      <div class="panel mood-hero">
        <div class="degree-ring ${m(i)}">
          <div class="degree-val mono ${i==="rose"?"up":i==="emerald"?"down":"warn"}">${m(t.degree??"--")}</div>
          <div class="degree-unit">\u60C5\u7EEA\u5EA6</div>
        </div>
        <div class="mood-meta">
          <div class="mood-status">${m(t.status_text||"\u76D8\u540E\u590D\u76D8")}</div>
          <div>
            <span class="badge ${i==="rose"?"badge-up":i==="emerald"?"badge-down":"badge-warn"}">
              ${i==="rose"?"\u987A\u52BF\u8FDB\u653B":i==="emerald"?"\u51B0\u70B9\u9632\u5B88":"\u5206\u6B67\u8BD5\u9519"}
            </span>
          </div>
          <div class="mood-pos">\u5EFA\u8BAE\u4ED3\u4F4D\uFF1A<strong>${m(r.recommended_position||"\u63A7\u4ED3\u89C2\u5BDF")}</strong></div>
        </div>
      </div>

      <div class="panel">
        <div class="kpi-grid">
          <div class="kpi-cell">
            <div class="kpi-label">\u4E24\u5E02\u6210\u4EA4</div>
            <div class="kpi-value mono">${m(t.turnover||"--")}</div>
            <div class="kpi-sub mono">${m(t.turnover_change||"")}</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">\u6DA8\u505C / \u8DCC\u505C</div>
            <div class="kpi-value mono"><span class="up">${m(t.zt_count??0)}</span> / <span class="down">${m(t.dt_count??0)}</span></div>
            <div class="kpi-sub mono">\u70B8\u677F\u7387 ${m(t.broken_ratio??0)}%</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">\u4E0A\u6DA8 / \u4E0B\u8DCC</div>
            <div class="kpi-value mono"><span class="up">${m(t.up_count??0)}</span>/<span class="down">${m(t.down_count??0)}</span></div>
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
            ${(_.snapshot?.history||[]).map(d=>`<option value="${m(d.date)}" ${d.date===(e.report_date||"")?"selected":""}>${m(d.date)} (${m(d.degree)}\u5206)</option>`).join("")}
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
        ${_.user?`
          <div class="item-top" style="margin-bottom:10px">
            <div>
              <strong>${m(_.user.displayName||"Google \u7528\u6237")}</strong>
              <div class="item-desc mono">${m(_.user.email||"")}</div>
              <div class="item-desc">\u6743\u76CA\u5230\u671F\uFF1A${m(u)}</div>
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
            \u57FA\u51C6\uFF1A<span class="mono">${m(e.report_date||"--")}</span> \u2192 <span class="mono">${m(e.target_date||"--")}</span> \xB7 \u6765\u6E90\uFF1A${mg(_.snapshot?.source)}
            ${e.updated_at?`<br />\u66F4\u65B0\u65F6\u95F4\uFF1A<span class="mono">${m(e.updated_at)}</span>`:""}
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
            <input id="note-date" class="input mono" type="date" required value="${m(a)}" />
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
        <span class="panel-sub mono">${_.notes.length} \u7BC7</span>
      </div>
      <div id="notes-list-container">${Sg()}</div>
    </div>
  `,document.getElementById("acct-signin-btn")?.addEventListener("click",pr),document.getElementById("logout-btn")?.addEventListener("click",async()=>{await Hm(),z("\u5DF2\u9000\u51FA\u767B\u5F55")}),document.getElementById("export-json-btn")?.addEventListener("click",()=>{if(!_.watchlist.length&&!_.notes.length){z("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let d={exportedAt:new Date().toISOString(),account:_.user?.email||"",reportDate:e.report_date||"",watchlist:_.watchlist,notes:_.notes};hg(`\u91CF\u5316\u7EC8\u7AEF\u5907\u4EFD_${e.report_date||"latest"}.json`,JSON.stringify(d,null,2),"application/json;charset=utf-8"),z("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD\u6587\u4EF6")}),document.getElementById("export-md-btn")?.addEventListener("click",()=>{if(!_.watchlist.length&&!_.notes.length){z("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let d=[`# \u91CF\u5316\u6295\u7814\u4E2A\u4EBA\u590D\u76D8\u5907\u4EFD\uFF08${e.report_date||""}\uFF09`,"",`> \u5BFC\u51FA\u65F6\u95F4\uFF1A${new Date().toLocaleString("zh-CN")}`,"",`## \u4E00\u3001\u4E2A\u4EBA\u89C2\u5BDF\u6C60\uFF08${_.watchlist.length} \u53EA\uFF09`,"",..._.watchlist.map(f=>`- **${f.name} (${f.code})** [${(ko[f.status]||{}).label||f.status}] \u677F\u5757\uFF1A${f.sector||"--"} | \u4ED3\u4F4D\uFF1A${f.positionPlan||"--"}
  - \u4E70\u5165\u89E6\u53D1\uFF1A${f.entryPlan||"--"}
  - \u786C\u6027\u6B62\u635F\uFF1A${f.stopLoss||"--"}
  - \u5907\u6CE8\uFF1A${f.note||"--"}`),"",`## \u4E8C\u3001\u6BCF\u65E5\u590D\u76D8\u7B14\u8BB0\uFF08${_.notes.length} \u7BC7\uFF09`,"",..._.notes.map(f=>`### ${f.tradeDate} \xB7 ${f.title}\uFF08${(Mu[f.discipline]||{}).label||f.discipline} \xB7 \u60C5\u7EEA ${f.moodScore}\u5206\uFF09

${f.content}
`)];hg(`\u91CF\u5316\u590D\u76D8\u5F52\u6863_${e.report_date||"latest"}.md`,d.join(`
`),"text/markdown;charset=utf-8"),z("\u5DF2\u5BFC\u51FA Markdown \u590D\u76D8\u5F52\u6863")}),document.getElementById("history-date-select")?.addEventListener("change",d=>{ur(d.target.value)}),n.querySelectorAll("[data-jump-name]").forEach(d=>{d.addEventListener("click",()=>mr(d.getAttribute("data-jump-name")))}),document.getElementById("refresh-snapshot-btn")?.addEventListener("click",async d=>{let f=d.currentTarget;f.disabled=!0,f.textContent="\u68C0\u67E5\u4E2D...";try{let g=await fetch("/api/snapshot/refresh",{method:"POST"}),y=await g.json();if(!g.ok){z(y.error||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25",3500);return}_.lhbRangeData=null,await Promise.all([ju(),qu(!0)]),fr(),z(y.updated?`\u5DF2\u540C\u6B65\u6700\u65B0\u6570\u636E\uFF1A${y.reportDate}\uFF08${y.updatedAt||""}\uFF09`:`\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u6570\u636E\uFF1A${y.reportDate}\uFF08${y.updatedAt||""}\uFF09`,3500)}catch{z("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}finally{f.disabled=!1,f.textContent="\u68C0\u67E5\u6700\u65B0\u6570\u636E"}}),document.getElementById("note-mood")?.addEventListener("input",d=>{let f=document.getElementById("note-mood-val");f&&(f.textContent=d.target.value)}),document.getElementById("redeem-form")?.addEventListener("submit",async d=>{if(d.preventDefault(),!await En())return;let f=document.getElementById("redeem-input").value.trim();try{let g={"Content-Type":"application/json",...await Du()},y=await fetch("/api/redeem",{method:"POST",headers:g,body:JSON.stringify({code:f})}),S=await y.json();if(!y.ok){z(S.error||"\u5151\u6362\u5931\u8D25",3500);return}_.profile=S.profile,z(`\u5151\u6362\u6210\u529F\uFF01\u5F53\u524D\u7B49\u7EA7\uFF1A${Ts[S.profile.tier]?.label||S.profile.tier}`,3500),await bg()}catch{z("\u7F51\u7EDC\u5F02\u5E38\uFF0C\u5151\u6362\u5931\u8D25",3500)}}),document.getElementById("note-form")?.addEventListener("submit",async d=>{if(d.preventDefault(),!!await En())try{await eg({tradeDate:document.getElementById("note-date").value,discipline:document.getElementById("note-disc").value,title:document.getElementById("note-title").value,moodScore:Number(document.getElementById("note-mood").value),content:document.getElementById("note-content").value}),d.target.reset(),document.getElementById("note-date").value=a,document.getElementById("note-mood").value="60",document.getElementById("note-mood-val").textContent="60",z("\u590D\u76D8\u7B14\u8BB0\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{z("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),Rg()}function hg(n,e,t){let r=new Blob([e],{type:t}),s=URL.createObjectURL(r),i=document.createElement("a");i.href=s,i.download=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e3)}function Do(){_.tab==="fupan"&&_.fupanSub==="market"&&_.fupanMarketMode==="tianti"&&Bu("chart-height-fp","heightFp"),_.tab==="notes"&&(LI(),Bu("chart-height-notes","heightNotes")),_.tab==="focus"&&Gu()}function at(n){_.tab=n,document.querySelectorAll(".tab-panel").forEach(e=>e.classList.add("hidden")),document.getElementById(`tab-${n}`)?.classList.remove("hidden"),document.querySelectorAll("[data-tab]").forEach(e=>{e.classList.toggle("active",e.getAttribute("data-tab")===n)}),setTimeout(Do,40)}function BI(){let n=new Map,e=(i,a,c,u,d={})=>{let f=String(i||"").trim(),g=String(a||"").trim();if(!f&&!g)return;let y=f||g;n.has(y)||n.set(y,{name:f||g,code:g,sector:c||"",tags:new Set,radar:null,hasKline:!1});let S=n.get(y);!S.code&&g&&(S.code=g),!S.sector&&c&&(S.sector=c),u&&S.tags.add(u),d.radar&&(S.radar=d.radar),d.hasKline&&(S.hasKline=!0)},t=_.snapshot||{},r=_.fupanla||{};(t.focus||[]).forEach(i=>e(i.name,i.code,i.sector_label||i.sector,"\u542BK\u7EBF",{hasKline:!0})),(r.ladder_stocks||t.mood?.tianti_stocks||[]).forEach(i=>e(i.name,i.symbol||i.code,i.plate_name||i.theme_name||i.sector,`${i.height||1}\u677F\u68AF\u961F`)),(r.drawdown?.items||[]).forEach(i=>e(i.name,i.symbol||i.code,i.plate,`\u56DE\u64A4${i.max_drawdown_pct}%`)),(r.lhb?.items||[]).forEach(i=>e(i.name,i.symbol||i.code,"",i.net_amt>=0?"\u9F99\u864E\u51C0\u4E70":"\u9F99\u864E\u51C0\u5356")),(t.strategy?.abnormal_radar||[]).forEach(i=>e(i.name,i.code,i.sector,i.risk_level==="danger"?"\u5F02\u52A8\u5371\u9669":i.risk_level==="warning"?"\u5F02\u52A8\u8B66\u6212":"\u5F02\u52A8\u96F7\u8FBE",{radar:i})),(t.strategy?.conditional_execution_plan?.rows||[]).forEach(i=>e(i.name,i.code,i.plate_name||i.sector,i.marker?`\u6267\u884C:${i.marker}`:"\u6761\u4EF6\u8BA1\u5212"));let s=t.crowding?.monitor_tracks||{};return(s.space_dragons||[]).forEach(i=>e(i.name,i.code,i.sector,"\u7A7A\u95F4\u9F99")),(s.trend_cores||[]).forEach(i=>e(i.name,i.code,i.sector,"\u5BB9\u91CF\u4E2D\u519B")),(s.broken_recovery||[]).forEach(i=>e(i.name,i.code,i.sector,"\u65AD\u677F\u6838\u5FC3")),(_.watchlist||[]).forEach(i=>e(i.name,i.code,i.sector,"\u6211\u7684\u89C2\u5BDF\u6C60")),[...n.values()].map(i=>({...i,tags:[...i.tags]}))}function kg(n=""){let e=document.getElementById("search-results");if(!e)return;let t=String(n||"").trim().toLowerCase(),r=BI(),s=t?r.filter(i=>i.name.toLowerCase().includes(t)||i.code.toLowerCase().includes(t)||i.sector.toLowerCase().includes(t)||i.tags.some(a=>a.toLowerCase().includes(t))):r.slice(0,12);if(!s.length){e.innerHTML=`<div class="muted" style="padding:14px;text-align:center;font-size:12px">\u672A\u627E\u5230\u5339\u914D\u300C${m(n)}\u300D\u7684\u6807\u7684</div>`;return}e.innerHTML=s.slice(0,24).map((i,a)=>`
    <div class="search-item">
      <div class="item-top" style="flex-wrap:wrap">
        <div>
          <strong>${m(i.name)}</strong>
          <span class="mono dim" style="margin-left:6px">${m(i.code)}</span>
          ${i.sector?`<span class="muted" style="margin-left:6px;font-size:11px">${m(i.sector)}</span>`:""}
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-sm" data-sr-kline="${a}">${i.hasKline?"\u770BK\u7EBF":"\u53BB\u89C2\u5BDF\u6C60"}</button>
          ${i.radar?`<button type="button" class="btn btn-primary btn-sm" data-sr-calc="${a}">\u586B\u901F\u7B97\u5668</button>`:""}
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:4px">
        ${i.tags.map(c=>`<span class="badge ${c.includes("\u5371\u9669")?"badge-up":c.includes("\u89C2\u5BDF\u6C60")?"badge-accent":c.includes("\u8B66\u6212")?"badge-warn":"badge-neutral"}">${m(c)}</span>`).join("")}
      </div>
    </div>`).join(""),e.querySelectorAll("[data-sr-kline]").forEach(i=>{i.addEventListener("click",()=>{let a=s[Number(i.getAttribute("data-sr-kline"))];As(),a&&mr(a.name,a.code)})}),e.querySelectorAll("[data-sr-calc]").forEach(i=>{i.addEventListener("click",()=>{let a=s[Number(i.getAttribute("data-sr-calc"))];if(As(),a?.radar){let c=a.radar;_.calc={name:c.name,close:Number(c.latest_close)||10,ret10:Number(c.ret10)||0,ret30:Number(c.ret30)||0,limitPct:c.is_20cm?20:10},Ss(),at("strategy"),z(`\u5DF2\u5C06 ${c.name} \u586B\u5165\u901F\u7B97\u5668`)}})})}function fg(){let n=document.getElementById("search-modal"),e=document.getElementById("search-input");!n||!e||(n.classList.remove("hidden"),e.value="",kg(""),setTimeout(()=>e.focus(),40))}function As(){document.getElementById("search-modal")?.classList.add("hidden")}async function jI(){rg(_.theme),"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{}),document.getElementById("theme-toggle")?.addEventListener("click",()=>{rg(_.theme==="dark"?"light":"dark")}),document.getElementById("search-open-btn")?.addEventListener("click",fg),document.getElementById("search-close-btn")?.addEventListener("click",As),document.getElementById("search-modal")?.addEventListener("click",i=>{i.target.id==="search-modal"&&As()}),document.getElementById("search-input")?.addEventListener("input",i=>{kg(i.target.value)}),document.getElementById("wl-edit-close-btn")?.addEventListener("click",Es),document.getElementById("wl-edit-cancel-btn")?.addEventListener("click",Es),document.getElementById("wl-edit-modal")?.addEventListener("click",i=>{i.target.id==="wl-edit-modal"&&Es()}),document.getElementById("wl-edit-form")?.addEventListener("submit",async i=>{i.preventDefault();let a=document.getElementById("wl-edit-id").value;if(a)try{await Ou(a,{sector:document.getElementById("wl-edit-sector").value,positionPlan:document.getElementById("wl-edit-pos").value,status:document.getElementById("wl-edit-status").value,entryPlan:document.getElementById("wl-edit-entry").value,stopLoss:document.getElementById("wl-edit-stop").value,note:document.getElementById("wl-edit-note").value}),Es(),z("\u89C2\u5BDF\u6C60\u9884\u6848\u5DF2\u66F4\u65B0\u5E76\u540C\u6B65\u4E91\u7AEF")}catch{z("\u4FDD\u5B58\u4FEE\u6539\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),document.getElementById("back-to-latest-btn")?.addEventListener("click",vg),document.getElementById("lhb-modal-close")?.addEventListener("click",Co),document.getElementById("lhb-modal-prev")?.addEventListener("click",()=>cg(-1)),document.getElementById("lhb-modal-next")?.addEventListener("click",()=>cg(1)),document.getElementById("lhb-detail-modal")?.addEventListener("click",i=>{i.target.id==="lhb-detail-modal"&&Co()}),document.addEventListener("keydown",i=>{(i.metaKey||i.ctrlKey)&&i.key.toLowerCase()==="k"?(i.preventDefault(),fg()):i.key==="Escape"&&(As(),Es(),Co())}),document.getElementById("auth-btn")?.addEventListener("click",async()=>{_.user?at("notes"):await pr()}),document.querySelectorAll("[data-tab]").forEach(i=>{i.addEventListener("click",()=>at(i.getAttribute("data-tab")))}),window.addEventListener("resize",()=>{Object.values(_.charts).forEach(i=>{try{i.resize()}catch{}})}),Wm(async i=>{_.user=i||null,PI(_.user),Uu(),await bg(),_.tab==="focus"&&zu()});let n=ig(gg),e=ig(yg),t=!1;(n||e)&&(e&&(_.fupanla=e),n&&(_.latestSnapshot=n,xo(n,!1)),document.getElementById("loading-view")?.classList.add("hidden"),fr(),at("fupan"),t=!0);let r=ju().then(()=>{t?_.activeHistoryDate||(Ss(),No(),Ku(),_.tab==="fupan"&&_e(),Do()):(document.getElementById("loading-view")?.classList.add("hidden"),fr(),at("fupan"),t=!0)}).catch(i=>{if(!t){let a=document.getElementById("loading-view");a&&(a.innerHTML=`<p class="up">\u52A0\u8F7D\u884C\u60C5\u5FEB\u7167\u5931\u8D25\uFF1A${m(i?.message||"\u8BF7\u7A0D\u540E\u5237\u65B0")}</p>`)}}),s=qu().then(()=>{_.fupanla&&(t?!_.activeHistoryDate&&_.tab==="fupan"&&document.activeElement?.id!=="fp-reason-search"&&_e():(document.getElementById("loading-view")?.classList.add("hidden"),_e(),at("fupan"),t=!0))}).catch(()=>{});t||await Promise.race([r,s])}window.addEventListener("DOMContentLoaded",jI);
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
