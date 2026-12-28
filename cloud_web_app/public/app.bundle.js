var dh=()=>{};var fh=function(n){let e=[],t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},ky=function(n){let e=[],t=0,s=0;for(;t<n.length;){let r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){let i=n[t++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){let i=n[t++],a=n[t++],c=n[t++],l=((r&7)<<18|(i&63)<<12|(a&63)<<6|c&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{let i=n[t++],a=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|a&63)}}return e.join("")},mh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){let i=n[r],a=r+1<n.length,c=a?n[r+1]:0,l=r+2<n.length,d=l?n[r+2]:0,h=i>>2,g=(i&3)<<4|c>>4,y=(c&15)<<2|d>>6,v=d&63;l||(v=64,a||(y=64)),s.push(t[h],t[g],t[y],t[v])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(fh(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):ky(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){let i=t[n.charAt(r++)],c=r<n.length?t[n.charAt(r)]:0;++r;let d=r<n.length?t[n.charAt(r)]:64;++r;let g=r<n.length?t[n.charAt(r)]:64;if(++r,i==null||c==null||d==null||g==null)throw new Ia;let y=i<<2|c>>4;if(s.push(y),d!==64){let v=c<<4&240|d>>2;if(s.push(v),g!==64){let w=d<<6&192|g;s.push(w)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Ia=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Cy=function(n){let e=fh(n);return mh.encodeByteArray(e,!0)},Bs=function(n){return Cy(n).replace(/\./g,"")},ii=function(n){try{return mh.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function gh(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var Ny=()=>gh().__FIREBASE_DEFAULTS__,Dy=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},$y=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&ii(n[1]);return e&&JSON.parse(e)},oi=()=>{try{return dh()||Ny()||Dy()||$y()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Ta=n=>{var e,t;return(t=(e=oi())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},yh=n=>{let e=Ta(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},Aa=()=>{var n;return(n=oi())===null||n===void 0?void 0:n.config},Sa=n=>{var e;return(e=oi())===null||e===void 0?void 0:e[`_${n}`]};var ri=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}};function kt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ai(n){return(await fetch(n,{credentials:"include"})).ok}function _h(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},s=e||"demo-project",r=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Bs(JSON.stringify(t)),Bs(JSON.stringify(a)),""].join(".")}var Us={};function Oy(){let n={prod:[],emulator:[]};for(let e of Object.keys(Us))Us[e]?n.emulator.push(e):n.prod.push(e);return n}function Ly(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var hh=!1;function ci(n,e){if(typeof window>"u"||typeof document>"u"||!kt(window.location.host)||Us[n]===e||Us[n]||hh)return;Us[n]=e;function t(y){return`__firebase__banner__${y}`}let s="__firebase__banner",i=Oy().prod.length>0;function a(){let y=document.getElementById(s);y&&y.remove()}function c(y){y.style.display="flex",y.style.background="#7faaf0",y.style.position="fixed",y.style.bottom="5px",y.style.left="5px",y.style.padding=".5em",y.style.borderRadius="5px",y.style.alignItems="center"}function l(y,v){y.setAttribute("width","24"),y.setAttribute("id",v),y.setAttribute("height","24"),y.setAttribute("viewBox","0 0 24 24"),y.setAttribute("fill","none"),y.style.marginLeft="-6px"}function d(){let y=document.createElement("span");return y.style.cursor="pointer",y.style.marginLeft="16px",y.style.fontSize="24px",y.innerHTML=" &times;",y.onclick=()=>{hh=!0,a()},y}function h(y,v){y.setAttribute("id",v),y.innerText="Learn more",y.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",y.setAttribute("target","__blank"),y.style.paddingLeft="5px",y.style.textDecoration="underline"}function g(){let y=Ly(s),v=t("text"),w=document.getElementById(v)||document.createElement("span"),T=t("learnmore"),R=document.getElementById(T)||document.createElement("a"),C=t("preprendIcon"),D=document.getElementById(C)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(y.created){let O=y.element;c(O),h(R,T);let M=d();l(D,C),O.append(D,w,R,M),document.body.appendChild(O)}i?(w.innerText="Preview backend disconnected.",D.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(D.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,w.innerText="Preview backend running in this workspace."),w.setAttribute("id",v)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}function _e(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function vh(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(_e())}function Vy(){var n;let e=(n=oi())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function bh(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function wh(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Ih(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Eh(){let n=_e();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Th(){return!Vy()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function xa(){try{return typeof indexedDB=="object"}catch{return!1}}function Ah(){return new Promise((n,e)=>{try{let t=!0,s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{var i;e(((i=r.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}var My="FirebaseError",Le=class n extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=My,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ht.prototype.create)}},ht=class{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){let s=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],a=i?Fy(i,s):"Error",c=`${this.serviceName}: ${a} (${r}).`;return new Le(r,c,s)}};function Fy(n,e){return n.replace(Uy,(t,s)=>{let r=e[s];return r!=null?String(r):`<${s}?>`})}var Uy=/\{\$([^}]+)}/g;function Sh(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Ze(n,e){if(n===e)return!0;let t=Object.keys(n),s=Object.keys(e);for(let r of t){if(!s.includes(r))return!1;let i=n[r],a=e[r];if(ph(i)&&ph(a)){if(!Ze(i,a))return!1}else if(i!==a)return!1}for(let r of s)if(!t.includes(r))return!1;return!0}function ph(n){return n!==null&&typeof n=="object"}function Vn(n){let e=[];for(let[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Mn(n){let e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){let[r,i]=s.split("=");e[decodeURIComponent(r)]=decodeURIComponent(i)}}),e}function Fn(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function xh(n,e){let t=new Ea(n,e);return t.subscribe.bind(t)}var Ea=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let r;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");By(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:s},r.next===void 0&&(r.next=wa),r.error===void 0&&(r.error=wa),r.complete===void 0&&(r.complete=wa);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function By(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function wa(){}var yE=14400*1e3;function he(n){return n&&n._delegate?n._delegate:n}var Be=class{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var tn="[DEFAULT]";var Ra=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let s=new ri;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{let r=this.getOrInitializeService({instanceIdentifier:t});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let s=this.normalizeInstanceIdentifier(e?.identifier),r=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(zy(e))try{this.getOrInitializeService({instanceIdentifier:tn})}catch{}for(let[t,s]of this.instancesDeferred.entries()){let r=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=tn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=tn){return this.instances.has(e)}getOptions(e=tn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:s,options:t});for(let[i,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(i);s===c&&a.resolve(r)}return r}onInit(e,t){var s;let r=this.normalizeInstanceIdentifier(t),i=(s=this.onInitCallbacks.get(r))!==null&&s!==void 0?s:new Set;i.add(e),this.onInitCallbacks.set(r,i);let a=this.instances.get(r);return a&&e(a,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let s=this.onInitCallbacks.get(t);if(s)for(let r of s)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:jy(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=tn){return this.component?this.component.multipleInstances?e:tn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function jy(n){return n===tn?void 0:n}function zy(n){return n.instantiationMode==="EAGER"}var li=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Ra(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var qy=[],ee;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ee||(ee={}));var Hy={debug:ee.DEBUG,verbose:ee.VERBOSE,info:ee.INFO,warn:ee.WARN,error:ee.ERROR,silent:ee.SILENT},Gy=ee.INFO,Wy={[ee.DEBUG]:"log",[ee.VERBOSE]:"log",[ee.INFO]:"info",[ee.WARN]:"warn",[ee.ERROR]:"error"},Ky=(n,e,...t)=>{if(e<n.logLevel)return;let s=new Date().toISOString(),r=Wy[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Ct=class{constructor(e){this.name=e,this._logLevel=Gy,this._logHandler=Ky,this._userLogHandler=null,qy.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ee))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Hy[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ee.DEBUG,...e),this._logHandler(this,ee.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ee.VERBOSE,...e),this._logHandler(this,ee.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ee.INFO,...e),this._logHandler(this,ee.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ee.WARN,...e),this._logHandler(this,ee.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ee.ERROR,...e),this._logHandler(this,ee.ERROR,...e)}};var Qy=(n,e)=>e.some(t=>n instanceof t),Rh,Ph;function Jy(){return Rh||(Rh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Yy(){return Ph||(Ph=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var kh=new WeakMap,ka=new WeakMap,Ch=new WeakMap,Pa=new WeakMap,Na=new WeakMap;function Xy(n){let e=new Promise((t,s)=>{let r=()=>{n.removeEventListener("success",i),n.removeEventListener("error",a)},i=()=>{t(et(n.result)),r()},a=()=>{s(n.error),r()};n.addEventListener("success",i),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&kh.set(t,n)}).catch(()=>{}),Na.set(e,n),e}function Zy(n){if(ka.has(n))return;let e=new Promise((t,s)=>{let r=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",a),n.removeEventListener("abort",a)},i=()=>{t(),r()},a=()=>{s(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",i),n.addEventListener("error",a),n.addEventListener("abort",a)});ka.set(n,e)}var Ca={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return ka.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Ch.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return et(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Nh(n){Ca=n(Ca)}function e_(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let s=n.call(ui(this),e,...t);return Ch.set(s,e.sort?e.sort():[e]),et(s)}:Yy().includes(n)?function(...e){return n.apply(ui(this),e),et(kh.get(this))}:function(...e){return et(n.apply(ui(this),e))}}function t_(n){return typeof n=="function"?e_(n):(n instanceof IDBTransaction&&Zy(n),Qy(n,Jy())?new Proxy(n,Ca):n)}function et(n){if(n instanceof IDBRequest)return Xy(n);if(Pa.has(n))return Pa.get(n);let e=t_(n);return e!==n&&(Pa.set(n,e),Na.set(e,n)),e}var ui=n=>Na.get(n);function $h(n,e,{blocked:t,upgrade:s,blocking:r,terminated:i}={}){let a=indexedDB.open(n,e),c=et(a);return s&&a.addEventListener("upgradeneeded",l=>{s(et(a.result),l.oldVersion,l.newVersion,et(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),r&&l.addEventListener("versionchange",d=>r(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}var n_=["get","getKey","getAll","getAllKeys","count"],s_=["put","add","delete","clear"],Da=new Map;function Dh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Da.get(e))return Da.get(e);let t=e.replace(/FromIndex$/,""),s=e!==t,r=s_.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(r||n_.includes(t)))return;let i=async function(a,...c){let l=this.transaction(a,r?"readwrite":"readonly"),d=l.store;return s&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),r&&l.done]))[0]};return Da.set(e,i),i}Nh(n=>({...n,get:(e,t,s)=>Dh(e,t)||n.get(e,t,s),has:(e,t)=>!!Dh(e,t)||n.has(e,t)}));var Oa=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(r_(t)){let s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}};function r_(n){let e=n.getComponent();return e?.type==="VERSION"}var La="@firebase/app",Oh="0.13.2";var pt=new Ct("@firebase/app"),i_="@firebase/app-compat",o_="@firebase/analytics-compat",a_="@firebase/analytics",c_="@firebase/app-check-compat",l_="@firebase/app-check",u_="@firebase/auth",d_="@firebase/auth-compat",h_="@firebase/database",p_="@firebase/data-connect",f_="@firebase/database-compat",m_="@firebase/functions",g_="@firebase/functions-compat",y_="@firebase/installations",__="@firebase/installations-compat",v_="@firebase/messaging",b_="@firebase/messaging-compat",w_="@firebase/performance",I_="@firebase/performance-compat",E_="@firebase/remote-config",T_="@firebase/remote-config-compat",A_="@firebase/storage",S_="@firebase/storage-compat",x_="@firebase/firestore",R_="@firebase/ai",P_="@firebase/firestore-compat",k_="firebase",C_="11.10.0";var Va="[DEFAULT]",N_={[La]:"fire-core",[i_]:"fire-core-compat",[a_]:"fire-analytics",[o_]:"fire-analytics-compat",[l_]:"fire-app-check",[c_]:"fire-app-check-compat",[u_]:"fire-auth",[d_]:"fire-auth-compat",[h_]:"fire-rtdb",[p_]:"fire-data-connect",[f_]:"fire-rtdb-compat",[m_]:"fire-fn",[g_]:"fire-fn-compat",[y_]:"fire-iid",[__]:"fire-iid-compat",[v_]:"fire-fcm",[b_]:"fire-fcm-compat",[w_]:"fire-perf",[I_]:"fire-perf-compat",[E_]:"fire-rc",[T_]:"fire-rc-compat",[A_]:"fire-gcs",[S_]:"fire-gcs-compat",[x_]:"fire-fst",[P_]:"fire-fst-compat",[R_]:"fire-vertex","fire-js":"fire-js",[k_]:"fire-js-all"};var di=new Map,D_=new Map,Ma=new Map;function Lh(n,e){try{n.container.addComponent(e)}catch(t){pt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Dt(n){let e=n.name;if(Ma.has(e))return pt.debug(`There were multiple attempts to register component ${e}.`),!1;Ma.set(e,n);for(let t of di.values())Lh(t,n);for(let t of D_.values())Lh(t,n);return!0}function zs(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Ve(n){return n==null?!1:n.settings!==void 0}var $_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Nt=new ht("app","Firebase",$_);var Fa=class{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Be("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Nt.create("app-deleted",{appName:this._name})}};var $t=C_;function ja(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let s=Object.assign({name:Va,automaticDataCollectionEnabled:!0},e),r=s.name;if(typeof r!="string"||!r)throw Nt.create("bad-app-name",{appName:String(r)});if(t||(t=Aa()),!t)throw Nt.create("no-options");let i=di.get(r);if(i){if(Ze(t,i.options)&&Ze(s,i.config))return i;throw Nt.create("duplicate-app",{appName:r})}let a=new li(r);for(let l of Ma.values())a.addComponent(l);let c=new Fa(t,s,a);return di.set(r,c),c}function hi(n=Va){let e=di.get(n);if(!e&&n===Va&&Aa())return ja();if(!e)throw Nt.create("no-app",{appName:n});return e}function Ke(n,e,t){var s;let r=(s=N_[n])!==null&&s!==void 0?s:n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),a=e.match(/\s|\//);if(i||a){let c=[`Unable to register library "${r}" with version "${e}":`];i&&c.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),pt.warn(c.join(" "));return}Dt(new Be(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}var O_="firebase-heartbeat-database",L_=1,js="firebase-heartbeat-store",$a=null;function Uh(){return $a||($a=$h(O_,L_,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(js)}catch(t){console.warn(t)}}}}).catch(n=>{throw Nt.create("idb-open",{originalErrorMessage:n.message})})),$a}async function V_(n){try{let t=(await Uh()).transaction(js),s=await t.objectStore(js).get(Bh(n));return await t.done,s}catch(e){if(e instanceof Le)pt.warn(e.message);else{let t=Nt.create("idb-get",{originalErrorMessage:e?.message});pt.warn(t.message)}}}async function Vh(n,e){try{let s=(await Uh()).transaction(js,"readwrite");await s.objectStore(js).put(e,Bh(n)),await s.done}catch(t){if(t instanceof Le)pt.warn(t.message);else{let s=Nt.create("idb-set",{originalErrorMessage:t?.message});pt.warn(s.message)}}}function Bh(n){return`${n.name}!${n.options.appId}`}var M_=1024,F_=30,Ua=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Ba(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{let r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Mh();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(a=>a.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:r}),this._heartbeatsCache.heartbeats.length>F_){let a=B_(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){pt.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Mh(),{heartbeatsToSend:s,unsentEntries:r}=U_(this._heartbeatsCache.heartbeats),i=Bs(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return pt.warn(t),""}}};function Mh(){return new Date().toISOString().substring(0,10)}function U_(n,e=M_){let t=[],s=n.slice();for(let r of n){let i=t.find(a=>a.agent===r.agent);if(i){if(i.dates.push(r.date),Fh(t)>e){i.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),Fh(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}var Ba=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return xa()?Ah().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await V_(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let r=await this.read();return Vh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let r=await this.read();return Vh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function Fh(n){return Bs(JSON.stringify({version:2,heartbeats:n})).length}function B_(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}function j_(n){Dt(new Be("platform-logger",e=>new Oa(e),"PRIVATE")),Dt(new Be("heartbeat",e=>new Ua(e),"PRIVATE")),Ke(La,Oh,n),Ke(La,Oh,"esm2017"),Ke("fire-js","")}j_("");var z_="firebase",q_="11.10.0";Ke(z_,q_,"app");function pi(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(n);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(n,s[r])&&(t[s[r]]=n[s[r]]);return t}function op(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var ap=op,cp=new ht("auth","Firebase",op());var bi=new Ct("@firebase/auth");function H_(n,...e){bi.logLevel<=ee.WARN&&bi.warn(`Auth (${$t}): ${n}`,...e)}function mi(n,...e){bi.logLevel<=ee.ERROR&&bi.error(`Auth (${$t}): ${n}`,...e)}function je(n,...e){throw pc(n,...e)}function Qe(n,...e){return pc(n,...e)}function hc(n,e,t){let s=Object.assign(Object.assign({},ap()),{[e]:t});return new ht("auth","Firebase",s).create(e,{appName:n.name})}function nn(n){return hc(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function G_(n,e,t){let s=t;if(!(e instanceof s))throw s.name!==e.constructor.name&&je(n,"argument-error"),hc(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function pc(n,...e){if(typeof n!="string"){let t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return cp.create(n,...e)}function z(n,e,...t){if(!n)throw pc(e,...t)}function tt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw mi(e),new Error(e)}function mt(n,e){n||tt(e)}function Ka(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function W_(){return jh()==="http:"||jh()==="https:"}function jh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function K_(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(W_()||wh()||"connection"in navigator)?navigator.onLine:!0}function Q_(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var sn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,mt(t>e,"Short delay should be less than long delay!"),this.isMobile=vh()||Ih()}get(){return K_()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function fc(n,e){mt(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var wi=class{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;tt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;tt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;tt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var J_={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var Y_=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],X_=new sn(3e4,6e4);function ve(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Re(n,e,t,s,r={}){return lp(n,r,async()=>{let i={},a={};s&&(e==="GET"?a=s:i={body:JSON.stringify(s)});let c=Vn(Object.assign({key:n.config.apiKey},a)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);let d=Object.assign({method:e,headers:l},i);return bh()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&kt(n.emulatorConfig.host)&&(d.credentials="include"),wi.fetch()(await up(n,n.config.apiHost,t,c),d)})}async function lp(n,e,t){n._canInitEmulator=!1;let s=Object.assign(Object.assign({},J_),e);try{let r=new Qa(n),i=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw Hs(n,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let c=i.ok?a.errorMessage:a.error.message,[l,d]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Hs(n,"credential-already-in-use",a);if(l==="EMAIL_EXISTS")throw Hs(n,"email-already-in-use",a);if(l==="USER_DISABLED")throw Hs(n,"user-disabled",a);let h=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw hc(n,h,d);je(n,h)}}catch(r){if(r instanceof Le)throw r;je(n,"network-request-failed",{message:String(r)})}}async function un(n,e,t,s,r={}){let i=await Re(n,e,t,s,r);return"mfaPendingCredential"in i&&je(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function up(n,e,t,s){let r=`${e}${t}?${s}`,i=n,a=i.config.emulator?fc(n.config,r):`${n.config.apiScheme}://${r}`;return Y_.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function Z_(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Qa=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(Qe(this.auth,"network-request-failed")),X_.get())})}};function Hs(n,e,t){let s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);let r=Qe(n,e,s);return r.customData._tokenResponse=t,r}function zh(n){return n!==void 0&&n.enterprise!==void 0}var Ii=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Z_(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function dp(n,e){return Re(n,"GET","/v2/recaptchaConfig",ve(n,e))}async function ev(n,e){return Re(n,"POST","/v1/accounts:delete",e)}async function Ei(n,e){return Re(n,"POST","/v1/accounts:lookup",e)}function Gs(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function hp(n,e=!1){let t=he(n),s=await t.getIdToken(e),r=mc(s);z(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");let i=typeof r.firebase=="object"?r.firebase:void 0,a=i?.sign_in_provider;return{claims:r,token:s,authTime:Gs(za(r.auth_time)),issuedAtTime:Gs(za(r.iat)),expirationTime:Gs(za(r.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function za(n){return Number(n)*1e3}function mc(n){let[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return mi("JWT malformed, contained fewer than 3 sections"),null;try{let r=ii(t);return r?JSON.parse(r):(mi("Failed to decode base64 JWT payload"),null)}catch(r){return mi("Caught error parsing JWT payload as JSON",r?.toString()),null}}function qh(n){let e=mc(n);return z(e,"internal-error"),z(typeof e.exp<"u","internal-error"),z(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Js(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof Le&&tv(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function tv({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var Ja=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;let r=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var Ys=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Gs(this.lastLoginAt),this.creationTime=Gs(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function Ti(n){var e;let t=n.auth,s=await n.getIdToken(),r=await Js(n,Ei(t,{idToken:s}));z(r?.users.length,t,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let a=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?fp(i.providerUserInfo):[],c=nv(n.providerData,a),l=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!c?.length,h=l?d:!1,g={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new Ys(i.createdAt,i.lastLoginAt),isAnonymous:h};Object.assign(n,g)}async function pp(n){let e=he(n);await Ti(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function nv(n,e){return[...n.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function fp(n){return n.map(e=>{var{providerId:t}=e,s=pi(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}async function sv(n,e){let t=await lp(n,{},async()=>{let s=Vn({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=n.config,a=await up(n,r,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let l={method:"POST",headers:c,body:s};return n.emulatorConfig&&kt(n.emulatorConfig.host)&&(l.credentials="include"),wi.fetch()(a,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function rv(n,e){return Re(n,"POST","/v2/accounts:revokeToken",ve(n,e))}var Ws=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){z(e.idToken,"internal-error"),z(typeof e.idToken<"u","internal-error"),z(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):qh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){z(e.length!==0,"internal-error");let t=qh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(z(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:s,refreshToken:r,expiresIn:i}=await sv(e,t);this.updateTokensAndExpiration(s,r,Number(i))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){let{refreshToken:s,accessToken:r,expirationTime:i}=t,a=new n;return s&&(z(typeof s=="string","internal-error",{appName:e}),a.refreshToken=s),r&&(z(typeof r=="string","internal-error",{appName:e}),a.accessToken=r),i&&(z(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return tt("not implemented")}};function Ot(n,e){z(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Lt=class n{constructor(e){var{uid:t,auth:s,stsTokenManager:r}=e,i=pi(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Ja(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Ys(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await Js(this,this.stsTokenManager.getToken(this.auth,e));return z(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return hp(this,e)}reload(){return pp(this)}_assign(e){this!==e&&(z(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){z(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await Ti(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ve(this.auth.app))return Promise.reject(nn(this.auth));let e=await this.getIdToken();return await Js(this,ev(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,r,i,a,c,l,d,h;let g=(s=t.displayName)!==null&&s!==void 0?s:void 0,y=(r=t.email)!==null&&r!==void 0?r:void 0,v=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,w=(a=t.photoURL)!==null&&a!==void 0?a:void 0,T=(c=t.tenantId)!==null&&c!==void 0?c:void 0,R=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,C=(d=t.createdAt)!==null&&d!==void 0?d:void 0,D=(h=t.lastLoginAt)!==null&&h!==void 0?h:void 0,{uid:O,emailVerified:M,isAnonymous:K,providerData:G,stsTokenManager:A}=t;z(O&&A,e,"internal-error");let b=Ws.fromJSON(this.name,A);z(typeof O=="string",e,"internal-error"),Ot(g,e.name),Ot(y,e.name),z(typeof M=="boolean",e,"internal-error"),z(typeof K=="boolean",e,"internal-error"),Ot(v,e.name),Ot(w,e.name),Ot(T,e.name),Ot(R,e.name),Ot(C,e.name),Ot(D,e.name);let I=new n({uid:O,auth:e,email:y,emailVerified:M,displayName:g,isAnonymous:K,photoURL:w,phoneNumber:v,tenantId:T,stsTokenManager:b,createdAt:C,lastLoginAt:D});return G&&Array.isArray(G)&&(I.providerData=G.map(S=>Object.assign({},S))),R&&(I._redirectEventId=R),I}static async _fromIdTokenResponse(e,t,s=!1){let r=new Ws;r.updateFromServerResponse(t);let i=new n({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await Ti(i),i}static async _fromGetAccountInfoResponse(e,t,s){let r=t.users[0];z(r.localId!==void 0,"internal-error");let i=r.providerUserInfo!==void 0?fp(r.providerUserInfo):[],a=!(r.email&&r.passwordHash)&&!i?.length,c=new Ws;c.updateFromIdToken(s);let l=new n({uid:r.localId,auth:e,stsTokenManager:c,isAnonymous:a}),d={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new Ys(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!i?.length};return Object.assign(l,d),l}};var Hh=new Map;function ft(n){mt(n instanceof Function,"Expected a class definition");let e=Hh.get(n);return e?(mt(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Hh.set(n,e),e)}var Ai=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Ai.type="NONE";var Ya=Ai;function gi(n,e,t){return`firebase:${n}:${e}:${t}`}var Si=class n{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;let{config:r,name:i}=this.auth;this.fullUserKey=gi(this.userKey,r.apiKey,i),this.fullPersistenceKey=gi("persistence",r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Ei(this.auth,{idToken:e}).catch(()=>{});return t?Lt._fromGetAccountInfoResponse(this.auth,t,e):null}return Lt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new n(ft(Ya),e,s);let r=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d),i=r[0]||ft(Ya),a=gi(s,e.config.apiKey,e.name),c=null;for(let d of t)try{let h=await d._get(a);if(h){let g;if(typeof h=="string"){let y=await Ei(e,{idToken:h}).catch(()=>{});if(!y)break;g=await Lt._fromGetAccountInfoResponse(e,y,h)}else g=Lt._fromJSON(e,h);d!==i&&(c=g),i=d;break}}catch{}let l=r.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new n(i,e,s):(i=l[0],c&&await i._set(a,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(a)}catch{}})),new n(i,e,s))}};function Gh(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(_p(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(mp(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(bp(e))return"Blackberry";if(wp(e))return"Webos";if(gp(e))return"Safari";if((e.includes("chrome/")||yp(e))&&!e.includes("edge/"))return"Chrome";if(vp(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if(s?.length===2)return s[1]}return"Other"}function mp(n=_e()){return/firefox\//i.test(n)}function gp(n=_e()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function yp(n=_e()){return/crios\//i.test(n)}function _p(n=_e()){return/iemobile/i.test(n)}function vp(n=_e()){return/android/i.test(n)}function bp(n=_e()){return/blackberry/i.test(n)}function wp(n=_e()){return/webos/i.test(n)}function gc(n=_e()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function iv(n=_e()){var e;return gc(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function ov(){return Eh()&&document.documentMode===10}function Ip(n=_e()){return gc(n)||vp(n)||wp(n)||bp(n)||/windows phone/i.test(n)||_p(n)}function Ep(n,e=[]){let t;switch(n){case"Browser":t=Gh(_e());break;case"Worker":t=`${Gh(_e())}-${n}`;break;default:t=n}let s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${$t}/${s}`}var Xa=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let s=i=>new Promise((a,c)=>{try{let l=e(i);a(l)}catch(l){c(l)}});s.onAbort=t,this.queue.push(s);let r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(let r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}};async function av(n,e={}){return Re(n,"GET","/v2/passwordPolicy",ve(n,e))}var cv=6,Za=class{constructor(e){var t,s,r,i;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:cv,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(r=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&r!==void 0?r:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,r,i,a,c;let l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(s=l.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(r=l.containsLowercaseLetter)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(a=l.containsNumericCharacter)!==null&&a!==void 0?a:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){let s=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let r=0;r<e.length;r++)s=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};var ec=class{constructor(e,t,s,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new xi(this),this.idTokenSubscription=new xi(this),this.beforeStateQueue=new Xa(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=cp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ft(t)),this._initializationPromise=this.queue(async()=>{var s,r,i;if(!this._deleted&&(this.persistenceManager=await Si.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Ei(this,{idToken:e}),s=await Lt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ve(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}let s=await this.assertedPersistence.getCurrentUser(),r=s,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=r?._redirectEventId,l=await this.tryRedirectSignIn(e);(!a||a===c)&&l?.user&&(r=l.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(a){r=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return z(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Ti(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Q_()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ve(this.app))return Promise.reject(nn(this));let t=e?he(e):null;return t&&z(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&z(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ve(this.app)?Promise.reject(nn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ve(this.app)?Promise.reject(nn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ft(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await av(this),t=new Za(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ht("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await rv(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&ft(e)||this._popupRedirectResolver;z(t,this,"argument-error"),this.redirectPersistenceManager=await Si.create(this,[ft(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,r){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(z(c,this,"internal-error"),c.then(()=>{a||i(this.currentUser)}),typeof t=="function"){let l=e.addObserver(t,s,r);return()=>{a=!0,l()}}else{let l=e.addObserver(t);return()=>{a=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return z(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Ep(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);let r=await this._getAppCheckToken();return r&&(t["X-Firebase-AppCheck"]=r),t}async _getAppCheckToken(){var e;if(Ve(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&H_(`Error while retrieving App Check token: ${t.error}`),t?.token}};function dn(n){return he(n)}var xi=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=xh(t=>this.observer=t)}get next(){return z(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Hi={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function lv(n){Hi=n}function Tp(n){return Hi.loadJS(n)}function uv(){return Hi.recaptchaEnterpriseScript}function dv(){return Hi.gapiScript}function Ap(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var tc=class{constructor(){this.enterprise=new nc}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},nc=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var hv="recaptcha-enterprise",Ks="NO_RECAPTCHA",Ri=class{constructor(e){this.type=hv,this.auth=dn(e)}async verify(e="verify",t=!1){async function s(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,c)=>{dp(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let d=new Ii(l);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,a(d.siteKey)}}).catch(l=>{c(l)})})}function r(i,a,c){let l=window.grecaptcha;zh(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(d=>{a(d)}).catch(()=>{a(Ks)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new tc().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{s(this.auth).then(c=>{if(!t&&zh(window.grecaptcha))r(c,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let l=uv();l.length!==0&&(l+=c),Tp(l).then(()=>{r(c,i,a)}).catch(d=>{a(d)})}}).catch(c=>{a(c)})})}};async function qs(n,e,t,s=!1,r=!1){let i=new Ri(n),a;if(r)a=Ks;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let l=c.phoneEnrollmentInfo.phoneNumber,d=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:d,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return s?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Qs(n,e,t,s,r){var i,a;if(r==="EMAIL_PASSWORD_PROVIDER")if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await qs(n,e,t,t==="getOobCode");return s(n,c)}else return s(n,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let l=await qs(n,e,t,t==="getOobCode");return s(n,l)}else return Promise.reject(c)});else if(r==="PHONE_PROVIDER")if(!((a=n._getRecaptchaConfig())===null||a===void 0)&&a.isProviderEnabled("PHONE_PROVIDER")){let c=await qs(n,e,t);return s(n,c).catch(async l=>{var d;if(((d=n._getRecaptchaConfig())===null||d===void 0?void 0:d.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(l.code==="auth/missing-recaptcha-token"||l.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let h=await qs(n,e,t,!1,!0);return s(n,h)}return Promise.reject(l)})}else{let c=await qs(n,e,t,!1,!0);return s(n,c)}else return Promise.reject(r+" provider is not supported.")}async function pv(n){let e=dn(n),t=await dp(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),s=new Ii(t);e.tenantId==null?e._agentRecaptchaConfig=s:e._tenantRecaptchaConfigs[e.tenantId]=s,s.isAnyProviderEnabled()&&new Ri(e).verify()}function Sp(n,e){let t=zs(n,"auth");if(t.isInitialized()){let r=t.getImmediate(),i=t.getOptions();if(Ze(i,e??{}))return r;je(r,"already-initialized")}return t.initialize({options:e})}function fv(n,e){let t=e?.persistence||[],s=(Array.isArray(t)?t:[t]).map(ft);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e?.popupRedirectResolver)}function xp(n,e,t){let s=dn(n);z(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");let r=!!t?.disableWarnings,i=Rp(e),{host:a,port:c}=mv(e),l=c===null?"":`:${c}`,d={url:`${i}//${a}${l}/`},h=Object.freeze({host:a,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!s._canInitEmulator){z(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),z(Ze(d,s.config.emulator)&&Ze(h,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=d,s.emulatorConfig=h,s.settings.appVerificationDisabledForTesting=!0,kt(a)?(ai(`${i}//${a}${l}`),ci("Auth",!0)):r||gv()}function Rp(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function mv(n){let e=Rp(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let s=t[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){let i=r[1];return{host:i,port:Wh(s.substr(i.length+1))}}else{let[i,a]=s.split(":");return{host:i,port:Wh(a)}}}function Wh(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function gv(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var rn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return tt("not implemented")}_getIdTokenResponse(e){return tt("not implemented")}_linkToIdToken(e,t){return tt("not implemented")}_getReauthenticationResolver(e){return tt("not implemented")}};async function yv(n,e){return Re(n,"POST","/v1/accounts:signUp",e)}async function _v(n,e){return un(n,"POST","/v1/accounts:signInWithPassword",ve(n,e))}async function vv(n,e){return un(n,"POST","/v1/accounts:signInWithEmailLink",ve(n,e))}async function bv(n,e){return un(n,"POST","/v1/accounts:signInWithEmailLink",ve(n,e))}var Xs=class n extends rn{constructor(e,t,s,r=null){super("password",s),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new n(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Qs(e,t,"signInWithPassword",_v,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return vv(e,{email:this._email,oobCode:this._password});default:je(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Qs(e,s,"signUpPassword",yv,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return bv(e,{idToken:t,email:this._email,oobCode:this._password});default:je(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function Un(n,e){return un(n,"POST","/v1/accounts:signInWithIdp",ve(n,e))}var wv="http://localhost",on=class n extends rn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):je("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r}=t,i=pi(t,["providerId","signInMethod"]);if(!s||!r)return null;let a=new n(s,r);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return Un(e,t)}_linkToIdToken(e,t){let s=this.buildRequest();return s.idToken=t,Un(e,s)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Un(e,t)}buildRequest(){let e={requestUri:wv,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Vn(t)}return e}};async function Kh(n,e){return Re(n,"POST","/v1/accounts:sendVerificationCode",ve(n,e))}async function Iv(n,e){return un(n,"POST","/v1/accounts:signInWithPhoneNumber",ve(n,e))}async function Ev(n,e){let t=await un(n,"POST","/v1/accounts:signInWithPhoneNumber",ve(n,e));if(t.temporaryProof)throw Hs(n,"account-exists-with-different-credential",t);return t}var Tv={USER_NOT_FOUND:"user-not-found"};async function Av(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return un(n,"POST","/v1/accounts:signInWithPhoneNumber",ve(n,t),Tv)}var Zs=class n extends rn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return Iv(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return Ev(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return Av(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:s,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:s,code:r}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:s,phoneNumber:r,temporaryProof:i}=e;return!s&&!t&&!r&&!i?null:new n({verificationId:t,verificationCode:s,phoneNumber:r,temporaryProof:i})}};function Sv(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function xv(n){let e=Mn(Fn(n)).link,t=e?Mn(Fn(e)).deep_link_id:null,s=Mn(Fn(n)).deep_link_id;return(s?Mn(Fn(s)).link:null)||s||t||e||n}var Pi=class n{constructor(e){var t,s,r,i,a,c;let l=Mn(Fn(e)),d=(t=l.apiKey)!==null&&t!==void 0?t:null,h=(s=l.oobCode)!==null&&s!==void 0?s:null,g=Sv((r=l.mode)!==null&&r!==void 0?r:null);z(d&&h&&g,"argument-error"),this.apiKey=d,this.operation=g,this.code=h,this.continueUrl=(i=l.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(a=l.lang)!==null&&a!==void 0?a:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=xv(e);try{return new n(t)}catch{return null}}};var Bn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Xs._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let s=Pi.parseLink(t);return z(s,"argument-error"),Xs._fromEmailAndCode(e,s.code,s.tenantId)}};Bn.PROVIDER_ID="password";Bn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Bn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var er=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var an=class extends er{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var tr=class n extends an{constructor(){super("facebook.com")}static credential(e){return on._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};tr.FACEBOOK_SIGN_IN_METHOD="facebook.com";tr.PROVIDER_ID="facebook.com";var cn=class n extends an{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return on._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return n.credential(t,s)}catch{return null}}};cn.GOOGLE_SIGN_IN_METHOD="google.com";cn.PROVIDER_ID="google.com";var nr=class n extends an{constructor(){super("github.com")}static credential(e){return on._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};nr.GITHUB_SIGN_IN_METHOD="github.com";nr.PROVIDER_ID="github.com";var sr=class n extends an{constructor(){super("twitter.com")}static credential(e,t){return on._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return n.credential(t,s)}catch{return null}}};sr.TWITTER_SIGN_IN_METHOD="twitter.com";sr.PROVIDER_ID="twitter.com";var rr=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,r=!1){let i=await Lt._fromIdTokenResponse(e,s,r),a=Qh(s);return new n({user:i,providerId:a,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);let r=Qh(s);return new n({user:e,providerId:r,_tokenResponse:s,operationType:t})}};function Qh(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var sc=class n extends Le{constructor(e,t,s,r){var i;super(t.code,t.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,r){return new n(e,t,s,r)}};function Pp(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?sc._fromErrorAndOperation(n,i,e,s):i})}async function Rv(n,e,t=!1){let s=await Js(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return rr._forOperation(n,"link",s)}async function Pv(n,e,t=!1){let{auth:s}=n;if(Ve(s.app))return Promise.reject(nn(s));let r="reauthenticate";try{let i=await Js(n,Pp(s,r,e,n),t);z(i.idToken,s,"internal-error");let a=mc(i.idToken);z(a,s,"internal-error");let{sub:c}=a;return z(n.uid===c,s,"user-mismatch"),rr._forOperation(n,r,i)}catch(i){throw i?.code==="auth/user-not-found"&&je(s,"user-mismatch"),i}}async function kv(n,e,t=!1){if(Ve(n.app))return Promise.reject(nn(n));let s="signIn",r=await Pp(n,s,e),i=await rr._fromIdTokenResponse(n,s,r);return t||await n._updateCurrentUser(i.user),i}function kp(n,e,t,s){return he(n).onIdTokenChanged(e,t,s)}function Cp(n,e,t){return he(n).beforeAuthStateChanged(e,t)}function yc(n,e,t,s){return he(n).onAuthStateChanged(e,t,s)}function _c(n){return he(n).signOut()}function Jh(n,e){return Re(n,"POST","/v2/accounts/mfaEnrollment:start",ve(n,e))}function Cv(n,e){return Re(n,"POST","/v2/accounts/mfaEnrollment:finalize",ve(n,e))}function Nv(n,e){return Re(n,"POST","/v2/accounts/mfaEnrollment:start",ve(n,e))}function Dv(n,e){return Re(n,"POST","/v2/accounts/mfaEnrollment:finalize",ve(n,e))}var ki="__sak";var Ci=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(ki,"1"),this.storage.removeItem(ki),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var $v=1e3,Ov=10,Ni=class extends Ci{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Ip(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let s=this.storage.getItem(t),r=this.localCache[t];s!==r&&e(t,r,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,l)=>{this.notifyListeners(a,l)});return}let s=e.key;t?this.detachListener():this.stopPolling();let r=()=>{let a=this.storage.getItem(s);!t&&this.localCache[s]===a||this.notifyListeners(s,a)},i=this.storage.getItem(s);ov()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,Ov):r()}notifyListeners(e,t){this.localCache[e]=t;let s=this.listeners[e];if(s)for(let r of Array.from(s))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},$v)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Ni.type="LOCAL";var Np=Ni;var Lv=1e3;function qa(n){var e,t;let s=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),r=RegExp(`${s}=([^;]+)`);return(t=(e=document.cookie.match(r))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function Ha(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var rc=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Ha(e);if(window.cookieStore){let s=await window.cookieStore.get(t);return s?.value}return qa(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let s=Ha(e);document.cookie=`${s}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let s=Ha(e);if(window.cookieStore){let c=(d=>{let h=d.changed.find(y=>y.name===s);h&&t(h.value),d.deleted.find(y=>y.name===s)&&t(null)}),l=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,l),window.cookieStore.addEventListener("change",c)}let r=qa(s),i=setInterval(()=>{let c=qa(s);c!==r&&(t(c),r=c)},Lv),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let s=this.listenerUnsubscribes.get(t);s&&(s(),this.listenerUnsubscribes.delete(t))}};rc.type="COOKIE";var Di=class extends Ci{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Di.type="SESSION";var vc=Di;function Vv(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var $i=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;let s=new n(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:s,eventType:r,data:i}=t.data,a=this.handlersMap[r];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:r});let c=Array.from(a).map(async d=>d(t.origin,i)),l=await Vv(c);t.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};$i.receivers=[];function bc(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}var ic=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){let r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,a;return new Promise((c,l)=>{let d=bc("",20);r.port1.start();let h=setTimeout(()=>{l(new Error("unsupported_event"))},s);a={messageChannel:r,onMessage(g){let y=g;if(y.data.eventId===d)switch(y.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(y.data.response);break;default:clearTimeout(h),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(a),r.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[r.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function nt(){return window}function Mv(n){nt().location.href=n}function Dp(){return typeof nt().WorkerGlobalScope<"u"&&typeof nt().importScripts=="function"}async function Fv(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Uv(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Bv(){return Dp()?self:null}var $p="firebaseLocalStorageDb",jv=1,Oi="firebaseLocalStorage",Op="fbase_key",ln=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Gi(n,e){return n.transaction([Oi],e?"readwrite":"readonly").objectStore(Oi)}function zv(){let n=indexedDB.deleteDatabase($p);return new ln(n).toPromise()}function oc(){let n=indexedDB.open($p,jv);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let s=n.result;try{s.createObjectStore(Oi,{keyPath:Op})}catch(r){t(r)}}),n.addEventListener("success",async()=>{let s=n.result;s.objectStoreNames.contains(Oi)?e(s):(s.close(),await zv(),e(await oc()))})})}async function Yh(n,e,t){let s=Gi(n,!0).put({[Op]:e,value:t});return new ln(s).toPromise()}async function qv(n,e){let t=Gi(n,!1).get(e),s=await new ln(t).toPromise();return s===void 0?null:s.value}function Xh(n,e){let t=Gi(n,!0).delete(e);return new ln(t).toPromise()}var Hv=800,Gv=3,Li=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await oc(),this.db)}async _withRetries(e){let t=0;for(;;)try{let s=await this._openDb();return await e(s)}catch(s){if(t++>Gv)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Dp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=$i._getInstance(Bv()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Fv(),!this.activeServiceWorker)return;this.sender=new ic(this.activeServiceWorker);let s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Uv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await oc();return await Yh(e,ki,"1"),await Xh(e,ki),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>Yh(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(s=>qv(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Xh(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(r=>{let i=Gi(r,!1).getAll();return new ln(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],s=new Set;if(e.length!==0)for(let{fbase_key:r,value:i}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(let r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),t.push(r));return t}notifyListeners(e,t){this.localCache[e]=t;let s=this.listeners[e];if(s)for(let r of Array.from(s))r(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Hv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Li.type="LOCAL";var Lp=Li;function Zh(n,e){return Re(n,"POST","/v2/accounts/mfaSignIn:start",ve(n,e))}function Wv(n,e){return Re(n,"POST","/v2/accounts/mfaSignIn:finalize",ve(n,e))}function Kv(n,e){return Re(n,"POST","/v2/accounts/mfaSignIn:finalize",ve(n,e))}var HE=Ap("rcb"),GE=new sn(3e4,6e4);var yi="recaptcha";async function Qv(n,e,t){var s;if(!n._getRecaptchaConfig())try{await pv(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){z(i.type==="enroll",n,"internal-error");let a={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Qs(n,a,"mfaSmsEnrollment",async(h,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===Ks){z(t?.type===yi,h,"argument-error");let y=await Ga(h,g,t);return Jh(h,y)}return Jh(h,g)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneSessionInfo.sessionInfo}else{z(i.type==="signin",n,"internal-error");let a=((s=r.multiFactorHint)===null||s===void 0?void 0:s.uid)||r.multiFactorUid;z(a,n,"missing-multi-factor-info");let c={mfaPendingCredential:i.credential,mfaEnrollmentId:a,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Qs(n,c,"mfaSmsSignIn",async(g,y)=>{if(y.phoneSignInInfo.captchaResponse===Ks){z(t?.type===yi,g,"argument-error");let v=await Ga(g,y,t);return Zh(g,v)}return Zh(g,y)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Qs(n,i,"sendVerificationCode",async(d,h)=>{if(h.captchaResponse===Ks){z(t?.type===yi,d,"argument-error");let g=await Ga(d,h,t);return Kh(d,g)}return Kh(d,h)},"PHONE_PROVIDER").catch(d=>Promise.reject(d))).sessionInfo}}finally{t?._reset()}}async function Ga(n,e,t){z(t.type===yi,n,"argument-error");let s=await t.verify();z(typeof s=="string",n,"argument-error");let r=Object.assign({},e);if("phoneEnrollmentInfo"in r){let i=r.phoneEnrollmentInfo.phoneNumber,a=r.phoneEnrollmentInfo.captchaResponse,c=r.phoneEnrollmentInfo.clientType,l=r.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(r,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:s,captchaResponse:a,clientType:c,recaptchaVersion:l}}),r}else if("phoneSignInInfo"in r){let i=r.phoneSignInInfo.captchaResponse,a=r.phoneSignInInfo.clientType,c=r.phoneSignInInfo.recaptchaVersion;return Object.assign(r,{phoneSignInInfo:{recaptchaToken:s,captchaResponse:i,clientType:a,recaptchaVersion:c}}),r}else return Object.assign(r,{recaptchaToken:s}),r}var ir=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=dn(e)}verifyPhoneNumber(e,t){return Qv(this.auth,e,he(t))}static credential(e,t){return Zs._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:s}=e;return t&&s?Zs._fromTokenResponse(t,s):null}};ir.PROVIDER_ID="phone";ir.PHONE_SIGN_IN_METHOD="phone";function Vp(n,e){return e?ft(e):(z(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}var or=class extends rn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Un(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Un(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Un(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Jv(n){return kv(n.auth,new or(n),n.bypassAuthState)}function Yv(n){let{auth:e,user:t}=n;return z(t,e,"internal-error"),Pv(t,new or(n),n.bypassAuthState)}async function Xv(n){let{auth:e,user:t}=n;return z(t,e,"internal-error"),Rv(t,new or(n),n.bypassAuthState)}var Vi=class{constructor(e,t,s,r,i=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:s,postBody:r,tenantId:i,error:a,type:c}=e;if(a){this.reject(a);return}let l={auth:this.auth,requestUri:t,sessionId:s,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Jv;case"linkViaPopup":case"linkViaRedirect":return Xv;case"reauthViaPopup":case"reauthViaRedirect":return Yv;default:je(this.auth,"internal-error")}}resolve(e){mt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){mt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var Zv=new sn(2e3,1e4);async function wc(n,e,t){if(Ve(n.app))return Promise.reject(Qe(n,"operation-not-supported-in-this-environment"));let s=dn(n);G_(n,e,er);let r=Vp(s,t);return new Mi(s,"signInViaPopup",e,r).executeNotNull()}var Mi=class n extends Vi{constructor(e,t,s,r,i){super(e,t,r,i),this.provider=s,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return z(e,this.auth,"internal-error"),e}async onExecution(){mt(this.filter.length===1,"Popup operations only handle one event");let e=bc();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Qe(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Qe(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Qe(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Zv.get())};e()}};Mi.currentPopupAction=null;var eb="pendingRedirect",_i=new Map,ac=class extends Vi{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=_i.get(this.auth._key());if(!e){try{let s=await tb(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}_i.set(this.auth._key(),e)}return this.bypassAuthState||_i.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function tb(n,e){let t=rb(e),s=sb(n);if(!await s._isAvailable())return!1;let r=await s._get(t)==="true";return await s._remove(t),r}function nb(n,e){_i.set(n._key(),e)}function sb(n){return ft(n._redirectPersistence)}function rb(n){return gi(eb,n.config.apiKey,n.name)}async function ib(n,e,t=!1){if(Ve(n.app))return Promise.reject(nn(n));let s=dn(n),r=Vp(s,e),a=await new ac(s,r,t).execute();return a&&!t&&(delete a.user._redirectEventId,await s._persistUserIfCurrent(a.user),await s._setRedirectUser(null,e)),a}var ob=600*1e3,cc=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!ab(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!Mp(e)){let r=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(Qe(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=ob&&this.cachedEventUids.clear(),this.cachedEventUids.has(ep(e))}saveEventToCache(e){this.cachedEventUids.add(ep(e)),this.lastProcessedEventTime=Date.now()}};function ep(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Mp({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function ab(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Mp(n);default:return!1}}async function cb(n,e={}){return Re(n,"GET","/v1/projects",e)}var lb=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,ub=/^https?/;async function db(n){if(n.config.emulator)return;let{authorizedDomains:e}=await cb(n);for(let t of e)try{if(hb(t))return}catch{}je(n,"unauthorized-domain")}function hb(n){let e=Ka(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){let a=new URL(n);return a.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===s}if(!ub.test(t))return!1;if(lb.test(n))return s===n;let r=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}var pb=new sn(3e4,6e4);function tp(){let n=nt().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function fb(n){return new Promise((e,t)=>{var s,r,i;function a(){tp(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{tp(),t(Qe(n,"network-request-failed"))},timeout:pb.get()})}if(!((r=(s=nt().gapi)===null||s===void 0?void 0:s.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((i=nt().gapi)===null||i===void 0)&&i.load)a();else{let c=Ap("iframefcb");return nt()[c]=()=>{gapi.load?a():t(Qe(n,"network-request-failed"))},Tp(`${dv()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw vi=null,e})}var vi=null;function mb(n){return vi=vi||fb(n),vi}var gb=new sn(5e3,15e3),yb="__/auth/iframe",_b="emulator/auth/iframe",vb={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},bb=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function wb(n){let e=n.config;z(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?fc(e,_b):`https://${n.config.authDomain}/${yb}`,s={apiKey:e.apiKey,appName:n.name,v:$t},r=bb.get(n.config.apiHost);r&&(s.eid=r);let i=n._getFrameworks();return i.length&&(s.fw=i.join(",")),`${t}?${Vn(s).slice(1)}`}async function Ib(n){let e=await mb(n),t=nt().gapi;return z(t,n,"internal-error"),e.open({where:document.body,url:wb(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:vb,dontclear:!0},s=>new Promise(async(r,i)=>{await s.restyle({setHideOnLeave:!1});let a=Qe(n,"network-request-failed"),c=nt().setTimeout(()=>{i(a)},gb.get());function l(){nt().clearTimeout(c),r(s)}s.ping(l).then(l,()=>{i(a)})}))}var Eb={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Tb=500,Ab=600,Sb="_blank",xb="http://localhost",Fi=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function Rb(n,e,t,s=Tb,r=Ab){let i=Math.max((window.screen.availHeight-r)/2,0).toString(),a=Math.max((window.screen.availWidth-s)/2,0).toString(),c="",l=Object.assign(Object.assign({},Eb),{width:s.toString(),height:r.toString(),top:i,left:a}),d=_e().toLowerCase();t&&(c=yp(d)?Sb:t),mp(d)&&(e=e||xb,l.scrollbars="yes");let h=Object.entries(l).reduce((y,[v,w])=>`${y}${v}=${w},`,"");if(iv(d)&&c!=="_self")return Pb(e||"",c),new Fi(null);let g=window.open(e||"",c,h);z(g,n,"popup-blocked");try{g.focus()}catch{}return new Fi(g)}function Pb(n,e){let t=document.createElement("a");t.href=n,t.target=e;let s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}var kb="__/auth/handler",Cb="emulator/auth/handler",Nb=encodeURIComponent("fac");async function np(n,e,t,s,r,i){z(n.config.authDomain,n,"auth-domain-config-required"),z(n.config.apiKey,n,"invalid-api-key");let a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:$t,eventId:r};if(e instanceof er){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",Sh(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[h,g]of Object.entries(i||{}))a[h]=g}if(e instanceof an){let h=e.getScopes().filter(g=>g!=="");h.length>0&&(a.scopes=h.join(","))}n.tenantId&&(a.tid=n.tenantId);let c=a;for(let h of Object.keys(c))c[h]===void 0&&delete c[h];let l=await n._getAppCheckToken(),d=l?`#${Nb}=${encodeURIComponent(l)}`:"";return`${Db(n)}?${Vn(c).slice(1)}${d}`}function Db({config:n}){return n.emulator?fc(n,Cb):`https://${n.authDomain}/${kb}`}var Wa="webStorageSupport",lc=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=vc,this._completeRedirectFn=ib,this._overrideRedirectResult=nb}async _openPopup(e,t,s,r){var i;mt((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");let a=await np(e,t,s,Ka(),r);return Rb(e,a,bc())}async _openRedirect(e,t,s,r){await this._originValidation(e);let i=await np(e,t,s,Ka(),r);return Mv(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:r,promise:i}=this.eventManagers[t];return r?Promise.resolve(r):(mt(i,"If manager is not set, promise should be"),i)}let s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){let t=await Ib(e),s=new cc(e);return t.register("authEvent",r=>(z(r?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Wa,{type:Wa},r=>{var i;let a=(i=r?.[0])===null||i===void 0?void 0:i[Wa];a!==void 0&&t(!!a),je(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=db(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Ip()||gp()||gc()}},Fp=lc,Ui=class{constructor(e){this.factorId=e}_process(e,t,s){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,s);case"signin":return this._finalizeSignIn(e,t.credential);default:return tt("unexpected MultiFactorSessionType")}}},uc=class n extends Ui{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,s){return Cv(e,{idToken:t,displayName:s,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Wv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Bi=class{constructor(){}static assertion(e){return uc._fromCredential(e)}};Bi.FACTOR_ID="phone";var ji=class{static assertionForEnrollment(e,t){return zi._fromSecret(e,t)}static assertionForSignIn(e,t){return zi._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let s=e;z(typeof((t=s.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let r=await Nv(s.user.auth,{idToken:s.credential,totpEnrollmentInfo:{}});return qi._fromStartTotpMfaEnrollmentResponse(r,s.user.auth)}};ji.FACTOR_ID="totp";var zi=class n extends Ui{constructor(e,t,s){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=s}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,s){return z(typeof this.secret<"u",e,"argument-error"),Dv(e,{idToken:t,displayName:s,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){z(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let s={verificationCode:this.otp};return Kv(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:s})}},qi=class n{constructor(e,t,s,r,i,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=s,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var s;let r=!1;return(fi(e)||fi(t))&&(r=!0),r&&(fi(e)&&(e=((s=this.auth.currentUser)===null||s===void 0?void 0:s.email)||"unknownuser"),fi(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function fi(n){return typeof n>"u"||n?.length===0}var sp="@firebase/auth",rp="1.10.8";var dc=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){z(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function $b(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Ob(n){Dt(new Be("auth",(e,{options:t})=>{let s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=s.options;z(a&&!a.includes(":"),"invalid-api-key",{appName:s.name});let l={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Ep(n)},d=new ec(s,r,i,l);return fv(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),Dt(new Be("auth-internal",e=>{let t=dn(e.getProvider("auth").getImmediate());return(s=>new dc(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ke(sp,rp,$b(n)),Ke(sp,rp,"esm2017")}var Lb=300,Vb=Sa("authIdTokenMaxAge")||Lb,ip=null,Mb=n=>async e=>{let t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>Vb)return;let r=t?.token;ip!==r&&(ip=r,await fetch(n,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function Ic(n=hi()){let e=zs(n,"auth");if(e.isInitialized())return e.getImmediate();let t=Sp(n,{popupRedirectResolver:Fp,persistence:[Lp,Np,vc]}),s=Sa("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(s,location.origin);if(location.origin===i.origin){let a=Mb(i.toString());Cp(t,a,()=>a(t.currentUser)),kp(t,c=>a(c))}}let r=Ta("auth");return r&&xp(t,`http://${r}`),t}function Fb(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}lv({loadJS(n){return new Promise((e,t)=>{let s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=r=>{let i=Qe("internal-error");i.customData=r,t(i)},s.type="text/javascript",s.charset="UTF-8",Fb().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Ob("Browser");var Up=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Bp={};var gt,Ec;(function(){var n;function e(A,b){function I(){}I.prototype=b.prototype,A.D=b.prototype,A.prototype=new I,A.prototype.constructor=A,A.C=function(S,x,k){for(var E=Array(arguments.length-2),Te=2;Te<arguments.length;Te++)E[Te-2]=arguments[Te];return b.prototype[x].apply(S,E)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(A,b,I){I||(I=0);var S=Array(16);if(typeof b=="string")for(var x=0;16>x;++x)S[x]=b.charCodeAt(I++)|b.charCodeAt(I++)<<8|b.charCodeAt(I++)<<16|b.charCodeAt(I++)<<24;else for(x=0;16>x;++x)S[x]=b[I++]|b[I++]<<8|b[I++]<<16|b[I++]<<24;b=A.g[0],I=A.g[1],x=A.g[2];var k=A.g[3],E=b+(k^I&(x^k))+S[0]+3614090360&4294967295;b=I+(E<<7&4294967295|E>>>25),E=k+(x^b&(I^x))+S[1]+3905402710&4294967295,k=b+(E<<12&4294967295|E>>>20),E=x+(I^k&(b^I))+S[2]+606105819&4294967295,x=k+(E<<17&4294967295|E>>>15),E=I+(b^x&(k^b))+S[3]+3250441966&4294967295,I=x+(E<<22&4294967295|E>>>10),E=b+(k^I&(x^k))+S[4]+4118548399&4294967295,b=I+(E<<7&4294967295|E>>>25),E=k+(x^b&(I^x))+S[5]+1200080426&4294967295,k=b+(E<<12&4294967295|E>>>20),E=x+(I^k&(b^I))+S[6]+2821735955&4294967295,x=k+(E<<17&4294967295|E>>>15),E=I+(b^x&(k^b))+S[7]+4249261313&4294967295,I=x+(E<<22&4294967295|E>>>10),E=b+(k^I&(x^k))+S[8]+1770035416&4294967295,b=I+(E<<7&4294967295|E>>>25),E=k+(x^b&(I^x))+S[9]+2336552879&4294967295,k=b+(E<<12&4294967295|E>>>20),E=x+(I^k&(b^I))+S[10]+4294925233&4294967295,x=k+(E<<17&4294967295|E>>>15),E=I+(b^x&(k^b))+S[11]+2304563134&4294967295,I=x+(E<<22&4294967295|E>>>10),E=b+(k^I&(x^k))+S[12]+1804603682&4294967295,b=I+(E<<7&4294967295|E>>>25),E=k+(x^b&(I^x))+S[13]+4254626195&4294967295,k=b+(E<<12&4294967295|E>>>20),E=x+(I^k&(b^I))+S[14]+2792965006&4294967295,x=k+(E<<17&4294967295|E>>>15),E=I+(b^x&(k^b))+S[15]+1236535329&4294967295,I=x+(E<<22&4294967295|E>>>10),E=b+(x^k&(I^x))+S[1]+4129170786&4294967295,b=I+(E<<5&4294967295|E>>>27),E=k+(I^x&(b^I))+S[6]+3225465664&4294967295,k=b+(E<<9&4294967295|E>>>23),E=x+(b^I&(k^b))+S[11]+643717713&4294967295,x=k+(E<<14&4294967295|E>>>18),E=I+(k^b&(x^k))+S[0]+3921069994&4294967295,I=x+(E<<20&4294967295|E>>>12),E=b+(x^k&(I^x))+S[5]+3593408605&4294967295,b=I+(E<<5&4294967295|E>>>27),E=k+(I^x&(b^I))+S[10]+38016083&4294967295,k=b+(E<<9&4294967295|E>>>23),E=x+(b^I&(k^b))+S[15]+3634488961&4294967295,x=k+(E<<14&4294967295|E>>>18),E=I+(k^b&(x^k))+S[4]+3889429448&4294967295,I=x+(E<<20&4294967295|E>>>12),E=b+(x^k&(I^x))+S[9]+568446438&4294967295,b=I+(E<<5&4294967295|E>>>27),E=k+(I^x&(b^I))+S[14]+3275163606&4294967295,k=b+(E<<9&4294967295|E>>>23),E=x+(b^I&(k^b))+S[3]+4107603335&4294967295,x=k+(E<<14&4294967295|E>>>18),E=I+(k^b&(x^k))+S[8]+1163531501&4294967295,I=x+(E<<20&4294967295|E>>>12),E=b+(x^k&(I^x))+S[13]+2850285829&4294967295,b=I+(E<<5&4294967295|E>>>27),E=k+(I^x&(b^I))+S[2]+4243563512&4294967295,k=b+(E<<9&4294967295|E>>>23),E=x+(b^I&(k^b))+S[7]+1735328473&4294967295,x=k+(E<<14&4294967295|E>>>18),E=I+(k^b&(x^k))+S[12]+2368359562&4294967295,I=x+(E<<20&4294967295|E>>>12),E=b+(I^x^k)+S[5]+4294588738&4294967295,b=I+(E<<4&4294967295|E>>>28),E=k+(b^I^x)+S[8]+2272392833&4294967295,k=b+(E<<11&4294967295|E>>>21),E=x+(k^b^I)+S[11]+1839030562&4294967295,x=k+(E<<16&4294967295|E>>>16),E=I+(x^k^b)+S[14]+4259657740&4294967295,I=x+(E<<23&4294967295|E>>>9),E=b+(I^x^k)+S[1]+2763975236&4294967295,b=I+(E<<4&4294967295|E>>>28),E=k+(b^I^x)+S[4]+1272893353&4294967295,k=b+(E<<11&4294967295|E>>>21),E=x+(k^b^I)+S[7]+4139469664&4294967295,x=k+(E<<16&4294967295|E>>>16),E=I+(x^k^b)+S[10]+3200236656&4294967295,I=x+(E<<23&4294967295|E>>>9),E=b+(I^x^k)+S[13]+681279174&4294967295,b=I+(E<<4&4294967295|E>>>28),E=k+(b^I^x)+S[0]+3936430074&4294967295,k=b+(E<<11&4294967295|E>>>21),E=x+(k^b^I)+S[3]+3572445317&4294967295,x=k+(E<<16&4294967295|E>>>16),E=I+(x^k^b)+S[6]+76029189&4294967295,I=x+(E<<23&4294967295|E>>>9),E=b+(I^x^k)+S[9]+3654602809&4294967295,b=I+(E<<4&4294967295|E>>>28),E=k+(b^I^x)+S[12]+3873151461&4294967295,k=b+(E<<11&4294967295|E>>>21),E=x+(k^b^I)+S[15]+530742520&4294967295,x=k+(E<<16&4294967295|E>>>16),E=I+(x^k^b)+S[2]+3299628645&4294967295,I=x+(E<<23&4294967295|E>>>9),E=b+(x^(I|~k))+S[0]+4096336452&4294967295,b=I+(E<<6&4294967295|E>>>26),E=k+(I^(b|~x))+S[7]+1126891415&4294967295,k=b+(E<<10&4294967295|E>>>22),E=x+(b^(k|~I))+S[14]+2878612391&4294967295,x=k+(E<<15&4294967295|E>>>17),E=I+(k^(x|~b))+S[5]+4237533241&4294967295,I=x+(E<<21&4294967295|E>>>11),E=b+(x^(I|~k))+S[12]+1700485571&4294967295,b=I+(E<<6&4294967295|E>>>26),E=k+(I^(b|~x))+S[3]+2399980690&4294967295,k=b+(E<<10&4294967295|E>>>22),E=x+(b^(k|~I))+S[10]+4293915773&4294967295,x=k+(E<<15&4294967295|E>>>17),E=I+(k^(x|~b))+S[1]+2240044497&4294967295,I=x+(E<<21&4294967295|E>>>11),E=b+(x^(I|~k))+S[8]+1873313359&4294967295,b=I+(E<<6&4294967295|E>>>26),E=k+(I^(b|~x))+S[15]+4264355552&4294967295,k=b+(E<<10&4294967295|E>>>22),E=x+(b^(k|~I))+S[6]+2734768916&4294967295,x=k+(E<<15&4294967295|E>>>17),E=I+(k^(x|~b))+S[13]+1309151649&4294967295,I=x+(E<<21&4294967295|E>>>11),E=b+(x^(I|~k))+S[4]+4149444226&4294967295,b=I+(E<<6&4294967295|E>>>26),E=k+(I^(b|~x))+S[11]+3174756917&4294967295,k=b+(E<<10&4294967295|E>>>22),E=x+(b^(k|~I))+S[2]+718787259&4294967295,x=k+(E<<15&4294967295|E>>>17),E=I+(k^(x|~b))+S[9]+3951481745&4294967295,A.g[0]=A.g[0]+b&4294967295,A.g[1]=A.g[1]+(x+(E<<21&4294967295|E>>>11))&4294967295,A.g[2]=A.g[2]+x&4294967295,A.g[3]=A.g[3]+k&4294967295}s.prototype.u=function(A,b){b===void 0&&(b=A.length);for(var I=b-this.blockSize,S=this.B,x=this.h,k=0;k<b;){if(x==0)for(;k<=I;)r(this,A,k),k+=this.blockSize;if(typeof A=="string"){for(;k<b;)if(S[x++]=A.charCodeAt(k++),x==this.blockSize){r(this,S),x=0;break}}else for(;k<b;)if(S[x++]=A[k++],x==this.blockSize){r(this,S),x=0;break}}this.h=x,this.o+=b},s.prototype.v=function(){var A=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);A[0]=128;for(var b=1;b<A.length-8;++b)A[b]=0;var I=8*this.o;for(b=A.length-8;b<A.length;++b)A[b]=I&255,I/=256;for(this.u(A),A=Array(16),b=I=0;4>b;++b)for(var S=0;32>S;S+=8)A[I++]=this.g[b]>>>S&255;return A};function i(A,b){var I=c;return Object.prototype.hasOwnProperty.call(I,A)?I[A]:I[A]=b(A)}function a(A,b){this.h=b;for(var I=[],S=!0,x=A.length-1;0<=x;x--){var k=A[x]|0;S&&k==b||(I[x]=k,S=!1)}this.g=I}var c={};function l(A){return-128<=A&&128>A?i(A,function(b){return new a([b|0],0>b?-1:0)}):new a([A|0],0>A?-1:0)}function d(A){if(isNaN(A)||!isFinite(A))return g;if(0>A)return R(d(-A));for(var b=[],I=1,S=0;A>=I;S++)b[S]=A/I|0,I*=4294967296;return new a(b,0)}function h(A,b){if(A.length==0)throw Error("number format error: empty string");if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(A.charAt(0)=="-")return R(h(A.substring(1),b));if(0<=A.indexOf("-"))throw Error('number format error: interior "-" character');for(var I=d(Math.pow(b,8)),S=g,x=0;x<A.length;x+=8){var k=Math.min(8,A.length-x),E=parseInt(A.substring(x,x+k),b);8>k?(k=d(Math.pow(b,k)),S=S.j(k).add(d(E))):(S=S.j(I),S=S.add(d(E)))}return S}var g=l(0),y=l(1),v=l(16777216);n=a.prototype,n.m=function(){if(T(this))return-R(this).m();for(var A=0,b=1,I=0;I<this.g.length;I++){var S=this.i(I);A+=(0<=S?S:4294967296+S)*b,b*=4294967296}return A},n.toString=function(A){if(A=A||10,2>A||36<A)throw Error("radix out of range: "+A);if(w(this))return"0";if(T(this))return"-"+R(this).toString(A);for(var b=d(Math.pow(A,6)),I=this,S="";;){var x=M(I,b).g;I=C(I,x.j(b));var k=((0<I.g.length?I.g[0]:I.h)>>>0).toString(A);if(I=x,w(I))return k+S;for(;6>k.length;)k="0"+k;S=k+S}},n.i=function(A){return 0>A?0:A<this.g.length?this.g[A]:this.h};function w(A){if(A.h!=0)return!1;for(var b=0;b<A.g.length;b++)if(A.g[b]!=0)return!1;return!0}function T(A){return A.h==-1}n.l=function(A){return A=C(this,A),T(A)?-1:w(A)?0:1};function R(A){for(var b=A.g.length,I=[],S=0;S<b;S++)I[S]=~A.g[S];return new a(I,~A.h).add(y)}n.abs=function(){return T(this)?R(this):this},n.add=function(A){for(var b=Math.max(this.g.length,A.g.length),I=[],S=0,x=0;x<=b;x++){var k=S+(this.i(x)&65535)+(A.i(x)&65535),E=(k>>>16)+(this.i(x)>>>16)+(A.i(x)>>>16);S=E>>>16,k&=65535,E&=65535,I[x]=E<<16|k}return new a(I,I[I.length-1]&-2147483648?-1:0)};function C(A,b){return A.add(R(b))}n.j=function(A){if(w(this)||w(A))return g;if(T(this))return T(A)?R(this).j(R(A)):R(R(this).j(A));if(T(A))return R(this.j(R(A)));if(0>this.l(v)&&0>A.l(v))return d(this.m()*A.m());for(var b=this.g.length+A.g.length,I=[],S=0;S<2*b;S++)I[S]=0;for(S=0;S<this.g.length;S++)for(var x=0;x<A.g.length;x++){var k=this.i(S)>>>16,E=this.i(S)&65535,Te=A.i(x)>>>16,Ce=A.i(x)&65535;I[2*S+2*x]+=E*Ce,D(I,2*S+2*x),I[2*S+2*x+1]+=k*Ce,D(I,2*S+2*x+1),I[2*S+2*x+1]+=E*Te,D(I,2*S+2*x+1),I[2*S+2*x+2]+=k*Te,D(I,2*S+2*x+2)}for(S=0;S<b;S++)I[S]=I[2*S+1]<<16|I[2*S];for(S=b;S<2*b;S++)I[S]=0;return new a(I,0)};function D(A,b){for(;(A[b]&65535)!=A[b];)A[b+1]+=A[b]>>>16,A[b]&=65535,b++}function O(A,b){this.g=A,this.h=b}function M(A,b){if(w(b))throw Error("division by zero");if(w(A))return new O(g,g);if(T(A))return b=M(R(A),b),new O(R(b.g),R(b.h));if(T(b))return b=M(A,R(b)),new O(R(b.g),b.h);if(30<A.g.length){if(T(A)||T(b))throw Error("slowDivide_ only works with positive integers.");for(var I=y,S=b;0>=S.l(A);)I=K(I),S=K(S);var x=G(I,1),k=G(S,1);for(S=G(S,2),I=G(I,2);!w(S);){var E=k.add(S);0>=E.l(A)&&(x=x.add(I),k=E),S=G(S,1),I=G(I,1)}return b=C(A,x.j(b)),new O(x,b)}for(x=g;0<=A.l(b);){for(I=Math.max(1,Math.floor(A.m()/b.m())),S=Math.ceil(Math.log(I)/Math.LN2),S=48>=S?1:Math.pow(2,S-48),k=d(I),E=k.j(b);T(E)||0<E.l(A);)I-=S,k=d(I),E=k.j(b);w(k)&&(k=y),x=x.add(k),A=C(A,E)}return new O(x,A)}n.A=function(A){return M(this,A).h},n.and=function(A){for(var b=Math.max(this.g.length,A.g.length),I=[],S=0;S<b;S++)I[S]=this.i(S)&A.i(S);return new a(I,this.h&A.h)},n.or=function(A){for(var b=Math.max(this.g.length,A.g.length),I=[],S=0;S<b;S++)I[S]=this.i(S)|A.i(S);return new a(I,this.h|A.h)},n.xor=function(A){for(var b=Math.max(this.g.length,A.g.length),I=[],S=0;S<b;S++)I[S]=this.i(S)^A.i(S);return new a(I,this.h^A.h)};function K(A){for(var b=A.g.length+1,I=[],S=0;S<b;S++)I[S]=A.i(S)<<1|A.i(S-1)>>>31;return new a(I,A.h)}function G(A,b){var I=b>>5;b%=32;for(var S=A.g.length-I,x=[],k=0;k<S;k++)x[k]=0<b?A.i(k+I)>>>b|A.i(k+I+1)<<32-b:A.i(k+I);return new a(x,A.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,Ec=Bp.Md5=s,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=d,a.fromString=h,gt=Bp.Integer=a}).apply(typeof Up<"u"?Up:typeof self<"u"?self:typeof window<"u"?window:{});var Wi=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},yt={};var Tc,Ub,jn,Ac,ar,Ki,Sc,xc,Rc;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,u,p){return o==Array.prototype||o==Object.prototype||(o[u]=p.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Wi=="object"&&Wi];for(var u=0;u<o.length;++u){var p=o[u];if(p&&p.Math==Math)return p}throw Error("Cannot find global object")}var s=t(this);function r(o,u){if(u)e:{var p=s;o=o.split(".");for(var _=0;_<o.length-1;_++){var P=o[_];if(!(P in p))break e;p=p[P]}o=o[o.length-1],_=p[o],u=u(_),u!=_&&u!=null&&e(p,o,{configurable:!0,writable:!0,value:u})}}function i(o,u){o instanceof String&&(o+="");var p=0,_=!1,P={next:function(){if(!_&&p<o.length){var N=p++;return{value:u(N,o[N]),done:!1}}return _=!0,{done:!0,value:void 0}}};return P[Symbol.iterator]=function(){return P},P}r("Array.prototype.values",function(o){return o||function(){return i(this,function(u,p){return p})}});var a=a||{},c=this||self;function l(o){var u=typeof o;return u=u!="object"?u:o?Array.isArray(o)?"array":u:"null",u=="array"||u=="object"&&typeof o.length=="number"}function d(o){var u=typeof o;return u=="object"&&o!=null||u=="function"}function h(o,u,p){return o.call.apply(o.bind,arguments)}function g(o,u,p){if(!o)throw Error();if(2<arguments.length){var _=Array.prototype.slice.call(arguments,2);return function(){var P=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(P,_),o.apply(u,P)}}return function(){return o.apply(u,arguments)}}function y(o,u,p){return y=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?h:g,y.apply(null,arguments)}function v(o,u){var p=Array.prototype.slice.call(arguments,1);return function(){var _=p.slice();return _.push.apply(_,arguments),o.apply(this,_)}}function w(o,u){function p(){}p.prototype=u.prototype,o.aa=u.prototype,o.prototype=new p,o.prototype.constructor=o,o.Qb=function(_,P,N){for(var F=Array(arguments.length-2),ie=2;ie<arguments.length;ie++)F[ie-2]=arguments[ie];return u.prototype[P].apply(_,F)}}function T(o){let u=o.length;if(0<u){let p=Array(u);for(let _=0;_<u;_++)p[_]=o[_];return p}return[]}function R(o,u){for(let p=1;p<arguments.length;p++){let _=arguments[p];if(l(_)){let P=o.length||0,N=_.length||0;o.length=P+N;for(let F=0;F<N;F++)o[P+F]=_[F]}else o.push(_)}}class C{constructor(u,p){this.i=u,this.j=p,this.h=0,this.g=null}get(){let u;return 0<this.h?(this.h--,u=this.g,this.g=u.next,u.next=null):u=this.i(),u}}function D(o){return/^[\s\xa0]*$/.test(o)}function O(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function M(o){return M[" "](o),o}M[" "]=function(){};var K=O().indexOf("Gecko")!=-1&&!(O().toLowerCase().indexOf("webkit")!=-1&&O().indexOf("Edge")==-1)&&!(O().indexOf("Trident")!=-1||O().indexOf("MSIE")!=-1)&&O().indexOf("Edge")==-1;function G(o,u,p){for(let _ in o)u.call(p,o[_],_,o)}function A(o,u){for(let p in o)u.call(void 0,o[p],p,o)}function b(o){let u={};for(let p in o)u[p]=o[p];return u}let I="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function S(o,u){let p,_;for(let P=1;P<arguments.length;P++){_=arguments[P];for(p in _)o[p]=_[p];for(let N=0;N<I.length;N++)p=I[N],Object.prototype.hasOwnProperty.call(_,p)&&(o[p]=_[p])}}function x(o){var u=1;o=o.split(":");let p=[];for(;0<u&&o.length;)p.push(o.shift()),u--;return o.length&&p.push(o.join(":")),p}function k(o){c.setTimeout(()=>{throw o},0)}function E(){var o=Xe;let u=null;return o.g&&(u=o.g,o.g=o.g.next,o.g||(o.h=null),u.next=null),u}class Te{constructor(){this.h=this.g=null}add(u,p){let _=Ce.get();_.set(u,p),this.h?this.h.next=_:this.g=_,this.h=_}}var Ce=new C(()=>new Nn,o=>o.reset());class Nn{constructor(){this.next=this.g=this.h=null}set(u,p){this.h=u,this.g=p,this.next=null}reset(){this.next=this.g=this.h=null}}let Jt,Ue=!1,Xe=new Te,lt=()=>{let o=c.Promise.resolve(void 0);Jt=()=>{o.then(V)}};var V=()=>{for(var o;o=E();){try{o.h.call(o.g)}catch(p){k(p)}var u=Ce;u.j(o),100>u.h&&(u.h++,o.next=u.g,u.g=o)}Ue=!1};function Z(){this.s=this.s,this.C=this.C}Z.prototype.s=!1,Z.prototype.ma=function(){this.s||(this.s=!0,this.N())},Z.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function q(o,u){this.type=o,this.g=this.target=u,this.defaultPrevented=!1}q.prototype.h=function(){this.defaultPrevented=!0};var He=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,u=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let p=()=>{};c.addEventListener("test",p,u),c.removeEventListener("test",p,u)}catch{}return o})();function Ge(o,u){if(q.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var p=this.type=o.type,_=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=u,u=o.relatedTarget){if(K){e:{try{M(u.nodeName);var P=!0;break e}catch{}P=!1}P||(u=null)}}else p=="mouseover"?u=o.fromElement:p=="mouseout"&&(u=o.toElement);this.relatedTarget=u,_?(this.clientX=_.clientX!==void 0?_.clientX:_.pageX,this.clientY=_.clientY!==void 0?_.clientY:_.pageY,this.screenX=_.screenX||0,this.screenY=_.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:Ur[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&Ge.aa.h.call(this)}}w(Ge,q);var Ur={2:"touch",3:"pen",4:"mouse"};Ge.prototype.h=function(){Ge.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var As="closure_listenable_"+(1e6*Math.random()|0),ey=0;function ty(o,u,p,_,P){this.listener=o,this.proxy=null,this.src=u,this.type=p,this.capture=!!_,this.ha=P,this.key=++ey,this.da=this.fa=!1}function Br(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function jr(o){this.src=o,this.g={},this.h=0}jr.prototype.add=function(o,u,p,_,P){var N=o.toString();o=this.g[N],o||(o=this.g[N]=[],this.h++);var F=Xo(o,u,_,P);return-1<F?(u=o[F],p||(u.fa=!1)):(u=new ty(u,this.src,N,!!_,P),u.fa=p,o.push(u)),u};function Yo(o,u){var p=u.type;if(p in o.g){var _=o.g[p],P=Array.prototype.indexOf.call(_,u,void 0),N;(N=0<=P)&&Array.prototype.splice.call(_,P,1),N&&(Br(u),o.g[p].length==0&&(delete o.g[p],o.h--))}}function Xo(o,u,p,_){for(var P=0;P<o.length;++P){var N=o[P];if(!N.da&&N.listener==u&&N.capture==!!p&&N.ha==_)return P}return-1}var Zo="closure_lm_"+(1e6*Math.random()|0),ea={};function dd(o,u,p,_,P){if(_&&_.once)return pd(o,u,p,_,P);if(Array.isArray(u)){for(var N=0;N<u.length;N++)dd(o,u[N],p,_,P);return null}return p=ra(p),o&&o[As]?o.K(u,p,d(_)?!!_.capture:!!_,P):hd(o,u,p,!1,_,P)}function hd(o,u,p,_,P,N){if(!u)throw Error("Invalid event type");var F=d(P)?!!P.capture:!!P,ie=na(o);if(ie||(o[Zo]=ie=new jr(o)),p=ie.add(u,p,_,F,N),p.proxy)return p;if(_=ny(),p.proxy=_,_.src=o,_.listener=p,o.addEventListener)He||(P=F),P===void 0&&(P=!1),o.addEventListener(u.toString(),_,P);else if(o.attachEvent)o.attachEvent(md(u.toString()),_);else if(o.addListener&&o.removeListener)o.addListener(_);else throw Error("addEventListener and attachEvent are unavailable.");return p}function ny(){function o(p){return u.call(o.src,o.listener,p)}let u=sy;return o}function pd(o,u,p,_,P){if(Array.isArray(u)){for(var N=0;N<u.length;N++)pd(o,u[N],p,_,P);return null}return p=ra(p),o&&o[As]?o.L(u,p,d(_)?!!_.capture:!!_,P):hd(o,u,p,!0,_,P)}function fd(o,u,p,_,P){if(Array.isArray(u))for(var N=0;N<u.length;N++)fd(o,u[N],p,_,P);else _=d(_)?!!_.capture:!!_,p=ra(p),o&&o[As]?(o=o.i,u=String(u).toString(),u in o.g&&(N=o.g[u],p=Xo(N,p,_,P),-1<p&&(Br(N[p]),Array.prototype.splice.call(N,p,1),N.length==0&&(delete o.g[u],o.h--)))):o&&(o=na(o))&&(u=o.g[u.toString()],o=-1,u&&(o=Xo(u,p,_,P)),(p=-1<o?u[o]:null)&&ta(p))}function ta(o){if(typeof o!="number"&&o&&!o.da){var u=o.src;if(u&&u[As])Yo(u.i,o);else{var p=o.type,_=o.proxy;u.removeEventListener?u.removeEventListener(p,_,o.capture):u.detachEvent?u.detachEvent(md(p),_):u.addListener&&u.removeListener&&u.removeListener(_),(p=na(u))?(Yo(p,o),p.h==0&&(p.src=null,u[Zo]=null)):Br(o)}}}function md(o){return o in ea?ea[o]:ea[o]="on"+o}function sy(o,u){if(o.da)o=!0;else{u=new Ge(u,this);var p=o.listener,_=o.ha||o.src;o.fa&&ta(o),o=p.call(_,u)}return o}function na(o){return o=o[Zo],o instanceof jr?o:null}var sa="__closure_events_fn_"+(1e9*Math.random()>>>0);function ra(o){return typeof o=="function"?o:(o[sa]||(o[sa]=function(u){return o.handleEvent(u)}),o[sa])}function Ae(){Z.call(this),this.i=new jr(this),this.M=this,this.F=null}w(Ae,Z),Ae.prototype[As]=!0,Ae.prototype.removeEventListener=function(o,u,p,_){fd(this,o,u,p,_)};function Ne(o,u){var p,_=o.F;if(_)for(p=[];_;_=_.F)p.push(_);if(o=o.M,_=u.type||u,typeof u=="string")u=new q(u,o);else if(u instanceof q)u.target=u.target||o;else{var P=u;u=new q(_,o),S(u,P)}if(P=!0,p)for(var N=p.length-1;0<=N;N--){var F=u.g=p[N];P=zr(F,_,!0,u)&&P}if(F=u.g=o,P=zr(F,_,!0,u)&&P,P=zr(F,_,!1,u)&&P,p)for(N=0;N<p.length;N++)F=u.g=p[N],P=zr(F,_,!1,u)&&P}Ae.prototype.N=function(){if(Ae.aa.N.call(this),this.i){var o=this.i,u;for(u in o.g){for(var p=o.g[u],_=0;_<p.length;_++)Br(p[_]);delete o.g[u],o.h--}}this.F=null},Ae.prototype.K=function(o,u,p,_){return this.i.add(String(o),u,!1,p,_)},Ae.prototype.L=function(o,u,p,_){return this.i.add(String(o),u,!0,p,_)};function zr(o,u,p,_){if(u=o.i.g[String(u)],!u)return!0;u=u.concat();for(var P=!0,N=0;N<u.length;++N){var F=u[N];if(F&&!F.da&&F.capture==p){var ie=F.listener,Ie=F.ha||F.src;F.fa&&Yo(o.i,F),P=ie.call(Ie,_)!==!1&&P}}return P&&!_.defaultPrevented}function gd(o,u,p){if(typeof o=="function")p&&(o=y(o,p));else if(o&&typeof o.handleEvent=="function")o=y(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(u)?-1:c.setTimeout(o,u||0)}function yd(o){o.g=gd(()=>{o.g=null,o.i&&(o.i=!1,yd(o))},o.l);let u=o.h;o.h=null,o.m.apply(null,u)}class ry extends Z{constructor(u,p){super(),this.m=u,this.l=p,this.h=null,this.i=!1,this.g=null}j(u){this.h=arguments,this.g?this.i=!0:yd(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ss(o){Z.call(this),this.h=o,this.g={}}w(Ss,Z);var _d=[];function vd(o){G(o.g,function(u,p){this.g.hasOwnProperty(p)&&ta(u)},o),o.g={}}Ss.prototype.N=function(){Ss.aa.N.call(this),vd(this)},Ss.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ia=c.JSON.stringify,iy=c.JSON.parse,oy=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function oa(){}oa.prototype.h=null;function bd(o){return o.h||(o.h=o.i())}function wd(){}var xs={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function aa(){q.call(this,"d")}w(aa,q);function ca(){q.call(this,"c")}w(ca,q);var Yt={},Id=null;function qr(){return Id=Id||new Ae}Yt.La="serverreachability";function Ed(o){q.call(this,Yt.La,o)}w(Ed,q);function Rs(o){let u=qr();Ne(u,new Ed(u))}Yt.STAT_EVENT="statevent";function Td(o,u){q.call(this,Yt.STAT_EVENT,o),this.stat=u}w(Td,q);function De(o){let u=qr();Ne(u,new Td(u,o))}Yt.Ma="timingevent";function Ad(o,u){q.call(this,Yt.Ma,o),this.size=u}w(Ad,q);function Ps(o,u){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},u)}function ks(){this.g=!0}ks.prototype.xa=function(){this.g=!1};function ay(o,u,p,_,P,N){o.info(function(){if(o.g)if(N)for(var F="",ie=N.split("&"),Ie=0;Ie<ie.length;Ie++){var se=ie[Ie].split("=");if(1<se.length){var Se=se[0];se=se[1];var xe=Se.split("_");F=2<=xe.length&&xe[1]=="type"?F+(Se+"="+se+"&"):F+(Se+"=redacted&")}}else F=null;else F=N;return"XMLHTTP REQ ("+_+") [attempt "+P+"]: "+u+`
`+p+`
`+F})}function cy(o,u,p,_,P,N,F){o.info(function(){return"XMLHTTP RESP ("+_+") [ attempt "+P+"]: "+u+`
`+p+`
`+N+" "+F})}function Dn(o,u,p,_){o.info(function(){return"XMLHTTP TEXT ("+u+"): "+uy(o,p)+(_?" "+_:"")})}function ly(o,u){o.info(function(){return"TIMEOUT: "+u})}ks.prototype.info=function(){};function uy(o,u){if(!o.g)return u;if(!u)return null;try{var p=JSON.parse(u);if(p){for(o=0;o<p.length;o++)if(Array.isArray(p[o])){var _=p[o];if(!(2>_.length)){var P=_[1];if(Array.isArray(P)&&!(1>P.length)){var N=P[0];if(N!="noop"&&N!="stop"&&N!="close")for(var F=1;F<P.length;F++)P[F]=""}}}}return ia(p)}catch{return u}}var Hr={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Sd={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},la;function Gr(){}w(Gr,oa),Gr.prototype.g=function(){return new XMLHttpRequest},Gr.prototype.i=function(){return{}},la=new Gr;function xt(o,u,p,_){this.j=o,this.i=u,this.l=p,this.R=_||1,this.U=new Ss(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new xd}function xd(){this.i=null,this.g="",this.h=!1}var Rd={},ua={};function da(o,u,p){o.L=1,o.v=Jr(ut(u)),o.m=p,o.P=!0,Pd(o,null)}function Pd(o,u){o.F=Date.now(),Wr(o),o.A=ut(o.v);var p=o.A,_=o.R;Array.isArray(_)||(_=[String(_)]),zd(p.i,"t",_),o.C=0,p=o.j.J,o.h=new xd,o.g=ah(o.j,p?u:null,!o.m),0<o.O&&(o.M=new ry(y(o.Y,o,o.g),o.O)),u=o.U,p=o.g,_=o.ca;var P="readystatechange";Array.isArray(P)||(P&&(_d[0]=P.toString()),P=_d);for(var N=0;N<P.length;N++){var F=dd(p,P[N],_||u.handleEvent,!1,u.h||u);if(!F)break;u.g[F.key]=F}u=o.H?b(o.H):{},o.m?(o.u||(o.u="POST"),u["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,u)):(o.u="GET",o.g.ea(o.A,o.u,null,u)),Rs(),ay(o.i,o.u,o.A,o.l,o.R,o.m)}xt.prototype.ca=function(o){o=o.target;let u=this.M;u&&dt(o)==3?u.j():this.Y(o)},xt.prototype.Y=function(o){try{if(o==this.g)e:{let xe=dt(this.g);var u=this.g.Ba();let Ln=this.g.Z();if(!(3>xe)&&(xe!=3||this.g&&(this.h.h||this.g.oa()||Jd(this.g)))){this.J||xe!=4||u==7||(u==8||0>=Ln?Rs(3):Rs(2)),ha(this);var p=this.g.Z();this.X=p;t:if(kd(this)){var _=Jd(this.g);o="";var P=_.length,N=dt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Xt(this),Cs(this);var F="";break t}this.h.i=new c.TextDecoder}for(u=0;u<P;u++)this.h.h=!0,o+=this.h.i.decode(_[u],{stream:!(N&&u==P-1)});_.length=0,this.h.g+=o,this.C=0,F=this.h.g}else F=this.g.oa();if(this.o=p==200,cy(this.i,this.u,this.A,this.l,this.R,xe,p),this.o){if(this.T&&!this.K){t:{if(this.g){var ie,Ie=this.g;if((ie=Ie.g?Ie.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!D(ie)){var se=ie;break t}}se=null}if(p=se)Dn(this.i,this.l,p,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,pa(this,p);else{this.o=!1,this.s=3,De(12),Xt(this),Cs(this);break e}}if(this.P){p=!0;let We;for(;!this.J&&this.C<F.length;)if(We=dy(this,F),We==ua){xe==4&&(this.s=4,De(14),p=!1),Dn(this.i,this.l,null,"[Incomplete Response]");break}else if(We==Rd){this.s=4,De(15),Dn(this.i,this.l,F,"[Invalid Chunk]"),p=!1;break}else Dn(this.i,this.l,We,null),pa(this,We);if(kd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),xe!=4||F.length!=0||this.h.h||(this.s=1,De(16),p=!1),this.o=this.o&&p,!p)Dn(this.i,this.l,F,"[Invalid Chunked Response]"),Xt(this),Cs(this);else if(0<F.length&&!this.W){this.W=!0;var Se=this.j;Se.g==this&&Se.ba&&!Se.M&&(Se.j.info("Great, no buffering proxy detected. Bytes received: "+F.length),va(Se),Se.M=!0,De(11))}}else Dn(this.i,this.l,F,null),pa(this,F);xe==4&&Xt(this),this.o&&!this.J&&(xe==4?sh(this.j,this):(this.o=!1,Wr(this)))}else Ry(this.g),p==400&&0<F.indexOf("Unknown SID")?(this.s=3,De(12)):(this.s=0,De(13)),Xt(this),Cs(this)}}}catch{}finally{}};function kd(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function dy(o,u){var p=o.C,_=u.indexOf(`
`,p);return _==-1?ua:(p=Number(u.substring(p,_)),isNaN(p)?Rd:(_+=1,_+p>u.length?ua:(u=u.slice(_,_+p),o.C=_+p,u)))}xt.prototype.cancel=function(){this.J=!0,Xt(this)};function Wr(o){o.S=Date.now()+o.I,Cd(o,o.I)}function Cd(o,u){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Ps(y(o.ba,o),u)}function ha(o){o.B&&(c.clearTimeout(o.B),o.B=null)}xt.prototype.ba=function(){this.B=null;let o=Date.now();0<=o-this.S?(ly(this.i,this.A),this.L!=2&&(Rs(),De(17)),Xt(this),this.s=2,Cs(this)):Cd(this,this.S-o)};function Cs(o){o.j.G==0||o.J||sh(o.j,o)}function Xt(o){ha(o);var u=o.M;u&&typeof u.ma=="function"&&u.ma(),o.M=null,vd(o.U),o.g&&(u=o.g,o.g=null,u.abort(),u.ma())}function pa(o,u){try{var p=o.j;if(p.G!=0&&(p.g==o||fa(p.h,o))){if(!o.K&&fa(p.h,o)&&p.G==3){try{var _=p.Da.g.parse(u)}catch{_=null}if(Array.isArray(_)&&_.length==3){var P=_;if(P[0]==0){e:if(!p.u){if(p.g)if(p.g.F+3e3<o.F)ti(p),Zr(p);else break e;_a(p),De(18)}}else p.za=P[1],0<p.za-p.T&&37500>P[2]&&p.F&&p.v==0&&!p.C&&(p.C=Ps(y(p.Za,p),6e3));if(1>=$d(p.h)&&p.ca){try{p.ca()}catch{}p.ca=void 0}}else en(p,11)}else if((o.K||p.g==o)&&ti(p),!D(u))for(P=p.Da.g.parse(u),u=0;u<P.length;u++){let se=P[u];if(p.T=se[0],se=se[1],p.G==2)if(se[0]=="c"){p.K=se[1],p.ia=se[2];let Se=se[3];Se!=null&&(p.la=Se,p.j.info("VER="+p.la));let xe=se[4];xe!=null&&(p.Aa=xe,p.j.info("SVER="+p.Aa));let Ln=se[5];Ln!=null&&typeof Ln=="number"&&0<Ln&&(_=1.5*Ln,p.L=_,p.j.info("backChannelRequestTimeoutMs_="+_)),_=p;let We=o.g;if(We){let si=We.g?We.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(si){var N=_.h;N.g||si.indexOf("spdy")==-1&&si.indexOf("quic")==-1&&si.indexOf("h2")==-1||(N.j=N.l,N.g=new Set,N.h&&(ma(N,N.h),N.h=null))}if(_.D){let ba=We.g?We.g.getResponseHeader("X-HTTP-Session-Id"):null;ba&&(_.ya=ba,oe(_.I,_.D,ba))}}p.G=3,p.l&&p.l.ua(),p.ba&&(p.R=Date.now()-o.F,p.j.info("Handshake RTT: "+p.R+"ms")),_=p;var F=o;if(_.qa=oh(_,_.J?_.ia:null,_.W),F.K){Od(_.h,F);var ie=F,Ie=_.L;Ie&&(ie.I=Ie),ie.B&&(ha(ie),Wr(ie)),_.g=F}else th(_);0<p.i.length&&ei(p)}else se[0]!="stop"&&se[0]!="close"||en(p,7);else p.G==3&&(se[0]=="stop"||se[0]=="close"?se[0]=="stop"?en(p,7):ya(p):se[0]!="noop"&&p.l&&p.l.ta(se),p.v=0)}}Rs(4)}catch{}}var hy=class{constructor(o,u){this.g=o,this.map=u}};function Nd(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Dd(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function $d(o){return o.h?1:o.g?o.g.size:0}function fa(o,u){return o.h?o.h==u:o.g?o.g.has(u):!1}function ma(o,u){o.g?o.g.add(u):o.h=u}function Od(o,u){o.h&&o.h==u?o.h=null:o.g&&o.g.has(u)&&o.g.delete(u)}Nd.prototype.cancel=function(){if(this.i=Ld(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Ld(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let u=o.i;for(let p of o.g.values())u=u.concat(p.D);return u}return T(o.i)}function py(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(l(o)){for(var u=[],p=o.length,_=0;_<p;_++)u.push(o[_]);return u}u=[],p=0;for(_ in o)u[p++]=o[_];return u}function fy(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(l(o)||typeof o=="string"){var u=[];o=o.length;for(var p=0;p<o;p++)u.push(p);return u}u=[],p=0;for(let _ in o)u[p++]=_;return u}}}function Vd(o,u){if(o.forEach&&typeof o.forEach=="function")o.forEach(u,void 0);else if(l(o)||typeof o=="string")Array.prototype.forEach.call(o,u,void 0);else for(var p=fy(o),_=py(o),P=_.length,N=0;N<P;N++)u.call(void 0,_[N],p&&p[N],o)}var Md=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function my(o,u){if(o){o=o.split("&");for(var p=0;p<o.length;p++){var _=o[p].indexOf("="),P=null;if(0<=_){var N=o[p].substring(0,_);P=o[p].substring(_+1)}else N=o[p];u(N,P?decodeURIComponent(P.replace(/\+/g," ")):"")}}}function Zt(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof Zt){this.h=o.h,Kr(this,o.j),this.o=o.o,this.g=o.g,Qr(this,o.s),this.l=o.l;var u=o.i,p=new $s;p.i=u.i,u.g&&(p.g=new Map(u.g),p.h=u.h),Fd(this,p),this.m=o.m}else o&&(u=String(o).match(Md))?(this.h=!1,Kr(this,u[1]||"",!0),this.o=Ns(u[2]||""),this.g=Ns(u[3]||"",!0),Qr(this,u[4]),this.l=Ns(u[5]||"",!0),Fd(this,u[6]||"",!0),this.m=Ns(u[7]||"")):(this.h=!1,this.i=new $s(null,this.h))}Zt.prototype.toString=function(){var o=[],u=this.j;u&&o.push(Ds(u,Ud,!0),":");var p=this.g;return(p||u=="file")&&(o.push("//"),(u=this.o)&&o.push(Ds(u,Ud,!0),"@"),o.push(encodeURIComponent(String(p)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),p=this.s,p!=null&&o.push(":",String(p))),(p=this.l)&&(this.g&&p.charAt(0)!="/"&&o.push("/"),o.push(Ds(p,p.charAt(0)=="/"?_y:yy,!0))),(p=this.i.toString())&&o.push("?",p),(p=this.m)&&o.push("#",Ds(p,by)),o.join("")};function ut(o){return new Zt(o)}function Kr(o,u,p){o.j=p?Ns(u,!0):u,o.j&&(o.j=o.j.replace(/:$/,""))}function Qr(o,u){if(u){if(u=Number(u),isNaN(u)||0>u)throw Error("Bad port number "+u);o.s=u}else o.s=null}function Fd(o,u,p){u instanceof $s?(o.i=u,wy(o.i,o.h)):(p||(u=Ds(u,vy)),o.i=new $s(u,o.h))}function oe(o,u,p){o.i.set(u,p)}function Jr(o){return oe(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Ns(o,u){return o?u?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Ds(o,u,p){return typeof o=="string"?(o=encodeURI(o).replace(u,gy),p&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function gy(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Ud=/[#\/\?@]/g,yy=/[#\?:]/g,_y=/[#\?]/g,vy=/[#\?@]/g,by=/#/g;function $s(o,u){this.h=this.g=null,this.i=o||null,this.j=!!u}function Rt(o){o.g||(o.g=new Map,o.h=0,o.i&&my(o.i,function(u,p){o.add(decodeURIComponent(u.replace(/\+/g," ")),p)}))}n=$s.prototype,n.add=function(o,u){Rt(this),this.i=null,o=$n(this,o);var p=this.g.get(o);return p||this.g.set(o,p=[]),p.push(u),this.h+=1,this};function Bd(o,u){Rt(o),u=$n(o,u),o.g.has(u)&&(o.i=null,o.h-=o.g.get(u).length,o.g.delete(u))}function jd(o,u){return Rt(o),u=$n(o,u),o.g.has(u)}n.forEach=function(o,u){Rt(this),this.g.forEach(function(p,_){p.forEach(function(P){o.call(u,P,_,this)},this)},this)},n.na=function(){Rt(this);let o=Array.from(this.g.values()),u=Array.from(this.g.keys()),p=[];for(let _=0;_<u.length;_++){let P=o[_];for(let N=0;N<P.length;N++)p.push(u[_])}return p},n.V=function(o){Rt(this);let u=[];if(typeof o=="string")jd(this,o)&&(u=u.concat(this.g.get($n(this,o))));else{o=Array.from(this.g.values());for(let p=0;p<o.length;p++)u=u.concat(o[p])}return u},n.set=function(o,u){return Rt(this),this.i=null,o=$n(this,o),jd(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[u]),this.h+=1,this},n.get=function(o,u){return o?(o=this.V(o),0<o.length?String(o[0]):u):u};function zd(o,u,p){Bd(o,u),0<p.length&&(o.i=null,o.g.set($n(o,u),T(p)),o.h+=p.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],u=Array.from(this.g.keys());for(var p=0;p<u.length;p++){var _=u[p];let N=encodeURIComponent(String(_)),F=this.V(_);for(_=0;_<F.length;_++){var P=N;F[_]!==""&&(P+="="+encodeURIComponent(String(F[_]))),o.push(P)}}return this.i=o.join("&")};function $n(o,u){return u=String(u),o.j&&(u=u.toLowerCase()),u}function wy(o,u){u&&!o.j&&(Rt(o),o.i=null,o.g.forEach(function(p,_){var P=_.toLowerCase();_!=P&&(Bd(this,_),zd(this,P,p))},o)),o.j=u}function Iy(o,u){let p=new ks;if(c.Image){let _=new Image;_.onload=v(Pt,p,"TestLoadImage: loaded",!0,u,_),_.onerror=v(Pt,p,"TestLoadImage: error",!1,u,_),_.onabort=v(Pt,p,"TestLoadImage: abort",!1,u,_),_.ontimeout=v(Pt,p,"TestLoadImage: timeout",!1,u,_),c.setTimeout(function(){_.ontimeout&&_.ontimeout()},1e4),_.src=o}else u(!1)}function Ey(o,u){let p=new ks,_=new AbortController,P=setTimeout(()=>{_.abort(),Pt(p,"TestPingServer: timeout",!1,u)},1e4);fetch(o,{signal:_.signal}).then(N=>{clearTimeout(P),N.ok?Pt(p,"TestPingServer: ok",!0,u):Pt(p,"TestPingServer: server error",!1,u)}).catch(()=>{clearTimeout(P),Pt(p,"TestPingServer: error",!1,u)})}function Pt(o,u,p,_,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),_(p)}catch{}}function Ty(){this.g=new oy}function Ay(o,u,p){let _=p||"";try{Vd(o,function(P,N){let F=P;d(P)&&(F=ia(P)),u.push(_+N+"="+encodeURIComponent(F))})}catch(P){throw u.push(_+"type="+encodeURIComponent("_badmap")),P}}function Os(o){this.l=o.Ub||null,this.j=o.eb||!1}w(Os,oa),Os.prototype.g=function(){return new Yr(this.l,this.j)},Os.prototype.i=(function(o){return function(){return o}})({});function Yr(o,u){Ae.call(this),this.D=o,this.o=u,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}w(Yr,Ae),n=Yr.prototype,n.open=function(o,u){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=u,this.readyState=1,Vs(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let u={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(u.body=o),(this.D||c).fetch(new Request(this.A,u)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Ls(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Vs(this)),this.g&&(this.readyState=3,Vs(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;qd(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function qd(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var u=o.value?o.value:new Uint8Array(0);(u=this.v.decode(u,{stream:!o.done}))&&(this.response=this.responseText+=u)}o.done?Ls(this):Vs(this),this.readyState==3&&qd(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Ls(this))},n.Qa=function(o){this.g&&(this.response=o,Ls(this))},n.ga=function(){this.g&&Ls(this)};function Ls(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Vs(o)}n.setRequestHeader=function(o,u){this.u.append(o,u)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],u=this.h.entries();for(var p=u.next();!p.done;)p=p.value,o.push(p[0]+": "+p[1]),p=u.next();return o.join(`\r
`)};function Vs(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Yr.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Hd(o){let u="";return G(o,function(p,_){u+=_,u+=":",u+=p,u+=`\r
`}),u}function ga(o,u,p){e:{for(_ in p){var _=!1;break e}_=!0}_||(p=Hd(p),typeof o=="string"?p!=null&&encodeURIComponent(String(p)):oe(o,u,p))}function ue(o){Ae.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}w(ue,Ae);var Sy=/^https?$/i,xy=["POST","PUT"];n=ue.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,u,p,_){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);u=u?u.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():la.g(),this.v=this.o?bd(this.o):bd(la),this.g.onreadystatechange=y(this.Ea,this);try{this.B=!0,this.g.open(u,String(o),!0),this.B=!1}catch(N){Gd(this,N);return}if(o=p||"",p=new Map(this.headers),_)if(Object.getPrototypeOf(_)===Object.prototype)for(var P in _)p.set(P,_[P]);else if(typeof _.keys=="function"&&typeof _.get=="function")for(let N of _.keys())p.set(N,_.get(N));else throw Error("Unknown input type for opt_headers: "+String(_));_=Array.from(p.keys()).find(N=>N.toLowerCase()=="content-type"),P=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(xy,u,void 0))||_||P||p.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[N,F]of p)this.g.setRequestHeader(N,F);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Qd(this),this.u=!0,this.g.send(o),this.u=!1}catch(N){Gd(this,N)}};function Gd(o,u){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=u,o.m=5,Wd(o),Xr(o)}function Wd(o){o.A||(o.A=!0,Ne(o,"complete"),Ne(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Ne(this,"complete"),Ne(this,"abort"),Xr(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Xr(this,!0)),ue.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Kd(this):this.bb())},n.bb=function(){Kd(this)};function Kd(o){if(o.h&&typeof a<"u"&&(!o.v[1]||dt(o)!=4||o.Z()!=2)){if(o.u&&dt(o)==4)gd(o.Ea,0,o);else if(Ne(o,"readystatechange"),dt(o)==4){o.h=!1;try{let F=o.Z();e:switch(F){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var u=!0;break e;default:u=!1}var p;if(!(p=u)){var _;if(_=F===0){var P=String(o.D).match(Md)[1]||null;!P&&c.self&&c.self.location&&(P=c.self.location.protocol.slice(0,-1)),_=!Sy.test(P?P.toLowerCase():"")}p=_}if(p)Ne(o,"complete"),Ne(o,"success");else{o.m=6;try{var N=2<dt(o)?o.g.statusText:""}catch{N=""}o.l=N+" ["+o.Z()+"]",Wd(o)}}finally{Xr(o)}}}}function Xr(o,u){if(o.g){Qd(o);let p=o.g,_=o.v[0]?()=>{}:null;o.g=null,o.v=null,u||Ne(o,"ready");try{p.onreadystatechange=_}catch{}}}function Qd(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function dt(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<dt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var u=this.g.responseText;return o&&u.indexOf(o)==0&&(u=u.substring(o.length)),iy(u)}};function Jd(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Ry(o){let u={};o=(o.g&&2<=dt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let _=0;_<o.length;_++){if(D(o[_]))continue;var p=x(o[_]);let P=p[0];if(p=p[1],typeof p!="string")continue;p=p.trim();let N=u[P]||[];u[P]=N,N.push(p)}A(u,function(_){return _.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ms(o,u,p){return p&&p.internalChannelParams&&p.internalChannelParams[o]||u}function Yd(o){this.Aa=0,this.i=[],this.j=new ks,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Ms("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Ms("baseRetryDelayMs",5e3,o),this.cb=Ms("retryDelaySeedMs",1e4,o),this.Wa=Ms("forwardChannelMaxRetries",2,o),this.wa=Ms("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new Nd(o&&o.concurrentRequestLimit),this.Da=new Ty,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Yd.prototype,n.la=8,n.G=1,n.connect=function(o,u,p,_){De(0),this.W=o,this.H=u||{},p&&_!==void 0&&(this.H.OSID=p,this.H.OAID=_),this.F=this.X,this.I=oh(this,null,this.W),ei(this)};function ya(o){if(Xd(o),o.G==3){var u=o.U++,p=ut(o.I);if(oe(p,"SID",o.K),oe(p,"RID",u),oe(p,"TYPE","terminate"),Fs(o,p),u=new xt(o,o.j,u),u.L=2,u.v=Jr(ut(p)),p=!1,c.navigator&&c.navigator.sendBeacon)try{p=c.navigator.sendBeacon(u.v.toString(),"")}catch{}!p&&c.Image&&(new Image().src=u.v,p=!0),p||(u.g=ah(u.j,null),u.g.ea(u.v)),u.F=Date.now(),Wr(u)}ih(o)}function Zr(o){o.g&&(va(o),o.g.cancel(),o.g=null)}function Xd(o){Zr(o),o.u&&(c.clearTimeout(o.u),o.u=null),ti(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function ei(o){if(!Dd(o.h)&&!o.s){o.s=!0;var u=o.Ga;Jt||lt(),Ue||(Jt(),Ue=!0),Xe.add(u,o),o.B=0}}function Py(o,u){return $d(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=u.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Ps(y(o.Ga,o,u),rh(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;let P=new xt(this,this.j,o),N=this.o;if(this.S&&(N?(N=b(N),S(N,this.S)):N=this.S),this.m!==null||this.O||(P.H=N,N=null),this.P)e:{for(var u=0,p=0;p<this.i.length;p++){t:{var _=this.i[p];if("__data__"in _.map&&(_=_.map.__data__,typeof _=="string")){_=_.length;break t}_=void 0}if(_===void 0)break;if(u+=_,4096<u){u=p;break e}if(u===4096||p===this.i.length-1){u=p+1;break e}}u=1e3}else u=1e3;u=eh(this,P,u),p=ut(this.I),oe(p,"RID",o),oe(p,"CVER",22),this.D&&oe(p,"X-HTTP-Session-Id",this.D),Fs(this,p),N&&(this.O?u="headers="+encodeURIComponent(String(Hd(N)))+"&"+u:this.m&&ga(p,this.m,N)),ma(this.h,P),this.Ua&&oe(p,"TYPE","init"),this.P?(oe(p,"$req",u),oe(p,"SID","null"),P.T=!0,da(P,p,null)):da(P,p,u),this.G=2}}else this.G==3&&(o?Zd(this,o):this.i.length==0||Dd(this.h)||Zd(this))};function Zd(o,u){var p;u?p=u.l:p=o.U++;let _=ut(o.I);oe(_,"SID",o.K),oe(_,"RID",p),oe(_,"AID",o.T),Fs(o,_),o.m&&o.o&&ga(_,o.m,o.o),p=new xt(o,o.j,p,o.B+1),o.m===null&&(p.H=o.o),u&&(o.i=u.D.concat(o.i)),u=eh(o,p,1e3),p.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),ma(o.h,p),da(p,_,u)}function Fs(o,u){o.H&&G(o.H,function(p,_){oe(u,_,p)}),o.l&&Vd({},function(p,_){oe(u,_,p)})}function eh(o,u,p){p=Math.min(o.i.length,p);var _=o.l?y(o.l.Na,o.l,o):null;e:{var P=o.i;let N=-1;for(;;){let F=["count="+p];N==-1?0<p?(N=P[0].g,F.push("ofs="+N)):N=0:F.push("ofs="+N);let ie=!0;for(let Ie=0;Ie<p;Ie++){let se=P[Ie].g,Se=P[Ie].map;if(se-=N,0>se)N=Math.max(0,P[Ie].g-100),ie=!1;else try{Ay(Se,F,"req"+se+"_")}catch{_&&_(Se)}}if(ie){_=F.join("&");break e}}}return o=o.i.splice(0,p),u.D=o,_}function th(o){if(!o.g&&!o.u){o.Y=1;var u=o.Fa;Jt||lt(),Ue||(Jt(),Ue=!0),Xe.add(u,o),o.v=0}}function _a(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Ps(y(o.Fa,o),rh(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,nh(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Ps(y(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,De(10),Zr(this),nh(this))};function va(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function nh(o){o.g=new xt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var u=ut(o.qa);oe(u,"RID","rpc"),oe(u,"SID",o.K),oe(u,"AID",o.T),oe(u,"CI",o.F?"0":"1"),!o.F&&o.ja&&oe(u,"TO",o.ja),oe(u,"TYPE","xmlhttp"),Fs(o,u),o.m&&o.o&&ga(u,o.m,o.o),o.L&&(o.g.I=o.L);var p=o.g;o=o.ia,p.L=1,p.v=Jr(ut(u)),p.m=null,p.P=!0,Pd(p,o)}n.Za=function(){this.C!=null&&(this.C=null,Zr(this),_a(this),De(19))};function ti(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function sh(o,u){var p=null;if(o.g==u){ti(o),va(o),o.g=null;var _=2}else if(fa(o.h,u))p=u.D,Od(o.h,u),_=1;else return;if(o.G!=0){if(u.o)if(_==1){p=u.m?u.m.length:0,u=Date.now()-u.F;var P=o.B;_=qr(),Ne(_,new Ad(_,p)),ei(o)}else th(o);else if(P=u.s,P==3||P==0&&0<u.X||!(_==1&&Py(o,u)||_==2&&_a(o)))switch(p&&0<p.length&&(u=o.h,u.i=u.i.concat(p)),P){case 1:en(o,5);break;case 4:en(o,10);break;case 3:en(o,6);break;default:en(o,2)}}}function rh(o,u){let p=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(p*=2),p*u}function en(o,u){if(o.j.info("Error code "+u),u==2){var p=y(o.fb,o),_=o.Xa;let P=!_;_=new Zt(_||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Kr(_,"https"),Jr(_),P?Iy(_.toString(),p):Ey(_.toString(),p)}else De(2);o.G=0,o.l&&o.l.sa(u),ih(o),Xd(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),De(2)):(this.j.info("Failed to ping google.com"),De(1))};function ih(o){if(o.G=0,o.ka=[],o.l){let u=Ld(o.h);(u.length!=0||o.i.length!=0)&&(R(o.ka,u),R(o.ka,o.i),o.h.i.length=0,T(o.i),o.i.length=0),o.l.ra()}}function oh(o,u,p){var _=p instanceof Zt?ut(p):new Zt(p);if(_.g!="")u&&(_.g=u+"."+_.g),Qr(_,_.s);else{var P=c.location;_=P.protocol,u=u?u+"."+P.hostname:P.hostname,P=+P.port;var N=new Zt(null);_&&Kr(N,_),u&&(N.g=u),P&&Qr(N,P),p&&(N.l=p),_=N}return p=o.D,u=o.ya,p&&u&&oe(_,p,u),oe(_,"VER",o.la),Fs(o,_),_}function ah(o,u,p){if(u&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return u=o.Ca&&!o.pa?new ue(new Os({eb:p})):new ue(o.pa),u.Ha(o.J),u}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function ch(){}n=ch.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function ni(){}ni.prototype.g=function(o,u){return new Oe(o,u)};function Oe(o,u){Ae.call(this),this.g=new Yd(u),this.l=o,this.h=u&&u.messageUrlParams||null,o=u&&u.messageHeaders||null,u&&u.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=u&&u.initMessageHeaders||null,u&&u.messageContentType&&(o?o["X-WebChannel-Content-Type"]=u.messageContentType:o={"X-WebChannel-Content-Type":u.messageContentType}),u&&u.va&&(o?o["X-WebChannel-Client-Profile"]=u.va:o={"X-WebChannel-Client-Profile":u.va}),this.g.S=o,(o=u&&u.Sb)&&!D(o)&&(this.g.m=o),this.v=u&&u.supportsCrossDomainXhr||!1,this.u=u&&u.sendRawJson||!1,(u=u&&u.httpSessionIdParam)&&!D(u)&&(this.g.D=u,o=this.h,o!==null&&u in o&&(o=this.h,u in o&&delete o[u])),this.j=new On(this)}w(Oe,Ae),Oe.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Oe.prototype.close=function(){ya(this.g)},Oe.prototype.o=function(o){var u=this.g;if(typeof o=="string"){var p={};p.__data__=o,o=p}else this.u&&(p={},p.__data__=ia(o),o=p);u.i.push(new hy(u.Ya++,o)),u.G==3&&ei(u)},Oe.prototype.N=function(){this.g.l=null,delete this.j,ya(this.g),delete this.g,Oe.aa.N.call(this)};function lh(o){aa.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var u=o.__sm__;if(u){e:{for(let p in u){o=p;break e}o=void 0}(this.i=o)&&(o=this.i,u=u!==null&&o in u?u[o]:void 0),this.data=u}else this.data=o}w(lh,aa);function uh(){ca.call(this),this.status=1}w(uh,ca);function On(o){this.g=o}w(On,ch),On.prototype.ua=function(){Ne(this.g,"a")},On.prototype.ta=function(o){Ne(this.g,new lh(o))},On.prototype.sa=function(o){Ne(this.g,new uh)},On.prototype.ra=function(){Ne(this.g,"b")},ni.prototype.createWebChannel=ni.prototype.g,Oe.prototype.send=Oe.prototype.o,Oe.prototype.open=Oe.prototype.m,Oe.prototype.close=Oe.prototype.close,Rc=yt.createWebChannelTransport=function(){return new ni},xc=yt.getStatEventTarget=function(){return qr()},Sc=yt.Event=Yt,Ki=yt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Hr.NO_ERROR=0,Hr.TIMEOUT=8,Hr.HTTP_ERROR=6,ar=yt.ErrorCode=Hr,Sd.COMPLETE="complete",Ac=yt.EventType=Sd,wd.EventType=xs,xs.OPEN="a",xs.CLOSE="b",xs.ERROR="c",xs.MESSAGE="d",Ae.prototype.listen=Ae.prototype.K,jn=yt.WebChannel=wd,Ub=yt.FetchXmlHttpFactory=Os,ue.prototype.listenOnce=ue.prototype.L,ue.prototype.getLastError=ue.prototype.Ka,ue.prototype.getLastErrorCode=ue.prototype.Ba,ue.prototype.getStatus=ue.prototype.Z,ue.prototype.getResponseJson=ue.prototype.Oa,ue.prototype.getResponseText=ue.prototype.oa,ue.prototype.send=ue.prototype.ea,ue.prototype.setWithCredentials=ue.prototype.Ha,Tc=yt.XhrIo=ue}).apply(typeof Wi<"u"?Wi:typeof self<"u"?self:typeof window<"u"?window:{});var jp="@firebase/firestore",zp="4.8.0";var be=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};be.UNAUTHENTICATED=new be(null),be.GOOGLE_CREDENTIALS=new be("google-credentials-uid"),be.FIRST_PARTY=new be("first-party-uid"),be.MOCK_USER=new be("mock-user");var ps="11.10.0";var gn=new Ct("@firebase/firestore");function zn(){return gn.logLevel}function B(n,...e){if(gn.logLevel<=ee.DEBUG){let t=e.map(_u);gn.debug(`Firestore (${ps}): ${n}`,...t)}}function bt(n,...e){if(gn.logLevel<=ee.ERROR){let t=e.map(_u);gn.error(`Firestore (${ps}): ${n}`,...t)}}function jt(n,...e){if(gn.logLevel<=ee.WARN){let t=e.map(_u);gn.warn(`Firestore (${ps}): ${n}`,...t)}}function _u(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function W(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,Vf(n,s,t)}function Vf(n,e,t){let s=`FIRESTORE (${ps}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw bt(s),new Error(s)}function re(n,e,t,s){let r="Unexpected state";typeof t=="string"?r=t:s=t,n||Vf(e,r,s)}function Q(n,e){return n}var $={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},U=class extends Le{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var _t=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};var to=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Dc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(be.UNAUTHENTICATED)))}shutdown(){}},$c=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Oc=class{constructor(e){this.t=e,this.currentUser=be.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){re(this.o===void 0,42304);let s=this.i,r=l=>this.i!==s?(s=this.i,t(l)):Promise.resolve(),i=new _t;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new _t,e.enqueueRetryable((()=>r(this.currentUser)))};let a=()=>{let l=i;e.enqueueRetryable((async()=>{await l.promise,await r(this.currentUser)}))},c=l=>{B("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){let l=this.t.getImmediate({optional:!0});l?c(l):(B("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new _t)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?(B("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(re(typeof s.accessToken=="string",31837,{l:s}),new to(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return re(e===null||typeof e=="string",2055,{h:e}),new be(e)}},Lc=class{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=be.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Vc=class{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new Lc(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(be.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},no=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Mc=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ve(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){re(this.o===void 0,3512);let s=i=>{i.error!=null&&B("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);let a=i.token!==this.m;return this.m=i.token,B("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>s(i)))};let r=i=>{B("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){let i=this.V.getImmediate({optional:!0});i?r(i):B("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new no(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(re(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new no(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function Bb(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}function Mf(){return new TextEncoder}var pr=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),s="";for(;s.length<20;){let r=Bb(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<t&&(s+=e.charAt(r[i]%62))}return s}};function X(n,e){return n<e?-1:n>e?1:0}function Fc(n,e){let t=0;for(;t<n.length&&t<e.length;){let s=n.codePointAt(t),r=e.codePointAt(t);if(s!==r){if(s<128&&r<128)return X(s,r);{let i=Mf(),a=jb(i.encode(qp(n,t)),i.encode(qp(e,t)));return a!==0?a:X(s,r)}}t+=s>65535?2:1}return X(n.length,e.length)}function qp(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function jb(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return X(n[t],e[t]);return X(n.length,e.length)}function Yn(n,e,t){return n.length===e.length&&n.every(((s,r)=>t(s,e[r])))}var Hp="__name__",so=class n{constructor(e,t,s){t===void 0?t=0:t>e.length&&W(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&W(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let s=Math.min(e.length,t.length);for(let r=0;r<s;r++){let i=n.compareSegments(e.get(r),t.get(r));if(i!==0)return i}return X(e.length,t.length)}static compareSegments(e,t){let s=n.isNumericId(e),r=n.isNumericId(t);return s&&!r?-1:!s&&r?1:s&&r?n.extractNumericId(e).compare(n.extractNumericId(t)):Fc(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return gt.fromString(e.substring(4,e.length-2))}},ce=class n extends so{construct(e,t,s){return new n(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let s of e){if(s.indexOf("//")>=0)throw new U($.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((r=>r.length>0)))}return new n(t)}static emptyPath(){return new n([])}},zb=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Fe=class n extends so{construct(e,t,s){return new n(e,t,s)}static isValidIdentifier(e){return zb.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Hp}static keyField(){return new n([Hp])}static fromServerFormat(e){let t=[],s="",r=0,i=()=>{if(s.length===0)throw new U($.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""},a=!1;for(;r<e.length;){let c=e[r];if(c==="\\"){if(r+1===e.length)throw new U($.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let l=e[r+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new U($.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=l,r+=2}else c==="`"?(a=!a,r++):c!=="."||a?(s+=c,r++):(i(),r++)}if(i(),a)throw new U($.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var H=class n{constructor(e){this.path=e}static fromPath(e){return new n(ce.fromString(e))}static fromName(e){return new n(ce.fromString(e).popFirst(5))}static empty(){return new n(ce.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ce.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ce.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ce(e.slice()))}};function Ff(n,e,t){if(!t)throw new U($.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function qb(n,e,t,s){if(e===!0&&s===!0)throw new U($.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Gp(n){if(!H.isDocumentKey(n))throw new U($.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Wp(n){if(H.isDocumentKey(n))throw new U($.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Uf(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Oo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":W(12329,{type:typeof n})}function Vt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new U($.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Oo(n);throw new U($.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function ge(n,e){let t={typeString:n};return e&&(t.value=e),t}function Sr(n,e){if(!Uf(n))throw new U($.INVALID_ARGUMENT,"JSON must be an object");let t;for(let s in e)if(e[s]){let r=e[s].typeString,i="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}let a=n[s];if(r&&typeof a!==r){t=`JSON field '${s}' must be a ${r}.`;break}if(i!==void 0&&a!==i.value){t=`Expected '${s}' field to equal '${i.value}'`;break}}if(t)throw new U($.INVALID_ARGUMENT,t);return!0}var Kp=-62135596800,Qp=1e6,ye=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*Qp);return new n(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new U($.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new U($.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Kp)throw new U($.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new U($.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Qp}_compareTo(e){return this.seconds===e.seconds?X(this.nanoseconds,e.nanoseconds):X(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Sr(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Kp;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};ye._jsonSchemaVersion="firestore/timestamp/1.0",ye._jsonSchema={type:ge("string",ye._jsonSchemaVersion),seconds:ge("number"),nanoseconds:ge("number")};var J=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new ye(0,0))}static max(){return new n(new ye(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var fr=-1,Uc=class{constructor(e,t,s,r){this.indexId=e,this.collectionGroup=t,this.fields=s,this.indexState=r}};Uc.UNKNOWN_ID=-1;function Hb(n,e){let t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,r=J.fromTimestamp(s===1e9?new ye(t+1,0):new ye(t,s));return new yn(r,H.empty(),e)}function Gb(n){return new yn(n.readTime,n.key,fr)}var yn=class n{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new n(J.min(),H.empty(),fr)}static max(){return new n(J.max(),H.empty(),fr)}};function Wb(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=H.comparator(n.documentKey,e.documentKey),t!==0?t:X(n.largestBatchId,e.largestBatchId))}var Kb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Bc=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};async function fs(n){if(n.code!==$.FAILED_PRECONDITION||n.message!==Kb)throw n;B("LocalStore","Unexpectedly lost primary lease")}var L=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&W(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(t,i).next(s,r)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,s)=>{t(e)}))}static reject(e){return new n(((t,s)=>{s(e)}))}static waitFor(e){return new n(((t,s)=>{let r=0,i=0,a=!1;e.forEach((c=>{++r,c.next((()=>{++i,a&&i===r&&t()}),(l=>s(l)))})),a=!0,i===r&&t()}))}static or(e){let t=n.resolve(!1);for(let s of e)t=t.next((r=>r?n.resolve(r):s()));return t}static forEach(e,t){let s=[];return e.forEach(((r,i)=>{s.push(t.call(this,r,i))})),this.waitFor(s)}static mapArray(e,t){return new n(((s,r)=>{let i=e.length,a=new Array(i),c=0;for(let l=0;l<i;l++){let d=l;t(e[d]).next((h=>{a[d]=h,++c,c===i&&s(a)}),(h=>r(h)))}}))}static doWhile(e,t){return new n(((s,r)=>{let i=()=>{e()===!0?t().next((()=>{i()}),r):s()};i()}))}};function Qb(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ms(n){return n.name==="IndexedDbTransactionError"}var Xn=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};Xn.ue=-1;var vu=-1;function Lo(n){return n==null}function mr(n){return n===0&&1/n==-1/0}function Jb(n){return typeof n=="number"&&Number.isInteger(n)&&!mr(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var Bf="";function Yb(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Jp(e)),e=Xb(n.get(t),e);return Jp(e)}function Xb(n,e){let t=e,s=n.length;for(let r=0;r<s;r++){let i=n.charAt(r);switch(i){case"\0":t+="";break;case Bf:t+="";break;default:t+=i}}return t}function Jp(n){return n+Bf+""}var Zb="remoteDocuments",jf="owner";var zf="mutationQueues";var qf="mutations";var Hf="documentMutations",ew="remoteDocumentsV14";var Gf="remoteDocumentGlobal";var Wf="targets";var Kf="targetDocuments";var Qf="targetGlobal",Jf="collectionParents";var Yf="clientMetadata";var Xf="bundles";var Zf="namedQueries";var tw="indexConfiguration";var nw="indexState";var sw="indexEntries";var em="documentOverlays";var rw="globals";var iw=[zf,qf,Hf,Zb,Wf,jf,Qf,Kf,Yf,Gf,Jf,Xf,Zf],mT=[...iw,em],ow=[zf,qf,Hf,ew,Wf,jf,Qf,Kf,Yf,Gf,Jf,Xf,Zf,em],aw=ow,cw=[...aw,tw,nw,sw];var gT=[...cw,rw];function Yp(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Wt(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function tm(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var de=class n{constructor(e,t){this.comparator=e,this.root=t||st.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,st.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,st.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){let r=this.comparator(e,s.key);if(r===0)return t+s.left.size;r<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){let e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Wn(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Wn(this.root,e,this.comparator,!1)}getReverseIterator(){return new Wn(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Wn(this.root,e,this.comparator,!0)}},Wn=class{constructor(e,t,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?s(e.key,t):1,t&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},st=class n{constructor(e,t,s,r,i){this.key=e,this.value=t,this.color=s??n.RED,this.left=r??n.EMPTY,this.right=i??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,r,i){return new n(e??this.key,t??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let r=this,i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,s),null):i===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return n.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw W(43730,{key:this.key,value:this.value});if(this.right.isRed())throw W(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw W(27949);return e+(this.isRed()?0:1)}};st.EMPTY=null,st.RED=!0,st.BLACK=!1;st.EMPTY=new class{constructor(){this.size=0}get key(){throw W(57766)}get value(){throw W(16141)}get color(){throw W(16727)}get left(){throw W(29726)}get right(){throw W(36894)}copy(e,t,s,r,i){return this}insert(e,t,s){return new st(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var we=class n{constructor(e){this.comparator=e,this.data=new de(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){let s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){let r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new ro(this.data.getIterator())}getIteratorFrom(e){return new ro(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){let r=t.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},ro=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var qe=class n{constructor(e){this.fields=e,e.sort(Fe.comparator)}static empty(){return new n([])}unionWith(e){let t=new we(Fe.comparator);for(let s of this.fields)t=t.add(s);for(let s of e)t=t.add(s);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Yn(this.fields,e.fields,((t,s)=>t.isEqual(s)))}};var io=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var ke=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new io("Invalid base64 string: "+i):i}})(e);return new n(t)}static fromUint8Array(e){let t=(function(r){let i="";for(let a=0;a<r.length;++a)i+=String.fromCharCode(r[a]);return i})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let s=new Uint8Array(t.length);for(let r=0;r<t.length;r++)s[r]=t.charCodeAt(r);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return X(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};ke.EMPTY_BYTE_STRING=new ke("");var lw=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function wt(n){if(re(!!n,39018),typeof n=="string"){let e=0,t=lw.exec(n);if(re(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}let s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:ae(n.seconds),nanos:ae(n.nanos)}}function ae(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function It(n){return typeof n=="string"?ke.fromBase64String(n):ke.fromUint8Array(n)}var nm="server_timestamp",sm="__type__",rm="__previous_value__",im="__local_write_time__";function bu(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[sm])===null||t===void 0?void 0:t.stringValue)===nm}function Vo(n){let e=n.mapValue.fields[rm];return bu(e)?Vo(e):e}function gr(n){let e=wt(n.mapValue.fields[im].timestampValue);return new ye(e.seconds,e.nanos)}var jc=class{constructor(e,t,s,r,i,a,c,l,d,h){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=d,this.isUsingEmulator=h}},oo="(default)",ao=class n{constructor(e,t){this.projectId=e,this.database=t||oo}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===oo}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var wu="__type__",om="__max__",Qi={mapValue:{fields:{__type__:{stringValue:om}}}},Iu="__vector__",Zn="value";function zt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?bu(n)?4:cm(n)?9007199254740991:am(n)?10:11:W(28295,{value:n})}function ot(n,e){if(n===e)return!0;let t=zt(n);if(t!==zt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return gr(n).isEqual(gr(e));case 3:return(function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;let a=wt(r.timestampValue),c=wt(i.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(r,i){return It(r.bytesValue).isEqual(It(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(r,i){return ae(r.geoPointValue.latitude)===ae(i.geoPointValue.latitude)&&ae(r.geoPointValue.longitude)===ae(i.geoPointValue.longitude)})(n,e);case 2:return(function(r,i){if("integerValue"in r&&"integerValue"in i)return ae(r.integerValue)===ae(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){let a=ae(r.doubleValue),c=ae(i.doubleValue);return a===c?mr(a)===mr(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return Yn(n.arrayValue.values||[],e.arrayValue.values||[],ot);case 10:case 11:return(function(r,i){let a=r.mapValue.fields||{},c=i.mapValue.fields||{};if(Yp(a)!==Yp(c))return!1;for(let l in a)if(a.hasOwnProperty(l)&&(c[l]===void 0||!ot(a[l],c[l])))return!1;return!0})(n,e);default:return W(52216,{left:n})}}function yr(n,e){return(n.values||[]).find((t=>ot(t,e)))!==void 0}function es(n,e){if(n===e)return 0;let t=zt(n),s=zt(e);if(t!==s)return X(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return X(n.booleanValue,e.booleanValue);case 2:return(function(i,a){let c=ae(i.integerValue||i.doubleValue),l=ae(a.integerValue||a.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return Xp(n.timestampValue,e.timestampValue);case 4:return Xp(gr(n),gr(e));case 5:return Fc(n.stringValue,e.stringValue);case 6:return(function(i,a){let c=It(i),l=It(a);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(i,a){let c=i.split("/"),l=a.split("/");for(let d=0;d<c.length&&d<l.length;d++){let h=X(c[d],l[d]);if(h!==0)return h}return X(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,a){let c=X(ae(i.latitude),ae(a.latitude));return c!==0?c:X(ae(i.longitude),ae(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Zp(n.arrayValue,e.arrayValue);case 10:return(function(i,a){var c,l,d,h;let g=i.fields||{},y=a.fields||{},v=(c=g[Zn])===null||c===void 0?void 0:c.arrayValue,w=(l=y[Zn])===null||l===void 0?void 0:l.arrayValue,T=X(((d=v?.values)===null||d===void 0?void 0:d.length)||0,((h=w?.values)===null||h===void 0?void 0:h.length)||0);return T!==0?T:Zp(v,w)})(n.mapValue,e.mapValue);case 11:return(function(i,a){if(i===Qi.mapValue&&a===Qi.mapValue)return 0;if(i===Qi.mapValue)return 1;if(a===Qi.mapValue)return-1;let c=i.fields||{},l=Object.keys(c),d=a.fields||{},h=Object.keys(d);l.sort(),h.sort();for(let g=0;g<l.length&&g<h.length;++g){let y=Fc(l[g],h[g]);if(y!==0)return y;let v=es(c[l[g]],d[h[g]]);if(v!==0)return v}return X(l.length,h.length)})(n.mapValue,e.mapValue);default:throw W(23264,{le:t})}}function Xp(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return X(n,e);let t=wt(n),s=wt(e),r=X(t.seconds,s.seconds);return r!==0?r:X(t.nanos,s.nanos)}function Zp(n,e){let t=n.values||[],s=e.values||[];for(let r=0;r<t.length&&r<s.length;++r){let i=es(t[r],s[r]);if(i)return i}return X(t.length,s.length)}function ts(n){return zc(n)}function zc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let s=wt(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return It(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return H.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",r=!0;for(let i of t.values||[])r?r=!1:s+=",",s+=zc(i);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){let s=Object.keys(t.fields||{}).sort(),r="{",i=!0;for(let a of s)i?i=!1:r+=",",r+=`${a}:${zc(t.fields[a])}`;return r+"}"})(n.mapValue):W(61005,{value:n})}function Xi(n){switch(zt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Vo(n);return e?16+Xi(e):16;case 5:return 2*n.stringValue.length;case 6:return It(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((r,i)=>r+Xi(i)),0)})(n.arrayValue);case 10:case 11:return(function(s){let r=0;return Wt(s.fields,((i,a)=>{r+=i.length+Xi(a)})),r})(n.mapValue);default:throw W(13486,{value:n})}}function ef(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function qc(n){return!!n&&"integerValue"in n}function Eu(n){return!!n&&"arrayValue"in n}function tf(n){return!!n&&"nullValue"in n}function nf(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Zi(n){return!!n&&"mapValue"in n}function am(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[wu])===null||t===void 0?void 0:t.stringValue)===Iu}function lr(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return Wt(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=lr(s))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=lr(n.arrayValue.values[t]);return e}return Object.assign({},n)}function cm(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===om}var _T={mapValue:{fields:{[wu]:{stringValue:Iu},[Zn]:{arrayValue:{}}}}};var Me=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!Zi(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=lr(t)}setAll(e){let t=Fe.emptyPath(),s={},r=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let l=this.getFieldsMap(t);this.applyChanges(l,s,r),s={},r=[],t=c.popLast()}a?s[c.lastSegment()]=lr(a):r.push(c.lastSegment())}));let i=this.getFieldsMap(t);this.applyChanges(i,s,r)}delete(e){let t=this.field(e.popLast());Zi(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return ot(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=t.mapValue.fields[e.get(s)];Zi(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,s){Wt(t,((r,i)=>e[r]=i));for(let r of s)delete e[r]}clone(){return new n(lr(this.value))}};function lm(n){let e=[];return Wt(n.fields,((t,s)=>{let r=new Fe([t]);if(Zi(s)){let i=lm(s.mapValue).fields;if(i.length===0)e.push(r);else for(let a of i)e.push(r.child(a))}else e.push(r)})),new qe(e)}var Je=class n{constructor(e,t,s,r,i,a,c){this.key=e,this.documentType=t,this.version=s,this.readTime=r,this.createTime=i,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,J.min(),J.min(),J.min(),Me.empty(),0)}static newFoundDocument(e,t,s,r){return new n(e,1,t,J.min(),s,r,0)}static newNoDocument(e,t){return new n(e,2,t,J.min(),J.min(),Me.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,J.min(),J.min(),Me.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(J.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Me.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Me.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=J.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var ns=class{constructor(e,t){this.position=e,this.inclusive=t}};function sf(n,e,t){let s=0;for(let r=0;r<n.position.length;r++){let i=e[r],a=n.position[r];if(i.field.isKeyField()?s=H.comparator(H.fromName(a.referenceValue),t.key):s=es(a,t.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function rf(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!ot(n.position[t],e.position[t]))return!1;return!0}var ss=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function uw(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var co=class{},me=class n extends co{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new Gc(e,t,s):t==="array-contains"?new Qc(e,s):t==="in"?new Jc(e,s):t==="not-in"?new Yc(e,s):t==="array-contains-any"?new Xc(e,s):new n(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new Wc(e,s):new Kc(e,s)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(es(t,this.value)):t!==null&&zt(this.value)===zt(t)&&this.matchesComparison(es(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return W(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Ye=class n extends co{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return um(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function um(n){return n.op==="and"}function dm(n){return dw(n)&&um(n)}function dw(n){for(let e of n.filters)if(e instanceof Ye)return!1;return!0}function Hc(n){if(n instanceof me)return n.field.canonicalString()+n.op.toString()+ts(n.value);if(dm(n))return n.filters.map((e=>Hc(e))).join(",");{let e=n.filters.map((t=>Hc(t))).join(",");return`${n.op}(${e})`}}function hm(n,e){return n instanceof me?(function(s,r){return r instanceof me&&s.op===r.op&&s.field.isEqual(r.field)&&ot(s.value,r.value)})(n,e):n instanceof Ye?(function(s,r){return r instanceof Ye&&s.op===r.op&&s.filters.length===r.filters.length?s.filters.reduce(((i,a,c)=>i&&hm(a,r.filters[c])),!0):!1})(n,e):void W(19439)}function pm(n){return n instanceof me?(function(t){return`${t.field.canonicalString()} ${t.op} ${ts(t.value)}`})(n):n instanceof Ye?(function(t){return t.op.toString()+" {"+t.getFilters().map(pm).join(" ,")+"}"})(n):"Filter"}var Gc=class extends me{constructor(e,t,s){super(e,t,s),this.key=H.fromName(s.referenceValue)}matches(e){let t=H.comparator(e.key,this.key);return this.matchesComparison(t)}},Wc=class extends me{constructor(e,t){super(e,"in",t),this.keys=fm("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},Kc=class extends me{constructor(e,t){super(e,"not-in",t),this.keys=fm("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function fm(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>H.fromName(s.referenceValue)))}var Qc=class extends me{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Eu(t)&&yr(t.arrayValue,this.value)}},Jc=class extends me{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&yr(this.value.arrayValue,t)}},Yc=class extends me{constructor(e,t){super(e,"not-in",t)}matches(e){if(yr(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!yr(this.value.arrayValue,t)}},Xc=class extends me{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Eu(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>yr(this.value.arrayValue,s)))}};var Zc=class{constructor(e,t=null,s=[],r=[],i=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=a,this.endAt=c,this.Pe=null}};function of(n,e=null,t=[],s=[],r=null,i=null,a=null){return new Zc(n,e,t,s,r,i,a)}function Tu(n){let e=Q(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>Hc(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(i){return i.field.canonicalString()+i.dir})(s))).join(","),Lo(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>ts(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>ts(s))).join(",")),e.Pe=t}return e.Pe}function Au(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!uw(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!hm(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!rf(n.startAt,e.startAt)&&rf(n.endAt,e.endAt)}function el(n){return H.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var _n=class{constructor(e,t=null,s=[],r=[],i=null,a="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=a,this.startAt=c,this.endAt=l,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function hw(n,e,t,s,r,i,a,c){return new _n(n,e,t,s,r,i,a,c)}function Su(n){return new _n(n)}function af(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function mm(n){return n.collectionGroup!==null}function ur(n){let e=Q(n);if(e.Te===null){e.Te=[];let t=new Set;for(let i of e.explicitOrderBy)e.Te.push(i),t.add(i.field.canonicalString());let s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new we(Fe.comparator);return a.filters.forEach((l=>{l.getFlattenedFilters().forEach((d=>{d.isInequality()&&(c=c.add(d.field))}))})),c})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.Te.push(new ss(i,s))})),t.has(Fe.keyField().canonicalString())||e.Te.push(new ss(Fe.keyField(),s))}return e.Te}function rt(n){let e=Q(n);return e.Ie||(e.Ie=pw(e,ur(n))),e.Ie}function pw(n,e){if(n.limitType==="F")return of(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((r=>{let i=r.dir==="desc"?"asc":"desc";return new ss(r.field,i)}));let t=n.endAt?new ns(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new ns(n.startAt.position,n.startAt.inclusive):null;return of(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function tl(n,e){let t=n.filters.concat([e]);return new _n(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function nl(n,e,t){return new _n(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Mo(n,e){return Au(rt(n),rt(e))&&n.limitType===e.limitType}function gm(n){return`${Tu(rt(n))}|lt:${n.limitType}`}function qn(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((r=>pm(r))).join(", ")}]`),Lo(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((r=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(r))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((r=>ts(r))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((r=>ts(r))).join(",")),`Target(${s})`})(rt(n))}; limitType=${n.limitType})`}function Fo(n,e){return e.isFoundDocument()&&(function(s,r){let i=r.key.path;return s.collectionGroup!==null?r.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(i):H.isDocumentKey(s.path)?s.path.isEqual(i):s.path.isImmediateParentOf(i)})(n,e)&&(function(s,r){for(let i of ur(s))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(s,r){for(let i of s.filters)if(!i.matches(r))return!1;return!0})(n,e)&&(function(s,r){return!(s.startAt&&!(function(a,c,l){let d=sf(a,c,l);return a.inclusive?d<=0:d<0})(s.startAt,ur(s),r)||s.endAt&&!(function(a,c,l){let d=sf(a,c,l);return a.inclusive?d>=0:d>0})(s.endAt,ur(s),r))})(n,e)}function fw(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function ym(n){return(e,t)=>{let s=!1;for(let r of ur(n)){let i=mw(r,e,t);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function mw(n,e,t){let s=n.field.isKeyField()?H.comparator(e.key,t.key):(function(i,a,c){let l=a.data.field(i),d=c.data.field(i);return l!==null&&d!==null?es(l,d):W(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return W(19790,{direction:n.dir})}}var Et=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(let[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[t]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){Wt(this.inner,((t,s)=>{for(let[r,i]of s)e(r,i)}))}isEmpty(){return tm(this.inner)}size(){return this.innerSize}};var gw=new de(H.comparator);function Tt(){return gw}var _m=new de(H.comparator);function cr(...n){let e=_m;for(let t of n)e=e.insert(t.key,t);return e}function vm(n){let e=_m;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function hn(){return dr()}function bm(){return dr()}function dr(){return new Et((n=>n.toString()),((n,e)=>n.isEqual(e)))}var yw=new de(H.comparator),_w=new we(H.comparator);function te(...n){let e=_w;for(let t of n)e=e.add(t);return e}var vw=new we(X);function bw(){return vw}function xu(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:mr(e)?"-0":e}}function wm(n){return{integerValue:""+n}}function ww(n,e){return Jb(e)?wm(e):xu(n,e)}var rs=class{constructor(){this._=void 0}};function Iw(n,e,t){return n instanceof is?(function(r,i){let a={fields:{[sm]:{stringValue:nm},[im]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&bu(i)&&(i=Vo(i)),i&&(a.fields[rm]=i),{mapValue:a}})(t,e):n instanceof vn?Em(n,e):n instanceof bn?Tm(n,e):(function(r,i){let a=Im(r,i),c=cf(a)+cf(r.Ee);return qc(a)&&qc(r.Ee)?wm(c):xu(r.serializer,c)})(n,e)}function Ew(n,e,t){return n instanceof vn?Em(n,e):n instanceof bn?Tm(n,e):t}function Im(n,e){return n instanceof os?(function(s){return qc(s)||(function(i){return!!i&&"doubleValue"in i})(s)})(e)?e:{integerValue:0}:null}var is=class extends rs{},vn=class extends rs{constructor(e){super(),this.elements=e}};function Em(n,e){let t=Am(e);for(let s of n.elements)t.some((r=>ot(r,s)))||t.push(s);return{arrayValue:{values:t}}}var bn=class extends rs{constructor(e){super(),this.elements=e}};function Tm(n,e){let t=Am(e);for(let s of n.elements)t=t.filter((r=>!ot(r,s)));return{arrayValue:{values:t}}}var os=class extends rs{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function cf(n){return ae(n.integerValue||n.doubleValue)}function Am(n){return Eu(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function Tw(n,e){return n.field.isEqual(e.field)&&(function(s,r){return s instanceof vn&&r instanceof vn||s instanceof bn&&r instanceof bn?Yn(s.elements,r.elements,ot):s instanceof os&&r instanceof os?ot(s.Ee,r.Ee):s instanceof is&&r instanceof is})(n.transform,e.transform)}var sl=class{constructor(e,t){this.version=e,this.transformResults=t}},vt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function eo(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var as=class{};function Sm(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new _r(n.key,vt.none()):new wn(n.key,n.data,vt.none());{let t=n.data,s=Me.empty(),r=new we(Fe.comparator);for(let i of e.fields)if(!r.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?s.delete(i):s.set(i,a),r=r.add(i)}return new at(n.key,s,new qe(r.toArray()),vt.none())}}function Aw(n,e,t){n instanceof wn?(function(r,i,a){let c=r.value.clone(),l=uf(r.fieldTransforms,i,a.transformResults);c.setAll(l),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof at?(function(r,i,a){if(!eo(r.precondition,i))return void i.convertToUnknownDocument(a.version);let c=uf(r.fieldTransforms,i,a.transformResults),l=i.data;l.setAll(xm(r)),l.setAll(c),i.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):(function(r,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function hr(n,e,t,s){return n instanceof wn?(function(i,a,c,l){if(!eo(i.precondition,a))return c;let d=i.value.clone(),h=df(i.fieldTransforms,l,a);return d.setAll(h),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),null})(n,e,t,s):n instanceof at?(function(i,a,c,l){if(!eo(i.precondition,a))return c;let d=df(i.fieldTransforms,l,a),h=a.data;return h.setAll(xm(i)),h.setAll(d),a.convertToFoundDocument(a.version,h).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((g=>g.field)))})(n,e,t,s):(function(i,a,c){return eo(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function Sw(n,e){let t=null;for(let s of n.fieldTransforms){let r=e.data.field(s.field),i=Im(s.transform,r||null);i!=null&&(t===null&&(t=Me.empty()),t.set(s.field,i))}return t||null}function lf(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,r){return s===void 0&&r===void 0||!(!s||!r)&&Yn(s,r,((i,a)=>Tw(i,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var wn=class extends as{constructor(e,t,s,r=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}},at=class extends as{constructor(e,t,s,r,i=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function xm(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let s=n.data.field(t);e.set(t,s)}})),e}function uf(n,e,t){let s=new Map;re(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let r=0;r<t.length;r++){let i=n[r],a=i.transform,c=e.data.field(i.field);s.set(i.field,Ew(a,c,t[r]))}return s}function df(n,e,t){let s=new Map;for(let r of n){let i=r.transform,a=t.data.field(r.field);s.set(r.field,Iw(i,a,e))}return s}var _r=class extends as{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},rl=class extends as{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var il=class{constructor(e,t,s,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,t){let s=t.mutationResults;for(let r=0;r<this.mutations.length;r++){let i=this.mutations[r];i.key.isEqual(e.key)&&Aw(i,e,s[r])}}applyToLocalView(e,t){for(let s of this.baseMutations)s.key.isEqual(e.key)&&(t=hr(s,e,t,this.localWriteTime));for(let s of this.mutations)s.key.isEqual(e.key)&&(t=hr(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let s=bm();return this.mutations.forEach((r=>{let i=e.get(r.key),a=i.overlayedDocument,c=this.applyToLocalView(a,i.mutatedFields);c=t.has(r.key)?null:c;let l=Sm(a,c);l!==null&&s.set(r.key,l),a.isValidDocument()||a.convertToNoDocument(J.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),te())}isEqual(e){return this.batchId===e.batchId&&Yn(this.mutations,e.mutations,((t,s)=>lf(t,s)))&&Yn(this.baseMutations,e.baseMutations,((t,s)=>lf(t,s)))}},ol=class n{constructor(e,t,s,r){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=r}static from(e,t,s){re(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let r=(function(){return yw})(),i=e.mutations;for(let a=0;a<i.length;a++)r=r.insert(i[a].key,s[a].version);return new n(e,t,s,r)}};var al=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var cl=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var pe,ne;function xw(n){switch(n){case $.OK:return W(64938);case $.CANCELLED:case $.UNKNOWN:case $.DEADLINE_EXCEEDED:case $.RESOURCE_EXHAUSTED:case $.INTERNAL:case $.UNAVAILABLE:case $.UNAUTHENTICATED:return!1;case $.INVALID_ARGUMENT:case $.NOT_FOUND:case $.ALREADY_EXISTS:case $.PERMISSION_DENIED:case $.FAILED_PRECONDITION:case $.ABORTED:case $.OUT_OF_RANGE:case $.UNIMPLEMENTED:case $.DATA_LOSS:return!0;default:return W(15467,{code:n})}}function Rm(n){if(n===void 0)return bt("GRPC error has no .code"),$.UNKNOWN;switch(n){case pe.OK:return $.OK;case pe.CANCELLED:return $.CANCELLED;case pe.UNKNOWN:return $.UNKNOWN;case pe.DEADLINE_EXCEEDED:return $.DEADLINE_EXCEEDED;case pe.RESOURCE_EXHAUSTED:return $.RESOURCE_EXHAUSTED;case pe.INTERNAL:return $.INTERNAL;case pe.UNAVAILABLE:return $.UNAVAILABLE;case pe.UNAUTHENTICATED:return $.UNAUTHENTICATED;case pe.INVALID_ARGUMENT:return $.INVALID_ARGUMENT;case pe.NOT_FOUND:return $.NOT_FOUND;case pe.ALREADY_EXISTS:return $.ALREADY_EXISTS;case pe.PERMISSION_DENIED:return $.PERMISSION_DENIED;case pe.FAILED_PRECONDITION:return $.FAILED_PRECONDITION;case pe.ABORTED:return $.ABORTED;case pe.OUT_OF_RANGE:return $.OUT_OF_RANGE;case pe.UNIMPLEMENTED:return $.UNIMPLEMENTED;case pe.DATA_LOSS:return $.DATA_LOSS;default:return W(39323,{code:n})}}(ne=pe||(pe={}))[ne.OK=0]="OK",ne[ne.CANCELLED=1]="CANCELLED",ne[ne.UNKNOWN=2]="UNKNOWN",ne[ne.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ne[ne.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ne[ne.NOT_FOUND=5]="NOT_FOUND",ne[ne.ALREADY_EXISTS=6]="ALREADY_EXISTS",ne[ne.PERMISSION_DENIED=7]="PERMISSION_DENIED",ne[ne.UNAUTHENTICATED=16]="UNAUTHENTICATED",ne[ne.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ne[ne.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ne[ne.ABORTED=10]="ABORTED",ne[ne.OUT_OF_RANGE=11]="OUT_OF_RANGE",ne[ne.UNIMPLEMENTED=12]="UNIMPLEMENTED",ne[ne.INTERNAL=13]="INTERNAL",ne[ne.UNAVAILABLE=14]="UNAVAILABLE",ne[ne.DATA_LOSS=15]="DATA_LOSS";var hf=null;var Rw=new gt([4294967295,4294967295],0);function pf(n){let e=Mf().encode(n),t=new Ec;return t.update(e),new Uint8Array(t.digest())}function ff(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new gt([t,s],0),new gt([r,i],0)]}var ll=class n{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new pn(`Invalid padding: ${t}`);if(s<0)throw new pn(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new pn(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new pn(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=gt.fromNumber(this.fe)}pe(e,t,s){let r=e.add(t.multiply(gt.fromNumber(s)));return r.compare(Rw)===1&&(r=new gt([r.getBits(0),r.getBits(1)],0)),r.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=pf(e),[s,r]=ff(t);for(let i=0;i<this.hashCount;i++){let a=this.pe(s,r,i);if(!this.ye(a))return!1}return!0}static create(e,t,s){let r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new n(i,r,t);return s.forEach((c=>a.insert(c))),a}insert(e){if(this.fe===0)return;let t=pf(e),[s,r]=ff(t);for(let i=0;i<this.hashCount;i++){let a=this.pe(s,r,i);this.we(a)}}we(e){let t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}},pn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var lo=class n{constructor(e,t,s,r,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,s){let r=new Map;return r.set(e,vr.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new n(J.min(),r,new de(X),Tt(),te())}},vr=class n{constructor(e,t,s,r,i){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new n(s,t,te(),te(),te())}};var Kn=class{constructor(e,t,s,r){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=r}},uo=class{constructor(e,t){this.targetId=e,this.De=t}},ho=class{constructor(e,t,s=ke.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=r}},po=class{constructor(){this.ve=0,this.Ce=mf(),this.Fe=ke.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=te(),t=te(),s=te();return this.Ce.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:s=s.add(r);break;default:W(38017,{changeType:i})}})),new vr(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=mf()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,re(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},ul=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=Tt(),this.je=Ji(),this.Je=Ji(),this.He=new de(X)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{let s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:W(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,r)=>{this.nt(r)&&t(r)}))}it(e){let t=e.targetId,s=e.De.count,r=this.st(t);if(r){let i=r.target;if(el(i))if(s===0){let a=new H(i.path);this.Xe(t,a,Je.newNoDocument(a,J.min()))}else re(s===1,20013,{expectedCount:s});else{let a=this.ot(t);if(a!==s){let c=this._t(e),l=c?this.ut(c,e,a):1;if(l!==0){this.rt(t);let d=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,d)}hf?.ct((function(h,g,y,v,w){var T,R,C,D,O,M;let K={localCacheCount:h,existenceFilterCount:g.count,databaseId:y.database,projectId:y.projectId},G=g.unchangedNames;return G&&(K.bloomFilter={applied:w===0,hashCount:(T=G?.hashCount)!==null&&T!==void 0?T:0,bitmapLength:(D=(C=(R=G?.bits)===null||R===void 0?void 0:R.bitmap)===null||C===void 0?void 0:C.length)!==null&&D!==void 0?D:0,padding:(M=(O=G?.bits)===null||O===void 0?void 0:O.padding)!==null&&M!==void 0?M:0,mightContain:A=>{var b;return(b=v?.mightContain(A))!==null&&b!==void 0&&b}}),K})(a,e.De,this.We.lt(),c,l))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:s="",padding:r=0},hashCount:i=0}=t,a,c;try{a=It(s).toUint8Array()}catch(l){if(l instanceof io)return jt("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new ll(a,r,i)}catch(l){return jt(l instanceof pn?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.fe===0?null:c}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){let s=this.We.getRemoteKeysForTarget(t),r=0;return s.forEach((i=>{let a=this.We.lt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,i,null),r++)})),r}Pt(e){let t=new Map;this.Ge.forEach(((i,a)=>{let c=this.st(a);if(c){if(i.current&&el(c.target)){let l=new H(c.target.path);this.Tt(l).has(a)||this.It(a,l)||this.Xe(a,l,Je.newNoDocument(l,e))}i.Ne&&(t.set(a,i.Le()),i.ke())}}));let s=te();this.Je.forEach(((i,a)=>{let c=!0;a.forEachWhile((l=>{let d=this.st(l);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(s=s.add(i))})),this.ze.forEach(((i,a)=>a.setReadTime(e)));let r=new lo(e,t,this.He,this.ze,s);return this.ze=Tt(),this.je=Ji(),this.Je=Ji(),this.He=new de(X),r}Ze(e,t){if(!this.nt(e))return;let s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;let r=this.tt(e);this.It(e,t)?r.qe(t,1):r.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new po,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new we(X),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new we(X),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||B("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new po),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function Ji(){return new de(H.comparator)}function mf(){return new de(H.comparator)}var Pw={asc:"ASCENDING",desc:"DESCENDING"},kw={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Cw={and:"AND",or:"OR"},dl=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function hl(n,e){return n.useProto3Json||Lo(e)?e:{value:e}}function fo(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Pm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Nw(n,e){return fo(n,e.toTimestamp())}function it(n){return re(!!n,49232),J.fromTimestamp((function(t){let s=wt(t);return new ye(s.seconds,s.nanos)})(n))}function Ru(n,e){return pl(n,e).canonicalString()}function pl(n,e){let t=(function(r){return new ce(["projects",r.projectId,"databases",r.database])})(n).child("documents");return e===void 0?t:t.child(e)}function km(n){let e=ce.fromString(n);return re(Om(e),10190,{key:e.toString()}),e}function fl(n,e){return Ru(n.databaseId,e.path)}function Pc(n,e){let t=km(e);if(t.get(1)!==n.databaseId.projectId)throw new U($.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new U($.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new H(Nm(t))}function Cm(n,e){return Ru(n.databaseId,e)}function Dw(n){let e=km(n);return e.length===4?ce.emptyPath():Nm(e)}function ml(n){return new ce(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Nm(n){return re(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function gf(n,e,t){return{name:fl(n,e),fields:t.value.mapValue.fields}}function $w(n,e){let t;if("targetChange"in e){e.targetChange;let s=(function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:W(39313,{state:d})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(d,h){return d.useProto3Json?(re(h===void 0||typeof h=="string",58123),ke.fromBase64String(h||"")):(re(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),ke.fromUint8Array(h||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(d){let h=d.code===void 0?$.UNKNOWN:Rm(d.code);return new U(h,d.message||"")})(a);t=new ho(s,r,i,c||null)}else if("documentChange"in e){e.documentChange;let s=e.documentChange;s.document,s.document.name,s.document.updateTime;let r=Pc(n,s.document.name),i=it(s.document.updateTime),a=s.document.createTime?it(s.document.createTime):J.min(),c=new Me({mapValue:{fields:s.document.fields}}),l=Je.newFoundDocument(r,i,a,c),d=s.targetIds||[],h=s.removedTargetIds||[];t=new Kn(d,h,l.key,l)}else if("documentDelete"in e){e.documentDelete;let s=e.documentDelete;s.document;let r=Pc(n,s.document),i=s.readTime?it(s.readTime):J.min(),a=Je.newNoDocument(r,i),c=s.removedTargetIds||[];t=new Kn([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let s=e.documentRemove;s.document;let r=Pc(n,s.document),i=s.removedTargetIds||[];t=new Kn([],i,r,null)}else{if(!("filter"in e))return W(11601,{At:e});{e.filter;let s=e.filter;s.targetId;let{count:r=0,unchangedNames:i}=s,a=new cl(r,i),c=s.targetId;t=new uo(c,a)}}return t}function Ow(n,e){let t;if(e instanceof wn)t={update:gf(n,e.key,e.value)};else if(e instanceof _r)t={delete:fl(n,e.key)};else if(e instanceof at)t={update:gf(n,e.key,e.data),updateMask:qw(e.fieldMask)};else{if(!(e instanceof rl))return W(16599,{Rt:e.type});t={verify:fl(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(i,a){let c=a.transform;if(c instanceof is)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof vn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof bn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof os)return{fieldPath:a.field.canonicalString(),increment:c.Ee};throw W(20930,{transform:a.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:Nw(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:W(27497)})(n,e.precondition)),t}function Lw(n,e){return n&&n.length>0?(re(e!==void 0,14353),n.map((t=>(function(r,i){let a=r.updateTime?it(r.updateTime):it(i);return a.isEqual(J.min())&&(a=it(i)),new sl(a,r.transformResults||[])})(t,e)))):[]}function Vw(n,e){return{documents:[Cm(n,e.path)]}}function Mw(n,e){let t={structuredQuery:{}},s=e.path,r;e.collectionGroup!==null?(r=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=Cm(n,r);let i=(function(d){if(d.length!==0)return $m(Ye.create(d,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(d){if(d.length!==0)return d.map((h=>(function(y){return{field:Hn(y.field),direction:Bw(y.dir)}})(h)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=hl(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(d){return{before:d.inclusive,values:d.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(d){return{before:!d.inclusive,values:d.position}})(e.endAt)),{Vt:t,parent:r}}function Fw(n){let e=Dw(n.parent),t=n.structuredQuery,s=t.from?t.from.length:0,r=null;if(s>0){re(s===1,65062);let h=t.from[0];h.allDescendants?r=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(g){let y=Dm(g);return y instanceof Ye&&dm(y)?y.getFilters():[y]})(t.where));let a=[];t.orderBy&&(a=(function(g){return g.map((y=>(function(w){return new ss(Gn(w.field),(function(R){switch(R){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(w.direction))})(y)))})(t.orderBy));let c=null;t.limit&&(c=(function(g){let y;return y=typeof g=="object"?g.value:g,Lo(y)?null:y})(t.limit));let l=null;t.startAt&&(l=(function(g){let y=!!g.before,v=g.values||[];return new ns(v,y)})(t.startAt));let d=null;return t.endAt&&(d=(function(g){let y=!g.before,v=g.values||[];return new ns(v,y)})(t.endAt)),hw(e,r,a,i,c,"F",l,d)}function Uw(n,e){let t=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return W(28987,{purpose:r})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Dm(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let s=Gn(t.unaryFilter.field);return me.create(s,"==",{doubleValue:NaN});case"IS_NULL":let r=Gn(t.unaryFilter.field);return me.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Gn(t.unaryFilter.field);return me.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Gn(t.unaryFilter.field);return me.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return W(61313);default:return W(60726)}})(n):n.fieldFilter!==void 0?(function(t){return me.create(Gn(t.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return W(58110);default:return W(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Ye.create(t.compositeFilter.filters.map((s=>Dm(s))),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return W(1026)}})(t.compositeFilter.op))})(n):W(30097,{filter:n})}function Bw(n){return Pw[n]}function jw(n){return kw[n]}function zw(n){return Cw[n]}function Hn(n){return{fieldPath:n.canonicalString()}}function Gn(n){return Fe.fromServerFormat(n.fieldPath)}function $m(n){return n instanceof me?(function(t){if(t.op==="=="){if(nf(t.value))return{unaryFilter:{field:Hn(t.field),op:"IS_NAN"}};if(tf(t.value))return{unaryFilter:{field:Hn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(nf(t.value))return{unaryFilter:{field:Hn(t.field),op:"IS_NOT_NAN"}};if(tf(t.value))return{unaryFilter:{field:Hn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Hn(t.field),op:jw(t.op),value:t.value}}})(n):n instanceof Ye?(function(t){let s=t.getFilters().map((r=>$m(r)));return s.length===1?s[0]:{compositeFilter:{op:zw(t.op),filters:s}}})(n):W(54877,{filter:n})}function qw(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Om(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var br=class n{constructor(e,t,s,r,i=J.min(),a=J.min(),c=ke.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var gl=class{constructor(e){this.gt=e}};function Hw(n){let e=Fw({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?nl(e,e.limit,"L"):e}var mo=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(ae(e.integerValue));else if("doubleValue"in e){let s=ae(e.doubleValue);isNaN(s)?this.Ct(t,13):(this.Ct(t,15),mr(s)?t.Ft(0):t.Ft(s))}else if("timestampValue"in e){let s=e.timestampValue;this.Ct(t,20),typeof s=="string"&&(s=wt(s)),t.Mt(`${s.seconds||""}`),t.Ft(s.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(It(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let s=e.geoPointValue;this.Ct(t,45),t.Ft(s.latitude||0),t.Ft(s.longitude||0)}else"mapValue"in e?cm(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):am(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):W(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let s=e.fields||{};this.Ct(t,55);for(let r of Object.keys(s))this.xt(r,t),this.Dt(s[r],t)}Lt(e,t){var s,r;let i=e.fields||{};this.Ct(t,53);let a=Zn,c=((r=(s=i[a].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.length)||0;this.Ct(t,15),t.Ft(ae(c)),this.xt(a,t),this.Dt(i[a],t)}qt(e,t){let s=e.values||[];this.Ct(t,50);for(let r of s)this.Dt(r,t)}Bt(e,t){this.Ct(t,37),H.fromName(e).path.forEach((s=>{this.Ct(t,60),this.$t(s,t)}))}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};mo.Ut=new mo;var yl=class{constructor(){this.Dn=new _l}addToCollectionParentIndex(e,t){return this.Dn.add(t),L.resolve()}getCollectionParents(e,t){return L.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return L.resolve()}deleteFieldIndex(e,t){return L.resolve()}deleteAllFieldIndexes(e){return L.resolve()}createTargetIndexes(e,t){return L.resolve()}getDocumentsMatchingTarget(e,t){return L.resolve(null)}getIndexType(e,t){return L.resolve(0)}getFieldIndexes(e,t){return L.resolve([])}getNextCollectionGroupToUpdate(e){return L.resolve(null)}getMinOffset(e,t){return L.resolve(yn.min())}getMinOffsetFromCollectionGroup(e,t){return L.resolve(yn.min())}updateCollectionGroup(e,t,s){return L.resolve()}updateIndexEntries(e,t){return L.resolve()}},_l=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),s=e.popLast(),r=this.index[t]||new we(ce.comparator),i=!r.has(s);return this.index[t]=r.add(s),i}has(e){let t=e.lastSegment(),s=e.popLast(),r=this.index[t];return r&&r.has(s)}getEntries(e){return(this.index[e]||new we(ce.comparator)).toArray()}};var vT=new Uint8Array(0);var yf={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Lm=41943040,ze=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}};ze.DEFAULT_COLLECTION_PERCENTILE=10,ze.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,ze.DEFAULT=new ze(Lm,ze.DEFAULT_COLLECTION_PERCENTILE,ze.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),ze.DISABLED=new ze(-1,0,0);var wr=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var _f="LruGarbageCollector",Gw=1048576;function vf([n,e],[t,s]){let r=X(n,t);return r===0?X(e,s):r}var vl=class{constructor(e){this.Tr=e,this.buffer=new we(vf),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let s=this.buffer.last();vf(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}},bl=class{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){B(_f,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){ms(t)?B(_f,"Ignoring IndexedDB error during garbage collection: ",t):await fs(t)}await this.Rr(3e5)}))}},wl=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return L.resolve(Xn.ue);let s=new vl(t);return this.Vr.forEachTarget(e,(r=>s.Er(r.sequenceNumber))).next((()=>this.Vr.gr(e,(r=>s.Er(r))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(B("LruGarbageCollector","Garbage collection skipped; disabled"),L.resolve(yf)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(B("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),yf):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,r,i,a,c,l,d,h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(B("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),r=this.params.maximumSequenceNumbersToCollect):r=g,a=Date.now(),this.nthSequenceNumber(e,r)))).next((g=>(s=g,c=Date.now(),this.removeTargets(e,s,t)))).next((g=>(i=g,l=Date.now(),this.removeOrphanedDocuments(e,s)))).next((g=>(d=Date.now(),zn()<=ee.DEBUG&&B("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-h}ms
	Determined least recently used ${r} in `+(c-a)+`ms
	Removed ${i} targets in `+(l-c)+`ms
	Removed ${g} documents in `+(d-l)+`ms
Total Duration: ${d-h}ms`),L.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:g}))))}};function Ww(n,e){return new wl(n,e)}var Il=class{constructor(){this.changes=new Et((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Je.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let s=this.changes.get(t);return s!==void 0?L.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var El=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var Tl=class{constructor(e,t,s,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((r=>(s=r,this.remoteDocumentCache.getEntry(e,t)))).next((r=>(s!==null&&hr(s.mutation,r,qe.empty(),ye.now()),r)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,te()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=te()){let r=hn();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,s).next((i=>{let a=cr();return i.forEach(((c,l)=>{a=a.insert(c,l.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let s=hn();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,te())))}populateOverlays(e,t,s){let r=[];return s.forEach((i=>{t.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,s,r){let i=Tt(),a=dr(),c=(function(){return dr()})();return t.forEach(((l,d)=>{let h=s.get(d.key);r.has(d.key)&&(h===void 0||h.mutation instanceof at)?i=i.insert(d.key,d):h!==void 0?(a.set(d.key,h.mutation.getFieldMask()),hr(h.mutation,d,h.mutation.getFieldMask(),ye.now())):a.set(d.key,qe.empty())})),this.recalculateAndSaveOverlays(e,i).next((l=>(l.forEach(((d,h)=>a.set(d,h))),t.forEach(((d,h)=>{var g;return c.set(d,new El(h,(g=a.get(d))!==null&&g!==void 0?g:null))})),c)))}recalculateAndSaveOverlays(e,t){let s=dr(),r=new de(((a,c)=>a-c)),i=te();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((l=>{let d=t.get(l);if(d===null)return;let h=s.get(l)||qe.empty();h=c.applyToLocalView(d,h),s.set(l,h);let g=(r.get(c.batchId)||te()).add(l);r=r.insert(c.batchId,g)}))})).next((()=>{let a=[],c=r.getReverseIterator();for(;c.hasNext();){let l=c.getNext(),d=l.key,h=l.value,g=bm();h.forEach((y=>{if(!i.has(y)){let v=Sm(t.get(y),s.get(y));v!==null&&g.set(y,v),i=i.add(y)}})),a.push(this.documentOverlayCache.saveOverlays(e,d,g))}return L.waitFor(a)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,r){return(function(a){return H.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):mm(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,r):this.getDocumentsMatchingCollectionQuery(e,t,s,r)}getNextDocuments(e,t,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,r).next((i=>{let a=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,r-i.size):L.resolve(hn()),c=fr,l=i;return a.next((d=>L.forEach(d,((h,g)=>(c<g.largestBatchId&&(c=g.largestBatchId),i.get(h)?L.resolve():this.remoteDocumentCache.getEntry(e,h).next((y=>{l=l.insert(h,y)}))))).next((()=>this.populateOverlays(e,d,i))).next((()=>this.computeViews(e,l,d,te()))).next((h=>({batchId:c,changes:vm(h)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new H(t)).next((s=>{let r=cr();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,r){let i=t.collectionGroup,a=cr();return this.indexManager.getCollectionParents(e,i).next((c=>L.forEach(c,(l=>{let d=(function(g,y){return new _n(y,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,s,r).next((h=>{h.forEach(((g,y)=>{a=a.insert(g,y)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,s,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,i,r)))).next((a=>{i.forEach(((l,d)=>{let h=d.getKey();a.get(h)===null&&(a=a.insert(h,Je.newInvalidDocument(h)))}));let c=cr();return a.forEach(((l,d)=>{let h=i.get(l);h!==void 0&&hr(h.mutation,d,qe.empty(),ye.now()),Fo(t,d)&&(c=c.insert(l,d))})),c}))}};var Al=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return L.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(r){return{id:r.id,version:r.version,createTime:it(r.createTime)}})(t)),L.resolve()}getNamedQuery(e,t){return L.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(r){return{name:r.name,query:Hw(r.bundledQuery),readTime:it(r.readTime)}})(t)),L.resolve()}};var Sl=class{constructor(){this.overlays=new de(H.comparator),this.kr=new Map}getOverlay(e,t){return L.resolve(this.overlays.get(t))}getOverlays(e,t){let s=hn();return L.forEach(t,(r=>this.getOverlay(e,r).next((i=>{i!==null&&s.set(r,i)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((r,i)=>{this.wt(e,t,i)})),L.resolve()}removeOverlaysForBatchId(e,t,s){let r=this.kr.get(s);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(s)),L.resolve()}getOverlaysForCollection(e,t,s){let r=hn(),i=t.length+1,a=new H(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let l=c.getNext().value,d=l.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&l.largestBatchId>s&&r.set(l.getKey(),l)}return L.resolve(r)}getOverlaysForCollectionGroup(e,t,s,r){let i=new de(((d,h)=>d-h)),a=this.overlays.getIterator();for(;a.hasNext();){let d=a.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>s){let h=i.get(d.largestBatchId);h===null&&(h=hn(),i=i.insert(d.largestBatchId,h)),h.set(d.getKey(),d)}}let c=hn(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((d,h)=>c.set(d,h))),!(c.size()>=r)););return L.resolve(c)}wt(e,t,s){let r=this.overlays.get(s.key);if(r!==null){let a=this.kr.get(r.largestBatchId).delete(s.key);this.kr.set(r.largestBatchId,a)}this.overlays=this.overlays.insert(s.key,new al(t,s));let i=this.kr.get(t);i===void 0&&(i=te(),this.kr.set(t,i)),this.kr.set(t,i.add(s.key))}};var xl=class{constructor(){this.sessionToken=ke.EMPTY_BYTE_STRING}getSessionToken(e){return L.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,L.resolve()}};var Ir=class{constructor(){this.qr=new we(fe.Qr),this.$r=new we(fe.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let s=new fe(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new fe(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){let t=new H(new ce([])),s=new fe(t,e),r=new fe(t,e+1),i=[];return this.$r.forEachInRange([s,r],(a=>{this.Wr(a),i.push(a.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new H(new ce([])),s=new fe(t,e),r=new fe(t,e+1),i=te();return this.$r.forEachInRange([s,r],(a=>{i=i.add(a.key)})),i}containsKey(e){let t=new fe(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}},fe=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return H.comparator(e.key,t.key)||X(e.Hr,t.Hr)}static Ur(e,t){return X(e.Hr,t.Hr)||H.comparator(e.key,t.key)}};var Rl=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new we(fe.Qr)}checkEmpty(e){return L.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,r){let i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new il(i,t,s,r);this.mutationQueue.push(a);for(let c of r)this.Yr=this.Yr.add(new fe(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return L.resolve(a)}lookupMutationBatch(e,t){return L.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let s=t+1,r=this.Xr(s),i=r<0?0:r;return L.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return L.resolve(this.mutationQueue.length===0?vu:this.er-1)}getAllMutationBatches(e){return L.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let s=new fe(t,0),r=new fe(t,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([s,r],(a=>{let c=this.Zr(a.Hr);i.push(c)})),L.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new we(X);return t.forEach((r=>{let i=new fe(r,0),a=new fe(r,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,a],(c=>{s=s.add(c.Hr)}))})),L.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){let s=t.path,r=s.length+1,i=s;H.isDocumentKey(i)||(i=i.child(""));let a=new fe(new H(i),0),c=new we(X);return this.Yr.forEachWhile((l=>{let d=l.key.path;return!!s.isPrefixOf(d)&&(d.length===r&&(c=c.add(l.Hr)),!0)}),a),L.resolve(this.ei(c))}ei(e){let t=[];return e.forEach((s=>{let r=this.Zr(s);r!==null&&t.push(r)})),t}removeMutationBatch(e,t){re(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return L.forEach(t.mutations,(r=>{let i=new fe(r.key,t.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){let s=new fe(t,0),r=this.Yr.firstAfterOrEqual(s);return L.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,L.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var Pl=class{constructor(e){this.ni=e,this.docs=(function(){return new de(H.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let s=t.key,r=this.docs.get(s),i=r?r.size:0,a=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let s=this.docs.get(t);return L.resolve(s?s.document.mutableCopy():Je.newInvalidDocument(t))}getEntries(e,t){let s=Tt();return t.forEach((r=>{let i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():Je.newInvalidDocument(r))})),L.resolve(s)}getDocumentsMatchingQuery(e,t,s,r){let i=Tt(),a=t.path,c=new H(a.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:d,value:{document:h}}=l.getNext();if(!a.isPrefixOf(d.path))break;d.path.length>a.length+1||Wb(Gb(h),s)<=0||(r.has(h.key)||Fo(t,h))&&(i=i.insert(h.key,h.mutableCopy()))}return L.resolve(i)}getAllFromCollectionGroup(e,t,s,r){W(9500)}ri(e,t){return L.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new kl(this)}getSize(e){return L.resolve(this.size)}},kl=class extends Il{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach(((s,r)=>{r.isValidDocument()?t.push(this.Or.addEntry(e,r)):this.Or.removeEntry(s)})),L.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var Cl=class{constructor(e){this.persistence=e,this.ii=new Et((t=>Tu(t)),Au),this.lastRemoteSnapshotVersion=J.min(),this.highestTargetId=0,this.si=0,this.oi=new Ir,this.targetCount=0,this._i=wr.ar()}forEachTarget(e,t){return this.ii.forEach(((s,r)=>t(r))),L.resolve()}getLastRemoteSnapshotVersion(e){return L.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return L.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),L.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),L.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new wr(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,L.resolve()}updateTargetData(e,t){return this.hr(t),L.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,L.resolve()}removeTargets(e,t,s){let r=0,i=[];return this.ii.forEach(((a,c)=>{c.sequenceNumber<=t&&s.get(c.targetId)===null&&(this.ii.delete(a),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),r++)})),L.waitFor(i).next((()=>r))}getTargetCount(e){return L.resolve(this.targetCount)}getTargetData(e,t){let s=this.ii.get(t)||null;return L.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),L.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);let r=this.persistence.referenceDelegate,i=[];return r&&t.forEach((a=>{i.push(r.markPotentiallyOrphaned(e,a))})),L.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),L.resolve()}getMatchingKeysForTargetId(e,t){let s=this.oi.Jr(t);return L.resolve(s)}containsKey(e,t){return L.resolve(this.oi.containsKey(t))}};var go=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new Xn(0),this.ci=!1,this.ci=!0,this.li=new xl,this.referenceDelegate=e(this),this.hi=new Cl(this),this.indexManager=new yl,this.remoteDocumentCache=(function(r){return new Pl(r)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new gl(t),this.Ti=new Al(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Sl,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new Rl(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){B("MemoryPersistence","Starting transaction:",e);let r=new Nl(this.ui.next());return this.referenceDelegate.Ii(),s(r).next((i=>this.referenceDelegate.di(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ei(e,t){return L.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}},Nl=class extends Bc{constructor(e){super(),this.currentSequenceNumber=e}},Dl=class n{constructor(e){this.persistence=e,this.Ai=new Ir,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw W(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),L.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),L.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),L.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((r=>this.mi.add(r.toString())));let s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((r=>{r.forEach((i=>this.mi.add(i.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return L.forEach(this.mi,(s=>{let r=H.fromPath(s);return this.fi(e,r).next((i=>{i||t.removeEntry(r,J.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return L.or([()=>L.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},yo=class n{constructor(e,t){this.persistence=e,this.gi=new Et((s=>Yb(s.path)),((s,r)=>s.isEqual(r))),this.garbageCollector=Ww(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return L.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((r=>s+r))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return L.forEach(this.gi,((s,r)=>this.Sr(e,s,r).next((i=>i?L.resolve():t(r)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0,r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ri(e,(a=>this.Sr(e,a,t).next((c=>{c||(s++,i.removeEntry(a,J.min()))})))).next((()=>i.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),L.resolve()}removeTarget(e,t){let s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),L.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),L.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),L.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Xi(e.data.value)),t}Sr(e,t,s){return L.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let r=this.gi.get(t);return L.resolve(r!==void 0&&r>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var $l=class n{constructor(e,t,s,r){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=r}static Es(e,t){let s=te(),r=te();for(let i of t.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new n(e,t.fromCache,s,r)}};var Ol=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var Ll=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return Th()?8:Qb(_e())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,r){let i={result:null};return this.ps(e,t).next((a=>{i.result=a})).next((()=>{if(!i.result)return this.ys(e,t,r,s).next((a=>{i.result=a}))})).next((()=>{if(i.result)return;let a=new Ol;return this.ws(e,t,a).next((c=>{if(i.result=c,this.Rs)return this.Ss(e,t,a,c.size)}))})).next((()=>i.result))}Ss(e,t,s,r){return s.documentReadCount<this.Vs?(zn()<=ee.DEBUG&&B("QueryEngine","SDK will not create cache indexes for query:",qn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),L.resolve()):(zn()<=ee.DEBUG&&B("QueryEngine","Query:",qn(t),"scans",s.documentReadCount,"local documents and returns",r,"documents as results."),s.documentReadCount>this.fs*r?(zn()<=ee.DEBUG&&B("QueryEngine","The SDK decides to create cache indexes for query:",qn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,rt(t))):L.resolve())}ps(e,t){if(af(t))return L.resolve(null);let s=rt(t);return this.indexManager.getIndexType(e,s).next((r=>r===0?null:(t.limit!==null&&r===1&&(t=nl(t,null,"F"),s=rt(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((i=>{let a=te(...i);return this.gs.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,s).next((l=>{let d=this.bs(t,c);return this.Ds(t,d,a,l.readTime)?this.ps(e,nl(t,null,"F")):this.vs(e,d,t,l)}))))})))))}ys(e,t,s,r){return af(t)||r.isEqual(J.min())?L.resolve(null):this.gs.getDocuments(e,s).next((i=>{let a=this.bs(t,i);return this.Ds(t,a,s,r)?L.resolve(null):(zn()<=ee.DEBUG&&B("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),qn(t)),this.vs(e,a,t,Hb(r,fr)).next((c=>c)))}))}bs(e,t){let s=new we(ym(e));return t.forEach(((r,i)=>{Fo(e,i)&&(s=s.add(i))})),s}Ds(e,t,s,r){if(e.limit===null)return!1;if(s.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}ws(e,t,s){return zn()<=ee.DEBUG&&B("QueryEngine","Using full collection scan to execute query:",qn(t)),this.gs.getDocumentsMatchingQuery(e,t,yn.min(),s)}vs(e,t,s,r){return this.gs.getDocumentsMatchingQuery(e,s,r).next((i=>(t.forEach((a=>{i=i.insert(a.key,a)})),i)))}};var Pu="LocalStore",Kw=3e8,Vl=class{constructor(e,t,s,r){this.persistence=e,this.Cs=t,this.serializer=r,this.Fs=new de(X),this.Ms=new Et((i=>Tu(i)),Au),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Tl(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}};function Qw(n,e,t,s){return new Vl(n,e,t,s)}async function Vm(n,e){let t=Q(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let r;return t.mutationQueue.getAllMutationBatches(s).next((i=>(r=i,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((i=>{let a=[],c=[],l=te();for(let d of r){a.push(d.batchId);for(let h of d.mutations)l=l.add(h.key)}for(let d of i){c.push(d.batchId);for(let h of d.mutations)l=l.add(h.key)}return t.localDocuments.getDocuments(s,l).next((d=>({Bs:d,removedBatchIds:a,addedBatchIds:c})))}))}))}function Jw(n,e){let t=Q(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{let r=e.batch.keys(),i=t.Os.newChangeBuffer({trackRemovals:!0});return(function(c,l,d,h){let g=d.batch,y=g.keys(),v=L.resolve();return y.forEach((w=>{v=v.next((()=>h.getEntry(l,w))).next((T=>{let R=d.docVersions.get(w);re(R!==null,48541),T.version.compareTo(R)<0&&(g.applyToRemoteDocument(T,d),T.isValidDocument()&&(T.setReadTime(d.commitVersion),h.addEntry(T)))}))})),v.next((()=>c.mutationQueue.removeMutationBatch(l,g)))})(t,s,e,i).next((()=>i.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(c){let l=te();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(l=l.add(c.batch.mutations[d].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(s,r)))}))}function Mm(n){let e=Q(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function Yw(n,e){let t=Q(n),s=e.snapshotVersion,r=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{let a=t.Os.newChangeBuffer({trackRemovals:!0});r=t.Fs;let c=[];e.targetChanges.forEach(((h,g)=>{let y=r.get(g);if(!y)return;c.push(t.hi.removeMatchingKeys(i,h.removedDocuments,g).next((()=>t.hi.addMatchingKeys(i,h.addedDocuments,g))));let v=y.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(g)!==null?v=v.withResumeToken(ke.EMPTY_BYTE_STRING,J.min()).withLastLimboFreeSnapshotVersion(J.min()):h.resumeToken.approximateByteSize()>0&&(v=v.withResumeToken(h.resumeToken,s)),r=r.insert(g,v),(function(T,R,C){return T.resumeToken.approximateByteSize()===0||R.snapshotVersion.toMicroseconds()-T.snapshotVersion.toMicroseconds()>=Kw?!0:C.addedDocuments.size+C.modifiedDocuments.size+C.removedDocuments.size>0})(y,v,h)&&c.push(t.hi.updateTargetData(i,v))}));let l=Tt(),d=te();if(e.documentUpdates.forEach((h=>{e.resolvedLimboDocuments.has(h)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))})),c.push(Xw(i,a,e.documentUpdates).next((h=>{l=h.Ls,d=h.ks}))),!s.isEqual(J.min())){let h=t.hi.getLastRemoteSnapshotVersion(i).next((g=>t.hi.setTargetsMetadata(i,i.currentSequenceNumber,s)));c.push(h)}return L.waitFor(c).next((()=>a.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,l,d))).next((()=>l))})).then((i=>(t.Fs=r,i)))}function Xw(n,e,t){let s=te(),r=te();return t.forEach((i=>s=s.add(i))),e.getEntries(n,s).next((i=>{let a=Tt();return t.forEach(((c,l)=>{let d=i.get(c);l.isFoundDocument()!==d.isFoundDocument()&&(r=r.add(c)),l.isNoDocument()&&l.version.isEqual(J.min())?(e.removeEntry(c,l.readTime),a=a.insert(c,l)):!d.isValidDocument()||l.version.compareTo(d.version)>0||l.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(l),a=a.insert(c,l)):B(Pu,"Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",l.version)})),{Ls:a,ks:r}}))}function Zw(n,e){let t=Q(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=vu),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function eI(n,e){let t=Q(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let r;return t.hi.getTargetData(s,e).next((i=>i?(r=i,L.resolve(r)):t.hi.allocateTargetId(s).next((a=>(r=new br(e,a,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,r).next((()=>r)))))))})).then((s=>{let r=t.Fs.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function Ml(n,e,t){let s=Q(n),r=s.Fs.get(e),i=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",i,(a=>s.persistence.referenceDelegate.removeTarget(a,r)))}catch(a){if(!ms(a))throw a;B(Pu,`Failed to update sequence numbers for target ${e}: ${a}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(r.target)}function bf(n,e,t){let s=Q(n),r=J.min(),i=te();return s.persistence.runTransaction("Execute query","readwrite",(a=>(function(l,d,h){let g=Q(l),y=g.Ms.get(h);return y!==void 0?L.resolve(g.Fs.get(y)):g.hi.getTargetData(d,h)})(s,a,rt(e)).next((c=>{if(c)return r=c.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(a,c.targetId).next((l=>{i=l}))})).next((()=>s.Cs.getDocumentsMatchingQuery(a,e,t?r:J.min(),t?i:te()))).next((c=>(tI(s,fw(e),c),{documents:c,qs:i})))))}function tI(n,e,t){let s=n.xs.get(e)||J.min();t.forEach(((r,i)=>{i.readTime.compareTo(s)>0&&(s=i.readTime)})),n.xs.set(e,s)}var _o=class{constructor(){this.activeTargetIds=bw()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Fl=class{constructor(){this.Fo=new _o,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new _o,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var Ul=class{xo(e){}shutdown(){}};var wf="ConnectivityMonitor",vo=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){B(wf,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){B(wf,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Yi=null;function Bl(){return Yi===null?Yi=(function(){return 268435456+Math.round(2147483648*Math.random())})():Yi++,"0x"+Yi.toString(16)}var kc="RestConnection",nI={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},jl=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${r}`,this.Ko=this.databaseId.database===oo?`project_id=${s}`:`project_id=${s}&database_id=${r}`}Wo(e,t,s,r,i){let a=Bl(),c=this.Go(e,t.toUriEncodedString());B(kc,`Sending RPC '${e}' ${a}:`,c,s);let l={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(l,r,i);let{host:d}=new URL(c),h=kt(d);return this.jo(e,c,l,s,h).then((g=>(B(kc,`Received RPC '${e}' ${a}: `,g),g)),(g=>{throw jt(kc,`RPC '${e}' ${a} failed with error: `,g,"url: ",c,"request:",s),g}))}Jo(e,t,s,r,i,a){return this.Wo(e,t,s,r,i)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ps})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((r,i)=>e[i]=r)),s&&s.headers.forEach(((r,i)=>e[i]=r))}Go(e,t){let s=nI[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}};var zl=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var Pe="WebChannelConnection",ql=class extends jl{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,r,i){let a=Bl();return new Promise(((c,l)=>{let d=new Tc;d.setWithCredentials(!0),d.listenOnce(Ac.COMPLETE,(()=>{try{switch(d.getLastErrorCode()){case ar.NO_ERROR:let g=d.getResponseJson();B(Pe,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(g)),c(g);break;case ar.TIMEOUT:B(Pe,`RPC '${e}' ${a} timed out`),l(new U($.DEADLINE_EXCEEDED,"Request time out"));break;case ar.HTTP_ERROR:let y=d.getStatus();if(B(Pe,`RPC '${e}' ${a} failed with status:`,y,"response text:",d.getResponseText()),y>0){let v=d.getResponseJson();Array.isArray(v)&&(v=v[0]);let w=v?.error;if(w&&w.status&&w.message){let T=(function(C){let D=C.toLowerCase().replace(/_/g,"-");return Object.values($).indexOf(D)>=0?D:$.UNKNOWN})(w.status);l(new U(T,w.message))}else l(new U($.UNKNOWN,"Server responded with status "+d.getStatus()))}else l(new U($.UNAVAILABLE,"Connection failed."));break;default:W(9055,{c_:e,streamId:a,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{B(Pe,`RPC '${e}' ${a} completed.`)}}));let h=JSON.stringify(r);B(Pe,`RPC '${e}' ${a} sending request:`,r),d.send(t,"POST",h,s,15)}))}P_(e,t,s){let r=Bl(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Rc(),c=xc(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(l.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(l.useFetchStreams=!0),this.zo(l.initMessageHeaders,t,s),l.encodeInitMessageHeaders=!0;let h=i.join("");B(Pe,`Creating RPC '${e}' stream ${r}: ${h}`,l);let g=a.createWebChannel(h,l);this.T_(g);let y=!1,v=!1,w=new zl({Ho:R=>{v?B(Pe,`Not sending because RPC '${e}' stream ${r} is closed:`,R):(y||(B(Pe,`Opening RPC '${e}' stream ${r} transport.`),g.open(),y=!0),B(Pe,`RPC '${e}' stream ${r} sending:`,R),g.send(R))},Yo:()=>g.close()}),T=(R,C,D)=>{R.listen(C,(O=>{try{D(O)}catch(M){setTimeout((()=>{throw M}),0)}}))};return T(g,jn.EventType.OPEN,(()=>{v||(B(Pe,`RPC '${e}' stream ${r} transport opened.`),w.s_())})),T(g,jn.EventType.CLOSE,(()=>{v||(v=!0,B(Pe,`RPC '${e}' stream ${r} transport closed`),w.__(),this.I_(g))})),T(g,jn.EventType.ERROR,(R=>{v||(v=!0,jt(Pe,`RPC '${e}' stream ${r} transport errored. Name:`,R.name,"Message:",R.message),w.__(new U($.UNAVAILABLE,"The operation could not be completed")))})),T(g,jn.EventType.MESSAGE,(R=>{var C;if(!v){let D=R.data[0];re(!!D,16349);let O=D,M=O?.error||((C=O[0])===null||C===void 0?void 0:C.error);if(M){B(Pe,`RPC '${e}' stream ${r} received error:`,M);let K=M.status,G=(function(I){let S=pe[I];if(S!==void 0)return Rm(S)})(K),A=M.message;G===void 0&&(G=$.INTERNAL,A="Unknown error status: "+K+" with message "+M.message),v=!0,w.__(new U(G,A)),g.close()}else B(Pe,`RPC '${e}' stream ${r} received:`,D),w.a_(D)}})),T(c,Sc.STAT_EVENT,(R=>{R.stat===Ki.PROXY?B(Pe,`RPC '${e}' stream ${r} detected buffering proxy`):R.stat===Ki.NOPROXY&&B(Pe,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{w.o_()}),0),w}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}};function Cc(){return typeof document<"u"?document:null}function Uo(n){return new dl(n,!0)}var bo=class{constructor(e,t,s=1e3,r=1.5,i=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=r,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),r=Math.max(0,t-s);r>0&&B("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,r,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var If="PersistentStream",wo=class{constructor(e,t,s,r,i,a,c,l){this.Fi=e,this.w_=s,this.S_=r,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new bo(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===$.RESOURCE_EXHAUSTED?(bt(t.toString()),bt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===$.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,r])=>{this.b_===t&&this.W_(s,r)}),(s=>{e((()=>{let r=new U($.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(r)}))}))}W_(e,t){let s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((r=>{s((()=>this.G_(r)))})),this.stream.onMessage((r=>{s((()=>++this.C_==1?this.j_(r):this.onNext(r)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return B(If,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(B(If,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},Hl=class extends wo{constructor(e,t,s,r,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,r,a),this.serializer=i}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=$w(this.serializer,e),s=(function(i){if(!("targetChange"in i))return J.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?J.min():a.readTime?it(a.readTime):J.min()})(e);return this.listener.J_(t,s)}H_(e){let t={};t.database=ml(this.serializer),t.addTarget=(function(i,a){let c,l=a.target;if(c=el(l)?{documents:Vw(i,l)}:{query:Mw(i,l).Vt},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=Pm(i,a.resumeToken);let d=hl(i,a.expectedCount);d!==null&&(c.expectedCount=d)}else if(a.snapshotVersion.compareTo(J.min())>0){c.readTime=fo(i,a.snapshotVersion.toTimestamp());let d=hl(i,a.expectedCount);d!==null&&(c.expectedCount=d)}return c})(this.serializer,e);let s=Uw(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){let t={};t.database=ml(this.serializer),t.removeTarget=e,this.k_(t)}},Gl=class extends wo{constructor(e,t,s,r,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,r,a),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return re(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,re(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){re(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=Lw(e.writeResults,e.commitTime),s=it(e.commitTime);return this.listener.ta(s,t)}na(){let e={};e.database=ml(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map((s=>Ow(this.serializer,s)))};this.k_(t)}};var Wl=class{},Kl=class extends Wl{constructor(e,t,s,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=r,this.ra=!1}ia(){if(this.ra)throw new U($.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,a])=>this.connection.Wo(e,pl(t,s),r,i,a))).catch((i=>{throw i.name==="FirebaseError"?(i.code===$.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new U($.UNKNOWN,i.toString())}))}Jo(e,t,s,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Jo(e,pl(t,s),r,a,c,i))).catch((a=>{throw a.name==="FirebaseError"?(a.code===$.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new U($.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}},Ql=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(bt(t),this._a=!1):B("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var In="RemoteStore",Jl=class{constructor(e,t,s,r,i){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((a=>{s.enqueueAndForget((async()=>{En(this)&&(B(In,"Restarting streams for network reachability change."),await(async function(l){let d=Q(l);d.Ia.add(4),await xr(d),d.Aa.set("Unknown"),d.Ia.delete(4),await Bo(d)})(this))}))})),this.Aa=new Ql(s,r)}};async function Bo(n){if(En(n))for(let e of n.da)await e(!0)}async function xr(n){for(let e of n.da)await e(!1)}function Fm(n,e){let t=Q(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Du(t)?Nu(t):gs(t).x_()&&Cu(t,e))}function ku(n,e){let t=Q(n),s=gs(t);t.Ta.delete(e),s.x_()&&Um(t,e),t.Ta.size===0&&(s.x_()?s.B_():En(t)&&t.Aa.set("Unknown"))}function Cu(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(J.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}gs(n).H_(e)}function Um(n,e){n.Ra.$e(e),gs(n).Y_(e)}function Nu(n){n.Ra=new ul({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),gs(n).start(),n.Aa.aa()}function Du(n){return En(n)&&!gs(n).M_()&&n.Ta.size>0}function En(n){return Q(n).Ia.size===0}function Bm(n){n.Ra=void 0}async function sI(n){n.Aa.set("Online")}async function rI(n){n.Ta.forEach(((e,t)=>{Cu(n,e)}))}async function iI(n,e){Bm(n),Du(n)?(n.Aa.la(e),Nu(n)):n.Aa.set("Unknown")}async function oI(n,e,t){if(n.Aa.set("Online"),e instanceof ho&&e.state===2&&e.cause)try{await(async function(r,i){let a=i.cause;for(let c of i.targetIds)r.Ta.has(c)&&(await r.remoteSyncer.rejectListen(c,a),r.Ta.delete(c),r.Ra.removeTarget(c))})(n,e)}catch(s){B(In,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await Io(n,s)}else if(e instanceof Kn?n.Ra.Ye(e):e instanceof uo?n.Ra.it(e):n.Ra.et(e),!t.isEqual(J.min()))try{let s=await Mm(n.localStore);t.compareTo(s)>=0&&await(function(i,a){let c=i.Ra.Pt(a);return c.targetChanges.forEach(((l,d)=>{if(l.resumeToken.approximateByteSize()>0){let h=i.Ta.get(d);h&&i.Ta.set(d,h.withResumeToken(l.resumeToken,a))}})),c.targetMismatches.forEach(((l,d)=>{let h=i.Ta.get(l);if(!h)return;i.Ta.set(l,h.withResumeToken(ke.EMPTY_BYTE_STRING,h.snapshotVersion)),Um(i,l);let g=new br(h.target,l,d,h.sequenceNumber);Cu(i,g)})),i.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(s){B(In,"Failed to raise snapshot:",s),await Io(n,s)}}async function Io(n,e,t){if(!ms(e))throw e;n.Ia.add(1),await xr(n),n.Aa.set("Offline"),t||(t=()=>Mm(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{B(In,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Bo(n)}))}function jm(n,e){return e().catch((t=>Io(n,t,e)))}async function jo(n){let e=Q(n),t=qt(e),s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:vu;for(;aI(e);)try{let r=await Zw(e.localStore,s);if(r===null){e.Pa.length===0&&t.B_();break}s=r.batchId,cI(e,r)}catch(r){await Io(e,r)}zm(e)&&qm(e)}function aI(n){return En(n)&&n.Pa.length<10}function cI(n,e){n.Pa.push(e);let t=qt(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function zm(n){return En(n)&&!qt(n).M_()&&n.Pa.length>0}function qm(n){qt(n).start()}async function lI(n){qt(n).na()}async function uI(n){let e=qt(n);for(let t of n.Pa)e.X_(t.mutations)}async function dI(n,e,t){let s=n.Pa.shift(),r=ol.from(s,e,t);await jm(n,(()=>n.remoteSyncer.applySuccessfulWrite(r))),await jo(n)}async function hI(n,e){e&&qt(n).Z_&&await(async function(s,r){if((function(a){return xw(a)&&a!==$.ABORTED})(r.code)){let i=s.Pa.shift();qt(s).N_(),await jm(s,(()=>s.remoteSyncer.rejectFailedWrite(i.batchId,r))),await jo(s)}})(n,e),zm(n)&&qm(n)}async function Ef(n,e){let t=Q(n);t.asyncQueue.verifyOperationInProgress(),B(In,"RemoteStore received new credentials");let s=En(t);t.Ia.add(3),await xr(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Bo(t)}async function pI(n,e){let t=Q(n);e?(t.Ia.delete(2),await Bo(t)):e||(t.Ia.add(2),await xr(t),t.Aa.set("Unknown"))}function gs(n){return n.Va||(n.Va=(function(t,s,r){let i=Q(t);return i.ia(),new Hl(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:sI.bind(null,n),e_:rI.bind(null,n),n_:iI.bind(null,n),J_:oI.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),Du(n)?Nu(n):n.Aa.set("Unknown")):(await n.Va.stop(),Bm(n))}))),n.Va}function qt(n){return n.ma||(n.ma=(function(t,s,r){let i=Q(t);return i.ia(),new Gl(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:lI.bind(null,n),n_:hI.bind(null,n),ea:uI.bind(null,n),ta:dI.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await jo(n)):(await n.ma.stop(),n.Pa.length>0&&(B(In,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}var Yl=class n{constructor(e,t,s,r,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new _t,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,r,i){let a=Date.now()+s,c=new n(e,t,a,r,i);return c.start(s),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new U($.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function $u(n,e){if(bt("AsyncQueue",`${e}: ${n}`),ms(n))return new U($.UNAVAILABLE,`${e}: ${n}`);throw n}var Eo=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||H.comparator(t.key,s.key):(t,s)=>H.comparator(t.key,s.key),this.keyedMap=cr(),this.sortedSet=new de(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){let r=t.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let s=new n;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}};var To=class{constructor(){this.fa=new de(H.comparator)}track(e){let t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):W(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}},cs=class n{constructor(e,t,s,r,i,a,c,l,d){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=d}static fromInitialDocuments(e,t,s,r,i){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,Eo.emptySet(t),a,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Mo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let r=0;r<t.length;r++)if(t[r].type!==s[r].type||!t[r].doc.isEqual(s[r].doc))return!1;return!0}};var Xl=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}},Zl=class{constructor(){this.queries=Tf(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){let r=Q(t),i=r.queries;r.queries=Tf(),i.forEach(((a,c)=>{for(let l of c.wa)l.onError(s)}))})(this,new U($.ABORTED,"Firestore shutting down"))}};function Tf(){return new Et((n=>gm(n)),Mo)}async function fI(n,e){let t=Q(n),s=3,r=e.query,i=t.queries.get(r);i?!i.Sa()&&e.ba()&&(s=2):(i=new Xl,s=e.ba()?0:1);try{switch(s){case 0:i.ya=await t.onListen(r,!0);break;case 1:i.ya=await t.onListen(r,!1);break;case 2:await t.onFirstRemoteStoreListen(r)}}catch(a){let c=$u(a,`Initialization of query '${qn(e.query)}' failed`);return void e.onError(c)}t.queries.set(r,i),i.wa.push(e),e.va(t.onlineState),i.ya&&e.Ca(i.ya)&&Ou(t)}async function mI(n,e){let t=Q(n),s=e.query,r=3,i=t.queries.get(s);if(i){let a=i.wa.indexOf(e);a>=0&&(i.wa.splice(a,1),i.wa.length===0?r=e.ba()?0:1:!i.Sa()&&e.ba()&&(r=2))}switch(r){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function gI(n,e){let t=Q(n),s=!1;for(let r of e){let i=r.query,a=t.queries.get(i);if(a){for(let c of a.wa)c.Ca(r)&&(s=!0);a.ya=r}}s&&Ou(t)}function yI(n,e,t){let s=Q(n),r=s.queries.get(e);if(r)for(let i of r.wa)i.onError(t);s.queries.delete(e)}function Ou(n){n.Da.forEach((e=>{e.next()}))}var eu,Af;(Af=eu||(eu={})).Fa="default",Af.Cache="cache";var tu=class{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){let s=[];for(let r of e.docChanges)r.type!==3&&s.push(r);e=new cs(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=cs.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==eu.Cache}};var Ao=class{constructor(e){this.key=e}},So=class{constructor(e){this.key=e}},nu=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=te(),this.mutatedKeys=te(),this.Xa=ym(e),this.eu=new Eo(this.Xa)}get tu(){return this.Ha}nu(e,t){let s=t?t.ru:new To,r=t?t.eu:this.eu,i=t?t.mutatedKeys:this.mutatedKeys,a=r,c=!1,l=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,d=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((h,g)=>{let y=r.get(h),v=Fo(this.query,g)?g:null,w=!!y&&this.mutatedKeys.has(y.key),T=!!v&&(v.hasLocalMutations||this.mutatedKeys.has(v.key)&&v.hasCommittedMutations),R=!1;y&&v?y.data.isEqual(v.data)?w!==T&&(s.track({type:3,doc:v}),R=!0):this.iu(y,v)||(s.track({type:2,doc:v}),R=!0,(l&&this.Xa(v,l)>0||d&&this.Xa(v,d)<0)&&(c=!0)):!y&&v?(s.track({type:0,doc:v}),R=!0):y&&!v&&(s.track({type:1,doc:y}),R=!0,(l||d)&&(c=!0)),R&&(v?(a=a.add(v),i=T?i.add(h):i.delete(h)):(a=a.delete(h),i=i.delete(h)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let h=this.query.limitType==="F"?a.last():a.first();a=a.delete(h.key),i=i.delete(h.key),s.track({type:1,doc:h})}return{eu:a,ru:s,Ds:c,mutatedKeys:i}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,r){let i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let a=e.ru.pa();a.sort(((h,g)=>(function(v,w){let T=R=>{switch(R){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return W(20277,{At:R})}};return T(v)-T(w)})(h.type,g.type)||this.Xa(h.doc,g.doc))),this.su(s),r=r!=null&&r;let c=t&&!r?this.ou():[],l=this.Za.size===0&&this.current&&!r?1:0,d=l!==this.Ya;return this.Ya=l,a.length!==0||d?{snapshot:new cs(this.query,e.eu,i,a,e.mutatedKeys,l===0,d,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new To,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=te(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));let t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new So(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new Ao(s))})),t}uu(e){this.Ha=e.qs,this.Za=te();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return cs.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Lu="SyncEngine",su=class{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}},ru=class{constructor(e){this.key=e,this.lu=!1}},iu=class{constructor(e,t,s,r,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new Et((c=>gm(c)),Mo),this.Tu=new Map,this.Iu=new Set,this.du=new de(H.comparator),this.Eu=new Map,this.Au=new Ir,this.Ru={},this.Vu=new Map,this.mu=wr.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function _I(n,e,t=!0){let s=Jm(n),r,i=s.Pu.get(e);return i?(s.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.cu()):r=await Hm(s,e,t,!0),r}async function vI(n,e){let t=Jm(n);await Hm(t,e,!0,!1)}async function Hm(n,e,t,s){let r=await eI(n.localStore,rt(e)),i=r.targetId,a=n.sharedClientState.addLocalQueryTarget(i,t),c;return s&&(c=await bI(n,e,i,a==="current",r.resumeToken)),n.isPrimaryClient&&t&&Fm(n.remoteStore,r),c}async function bI(n,e,t,s,r){n.gu=(g,y,v)=>(async function(T,R,C,D){let O=R.view.nu(C);O.Ds&&(O=await bf(T.localStore,R.query,!1).then((({documents:A})=>R.view.nu(A,O))));let M=D&&D.targetChanges.get(R.targetId),K=D&&D.targetMismatches.get(R.targetId)!=null,G=R.view.applyChanges(O,T.isPrimaryClient,M,K);return xf(T,R.targetId,G._u),G.snapshot})(n,g,y,v);let i=await bf(n.localStore,e,!0),a=new nu(e,i.qs),c=a.nu(i.documents),l=vr.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",r),d=a.applyChanges(c,n.isPrimaryClient,l);xf(n,t,d._u);let h=new su(e,t,a);return n.Pu.set(e,h),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),d.snapshot}async function wI(n,e,t){let s=Q(n),r=s.Pu.get(e),i=s.Tu.get(r.targetId);if(i.length>1)return s.Tu.set(r.targetId,i.filter((a=>!Mo(a,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(r.targetId),s.sharedClientState.isActiveQueryTarget(r.targetId)||await Ml(s.localStore,r.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(r.targetId),t&&ku(s.remoteStore,r.targetId),ou(s,r.targetId)})).catch(fs)):(ou(s,r.targetId),await Ml(s.localStore,r.targetId,!0))}async function II(n,e){let t=Q(n),s=t.Pu.get(e),r=t.Tu.get(s.targetId);t.isPrimaryClient&&r.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),ku(t.remoteStore,s.targetId))}async function EI(n,e,t){let s=kI(n);try{let r=await(function(a,c){let l=Q(a),d=ye.now(),h=c.reduce(((v,w)=>v.add(w.key)),te()),g,y;return l.persistence.runTransaction("Locally write mutations","readwrite",(v=>{let w=Tt(),T=te();return l.Os.getEntries(v,h).next((R=>{w=R,w.forEach(((C,D)=>{D.isValidDocument()||(T=T.add(C))}))})).next((()=>l.localDocuments.getOverlayedDocuments(v,w))).next((R=>{g=R;let C=[];for(let D of c){let O=Sw(D,g.get(D.key).overlayedDocument);O!=null&&C.push(new at(D.key,O,lm(O.value.mapValue),vt.exists(!0)))}return l.mutationQueue.addMutationBatch(v,d,C,c)})).next((R=>{y=R;let C=R.applyToLocalDocumentSet(g,T);return l.documentOverlayCache.saveOverlays(v,R.batchId,C)}))})).then((()=>({batchId:y.batchId,changes:vm(g)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),(function(a,c,l){let d=a.Ru[a.currentUser.toKey()];d||(d=new de(X)),d=d.insert(c,l),a.Ru[a.currentUser.toKey()]=d})(s,r.batchId,t),await Rr(s,r.changes),await jo(s.remoteStore)}catch(r){let i=$u(r,"Failed to persist write");t.reject(i)}}async function Gm(n,e){let t=Q(n);try{let s=await Yw(t.localStore,e);e.targetChanges.forEach(((r,i)=>{let a=t.Eu.get(i);a&&(re(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?a.lu=!0:r.modifiedDocuments.size>0?re(a.lu,14607):r.removedDocuments.size>0&&(re(a.lu,42227),a.lu=!1))})),await Rr(t,s,e)}catch(s){await fs(s)}}function Sf(n,e,t){let s=Q(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){let r=[];s.Pu.forEach(((i,a)=>{let c=a.view.va(e);c.snapshot&&r.push(c.snapshot)})),(function(a,c){let l=Q(a);l.onlineState=c;let d=!1;l.queries.forEach(((h,g)=>{for(let y of g.wa)y.va(c)&&(d=!0)})),d&&Ou(l)})(s.eventManager,e),r.length&&s.hu.J_(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function TI(n,e,t){let s=Q(n);s.sharedClientState.updateQueryState(e,"rejected",t);let r=s.Eu.get(e),i=r&&r.key;if(i){let a=new de(H.comparator);a=a.insert(i,Je.newNoDocument(i,J.min()));let c=te().add(i),l=new lo(J.min(),new Map,new de(X),a,c);await Gm(s,l),s.du=s.du.remove(i),s.Eu.delete(e),Vu(s)}else await Ml(s.localStore,e,!1).then((()=>ou(s,e,t))).catch(fs)}async function AI(n,e){let t=Q(n),s=e.batch.batchId;try{let r=await Jw(t.localStore,e);Km(t,s,null),Wm(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await Rr(t,r)}catch(r){await fs(r)}}async function SI(n,e,t){let s=Q(n);try{let r=await(function(a,c){let l=Q(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",(d=>{let h;return l.mutationQueue.lookupMutationBatch(d,c).next((g=>(re(g!==null,37113),h=g.keys(),l.mutationQueue.removeMutationBatch(d,g)))).next((()=>l.mutationQueue.performConsistencyCheck(d))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(d,h,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,h))).next((()=>l.localDocuments.getDocuments(d,h)))}))})(s.localStore,e);Km(s,e,t),Wm(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await Rr(s,r)}catch(r){await fs(r)}}function Wm(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function Km(n,e,t){let s=Q(n),r=s.Ru[s.currentUser.toKey()];if(r){let i=r.get(e);i&&(t?i.reject(t):i.resolve(),r=r.remove(e)),s.Ru[s.currentUser.toKey()]=r}}function ou(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||Qm(n,s)}))}function Qm(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(ku(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Vu(n))}function xf(n,e,t){for(let s of t)s instanceof Ao?(n.Au.addReference(s.key,e),xI(n,s)):s instanceof So?(B(Lu,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||Qm(n,s.key)):W(19791,{yu:s})}function xI(n,e){let t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||(B(Lu,"New document in limbo: "+t),n.Iu.add(s),Vu(n))}function Vu(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new H(ce.fromString(e)),s=n.mu.next();n.Eu.set(s,new ru(t)),n.du=n.du.insert(t,s),Fm(n.remoteStore,new br(rt(Su(t.path)),s,"TargetPurposeLimboResolution",Xn.ue))}}async function Rr(n,e,t){let s=Q(n),r=[],i=[],a=[];s.Pu.isEmpty()||(s.Pu.forEach(((c,l)=>{a.push(s.gu(l,e,t).then((d=>{var h;if((d||t)&&s.isPrimaryClient){let g=d?!d.fromCache:(h=t?.targetChanges.get(l.targetId))===null||h===void 0?void 0:h.current;s.sharedClientState.updateQueryState(l.targetId,g?"current":"not-current")}if(d){r.push(d);let g=$l.Es(l.targetId,d);i.push(g)}})))})),await Promise.all(a),s.hu.J_(r),await(async function(l,d){let h=Q(l);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>L.forEach(d,(y=>L.forEach(y.Is,(v=>h.persistence.referenceDelegate.addReference(g,y.targetId,v))).next((()=>L.forEach(y.ds,(v=>h.persistence.referenceDelegate.removeReference(g,y.targetId,v)))))))))}catch(g){if(!ms(g))throw g;B(Pu,"Failed to update sequence numbers: "+g)}for(let g of d){let y=g.targetId;if(!g.fromCache){let v=h.Fs.get(y),w=v.snapshotVersion,T=v.withLastLimboFreeSnapshotVersion(w);h.Fs=h.Fs.insert(y,T)}}})(s.localStore,i))}async function RI(n,e){let t=Q(n);if(!t.currentUser.isEqual(e)){B(Lu,"User change. New user:",e.toKey());let s=await Vm(t.localStore,e);t.currentUser=e,(function(i,a){i.Vu.forEach((c=>{c.forEach((l=>{l.reject(new U($.CANCELLED,a))}))})),i.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await Rr(t,s.Bs)}}function PI(n,e){let t=Q(n),s=t.Eu.get(e);if(s&&s.lu)return te().add(s.key);{let r=te(),i=t.Tu.get(e);if(!i)return r;for(let a of i){let c=t.Pu.get(a);r=r.unionWith(c.view.tu)}return r}}function Jm(n){let e=Q(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Gm.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=PI.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=TI.bind(null,e),e.hu.J_=gI.bind(null,e.eventManager),e.hu.pu=yI.bind(null,e.eventManager),e}function kI(n){let e=Q(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=AI.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=SI.bind(null,e),e}var ls=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Uo(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return Qw(this.persistence,new Ll,e.initialUser,this.serializer)}Du(e){return new go(Dl.Vi,this.serializer)}bu(e){return new Fl}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};ls.provider={build:()=>new ls};var au=class extends ls{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){re(this.persistence.referenceDelegate instanceof yo,46915);let s=this.persistence.referenceDelegate.garbageCollector;return new bl(s,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?ze.withCacheSize(this.cacheSizeBytes):ze.DEFAULT;return new go((s=>yo.Vi(s,t)),this.serializer)}};var Er=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>Sf(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=RI.bind(null,this.syncEngine),await pI(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Zl})()}createDatastore(e){let t=Uo(e.databaseInfo.databaseId),s=(function(i){return new ql(i)})(e.databaseInfo);return(function(i,a,c,l){return new Kl(i,a,c,l)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,r,i,a,c){return new Jl(s,r,i,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>Sf(this.syncEngine,t,0)),(function(){return vo.C()?new vo:new Ul})())}createSyncEngine(e,t){return(function(r,i,a,c,l,d,h){let g=new iu(r,i,a,c,l,d);return h&&(g.fu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(r){let i=Q(r);B(In,"RemoteStore shutting down."),i.Ia.add(5),await xr(i),i.Ea.shutdown(),i.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Er.provider={build:()=>new Er};var cu=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):bt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};var Ht="FirestoreClient",lu=class{constructor(e,t,s,r,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=r,this.user=be.UNAUTHENTICATED,this.clientId=pr.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(s,(async a=>{B(Ht,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(s,(a=>(B(Ht,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new _t;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let s=$u(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}};async function Nc(n,e){n.asyncQueue.verifyOperationInProgress(),B(Ht,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async r=>{s.isEqual(r)||(await Vm(e.localStore,r),s=r)})),e.persistence.setDatabaseDeletedListener((()=>{jt("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{B("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((r=>{jt("Terminating Firestore due to IndexedDb database deletion failed",r)}))})),n._offlineComponents=e}async function Rf(n,e){n.asyncQueue.verifyOperationInProgress();let t=await CI(n);B(Ht,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>Ef(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,r)=>Ef(e.remoteStore,r))),n._onlineComponents=e}async function CI(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){B(Ht,"Using user provided OfflineComponentProvider");try{await Nc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(r){return r.name==="FirebaseError"?r.code===$.FAILED_PRECONDITION||r.code===$.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(t))throw t;jt("Error using user provided cache. Falling back to memory cache: "+t),await Nc(n,new ls)}}else B(Ht,"Using default OfflineComponentProvider"),await Nc(n,new au(void 0));return n._offlineComponents}async function Ym(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(B(Ht,"Using user provided OnlineComponentProvider"),await Rf(n,n._uninitializedComponentsProvider._online)):(B(Ht,"Using default OnlineComponentProvider"),await Rf(n,new Er))),n._onlineComponents}function NI(n){return Ym(n).then((e=>e.syncEngine))}async function Pf(n){let e=await Ym(n),t=e.eventManager;return t.onListen=_I.bind(null,e.syncEngine),t.onUnlisten=wI.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=vI.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=II.bind(null,e.syncEngine),t}function Xm(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var kf=new Map;var Zm="firestore.googleapis.com",Cf=!0,xo=class{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new U($.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Zm,this.ssl=Cf}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Cf;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Lm;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Gw)throw new U($.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}qb("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Xm((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new U($.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new U($.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new U($.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,r){return s.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},us=class{constructor(e,t,s,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new xo({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new U($.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new U($.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new xo(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new Dc;switch(s.type){case"firstParty":return new Vc(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new U($.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let s=kf.get(t);s&&(B("ComponentProvider","Removing Datastore"),kf.delete(t),s.terminate())})(this),Promise.resolve()}};function DI(n,e,t,s={}){var r;n=Vt(n,us);let i=kt(e),a=n._getSettings(),c=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),l=`${e}:${t}`;i&&(ai(`https://${l}`),ci("Firestore",!0)),a.host!==Zm&&a.host!==l&&jt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let d=Object.assign(Object.assign({},a),{host:l,ssl:i,emulatorOptions:s});if(!Ze(d,c)&&(n._setSettings(d),s.mockUserToken)){let h,g;if(typeof s.mockUserToken=="string")h=s.mockUserToken,g=be.MOCK_USER;else{h=_h(s.mockUserToken,(r=n._app)===null||r===void 0?void 0:r.options.projectId);let y=s.mockUserToken.sub||s.mockUserToken.user_id;if(!y)throw new U($.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new be(y)}n._authCredentials=new $c(new to(h,g))}}var ds=class n{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Ee=class n{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Mt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(Sr(t,n._jsonSchema))return new n(e,s||null,new H(ce.fromString(t.referencePath)))}};Ee._jsonSchemaVersion="firestore/documentReference/1.0",Ee._jsonSchema={type:ge("string",Ee._jsonSchemaVersion),referencePath:ge("string")};var Mt=class n extends ds{constructor(e,t,s){super(e,t,Su(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ee(this.firestore,null,new H(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Pr(n,e,...t){if(n=he(n),Ff("collection","path",e),n instanceof us){let s=ce.fromString(e,...t);return Wp(s),new Mt(n,null,s)}{if(!(n instanceof Ee||n instanceof Mt))throw new U($.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(ce.fromString(e,...t));return Wp(s),new Mt(n.firestore,null,s)}}function kr(n,e,...t){if(n=he(n),arguments.length===1&&(e=pr.newId()),Ff("doc","path",e),n instanceof us){let s=ce.fromString(e,...t);return Gp(s),new Ee(n,null,new H(s))}{if(!(n instanceof Ee||n instanceof Mt))throw new U($.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(ce.fromString(e,...t));return Gp(s),new Ee(n.firestore,n instanceof Mt?n.converter:null,new H(s))}}var Nf="AsyncQueue",Ro=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new bo(this,"async_queue_retry"),this.oc=()=>{let s=Cc();s&&B(Nf,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;let t=Cc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=Cc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));let t=new _t;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!ms(e))throw e;B(Nf,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){let t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,bt("INTERNAL UNHANDLED ERROR: ",Df(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let r=Yl.createAndSchedule(this,e,t,s,(i=>this.lc(i)));return this.ec.push(r),r}ac(){this.tc&&W(47125,{hc:Df(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function Df(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function $f(n){return(function(t,s){if(typeof t!="object"||t===null)return!1;let r=t;for(let i of s)if(i in r&&typeof r[i]=="function")return!0;return!1})(n,["next","error","complete"])}var Gt=class extends us{constructor(e,t,s,r){super(e,t,s,r),this.type="firestore",this._queue=new Ro,this._persistenceKey=r?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Ro(e),this._firestoreClient=void 0,await e}}};function eg(n,e){let t=typeof n=="object"?n:hi(),s=typeof n=="string"?n:e||oo,r=zs(t,"firestore").getImmediate({identifier:s});if(!r._initialized){let i=yh("firestore");i&&DI(r,...i)}return r}function tg(n){if(n._terminated)throw new U($.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||$I(n),n._firestoreClient}function $I(n){var e,t,s;let r=n._freezeSettings(),i=(function(c,l,d,h){return new jc(c,l,d,h.host,h.ssl,h.experimentalForceLongPolling,h.experimentalAutoDetectLongPolling,Xm(h.experimentalLongPollingOptions),h.useFetchStreams,h.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,r);n._componentsProvider||!((t=r.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=r.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:r.localCache._offlineComponentProvider,_online:r.localCache._onlineComponentProvider}),n._firestoreClient=new lu(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(c){let l=c?._online.build();return{_offline:c?._offline.build(l),_online:l}})(n._componentsProvider))}var Ft=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(ke.fromBase64String(e))}catch(t){throw new U($.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(ke.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Sr(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};Ft._jsonSchemaVersion="firestore/bytes/1.0",Ft._jsonSchema={type:ge("string",Ft._jsonSchemaVersion),bytes:ge("string")};var hs=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new U($.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Fe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Tr=class{constructor(e){this._methodName=e}};var Ut=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new U($.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new U($.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return X(this._lat,e._lat)||X(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Sr(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Ut._jsonSchemaVersion="firestore/geoPoint/1.0",Ut._jsonSchema={type:ge("string",Ut._jsonSchemaVersion),latitude:ge("number"),longitude:ge("number")};var Bt=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,r){if(s.length!==r.length)return!1;for(let i=0;i<s.length;++i)if(s[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Sr(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new U($.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Bt._jsonSchemaVersion="firestore/vectorValue/1.0",Bt._jsonSchema={type:ge("string",Bt._jsonSchemaVersion),vectorValues:ge("object")};var OI=/^__.*__$/,uu=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new at(e,this.data,this.fieldMask,t,this.fieldTransforms):new wn(e,this.data,t,this.fieldTransforms)}},Po=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return new at(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function ng(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw W(40011,{Ec:n})}}var du=class n{constructor(e,t,s,r,i,a){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=r,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.fc(e),r}gc(e){var t;let s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.Ac(),r}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Co(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(ng(this.Ec)&&OI.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},hu=class{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||Uo(e)}Dc(e,t,s,r=!1){return new du({Ec:e,methodName:t,bc:s,path:Fe.emptyPath(),mc:!1,Sc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Mu(n){let e=n._freezeSettings(),t=Uo(n._databaseId);return new hu(n._databaseId,!!e.ignoreUndefinedProperties,t)}function LI(n,e,t,s,r,i={}){let a=n.Dc(i.merge||i.mergeFields?2:0,e,t,r);Fu("Data must be an object, but it was:",a,s);let c=sg(s,a),l,d;if(i.merge)l=new qe(a.fieldMask),d=a.fieldTransforms;else if(i.mergeFields){let h=[];for(let g of i.mergeFields){let y=pu(e,g,t);if(!a.contains(y))throw new U($.INVALID_ARGUMENT,`Field '${y}' is specified in your field mask but missing from your input data.`);ig(h,y)||h.push(y)}l=new qe(h),d=a.fieldTransforms.filter((g=>l.covers(g.field)))}else l=null,d=a.fieldTransforms;return new uu(new Me(c),l,d)}var ko=class n extends Tr{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function VI(n,e,t,s){let r=n.Dc(1,e,t);Fu("Data must be an object, but it was:",r,s);let i=[],a=Me.empty();Wt(s,((l,d)=>{let h=Uu(e,l,t);d=he(d);let g=r.gc(h);if(d instanceof ko)i.push(h);else{let y=Cr(d,g);y!=null&&(i.push(h),a.set(h,y))}}));let c=new qe(i);return new Po(a,c,r.fieldTransforms)}function MI(n,e,t,s,r,i){let a=n.Dc(1,e,t),c=[pu(e,s,t)],l=[r];if(i.length%2!=0)throw new U($.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let y=0;y<i.length;y+=2)c.push(pu(e,i[y])),l.push(i[y+1]);let d=[],h=Me.empty();for(let y=c.length-1;y>=0;--y)if(!ig(d,c[y])){let v=c[y],w=l[y];w=he(w);let T=a.gc(v);if(w instanceof ko)d.push(v);else{let R=Cr(w,T);R!=null&&(d.push(v),h.set(v,R))}}let g=new qe(d);return new Po(h,g,a.fieldTransforms)}function FI(n,e,t,s=!1){return Cr(t,n.Dc(s?4:3,e))}function Cr(n,e){if(rg(n=he(n)))return Fu("Unsupported field value:",e,n),sg(n,e);if(n instanceof Tr)return(function(s,r){if(!ng(r.Ec))throw r.wc(`${s._methodName}() can only be used with update() and set()`);if(!r.path)throw r.wc(`${s._methodName}() is not currently supported inside arrays`);let i=s._toFieldTransform(r);i&&r.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,r){let i=[],a=0;for(let c of s){let l=Cr(c,r.yc(a));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),a++}return{arrayValue:{values:i}}})(n,e)}return(function(s,r){if((s=he(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return ww(r.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let i=ye.fromDate(s);return{timestampValue:fo(r.serializer,i)}}if(s instanceof ye){let i=new ye(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:fo(r.serializer,i)}}if(s instanceof Ut)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Ft)return{bytesValue:Pm(r.serializer,s._byteString)};if(s instanceof Ee){let i=r.databaseId,a=s.firestore._databaseId;if(!a.isEqual(i))throw r.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Ru(s.firestore._databaseId||r.databaseId,s._key.path)}}if(s instanceof Bt)return(function(a,c){return{mapValue:{fields:{[wu]:{stringValue:Iu},[Zn]:{arrayValue:{values:a.toArray().map((d=>{if(typeof d!="number")throw c.wc("VectorValues must only contain numeric values.");return xu(c.serializer,d)}))}}}}}})(s,r);throw r.wc(`Unsupported field value: ${Oo(s)}`)})(n,e)}function sg(n,e){let t={};return tm(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Wt(n,((s,r)=>{let i=Cr(r,e.Vc(s));i!=null&&(t[s]=i)})),{mapValue:{fields:t}}}function rg(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ye||n instanceof Ut||n instanceof Ft||n instanceof Ee||n instanceof Tr||n instanceof Bt)}function Fu(n,e,t){if(!rg(t)||!Uf(t)){let s=Oo(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function pu(n,e,t){if((e=he(e))instanceof hs)return e._internalPath;if(typeof e=="string")return Uu(n,e);throw Co("Field path arguments must be of type string or ",n,!1,void 0,t)}var UI=new RegExp("[~\\*/\\[\\]]");function Uu(n,e,t){if(e.search(UI)>=0)throw Co(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new hs(...e.split("."))._internalPath}catch{throw Co(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Co(n,e,t,s,r){let i=s&&!s.isEmpty(),a=r!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||a)&&(l+=" (found",i&&(l+=` in field ${s}`),a&&(l+=` in document ${r}`),l+=")"),new U($.INVALID_ARGUMENT,c+n+l)}function ig(n,e){return n.some((t=>t.isEqual(e)))}var No=class{constructor(e,t,s,r,i){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Ee(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new fu(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Bu("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},fu=class extends No{data(){return super.data()}};function Bu(n,e){return typeof e=="string"?Uu(n,e):e instanceof hs?e._internalPath:e._delegate._internalPath}function BI(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new U($.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Ar=class{},mu=class extends Ar{};function ju(n,e,...t){let s=[];e instanceof Ar&&s.push(e),s=s.concat(t),(function(i){let a=i.filter((l=>l instanceof gu)).length,c=i.filter((l=>l instanceof Do)).length;if(a>1||a>0&&c>0)throw new U($.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(let r of s)n=r._apply(n);return n}var Do=class n extends mu{constructor(e,t,s){super(),this._field=e,this._op=t,this._value=s,this.type="where"}static _create(e,t,s){return new n(e,t,s)}_apply(e){let t=this._parse(e);return og(e._query,t),new ds(e.firestore,e.converter,tl(e._query,t))}_parse(e){let t=Mu(e.firestore);return(function(i,a,c,l,d,h,g){let y;if(d.isKeyField()){if(h==="array-contains"||h==="array-contains-any")throw new U($.INVALID_ARGUMENT,`Invalid Query. You can't perform '${h}' queries on documentId().`);if(h==="in"||h==="not-in"){Lf(g,h);let w=[];for(let T of g)w.push(Of(l,i,T));y={arrayValue:{values:w}}}else y=Of(l,i,g)}else h!=="in"&&h!=="not-in"&&h!=="array-contains-any"||Lf(g,h),y=FI(c,a,g,h==="in"||h==="not-in");return me.create(d,h,y)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function zu(n,e,t){let s=e,r=Bu("where",n);return Do._create(r,s,t)}var gu=class n extends Ar{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((s=>s._parse(e))).filter((s=>s.getFilters().length>0));return t.length===1?t[0]:Ye.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(r,i){let a=r,c=i.getFlattenedFilters();for(let l of c)og(a,l),a=tl(a,l)})(e._query,t),new ds(e.firestore,e.converter,tl(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function Of(n,e,t){if(typeof(t=he(t))=="string"){if(t==="")throw new U($.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!mm(e)&&t.indexOf("/")!==-1)throw new U($.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let s=e.path.child(ce.fromString(t));if(!H.isDocumentKey(s))throw new U($.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return ef(n,new H(s))}if(t instanceof Ee)return ef(n,t._key);throw new U($.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Oo(t)}.`)}function Lf(n,e){if(!Array.isArray(n)||n.length===0)throw new U($.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function og(n,e){let t=(function(r,i){for(let a of r)for(let c of a.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new U($.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new U($.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var yu=class{convertValue(e,t="none"){switch(zt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ae(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(It(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw W(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let s={};return Wt(e,((r,i)=>{s[r]=this.convertValue(i,t)})),s}convertVectorValue(e){var t,s,r;let i=(r=(s=(t=e.fields)===null||t===void 0?void 0:t[Zn].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.map((a=>ae(a.doubleValue)));return new Bt(i)}convertGeoPoint(e){return new Ut(ae(e.latitude),ae(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let s=Vo(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(gr(e));default:return null}}convertTimestamp(e){let t=wt(e);return new ye(t.seconds,t.nanos)}convertDocumentKey(e,t){let s=ce.fromString(e);re(Om(s),9688,{name:e});let r=new ao(s.get(1),s.get(3)),i=new H(s.popFirst(5));return r.isEqual(t)||bt(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};function jI(n,e,t){let s;return s=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,s}var fn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},mn=class n extends No{constructor(e,t,s,r,i,a){super(e,t,s,r,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Qn(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let s=this._document.data.field(Bu("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new U($.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};mn._jsonSchemaVersion="firestore/documentSnapshot/1.0",mn._jsonSchema={type:ge("string",mn._jsonSchemaVersion),bundleSource:ge("string","DocumentSnapshot"),bundleName:ge("string"),bundle:ge("string")};var Qn=class extends mn{data(e={}){return super.data(e)}},Jn=class n{constructor(e,t,s,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new fn(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new Qn(this._firestore,this._userDataWriter,s.key,s,new fn(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new U($.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let a=0;return r._snapshot.docChanges.map((c=>{let l=new Qn(r._firestore,r._userDataWriter,c.doc.key,c.doc,new fn(r._snapshot.mutatedKeys.has(c.doc.key),r._snapshot.fromCache),r.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}}))}{let a=r._snapshot.oldDocs;return r._snapshot.docChanges.filter((c=>i||c.type!==3)).map((c=>{let l=new Qn(r._firestore,r._userDataWriter,c.doc.key,c.doc,new fn(r._snapshot.mutatedKeys.has(c.doc.key),r._snapshot.fromCache),r.query.converter),d=-1,h=-1;return c.type!==0&&(d=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),h=a.indexOf(c.doc.key)),{type:zI(c.type),doc:l,oldIndex:d,newIndex:h}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new U($.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=pr.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],s=[],r=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),s.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function zI(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return W(61501,{type:n})}}Jn._jsonSchemaVersion="firestore/querySnapshot/1.0",Jn._jsonSchema={type:ge("string",Jn._jsonSchemaVersion),bundleSource:ge("string","QuerySnapshot"),bundleName:ge("string"),bundle:ge("string")};var $o=class extends yu{constructor(e){super(),this.firestore=e}convertBytes(e){return new Ft(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ee(this.firestore,null,t)}};function ag(n,e,t,...s){n=Vt(n,Ee);let r=Vt(n.firestore,Gt),i=Mu(r),a;return a=typeof(e=he(e))=="string"||e instanceof hs?MI(i,"updateDoc",n._key,e,t,s):VI(i,"updateDoc",n._key,e),Wu(r,[a.toMutation(n._key,vt.exists(!0))])}function qu(n){return Wu(Vt(n.firestore,Gt),[new _r(n._key,vt.none())])}function Hu(n,e){let t=Vt(n.firestore,Gt),s=kr(n),r=jI(n.converter,e);return Wu(t,[LI(Mu(n.firestore),"addDoc",s._key,r,n.converter!==null,{}).toMutation(s._key,vt.exists(!1))]).then((()=>s))}function Gu(n,...e){var t,s,r;n=he(n);let i={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||$f(e[a])||(i=e[a++]);let c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if($f(e[a])){let g=e[a];e[a]=(t=g.next)===null||t===void 0?void 0:t.bind(g),e[a+1]=(s=g.error)===null||s===void 0?void 0:s.bind(g),e[a+2]=(r=g.complete)===null||r===void 0?void 0:r.bind(g)}let l,d,h;if(n instanceof Ee)d=Vt(n.firestore,Gt),h=Su(n._key.path),l={next:g=>{e[a]&&e[a](qI(d,n,g))},error:e[a+1],complete:e[a+2]};else{let g=Vt(n,ds);d=Vt(g.firestore,Gt),h=g._query;let y=new $o(d);l={next:v=>{e[a]&&e[a](new Jn(d,y,g,v))},error:e[a+1],complete:e[a+2]},BI(n._query)}return(function(y,v,w,T){let R=new cu(T),C=new tu(v,R,w);return y.asyncQueue.enqueueAndForget((async()=>fI(await Pf(y),C))),()=>{R.Ou(),y.asyncQueue.enqueueAndForget((async()=>mI(await Pf(y),C)))}})(tg(d),h,c,l)}function Wu(n,e){return(function(s,r){let i=new _t;return s.asyncQueue.enqueueAndForget((async()=>EI(await NI(s),r,i))),i.promise})(tg(n),e)}function qI(n,e,t){let s=t.docs.get(e._key),r=new $o(n);return new mn(n,r,e._key,s,new fn(t.hasPendingWrites,t.fromCache),e.converter)}(function(e,t=!0){(function(r){ps=r})($t),Dt(new Be("firestore",((s,{instanceIdentifier:r,options:i})=>{let a=s.getProvider("app").getImmediate(),c=new Gt(new Oc(s.getProvider("auth-internal")),new Mc(a,s.getProvider("app-check-internal")),(function(d,h){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new U($.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ao(d.options.projectId,h)})(a,r),a);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c}),"PUBLIC").setMultipleInstances(!0)),Ke(jp,zp,e),Ke(jp,zp,"esm2017")})();var Ku={apiKey:"AIzaSyA4xqPpLmVWDmozxSEiXi8CRpNlQW_c4PQ",appId:"1:639999146694:web:6017805d70549227c5f5c7",authDomain:"inner-tube-94flp.firebaseapp.com",messagingSenderId:"639999146694",projectId:"inner-tube-94flp",projectNumber:"639999146694",storageBucket:"inner-tube-94flp.firebasestorage.app",version:"2",firestoreDatabaseId:"quant-terminal-db"};function cg(){let n=new URL(window.location.href);return n.hostname==="127.0.0.1"?(n.hostname="localhost",window.location.replace(n.toString()),!0):!1}var lg=ja(Ku),Tn=eg(lg,Ku.firestoreDatabaseId),At=Ic(lg),An={CREATE:"create",UPDATE:"update",DELETE:"delete",LIST:"list",GET:"get",WRITE:"write"};function Sn(n,e,t){let s=At.currentUser,r={error:n instanceof Error?n.message:String(n),operationType:e,path:t,authInfo:{userId:s?.uid||null,email:s?.email||null,emailVerified:s?.emailVerified??null,isAnonymous:s?.isAnonymous??null,tenantId:s?.tenantId||null,providerInfo:s?.providerData?.map(i=>({providerId:i.providerId,email:i.email}))||[]}};throw console.error("Firestore Error: ",JSON.stringify(r)),new Error(JSON.stringify(r))}async function ug(){let n=new cn;return n.setCustomParameters({prompt:"select_account"}),wc(At,n)}async function dg(){return _c(At)}function hg(n){return yc(At,n)}async function Qu(){let n=At.currentUser;return n?{Authorization:`Bearer ${await n.getIdToken()}`}:{}}function pg(){try{return window.self!==window.top}catch{return!0}}function fg(n){let e=n?.code||"";return["auth/popup-blocked","auth/popup-closed-by-user","auth/cancelled-popup-request","auth/unauthorized-domain"].includes(e)}function mg(n,e,t){let s=ju(Pr(Tn,"watchlist"),zu("ownerId","==",n));return Gu(s,r=>{let i=r.docs.map(a=>({id:a.id,...a.data()})).sort((a,c)=>String(c.updatedAt||"").localeCompare(String(a.updatedAt||"")));e(i)},r=>{try{Sn(r,An.LIST,"watchlist")}catch(i){t?.(i)}})}function gg(n,e,t){let s=ju(Pr(Tn,"notes"),zu("ownerId","==",n));return Gu(s,r=>{let i=r.docs.map(a=>({id:a.id,...a.data()})).sort((a,c)=>String(c.tradeDate||"").localeCompare(String(a.tradeDate||""))||String(c.updatedAt||"").localeCompare(String(a.updatedAt||"")));e(i)},r=>{try{Sn(r,An.LIST,"notes")}catch(i){t?.(i)}})}async function ys(n){let e=At.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),s={ownerId:e.uid,code:String(n.code||"").trim().slice(0,20),name:String(n.name||"").trim().slice(0,60),sector:String(n.sector||"").trim().slice(0,60),entryPlan:String(n.entryPlan||"").trim().slice(0,300),stopLoss:String(n.stopLoss||"").trim().slice(0,200),positionPlan:String(n.positionPlan||"").trim().slice(0,80),status:["watching","holding","exited","skipped"].includes(n.status)?n.status:"watching",note:String(n.note||"").trim().slice(0,600),createdAt:t,updatedAt:t};try{return await Hu(Pr(Tn,"watchlist"),s)}catch(r){Sn(r,An.CREATE,"watchlist")}}async function Ju(n,e){let t=new Date().toISOString(),s={...e.sector!==void 0?{sector:String(e.sector).trim().slice(0,60)}:{},...e.entryPlan!==void 0?{entryPlan:String(e.entryPlan).trim().slice(0,300)}:{},...e.stopLoss!==void 0?{stopLoss:String(e.stopLoss).trim().slice(0,200)}:{},...e.positionPlan!==void 0?{positionPlan:String(e.positionPlan).trim().slice(0,80)}:{},...e.status!==void 0&&["watching","holding","exited","skipped"].includes(e.status)?{status:e.status}:{},...e.note!==void 0?{note:String(e.note).trim().slice(0,600)}:{},updatedAt:t};try{return await ag(kr(Tn,"watchlist",n),s)}catch(r){Sn(r,An.UPDATE,`watchlist/${n}`)}}async function yg(n){try{return await qu(kr(Tn,"watchlist",n))}catch(e){Sn(e,An.DELETE,`watchlist/${n}`)}}async function _g(n){let e=At.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),s=Math.min(100,Math.max(0,Math.round(Number(n.moodScore)||50))),r={ownerId:e.uid,tradeDate:String(n.tradeDate||"").trim().slice(0,10),title:String(n.title||"").trim().slice(0,120),content:String(n.content||"").trim().slice(0,3e3),discipline:["followed","partial","violated"].includes(n.discipline)?n.discipline:"followed",moodScore:s,createdAt:t,updatedAt:t};try{return await Hu(Pr(Tn,"notes"),r)}catch(i){Sn(i,An.CREATE,"notes")}}async function vg(n){try{return await qu(kr(Tn,"notes",n))}catch(e){Sn(e,An.DELETE,`notes/${n}`)}}if(cg())throw new Error("Redirecting to localhost for authentication");var m={tab:"intraday",intradaySub:"sectors",accountSub:"focus",snapshot:null,latestSnapshot:null,fupanla:null,fupanSub:"tianti",fupanDdMode:"zb",fupanMarketMode:"tianti",fupanHighlightMode:"highlights",fupanPoolMode:"zb",clsFundDays:"d1",clsFeedFilter:"all",clsFeedQuery:"",sectorRadar:null,sectorRadarLoading:!1,sectorRankMode:"fused",selectedZtPlateCode:"",ztPlateStocksCache:{},ztPlateStocksLoading:!1,fupanLhbMode:"matrix",fupanLhbCat:"all",lhbStockSort:{col:"net_amt",dir:"desc"},lhbRangeDays:5,lhbRangeData:null,lhbRangeLoading:!1,lhbRangeSort:"days",historyLhbData:null,historyPoolsData:null,lhbModal:{code:null,date:null,data:null,loading:!1},lhbChartMode:"kline",lhbTlineCache:{},plateModal:{code:null,name:"",data:null,loading:!1},selectedLhbStock:null,fupanDrawdownSort:"dd",fupanThemeFilter:null,fupanReasonQuery:"",selectedFupanStock:null,activeHistoryDate:null,selectedLadderStock:null,selectedFocusCode:null,confirmDeleteKey:null,confirmDeleteTimer:null,user:null,profile:null,proData:null,watchlist:[],notes:[],unsubWatchlist:null,unsubNotes:null,calc:{name:"\u8363\u8054\u79D1\u6280",close:12.6,ret10:90.91,ret30:85.29,limitPct:10},charts:{},theme:localStorage.getItem("qt_theme")||"dark"},zo={watching:{label:"\u89C2\u5BDF\u4E2D",cls:"badge-accent"},holding:{label:"\u5DF2\u4ECB\u5165",cls:"badge-up"},exited:{label:"\u5DF2\u6B62\u76C8/\u51FA",cls:"badge-down"},skipped:{label:"\u5DF2\u653E\u5F03",cls:"badge-neutral"}},ed={followed:{label:"\u4E25\u683C\u9075\u5B88",cls:"badge-down"},partial:{label:"\u57FA\u672C\u9075\u5B88",cls:"badge-warn"},violated:{label:"\u8FDD\u80CC\u7EAA\u5F8B",cls:"badge-up"}},Dr={free:{label:"\u4F53\u9A8C\u7248",cls:"badge-neutral"},standard:{label:"\u6807\u51C6\u4F1A\u5458",cls:"badge-accent"},vip:{label:"VIP \u4F1A\u5458",cls:"badge-up"}};function f(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(n,e=2800){let t=document.getElementById("toast");t&&(t.textContent=n,t.classList.remove("hidden"),clearTimeout(j._timer),j._timer=setTimeout(()=>t.classList.add("hidden"),e))}function bg(n){let e=document.getElementById("popup-fallback-banner"),t=document.getElementById("popup-fallback-text"),s=document.getElementById("open-browser-link");!e||!s||(n&&t&&(t.textContent=n),s.href=window.location.href,e.classList.remove("hidden"))}function GI(){document.getElementById("popup-fallback-banner")?.classList.add("hidden")}function wg(n){m.theme=n==="light"?"light":"dark",document.documentElement.setAttribute("data-theme",m.theme),localStorage.setItem("qt_theme",m.theme);let e=document.getElementById("theme-toggle");e&&(e.textContent=m.theme==="dark"?"\u2600":"\u263E");let t=document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",m.theme==="dark"?"#09090b":"#f4f4f5"),Jo()}function Y(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}function Kt(n){if(m.charts[n]){try{m.charts[n].dispose()}catch{}delete m.charts[n]}}function Vr(n){if(!n)return"--:--";let e=new Date(Number(n)*1e3);return Number.isNaN(e.getTime())?"--:--":e.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:!1,timeZone:"Asia/Shanghai"})}function Dg(n,e){return n==="danger"?`<span class="badge badge-up">${f(e||"\u6781\u5EA6\u5371\u9669")}</span>`:n==="warn"||n==="warning"?`<span class="badge badge-warn">${f(e||"\u8B66\u6212\u9632\u65AD\u677F")}</span>`:`<span class="badge badge-down">${f(e||"\u5B89\u5168\u57AB\u5145\u88D5")}</span>`}async function Is(){pg()&&bg("\u68C0\u6D4B\u5230\u5904\u4E8E\u5185\u5D4C\u9884\u89C8\u7A97\u53E3\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002");try{return await ug(),GI(),j("\u5DF2\u767B\u5F55 Google \u8D26\u53F7"),!0}catch(n){if(console.warn("Google \u767B\u5F55\u5F02\u5E38:",n),fg(n)){let t=(n?.code||"")==="auth/unauthorized-domain"?"\u5F53\u524D\u57DF\u540D\u767B\u5F55\u6388\u6743\u6B63\u5728\u751F\u6548\u4E2D\uFF08\u7EA6\u9700 1 \u5206\u949F\uFF09\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u6216\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u7A97\u53E3\u6253\u5F00\u3002":"\u767B\u5F55\u5F39\u7A97\u88AB\u62E6\u622A\u6216\u5DF2\u5173\u95ED\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002";bg(t),j(t,4200)}else j(`\u767B\u5F55\u5931\u8D25\uFF1A${n?.message||"\u8BF7\u7A0D\u540E\u91CD\u8BD5"}`,3500);return!1}}async function kn(){return At.currentUser?!0:Is()}function td(){let n=document.getElementById("auth-btn");if(n)if(m.user){let e=Dr[m.profile?.tier||"free"]||Dr.free,t=(m.user.displayName||m.user.email||"\u5DF2\u767B\u5F55").slice(0,8);n.classList.add("signed-in"),n.textContent=`${t} \xB7 ${e.label}`}else n.classList.remove("signed-in"),n.textContent="Google \u767B\u5F55"}function $g(n){return n==="github-pages"?"\u6700\u65B0\u5B9E\u65F6\u6E90":n==="cloud"?"\u4E91\u7AEF\u540C\u6B65":"\u5185\u7F6E\u57FA\u51C6"}function WI(){let n=document.getElementById("history-mode-banner"),e=document.getElementById("history-mode-text");!n||!e||(m.activeHistoryDate?(e.textContent=`\u6B63\u5728\u56DE\u770B\u5386\u53F2\u4EA4\u6613\u65E5 ${m.activeHistoryDate}\uFF08\u590D\u76D8\u65F6\u5149\u673A\u6A21\u5F0F\uFF0C\u89C2\u5BDF\u6C60\u4E0E\u7B14\u8BB0\u4ECD\u4E3A\u60A8\u5F53\u524D\u8D26\u6237\u6570\u636E\uFF09`,n.classList.remove("hidden")):n.classList.add("hidden"))}function KI(n){let e=Number(n)||0;return e<=0?"--":e>=1e8?`${(e/1e8).toFixed(2)}\u4EBF`:`${Math.round(e/1e4)}\u4E07`}function Ig(n){let e=n?.mood||{},t=Array.isArray(e.tianti_stocks)?e.tianti_stocks:[],s=new Map;t.forEach(a=>{let c=a.plate_name||a.sector||"\u5176\u4ED6";s.has(c)||s.set(c,{name:c,count:0,amount_yi:0,codes:[]});let l=s.get(c);l.count+=1,l.codes.push(String(a.code||""))});let r=[...s.values()].sort((a,c)=>c.count-a.count).slice(0,6),i=new Map;return r.forEach((a,c)=>a.codes.forEach(l=>i.set(l,{name:a.name,idx:c}))),{source:m.activeHistoryDate?"history-snapshot":"bundle-fallback",date:n?.meta?.report_date||"",market_stats:{up_count:Number(e.up_count)||0,down_count:Number(e.down_count)||0,zt_count:Number(e.zt_count)||t.length,dt_count:Number(e.dt_count)||0,broken_ratio:Number(e.broken_ratio)||0,yesterday_zt_perf:Number(e.yesterday_zt_perf)||0},theme_summary:r,ladder_stocks:t.map(a=>{let c=String(a.code||""),l=i.get(c),d=!!a.is_first_board;return{code:c,symbol:a.symbol||c,name:a.name||"",height:Number(a.height)||1,time_sec:Number(a.first_limit_time)||0,time_label:d?"\u4E00\u5B57":Vr(a.first_limit_time),is_one_word:d,plate_name:a.plate_name||a.sector||"",theme_name:l?.name||a.plate_name||"\u5176\u4ED6",theme_idx:l?l.idx:5,float_yi:KI(a.float_market_val),order_yi:"--",limit_reason:a.limit_reason||""}}),plate_reasons:[],panmian_highlights:(e.panmian_events||[]).map(a=>({time_sec:Number(a.time_sec)||0,time_label:Vr(a.time_sec),tag_name:a.tag_name||"\u5F02\u52A8",tag_type:Number(a.tag_type)||1,plate_name:a.plate_name||"",detail:a.detail||"",stocks:a.stocks||[]})),abnormal:n?.dingpan_lite?.abnormal||null,dist_bins:e.distribution_bins||{}}}function nd(){return m.activeHistoryDate?{...Ig(m.snapshot),lhb:m.historyLhbData||null,pools:m.historyPoolsData||null}:m.fupanla?{...m.fupanla,abnormal:m.fupanla.abnormal||m.snapshot?.dingpan_lite?.abnormal||null,dist_bins:m.fupanla.dist_bins||m.snapshot?.mood?.distribution_bins||{}}:Ig(m.snapshot)}function Ko(n,e=!1){m.snapshot=n,m.selectedLadderStock=null,m.selectedFupanStock=null;let t=n.meta||{},s=document.getElementById("header-date");if(s){let a=e?"\u5386\u53F2\u56DE\u653E":$g(n.source),c=!e&&t.stale_warning?` \xB7 \u6EDE\u540E${t.stale_days}\u5929`:"";s.textContent=`${t.report_date||"--"} \u2192 ${t.target_date||"--"} \xB7 ${a}${c}`}let r=n.strategy?.abnormal_radar||[];if(r.length>0){let a=r[0];m.calc={name:a.name||"\u793A\u4F8B\u6807\u7684",close:Number(a.latest_close)||10,ret10:Number(a.ret10)||0,ret30:Number(a.ret30)||0,limitPct:a.is_20cm?20:10}}let i=n.focus||[];i.length>0&&!i.some(a=>a.code===m.selectedFocusCode)&&(m.selectedFocusCode=i[0].code),WI()}function Rn(){$e(),le(),bs(),Qt(),Es(),Ts(),ws(),Jo()}var Og="qt_cache_snapshot_v1",Lg="qt_cache_fupanla_v1";function Vg(n,e){try{localStorage.setItem(n,JSON.stringify({savedAt:Date.now(),data:e}))}catch{}}function Eg(n){try{let e=localStorage.getItem(n);if(!e)return null;let t=JSON.parse(e);return!t||!t.data||typeof t.data!="object"||Date.now()-(Number(t.savedAt)||0)>7*86400*1e3?null:t.data}catch{return null}}async function sd(){let n=await fetch("/api/snapshot");if(!n.ok)throw new Error("\u5FEB\u7167\u52A0\u8F7D\u5931\u8D25");let e=await n.json();m.latestSnapshot=e,m.activeHistoryDate=null,Vg(Og,e),Ko(e,!1),e.meta?.stale_warning&&j(`\u63D0\u793A\uFF1A\u5F53\u524D\u5FEB\u7167\u57FA\u51C6\u65E5\u4E3A ${e.meta.report_date}\uFF08\u8DDD\u4ECA ${e.meta.stale_days} \u5929\uFF09\uFF0C\u53EF\u524D\u5F80\u300C\u60C5\u7EEA\u8D26\u6237\u300D\u68C0\u67E5\u66F4\u65B0`,4500)}async function Fr(n=!1){try{let t=await fetch(n?"/api/fupanla?force=1":"/api/fupanla");if(!t.ok)throw new Error(`HTTP ${t.status}`);let s=await t.json();m.fupanla=s,Vg(Lg,s)}catch(e){console.warn("\u83B7\u53D6 /api/fupanla \u5931\u8D25\uFF0C\u4FDD\u7559\u73B0\u6709\u7F13\u5B58/\u5FEB\u7167\u56DE\u9000:",e?.message||e),m.fupanla||(m.fupanla=null)}}async function Tg(n=5){let e=m.activeHistoryDate||m.fupanla?.lhb?.date||m.fupanla?.date||"";m.lhbRangeDays=n,m.lhbRangeLoading=!0,m.tab==="fupan"&&m.fupanSub==="lhb"&&m.fupanLhbMode==="range"&&le();try{let t=e?`?days=${n}&end=${encodeURIComponent(e)}`:`?days=${n}`,s=await fetch(`/api/lhb/range${t}`),r=await s.json();m.lhbRangeData=s.ok?r:null}catch{m.lhbRangeData=null}finally{m.lhbRangeLoading=!1,m.tab==="fupan"&&m.fupanSub==="lhb"&&m.fupanLhbMode==="range"&&le()}}async function Pn(n=!1){m.sectorRadarLoading=!0,m.tab==="intraday"&&m.intradaySub==="sectors"&&$e();try{let e=await fetch(n?"/api/sector-radar?force=1":"/api/sector-radar"),t=await e.json();if(e.ok&&t?.available){m.sectorRadar=t;let s=t.cls_up_num?.[0]?.cls_code||"";!m.selectedZtPlateCode&&s&&(m.selectedZtPlateCode=s,rd(s))}}catch(e){console.warn("\u83B7\u53D6\u53CC\u6E90\u677F\u5757\u4E3B\u7EBF\u96F7\u8FBE\u5931\u8D25:",e?.message||e)}finally{m.sectorRadarLoading=!1,m.tab==="intraday"&&m.intradaySub==="sectors"&&$e()}}async function rd(n){let e=String(n||"").trim();if(e){if(m.selectedZtPlateCode=e,m.ztPlateStocksCache[e]){m.tab==="intraday"&&m.intradaySub==="sectors"&&$e();return}m.ztPlateStocksLoading=!0,m.tab==="intraday"&&m.intradaySub==="sectors"&&$e();try{let t=await fetch(`/api/cls/plate-up/${encodeURIComponent(e)}`),s=await t.json();t.ok&&(m.ztPlateStocksCache[e]=Array.isArray(s.stocks)?s.stocks:[])}catch{m.ztPlateStocksCache[e]=[]}finally{m.ztPlateStocksLoading=!1,m.tab==="intraday"&&m.intradaySub==="sectors"&&$e()}}}async function xn(n){let e=String(n||"").trim(),t=m.latestSnapshot?.meta?.report_date||"";if(!e||e===t){Mg();return}j(`\u6B63\u5728\u52A0\u8F7D ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C...`,2e3);try{let[s,r]=await Promise.all([fetch(`/api/snapshot/${encodeURIComponent(e)}`),fetch(`/api/lhb/by-date?date=${encodeURIComponent(e)}`).catch(()=>null)]),i=await s.json();if(!s.ok){j(i.error||`\u672A\u627E\u5230 ${e} \u7684\u5386\u53F2\u5F52\u6863`,3500);return}if(m.activeHistoryDate=e,m.lhbRangeData=null,r&&r.ok){let a=await r.json().catch(()=>null);m.historyLhbData=a?.lhb||null,m.historyPoolsData=a?.pools||null}else m.historyLhbData=null,m.historyPoolsData=null;Ko(i,!0),Rn(),j(`\u5DF2\u5207\u6362\u81F3 ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C`,2500)}catch{j("\u52A0\u8F7D\u5386\u53F2\u5FEB\u7167\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}}function Mg(){m.latestSnapshot&&(m.activeHistoryDate=null,m.historyLhbData=null,m.historyPoolsData=null,m.lhbRangeData=null,Ko(m.latestSnapshot,!1),Rn(),j(`\u5DF2\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5 ${m.latestSnapshot.meta?.report_date||""}`,2200))}async function Fg(){if(!m.user){m.profile=null,m.proData=null,td();return}try{let n=await Qu(),[e,t]=await Promise.all([fetch("/api/membership",{headers:n}),fetch("/api/strategy/pro",{headers:n})]);e.ok&&(m.profile=await e.json()),t.ok&&(m.proData=await t.json())}catch(n){console.warn("\u83B7\u53D6\u8D26\u6237\u4E0E\u8FDB\u9636\u9884\u6848\u5931\u8D25:",n)}td(),Qt(),Ts()}function QI(){m.unsubWatchlist?.(),m.unsubNotes?.(),m.unsubWatchlist=null,m.unsubNotes=null,m.watchlist=[],m.notes=[]}function JI(n){QI(),n&&(m.unsubWatchlist=mg(n.uid,e=>{m.watchlist=e,m.tab==="account"&&m.accountSub==="focus"&&ud()},e=>{j("\u89C2\u5BDF\u6C60\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}),m.unsubNotes=gg(n.uid,e=>{m.notes=e,m.tab==="account"&&m.accountSub==="notes"&&Xg()},e=>{j("\u590D\u76D8\u7B14\u8BB0\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}))}function Ug(n,e,t){let s=String(e||"").replace(/^(sh|sz|bj)/i,"").padStart(6,"0");for(let r of n.plate_reasons||[])for(let i of r.stocks||[])if(s&&i.code===s||t&&i.name===t)return{...i,group_plate:r.plate_name||""};return null}function YI(n){return n==="kaipanla-live"?{text:"\u5F00\u76D8\u5566\u76F4\u8FDE",cls:"badge-up"}:n==="history-snapshot"?{text:"\u5386\u53F2\u56DE\u653E",cls:"badge-accent"}:{text:"\u5FEB\u7167\u56DE\u9000",cls:"badge-neutral"}}function XI(n){if(!n||!n.available)return"";let e=[],t=new Set,s=(d,h)=>{(d||[]).forEach(g=>{let y=`${g.code}|${g.rule_short}`;t.has(y)||(t.add(y),e.push({...g,_label:h}))})};if(s(n.tomorrow_triggers,"\u660E\u65E5\u9884\u8B66"),s(n.today_triggers,"\u4ECA\u65E5\u89E6\u7EBF"),!e.length)return"";let r=e[0],i=Number(r.required_change_pct),a=Number.isFinite(i)?`${i>=0?"+":""}${i.toFixed(2)}%`:"--",c=Number(r.trigger_price)>0?`${Number(r.trigger_price).toFixed(2)}\u5143`:"--";return`
    <div class="fp-abn-strip">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">
        <span class="badge badge-up">${n.source==="kaipanla-live"?"\u5F00\u76D8\u5566\u5B9E\u65F6\u5F02\u52A8":"\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8"}</span>
        <strong>${f(r.name)}</strong>
        <span class="muted mono">${f(r.rule_short||"")} \xB7 \u504F\u79BB${Number(r.deviation_pct||0).toFixed(1)}%</span>
        <span>\u518D\u6DA8 <strong class="up mono">${a}</strong>\uFF08<span class="mono">${c}</span>\uFF09\u89E6\u7EBF${e.length>1?` \xB7 \u5171 ${e.length} \u53EA`:""}</span>
      </div>
      <button type="button" class="btn btn-sm" id="fp-goto-abnormal">\u67E5\u770B\u8FDB\u5EA6\u6761 \u2192</button>
    </div>`}function id(n,e=!1){let t=Array.isArray(n)?n:[];return t.length?e?`
      <div class="panel" style="padding:8px 10px;margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11px">
          <span class="badge badge-accent">\u9694\u591C\u7F8E\u80A1</span>
          ${t.slice(0,6).map(s=>`<span class="mono" style="white-space:nowrap">${f(s.name)} <strong class="${s.chg_pct>=0?"up":"down"}">${f(s.chg_str)}</strong></span>`).join('<span class="dim">\xB7</span>')}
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
              <strong>${f(s.name)}</strong>
              <span class="mono ${s.chg_pct>=0?"up":"down"}" style="font-weight:800">${f(s.chg_str)}</span>
            </div>
            <div class="mono dim" style="font-size:10px">${Number(s.last_px||0).toFixed(2)}</div>
            <div style="font-size:10px;color:var(--accent);margin-top:2px">${f(s.a_theme||"")}</div>
          </div>`).join("")}
      </div>
    </div>`:""}function ZI(n){let e=Array.isArray(n)?n:[];return e.length?`
    <div class="cls-index-strip" aria-label="\u516D\u5927\u4E3B\u8981\u6307\u6570\u5B9E\u65F6\u62A5\u4EF7">
      ${e.map(t=>{let s=Number(t.change_pct)>0?"up":Number(t.change_pct)<0?"down":"muted";return`
            <div class="cls-idx-card">
              <span class="cls-idx-name">${f(t.name)}</span>
              <span class="cls-idx-px mono ${s}">${Number(t.last_px||0).toFixed(2)}</span>
              <span class="cls-idx-chg mono ${s}">${f(t.change_str||"--")}</span>
            </div>`}).join("")}
    </div>`:""}function eE(n,e=""){let t=n?.emotion?.limit_board,s=n?.limit_perf;if((!t||!Array.isArray(t.tiers)||!t.tiers.length)&&!s)return"";let r=t?.tiers||[],i=t?.counts||[],a=t?.rates||[];return`
    <div class="fp-promote-bar">
      <div style="display:flex;flex-direction:column;gap:5px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge badge-up">\u8D22\u8054\u793E\u5B9E\u65F6\u664B\u7EA7\u7387</span>
          ${e?`<span class="dim" style="font-size:10.5px">\u4E0B\u65B9\u5929\u68AF\u4E3A\u5F00\u76D8\u5566 ${f(e)} \u5F52\u6863</span>`:""}
        </div>
        ${r.length?`<div class="fp-promote-tiers">
                ${r.map((c,l)=>{let d=i[l]??"0",h=a[l]&&a[l]!=="\u8FDE\u677F\u7387"?a[l]:"";return`<span class="fp-promote-chip"><strong>${f(c)}</strong><b class="up mono">${f(d)}</b>${h?`<span class="mono muted">${f(h)}</span>`:""}</span>`}).join("")}
              </div>`:""}
      </div>
      ${s?`<div style="display:flex;flex-wrap:wrap;gap:10px;font-size:11.5px;align-items:center">
              <span>\u6DA8\u505C <strong class="up mono">${f(s.limit_up_num||"--")}</strong><span class="dim mono"> / \u6628${f(s.limit_up_num_yd||"--")}</span></span>
              <span>\u5C01\u677F <strong class="up mono">${f(s.up_ratio||"--")}</strong><span class="dim mono"> / \u6628${f(s.up_ratio_yd||"--")}</span></span>
              <span>\u8FDE\u677F <strong class="mono" style="color:var(--accent)">${f(s.continuous_limit_rate||"--")}</strong><span class="dim mono"> / \u6628${f(s.continuous_limit_rate_yd||"--")}</span></span>
            </div>`:""}
    </div>`}function Bg(n){let e=n.cls||{};if(!e.available)return`
      <div class="fp-empty-card">
        <strong>\u98CE\u53E3\u4E0E\u8D44\u91D1\u70ED\u529B\u56FE \xB7 \u6682\u65E0\u8D22\u8054\u793E\u5B9E\u65F6\u6570\u636E</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">
          \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u4E0B\u4E0D\u5C55\u793A\u76D8\u4E2D\u5B9E\u65F6\u4E3B\u7EBF\u98CE\u53E3\u4E0E\u8D44\u91D1\u6D41\uFF1B\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u5373\u53EF\u83B7\u53D6\u3002
        </p>
      </div>`;let t=e.mainline||{},s=Array.isArray(t.chances)?t.chances:[],r=Array.isArray(t.winds)?t.winds:[],i=t.styles||null,a=m.clsFundDays==="d5"?"d5":"d1",c=e.fund_heat?.[a]||{inflow:[],outflow:[]},l=Array.isArray(c.inflow)?c.inflow:[],d=Array.isArray(c.outflow)?c.outflow:[],h=Math.max(1,...l.map(R=>Math.abs(Number(R.inflow_num)||0))),g=Math.max(1,...d.map(R=>Math.abs(Number(R.inflow_num)||0))),y=`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u677F\u5757\u8D44\u91D1\u70ED\u529B\u56FE</div>
          <span class="badge badge-accent">\u70B9\u51FB\u677F\u5757\u770B\u6210\u5206\u80A1</span>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="chip ${a==="d1"?"active":""}" data-cls-fdays="d1">\u4ECA\u65E5</button>
          <button type="button" class="chip ${a==="d5"?"active":""}" data-cls-fdays="d5">5\u65E5</button>
        </div>
      </div>
      <div class="cls-fund-grid">
        <div class="cls-fund-col">
          <div class="cls-fund-hdr"><span class="up">\u4E3B\u529B\u51C0\u6D41\u5165 Top ${l.length}</span><span class="dim mono" style="font-weight:500">\u6DA8\u8DCC / \u51C0\u989D</span></div>
          ${l.length?l.map(R=>{let C=Math.min(100,Math.round(Math.abs(Number(R.inflow_num)||0)/h*100));return`
                  <div class="cls-fund-row cls-plate-clickable" data-plate-code="${f(R.plate_code)}" data-plate-name="${f(R.plate_name)}" title="\u70B9\u51FB\u67E5\u770B ${f(R.plate_name)} \u6210\u5206\u80A1">
                    <div class="cls-fund-bar inflow" style="width:${C}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f(R.plate_name)}</strong>
                    <span class="mono ${Number(R.change_num)>=0?"up":"down"}" style="text-align:right">${f(R.change_str||"--")}</span>
                    <span class="mono up" style="text-align:right;font-weight:700">${f(R.inflow_str||"--")}</span>
                  </div>`}).join(""):'<div class="muted" style="padding:12px;font-size:12px">\u6682\u65E0\u51C0\u6D41\u5165\u6570\u636E</div>'}
        </div>
        <div class="cls-fund-col">
          <div class="cls-fund-hdr"><span class="down">\u4E3B\u529B\u51C0\u6D41\u51FA Top ${d.length}</span><span class="dim mono" style="font-weight:500">\u6DA8\u8DCC / \u51C0\u989D</span></div>
          ${d.length?d.map(R=>{let C=Math.min(100,Math.round(Math.abs(Number(R.inflow_num)||0)/g*100));return`
                  <div class="cls-fund-row cls-plate-clickable" data-plate-code="${f(R.plate_code)}" data-plate-name="${f(R.plate_name)}" title="\u70B9\u51FB\u67E5\u770B ${f(R.plate_name)} \u6210\u5206\u80A1">
                    <div class="cls-fund-bar outflow" style="width:${C}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f(R.plate_name)}</strong>
                    <span class="mono ${Number(R.change_num)>=0?"up":"down"}" style="text-align:right">${f(R.change_str||"--")}</span>
                    <span class="mono down" style="text-align:right;font-weight:700">${f(R.inflow_str||"--")}</span>
                  </div>`}).join(""):'<div class="muted" style="padding:12px;font-size:12px">\u6682\u65E0\u51C0\u6D41\u51FA\u6570\u636E</div>'}
        </div>
      </div>
    </div>`,v=s.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u4E3B\u7EBF\u673A\u4F1A \xB7 \u8D44\u91D1\u4E3B\u6218\u573A</div>
          <span class="badge badge-up">\u8D22\u8054\u793E\u4E3B\u7EBF</span>
        </div>
        <span class="panel-sub">\u70B9\u677F\u5757\u770B\u6210\u5206\u80A1 \xB7 \u70B9\u9F99\u5934\u8DF3 K \u7EBF</span>
      </div>
      ${s.map(R=>`
        <div class="cls-wind-card" style="margin-bottom:8px;border-left:3px solid var(--up)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <strong style="font-size:14px">${f(R.title)}</strong>
            <div style="display:flex;gap:5px">
              ${R.hot?`<span class="badge badge-up mono">\u70ED\u5EA6 ${f(R.hot)}</span>`:""}
              ${R.continued?`<span class="badge badge-warn mono">\u6301\u7EED ${f(R.continued)}</span>`:""}
            </div>
          </div>
          ${R.desc?`<div class="muted" style="font-size:12px;line-height:1.5">${f(R.desc)}</div>`:""}
          ${(R.plates||[]).map(C=>`
            <div style="padding-top:6px;border-top:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:5px">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:12px">
                <div>
                  <button type="button" class="btn btn-sm" style="padding:2px 7px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${f(C.plate_code)}" data-plate-name="${f(C.plate_name)}">${f(C.plate_name)} \u2192</button>
                  ${C.rise_count?`<span class="badge badge-up mono" style="margin-left:5px">${f(C.rise_count)}\u6DA8\u505C</span>`:""}
                  ${C.rise_range!==null?`<span class="mono ${Number(C.rise_range)>=0?"up":"down"}" style="margin-left:5px;font-weight:700">${Number(C.rise_range)>=0?"+":""}${Number(C.rise_range).toFixed(2)}%</span>`:""}
                </div>
                ${C.reason?`<span class="dim" style="font-size:11px">${f(C.reason)}</span>`:""}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px">
                ${(C.faucets||[]).map(D=>`
                  <button type="button" class="stock-pill" data-jump-name="${f(D.name)}" data-jump-code="${f(D.symbol||D.code)}">
                    <span>${f(D.name)}</span>
                    ${D.rise_range!==null?`<span class="mono ${Number(D.rise_range)>=0?"up":"down"}" style="font-size:10px;margin-left:3px">${Number(D.rise_range)>=0?"+":""}${Number(D.rise_range).toFixed(1)}%</span>`:""}
                    ${D.reason?`<span class="stock-pill-plate">${f(D.reason)}</span>`:""}
                  </button>`).join("")}
              </div>
            </div>`).join("")}
        </div>`).join("")}
    </div>`:"",w=r.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u4ECA\u65E5\u98CE\u53E3 \xB7 \u9F99\u5934\u68AF\u961F</div>
          <span class="badge badge-warn">${r.length} \u5927\u65B9\u5411</span>
        </div>
        <span class="panel-sub">\u70B9\u98CE\u53E3\u540D\u4E0B\u94BB\u6210\u5206\u80A1</span>
      </div>
      <div class="cls-wind-grid">
        ${r.map(R=>`
          <div class="cls-wind-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
              ${R.plate_code?`<button type="button" class="btn btn-sm" style="padding:2px 7px;font-size:12.5px;font-weight:700;color:var(--accent)" data-plate-code="${f(R.plate_code)}" data-plate-name="${f(R.title)}">${f(R.title)} \u2192</button>`:`<strong style="font-size:13px">${f(R.title)}</strong>`}
              ${R.hot?`<span class="badge badge-up mono">\u70ED\u5EA6 ${f(R.hot)}</span>`:""}
            </div>
            ${R.interpret?`<div class="muted" style="font-size:11.5px;line-height:1.45">${f(R.interpret)}</div>`:""}
            ${Array.isArray(R.faucets)&&R.faucets.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:2px">
                    ${R.faucets.map(C=>`
                      <button type="button" class="stock-pill" data-jump-name="${f(C.name)}" data-jump-code="${f(C.symbol||C.code)}">
                        <span>${f(C.name)}</span>
                        ${C.rise_range!==null?`<span class="mono ${Number(C.rise_range)>=0?"up":"down"}" style="font-size:10px;margin-left:3px">${Number(C.rise_range)>=0?"+":""}${Number(C.rise_range).toFixed(1)}%</span>`:""}
                      </button>`).join("")}
                  </div>`:""}
          </div>`).join("")}
      </div>
    </div>`:"",T=i?`
    <div class="panel" style="padding:10px 12px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge badge-neutral">\u5E02\u573A\u98CE\u683C</span>
          <strong style="font-size:13px">${f(i.title||i.index_name)}</strong>
          ${i.index_name?`<span class="mono dim" style="font-size:11px">${f(i.index_name)} 30\u65E5</span>`:""}
          ${i.index_change30?`<span class="mono ${String(i.index_change30).startsWith("-")?"down":"up"}" style="font-weight:700;font-size:12px">${f(i.index_change30)}</span>`:""}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px">
          ${(i.stacks||[]).map(R=>`
            <button type="button" class="stock-pill" data-jump-name="${f(R.name)}" data-jump-code="${f(R.symbol||R.code)}">
              ${f(R.name)} <span class="mono ${String(R.rise_range).startsWith("-")?"down":"up"}" style="font-size:10px">${f(R.rise_range)}</span>
            </button>`).join("")}
        </div>
      </div>
      ${i.interpret?`<div class="muted" style="font-size:11.5px;line-height:1.45">${f(i.interpret)}</div>`:""}
    </div>`:"";return`${v}${w}${T}${y}${id(e.us_quotes,!1)}`}function od(){if(!window.echarts)return;let n=document.getElementById("chart-sector-scatter"),e=m.sectorRadar;if(!n||!e||!Array.isArray(e.fused_ranking)||!e.fused_ranking.length)return;Kt("sectorScatter");let t=window.echarts.init(n);m.charts.sectorScatter=t;let s=Y("--text-muted")||"#a1a1aa",r=Y("--border")||"#27272a",i=Y("--border-subtle")||"rgba(255,255,255,0.06)",a=Y("--surface")||"#18181b",c=Y("--text")||"#f4f4f5",l=e.fused_ranking.filter(h=>h.change_pct!==null&&h.net_yi!==null).slice(0,22),d=Math.max(100,...l.map(h=>Number(h.kpl_strength)||0));t.setOption({animation:!1,tooltip:{trigger:"item",backgroundColor:a,borderColor:r,textStyle:{color:c,fontSize:11},formatter:h=>{let g=h.data?.raw;if(!g)return"";let y=`${g.change_pct>=0?"+":""}${g.change_pct.toFixed(2)}%`,v=`${g.net_yi>=0?"+":""}${g.net_yi.toFixed(2)}\u4EBF`,w=g.kpl_strength>0?`<div>\u5F00\u76D8\u5566\u5F3A\u5EA6\uFF1A<b>${g.kpl_strength}</b></div>`:"",T=g.zt_count>0?`<div>\u6DA8\u505C\u5BB6\u6570\uFF1A<b>${g.zt_count}</b></div>`:"",R=g.leader?.name?`<div>\u98CE\u5411\u6807\uFF1A${f(g.leader.name)}</div>`:"";return`<div style="font-family:monospace"><div><b>${f(g.name)}</b>\uFF08\u7EFC\u5408 ${g.score} \u5206\uFF09</div><div>\u6DA8\u5E45\uFF1A<b>${y}</b> | \u4E3B\u529B\uFF1A<b>${v}</b></div>${w}${T}${R}</div>`}},grid:{left:48,right:20,top:24,bottom:32},xAxis:{type:"value",name:"\u6DA8\u5E45%",nameLocation:"end",nameTextStyle:{color:s,fontSize:10},axisLabel:{color:s,fontSize:10},splitLine:{lineStyle:{color:i}},axisLine:{lineStyle:{color:r}}},yAxis:{type:"value",name:"\u51C0\u989D(\u4EBF)",nameTextStyle:{color:s,fontSize:10},axisLabel:{color:s,fontSize:10},splitLine:{lineStyle:{color:i}},axisLine:{lineStyle:{color:r}}},series:[{type:"scatter",symbolSize:(h,g)=>{let y=g?.data?.raw||{};return y.kpl_strength>0?Math.max(14,Math.min(36,12+y.kpl_strength/d*24)):Math.max(12,Math.min(26,12+(y.zt_count||0)*1.6))},label:{show:!0,position:"top",color:c,fontSize:10,formatter:h=>String(h.data?.raw?.name||"").slice(0,5)},labelLayout:{hideOverlap:!0},data:l.map(h=>({value:[h.change_pct,h.net_yi],raw:h,itemStyle:{color:h.is_resonant&&h.net_yi>=0?"rgba(244,63,94,0.82)":h.net_yi>=0?"rgba(245,158,11,0.78)":"rgba(16,185,129,0.75)",borderColor:h.is_resonant?"#fff":"transparent",borderWidth:h.is_resonant?1.2:0}})),markLine:{symbol:"none",silent:!0,lineStyle:{color:s,type:"dashed",width:1,opacity:.6},label:{show:!1},data:[{xAxis:0},{yAxis:0}]}}]}),t.on("click",h=>{let g=h?.data?.raw;g&&(g.cls_code?ld(g.cls_code,g.name):j(`\u300C${g.name}\u300D\u4E3A\u5F00\u76D8\u5566\u72EC\u6709\u6307\u6570\uFF0C\u6682\u4E0D\u652F\u6301\u8D22\u8054\u793E\u6210\u5206\u80A1\u4E0B\u94BB`,2500))})}function jg(){if(m.sectorRadarLoading&&!m.sectorRadar)return'<div class="fp-empty-card"><div class="spinner" style="margin:0 auto 10px"></div><strong>\u6B63\u5728\u878D\u5408\u5F00\u76D8\u5566\u5F3A\u5EA6\u4E0E\u8D22\u8054\u793E\u677F\u5757\u6570\u636E...</strong></div>';let n=m.sectorRadar;if(!n||!n.available)return`
      <div class="fp-empty-card">
        <strong>\u677F\u5757\u4E3B\u7EBF\u4E0E\u98CE\u5411\u6807 \xB7 \u6682\u65E0\u6570\u636E</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u62C9\u53D6\u5F00\u76D8\u5566\u5F3A\u5EA6\u699C\u4E0E\u8D22\u8054\u793E\u5B9E\u65F6\u677F\u5757\u5168\u666F\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="sec-refresh-btn" style="margin-top:10px">\u52A0\u8F7D\u53CC\u6E90\u677F\u5757\u6570\u636E</button>
      </div>`;let e=m.sectorRankMode||"fused",t=Array.isArray(n.bellwethers)?n.bellwethers:[],s=Array.isArray(n.cls_up_num)?n.cls_up_num:[],r=m.selectedZtPlateCode||s[0]?.cls_code||"",i=m.ztPlateStocksCache[r]||[],a=t.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u6838\u5FC3\u98CE\u5411\u6807\u4E2A\u80A1\u77E9\u9635</div>
          <span class="badge badge-up">\u9AD8\u6807 / \u4E3B\u7EBF / \u5148\u950B</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <span class="panel-sub">\u70B9\u4E2A\u80A1\u770B\u5206\u65F6 \xB7 \u70B9\u677F\u5757\u770B\u68AF\u961F</span>
          <button type="button" class="btn btn-sm" id="sec-refresh-btn" style="padding:2px 7px" title="\u5237\u65B0\u53CC\u6E90\u677F\u5757\u96F7\u8FBE">\u21BB</button>
        </div>
      </div>
      <div class="sec-bw-grid">
        ${t.map(y=>{let v=y.change_pct,w=v!=null&&Number.isFinite(Number(v));return`
            <div class="sec-bw-card" data-bw-code="${f(y.code)}" data-bw-name="${f(y.name)}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
                <span class="badge ${f(y.role_cls||"badge-neutral")}" style="font-size:9.5px;padding:1px 5px">${f(y.role)}</span>
                ${w?`<span class="mono ${Number(v)>=0?"up":"down"}" style="font-size:11.5px;font-weight:800">${Number(v)>=0?"+":""}${Number(v).toFixed(1)}%</span>`:'<span class="dim" style="font-size:10px">--</span>'}
              </div>
              <div style="display:flex;align-items:baseline;justify-content:space-between;gap:4px">
                <strong style="font-size:13px">${f(y.name)}</strong>
                <span class="mono dim" style="font-size:10px">${f(y.code)}</span>
              </div>
              <div style="font-size:10.5px;color:var(--accent);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f(y.plate_name||"")}</div>
              <div class="dim" style="font-size:10px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f(y.reason||"")}</div>
            </div>`}).join("")}
      </div>
    </div>`:"",c=`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u4E3B\u7EBF\u5B9A\u4F4D\u4EEA\uFF08\u6DA8\u5E45 \xD7 \u4E3B\u529B\u51C0\u989D \xD7 \u5F3A\u5EA6\uFF09</div>
          <span class="badge badge-accent">\u7EA2=\u53CC\u6E90\u5171\u632F\u5438\u7B79</span>
        </div>
        <span class="panel-sub">\u53F3\u4E0A=\u771F\u4E3B\u7EBF \xB7 \u70B9\u51FB\u6C14\u6CE1\u4E0B\u94BB\u6210\u5206\u80A1</span>
      </div>
      <div id="chart-sector-scatter" style="width:100%;height:260px"></div>
    </div>`,l="",d="";if(e==="kpl")d='<th>#</th><th>\u677F\u5757\uFF08\u5F00\u76D8\u5566\uFF09</th><th style="text-align:right">\u5F3A\u5EA6</th><th style="text-align:right">\u6DA8\u5E45</th><th style="text-align:right">\u4E3B\u529B\u51C0\u989D</th><th style="text-align:right">\u6210\u4EA4\u989D</th><th style="text-align:right">\u91CF\u6BD4</th>',l=(n.kpl_ranking||[]).map(y=>`
      <tr>
        <td class="mono dim">${y.rank}</td>
        <td><strong>${f(y.name)}</strong></td>
        <td class="mono up" style="text-align:right"><strong>${y.strength}</strong></td>
        <td class="mono ${y.change_pct>=0?"up":"down"}" style="text-align:right;font-weight:700">${y.change_pct>=0?"+":""}${y.change_pct.toFixed(2)}%</td>
        <td class="mono ${y.net_yi>=0?"up":"down"}" style="text-align:right">${y.net_yi>=0?"+":""}${y.net_yi.toFixed(2)}\u4EBF</td>
        <td class="mono muted" style="text-align:right">${y.amount_yi.toFixed(0)}\u4EBF</td>
        <td class="mono muted" style="text-align:right">${y.vol_ratio.toFixed(2)}</td>
      </tr>`).join("");else if(e==="concept"||e==="industry"){let y=e==="industry"?n.cls_industries||[]:n.cls_concepts||[];d='<th>#</th><th>\u677F\u5757\uFF08\u70B9\u51FB\u4E0B\u94BB\uFF09</th><th style="text-align:right">\u6DA8\u5E45</th><th style="text-align:right">\u4E3B\u529B\u51C0\u989D</th><th style="text-align:center">\u6DA8:\u8DCC</th><th style="text-align:center">\u6DA8\u505C</th><th>\u9886\u6DA8\u98CE\u5411\u6807</th>',l=y.map(v=>`
      <tr>
        <td class="mono dim">${v.rank}</td>
        <td><button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${f(v.cls_code)}" data-plate-name="${f(v.name)}">${f(v.name)} \u2192</button></td>
        <td class="mono ${v.change_pct>=0?"up":"down"}" style="text-align:right;font-weight:700">${v.change_pct>=0?"+":""}${v.change_pct.toFixed(2)}%</td>
        <td class="mono ${v.net_yi>=0?"up":"down"}" style="text-align:right">${v.net_yi>=0?"+":""}${v.net_yi.toFixed(2)}\u4EBF</td>
        <td class="mono muted" style="text-align:center;font-size:11px"><span class="up">${v.up_count}</span>:<span class="down">${v.down_count}</span></td>
        <td class="mono up" style="text-align:center;font-weight:700">${v.zt_count}</td>
        <td>${v.leader?`<button type="button" class="stock-pill" data-bw-code="${f(v.leader.code)}" data-bw-name="${f(v.leader.name)}">${f(v.leader.name)} <span class="mono ${v.leader.change_pct>=0?"up":"down"}" style="font-size:10px">${v.leader.change_pct>=0?"+":""}${v.leader.change_pct.toFixed(1)}%</span></button>`:"--"}</td>
      </tr>`).join("")}else d='<th>#</th><th>\u677F\u5757 / \u5171\u632F\u6807\u7B7E</th><th style="text-align:left">\u4E3B\u7EBF\u5206</th><th style="text-align:right">\u5F3A\u5EA6</th><th style="text-align:right">\u6DA8\u5E45</th><th style="text-align:right">\u4E3B\u529B\u51C0\u989D</th><th style="text-align:center">\u6DA8\u505C</th><th>\u9886\u6DA8\u98CE\u5411\u6807</th>',l=(n.fused_ranking||[]).map((y,v)=>`
      <tr>
        <td class="mono dim">${v+1}</td>
        <td style="min-width:130px">
          <div>
            ${y.cls_code?`<button type="button" class="btn btn-sm" style="padding:1px 6px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${f(y.cls_code)}" data-plate-name="${f(y.name)}">${f(y.name)} \u2192</button>`:`<strong>${f(y.name)}</strong>`}
          </div>
          ${y.tags?.length?`<div style="display:flex;gap:3px;flex-wrap:wrap;margin-top:3px">${y.tags.map(w=>`<span class="badge ${f(w.cls)}" style="font-size:9px;padding:1px 4px">${f(w.label)}</span>`).join("")}</div>`:""}
        </td>
        <td>
          <div class="sec-score-bar">
            <span class="sec-score-track"><span class="sec-score-fill" style="width:${y.score}%"></span></span>
            <strong class="mono">${y.score}</strong>
          </div>
        </td>
        <td class="mono muted" style="text-align:right">${y.kpl_strength>0?y.kpl_strength:"--"}</td>
        <td class="mono ${y.change_pct>=0?"up":"down"}" style="text-align:right;font-weight:700">${y.change_pct>=0?"+":""}${y.change_pct.toFixed(2)}%</td>
        <td class="mono ${y.net_yi>=0?"up":"down"}" style="text-align:right">${y.net_yi!==0?`${y.net_yi>=0?"+":""}${y.net_yi.toFixed(2)}\u4EBF`:"--"}</td>
        <td class="mono up" style="text-align:center;font-weight:700">${y.zt_count>0?y.zt_count:"--"}</td>
        <td>${y.leader?`<button type="button" class="stock-pill" data-bw-code="${f(y.leader.code)}" data-bw-name="${f(y.leader.name)}">${f(y.leader.name)}</button>`:"--"}</td>
      </tr>`).join("");let h=`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u53CC\u6E90\u5171\u632F\u4E3B\u7EBF\u8BC4\u5206\u699C</div>
          <span class="badge badge-warn">\u5F00\u76D8\u5566\u5F3A\u5EA6 \xD7 \u8D22\u8054\u793E\u8D44\u91D1/\u5BBD\u5EA6</span>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          ${[["fused","\u7EFC\u5408\u5171\u632F"],["kpl","\u5F00\u76D8\u5566\u5F3A\u5EA6"],["concept","\u8D22\u8054\u793E\u6982\u5FF5"],["industry","\u884C\u4E1A\u4E3B\u7EBF"]].map(([y,v])=>`<button type="button" class="chip ${e===y?"active":""}" data-sec-rmode="${y}">${v}</button>`).join("")}
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr>${d}</tr></thead>
          <tbody>${l}</tbody>
        </table>
      </div>
    </div>`,g=s.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u6DA8\u505C\u5168\u666F\u53CC\u680F\u8054\u52A8</div>
          <span class="badge badge-up">\u8D22\u8054\u793E\u6DA8\u505C\u5206\u5E03</span>
        </div>
        <span class="panel-sub">\u5DE6\u9009\u677F\u5757 \xB7 \u53F3\u770B\u6DA8\u505C\u68AF\u961F\uFF08\u70B9\u4E2A\u80A1\u770B\u5206\u65F6\uFF09</span>
      </div>
      <div class="sec-zt-pano">
        <div class="sec-zt-left">
          ${s.slice(0,16).map(y=>`
            <button type="button" class="sec-zt-pitem ${y.cls_code===r?"active":""}" data-zt-pcode="${f(y.cls_code)}">
              <span>${f(y.name)}</span>
              <span class="badge badge-up mono" style="font-size:10px">${y.up_num}\u5BB6</span>
            </button>`).join("")}
        </div>
        <div class="sec-zt-right">
          ${m.ztPlateStocksLoading&&!i.length?'<div class="muted" style="padding:40px 0;text-align:center;font-size:12px">\u6B63\u5728\u52A0\u8F7D\u6DA8\u505C\u660E\u7EC6...</div>':i.length?`
                <div style="display:flex;flex-wrap:wrap;gap:6px">
                  ${i.map(y=>`
                    <button type="button" class="stock-pill" data-bw-code="${f(y.code)}" data-bw-name="${f(y.name)}" style="padding:5px 9px">
                      <strong>${f(y.name)}</strong>
                      <span class="mono ${y.change_num>=0?"up":"down"}" style="margin-left:4px;font-size:11px;font-weight:700">${f(y.change)}</span>
                    </button>`).join("")}
                </div>`:'<div class="muted" style="padding:40px 0;text-align:center;font-size:12px">\u70B9\u51FB\u5DE6\u4FA7\u677F\u5757\u67E5\u770B\u5B9E\u65F6\u6DA8\u505C/\u5927\u6DA8\u660E\u7EC6</div>'}
        </div>
      </div>
    </div>`:"";return`${a}${c}${h}${g}`}function Ag(n){let e=m.fupanMarketMode,t="";if(e==="sectors")return`${t}${jg()}`;if(e==="cls")return`${t}${Bg(n)}`;if(e==="lhb"){let C=n.lhb||{},D=Array.isArray(C.items)?[...C.items]:[],O=Array.isArray(C.seat_matrix)?C.seat_matrix:[],M=C.stock_seats||{},K=m.fupanLhbMode||"matrix",G=m.fupanLhbCat||"all";if(!C.available||!D.length&&!O.length)return`
        ${t}
        <div class="fp-empty-card">
          <strong>\u9F99\u864E\u699C\u52A8\u5411 \xB7 \u6682\u65E0\u5F53\u65E5\u699C\u5355\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6216\u76D8\u540E\u699C\u5355\u5C1A\u672A\u53D1\u5E03\u65F6\u6682\u4E0D\u5C55\u793A\uFF0C\u56DE\u5230\u6700\u65B0\u6536\u76D8\u540E\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u3002
          </p>
        </div>`;let A=V=>{let Z=Number(V)||0,q=Math.abs(Z),He=Z<0?"-":"";if(q>=1e8)return`${He}${(q/1e8).toFixed(2)}\u4EBF`;if(q>=1e4){let Ge=q/1e4;return`${He}${Ge>=100?Math.round(Ge):Ge.toFixed(1)}\u4E07`}return`${He}${Math.round(q)}\u5143`},b={inst:{text:"\u673A\u6784",cls:"lhb-cat-inst"},north:{text:"\u5317\u5411",cls:"lhb-cat-north"},youzi:{text:"\u6E38\u8D44",cls:"lhb-cat-youzi"},foreign:{text:"\u5916\u8D44",cls:"lhb-cat-foreign"},quant:{text:"\u91CF\u5316",cls:"lhb-cat-quant"},retail:{text:"\u6563\u6237",cls:"lhb-cat-retail"}},I=O.filter(V=>G==="all"?!0:G==="inst"?V.category==="inst"||V.category==="north":G==="quant"?V.category==="quant"||V.category==="foreign":V.category===G),S=m.selectedLhbStock,x=S?D.find(V=>V.code===S):null,k=S?M[S]:null,E=S?`
        <div id="lhb-stock-drawer" class="panel" style="border-left:3px solid var(--accent)">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:15px">${f(x?.name||S)}</strong>
              <span class="mono dim" style="margin-left:6px">${f(x?.symbol||S)}</span>
              ${x?.is_3day?'<span class="lhb-tag-3d" style="margin-left:5px;padding:1px 4px">3\u65E5</span>':""}
              ${x?`<span class="mono ${x.change_pct>=0?"up":"down"}" style="margin-left:8px;font-weight:700">${x.change_pct>=0?"+":""}${x.change_pct.toFixed(2)}%</span>`:""}
            </div>
            <button type="button" class="icon-btn" id="lhb-close-drawer" aria-label="\u5173\u95ED\u5E2D\u4F4D\u8BE6\u60C5">\u2715</button>
          </div>
          ${x?.reason?`<div class="item-desc" style="margin-top:4px">${f(x.reason)}</div>`:""}
          ${(x?.seat_tags||[]).length?`<div class="lhb-seat-row-tags" style="margin-top:6px">
                  ${x.seat_tags.map(V=>`<span class="lhb-cat-badge ${b[V.category]?.cls||"lhb-cat-quant"}">${f(V.label)}</span>`).join("")}
                </div>`:""}
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="up">\u4E70\u5165\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(k?.buy||[]).slice(0,5).map(V=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${V.tag?`<span class="lhb-cat-badge ${b[V.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${f(V.tag)}</span>`:""}
                    <span class="muted">${f(V.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono up" style="white-space:nowrap">${A(V.buy_amt)}</strong>
                </div>`).join("")||'<div class="dim" style="font-size:11px">\u6682\u65E0\u660E\u7EC6</div>'}
            </div>
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="down">\u5356\u51FA\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(k?.sell||[]).slice(0,5).map(V=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${V.tag?`<span class="lhb-cat-badge ${b[V.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${f(V.tag)}</span>`:""}
                    <span class="muted">${f(V.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono down" style="white-space:nowrap">-${A(V.sell_amt)}</strong>
                </div>`).join("")||'<div class="dim" style="font-size:11px">\u6682\u65E0\u660E\u7EC6</div>'}
            </div>
          </div>
          <div class="drawer-actions">
            <button type="button" class="btn btn-sm" id="lhb-open-kline">\u770B\u65E5 K \u7EBF \u2192</button>
            <button type="button" class="btn btn-primary btn-sm" id="lhb-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
          </div>
        </div>`:"",Te=`
      <div class="panel" style="padding:10px 12px">
        <div class="panel-header" style="margin-bottom:8px;flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u9F99\u864E\u699C\u52A8\u5411</div>
            <span class="badge badge-accent">${m.activeHistoryDate?"\u5386\u53F2\u56DE\u653E":"\u5F53\u65E5\u4E0A\u699C"} ${D.length} \u53EA \xB7 ${f(C.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="chip ${K==="matrix"?"active":""}" data-fp-lhb="matrix">\u5E2D\u4F4D\u77E9\u9635</button>
            <button type="button" class="chip ${K==="stocks"?"active":""}" data-fp-lhb="stocks">\u80A1\u7968</button>
            <button type="button" class="chip ${K==="dept"?"active":""}" data-fp-lhb="dept">\u8425\u4E1A\u90E8</button>
            <button type="button" class="chip ${K==="range"?"active":""}" data-fp-lhb="range">\u533A\u95F4\u699C</button>
          </div>
        </div>
        ${K==="matrix"?`<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px">
                ${[["all",`\u5168\u90E8(${O.length})`],["inst","\u673A\u6784/\u5317\u5411"],["youzi","\u4E00\u7EBF\u6E38\u8D44"],["quant","\u5916\u8D44/\u91CF\u5316"],["retail","\u6563\u6237\u5E2D\u4F4D"]].map(([V,Z])=>`<button type="button" class="btn btn-sm ${G===V?"btn-primary":""}" style="padding:3px 9px;font-size:11px;white-space:nowrap" data-fp-lhbcat="${V}">${Z}</button>`).join("")}
              </div>`:K==="range"?`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                  ${[3,5,10].map(V=>`<button type="button" class="btn btn-sm ${m.lhbRangeDays===V?"btn-primary":""}" style="padding:3px 10px;font-size:11px" data-lhb-rdays="${V}">\u8FD1${V}\u65E5</button>`).join("")}
                  <span class="dim" style="font-size:11px;margin-left:4px">\u6392\u5E8F\uFF1A</span>
                  <button type="button" class="btn btn-sm ${m.lhbRangeSort==="days"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="days">\u6309\u4E0A\u699C\u5929\u6570</button>
                  <button type="button" class="btn btn-sm ${m.lhbRangeSort==="net"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="net">\u6309\u533A\u95F4\u51C0\u4E70</button>
                </div>`:""}
        <div class="dim" style="font-size:10px;margin-top:6px">
          \u6E38\u8D44\u6807\u7B7E\u6309\u8FD1\u4E00\u5E74\u516C\u5F00\u62A5\u9053\u6574\u7406\uFF08\u5DF2\u9002\u914D\u56FD\u6CF0\u6D77\u901A\u66F4\u540D\uFF09\uFF1B\u70B9\u51FB\u4EFB\u610F\u80A1\u7968\u5F39\u51FA <strong>65\u65E5 K \u7EBF\u7EA2\u300C\u699C\u300D\u6253\u70B9 + \u4E70\u5356\u8425\u4E1A\u90E8\u53CC\u884C\u91D1\u989D</strong> \u8BE6\u60C5\u3002
        </div>
      </div>`;if(K==="matrix")return`
        ${t}
        ${Te}
        <div class="lhb-matrix">
          ${I.map(V=>{let Z=b[V.category]||b.quant;return`
                <div class="lhb-row">
                  <div class="lhb-seat-col" title="${f(V.tag_note||"")}">
                    <div class="lhb-seat-sticky">
                      <span class="lhb-cat-badge ${Z.cls}">${Z.text}</span>
                      <div class="lhb-seat-name">${f(V.label)}</div>
                      ${V.buy_total>0?`<div class="lhb-seat-stat mono up">\u4E70: ${A(V.buy_total)}</div>`:""}
                      ${V.sell_total<0?`<div class="lhb-seat-stat mono down">\u5356: ${A(V.sell_total)}</div>`:""}
                    </div>
                  </div>
                  <div class="lhb-stocks-grid">
                    ${(V.stocks||[]).map(q=>`
                      <button type="button" class="lhb-stock-cell" data-lhb-open="${f(q.code)}">
                        <span class="lhb-sname-wrap">
                          <span class="lhb-sname">${f(q.name)}</span>
                          ${q.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </span>
                        <span class="lhb-amt mono ${q.amount>=0?"up":"down"}">(${A(q.amount)})</span>
                      </button>`).join("")}
                  </div>
                </div>`}).join("")}
        </div>`;if(K==="range"){if(m.lhbRangeLoading)return`${t}${Te}<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u805A\u5408\u8FD1 ${m.lhbRangeDays} \u65E5\u9F99\u864E\u699C\u4E0A\u699C\u9891\u6B21...</p></div>`;let V=m.lhbRangeData,Z=Array.isArray(V?.items)?[...V.items]:[];return Z.length?(Z.sort((q,He)=>m.lhbRangeSort==="net"?He.net_total-q.net_total:He.days_count-q.days_count||He.net_total-q.net_total),`
        ${t}
        ${Te}
        <div class="panel">
          <div class="panel-header" style="flex-wrap:wrap">
            <div class="panel-title">\u8FD1 ${f(V.days)} \u65E5\u53CD\u590D\u4E0A\u699C\u62B1\u56E2\u699C</div>
            <span class="panel-sub mono">${f(V.start_date)} ~ ${f(V.end_date)}</span>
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
                ${Z.map(q=>`
                  <tr class="clickable" data-lhb-open="${f(q.code)}" data-lhb-date="${f(q.latest_date)}">
                    <td>
                      <div class="lhb-sname-wrap">
                        <strong>${f(q.name)}</strong>
                        ${q.has_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                      </div>
                      <div class="mono dim" style="font-size:10px">${f(q.code)} \xB7 \u6700\u8FD1 ${f(String(q.latest_date).slice(5))}</div>
                    </td>
                    <td style="text-align:center"><span class="badge ${q.days_count>=3?"badge-up":"badge-warn"} mono">${f(q.days_count)}\u5929</span></td>
                    <td class="mono ${q.net_total>=0?"up":"down"}" style="text-align:right"><strong>${q.net_total>=0?"+":""}${A(q.net_total)}</strong></td>
                    <td class="mono muted" style="text-align:right">${(q.buy_total/1e8).toFixed(2)}/${(q.sell_total/1e8).toFixed(2)}</td>
                    <td class="mono ${q.latest_pct>=0?"up":"down"}" style="text-align:right">${q.latest_pct>=0?"+":""}${q.latest_pct.toFixed(2)}%</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`):`${t}${Te}<div class="fp-empty-card">\u6682\u65E0\u533A\u95F4\u9F99\u864E\u699C\u6570\u636E</div>`}if(K==="dept"){let V=Array.isArray(C.dept_ranking)?C.dept_ranking:[];return`
        ${t}
        ${Te}
        <div class="panel">
          <div class="panel-header">
            <div class="panel-title">\u6D3B\u8DC3\u8425\u4E1A\u90E8\u6392\u884C</div>
            <span class="panel-sub mono">Top ${V.length}\uFF08\u6309\u603B\u6210\u4EA4\u989D\uFF09</span>
          </div>
          ${V.map(Z=>`
            <div class="list-item">
              <div class="item-top" style="flex-wrap:wrap;gap:6px">
                <div style="min-width:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  ${Z.tag?`<span class="lhb-cat-badge ${b[Z.category]?.cls||"lhb-cat-quant"}">${f(Z.tag)}</span>`:""}
                  <strong style="font-size:12px">${f(Z.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</strong>
                </div>
                <div class="mono" style="font-size:11px;display:flex;gap:8px;white-space:nowrap">
                  <span class="up">\u4E70 ${A(Z.buy_total)}</span>
                  <span class="down">\u5356 ${A(Z.sell_total)}</span>
                  <strong class="${Z.net_total>=0?"up":"down"}">\u51C0 ${Z.net_total>=0?"+":""}${A(Z.net_total)}</strong>
                </div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                ${(Z.stocks||[]).map(q=>`
                  <button type="button" class="stock-pill" data-lhb-open="${f(q.code)}">
                    <span>${f(q.name)}</span>
                    ${q.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                    <span class="mono ${q.net_amt>=0?"up":"down"}" style="font-size:10px">${q.net_amt>=0?"+":""}${A(q.net_amt)}</span>
                  </button>`).join("")}
              </div>
            </div>`).join("")}
        </div>`}let Ce=m.lhbStockSort||{col:"net_amt",dir:"desc"},Nn=(V,Z)=>Number(V[Z])||0,Jt=[...D].sort((V,Z)=>Ce.dir==="asc"?Nn(V,Ce.col)-Nn(Z,Ce.col):Nn(Z,Ce.col)-Nn(V,Ce.col)),Ue=V=>Ce.col===V?Ce.dir==="asc"?" \u25B2":" \u25BC":" \u2195",Xe=V=>Ce.col===V?"active":"",lt=V=>Ce.col===V?"lhb-sort-col-active":"";return`
      ${t}
      ${Te}
      <div class="panel">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>\u80A1\u7968 / \u884C\u4E1A / \u5E2D\u4F4D</th>
                <th class="lhb-sort-th ${Xe("change_pct")}" data-lhb-sort="change_pct" style="text-align:right">\u6DA8\u5E45${Ue("change_pct")}</th>
                <th class="lhb-sort-th ${Xe("net_amt")}" data-lhb-sort="net_amt" style="text-align:right">\u51C0\u4E70\u5165${Ue("net_amt")}</th>
                <th class="lhb-sort-th ${Xe("turnover_pct")}" data-lhb-sort="turnover_pct" style="text-align:right">\u6362\u624B${Ue("turnover_pct")}</th>
                <th class="lhb-sort-th ${Xe("accum_amount")}" data-lhb-sort="accum_amount" style="text-align:right">\u6210\u4EA4\u989D${Ue("accum_amount")}</th>
                <th class="lhb-sort-th ${Xe("free_cap")}" data-lhb-sort="free_cap" style="text-align:right">\u6D41\u901A\u5E02\u503C${Ue("free_cap")}</th>
                <th class="lhb-sort-th ${Xe("total_cap")}" data-lhb-sort="total_cap" style="text-align:right">\u603B\u5E02\u503C${Ue("total_cap")}</th>
              </tr>
            </thead>
            <tbody>
              ${Jt.map(V=>{let Z=`${V.net_amt>=0?"+":""}${A(V.net_amt)}`,q=V.accum_amount>0?A(V.accum_amount):"--",He=V.free_cap>0?A(V.free_cap):"--",Ge=V.total_cap>0?A(V.total_cap):"--";return`
                    <tr class="clickable" data-lhb-open="${f(V.code)}">
                      <td>
                        <div class="lhb-sname-wrap">
                          <strong>${f(V.name)}</strong>
                          ${V.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </div>
                        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:10px">
                          <span class="mono dim">${f(V.code)}</span>
                          ${V.industry?`<span style="color:var(--accent)">${f(V.industry)}</span>`:""}
                        </div>
                        ${(V.seat_tags||[]).length?`<div class="lhb-seat-row-tags">
                                ${V.seat_tags.map(Ur=>`<span class="lhb-cat-badge ${b[Ur.category]?.cls||"lhb-cat-quant"}">${f(Ur.label)}</span>`).join("")}
                              </div>`:""}
                      </td>
                      <td class="mono ${lt("change_pct")} ${V.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${V.change_pct>=0?"+":""}${V.change_pct.toFixed(2)}%</strong></td>
                      <td class="mono ${lt("net_amt")} ${V.net_amt>=0?"up":"down"}" style="text-align:right"><strong>${Z}</strong></td>
                      <td class="mono ${lt("turnover_pct")} muted" style="text-align:right">${V.turnover_pct>0?`${V.turnover_pct.toFixed(1)}%`:"--"}</td>
                      <td class="mono ${lt("accum_amount")}" style="text-align:right">${q}</td>
                      <td class="mono ${lt("free_cap")} muted" style="text-align:right">${He}</td>
                      <td class="mono ${lt("total_cap")} muted" style="text-align:right">${Ge}</td>
                    </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>`}let s=Array.isArray(n.theme_summary)?n.theme_summary.slice(0,6):[],r=Array.isArray(n.ladder_stocks)?n.ladder_stocks:[],i=m.fupanThemeFilter,a=s.length?`
      <div class="fp-theme-grid">
        ${s.map((C,D)=>{let O=i===C.name,M=Number(C.amount_yi)||0,K=M>0?`\u6210\u4EA4\u989D${Math.floor(M)}\u4EBF`:"\u70B9\u51FB\u7B5B\u9009\u9AD8\u4EAE";return`
              <button type="button" class="fp-theme-card ${O?"active":""}" data-fp-theme="${f(C.name)}">
                <div class="fp-theme-name tc-${D%6}">${f(C.name)}(${f(C.count)})</div>
                <div class="fp-theme-amt mono">${K}</div>
              </button>`}).join("")}
      </div>
      ${i?`<div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;padding:0 2px">
               <span class="muted">\u5DF2\u7B5B\u9009\u9AD8\u4EAE\u9898\u6750\uFF1A<strong class="up">${f(i)}</strong></span>
               <button type="button" class="btn btn-sm" id="fp-clear-theme">\u6E05\u9664\u7B5B\u9009</button>
             </div>`:""}`:"",c=new Map;r.forEach(C=>{let D=Math.max(1,Number(C.height)||1);c.has(D)||c.set(D,[]),c.get(D).push(C)});let l=[...c.keys()].sort((C,D)=>D-C);l.forEach(C=>{c.get(C).sort((D,O)=>D.is_one_word!==O.is_one_word?D.is_one_word?-1:1:(Number(D.time_sec)||0)-(Number(O.time_sec)||0))});let d=l.length?`
      <div class="fp-matrix">
        ${l.map(C=>{let D=C===1?"\u9996\u677F":`${C}\u677F`,O=c.get(C);return`
              <div class="fp-row">
                <div class="fp-row-label mono">${D}</div>
                <div class="fp-row-cells">
                  ${O.map(M=>{let K=m.selectedFupanStock===M.code,G=!i||M.theme_name===i||M.plate_name===i,A=`tc-${Math.min(5,Math.max(0,Number(M.theme_idx??5)))}`;return`
                        <button type="button" class="fp-cell ${K?"selected":""} ${G?"":"dimmed"}" data-fp-stock="${f(M.code)}">
                          <span class="fp-time mono ${M.is_one_word?"oneword":""}">${f(M.time_label||"--:--")}</span>
                          <span class="fp-sname">${f(M.name)}</span>
                          <span class="fp-splate ${A}">${f(M.plate_name||M.theme_name||"")}</span>
                        </button>`}).join("")}
                </div>
              </div>`}).join("")}
      </div>`:'<div class="fp-empty-card">\u6682\u65E0\u6DA8\u505C\u5929\u68AF\u6570\u636E</div>',h=r.find(C=>C.code===m.selectedFupanStock),g=h?Ug(n,h.code,h.name):null,y=Array.isArray(m.snapshot?.focus)?m.snapshot.focus:[],v=h?y.find(C=>C.name===h.name||C.code===h.symbol||String(C.code||"").endsWith(h.code)):null,w=h?`
      <div id="fp-stock-drawer" class="panel" style="border-left:3px solid var(--up)">
        <div class="item-top" style="flex-wrap:wrap">
          <div>
            <strong style="font-size:15px">${f(h.name)}</strong>
            <span class="mono dim" style="margin-left:6px">${f(h.symbol||h.code)}</span>
            <span class="badge badge-up mono" style="margin-left:6px">${f(g?.height_desc||(h.height===1?"\u9996\u677F":`${h.height}\u677F`))}</span>
            <span class="badge badge-neutral" style="margin-left:4px">${f(h.plate_name||h.theme_name||"")}</span>
          </div>
          <button type="button" class="icon-btn" id="fp-close-drawer" aria-label="\u5173\u95ED\u8BE6\u60C5">\u2715</button>
        </div>
        <div class="sub-facts">
          <span class="sub-fact-pill mono">\u5C01\u677F\uFF1A${f(h.time_label||"--:--")}</span>
          <span class="sub-fact-pill mono">\u5B9E\u9645\u6D41\u901A\uFF1A${f(g?.float_yi||h.float_yi||"--")}</span>
          <span class="sub-fact-pill mono">\u5C01\u5355\uFF1A${f(g?.order_yi||h.order_yi||"--")}</span>
          ${g?`<span class="sub-fact-pill">\u5F00\u677F\uFF1A${f(g.opened||"--")}</span>`:""}
          ${g?.turnover_pct?`<span class="sub-fact-pill mono">\u6362\u624B\uFF1A${g.turnover_pct.toFixed(1)}%</span>`:""}
        </div>
        <div class="fp-reason-body">${f(g?.reason_text||h.limit_reason||"\u6682\u65E0\u8BE6\u7EC6\u6DA8\u505C\u903B\u8F91\u8BF4\u660E\uFF0C\u53EF\u5207\u6362\u81F3\u300C\u6DA8\u505C\u539F\u56E0\u300D\u6216\u70B9\u51FB\u4E0B\u65B9\u67E5\u770B K \u7EBF")}</div>
        <div class="drawer-actions">
          <button type="button" class="btn btn-sm" id="fp-open-kline">${v?"\u770B\u65E5 K \u7EBF \u2192":"\u9884\u586B\u89C2\u5BDF\u6C60 \u2192"}</button>
          <button type="button" class="btn btn-primary btn-sm" id="fp-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
        </div>
      </div>`:"",T=Array.isArray(m.snapshot?.history)&&m.snapshot.history.length?`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">\u8FD1 30 \u65E5\u6700\u9AD8\u8FDE\u677F\u9AD8\u5EA6\u6298\u7EBF\u56FE</div>
          <span class="panel-sub">\u6298\u7EBF=\u5386\u53F2\u6700\u9AD8\u677F\u53E3\u5F84 \xB7 \u67F1\u72B6=\u6DA8\u505C\u5BB6\u6570\uFF08\u6781\u503C\u5DF2\u622A\u9876\uFF09\xB7 \u70B9\u51FB\u65E5\u671F\u56DE\u6EAF</span>
        </div>
        <div id="chart-height-fp" class="chart-box" style="height:210px"></div>
      </div>`:"",R=m.activeHistoryDate?"":eE(n.cls,n.date);return`${t}${R}${a}${d}${w}${T}`}var ad={midday:{label:"\u5348\u8BC4",cls:"badge-up",key:!0},close:{label:"\u6536\u8BC4",cls:"badge-up",key:!0},comment:{label:"\u5FEB\u8BC4",cls:"badge-accent",key:!0},turnover:{label:"\u91CF\u80FD",cls:"badge-warn",key:!1},fund:{label:"\u4E3B\u529B\u76D1\u63A7",cls:"badge-warn",key:!1},limit:{label:"\u6DA8\u505C\u8FFD\u8E2A",cls:"badge-up",key:!1}};function zg(n){let e=Array.isArray(n.cls?.telegraph)?n.cls.telegraph:[],t=Array.isArray(n.cls?.watch_telegraph)?n.cls.watch_telegraph:[],s=Array.isArray(n.panmian_highlights)?n.panmian_highlights:[],r=new Map;[...t,...e].forEach(a=>{let c=String(a.id||`${a.time_sec}|${a.title}`),l=r.get(c);l?(l.is_red=l.is_red||a.is_red,l.is_watch=l.is_watch||a.is_watch,!l.watch_type&&a.watch_type&&(l.watch_type=a.watch_type),(a.brief||"").length>(l.brief||"").length&&(l.brief=a.brief)):r.set(c,{...a})});let i=[];return r.forEach(a=>{let c=ad[a.watch_type]||null,l=!!(a.is_watch||Array.isArray(a.categories)&&a.categories.includes("watch")||c),d=c?c.label:a.is_red?"\u52A0\u7EA2\u5FEB\u8BAF":l?"\u770B\u76D8":"\u8D22\u8054\u793E",h=c?c.cls:a.is_red?"badge-up":l?"badge-accent":"badge-neutral";i.push({id:a.id||"",origin:"cls",is_red:!!a.is_red,is_watch:l,watch_type:a.watch_type||"",is_key_recap:!!c?.key,time_sec:Number(a.time_sec)||0,time_label:a.time_label||Vr(a.time_sec),badge:d,badge_cls:h,title:a.title||"",body:a.brief||"",plates:(a.plates||[]).map(g=>g.name).filter(Boolean),stocks:(a.stocks||[]).map(g=>({name:g.name,code:g.symbol||g.code}))})}),s.forEach(a=>{let c=(Array.isArray(a.stocks)?a.stocks:[]).slice(0,6).map(l=>({name:Array.isArray(l)?l[1]:l?.name||l?.Name||"",code:Array.isArray(l)?l[0]:l?.code||l?.Code||""})).filter(l=>l.name);i.push({origin:"kpl",is_red:Number(a.tag_type)===2,is_watch:!1,watch_type:"",is_key_recap:!1,time_sec:Number(a.time_sec)||0,time_label:a.time_label||Vr(a.time_sec),badge:a.tag_name||"\u76D8\u9762\u5F02\u52A8",badge_cls:Number(a.tag_type)===2?"badge-warn":"badge-neutral",title:a.plate_name||"",body:a.detail||"",plates:a.plate_name?[a.plate_name]:[],stocks:c})}),i.sort((a,c)=>(c.time_sec||0)-(a.time_sec||0)),i}function Mr(n){let e=m.clsFeedFilter||"all",t=String(m.clsFeedQuery||"").trim().toLowerCase(),s=zg(n),r=s.filter(i=>!(e==="watch"&&!i.is_watch||e==="red"&&!i.is_red||e==="cls"&&i.origin!=="cls"||e==="kpl"&&i.origin!=="kpl"||t&&![i.title,i.body,...i.plates,...i.stocks.map(c=>`${c.name} ${c.code}`)].join(" ").toLowerCase().includes(t)));return{total:s.length,filtered:r}}function Go(n,e){return e<n?`${e} / ${n} \u6761`:`${n} \u6761`}function Wo(n,e=null){let t=e||Mr(n).filtered;return t.length?t.slice(0,100).map(s=>`
    <div class="list-item ${s.is_red&&s.origin==="cls"?"cls-red-item":s.is_watch&&s.origin==="cls"?"cls-watch-item":""}">
      <div class="item-top" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="mono dim">${f(s.time_label||"--:--")}</span>
          <span class="badge ${s.badge_cls}">${f(s.badge)}</span>
          ${s.is_watch&&s.is_red&&s.watch_type?'<span class="badge badge-up" style="font-size:9.5px">\u52A0\u7EA2</span>':""}
          ${s.title?`<strong style="font-size:12.5px;${(s.is_red||s.is_key_recap)&&s.origin==="cls"?"color:var(--up)":""}">${f(s.title)}</strong>`:""}
        </div>
        ${s.plates.length&&s.origin==="cls"?`<div style="display:flex;gap:4px;flex-wrap:wrap">${s.plates.slice(0,2).map(r=>`<span class="badge badge-neutral" style="font-size:10px">${f(r)}</span>`).join("")}</div>`:""}
      </div>
      ${s.body&&s.body!==s.title?`<div class="item-desc" style="margin-top:4px">${f(s.body)}</div>`:""}
      ${s.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
              ${s.stocks.slice(0,6).map(r=>`<button type="button" class="stock-pill" data-jump-name="${f(r.name)}" data-jump-code="${f(r.code)}">${f(r.name)}</button>`).join("")}
            </div>`:""}
    </div>`).join(""):'<div class="fp-empty-card" style="margin:8px 0">\u672A\u5339\u914D\u5230\u76F8\u5173\u7535\u62A5\u6216\u76D8\u9762\u5F02\u52A8\uFF08\u53EF\u6E05\u7A7A\u5173\u952E\u8BCD\u6216\u5207\u6362\u7B5B\u9009\uFF09</div>'}function tE(n){let e=m.fupanHighlightMode,t=n.pools||{},s=(t.zb_count||0)+(t.dt_count||0),r=(n.cls?.telegraph?.length||0)+(n.panmian_highlights?.length||0),i=`
    <div class="fp-radios">
      <button type="button" class="fp-radio ${e==="pools"?"active":""}" data-fp-hmode="pools">
        <span>${e==="pools"?"\u25CF":"\u25CB"}</span> \u70B8\u677F/\u8DCC\u505C${s>0?`<span class="mono muted" style="font-size:10px;margin-left:3px">${s}</span>`:""}
      </button>
      <button type="button" class="fp-radio ${e==="drawdown"?"active":""}" data-fp-hmode="drawdown">
        <span>${e==="drawdown"?"\u25CF":"\u25CB"}</span> \u5927\u5E45\u56DE\u64A4
      </button>
    </div>`;if(e==="feed"){let c=m.clsFeedFilter||"all",{total:l,filtered:d}=Mr(n);return`
      ${i}
      ${id(n.cls?.us_quotes,!0)}
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u8D22\u8054\u793E\u7535\u62A5 \xD7 \u5F00\u76D8\u5566\u5F02\u52A8 \u878D\u5408\u76F4\u64AD\u6D41</div>
            <span class="badge badge-up">\u52A0\u7EA2\u50AC\u5316 + \u4E2A\u80A1\u53CD\u67E5</span>
          </div>
          <span class="panel-sub mono" id="cls-feed-count">${Go(l,d.length)}</span>
        </div>
        <div class="cls-filter-bar">
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            ${[["all","\u5168\u90E8"],["red","\u4EC5\u52A0\u7EA2"],["cls","\u8D22\u8054\u793E\u5FEB\u8BAF"],["kpl","\u76D8\u9762\u5F02\u52A8"]].map(([h,g])=>`<button type="button" class="chip ${c===h?"active":""}" data-cls-ffilter="${h}">${g}</button>`).join("")}
          </div>
          <input id="cls-feed-search" class="input cls-search-input" type="search" value="${f(m.clsFeedQuery||"")}" placeholder="\u641C\u4E2A\u80A1/\u677F\u5757/\u5173\u952E\u8BCD\u53CD\u67E5\u50AC\u5316..." />
        </div>
        <div id="cls-feed-list">${Wo(n,d)}</div>
      </div>`}if(e==="pools"){let c=m.fupanPoolMode==="dt"?"dt":"zb",l=Array.isArray(t.zb)?t.zb:[],d=Array.isArray(t.dt)?t.dt:[],h=Number(t.zb_count??l.length)||0,g=Number(t.dt_count??d.length)||0;if(!t.available&&!l.length&&!d.length)return`
        ${i}
        <div class="fp-empty-card">
          <strong>\u70B8\u677F/\u8DCC\u505C\u6C60 \xB7 \u6682\u65E0\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5F53\u524D\u65E5\u671F\u6682\u672A\u8FD4\u56DE\u4E1C\u8D22\u70B8\u677F\u6216\u8DCC\u505C\u6C60\u6570\u636E\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u91CD\u8BD5\u3002
          </p>
        </div>`;let y=`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">${c==="zb"?"\u4ECA\u65E5\u70B8\u677F\u6C60\uFF08\u89E6\u677F\u672A\u5C01\uFF09":"\u4ECA\u65E5\u8DCC\u505C\u6C60\uFF08\u6309\u5C01\u5355\u964D\u5E8F\uFF09"}</div>
            <span class="badge ${c==="zb"?"badge-warn":"badge-down"}">\u4E1C\u8D22\u76F4\u8FDE ${f(t.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="chip ${c==="zb"?"active":""}" data-fp-pool="zb">\u70B8\u677F\u6C60 (${h})</button>
            <button type="button" class="chip ${c==="dt"?"active":""}" data-fp-pool="dt">\u8DCC\u505C\u6C60 (${g})</button>
          </div>
        </div>
        ${c==="zb"?l.length?`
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
                ${l.map(v=>`
                  <tr class="clickable" data-jump-name="${f(v.name)}" data-jump-code="${f(v.symbol||v.code)}">
                    <td>
                      <strong>${f(v.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${f(v.code)}</span>
                        ${v.plate?` \xB7 <span style="color:var(--accent)">${f(v.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(v.price||0).toFixed(2)}</div>
                      <div class="${v.change_pct>=0?"up":"down"}" style="font-weight:700">${v.change_pct>=0?"+":""}${Number(v.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono muted" style="text-align:center">${f(v.first_time||"--:--")}</td>
                    <td style="text-align:center;font-size:11px">
                      <span class="badge badge-warn mono">${f(v.open_count||0)}\u6B21</span>
                      ${v.zt_stat?`<div class="dim mono" style="margin-top:2px;font-size:10px">${f(v.zt_stat)}</div>`:""}
                    </td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(v.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(v.turnover_pct||0).toFixed(1)}%</div>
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
                ${d.map(v=>`
                  <tr class="clickable" data-jump-name="${f(v.name)}" data-jump-code="${f(v.symbol||v.code)}">
                    <td>
                      <strong>${f(v.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${f(v.code)}</span>
                        ${v.plate?` \xB7 <span style="color:var(--accent)">${f(v.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(v.price||0).toFixed(2)}</div>
                      <div class="down" style="font-weight:700">${Number(v.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono" style="text-align:center;font-size:11px">
                      <div class="muted">${f(v.last_time||"--:--")}</div>
                      <div class="down" style="font-size:10px">${Number(v.days||1)>1?`\u8FDE\u8DCC${v.days}\u5929`:"\u9996\u677F\u8DCC\u505C"}</div>
                    </td>
                    <td class="mono down" style="text-align:right"><strong>${Number(v.fund_wan||0).toLocaleString("zh-CN")}</strong></td>
                    <td class="mono muted" style="text-align:center">${f(v.open_count||0)}</td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(v.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(v.turnover_pct||0).toFixed(1)}%</div>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:'<div class="fp-empty-card">\u5F53\u65E5\u6682\u65E0\u8DCC\u505C\u4E2A\u80A1</div>'}
      </div>`;return`${i}${y}`}if(e==="drawdown"){let c=n.drawdown||{},l=Array.isArray(c.items)?[...c.items]:[],d=m.fupanDrawdownSort||"dd",h=l.sort((g,y)=>d==="pct"?g.change_pct-y.change_pct:g.max_drawdown_pct-y.max_drawdown_pct);return!c.available||!h.length?`
        ${i}
        <div class="fp-empty-card">
          <strong>\u5927\u5E45\u56DE\u64A4 \xB7 \u6682\u65E0\u5F53\u65E5\u5B9E\u7B97\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6682\u4E0D\u56DE\u7B97\u76D8\u4E2D\u6700\u9AD8\u4EF7\u56DE\u64A4\uFF1B\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5373\u53EF\u5B9E\u65F6\u8BA1\u7B97\u6628\u65E5\u6DA8\u505C + \u4ECA\u65E5\u70B8\u677F\u80A1\u7684\u6700\u5927\u56DE\u64A4\u3002
          </p>
        </div>`:`
      ${i}
      <div class="alert-bar amber" style="font-size:12px">
        <strong>(${h.length}\u4E2A)</strong> \u7EDF\u8BA1\u53E3\u5F84\uFF1A\u6628\u65E5\u6DA8\u505C(${f(c.prev_date||"")}) + \u4ECA\u65E5\u70B8\u677F\u80A1\uFF08\u5171 ${f(c.pool_count||h.length)} \u53EA\uFF09\uFF0C\u6309 <strong>(\u6536\u76D8\u4EF7 / \u5F53\u65E5\u6700\u9AD8\u4EF7 - 1)</strong> \u5B9E\u65F6\u8BA1\u7B97\uFF08\u4E0E\u5F00\u76D8\u5566\u516C\u5F0F\u4E00\u81F4\uFF09\u3002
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
              ${h.map(g=>`
                <tr class="clickable" data-jump-name="${f(g.name)}" data-jump-code="${f(g.symbol||g.code)}">
                  <td><strong>${f(g.name)}</strong><div class="mono dim" style="font-size:10px">${f(g.code)}</div></td>
                  <td class="mono ${g.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${g.change_pct>=0?"+":""}${g.change_pct.toFixed(2)}%</strong></td>
                  <td class="mono down" style="text-align:right"><strong>${g.max_drawdown_pct.toFixed(2)}%</strong></td>
                  <td style="font-size:11px">
                    <span style="color:var(--accent)">${f(g.plate||"--")}</span>
                    <div class="dim">${f(g.source_tag||"")}</div>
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
              <span class="mono dim">${f(c.time_label||Vr(c.time_sec))}</span>
              <span class="badge ${c.tag_type===2?"badge-up":"badge-neutral"}" style="margin-left:6px">${f(c.tag_name||"\u5F02\u52A8")}</span>
              ${c.plate_name?`<strong style="margin-left:6px;font-size:12px">${f(c.plate_name)}</strong>`:""}
            </div>
          </div>
          <div class="item-desc">${f(c.detail||"")}</div>
          ${Array.isArray(c.stocks)&&c.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                  ${c.stocks.slice(0,6).map(l=>{let d=Array.isArray(l)?l[1]:l?.name||l?.Name||"",h=Array.isArray(l)?l[0]:l?.code||l?.Code||"";return d?`<button type="button" class="stock-pill" data-jump-name="${f(d)}" data-jump-code="${f(h)}">${f(d)}</button>`:""}).join("")}
                </div>`:""}
        </div>`).join("")}
    </div>`:`${i}<div class="fp-empty-card">\u6682\u65E0\u76D8\u9762\u4EAE\u70B9\u65F6\u95F4\u7EBF\u6570\u636E</div>`}function nE(n){let e=n.market_stats||{},t=n.dist_bins||{},s=Number(t.up_num)||Number(e.zt_count)||0,r=Number(t.down_num)||Number(e.dt_count)||0,i=Number(e.yesterday_zt_perf||0),a=String(m.fupanReasonQuery||"").trim().toLowerCase(),c=Array.isArray(n.plate_reasons)?n.plate_reasons:[],l=c.map(d=>{if(!a)return d;let h=String(d.plate_name||"").toLowerCase().includes(a),g=(d.stocks||[]).filter(y=>h||String(y.name||"").toLowerCase().includes(a)||String(y.code||"").toLowerCase().includes(a)||String(y.plate_tag||"").toLowerCase().includes(a)||String(y.reason_text||"").toLowerCase().includes(a));return{...d,stocks:g}}).filter(d=>(d.stocks||[]).length>0);return`
    <div style="display:flex;gap:8px;align-items:center">
      <input id="fp-reason-search" class="input" type="search" placeholder="\u8BF7\u8F93\u5165\u677F\u5757/\u4E2A\u80A1/\u6DA8\u505C\u5173\u952E\u5B57\uFF08\u5982 \u91CF\u5B50 / \u6052\u5B9D / \u673A\u5668\u4EBA\uFF09" value="${f(m.fupanReasonQuery)}" />
      ${m.fupanReasonQuery?'<button type="button" class="btn btn-sm" id="fp-reason-clear">\u6E05\u7A7A</button>':""}
    </div>

    <div class="fp-summary-grid">
      <div class="fp-summary-cell">
        <span class="muted">\u6DA8\u8DCC\u5BF9\u6BD4</span>
        <span class="mono"><strong class="up">${f(e.up_count??0)}</strong> : <strong class="down">${f(e.down_count??0)}</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">\u6628\u65E5\u6DA8\u505C\u8868\u73B0</span>
        <span class="mono ${i>=0?"up":"down"}"><strong>${i>=0?"+":""}${i.toFixed(2)}%</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">\u6DA8\u8DCC\u505C(\u542BST/\u5317\u4EA4)</span>
        <span class="mono"><strong class="up">${f(s)}</strong> : <strong class="down">${f(r)}</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">\u7834\u677F\u7387</span>
        <span class="mono up"><strong>${Number(e.broken_ratio||0).toFixed(2)}%</strong></span>
      </div>
    </div>

    <div id="fp-reasons-list">
      ${qg(l,c.length>0,a)}
    </div>`}function qg(n,e,t){return e?n.length?n.map(s=>`
      <div class="fp-reason-card">
        <div class="fp-plate-bar">
          <span>${f(s.plate_name)} <span style="font-size:12px;font-weight:500;opacity:0.9">${f(s.stocks.length)}\u5BB6\u6DA8\u505C</span></span>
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
                <button type="button" class="fp-reason-stock-btn" data-jump-name="${f(r.name)}" data-jump-code="${f(r.symbol||r.code)}">
                  <strong>${f(r.name)}</strong>
                  <span class="mono dim" style="font-size:10px">${f(r.code)}</span>
                </button>
                <span class="mono r-center">${f(r.time_label||"--:--")}</span>
                <span class="r-center" style="color:var(--accent);font-weight:600;font-size:11px">${f(r.height_desc||"\u9996\u677F")}</span>
                <span class="mono r-right">${f(r.float_yi||"--")}</span>
                <span class="r-center" style="font-size:11px;color:var(--accent);line-height:1.25">${f(r.plate_tag||s.plate_name||"--")}</span>
                <span class="r-center ${r.opened==="\u662F"?"warn":""}">${f(r.opened||"\u5426")}</span>
                <span class="mono r-right">${f(r.order_yi||"--")}</span>
              </div>
              <div class="fp-reason-body">${f(r.reason_text||"\u6682\u65E0\u8BE6\u7EC6\u6DA8\u505C\u903B\u8F91")}</div>
            </div>`).join("")}
        </div>
      </div>`).join(""):`<div class="fp-empty-card">\u672A\u627E\u5230\u5339\u914D\u300C${f(t)}\u300D\u7684\u6DA8\u505C\u677F\u5757\u6216\u903B\u8F91</div>`:`
      <div class="fp-empty-card">
        <strong>\u5F53\u524D\u4E3A\u5FEB\u7167/\u5386\u53F2\u6A21\u5F0F\uFF0C\u672A\u5305\u542B\u5B8C\u6574\u677F\u5757\u6DA8\u505C\u539F\u56E0\u660E\u7EC6</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u786E\u4FDD\u76F4\u8FDE\u5F00\u76D8\u5566\u590D\u76D8\u5566\u63A5\u53E3\u6B63\u5E38\uFF0C\u5373\u53EF\u67E5\u770B 1./2. \u5B8C\u6574\u6DA8\u505C\u903B\u8F91\u3002</p>
      </div>`}function vs(n){n?.querySelectorAll("[data-jump-name]").forEach(e=>{e.addEventListener("click",()=>Cn(e.getAttribute("data-jump-name"),e.getAttribute("data-jump-code")||""))})}function $e(){let n=document.getElementById("intraday-shell"),e=document.getElementById("tab-strategy");if(!n||!m.snapshot&&!m.fupanla)return;let t=nd(),s=t.market_stats||{},r=m.intradaySub||"sectors",i=t.cls?.emotion||null,a=String(t.cls?.commentary||"").trim(),c=!!(i&&(i.up_count>0||i.down_count>0)),l=c?i.limit_up_count:s.zt_count??0,d=c?i.limit_down_count:s.dt_count??0,h=c?i.up_count:s.up_count??0,g=c?i.down_count:s.down_count??0,y=Number(s.yesterday_zt_perf||0),v=i?`
        ${i.turnover_str?`<span class="dim">|</span><span>\u91CF\u80FD <strong class="mono">${f(i.turnover_str)}</strong>${i.turnover_change_str?`<span class="mono ${String(i.turnover_change_str).startsWith("-")?"down":"up"}" style="font-size:11px;margin-left:2px">(${f(i.turnover_change_str)})</span>`:""}</span>`:""}
        ${i.preview_energy_str?`<span class="dim">|</span><span>\u9884\u6D4B <strong class="mono">${f(i.preview_energy_str)}</strong></span>`:""}
        ${i.up_ratio_str?`<span class="dim">|</span><span>\u5C01\u677F <strong class="mono up">${f(i.up_ratio_str)}</strong></span>`:""}
        ${i.market_degree?`<span class="dim">|</span><span>\u6E29\u5EA6 <strong class="mono ${Number(i.market_degree)>=50?"up":"down"}">${f(i.market_degree)}</strong></span>`:""}`:"",w=String(t.cls?.commentary_article_id||"").trim(),T=String(t.cls?.commentary_type||"\u76D8\u8BC4").trim(),R=a?`
    <div class="cls-commentary-bar">
      <span class="badge badge-up" style="flex-shrink:0">\u8D22\u8054\u793E${f(T)}</span>
      <span class="cls-c-txt">${f(a)}</span>
      ${w?`<button type="button" class="btn btn-sm" style="flex-shrink:0" data-open-cls-art="${f(w)}" data-cls-art-title="${f(a)}">\u5168\u6587 \u2192</button>`:""}
    </div>`:"",C=r==="cls"?Bg(t):r==="abnormal"?"":jg();n.innerHTML=`
    ${ZI(t.cls?.indices)}
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        <span class="badge ${c?"badge-up":"badge-neutral"}" style="font-size:10px;padding:1px 5px">${c?"\u5B9E\u65F6\u76D8\u4E2D":"\u76D8\u9762\u5FEB\u7167"}</span>
        <span>\u6DA8\u505C<b class="up mono">${f(l)}</b></span>
        <span class="dim">/</span>
        <span>\u8DCC\u505C<b class="down mono">${f(d)}</b></span>
        <span class="dim">|</span>
        <span>\u6DA8\u8DCC <strong class="up mono">${f(h)}</strong>:<strong class="down mono">${f(g)}</strong></span>
        ${c&&i.yesterday_perf_str?`<span class="dim">|</span><span>\u6628\u677F <strong class="mono ${String(i.yesterday_perf_str).startsWith("-")?"down":"up"}">${f(i.yesterday_perf_str)}</strong></span>`:`<span class="dim">|</span><span>\u6628\u677F <strong class="mono ${y>=0?"up":"down"}">${y>=0?"+":""}${y.toFixed(2)}%</strong></span>`}
        ${v}
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="intraday-refresh-btn" title="\u5237\u65B0\u5B9E\u65F6\u76D8\u9762\u4E0E\u677F\u5757\u4E3B\u7EBF">\u21BB \u5237\u65B0\u5B9E\u65F6</button>
      </div>
    </div>

    ${R}
    ${XI(t.abnormal)}

    <div class="fp-subtabs" role="tablist" aria-label="\u76D8\u4E2D\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${r==="sectors"?"active":""}" data-id-sub="sectors">\u4E3B\u7EBF\u98CE\u5411\u6807</button>
      <button type="button" class="fp-subtab ${r==="cls"?"active":""}" data-id-sub="cls">\u8D44\u91D1\u98CE\u53E3</button>
      <button type="button" class="fp-subtab ${r==="abnormal"?"active":""}" data-id-sub="abnormal">\u5B9E\u65F6\u5F02\u52A8</button>
    </div>

    ${C}
  `,e&&e.classList.toggle("hidden",r!=="abnormal"),document.getElementById("fp-goto-abnormal")?.addEventListener("click",()=>{m.intradaySub="abnormal",$e(),Qt()}),document.getElementById("intraday-refresh-btn")?.addEventListener("click",async D=>{let O=D.currentTarget;O.disabled=!0,O.textContent="\u5237\u65B0\u4E2D\u2026";try{m.ztPlateStocksCache={},await Promise.all([Fr(!0),Pn(!0)]),$e(),j("\u5DF2\u5237\u65B0\u6700\u65B0\u76D8\u4E2D\u6570\u636E\u4E0E\u677F\u5757\u4E3B\u7EBF")}catch{j("\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{O.disabled=!1,O.textContent="\u21BB \u5237\u65B0\u5B9E\u65F6"}}),n.querySelectorAll("[data-id-sub]").forEach(D=>{D.addEventListener("click",()=>{let O=D.getAttribute("data-id-sub")||"sectors";if(m.intradaySub=O,O==="sectors"&&!m.sectorRadar&&!m.sectorRadarLoading){Pn();return}$e(),O==="abnormal"&&Qt()})}),document.getElementById("sec-refresh-btn")?.addEventListener("click",()=>{m.ztPlateStocksCache={},Pn(!0)}),n.querySelectorAll("[data-sec-rmode]").forEach(D=>{D.addEventListener("click",()=>{m.sectorRankMode=D.getAttribute("data-sec-rmode")||"fused",$e()})}),n.querySelectorAll("[data-zt-pcode]").forEach(D=>{D.addEventListener("click",()=>{let O=D.getAttribute("data-zt-pcode");O&&rd(O)})}),n.querySelectorAll("[data-cls-fdays]").forEach(D=>{D.addEventListener("click",()=>{m.clsFundDays=D.getAttribute("data-cls-fdays")==="d5"?"d5":"d1",$e()})}),n.querySelectorAll("[data-plate-code]").forEach(D=>{D.addEventListener("click",()=>{let O=D.getAttribute("data-plate-code")||"",M=D.getAttribute("data-plate-name")||O;O&&ld(O,M)})}),n.querySelectorAll("[data-bw-code]").forEach(D=>{D.addEventListener("click",()=>{let O=D.getAttribute("data-bw-code");O&&St(O,"","tline1")})}),n.querySelectorAll("[data-open-cls-art]").forEach(D=>{D.addEventListener("click",()=>{let O=D.getAttribute("data-open-cls-art"),M=D.getAttribute("data-cls-art-title")||"\u8D22\u8054\u793E\u76D8\u8BC4\u5168\u6587";O&&Hg(O,M)})}),vs(n),m.tab==="intraday"&&r==="sectors"&&m.sectorRadar?.available&&setTimeout(()=>od(),30)}async function cd(n,e="\u5DF2\u590D\u5236\u6458\u8981"){let t=String(n||"").trim();if(t)try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(t);else{let s=document.createElement("textarea");s.value=t,s.style.position="fixed",s.style.left="-9999px",document.body.appendChild(s),s.select(),document.execCommand("copy"),s.remove()}j(e)}catch{j("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u4E2D\u590D\u5236",2600)}}function sE(n){if(!n)return;let e=document.getElementById("plate-drill-modal"),t=document.getElementById("plate-modal-title"),s=document.getElementById("plate-modal-sub"),r=document.getElementById("plate-modal-body");if(!e||!r)return;let i=ad[n.watch_type]||{label:"\u770B\u76D8",cls:"badge-accent"};t&&(t.textContent=n.title||"\u770B\u76D8\u901F\u8BC4"),s&&(s.className=`badge ${i.cls}`,s.textContent=`${i.label} \xB7 ${n.date_label||""} ${n.time_label||""}`.trim()),r.innerHTML=`
    <div class="cls-article-body">
      <p>${f(n.brief||n.title||"\u6682\u65E0\u6B63\u6587")}</p>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px">
      <button type="button" class="btn btn-sm" id="watch-recap-copy-btn">\u590D\u5236\u8981\u70B9</button>
    </div>`,document.getElementById("watch-recap-copy-btn")?.addEventListener("click",()=>{cd(`\u3010${n.time_label||""} ${n.title||""}\u3011
${n.brief||""}`,"\u5DF2\u590D\u5236\u770B\u76D8\u8981\u70B9")}),e.classList.remove("hidden")}async function Hg(n,e="\u8D22\u8054\u793E\u76D8\u8BC4\u5168\u6587"){let t=String(n||"").trim();if(!t)return;let s=document.getElementById("plate-drill-modal"),r=document.getElementById("plate-modal-title"),i=document.getElementById("plate-modal-sub"),a=document.getElementById("plate-modal-body");if(!(!s||!a)){r&&(r.textContent=e),i&&(i.className="badge badge-accent",i.textContent="\u8D22\u8054\u793E\u539F\u6587\u52A0\u8F7D\u4E2D..."),a.innerHTML='<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u6293\u53D6\u8D22\u8054\u793E\u5348\u62A5/\u6536\u8BC4\u5168\u6587...</p></div>',s.classList.remove("hidden");try{let c=await fetch(`/api/cls/article/${encodeURIComponent(t)}`);if(!c.ok)throw new Error(`HTTP ${c.status}`);let l=await c.json();if(!l.available||!Array.isArray(l.paragraphs)||!l.paragraphs.length)throw new Error("\u539F\u6587\u6682\u4E0D\u53EF\u7528");r&&(r.textContent=l.title||e),i&&(i.className="badge badge-up",i.textContent=`${l.type||"\u76D8\u8BC4"} \xB7 ${l.date_label||""} ${l.time_label||""}`.trim());let d=l.paragraphs.map(h=>`<p class="${/^(一|二|三|四|五|六|七|八)、|【[^】]{2,18}】$/.test(h.trim())?"cls-art-heading":""}">${f(h)}</p>`).join("");a.innerHTML=`
      <div class="cls-article-body">${d}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px">
        <a href="${f(l.source_url||`https://www.cls.cn/detail/${t}`)}" target="_blank" rel="noopener noreferrer" class="dim" style="font-size:11.5px;text-decoration:underline">\u6253\u5F00\u8D22\u8054\u793E\u539F\u7F51\u9875 \u2197</a>
        <button type="button" class="btn btn-sm" id="cls-art-copy-btn">\u590D\u5236\u5168\u6587</button>
      </div>`,document.getElementById("cls-art-copy-btn")?.addEventListener("click",()=>{cd(`${l.title||""}

${l.paragraphs.join(`
`)}`,"\u5DF2\u590D\u5236\u76D8\u8BC4\u5168\u6587")})}catch(c){i&&(i.className="badge badge-neutral",i.textContent="\u6293\u53D6\u964D\u7EA7"),a.innerHTML=`
      <div class="fp-empty-card">
        <strong>\u6682\u65F6\u65E0\u6CD5\u76F4\u63A5\u62C9\u53D6\u8BE5\u7BC7\u5168\u6587</strong>
        <p class="dim" style="margin:6px 0">${f(c?.message||"\u7F51\u7EDC\u6CE2\u52A8")}</p>
        <a href="https://www.cls.cn/detail/${encodeURIComponent(t)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">\u524D\u5F80\u8D22\u8054\u793E\u67E5\u770B\u539F\u6587 \u2197</a>
      </div>`}}}function Sg(n){if(!n)return"";let e=n.status==="official"?"official":n.status==="synthesized"?"synthesized":"",t=n.status==="official"?"badge-up":n.status==="synthesized"?"badge-accent":"badge-neutral",s=(Array.isArray(n.bullets)?n.bullets:[]).map(r=>`<li><strong>${f(r.label)}\uFF1A</strong>${f(r.text)}</li>`).join("");return`
    <div class="cls-summary-card ${e}">
      <div class="cls-summary-hdr">
        <div class="cls-summary-title">
          <span>${f(n.title)}</span>
          <span class="mono dim" style="font-weight:400;font-size:11px">${f(n.time_label||"")}</span>
        </div>
        <span class="badge ${t}" style="font-size:10px">${f(n.source_label||"")}</span>
      </div>
      <div class="cls-summary-headline">${f(n.headline||"")}</div>
      ${n.summary?`<div class="cls-summary-official">${f(n.summary)}</div>`:""}
      ${n.limit_note?`<div class="cls-summary-limit">${f(n.limit_note)}</div>`:""}
      ${s?`<ul class="cls-summary-bullets">${s}</ul>`:""}
      <div class="cls-summary-foot">
        ${n.article_id?`<button type="button" class="btn btn-sm" data-open-cls-art="${f(n.article_id)}" data-cls-art-title="${f(n.headline||n.title)}">\u9605\u8BFB\u5168\u6587 \u2192</button>`:""}
        <button type="button" class="btn btn-sm" data-copy-summary="${f(n.slot)}">\u590D\u5236\u6458\u8981</button>
      </div>
    </div>`}function rE(n){let e=n?.session_summaries,t=e?.official_commentary||(n?.commentary?{title:n.commentary,article_id:n.commentary_article_id||"",type:n.commentary_type||"\u76D8\u8BC4"}:null),s=Array.isArray(e?.watch_recaps)?e.watch_recaps:[],r=t?.title?`<div class="cls-commentary-bar" style="margin-bottom:0">
        <span class="badge badge-up" style="flex-shrink:0">\u8D22\u8054\u793E${f(t.type||"\u76D8\u8BC4")}</span>
        <span class="cls-c-txt">${f(t.title)}</span>
        ${t.article_id?`<button type="button" class="btn btn-sm" style="flex-shrink:0" data-open-cls-art="${f(t.article_id)}" data-cls-art-title="${f(t.title)}">\u5168\u6587 \u2192</button>`:""}
      </div>`:"",i=e?.midday_card||e?.close_card?`<div class="cls-summary-grid">
        ${Sg(e.midday_card)}
        ${Sg(e.close_card)}
      </div>`:"",a=s.length?`<div class="cls-recap-timeline" aria-label="\u76D8\u4E2D\u770B\u76D8\u5FEB\u8BC4\u65F6\u95F4\u8F74">
        ${s.map((c,l)=>{let d=ad[c.watch_type]||{label:"\u770B\u76D8",cls:"badge-accent",key:!1};return`<button type="button" class="cls-recap-chip ${d.key?"is-key":""}" data-watch-recap-idx="${l}" title="${f(c.title)}">
              <div class="cls-recap-chip-top">
                <span class="mono dim">${f(c.time_label||"--:--")}</span>
                <span class="badge ${d.cls}" style="font-size:9.5px;padding:1px 5px">${f(d.label)}</span>
              </div>
              <div class="cls-recap-chip-txt">${f(c.title)}</div>
            </button>`}).join("")}
      </div>`:"";return!r&&!i&&!a?"":`<div class="cls-session-hub">${r}${i}${a}</div>`}function bs(){let n=document.getElementById("tab-news");if(!n)return;let e=nd(),t=m.clsFeedFilter||"all",r=zg(e).filter(l=>l.is_watch).length,{total:i,filtered:a}=Mr(e),c=Array.isArray(e.cls?.session_summaries?.watch_recaps)?e.cls.session_summaries.watch_recaps:[];n.innerHTML=`
    ${id(e.cls?.us_quotes,!0)}
    ${rE(e.cls)}
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u8D22\u8054\u793E\u7535\u62A5\uFF08\u542B\u770B\u76D8\uFF09\xD7 \u5F00\u76D8\u5566\u5F02\u52A8</div>
          <span class="badge badge-up">\u5348\u8BC4 / \u6536\u8BC4 / \u52A0\u7EA2</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <span class="panel-sub mono" id="cls-feed-count">${Go(i,a.length)}</span>
          <button type="button" class="btn btn-sm" id="news-refresh-btn" title="\u5237\u65B0\u6700\u65B0\u7535\u62A5">\u21BB</button>
        </div>
      </div>
      <div class="cls-filter-bar">
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          ${[["all","\u5168\u90E8"],["watch",r>0?`\u770B\u76D8 ${r}`:"\u770B\u76D8"],["red","\u4EC5\u52A0\u7EA2"],["cls","\u8D22\u8054\u793E\u5FEB\u8BAF"],["kpl","\u76D8\u9762\u5F02\u52A8"]].map(([l,d])=>`<button type="button" class="chip ${t===l?"active":""}" data-news-filter="${l}">${d}</button>`).join("")}
        </div>
        <input id="cls-feed-search" class="input cls-search-input" type="search" value="${f(m.clsFeedQuery||"")}" placeholder="\u641C\u4E2A\u80A1/\u677F\u5757/\u5348\u8BC4/\u5FEB\u8BC4\u53CD\u67E5..." />
      </div>
      <div id="cls-feed-list">${Wo(e,a)}</div>
    </div>
  `,n.querySelectorAll("[data-open-cls-art]").forEach(l=>{l.addEventListener("click",()=>{let d=l.getAttribute("data-open-cls-art"),h=l.getAttribute("data-cls-art-title")||"\u8D22\u8054\u793E\u76D8\u8BC4\u5168\u6587";d&&Hg(d,h)})}),n.querySelectorAll("[data-copy-summary]").forEach(l=>{l.addEventListener("click",()=>{let h=l.getAttribute("data-copy-summary")==="midday"?e.cls?.session_summaries?.midday_card:e.cls?.session_summaries?.close_card;h?.copy_text&&cd(h.copy_text,`\u5DF2\u590D\u5236${h.title}`)})}),n.querySelectorAll("[data-watch-recap-idx]").forEach(l=>{l.addEventListener("click",()=>{let d=Number(l.getAttribute("data-watch-recap-idx"));Number.isFinite(d)&&c[d]&&sE(c[d])})}),document.getElementById("news-refresh-btn")?.addEventListener("click",async l=>{let d=l.currentTarget;d.disabled=!0;try{await Fr(!0),bs(),j("\u5DF2\u5237\u65B0\u6700\u65B0\u770B\u76D8\u4E0E\u7535\u62A5\u5FEB\u8BAF")}catch{j("\u7535\u62A5\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{d.disabled=!1}}),n.querySelectorAll("[data-news-filter]").forEach(l=>{l.addEventListener("click",()=>{m.clsFeedFilter=l.getAttribute("data-news-filter")||"all",bs()})}),document.getElementById("cls-feed-search")?.addEventListener("input",l=>{m.clsFeedQuery=l.target.value||"";let d=Mr(e),h=document.getElementById("cls-feed-count");h&&(h.textContent=Go(d.total,d.filtered.length));let g=document.getElementById("cls-feed-list");g&&(g.innerHTML=Wo(e,d.filtered),vs(g))}),vs(n)}function iE(){let n=m.snapshot?.meta||{},e=m.snapshot?.mood||{},t=m.snapshot?.strategy||{},s=t.headline_scope||null,r=e.color_tag||"amber";return`
    ${s?`
      <div class="anchor-strip">
        <div class="anchor-left">
          <span class="badge badge-accent">\u4ECA\u65E5\u951A\u70B9</span>
          <strong>${f(s.label||"\u7B49\u5F85\u786E\u8BA4")}</strong>
          <span class="muted">\u5EFA\u8BAE\u4ED3\u4F4D\uFF1A<strong class="mono">${f(s.position||t.recommended_position||"--")}</strong></span>
        </div>
        <div class="anchor-links">
          ${(s.names||[]).map(i=>`<button type="button" class="stock-pill" data-jump-name="${f(i)}">${f(i)} <span class="stock-pill-plate">\u770BK\u7EBF \u2192</span></button>`).join("")}
        </div>
      </div>`:""}

    <div class="hero-grid">
      <div class="panel mood-hero">
        <div class="degree-ring ${f(r)}">
          <div class="degree-val mono ${r==="rose"?"up":r==="emerald"?"down":"warn"}">${f(e.degree??"--")}</div>
          <div class="degree-unit">\u60C5\u7EEA\u5EA6</div>
        </div>
        <div class="mood-meta">
          <div class="mood-status">${f(e.status_text||"\u76D8\u540E\u590D\u76D8")}</div>
          <div>
            <span class="badge ${r==="rose"?"badge-up":r==="emerald"?"badge-down":"badge-warn"}">
              ${r==="rose"?"\u987A\u52BF\u8FDB\u653B":r==="emerald"?"\u51B0\u70B9\u9632\u5B88":"\u5206\u6B67\u8BD5\u9519"}
            </span>
          </div>
          <div class="mood-pos">\u5EFA\u8BAE\u4ED3\u4F4D\uFF1A<strong>${f(t.recommended_position||"\u63A7\u4ED3\u89C2\u5BDF")}</strong></div>
        </div>
      </div>

      <div class="panel">
        <div class="kpi-grid">
          <div class="kpi-cell">
            <div class="kpi-label">\u4E24\u5E02\u6210\u4EA4</div>
            <div class="kpi-value mono">${f(e.turnover||"--")}</div>
            <div class="kpi-sub mono">${f(e.turnover_change||"")}</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">\u6DA8\u505C / \u8DCC\u505C</div>
            <div class="kpi-value mono"><span class="up">${f(e.zt_count??0)}</span> / <span class="down">${f(e.dt_count??0)}</span></div>
            <div class="kpi-sub mono">\u70B8\u677F\u7387 ${f(e.broken_ratio??0)}%</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">\u4E0A\u6DA8 / \u4E0B\u8DCC</div>
            <div class="kpi-value mono"><span class="up">${f(e.up_count??0)}</span>/<span class="down">${f(e.down_count??0)}</span></div>
            <div class="kpi-sub mono">\u6628\u677F\u6EA2\u4EF7 <span class="${Number(e.yesterday_zt_perf)>=0?"up":"down"}">${Number(e.yesterday_zt_perf)>=0?"+":""}${Number(e.yesterday_zt_perf||0).toFixed(2)}%</span></div>
          </div>
        </div>
      </div>
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">\u8FD1 30 \u65E5\u60C5\u7EEA\u5468\u671F\u66F2\u7EBF</div>
          <select id="history-date-select" class="select date-picker-select mono" aria-label="\u5207\u6362\u5386\u53F2\u4EA4\u6613\u65E5">
            ${(m.snapshot?.history||[]).map(i=>`<option value="${f(i.date)}" ${i.date===(n.report_date||"")?"selected":""}>${f(i.date)} (${f(i.degree)}\u5206)</option>`).join("")}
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
  `}function ws(){let n=document.getElementById("account-subtabs"),e=document.getElementById("tab-focus"),t=document.getElementById("tab-notes");if(!n)return;let s=m.accountSub||"focus";n.innerHTML=`
    <div class="fp-subtabs" role="tablist" aria-label="\u6211\u7684\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${s==="focus"?"active":""}" data-acct-sub="focus">\u81EA\u9009K\u7EBF</button>
      <button type="button" class="fp-subtab ${s==="notes"?"active":""}" data-acct-sub="notes">\u590D\u76D8\u7B14\u8BB0</button>
      <button type="button" class="fp-subtab ${s==="profile"?"active":""}" data-acct-sub="profile">\u8D26\u6237\u8BBE\u7F6E</button>
    </div>
  `,e&&e.classList.toggle("hidden",s!=="focus"),t&&t.classList.toggle("hidden",s==="focus"),n.querySelectorAll("[data-acct-sub]").forEach(r=>{r.addEventListener("click",()=>{m.accountSub=r.getAttribute("data-acct-sub")||"focus",ws(),Ts(),m.accountSub==="focus"&&(Es(),setTimeout(()=>Qo(),40))})})}function le(){let n=document.getElementById("tab-fupan");if(!n||!m.snapshot&&!m.fupanla)return;let e=nd(),t=e.market_stats||{},s=YI(e.source),r=["tianti","lhb","reasons","drawdown","mood"].includes(m.fupanSub)?m.fupanSub:"tianti";m.fupanSub=r;let i=Number(t.yesterday_zt_perf||0),a=m.activeHistoryDate||e.date||m.snapshot?.meta?.report_date||"--",c=(m.snapshot?.history||[]).map(w=>String(w.date||"").trim()).filter(Boolean);a&&a!=="--"&&!c.includes(a)&&c.push(a);let l=[...new Set(c)].sort((w,T)=>w<T?1:w>T?-1:0),d=l.indexOf(a),h=d>=0&&d+1<l.length?l[d+1]:"",g=d>0?l[d-1]:"",y="";r==="tianti"?(m.fupanMarketMode="tianti",y=Ag(e)):r==="lhb"?(m.fupanMarketMode="lhb",y=Ag(e)):r==="reasons"?y=nE(e):r==="drawdown"?(m.fupanHighlightMode!=="drawdown"&&m.fupanHighlightMode!=="pools"&&(m.fupanHighlightMode="pools"),y=tE(e)):y=iE(),n.innerHTML=`
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        <span class="badge ${s.cls}">${s.text}</span>
        <span>\u6DA8\u505C<b class="up mono">${f(t.zt_count??0)}</b></span>
        <span class="dim">/</span>
        <span>\u8DCC\u505C<b class="down mono">${f(t.dt_count??0)}</b></span>
        <span class="dim">|</span>
        <span>\u6DA8\u8DCC <strong class="up mono">${f(t.up_count??0)}</strong>:<strong class="down mono">${f(t.down_count??0)}</strong></span>
        <span class="dim">|</span>
        <span>\u6628\u677F <strong class="mono ${i>=0?"up":"down"}">${i>=0?"+":""}${i.toFixed(2)}%</strong></span>
        <span class="dim">|</span>
        <span>\u7834\u677F <strong class="mono up">${Number(t.broken_ratio||0).toFixed(1)}%</strong></span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <div class="fp-date-switcher" style="display:inline-flex;align-items:center;gap:4px">
          <button type="button" class="btn btn-sm" id="fp-date-prev" ${h?"":"disabled"} title="${h?`\u4E0A\u4E00\u4EA4\u6613\u65E5 ${h}`:"\u5DF2\u662F\u8BB0\u5F55\u6700\u65E9\u65E5\u671F"}" style="padding:2px 6px">\u25C0</button>
          <select id="fp-date-select" class="select mono" aria-label="\u5207\u6362\u590D\u76D8\u4EA4\u6613\u65E5" style="height:26px;padding:0 6px;font-size:12px;width:auto;min-width:108px">
            ${l.length?l.map(w=>`<option value="${f(w)}" ${w===a?"selected":""}>${f(w)}</option>`).join(""):`<option value="${f(a)}" selected>${f(a)}</option>`}
          </select>
          <button type="button" class="btn btn-sm" id="fp-date-next" ${g?"":"disabled"} title="${g?`\u4E0B\u4E00\u4EA4\u6613\u65E5 ${g}`:"\u5DF2\u662F\u6700\u65B0\u4EA4\u6613\u65E5"}" style="padding:2px 6px">\u25B6</button>
        </div>
        <button type="button" class="btn btn-sm" id="fp-refresh-btn" title="\u5237\u65B0\u590D\u76D8\u6570\u636E">\u21BB</button>
      </div>
    </div>

    <div class="fp-subtabs fp-subtabs-scroll" role="tablist" aria-label="\u590D\u76D8\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${r==="tianti"?"active":""}" data-fp-sub="tianti">\u6DA8\u505C\u5929\u68AF</button>
      <button type="button" class="fp-subtab ${r==="lhb"?"active":""}" data-fp-sub="lhb">\u9F99\u864E\u699C</button>
      <button type="button" class="fp-subtab ${r==="reasons"?"active":""}" data-fp-sub="reasons">\u6DA8\u505C\u539F\u56E0</button>
      <button type="button" class="fp-subtab ${r==="drawdown"?"active":""}" data-fp-sub="drawdown">\u56DE\u64A4\u70B8\u677F</button>
      <button type="button" class="fp-subtab ${r==="mood"?"active":""}" data-fp-sub="mood">\u60C5\u7EEA\u5468\u671F</button>
    </div>

    ${y}
  `,document.getElementById("history-date-select")?.addEventListener("change",w=>{xn(w.target.value)}),r==="mood"&&m.tab==="fupan"&&setTimeout(()=>{Gg(),Or("chart-height-notes","heightNotes")},30),r==="tianti"&&m.tab==="fupan"&&setTimeout(()=>Or("chart-height-fp","heightFp"),30),document.getElementById("fp-goto-abnormal")?.addEventListener("click",()=>{m.intradaySub="abnormal",ct("intraday")}),document.getElementById("fp-date-prev")?.addEventListener("click",()=>{h&&xn(h)}),document.getElementById("fp-date-next")?.addEventListener("click",()=>{g&&xn(g)}),document.getElementById("fp-date-select")?.addEventListener("change",w=>{let T=w.target.value;T&&xn(T)}),document.getElementById("fp-refresh-btn")?.addEventListener("click",async w=>{let T=w.currentTarget;T.disabled=!0,T.textContent="\u2026";try{m.lhbRangeData=null,await Promise.all([sd(),Fr(!0)]),Rn(),j("\u5DF2\u5237\u65B0\u590D\u76D8\u5566\u6700\u65B0\u76D8\u9762")}catch{j("\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{T.disabled=!1,T.textContent="\u21BB"}}),n.querySelectorAll("[data-fp-sub]").forEach(w=>{w.addEventListener("click",()=>{m.fupanSub=w.getAttribute("data-fp-sub"),le()})}),n.querySelectorAll("[data-fp-mmode]").forEach(w=>{w.addEventListener("click",()=>{let T=w.getAttribute("data-fp-mmode");if(m.fupanMarketMode=T,m.selectedFupanStock=null,T==="sectors"&&!m.sectorRadar&&!m.sectorRadarLoading){Pn();return}le()})}),document.getElementById("sec-refresh-btn")?.addEventListener("click",()=>{m.ztPlateStocksCache={},Pn(!0)}),n.querySelectorAll("[data-sec-rmode]").forEach(w=>{w.addEventListener("click",()=>{m.sectorRankMode=w.getAttribute("data-sec-rmode")||"fused",le()})}),n.querySelectorAll("[data-zt-pcode]").forEach(w=>{w.addEventListener("click",()=>{let T=w.getAttribute("data-zt-pcode");T&&rd(T)})}),n.querySelectorAll("[data-bw-code]").forEach(w=>{w.addEventListener("click",()=>{let T=w.getAttribute("data-bw-code");T&&St(T,"","tline1")})}),r==="market"&&m.fupanMarketMode==="sectors"&&m.sectorRadar?.available&&setTimeout(()=>od(),30),n.querySelectorAll("[data-fp-hmode]").forEach(w=>{w.addEventListener("click",()=>{m.fupanHighlightMode=w.getAttribute("data-fp-hmode"),le()})}),n.querySelectorAll("[data-fp-pool]").forEach(w=>{w.addEventListener("click",()=>{m.fupanPoolMode=w.getAttribute("data-fp-pool")==="dt"?"dt":"zb",le()})}),n.querySelectorAll("[data-cls-fdays]").forEach(w=>{w.addEventListener("click",()=>{m.clsFundDays=w.getAttribute("data-cls-fdays")==="d5"?"d5":"d1",le()})}),n.querySelectorAll("[data-plate-code]").forEach(w=>{w.addEventListener("click",()=>{let T=w.getAttribute("data-plate-code")||"",R=w.getAttribute("data-plate-name")||T;T&&ld(T,R)})}),n.querySelectorAll("[data-cls-ffilter]").forEach(w=>{w.addEventListener("click",()=>{m.clsFeedFilter=w.getAttribute("data-cls-ffilter")||"all",le()})}),document.getElementById("cls-feed-search")?.addEventListener("input",w=>{m.clsFeedQuery=w.target.value||"";let{total:T,filtered:R}=Mr(e),C=document.getElementById("cls-feed-count");C&&(C.textContent=Go(T,R.length));let D=document.getElementById("cls-feed-list");D&&(D.innerHTML=Wo(e,R),vs(D))}),n.querySelectorAll("[data-fp-lhb]").forEach(w=>{w.addEventListener("click",()=>{let T=w.getAttribute("data-fp-lhb");if(m.fupanLhbMode=T,m.selectedLhbStock=null,T==="range"&&!m.lhbRangeData&&!m.lhbRangeLoading){Tg(m.lhbRangeDays||5);return}le()})}),n.querySelectorAll("[data-lhb-rdays]").forEach(w=>{w.addEventListener("click",()=>{let T=Number(w.getAttribute("data-lhb-rdays"))||5;Tg(T)})}),n.querySelectorAll("[data-lhb-rsort]").forEach(w=>{w.addEventListener("click",()=>{m.lhbRangeSort=w.getAttribute("data-lhb-rsort")==="net"?"net":"days",le()})}),n.querySelectorAll("[data-fp-lhbcat]").forEach(w=>{w.addEventListener("click",()=>{m.fupanLhbCat=w.getAttribute("data-fp-lhbcat"),le()})}),n.querySelectorAll("[data-lhb-sort]").forEach(w=>{w.addEventListener("click",()=>{let T=w.getAttribute("data-lhb-sort"),R=m.lhbStockSort||{col:"net_amt",dir:"desc"},C=R.col===T&&R.dir==="desc"?"asc":"desc";m.lhbStockSort={col:T,dir:C},le()})}),n.querySelectorAll("[data-lhb-open]").forEach(w=>{w.addEventListener("click",()=>{let T=w.getAttribute("data-lhb-open"),R=w.getAttribute("data-lhb-date")||e.lhb?.date||e.date||"";T&&St(T,R)})}),n.querySelectorAll("[data-fp-ddsort]").forEach(w=>{w.addEventListener("click",()=>{m.fupanDrawdownSort=w.getAttribute("data-fp-ddsort"),le()})}),n.querySelectorAll("[data-fp-theme]").forEach(w=>{w.addEventListener("click",()=>{let T=w.getAttribute("data-fp-theme");m.fupanThemeFilter=m.fupanThemeFilter===T?null:T,le()})}),document.getElementById("fp-clear-theme")?.addEventListener("click",()=>{m.fupanThemeFilter=null,le()}),n.querySelectorAll("[data-fp-stock]").forEach(w=>{w.addEventListener("click",()=>{let T=w.getAttribute("data-fp-stock"),R=m.selectedFupanStock===T?null:T;m.selectedFupanStock=R,le(),R&&setTimeout(()=>{document.getElementById("fp-stock-drawer")?.scrollIntoView({behavior:"smooth",block:"nearest"})},40)})}),document.getElementById("fp-close-drawer")?.addEventListener("click",()=>{m.selectedFupanStock=null,le()}),document.getElementById("fp-open-kline")?.addEventListener("click",()=>{let w=(e.ladder_stocks||[]).find(T=>T.code===m.selectedFupanStock);w&&Cn(w.name,w.symbol||w.code)}),document.getElementById("fp-add-wl")?.addEventListener("click",async()=>{let w=(e.ladder_stocks||[]).find(R=>R.code===m.selectedFupanStock);if(!w||!await kn())return;let T=Ug(e,w.code,w.name);try{await ys({code:w.symbol||w.code,name:w.name,sector:w.plate_name||w.theme_name||"",entryPlan:`${w.height===1?"\u9996\u677F":`${w.height}\u677F`}\u68AF\u961F\u89C2\u5BDF\uFF0C\u6838\u9A8C\u5206\u65F6\u627F\u63A5\u4E0E\u5C01\u5355\u8D28\u91CF`,stopLoss:"\u8DCC\u7834\u6628\u65E5\u6DA8\u505C\u6536\u76D8\u4EF7\u9632\u5B88",positionPlan:"\u5F85\u5B9A",status:"watching",note:String(T?.reason_text||w.limit_reason||"").slice(0,180)}),j(`\u5DF2\u5C06 ${w.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}});let v=document.getElementById("fp-reason-search");v&&v.addEventListener("input",w=>{m.fupanReasonQuery=w.target.value;let T=String(m.fupanReasonQuery||"").trim().toLowerCase(),R=Array.isArray(e.plate_reasons)?e.plate_reasons:[],C=R.map(O=>{if(!T)return O;let M=String(O.plate_name||"").toLowerCase().includes(T),K=(O.stocks||[]).filter(G=>M||String(G.name||"").toLowerCase().includes(T)||String(G.code||"").toLowerCase().includes(T)||String(G.plate_tag||"").toLowerCase().includes(T)||String(G.reason_text||"").toLowerCase().includes(T));return{...O,stocks:K}}).filter(O=>(O.stocks||[]).length>0),D=document.getElementById("fp-reasons-list");D&&(D.innerHTML=qg(C,R.length>0,T),vs(D))}),document.getElementById("fp-reason-clear")?.addEventListener("click",()=>{m.fupanReasonQuery="",le()}),vs(n),m.tab==="fupan"&&m.fupanSub==="tianti"&&setTimeout(()=>Or("chart-height-fp","heightFp"),20)}function _s(n){return((Number(n)||0)/1e4).toFixed(2)}function Yu(n){let e=Number(n)||0,t=Math.abs(e),s=e<0?"-":"";return t>=1e8?`${s}${(t/1e8).toFixed(2)}\u4EBF`:t>=1e4?`${s}${(t/1e4).toFixed(2)}\u4E07`:`${s}${Math.round(t)}\u5143`}function Xu(n,e){return n.map((t,s)=>{if(s<e-1)return null;let r=0;for(let i=s-e+1;i<=s;i+=1)r+=n[i].close;return Number((r/e).toFixed(2))})}function oE(n){if(!window.echarts)return;let e=document.getElementById("chart-lhb-kline");if(!e)return;let t=Array.isArray(n?.klines)?n.klines:[];if(!t.length)return;Kt("lhbKline");let s=window.echarts.init(e);m.charts.lhbKline=s;let r=Y("--text-muted"),i=Y("--border"),a=Y("--up"),c=Y("--down"),l=Y("--warn"),d=Y("--accent"),h=t.map(T=>T.date),g=new Map(h.map((T,R)=>[T,R])),y=t.map(T=>[T.open,T.close,T.low,T.high]),v=n.date||"",w=(n.lhb_history||[]).filter(T=>g.has(T.date)).map(T=>{let R=g.get(T.date),C=T.date===v;return{name:T.date,value:"\u699C",coord:[R,t[R].high],symbol:"circle",symbolSize:C?22:17,symbolOffset:[0,-12],itemStyle:{color:C?"#e11d48":"rgba(244, 63, 94, 0.85)",borderColor:C?"#fff":"rgba(255,255,255,0.6)",borderWidth:C?1.5:.8},label:{show:!0,color:"#fff",fontSize:C?10:9,fontWeight:700,formatter:"\u699C"}}});s.setOption({animation:!1,grid:{left:42,right:12,top:30,bottom:26},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:Y("--surface-3"),borderColor:i,textStyle:{color:Y("--text"),fontSize:11}},xAxis:{type:"category",data:h.map(T=>T.slice(5)),axisLabel:{color:r,fontSize:9},axisLine:{lineStyle:{color:i}}},yAxis:{scale:!0,axisLabel:{color:r,fontSize:9},splitLine:{lineStyle:{color:i,type:"dashed",opacity:.4}}},series:[{name:"\u65E5K",type:"candlestick",data:y,itemStyle:{color:a,color0:c,borderColor:a,borderColor0:c},markPoint:{data:w},markArea:v&&g.has(v)?{silent:!0,itemStyle:{color:"rgba(244, 63, 94, 0.12)"},data:[[{xAxis:g.get(v)},{xAxis:g.get(v)}]]}:void 0},{name:"MA5",type:"line",data:Xu(t,5),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:l}},{name:"MA10",type:"line",data:Xu(t,10),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:d}},{name:"MA20",type:"line",data:Xu(t,20),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:"#a78bfa"}}]}),s.on("click",T=>{T.componentType==="markPoint"&&T.name&&St(n.code,T.name)})}function qo(){let n=document.getElementById("lhb-modal-body"),e=document.getElementById("lhb-modal-title"),t=document.getElementById("lhb-modal-code");if(!n)return;let{code:s,loading:r,data:i}=m.lhbModal;if(e&&(e.textContent=i?.name||s||"--"),t&&(t.textContent=i?.symbol||s||"--"),r){n.innerHTML='<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u62C9\u53D6 65 \u65E5 K \u7EBF\u4E0E\u5E2D\u4F4D\u660E\u7EC6...</p></div>';return}if(!i){n.innerHTML='<div class="fp-empty-card">\u6682\u672A\u83B7\u53D6\u5230\u8BE5\u80A1\u9F99\u864E\u699C\u8BE6\u60C5</div>';return}let a=i.active||{},c=Array.isArray(i.lhb_history)?i.lhb_history:[],l=c.findIndex(C=>C.date===i.date),d=l>=0&&l+1<c.length?c[l+1].date:"",h=l>0?c[l-1].date:"",g={inst:"lhb-cat-inst",north:"lhb-cat-north",youzi:"lhb-cat-youzi",foreign:"lhb-cat-foreign",quant:"lhb-cat-quant",retail:"lhb-cat-retail"},y=(C,D)=>!C||!C.length?'<div class="dim" style="padding:10px;font-size:12px;text-align:center">\u6682\u65E0\u5E2D\u4F4D\u660E\u7EC6</div>':C.map(O=>{let M=String(O.name||"").replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""),K=D==="buy"?`<span class="up mono"><strong>${_s(O.buy_amt)}</strong></span>`:`<span class="down mono"><strong>${_s(O.sell_amt)}</strong></span>`,G=D==="buy"?O.sell_amt>0?`<span class="down mono">${_s(O.sell_amt)}</span>`:'<span class="dim mono">0.00</span>':O.buy_amt>0?`<span class="up mono">${_s(O.buy_amt)}</span>`:'<span class="dim mono">0.00</span>';return`
          <div class="lhb-seat-line">
            <div style="min-width:0;display:flex;align-items:center;gap:5px;flex-wrap:wrap">
              ${O.tag?`<span class="lhb-cat-badge ${g[O.category]||"lhb-cat-quant"}">${f(O.tag)}</span>`:""}
              <span style="line-height:1.3">${f(M)}</span>
            </div>
            <div class="lhb-seat-amounts">${K}${G}</div>
          </div>`}).join(""),v=Number(a.change_pct||0),w=Number(i.net_total||0),T=m.lhbChartMode||"kline",R=String(i.up_reason||"").trim();n.innerHTML=`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
      <div style="display:flex;gap:5px">
        <button type="button" class="chip ${T==="kline"?"active":""}" data-lhb-cmode="kline">\u65E5K (65\u65E5)</button>
        <button type="button" class="chip ${T==="tline1"?"active":""}" data-lhb-cmode="tline1">\u5F53\u65E5\u5206\u65F6</button>
        <button type="button" class="chip ${T==="tline5"?"active":""}" data-lhb-cmode="tline5">5\u65E5\u5206\u65F6</button>
      </div>
      <span class="dim mono" style="font-size:10.5px">${T==="kline"?"\u524D\u590D\u6743 \xB7 \u7EA2\u300C\u699C\u300D\u53EF\u70B9":T==="tline1"?"\u817E\u8BAF\u5206\u949F + \u5747\u4EF7\u7EBF":"\u8D22\u8054\u793E 5 \u65E5\u5206\u65F6"}</span>
    </div>
    <div id="chart-lhb-kline" style="width:100%;height:205px"></div>

    <div class="lhb-date-nav">
      <div style="display:flex;align-items:center;gap:8px;font-size:13px">
        <span class="muted">\u6536\u76D8</span>
        <strong class="mono ${v>=0?"up":"down"}">${Number(a.close||0).toFixed(2)}</strong>
        <strong class="mono ${v>=0?"up":"down"}">${v>=0?"+":""}${v.toFixed(2)}%</strong>
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="lhb-date-older" ${d?"":"disabled"} style="padding:2px 8px" title="\u4E0A\u4E00\u4E0A\u699C\u65E5">\u25C0</button>
        <select id="lhb-date-select" class="select date-picker-select mono" style="padding:3px 6px;font-size:11px">
          ${c.map(C=>`<option value="${f(C.date)}" ${C.date===i.date?"selected":""}>${f(C.date)}${C.is_3day?" (3\u65E5)":""}</option>`).join("")}
        </select>
        <button type="button" class="btn btn-sm" id="lhb-date-newer" ${h?"":"disabled"} style="padding:2px 8px" title="\u4E0B\u4E00\u4E0A\u699C\u65E5">\u25B6</button>
      </div>
    </div>

    <div class="lhb-kpi-strip">
      <div><span class="muted">\u6D41\u901A\u5E02\u503C</span> <strong class="mono">${a.free_cap?Yu(a.free_cap):"--"}</strong></div>
      <div><span class="muted">\u6362\u624B\u7387</span> <strong class="mono">${a.turnover_pct?`${a.turnover_pct.toFixed(2)}%`:"--"}</strong></div>
      <div><span class="muted">\u4ECA\u65E5\u51C0\u4E70</span> <strong class="mono ${w>=0?"up":"down"}">${w>=0?"+":""}${Yu(w)}</strong></div>
      <div><span class="muted">\u6210\u4EA4\u989D</span> <strong class="mono">${a.accum_amount?Yu(a.accum_amount):"--"}</strong></div>
    </div>

    ${R?`<div class="lhb-reason-box"><strong>\u6838\u5FC3\u903B\u8F91\uFF1A</strong>${f(R)}</div>`:""}
    ${a.reason?`<div class="dim" style="font-size:11px;padding:0 2px">\u4E0A\u699C\u7406\u7531\uFF1A<span style="color:var(--text-muted)">${f(a.reason)}</span>\uFF08\u5171 ${c.length} \u6B21\u4E0A\u699C \xB7 \u53EF\u70B9 K \u7EBF\u4E0A\u7EA2\u300C\u699C\u300D\u5207\u6362\u65E5\u671F\uFF09</div>`:""}

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u4E70\u5165\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u4E70\u4E0B\u5356</span>
      </div>
      ${y(i.seats?.buy,"buy")}
      <div class="lhb-seat-footer">
        <span class="muted">\u4E70\u5165\u603B\u8BA1</span>
        <span class="up mono">${_s(i.buy_total)} \u4E07\u5143</span>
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
        <span class="down mono">${_s(i.sell_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="drawer-actions" style="justify-content:flex-end">
      <button type="button" class="btn btn-sm" id="lhb-modal-kline">\u770B\u5B8C\u6574 K \u7EBF\u5206\u6790 \u2192</button>
      <button type="button" class="btn btn-primary btn-sm" id="lhb-modal-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
    </div>
  `,n.querySelectorAll("[data-lhb-cmode]").forEach(C=>{C.addEventListener("click",()=>{let D=C.getAttribute("data-lhb-cmode")||"kline";m.lhbChartMode=D,qo()})}),document.getElementById("lhb-date-older")?.addEventListener("click",()=>{d&&St(i.code,d)}),document.getElementById("lhb-date-newer")?.addEventListener("click",()=>{h&&St(i.code,h)}),document.getElementById("lhb-date-select")?.addEventListener("change",C=>{C.target.value&&St(i.code,C.target.value)}),document.getElementById("lhb-modal-kline")?.addEventListener("click",()=>{Ho(),Cn(i.name,i.symbol)}),document.getElementById("lhb-modal-wl")?.addEventListener("click",async()=>{if(!await kn())return;let C=[...new Set([...i.seats?.buy||[],...i.seats?.sell||[]].map(D=>D.tag).filter(Boolean))];try{await ys({code:i.symbol||i.code,name:i.name,sector:C.length?`\u9F99\u864E\u699C:${C.slice(0,3).join("/")}`:"\u9F99\u864E\u699C",entryPlan:"\u6838\u9A8C\u6B21\u65E5\u6EA2\u4EF7\u4E0E\u673A\u6784/\u6E38\u8D44\u627F\u63A5\u529B\u5EA6",stopLoss:`\u8DCC\u7834\u9F99\u864E\u699C\u5F53\u65E5\u6536\u76D8\u4EF7 ${Number(a.close||0).toFixed(2)} \u5143\u9632\u5B88`,positionPlan:"\u5F85\u5B9A",status:"watching",note:String(R||a.reason||"").slice(0,180)}),j(`\u5DF2\u5C06 ${i.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}}),setTimeout(T==="kline"?()=>oE(i):()=>aE(i.code,T==="tline5"?5:1),30)}async function aE(n,e=1){let t=document.getElementById("chart-lhb-kline");if(!t||!window.echarts)return;let s=`${n}|${e}`,r=m.lhbTlineCache[s];if(!r){t.innerHTML=`<div class="muted" style="padding:70px 0;text-align:center;font-size:12px">\u6B63\u5728\u52A0\u8F7D${e===5?" 5 \u65E5":"\u5F53\u65E5"}\u5206\u65F6...</div>`;try{let T=await fetch(`/api/stock/tline?code=${encodeURIComponent(n)}&days=${e}`);r=await T.json(),T.ok&&r?.available&&(m.lhbTlineCache[s]=r)}catch{r=null}}let i=document.getElementById("chart-lhb-kline");if(!i||m.lhbChartMode==="kline")return;if(!r||!r.available||!Array.isArray(r.points)||!r.points.length){i.innerHTML=`<div class="muted" style="padding:70px 0;text-align:center;font-size:12px">\u6682\u65E0${e===5?" 5 \u65E5":"\u5F53\u65E5"}\u5206\u65F6\u6570\u636E</div>`;return}r.up_reason&&m.lhbModal.data&&!m.lhbModal.data.up_reason&&m.lhbModal.code===n&&(m.lhbModal.data.up_reason=r.up_reason),i.innerHTML="";let a={surface:Y("--surface")||"#18181b",border:Y("--border")||"#27272a",text:Y("--text")||"#f4f4f5",muted:Y("--text-muted")||"#a1a1aa",split:Y("--border-subtle")||"rgba(255,255,255,0.06)"};Kt("lhbKline");let c=window.echarts.init(i);m.charts.lhbKline=c;let l=r.points.map(T=>T.time),d=r.points.map(T=>T.price),h=r.points.map(T=>T.av_px),g=r.points.map((T,R)=>{let C=R>0?r.points[R-1].price:r.preclose||T.price;return{value:T.vol,itemStyle:{color:T.price>=C?"rgba(244,63,94,0.6)":"rgba(16,185,129,0.6)"}}}),y=Number(r.preclose)||d[0]||0,v=d[d.length-1]??y,w=v>=y?"#f43f5e":"#10b981";c.setOption({animation:!1,tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:a.surface,borderColor:a.border,textStyle:{color:a.text,fontSize:11},formatter:T=>{let R=T?.[0];if(!R)return"";let C=R.dataIndex,D=r.points[C],O=y>0?((D.price-y)/y*100).toFixed(2):"0.00";return`<div style="font-family:monospace"><div>${f(D.time)}</div><div>\u4EF7\u683C\uFF1A<b>${D.price.toFixed(2)}</b> (${Number(O)>=0?"+":""}${O}%)</div><div>\u5747\u4EF7\uFF1A${D.av_px.toFixed(2)}</div></div>`}},axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:50,right:14,top:12,bottom:68},{left:50,right:14,top:"71%",bottom:22}],xAxis:[{type:"category",data:l,boundaryGap:!1,axisLine:{lineStyle:{color:a.border}},axisLabel:{show:!1},axisTick:{show:!1}},{type:"category",gridIndex:1,data:l,boundaryGap:!1,axisLine:{lineStyle:{color:a.border}},axisLabel:{color:a.muted,fontSize:9,interval:Math.max(0,Math.floor(l.length/4))},axisTick:{show:!1}}],yAxis:[{scale:!0,axisLabel:{color:a.muted,fontSize:10,formatter:T=>Number(T).toFixed(2)},splitLine:{lineStyle:{color:a.split}}},{gridIndex:1,axisLabel:{show:!1},axisLine:{show:!1},splitLine:{show:!1}}],series:[{name:"\u5206\u65F6",type:"line",data:d,symbol:"none",lineStyle:{color:w,width:1.8},areaStyle:{color:v>=y?"rgba(244,63,94,0.12)":"rgba(16,185,129,0.12)"},markLine:y>0?{symbol:"none",silent:!0,label:{color:a.muted,fontSize:9,formatter:`\u6628\u6536 ${y.toFixed(2)}`},lineStyle:{color:a.muted,type:"dashed",width:1},data:[{yAxis:y}]}:void 0},{name:"\u5747\u4EF7",type:"line",data:h,symbol:"none",lineStyle:{color:"#f59e0b",width:1.2,type:"dashed"}},{name:"\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:g,barMaxWidth:4}]})}async function St(n,e="",t="kline"){let s=document.getElementById("lhb-detail-modal");if(!s)return;let r=String(n||"").replace(/^(sh|sz|bj)/i,"").trim();if(r){m.lhbChartMode=t||"kline",s.classList.remove("hidden"),m.lhbModal={code:r,date:e,data:m.lhbModal.code===r?m.lhbModal.data:null,loading:!0},qo();try{let i=e?`?date=${encodeURIComponent(e)}`:"",a=await fetch(`/api/lhb/stock/${encodeURIComponent(r)}${i}`),c=await a.json();if(!a.ok)throw new Error(c.error||"\u52A0\u8F7D\u5931\u8D25");m.lhbModal={code:r,date:c.date,data:c,loading:!1},qo()}catch(i){m.lhbModal={code:r,date:e,data:null,loading:!1},qo(),j(i?.message||"\u83B7\u53D6\u5355\u80A1\u9F99\u864E\u699C\u8BE6\u60C5\u5931\u8D25",3e3)}}}function Ho(){document.getElementById("lhb-detail-modal")?.classList.add("hidden"),Kt("lhbKline")}function Zu(){let n=document.getElementById("plate-modal-title"),e=document.getElementById("plate-modal-sub"),t=document.getElementById("plate-modal-body");if(!t)return;let s=m.plateModal||{};if(n&&(n.textContent=s.name||s.code||"\u677F\u5757\u8BE6\u60C5"),e&&(e.textContent=s.data?.total?`\u6210\u5206\u80A1 ${s.data.total} \u53EA`:"\u8D22\u8054\u793E\u6210\u5206\u80A1"),s.loading){t.innerHTML='<div class="muted" style="padding:36px 0;text-align:center;font-size:13px">\u6B63\u5728\u52A0\u8F7D\u677F\u5757\u6210\u5206\u80A1\u4E0E\u4EBA\u6C14\u9F99\u5934...</div>';return}let r=s.data;if(!r||!r.available){t.innerHTML='<div class="fp-empty-card">\u6682\u65E0\u8BE5\u677F\u5757\u6210\u5206\u80A1\u6570\u636E\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5</div>';return}let i=Array.isArray(r.popular)&&r.popular.length?`
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <span class="badge badge-up">\u4EBA\u6C14\u9F99\u5934</span>
        ${r.popular.map(a=>`
          <button type="button" class="stock-pill" data-pm-tline="${f(a.code)}" data-pm-name="${f(a.name)}">
            ${f(a.name)} <span class="mono ${String(a.change).startsWith("-")?"down":"up"}" style="font-size:10px">${f(a.change||"")}</span>
          </button>`).join("")}
      </div>`:"";t.innerHTML=`
    ${i}
    <div class="table-wrap" style="max-height:58vh;overflow-y:auto">
      <table class="data-table">
        <thead>
          <tr>
            <th>\u80A1\u7968 / \u4E1A\u52A1\u4EAE\u70B9</th>
            <th style="text-align:right">\u73B0\u4EF7</th>
            <th style="text-align:right">\u6DA8\u5E45</th>
            <th style="text-align:right">\u6D41\u901A\u5E02\u503C</th>
            <th style="text-align:center">\u770B\u76D8</th>
          </tr>
        </thead>
        <tbody>
          ${(r.stocks||[]).map(a=>`
            <tr>
              <td style="min-width:170px">
                <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap">
                  <strong>${f(a.name)}</strong>
                  <span class="mono dim" style="font-size:10px">${f(a.code)}</span>
                  ${a.is_core?'<span class="badge badge-warn" style="font-size:9px;padding:1px 4px">\u6838\u5FC3</span>':""}
                </div>
                ${a.assoc_desc?`<div class="dim" style="font-size:10.5px;line-height:1.35;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${f(a.assoc_desc)}</div>`:""}
              </td>
              <td class="mono" style="text-align:right">${f(a.last_px)}</td>
              <td class="mono ${a.change_num>=0?"up":"down"}" style="text-align:right;font-weight:700">${f(a.change)}</td>
              <td class="mono muted" style="text-align:right;font-size:11px">${f(a.float_cap||"--")}</td>
              <td style="text-align:center;white-space:nowrap">
                <button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:10.5px" data-pm-tline="${f(a.code)}" data-pm-name="${f(a.name)}">\u5206\u65F6</button>
                <button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:10.5px" data-pm-kline="${f(a.name)}" data-pm-symbol="${f(a.symbol||a.code)}">K\u7EBF</button>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>
  `,t.querySelectorAll("[data-pm-tline]").forEach(a=>{a.addEventListener("click",()=>{let c=a.getAttribute("data-pm-tline");c&&($r(),St(c,"","tline1"))})}),t.querySelectorAll("[data-pm-kline]").forEach(a=>{a.addEventListener("click",()=>{let c=a.getAttribute("data-pm-kline")||"",l=a.getAttribute("data-pm-symbol")||"";$r(),Cn(c,l)})})}async function ld(n,e=""){let t=document.getElementById("plate-drill-modal");if(!(!t||!n)){t.classList.remove("hidden"),m.plateModal={code:n,name:e||n,data:null,loading:!0},Zu();try{let s=await fetch(`/api/cls/plate/${encodeURIComponent(n)}?name=${encodeURIComponent(e||"")}`),r=await s.json();if(!s.ok)throw new Error(r.error||"\u52A0\u8F7D\u5931\u8D25");m.plateModal={code:n,name:e||r.plate_name||n,data:r,loading:!1},Zu()}catch(s){m.plateModal={code:n,name:e||n,data:null,loading:!1},Zu(),j(s?.message||"\u677F\u5757\u6210\u5206\u80A1\u52A0\u8F7D\u5931\u8D25",3e3)}}}function $r(){document.getElementById("plate-drill-modal")?.classList.add("hidden")}function xg(n){let e=m.fupanla?.lhb?.items||[];if(!e.length||!m.lhbModal.code)return;let t=e.findIndex(r=>r.code===m.lhbModal.code),s=t<0?0:(t+n+e.length)%e.length;St(e[s].code,m.fupanla?.lhb?.date||"")}function Rg(n){let e=String(n??"").match(/(\d+)/);return e?Number(e[1]):0}function Or(n,e){if(!window.echarts||!m.snapshot)return;let t=document.getElementById(n);if(!t)return;let s=[...m.snapshot.history||[]].reverse();if(!s.length)return;Kt(e);let r=window.echarts.init(t);m.charts[e]=r;let i=Y("--text-muted"),a=Y("--border"),c=Y("--up"),l=Y("--accent"),d=s.map(v=>Number(v.zt_count)||0),h=d.filter(v=>v>0&&v<=300),g=h.length?Math.max(...h):120,y=Math.max(100,Math.ceil(g*1.25/20)*20);r.setOption({animation:!1,grid:{left:32,right:38,top:24,bottom:26},legend:{top:0,textStyle:{color:i,fontSize:10},data:["\u6700\u9AD8\u8FDE\u677F","\u6DA8\u505C\u5BB6\u6570"]},tooltip:{trigger:"axis",backgroundColor:Y("--surface-3"),borderColor:a,textStyle:{color:Y("--text"),fontSize:12},formatter:v=>{let w=v?.[0]?.dataIndex??0,T=s[w];if(!T)return"";let R=Rg(T.max_height),C=Number(T.zt_count)||0,D=C>y?' <span style="color:#f59e0b">\uFF08\u4E0A\u6E38\u6781\u503C\uFF0C\u67F1\u9AD8\u5DF2\u622A\u9876\uFF09</span>':"";return`
          <div style="font-weight:700;margin-bottom:2px">${f(T.date)}</div>
          <div>\u6700\u9AD8\u8FDE\u677F\uFF1A<strong style="color:${c}">${R}\u677F</strong>${T.top_stock?`\uFF08${f(T.top_stock)}\uFF09`:""}</div>
          <div>\u6DA8\u505C\u5BB6\u6570\uFF1A<strong>${C}</strong> \u5BB6${D} \xB7 \u8DCC\u505C ${f(T.dt_count??0)} \u5BB6</div>
          <div>\u60C5\u7EEA\u5EA6\uFF1A${f(T.degree??"--")} \u5206\uFF08${f(T.status||"")}\uFF09</div>`}},xAxis:{type:"category",data:s.map(v=>String(v.date||"").slice(5)),axisLabel:{color:i,fontSize:10},axisLine:{lineStyle:{color:a}}},yAxis:[{type:"value",name:"\u677F",nameTextStyle:{color:i,fontSize:10},minInterval:1,axisLabel:{color:i,fontSize:10,formatter:"{value}"},splitLine:{lineStyle:{color:a,type:"dashed",opacity:.45}}},{type:"value",name:"\u5BB6",max:y,nameTextStyle:{color:i,fontSize:10},axisLabel:{color:i,fontSize:10},splitLine:{show:!1}}],series:[{name:"\u6DA8\u505C\u5BB6\u6570",type:"bar",yAxisIndex:1,barMaxWidth:12,data:d.map(v=>({value:Math.min(v,y),itemStyle:{color:v>y?"#f59e0b":l,opacity:v>y?.55:.3,borderRadius:[2,2,0,0]}}))},{name:"\u6700\u9AD8\u8FDE\u677F",type:"line",yAxisIndex:0,smooth:!1,symbol:"circle",symbolSize:6,lineStyle:{color:c,width:2.2},itemStyle:{color:c},label:{show:!0,position:"top",color:c,fontSize:9,formatter:v=>v.value>0?`${v.value}`:""},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(244, 63, 94, 0.22)"},{offset:1,color:"rgba(244, 63, 94, 0.02)"}])},data:s.map(v=>Rg(v.max_height))}]}),r.on("click",v=>{let w=s[v.dataIndex];w&&w.date&&xn(w.date)})}function Cn(n,e=""){let s=(Array.isArray(m.snapshot?.focus)?m.snapshot.focus:[]).find(r=>e&&r.code===e||n&&r.name===n);s?(m.selectedFocusCode=s.code,m.accountSub="focus",ws(),Es(),ct("account"),j(`\u5DF2\u5B9A\u4F4D ${s.name} \u65E5 K \u7EBF`)):(m.accountSub="focus",ws(),ct("account"),setTimeout(()=>{let r=document.getElementById("wl-code"),i=document.getElementById("wl-name");r&&e&&(r.value=e),i&&n&&(i.value=n)},60),j(`${n||e} \u6682\u672A\u542B K \u7EBF\u5FEB\u7167\uFF0C\u5DF2\u4E3A\u4F60\u9884\u586B\u81F3\u65B0\u589E\u89C2\u5BDF\u6C60\u8868\u5355`,3500))}function Gg(){if(!window.echarts||!m.snapshot)return;let n=Y("--text-muted"),e=Y("--border"),t=Y("--up"),s=Y("--down"),r=Y("--warn"),i=document.getElementById("chart-history");if(i){Kt("history");let c=[...m.snapshot.history||[]].reverse(),l=window.echarts.init(i);m.charts.history=l,l.setOption({animation:!1,grid:{left:32,right:14,top:18,bottom:26},tooltip:{trigger:"axis",backgroundColor:Y("--surface-3"),borderColor:e,textStyle:{color:Y("--text"),fontSize:12}},xAxis:{type:"category",data:c.map(d=>String(d.date||"").slice(5)),axisLabel:{color:n,fontSize:10},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",min:0,max:100,axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{name:"\u60C5\u7EEA\u5EA6",type:"line",smooth:!0,symbolSize:5,data:c.map(d=>Number(d.degree)||0),lineStyle:{color:r,width:2},itemStyle:{color:r},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(245, 158, 11, 0.28)"},{offset:1,color:"rgba(245, 158, 11, 0.02)"}])},markLine:{silent:!0,symbol:"none",label:{show:!1},data:[{yAxis:80,lineStyle:{color:t,type:"dashed",width:1}},{yAxis:25,lineStyle:{color:s,type:"dashed",width:1}}]}}]}),l.on("click",d=>{let h=c[d.dataIndex];h&&h.date&&xn(h.date)})}let a=document.getElementById("chart-dist");if(a){Kt("dist");let c=m.snapshot.mood?.distribution_bins||{},l=["\u8DCC\u505C","<-8","-8~-6","-6~-4","-4~-2","-2~0","\u5E73","0~2","2~4","4~6","6~8",">8","\u6DA8\u505C"],d=[c.down_num||0,c.down_10||0,c.down_8||0,c.down_6||0,c.down_4||0,c.down_2||0,c.flat_num||0,c.up_2||0,c.up_4||0,c.up_6||0,c.up_8||0,c.up_10||0,c.up_num||0],h=window.echarts.init(a);m.charts.dist=h,h.setOption({animation:!1,grid:{left:36,right:12,top:18,bottom:28},tooltip:{trigger:"axis",backgroundColor:Y("--surface-3"),borderColor:e,textStyle:{color:Y("--text"),fontSize:12}},xAxis:{type:"category",data:l,axisLabel:{color:n,fontSize:9,interval:0,rotate:28},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{type:"bar",data:d.map((g,y)=>({value:g,itemStyle:{color:y<6?s:y===6?n:t,borderRadius:[3,3,0,0]}}))}]})}}function cE(){let n=m.fupanla?.abnormal||m.snapshot?.dingpan_lite?.abnormal||null;if(!n||!n.available)return`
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
        <span class="panel-sub mono">\u57FA\u51C6 ${f(n.date||"--")} \xB7 \u5171 ${f(t.length)} \u6761</span>
      </div>
      <div class="grid-2">
        ${t.map(r=>{let i=String(r.rule_short||""),a=i.includes("200")?200:100,c=Math.max(0,Number(r.deviation_pct)||0),l=Math.min(100,c/a*100),d=l>=90||r.is_triggered?"danger":l>=75?"warn":"",h=Number(r.required_change_pct),g=Number.isFinite(h)?`${h>=0?"+":""}${h.toFixed(2)}%`:"--",y=Number(r.trigger_price)>0?`${Number(r.trigger_price).toFixed(2)}\u5143`:"--";return`
              <div class="mini-card clickable" data-jump-name="${f(r.name)}" data-jump-code="${f(r.symbol||r.code)}" style="cursor:pointer">
                <div class="item-top" style="flex-wrap:wrap">
                  <div>
                    <strong>${f(r.name)}</strong>
                    <span class="mono dim" style="margin-left:5px">${f(r.code)}</span>
                    ${r.tag?`<span class="badge badge-neutral" style="margin-left:5px">${f(r.tag)}</span>`:""}
                  </div>
                  <span class="badge ${d==="danger"?"badge-up":d==="warn"?"badge-warn":"badge-down"}">${f(r._badge)}</span>
                </div>
                <div class="item-desc mono" style="margin-top:6px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <span>${f(i||`${a}%\u89C4\u5219`)}\uFF08\u7B2C${f(r.window_days||"--")}\u65E5\uFF09</span>
                  <strong class="${d==="danger"?"up":d==="warn"?"warn":"down"}">${c.toFixed(2)}% / ${a}%</strong>
                </div>
                <div class="abn-bar-track">
                  <div class="abn-bar-fill ${d}" style="width:${l.toFixed(1)}%"></div>
                </div>
                <div class="item-desc" style="margin-top:6px">
                  \u89E6\u7EBF\u6DA8\u5E45\uFF1A<strong class="up mono">${g}</strong> \xB7 \u89E6\u7EBF\u4EF7\uFF1A<strong class="mono">${y}</strong>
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
        <div class="muted" style="font-size:12px">\u57FA\u51C6\u65E5 ${f(n.date||"--")} \xB7 \u5168\u5E02\u573A\u6682\u65E0\u4E25\u91CD\u5F02\u52A8\u5373\u5C06\u89E6\u7EBF\u9884\u8B66\u3002</div>
      </div>`}function lE(){let e=(m.snapshot?.crowding||{}).monitor_tracks||{},t=m.snapshot?.strategy?.crowding_monitor_plan||null,s=e.sectors_ranked||[],r=e.space_dragons||[],i=e.trend_cores||[],a=e.broken_recovery||[],c=e.speculative_bonds||[],l=t&&t.headline?`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">${f(t.title||"\u62B1\u56E2\u65B9\u5411\u4E0E\u98CE\u63A7\u951A\u70B9")}</div>
          ${t.primary_sector?`<span class="badge badge-warn">\u89C2\u5BDF\u4E3B\u7EBF \xB7 ${f(t.primary_sector)}</span>`:""}
        </div>
        <div class="alert-bar amber"><strong>${f(t.headline)}</strong></div>
        ${t.stance?`<p class="item-desc" style="margin-top:8px">${f(t.stance)}</p>`:""}
        ${(t.stock_rows||[]).length?`
          <div class="table-wrap" style="margin-top:10px">
            <table class="data-table">
              <thead><tr><th>\u951A\u5B9A\u6807\u7684</th><th>\u5B9A\u4F4D</th><th>\u5224\u65AD\u7ED3\u8BBA</th><th>\u4E3B\u89E6\u53D1\u6761\u4EF6</th></tr></thead>
              <tbody>
                ${t.stock_rows.map(h=>`
                  <tr class="clickable" data-jump-name="${f(h.name)}" data-jump-code="${f(h.code||"")}">
                    <td><strong>${f(h.name)}</strong> <span class="mono dim">${f(h.code||"")}</span></td>
                    <td><span class="badge badge-neutral">${f(h.sector||"")}</span></td>
                    <td style="font-size:12px">${f(h.verdict||"")}</td>
                    <td style="font-size:12px" class="muted">${f(h.trigger||"")}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:""}
        ${(t.opp_scenarios||[]).length?`
          <div class="grid-2" style="margin-top:10px">
            ${t.opp_scenarios.map(h=>`
              <div class="mini-card">
                <div class="item-top">
                  <strong>${f(h.title)}</strong>
                  <span class="badge badge-accent">${f(h.action||"")}</span>
                </div>
                <div class="item-desc">\u89E6\u53D1\uFF1A${f(h.trigger||"")}</div>
                ${h.invalid?`<div class="item-desc down">\u5931\u6548\uFF1A${f(h.invalid)}</div>`:""}
              </div>`).join("")}
          </div>`:""}
      </div>`:"",d=r.length||i.length||a.length||c.length||s.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u62B1\u56E2\u68AF\u961F\u4E0E\u677F\u5757\u5F3A\u5EA6</div>
          <span class="panel-sub mono">\u57FA\u51C6 ${f(e.baseline_date||"")}</span>
        </div>
        ${s.length?`
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>\u677F\u5757\u540D\u79F0</th><th>\u9636\u6BB5\u5B9A\u6027</th><th>\u6DA8\u505C/\u664B\u7EA7</th><th>\u6700\u9AD8\u677F</th><th>\u4E0A\u6DA8\u5360\u6BD4</th><th>\u5F3A\u5EA6\u5206</th></tr></thead>
              <tbody>
                ${s.slice(0,8).map(h=>`
                  <tr>
                    <td><strong>${f(h.name)}</strong></td>
                    <td><span class="badge ${String(h.sector_type||"").includes("\u4E3B\u5347")?"badge-up":"badge-warn"}">${f(h.sector_type||"--")}</span></td>
                    <td class="mono">${f(h.count??0)} / ${f(h.continuation_count??0)}</td>
                    <td class="mono">${f(h.max_height??0)}\u677F</td>
                    <td class="mono ${Number(h.sector_up_ratio_pct)>=50?"up":"down"}">${Number(h.sector_up_ratio_pct||0).toFixed(1)}%</td>
                    <td class="mono"><strong>${Number(h.composite_score||0).toFixed(1)}</strong></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:""}
        ${r.length?`
          <details class="details-toggle" open>
            <summary>\u7A7A\u95F4\u9F99\u68AF\u961F\uFF08${r.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${r.slice(0,6).map(h=>`
                <div class="mini-card clickable" data-jump-name="${f(h.name)}" data-jump-code="${f(h.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${f(h.name)} <span class="mono dim">${f(h.limit_streak||"")}\u677F</span></strong>
                    <span class="mono ${Number(h.r1)>=0?"up":"down"}">${Number(h.r1)>=0?"+":""}${Number(h.r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${f(h.sector||"")} \xB7 \u6210\u4EA4 ${Number(h.amount_yi||0).toFixed(2)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${i.length?`
          <details class="details-toggle">
            <summary>\u5BB9\u91CF\u4E2D\u519B\u6838\u5FC3\uFF08${i.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${i.slice(0,6).map(h=>`
                <div class="mini-card clickable" data-jump-name="${f(h.name)}" data-jump-code="${f(h.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${f(h.name)}</strong>
                    <span class="mono ${Number(h.r1)>=0?"up":"down"}">${Number(h.r1)>=0?"+":""}${Number(h.r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${f(h.sector||"")} \xB7 5\u65E5 ${Number(h.r5||0).toFixed(1)}% \xB7 \u6210\u4EA4 ${Number(h.amount_yi||0).toFixed(2)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${a.length?`
          <details class="details-toggle">
            <summary>\u65AD\u677F\u6838\u5FC3\u89C2\u5BDF\uFF08${a.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${a.slice(0,6).map(h=>`
                <div class="mini-card clickable" data-jump-name="${f(h.name)}" data-jump-code="${f(h.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${f(h.name)}</strong>
                    <span class="badge badge-neutral">${f(h.stage||"\u5F85\u9A8C")}</span>
                  </div>
                  <div class="item-desc">\u5F53\u65E5 <span class="${Number(h.r1)>=0?"up":"down"}">${Number(h.r1||0).toFixed(2)}%</span> \xB7 5\u65E5 ${Number(h.r5||0).toFixed(1)}%</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${c.length?`
          <details class="details-toggle">
            <summary>\u6D3B\u8DC3\u6295\u673A\u8F6C\u503A\u4E0E\u5F3A\u8D4E\u76D1\u6D4B\uFF08${c.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${c.map(h=>`
                <div class="mini-card">
                  <div class="item-top">
                    <strong>${f(h.name)} <span class="mono dim">${f(h.code||"")}</span></strong>
                    <span class="mono ${Number(h.bond_r1)>=0?"up":"down"}">${Number(h.bond_r1)>=0?"+":""}${Number(h.bond_r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${f(h.stock_name||"")} \xB7 \u6EA2\u4EF7 ${Number(h.premium_pct||0).toFixed(1)}% \xB7 \u6210\u4EA4 ${Number(h.amount_yi||0).toFixed(1)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
      </div>`:"";return l+d}function uE(n){let e=n.limitPct/100,t=Math.max(.01,Number(n.close)||10),s=Number(n.ret10)||0,r=Number(n.ret30)||0,i=t/(1+s/100),a=t/(1+r/100),c=[];for(let l=1;l<=3;l+=1){let d=t*Math.pow(1+e,l),h=(d/i-1)*100,g=(d/a-1)*100,y=100-h,v=200-g,w="safe",T="\u5B89\u5168\u57AB\u5145\u88D5";y<=0||v<=0?(w="danger",T="\u89E6\u53D1\u4E25\u91CD\u5F02\u52A8\u7EA2\u7EBF"):(y<15||v<25)&&(w="warn",T="\u903C\u8FD1\u7EA2\u7EBF\xB7\u9632\u4E3B\u52A8\u65AD\u677F"),c.push({n:l,simPx:d,simRet10:h,simRet30:g,safety10:y,safety30:v,level:w,label:T})}return c}function Pg(){return uE(m.calc).map(e=>`
    <div class="calc-card ${e.level}">
      <div class="item-top">
        <strong class="mono">+${e.n} \u677F</strong>
        <span class="mono ${e.level==="danger"?"up":e.level==="warn"?"warn":"down"}">${e.simPx.toFixed(2)}\u5143</span>
      </div>
      <div class="item-desc mono">10\u65E5 ${e.simRet10>=0?"+":""}${e.simRet10.toFixed(1)}% (\u4F59${e.safety10.toFixed(1)}%)</div>
      <div class="item-desc mono">30\u65E5 ${e.simRet30>=0?"+":""}${e.simRet30.toFixed(1)}% (\u4F59${e.safety30.toFixed(1)}%)</div>
      <div style="margin-top:6px"><span class="badge ${e.level==="danger"?"badge-up":e.level==="warn"?"badge-warn":"badge-down"}">${e.label}</span></div>
    </div>`).join("")}function dE(n){let e=n.pro_counts||{};if(!m.user)return`
      <div class="locked-box">
        <strong>\u767B\u5F55\u540E\u89E3\u9501\u5B8C\u6574\u4E09\u6218\u6CD5\u4F5C\u6218\u5BA4</strong>
        <p class="muted" style="font-size:12px">\u5305\u542B ${f(e.stockTargets||0)} \u7EC4\u80A1\u7968\u6838\u5FC3\u4E70\u70B9/\u6B62\u635F\u9884\u6848\u3001${f(e.cbTargets||0)} \u53EA\u53EF\u8F6C\u503A T+0 \u5957\u5229\u6C60\u4E0E\u6668\u4F1A\u4F5C\u6218\u5361\u7247\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="pro-signin-btn">\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55\u89E3\u9501</button>
      </div>`;let t=m.proData;if(!t)return'<div class="muted" style="font-size:12px;padding:8px 0">\u6B63\u5728\u6838\u9A8C\u4F1A\u5458\u6743\u9650...</div>';if(!t.unlocked){let a=t.previewStockTargets?.[0];return`
      ${a?`
        <div class="mini-card" style="margin-bottom:10px">
          <div class="item-top">
            <strong>\u3010\u793A\u4F8B\u9884\u89C8\u3011${f(a.role)} \xB7 ${f(a.name)}</strong>
            <span class="badge badge-neutral">\u4F53\u9A8C\u7248\u4EC5\u5F00\u653E1\u6761</span>
          </div>
          <div class="item-desc">${f(a.metric||"")}</div>
        </div>`:""}
      <div class="locked-box">
        <strong>\u5347\u7EA7\u6807\u51C6/VIP \u89E3\u9501\u5168\u90E8 ${f(e.stockTargets||0)} \u7EC4\u6218\u6CD5 + \u8F6C\u503A T+0 + \u6668\u4F1A\u4F5C\u6218\u5361</strong>
        <p class="muted" style="font-size:12px">\u5F53\u524D\u8D26\u6237\u7B49\u7EA7\uFF1A\u4F53\u9A8C\u7248\uFF08free\uFF09\u3002\u8BF7\u524D\u5F80\u300C\u590D\u76D8\u8D26\u6237\u300D\u9875\u9762\u8F93\u5165\u6FC0\u6D3B\u7801\u5347\u7EA7\uFF0C\u5B9E\u65F6\u751F\u6548\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="go-redeem-btn">\u53BB\u8F93\u5165\u6FC0\u6D3B\u7801\u5347\u7EA7</button>
      </div>`}let s=(t.baotuan_stock_targets||[]).map(a=>`
    <div class="mini-card" style="margin-bottom:8px">
      <div class="item-top">
        <strong>${f(a.role)} \xB7 ${f(a.name)}</strong>
        <span class="badge badge-up">${f(a.sector||"")}</span>
      </div>
      <div class="item-desc">${f(a.metric||"")}</div>
      ${(a.stock_details||[]).map(c=>`
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);font-size:12px">
          <div class="item-top">
            <strong>${f(c.name)} <span class="mono dim">${f(c.code)}</span></strong>
            <span class="badge badge-neutral">${f(c.badge||"")}</span>
          </div>
          <div class="item-desc mono">${f(c.metrics||"")}</div>
          <div class="item-desc"><span class="up"><strong>\u4E70\u5165\u89E6\u53D1\uFF1A</strong></span>${f(c.buy_trigger||"")}</div>
          <div class="item-desc"><span class="down"><strong>\u6B62\u635F\u5E95\u7EBF\uFF1A</strong></span>${f(c.stop_loss||"")}</div>
        </div>`).join("")}
    </div>`).join(""),r=t.vipUnlocked&&(t.baotuan_cb_targets||[]).length?`
    <div style="margin-top:12px">
      <h4 style="font-size:13px;margin-bottom:8px">VIP \xB7 \u53EF\u8F6C\u503A T+0 \u5957\u5229\u5171\u632F\u6C60</h4>
      <div class="grid-2">
        ${t.baotuan_cb_targets.map(a=>`
          <div class="mini-card">
            <div class="item-top">
              <strong>${f(a.bond_name)} <span class="mono dim">${f(a.bond_code)}</span></strong>
              <span class="badge badge-up">${f(a.pos||"T+0")}</span>
            </div>
            <div class="item-desc">${f(a.stock_name)} \xB7 ${f(a.stock_pct)}</div>
            <div class="item-desc mono">${f(a.bond_metrics)}</div>
            <div class="item-desc"><span class="up"><strong>\u6267\u884C\uFF1A</strong></span>${f(a.action)}</div>
            <div class="item-desc"><span class="down"><strong>\u6B62\u635F\uFF1A</strong></span>${f(a.stop)}</div>
          </div>`).join("")}
      </div>
    </div>`:t.vipUnlocked?"":'<div class="alert-bar amber" style="margin-top:10px">\u5F53\u524D\u4E3A\u6807\u51C6\u4F1A\u5458\uFF0C\u5347\u7EA7 <strong>VIP \u4F1A\u5458</strong> \u53EF\u8FDB\u4E00\u6B65\u89E3\u9501\u53EF\u8F6C\u503A T+0 \u6C60\u4E0E\u6668\u4F1A\u4F5C\u6218\u5361\u7247\u3002</div>',i=t.vipUnlocked&&t.morning_card?`
    <div style="margin-top:12px">
      <h4 style="font-size:13px;margin-bottom:8px">VIP \xB7 \u6668\u4F1A\u64CD\u76D8\u4F5C\u6218\u5361\u7247</h4>
      <pre class="morning-pre mono">${f(t.morning_card)}</pre>
    </div>`:"";return s+r+i}function Qt(){let n=document.getElementById("tab-strategy");if(!n||!m.snapshot)return;let e=m.snapshot.strategy||{},t=e.conditional_execution_plan||null,s=e.adaptive_tactics_plan||null,r=e.abnormal_radar||[],i=e.iron_rules||[],a=e.action_timeline||e.checklist||[],c=e.scenarios||[],l=e.avoid_list||[];n.innerHTML=`
    ${cE()}

    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">${f(e.title||"\u660E\u65E5\u5B9E\u6218\u63A8\u6F14")}</div>
        <span class="badge badge-warn">\u4ED3\u4F4D ${f(e.recommended_position||"--")}</span>
      </div>
      ${e.melt_text?`<div class="alert-bar">${f(e.melt_text)}</div>`:""}
      ${i.length?`<details class="details-toggle">
               <summary>\u5C55\u5F00\u98CE\u63A7\u94C1\u5F8B\u6458\u8981\uFF08${i.length} \u6761\uFF09</summary>
               <div style="margin-top:6px">
                 ${i.map(d=>`
                   <div class="list-item">
                     <strong style="font-size:13px">${f(d.tag)}</strong>
                     <div class="item-desc">${f(d.sub||d.detail||"")}</div>
                   </div>`).join("")}
               </div>
             </details>`:""}
    </div>

    ${lE()}

    ${t&&Array.isArray(t.rows)&&t.rows.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">${f(t.title||"\u660E\u65E5\u6761\u4EF6\u6267\u884C\u8BA1\u5212\u4E0E\u951A\u5B9A\u6807\u7684")}</div>
          <span class="badge badge-up">${f(t.position_summary||"")}</span>
        </div>
        <div class="grid-2">
          ${t.rows.map(d=>`
            <div class="mini-card">
              <div class="item-top">
                <div>
                  <span class="badge ${d.role_tone==="attack"?"badge-up":"badge-accent"}">${f(d.marker||"\u89C2\u5BDF")}</span>
                  <strong style="margin-left:6px">${f(d.name)}</strong>
                  <span class="mono dim">${f(d.code||"")}</span>
                </div>
                <span class="mono muted" style="font-size:11px">${f(d.meta||"")}</span>
              </div>
              <div class="item-desc" style="margin-top:6px"><strong class="up">\u6267\u884C\uFF1A</strong>${f(d.action||"")}</div>
              <div class="item-desc"><strong>\u89E6\u53D1\uFF1A</strong>${f(d.trigger||"")}</div>
              <div class="item-desc"><strong class="down">\u5931\u6548\uFF1A</strong>${f(d.invalid||"")}</div>
              ${Array.isArray(d.catalyst_news)&&d.catalyst_news.length?`<div class="item-desc"><span class="badge badge-neutral">\u7535\u62A5</span> ${f(d.catalyst_news[0].title)}</div>`:""}
              <div class="drawer-actions">
                <button type="button" class="btn btn-sm" data-jump-name="${f(d.name)}" data-jump-code="${f(d.code||"")}">\u770B K \u7EBF \u2192</button>
                <button type="button" class="btn btn-primary btn-sm" data-cep-add="${f(d.code||"")}">+ \u89C2\u5BDF\u6C60</button>
              </div>
            </div>`).join("")}
        </div>
      </div>`:""}

    ${s&&Array.isArray(s.cards)&&s.cards.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">${f(s.title||"\u56DB\u5927\u6218\u6CD5\u81EA\u9002\u5E94\u63A8\u6F14")}</div>
          <span class="panel-sub">${f(s.subtitle||"")}</span>
        </div>
        <div class="grid-2">
          ${s.cards.map(d=>`
            <div class="tactic-card ${f(d.tone||"")}">
              <div class="item-top">
                <strong style="font-size:13px">${f(d.name)}</strong>
                <span class="badge ${d.badge_tone==="purple"?"badge-purple":d.badge_tone==="gold"?"badge-warn":"badge-neutral"}">${f(d.badge||"")}</span>
              </div>
              ${(d.bullets||[]).map(h=>`
                <div class="item-desc" style="margin-top:6px">
                  <strong>${f(h.label||"")}\uFF1A</strong>${f(h.text||"")}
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
                      <td><strong>${f(d.tactic)}</strong></td>
                      <td>${f(d.targets)}</td>
                      <td><span class="badge badge-neutral">${f(d.state)}</span></td>
                      <td class="muted">${f(d.action)}</td>
                      <td class="down">${f(d.stop)}</td>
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
            ${r.map((d,h)=>`
              <tr class="clickable" data-radar-idx="${h}">
                <td><strong>${f(d.name)}</strong> <span class="mono dim">${f(d.code)}</span></td>
                <td>${f(d.sector||"--")}</td>
                <td class="mono">${Number(d.latest_close||0).toFixed(2)}</td>
                <td class="mono up">+${Number(d.ret10||0).toFixed(1)}%</td>
                <td class="mono">${Number(d.ret30||0).toFixed(1)}%</td>
                <td>${Dg(d.risk_level,d.risk_text)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E25\u91CD\u5F02\u52A8\u6DA8\u5E45\u901F\u7B97\u5668</div>
        <span class="panel-sub" id="calc-target-label">\u5F53\u524D\uFF1A${f(m.calc.name)}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label for="calc-close">\u6700\u65B0\u6536\u76D8\u4EF7 (\u5143)</label>
          <input id="calc-close" class="input mono" type="number" step="0.01" value="${f(m.calc.close)}" />
        </div>
        <div class="field">
          <label for="calc-ret10">\u5F53\u524D 10 \u65E5\u6DA8\u5E45 (%)</label>
          <input id="calc-ret10" class="input mono" type="number" step="0.1" value="${f(m.calc.ret10)}" />
        </div>
        <div class="field">
          <label for="calc-ret30">\u5F53\u524D 30 \u65E5\u6DA8\u5E45 (%)</label>
          <input id="calc-ret30" class="input mono" type="number" step="0.1" value="${f(m.calc.ret30)}" />
        </div>
        <div class="field">
          <label for="calc-limit">\u6DA8\u505C\u677F\u5E45\u5EA6</label>
          <select id="calc-limit" class="select">
            <option value="10" ${m.calc.limitPct===10?"selected":""}>\u4E3B\u677F (+10%)</option>
            <option value="20" ${m.calc.limitPct===20?"selected":""}>\u521B\u4E1A / \u79D1\u521B (+20%)</option>
          </select>
        </div>
      </div>
      <div id="calc-results" class="calc-results">${Pg()}</div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E09\u6218\u6CD5\u9884\u6848\u4F5C\u6218\u5BA4</div>
        <span class="badge ${m.proData?.vipUnlocked?"badge-up":m.proData?.unlocked?"badge-accent":"badge-neutral"}">
          ${m.proData?.vipUnlocked?"VIP \u5DF2\u89E3\u9501":m.proData?.unlocked?"\u6807\u51C6\u5DF2\u89E3\u9501":"\u6743\u9650\u5206\u5C42"}
        </span>
      </div>
      ${dE(e)}
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u660E\u65E5\u4E09\u60C5\u666F\u63A8\u6F14</div>
        </div>
        ${c.map(d=>`
          <div class="list-item">
            <div class="item-top">
              <strong>${f(d.name)}</strong>
              <span class="badge ${d.color==="rose"?"badge-up":d.color==="emerald"?"badge-down":"badge-warn"}">${f(d.pos||"")}</span>
            </div>
            <div class="item-desc">${f(d.premise||"")}</div>
          </div>`).join("")}
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u7ADE\u4EF7\u4E0E\u76D8\u4E2D\u884C\u52A8\u68C0\u67E5\u8868</div>
        </div>
        ${a.map(d=>`
          <div class="list-item">
            <strong class="mono" style="font-size:12px">${f(d.time)}</strong>
            <div class="item-desc">${f(d.focus)}</div>
            <div class="item-desc"><span class="up">\u901A\u8FC7\uFF1A</span>${f(d.pass_cond||"")}</div>
            <div class="item-desc"><span class="down">\u653E\u5F03\uFF1A</span>${f(d.fail_cond||"")}</div>
          </div>`).join("")}
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u907F\u5751\u4E0E\u65AD\u677F\u8B66\u793A\u6E05\u5355</div>
        <span class="panel-sub">${l.length} \u53EA</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${l.slice(0,12).map(d=>`<span class="badge badge-down" style="white-space:normal;text-align:left;line-height:1.4">${f(d)}</span>`).join("")}
      </div>
    </div>
  `,n.querySelectorAll("[data-radar-idx]").forEach(d=>{d.addEventListener("click",()=>{let h=r[Number(d.getAttribute("data-radar-idx"))];h&&(m.calc={name:h.name,close:Number(h.latest_close)||10,ret10:Number(h.ret10)||0,ret30:Number(h.ret30)||0,limitPct:h.is_20cm?20:10},Qt(),j(`\u5DF2\u5C06 ${h.name} \u586B\u5165\u901F\u7B97\u5668`))})}),["calc-close","calc-ret10","calc-ret30","calc-limit"].forEach(d=>{let h=document.getElementById(d);h&&h.addEventListener("input",()=>{m.calc.close=Number(document.getElementById("calc-close")?.value)||0,m.calc.ret10=Number(document.getElementById("calc-ret10")?.value)||0,m.calc.ret30=Number(document.getElementById("calc-ret30")?.value)||0,m.calc.limitPct=Number(document.getElementById("calc-limit")?.value)||10;let g=document.getElementById("calc-results");g&&(g.innerHTML=Pg())})}),document.getElementById("pro-signin-btn")?.addEventListener("click",Is),document.getElementById("go-redeem-btn")?.addEventListener("click",()=>{m.accountSub="profile",ws(),Ts(),ct("account")}),n.querySelectorAll("[data-jump-name]").forEach(d=>{d.addEventListener("click",()=>Cn(d.getAttribute("data-jump-name"),d.getAttribute("data-jump-code")||""))}),n.querySelectorAll("[data-cep-add]").forEach(d=>{d.addEventListener("click",async()=>{let h=d.getAttribute("data-cep-add"),g=(t?.rows||[]).find(y=>y.code===h);if(g&&await kn())try{await ys({code:g.code,name:g.name,sector:g.plate_name||g.sector||"",entryPlan:g.trigger||g.action||"",stopLoss:g.invalid||"",positionPlan:t.position_summary||"\u5F85\u5B9A",status:"watching",note:`${g.marker||""} \xB7 ${g.action||""}`.slice(0,180)}),j(`\u5DF2\u5C06 ${g.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}})})}function Wg(n,e){return m.confirmDeleteKey===n?(clearTimeout(m.confirmDeleteTimer),m.confirmDeleteKey=null,!0):(m.confirmDeleteKey=n,clearTimeout(m.confirmDeleteTimer),e(),m.confirmDeleteTimer=setTimeout(()=>{m.confirmDeleteKey===n&&(m.confirmDeleteKey=null,e())},3e3),!1)}function hE(n){let e=document.getElementById("wl-edit-modal");!e||!n||(document.getElementById("wl-edit-title").textContent=`\u7F16\u8F91 \xB7 ${n.name} (${n.code})`,document.getElementById("wl-edit-id").value=n.id,document.getElementById("wl-edit-sector").value=n.sector||"",document.getElementById("wl-edit-pos").value=n.positionPlan||"",document.getElementById("wl-edit-status").value=n.status||"watching",document.getElementById("wl-edit-entry").value=n.entryPlan||"",document.getElementById("wl-edit-stop").value=n.stopLoss||"",document.getElementById("wl-edit-note").value=n.note||"",e.classList.remove("hidden"))}function Nr(){document.getElementById("wl-edit-modal")?.classList.add("hidden")}function Kg(){return m.user?m.watchlist.length?m.watchlist.map(n=>{let e=zo[n.status]||zo.watching,t=m.confirmDeleteKey===`wl:${n.id}`;return`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong>${f(n.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${f(n.code)}</span>
              ${n.sector?`<span class="badge badge-neutral" style="margin-left:6px">${f(n.sector)}</span>`:""}
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <select class="select" style="width:auto;padding:3px 6px;font-size:11px" data-wl-status="${f(n.id)}">
                ${Object.entries(zo).map(([s,r])=>`<option value="${s}" ${n.status===s?"selected":""}>${r.label}</option>`).join("")}
              </select>
              <button type="button" class="btn btn-edit-sm" data-wl-edit="${f(n.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn ${t?"btn-confirm-del":"btn-ghost-danger"}" data-wl-del="${f(n.id)}">${t?"\u786E\u8BA4\u5220?":"\u5220\u9664"}</button>
            </div>
          </div>
          <div class="item-desc">
            <span class="badge ${e.cls}" style="margin-right:6px">${e.label}</span>
            ${n.positionPlan?`\u8BA1\u5212\u4ED3\u4F4D\uFF1A<strong>${f(n.positionPlan)}</strong>`:""}
          </div>
          ${n.entryPlan?`<div class="item-desc"><span class="up">\u4E70\u5165\u89E6\u53D1\uFF1A</span>${f(n.entryPlan)}</div>`:""}
          ${n.stopLoss?`<div class="item-desc"><span class="down">\u786C\u6027\u6B62\u635F\uFF1A</span>${f(n.stopLoss)}</div>`:""}
          ${n.note?`<div class="item-desc">\u5907\u6CE8\uFF1A${f(n.note)}</div>`:""}
        </div>`}).join(""):'<div class="muted" style="font-size:12px;padding:8px 0">\u89C2\u5BDF\u6C60\u6682\u65E0\u8BB0\u5F55\uFF0C\u70B9\u51FB\u4E0A\u65B9\u300C\u52A0\u5165\u6211\u7684\u89C2\u5BDF\u6C60\u300D\u6216\u5728\u53F3\u4FA7\u8868\u5355\u624B\u52A8\u6DFB\u52A0\u3002</div>':`
      <div class="locked-box">
        <strong>\u6211\u7684\u4E91\u7AEF\u89C2\u5BDF\u6C60</strong>
        <p class="muted" style="font-size:12px">\u767B\u5F55 Google \u8D26\u53F7\u540E\uFF0C\u53EF\u4E00\u952E\u6536\u85CF\u4E0A\u65B9\u6807\u7684\u5E76\u8BB0\u5F55\u4E2A\u4EBA\u4E70\u5165\u89E6\u53D1\u4EF7\u3001\u786C\u6027\u6B62\u635F\u4E0E\u4ED3\u4F4D\u8BA1\u5212\uFF0C\u624B\u673A\u7535\u8111\u5B9E\u65F6\u540C\u6B65\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="wl-signin-btn">\u767B\u5F55\u542F\u7528\u89C2\u5BDF\u6C60</button>
      </div>`}function Qg(){document.getElementById("wl-signin-btn")?.addEventListener("click",Is),document.querySelectorAll("[data-wl-edit]").forEach(n=>{n.addEventListener("click",()=>{let e=n.getAttribute("data-wl-edit"),t=m.watchlist.find(s=>s.id===e);t&&hE(t)})}),document.querySelectorAll("[data-wl-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-wl-del");if(e){if(!Wg(`wl:${e}`,ud)){j("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u79FB\u9664",2800);return}try{await yg(e),j("\u5DF2\u4ECE\u89C2\u5BDF\u6C60\u79FB\u9664")}catch{j("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})}),document.querySelectorAll("[data-wl-status]").forEach(n=>{n.addEventListener("change",async()=>{let e=n.getAttribute("data-wl-status");try{await Ju(e,{status:n.value}),j("\u72B6\u6001\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{j("\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}})})}function ud(){let n=document.getElementById("wl-list-container");n&&(n.innerHTML=Kg(),Qg(),Qo())}function Es(){let n=document.getElementById("tab-focus");if(!n||!m.snapshot)return;let e=m.snapshot.focus||[],t=e.find(s=>s.code===m.selectedFocusCode)||e[0];n.innerHTML=`
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u91CD\u70B9\u89C2\u5BDF\u6C60\u4E0E\u65E5 K \u7EBF\u7ED3\u6784</div>
        <span class="panel-sub">${e.length} \u53EA\u6838\u5FC3\u6807\u7684</span>
      </div>
      <div class="chip-strip">
        ${e.map(s=>{let r=Number(s.height),i=String(s.pool_type||"").match(/(\d+)\s*板/),a=r>0?`${r}\u677F`:i?`${i[1]}\u677F`:"\u89C2\u5BDF";return`
          <button type="button" class="chip ${t&&s.code===t.code?"active":""}" data-focus-code="${f(s.code)}">
            ${f(s.name)} \xB7 ${f(a)}
          </button>`}).join("")}
      </div>
      ${t?`
        <div style="margin-top:12px">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:16px">${f(t.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${f(t.code)}</span>
              <span class="badge badge-neutral" style="margin-left:6px">${f(t.sector_label||t.sector||"")}</span>
              ${t.abnormal?Dg(t.abnormal.risk_level,t.abnormal.risk_text):""}
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <span class="mono up" style="font-size:18px;font-weight:800">${Number(t.latest_close||0).toFixed(2)}\u5143</span>
              <button type="button" class="btn btn-primary btn-sm" id="quick-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
            </div>
          </div>
          <div id="chart-kline" class="chart-box-tall" style="margin-top:10px"></div>
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc"><span class="up"><strong>\u4ECB\u5165\u6838\u9A8C\uFF1A</strong></span>${f(t.entry_rule||"--")}</div>
              <div class="item-desc" style="margin-top:6px"><span class="down"><strong>\u9632\u5B88\u5E95\u7EBF\uFF1A</strong></span>${f(t.defense_rule||"--")}</div>
            </div>
            <div class="mini-card">
              <div class="item-desc"><strong>\u6DA8\u505C\u903B\u8F91\uFF1A</strong>${f(t.limit_reason||"--")}</div>
              ${Array.isArray(t.catalyst_news)&&t.catalyst_news.length?`
                <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle)">
                  <div class="item-desc" style="margin-bottom:4px"><span class="badge badge-accent">\u50AC\u5316\u7535\u62A5</span> <strong>\u6700\u65B0\u76F8\u5173\u8D44\u8BAF</strong></div>
                  ${t.catalyst_news.slice(0,3).map(s=>`
                    <div class="item-desc" style="margin-top:4px">
                      <span class="mono dim">${f(s.time_str||"")}</span>
                      <strong style="margin-left:4px">${f(s.title||"")}</strong>
                      ${s.brief?`<div class="dim" style="margin-top:2px;line-height:1.45">${f(s.brief)}</div>`:""}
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
          <span class="panel-sub mono">${m.watchlist.length} \u53EA</span>
        </div>
        <div id="wl-list-container">${Kg()}</div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u65B0\u589E / \u5B9A\u5236\u89C2\u5BDF\u9884\u6848</div>
        </div>
        <form id="wl-form" class="form-grid" style="grid-template-columns:1fr 1fr">
          <div class="field">
            <label for="wl-code">\u80A1\u7968 / \u8F6C\u503A\u4EE3\u7801</label>
            <input id="wl-code" class="input mono" required maxlength="20" placeholder="\u5982 sz000158" value="${f(t?.code||"")}" />
          </div>
          <div class="field">
            <label for="wl-name">\u6807\u7684\u540D\u79F0</label>
            <input id="wl-name" class="input" required maxlength="60" placeholder="\u5982 \u5E38\u5C71\u5317\u660E" value="${f(t?.name||"")}" />
          </div>
          <div class="field">
            <label for="wl-sector">\u4E3B\u7EBF\u677F\u5757</label>
            <input id="wl-sector" class="input" maxlength="60" placeholder="\u5982 AI\u7B97\u529B" value="${f(t?.sector_label||t?.sector||"")}" />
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
  `,n.querySelectorAll("[data-focus-code]").forEach(s=>{s.addEventListener("click",()=>{m.selectedFocusCode=s.getAttribute("data-focus-code"),Es(),Qo()})}),document.getElementById("quick-add-wl")?.addEventListener("click",async()=>{if(t&&await kn())try{await ys({code:t.code,name:t.name,sector:t.sector_label||t.sector||"",entryPlan:t.entry_rule||"",stopLoss:t.defense_rule||"",positionPlan:"\u5F85\u5B9A",status:"watching",note:`\u5F02\u52A8\u53C2\u8003\uFF1A${t.abnormal?.risk_text||"--"}`}),j(`\u5DF2\u5C06 ${t.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u6DFB\u52A0\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u4EE3\u7801\u683C\u5F0F\u6216\u767B\u5F55\u72B6\u6001",3500)}}),document.getElementById("wl-form")?.addEventListener("submit",async s=>{if(s.preventDefault(),!await kn())return;let r=document.getElementById("wl-code").value.trim(),i=document.getElementById("wl-name").value.trim();if(!/^[a-zA-Z0-9.]+$/.test(r)){j("\u4EE3\u7801\u53EA\u80FD\u5305\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u5C0F\u6570\u70B9");return}try{await ys({code:r,name:i,sector:document.getElementById("wl-sector").value,positionPlan:document.getElementById("wl-pos").value,entryPlan:document.getElementById("wl-entry").value,stopLoss:document.getElementById("wl-stop").value,note:document.getElementById("wl-note").value,status:"watching"}),s.target.reset(),j(`\u5DF2\u4FDD\u5B58 ${i} \u81F3\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),Qg()}function kg(n){let e=String(n||"").match(/([0-9]+(?:\.[0-9]{1,3})?)/);if(!e)return null;let t=Number(e[1]);return Number.isFinite(t)&&t>0?t:null}function Qo(){if(!window.echarts||!m.snapshot)return;let n=document.getElementById("chart-kline");if(!n)return;let e=m.snapshot.focus||[],t=e.find(M=>M.code===m.selectedFocusCode)||e[0];if(!t||!Array.isArray(t.candles)||!t.candles.length)return;Kt("kline");let s=window.echarts.init(n);m.charts.kline=s;let r=Y("--text-muted"),i=Y("--border"),a=Y("--up"),c=Y("--down"),l=Y("--warn"),d=Y("--accent"),h=t.candles.map(M=>String(M.time||"").slice(5)),g=t.candles.map(M=>[M.open,M.close,M.low,M.high]),y=t.candles.map(M=>({value:M.volume||0,itemStyle:{color:M.close>=M.open?a:c,opacity:.55}})),v=new Map((t.ema5||[]).map(M=>[M.time,M.value])),w=new Map((t.ema20||[]).map(M=>[M.time,M.value])),T=t.candles.map(M=>v.get(M.time)??null),R=t.candles.map(M=>w.get(M.time)??null),C=String(t.code||"").toLowerCase(),D=(m.watchlist||[]).find(M=>{let K=String(M.code||"").toLowerCase();return K&&(K===C||C.endsWith(K)||K.endsWith(C))}),O=[];if(D){let M=kg(D.entryPlan),K=kg(D.stopLoss),G=Number(t.latest_close)||0;M&&(!G||M>G*.4&&M<G*2.2)&&O.push({yAxis:M,name:"\u4E70\u5165\u53C2\u8003",lineStyle:{color:a,type:"dashed",width:1.5},label:{formatter:`\u4E70\u70B9 ${M}`,color:a,fontSize:10}}),K&&(!G||K>G*.4&&K<G*2.2)&&O.push({yAxis:K,name:"\u6B62\u635F\u53C2\u8003",lineStyle:{color:c,type:"dashed",width:1.5},label:{formatter:`\u6B62\u635F ${K}`,color:c,fontSize:10}})}s.setOption({animation:!1,legend:{top:0,textStyle:{color:r,fontSize:11},data:["K\u7EBF","EMA5","EMA20"]},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:Y("--surface-3"),borderColor:i,textStyle:{color:Y("--text"),fontSize:11}},axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:42,right:12,top:28,height:"58%"},{left:42,right:12,top:"74%",height:"18%"}],xAxis:[{type:"category",data:h,axisLabel:{show:!1},axisLine:{lineStyle:{color:i}}},{type:"category",gridIndex:1,data:h,axisLabel:{color:r,fontSize:10},axisLine:{lineStyle:{color:i}}}],yAxis:[{scale:!0,axisLabel:{color:r,fontSize:10},splitLine:{lineStyle:{color:i,type:"dashed",opacity:.4}}},{scale:!0,gridIndex:1,splitNumber:2,axisLabel:{show:!1},splitLine:{show:!1}}],dataZoom:[{type:"inside",xAxisIndex:[0,1],start:20,end:100}],series:[{name:"K\u7EBF",type:"candlestick",data:g,itemStyle:{color:a,color0:c,borderColor:a,borderColor0:c},markLine:O.length?{silent:!0,symbol:"none",data:O}:void 0},{name:"EMA5",type:"line",data:T,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:l}},{name:"EMA20",type:"line",data:R,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:d}},{name:"\u6210\u4EA4\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:y}]})}function Jg(){return m.user?m.notes.length?m.notes.map(n=>{let e=ed[n.discipline]||ed.followed,t=m.confirmDeleteKey===`note:${n.id}`;return`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <span class="mono dim">${f(n.tradeDate)}</span>
              <strong style="margin-left:6px">${f(n.title)}</strong>
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <span class="badge ${e.cls}">${e.label}</span>
              <span class="badge badge-neutral mono">${f(n.moodScore)}\u5206</span>
              <button type="button" class="btn ${t?"btn-confirm-del":"btn-ghost-danger"}" data-note-del="${f(n.id)}">${t?"\u786E\u8BA4\u5220?":"\u5220\u9664"}</button>
            </div>
          </div>
          <p class="item-desc" style="white-space:pre-wrap">${f(n.content)}</p>
        </div>`}).join(""):'<div class="muted" style="font-size:12px;padding:8px 0">\u6682\u65E0\u590D\u76D8\u8BB0\u5F55\uFF0C\u5199\u4E0B\u4ECA\u5929\u7B2C\u4E00\u7BC7\u76D8\u540E\u590D\u76D8\u5427\u3002</div>':`
      <div class="locked-box">
        <strong>\u767B\u5F55\u4FDD\u5B58\u6BCF\u65E5\u590D\u76D8\u7B14\u8BB0</strong>
        <p class="muted" style="font-size:12px">\u76D8\u540E\u60C5\u7EEA\u6253\u5206\u3001\u7EAA\u5F8B\u6253\u5361\u4E0E\u590D\u76D8\u603B\u7ED3\u5C06\u5B9E\u65F6\u540C\u6B65\u81F3\u4E2A\u4EBA\u4E91\u7AEF\u7A7A\u95F4\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="notes-signin-btn">\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55</button>
      </div>`}function Yg(){document.getElementById("notes-signin-btn")?.addEventListener("click",Is),document.querySelectorAll("[data-note-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-note-del");if(e){if(!Wg(`note:${e}`,Xg)){j("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u5220\u9664\u7B14\u8BB0",2800);return}try{await vg(e),j("\u590D\u76D8\u8BB0\u5F55\u5DF2\u5220\u9664")}catch{j("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})})}function Xg(){let n=document.getElementById("notes-list-container");n&&(n.innerHTML=Jg(),Yg())}function Ts(){let n=document.getElementById("tab-notes");if(!n)return;let e=m.snapshot?.meta||{},t=e.report_date||new Date().toISOString().slice(0,10),s=Dr[m.profile?.tier||"free"]||Dr.free,r=m.profile?.expiresAt?m.profile.expiresAt.slice(0,10):"\u957F\u671F\u4F53\u9A8C",i=m.accountSub==="profile",a=`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u8D26\u6237\u4E0E\u4F1A\u5458\u6743\u76CA</div>
          <span class="badge ${s.cls}">${s.label}</span>
        </div>
        ${m.user?`
          <div class="item-top" style="margin-bottom:10px">
            <div>
              <strong>${f(m.user.displayName||"Google \u7528\u6237")}</strong>
              <div class="item-desc mono">${f(m.user.email||"")}</div>
              <div class="item-desc">\u6743\u76CA\u5230\u671F\uFF1A${f(r)}</div>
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
            \u57FA\u51C6\uFF1A<span class="mono">${f(e.report_date||"--")}</span> \u2192 <span class="mono">${f(e.target_date||"--")}</span> \xB7 \u6765\u6E90\uFF1A${$g(m.snapshot?.source)}
            ${e.updated_at?`<br />\u66F4\u65B0\u65F6\u95F4\uFF1A<span class="mono">${f(e.updated_at)}</span>`:""}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <button type="button" class="btn btn-sm" id="refresh-snapshot-btn">\u68C0\u67E5\u6700\u65B0\u6570\u636E</button>
            <button type="button" class="btn btn-sm" id="export-json-btn">\u5BFC\u51FA JSON</button>
            <button type="button" class="btn btn-sm" id="export-md-btn">\u5BFC\u51FA MD</button>
          </div>
        </div>
      </div>`,c=`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u5199\u76D8\u540E\u590D\u76D8\u4E0E\u7EAA\u5F8B\u6253\u5361</div>
        </div>
        <form id="note-form" class="form-grid" style="grid-template-columns:1fr 1fr">
          <div class="field">
            <label for="note-date">\u4EA4\u6613\u65E5\u671F</label>
            <input id="note-date" class="input mono" type="date" required value="${f(t)}" />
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

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u6211\u7684\u5386\u53F2\u590D\u76D8\u8BB0\u5F55</div>
        <span class="panel-sub mono">${m.notes.length} \u7BC7</span>
      </div>
      <div id="notes-list-container">${Jg()}</div>
    </div>`;n.innerHTML=i?a:c,document.getElementById("acct-signin-btn")?.addEventListener("click",Is),document.getElementById("logout-btn")?.addEventListener("click",async()=>{await dg(),j("\u5DF2\u9000\u51FA\u767B\u5F55")}),document.getElementById("export-json-btn")?.addEventListener("click",()=>{if(!m.watchlist.length&&!m.notes.length){j("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let l={exportedAt:new Date().toISOString(),account:m.user?.email||"",reportDate:e.report_date||"",watchlist:m.watchlist,notes:m.notes};Cg(`\u91CF\u5316\u7EC8\u7AEF\u5907\u4EFD_${e.report_date||"latest"}.json`,JSON.stringify(l,null,2),"application/json;charset=utf-8"),j("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD\u6587\u4EF6")}),document.getElementById("export-md-btn")?.addEventListener("click",()=>{if(!m.watchlist.length&&!m.notes.length){j("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let l=[`# \u91CF\u5316\u6295\u7814\u4E2A\u4EBA\u590D\u76D8\u5907\u4EFD\uFF08${e.report_date||""}\uFF09`,"",`> \u5BFC\u51FA\u65F6\u95F4\uFF1A${new Date().toLocaleString("zh-CN")}`,"",`## \u4E00\u3001\u4E2A\u4EBA\u89C2\u5BDF\u6C60\uFF08${m.watchlist.length} \u53EA\uFF09`,"",...m.watchlist.map(d=>`- **${d.name} (${d.code})** [${(zo[d.status]||{}).label||d.status}] \u677F\u5757\uFF1A${d.sector||"--"} | \u4ED3\u4F4D\uFF1A${d.positionPlan||"--"}
  - \u4E70\u5165\u89E6\u53D1\uFF1A${d.entryPlan||"--"}
  - \u786C\u6027\u6B62\u635F\uFF1A${d.stopLoss||"--"}
  - \u5907\u6CE8\uFF1A${d.note||"--"}`),"",`## \u4E8C\u3001\u6BCF\u65E5\u590D\u76D8\u7B14\u8BB0\uFF08${m.notes.length} \u7BC7\uFF09`,"",...m.notes.map(d=>`### ${d.tradeDate} \xB7 ${d.title}\uFF08${(ed[d.discipline]||{}).label||d.discipline} \xB7 \u60C5\u7EEA ${d.moodScore}\u5206\uFF09

${d.content}
`)];Cg(`\u91CF\u5316\u590D\u76D8\u5F52\u6863_${e.report_date||"latest"}.md`,l.join(`
`),"text/markdown;charset=utf-8"),j("\u5DF2\u5BFC\u51FA Markdown \u590D\u76D8\u5F52\u6863")}),document.getElementById("history-date-select")?.addEventListener("change",l=>{xn(l.target.value)}),n.querySelectorAll("[data-jump-name]").forEach(l=>{l.addEventListener("click",()=>Cn(l.getAttribute("data-jump-name")))}),document.getElementById("refresh-snapshot-btn")?.addEventListener("click",async l=>{let d=l.currentTarget;d.disabled=!0,d.textContent="\u68C0\u67E5\u4E2D...";try{let h=await fetch("/api/snapshot/refresh",{method:"POST"}),g=await h.json();if(!h.ok){j(g.error||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25",3500);return}m.lhbRangeData=null,await Promise.all([sd(),Fr(!0)]),Rn(),j(g.updated?`\u5DF2\u540C\u6B65\u6700\u65B0\u6570\u636E\uFF1A${g.reportDate}\uFF08${g.updatedAt||""}\uFF09`:`\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u6570\u636E\uFF1A${g.reportDate}\uFF08${g.updatedAt||""}\uFF09`,3500)}catch{j("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}finally{d.disabled=!1,d.textContent="\u68C0\u67E5\u6700\u65B0\u6570\u636E"}}),document.getElementById("note-mood")?.addEventListener("input",l=>{let d=document.getElementById("note-mood-val");d&&(d.textContent=l.target.value)}),document.getElementById("redeem-form")?.addEventListener("submit",async l=>{if(l.preventDefault(),!await kn())return;let d=document.getElementById("redeem-input").value.trim();try{let h={"Content-Type":"application/json",...await Qu()},g=await fetch("/api/redeem",{method:"POST",headers:h,body:JSON.stringify({code:d})}),y=await g.json();if(!g.ok){j(y.error||"\u5151\u6362\u5931\u8D25",3500);return}m.profile=y.profile,j(`\u5151\u6362\u6210\u529F\uFF01\u5F53\u524D\u7B49\u7EA7\uFF1A${Dr[y.profile.tier]?.label||y.profile.tier}`,3500),await Fg()}catch{j("\u7F51\u7EDC\u5F02\u5E38\uFF0C\u5151\u6362\u5931\u8D25",3500)}}),document.getElementById("note-form")?.addEventListener("submit",async l=>{if(l.preventDefault(),!!await kn())try{await _g({tradeDate:document.getElementById("note-date").value,discipline:document.getElementById("note-disc").value,title:document.getElementById("note-title").value,moodScore:Number(document.getElementById("note-mood").value),content:document.getElementById("note-content").value}),l.target.reset(),document.getElementById("note-date").value=t,document.getElementById("note-mood").value="60",document.getElementById("note-mood-val").textContent="60",j("\u590D\u76D8\u7B14\u8BB0\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{j("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),Yg()}function Cg(n,e,t){let s=new Blob([e],{type:t}),r=URL.createObjectURL(s),i=document.createElement("a");i.href=r,i.download=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function Jo(){m.tab==="intraday"&&m.intradaySub==="sectors"&&m.sectorRadar?.available&&od(),m.tab==="fupan"&&m.fupanSub==="tianti"&&Or("chart-height-fp","heightFp"),m.tab==="fupan"&&m.fupanSub==="mood"&&(Gg(),Or("chart-height-notes","heightNotes")),m.tab==="account"&&m.accountSub==="focus"&&Qo()}function ct(n){m.tab=n,document.querySelectorAll(".tab-panel").forEach(e=>e.classList.add("hidden")),document.getElementById(`tab-${n}`)?.classList.remove("hidden"),document.querySelectorAll("[data-tab]").forEach(e=>{e.classList.toggle("active",e.getAttribute("data-tab")===n)}),n==="intraday"?($e(),m.intradaySub==="sectors"&&!m.sectorRadar&&!m.sectorRadarLoading?Pn():m.intradaySub==="abnormal"&&Qt()):n==="fupan"?le():n==="news"?bs():n==="account"&&(ws(),m.accountSub==="focus"?Es():Ts()),setTimeout(Jo,40)}function pE(){let n=new Map,e=(i,a,c,l,d={})=>{let h=String(i||"").trim(),g=String(a||"").trim();if(!h&&!g)return;let y=h||g;n.has(y)||n.set(y,{name:h||g,code:g,sector:c||"",tags:new Set,radar:null,hasKline:!1});let v=n.get(y);!v.code&&g&&(v.code=g),!v.sector&&c&&(v.sector=c),l&&v.tags.add(l),d.radar&&(v.radar=d.radar),d.hasKline&&(v.hasKline=!0)},t=m.snapshot||{},s=m.fupanla||{};(t.focus||[]).forEach(i=>e(i.name,i.code,i.sector_label||i.sector,"\u542BK\u7EBF",{hasKline:!0})),(s.ladder_stocks||t.mood?.tianti_stocks||[]).forEach(i=>e(i.name,i.symbol||i.code,i.plate_name||i.theme_name||i.sector,`${i.height||1}\u677F\u68AF\u961F`)),(s.drawdown?.items||[]).forEach(i=>e(i.name,i.symbol||i.code,i.plate,`\u56DE\u64A4${i.max_drawdown_pct}%`)),(s.lhb?.items||[]).forEach(i=>e(i.name,i.symbol||i.code,"",i.net_amt>=0?"\u9F99\u864E\u51C0\u4E70":"\u9F99\u864E\u51C0\u5356")),(t.strategy?.abnormal_radar||[]).forEach(i=>e(i.name,i.code,i.sector,i.risk_level==="danger"?"\u5F02\u52A8\u5371\u9669":i.risk_level==="warning"?"\u5F02\u52A8\u8B66\u6212":"\u5F02\u52A8\u96F7\u8FBE",{radar:i})),(t.strategy?.conditional_execution_plan?.rows||[]).forEach(i=>e(i.name,i.code,i.plate_name||i.sector,i.marker?`\u6267\u884C:${i.marker}`:"\u6761\u4EF6\u8BA1\u5212"));let r=t.crowding?.monitor_tracks||{};return(r.space_dragons||[]).forEach(i=>e(i.name,i.code,i.sector,"\u7A7A\u95F4\u9F99")),(r.trend_cores||[]).forEach(i=>e(i.name,i.code,i.sector,"\u5BB9\u91CF\u4E2D\u519B")),(r.broken_recovery||[]).forEach(i=>e(i.name,i.code,i.sector,"\u65AD\u677F\u6838\u5FC3")),(m.watchlist||[]).forEach(i=>e(i.name,i.code,i.sector,"\u6211\u7684\u89C2\u5BDF\u6C60")),[...n.values()].map(i=>({...i,tags:[...i.tags]}))}function Zg(n=""){let e=document.getElementById("search-results");if(!e)return;let t=String(n||"").trim().toLowerCase(),s=pE(),r=t?s.filter(i=>i.name.toLowerCase().includes(t)||i.code.toLowerCase().includes(t)||i.sector.toLowerCase().includes(t)||i.tags.some(a=>a.toLowerCase().includes(t))):s.slice(0,12);if(!r.length){e.innerHTML=`<div class="muted" style="padding:14px;text-align:center;font-size:12px">\u672A\u627E\u5230\u5339\u914D\u300C${f(n)}\u300D\u7684\u6807\u7684</div>`;return}e.innerHTML=r.slice(0,24).map((i,a)=>`
    <div class="search-item">
      <div class="item-top" style="flex-wrap:wrap">
        <div>
          <strong>${f(i.name)}</strong>
          <span class="mono dim" style="margin-left:6px">${f(i.code)}</span>
          ${i.sector?`<span class="muted" style="margin-left:6px;font-size:11px">${f(i.sector)}</span>`:""}
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-sm" data-sr-kline="${a}">${i.hasKline?"\u770BK\u7EBF":"\u53BB\u89C2\u5BDF\u6C60"}</button>
          ${i.radar?`<button type="button" class="btn btn-primary btn-sm" data-sr-calc="${a}">\u586B\u901F\u7B97\u5668</button>`:""}
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:4px">
        ${i.tags.map(c=>`<span class="badge ${c.includes("\u5371\u9669")?"badge-up":c.includes("\u89C2\u5BDF\u6C60")?"badge-accent":c.includes("\u8B66\u6212")?"badge-warn":"badge-neutral"}">${f(c)}</span>`).join("")}
      </div>
    </div>`).join(""),e.querySelectorAll("[data-sr-kline]").forEach(i=>{i.addEventListener("click",()=>{let a=r[Number(i.getAttribute("data-sr-kline"))];Lr(),a&&Cn(a.name,a.code)})}),e.querySelectorAll("[data-sr-calc]").forEach(i=>{i.addEventListener("click",()=>{let a=r[Number(i.getAttribute("data-sr-calc"))];if(Lr(),a?.radar){let c=a.radar;m.calc={name:c.name,close:Number(c.latest_close)||10,ret10:Number(c.ret10)||0,ret30:Number(c.ret30)||0,limitPct:c.is_20cm?20:10},Qt(),m.intradaySub="abnormal",ct("intraday"),j(`\u5DF2\u5C06 ${c.name} \u586B\u5165\u901F\u7B97\u5668`)}})})}function Ng(){let n=document.getElementById("search-modal"),e=document.getElementById("search-input");!n||!e||(n.classList.remove("hidden"),e.value="",Zg(""),setTimeout(()=>e.focus(),40))}function Lr(){document.getElementById("search-modal")?.classList.add("hidden")}async function fE(){wg(m.theme),"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{}),document.getElementById("theme-toggle")?.addEventListener("click",()=>{wg(m.theme==="dark"?"light":"dark")}),document.getElementById("search-open-btn")?.addEventListener("click",Ng),document.getElementById("search-close-btn")?.addEventListener("click",Lr),document.getElementById("search-modal")?.addEventListener("click",a=>{a.target.id==="search-modal"&&Lr()}),document.getElementById("search-input")?.addEventListener("input",a=>{Zg(a.target.value)}),document.getElementById("wl-edit-close-btn")?.addEventListener("click",Nr),document.getElementById("wl-edit-cancel-btn")?.addEventListener("click",Nr),document.getElementById("wl-edit-modal")?.addEventListener("click",a=>{a.target.id==="wl-edit-modal"&&Nr()}),document.getElementById("wl-edit-form")?.addEventListener("submit",async a=>{a.preventDefault();let c=document.getElementById("wl-edit-id").value;if(c)try{await Ju(c,{sector:document.getElementById("wl-edit-sector").value,positionPlan:document.getElementById("wl-edit-pos").value,status:document.getElementById("wl-edit-status").value,entryPlan:document.getElementById("wl-edit-entry").value,stopLoss:document.getElementById("wl-edit-stop").value,note:document.getElementById("wl-edit-note").value}),Nr(),j("\u89C2\u5BDF\u6C60\u9884\u6848\u5DF2\u66F4\u65B0\u5E76\u540C\u6B65\u4E91\u7AEF")}catch{j("\u4FDD\u5B58\u4FEE\u6539\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),document.getElementById("back-to-latest-btn")?.addEventListener("click",Mg),document.getElementById("lhb-modal-close")?.addEventListener("click",Ho),document.getElementById("lhb-modal-prev")?.addEventListener("click",()=>xg(-1)),document.getElementById("lhb-modal-next")?.addEventListener("click",()=>xg(1)),document.getElementById("lhb-detail-modal")?.addEventListener("click",a=>{a.target.id==="lhb-detail-modal"&&Ho()}),document.getElementById("plate-modal-close")?.addEventListener("click",$r),document.getElementById("plate-drill-modal")?.addEventListener("click",a=>{a.target.id==="plate-drill-modal"&&$r()}),document.addEventListener("keydown",a=>{(a.metaKey||a.ctrlKey)&&a.key.toLowerCase()==="k"?(a.preventDefault(),Ng()):a.key==="Escape"&&(Lr(),Nr(),Ho(),$r())}),document.getElementById("auth-btn")?.addEventListener("click",async()=>{m.user?(m.accountSub="profile",ct("account")):await Is()}),document.querySelectorAll("[data-tab]").forEach(a=>{a.addEventListener("click",()=>ct(a.getAttribute("data-tab")))}),window.addEventListener("resize",()=>{Object.values(m.charts).forEach(a=>{try{a.resize()}catch{}})}),hg(async a=>{m.user=a||null,JI(m.user),td(),await Fg(),m.tab==="account"&&m.accountSub==="focus"&&ud()});let n=Eg(Og),e=Eg(Lg),t=!1;(n||e)&&(e&&(m.fupanla=e),n&&(m.latestSnapshot=n,Ko(n,!1)),document.getElementById("loading-view")?.classList.add("hidden"),Rn(),ct("intraday"),t=!0);let s=Pn().catch(()=>{}),r=sd().then(()=>{t?m.activeHistoryDate||(Qt(),Es(),Ts(),m.tab==="intraday"&&$e(),m.tab==="fupan"&&le(),m.tab==="news"&&bs(),Jo()):(document.getElementById("loading-view")?.classList.add("hidden"),Rn(),ct("intraday"),t=!0)}).catch(a=>{if(!t){let c=document.getElementById("loading-view");c&&(c.innerHTML=`<p class="up">\u52A0\u8F7D\u884C\u60C5\u5FEB\u7167\u5931\u8D25\uFF1A${f(a?.message||"\u8BF7\u7A0D\u540E\u5237\u65B0")}</p>`)}}),i=Fr().then(()=>{m.fupanla&&(t?m.activeHistoryDate||(m.tab==="intraday"?$e():m.tab==="fupan"&&document.activeElement?.id!=="fp-reason-search"?le():m.tab==="news"&&document.activeElement?.id!=="cls-feed-search"&&bs()):(document.getElementById("loading-view")?.classList.add("hidden"),Rn(),ct("intraday"),t=!0))}).catch(()=>{});t||await Promise.race([r,i,s])}window.addEventListener("DOMContentLoaded",fE);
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
