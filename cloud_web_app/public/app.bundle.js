var Xd=()=>{};var th=function(n){let e=[],t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},py=function(n){let e=[],t=0,s=0;for(;t<n.length;){let r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){let i=n[t++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){let i=n[t++],a=n[t++],c=n[t++],u=((r&7)<<18|(i&63)<<12|(a&63)<<6|c&63)-65536;e[s++]=String.fromCharCode(55296+(u>>10)),e[s++]=String.fromCharCode(56320+(u&1023))}else{let i=n[t++],a=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|a&63)}}return e.join("")},nh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){let i=n[r],a=r+1<n.length,c=a?n[r+1]:0,u=r+2<n.length,d=u?n[r+2]:0,p=i>>2,y=(i&3)<<4|c>>4,v=(c&15)<<2|d>>6,w=d&63;u||(w=64,a||(v=64)),s.push(t[p],t[y],t[v],t[w])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(th(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):py(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){let i=t[n.charAt(r++)],c=r<n.length?t[n.charAt(r)]:0;++r;let d=r<n.length?t[n.charAt(r)]:64;++r;let y=r<n.length?t[n.charAt(r)]:64;if(++r,i==null||c==null||d==null||y==null)throw new ua;let v=i<<2|c>>4;if(s.push(v),d!==64){let w=c<<4&240|d>>2;if(s.push(w),y!==64){let N=d<<6&192|y;s.push(N)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},ua=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},fy=function(n){let e=th(n);return nh.encodeByteArray(e,!0)},Ds=function(n){return fy(n).replace(/\./g,"")},Qr=function(n){try{return nh.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function sh(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var my=()=>sh().__FIREBASE_DEFAULTS__,gy=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},yy=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Qr(n[1]);return e&&JSON.parse(e)},Jr=()=>{try{return Xd()||my()||gy()||yy()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},ha=n=>{var e,t;return(t=(e=Jr())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},rh=n=>{let e=ha(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},pa=()=>{var n;return(n=Jr())===null||n===void 0?void 0:n.config},fa=n=>{var e;return(e=Jr())===null||e===void 0?void 0:e[`_${n}`]};var Wr=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}};function Pt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Yr(n){return(await fetch(n,{credentials:"include"})).ok}function ih(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},s=e||"demo-project",r=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Ds(JSON.stringify(t)),Ds(JSON.stringify(a)),""].join(".")}var Ns={};function _y(){let n={prod:[],emulator:[]};for(let e of Object.keys(Ns))Ns[e]?n.emulator.push(e):n.prod.push(e);return n}function vy(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var Zd=!1;function Xr(n,e){if(typeof window>"u"||typeof document>"u"||!Pt(window.location.host)||Ns[n]===e||Ns[n]||Zd)return;Ns[n]=e;function t(v){return`__firebase__banner__${v}`}let s="__firebase__banner",i=_y().prod.length>0;function a(){let v=document.getElementById(s);v&&v.remove()}function c(v){v.style.display="flex",v.style.background="#7faaf0",v.style.position="fixed",v.style.bottom="5px",v.style.left="5px",v.style.padding=".5em",v.style.borderRadius="5px",v.style.alignItems="center"}function u(v,w){v.setAttribute("width","24"),v.setAttribute("id",w),v.setAttribute("height","24"),v.setAttribute("viewBox","0 0 24 24"),v.setAttribute("fill","none"),v.style.marginLeft="-6px"}function d(){let v=document.createElement("span");return v.style.cursor="pointer",v.style.marginLeft="16px",v.style.fontSize="24px",v.innerHTML=" &times;",v.onclick=()=>{Zd=!0,a()},v}function p(v,w){v.setAttribute("id",w),v.innerText="Learn more",v.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",v.setAttribute("target","__blank"),v.style.paddingLeft="5px",v.style.textDecoration="underline"}function y(){let v=vy(s),w=t("text"),N=document.getElementById(w)||document.createElement("span"),P=t("learnmore"),x=document.getElementById(P)||document.createElement("a"),C=t("preprendIcon"),$=document.getElementById(C)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(v.created){let F=v.element;c(F),p(x,P);let M=d();u($,C),F.append($,N,x,M),document.body.appendChild(F)}i?(N.innerText="Preview backend disconnected.",$.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):($.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,N.innerText="Preview backend running in this workspace."),N.setAttribute("id",w)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",y):y()}function ve(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function oh(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(ve())}function by(){var n;let e=(n=Jr())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function ah(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function ch(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function lh(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function uh(){let n=ve();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function dh(){return!by()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function ma(){try{return typeof indexedDB=="object"}catch{return!1}}function hh(){return new Promise((n,e)=>{try{let t=!0,s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{var i;e(((i=r.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}var wy="FirebaseError",$e=class n extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=wy,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ht.prototype.create)}},ht=class{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){let s=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],a=i?Iy(i,s):"Error",c=`${this.serviceName}: ${a} (${r}).`;return new $e(r,c,s)}};function Iy(n,e){return n.replace(Ey,(t,s)=>{let r=e[s];return r!=null?String(r):`<${s}?>`})}var Ey=/\{\$([^}]+)}/g;function ph(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Ze(n,e){if(n===e)return!0;let t=Object.keys(n),s=Object.keys(e);for(let r of t){if(!s.includes(r))return!1;let i=n[r],a=e[r];if(eh(i)&&eh(a)){if(!Ze(i,a))return!1}else if(i!==a)return!1}for(let r of s)if(!t.includes(r))return!1;return!0}function eh(n){return n!==null&&typeof n=="object"}function Nn(n){let e=[];for(let[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Dn(n){let e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){let[r,i]=s.split("=");e[decodeURIComponent(r)]=decodeURIComponent(i)}}),e}function On(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function fh(n,e){let t=new da(n,e);return t.subscribe.bind(t)}var da=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let r;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");Ty(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:s},r.next===void 0&&(r.next=la),r.error===void 0&&(r.error=la),r.complete===void 0&&(r.complete=la);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Ty(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function la(){}var sE=14400*1e3;function he(n){return n&&n._delegate?n._delegate:n}var Ue=class{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Xt="[DEFAULT]";var ga=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let s=new Wr;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{let r=this.getOrInitializeService({instanceIdentifier:t});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let s=this.normalizeInstanceIdentifier(e?.identifier),r=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Sy(e))try{this.getOrInitializeService({instanceIdentifier:Xt})}catch{}for(let[t,s]of this.instancesDeferred.entries()){let r=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=Xt){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Xt){return this.instances.has(e)}getOptions(e=Xt){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:s,options:t});for(let[i,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(i);s===c&&a.resolve(r)}return r}onInit(e,t){var s;let r=this.normalizeInstanceIdentifier(t),i=(s=this.onInitCallbacks.get(r))!==null&&s!==void 0?s:new Set;i.add(e),this.onInitCallbacks.set(r,i);let a=this.instances.get(r);return a&&e(a,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let s=this.onInitCallbacks.get(t);if(s)for(let r of s)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:Ay(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Xt){return this.component?this.component.multipleInstances?e:Xt:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Ay(n){return n===Xt?void 0:n}function Sy(n){return n.instantiationMode==="EAGER"}var Zr=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new ga(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var Ry=[],Z;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Z||(Z={}));var xy={debug:Z.DEBUG,verbose:Z.VERBOSE,info:Z.INFO,warn:Z.WARN,error:Z.ERROR,silent:Z.SILENT},Py=Z.INFO,ky={[Z.DEBUG]:"log",[Z.VERBOSE]:"log",[Z.INFO]:"info",[Z.WARN]:"warn",[Z.ERROR]:"error"},Cy=(n,e,...t)=>{if(e<n.logLevel)return;let s=new Date().toISOString(),r=ky[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},kt=class{constructor(e){this.name=e,this._logLevel=Py,this._logHandler=Cy,this._userLogHandler=null,Ry.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Z))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?xy[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Z.DEBUG,...e),this._logHandler(this,Z.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Z.VERBOSE,...e),this._logHandler(this,Z.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Z.INFO,...e),this._logHandler(this,Z.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Z.WARN,...e),this._logHandler(this,Z.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Z.ERROR,...e),this._logHandler(this,Z.ERROR,...e)}};var Ny=(n,e)=>e.some(t=>n instanceof t),mh,gh;function Dy(){return mh||(mh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Oy(){return gh||(gh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var yh=new WeakMap,_a=new WeakMap,_h=new WeakMap,ya=new WeakMap,ba=new WeakMap;function $y(n){let e=new Promise((t,s)=>{let r=()=>{n.removeEventListener("success",i),n.removeEventListener("error",a)},i=()=>{t(et(n.result)),r()},a=()=>{s(n.error),r()};n.addEventListener("success",i),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&yh.set(t,n)}).catch(()=>{}),ba.set(e,n),e}function Ly(n){if(_a.has(n))return;let e=new Promise((t,s)=>{let r=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",a),n.removeEventListener("abort",a)},i=()=>{t(),r()},a=()=>{s(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",i),n.addEventListener("error",a),n.addEventListener("abort",a)});_a.set(n,e)}var va={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return _a.get(n);if(e==="objectStoreNames")return n.objectStoreNames||_h.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return et(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function vh(n){va=n(va)}function Vy(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let s=n.call(ei(this),e,...t);return _h.set(s,e.sort?e.sort():[e]),et(s)}:Oy().includes(n)?function(...e){return n.apply(ei(this),e),et(yh.get(this))}:function(...e){return et(n.apply(ei(this),e))}}function My(n){return typeof n=="function"?Vy(n):(n instanceof IDBTransaction&&Ly(n),Ny(n,Dy())?new Proxy(n,va):n)}function et(n){if(n instanceof IDBRequest)return $y(n);if(ya.has(n))return ya.get(n);let e=My(n);return e!==n&&(ya.set(n,e),ba.set(e,n)),e}var ei=n=>ba.get(n);function wh(n,e,{blocked:t,upgrade:s,blocking:r,terminated:i}={}){let a=indexedDB.open(n,e),c=et(a);return s&&a.addEventListener("upgradeneeded",u=>{s(et(a.result),u.oldVersion,u.newVersion,et(a.transaction),u)}),t&&a.addEventListener("blocked",u=>t(u.oldVersion,u.newVersion,u)),c.then(u=>{i&&u.addEventListener("close",()=>i()),r&&u.addEventListener("versionchange",d=>r(d.oldVersion,d.newVersion,d))}).catch(()=>{}),c}var Fy=["get","getKey","getAll","getAllKeys","count"],Uy=["put","add","delete","clear"],wa=new Map;function bh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(wa.get(e))return wa.get(e);let t=e.replace(/FromIndex$/,""),s=e!==t,r=Uy.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(r||Fy.includes(t)))return;let i=async function(a,...c){let u=this.transaction(a,r?"readwrite":"readonly"),d=u.store;return s&&(d=d.index(c.shift())),(await Promise.all([d[t](...c),r&&u.done]))[0]};return wa.set(e,i),i}vh(n=>({...n,get:(e,t,s)=>bh(e,t)||n.get(e,t,s),has:(e,t)=>!!bh(e,t)||n.has(e,t)}));var Ea=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(By(t)){let s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}};function By(n){let e=n.getComponent();return e?.type==="VERSION"}var Ta="@firebase/app",Ih="0.13.2";var pt=new kt("@firebase/app"),jy="@firebase/app-compat",qy="@firebase/analytics-compat",zy="@firebase/analytics",Hy="@firebase/app-check-compat",Gy="@firebase/app-check",Ky="@firebase/auth",Wy="@firebase/auth-compat",Qy="@firebase/database",Jy="@firebase/data-connect",Yy="@firebase/database-compat",Xy="@firebase/functions",Zy="@firebase/functions-compat",e_="@firebase/installations",t_="@firebase/installations-compat",n_="@firebase/messaging",s_="@firebase/messaging-compat",r_="@firebase/performance",i_="@firebase/performance-compat",o_="@firebase/remote-config",a_="@firebase/remote-config-compat",c_="@firebase/storage",l_="@firebase/storage-compat",u_="@firebase/firestore",d_="@firebase/ai",h_="@firebase/firestore-compat",p_="firebase",f_="11.10.0";var Aa="[DEFAULT]",m_={[Ta]:"fire-core",[jy]:"fire-core-compat",[zy]:"fire-analytics",[qy]:"fire-analytics-compat",[Gy]:"fire-app-check",[Hy]:"fire-app-check-compat",[Ky]:"fire-auth",[Wy]:"fire-auth-compat",[Qy]:"fire-rtdb",[Jy]:"fire-data-connect",[Yy]:"fire-rtdb-compat",[Xy]:"fire-fn",[Zy]:"fire-fn-compat",[e_]:"fire-iid",[t_]:"fire-iid-compat",[n_]:"fire-fcm",[s_]:"fire-fcm-compat",[r_]:"fire-perf",[i_]:"fire-perf-compat",[o_]:"fire-rc",[a_]:"fire-rc-compat",[c_]:"fire-gcs",[l_]:"fire-gcs-compat",[u_]:"fire-fst",[h_]:"fire-fst-compat",[d_]:"fire-vertex","fire-js":"fire-js",[p_]:"fire-js-all"};var ti=new Map,g_=new Map,Sa=new Map;function Eh(n,e){try{n.container.addComponent(e)}catch(t){pt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Nt(n){let e=n.name;if(Sa.has(e))return pt.debug(`There were multiple attempts to register component ${e}.`),!1;Sa.set(e,n);for(let t of ti.values())Eh(t,n);for(let t of g_.values())Eh(t,n);return!0}function $s(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Le(n){return n==null?!1:n.settings!==void 0}var y_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Ct=new ht("app","Firebase",y_);var Ra=class{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new Ue("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Ct.create("app-deleted",{appName:this._name})}};var Dt=f_;function ka(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let s=Object.assign({name:Aa,automaticDataCollectionEnabled:!0},e),r=s.name;if(typeof r!="string"||!r)throw Ct.create("bad-app-name",{appName:String(r)});if(t||(t=pa()),!t)throw Ct.create("no-options");let i=ti.get(r);if(i){if(Ze(t,i.options)&&Ze(s,i.config))return i;throw Ct.create("duplicate-app",{appName:r})}let a=new Zr(r);for(let u of Sa.values())a.addComponent(u);let c=new Ra(t,s,a);return ti.set(r,c),c}function ni(n=Aa){let e=ti.get(n);if(!e&&n===Aa&&pa())return ka();if(!e)throw Ct.create("no-app",{appName:n});return e}function We(n,e,t){var s;let r=(s=m_[n])!==null&&s!==void 0?s:n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),a=e.match(/\s|\//);if(i||a){let c=[`Unable to register library "${r}" with version "${e}":`];i&&c.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),pt.warn(c.join(" "));return}Nt(new Ue(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}var __="firebase-heartbeat-database",v_=1,Os="firebase-heartbeat-store",Ia=null;function Rh(){return Ia||(Ia=wh(__,v_,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(Os)}catch(t){console.warn(t)}}}}).catch(n=>{throw Ct.create("idb-open",{originalErrorMessage:n.message})})),Ia}async function b_(n){try{let t=(await Rh()).transaction(Os),s=await t.objectStore(Os).get(xh(n));return await t.done,s}catch(e){if(e instanceof $e)pt.warn(e.message);else{let t=Ct.create("idb-get",{originalErrorMessage:e?.message});pt.warn(t.message)}}}async function Th(n,e){try{let s=(await Rh()).transaction(Os,"readwrite");await s.objectStore(Os).put(e,xh(n)),await s.done}catch(t){if(t instanceof $e)pt.warn(t.message);else{let s=Ct.create("idb-set",{originalErrorMessage:t?.message});pt.warn(s.message)}}}function xh(n){return`${n.name}!${n.options.appId}`}var w_=1024,I_=30,xa=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Pa(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{let r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Ah();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(a=>a.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:r}),this._heartbeatsCache.heartbeats.length>I_){let a=T_(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){pt.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Ah(),{heartbeatsToSend:s,unsentEntries:r}=E_(this._heartbeatsCache.heartbeats),i=Ds(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return pt.warn(t),""}}};function Ah(){return new Date().toISOString().substring(0,10)}function E_(n,e=w_){let t=[],s=n.slice();for(let r of n){let i=t.find(a=>a.agent===r.agent);if(i){if(i.dates.push(r.date),Sh(t)>e){i.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),Sh(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}var Pa=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return ma()?hh().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await b_(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let r=await this.read();return Th(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let r=await this.read();return Th(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function Sh(n){return Ds(JSON.stringify({version:2,heartbeats:n})).length}function T_(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}function A_(n){Nt(new Ue("platform-logger",e=>new Ea(e),"PRIVATE")),Nt(new Ue("heartbeat",e=>new xa(e),"PRIVATE")),We(Ta,Ih,n),We(Ta,Ih,"esm2017"),We("fire-js","")}A_("");var S_="firebase",R_="11.10.0";We(S_,R_,"app");function si(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(n);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(n,s[r])&&(t[s[r]]=n[s[r]]);return t}function Kh(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Wh=Kh,Qh=new ht("auth","Firebase",Kh());var ui=new kt("@firebase/auth");function x_(n,...e){ui.logLevel<=Z.WARN&&ui.warn(`Auth (${Dt}): ${n}`,...e)}function ii(n,...e){ui.logLevel<=Z.ERROR&&ui.error(`Auth (${Dt}): ${n}`,...e)}function Be(n,...e){throw tc(n,...e)}function Qe(n,...e){return tc(n,...e)}function ec(n,e,t){let s=Object.assign(Object.assign({},Wh()),{[e]:t});return new ht("auth","Firebase",s).create(e,{appName:n.name})}function Zt(n){return ec(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function P_(n,e,t){let s=t;if(!(e instanceof s))throw s.name!==e.constructor.name&&Be(n,"argument-error"),ec(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function tc(n,...e){if(typeof n!="string"){let t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return Qh.create(n,...e)}function j(n,e,...t){if(!n)throw tc(e,...t)}function tt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw ii(e),new Error(e)}function mt(n,e){n||tt(e)}function La(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function k_(){return Ph()==="http:"||Ph()==="https:"}function Ph(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function C_(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(k_()||ch()||"connection"in navigator)?navigator.onLine:!0}function N_(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var en=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,mt(t>e,"Short delay should be less than long delay!"),this.isMobile=oh()||lh()}get(){return C_()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function nc(n,e){mt(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var di=class{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;tt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;tt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;tt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var D_={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var O_=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],$_=new en(3e4,6e4);function be(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Pe(n,e,t,s,r={}){return Jh(n,r,async()=>{let i={},a={};s&&(e==="GET"?a=s:i={body:JSON.stringify(s)});let c=Nn(Object.assign({key:n.config.apiKey},a)).slice(1),u=await n._getAdditionalHeaders();u["Content-Type"]="application/json",n.languageCode&&(u["X-Firebase-Locale"]=n.languageCode);let d=Object.assign({method:e,headers:u},i);return ah()||(d.referrerPolicy="no-referrer"),n.emulatorConfig&&Pt(n.emulatorConfig.host)&&(d.credentials="include"),di.fetch()(await Yh(n,n.config.apiHost,t,c),d)})}async function Jh(n,e,t){n._canInitEmulator=!1;let s=Object.assign(Object.assign({},D_),e);try{let r=new Va(n),i=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();let a=await i.json();if("needConfirmation"in a)throw Vs(n,"account-exists-with-different-credential",a);if(i.ok&&!("errorMessage"in a))return a;{let c=i.ok?a.errorMessage:a.error.message,[u,d]=c.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw Vs(n,"credential-already-in-use",a);if(u==="EMAIL_EXISTS")throw Vs(n,"email-already-in-use",a);if(u==="USER_DISABLED")throw Vs(n,"user-disabled",a);let p=s[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw ec(n,p,d);Be(n,p)}}catch(r){if(r instanceof $e)throw r;Be(n,"network-request-failed",{message:String(r)})}}async function an(n,e,t,s,r={}){let i=await Pe(n,e,t,s,r);return"mfaPendingCredential"in i&&Be(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function Yh(n,e,t,s){let r=`${e}${t}?${s}`,i=n,a=i.config.emulator?nc(n.config,r):`${n.config.apiScheme}://${r}`;return O_.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(a).toString():a}function L_(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Va=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(Qe(this.auth,"network-request-failed")),$_.get())})}};function Vs(n,e,t){let s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);let r=Qe(n,e,s);return r.customData._tokenResponse=t,r}function kh(n){return n!==void 0&&n.enterprise!==void 0}var hi=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return L_(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function Xh(n,e){return Pe(n,"GET","/v2/recaptchaConfig",be(n,e))}async function V_(n,e){return Pe(n,"POST","/v1/accounts:delete",e)}async function pi(n,e){return Pe(n,"POST","/v1/accounts:lookup",e)}function Ms(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Zh(n,e=!1){let t=he(n),s=await t.getIdToken(e),r=sc(s);j(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");let i=typeof r.firebase=="object"?r.firebase:void 0,a=i?.sign_in_provider;return{claims:r,token:s,authTime:Ms(Ca(r.auth_time)),issuedAtTime:Ms(Ca(r.iat)),expirationTime:Ms(Ca(r.exp)),signInProvider:a||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Ca(n){return Number(n)*1e3}function sc(n){let[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return ii("JWT malformed, contained fewer than 3 sections"),null;try{let r=Qr(t);return r?JSON.parse(r):(ii("Failed to decode base64 JWT payload"),null)}catch(r){return ii("Caught error parsing JWT payload as JSON",r?.toString()),null}}function Ch(n){let e=sc(n);return j(e,"internal-error"),j(typeof e.exp<"u","internal-error"),j(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function js(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof $e&&M_(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function M_({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var Ma=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;let r=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var qs=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ms(this.lastLoginAt),this.creationTime=Ms(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function fi(n){var e;let t=n.auth,s=await n.getIdToken(),r=await js(n,pi(t,{idToken:s}));j(r?.users.length,t,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let a=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?tp(i.providerUserInfo):[],c=F_(n.providerData,a),u=n.isAnonymous,d=!(n.email&&i.passwordHash)&&!c?.length,p=u?d:!1,y={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new qs(i.createdAt,i.lastLoginAt),isAnonymous:p};Object.assign(n,y)}async function ep(n){let e=he(n);await fi(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function F_(n,e){return[...n.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function tp(n){return n.map(e=>{var{providerId:t}=e,s=si(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}async function U_(n,e){let t=await Jh(n,{},async()=>{let s=Nn({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=n.config,a=await Yh(n,r,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let u={method:"POST",headers:c,body:s};return n.emulatorConfig&&Pt(n.emulatorConfig.host)&&(u.credentials="include"),di.fetch()(a,u)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function B_(n,e){return Pe(n,"POST","/v2/accounts:revokeToken",be(n,e))}var Fs=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){j(e.idToken,"internal-error"),j(typeof e.idToken<"u","internal-error"),j(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Ch(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){j(e.length!==0,"internal-error");let t=Ch(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(j(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:s,refreshToken:r,expiresIn:i}=await U_(e,t);this.updateTokensAndExpiration(s,r,Number(i))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){let{refreshToken:s,accessToken:r,expirationTime:i}=t,a=new n;return s&&(j(typeof s=="string","internal-error",{appName:e}),a.refreshToken=s),r&&(j(typeof r=="string","internal-error",{appName:e}),a.accessToken=r),i&&(j(typeof i=="number","internal-error",{appName:e}),a.expirationTime=i),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return tt("not implemented")}};function Ot(n,e){j(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var $t=class n{constructor(e){var{uid:t,auth:s,stsTokenManager:r}=e,i=si(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Ma(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new qs(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await js(this,this.stsTokenManager.getToken(this.auth,e));return j(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Zh(this,e)}reload(){return ep(this)}_assign(e){this!==e&&(j(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){j(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await fi(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Le(this.auth.app))return Promise.reject(Zt(this.auth));let e=await this.getIdToken();return await js(this,V_(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,r,i,a,c,u,d,p;let y=(s=t.displayName)!==null&&s!==void 0?s:void 0,v=(r=t.email)!==null&&r!==void 0?r:void 0,w=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,N=(a=t.photoURL)!==null&&a!==void 0?a:void 0,P=(c=t.tenantId)!==null&&c!==void 0?c:void 0,x=(u=t._redirectEventId)!==null&&u!==void 0?u:void 0,C=(d=t.createdAt)!==null&&d!==void 0?d:void 0,$=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:F,emailVerified:M,isAnonymous:W,providerData:K,stsTokenManager:T}=t;j(F&&T,e,"internal-error");let m=Fs.fromJSON(this.name,T);j(typeof F=="string",e,"internal-error"),Ot(y,e.name),Ot(v,e.name),j(typeof M=="boolean",e,"internal-error"),j(typeof W=="boolean",e,"internal-error"),Ot(w,e.name),Ot(N,e.name),Ot(P,e.name),Ot(x,e.name),Ot(C,e.name),Ot($,e.name);let b=new n({uid:F,auth:e,email:v,emailVerified:M,displayName:y,isAnonymous:W,photoURL:N,phoneNumber:w,tenantId:P,stsTokenManager:m,createdAt:C,lastLoginAt:$});return K&&Array.isArray(K)&&(b.providerData=K.map(E=>Object.assign({},E))),x&&(b._redirectEventId=x),b}static async _fromIdTokenResponse(e,t,s=!1){let r=new Fs;r.updateFromServerResponse(t);let i=new n({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await fi(i),i}static async _fromGetAccountInfoResponse(e,t,s){let r=t.users[0];j(r.localId!==void 0,"internal-error");let i=r.providerUserInfo!==void 0?tp(r.providerUserInfo):[],a=!(r.email&&r.passwordHash)&&!i?.length,c=new Fs;c.updateFromIdToken(s);let u=new n({uid:r.localId,auth:e,stsTokenManager:c,isAnonymous:a}),d={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new qs(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!i?.length};return Object.assign(u,d),u}};var Nh=new Map;function ft(n){mt(n instanceof Function,"Expected a class definition");let e=Nh.get(n);return e?(mt(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Nh.set(n,e),e)}var mi=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};mi.type="NONE";var Fa=mi;function oi(n,e,t){return`firebase:${n}:${e}:${t}`}var gi=class n{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;let{config:r,name:i}=this.auth;this.fullUserKey=oi(this.userKey,r.apiKey,i),this.fullPersistenceKey=oi("persistence",r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await pi(this.auth,{idToken:e}).catch(()=>{});return t?$t._fromGetAccountInfoResponse(this.auth,t,e):null}return $t._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new n(ft(Fa),e,s);let r=(await Promise.all(t.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d),i=r[0]||ft(Fa),a=oi(s,e.config.apiKey,e.name),c=null;for(let d of t)try{let p=await d._get(a);if(p){let y;if(typeof p=="string"){let v=await pi(e,{idToken:p}).catch(()=>{});if(!v)break;y=await $t._fromGetAccountInfoResponse(e,v,p)}else y=$t._fromJSON(e,p);d!==i&&(c=y),i=d;break}}catch{}let u=r.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!u.length?new n(i,e,s):(i=u[0],c&&await i._set(a,c.toJSON()),await Promise.all(t.map(async d=>{if(d!==i)try{await d._remove(a)}catch{}})),new n(i,e,s))}};function Dh(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(ip(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(np(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(ap(e))return"Blackberry";if(cp(e))return"Webos";if(sp(e))return"Safari";if((e.includes("chrome/")||rp(e))&&!e.includes("edge/"))return"Chrome";if(op(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if(s?.length===2)return s[1]}return"Other"}function np(n=ve()){return/firefox\//i.test(n)}function sp(n=ve()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function rp(n=ve()){return/crios\//i.test(n)}function ip(n=ve()){return/iemobile/i.test(n)}function op(n=ve()){return/android/i.test(n)}function ap(n=ve()){return/blackberry/i.test(n)}function cp(n=ve()){return/webos/i.test(n)}function rc(n=ve()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function j_(n=ve()){var e;return rc(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function q_(){return uh()&&document.documentMode===10}function lp(n=ve()){return rc(n)||op(n)||cp(n)||ap(n)||/windows phone/i.test(n)||ip(n)}function up(n,e=[]){let t;switch(n){case"Browser":t=Dh(ve());break;case"Worker":t=`${Dh(ve())}-${n}`;break;default:t=n}let s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Dt}/${s}`}var Ua=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let s=i=>new Promise((a,c)=>{try{let u=e(i);a(u)}catch(u){c(u)}});s.onAbort=t,this.queue.push(s);let r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(let r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}};async function z_(n,e={}){return Pe(n,"GET","/v2/passwordPolicy",be(n,e))}var H_=6,Ba=class{constructor(e){var t,s,r,i;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:H_,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(r=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&r!==void 0?r:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,r,i,a,c;let u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(t=u.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),u.isValid&&(u.isValid=(s=u.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(r=u.containsLowercaseLetter)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsUppercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(a=u.containsNumericCharacter)!==null&&a!==void 0?a:!0),u.isValid&&(u.isValid=(c=u.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),u}validatePasswordLengthOptions(e,t){let s=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let r=0;r<e.length;r++)s=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};var ja=class{constructor(e,t,s,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new yi(this),this.idTokenSubscription=new yi(this),this.beforeStateQueue=new Ua(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Qh,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ft(t)),this._initializationPromise=this.queue(async()=>{var s,r,i;if(!this._deleted&&(this.persistenceManager=await gi.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await pi(this,{idToken:e}),s=await $t._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Le(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}let s=await this.assertedPersistence.getCurrentUser(),r=s,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=r?._redirectEventId,u=await this.tryRedirectSignIn(e);(!a||a===c)&&u?.user&&(r=u.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(a){r=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return j(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await fi(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=N_()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Le(this.app))return Promise.reject(Zt(this));let t=e?he(e):null;return t&&j(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&j(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Le(this.app)?Promise.reject(Zt(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Le(this.app)?Promise.reject(Zt(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ft(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await z_(this),t=new Ba(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ht("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await B_(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&ft(e)||this._popupRedirectResolver;j(t,this,"argument-error"),this.redirectPersistenceManager=await gi.create(this,[ft(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,r){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(j(c,this,"internal-error"),c.then(()=>{a||i(this.currentUser)}),typeof t=="function"){let u=e.addObserver(t,s,r);return()=>{a=!0,u()}}else{let u=e.addObserver(t);return()=>{a=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return j(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=up(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);let r=await this._getAppCheckToken();return r&&(t["X-Firebase-AppCheck"]=r),t}async _getAppCheckToken(){var e;if(Le(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&x_(`Error while retrieving App Check token: ${t.error}`),t?.token}};function cn(n){return he(n)}var yi=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=fh(t=>this.observer=t)}get next(){return j(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var $i={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function G_(n){$i=n}function dp(n){return $i.loadJS(n)}function K_(){return $i.recaptchaEnterpriseScript}function W_(){return $i.gapiScript}function hp(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var qa=class{constructor(){this.enterprise=new za}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},za=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var Q_="recaptcha-enterprise",Us="NO_RECAPTCHA",_i=class{constructor(e){this.type=Q_,this.auth=cn(e)}async verify(e="verify",t=!1){async function s(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(a,c)=>{Xh(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let d=new hi(u);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,a(d.siteKey)}}).catch(u=>{c(u)})})}function r(i,a,c){let u=window.grecaptcha;kh(u)?u.enterprise.ready(()=>{u.enterprise.execute(i,{action:e}).then(d=>{a(d)}).catch(()=>{a(Us)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new qa().execute("siteKey",{action:"verify"}):new Promise((i,a)=>{s(this.auth).then(c=>{if(!t&&kh(window.grecaptcha))r(c,i,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let u=K_();u.length!==0&&(u+=c),dp(u).then(()=>{r(c,i,a)}).catch(d=>{a(d)})}}).catch(c=>{a(c)})})}};async function Ls(n,e,t,s=!1,r=!1){let i=new _i(n),a;if(r)a=Us;else try{a=await i.verify(t)}catch{a=await i.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let u=c.phoneEnrollmentInfo.phoneNumber,d=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:u,recaptchaToken:d,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let u=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return s?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Bs(n,e,t,s,r){var i,a;if(r==="EMAIL_PASSWORD_PROVIDER")if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await Ls(n,e,t,t==="getOobCode");return s(n,c)}else return s(n,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let u=await Ls(n,e,t,t==="getOobCode");return s(n,u)}else return Promise.reject(c)});else if(r==="PHONE_PROVIDER")if(!((a=n._getRecaptchaConfig())===null||a===void 0)&&a.isProviderEnabled("PHONE_PROVIDER")){let c=await Ls(n,e,t);return s(n,c).catch(async u=>{var d;if(((d=n._getRecaptchaConfig())===null||d===void 0?void 0:d.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(u.code==="auth/missing-recaptcha-token"||u.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let p=await Ls(n,e,t,!1,!0);return s(n,p)}return Promise.reject(u)})}else{let c=await Ls(n,e,t,!1,!0);return s(n,c)}else return Promise.reject(r+" provider is not supported.")}async function J_(n){let e=cn(n),t=await Xh(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),s=new hi(t);e.tenantId==null?e._agentRecaptchaConfig=s:e._tenantRecaptchaConfigs[e.tenantId]=s,s.isAnyProviderEnabled()&&new _i(e).verify()}function pp(n,e){let t=$s(n,"auth");if(t.isInitialized()){let r=t.getImmediate(),i=t.getOptions();if(Ze(i,e??{}))return r;Be(r,"already-initialized")}return t.initialize({options:e})}function Y_(n,e){let t=e?.persistence||[],s=(Array.isArray(t)?t:[t]).map(ft);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e?.popupRedirectResolver)}function fp(n,e,t){let s=cn(n);j(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");let r=!!t?.disableWarnings,i=mp(e),{host:a,port:c}=X_(e),u=c===null?"":`:${c}`,d={url:`${i}//${a}${u}/`},p=Object.freeze({host:a,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!s._canInitEmulator){j(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),j(Ze(d,s.config.emulator)&&Ze(p,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=d,s.emulatorConfig=p,s.settings.appVerificationDisabledForTesting=!0,Pt(a)?(Yr(`${i}//${a}${u}`),Xr("Auth",!0)):r||Z_()}function mp(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function X_(n){let e=mp(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let s=t[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){let i=r[1];return{host:i,port:Oh(s.substr(i.length+1))}}else{let[i,a]=s.split(":");return{host:i,port:Oh(a)}}}function Oh(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function Z_(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var tn=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return tt("not implemented")}_getIdTokenResponse(e){return tt("not implemented")}_linkToIdToken(e,t){return tt("not implemented")}_getReauthenticationResolver(e){return tt("not implemented")}};async function ev(n,e){return Pe(n,"POST","/v1/accounts:signUp",e)}async function tv(n,e){return an(n,"POST","/v1/accounts:signInWithPassword",be(n,e))}async function nv(n,e){return an(n,"POST","/v1/accounts:signInWithEmailLink",be(n,e))}async function sv(n,e){return an(n,"POST","/v1/accounts:signInWithEmailLink",be(n,e))}var zs=class n extends tn{constructor(e,t,s,r=null){super("password",s),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new n(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Bs(e,t,"signInWithPassword",tv,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return nv(e,{email:this._email,oobCode:this._password});default:Be(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Bs(e,s,"signUpPassword",ev,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return sv(e,{idToken:t,email:this._email,oobCode:this._password});default:Be(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function $n(n,e){return an(n,"POST","/v1/accounts:signInWithIdp",be(n,e))}var rv="http://localhost",nn=class n extends tn{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Be("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r}=t,i=si(t,["providerId","signInMethod"]);if(!s||!r)return null;let a=new n(s,r);return a.idToken=i.idToken||void 0,a.accessToken=i.accessToken||void 0,a.secret=i.secret,a.nonce=i.nonce,a.pendingToken=i.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return $n(e,t)}_linkToIdToken(e,t){let s=this.buildRequest();return s.idToken=t,$n(e,s)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,$n(e,t)}buildRequest(){let e={requestUri:rv,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Nn(t)}return e}};async function $h(n,e){return Pe(n,"POST","/v1/accounts:sendVerificationCode",be(n,e))}async function iv(n,e){return an(n,"POST","/v1/accounts:signInWithPhoneNumber",be(n,e))}async function ov(n,e){let t=await an(n,"POST","/v1/accounts:signInWithPhoneNumber",be(n,e));if(t.temporaryProof)throw Vs(n,"account-exists-with-different-credential",t);return t}var av={USER_NOT_FOUND:"user-not-found"};async function cv(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return an(n,"POST","/v1/accounts:signInWithPhoneNumber",be(n,t),av)}var Hs=class n extends tn{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return iv(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return ov(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return cv(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:s,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:s,code:r}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:s,phoneNumber:r,temporaryProof:i}=e;return!s&&!t&&!r&&!i?null:new n({verificationId:t,verificationCode:s,phoneNumber:r,temporaryProof:i})}};function lv(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function uv(n){let e=Dn(On(n)).link,t=e?Dn(On(e)).deep_link_id:null,s=Dn(On(n)).deep_link_id;return(s?Dn(On(s)).link:null)||s||t||e||n}var vi=class n{constructor(e){var t,s,r,i,a,c;let u=Dn(On(e)),d=(t=u.apiKey)!==null&&t!==void 0?t:null,p=(s=u.oobCode)!==null&&s!==void 0?s:null,y=lv((r=u.mode)!==null&&r!==void 0?r:null);j(d&&p&&y,"argument-error"),this.apiKey=d,this.operation=y,this.code=p,this.continueUrl=(i=u.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(a=u.lang)!==null&&a!==void 0?a:null,this.tenantId=(c=u.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=uv(e);try{return new n(t)}catch{return null}}};var Ln=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return zs._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let s=vi.parseLink(t);return j(s,"argument-error"),zs._fromEmailAndCode(e,s.code,s.tenantId)}};Ln.PROVIDER_ID="password";Ln.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Ln.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var Gs=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var sn=class extends Gs{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var Ks=class n extends sn{constructor(){super("facebook.com")}static credential(e){return nn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ks.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ks.PROVIDER_ID="facebook.com";var rn=class n extends sn{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return nn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return n.credential(t,s)}catch{return null}}};rn.GOOGLE_SIGN_IN_METHOD="google.com";rn.PROVIDER_ID="google.com";var Ws=class n extends sn{constructor(){super("github.com")}static credential(e){return nn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};Ws.GITHUB_SIGN_IN_METHOD="github.com";Ws.PROVIDER_ID="github.com";var Qs=class n extends sn{constructor(){super("twitter.com")}static credential(e,t){return nn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return n.credential(t,s)}catch{return null}}};Qs.TWITTER_SIGN_IN_METHOD="twitter.com";Qs.PROVIDER_ID="twitter.com";var Js=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,r=!1){let i=await $t._fromIdTokenResponse(e,s,r),a=Lh(s);return new n({user:i,providerId:a,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);let r=Lh(s);return new n({user:e,providerId:r,_tokenResponse:s,operationType:t})}};function Lh(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var Ha=class n extends $e{constructor(e,t,s,r){var i;super(t.code,t.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,r){return new n(e,t,s,r)}};function gp(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Ha._fromErrorAndOperation(n,i,e,s):i})}async function dv(n,e,t=!1){let s=await js(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return Js._forOperation(n,"link",s)}async function hv(n,e,t=!1){let{auth:s}=n;if(Le(s.app))return Promise.reject(Zt(s));let r="reauthenticate";try{let i=await js(n,gp(s,r,e,n),t);j(i.idToken,s,"internal-error");let a=sc(i.idToken);j(a,s,"internal-error");let{sub:c}=a;return j(n.uid===c,s,"user-mismatch"),Js._forOperation(n,r,i)}catch(i){throw i?.code==="auth/user-not-found"&&Be(s,"user-mismatch"),i}}async function pv(n,e,t=!1){if(Le(n.app))return Promise.reject(Zt(n));let s="signIn",r=await gp(n,s,e),i=await Js._fromIdTokenResponse(n,s,r);return t||await n._updateCurrentUser(i.user),i}function yp(n,e,t,s){return he(n).onIdTokenChanged(e,t,s)}function _p(n,e,t){return he(n).beforeAuthStateChanged(e,t)}function ic(n,e,t,s){return he(n).onAuthStateChanged(e,t,s)}function oc(n){return he(n).signOut()}function Vh(n,e){return Pe(n,"POST","/v2/accounts/mfaEnrollment:start",be(n,e))}function fv(n,e){return Pe(n,"POST","/v2/accounts/mfaEnrollment:finalize",be(n,e))}function mv(n,e){return Pe(n,"POST","/v2/accounts/mfaEnrollment:start",be(n,e))}function gv(n,e){return Pe(n,"POST","/v2/accounts/mfaEnrollment:finalize",be(n,e))}var bi="__sak";var wi=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(bi,"1"),this.storage.removeItem(bi),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var yv=1e3,_v=10,Ii=class extends wi{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=lp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let s=this.storage.getItem(t),r=this.localCache[t];s!==r&&e(t,r,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,u)=>{this.notifyListeners(a,u)});return}let s=e.key;t?this.detachListener():this.stopPolling();let r=()=>{let a=this.storage.getItem(s);!t&&this.localCache[s]===a||this.notifyListeners(s,a)},i=this.storage.getItem(s);q_()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,_v):r()}notifyListeners(e,t){this.localCache[e]=t;let s=this.listeners[e];if(s)for(let r of Array.from(s))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},yv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Ii.type="LOCAL";var vp=Ii;var vv=1e3;function Na(n){var e,t;let s=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),r=RegExp(`${s}=([^;]+)`);return(t=(e=document.cookie.match(r))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function Da(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var Ga=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Da(e);if(window.cookieStore){let s=await window.cookieStore.get(t);return s?.value}return Na(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let s=Da(e);document.cookie=`${s}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let s=Da(e);if(window.cookieStore){let c=(d=>{let p=d.changed.find(v=>v.name===s);p&&t(p.value),d.deleted.find(v=>v.name===s)&&t(null)}),u=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,u),window.cookieStore.addEventListener("change",c)}let r=Na(s),i=setInterval(()=>{let c=Na(s);c!==r&&(t(c),r=c)},vv),a=()=>clearInterval(i);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let s=this.listenerUnsubscribes.get(t);s&&(s(),this.listenerUnsubscribes.delete(t))}};Ga.type="COOKIE";var Ei=class extends wi{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Ei.type="SESSION";var ac=Ei;function bv(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Ti=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;let s=new n(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:s,eventType:r,data:i}=t.data,a=this.handlersMap[r];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:r});let c=Array.from(a).map(async d=>d(t.origin,i)),u=await bv(c);t.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:u})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Ti.receivers=[];function cc(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}var Ka=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){let r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,a;return new Promise((c,u)=>{let d=cc("",20);r.port1.start();let p=setTimeout(()=>{u(new Error("unsupported_event"))},s);a={messageChannel:r,onMessage(y){let v=y;if(v.data.eventId===d)switch(v.data.status){case"ack":clearTimeout(p),i=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(v.data.response);break;default:clearTimeout(p),clearTimeout(i),u(new Error("invalid_response"));break}}},this.handlers.add(a),r.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:d,data:t},[r.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function nt(){return window}function wv(n){nt().location.href=n}function bp(){return typeof nt().WorkerGlobalScope<"u"&&typeof nt().importScripts=="function"}async function Iv(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Ev(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Tv(){return bp()?self:null}var wp="firebaseLocalStorageDb",Av=1,Ai="firebaseLocalStorage",Ip="fbase_key",on=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Li(n,e){return n.transaction([Ai],e?"readwrite":"readonly").objectStore(Ai)}function Sv(){let n=indexedDB.deleteDatabase(wp);return new on(n).toPromise()}function Wa(){let n=indexedDB.open(wp,Av);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let s=n.result;try{s.createObjectStore(Ai,{keyPath:Ip})}catch(r){t(r)}}),n.addEventListener("success",async()=>{let s=n.result;s.objectStoreNames.contains(Ai)?e(s):(s.close(),await Sv(),e(await Wa()))})})}async function Mh(n,e,t){let s=Li(n,!0).put({[Ip]:e,value:t});return new on(s).toPromise()}async function Rv(n,e){let t=Li(n,!1).get(e),s=await new on(t).toPromise();return s===void 0?null:s.value}function Fh(n,e){let t=Li(n,!0).delete(e);return new on(t).toPromise()}var xv=800,Pv=3,Si=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Wa(),this.db)}async _withRetries(e){let t=0;for(;;)try{let s=await this._openDb();return await e(s)}catch(s){if(t++>Pv)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return bp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ti._getInstance(Tv()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Iv(),!this.activeServiceWorker)return;this.sender=new Ka(this.activeServiceWorker);let s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Ev()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await Wa();return await Mh(e,bi,"1"),await Fh(e,bi),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>Mh(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(s=>Rv(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>Fh(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(r=>{let i=Li(r,!1).getAll();return new on(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],s=new Set;if(e.length!==0)for(let{fbase_key:r,value:i}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(let r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),t.push(r));return t}notifyListeners(e,t){this.localCache[e]=t;let s=this.listeners[e];if(s)for(let r of Array.from(s))r(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),xv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Si.type="LOCAL";var Ep=Si;function Uh(n,e){return Pe(n,"POST","/v2/accounts/mfaSignIn:start",be(n,e))}function kv(n,e){return Pe(n,"POST","/v2/accounts/mfaSignIn:finalize",be(n,e))}function Cv(n,e){return Pe(n,"POST","/v2/accounts/mfaSignIn:finalize",be(n,e))}var CE=hp("rcb"),NE=new en(3e4,6e4);var ai="recaptcha";async function Nv(n,e,t){var s;if(!n._getRecaptchaConfig())try{await J_(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){j(i.type==="enroll",n,"internal-error");let a={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Bs(n,a,"mfaSmsEnrollment",async(p,y)=>{if(y.phoneEnrollmentInfo.captchaResponse===Us){j(t?.type===ai,p,"argument-error");let v=await Oa(p,y,t);return Vh(p,v)}return Vh(p,y)},"PHONE_PROVIDER").catch(p=>Promise.reject(p))).phoneSessionInfo.sessionInfo}else{j(i.type==="signin",n,"internal-error");let a=((s=r.multiFactorHint)===null||s===void 0?void 0:s.uid)||r.multiFactorUid;j(a,n,"missing-multi-factor-info");let c={mfaPendingCredential:i.credential,mfaEnrollmentId:a,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Bs(n,c,"mfaSmsSignIn",async(y,v)=>{if(v.phoneSignInInfo.captchaResponse===Us){j(t?.type===ai,y,"argument-error");let w=await Oa(y,v,t);return Uh(y,w)}return Uh(y,v)},"PHONE_PROVIDER").catch(y=>Promise.reject(y))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Bs(n,i,"sendVerificationCode",async(d,p)=>{if(p.captchaResponse===Us){j(t?.type===ai,d,"argument-error");let y=await Oa(d,p,t);return $h(d,y)}return $h(d,p)},"PHONE_PROVIDER").catch(d=>Promise.reject(d))).sessionInfo}}finally{t?._reset()}}async function Oa(n,e,t){j(t.type===ai,n,"argument-error");let s=await t.verify();j(typeof s=="string",n,"argument-error");let r=Object.assign({},e);if("phoneEnrollmentInfo"in r){let i=r.phoneEnrollmentInfo.phoneNumber,a=r.phoneEnrollmentInfo.captchaResponse,c=r.phoneEnrollmentInfo.clientType,u=r.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(r,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:s,captchaResponse:a,clientType:c,recaptchaVersion:u}}),r}else if("phoneSignInInfo"in r){let i=r.phoneSignInInfo.captchaResponse,a=r.phoneSignInInfo.clientType,c=r.phoneSignInInfo.recaptchaVersion;return Object.assign(r,{phoneSignInInfo:{recaptchaToken:s,captchaResponse:i,clientType:a,recaptchaVersion:c}}),r}else return Object.assign(r,{recaptchaToken:s}),r}var Ys=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=cn(e)}verifyPhoneNumber(e,t){return Nv(this.auth,e,he(t))}static credential(e,t){return Hs._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:s}=e;return t&&s?Hs._fromTokenResponse(t,s):null}};Ys.PROVIDER_ID="phone";Ys.PHONE_SIGN_IN_METHOD="phone";function Tp(n,e){return e?ft(e):(j(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}var Xs=class extends tn{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return $n(e,this._buildIdpRequest())}_linkToIdToken(e,t){return $n(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return $n(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function Dv(n){return pv(n.auth,new Xs(n),n.bypassAuthState)}function Ov(n){let{auth:e,user:t}=n;return j(t,e,"internal-error"),hv(t,new Xs(n),n.bypassAuthState)}async function $v(n){let{auth:e,user:t}=n;return j(t,e,"internal-error"),dv(t,new Xs(n),n.bypassAuthState)}var Ri=class{constructor(e,t,s,r,i=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:s,postBody:r,tenantId:i,error:a,type:c}=e;if(a){this.reject(a);return}let u={auth:this.auth,requestUri:t,sessionId:s,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Dv;case"linkViaPopup":case"linkViaRedirect":return $v;case"reauthViaPopup":case"reauthViaRedirect":return Ov;default:Be(this.auth,"internal-error")}}resolve(e){mt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){mt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var Lv=new en(2e3,1e4);async function lc(n,e,t){if(Le(n.app))return Promise.reject(Qe(n,"operation-not-supported-in-this-environment"));let s=cn(n);P_(n,e,Gs);let r=Tp(s,t);return new xi(s,"signInViaPopup",e,r).executeNotNull()}var xi=class n extends Ri{constructor(e,t,s,r,i){super(e,t,r,i),this.provider=s,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return j(e,this.auth,"internal-error"),e}async onExecution(){mt(this.filter.length===1,"Popup operations only handle one event");let e=cc();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Qe(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Qe(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Qe(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Lv.get())};e()}};xi.currentPopupAction=null;var Vv="pendingRedirect",ci=new Map,Qa=class extends Ri{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=ci.get(this.auth._key());if(!e){try{let s=await Mv(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}ci.set(this.auth._key(),e)}return this.bypassAuthState||ci.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function Mv(n,e){let t=Bv(e),s=Uv(n);if(!await s._isAvailable())return!1;let r=await s._get(t)==="true";return await s._remove(t),r}function Fv(n,e){ci.set(n._key(),e)}function Uv(n){return ft(n._redirectPersistence)}function Bv(n){return oi(Vv,n.config.apiKey,n.name)}async function jv(n,e,t=!1){if(Le(n.app))return Promise.reject(Zt(n));let s=cn(n),r=Tp(s,e),a=await new Qa(s,r,t).execute();return a&&!t&&(delete a.user._redirectEventId,await s._persistUserIfCurrent(a.user),await s._setRedirectUser(null,e)),a}var qv=600*1e3,Ja=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!zv(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!Ap(e)){let r=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(Qe(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=qv&&this.cachedEventUids.clear(),this.cachedEventUids.has(Bh(e))}saveEventToCache(e){this.cachedEventUids.add(Bh(e)),this.lastProcessedEventTime=Date.now()}};function Bh(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Ap({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function zv(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Ap(n);default:return!1}}async function Hv(n,e={}){return Pe(n,"GET","/v1/projects",e)}var Gv=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Kv=/^https?/;async function Wv(n){if(n.config.emulator)return;let{authorizedDomains:e}=await Hv(n);for(let t of e)try{if(Qv(t))return}catch{}Be(n,"unauthorized-domain")}function Qv(n){let e=La(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){let a=new URL(n);return a.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===s}if(!Kv.test(t))return!1;if(Gv.test(n))return s===n;let r=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}var Jv=new en(3e4,6e4);function jh(){let n=nt().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Yv(n){return new Promise((e,t)=>{var s,r,i;function a(){jh(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{jh(),t(Qe(n,"network-request-failed"))},timeout:Jv.get()})}if(!((r=(s=nt().gapi)===null||s===void 0?void 0:s.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((i=nt().gapi)===null||i===void 0)&&i.load)a();else{let c=hp("iframefcb");return nt()[c]=()=>{gapi.load?a():t(Qe(n,"network-request-failed"))},dp(`${W_()}?onload=${c}`).catch(u=>t(u))}}).catch(e=>{throw li=null,e})}var li=null;function Xv(n){return li=li||Yv(n),li}var Zv=new en(5e3,15e3),eb="__/auth/iframe",tb="emulator/auth/iframe",nb={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},sb=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function rb(n){let e=n.config;j(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?nc(e,tb):`https://${n.config.authDomain}/${eb}`,s={apiKey:e.apiKey,appName:n.name,v:Dt},r=sb.get(n.config.apiHost);r&&(s.eid=r);let i=n._getFrameworks();return i.length&&(s.fw=i.join(",")),`${t}?${Nn(s).slice(1)}`}async function ib(n){let e=await Xv(n),t=nt().gapi;return j(t,n,"internal-error"),e.open({where:document.body,url:rb(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:nb,dontclear:!0},s=>new Promise(async(r,i)=>{await s.restyle({setHideOnLeave:!1});let a=Qe(n,"network-request-failed"),c=nt().setTimeout(()=>{i(a)},Zv.get());function u(){nt().clearTimeout(c),r(s)}s.ping(u).then(u,()=>{i(a)})}))}var ob={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},ab=500,cb=600,lb="_blank",ub="http://localhost",Pi=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function db(n,e,t,s=ab,r=cb){let i=Math.max((window.screen.availHeight-r)/2,0).toString(),a=Math.max((window.screen.availWidth-s)/2,0).toString(),c="",u=Object.assign(Object.assign({},ob),{width:s.toString(),height:r.toString(),top:i,left:a}),d=ve().toLowerCase();t&&(c=rp(d)?lb:t),np(d)&&(e=e||ub,u.scrollbars="yes");let p=Object.entries(u).reduce((v,[w,N])=>`${v}${w}=${N},`,"");if(j_(d)&&c!=="_self")return hb(e||"",c),new Pi(null);let y=window.open(e||"",c,p);j(y,n,"popup-blocked");try{y.focus()}catch{}return new Pi(y)}function hb(n,e){let t=document.createElement("a");t.href=n,t.target=e;let s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}var pb="__/auth/handler",fb="emulator/auth/handler",mb=encodeURIComponent("fac");async function qh(n,e,t,s,r,i){j(n.config.authDomain,n,"auth-domain-config-required"),j(n.config.apiKey,n,"invalid-api-key");let a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:Dt,eventId:r};if(e instanceof Gs){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",ph(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[p,y]of Object.entries(i||{}))a[p]=y}if(e instanceof sn){let p=e.getScopes().filter(y=>y!=="");p.length>0&&(a.scopes=p.join(","))}n.tenantId&&(a.tid=n.tenantId);let c=a;for(let p of Object.keys(c))c[p]===void 0&&delete c[p];let u=await n._getAppCheckToken(),d=u?`#${mb}=${encodeURIComponent(u)}`:"";return`${gb(n)}?${Nn(c).slice(1)}${d}`}function gb({config:n}){return n.emulator?nc(n,fb):`https://${n.authDomain}/${pb}`}var $a="webStorageSupport",Ya=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ac,this._completeRedirectFn=jv,this._overrideRedirectResult=Fv}async _openPopup(e,t,s,r){var i;mt((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");let a=await qh(e,t,s,La(),r);return db(e,a,cc())}async _openRedirect(e,t,s,r){await this._originValidation(e);let i=await qh(e,t,s,La(),r);return wv(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:r,promise:i}=this.eventManagers[t];return r?Promise.resolve(r):(mt(i,"If manager is not set, promise should be"),i)}let s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){let t=await ib(e),s=new Ja(e);return t.register("authEvent",r=>(j(r?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send($a,{type:$a},r=>{var i;let a=(i=r?.[0])===null||i===void 0?void 0:i[$a];a!==void 0&&t(!!a),Be(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Wv(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return lp()||sp()||rc()}},Sp=Ya,ki=class{constructor(e){this.factorId=e}_process(e,t,s){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,s);case"signin":return this._finalizeSignIn(e,t.credential);default:return tt("unexpected MultiFactorSessionType")}}},Xa=class n extends ki{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,s){return fv(e,{idToken:t,displayName:s,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return kv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Ci=class{constructor(){}static assertion(e){return Xa._fromCredential(e)}};Ci.FACTOR_ID="phone";var Ni=class{static assertionForEnrollment(e,t){return Di._fromSecret(e,t)}static assertionForSignIn(e,t){return Di._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let s=e;j(typeof((t=s.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let r=await mv(s.user.auth,{idToken:s.credential,totpEnrollmentInfo:{}});return Oi._fromStartTotpMfaEnrollmentResponse(r,s.user.auth)}};Ni.FACTOR_ID="totp";var Di=class n extends ki{constructor(e,t,s){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=s}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,s){return j(typeof this.secret<"u",e,"argument-error"),gv(e,{idToken:t,displayName:s,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){j(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let s={verificationCode:this.otp};return Cv(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:s})}},Oi=class n{constructor(e,t,s,r,i,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=s,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var s;let r=!1;return(ri(e)||ri(t))&&(r=!0),r&&(ri(e)&&(e=((s=this.auth.currentUser)===null||s===void 0?void 0:s.email)||"unknownuser"),ri(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function ri(n){return typeof n>"u"||n?.length===0}var zh="@firebase/auth",Hh="1.10.8";var Za=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){j(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function yb(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function _b(n){Nt(new Ue("auth",(e,{options:t})=>{let s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=s.options;j(a&&!a.includes(":"),"invalid-api-key",{appName:s.name});let u={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:up(n)},d=new ja(s,r,i,u);return Y_(d,t),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),Nt(new Ue("auth-internal",e=>{let t=cn(e.getProvider("auth").getImmediate());return(s=>new Za(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),We(zh,Hh,yb(n)),We(zh,Hh,"esm2017")}var vb=300,bb=fa("authIdTokenMaxAge")||vb,Gh=null,wb=n=>async e=>{let t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>bb)return;let r=t?.token;Gh!==r&&(Gh=r,await fetch(n,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function uc(n=ni()){let e=$s(n,"auth");if(e.isInitialized())return e.getImmediate();let t=pp(n,{popupRedirectResolver:Sp,persistence:[Ep,vp,ac]}),s=fa("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(s,location.origin);if(location.origin===i.origin){let a=wb(i.toString());_p(t,a,()=>a(t.currentUser)),yp(t,c=>a(c))}}let r=ha("auth");return r&&fp(t,`http://${r}`),t}function Ib(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}G_({loadJS(n){return new Promise((e,t)=>{let s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=r=>{let i=Qe("internal-error");i.customData=r,t(i)},s.type="text/javascript",s.charset="UTF-8",Ib().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});_b("Browser");var Rp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},xp={};var gt,dc;(function(){var n;function e(T,m){function b(){}b.prototype=m.prototype,T.D=m.prototype,T.prototype=new b,T.prototype.constructor=T,T.C=function(E,A,R){for(var I=Array(arguments.length-2),_e=2;_e<arguments.length;_e++)I[_e-2]=arguments[_e];return m.prototype[A].apply(E,I)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(T,m,b){b||(b=0);var E=Array(16);if(typeof m=="string")for(var A=0;16>A;++A)E[A]=m.charCodeAt(b++)|m.charCodeAt(b++)<<8|m.charCodeAt(b++)<<16|m.charCodeAt(b++)<<24;else for(A=0;16>A;++A)E[A]=m[b++]|m[b++]<<8|m[b++]<<16|m[b++]<<24;m=T.g[0],b=T.g[1],A=T.g[2];var R=T.g[3],I=m+(R^b&(A^R))+E[0]+3614090360&4294967295;m=b+(I<<7&4294967295|I>>>25),I=R+(A^m&(b^A))+E[1]+3905402710&4294967295,R=m+(I<<12&4294967295|I>>>20),I=A+(b^R&(m^b))+E[2]+606105819&4294967295,A=R+(I<<17&4294967295|I>>>15),I=b+(m^A&(R^m))+E[3]+3250441966&4294967295,b=A+(I<<22&4294967295|I>>>10),I=m+(R^b&(A^R))+E[4]+4118548399&4294967295,m=b+(I<<7&4294967295|I>>>25),I=R+(A^m&(b^A))+E[5]+1200080426&4294967295,R=m+(I<<12&4294967295|I>>>20),I=A+(b^R&(m^b))+E[6]+2821735955&4294967295,A=R+(I<<17&4294967295|I>>>15),I=b+(m^A&(R^m))+E[7]+4249261313&4294967295,b=A+(I<<22&4294967295|I>>>10),I=m+(R^b&(A^R))+E[8]+1770035416&4294967295,m=b+(I<<7&4294967295|I>>>25),I=R+(A^m&(b^A))+E[9]+2336552879&4294967295,R=m+(I<<12&4294967295|I>>>20),I=A+(b^R&(m^b))+E[10]+4294925233&4294967295,A=R+(I<<17&4294967295|I>>>15),I=b+(m^A&(R^m))+E[11]+2304563134&4294967295,b=A+(I<<22&4294967295|I>>>10),I=m+(R^b&(A^R))+E[12]+1804603682&4294967295,m=b+(I<<7&4294967295|I>>>25),I=R+(A^m&(b^A))+E[13]+4254626195&4294967295,R=m+(I<<12&4294967295|I>>>20),I=A+(b^R&(m^b))+E[14]+2792965006&4294967295,A=R+(I<<17&4294967295|I>>>15),I=b+(m^A&(R^m))+E[15]+1236535329&4294967295,b=A+(I<<22&4294967295|I>>>10),I=m+(A^R&(b^A))+E[1]+4129170786&4294967295,m=b+(I<<5&4294967295|I>>>27),I=R+(b^A&(m^b))+E[6]+3225465664&4294967295,R=m+(I<<9&4294967295|I>>>23),I=A+(m^b&(R^m))+E[11]+643717713&4294967295,A=R+(I<<14&4294967295|I>>>18),I=b+(R^m&(A^R))+E[0]+3921069994&4294967295,b=A+(I<<20&4294967295|I>>>12),I=m+(A^R&(b^A))+E[5]+3593408605&4294967295,m=b+(I<<5&4294967295|I>>>27),I=R+(b^A&(m^b))+E[10]+38016083&4294967295,R=m+(I<<9&4294967295|I>>>23),I=A+(m^b&(R^m))+E[15]+3634488961&4294967295,A=R+(I<<14&4294967295|I>>>18),I=b+(R^m&(A^R))+E[4]+3889429448&4294967295,b=A+(I<<20&4294967295|I>>>12),I=m+(A^R&(b^A))+E[9]+568446438&4294967295,m=b+(I<<5&4294967295|I>>>27),I=R+(b^A&(m^b))+E[14]+3275163606&4294967295,R=m+(I<<9&4294967295|I>>>23),I=A+(m^b&(R^m))+E[3]+4107603335&4294967295,A=R+(I<<14&4294967295|I>>>18),I=b+(R^m&(A^R))+E[8]+1163531501&4294967295,b=A+(I<<20&4294967295|I>>>12),I=m+(A^R&(b^A))+E[13]+2850285829&4294967295,m=b+(I<<5&4294967295|I>>>27),I=R+(b^A&(m^b))+E[2]+4243563512&4294967295,R=m+(I<<9&4294967295|I>>>23),I=A+(m^b&(R^m))+E[7]+1735328473&4294967295,A=R+(I<<14&4294967295|I>>>18),I=b+(R^m&(A^R))+E[12]+2368359562&4294967295,b=A+(I<<20&4294967295|I>>>12),I=m+(b^A^R)+E[5]+4294588738&4294967295,m=b+(I<<4&4294967295|I>>>28),I=R+(m^b^A)+E[8]+2272392833&4294967295,R=m+(I<<11&4294967295|I>>>21),I=A+(R^m^b)+E[11]+1839030562&4294967295,A=R+(I<<16&4294967295|I>>>16),I=b+(A^R^m)+E[14]+4259657740&4294967295,b=A+(I<<23&4294967295|I>>>9),I=m+(b^A^R)+E[1]+2763975236&4294967295,m=b+(I<<4&4294967295|I>>>28),I=R+(m^b^A)+E[4]+1272893353&4294967295,R=m+(I<<11&4294967295|I>>>21),I=A+(R^m^b)+E[7]+4139469664&4294967295,A=R+(I<<16&4294967295|I>>>16),I=b+(A^R^m)+E[10]+3200236656&4294967295,b=A+(I<<23&4294967295|I>>>9),I=m+(b^A^R)+E[13]+681279174&4294967295,m=b+(I<<4&4294967295|I>>>28),I=R+(m^b^A)+E[0]+3936430074&4294967295,R=m+(I<<11&4294967295|I>>>21),I=A+(R^m^b)+E[3]+3572445317&4294967295,A=R+(I<<16&4294967295|I>>>16),I=b+(A^R^m)+E[6]+76029189&4294967295,b=A+(I<<23&4294967295|I>>>9),I=m+(b^A^R)+E[9]+3654602809&4294967295,m=b+(I<<4&4294967295|I>>>28),I=R+(m^b^A)+E[12]+3873151461&4294967295,R=m+(I<<11&4294967295|I>>>21),I=A+(R^m^b)+E[15]+530742520&4294967295,A=R+(I<<16&4294967295|I>>>16),I=b+(A^R^m)+E[2]+3299628645&4294967295,b=A+(I<<23&4294967295|I>>>9),I=m+(A^(b|~R))+E[0]+4096336452&4294967295,m=b+(I<<6&4294967295|I>>>26),I=R+(b^(m|~A))+E[7]+1126891415&4294967295,R=m+(I<<10&4294967295|I>>>22),I=A+(m^(R|~b))+E[14]+2878612391&4294967295,A=R+(I<<15&4294967295|I>>>17),I=b+(R^(A|~m))+E[5]+4237533241&4294967295,b=A+(I<<21&4294967295|I>>>11),I=m+(A^(b|~R))+E[12]+1700485571&4294967295,m=b+(I<<6&4294967295|I>>>26),I=R+(b^(m|~A))+E[3]+2399980690&4294967295,R=m+(I<<10&4294967295|I>>>22),I=A+(m^(R|~b))+E[10]+4293915773&4294967295,A=R+(I<<15&4294967295|I>>>17),I=b+(R^(A|~m))+E[1]+2240044497&4294967295,b=A+(I<<21&4294967295|I>>>11),I=m+(A^(b|~R))+E[8]+1873313359&4294967295,m=b+(I<<6&4294967295|I>>>26),I=R+(b^(m|~A))+E[15]+4264355552&4294967295,R=m+(I<<10&4294967295|I>>>22),I=A+(m^(R|~b))+E[6]+2734768916&4294967295,A=R+(I<<15&4294967295|I>>>17),I=b+(R^(A|~m))+E[13]+1309151649&4294967295,b=A+(I<<21&4294967295|I>>>11),I=m+(A^(b|~R))+E[4]+4149444226&4294967295,m=b+(I<<6&4294967295|I>>>26),I=R+(b^(m|~A))+E[11]+3174756917&4294967295,R=m+(I<<10&4294967295|I>>>22),I=A+(m^(R|~b))+E[2]+718787259&4294967295,A=R+(I<<15&4294967295|I>>>17),I=b+(R^(A|~m))+E[9]+3951481745&4294967295,T.g[0]=T.g[0]+m&4294967295,T.g[1]=T.g[1]+(A+(I<<21&4294967295|I>>>11))&4294967295,T.g[2]=T.g[2]+A&4294967295,T.g[3]=T.g[3]+R&4294967295}s.prototype.u=function(T,m){m===void 0&&(m=T.length);for(var b=m-this.blockSize,E=this.B,A=this.h,R=0;R<m;){if(A==0)for(;R<=b;)r(this,T,R),R+=this.blockSize;if(typeof T=="string"){for(;R<m;)if(E[A++]=T.charCodeAt(R++),A==this.blockSize){r(this,E),A=0;break}}else for(;R<m;)if(E[A++]=T[R++],A==this.blockSize){r(this,E),A=0;break}}this.h=A,this.o+=m},s.prototype.v=function(){var T=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);T[0]=128;for(var m=1;m<T.length-8;++m)T[m]=0;var b=8*this.o;for(m=T.length-8;m<T.length;++m)T[m]=b&255,b/=256;for(this.u(T),T=Array(16),m=b=0;4>m;++m)for(var E=0;32>E;E+=8)T[b++]=this.g[m]>>>E&255;return T};function i(T,m){var b=c;return Object.prototype.hasOwnProperty.call(b,T)?b[T]:b[T]=m(T)}function a(T,m){this.h=m;for(var b=[],E=!0,A=T.length-1;0<=A;A--){var R=T[A]|0;E&&R==m||(b[A]=R,E=!1)}this.g=b}var c={};function u(T){return-128<=T&&128>T?i(T,function(m){return new a([m|0],0>m?-1:0)}):new a([T|0],0>T?-1:0)}function d(T){if(isNaN(T)||!isFinite(T))return y;if(0>T)return x(d(-T));for(var m=[],b=1,E=0;T>=b;E++)m[E]=T/b|0,b*=4294967296;return new a(m,0)}function p(T,m){if(T.length==0)throw Error("number format error: empty string");if(m=m||10,2>m||36<m)throw Error("radix out of range: "+m);if(T.charAt(0)=="-")return x(p(T.substring(1),m));if(0<=T.indexOf("-"))throw Error('number format error: interior "-" character');for(var b=d(Math.pow(m,8)),E=y,A=0;A<T.length;A+=8){var R=Math.min(8,T.length-A),I=parseInt(T.substring(A,A+R),m);8>R?(R=d(Math.pow(m,R)),E=E.j(R).add(d(I))):(E=E.j(b),E=E.add(d(I)))}return E}var y=u(0),v=u(1),w=u(16777216);n=a.prototype,n.m=function(){if(P(this))return-x(this).m();for(var T=0,m=1,b=0;b<this.g.length;b++){var E=this.i(b);T+=(0<=E?E:4294967296+E)*m,m*=4294967296}return T},n.toString=function(T){if(T=T||10,2>T||36<T)throw Error("radix out of range: "+T);if(N(this))return"0";if(P(this))return"-"+x(this).toString(T);for(var m=d(Math.pow(T,6)),b=this,E="";;){var A=M(b,m).g;b=C(b,A.j(m));var R=((0<b.g.length?b.g[0]:b.h)>>>0).toString(T);if(b=A,N(b))return R+E;for(;6>R.length;)R="0"+R;E=R+E}},n.i=function(T){return 0>T?0:T<this.g.length?this.g[T]:this.h};function N(T){if(T.h!=0)return!1;for(var m=0;m<T.g.length;m++)if(T.g[m]!=0)return!1;return!0}function P(T){return T.h==-1}n.l=function(T){return T=C(this,T),P(T)?-1:N(T)?0:1};function x(T){for(var m=T.g.length,b=[],E=0;E<m;E++)b[E]=~T.g[E];return new a(b,~T.h).add(v)}n.abs=function(){return P(this)?x(this):this},n.add=function(T){for(var m=Math.max(this.g.length,T.g.length),b=[],E=0,A=0;A<=m;A++){var R=E+(this.i(A)&65535)+(T.i(A)&65535),I=(R>>>16)+(this.i(A)>>>16)+(T.i(A)>>>16);E=I>>>16,R&=65535,I&=65535,b[A]=I<<16|R}return new a(b,b[b.length-1]&-2147483648?-1:0)};function C(T,m){return T.add(x(m))}n.j=function(T){if(N(this)||N(T))return y;if(P(this))return P(T)?x(this).j(x(T)):x(x(this).j(T));if(P(T))return x(this.j(x(T)));if(0>this.l(w)&&0>T.l(w))return d(this.m()*T.m());for(var m=this.g.length+T.g.length,b=[],E=0;E<2*m;E++)b[E]=0;for(E=0;E<this.g.length;E++)for(var A=0;A<T.g.length;A++){var R=this.i(E)>>>16,I=this.i(E)&65535,_e=T.i(A)>>>16,Ee=T.i(A)&65535;b[2*E+2*A]+=I*Ee,$(b,2*E+2*A),b[2*E+2*A+1]+=R*Ee,$(b,2*E+2*A+1),b[2*E+2*A+1]+=I*_e,$(b,2*E+2*A+1),b[2*E+2*A+2]+=R*_e,$(b,2*E+2*A+2)}for(E=0;E<m;E++)b[E]=b[2*E+1]<<16|b[2*E];for(E=m;E<2*m;E++)b[E]=0;return new a(b,0)};function $(T,m){for(;(T[m]&65535)!=T[m];)T[m+1]+=T[m]>>>16,T[m]&=65535,m++}function F(T,m){this.g=T,this.h=m}function M(T,m){if(N(m))throw Error("division by zero");if(N(T))return new F(y,y);if(P(T))return m=M(x(T),m),new F(x(m.g),x(m.h));if(P(m))return m=M(T,x(m)),new F(x(m.g),m.h);if(30<T.g.length){if(P(T)||P(m))throw Error("slowDivide_ only works with positive integers.");for(var b=v,E=m;0>=E.l(T);)b=W(b),E=W(E);var A=K(b,1),R=K(E,1);for(E=K(E,2),b=K(b,2);!N(E);){var I=R.add(E);0>=I.l(T)&&(A=A.add(b),R=I),E=K(E,1),b=K(b,1)}return m=C(T,A.j(m)),new F(A,m)}for(A=y;0<=T.l(m);){for(b=Math.max(1,Math.floor(T.m()/m.m())),E=Math.ceil(Math.log(b)/Math.LN2),E=48>=E?1:Math.pow(2,E-48),R=d(b),I=R.j(m);P(I)||0<I.l(T);)b-=E,R=d(b),I=R.j(m);N(R)&&(R=v),A=A.add(R),T=C(T,I)}return new F(A,T)}n.A=function(T){return M(this,T).h},n.and=function(T){for(var m=Math.max(this.g.length,T.g.length),b=[],E=0;E<m;E++)b[E]=this.i(E)&T.i(E);return new a(b,this.h&T.h)},n.or=function(T){for(var m=Math.max(this.g.length,T.g.length),b=[],E=0;E<m;E++)b[E]=this.i(E)|T.i(E);return new a(b,this.h|T.h)},n.xor=function(T){for(var m=Math.max(this.g.length,T.g.length),b=[],E=0;E<m;E++)b[E]=this.i(E)^T.i(E);return new a(b,this.h^T.h)};function W(T){for(var m=T.g.length+1,b=[],E=0;E<m;E++)b[E]=T.i(E)<<1|T.i(E-1)>>>31;return new a(b,T.h)}function K(T,m){var b=m>>5;m%=32;for(var E=T.g.length-b,A=[],R=0;R<E;R++)A[R]=0<m?T.i(R+b)>>>m|T.i(R+b+1)<<32-m:T.i(R+b);return new a(A,T.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,dc=xp.Md5=s,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=d,a.fromString=p,gt=xp.Integer=a}).apply(typeof Rp<"u"?Rp:typeof self<"u"?self:typeof window<"u"?window:{});var Vi=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},yt={};var hc,Eb,Vn,pc,Zs,Mi,fc,mc,gc;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,l,h){return o==Array.prototype||o==Object.prototype||(o[l]=h.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Vi=="object"&&Vi];for(var l=0;l<o.length;++l){var h=o[l];if(h&&h.Math==Math)return h}throw Error("Cannot find global object")}var s=t(this);function r(o,l){if(l)e:{var h=s;o=o.split(".");for(var g=0;g<o.length-1;g++){var S=o[g];if(!(S in h))break e;h=h[S]}o=o[o.length-1],g=h[o],l=l(g),l!=g&&l!=null&&e(h,o,{configurable:!0,writable:!0,value:l})}}function i(o,l){o instanceof String&&(o+="");var h=0,g=!1,S={next:function(){if(!g&&h<o.length){var k=h++;return{value:l(k,o[k]),done:!1}}return g=!0,{done:!0,value:void 0}}};return S[Symbol.iterator]=function(){return S},S}r("Array.prototype.values",function(o){return o||function(){return i(this,function(l,h){return h})}});var a=a||{},c=this||self;function u(o){var l=typeof o;return l=l!="object"?l:o?Array.isArray(o)?"array":l:"null",l=="array"||l=="object"&&typeof o.length=="number"}function d(o){var l=typeof o;return l=="object"&&o!=null||l=="function"}function p(o,l,h){return o.call.apply(o.bind,arguments)}function y(o,l,h){if(!o)throw Error();if(2<arguments.length){var g=Array.prototype.slice.call(arguments,2);return function(){var S=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(S,g),o.apply(l,S)}}return function(){return o.apply(l,arguments)}}function v(o,l,h){return v=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:y,v.apply(null,arguments)}function w(o,l){var h=Array.prototype.slice.call(arguments,1);return function(){var g=h.slice();return g.push.apply(g,arguments),o.apply(this,g)}}function N(o,l){function h(){}h.prototype=l.prototype,o.aa=l.prototype,o.prototype=new h,o.prototype.constructor=o,o.Qb=function(g,S,k){for(var V=Array(arguments.length-2),ie=2;ie<arguments.length;ie++)V[ie-2]=arguments[ie];return l.prototype[S].apply(g,V)}}function P(o){let l=o.length;if(0<l){let h=Array(l);for(let g=0;g<l;g++)h[g]=o[g];return h}return[]}function x(o,l){for(let h=1;h<arguments.length;h++){let g=arguments[h];if(u(g)){let S=o.length||0,k=g.length||0;o.length=S+k;for(let V=0;V<k;V++)o[S+V]=g[V]}else o.push(g)}}class C{constructor(l,h){this.i=l,this.j=h,this.h=0,this.g=null}get(){let l;return 0<this.h?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function $(o){return/^[\s\xa0]*$/.test(o)}function F(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function M(o){return M[" "](o),o}M[" "]=function(){};var W=F().indexOf("Gecko")!=-1&&!(F().toLowerCase().indexOf("webkit")!=-1&&F().indexOf("Edge")==-1)&&!(F().indexOf("Trident")!=-1||F().indexOf("MSIE")!=-1)&&F().indexOf("Edge")==-1;function K(o,l,h){for(let g in o)l.call(h,o[g],g,o)}function T(o,l){for(let h in o)l.call(void 0,o[h],h,o)}function m(o){let l={};for(let h in o)l[h]=o[h];return l}let b="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function E(o,l){let h,g;for(let S=1;S<arguments.length;S++){g=arguments[S];for(h in g)o[h]=g[h];for(let k=0;k<b.length;k++)h=b[k],Object.prototype.hasOwnProperty.call(g,h)&&(o[h]=g[h])}}function A(o){var l=1;o=o.split(":");let h=[];for(;0<l&&o.length;)h.push(o.shift()),l--;return o.length&&h.push(o.join(":")),h}function R(o){c.setTimeout(()=>{throw o},0)}function I(){var o=Xe;let l=null;return o.g&&(l=o.g,o.g=o.g.next,o.g||(o.h=null),l.next=null),l}class _e{constructor(){this.h=this.g=null}add(l,h){let g=Ee.get();g.set(l,h),this.h?this.h.next=g:this.g=g,this.h=g}}var Ee=new C(()=>new ze,o=>o.reset());class ze{constructor(){this.next=this.g=this.h=null}set(l,h){this.h=l,this.g=h,this.next=null}reset(){this.next=this.g=this.h=null}}let Kt,Fe=!1,Xe=new _e,lt=()=>{let o=c.Promise.resolve(void 0);Kt=()=>{o.then(L)}};var L=()=>{for(var o;o=I();){try{o.h.call(o.g)}catch(h){R(h)}var l=Ee;l.j(o),100>l.h&&(l.h++,o.next=l.g,l.g=o)}Fe=!1};function X(){this.s=this.s,this.C=this.C}X.prototype.s=!1,X.prototype.ma=function(){this.s||(this.s=!0,this.N())},X.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function q(o,l){this.type=o,this.g=this.target=l,this.defaultPrevented=!1}q.prototype.h=function(){this.defaultPrevented=!0};var He=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,l=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let h=()=>{};c.addEventListener("test",h,l),c.removeEventListener("test",h,l)}catch{}return o})();function Ge(o,l){if(q.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var h=this.type=o.type,g=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=l,l=o.relatedTarget){if(W){e:{try{M(l.nodeName);var S=!0;break e}catch{}S=!1}S||(l=null)}}else h=="mouseover"?l=o.fromElement:h=="mouseout"&&(l=o.toElement);this.relatedTarget=l,g?(this.clientX=g.clientX!==void 0?g.clientX:g.pageX,this.clientY=g.clientY!==void 0?g.clientY:g.pageY,this.screenX=g.screenX||0,this.screenY=g.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:kr[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&Ge.aa.h.call(this)}}N(Ge,q);var kr={2:"touch",3:"pen",4:"mouse"};Ge.prototype.h=function(){Ge.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var ys="closure_listenable_"+(1e6*Math.random()|0),Vg=0;function Mg(o,l,h,g,S){this.listener=o,this.proxy=null,this.src=l,this.type=h,this.capture=!!g,this.ha=S,this.key=++Vg,this.da=this.fa=!1}function Cr(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function Nr(o){this.src=o,this.g={},this.h=0}Nr.prototype.add=function(o,l,h,g,S){var k=o.toString();o=this.g[k],o||(o=this.g[k]=[],this.h++);var V=Uo(o,l,g,S);return-1<V?(l=o[V],h||(l.fa=!1)):(l=new Mg(l,this.src,k,!!g,S),l.fa=h,o.push(l)),l};function Fo(o,l){var h=l.type;if(h in o.g){var g=o.g[h],S=Array.prototype.indexOf.call(g,l,void 0),k;(k=0<=S)&&Array.prototype.splice.call(g,S,1),k&&(Cr(l),o.g[h].length==0&&(delete o.g[h],o.h--))}}function Uo(o,l,h,g){for(var S=0;S<o.length;++S){var k=o[S];if(!k.da&&k.listener==l&&k.capture==!!h&&k.ha==g)return S}return-1}var Bo="closure_lm_"+(1e6*Math.random()|0),jo={};function Xu(o,l,h,g,S){if(g&&g.once)return ed(o,l,h,g,S);if(Array.isArray(l)){for(var k=0;k<l.length;k++)Xu(o,l[k],h,g,S);return null}return h=Go(h),o&&o[ys]?o.K(l,h,d(g)?!!g.capture:!!g,S):Zu(o,l,h,!1,g,S)}function Zu(o,l,h,g,S,k){if(!l)throw Error("Invalid event type");var V=d(S)?!!S.capture:!!S,ie=zo(o);if(ie||(o[Bo]=ie=new Nr(o)),h=ie.add(l,h,g,V,k),h.proxy)return h;if(g=Fg(),h.proxy=g,g.src=o,g.listener=h,o.addEventListener)He||(S=V),S===void 0&&(S=!1),o.addEventListener(l.toString(),g,S);else if(o.attachEvent)o.attachEvent(nd(l.toString()),g);else if(o.addListener&&o.removeListener)o.addListener(g);else throw Error("addEventListener and attachEvent are unavailable.");return h}function Fg(){function o(h){return l.call(o.src,o.listener,h)}let l=Ug;return o}function ed(o,l,h,g,S){if(Array.isArray(l)){for(var k=0;k<l.length;k++)ed(o,l[k],h,g,S);return null}return h=Go(h),o&&o[ys]?o.L(l,h,d(g)?!!g.capture:!!g,S):Zu(o,l,h,!0,g,S)}function td(o,l,h,g,S){if(Array.isArray(l))for(var k=0;k<l.length;k++)td(o,l[k],h,g,S);else g=d(g)?!!g.capture:!!g,h=Go(h),o&&o[ys]?(o=o.i,l=String(l).toString(),l in o.g&&(k=o.g[l],h=Uo(k,h,g,S),-1<h&&(Cr(k[h]),Array.prototype.splice.call(k,h,1),k.length==0&&(delete o.g[l],o.h--)))):o&&(o=zo(o))&&(l=o.g[l.toString()],o=-1,l&&(o=Uo(l,h,g,S)),(h=-1<o?l[o]:null)&&qo(h))}function qo(o){if(typeof o!="number"&&o&&!o.da){var l=o.src;if(l&&l[ys])Fo(l.i,o);else{var h=o.type,g=o.proxy;l.removeEventListener?l.removeEventListener(h,g,o.capture):l.detachEvent?l.detachEvent(nd(h),g):l.addListener&&l.removeListener&&l.removeListener(g),(h=zo(l))?(Fo(h,o),h.h==0&&(h.src=null,l[Bo]=null)):Cr(o)}}}function nd(o){return o in jo?jo[o]:jo[o]="on"+o}function Ug(o,l){if(o.da)o=!0;else{l=new Ge(l,this);var h=o.listener,g=o.ha||o.src;o.fa&&qo(o),o=h.call(g,l)}return o}function zo(o){return o=o[Bo],o instanceof Nr?o:null}var Ho="__closure_events_fn_"+(1e9*Math.random()>>>0);function Go(o){return typeof o=="function"?o:(o[Ho]||(o[Ho]=function(l){return o.handleEvent(l)}),o[Ho])}function Se(){X.call(this),this.i=new Nr(this),this.M=this,this.F=null}N(Se,X),Se.prototype[ys]=!0,Se.prototype.removeEventListener=function(o,l,h,g){td(this,o,l,h,g)};function Ne(o,l){var h,g=o.F;if(g)for(h=[];g;g=g.F)h.push(g);if(o=o.M,g=l.type||l,typeof l=="string")l=new q(l,o);else if(l instanceof q)l.target=l.target||o;else{var S=l;l=new q(g,o),E(l,S)}if(S=!0,h)for(var k=h.length-1;0<=k;k--){var V=l.g=h[k];S=Dr(V,g,!0,l)&&S}if(V=l.g=o,S=Dr(V,g,!0,l)&&S,S=Dr(V,g,!1,l)&&S,h)for(k=0;k<h.length;k++)V=l.g=h[k],S=Dr(V,g,!1,l)&&S}Se.prototype.N=function(){if(Se.aa.N.call(this),this.i){var o=this.i,l;for(l in o.g){for(var h=o.g[l],g=0;g<h.length;g++)Cr(h[g]);delete o.g[l],o.h--}}this.F=null},Se.prototype.K=function(o,l,h,g){return this.i.add(String(o),l,!1,h,g)},Se.prototype.L=function(o,l,h,g){return this.i.add(String(o),l,!0,h,g)};function Dr(o,l,h,g){if(l=o.i.g[String(l)],!l)return!0;l=l.concat();for(var S=!0,k=0;k<l.length;++k){var V=l[k];if(V&&!V.da&&V.capture==h){var ie=V.listener,Te=V.ha||V.src;V.fa&&Fo(o.i,V),S=ie.call(Te,g)!==!1&&S}}return S&&!g.defaultPrevented}function sd(o,l,h){if(typeof o=="function")h&&(o=v(o,h));else if(o&&typeof o.handleEvent=="function")o=v(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(l)?-1:c.setTimeout(o,l||0)}function rd(o){o.g=sd(()=>{o.g=null,o.i&&(o.i=!1,rd(o))},o.l);let l=o.h;o.h=null,o.m.apply(null,l)}class Bg extends X{constructor(l,h){super(),this.m=l,this.l=h,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:rd(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function _s(o){X.call(this),this.h=o,this.g={}}N(_s,X);var id=[];function od(o){K(o.g,function(l,h){this.g.hasOwnProperty(h)&&qo(l)},o),o.g={}}_s.prototype.N=function(){_s.aa.N.call(this),od(this)},_s.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Ko=c.JSON.stringify,jg=c.JSON.parse,qg=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function Wo(){}Wo.prototype.h=null;function ad(o){return o.h||(o.h=o.i())}function cd(){}var vs={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function Qo(){q.call(this,"d")}N(Qo,q);function Jo(){q.call(this,"c")}N(Jo,q);var Wt={},ld=null;function Or(){return ld=ld||new Se}Wt.La="serverreachability";function ud(o){q.call(this,Wt.La,o)}N(ud,q);function bs(o){let l=Or();Ne(l,new ud(l))}Wt.STAT_EVENT="statevent";function dd(o,l){q.call(this,Wt.STAT_EVENT,o),this.stat=l}N(dd,q);function De(o){let l=Or();Ne(l,new dd(l,o))}Wt.Ma="timingevent";function hd(o,l){q.call(this,Wt.Ma,o),this.size=l}N(hd,q);function ws(o,l){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},l)}function Is(){this.g=!0}Is.prototype.xa=function(){this.g=!1};function zg(o,l,h,g,S,k){o.info(function(){if(o.g)if(k)for(var V="",ie=k.split("&"),Te=0;Te<ie.length;Te++){var se=ie[Te].split("=");if(1<se.length){var Re=se[0];se=se[1];var xe=Re.split("_");V=2<=xe.length&&xe[1]=="type"?V+(Re+"="+se+"&"):V+(Re+"=redacted&")}}else V=null;else V=k;return"XMLHTTP REQ ("+g+") [attempt "+S+"]: "+l+`
`+h+`
`+V})}function Hg(o,l,h,g,S,k,V){o.info(function(){return"XMLHTTP RESP ("+g+") [ attempt "+S+"]: "+l+`
`+h+`
`+k+" "+V})}function xn(o,l,h,g){o.info(function(){return"XMLHTTP TEXT ("+l+"): "+Kg(o,h)+(g?" "+g:"")})}function Gg(o,l){o.info(function(){return"TIMEOUT: "+l})}Is.prototype.info=function(){};function Kg(o,l){if(!o.g)return l;if(!l)return null;try{var h=JSON.parse(l);if(h){for(o=0;o<h.length;o++)if(Array.isArray(h[o])){var g=h[o];if(!(2>g.length)){var S=g[1];if(Array.isArray(S)&&!(1>S.length)){var k=S[0];if(k!="noop"&&k!="stop"&&k!="close")for(var V=1;V<S.length;V++)S[V]=""}}}}return Ko(h)}catch{return l}}var $r={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},pd={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},Yo;function Lr(){}N(Lr,Wo),Lr.prototype.g=function(){return new XMLHttpRequest},Lr.prototype.i=function(){return{}},Yo=new Lr;function St(o,l,h,g){this.j=o,this.i=l,this.l=h,this.R=g||1,this.U=new _s(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new fd}function fd(){this.i=null,this.g="",this.h=!1}var md={},Xo={};function Zo(o,l,h){o.L=1,o.v=Ur(ut(l)),o.m=h,o.P=!0,gd(o,null)}function gd(o,l){o.F=Date.now(),Vr(o),o.A=ut(o.v);var h=o.A,g=o.R;Array.isArray(g)||(g=[String(g)]),kd(h.i,"t",g),o.C=0,h=o.j.J,o.h=new fd,o.g=Wd(o.j,h?l:null,!o.m),0<o.O&&(o.M=new Bg(v(o.Y,o,o.g),o.O)),l=o.U,h=o.g,g=o.ca;var S="readystatechange";Array.isArray(S)||(S&&(id[0]=S.toString()),S=id);for(var k=0;k<S.length;k++){var V=Xu(h,S[k],g||l.handleEvent,!1,l.h||l);if(!V)break;l.g[V.key]=V}l=o.H?m(o.H):{},o.m?(o.u||(o.u="POST"),l["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,l)):(o.u="GET",o.g.ea(o.A,o.u,null,l)),bs(),zg(o.i,o.u,o.A,o.l,o.R,o.m)}St.prototype.ca=function(o){o=o.target;let l=this.M;l&&dt(o)==3?l.j():this.Y(o)},St.prototype.Y=function(o){try{if(o==this.g)e:{let xe=dt(this.g);var l=this.g.Ba();let Cn=this.g.Z();if(!(3>xe)&&(xe!=3||this.g&&(this.h.h||this.g.oa()||Vd(this.g)))){this.J||xe!=4||l==7||(l==8||0>=Cn?bs(3):bs(2)),ea(this);var h=this.g.Z();this.X=h;t:if(yd(this)){var g=Vd(this.g);o="";var S=g.length,k=dt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Qt(this),Es(this);var V="";break t}this.h.i=new c.TextDecoder}for(l=0;l<S;l++)this.h.h=!0,o+=this.h.i.decode(g[l],{stream:!(k&&l==S-1)});g.length=0,this.h.g+=o,this.C=0,V=this.h.g}else V=this.g.oa();if(this.o=h==200,Hg(this.i,this.u,this.A,this.l,this.R,xe,h),this.o){if(this.T&&!this.K){t:{if(this.g){var ie,Te=this.g;if((ie=Te.g?Te.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!$(ie)){var se=ie;break t}}se=null}if(h=se)xn(this.i,this.l,h,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,ta(this,h);else{this.o=!1,this.s=3,De(12),Qt(this),Es(this);break e}}if(this.P){h=!0;let Ke;for(;!this.J&&this.C<V.length;)if(Ke=Wg(this,V),Ke==Xo){xe==4&&(this.s=4,De(14),h=!1),xn(this.i,this.l,null,"[Incomplete Response]");break}else if(Ke==md){this.s=4,De(15),xn(this.i,this.l,V,"[Invalid Chunk]"),h=!1;break}else xn(this.i,this.l,Ke,null),ta(this,Ke);if(yd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),xe!=4||V.length!=0||this.h.h||(this.s=1,De(16),h=!1),this.o=this.o&&h,!h)xn(this.i,this.l,V,"[Invalid Chunked Response]"),Qt(this),Es(this);else if(0<V.length&&!this.W){this.W=!0;var Re=this.j;Re.g==this&&Re.ba&&!Re.M&&(Re.j.info("Great, no buffering proxy detected. Bytes received: "+V.length),aa(Re),Re.M=!0,De(11))}}else xn(this.i,this.l,V,null),ta(this,V);xe==4&&Qt(this),this.o&&!this.J&&(xe==4?zd(this.j,this):(this.o=!1,Vr(this)))}else dy(this.g),h==400&&0<V.indexOf("Unknown SID")?(this.s=3,De(12)):(this.s=0,De(13)),Qt(this),Es(this)}}}catch{}finally{}};function yd(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Wg(o,l){var h=o.C,g=l.indexOf(`
`,h);return g==-1?Xo:(h=Number(l.substring(h,g)),isNaN(h)?md:(g+=1,g+h>l.length?Xo:(l=l.slice(g,g+h),o.C=g+h,l)))}St.prototype.cancel=function(){this.J=!0,Qt(this)};function Vr(o){o.S=Date.now()+o.I,_d(o,o.I)}function _d(o,l){if(o.B!=null)throw Error("WatchDog timer not null");o.B=ws(v(o.ba,o),l)}function ea(o){o.B&&(c.clearTimeout(o.B),o.B=null)}St.prototype.ba=function(){this.B=null;let o=Date.now();0<=o-this.S?(Gg(this.i,this.A),this.L!=2&&(bs(),De(17)),Qt(this),this.s=2,Es(this)):_d(this,this.S-o)};function Es(o){o.j.G==0||o.J||zd(o.j,o)}function Qt(o){ea(o);var l=o.M;l&&typeof l.ma=="function"&&l.ma(),o.M=null,od(o.U),o.g&&(l=o.g,o.g=null,l.abort(),l.ma())}function ta(o,l){try{var h=o.j;if(h.G!=0&&(h.g==o||na(h.h,o))){if(!o.K&&na(h.h,o)&&h.G==3){try{var g=h.Da.g.parse(l)}catch{g=null}if(Array.isArray(g)&&g.length==3){var S=g;if(S[0]==0){e:if(!h.u){if(h.g)if(h.g.F+3e3<o.F)Hr(h),qr(h);else break e;oa(h),De(18)}}else h.za=S[1],0<h.za-h.T&&37500>S[2]&&h.F&&h.v==0&&!h.C&&(h.C=ws(v(h.Za,h),6e3));if(1>=wd(h.h)&&h.ca){try{h.ca()}catch{}h.ca=void 0}}else Yt(h,11)}else if((o.K||h.g==o)&&Hr(h),!$(l))for(S=h.Da.g.parse(l),l=0;l<S.length;l++){let se=S[l];if(h.T=se[0],se=se[1],h.G==2)if(se[0]=="c"){h.K=se[1],h.ia=se[2];let Re=se[3];Re!=null&&(h.la=Re,h.j.info("VER="+h.la));let xe=se[4];xe!=null&&(h.Aa=xe,h.j.info("SVER="+h.Aa));let Cn=se[5];Cn!=null&&typeof Cn=="number"&&0<Cn&&(g=1.5*Cn,h.L=g,h.j.info("backChannelRequestTimeoutMs_="+g)),g=h;let Ke=o.g;if(Ke){let Kr=Ke.g?Ke.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Kr){var k=g.h;k.g||Kr.indexOf("spdy")==-1&&Kr.indexOf("quic")==-1&&Kr.indexOf("h2")==-1||(k.j=k.l,k.g=new Set,k.h&&(sa(k,k.h),k.h=null))}if(g.D){let ca=Ke.g?Ke.g.getResponseHeader("X-HTTP-Session-Id"):null;ca&&(g.ya=ca,oe(g.I,g.D,ca))}}h.G=3,h.l&&h.l.ua(),h.ba&&(h.R=Date.now()-o.F,h.j.info("Handshake RTT: "+h.R+"ms")),g=h;var V=o;if(g.qa=Kd(g,g.J?g.ia:null,g.W),V.K){Id(g.h,V);var ie=V,Te=g.L;Te&&(ie.I=Te),ie.B&&(ea(ie),Vr(ie)),g.g=V}else jd(g);0<h.i.length&&zr(h)}else se[0]!="stop"&&se[0]!="close"||Yt(h,7);else h.G==3&&(se[0]=="stop"||se[0]=="close"?se[0]=="stop"?Yt(h,7):ia(h):se[0]!="noop"&&h.l&&h.l.ta(se),h.v=0)}}bs(4)}catch{}}var Qg=class{constructor(o,l){this.g=o,this.map=l}};function vd(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function bd(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function wd(o){return o.h?1:o.g?o.g.size:0}function na(o,l){return o.h?o.h==l:o.g?o.g.has(l):!1}function sa(o,l){o.g?o.g.add(l):o.h=l}function Id(o,l){o.h&&o.h==l?o.h=null:o.g&&o.g.has(l)&&o.g.delete(l)}vd.prototype.cancel=function(){if(this.i=Ed(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Ed(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let l=o.i;for(let h of o.g.values())l=l.concat(h.D);return l}return P(o.i)}function Jg(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(u(o)){for(var l=[],h=o.length,g=0;g<h;g++)l.push(o[g]);return l}l=[],h=0;for(g in o)l[h++]=o[g];return l}function Yg(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(u(o)||typeof o=="string"){var l=[];o=o.length;for(var h=0;h<o;h++)l.push(h);return l}l=[],h=0;for(let g in o)l[h++]=g;return l}}}function Td(o,l){if(o.forEach&&typeof o.forEach=="function")o.forEach(l,void 0);else if(u(o)||typeof o=="string")Array.prototype.forEach.call(o,l,void 0);else for(var h=Yg(o),g=Jg(o),S=g.length,k=0;k<S;k++)l.call(void 0,g[k],h&&h[k],o)}var Ad=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Xg(o,l){if(o){o=o.split("&");for(var h=0;h<o.length;h++){var g=o[h].indexOf("="),S=null;if(0<=g){var k=o[h].substring(0,g);S=o[h].substring(g+1)}else k=o[h];l(k,S?decodeURIComponent(S.replace(/\+/g," ")):"")}}}function Jt(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof Jt){this.h=o.h,Mr(this,o.j),this.o=o.o,this.g=o.g,Fr(this,o.s),this.l=o.l;var l=o.i,h=new Ss;h.i=l.i,l.g&&(h.g=new Map(l.g),h.h=l.h),Sd(this,h),this.m=o.m}else o&&(l=String(o).match(Ad))?(this.h=!1,Mr(this,l[1]||"",!0),this.o=Ts(l[2]||""),this.g=Ts(l[3]||"",!0),Fr(this,l[4]),this.l=Ts(l[5]||"",!0),Sd(this,l[6]||"",!0),this.m=Ts(l[7]||"")):(this.h=!1,this.i=new Ss(null,this.h))}Jt.prototype.toString=function(){var o=[],l=this.j;l&&o.push(As(l,Rd,!0),":");var h=this.g;return(h||l=="file")&&(o.push("//"),(l=this.o)&&o.push(As(l,Rd,!0),"@"),o.push(encodeURIComponent(String(h)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),h=this.s,h!=null&&o.push(":",String(h))),(h=this.l)&&(this.g&&h.charAt(0)!="/"&&o.push("/"),o.push(As(h,h.charAt(0)=="/"?ty:ey,!0))),(h=this.i.toString())&&o.push("?",h),(h=this.m)&&o.push("#",As(h,sy)),o.join("")};function ut(o){return new Jt(o)}function Mr(o,l,h){o.j=h?Ts(l,!0):l,o.j&&(o.j=o.j.replace(/:$/,""))}function Fr(o,l){if(l){if(l=Number(l),isNaN(l)||0>l)throw Error("Bad port number "+l);o.s=l}else o.s=null}function Sd(o,l,h){l instanceof Ss?(o.i=l,ry(o.i,o.h)):(h||(l=As(l,ny)),o.i=new Ss(l,o.h))}function oe(o,l,h){o.i.set(l,h)}function Ur(o){return oe(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Ts(o,l){return o?l?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function As(o,l,h){return typeof o=="string"?(o=encodeURI(o).replace(l,Zg),h&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function Zg(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Rd=/[#\/\?@]/g,ey=/[#\?:]/g,ty=/[#\?]/g,ny=/[#\?@]/g,sy=/#/g;function Ss(o,l){this.h=this.g=null,this.i=o||null,this.j=!!l}function Rt(o){o.g||(o.g=new Map,o.h=0,o.i&&Xg(o.i,function(l,h){o.add(decodeURIComponent(l.replace(/\+/g," ")),h)}))}n=Ss.prototype,n.add=function(o,l){Rt(this),this.i=null,o=Pn(this,o);var h=this.g.get(o);return h||this.g.set(o,h=[]),h.push(l),this.h+=1,this};function xd(o,l){Rt(o),l=Pn(o,l),o.g.has(l)&&(o.i=null,o.h-=o.g.get(l).length,o.g.delete(l))}function Pd(o,l){return Rt(o),l=Pn(o,l),o.g.has(l)}n.forEach=function(o,l){Rt(this),this.g.forEach(function(h,g){h.forEach(function(S){o.call(l,S,g,this)},this)},this)},n.na=function(){Rt(this);let o=Array.from(this.g.values()),l=Array.from(this.g.keys()),h=[];for(let g=0;g<l.length;g++){let S=o[g];for(let k=0;k<S.length;k++)h.push(l[g])}return h},n.V=function(o){Rt(this);let l=[];if(typeof o=="string")Pd(this,o)&&(l=l.concat(this.g.get(Pn(this,o))));else{o=Array.from(this.g.values());for(let h=0;h<o.length;h++)l=l.concat(o[h])}return l},n.set=function(o,l){return Rt(this),this.i=null,o=Pn(this,o),Pd(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[l]),this.h+=1,this},n.get=function(o,l){return o?(o=this.V(o),0<o.length?String(o[0]):l):l};function kd(o,l,h){xd(o,l),0<h.length&&(o.i=null,o.g.set(Pn(o,l),P(h)),o.h+=h.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],l=Array.from(this.g.keys());for(var h=0;h<l.length;h++){var g=l[h];let k=encodeURIComponent(String(g)),V=this.V(g);for(g=0;g<V.length;g++){var S=k;V[g]!==""&&(S+="="+encodeURIComponent(String(V[g]))),o.push(S)}}return this.i=o.join("&")};function Pn(o,l){return l=String(l),o.j&&(l=l.toLowerCase()),l}function ry(o,l){l&&!o.j&&(Rt(o),o.i=null,o.g.forEach(function(h,g){var S=g.toLowerCase();g!=S&&(xd(this,g),kd(this,S,h))},o)),o.j=l}function iy(o,l){let h=new Is;if(c.Image){let g=new Image;g.onload=w(xt,h,"TestLoadImage: loaded",!0,l,g),g.onerror=w(xt,h,"TestLoadImage: error",!1,l,g),g.onabort=w(xt,h,"TestLoadImage: abort",!1,l,g),g.ontimeout=w(xt,h,"TestLoadImage: timeout",!1,l,g),c.setTimeout(function(){g.ontimeout&&g.ontimeout()},1e4),g.src=o}else l(!1)}function oy(o,l){let h=new Is,g=new AbortController,S=setTimeout(()=>{g.abort(),xt(h,"TestPingServer: timeout",!1,l)},1e4);fetch(o,{signal:g.signal}).then(k=>{clearTimeout(S),k.ok?xt(h,"TestPingServer: ok",!0,l):xt(h,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(S),xt(h,"TestPingServer: error",!1,l)})}function xt(o,l,h,g,S){try{S&&(S.onload=null,S.onerror=null,S.onabort=null,S.ontimeout=null),g(h)}catch{}}function ay(){this.g=new qg}function cy(o,l,h){let g=h||"";try{Td(o,function(S,k){let V=S;d(S)&&(V=Ko(S)),l.push(g+k+"="+encodeURIComponent(V))})}catch(S){throw l.push(g+"type="+encodeURIComponent("_badmap")),S}}function Rs(o){this.l=o.Ub||null,this.j=o.eb||!1}N(Rs,Wo),Rs.prototype.g=function(){return new Br(this.l,this.j)},Rs.prototype.i=(function(o){return function(){return o}})({});function Br(o,l){Se.call(this),this.D=o,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}N(Br,Se),n=Br.prototype,n.open=function(o,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=l,this.readyState=1,Ps(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let l={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(l.body=o),(this.D||c).fetch(new Request(this.A,l)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,xs(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Ps(this)),this.g&&(this.readyState=3,Ps(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Cd(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Cd(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var l=o.value?o.value:new Uint8Array(0);(l=this.v.decode(l,{stream:!o.done}))&&(this.response=this.responseText+=l)}o.done?xs(this):Ps(this),this.readyState==3&&Cd(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,xs(this))},n.Qa=function(o){this.g&&(this.response=o,xs(this))},n.ga=function(){this.g&&xs(this)};function xs(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Ps(o)}n.setRequestHeader=function(o,l){this.u.append(o,l)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],l=this.h.entries();for(var h=l.next();!h.done;)h=h.value,o.push(h[0]+": "+h[1]),h=l.next();return o.join(`\r
`)};function Ps(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Br.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Nd(o){let l="";return K(o,function(h,g){l+=g,l+=":",l+=h,l+=`\r
`}),l}function ra(o,l,h){e:{for(g in h){var g=!1;break e}g=!0}g||(h=Nd(h),typeof o=="string"?h!=null&&encodeURIComponent(String(h)):oe(o,l,h))}function le(o){Se.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}N(le,Se);var ly=/^https?$/i,uy=["POST","PUT"];n=le.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,l,h,g){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);l=l?l.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():Yo.g(),this.v=this.o?ad(this.o):ad(Yo),this.g.onreadystatechange=v(this.Ea,this);try{this.B=!0,this.g.open(l,String(o),!0),this.B=!1}catch(k){Dd(this,k);return}if(o=h||"",h=new Map(this.headers),g)if(Object.getPrototypeOf(g)===Object.prototype)for(var S in g)h.set(S,g[S]);else if(typeof g.keys=="function"&&typeof g.get=="function")for(let k of g.keys())h.set(k,g.get(k));else throw Error("Unknown input type for opt_headers: "+String(g));g=Array.from(h.keys()).find(k=>k.toLowerCase()=="content-type"),S=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(uy,l,void 0))||g||S||h.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[k,V]of h)this.g.setRequestHeader(k,V);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Ld(this),this.u=!0,this.g.send(o),this.u=!1}catch(k){Dd(this,k)}};function Dd(o,l){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=l,o.m=5,Od(o),jr(o)}function Od(o){o.A||(o.A=!0,Ne(o,"complete"),Ne(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Ne(this,"complete"),Ne(this,"abort"),jr(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),jr(this,!0)),le.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?$d(this):this.bb())},n.bb=function(){$d(this)};function $d(o){if(o.h&&typeof a<"u"&&(!o.v[1]||dt(o)!=4||o.Z()!=2)){if(o.u&&dt(o)==4)sd(o.Ea,0,o);else if(Ne(o,"readystatechange"),dt(o)==4){o.h=!1;try{let V=o.Z();e:switch(V){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var h;if(!(h=l)){var g;if(g=V===0){var S=String(o.D).match(Ad)[1]||null;!S&&c.self&&c.self.location&&(S=c.self.location.protocol.slice(0,-1)),g=!ly.test(S?S.toLowerCase():"")}h=g}if(h)Ne(o,"complete"),Ne(o,"success");else{o.m=6;try{var k=2<dt(o)?o.g.statusText:""}catch{k=""}o.l=k+" ["+o.Z()+"]",Od(o)}}finally{jr(o)}}}}function jr(o,l){if(o.g){Ld(o);let h=o.g,g=o.v[0]?()=>{}:null;o.g=null,o.v=null,l||Ne(o,"ready");try{h.onreadystatechange=g}catch{}}}function Ld(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function dt(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<dt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var l=this.g.responseText;return o&&l.indexOf(o)==0&&(l=l.substring(o.length)),jg(l)}};function Vd(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function dy(o){let l={};o=(o.g&&2<=dt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let g=0;g<o.length;g++){if($(o[g]))continue;var h=A(o[g]);let S=h[0];if(h=h[1],typeof h!="string")continue;h=h.trim();let k=l[S]||[];l[S]=k,k.push(h)}T(l,function(g){return g.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function ks(o,l,h){return h&&h.internalChannelParams&&h.internalChannelParams[o]||l}function Md(o){this.Aa=0,this.i=[],this.j=new Is,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=ks("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=ks("baseRetryDelayMs",5e3,o),this.cb=ks("retryDelaySeedMs",1e4,o),this.Wa=ks("forwardChannelMaxRetries",2,o),this.wa=ks("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new vd(o&&o.concurrentRequestLimit),this.Da=new ay,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=Md.prototype,n.la=8,n.G=1,n.connect=function(o,l,h,g){De(0),this.W=o,this.H=l||{},h&&g!==void 0&&(this.H.OSID=h,this.H.OAID=g),this.F=this.X,this.I=Kd(this,null,this.W),zr(this)};function ia(o){if(Fd(o),o.G==3){var l=o.U++,h=ut(o.I);if(oe(h,"SID",o.K),oe(h,"RID",l),oe(h,"TYPE","terminate"),Cs(o,h),l=new St(o,o.j,l),l.L=2,l.v=Ur(ut(h)),h=!1,c.navigator&&c.navigator.sendBeacon)try{h=c.navigator.sendBeacon(l.v.toString(),"")}catch{}!h&&c.Image&&(new Image().src=l.v,h=!0),h||(l.g=Wd(l.j,null),l.g.ea(l.v)),l.F=Date.now(),Vr(l)}Gd(o)}function qr(o){o.g&&(aa(o),o.g.cancel(),o.g=null)}function Fd(o){qr(o),o.u&&(c.clearTimeout(o.u),o.u=null),Hr(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function zr(o){if(!bd(o.h)&&!o.s){o.s=!0;var l=o.Ga;Kt||lt(),Fe||(Kt(),Fe=!0),Xe.add(l,o),o.B=0}}function hy(o,l){return wd(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=l.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=ws(v(o.Ga,o,l),Hd(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;let S=new St(this,this.j,o),k=this.o;if(this.S&&(k?(k=m(k),E(k,this.S)):k=this.S),this.m!==null||this.O||(S.H=k,k=null),this.P)e:{for(var l=0,h=0;h<this.i.length;h++){t:{var g=this.i[h];if("__data__"in g.map&&(g=g.map.__data__,typeof g=="string")){g=g.length;break t}g=void 0}if(g===void 0)break;if(l+=g,4096<l){l=h;break e}if(l===4096||h===this.i.length-1){l=h+1;break e}}l=1e3}else l=1e3;l=Bd(this,S,l),h=ut(this.I),oe(h,"RID",o),oe(h,"CVER",22),this.D&&oe(h,"X-HTTP-Session-Id",this.D),Cs(this,h),k&&(this.O?l="headers="+encodeURIComponent(String(Nd(k)))+"&"+l:this.m&&ra(h,this.m,k)),sa(this.h,S),this.Ua&&oe(h,"TYPE","init"),this.P?(oe(h,"$req",l),oe(h,"SID","null"),S.T=!0,Zo(S,h,null)):Zo(S,h,l),this.G=2}}else this.G==3&&(o?Ud(this,o):this.i.length==0||bd(this.h)||Ud(this))};function Ud(o,l){var h;l?h=l.l:h=o.U++;let g=ut(o.I);oe(g,"SID",o.K),oe(g,"RID",h),oe(g,"AID",o.T),Cs(o,g),o.m&&o.o&&ra(g,o.m,o.o),h=new St(o,o.j,h,o.B+1),o.m===null&&(h.H=o.o),l&&(o.i=l.D.concat(o.i)),l=Bd(o,h,1e3),h.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),sa(o.h,h),Zo(h,g,l)}function Cs(o,l){o.H&&K(o.H,function(h,g){oe(l,g,h)}),o.l&&Td({},function(h,g){oe(l,g,h)})}function Bd(o,l,h){h=Math.min(o.i.length,h);var g=o.l?v(o.l.Na,o.l,o):null;e:{var S=o.i;let k=-1;for(;;){let V=["count="+h];k==-1?0<h?(k=S[0].g,V.push("ofs="+k)):k=0:V.push("ofs="+k);let ie=!0;for(let Te=0;Te<h;Te++){let se=S[Te].g,Re=S[Te].map;if(se-=k,0>se)k=Math.max(0,S[Te].g-100),ie=!1;else try{cy(Re,V,"req"+se+"_")}catch{g&&g(Re)}}if(ie){g=V.join("&");break e}}}return o=o.i.splice(0,h),l.D=o,g}function jd(o){if(!o.g&&!o.u){o.Y=1;var l=o.Fa;Kt||lt(),Fe||(Kt(),Fe=!0),Xe.add(l,o),o.v=0}}function oa(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=ws(v(o.Fa,o),Hd(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,qd(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=ws(v(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,De(10),qr(this),qd(this))};function aa(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function qd(o){o.g=new St(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var l=ut(o.qa);oe(l,"RID","rpc"),oe(l,"SID",o.K),oe(l,"AID",o.T),oe(l,"CI",o.F?"0":"1"),!o.F&&o.ja&&oe(l,"TO",o.ja),oe(l,"TYPE","xmlhttp"),Cs(o,l),o.m&&o.o&&ra(l,o.m,o.o),o.L&&(o.g.I=o.L);var h=o.g;o=o.ia,h.L=1,h.v=Ur(ut(l)),h.m=null,h.P=!0,gd(h,o)}n.Za=function(){this.C!=null&&(this.C=null,qr(this),oa(this),De(19))};function Hr(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function zd(o,l){var h=null;if(o.g==l){Hr(o),aa(o),o.g=null;var g=2}else if(na(o.h,l))h=l.D,Id(o.h,l),g=1;else return;if(o.G!=0){if(l.o)if(g==1){h=l.m?l.m.length:0,l=Date.now()-l.F;var S=o.B;g=Or(),Ne(g,new hd(g,h)),zr(o)}else jd(o);else if(S=l.s,S==3||S==0&&0<l.X||!(g==1&&hy(o,l)||g==2&&oa(o)))switch(h&&0<h.length&&(l=o.h,l.i=l.i.concat(h)),S){case 1:Yt(o,5);break;case 4:Yt(o,10);break;case 3:Yt(o,6);break;default:Yt(o,2)}}}function Hd(o,l){let h=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(h*=2),h*l}function Yt(o,l){if(o.j.info("Error code "+l),l==2){var h=v(o.fb,o),g=o.Xa;let S=!g;g=new Jt(g||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Mr(g,"https"),Ur(g),S?iy(g.toString(),h):oy(g.toString(),h)}else De(2);o.G=0,o.l&&o.l.sa(l),Gd(o),Fd(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),De(2)):(this.j.info("Failed to ping google.com"),De(1))};function Gd(o){if(o.G=0,o.ka=[],o.l){let l=Ed(o.h);(l.length!=0||o.i.length!=0)&&(x(o.ka,l),x(o.ka,o.i),o.h.i.length=0,P(o.i),o.i.length=0),o.l.ra()}}function Kd(o,l,h){var g=h instanceof Jt?ut(h):new Jt(h);if(g.g!="")l&&(g.g=l+"."+g.g),Fr(g,g.s);else{var S=c.location;g=S.protocol,l=l?l+"."+S.hostname:S.hostname,S=+S.port;var k=new Jt(null);g&&Mr(k,g),l&&(k.g=l),S&&Fr(k,S),h&&(k.l=h),g=k}return h=o.D,l=o.ya,h&&l&&oe(g,h,l),oe(g,"VER",o.la),Cs(o,g),g}function Wd(o,l,h){if(l&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return l=o.Ca&&!o.pa?new le(new Rs({eb:h})):new le(o.pa),l.Ha(o.J),l}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function Qd(){}n=Qd.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function Gr(){}Gr.prototype.g=function(o,l){return new Oe(o,l)};function Oe(o,l){Se.call(this),this.g=new Md(l),this.l=o,this.h=l&&l.messageUrlParams||null,o=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(o?o["X-WebChannel-Content-Type"]=l.messageContentType:o={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.va&&(o?o["X-WebChannel-Client-Profile"]=l.va:o={"X-WebChannel-Client-Profile":l.va}),this.g.S=o,(o=l&&l.Sb)&&!$(o)&&(this.g.m=o),this.v=l&&l.supportsCrossDomainXhr||!1,this.u=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!$(l)&&(this.g.D=l,o=this.h,o!==null&&l in o&&(o=this.h,l in o&&delete o[l])),this.j=new kn(this)}N(Oe,Se),Oe.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Oe.prototype.close=function(){ia(this.g)},Oe.prototype.o=function(o){var l=this.g;if(typeof o=="string"){var h={};h.__data__=o,o=h}else this.u&&(h={},h.__data__=Ko(o),o=h);l.i.push(new Qg(l.Ya++,o)),l.G==3&&zr(l)},Oe.prototype.N=function(){this.g.l=null,delete this.j,ia(this.g),delete this.g,Oe.aa.N.call(this)};function Jd(o){Qo.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var l=o.__sm__;if(l){e:{for(let h in l){o=h;break e}o=void 0}(this.i=o)&&(o=this.i,l=l!==null&&o in l?l[o]:void 0),this.data=l}else this.data=o}N(Jd,Qo);function Yd(){Jo.call(this),this.status=1}N(Yd,Jo);function kn(o){this.g=o}N(kn,Qd),kn.prototype.ua=function(){Ne(this.g,"a")},kn.prototype.ta=function(o){Ne(this.g,new Jd(o))},kn.prototype.sa=function(o){Ne(this.g,new Yd)},kn.prototype.ra=function(){Ne(this.g,"b")},Gr.prototype.createWebChannel=Gr.prototype.g,Oe.prototype.send=Oe.prototype.o,Oe.prototype.open=Oe.prototype.m,Oe.prototype.close=Oe.prototype.close,gc=yt.createWebChannelTransport=function(){return new Gr},mc=yt.getStatEventTarget=function(){return Or()},fc=yt.Event=Wt,Mi=yt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},$r.NO_ERROR=0,$r.TIMEOUT=8,$r.HTTP_ERROR=6,Zs=yt.ErrorCode=$r,pd.COMPLETE="complete",pc=yt.EventType=pd,cd.EventType=vs,vs.OPEN="a",vs.CLOSE="b",vs.ERROR="c",vs.MESSAGE="d",Se.prototype.listen=Se.prototype.K,Vn=yt.WebChannel=cd,Eb=yt.FetchXmlHttpFactory=Rs,le.prototype.listenOnce=le.prototype.L,le.prototype.getLastError=le.prototype.Ka,le.prototype.getLastErrorCode=le.prototype.Ba,le.prototype.getStatus=le.prototype.Z,le.prototype.getResponseJson=le.prototype.Oa,le.prototype.getResponseText=le.prototype.oa,le.prototype.send=le.prototype.ea,le.prototype.setWithCredentials=le.prototype.Ha,hc=yt.XhrIo=le}).apply(typeof Vi<"u"?Vi:typeof self<"u"?self:typeof window<"u"?window:{});var Pp="@firebase/firestore",kp="4.8.0";var we=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};we.UNAUTHENTICATED=new we(null),we.GOOGLE_CREDENTIALS=new we("google-credentials-uid"),we.FIRST_PARTY=new we("first-party-uid"),we.MOCK_USER=new we("mock-user");var cs="11.10.0";var pn=new kt("@firebase/firestore");function Mn(){return pn.logLevel}function B(n,...e){if(pn.logLevel<=Z.DEBUG){let t=e.map(ou);pn.debug(`Firestore (${cs}): ${n}`,...t)}}function bt(n,...e){if(pn.logLevel<=Z.ERROR){let t=e.map(ou);pn.error(`Firestore (${cs}): ${n}`,...t)}}function Bt(n,...e){if(pn.logLevel<=Z.WARN){let t=e.map(ou);pn.warn(`Firestore (${cs}): ${n}`,...t)}}function ou(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function G(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,Tf(n,s,t)}function Tf(n,e,t){let s=`FIRESTORE (${cs}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw bt(s),new Error(s)}function re(n,e,t,s){let r="Unexpected state";typeof t=="string"?r=t:s=t,n||Tf(e,r,s)}function Q(n,e){return n}var D={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},U=class extends $e{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var _t=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};var Hi=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},wc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(we.UNAUTHENTICATED)))}shutdown(){}},Ic=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Ec=class{constructor(e){this.t=e,this.currentUser=we.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){re(this.o===void 0,42304);let s=this.i,r=u=>this.i!==s?(s=this.i,t(u)):Promise.resolve(),i=new _t;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new _t,e.enqueueRetryable((()=>r(this.currentUser)))};let a=()=>{let u=i;e.enqueueRetryable((async()=>{await u.promise,await r(this.currentUser)}))},c=u=>{B("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((u=>c(u))),setTimeout((()=>{if(!this.auth){let u=this.t.getImmediate({optional:!0});u?c(u):(B("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new _t)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?(B("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(re(typeof s.accessToken=="string",31837,{l:s}),new Hi(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return re(e===null||typeof e=="string",2055,{h:e}),new we(e)}},Tc=class{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=we.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Ac=class{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new Tc(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(we.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},Gi=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Sc=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Le(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){re(this.o===void 0,3512);let s=i=>{i.error!=null&&B("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);let a=i.token!==this.m;return this.m=i.token,B("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>s(i)))};let r=i=>{B("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){let i=this.V.getImmediate({optional:!0});i?r(i):B("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new Gi(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(re(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new Gi(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function Tb(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}function Af(){return new TextEncoder}var ir=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),s="";for(;s.length<20;){let r=Tb(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<t&&(s+=e.charAt(r[i]%62))}return s}};function Y(n,e){return n<e?-1:n>e?1:0}function Rc(n,e){let t=0;for(;t<n.length&&t<e.length;){let s=n.codePointAt(t),r=e.codePointAt(t);if(s!==r){if(s<128&&r<128)return Y(s,r);{let i=Af(),a=Ab(i.encode(Cp(n,t)),i.encode(Cp(e,t)));return a!==0?a:Y(s,r)}}t+=s>65535?2:1}return Y(n.length,e.length)}function Cp(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function Ab(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return Y(n[t],e[t]);return Y(n.length,e.length)}function Gn(n,e,t){return n.length===e.length&&n.every(((s,r)=>t(s,e[r])))}var Np="__name__",Ki=class n{constructor(e,t,s){t===void 0?t=0:t>e.length&&G(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&G(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let s=Math.min(e.length,t.length);for(let r=0;r<s;r++){let i=n.compareSegments(e.get(r),t.get(r));if(i!==0)return i}return Y(e.length,t.length)}static compareSegments(e,t){let s=n.isNumericId(e),r=n.isNumericId(t);return s&&!r?-1:!s&&r?1:s&&r?n.extractNumericId(e).compare(n.extractNumericId(t)):Rc(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return gt.fromString(e.substring(4,e.length-2))}},ce=class n extends Ki{construct(e,t,s){return new n(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let s of e){if(s.indexOf("//")>=0)throw new U(D.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((r=>r.length>0)))}return new n(t)}static emptyPath(){return new n([])}},Sb=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Me=class n extends Ki{construct(e,t,s){return new n(e,t,s)}static isValidIdentifier(e){return Sb.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Np}static keyField(){return new n([Np])}static fromServerFormat(e){let t=[],s="",r=0,i=()=>{if(s.length===0)throw new U(D.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""},a=!1;for(;r<e.length;){let c=e[r];if(c==="\\"){if(r+1===e.length)throw new U(D.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let u=e[r+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new U(D.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=u,r+=2}else c==="`"?(a=!a,r++):c!=="."||a?(s+=c,r++):(i(),r++)}if(i(),a)throw new U(D.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var H=class n{constructor(e){this.path=e}static fromPath(e){return new n(ce.fromString(e))}static fromName(e){return new n(ce.fromString(e).popFirst(5))}static empty(){return new n(ce.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ce.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ce.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ce(e.slice()))}};function Sf(n,e,t){if(!t)throw new U(D.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Rb(n,e,t,s){if(e===!0&&s===!0)throw new U(D.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Dp(n){if(!H.isDocumentKey(n))throw new U(D.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Op(n){if(H.isDocumentKey(n))throw new U(D.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Rf(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Ao(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":G(12329,{type:typeof n})}function Lt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new U(D.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Ao(n);throw new U(D.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function ge(n,e){let t={typeString:n};return e&&(t.value=e),t}function _r(n,e){if(!Rf(n))throw new U(D.INVALID_ARGUMENT,"JSON must be an object");let t;for(let s in e)if(e[s]){let r=e[s].typeString,i="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}let a=n[s];if(r&&typeof a!==r){t=`JSON field '${s}' must be a ${r}.`;break}if(i!==void 0&&a!==i.value){t=`Expected '${s}' field to equal '${i.value}'`;break}}if(t)throw new U(D.INVALID_ARGUMENT,t);return!0}var $p=-62135596800,Lp=1e6,ye=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*Lp);return new n(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new U(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new U(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<$p)throw new U(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new U(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Lp}_compareTo(e){return this.seconds===e.seconds?Y(this.nanoseconds,e.nanoseconds):Y(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(_r(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-$p;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};ye._jsonSchemaVersion="firestore/timestamp/1.0",ye._jsonSchema={type:ge("string",ye._jsonSchemaVersion),seconds:ge("number"),nanoseconds:ge("number")};var J=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new ye(0,0))}static max(){return new n(new ye(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var or=-1,xc=class{constructor(e,t,s,r){this.indexId=e,this.collectionGroup=t,this.fields=s,this.indexState=r}};xc.UNKNOWN_ID=-1;function xb(n,e){let t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,r=J.fromTimestamp(s===1e9?new ye(t+1,0):new ye(t,s));return new fn(r,H.empty(),e)}function Pb(n){return new fn(n.readTime,n.key,or)}var fn=class n{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new n(J.min(),H.empty(),or)}static max(){return new n(J.max(),H.empty(),or)}};function kb(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=H.comparator(n.documentKey,e.documentKey),t!==0?t:Y(n.largestBatchId,e.largestBatchId))}var Cb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Pc=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};async function ls(n){if(n.code!==D.FAILED_PRECONDITION||n.message!==Cb)throw n;B("LocalStore","Unexpectedly lost primary lease")}var O=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&G(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(t,i).next(s,r)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,s)=>{t(e)}))}static reject(e){return new n(((t,s)=>{s(e)}))}static waitFor(e){return new n(((t,s)=>{let r=0,i=0,a=!1;e.forEach((c=>{++r,c.next((()=>{++i,a&&i===r&&t()}),(u=>s(u)))})),a=!0,i===r&&t()}))}static or(e){let t=n.resolve(!1);for(let s of e)t=t.next((r=>r?n.resolve(r):s()));return t}static forEach(e,t){let s=[];return e.forEach(((r,i)=>{s.push(t.call(this,r,i))})),this.waitFor(s)}static mapArray(e,t){return new n(((s,r)=>{let i=e.length,a=new Array(i),c=0;for(let u=0;u<i;u++){let d=u;t(e[d]).next((p=>{a[d]=p,++c,c===i&&s(a)}),(p=>r(p)))}}))}static doWhile(e,t){return new n(((s,r)=>{let i=()=>{e()===!0?t().next((()=>{i()}),r):s()};i()}))}};function Nb(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function us(n){return n.name==="IndexedDbTransactionError"}var Kn=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};Kn.ue=-1;var au=-1;function So(n){return n==null}function ar(n){return n===0&&1/n==-1/0}function Db(n){return typeof n=="number"&&Number.isInteger(n)&&!ar(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var xf="";function Ob(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=Vp(e)),e=$b(n.get(t),e);return Vp(e)}function $b(n,e){let t=e,s=n.length;for(let r=0;r<s;r++){let i=n.charAt(r);switch(i){case"\0":t+="";break;case xf:t+="";break;default:t+=i}}return t}function Vp(n){return n+xf+""}var Lb="remoteDocuments",Pf="owner";var kf="mutationQueues";var Cf="mutations";var Nf="documentMutations",Vb="remoteDocumentsV14";var Df="remoteDocumentGlobal";var Of="targets";var $f="targetDocuments";var Lf="targetGlobal",Vf="collectionParents";var Mf="clientMetadata";var Ff="bundles";var Uf="namedQueries";var Mb="indexConfiguration";var Fb="indexState";var Ub="indexEntries";var Bf="documentOverlays";var Bb="globals";var jb=[kf,Cf,Nf,Lb,Of,Pf,Lf,$f,Mf,Df,Vf,Ff,Uf],tT=[...jb,Bf],qb=[kf,Cf,Nf,Vb,Of,Pf,Lf,$f,Mf,Df,Vf,Ff,Uf,Bf],zb=qb,Hb=[...zb,Mb,Fb,Ub];var nT=[...Hb,Bb];function Mp(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Gt(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function jf(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var ue=class n{constructor(e,t){this.comparator=e,this.root=t||st.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,st.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,st.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){let r=this.comparator(e,s.key);if(r===0)return t+s.left.size;r<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){let e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new jn(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new jn(this.root,e,this.comparator,!1)}getReverseIterator(){return new jn(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new jn(this.root,e,this.comparator,!0)}},jn=class{constructor(e,t,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?s(e.key,t):1,t&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},st=class n{constructor(e,t,s,r,i){this.key=e,this.value=t,this.color=s??n.RED,this.left=r??n.EMPTY,this.right=i??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,r,i){return new n(e??this.key,t??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let r=this,i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,s),null):i===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return n.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw G(43730,{key:this.key,value:this.value});if(this.right.isRed())throw G(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw G(27949);return e+(this.isRed()?0:1)}};st.EMPTY=null,st.RED=!0,st.BLACK=!1;st.EMPTY=new class{constructor(){this.size=0}get key(){throw G(57766)}get value(){throw G(16141)}get color(){throw G(16727)}get left(){throw G(29726)}get right(){throw G(36894)}copy(e,t,s,r,i){return this}insert(e,t,s){return new st(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var Ie=class n{constructor(e){this.comparator=e,this.data=new ue(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){let s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){let r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new Wi(this.data.getIterator())}getIteratorFrom(e){return new Wi(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){let r=t.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},Wi=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var qe=class n{constructor(e){this.fields=e,e.sort(Me.comparator)}static empty(){return new n([])}unionWith(e){let t=new Ie(Me.comparator);for(let s of this.fields)t=t.add(s);for(let s of e)t=t.add(s);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Gn(this.fields,e.fields,((t,s)=>t.isEqual(s)))}};var Qi=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Ce=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Qi("Invalid base64 string: "+i):i}})(e);return new n(t)}static fromUint8Array(e){let t=(function(r){let i="";for(let a=0;a<r.length;++a)i+=String.fromCharCode(r[a]);return i})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let s=new Uint8Array(t.length);for(let r=0;r<t.length;r++)s[r]=t.charCodeAt(r);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return Y(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ce.EMPTY_BYTE_STRING=new Ce("");var Gb=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function wt(n){if(re(!!n,39018),typeof n=="string"){let e=0,t=Gb.exec(n);if(re(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}let s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:ae(n.seconds),nanos:ae(n.nanos)}}function ae(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function It(n){return typeof n=="string"?Ce.fromBase64String(n):Ce.fromUint8Array(n)}var qf="server_timestamp",zf="__type__",Hf="__previous_value__",Gf="__local_write_time__";function cu(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[zf])===null||t===void 0?void 0:t.stringValue)===qf}function Ro(n){let e=n.mapValue.fields[Hf];return cu(e)?Ro(e):e}function cr(n){let e=wt(n.mapValue.fields[Gf].timestampValue);return new ye(e.seconds,e.nanos)}var kc=class{constructor(e,t,s,r,i,a,c,u,d,p){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=u,this.useFetchStreams=d,this.isUsingEmulator=p}},Ji="(default)",Yi=class n{constructor(e,t){this.projectId=e,this.database=t||Ji}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===Ji}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var lu="__type__",Kf="__max__",Fi={mapValue:{fields:{__type__:{stringValue:Kf}}}},uu="__vector__",Wn="value";function jt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?cu(n)?4:Qf(n)?9007199254740991:Wf(n)?10:11:G(28295,{value:n})}function ot(n,e){if(n===e)return!0;let t=jt(n);if(t!==jt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return cr(n).isEqual(cr(e));case 3:return(function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;let a=wt(r.timestampValue),c=wt(i.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(r,i){return It(r.bytesValue).isEqual(It(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(r,i){return ae(r.geoPointValue.latitude)===ae(i.geoPointValue.latitude)&&ae(r.geoPointValue.longitude)===ae(i.geoPointValue.longitude)})(n,e);case 2:return(function(r,i){if("integerValue"in r&&"integerValue"in i)return ae(r.integerValue)===ae(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){let a=ae(r.doubleValue),c=ae(i.doubleValue);return a===c?ar(a)===ar(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return Gn(n.arrayValue.values||[],e.arrayValue.values||[],ot);case 10:case 11:return(function(r,i){let a=r.mapValue.fields||{},c=i.mapValue.fields||{};if(Mp(a)!==Mp(c))return!1;for(let u in a)if(a.hasOwnProperty(u)&&(c[u]===void 0||!ot(a[u],c[u])))return!1;return!0})(n,e);default:return G(52216,{left:n})}}function lr(n,e){return(n.values||[]).find((t=>ot(t,e)))!==void 0}function Qn(n,e){if(n===e)return 0;let t=jt(n),s=jt(e);if(t!==s)return Y(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return Y(n.booleanValue,e.booleanValue);case 2:return(function(i,a){let c=ae(i.integerValue||i.doubleValue),u=ae(a.integerValue||a.doubleValue);return c<u?-1:c>u?1:c===u?0:isNaN(c)?isNaN(u)?0:-1:1})(n,e);case 3:return Fp(n.timestampValue,e.timestampValue);case 4:return Fp(cr(n),cr(e));case 5:return Rc(n.stringValue,e.stringValue);case 6:return(function(i,a){let c=It(i),u=It(a);return c.compareTo(u)})(n.bytesValue,e.bytesValue);case 7:return(function(i,a){let c=i.split("/"),u=a.split("/");for(let d=0;d<c.length&&d<u.length;d++){let p=Y(c[d],u[d]);if(p!==0)return p}return Y(c.length,u.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,a){let c=Y(ae(i.latitude),ae(a.latitude));return c!==0?c:Y(ae(i.longitude),ae(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return Up(n.arrayValue,e.arrayValue);case 10:return(function(i,a){var c,u,d,p;let y=i.fields||{},v=a.fields||{},w=(c=y[Wn])===null||c===void 0?void 0:c.arrayValue,N=(u=v[Wn])===null||u===void 0?void 0:u.arrayValue,P=Y(((d=w?.values)===null||d===void 0?void 0:d.length)||0,((p=N?.values)===null||p===void 0?void 0:p.length)||0);return P!==0?P:Up(w,N)})(n.mapValue,e.mapValue);case 11:return(function(i,a){if(i===Fi.mapValue&&a===Fi.mapValue)return 0;if(i===Fi.mapValue)return 1;if(a===Fi.mapValue)return-1;let c=i.fields||{},u=Object.keys(c),d=a.fields||{},p=Object.keys(d);u.sort(),p.sort();for(let y=0;y<u.length&&y<p.length;++y){let v=Rc(u[y],p[y]);if(v!==0)return v;let w=Qn(c[u[y]],d[p[y]]);if(w!==0)return w}return Y(u.length,p.length)})(n.mapValue,e.mapValue);default:throw G(23264,{le:t})}}function Fp(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return Y(n,e);let t=wt(n),s=wt(e),r=Y(t.seconds,s.seconds);return r!==0?r:Y(t.nanos,s.nanos)}function Up(n,e){let t=n.values||[],s=e.values||[];for(let r=0;r<t.length&&r<s.length;++r){let i=Qn(t[r],s[r]);if(i)return i}return Y(t.length,s.length)}function Jn(n){return Cc(n)}function Cc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let s=wt(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return It(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return H.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",r=!0;for(let i of t.values||[])r?r=!1:s+=",",s+=Cc(i);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){let s=Object.keys(t.fields||{}).sort(),r="{",i=!0;for(let a of s)i?i=!1:r+=",",r+=`${a}:${Cc(t.fields[a])}`;return r+"}"})(n.mapValue):G(61005,{value:n})}function ji(n){switch(jt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Ro(n);return e?16+ji(e):16;case 5:return 2*n.stringValue.length;case 6:return It(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((r,i)=>r+ji(i)),0)})(n.arrayValue);case 10:case 11:return(function(s){let r=0;return Gt(s.fields,((i,a)=>{r+=i.length+ji(a)})),r})(n.mapValue);default:throw G(13486,{value:n})}}function Bp(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Nc(n){return!!n&&"integerValue"in n}function du(n){return!!n&&"arrayValue"in n}function jp(n){return!!n&&"nullValue"in n}function qp(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function qi(n){return!!n&&"mapValue"in n}function Wf(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[lu])===null||t===void 0?void 0:t.stringValue)===uu}function tr(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return Gt(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=tr(s))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=tr(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Qf(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Kf}var rT={mapValue:{fields:{[lu]:{stringValue:uu},[Wn]:{arrayValue:{}}}}};var Ve=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!qi(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=tr(t)}setAll(e){let t=Me.emptyPath(),s={},r=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let u=this.getFieldsMap(t);this.applyChanges(u,s,r),s={},r=[],t=c.popLast()}a?s[c.lastSegment()]=tr(a):r.push(c.lastSegment())}));let i=this.getFieldsMap(t);this.applyChanges(i,s,r)}delete(e){let t=this.field(e.popLast());qi(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return ot(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=t.mapValue.fields[e.get(s)];qi(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,s){Gt(t,((r,i)=>e[r]=i));for(let r of s)delete e[r]}clone(){return new n(tr(this.value))}};function Jf(n){let e=[];return Gt(n.fields,((t,s)=>{let r=new Me([t]);if(qi(s)){let i=Jf(s.mapValue).fields;if(i.length===0)e.push(r);else for(let a of i)e.push(r.child(a))}else e.push(r)})),new qe(e)}var Je=class n{constructor(e,t,s,r,i,a,c){this.key=e,this.documentType=t,this.version=s,this.readTime=r,this.createTime=i,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,J.min(),J.min(),J.min(),Ve.empty(),0)}static newFoundDocument(e,t,s,r){return new n(e,1,t,J.min(),s,r,0)}static newNoDocument(e,t){return new n(e,2,t,J.min(),J.min(),Ve.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,J.min(),J.min(),Ve.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(J.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ve.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ve.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=J.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var Yn=class{constructor(e,t){this.position=e,this.inclusive=t}};function zp(n,e,t){let s=0;for(let r=0;r<n.position.length;r++){let i=e[r],a=n.position[r];if(i.field.isKeyField()?s=H.comparator(H.fromName(a.referenceValue),t.key):s=Qn(a,t.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function Hp(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!ot(n.position[t],e.position[t]))return!1;return!0}var Xn=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function Kb(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var Xi=class{},me=class n extends Xi{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new Oc(e,t,s):t==="array-contains"?new Vc(e,s):t==="in"?new Mc(e,s):t==="not-in"?new Fc(e,s):t==="array-contains-any"?new Uc(e,s):new n(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new $c(e,s):new Lc(e,s)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Qn(t,this.value)):t!==null&&jt(this.value)===jt(t)&&this.matchesComparison(Qn(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return G(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Ye=class n extends Xi{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return Yf(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function Yf(n){return n.op==="and"}function Xf(n){return Wb(n)&&Yf(n)}function Wb(n){for(let e of n.filters)if(e instanceof Ye)return!1;return!0}function Dc(n){if(n instanceof me)return n.field.canonicalString()+n.op.toString()+Jn(n.value);if(Xf(n))return n.filters.map((e=>Dc(e))).join(",");{let e=n.filters.map((t=>Dc(t))).join(",");return`${n.op}(${e})`}}function Zf(n,e){return n instanceof me?(function(s,r){return r instanceof me&&s.op===r.op&&s.field.isEqual(r.field)&&ot(s.value,r.value)})(n,e):n instanceof Ye?(function(s,r){return r instanceof Ye&&s.op===r.op&&s.filters.length===r.filters.length?s.filters.reduce(((i,a,c)=>i&&Zf(a,r.filters[c])),!0):!1})(n,e):void G(19439)}function em(n){return n instanceof me?(function(t){return`${t.field.canonicalString()} ${t.op} ${Jn(t.value)}`})(n):n instanceof Ye?(function(t){return t.op.toString()+" {"+t.getFilters().map(em).join(" ,")+"}"})(n):"Filter"}var Oc=class extends me{constructor(e,t,s){super(e,t,s),this.key=H.fromName(s.referenceValue)}matches(e){let t=H.comparator(e.key,this.key);return this.matchesComparison(t)}},$c=class extends me{constructor(e,t){super(e,"in",t),this.keys=tm("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},Lc=class extends me{constructor(e,t){super(e,"not-in",t),this.keys=tm("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function tm(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>H.fromName(s.referenceValue)))}var Vc=class extends me{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return du(t)&&lr(t.arrayValue,this.value)}},Mc=class extends me{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&lr(this.value.arrayValue,t)}},Fc=class extends me{constructor(e,t){super(e,"not-in",t)}matches(e){if(lr(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!lr(this.value.arrayValue,t)}},Uc=class extends me{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!du(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>lr(this.value.arrayValue,s)))}};var Bc=class{constructor(e,t=null,s=[],r=[],i=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=a,this.endAt=c,this.Pe=null}};function Gp(n,e=null,t=[],s=[],r=null,i=null,a=null){return new Bc(n,e,t,s,r,i,a)}function hu(n){let e=Q(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>Dc(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(i){return i.field.canonicalString()+i.dir})(s))).join(","),So(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>Jn(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>Jn(s))).join(",")),e.Pe=t}return e.Pe}function pu(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!Kb(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!Zf(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!Hp(n.startAt,e.startAt)&&Hp(n.endAt,e.endAt)}function jc(n){return H.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var mn=class{constructor(e,t=null,s=[],r=[],i=null,a="F",c=null,u=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=a,this.startAt=c,this.endAt=u,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function Qb(n,e,t,s,r,i,a,c){return new mn(n,e,t,s,r,i,a,c)}function fu(n){return new mn(n)}function Kp(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function nm(n){return n.collectionGroup!==null}function nr(n){let e=Q(n);if(e.Te===null){e.Te=[];let t=new Set;for(let i of e.explicitOrderBy)e.Te.push(i),t.add(i.field.canonicalString());let s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Ie(Me.comparator);return a.filters.forEach((u=>{u.getFlattenedFilters().forEach((d=>{d.isInequality()&&(c=c.add(d.field))}))})),c})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.Te.push(new Xn(i,s))})),t.has(Me.keyField().canonicalString())||e.Te.push(new Xn(Me.keyField(),s))}return e.Te}function rt(n){let e=Q(n);return e.Ie||(e.Ie=Jb(e,nr(n))),e.Ie}function Jb(n,e){if(n.limitType==="F")return Gp(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((r=>{let i=r.dir==="desc"?"asc":"desc";return new Xn(r.field,i)}));let t=n.endAt?new Yn(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new Yn(n.startAt.position,n.startAt.inclusive):null;return Gp(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function qc(n,e){let t=n.filters.concat([e]);return new mn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function zc(n,e,t){return new mn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function xo(n,e){return pu(rt(n),rt(e))&&n.limitType===e.limitType}function sm(n){return`${hu(rt(n))}|lt:${n.limitType}`}function Fn(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((r=>em(r))).join(", ")}]`),So(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((r=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(r))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((r=>Jn(r))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((r=>Jn(r))).join(",")),`Target(${s})`})(rt(n))}; limitType=${n.limitType})`}function Po(n,e){return e.isFoundDocument()&&(function(s,r){let i=r.key.path;return s.collectionGroup!==null?r.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(i):H.isDocumentKey(s.path)?s.path.isEqual(i):s.path.isImmediateParentOf(i)})(n,e)&&(function(s,r){for(let i of nr(s))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(s,r){for(let i of s.filters)if(!i.matches(r))return!1;return!0})(n,e)&&(function(s,r){return!(s.startAt&&!(function(a,c,u){let d=zp(a,c,u);return a.inclusive?d<=0:d<0})(s.startAt,nr(s),r)||s.endAt&&!(function(a,c,u){let d=zp(a,c,u);return a.inclusive?d>=0:d>0})(s.endAt,nr(s),r))})(n,e)}function Yb(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function rm(n){return(e,t)=>{let s=!1;for(let r of nr(n)){let i=Xb(r,e,t);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function Xb(n,e,t){let s=n.field.isKeyField()?H.comparator(e.key,t.key):(function(i,a,c){let u=a.data.field(i),d=c.data.field(i);return u!==null&&d!==null?Qn(u,d):G(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return G(19790,{direction:n.dir})}}var Et=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(let[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[t]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){Gt(this.inner,((t,s)=>{for(let[r,i]of s)e(r,i)}))}isEmpty(){return jf(this.inner)}size(){return this.innerSize}};var Zb=new ue(H.comparator);function Tt(){return Zb}var im=new ue(H.comparator);function er(...n){let e=im;for(let t of n)e=e.insert(t.key,t);return e}function om(n){let e=im;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function ln(){return sr()}function am(){return sr()}function sr(){return new Et((n=>n.toString()),((n,e)=>n.isEqual(e)))}var ew=new ue(H.comparator),tw=new Ie(H.comparator);function ee(...n){let e=tw;for(let t of n)e=e.add(t);return e}var nw=new Ie(Y);function sw(){return nw}function mu(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ar(e)?"-0":e}}function cm(n){return{integerValue:""+n}}function rw(n,e){return Db(e)?cm(e):mu(n,e)}var Zn=class{constructor(){this._=void 0}};function iw(n,e,t){return n instanceof es?(function(r,i){let a={fields:{[zf]:{stringValue:qf},[Gf]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&cu(i)&&(i=Ro(i)),i&&(a.fields[Hf]=i),{mapValue:a}})(t,e):n instanceof gn?um(n,e):n instanceof yn?dm(n,e):(function(r,i){let a=lm(r,i),c=Wp(a)+Wp(r.Ee);return Nc(a)&&Nc(r.Ee)?cm(c):mu(r.serializer,c)})(n,e)}function ow(n,e,t){return n instanceof gn?um(n,e):n instanceof yn?dm(n,e):t}function lm(n,e){return n instanceof ts?(function(s){return Nc(s)||(function(i){return!!i&&"doubleValue"in i})(s)})(e)?e:{integerValue:0}:null}var es=class extends Zn{},gn=class extends Zn{constructor(e){super(),this.elements=e}};function um(n,e){let t=hm(e);for(let s of n.elements)t.some((r=>ot(r,s)))||t.push(s);return{arrayValue:{values:t}}}var yn=class extends Zn{constructor(e){super(),this.elements=e}};function dm(n,e){let t=hm(e);for(let s of n.elements)t=t.filter((r=>!ot(r,s)));return{arrayValue:{values:t}}}var ts=class extends Zn{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function Wp(n){return ae(n.integerValue||n.doubleValue)}function hm(n){return du(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function aw(n,e){return n.field.isEqual(e.field)&&(function(s,r){return s instanceof gn&&r instanceof gn||s instanceof yn&&r instanceof yn?Gn(s.elements,r.elements,ot):s instanceof ts&&r instanceof ts?ot(s.Ee,r.Ee):s instanceof es&&r instanceof es})(n.transform,e.transform)}var Hc=class{constructor(e,t){this.version=e,this.transformResults=t}},vt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function zi(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var ns=class{};function pm(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new ur(n.key,vt.none()):new _n(n.key,n.data,vt.none());{let t=n.data,s=Ve.empty(),r=new Ie(Me.comparator);for(let i of e.fields)if(!r.has(i)){let a=t.field(i);a===null&&i.length>1&&(i=i.popLast(),a=t.field(i)),a===null?s.delete(i):s.set(i,a),r=r.add(i)}return new at(n.key,s,new qe(r.toArray()),vt.none())}}function cw(n,e,t){n instanceof _n?(function(r,i,a){let c=r.value.clone(),u=Jp(r.fieldTransforms,i,a.transformResults);c.setAll(u),i.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof at?(function(r,i,a){if(!zi(r.precondition,i))return void i.convertToUnknownDocument(a.version);let c=Jp(r.fieldTransforms,i,a.transformResults),u=i.data;u.setAll(fm(r)),u.setAll(c),i.convertToFoundDocument(a.version,u).setHasCommittedMutations()})(n,e,t):(function(r,i,a){i.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function rr(n,e,t,s){return n instanceof _n?(function(i,a,c,u){if(!zi(i.precondition,a))return c;let d=i.value.clone(),p=Yp(i.fieldTransforms,u,a);return d.setAll(p),a.convertToFoundDocument(a.version,d).setHasLocalMutations(),null})(n,e,t,s):n instanceof at?(function(i,a,c,u){if(!zi(i.precondition,a))return c;let d=Yp(i.fieldTransforms,u,a),p=a.data;return p.setAll(fm(i)),p.setAll(d),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((y=>y.field)))})(n,e,t,s):(function(i,a,c){return zi(i.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function lw(n,e){let t=null;for(let s of n.fieldTransforms){let r=e.data.field(s.field),i=lm(s.transform,r||null);i!=null&&(t===null&&(t=Ve.empty()),t.set(s.field,i))}return t||null}function Qp(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,r){return s===void 0&&r===void 0||!(!s||!r)&&Gn(s,r,((i,a)=>aw(i,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var _n=class extends ns{constructor(e,t,s,r=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}},at=class extends ns{constructor(e,t,s,r,i=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function fm(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let s=n.data.field(t);e.set(t,s)}})),e}function Jp(n,e,t){let s=new Map;re(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let r=0;r<t.length;r++){let i=n[r],a=i.transform,c=e.data.field(i.field);s.set(i.field,ow(a,c,t[r]))}return s}function Yp(n,e,t){let s=new Map;for(let r of n){let i=r.transform,a=t.data.field(r.field);s.set(r.field,iw(i,a,e))}return s}var ur=class extends ns{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},Gc=class extends ns{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var Kc=class{constructor(e,t,s,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,t){let s=t.mutationResults;for(let r=0;r<this.mutations.length;r++){let i=this.mutations[r];i.key.isEqual(e.key)&&cw(i,e,s[r])}}applyToLocalView(e,t){for(let s of this.baseMutations)s.key.isEqual(e.key)&&(t=rr(s,e,t,this.localWriteTime));for(let s of this.mutations)s.key.isEqual(e.key)&&(t=rr(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let s=am();return this.mutations.forEach((r=>{let i=e.get(r.key),a=i.overlayedDocument,c=this.applyToLocalView(a,i.mutatedFields);c=t.has(r.key)?null:c;let u=pm(a,c);u!==null&&s.set(r.key,u),a.isValidDocument()||a.convertToNoDocument(J.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),ee())}isEqual(e){return this.batchId===e.batchId&&Gn(this.mutations,e.mutations,((t,s)=>Qp(t,s)))&&Gn(this.baseMutations,e.baseMutations,((t,s)=>Qp(t,s)))}},Wc=class n{constructor(e,t,s,r){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=r}static from(e,t,s){re(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let r=(function(){return ew})(),i=e.mutations;for(let a=0;a<i.length;a++)r=r.insert(i[a].key,s[a].version);return new n(e,t,s,r)}};var Qc=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var Jc=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var pe,ne;function uw(n){switch(n){case D.OK:return G(64938);case D.CANCELLED:case D.UNKNOWN:case D.DEADLINE_EXCEEDED:case D.RESOURCE_EXHAUSTED:case D.INTERNAL:case D.UNAVAILABLE:case D.UNAUTHENTICATED:return!1;case D.INVALID_ARGUMENT:case D.NOT_FOUND:case D.ALREADY_EXISTS:case D.PERMISSION_DENIED:case D.FAILED_PRECONDITION:case D.ABORTED:case D.OUT_OF_RANGE:case D.UNIMPLEMENTED:case D.DATA_LOSS:return!0;default:return G(15467,{code:n})}}function mm(n){if(n===void 0)return bt("GRPC error has no .code"),D.UNKNOWN;switch(n){case pe.OK:return D.OK;case pe.CANCELLED:return D.CANCELLED;case pe.UNKNOWN:return D.UNKNOWN;case pe.DEADLINE_EXCEEDED:return D.DEADLINE_EXCEEDED;case pe.RESOURCE_EXHAUSTED:return D.RESOURCE_EXHAUSTED;case pe.INTERNAL:return D.INTERNAL;case pe.UNAVAILABLE:return D.UNAVAILABLE;case pe.UNAUTHENTICATED:return D.UNAUTHENTICATED;case pe.INVALID_ARGUMENT:return D.INVALID_ARGUMENT;case pe.NOT_FOUND:return D.NOT_FOUND;case pe.ALREADY_EXISTS:return D.ALREADY_EXISTS;case pe.PERMISSION_DENIED:return D.PERMISSION_DENIED;case pe.FAILED_PRECONDITION:return D.FAILED_PRECONDITION;case pe.ABORTED:return D.ABORTED;case pe.OUT_OF_RANGE:return D.OUT_OF_RANGE;case pe.UNIMPLEMENTED:return D.UNIMPLEMENTED;case pe.DATA_LOSS:return D.DATA_LOSS;default:return G(39323,{code:n})}}(ne=pe||(pe={}))[ne.OK=0]="OK",ne[ne.CANCELLED=1]="CANCELLED",ne[ne.UNKNOWN=2]="UNKNOWN",ne[ne.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ne[ne.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ne[ne.NOT_FOUND=5]="NOT_FOUND",ne[ne.ALREADY_EXISTS=6]="ALREADY_EXISTS",ne[ne.PERMISSION_DENIED=7]="PERMISSION_DENIED",ne[ne.UNAUTHENTICATED=16]="UNAUTHENTICATED",ne[ne.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ne[ne.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ne[ne.ABORTED=10]="ABORTED",ne[ne.OUT_OF_RANGE=11]="OUT_OF_RANGE",ne[ne.UNIMPLEMENTED=12]="UNIMPLEMENTED",ne[ne.INTERNAL=13]="INTERNAL",ne[ne.UNAVAILABLE=14]="UNAVAILABLE",ne[ne.DATA_LOSS=15]="DATA_LOSS";var Xp=null;var dw=new gt([4294967295,4294967295],0);function Zp(n){let e=Af().encode(n),t=new dc;return t.update(e),new Uint8Array(t.digest())}function ef(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new gt([t,s],0),new gt([r,i],0)]}var Yc=class n{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new un(`Invalid padding: ${t}`);if(s<0)throw new un(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new un(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new un(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=gt.fromNumber(this.fe)}pe(e,t,s){let r=e.add(t.multiply(gt.fromNumber(s)));return r.compare(dw)===1&&(r=new gt([r.getBits(0),r.getBits(1)],0)),r.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=Zp(e),[s,r]=ef(t);for(let i=0;i<this.hashCount;i++){let a=this.pe(s,r,i);if(!this.ye(a))return!1}return!0}static create(e,t,s){let r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),a=new n(i,r,t);return s.forEach((c=>a.insert(c))),a}insert(e){if(this.fe===0)return;let t=Zp(e),[s,r]=ef(t);for(let i=0;i<this.hashCount;i++){let a=this.pe(s,r,i);this.we(a)}}we(e){let t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}},un=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var Zi=class n{constructor(e,t,s,r,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,s){let r=new Map;return r.set(e,dr.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new n(J.min(),r,new ue(Y),Tt(),ee())}},dr=class n{constructor(e,t,s,r,i){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new n(s,t,ee(),ee(),ee())}};var qn=class{constructor(e,t,s,r){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=r}},eo=class{constructor(e,t){this.targetId=e,this.De=t}},to=class{constructor(e,t,s=Ce.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=r}},no=class{constructor(){this.ve=0,this.Ce=tf(),this.Fe=Ce.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=ee(),t=ee(),s=ee();return this.Ce.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:s=s.add(r);break;default:G(38017,{changeType:i})}})),new dr(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=tf()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,re(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},Xc=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=Tt(),this.je=Ui(),this.Je=Ui(),this.He=new ue(Y)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{let s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:G(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,r)=>{this.nt(r)&&t(r)}))}it(e){let t=e.targetId,s=e.De.count,r=this.st(t);if(r){let i=r.target;if(jc(i))if(s===0){let a=new H(i.path);this.Xe(t,a,Je.newNoDocument(a,J.min()))}else re(s===1,20013,{expectedCount:s});else{let a=this.ot(t);if(a!==s){let c=this._t(e),u=c?this.ut(c,e,a):1;if(u!==0){this.rt(t);let d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,d)}Xp?.ct((function(p,y,v,w,N){var P,x,C,$,F,M;let W={localCacheCount:p,existenceFilterCount:y.count,databaseId:v.database,projectId:v.projectId},K=y.unchangedNames;return K&&(W.bloomFilter={applied:N===0,hashCount:(P=K?.hashCount)!==null&&P!==void 0?P:0,bitmapLength:($=(C=(x=K?.bits)===null||x===void 0?void 0:x.bitmap)===null||C===void 0?void 0:C.length)!==null&&$!==void 0?$:0,padding:(M=(F=K?.bits)===null||F===void 0?void 0:F.padding)!==null&&M!==void 0?M:0,mightContain:T=>{var m;return(m=w?.mightContain(T))!==null&&m!==void 0&&m}}),W})(a,e.De,this.We.lt(),c,u))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:s="",padding:r=0},hashCount:i=0}=t,a,c;try{a=It(s).toUint8Array()}catch(u){if(u instanceof Qi)return Bt("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{c=new Yc(a,r,i)}catch(u){return Bt(u instanceof un?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return c.fe===0?null:c}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){let s=this.We.getRemoteKeysForTarget(t),r=0;return s.forEach((i=>{let a=this.We.lt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,i,null),r++)})),r}Pt(e){let t=new Map;this.Ge.forEach(((i,a)=>{let c=this.st(a);if(c){if(i.current&&jc(c.target)){let u=new H(c.target.path);this.Tt(u).has(a)||this.It(a,u)||this.Xe(a,u,Je.newNoDocument(u,e))}i.Ne&&(t.set(a,i.Le()),i.ke())}}));let s=ee();this.Je.forEach(((i,a)=>{let c=!0;a.forEachWhile((u=>{let d=this.st(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(s=s.add(i))})),this.ze.forEach(((i,a)=>a.setReadTime(e)));let r=new Zi(e,t,this.He,this.ze,s);return this.ze=Tt(),this.je=Ui(),this.Je=Ui(),this.He=new ue(Y),r}Ze(e,t){if(!this.nt(e))return;let s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;let r=this.tt(e);this.It(e,t)?r.qe(t,1):r.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new no,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Ie(Y),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Ie(Y),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||B("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new no),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function Ui(){return new ue(H.comparator)}function tf(){return new ue(H.comparator)}var hw={asc:"ASCENDING",desc:"DESCENDING"},pw={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},fw={and:"AND",or:"OR"},Zc=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function el(n,e){return n.useProto3Json||So(e)?e:{value:e}}function so(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function gm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function mw(n,e){return so(n,e.toTimestamp())}function it(n){return re(!!n,49232),J.fromTimestamp((function(t){let s=wt(t);return new ye(s.seconds,s.nanos)})(n))}function gu(n,e){return tl(n,e).canonicalString()}function tl(n,e){let t=(function(r){return new ce(["projects",r.projectId,"databases",r.database])})(n).child("documents");return e===void 0?t:t.child(e)}function ym(n){let e=ce.fromString(n);return re(Im(e),10190,{key:e.toString()}),e}function nl(n,e){return gu(n.databaseId,e.path)}function yc(n,e){let t=ym(e);if(t.get(1)!==n.databaseId.projectId)throw new U(D.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new U(D.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new H(vm(t))}function _m(n,e){return gu(n.databaseId,e)}function gw(n){let e=ym(n);return e.length===4?ce.emptyPath():vm(e)}function sl(n){return new ce(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function vm(n){return re(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function nf(n,e,t){return{name:nl(n,e),fields:t.value.mapValue.fields}}function yw(n,e){let t;if("targetChange"in e){e.targetChange;let s=(function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:G(39313,{state:d})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(d,p){return d.useProto3Json?(re(p===void 0||typeof p=="string",58123),Ce.fromBase64String(p||"")):(re(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),Ce.fromUint8Array(p||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(d){let p=d.code===void 0?D.UNKNOWN:mm(d.code);return new U(p,d.message||"")})(a);t=new to(s,r,i,c||null)}else if("documentChange"in e){e.documentChange;let s=e.documentChange;s.document,s.document.name,s.document.updateTime;let r=yc(n,s.document.name),i=it(s.document.updateTime),a=s.document.createTime?it(s.document.createTime):J.min(),c=new Ve({mapValue:{fields:s.document.fields}}),u=Je.newFoundDocument(r,i,a,c),d=s.targetIds||[],p=s.removedTargetIds||[];t=new qn(d,p,u.key,u)}else if("documentDelete"in e){e.documentDelete;let s=e.documentDelete;s.document;let r=yc(n,s.document),i=s.readTime?it(s.readTime):J.min(),a=Je.newNoDocument(r,i),c=s.removedTargetIds||[];t=new qn([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let s=e.documentRemove;s.document;let r=yc(n,s.document),i=s.removedTargetIds||[];t=new qn([],i,r,null)}else{if(!("filter"in e))return G(11601,{At:e});{e.filter;let s=e.filter;s.targetId;let{count:r=0,unchangedNames:i}=s,a=new Jc(r,i),c=s.targetId;t=new eo(c,a)}}return t}function _w(n,e){let t;if(e instanceof _n)t={update:nf(n,e.key,e.value)};else if(e instanceof ur)t={delete:nl(n,e.key)};else if(e instanceof at)t={update:nf(n,e.key,e.data),updateMask:Rw(e.fieldMask)};else{if(!(e instanceof Gc))return G(16599,{Rt:e.type});t={verify:nl(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(i,a){let c=a.transform;if(c instanceof es)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof gn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof yn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof ts)return{fieldPath:a.field.canonicalString(),increment:c.Ee};throw G(20930,{transform:a.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:mw(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:G(27497)})(n,e.precondition)),t}function vw(n,e){return n&&n.length>0?(re(e!==void 0,14353),n.map((t=>(function(r,i){let a=r.updateTime?it(r.updateTime):it(i);return a.isEqual(J.min())&&(a=it(i)),new Hc(a,r.transformResults||[])})(t,e)))):[]}function bw(n,e){return{documents:[_m(n,e.path)]}}function ww(n,e){let t={structuredQuery:{}},s=e.path,r;e.collectionGroup!==null?(r=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=_m(n,r);let i=(function(d){if(d.length!==0)return wm(Ye.create(d,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let a=(function(d){if(d.length!==0)return d.map((p=>(function(v){return{field:Un(v.field),direction:Tw(v.dir)}})(p)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=el(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(d){return{before:d.inclusive,values:d.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(d){return{before:!d.inclusive,values:d.position}})(e.endAt)),{Vt:t,parent:r}}function Iw(n){let e=gw(n.parent),t=n.structuredQuery,s=t.from?t.from.length:0,r=null;if(s>0){re(s===1,65062);let p=t.from[0];p.allDescendants?r=p.collectionId:e=e.child(p.collectionId)}let i=[];t.where&&(i=(function(y){let v=bm(y);return v instanceof Ye&&Xf(v)?v.getFilters():[v]})(t.where));let a=[];t.orderBy&&(a=(function(y){return y.map((v=>(function(N){return new Xn(Bn(N.field),(function(x){switch(x){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(N.direction))})(v)))})(t.orderBy));let c=null;t.limit&&(c=(function(y){let v;return v=typeof y=="object"?y.value:y,So(v)?null:v})(t.limit));let u=null;t.startAt&&(u=(function(y){let v=!!y.before,w=y.values||[];return new Yn(w,v)})(t.startAt));let d=null;return t.endAt&&(d=(function(y){let v=!y.before,w=y.values||[];return new Yn(w,v)})(t.endAt)),Qb(e,r,a,i,c,"F",u,d)}function Ew(n,e){let t=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return G(28987,{purpose:r})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function bm(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let s=Bn(t.unaryFilter.field);return me.create(s,"==",{doubleValue:NaN});case"IS_NULL":let r=Bn(t.unaryFilter.field);return me.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Bn(t.unaryFilter.field);return me.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Bn(t.unaryFilter.field);return me.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return G(61313);default:return G(60726)}})(n):n.fieldFilter!==void 0?(function(t){return me.create(Bn(t.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return G(58110);default:return G(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Ye.create(t.compositeFilter.filters.map((s=>bm(s))),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return G(1026)}})(t.compositeFilter.op))})(n):G(30097,{filter:n})}function Tw(n){return hw[n]}function Aw(n){return pw[n]}function Sw(n){return fw[n]}function Un(n){return{fieldPath:n.canonicalString()}}function Bn(n){return Me.fromServerFormat(n.fieldPath)}function wm(n){return n instanceof me?(function(t){if(t.op==="=="){if(qp(t.value))return{unaryFilter:{field:Un(t.field),op:"IS_NAN"}};if(jp(t.value))return{unaryFilter:{field:Un(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(qp(t.value))return{unaryFilter:{field:Un(t.field),op:"IS_NOT_NAN"}};if(jp(t.value))return{unaryFilter:{field:Un(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Un(t.field),op:Aw(t.op),value:t.value}}})(n):n instanceof Ye?(function(t){let s=t.getFilters().map((r=>wm(r)));return s.length===1?s[0]:{compositeFilter:{op:Sw(t.op),filters:s}}})(n):G(54877,{filter:n})}function Rw(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Im(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var hr=class n{constructor(e,t,s,r,i=J.min(),a=J.min(),c=Ce.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=u}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var rl=class{constructor(e){this.gt=e}};function xw(n){let e=Iw({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?zc(e,e.limit,"L"):e}var ro=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(ae(e.integerValue));else if("doubleValue"in e){let s=ae(e.doubleValue);isNaN(s)?this.Ct(t,13):(this.Ct(t,15),ar(s)?t.Ft(0):t.Ft(s))}else if("timestampValue"in e){let s=e.timestampValue;this.Ct(t,20),typeof s=="string"&&(s=wt(s)),t.Mt(`${s.seconds||""}`),t.Ft(s.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(It(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let s=e.geoPointValue;this.Ct(t,45),t.Ft(s.latitude||0),t.Ft(s.longitude||0)}else"mapValue"in e?Qf(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):Wf(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):G(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let s=e.fields||{};this.Ct(t,55);for(let r of Object.keys(s))this.xt(r,t),this.Dt(s[r],t)}Lt(e,t){var s,r;let i=e.fields||{};this.Ct(t,53);let a=Wn,c=((r=(s=i[a].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.length)||0;this.Ct(t,15),t.Ft(ae(c)),this.xt(a,t),this.Dt(i[a],t)}qt(e,t){let s=e.values||[];this.Ct(t,50);for(let r of s)this.Dt(r,t)}Bt(e,t){this.Ct(t,37),H.fromName(e).path.forEach((s=>{this.Ct(t,60),this.$t(s,t)}))}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};ro.Ut=new ro;var il=class{constructor(){this.Dn=new ol}addToCollectionParentIndex(e,t){return this.Dn.add(t),O.resolve()}getCollectionParents(e,t){return O.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return O.resolve()}deleteFieldIndex(e,t){return O.resolve()}deleteAllFieldIndexes(e){return O.resolve()}createTargetIndexes(e,t){return O.resolve()}getDocumentsMatchingTarget(e,t){return O.resolve(null)}getIndexType(e,t){return O.resolve(0)}getFieldIndexes(e,t){return O.resolve([])}getNextCollectionGroupToUpdate(e){return O.resolve(null)}getMinOffset(e,t){return O.resolve(fn.min())}getMinOffsetFromCollectionGroup(e,t){return O.resolve(fn.min())}updateCollectionGroup(e,t,s){return O.resolve()}updateIndexEntries(e,t){return O.resolve()}},ol=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),s=e.popLast(),r=this.index[t]||new Ie(ce.comparator),i=!r.has(s);return this.index[t]=r.add(s),i}has(e){let t=e.lastSegment(),s=e.popLast(),r=this.index[t];return r&&r.has(s)}getEntries(e){return(this.index[e]||new Ie(ce.comparator)).toArray()}};var iT=new Uint8Array(0);var sf={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Em=41943040,je=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}};je.DEFAULT_COLLECTION_PERCENTILE=10,je.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,je.DEFAULT=new je(Em,je.DEFAULT_COLLECTION_PERCENTILE,je.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),je.DISABLED=new je(-1,0,0);var pr=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var rf="LruGarbageCollector",Pw=1048576;function of([n,e],[t,s]){let r=Y(n,t);return r===0?Y(e,s):r}var al=class{constructor(e){this.Tr=e,this.buffer=new Ie(of),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let s=this.buffer.last();of(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}},cl=class{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){B(rf,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){us(t)?B(rf,"Ignoring IndexedDB error during garbage collection: ",t):await ls(t)}await this.Rr(3e5)}))}},ll=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return O.resolve(Kn.ue);let s=new al(t);return this.Vr.forEachTarget(e,(r=>s.Er(r.sequenceNumber))).next((()=>this.Vr.gr(e,(r=>s.Er(r))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(B("LruGarbageCollector","Garbage collection skipped; disabled"),O.resolve(sf)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(B("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),sf):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,r,i,a,c,u,d,p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((y=>(y>this.params.maximumSequenceNumbersToCollect?(B("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${y}`),r=this.params.maximumSequenceNumbersToCollect):r=y,a=Date.now(),this.nthSequenceNumber(e,r)))).next((y=>(s=y,c=Date.now(),this.removeTargets(e,s,t)))).next((y=>(i=y,u=Date.now(),this.removeOrphanedDocuments(e,s)))).next((y=>(d=Date.now(),Mn()<=Z.DEBUG&&B("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${r} in `+(c-a)+`ms
	Removed ${i} targets in `+(u-c)+`ms
	Removed ${y} documents in `+(d-u)+`ms
Total Duration: ${d-p}ms`),O.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:y}))))}};function kw(n,e){return new ll(n,e)}var ul=class{constructor(){this.changes=new Et((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Je.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let s=this.changes.get(t);return s!==void 0?O.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var dl=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var hl=class{constructor(e,t,s,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((r=>(s=r,this.remoteDocumentCache.getEntry(e,t)))).next((r=>(s!==null&&rr(s.mutation,r,qe.empty(),ye.now()),r)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,ee()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=ee()){let r=ln();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,s).next((i=>{let a=er();return i.forEach(((c,u)=>{a=a.insert(c,u.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let s=ln();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,ee())))}populateOverlays(e,t,s){let r=[];return s.forEach((i=>{t.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,s,r){let i=Tt(),a=sr(),c=(function(){return sr()})();return t.forEach(((u,d)=>{let p=s.get(d.key);r.has(d.key)&&(p===void 0||p.mutation instanceof at)?i=i.insert(d.key,d):p!==void 0?(a.set(d.key,p.mutation.getFieldMask()),rr(p.mutation,d,p.mutation.getFieldMask(),ye.now())):a.set(d.key,qe.empty())})),this.recalculateAndSaveOverlays(e,i).next((u=>(u.forEach(((d,p)=>a.set(d,p))),t.forEach(((d,p)=>{var y;return c.set(d,new dl(p,(y=a.get(d))!==null&&y!==void 0?y:null))})),c)))}recalculateAndSaveOverlays(e,t){let s=sr(),r=new ue(((a,c)=>a-c)),i=ee();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((u=>{let d=t.get(u);if(d===null)return;let p=s.get(u)||qe.empty();p=c.applyToLocalView(d,p),s.set(u,p);let y=(r.get(c.batchId)||ee()).add(u);r=r.insert(c.batchId,y)}))})).next((()=>{let a=[],c=r.getReverseIterator();for(;c.hasNext();){let u=c.getNext(),d=u.key,p=u.value,y=am();p.forEach((v=>{if(!i.has(v)){let w=pm(t.get(v),s.get(v));w!==null&&y.set(v,w),i=i.add(v)}})),a.push(this.documentOverlayCache.saveOverlays(e,d,y))}return O.waitFor(a)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,r){return(function(a){return H.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):nm(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,r):this.getDocumentsMatchingCollectionQuery(e,t,s,r)}getNextDocuments(e,t,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,r).next((i=>{let a=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,r-i.size):O.resolve(ln()),c=or,u=i;return a.next((d=>O.forEach(d,((p,y)=>(c<y.largestBatchId&&(c=y.largestBatchId),i.get(p)?O.resolve():this.remoteDocumentCache.getEntry(e,p).next((v=>{u=u.insert(p,v)}))))).next((()=>this.populateOverlays(e,d,i))).next((()=>this.computeViews(e,u,d,ee()))).next((p=>({batchId:c,changes:om(p)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new H(t)).next((s=>{let r=er();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,r){let i=t.collectionGroup,a=er();return this.indexManager.getCollectionParents(e,i).next((c=>O.forEach(c,(u=>{let d=(function(y,v){return new mn(v,null,y.explicitOrderBy.slice(),y.filters.slice(),y.limit,y.limitType,y.startAt,y.endAt)})(t,u.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,s,r).next((p=>{p.forEach(((y,v)=>{a=a.insert(y,v)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,s,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((a=>(i=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,i,r)))).next((a=>{i.forEach(((u,d)=>{let p=d.getKey();a.get(p)===null&&(a=a.insert(p,Je.newInvalidDocument(p)))}));let c=er();return a.forEach(((u,d)=>{let p=i.get(u);p!==void 0&&rr(p.mutation,d,qe.empty(),ye.now()),Po(t,d)&&(c=c.insert(u,d))})),c}))}};var pl=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return O.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(r){return{id:r.id,version:r.version,createTime:it(r.createTime)}})(t)),O.resolve()}getNamedQuery(e,t){return O.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(r){return{name:r.name,query:xw(r.bundledQuery),readTime:it(r.readTime)}})(t)),O.resolve()}};var fl=class{constructor(){this.overlays=new ue(H.comparator),this.kr=new Map}getOverlay(e,t){return O.resolve(this.overlays.get(t))}getOverlays(e,t){let s=ln();return O.forEach(t,(r=>this.getOverlay(e,r).next((i=>{i!==null&&s.set(r,i)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((r,i)=>{this.wt(e,t,i)})),O.resolve()}removeOverlaysForBatchId(e,t,s){let r=this.kr.get(s);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(s)),O.resolve()}getOverlaysForCollection(e,t,s){let r=ln(),i=t.length+1,a=new H(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let u=c.getNext().value,d=u.getKey();if(!t.isPrefixOf(d.path))break;d.path.length===i&&u.largestBatchId>s&&r.set(u.getKey(),u)}return O.resolve(r)}getOverlaysForCollectionGroup(e,t,s,r){let i=new ue(((d,p)=>d-p)),a=this.overlays.getIterator();for(;a.hasNext();){let d=a.getNext().value;if(d.getKey().getCollectionGroup()===t&&d.largestBatchId>s){let p=i.get(d.largestBatchId);p===null&&(p=ln(),i=i.insert(d.largestBatchId,p)),p.set(d.getKey(),d)}}let c=ln(),u=i.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach(((d,p)=>c.set(d,p))),!(c.size()>=r)););return O.resolve(c)}wt(e,t,s){let r=this.overlays.get(s.key);if(r!==null){let a=this.kr.get(r.largestBatchId).delete(s.key);this.kr.set(r.largestBatchId,a)}this.overlays=this.overlays.insert(s.key,new Qc(t,s));let i=this.kr.get(t);i===void 0&&(i=ee(),this.kr.set(t,i)),this.kr.set(t,i.add(s.key))}};var ml=class{constructor(){this.sessionToken=Ce.EMPTY_BYTE_STRING}getSessionToken(e){return O.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,O.resolve()}};var fr=class{constructor(){this.qr=new Ie(fe.Qr),this.$r=new Ie(fe.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let s=new fe(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new fe(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){let t=new H(new ce([])),s=new fe(t,e),r=new fe(t,e+1),i=[];return this.$r.forEachInRange([s,r],(a=>{this.Wr(a),i.push(a.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new H(new ce([])),s=new fe(t,e),r=new fe(t,e+1),i=ee();return this.$r.forEachInRange([s,r],(a=>{i=i.add(a.key)})),i}containsKey(e){let t=new fe(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}},fe=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return H.comparator(e.key,t.key)||Y(e.Hr,t.Hr)}static Ur(e,t){return Y(e.Hr,t.Hr)||H.comparator(e.key,t.key)}};var gl=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Ie(fe.Qr)}checkEmpty(e){return O.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,r){let i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new Kc(i,t,s,r);this.mutationQueue.push(a);for(let c of r)this.Yr=this.Yr.add(new fe(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return O.resolve(a)}lookupMutationBatch(e,t){return O.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let s=t+1,r=this.Xr(s),i=r<0?0:r;return O.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return O.resolve(this.mutationQueue.length===0?au:this.er-1)}getAllMutationBatches(e){return O.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let s=new fe(t,0),r=new fe(t,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([s,r],(a=>{let c=this.Zr(a.Hr);i.push(c)})),O.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new Ie(Y);return t.forEach((r=>{let i=new fe(r,0),a=new fe(r,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,a],(c=>{s=s.add(c.Hr)}))})),O.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){let s=t.path,r=s.length+1,i=s;H.isDocumentKey(i)||(i=i.child(""));let a=new fe(new H(i),0),c=new Ie(Y);return this.Yr.forEachWhile((u=>{let d=u.key.path;return!!s.isPrefixOf(d)&&(d.length===r&&(c=c.add(u.Hr)),!0)}),a),O.resolve(this.ei(c))}ei(e){let t=[];return e.forEach((s=>{let r=this.Zr(s);r!==null&&t.push(r)})),t}removeMutationBatch(e,t){re(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return O.forEach(t.mutations,(r=>{let i=new fe(r.key,t.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){let s=new fe(t,0),r=this.Yr.firstAfterOrEqual(s);return O.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,O.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var yl=class{constructor(e){this.ni=e,this.docs=(function(){return new ue(H.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let s=t.key,r=this.docs.get(s),i=r?r.size:0,a=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:a}),this.size+=a-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let s=this.docs.get(t);return O.resolve(s?s.document.mutableCopy():Je.newInvalidDocument(t))}getEntries(e,t){let s=Tt();return t.forEach((r=>{let i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():Je.newInvalidDocument(r))})),O.resolve(s)}getDocumentsMatchingQuery(e,t,s,r){let i=Tt(),a=t.path,c=new H(a.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){let{key:d,value:{document:p}}=u.getNext();if(!a.isPrefixOf(d.path))break;d.path.length>a.length+1||kb(Pb(p),s)<=0||(r.has(p.key)||Po(t,p))&&(i=i.insert(p.key,p.mutableCopy()))}return O.resolve(i)}getAllFromCollectionGroup(e,t,s,r){G(9500)}ri(e,t){return O.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new _l(this)}getSize(e){return O.resolve(this.size)}},_l=class extends ul{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach(((s,r)=>{r.isValidDocument()?t.push(this.Or.addEntry(e,r)):this.Or.removeEntry(s)})),O.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var vl=class{constructor(e){this.persistence=e,this.ii=new Et((t=>hu(t)),pu),this.lastRemoteSnapshotVersion=J.min(),this.highestTargetId=0,this.si=0,this.oi=new fr,this.targetCount=0,this._i=pr.ar()}forEachTarget(e,t){return this.ii.forEach(((s,r)=>t(r))),O.resolve()}getLastRemoteSnapshotVersion(e){return O.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return O.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),O.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),O.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new pr(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,O.resolve()}updateTargetData(e,t){return this.hr(t),O.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,O.resolve()}removeTargets(e,t,s){let r=0,i=[];return this.ii.forEach(((a,c)=>{c.sequenceNumber<=t&&s.get(c.targetId)===null&&(this.ii.delete(a),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),r++)})),O.waitFor(i).next((()=>r))}getTargetCount(e){return O.resolve(this.targetCount)}getTargetData(e,t){let s=this.ii.get(t)||null;return O.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),O.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);let r=this.persistence.referenceDelegate,i=[];return r&&t.forEach((a=>{i.push(r.markPotentiallyOrphaned(e,a))})),O.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),O.resolve()}getMatchingKeysForTargetId(e,t){let s=this.oi.Jr(t);return O.resolve(s)}containsKey(e,t){return O.resolve(this.oi.containsKey(t))}};var io=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new Kn(0),this.ci=!1,this.ci=!0,this.li=new ml,this.referenceDelegate=e(this),this.hi=new vl(this),this.indexManager=new il,this.remoteDocumentCache=(function(r){return new yl(r)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new rl(t),this.Ti=new pl(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new fl,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new gl(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){B("MemoryPersistence","Starting transaction:",e);let r=new bl(this.ui.next());return this.referenceDelegate.Ii(),s(r).next((i=>this.referenceDelegate.di(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ei(e,t){return O.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}},bl=class extends Pc{constructor(e){super(),this.currentSequenceNumber=e}},wl=class n{constructor(e){this.persistence=e,this.Ai=new fr,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw G(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),O.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),O.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),O.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((r=>this.mi.add(r.toString())));let s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((r=>{r.forEach((i=>this.mi.add(i.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return O.forEach(this.mi,(s=>{let r=H.fromPath(s);return this.fi(e,r).next((i=>{i||t.removeEntry(r,J.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return O.or([()=>O.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},oo=class n{constructor(e,t){this.persistence=e,this.gi=new Et((s=>Ob(s.path)),((s,r)=>s.isEqual(r))),this.garbageCollector=kw(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return O.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((r=>s+r))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return O.forEach(this.gi,((s,r)=>this.Sr(e,s,r).next((i=>i?O.resolve():t(r)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0,r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ri(e,(a=>this.Sr(e,a,t).next((c=>{c||(s++,i.removeEntry(a,J.min()))})))).next((()=>i.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),O.resolve()}removeTarget(e,t){let s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),O.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),O.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),O.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=ji(e.data.value)),t}Sr(e,t,s){return O.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let r=this.gi.get(t);return O.resolve(r!==void 0&&r>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var Il=class n{constructor(e,t,s,r){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=r}static Es(e,t){let s=ee(),r=ee();for(let i of t.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new n(e,t.fromCache,s,r)}};var El=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var Tl=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return dh()?8:Nb(ve())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,r){let i={result:null};return this.ps(e,t).next((a=>{i.result=a})).next((()=>{if(!i.result)return this.ys(e,t,r,s).next((a=>{i.result=a}))})).next((()=>{if(i.result)return;let a=new El;return this.ws(e,t,a).next((c=>{if(i.result=c,this.Rs)return this.Ss(e,t,a,c.size)}))})).next((()=>i.result))}Ss(e,t,s,r){return s.documentReadCount<this.Vs?(Mn()<=Z.DEBUG&&B("QueryEngine","SDK will not create cache indexes for query:",Fn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),O.resolve()):(Mn()<=Z.DEBUG&&B("QueryEngine","Query:",Fn(t),"scans",s.documentReadCount,"local documents and returns",r,"documents as results."),s.documentReadCount>this.fs*r?(Mn()<=Z.DEBUG&&B("QueryEngine","The SDK decides to create cache indexes for query:",Fn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,rt(t))):O.resolve())}ps(e,t){if(Kp(t))return O.resolve(null);let s=rt(t);return this.indexManager.getIndexType(e,s).next((r=>r===0?null:(t.limit!==null&&r===1&&(t=zc(t,null,"F"),s=rt(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((i=>{let a=ee(...i);return this.gs.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,s).next((u=>{let d=this.bs(t,c);return this.Ds(t,d,a,u.readTime)?this.ps(e,zc(t,null,"F")):this.vs(e,d,t,u)}))))})))))}ys(e,t,s,r){return Kp(t)||r.isEqual(J.min())?O.resolve(null):this.gs.getDocuments(e,s).next((i=>{let a=this.bs(t,i);return this.Ds(t,a,s,r)?O.resolve(null):(Mn()<=Z.DEBUG&&B("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),Fn(t)),this.vs(e,a,t,xb(r,or)).next((c=>c)))}))}bs(e,t){let s=new Ie(rm(e));return t.forEach(((r,i)=>{Po(e,i)&&(s=s.add(i))})),s}Ds(e,t,s,r){if(e.limit===null)return!1;if(s.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}ws(e,t,s){return Mn()<=Z.DEBUG&&B("QueryEngine","Using full collection scan to execute query:",Fn(t)),this.gs.getDocumentsMatchingQuery(e,t,fn.min(),s)}vs(e,t,s,r){return this.gs.getDocumentsMatchingQuery(e,s,r).next((i=>(t.forEach((a=>{i=i.insert(a.key,a)})),i)))}};var yu="LocalStore",Cw=3e8,Al=class{constructor(e,t,s,r){this.persistence=e,this.Cs=t,this.serializer=r,this.Fs=new ue(Y),this.Ms=new Et((i=>hu(i)),pu),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new hl(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}};function Nw(n,e,t,s){return new Al(n,e,t,s)}async function Tm(n,e){let t=Q(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let r;return t.mutationQueue.getAllMutationBatches(s).next((i=>(r=i,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((i=>{let a=[],c=[],u=ee();for(let d of r){a.push(d.batchId);for(let p of d.mutations)u=u.add(p.key)}for(let d of i){c.push(d.batchId);for(let p of d.mutations)u=u.add(p.key)}return t.localDocuments.getDocuments(s,u).next((d=>({Bs:d,removedBatchIds:a,addedBatchIds:c})))}))}))}function Dw(n,e){let t=Q(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{let r=e.batch.keys(),i=t.Os.newChangeBuffer({trackRemovals:!0});return(function(c,u,d,p){let y=d.batch,v=y.keys(),w=O.resolve();return v.forEach((N=>{w=w.next((()=>p.getEntry(u,N))).next((P=>{let x=d.docVersions.get(N);re(x!==null,48541),P.version.compareTo(x)<0&&(y.applyToRemoteDocument(P,d),P.isValidDocument()&&(P.setReadTime(d.commitVersion),p.addEntry(P)))}))})),w.next((()=>c.mutationQueue.removeMutationBatch(u,y)))})(t,s,e,i).next((()=>i.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(c){let u=ee();for(let d=0;d<c.mutationResults.length;++d)c.mutationResults[d].transformResults.length>0&&(u=u.add(c.batch.mutations[d].key));return u})(e)))).next((()=>t.localDocuments.getDocuments(s,r)))}))}function Am(n){let e=Q(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function Ow(n,e){let t=Q(n),s=e.snapshotVersion,r=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{let a=t.Os.newChangeBuffer({trackRemovals:!0});r=t.Fs;let c=[];e.targetChanges.forEach(((p,y)=>{let v=r.get(y);if(!v)return;c.push(t.hi.removeMatchingKeys(i,p.removedDocuments,y).next((()=>t.hi.addMatchingKeys(i,p.addedDocuments,y))));let w=v.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(y)!==null?w=w.withResumeToken(Ce.EMPTY_BYTE_STRING,J.min()).withLastLimboFreeSnapshotVersion(J.min()):p.resumeToken.approximateByteSize()>0&&(w=w.withResumeToken(p.resumeToken,s)),r=r.insert(y,w),(function(P,x,C){return P.resumeToken.approximateByteSize()===0||x.snapshotVersion.toMicroseconds()-P.snapshotVersion.toMicroseconds()>=Cw?!0:C.addedDocuments.size+C.modifiedDocuments.size+C.removedDocuments.size>0})(v,w,p)&&c.push(t.hi.updateTargetData(i,w))}));let u=Tt(),d=ee();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,p))})),c.push($w(i,a,e.documentUpdates).next((p=>{u=p.Ls,d=p.ks}))),!s.isEqual(J.min())){let p=t.hi.getLastRemoteSnapshotVersion(i).next((y=>t.hi.setTargetsMetadata(i,i.currentSequenceNumber,s)));c.push(p)}return O.waitFor(c).next((()=>a.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,u,d))).next((()=>u))})).then((i=>(t.Fs=r,i)))}function $w(n,e,t){let s=ee(),r=ee();return t.forEach((i=>s=s.add(i))),e.getEntries(n,s).next((i=>{let a=Tt();return t.forEach(((c,u)=>{let d=i.get(c);u.isFoundDocument()!==d.isFoundDocument()&&(r=r.add(c)),u.isNoDocument()&&u.version.isEqual(J.min())?(e.removeEntry(c,u.readTime),a=a.insert(c,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),a=a.insert(c,u)):B(yu,"Ignoring outdated watch update for ",c,". Current version:",d.version," Watch version:",u.version)})),{Ls:a,ks:r}}))}function Lw(n,e){let t=Q(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=au),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function Vw(n,e){let t=Q(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let r;return t.hi.getTargetData(s,e).next((i=>i?(r=i,O.resolve(r)):t.hi.allocateTargetId(s).next((a=>(r=new hr(e,a,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,r).next((()=>r)))))))})).then((s=>{let r=t.Fs.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function Sl(n,e,t){let s=Q(n),r=s.Fs.get(e),i=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",i,(a=>s.persistence.referenceDelegate.removeTarget(a,r)))}catch(a){if(!us(a))throw a;B(yu,`Failed to update sequence numbers for target ${e}: ${a}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(r.target)}function af(n,e,t){let s=Q(n),r=J.min(),i=ee();return s.persistence.runTransaction("Execute query","readwrite",(a=>(function(u,d,p){let y=Q(u),v=y.Ms.get(p);return v!==void 0?O.resolve(y.Fs.get(v)):y.hi.getTargetData(d,p)})(s,a,rt(e)).next((c=>{if(c)return r=c.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(a,c.targetId).next((u=>{i=u}))})).next((()=>s.Cs.getDocumentsMatchingQuery(a,e,t?r:J.min(),t?i:ee()))).next((c=>(Mw(s,Yb(e),c),{documents:c,qs:i})))))}function Mw(n,e,t){let s=n.xs.get(e)||J.min();t.forEach(((r,i)=>{i.readTime.compareTo(s)>0&&(s=i.readTime)})),n.xs.set(e,s)}var ao=class{constructor(){this.activeTargetIds=sw()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Rl=class{constructor(){this.Fo=new ao,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new ao,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var xl=class{xo(e){}shutdown(){}};var cf="ConnectivityMonitor",co=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){B(cf,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){B(cf,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Bi=null;function Pl(){return Bi===null?Bi=(function(){return 268435456+Math.round(2147483648*Math.random())})():Bi++,"0x"+Bi.toString(16)}var _c="RestConnection",Fw={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},kl=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${r}`,this.Ko=this.databaseId.database===Ji?`project_id=${s}`:`project_id=${s}&database_id=${r}`}Wo(e,t,s,r,i){let a=Pl(),c=this.Go(e,t.toUriEncodedString());B(_c,`Sending RPC '${e}' ${a}:`,c,s);let u={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(u,r,i);let{host:d}=new URL(c),p=Pt(d);return this.jo(e,c,u,s,p).then((y=>(B(_c,`Received RPC '${e}' ${a}: `,y),y)),(y=>{throw Bt(_c,`RPC '${e}' ${a} failed with error: `,y,"url: ",c,"request:",s),y}))}Jo(e,t,s,r,i,a){return this.Wo(e,t,s,r,i)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+cs})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((r,i)=>e[i]=r)),s&&s.headers.forEach(((r,i)=>e[i]=r))}Go(e,t){let s=Fw[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}};var Cl=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var ke="WebChannelConnection",Nl=class extends kl{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,r,i){let a=Pl();return new Promise(((c,u)=>{let d=new hc;d.setWithCredentials(!0),d.listenOnce(pc.COMPLETE,(()=>{try{switch(d.getLastErrorCode()){case Zs.NO_ERROR:let y=d.getResponseJson();B(ke,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(y)),c(y);break;case Zs.TIMEOUT:B(ke,`RPC '${e}' ${a} timed out`),u(new U(D.DEADLINE_EXCEEDED,"Request time out"));break;case Zs.HTTP_ERROR:let v=d.getStatus();if(B(ke,`RPC '${e}' ${a} failed with status:`,v,"response text:",d.getResponseText()),v>0){let w=d.getResponseJson();Array.isArray(w)&&(w=w[0]);let N=w?.error;if(N&&N.status&&N.message){let P=(function(C){let $=C.toLowerCase().replace(/_/g,"-");return Object.values(D).indexOf($)>=0?$:D.UNKNOWN})(N.status);u(new U(P,N.message))}else u(new U(D.UNKNOWN,"Server responded with status "+d.getStatus()))}else u(new U(D.UNAVAILABLE,"Connection failed."));break;default:G(9055,{c_:e,streamId:a,l_:d.getLastErrorCode(),h_:d.getLastError()})}}finally{B(ke,`RPC '${e}' ${a} completed.`)}}));let p=JSON.stringify(r);B(ke,`RPC '${e}' ${a} sending request:`,r),d.send(t,"POST",p,s,15)}))}P_(e,t,s){let r=Pl(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=gc(),c=mc(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(u.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(u.useFetchStreams=!0),this.zo(u.initMessageHeaders,t,s),u.encodeInitMessageHeaders=!0;let p=i.join("");B(ke,`Creating RPC '${e}' stream ${r}: ${p}`,u);let y=a.createWebChannel(p,u);this.T_(y);let v=!1,w=!1,N=new Cl({Ho:x=>{w?B(ke,`Not sending because RPC '${e}' stream ${r} is closed:`,x):(v||(B(ke,`Opening RPC '${e}' stream ${r} transport.`),y.open(),v=!0),B(ke,`RPC '${e}' stream ${r} sending:`,x),y.send(x))},Yo:()=>y.close()}),P=(x,C,$)=>{x.listen(C,(F=>{try{$(F)}catch(M){setTimeout((()=>{throw M}),0)}}))};return P(y,Vn.EventType.OPEN,(()=>{w||(B(ke,`RPC '${e}' stream ${r} transport opened.`),N.s_())})),P(y,Vn.EventType.CLOSE,(()=>{w||(w=!0,B(ke,`RPC '${e}' stream ${r} transport closed`),N.__(),this.I_(y))})),P(y,Vn.EventType.ERROR,(x=>{w||(w=!0,Bt(ke,`RPC '${e}' stream ${r} transport errored. Name:`,x.name,"Message:",x.message),N.__(new U(D.UNAVAILABLE,"The operation could not be completed")))})),P(y,Vn.EventType.MESSAGE,(x=>{var C;if(!w){let $=x.data[0];re(!!$,16349);let F=$,M=F?.error||((C=F[0])===null||C===void 0?void 0:C.error);if(M){B(ke,`RPC '${e}' stream ${r} received error:`,M);let W=M.status,K=(function(b){let E=pe[b];if(E!==void 0)return mm(E)})(W),T=M.message;K===void 0&&(K=D.INTERNAL,T="Unknown error status: "+W+" with message "+M.message),w=!0,N.__(new U(K,T)),y.close()}else B(ke,`RPC '${e}' stream ${r} received:`,$),N.a_($)}})),P(c,fc.STAT_EVENT,(x=>{x.stat===Mi.PROXY?B(ke,`RPC '${e}' stream ${r} detected buffering proxy`):x.stat===Mi.NOPROXY&&B(ke,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{N.o_()}),0),N}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}};function vc(){return typeof document<"u"?document:null}function ko(n){return new Zc(n,!0)}var lo=class{constructor(e,t,s=1e3,r=1.5,i=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=r,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),r=Math.max(0,t-s);r>0&&B("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,r,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var lf="PersistentStream",uo=class{constructor(e,t,s,r,i,a,c,u){this.Fi=e,this.w_=s,this.S_=r,this.connection=i,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=u,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new lo(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===D.RESOURCE_EXHAUSTED?(bt(t.toString()),bt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===D.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,r])=>{this.b_===t&&this.W_(s,r)}),(s=>{e((()=>{let r=new U(D.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(r)}))}))}W_(e,t){let s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((r=>{s((()=>this.G_(r)))})),this.stream.onMessage((r=>{s((()=>++this.C_==1?this.j_(r):this.onNext(r)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return B(lf,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(B(lf,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},Dl=class extends uo{constructor(e,t,s,r,i,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,r,a),this.serializer=i}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=yw(this.serializer,e),s=(function(i){if(!("targetChange"in i))return J.min();let a=i.targetChange;return a.targetIds&&a.targetIds.length?J.min():a.readTime?it(a.readTime):J.min()})(e);return this.listener.J_(t,s)}H_(e){let t={};t.database=sl(this.serializer),t.addTarget=(function(i,a){let c,u=a.target;if(c=jc(u)?{documents:bw(i,u)}:{query:ww(i,u).Vt},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=gm(i,a.resumeToken);let d=el(i,a.expectedCount);d!==null&&(c.expectedCount=d)}else if(a.snapshotVersion.compareTo(J.min())>0){c.readTime=so(i,a.snapshotVersion.toTimestamp());let d=el(i,a.expectedCount);d!==null&&(c.expectedCount=d)}return c})(this.serializer,e);let s=Ew(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){let t={};t.database=sl(this.serializer),t.removeTarget=e,this.k_(t)}},Ol=class extends uo{constructor(e,t,s,r,i,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,r,a),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return re(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,re(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){re(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=vw(e.writeResults,e.commitTime),s=it(e.commitTime);return this.listener.ta(s,t)}na(){let e={};e.database=sl(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map((s=>_w(this.serializer,s)))};this.k_(t)}};var $l=class{},Ll=class extends $l{constructor(e,t,s,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=r,this.ra=!1}ia(){if(this.ra)throw new U(D.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,a])=>this.connection.Wo(e,tl(t,s),r,i,a))).catch((i=>{throw i.name==="FirebaseError"?(i.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new U(D.UNKNOWN,i.toString())}))}Jo(e,t,s,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Jo(e,tl(t,s),r,a,c,i))).catch((a=>{throw a.name==="FirebaseError"?(a.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new U(D.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}},Vl=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(bt(t),this._a=!1):B("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var vn="RemoteStore",Ml=class{constructor(e,t,s,r,i){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((a=>{s.enqueueAndForget((async()=>{bn(this)&&(B(vn,"Restarting streams for network reachability change."),await(async function(u){let d=Q(u);d.Ia.add(4),await vr(d),d.Aa.set("Unknown"),d.Ia.delete(4),await Co(d)})(this))}))})),this.Aa=new Vl(s,r)}};async function Co(n){if(bn(n))for(let e of n.da)await e(!0)}async function vr(n){for(let e of n.da)await e(!1)}function Sm(n,e){let t=Q(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),wu(t)?bu(t):ds(t).x_()&&vu(t,e))}function _u(n,e){let t=Q(n),s=ds(t);t.Ta.delete(e),s.x_()&&Rm(t,e),t.Ta.size===0&&(s.x_()?s.B_():bn(t)&&t.Aa.set("Unknown"))}function vu(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(J.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ds(n).H_(e)}function Rm(n,e){n.Ra.$e(e),ds(n).Y_(e)}function bu(n){n.Ra=new Xc({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),ds(n).start(),n.Aa.aa()}function wu(n){return bn(n)&&!ds(n).M_()&&n.Ta.size>0}function bn(n){return Q(n).Ia.size===0}function xm(n){n.Ra=void 0}async function Uw(n){n.Aa.set("Online")}async function Bw(n){n.Ta.forEach(((e,t)=>{vu(n,e)}))}async function jw(n,e){xm(n),wu(n)?(n.Aa.la(e),bu(n)):n.Aa.set("Unknown")}async function qw(n,e,t){if(n.Aa.set("Online"),e instanceof to&&e.state===2&&e.cause)try{await(async function(r,i){let a=i.cause;for(let c of i.targetIds)r.Ta.has(c)&&(await r.remoteSyncer.rejectListen(c,a),r.Ta.delete(c),r.Ra.removeTarget(c))})(n,e)}catch(s){B(vn,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await ho(n,s)}else if(e instanceof qn?n.Ra.Ye(e):e instanceof eo?n.Ra.it(e):n.Ra.et(e),!t.isEqual(J.min()))try{let s=await Am(n.localStore);t.compareTo(s)>=0&&await(function(i,a){let c=i.Ra.Pt(a);return c.targetChanges.forEach(((u,d)=>{if(u.resumeToken.approximateByteSize()>0){let p=i.Ta.get(d);p&&i.Ta.set(d,p.withResumeToken(u.resumeToken,a))}})),c.targetMismatches.forEach(((u,d)=>{let p=i.Ta.get(u);if(!p)return;i.Ta.set(u,p.withResumeToken(Ce.EMPTY_BYTE_STRING,p.snapshotVersion)),Rm(i,u);let y=new hr(p.target,u,d,p.sequenceNumber);vu(i,y)})),i.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(s){B(vn,"Failed to raise snapshot:",s),await ho(n,s)}}async function ho(n,e,t){if(!us(e))throw e;n.Ia.add(1),await vr(n),n.Aa.set("Offline"),t||(t=()=>Am(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{B(vn,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Co(n)}))}function Pm(n,e){return e().catch((t=>ho(n,t,e)))}async function No(n){let e=Q(n),t=qt(e),s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:au;for(;zw(e);)try{let r=await Lw(e.localStore,s);if(r===null){e.Pa.length===0&&t.B_();break}s=r.batchId,Hw(e,r)}catch(r){await ho(e,r)}km(e)&&Cm(e)}function zw(n){return bn(n)&&n.Pa.length<10}function Hw(n,e){n.Pa.push(e);let t=qt(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function km(n){return bn(n)&&!qt(n).M_()&&n.Pa.length>0}function Cm(n){qt(n).start()}async function Gw(n){qt(n).na()}async function Kw(n){let e=qt(n);for(let t of n.Pa)e.X_(t.mutations)}async function Ww(n,e,t){let s=n.Pa.shift(),r=Wc.from(s,e,t);await Pm(n,(()=>n.remoteSyncer.applySuccessfulWrite(r))),await No(n)}async function Qw(n,e){e&&qt(n).Z_&&await(async function(s,r){if((function(a){return uw(a)&&a!==D.ABORTED})(r.code)){let i=s.Pa.shift();qt(s).N_(),await Pm(s,(()=>s.remoteSyncer.rejectFailedWrite(i.batchId,r))),await No(s)}})(n,e),km(n)&&Cm(n)}async function uf(n,e){let t=Q(n);t.asyncQueue.verifyOperationInProgress(),B(vn,"RemoteStore received new credentials");let s=bn(t);t.Ia.add(3),await vr(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Co(t)}async function Jw(n,e){let t=Q(n);e?(t.Ia.delete(2),await Co(t)):e||(t.Ia.add(2),await vr(t),t.Aa.set("Unknown"))}function ds(n){return n.Va||(n.Va=(function(t,s,r){let i=Q(t);return i.ia(),new Dl(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:Uw.bind(null,n),e_:Bw.bind(null,n),n_:jw.bind(null,n),J_:qw.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),wu(n)?bu(n):n.Aa.set("Unknown")):(await n.Va.stop(),xm(n))}))),n.Va}function qt(n){return n.ma||(n.ma=(function(t,s,r){let i=Q(t);return i.ia(),new Ol(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:Gw.bind(null,n),n_:Qw.bind(null,n),ea:Kw.bind(null,n),ta:Ww.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await No(n)):(await n.ma.stop(),n.Pa.length>0&&(B(vn,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}var Fl=class n{constructor(e,t,s,r,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new _t,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,r,i){let a=Date.now()+s,c=new n(e,t,a,r,i);return c.start(s),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new U(D.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Iu(n,e){if(bt("AsyncQueue",`${e}: ${n}`),us(n))return new U(D.UNAVAILABLE,`${e}: ${n}`);throw n}var po=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||H.comparator(t.key,s.key):(t,s)=>H.comparator(t.key,s.key),this.keyedMap=er(),this.sortedSet=new ue(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){let r=t.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let s=new n;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}};var fo=class{constructor(){this.fa=new ue(H.comparator)}track(e){let t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):G(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}},ss=class n{constructor(e,t,s,r,i,a,c,u,d){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,t,s,r,i){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,po.emptySet(t),a,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&xo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let r=0;r<t.length;r++)if(t[r].type!==s[r].type||!t[r].doc.isEqual(s[r].doc))return!1;return!0}};var Ul=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}},Bl=class{constructor(){this.queries=df(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){let r=Q(t),i=r.queries;r.queries=df(),i.forEach(((a,c)=>{for(let u of c.wa)u.onError(s)}))})(this,new U(D.ABORTED,"Firestore shutting down"))}};function df(){return new Et((n=>sm(n)),xo)}async function Yw(n,e){let t=Q(n),s=3,r=e.query,i=t.queries.get(r);i?!i.Sa()&&e.ba()&&(s=2):(i=new Ul,s=e.ba()?0:1);try{switch(s){case 0:i.ya=await t.onListen(r,!0);break;case 1:i.ya=await t.onListen(r,!1);break;case 2:await t.onFirstRemoteStoreListen(r)}}catch(a){let c=Iu(a,`Initialization of query '${Fn(e.query)}' failed`);return void e.onError(c)}t.queries.set(r,i),i.wa.push(e),e.va(t.onlineState),i.ya&&e.Ca(i.ya)&&Eu(t)}async function Xw(n,e){let t=Q(n),s=e.query,r=3,i=t.queries.get(s);if(i){let a=i.wa.indexOf(e);a>=0&&(i.wa.splice(a,1),i.wa.length===0?r=e.ba()?0:1:!i.Sa()&&e.ba()&&(r=2))}switch(r){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function Zw(n,e){let t=Q(n),s=!1;for(let r of e){let i=r.query,a=t.queries.get(i);if(a){for(let c of a.wa)c.Ca(r)&&(s=!0);a.ya=r}}s&&Eu(t)}function eI(n,e,t){let s=Q(n),r=s.queries.get(e);if(r)for(let i of r.wa)i.onError(t);s.queries.delete(e)}function Eu(n){n.Da.forEach((e=>{e.next()}))}var jl,hf;(hf=jl||(jl={})).Fa="default",hf.Cache="cache";var ql=class{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){let s=[];for(let r of e.docChanges)r.type!==3&&s.push(r);e=new ss(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=ss.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==jl.Cache}};var mo=class{constructor(e){this.key=e}},go=class{constructor(e){this.key=e}},zl=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=ee(),this.mutatedKeys=ee(),this.Xa=rm(e),this.eu=new po(this.Xa)}get tu(){return this.Ha}nu(e,t){let s=t?t.ru:new fo,r=t?t.eu:this.eu,i=t?t.mutatedKeys:this.mutatedKeys,a=r,c=!1,u=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,d=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((p,y)=>{let v=r.get(p),w=Po(this.query,y)?y:null,N=!!v&&this.mutatedKeys.has(v.key),P=!!w&&(w.hasLocalMutations||this.mutatedKeys.has(w.key)&&w.hasCommittedMutations),x=!1;v&&w?v.data.isEqual(w.data)?N!==P&&(s.track({type:3,doc:w}),x=!0):this.iu(v,w)||(s.track({type:2,doc:w}),x=!0,(u&&this.Xa(w,u)>0||d&&this.Xa(w,d)<0)&&(c=!0)):!v&&w?(s.track({type:0,doc:w}),x=!0):v&&!w&&(s.track({type:1,doc:v}),x=!0,(u||d)&&(c=!0)),x&&(w?(a=a.add(w),i=P?i.add(p):i.delete(p)):(a=a.delete(p),i=i.delete(p)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),i=i.delete(p.key),s.track({type:1,doc:p})}return{eu:a,ru:s,Ds:c,mutatedKeys:i}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,r){let i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let a=e.ru.pa();a.sort(((p,y)=>(function(w,N){let P=x=>{switch(x){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return G(20277,{At:x})}};return P(w)-P(N)})(p.type,y.type)||this.Xa(p.doc,y.doc))),this.su(s),r=r!=null&&r;let c=t&&!r?this.ou():[],u=this.Za.size===0&&this.current&&!r?1:0,d=u!==this.Ya;return this.Ya=u,a.length!==0||d?{snapshot:new ss(this.query,e.eu,i,a,e.mutatedKeys,u===0,d,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new fo,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=ee(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));let t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new go(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new mo(s))})),t}uu(e){this.Ha=e.qs,this.Za=ee();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return ss.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Tu="SyncEngine",Hl=class{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}},Gl=class{constructor(e){this.key=e,this.lu=!1}},Kl=class{constructor(e,t,s,r,i,a){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new Et((c=>sm(c)),xo),this.Tu=new Map,this.Iu=new Set,this.du=new ue(H.comparator),this.Eu=new Map,this.Au=new fr,this.Ru={},this.Vu=new Map,this.mu=pr.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function tI(n,e,t=!0){let s=Vm(n),r,i=s.Pu.get(e);return i?(s.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.cu()):r=await Nm(s,e,t,!0),r}async function nI(n,e){let t=Vm(n);await Nm(t,e,!0,!1)}async function Nm(n,e,t,s){let r=await Vw(n.localStore,rt(e)),i=r.targetId,a=n.sharedClientState.addLocalQueryTarget(i,t),c;return s&&(c=await sI(n,e,i,a==="current",r.resumeToken)),n.isPrimaryClient&&t&&Sm(n.remoteStore,r),c}async function sI(n,e,t,s,r){n.gu=(y,v,w)=>(async function(P,x,C,$){let F=x.view.nu(C);F.Ds&&(F=await af(P.localStore,x.query,!1).then((({documents:T})=>x.view.nu(T,F))));let M=$&&$.targetChanges.get(x.targetId),W=$&&$.targetMismatches.get(x.targetId)!=null,K=x.view.applyChanges(F,P.isPrimaryClient,M,W);return ff(P,x.targetId,K._u),K.snapshot})(n,y,v,w);let i=await af(n.localStore,e,!0),a=new zl(e,i.qs),c=a.nu(i.documents),u=dr.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",r),d=a.applyChanges(c,n.isPrimaryClient,u);ff(n,t,d._u);let p=new Hl(e,t,a);return n.Pu.set(e,p),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),d.snapshot}async function rI(n,e,t){let s=Q(n),r=s.Pu.get(e),i=s.Tu.get(r.targetId);if(i.length>1)return s.Tu.set(r.targetId,i.filter((a=>!xo(a,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(r.targetId),s.sharedClientState.isActiveQueryTarget(r.targetId)||await Sl(s.localStore,r.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(r.targetId),t&&_u(s.remoteStore,r.targetId),Wl(s,r.targetId)})).catch(ls)):(Wl(s,r.targetId),await Sl(s.localStore,r.targetId,!0))}async function iI(n,e){let t=Q(n),s=t.Pu.get(e),r=t.Tu.get(s.targetId);t.isPrimaryClient&&r.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),_u(t.remoteStore,s.targetId))}async function oI(n,e,t){let s=pI(n);try{let r=await(function(a,c){let u=Q(a),d=ye.now(),p=c.reduce(((w,N)=>w.add(N.key)),ee()),y,v;return u.persistence.runTransaction("Locally write mutations","readwrite",(w=>{let N=Tt(),P=ee();return u.Os.getEntries(w,p).next((x=>{N=x,N.forEach(((C,$)=>{$.isValidDocument()||(P=P.add(C))}))})).next((()=>u.localDocuments.getOverlayedDocuments(w,N))).next((x=>{y=x;let C=[];for(let $ of c){let F=lw($,y.get($.key).overlayedDocument);F!=null&&C.push(new at($.key,F,Jf(F.value.mapValue),vt.exists(!0)))}return u.mutationQueue.addMutationBatch(w,d,C,c)})).next((x=>{v=x;let C=x.applyToLocalDocumentSet(y,P);return u.documentOverlayCache.saveOverlays(w,x.batchId,C)}))})).then((()=>({batchId:v.batchId,changes:om(y)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),(function(a,c,u){let d=a.Ru[a.currentUser.toKey()];d||(d=new ue(Y)),d=d.insert(c,u),a.Ru[a.currentUser.toKey()]=d})(s,r.batchId,t),await br(s,r.changes),await No(s.remoteStore)}catch(r){let i=Iu(r,"Failed to persist write");t.reject(i)}}async function Dm(n,e){let t=Q(n);try{let s=await Ow(t.localStore,e);e.targetChanges.forEach(((r,i)=>{let a=t.Eu.get(i);a&&(re(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?a.lu=!0:r.modifiedDocuments.size>0?re(a.lu,14607):r.removedDocuments.size>0&&(re(a.lu,42227),a.lu=!1))})),await br(t,s,e)}catch(s){await ls(s)}}function pf(n,e,t){let s=Q(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){let r=[];s.Pu.forEach(((i,a)=>{let c=a.view.va(e);c.snapshot&&r.push(c.snapshot)})),(function(a,c){let u=Q(a);u.onlineState=c;let d=!1;u.queries.forEach(((p,y)=>{for(let v of y.wa)v.va(c)&&(d=!0)})),d&&Eu(u)})(s.eventManager,e),r.length&&s.hu.J_(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function aI(n,e,t){let s=Q(n);s.sharedClientState.updateQueryState(e,"rejected",t);let r=s.Eu.get(e),i=r&&r.key;if(i){let a=new ue(H.comparator);a=a.insert(i,Je.newNoDocument(i,J.min()));let c=ee().add(i),u=new Zi(J.min(),new Map,new ue(Y),a,c);await Dm(s,u),s.du=s.du.remove(i),s.Eu.delete(e),Au(s)}else await Sl(s.localStore,e,!1).then((()=>Wl(s,e,t))).catch(ls)}async function cI(n,e){let t=Q(n),s=e.batch.batchId;try{let r=await Dw(t.localStore,e);$m(t,s,null),Om(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await br(t,r)}catch(r){await ls(r)}}async function lI(n,e,t){let s=Q(n);try{let r=await(function(a,c){let u=Q(a);return u.persistence.runTransaction("Reject batch","readwrite-primary",(d=>{let p;return u.mutationQueue.lookupMutationBatch(d,c).next((y=>(re(y!==null,37113),p=y.keys(),u.mutationQueue.removeMutationBatch(d,y)))).next((()=>u.mutationQueue.performConsistencyCheck(d))).next((()=>u.documentOverlayCache.removeOverlaysForBatchId(d,p,c))).next((()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,p))).next((()=>u.localDocuments.getDocuments(d,p)))}))})(s.localStore,e);$m(s,e,t),Om(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await br(s,r)}catch(r){await ls(r)}}function Om(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function $m(n,e,t){let s=Q(n),r=s.Ru[s.currentUser.toKey()];if(r){let i=r.get(e);i&&(t?i.reject(t):i.resolve(),r=r.remove(e)),s.Ru[s.currentUser.toKey()]=r}}function Wl(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||Lm(n,s)}))}function Lm(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(_u(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Au(n))}function ff(n,e,t){for(let s of t)s instanceof mo?(n.Au.addReference(s.key,e),uI(n,s)):s instanceof go?(B(Tu,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||Lm(n,s.key)):G(19791,{yu:s})}function uI(n,e){let t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||(B(Tu,"New document in limbo: "+t),n.Iu.add(s),Au(n))}function Au(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new H(ce.fromString(e)),s=n.mu.next();n.Eu.set(s,new Gl(t)),n.du=n.du.insert(t,s),Sm(n.remoteStore,new hr(rt(fu(t.path)),s,"TargetPurposeLimboResolution",Kn.ue))}}async function br(n,e,t){let s=Q(n),r=[],i=[],a=[];s.Pu.isEmpty()||(s.Pu.forEach(((c,u)=>{a.push(s.gu(u,e,t).then((d=>{var p;if((d||t)&&s.isPrimaryClient){let y=d?!d.fromCache:(p=t?.targetChanges.get(u.targetId))===null||p===void 0?void 0:p.current;s.sharedClientState.updateQueryState(u.targetId,y?"current":"not-current")}if(d){r.push(d);let y=Il.Es(u.targetId,d);i.push(y)}})))})),await Promise.all(a),s.hu.J_(r),await(async function(u,d){let p=Q(u);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",(y=>O.forEach(d,(v=>O.forEach(v.Is,(w=>p.persistence.referenceDelegate.addReference(y,v.targetId,w))).next((()=>O.forEach(v.ds,(w=>p.persistence.referenceDelegate.removeReference(y,v.targetId,w)))))))))}catch(y){if(!us(y))throw y;B(yu,"Failed to update sequence numbers: "+y)}for(let y of d){let v=y.targetId;if(!y.fromCache){let w=p.Fs.get(v),N=w.snapshotVersion,P=w.withLastLimboFreeSnapshotVersion(N);p.Fs=p.Fs.insert(v,P)}}})(s.localStore,i))}async function dI(n,e){let t=Q(n);if(!t.currentUser.isEqual(e)){B(Tu,"User change. New user:",e.toKey());let s=await Tm(t.localStore,e);t.currentUser=e,(function(i,a){i.Vu.forEach((c=>{c.forEach((u=>{u.reject(new U(D.CANCELLED,a))}))})),i.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await br(t,s.Bs)}}function hI(n,e){let t=Q(n),s=t.Eu.get(e);if(s&&s.lu)return ee().add(s.key);{let r=ee(),i=t.Tu.get(e);if(!i)return r;for(let a of i){let c=t.Pu.get(a);r=r.unionWith(c.view.tu)}return r}}function Vm(n){let e=Q(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Dm.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=hI.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=aI.bind(null,e),e.hu.J_=Zw.bind(null,e.eventManager),e.hu.pu=eI.bind(null,e.eventManager),e}function pI(n){let e=Q(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=cI.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=lI.bind(null,e),e}var rs=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ko(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return Nw(this.persistence,new Tl,e.initialUser,this.serializer)}Du(e){return new io(wl.Vi,this.serializer)}bu(e){return new Rl}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};rs.provider={build:()=>new rs};var Ql=class extends rs{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){re(this.persistence.referenceDelegate instanceof oo,46915);let s=this.persistence.referenceDelegate.garbageCollector;return new cl(s,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?je.withCacheSize(this.cacheSizeBytes):je.DEFAULT;return new io((s=>oo.Vi(s,t)),this.serializer)}};var mr=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>pf(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=dI.bind(null,this.syncEngine),await Jw(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Bl})()}createDatastore(e){let t=ko(e.databaseInfo.databaseId),s=(function(i){return new Nl(i)})(e.databaseInfo);return(function(i,a,c,u){return new Ll(i,a,c,u)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,r,i,a,c){return new Ml(s,r,i,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>pf(this.syncEngine,t,0)),(function(){return co.C()?new co:new xl})())}createSyncEngine(e,t){return(function(r,i,a,c,u,d,p){let y=new Kl(r,i,a,c,u,d);return p&&(y.fu=!0),y})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(r){let i=Q(r);B(vn,"RemoteStore shutting down."),i.Ia.add(5),await vr(i),i.Ea.shutdown(),i.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};mr.provider={build:()=>new mr};var Jl=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):bt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};var zt="FirestoreClient",Yl=class{constructor(e,t,s,r,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=r,this.user=we.UNAUTHENTICATED,this.clientId=ir.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(s,(async a=>{B(zt,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(s,(a=>(B(zt,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new _t;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let s=Iu(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}};async function bc(n,e){n.asyncQueue.verifyOperationInProgress(),B(zt,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async r=>{s.isEqual(r)||(await Tm(e.localStore,r),s=r)})),e.persistence.setDatabaseDeletedListener((()=>{Bt("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{B("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((r=>{Bt("Terminating Firestore due to IndexedDb database deletion failed",r)}))})),n._offlineComponents=e}async function mf(n,e){n.asyncQueue.verifyOperationInProgress();let t=await fI(n);B(zt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>uf(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,r)=>uf(e.remoteStore,r))),n._onlineComponents=e}async function fI(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){B(zt,"Using user provided OfflineComponentProvider");try{await bc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(r){return r.name==="FirebaseError"?r.code===D.FAILED_PRECONDITION||r.code===D.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(t))throw t;Bt("Error using user provided cache. Falling back to memory cache: "+t),await bc(n,new rs)}}else B(zt,"Using default OfflineComponentProvider"),await bc(n,new Ql(void 0));return n._offlineComponents}async function Mm(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(B(zt,"Using user provided OnlineComponentProvider"),await mf(n,n._uninitializedComponentsProvider._online)):(B(zt,"Using default OnlineComponentProvider"),await mf(n,new mr))),n._onlineComponents}function mI(n){return Mm(n).then((e=>e.syncEngine))}async function gf(n){let e=await Mm(n),t=e.eventManager;return t.onListen=tI.bind(null,e.syncEngine),t.onUnlisten=rI.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=nI.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=iI.bind(null,e.syncEngine),t}function Fm(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var yf=new Map;var Um="firestore.googleapis.com",_f=!0,yo=class{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new U(D.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Um,this.ssl=_f}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:_f;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Em;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Pw)throw new U(D.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Rb("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Fm((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new U(D.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new U(D.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new U(D.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,r){return s.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},is=class{constructor(e,t,s,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new yo({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new U(D.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new U(D.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new yo(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new wc;switch(s.type){case"firstParty":return new Ac(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new U(D.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let s=yf.get(t);s&&(B("ComponentProvider","Removing Datastore"),yf.delete(t),s.terminate())})(this),Promise.resolve()}};function gI(n,e,t,s={}){var r;n=Lt(n,is);let i=Pt(e),a=n._getSettings(),c=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),u=`${e}:${t}`;i&&(Yr(`https://${u}`),Xr("Firestore",!0)),a.host!==Um&&a.host!==u&&Bt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let d=Object.assign(Object.assign({},a),{host:u,ssl:i,emulatorOptions:s});if(!Ze(d,c)&&(n._setSettings(d),s.mockUserToken)){let p,y;if(typeof s.mockUserToken=="string")p=s.mockUserToken,y=we.MOCK_USER;else{p=ih(s.mockUserToken,(r=n._app)===null||r===void 0?void 0:r.options.projectId);let v=s.mockUserToken.sub||s.mockUserToken.user_id;if(!v)throw new U(D.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");y=new we(v)}n._authCredentials=new Ic(new Hi(p,y))}}var os=class n{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Ae=class n{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Vt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(_r(t,n._jsonSchema))return new n(e,s||null,new H(ce.fromString(t.referencePath)))}};Ae._jsonSchemaVersion="firestore/documentReference/1.0",Ae._jsonSchema={type:ge("string",Ae._jsonSchemaVersion),referencePath:ge("string")};var Vt=class n extends os{constructor(e,t,s){super(e,t,fu(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ae(this.firestore,null,new H(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function wr(n,e,...t){if(n=he(n),Sf("collection","path",e),n instanceof is){let s=ce.fromString(e,...t);return Op(s),new Vt(n,null,s)}{if(!(n instanceof Ae||n instanceof Vt))throw new U(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(ce.fromString(e,...t));return Op(s),new Vt(n.firestore,null,s)}}function Ir(n,e,...t){if(n=he(n),arguments.length===1&&(e=ir.newId()),Sf("doc","path",e),n instanceof is){let s=ce.fromString(e,...t);return Dp(s),new Ae(n,null,new H(s))}{if(!(n instanceof Ae||n instanceof Vt))throw new U(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(ce.fromString(e,...t));return Dp(s),new Ae(n.firestore,n instanceof Vt?n.converter:null,new H(s))}}var vf="AsyncQueue",_o=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new lo(this,"async_queue_retry"),this.oc=()=>{let s=vc();s&&B(vf,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;let t=vc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=vc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));let t=new _t;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!us(e))throw e;B(vf,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){let t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,bt("INTERNAL UNHANDLED ERROR: ",bf(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let r=Fl.createAndSchedule(this,e,t,s,(i=>this.lc(i)));return this.ec.push(r),r}ac(){this.tc&&G(47125,{hc:bf(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function bf(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function wf(n){return(function(t,s){if(typeof t!="object"||t===null)return!1;let r=t;for(let i of s)if(i in r&&typeof r[i]=="function")return!0;return!1})(n,["next","error","complete"])}var Ht=class extends is{constructor(e,t,s,r){super(e,t,s,r),this.type="firestore",this._queue=new _o,this._persistenceKey=r?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new _o(e),this._firestoreClient=void 0,await e}}};function Bm(n,e){let t=typeof n=="object"?n:ni(),s=typeof n=="string"?n:e||Ji,r=$s(t,"firestore").getImmediate({identifier:s});if(!r._initialized){let i=rh("firestore");i&&gI(r,...i)}return r}function jm(n){if(n._terminated)throw new U(D.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||yI(n),n._firestoreClient}function yI(n){var e,t,s;let r=n._freezeSettings(),i=(function(c,u,d,p){return new kc(c,u,d,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,Fm(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,r);n._componentsProvider||!((t=r.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=r.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:r.localCache._offlineComponentProvider,_online:r.localCache._onlineComponentProvider}),n._firestoreClient=new Yl(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(c){let u=c?._online.build();return{_offline:c?._offline.build(u),_online:u}})(n._componentsProvider))}var Mt=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(Ce.fromBase64String(e))}catch(t){throw new U(D.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(Ce.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(_r(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};Mt._jsonSchemaVersion="firestore/bytes/1.0",Mt._jsonSchema={type:ge("string",Mt._jsonSchemaVersion),bytes:ge("string")};var as=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new U(D.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Me(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var gr=class{constructor(e){this._methodName=e}};var Ft=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new U(D.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new U(D.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return Y(this._lat,e._lat)||Y(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(_r(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Ft._jsonSchemaVersion="firestore/geoPoint/1.0",Ft._jsonSchema={type:ge("string",Ft._jsonSchemaVersion),latitude:ge("number"),longitude:ge("number")};var Ut=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,r){if(s.length!==r.length)return!1;for(let i=0;i<s.length;++i)if(s[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(_r(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new U(D.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Ut._jsonSchemaVersion="firestore/vectorValue/1.0",Ut._jsonSchema={type:ge("string",Ut._jsonSchemaVersion),vectorValues:ge("object")};var _I=/^__.*__$/,Xl=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new at(e,this.data,this.fieldMask,t,this.fieldTransforms):new _n(e,this.data,t,this.fieldTransforms)}},vo=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return new at(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function qm(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw G(40011,{Ec:n})}}var Zl=class n{constructor(e,t,s,r,i,a){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=r,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.fc(e),r}gc(e){var t;let s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.Ac(),r}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return wo(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(qm(this.Ec)&&_I.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},eu=class{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||ko(e)}Dc(e,t,s,r=!1){return new Zl({Ec:e,methodName:t,bc:s,path:Me.emptyPath(),mc:!1,Sc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Su(n){let e=n._freezeSettings(),t=ko(n._databaseId);return new eu(n._databaseId,!!e.ignoreUndefinedProperties,t)}function vI(n,e,t,s,r,i={}){let a=n.Dc(i.merge||i.mergeFields?2:0,e,t,r);Ru("Data must be an object, but it was:",a,s);let c=zm(s,a),u,d;if(i.merge)u=new qe(a.fieldMask),d=a.fieldTransforms;else if(i.mergeFields){let p=[];for(let y of i.mergeFields){let v=tu(e,y,t);if(!a.contains(v))throw new U(D.INVALID_ARGUMENT,`Field '${v}' is specified in your field mask but missing from your input data.`);Gm(p,v)||p.push(v)}u=new qe(p),d=a.fieldTransforms.filter((y=>u.covers(y.field)))}else u=null,d=a.fieldTransforms;return new Xl(new Ve(c),u,d)}var bo=class n extends gr{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function bI(n,e,t,s){let r=n.Dc(1,e,t);Ru("Data must be an object, but it was:",r,s);let i=[],a=Ve.empty();Gt(s,((u,d)=>{let p=xu(e,u,t);d=he(d);let y=r.gc(p);if(d instanceof bo)i.push(p);else{let v=Er(d,y);v!=null&&(i.push(p),a.set(p,v))}}));let c=new qe(i);return new vo(a,c,r.fieldTransforms)}function wI(n,e,t,s,r,i){let a=n.Dc(1,e,t),c=[tu(e,s,t)],u=[r];if(i.length%2!=0)throw new U(D.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let v=0;v<i.length;v+=2)c.push(tu(e,i[v])),u.push(i[v+1]);let d=[],p=Ve.empty();for(let v=c.length-1;v>=0;--v)if(!Gm(d,c[v])){let w=c[v],N=u[v];N=he(N);let P=a.gc(w);if(N instanceof bo)d.push(w);else{let x=Er(N,P);x!=null&&(d.push(w),p.set(w,x))}}let y=new qe(d);return new vo(p,y,a.fieldTransforms)}function II(n,e,t,s=!1){return Er(t,n.Dc(s?4:3,e))}function Er(n,e){if(Hm(n=he(n)))return Ru("Unsupported field value:",e,n),zm(n,e);if(n instanceof gr)return(function(s,r){if(!qm(r.Ec))throw r.wc(`${s._methodName}() can only be used with update() and set()`);if(!r.path)throw r.wc(`${s._methodName}() is not currently supported inside arrays`);let i=s._toFieldTransform(r);i&&r.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,r){let i=[],a=0;for(let c of s){let u=Er(c,r.yc(a));u==null&&(u={nullValue:"NULL_VALUE"}),i.push(u),a++}return{arrayValue:{values:i}}})(n,e)}return(function(s,r){if((s=he(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return rw(r.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let i=ye.fromDate(s);return{timestampValue:so(r.serializer,i)}}if(s instanceof ye){let i=new ye(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:so(r.serializer,i)}}if(s instanceof Ft)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Mt)return{bytesValue:gm(r.serializer,s._byteString)};if(s instanceof Ae){let i=r.databaseId,a=s.firestore._databaseId;if(!a.isEqual(i))throw r.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:gu(s.firestore._databaseId||r.databaseId,s._key.path)}}if(s instanceof Ut)return(function(a,c){return{mapValue:{fields:{[lu]:{stringValue:uu},[Wn]:{arrayValue:{values:a.toArray().map((d=>{if(typeof d!="number")throw c.wc("VectorValues must only contain numeric values.");return mu(c.serializer,d)}))}}}}}})(s,r);throw r.wc(`Unsupported field value: ${Ao(s)}`)})(n,e)}function zm(n,e){let t={};return jf(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Gt(n,((s,r)=>{let i=Er(r,e.Vc(s));i!=null&&(t[s]=i)})),{mapValue:{fields:t}}}function Hm(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ye||n instanceof Ft||n instanceof Mt||n instanceof Ae||n instanceof gr||n instanceof Ut)}function Ru(n,e,t){if(!Hm(t)||!Rf(t)){let s=Ao(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function tu(n,e,t){if((e=he(e))instanceof as)return e._internalPath;if(typeof e=="string")return xu(n,e);throw wo("Field path arguments must be of type string or ",n,!1,void 0,t)}var EI=new RegExp("[~\\*/\\[\\]]");function xu(n,e,t){if(e.search(EI)>=0)throw wo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new as(...e.split("."))._internalPath}catch{throw wo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function wo(n,e,t,s,r){let i=s&&!s.isEmpty(),a=r!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let u="";return(i||a)&&(u+=" (found",i&&(u+=` in field ${s}`),a&&(u+=` in document ${r}`),u+=")"),new U(D.INVALID_ARGUMENT,c+n+u)}function Gm(n,e){return n.some((t=>t.isEqual(e)))}var Io=class{constructor(e,t,s,r,i){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Ae(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new nu(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Pu("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},nu=class extends Io{data(){return super.data()}};function Pu(n,e){return typeof e=="string"?xu(n,e):e instanceof as?e._internalPath:e._delegate._internalPath}function TI(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new U(D.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var yr=class{},su=class extends yr{};function ku(n,e,...t){let s=[];e instanceof yr&&s.push(e),s=s.concat(t),(function(i){let a=i.filter((u=>u instanceof ru)).length,c=i.filter((u=>u instanceof Eo)).length;if(a>1||a>0&&c>0)throw new U(D.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(let r of s)n=r._apply(n);return n}var Eo=class n extends su{constructor(e,t,s){super(),this._field=e,this._op=t,this._value=s,this.type="where"}static _create(e,t,s){return new n(e,t,s)}_apply(e){let t=this._parse(e);return Km(e._query,t),new os(e.firestore,e.converter,qc(e._query,t))}_parse(e){let t=Su(e.firestore);return(function(i,a,c,u,d,p,y){let v;if(d.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new U(D.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){Ef(y,p);let N=[];for(let P of y)N.push(If(u,i,P));v={arrayValue:{values:N}}}else v=If(u,i,y)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||Ef(y,p),v=II(c,a,y,p==="in"||p==="not-in");return me.create(d,p,v)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Cu(n,e,t){let s=e,r=Pu("where",n);return Eo._create(r,s,t)}var ru=class n extends yr{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((s=>s._parse(e))).filter((s=>s.getFilters().length>0));return t.length===1?t[0]:Ye.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(r,i){let a=r,c=i.getFlattenedFilters();for(let u of c)Km(a,u),a=qc(a,u)})(e._query,t),new os(e.firestore,e.converter,qc(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function If(n,e,t){if(typeof(t=he(t))=="string"){if(t==="")throw new U(D.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!nm(e)&&t.indexOf("/")!==-1)throw new U(D.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let s=e.path.child(ce.fromString(t));if(!H.isDocumentKey(s))throw new U(D.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return Bp(n,new H(s))}if(t instanceof Ae)return Bp(n,t._key);throw new U(D.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Ao(t)}.`)}function Ef(n,e){if(!Array.isArray(n)||n.length===0)throw new U(D.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Km(n,e){let t=(function(r,i){for(let a of r)for(let c of a.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new U(D.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new U(D.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var iu=class{convertValue(e,t="none"){switch(jt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ae(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(It(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw G(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let s={};return Gt(e,((r,i)=>{s[r]=this.convertValue(i,t)})),s}convertVectorValue(e){var t,s,r;let i=(r=(s=(t=e.fields)===null||t===void 0?void 0:t[Wn].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.map((a=>ae(a.doubleValue)));return new Ut(i)}convertGeoPoint(e){return new Ft(ae(e.latitude),ae(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let s=Ro(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(cr(e));default:return null}}convertTimestamp(e){let t=wt(e);return new ye(t.seconds,t.nanos)}convertDocumentKey(e,t){let s=ce.fromString(e);re(Im(s),9688,{name:e});let r=new Yi(s.get(1),s.get(3)),i=new H(s.popFirst(5));return r.isEqual(t)||bt(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};function AI(n,e,t){let s;return s=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,s}var dn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},hn=class n extends Io{constructor(e,t,s,r,i,a){super(e,t,s,r,a),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new zn(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let s=this._document.data.field(Pu("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new U(D.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};hn._jsonSchemaVersion="firestore/documentSnapshot/1.0",hn._jsonSchema={type:ge("string",hn._jsonSchemaVersion),bundleSource:ge("string","DocumentSnapshot"),bundleName:ge("string"),bundle:ge("string")};var zn=class extends hn{data(e={}){return super.data(e)}},Hn=class n{constructor(e,t,s,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new dn(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new zn(this._firestore,this._userDataWriter,s.key,s,new dn(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new U(D.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let a=0;return r._snapshot.docChanges.map((c=>{let u=new zn(r._firestore,r._userDataWriter,c.doc.key,c.doc,new dn(r._snapshot.mutatedKeys.has(c.doc.key),r._snapshot.fromCache),r.query.converter);return c.doc,{type:"added",doc:u,oldIndex:-1,newIndex:a++}}))}{let a=r._snapshot.oldDocs;return r._snapshot.docChanges.filter((c=>i||c.type!==3)).map((c=>{let u=new zn(r._firestore,r._userDataWriter,c.doc.key,c.doc,new dn(r._snapshot.mutatedKeys.has(c.doc.key),r._snapshot.fromCache),r.query.converter),d=-1,p=-1;return c.type!==0&&(d=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),p=a.indexOf(c.doc.key)),{type:SI(c.type),doc:u,oldIndex:d,newIndex:p}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new U(D.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=ir.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],s=[],r=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),s.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function SI(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return G(61501,{type:n})}}Hn._jsonSchemaVersion="firestore/querySnapshot/1.0",Hn._jsonSchema={type:ge("string",Hn._jsonSchemaVersion),bundleSource:ge("string","QuerySnapshot"),bundleName:ge("string"),bundle:ge("string")};var To=class extends iu{constructor(e){super(),this.firestore=e}convertBytes(e){return new Mt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ae(this.firestore,null,t)}};function Wm(n,e,t,...s){n=Lt(n,Ae);let r=Lt(n.firestore,Ht),i=Su(r),a;return a=typeof(e=he(e))=="string"||e instanceof as?wI(i,"updateDoc",n._key,e,t,s):bI(i,"updateDoc",n._key,e),$u(r,[a.toMutation(n._key,vt.exists(!0))])}function Nu(n){return $u(Lt(n.firestore,Ht),[new ur(n._key,vt.none())])}function Du(n,e){let t=Lt(n.firestore,Ht),s=Ir(n),r=AI(n.converter,e);return $u(t,[vI(Su(n.firestore),"addDoc",s._key,r,n.converter!==null,{}).toMutation(s._key,vt.exists(!1))]).then((()=>s))}function Ou(n,...e){var t,s,r;n=he(n);let i={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||wf(e[a])||(i=e[a++]);let c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(wf(e[a])){let y=e[a];e[a]=(t=y.next)===null||t===void 0?void 0:t.bind(y),e[a+1]=(s=y.error)===null||s===void 0?void 0:s.bind(y),e[a+2]=(r=y.complete)===null||r===void 0?void 0:r.bind(y)}let u,d,p;if(n instanceof Ae)d=Lt(n.firestore,Ht),p=fu(n._key.path),u={next:y=>{e[a]&&e[a](RI(d,n,y))},error:e[a+1],complete:e[a+2]};else{let y=Lt(n,os);d=Lt(y.firestore,Ht),p=y._query;let v=new To(d);u={next:w=>{e[a]&&e[a](new Hn(d,v,y,w))},error:e[a+1],complete:e[a+2]},TI(n._query)}return(function(v,w,N,P){let x=new Jl(P),C=new ql(w,x,N);return v.asyncQueue.enqueueAndForget((async()=>Yw(await gf(v),C))),()=>{x.Ou(),v.asyncQueue.enqueueAndForget((async()=>Xw(await gf(v),C)))}})(jm(d),p,c,u)}function $u(n,e){return(function(s,r){let i=new _t;return s.asyncQueue.enqueueAndForget((async()=>oI(await mI(s),r,i))),i.promise})(jm(n),e)}function RI(n,e,t){let s=t.docs.get(e._key),r=new To(n);return new hn(n,r,e._key,s,new dn(t.hasPendingWrites,t.fromCache),e.converter)}(function(e,t=!0){(function(r){cs=r})(Dt),Nt(new Ue("firestore",((s,{instanceIdentifier:r,options:i})=>{let a=s.getProvider("app").getImmediate(),c=new Ht(new Ec(s.getProvider("auth-internal")),new Sc(a,s.getProvider("app-check-internal")),(function(d,p){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new U(D.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Yi(d.options.projectId,p)})(a,r),a);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c}),"PUBLIC").setMultipleInstances(!0)),We(Pp,kp,e),We(Pp,kp,"esm2017")})();var Lu={apiKey:"AIzaSyA4xqPpLmVWDmozxSEiXi8CRpNlQW_c4PQ",appId:"1:639999146694:web:6017805d70549227c5f5c7",authDomain:"inner-tube-94flp.firebaseapp.com",messagingSenderId:"639999146694",projectId:"inner-tube-94flp",projectNumber:"639999146694",storageBucket:"inner-tube-94flp.firebasestorage.app",version:"2",firestoreDatabaseId:"quant-terminal-db"};function Qm(){let n=new URL(window.location.href);return n.hostname==="127.0.0.1"?(n.hostname="localhost",window.location.replace(n.toString()),!0):!1}var Jm=ka(Lu),wn=Bm(Jm,Lu.firestoreDatabaseId),At=uc(Jm),In={CREATE:"create",UPDATE:"update",DELETE:"delete",LIST:"list",GET:"get",WRITE:"write"};function En(n,e,t){let s=At.currentUser,r={error:n instanceof Error?n.message:String(n),operationType:e,path:t,authInfo:{userId:s?.uid||null,email:s?.email||null,emailVerified:s?.emailVerified??null,isAnonymous:s?.isAnonymous??null,tenantId:s?.tenantId||null,providerInfo:s?.providerData?.map(i=>({providerId:i.providerId,email:i.email}))||[]}};throw console.error("Firestore Error: ",JSON.stringify(r)),new Error(JSON.stringify(r))}async function Ym(){let n=new rn;return n.setCustomParameters({prompt:"select_account"}),lc(At,n)}async function Xm(){return oc(At)}function Zm(n){return ic(At,n)}async function Vu(){let n=At.currentUser;return n?{Authorization:`Bearer ${await n.getIdToken()}`}:{}}function eg(){try{return window.self!==window.top}catch{return!0}}function tg(n){let e=n?.code||"";return["auth/popup-blocked","auth/popup-closed-by-user","auth/cancelled-popup-request","auth/unauthorized-domain"].includes(e)}function ng(n,e,t){let s=ku(wr(wn,"watchlist"),Cu("ownerId","==",n));return Ou(s,r=>{let i=r.docs.map(a=>({id:a.id,...a.data()})).sort((a,c)=>String(c.updatedAt||"").localeCompare(String(a.updatedAt||"")));e(i)},r=>{try{En(r,In.LIST,"watchlist")}catch(i){t?.(i)}})}function sg(n,e,t){let s=ku(wr(wn,"notes"),Cu("ownerId","==",n));return Ou(s,r=>{let i=r.docs.map(a=>({id:a.id,...a.data()})).sort((a,c)=>String(c.tradeDate||"").localeCompare(String(a.tradeDate||""))||String(c.updatedAt||"").localeCompare(String(a.updatedAt||"")));e(i)},r=>{try{En(r,In.LIST,"notes")}catch(i){t?.(i)}})}async function hs(n){let e=At.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),s={ownerId:e.uid,code:String(n.code||"").trim().slice(0,20),name:String(n.name||"").trim().slice(0,60),sector:String(n.sector||"").trim().slice(0,60),entryPlan:String(n.entryPlan||"").trim().slice(0,300),stopLoss:String(n.stopLoss||"").trim().slice(0,200),positionPlan:String(n.positionPlan||"").trim().slice(0,80),status:["watching","holding","exited","skipped"].includes(n.status)?n.status:"watching",note:String(n.note||"").trim().slice(0,600),createdAt:t,updatedAt:t};try{return await Du(wr(wn,"watchlist"),s)}catch(r){En(r,In.CREATE,"watchlist")}}async function Mu(n,e){let t=new Date().toISOString(),s={...e.sector!==void 0?{sector:String(e.sector).trim().slice(0,60)}:{},...e.entryPlan!==void 0?{entryPlan:String(e.entryPlan).trim().slice(0,300)}:{},...e.stopLoss!==void 0?{stopLoss:String(e.stopLoss).trim().slice(0,200)}:{},...e.positionPlan!==void 0?{positionPlan:String(e.positionPlan).trim().slice(0,80)}:{},...e.status!==void 0&&["watching","holding","exited","skipped"].includes(e.status)?{status:e.status}:{},...e.note!==void 0?{note:String(e.note).trim().slice(0,600)}:{},updatedAt:t};try{return await Wm(Ir(wn,"watchlist",n),s)}catch(r){En(r,In.UPDATE,`watchlist/${n}`)}}async function rg(n){try{return await Nu(Ir(wn,"watchlist",n))}catch(e){En(e,In.DELETE,`watchlist/${n}`)}}async function ig(n){let e=At.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),s=Math.min(100,Math.max(0,Math.round(Number(n.moodScore)||50))),r={ownerId:e.uid,tradeDate:String(n.tradeDate||"").trim().slice(0,10),title:String(n.title||"").trim().slice(0,120),content:String(n.content||"").trim().slice(0,3e3),discipline:["followed","partial","violated"].includes(n.discipline)?n.discipline:"followed",moodScore:s,createdAt:t,updatedAt:t};try{return await Du(wr(wn,"notes"),r)}catch(i){En(i,In.CREATE,"notes")}}async function og(n){try{return await Nu(Ir(wn,"notes",n))}catch(e){En(e,In.DELETE,`notes/${n}`)}}if(Qm())throw new Error("Redirecting to localhost for authentication");var _={tab:"fupan",snapshot:null,latestSnapshot:null,fupanla:null,fupanSub:"market",fupanMarketMode:"tianti",fupanHighlightMode:"highlights",fupanPoolMode:"zb",clsFundDays:"d1",clsFeedFilter:"all",clsFeedQuery:"",fupanLhbMode:"matrix",fupanLhbCat:"all",lhbStockSort:{col:"net_amt",dir:"desc"},lhbRangeDays:5,lhbRangeData:null,lhbRangeLoading:!1,lhbRangeSort:"days",historyLhbData:null,historyPoolsData:null,lhbModal:{code:null,date:null,data:null,loading:!1},lhbChartMode:"kline",lhbTlineCache:{},plateModal:{code:null,name:"",data:null,loading:!1},selectedLhbStock:null,fupanDrawdownSort:"dd",fupanThemeFilter:null,fupanReasonQuery:"",selectedFupanStock:null,activeHistoryDate:null,selectedLadderStock:null,selectedFocusCode:null,confirmDeleteKey:null,confirmDeleteTimer:null,user:null,profile:null,proData:null,watchlist:[],notes:[],unsubWatchlist:null,unsubNotes:null,calc:{name:"\u8363\u8054\u79D1\u6280",close:12.6,ret10:90.91,ret30:85.29,limitPct:10},charts:{},theme:localStorage.getItem("qt_theme")||"dark"},Do={watching:{label:"\u89C2\u5BDF\u4E2D",cls:"badge-accent"},holding:{label:"\u5DF2\u4ECB\u5165",cls:"badge-up"},exited:{label:"\u5DF2\u6B62\u76C8/\u51FA",cls:"badge-down"},skipped:{label:"\u5DF2\u653E\u5F03",cls:"badge-neutral"}},qu={followed:{label:"\u4E25\u683C\u9075\u5B88",cls:"badge-down"},partial:{label:"\u57FA\u672C\u9075\u5B88",cls:"badge-warn"},violated:{label:"\u8FDD\u80CC\u7EAA\u5F8B",cls:"badge-up"}},Ar={free:{label:"\u4F53\u9A8C\u7248",cls:"badge-neutral"},standard:{label:"\u6807\u51C6\u4F1A\u5458",cls:"badge-accent"},vip:{label:"VIP \u4F1A\u5458",cls:"badge-up"}};function f(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function z(n,e=2800){let t=document.getElementById("toast");t&&(t.textContent=n,t.classList.remove("hidden"),clearTimeout(z._timer),z._timer=setTimeout(()=>t.classList.add("hidden"),e))}function ag(n){let e=document.getElementById("popup-fallback-banner"),t=document.getElementById("popup-fallback-text"),s=document.getElementById("open-browser-link");!e||!s||(n&&t&&(t.textContent=n),s.href=window.location.href,e.classList.remove("hidden"))}function PI(){document.getElementById("popup-fallback-banner")?.classList.add("hidden")}function cg(n){_.theme=n==="light"?"light":"dark",document.documentElement.setAttribute("data-theme",_.theme),localStorage.setItem("qt_theme",_.theme);let e=document.getElementById("theme-toggle");e&&(e.textContent=_.theme==="dark"?"\u2600":"\u263E");let t=document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",_.theme==="dark"?"#09090b":"#f4f4f5"),Mo()}function te(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}function An(n){if(_.charts[n]){try{_.charts[n].dispose()}catch{}delete _.charts[n]}}function xr(n){if(!n)return"--:--";let e=new Date(Number(n)*1e3);return Number.isNaN(e.getTime())?"--:--":e.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:!1,timeZone:"Asia/Shanghai"})}function _g(n,e){return n==="danger"?`<span class="badge badge-up">${f(e||"\u6781\u5EA6\u5371\u9669")}</span>`:n==="warn"||n==="warning"?`<span class="badge badge-warn">${f(e||"\u8B66\u6212\u9632\u65AD\u677F")}</span>`:`<span class="badge badge-down">${f(e||"\u5B89\u5168\u57AB\u5145\u88D5")}</span>`}async function gs(){eg()&&ag("\u68C0\u6D4B\u5230\u5904\u4E8E\u5185\u5D4C\u9884\u89C8\u7A97\u53E3\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002");try{return await Ym(),PI(),z("\u5DF2\u767B\u5F55 Google \u8D26\u53F7"),!0}catch(n){if(console.warn("Google \u767B\u5F55\u5F02\u5E38:",n),tg(n)){let t=(n?.code||"")==="auth/unauthorized-domain"?"\u5F53\u524D\u57DF\u540D\u767B\u5F55\u6388\u6743\u6B63\u5728\u751F\u6548\u4E2D\uFF08\u7EA6\u9700 1 \u5206\u949F\uFF09\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u6216\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u7A97\u53E3\u6253\u5F00\u3002":"\u767B\u5F55\u5F39\u7A97\u88AB\u62E6\u622A\u6216\u5DF2\u5173\u95ED\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002";ag(t),z(t,4200)}else z(`\u767B\u5F55\u5931\u8D25\uFF1A${n?.message||"\u8BF7\u7A0D\u540E\u91CD\u8BD5"}`,3500);return!1}}async function Sn(){return At.currentUser?!0:gs()}function zu(){let n=document.getElementById("auth-btn");if(n)if(_.user){let e=Ar[_.profile?.tier||"free"]||Ar.free,t=(_.user.displayName||_.user.email||"\u5DF2\u767B\u5F55").slice(0,8);n.classList.add("signed-in"),n.textContent=`${t} \xB7 ${e.label}`}else n.classList.remove("signed-in"),n.textContent="Google \u767B\u5F55"}function vg(n){return n==="github-pages"?"\u6700\u65B0\u5B9E\u65F6\u6E90":n==="cloud"?"\u4E91\u7AEF\u540C\u6B65":"\u5185\u7F6E\u57FA\u51C6"}function kI(){let n=document.getElementById("history-mode-banner"),e=document.getElementById("history-mode-text");!n||!e||(_.activeHistoryDate?(e.textContent=`\u6B63\u5728\u56DE\u770B\u5386\u53F2\u4EA4\u6613\u65E5 ${_.activeHistoryDate}\uFF08\u590D\u76D8\u65F6\u5149\u673A\u6A21\u5F0F\uFF0C\u89C2\u5BDF\u6C60\u4E0E\u7B14\u8BB0\u4ECD\u4E3A\u60A8\u5F53\u524D\u8D26\u6237\u6570\u636E\uFF09`,n.classList.remove("hidden")):n.classList.add("hidden"))}function CI(n){let e=Number(n)||0;return e<=0?"--":e>=1e8?`${(e/1e8).toFixed(2)}\u4EBF`:`${Math.round(e/1e4)}\u4E07`}function lg(n){let e=n?.mood||{},t=Array.isArray(e.tianti_stocks)?e.tianti_stocks:[],s=new Map;t.forEach(a=>{let c=a.plate_name||a.sector||"\u5176\u4ED6";s.has(c)||s.set(c,{name:c,count:0,amount_yi:0,codes:[]});let u=s.get(c);u.count+=1,u.codes.push(String(a.code||""))});let r=[...s.values()].sort((a,c)=>c.count-a.count).slice(0,6),i=new Map;return r.forEach((a,c)=>a.codes.forEach(u=>i.set(u,{name:a.name,idx:c}))),{source:_.activeHistoryDate?"history-snapshot":"bundle-fallback",date:n?.meta?.report_date||"",market_stats:{up_count:Number(e.up_count)||0,down_count:Number(e.down_count)||0,zt_count:Number(e.zt_count)||t.length,dt_count:Number(e.dt_count)||0,broken_ratio:Number(e.broken_ratio)||0,yesterday_zt_perf:Number(e.yesterday_zt_perf)||0},theme_summary:r,ladder_stocks:t.map(a=>{let c=String(a.code||""),u=i.get(c),d=!!a.is_first_board;return{code:c,symbol:a.symbol||c,name:a.name||"",height:Number(a.height)||1,time_sec:Number(a.first_limit_time)||0,time_label:d?"\u4E00\u5B57":xr(a.first_limit_time),is_one_word:d,plate_name:a.plate_name||a.sector||"",theme_name:u?.name||a.plate_name||"\u5176\u4ED6",theme_idx:u?u.idx:5,float_yi:CI(a.float_market_val),order_yi:"--",limit_reason:a.limit_reason||""}}),plate_reasons:[],panmian_highlights:(e.panmian_events||[]).map(a=>({time_sec:Number(a.time_sec)||0,time_label:xr(a.time_sec),tag_name:a.tag_name||"\u5F02\u52A8",tag_type:Number(a.tag_type)||1,plate_name:a.plate_name||"",detail:a.detail||"",stocks:a.stocks||[]})),abnormal:n?.dingpan_lite?.abnormal||null,dist_bins:e.distribution_bins||{}}}function NI(){return _.activeHistoryDate?{...lg(_.snapshot),lhb:_.historyLhbData||null,pools:_.historyPoolsData||null}:_.fupanla?{..._.fupanla,abnormal:_.fupanla.abnormal||_.snapshot?.dingpan_lite?.abnormal||null,dist_bins:_.fupanla.dist_bins||_.snapshot?.mood?.distribution_bins||{}}:lg(_.snapshot)}function Lo(n,e=!1){_.snapshot=n,_.selectedLadderStock=null,_.selectedFupanStock=null;let t=n.meta||{},s=document.getElementById("header-date");if(s){let a=e?"\u5386\u53F2\u56DE\u653E":vg(n.source),c=!e&&t.stale_warning?` \xB7 \u6EDE\u540E${t.stale_days}\u5929`:"";s.textContent=`${t.report_date||"--"} \u2192 ${t.target_date||"--"} \xB7 ${a}${c}`}let r=n.strategy?.abnormal_radar||[];if(r.length>0){let a=r[0];_.calc={name:a.name||"\u793A\u4F8B\u6807\u7684",close:Number(a.latest_close)||10,ret10:Number(a.ret10)||0,ret30:Number(a.ret30)||0,limitPct:a.is_20cm?20:10}}let i=n.focus||[];i.length>0&&!i.some(a=>a.code===_.selectedFocusCode)&&(_.selectedFocusCode=i[0].code),kI()}function ms(){de(),Pr(),Vo(),Yu(),Mo()}var bg="qt_cache_snapshot_v1",wg="qt_cache_fupanla_v1";function Ig(n,e){try{localStorage.setItem(n,JSON.stringify({savedAt:Date.now(),data:e}))}catch{}}function ug(n){try{let e=localStorage.getItem(n);if(!e)return null;let t=JSON.parse(e);return!t||!t.data||typeof t.data!="object"||Date.now()-(Number(t.savedAt)||0)>7*86400*1e3?null:t.data}catch{return null}}async function Gu(){let n=await fetch("/api/snapshot");if(!n.ok)throw new Error("\u5FEB\u7167\u52A0\u8F7D\u5931\u8D25");let e=await n.json();_.latestSnapshot=e,_.activeHistoryDate=null,Ig(bg,e),Lo(e,!1),e.meta?.stale_warning&&z(`\u63D0\u793A\uFF1A\u5F53\u524D\u5FEB\u7167\u57FA\u51C6\u65E5\u4E3A ${e.meta.report_date}\uFF08\u8DDD\u4ECA ${e.meta.stale_days} \u5929\uFF09\uFF0C\u53EF\u524D\u5F80\u300C\u60C5\u7EEA\u8D26\u6237\u300D\u68C0\u67E5\u66F4\u65B0`,4500)}async function Ku(n=!1){try{let t=await fetch(n?"/api/fupanla?force=1":"/api/fupanla");if(!t.ok)throw new Error(`HTTP ${t.status}`);let s=await t.json();_.fupanla=s,Ig(wg,s)}catch(e){console.warn("\u83B7\u53D6 /api/fupanla \u5931\u8D25\uFF0C\u4FDD\u7559\u73B0\u6709\u7F13\u5B58/\u5FEB\u7167\u56DE\u9000:",e?.message||e),_.fupanla||(_.fupanla=null)}}async function dg(n=5){let e=_.activeHistoryDate||_.fupanla?.lhb?.date||_.fupanla?.date||"";_.lhbRangeDays=n,_.lhbRangeLoading=!0,_.tab==="fupan"&&_.fupanSub==="market"&&_.fupanMarketMode==="lhb"&&_.fupanLhbMode==="range"&&de();try{let t=e?`?days=${n}&end=${encodeURIComponent(e)}`:`?days=${n}`,s=await fetch(`/api/lhb/range${t}`),r=await s.json();_.lhbRangeData=s.ok?r:null}catch{_.lhbRangeData=null}finally{_.lhbRangeLoading=!1,_.tab==="fupan"&&_.fupanSub==="market"&&_.fupanMarketMode==="lhb"&&_.fupanLhbMode==="range"&&de()}}async function fs(n){let e=String(n||"").trim(),t=_.latestSnapshot?.meta?.report_date||"";if(!e||e===t){Eg();return}z(`\u6B63\u5728\u52A0\u8F7D ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C...`,2e3);try{let[s,r]=await Promise.all([fetch(`/api/snapshot/${encodeURIComponent(e)}`),fetch(`/api/lhb/by-date?date=${encodeURIComponent(e)}`).catch(()=>null)]),i=await s.json();if(!s.ok){z(i.error||`\u672A\u627E\u5230 ${e} \u7684\u5386\u53F2\u5F52\u6863`,3500);return}if(_.activeHistoryDate=e,_.lhbRangeData=null,r&&r.ok){let a=await r.json().catch(()=>null);_.historyLhbData=a?.lhb||null,_.historyPoolsData=a?.pools||null}else _.historyLhbData=null,_.historyPoolsData=null;Lo(i,!0),ms(),z(`\u5DF2\u5207\u6362\u81F3 ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C`,2500)}catch{z("\u52A0\u8F7D\u5386\u53F2\u5FEB\u7167\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}}function Eg(){_.latestSnapshot&&(_.activeHistoryDate=null,_.historyLhbData=null,_.historyPoolsData=null,_.lhbRangeData=null,Lo(_.latestSnapshot,!1),ms(),z(`\u5DF2\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5 ${_.latestSnapshot.meta?.report_date||""}`,2200))}async function Tg(){if(!_.user){_.profile=null,_.proData=null,zu();return}try{let n=await Vu(),[e,t]=await Promise.all([fetch("/api/membership",{headers:n}),fetch("/api/strategy/pro",{headers:n})]);e.ok&&(_.profile=await e.json()),t.ok&&(_.proData=await t.json())}catch(n){console.warn("\u83B7\u53D6\u8D26\u6237\u4E0E\u8FDB\u9636\u9884\u6848\u5931\u8D25:",n)}zu(),Pr(),Yu()}function DI(){_.unsubWatchlist?.(),_.unsubNotes?.(),_.unsubWatchlist=null,_.unsubNotes=null,_.watchlist=[],_.notes=[]}function OI(n){DI(),n&&(_.unsubWatchlist=ng(n.uid,e=>{_.watchlist=e,_.tab==="focus"&&Qu()},e=>{z("\u89C2\u5BDF\u6C60\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}),_.unsubNotes=sg(n.uid,e=>{_.notes=e,_.tab==="notes"&&$g()},e=>{z("\u590D\u76D8\u7B14\u8BB0\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}))}function Ag(n,e,t){let s=String(e||"").replace(/^(sh|sz|bj)/i,"").padStart(6,"0");for(let r of n.plate_reasons||[])for(let i of r.stocks||[])if(s&&i.code===s||t&&i.name===t)return{...i,group_plate:r.plate_name||""};return null}function $I(n){return n==="kaipanla-live"?{text:"\u5F00\u76D8\u5566\u76F4\u8FDE",cls:"badge-up"}:n==="history-snapshot"?{text:"\u5386\u53F2\u56DE\u653E",cls:"badge-accent"}:{text:"\u5FEB\u7167\u56DE\u9000",cls:"badge-neutral"}}function LI(n){if(!n||!n.available)return"";let e=[],t=new Set,s=(d,p)=>{(d||[]).forEach(y=>{let v=`${y.code}|${y.rule_short}`;t.has(v)||(t.add(v),e.push({...y,_label:p}))})};if(s(n.tomorrow_triggers,"\u660E\u65E5\u9884\u8B66"),s(n.today_triggers,"\u4ECA\u65E5\u89E6\u7EBF"),!e.length)return"";let r=e[0],i=Number(r.required_change_pct),a=Number.isFinite(i)?`${i>=0?"+":""}${i.toFixed(2)}%`:"--",c=Number(r.trigger_price)>0?`${Number(r.trigger_price).toFixed(2)}\u5143`:"--";return`
    <div class="fp-abn-strip">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">
        <span class="badge badge-up">${n.source==="kaipanla-live"?"\u5F00\u76D8\u5566\u5B9E\u65F6\u5F02\u52A8":"\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8"}</span>
        <strong>${f(r.name)}</strong>
        <span class="muted mono">${f(r.rule_short||"")} \xB7 \u504F\u79BB${Number(r.deviation_pct||0).toFixed(1)}%</span>
        <span>\u518D\u6DA8 <strong class="up mono">${a}</strong>\uFF08<span class="mono">${c}</span>\uFF09\u89E6\u7EBF${e.length>1?` \xB7 \u5171 ${e.length} \u53EA`:""}</span>
      </div>
      <button type="button" class="btn btn-sm" id="fp-goto-abnormal">\u67E5\u770B\u8FDB\u5EA6\u6761 \u2192</button>
    </div>`}function Sg(n,e=!1){let t=Array.isArray(n)?n:[];return t.length?e?`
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
    </div>`:""}function VI(n){let e=Array.isArray(n)?n:[];return e.length?`
    <div class="cls-index-strip" aria-label="\u516D\u5927\u4E3B\u8981\u6307\u6570\u5B9E\u65F6\u62A5\u4EF7">
      ${e.map(t=>{let s=Number(t.change_pct)>0?"up":Number(t.change_pct)<0?"down":"muted";return`
            <div class="cls-idx-card">
              <span class="cls-idx-name">${f(t.name)}</span>
              <span class="cls-idx-px mono ${s}">${Number(t.last_px||0).toFixed(2)}</span>
              <span class="cls-idx-chg mono ${s}">${f(t.change_str||"--")}</span>
            </div>`}).join("")}
    </div>`:""}function MI(n,e=""){let t=n?.emotion?.limit_board,s=n?.limit_perf;if((!t||!Array.isArray(t.tiers)||!t.tiers.length)&&!s)return"";let r=t?.tiers||[],i=t?.counts||[],a=t?.rates||[];return`
    <div class="fp-promote-bar">
      <div style="display:flex;flex-direction:column;gap:5px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge badge-up">\u8D22\u8054\u793E\u5B9E\u65F6\u664B\u7EA7\u7387</span>
          ${e?`<span class="dim" style="font-size:10.5px">\u4E0B\u65B9\u5929\u68AF\u4E3A\u5F00\u76D8\u5566 ${f(e)} \u5F52\u6863</span>`:""}
        </div>
        ${r.length?`<div class="fp-promote-tiers">
                ${r.map((c,u)=>{let d=i[u]??"0",p=a[u]&&a[u]!=="\u8FDE\u677F\u7387"?a[u]:"";return`<span class="fp-promote-chip"><strong>${f(c)}</strong><b class="up mono">${f(d)}</b>${p?`<span class="mono muted">${f(p)}</span>`:""}</span>`}).join("")}
              </div>`:""}
      </div>
      ${s?`<div style="display:flex;flex-wrap:wrap;gap:10px;font-size:11.5px;align-items:center">
              <span>\u6DA8\u505C <strong class="up mono">${f(s.limit_up_num||"--")}</strong><span class="dim mono"> / \u6628${f(s.limit_up_num_yd||"--")}</span></span>
              <span>\u5C01\u677F <strong class="up mono">${f(s.up_ratio||"--")}</strong><span class="dim mono"> / \u6628${f(s.up_ratio_yd||"--")}</span></span>
              <span>\u8FDE\u677F <strong class="mono" style="color:var(--accent)">${f(s.continuous_limit_rate||"--")}</strong><span class="dim mono"> / \u6628${f(s.continuous_limit_rate_yd||"--")}</span></span>
            </div>`:""}
    </div>`}function FI(n){let e=n.cls||{};if(!e.available)return`
      <div class="fp-empty-card">
        <strong>\u98CE\u53E3\u4E0E\u8D44\u91D1\u70ED\u529B\u56FE \xB7 \u6682\u65E0\u8D22\u8054\u793E\u5B9E\u65F6\u6570\u636E</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">
          \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u4E0B\u4E0D\u5C55\u793A\u76D8\u4E2D\u5B9E\u65F6\u4E3B\u7EBF\u98CE\u53E3\u4E0E\u8D44\u91D1\u6D41\uFF1B\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u5373\u53EF\u83B7\u53D6\u3002
        </p>
      </div>`;let t=e.mainline||{},s=Array.isArray(t.chances)?t.chances:[],r=Array.isArray(t.winds)?t.winds:[],i=t.styles||null,a=_.clsFundDays==="d5"?"d5":"d1",c=e.fund_heat?.[a]||{inflow:[],outflow:[]},u=Array.isArray(c.inflow)?c.inflow:[],d=Array.isArray(c.outflow)?c.outflow:[],p=Math.max(1,...u.map(x=>Math.abs(Number(x.inflow_num)||0))),y=Math.max(1,...d.map(x=>Math.abs(Number(x.inflow_num)||0))),v=`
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
          <div class="cls-fund-hdr"><span class="up">\u4E3B\u529B\u51C0\u6D41\u5165 Top ${u.length}</span><span class="dim mono" style="font-weight:500">\u6DA8\u8DCC / \u51C0\u989D</span></div>
          ${u.length?u.map(x=>{let C=Math.min(100,Math.round(Math.abs(Number(x.inflow_num)||0)/p*100));return`
                  <div class="cls-fund-row cls-plate-clickable" data-plate-code="${f(x.plate_code)}" data-plate-name="${f(x.plate_name)}" title="\u70B9\u51FB\u67E5\u770B ${f(x.plate_name)} \u6210\u5206\u80A1">
                    <div class="cls-fund-bar inflow" style="width:${C}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f(x.plate_name)}</strong>
                    <span class="mono ${Number(x.change_num)>=0?"up":"down"}" style="text-align:right">${f(x.change_str||"--")}</span>
                    <span class="mono up" style="text-align:right;font-weight:700">${f(x.inflow_str||"--")}</span>
                  </div>`}).join(""):'<div class="muted" style="padding:12px;font-size:12px">\u6682\u65E0\u51C0\u6D41\u5165\u6570\u636E</div>'}
        </div>
        <div class="cls-fund-col">
          <div class="cls-fund-hdr"><span class="down">\u4E3B\u529B\u51C0\u6D41\u51FA Top ${d.length}</span><span class="dim mono" style="font-weight:500">\u6DA8\u8DCC / \u51C0\u989D</span></div>
          ${d.length?d.map(x=>{let C=Math.min(100,Math.round(Math.abs(Number(x.inflow_num)||0)/y*100));return`
                  <div class="cls-fund-row cls-plate-clickable" data-plate-code="${f(x.plate_code)}" data-plate-name="${f(x.plate_name)}" title="\u70B9\u51FB\u67E5\u770B ${f(x.plate_name)} \u6210\u5206\u80A1">
                    <div class="cls-fund-bar outflow" style="width:${C}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${f(x.plate_name)}</strong>
                    <span class="mono ${Number(x.change_num)>=0?"up":"down"}" style="text-align:right">${f(x.change_str||"--")}</span>
                    <span class="mono down" style="text-align:right;font-weight:700">${f(x.inflow_str||"--")}</span>
                  </div>`}).join(""):'<div class="muted" style="padding:12px;font-size:12px">\u6682\u65E0\u51C0\u6D41\u51FA\u6570\u636E</div>'}
        </div>
      </div>
    </div>`,w=s.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u4E3B\u7EBF\u673A\u4F1A \xB7 \u8D44\u91D1\u4E3B\u6218\u573A</div>
          <span class="badge badge-up">\u8D22\u8054\u793E\u4E3B\u7EBF</span>
        </div>
        <span class="panel-sub">\u70B9\u677F\u5757\u770B\u6210\u5206\u80A1 \xB7 \u70B9\u9F99\u5934\u8DF3 K \u7EBF</span>
      </div>
      ${s.map(x=>`
        <div class="cls-wind-card" style="margin-bottom:8px;border-left:3px solid var(--up)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <strong style="font-size:14px">${f(x.title)}</strong>
            <div style="display:flex;gap:5px">
              ${x.hot?`<span class="badge badge-up mono">\u70ED\u5EA6 ${f(x.hot)}</span>`:""}
              ${x.continued?`<span class="badge badge-warn mono">\u6301\u7EED ${f(x.continued)}</span>`:""}
            </div>
          </div>
          ${x.desc?`<div class="muted" style="font-size:12px;line-height:1.5">${f(x.desc)}</div>`:""}
          ${(x.plates||[]).map(C=>`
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
                ${(C.faucets||[]).map($=>`
                  <button type="button" class="stock-pill" data-jump-name="${f($.name)}" data-jump-code="${f($.symbol||$.code)}">
                    <span>${f($.name)}</span>
                    ${$.rise_range!==null?`<span class="mono ${Number($.rise_range)>=0?"up":"down"}" style="font-size:10px;margin-left:3px">${Number($.rise_range)>=0?"+":""}${Number($.rise_range).toFixed(1)}%</span>`:""}
                    ${$.reason?`<span class="stock-pill-plate">${f($.reason)}</span>`:""}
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
        <span class="panel-sub">\u70B9\u98CE\u53E3\u540D\u4E0B\u94BB\u6210\u5206\u80A1</span>
      </div>
      <div class="cls-wind-grid">
        ${r.map(x=>`
          <div class="cls-wind-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
              ${x.plate_code?`<button type="button" class="btn btn-sm" style="padding:2px 7px;font-size:12.5px;font-weight:700;color:var(--accent)" data-plate-code="${f(x.plate_code)}" data-plate-name="${f(x.title)}">${f(x.title)} \u2192</button>`:`<strong style="font-size:13px">${f(x.title)}</strong>`}
              ${x.hot?`<span class="badge badge-up mono">\u70ED\u5EA6 ${f(x.hot)}</span>`:""}
            </div>
            ${x.interpret?`<div class="muted" style="font-size:11.5px;line-height:1.45">${f(x.interpret)}</div>`:""}
            ${Array.isArray(x.faucets)&&x.faucets.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:2px">
                    ${x.faucets.map(C=>`
                      <button type="button" class="stock-pill" data-jump-name="${f(C.name)}" data-jump-code="${f(C.symbol||C.code)}">
                        <span>${f(C.name)}</span>
                        ${C.rise_range!==null?`<span class="mono ${Number(C.rise_range)>=0?"up":"down"}" style="font-size:10px;margin-left:3px">${Number(C.rise_range)>=0?"+":""}${Number(C.rise_range).toFixed(1)}%</span>`:""}
                      </button>`).join("")}
                  </div>`:""}
          </div>`).join("")}
      </div>
    </div>`:"",P=i?`
    <div class="panel" style="padding:10px 12px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge badge-neutral">\u5E02\u573A\u98CE\u683C</span>
          <strong style="font-size:13px">${f(i.title||i.index_name)}</strong>
          ${i.index_name?`<span class="mono dim" style="font-size:11px">${f(i.index_name)} 30\u65E5</span>`:""}
          ${i.index_change30?`<span class="mono ${String(i.index_change30).startsWith("-")?"down":"up"}" style="font-weight:700;font-size:12px">${f(i.index_change30)}</span>`:""}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px">
          ${(i.stacks||[]).map(x=>`
            <button type="button" class="stock-pill" data-jump-name="${f(x.name)}" data-jump-code="${f(x.symbol||x.code)}">
              ${f(x.name)} <span class="mono ${String(x.rise_range).startsWith("-")?"down":"up"}" style="font-size:10px">${f(x.rise_range)}</span>
            </button>`).join("")}
        </div>
      </div>
      ${i.interpret?`<div class="muted" style="font-size:11.5px;line-height:1.45">${f(i.interpret)}</div>`:""}
    </div>`:"";return`${w}${N}${P}${v}${Sg(e.us_quotes,!1)}`}function UI(n){let e=_.fupanMarketMode,t=`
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
    </div>`;if(e==="cls")return`${t}${FI(n)}`;if(e==="lhb"){let C=n.lhb||{},$=Array.isArray(C.items)?[...C.items]:[],F=Array.isArray(C.seat_matrix)?C.seat_matrix:[],M=C.stock_seats||{},W=_.fupanLhbMode||"matrix",K=_.fupanLhbCat||"all";if(!C.available||!$.length&&!F.length)return`
        ${t}
        <div class="fp-empty-card">
          <strong>\u9F99\u864E\u699C\u52A8\u5411 \xB7 \u6682\u65E0\u5F53\u65E5\u699C\u5355\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6216\u76D8\u540E\u699C\u5355\u5C1A\u672A\u53D1\u5E03\u65F6\u6682\u4E0D\u5C55\u793A\uFF0C\u56DE\u5230\u6700\u65B0\u6536\u76D8\u540E\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u3002
          </p>
        </div>`;let T=L=>{let X=Number(L)||0,q=Math.abs(X),He=X<0?"-":"";if(q>=1e8)return`${He}${(q/1e8).toFixed(2)}\u4EBF`;if(q>=1e4){let Ge=q/1e4;return`${He}${Ge>=100?Math.round(Ge):Ge.toFixed(1)}\u4E07`}return`${He}${Math.round(q)}\u5143`},m={inst:{text:"\u673A\u6784",cls:"lhb-cat-inst"},north:{text:"\u5317\u5411",cls:"lhb-cat-north"},youzi:{text:"\u6E38\u8D44",cls:"lhb-cat-youzi"},foreign:{text:"\u5916\u8D44",cls:"lhb-cat-foreign"},quant:{text:"\u91CF\u5316",cls:"lhb-cat-quant"},retail:{text:"\u6563\u6237",cls:"lhb-cat-retail"}},b=F.filter(L=>K==="all"?!0:K==="inst"?L.category==="inst"||L.category==="north":K==="quant"?L.category==="quant"||L.category==="foreign":L.category===K),E=_.selectedLhbStock,A=E?$.find(L=>L.code===E):null,R=E?M[E]:null,I=E?`
        <div id="lhb-stock-drawer" class="panel" style="border-left:3px solid var(--accent)">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:15px">${f(A?.name||E)}</strong>
              <span class="mono dim" style="margin-left:6px">${f(A?.symbol||E)}</span>
              ${A?.is_3day?'<span class="lhb-tag-3d" style="margin-left:5px;padding:1px 4px">3\u65E5</span>':""}
              ${A?`<span class="mono ${A.change_pct>=0?"up":"down"}" style="margin-left:8px;font-weight:700">${A.change_pct>=0?"+":""}${A.change_pct.toFixed(2)}%</span>`:""}
            </div>
            <button type="button" class="icon-btn" id="lhb-close-drawer" aria-label="\u5173\u95ED\u5E2D\u4F4D\u8BE6\u60C5">\u2715</button>
          </div>
          ${A?.reason?`<div class="item-desc" style="margin-top:4px">${f(A.reason)}</div>`:""}
          ${(A?.seat_tags||[]).length?`<div class="lhb-seat-row-tags" style="margin-top:6px">
                  ${A.seat_tags.map(L=>`<span class="lhb-cat-badge ${m[L.category]?.cls||"lhb-cat-quant"}">${f(L.label)}</span>`).join("")}
                </div>`:""}
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="up">\u4E70\u5165\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(R?.buy||[]).slice(0,5).map(L=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${L.tag?`<span class="lhb-cat-badge ${m[L.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${f(L.tag)}</span>`:""}
                    <span class="muted">${f(L.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono up" style="white-space:nowrap">${T(L.buy_amt)}</strong>
                </div>`).join("")||'<div class="dim" style="font-size:11px">\u6682\u65E0\u660E\u7EC6</div>'}
            </div>
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="down">\u5356\u51FA\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(R?.sell||[]).slice(0,5).map(L=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${L.tag?`<span class="lhb-cat-badge ${m[L.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${f(L.tag)}</span>`:""}
                    <span class="muted">${f(L.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono down" style="white-space:nowrap">-${T(L.sell_amt)}</strong>
                </div>`).join("")||'<div class="dim" style="font-size:11px">\u6682\u65E0\u660E\u7EC6</div>'}
            </div>
          </div>
          <div class="drawer-actions">
            <button type="button" class="btn btn-sm" id="lhb-open-kline">\u770B\u65E5 K \u7EBF \u2192</button>
            <button type="button" class="btn btn-primary btn-sm" id="lhb-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
          </div>
        </div>`:"",_e=`
      <div class="panel" style="padding:10px 12px">
        <div class="panel-header" style="margin-bottom:8px;flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u9F99\u864E\u699C\u52A8\u5411</div>
            <span class="badge badge-accent">${_.activeHistoryDate?"\u5386\u53F2\u56DE\u653E":"\u5F53\u65E5\u4E0A\u699C"} ${$.length} \u53EA \xB7 ${f(C.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="chip ${W==="matrix"?"active":""}" data-fp-lhb="matrix">\u5E2D\u4F4D\u77E9\u9635</button>
            <button type="button" class="chip ${W==="stocks"?"active":""}" data-fp-lhb="stocks">\u80A1\u7968</button>
            <button type="button" class="chip ${W==="dept"?"active":""}" data-fp-lhb="dept">\u8425\u4E1A\u90E8</button>
            <button type="button" class="chip ${W==="range"?"active":""}" data-fp-lhb="range">\u533A\u95F4\u699C</button>
          </div>
        </div>
        ${W==="matrix"?`<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px">
                ${[["all",`\u5168\u90E8(${F.length})`],["inst","\u673A\u6784/\u5317\u5411"],["youzi","\u4E00\u7EBF\u6E38\u8D44"],["quant","\u5916\u8D44/\u91CF\u5316"],["retail","\u6563\u6237\u5E2D\u4F4D"]].map(([L,X])=>`<button type="button" class="btn btn-sm ${K===L?"btn-primary":""}" style="padding:3px 9px;font-size:11px;white-space:nowrap" data-fp-lhbcat="${L}">${X}</button>`).join("")}
              </div>`:W==="range"?`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                  ${[3,5,10].map(L=>`<button type="button" class="btn btn-sm ${_.lhbRangeDays===L?"btn-primary":""}" style="padding:3px 10px;font-size:11px" data-lhb-rdays="${L}">\u8FD1${L}\u65E5</button>`).join("")}
                  <span class="dim" style="font-size:11px;margin-left:4px">\u6392\u5E8F\uFF1A</span>
                  <button type="button" class="btn btn-sm ${_.lhbRangeSort==="days"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="days">\u6309\u4E0A\u699C\u5929\u6570</button>
                  <button type="button" class="btn btn-sm ${_.lhbRangeSort==="net"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="net">\u6309\u533A\u95F4\u51C0\u4E70</button>
                </div>`:""}
        <div class="dim" style="font-size:10px;margin-top:6px">
          \u6E38\u8D44\u6807\u7B7E\u6309\u8FD1\u4E00\u5E74\u516C\u5F00\u62A5\u9053\u6574\u7406\uFF08\u5DF2\u9002\u914D\u56FD\u6CF0\u6D77\u901A\u66F4\u540D\uFF09\uFF1B\u70B9\u51FB\u4EFB\u610F\u80A1\u7968\u5F39\u51FA <strong>65\u65E5 K \u7EBF\u7EA2\u300C\u699C\u300D\u6253\u70B9 + \u4E70\u5356\u8425\u4E1A\u90E8\u53CC\u884C\u91D1\u989D</strong> \u8BE6\u60C5\u3002
        </div>
      </div>`;if(W==="matrix")return`
        ${t}
        ${_e}
        <div class="lhb-matrix">
          ${b.map(L=>{let X=m[L.category]||m.quant;return`
                <div class="lhb-row">
                  <div class="lhb-seat-col" title="${f(L.tag_note||"")}">
                    <div class="lhb-seat-sticky">
                      <span class="lhb-cat-badge ${X.cls}">${X.text}</span>
                      <div class="lhb-seat-name">${f(L.label)}</div>
                      ${L.buy_total>0?`<div class="lhb-seat-stat mono up">\u4E70: ${T(L.buy_total)}</div>`:""}
                      ${L.sell_total<0?`<div class="lhb-seat-stat mono down">\u5356: ${T(L.sell_total)}</div>`:""}
                    </div>
                  </div>
                  <div class="lhb-stocks-grid">
                    ${(L.stocks||[]).map(q=>`
                      <button type="button" class="lhb-stock-cell" data-lhb-open="${f(q.code)}">
                        <span class="lhb-sname-wrap">
                          <span class="lhb-sname">${f(q.name)}</span>
                          ${q.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </span>
                        <span class="lhb-amt mono ${q.amount>=0?"up":"down"}">(${T(q.amount)})</span>
                      </button>`).join("")}
                  </div>
                </div>`}).join("")}
        </div>`;if(W==="range"){if(_.lhbRangeLoading)return`${t}${_e}<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u805A\u5408\u8FD1 ${_.lhbRangeDays} \u65E5\u9F99\u864E\u699C\u4E0A\u699C\u9891\u6B21...</p></div>`;let L=_.lhbRangeData,X=Array.isArray(L?.items)?[...L.items]:[];return X.length?(X.sort((q,He)=>_.lhbRangeSort==="net"?He.net_total-q.net_total:He.days_count-q.days_count||He.net_total-q.net_total),`
        ${t}
        ${_e}
        <div class="panel">
          <div class="panel-header" style="flex-wrap:wrap">
            <div class="panel-title">\u8FD1 ${f(L.days)} \u65E5\u53CD\u590D\u4E0A\u699C\u62B1\u56E2\u699C</div>
            <span class="panel-sub mono">${f(L.start_date)} ~ ${f(L.end_date)}</span>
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
                ${X.map(q=>`
                  <tr class="clickable" data-lhb-open="${f(q.code)}" data-lhb-date="${f(q.latest_date)}">
                    <td>
                      <div class="lhb-sname-wrap">
                        <strong>${f(q.name)}</strong>
                        ${q.has_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                      </div>
                      <div class="mono dim" style="font-size:10px">${f(q.code)} \xB7 \u6700\u8FD1 ${f(String(q.latest_date).slice(5))}</div>
                    </td>
                    <td style="text-align:center"><span class="badge ${q.days_count>=3?"badge-up":"badge-warn"} mono">${f(q.days_count)}\u5929</span></td>
                    <td class="mono ${q.net_total>=0?"up":"down"}" style="text-align:right"><strong>${q.net_total>=0?"+":""}${T(q.net_total)}</strong></td>
                    <td class="mono muted" style="text-align:right">${(q.buy_total/1e8).toFixed(2)}/${(q.sell_total/1e8).toFixed(2)}</td>
                    <td class="mono ${q.latest_pct>=0?"up":"down"}" style="text-align:right">${q.latest_pct>=0?"+":""}${q.latest_pct.toFixed(2)}%</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`):`${t}${_e}<div class="fp-empty-card">\u6682\u65E0\u533A\u95F4\u9F99\u864E\u699C\u6570\u636E</div>`}if(W==="dept"){let L=Array.isArray(C.dept_ranking)?C.dept_ranking:[];return`
        ${t}
        ${_e}
        <div class="panel">
          <div class="panel-header">
            <div class="panel-title">\u6D3B\u8DC3\u8425\u4E1A\u90E8\u6392\u884C</div>
            <span class="panel-sub mono">Top ${L.length}\uFF08\u6309\u603B\u6210\u4EA4\u989D\uFF09</span>
          </div>
          ${L.map(X=>`
            <div class="list-item">
              <div class="item-top" style="flex-wrap:wrap;gap:6px">
                <div style="min-width:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  ${X.tag?`<span class="lhb-cat-badge ${m[X.category]?.cls||"lhb-cat-quant"}">${f(X.tag)}</span>`:""}
                  <strong style="font-size:12px">${f(X.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</strong>
                </div>
                <div class="mono" style="font-size:11px;display:flex;gap:8px;white-space:nowrap">
                  <span class="up">\u4E70 ${T(X.buy_total)}</span>
                  <span class="down">\u5356 ${T(X.sell_total)}</span>
                  <strong class="${X.net_total>=0?"up":"down"}">\u51C0 ${X.net_total>=0?"+":""}${T(X.net_total)}</strong>
                </div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                ${(X.stocks||[]).map(q=>`
                  <button type="button" class="stock-pill" data-lhb-open="${f(q.code)}">
                    <span>${f(q.name)}</span>
                    ${q.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                    <span class="mono ${q.net_amt>=0?"up":"down"}" style="font-size:10px">${q.net_amt>=0?"+":""}${T(q.net_amt)}</span>
                  </button>`).join("")}
              </div>
            </div>`).join("")}
        </div>`}let Ee=_.lhbStockSort||{col:"net_amt",dir:"desc"},ze=(L,X)=>Number(L[X])||0,Kt=[...$].sort((L,X)=>Ee.dir==="asc"?ze(L,Ee.col)-ze(X,Ee.col):ze(X,Ee.col)-ze(L,Ee.col)),Fe=L=>Ee.col===L?Ee.dir==="asc"?" \u25B2":" \u25BC":" \u2195",Xe=L=>Ee.col===L?"active":"",lt=L=>Ee.col===L?"lhb-sort-col-active":"";return`
      ${t}
      ${_e}
      <div class="panel">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>\u80A1\u7968 / \u884C\u4E1A / \u5E2D\u4F4D</th>
                <th class="lhb-sort-th ${Xe("change_pct")}" data-lhb-sort="change_pct" style="text-align:right">\u6DA8\u5E45${Fe("change_pct")}</th>
                <th class="lhb-sort-th ${Xe("net_amt")}" data-lhb-sort="net_amt" style="text-align:right">\u51C0\u4E70\u5165${Fe("net_amt")}</th>
                <th class="lhb-sort-th ${Xe("turnover_pct")}" data-lhb-sort="turnover_pct" style="text-align:right">\u6362\u624B${Fe("turnover_pct")}</th>
                <th class="lhb-sort-th ${Xe("accum_amount")}" data-lhb-sort="accum_amount" style="text-align:right">\u6210\u4EA4\u989D${Fe("accum_amount")}</th>
                <th class="lhb-sort-th ${Xe("free_cap")}" data-lhb-sort="free_cap" style="text-align:right">\u6D41\u901A\u5E02\u503C${Fe("free_cap")}</th>
                <th class="lhb-sort-th ${Xe("total_cap")}" data-lhb-sort="total_cap" style="text-align:right">\u603B\u5E02\u503C${Fe("total_cap")}</th>
              </tr>
            </thead>
            <tbody>
              ${Kt.map(L=>{let X=`${L.net_amt>=0?"+":""}${T(L.net_amt)}`,q=L.accum_amount>0?T(L.accum_amount):"--",He=L.free_cap>0?T(L.free_cap):"--",Ge=L.total_cap>0?T(L.total_cap):"--";return`
                    <tr class="clickable" data-lhb-open="${f(L.code)}">
                      <td>
                        <div class="lhb-sname-wrap">
                          <strong>${f(L.name)}</strong>
                          ${L.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </div>
                        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:10px">
                          <span class="mono dim">${f(L.code)}</span>
                          ${L.industry?`<span style="color:var(--accent)">${f(L.industry)}</span>`:""}
                        </div>
                        ${(L.seat_tags||[]).length?`<div class="lhb-seat-row-tags">
                                ${L.seat_tags.map(kr=>`<span class="lhb-cat-badge ${m[kr.category]?.cls||"lhb-cat-quant"}">${f(kr.label)}</span>`).join("")}
                              </div>`:""}
                      </td>
                      <td class="mono ${lt("change_pct")} ${L.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${L.change_pct>=0?"+":""}${L.change_pct.toFixed(2)}%</strong></td>
                      <td class="mono ${lt("net_amt")} ${L.net_amt>=0?"up":"down"}" style="text-align:right"><strong>${X}</strong></td>
                      <td class="mono ${lt("turnover_pct")} muted" style="text-align:right">${L.turnover_pct>0?`${L.turnover_pct.toFixed(1)}%`:"--"}</td>
                      <td class="mono ${lt("accum_amount")}" style="text-align:right">${q}</td>
                      <td class="mono ${lt("free_cap")} muted" style="text-align:right">${He}</td>
                      <td class="mono ${lt("total_cap")} muted" style="text-align:right">${Ge}</td>
                    </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>`}let s=Array.isArray(n.theme_summary)?n.theme_summary.slice(0,6):[],r=Array.isArray(n.ladder_stocks)?n.ladder_stocks:[],i=_.fupanThemeFilter,a=s.length?`
      <div class="fp-theme-grid">
        ${s.map((C,$)=>{let F=i===C.name,M=Number(C.amount_yi)||0,W=M>0?`\u6210\u4EA4\u989D${Math.floor(M)}\u4EBF`:"\u70B9\u51FB\u7B5B\u9009\u9AD8\u4EAE";return`
              <button type="button" class="fp-theme-card ${F?"active":""}" data-fp-theme="${f(C.name)}">
                <div class="fp-theme-name tc-${$%6}">${f(C.name)}(${f(C.count)})</div>
                <div class="fp-theme-amt mono">${W}</div>
              </button>`}).join("")}
      </div>
      ${i?`<div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;padding:0 2px">
               <span class="muted">\u5DF2\u7B5B\u9009\u9AD8\u4EAE\u9898\u6750\uFF1A<strong class="up">${f(i)}</strong></span>
               <button type="button" class="btn btn-sm" id="fp-clear-theme">\u6E05\u9664\u7B5B\u9009</button>
             </div>`:""}`:"",c=new Map;r.forEach(C=>{let $=Math.max(1,Number(C.height)||1);c.has($)||c.set($,[]),c.get($).push(C)});let u=[...c.keys()].sort((C,$)=>$-C);u.forEach(C=>{c.get(C).sort(($,F)=>$.is_one_word!==F.is_one_word?$.is_one_word?-1:1:(Number($.time_sec)||0)-(Number(F.time_sec)||0))});let d=u.length?`
      <div class="fp-matrix">
        ${u.map(C=>{let $=C===1?"\u9996\u677F":`${C}\u677F`,F=c.get(C);return`
              <div class="fp-row">
                <div class="fp-row-label mono">${$}</div>
                <div class="fp-row-cells">
                  ${F.map(M=>{let W=_.selectedFupanStock===M.code,K=!i||M.theme_name===i||M.plate_name===i,T=`tc-${Math.min(5,Math.max(0,Number(M.theme_idx??5)))}`;return`
                        <button type="button" class="fp-cell ${W?"selected":""} ${K?"":"dimmed"}" data-fp-stock="${f(M.code)}">
                          <span class="fp-time mono ${M.is_one_word?"oneword":""}">${f(M.time_label||"--:--")}</span>
                          <span class="fp-sname">${f(M.name)}</span>
                          <span class="fp-splate ${T}">${f(M.plate_name||M.theme_name||"")}</span>
                        </button>`}).join("")}
                </div>
              </div>`}).join("")}
      </div>`:'<div class="fp-empty-card">\u6682\u65E0\u6DA8\u505C\u5929\u68AF\u6570\u636E</div>',p=r.find(C=>C.code===_.selectedFupanStock),y=p?Ag(n,p.code,p.name):null,v=Array.isArray(_.snapshot?.focus)?_.snapshot.focus:[],w=p?v.find(C=>C.name===p.name||C.code===p.symbol||String(C.code||"").endsWith(p.code)):null,N=p?`
      <div id="fp-stock-drawer" class="panel" style="border-left:3px solid var(--up)">
        <div class="item-top" style="flex-wrap:wrap">
          <div>
            <strong style="font-size:15px">${f(p.name)}</strong>
            <span class="mono dim" style="margin-left:6px">${f(p.symbol||p.code)}</span>
            <span class="badge badge-up mono" style="margin-left:6px">${f(y?.height_desc||(p.height===1?"\u9996\u677F":`${p.height}\u677F`))}</span>
            <span class="badge badge-neutral" style="margin-left:4px">${f(p.plate_name||p.theme_name||"")}</span>
          </div>
          <button type="button" class="icon-btn" id="fp-close-drawer" aria-label="\u5173\u95ED\u8BE6\u60C5">\u2715</button>
        </div>
        <div class="sub-facts">
          <span class="sub-fact-pill mono">\u5C01\u677F\uFF1A${f(p.time_label||"--:--")}</span>
          <span class="sub-fact-pill mono">\u5B9E\u9645\u6D41\u901A\uFF1A${f(y?.float_yi||p.float_yi||"--")}</span>
          <span class="sub-fact-pill mono">\u5C01\u5355\uFF1A${f(y?.order_yi||p.order_yi||"--")}</span>
          ${y?`<span class="sub-fact-pill">\u5F00\u677F\uFF1A${f(y.opened||"--")}</span>`:""}
          ${y?.turnover_pct?`<span class="sub-fact-pill mono">\u6362\u624B\uFF1A${y.turnover_pct.toFixed(1)}%</span>`:""}
        </div>
        <div class="fp-reason-body">${f(y?.reason_text||p.limit_reason||"\u6682\u65E0\u8BE6\u7EC6\u6DA8\u505C\u903B\u8F91\u8BF4\u660E\uFF0C\u53EF\u5207\u6362\u81F3\u300C\u6DA8\u505C\u539F\u56E0\u300D\u6216\u70B9\u51FB\u4E0B\u65B9\u67E5\u770B K \u7EBF")}</div>
        <div class="drawer-actions">
          <button type="button" class="btn btn-sm" id="fp-open-kline">${w?"\u770B\u65E5 K \u7EBF \u2192":"\u9884\u586B\u89C2\u5BDF\u6C60 \u2192"}</button>
          <button type="button" class="btn btn-primary btn-sm" id="fp-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
        </div>
      </div>`:"",P=Array.isArray(_.snapshot?.history)&&_.snapshot.history.length?`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">\u8FD1 30 \u65E5\u6700\u9AD8\u8FDE\u677F\u9AD8\u5EA6\u6298\u7EBF\u56FE</div>
          <span class="panel-sub">\u6298\u7EBF=\u5386\u53F2\u6700\u9AD8\u677F\u53E3\u5F84 \xB7 \u67F1\u72B6=\u6DA8\u505C\u5BB6\u6570\uFF08\u6781\u503C\u5DF2\u622A\u9876\uFF09\xB7 \u70B9\u51FB\u65E5\u671F\u56DE\u6EAF</span>
        </div>
        <div id="chart-height-fp" class="chart-box" style="height:210px"></div>
      </div>`:"",x=_.activeHistoryDate?"":MI(n.cls,n.date);return`${t}${x}${a}${d}${N}${P}`}function BI(n){let e=Array.isArray(n.cls?.telegraph)?n.cls.telegraph:[],t=Array.isArray(n.panmian_highlights)?n.panmian_highlights:[],s=[];return e.forEach(r=>{s.push({origin:"cls",is_red:!!r.is_red,time_sec:Number(r.time_sec)||0,time_label:r.time_label||xr(r.time_sec),badge:r.is_red?"\u52A0\u7EA2\u5FEB\u8BAF":"\u8D22\u8054\u793E",badge_cls:r.is_red?"badge-up":"badge-accent",title:r.title||"",body:r.brief||"",plates:(r.plates||[]).map(i=>i.name).filter(Boolean),stocks:(r.stocks||[]).map(i=>({name:i.name,code:i.symbol||i.code}))})}),t.forEach(r=>{let i=(Array.isArray(r.stocks)?r.stocks:[]).slice(0,6).map(a=>({name:Array.isArray(a)?a[1]:a?.name||a?.Name||"",code:Array.isArray(a)?a[0]:a?.code||a?.Code||""})).filter(a=>a.name);s.push({origin:"kpl",is_red:Number(r.tag_type)===2,time_sec:Number(r.time_sec)||0,time_label:r.time_label||xr(r.time_sec),badge:r.tag_name||"\u76D8\u9762\u5F02\u52A8",badge_cls:Number(r.tag_type)===2?"badge-warn":"badge-neutral",title:r.plate_name||"",body:r.detail||"",plates:r.plate_name?[r.plate_name]:[],stocks:i})}),s.sort((r,i)=>(i.time_sec||0)-(r.time_sec||0)),s}function Wu(n){let e=_.clsFeedFilter||"all",t=String(_.clsFeedQuery||"").trim().toLowerCase(),s=BI(n),r=s.filter(i=>!(e==="red"&&!i.is_red||e==="cls"&&i.origin!=="cls"||e==="kpl"&&i.origin!=="kpl"||t&&![i.title,i.body,...i.plates,...i.stocks.map(c=>`${c.name} ${c.code}`)].join(" ").toLowerCase().includes(t)));return{total:s.length,filtered:r}}function Rg(n,e){return e<n?`${e} / ${n} \u6761`:`${n} \u6761`}function xg(n,e=null){let t=e||Wu(n).filtered;return t.length?t.slice(0,60).map(s=>`
    <div class="list-item ${s.is_red&&s.origin==="cls"?"cls-red-item":""}">
      <div class="item-top" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="mono dim">${f(s.time_label||"--:--")}</span>
          <span class="badge ${s.badge_cls}">${f(s.badge)}</span>
          ${s.title?`<strong style="font-size:12.5px;${s.is_red&&s.origin==="cls"?"color:var(--up)":""}">${f(s.title)}</strong>`:""}
        </div>
        ${s.plates.length&&s.origin==="cls"?`<div style="display:flex;gap:4px;flex-wrap:wrap">${s.plates.slice(0,2).map(r=>`<span class="badge badge-neutral" style="font-size:10px">${f(r)}</span>`).join("")}</div>`:""}
      </div>
      ${s.body&&s.body!==s.title?`<div class="item-desc" style="margin-top:4px">${f(s.body)}</div>`:""}
      ${s.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
              ${s.stocks.slice(0,6).map(r=>`<button type="button" class="stock-pill" data-jump-name="${f(r.name)}" data-jump-code="${f(r.code)}">${f(r.name)}</button>`).join("")}
            </div>`:""}
    </div>`).join(""):'<div class="fp-empty-card" style="margin:8px 0">\u672A\u5339\u914D\u5230\u76F8\u5173\u7535\u62A5\u6216\u76D8\u9762\u5F02\u52A8\uFF08\u53EF\u6E05\u7A7A\u5173\u952E\u8BCD\u6216\u5207\u6362\u7B5B\u9009\uFF09</div>'}function jI(n){let e=_.fupanHighlightMode,t=n.pools||{},s=(t.zb_count||0)+(t.dt_count||0),r=(n.cls?.telegraph?.length||0)+(n.panmian_highlights?.length||0),i=`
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
    </div>`;if(e==="feed"){let c=_.clsFeedFilter||"all",{total:u,filtered:d}=Wu(n);return`
      ${i}
      ${Sg(n.cls?.us_quotes,!0)}
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u8D22\u8054\u793E\u7535\u62A5 \xD7 \u5F00\u76D8\u5566\u5F02\u52A8 \u878D\u5408\u76F4\u64AD\u6D41</div>
            <span class="badge badge-up">\u52A0\u7EA2\u50AC\u5316 + \u4E2A\u80A1\u53CD\u67E5</span>
          </div>
          <span class="panel-sub mono" id="cls-feed-count">${Rg(u,d.length)}</span>
        </div>
        <div class="cls-filter-bar">
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            ${[["all","\u5168\u90E8"],["red","\u4EC5\u52A0\u7EA2"],["cls","\u8D22\u8054\u793E\u5FEB\u8BAF"],["kpl","\u76D8\u9762\u5F02\u52A8"]].map(([p,y])=>`<button type="button" class="chip ${c===p?"active":""}" data-cls-ffilter="${p}">${y}</button>`).join("")}
          </div>
          <input id="cls-feed-search" class="input cls-search-input" type="search" value="${f(_.clsFeedQuery||"")}" placeholder="\u641C\u4E2A\u80A1/\u677F\u5757/\u5173\u952E\u8BCD\u53CD\u67E5\u50AC\u5316..." />
        </div>
        <div id="cls-feed-list">${xg(n,d)}</div>
      </div>`}if(e==="pools"){let c=_.fupanPoolMode==="dt"?"dt":"zb",u=Array.isArray(t.zb)?t.zb:[],d=Array.isArray(t.dt)?t.dt:[],p=Number(t.zb_count??u.length)||0,y=Number(t.dt_count??d.length)||0;if(!t.available&&!u.length&&!d.length)return`
        ${i}
        <div class="fp-empty-card">
          <strong>\u70B8\u677F/\u8DCC\u505C\u6C60 \xB7 \u6682\u65E0\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5F53\u524D\u65E5\u671F\u6682\u672A\u8FD4\u56DE\u4E1C\u8D22\u70B8\u677F\u6216\u8DCC\u505C\u6C60\u6570\u636E\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u91CD\u8BD5\u3002
          </p>
        </div>`;let v=`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">${c==="zb"?"\u4ECA\u65E5\u70B8\u677F\u6C60\uFF08\u89E6\u677F\u672A\u5C01\uFF09":"\u4ECA\u65E5\u8DCC\u505C\u6C60\uFF08\u6309\u5C01\u5355\u964D\u5E8F\uFF09"}</div>
            <span class="badge ${c==="zb"?"badge-warn":"badge-down"}">\u4E1C\u8D22\u76F4\u8FDE ${f(t.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="chip ${c==="zb"?"active":""}" data-fp-pool="zb">\u70B8\u677F\u6C60 (${p})</button>
            <button type="button" class="chip ${c==="dt"?"active":""}" data-fp-pool="dt">\u8DCC\u505C\u6C60 (${y})</button>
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
                ${u.map(w=>`
                  <tr class="clickable" data-jump-name="${f(w.name)}" data-jump-code="${f(w.symbol||w.code)}">
                    <td>
                      <strong>${f(w.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${f(w.code)}</span>
                        ${w.plate?` \xB7 <span style="color:var(--accent)">${f(w.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(w.price||0).toFixed(2)}</div>
                      <div class="${w.change_pct>=0?"up":"down"}" style="font-weight:700">${w.change_pct>=0?"+":""}${Number(w.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono muted" style="text-align:center">${f(w.first_time||"--:--")}</td>
                    <td style="text-align:center;font-size:11px">
                      <span class="badge badge-warn mono">${f(w.open_count||0)}\u6B21</span>
                      ${w.zt_stat?`<div class="dim mono" style="margin-top:2px;font-size:10px">${f(w.zt_stat)}</div>`:""}
                    </td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(w.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(w.turnover_pct||0).toFixed(1)}%</div>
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
                ${d.map(w=>`
                  <tr class="clickable" data-jump-name="${f(w.name)}" data-jump-code="${f(w.symbol||w.code)}">
                    <td>
                      <strong>${f(w.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${f(w.code)}</span>
                        ${w.plate?` \xB7 <span style="color:var(--accent)">${f(w.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(w.price||0).toFixed(2)}</div>
                      <div class="down" style="font-weight:700">${Number(w.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono" style="text-align:center;font-size:11px">
                      <div class="muted">${f(w.last_time||"--:--")}</div>
                      <div class="down" style="font-size:10px">${Number(w.days||1)>1?`\u8FDE\u8DCC${w.days}\u5929`:"\u9996\u677F\u8DCC\u505C"}</div>
                    </td>
                    <td class="mono down" style="text-align:right"><strong>${Number(w.fund_wan||0).toLocaleString("zh-CN")}</strong></td>
                    <td class="mono muted" style="text-align:center">${f(w.open_count||0)}</td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(w.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(w.turnover_pct||0).toFixed(1)}%</div>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:'<div class="fp-empty-card">\u5F53\u65E5\u6682\u65E0\u8DCC\u505C\u4E2A\u80A1</div>'}
      </div>`;return`${i}${v}`}if(e==="drawdown"){let c=n.drawdown||{},u=Array.isArray(c.items)?[...c.items]:[],d=_.fupanDrawdownSort||"dd",p=u.sort((y,v)=>d==="pct"?y.change_pct-v.change_pct:y.max_drawdown_pct-v.max_drawdown_pct);return!c.available||!p.length?`
        ${i}
        <div class="fp-empty-card">
          <strong>\u5927\u5E45\u56DE\u64A4 \xB7 \u6682\u65E0\u5F53\u65E5\u5B9E\u7B97\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6682\u4E0D\u56DE\u7B97\u76D8\u4E2D\u6700\u9AD8\u4EF7\u56DE\u64A4\uFF1B\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5373\u53EF\u5B9E\u65F6\u8BA1\u7B97\u6628\u65E5\u6DA8\u505C + \u4ECA\u65E5\u70B8\u677F\u80A1\u7684\u6700\u5927\u56DE\u64A4\u3002
          </p>
        </div>`:`
      ${i}
      <div class="alert-bar amber" style="font-size:12px">
        <strong>(${p.length}\u4E2A)</strong> \u7EDF\u8BA1\u53E3\u5F84\uFF1A\u6628\u65E5\u6DA8\u505C(${f(c.prev_date||"")}) + \u4ECA\u65E5\u70B8\u677F\u80A1\uFF08\u5171 ${f(c.pool_count||p.length)} \u53EA\uFF09\uFF0C\u6309 <strong>(\u6536\u76D8\u4EF7 / \u5F53\u65E5\u6700\u9AD8\u4EF7 - 1)</strong> \u5B9E\u65F6\u8BA1\u7B97\uFF08\u4E0E\u5F00\u76D8\u5566\u516C\u5F0F\u4E00\u81F4\uFF09\u3002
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
              ${p.map(y=>`
                <tr class="clickable" data-jump-name="${f(y.name)}" data-jump-code="${f(y.symbol||y.code)}">
                  <td><strong>${f(y.name)}</strong><div class="mono dim" style="font-size:10px">${f(y.code)}</div></td>
                  <td class="mono ${y.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${y.change_pct>=0?"+":""}${y.change_pct.toFixed(2)}%</strong></td>
                  <td class="mono down" style="text-align:right"><strong>${y.max_drawdown_pct.toFixed(2)}%</strong></td>
                  <td style="font-size:11px">
                    <span style="color:var(--accent)">${f(y.plate||"--")}</span>
                    <div class="dim">${f(y.source_tag||"")}</div>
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
              <span class="mono dim">${f(c.time_label||xr(c.time_sec))}</span>
              <span class="badge ${c.tag_type===2?"badge-up":"badge-neutral"}" style="margin-left:6px">${f(c.tag_name||"\u5F02\u52A8")}</span>
              ${c.plate_name?`<strong style="margin-left:6px;font-size:12px">${f(c.plate_name)}</strong>`:""}
            </div>
          </div>
          <div class="item-desc">${f(c.detail||"")}</div>
          ${Array.isArray(c.stocks)&&c.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                  ${c.stocks.slice(0,6).map(u=>{let d=Array.isArray(u)?u[1]:u?.name||u?.Name||"",p=Array.isArray(u)?u[0]:u?.code||u?.Code||"";return d?`<button type="button" class="stock-pill" data-jump-name="${f(d)}" data-jump-code="${f(p)}">${f(d)}</button>`:""}).join("")}
                </div>`:""}
        </div>`).join("")}
    </div>`:`${i}<div class="fp-empty-card">\u6682\u65E0\u76D8\u9762\u4EAE\u70B9\u65F6\u95F4\u7EBF\u6570\u636E</div>`}function qI(n){let e=n.market_stats||{},t=n.dist_bins||{},s=Number(t.up_num)||Number(e.zt_count)||0,r=Number(t.down_num)||Number(e.dt_count)||0,i=Number(e.yesterday_zt_perf||0),a=String(_.fupanReasonQuery||"").trim().toLowerCase(),c=Array.isArray(n.plate_reasons)?n.plate_reasons:[],u=c.map(d=>{if(!a)return d;let p=String(d.plate_name||"").toLowerCase().includes(a),y=(d.stocks||[]).filter(v=>p||String(v.name||"").toLowerCase().includes(a)||String(v.code||"").toLowerCase().includes(a)||String(v.plate_tag||"").toLowerCase().includes(a)||String(v.reason_text||"").toLowerCase().includes(a));return{...d,stocks:y}}).filter(d=>(d.stocks||[]).length>0);return`
    <div style="display:flex;gap:8px;align-items:center">
      <input id="fp-reason-search" class="input" type="search" placeholder="\u8BF7\u8F93\u5165\u677F\u5757/\u4E2A\u80A1/\u6DA8\u505C\u5173\u952E\u5B57\uFF08\u5982 \u91CF\u5B50 / \u6052\u5B9D / \u673A\u5668\u4EBA\uFF09" value="${f(_.fupanReasonQuery)}" />
      ${_.fupanReasonQuery?'<button type="button" class="btn btn-sm" id="fp-reason-clear">\u6E05\u7A7A</button>':""}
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
      ${Pg(u,c.length>0,a)}
    </div>`}function Pg(n,e,t){return e?n.length?n.map(s=>`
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
      </div>`}function Fu(n){n?.querySelectorAll("[data-jump-name]").forEach(e=>{e.addEventListener("click",()=>Rn(e.getAttribute("data-jump-name"),e.getAttribute("data-jump-code")||""))})}function de(){let n=document.getElementById("tab-fupan");if(!n||!_.snapshot&&!_.fupanla)return;let e=NI(),t=e.market_stats||{},s=$I(e.source),r=_.fupanSub,i=Number(t.yesterday_zt_perf||0),a=e.date||_.snapshot?.meta?.report_date||"--",c=(_.snapshot?.history||[]).map(m=>String(m.date||"").trim()).filter(Boolean);a&&a!=="--"&&!c.includes(a)&&c.push(a);let u=[...new Set(c)].sort((m,b)=>m<b?1:m>b?-1:0),d=u.indexOf(a),p=d>=0&&d+1<u.length?u[d+1]:"",y=d>0?u[d-1]:"",v=r==="highlights"?jI(e):r==="reasons"?qI(e):UI(e),w=_.activeHistoryDate?null:e.cls?.emotion||null,N=_.activeHistoryDate?"":String(e.cls?.commentary||"").trim(),P=!!(w&&(w.up_count>0||w.down_count>0)),x=P?w.limit_up_count:t.zt_count??0,C=P?w.limit_down_count:t.dt_count??0,$=P?w.up_count:t.up_count??0,F=P?w.down_count:t.down_count??0,M=w?`
        ${w.turnover_str?`<span class="dim">|</span><span>\u91CF\u80FD <strong class="mono">${f(w.turnover_str)}</strong>${w.turnover_change_str?`<span class="mono ${String(w.turnover_change_str).startsWith("-")?"down":"up"}" style="font-size:11px;margin-left:2px">(${f(w.turnover_change_str)})</span>`:""}</span>`:""}
        ${w.preview_energy_str?`<span class="dim">|</span><span>\u9884\u6D4B <strong class="mono">${f(w.preview_energy_str)}</strong></span>`:""}
        ${w.up_ratio_str?`<span class="dim">|</span><span>\u5C01\u677F <strong class="mono up">${f(w.up_ratio_str)}</strong></span>`:""}
        ${w.market_degree?`<span class="dim">|</span><span>\u6E29\u5EA6 <strong class="mono ${Number(w.market_degree)>=50?"up":"down"}">${f(w.market_degree)}</strong></span>`:""}`:"",W=N?`
    <div class="cls-commentary-bar">
      <span class="badge badge-accent" style="flex-shrink:0">\u8D22\u8054\u793E\u76D8\u8BC4</span>
      <span class="cls-c-txt">${f(N)}</span>
    </div>`:"",K=_.activeHistoryDate?"":VI(e.cls?.indices);n.innerHTML=`
    ${K}
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        ${P?'<span class="badge badge-up" style="font-size:10px;padding:1px 5px">\u5B9E\u65F6\u76D8\u4E2D</span>':""}
        <span>\u6DA8\u505C<b class="up mono">${f(x)}</b></span>
        <span class="dim">/</span>
        <span>\u8DCC\u505C<b class="down mono">${f(C)}</b></span>
        <span class="dim">|</span>
        <span>\u6DA8\u8DCC <strong class="up mono">${f($)}</strong>:<strong class="down mono">${f(F)}</strong></span>
        ${P&&w.yesterday_perf_str?`<span class="dim">|</span><span>\u6628\u677F <strong class="mono ${String(w.yesterday_perf_str).startsWith("-")?"down":"up"}">${f(w.yesterday_perf_str)}</strong></span>`:`<span class="dim">|</span><span>\u6628\u677F <strong class="mono ${i>=0?"up":"down"}">${i>=0?"+":""}${i.toFixed(2)}%</strong></span>`}
        ${P?"":`<span class="dim">|</span><span>\u7834\u677F <strong class="mono up">${Number(t.broken_ratio||0).toFixed(1)}%</strong></span>`}
        ${M}
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <span class="badge ${s.cls}">${s.text}</span>
        <div class="fp-date-switcher" style="display:inline-flex;align-items:center;gap:4px">
          <button type="button" class="btn btn-sm" id="fp-date-prev" ${p?"":"disabled"} title="${p?`\u4E0A\u4E00\u4EA4\u6613\u65E5 ${p}`:"\u5DF2\u662F\u8BB0\u5F55\u6700\u65E9\u65E5\u671F"}" style="padding:2px 6px">\u25C0</button>
          <select id="fp-date-select" class="select mono" aria-label="\u5207\u6362\u590D\u76D8\u4EA4\u6613\u65E5" style="height:26px;padding:0 6px;font-size:12px;width:auto;min-width:108px">
            ${u.length?u.map(m=>`<option value="${f(m)}" ${m===a?"selected":""}>${f(m)}</option>`).join(""):`<option value="${f(a)}" selected>${f(a)}</option>`}
          </select>
          <button type="button" class="btn btn-sm" id="fp-date-next" ${y?"":"disabled"} title="${y?`\u4E0B\u4E00\u4EA4\u6613\u65E5 ${y}`:"\u5DF2\u662F\u6700\u65B0\u4EA4\u6613\u65E5"}" style="padding:2px 6px">\u25B6</button>
        </div>
        <button type="button" class="btn btn-sm" id="fp-refresh-btn" title="\u5237\u65B0\u590D\u76D8\u5566\u6570\u636E">\u21BB</button>
      </div>
    </div>

    ${W}
    ${LI(e.abnormal)}

    <div class="fp-subtabs" role="tablist" aria-label="\u590D\u76D8\u5566\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${r==="highlights"?"active":""}" data-fp-sub="highlights">\u76D8\u9762\u68B3\u7406</button>
      <button type="button" class="fp-subtab ${r==="market"?"active":""}" data-fp-sub="market">\u5E02\u573A\u52A8\u5411</button>
      <button type="button" class="fp-subtab ${r==="reasons"?"active":""}" data-fp-sub="reasons">\u6DA8\u505C\u539F\u56E0</button>
    </div>

    ${v}
  `,document.getElementById("fp-goto-abnormal")?.addEventListener("click",()=>ct("strategy")),document.getElementById("fp-date-prev")?.addEventListener("click",()=>{p&&fs(p)}),document.getElementById("fp-date-next")?.addEventListener("click",()=>{y&&fs(y)}),document.getElementById("fp-date-select")?.addEventListener("change",m=>{let b=m.target.value;b&&fs(b)}),document.getElementById("fp-refresh-btn")?.addEventListener("click",async m=>{let b=m.currentTarget;b.disabled=!0,b.textContent="\u2026";try{_.lhbRangeData=null,await Promise.all([Gu(),Ku(!0)]),ms(),z("\u5DF2\u5237\u65B0\u590D\u76D8\u5566\u6700\u65B0\u76D8\u9762")}catch{z("\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{b.disabled=!1,b.textContent="\u21BB"}}),n.querySelectorAll("[data-fp-sub]").forEach(m=>{m.addEventListener("click",()=>{_.fupanSub=m.getAttribute("data-fp-sub"),de()})}),n.querySelectorAll("[data-fp-mmode]").forEach(m=>{m.addEventListener("click",()=>{_.fupanMarketMode=m.getAttribute("data-fp-mmode"),_.selectedFupanStock=null,de()})}),n.querySelectorAll("[data-fp-hmode]").forEach(m=>{m.addEventListener("click",()=>{_.fupanHighlightMode=m.getAttribute("data-fp-hmode"),de()})}),n.querySelectorAll("[data-fp-pool]").forEach(m=>{m.addEventListener("click",()=>{_.fupanPoolMode=m.getAttribute("data-fp-pool")==="dt"?"dt":"zb",de()})}),n.querySelectorAll("[data-cls-fdays]").forEach(m=>{m.addEventListener("click",()=>{_.clsFundDays=m.getAttribute("data-cls-fdays")==="d5"?"d5":"d1",de()})}),n.querySelectorAll("[data-plate-code]").forEach(m=>{m.addEventListener("click",()=>{let b=m.getAttribute("data-plate-code")||"",E=m.getAttribute("data-plate-name")||b;b&&GI(b,E)})}),n.querySelectorAll("[data-cls-ffilter]").forEach(m=>{m.addEventListener("click",()=>{_.clsFeedFilter=m.getAttribute("data-cls-ffilter")||"all",de()})}),document.getElementById("cls-feed-search")?.addEventListener("input",m=>{_.clsFeedQuery=m.target.value||"";let{total:b,filtered:E}=Wu(e),A=document.getElementById("cls-feed-count");A&&(A.textContent=Rg(b,E.length));let R=document.getElementById("cls-feed-list");R&&(R.innerHTML=xg(e,E),Fu(R))}),n.querySelectorAll("[data-fp-lhb]").forEach(m=>{m.addEventListener("click",()=>{let b=m.getAttribute("data-fp-lhb");if(_.fupanLhbMode=b,_.selectedLhbStock=null,b==="range"&&!_.lhbRangeData&&!_.lhbRangeLoading){dg(_.lhbRangeDays||5);return}de()})}),n.querySelectorAll("[data-lhb-rdays]").forEach(m=>{m.addEventListener("click",()=>{let b=Number(m.getAttribute("data-lhb-rdays"))||5;dg(b)})}),n.querySelectorAll("[data-lhb-rsort]").forEach(m=>{m.addEventListener("click",()=>{_.lhbRangeSort=m.getAttribute("data-lhb-rsort")==="net"?"net":"days",de()})}),n.querySelectorAll("[data-fp-lhbcat]").forEach(m=>{m.addEventListener("click",()=>{_.fupanLhbCat=m.getAttribute("data-fp-lhbcat"),de()})}),n.querySelectorAll("[data-lhb-sort]").forEach(m=>{m.addEventListener("click",()=>{let b=m.getAttribute("data-lhb-sort"),E=_.lhbStockSort||{col:"net_amt",dir:"desc"},A=E.col===b&&E.dir==="desc"?"asc":"desc";_.lhbStockSort={col:b,dir:A},de()})}),n.querySelectorAll("[data-lhb-open]").forEach(m=>{m.addEventListener("click",()=>{let b=m.getAttribute("data-lhb-open"),E=m.getAttribute("data-lhb-date")||e.lhb?.date||e.date||"";b&&Tn(b,E)})}),n.querySelectorAll("[data-fp-ddsort]").forEach(m=>{m.addEventListener("click",()=>{_.fupanDrawdownSort=m.getAttribute("data-fp-ddsort"),de()})}),n.querySelectorAll("[data-fp-theme]").forEach(m=>{m.addEventListener("click",()=>{let b=m.getAttribute("data-fp-theme");_.fupanThemeFilter=_.fupanThemeFilter===b?null:b,de()})}),document.getElementById("fp-clear-theme")?.addEventListener("click",()=>{_.fupanThemeFilter=null,de()}),n.querySelectorAll("[data-fp-stock]").forEach(m=>{m.addEventListener("click",()=>{let b=m.getAttribute("data-fp-stock"),E=_.selectedFupanStock===b?null:b;_.selectedFupanStock=E,de(),E&&setTimeout(()=>{document.getElementById("fp-stock-drawer")?.scrollIntoView({behavior:"smooth",block:"nearest"})},40)})}),document.getElementById("fp-close-drawer")?.addEventListener("click",()=>{_.selectedFupanStock=null,de()}),document.getElementById("fp-open-kline")?.addEventListener("click",()=>{let m=(e.ladder_stocks||[]).find(b=>b.code===_.selectedFupanStock);m&&Rn(m.name,m.symbol||m.code)}),document.getElementById("fp-add-wl")?.addEventListener("click",async()=>{let m=(e.ladder_stocks||[]).find(E=>E.code===_.selectedFupanStock);if(!m||!await Sn())return;let b=Ag(e,m.code,m.name);try{await hs({code:m.symbol||m.code,name:m.name,sector:m.plate_name||m.theme_name||"",entryPlan:`${m.height===1?"\u9996\u677F":`${m.height}\u677F`}\u68AF\u961F\u89C2\u5BDF\uFF0C\u6838\u9A8C\u5206\u65F6\u627F\u63A5\u4E0E\u5C01\u5355\u8D28\u91CF`,stopLoss:"\u8DCC\u7834\u6628\u65E5\u6DA8\u505C\u6536\u76D8\u4EF7\u9632\u5B88",positionPlan:"\u5F85\u5B9A",status:"watching",note:String(b?.reason_text||m.limit_reason||"").slice(0,180)}),z(`\u5DF2\u5C06 ${m.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}});let T=document.getElementById("fp-reason-search");T&&T.addEventListener("input",m=>{_.fupanReasonQuery=m.target.value;let b=String(_.fupanReasonQuery||"").trim().toLowerCase(),E=Array.isArray(e.plate_reasons)?e.plate_reasons:[],A=E.map(I=>{if(!b)return I;let _e=String(I.plate_name||"").toLowerCase().includes(b),Ee=(I.stocks||[]).filter(ze=>_e||String(ze.name||"").toLowerCase().includes(b)||String(ze.code||"").toLowerCase().includes(b)||String(ze.plate_tag||"").toLowerCase().includes(b)||String(ze.reason_text||"").toLowerCase().includes(b));return{...I,stocks:Ee}}).filter(I=>(I.stocks||[]).length>0),R=document.getElementById("fp-reasons-list");R&&(R.innerHTML=Pg(A,E.length>0,b),Fu(R))}),document.getElementById("fp-reason-clear")?.addEventListener("click",()=>{_.fupanReasonQuery="",de()}),Fu(n),_.tab==="fupan"&&_.fupanSub==="market"&&_.fupanMarketMode==="tianti"&&setTimeout(()=>Hu("chart-height-fp","heightFp"),20)}function ps(n){return((Number(n)||0)/1e4).toFixed(2)}function Uu(n){let e=Number(n)||0,t=Math.abs(e),s=e<0?"-":"";return t>=1e8?`${s}${(t/1e8).toFixed(2)}\u4EBF`:t>=1e4?`${s}${(t/1e4).toFixed(2)}\u4E07`:`${s}${Math.round(t)}\u5143`}function Bu(n,e){return n.map((t,s)=>{if(s<e-1)return null;let r=0;for(let i=s-e+1;i<=s;i+=1)r+=n[i].close;return Number((r/e).toFixed(2))})}function zI(n){if(!window.echarts)return;let e=document.getElementById("chart-lhb-kline");if(!e)return;let t=Array.isArray(n?.klines)?n.klines:[];if(!t.length)return;An("lhbKline");let s=window.echarts.init(e);_.charts.lhbKline=s;let r=te("--text-muted"),i=te("--border"),a=te("--up"),c=te("--down"),u=te("--warn"),d=te("--accent"),p=t.map(P=>P.date),y=new Map(p.map((P,x)=>[P,x])),v=t.map(P=>[P.open,P.close,P.low,P.high]),w=n.date||"",N=(n.lhb_history||[]).filter(P=>y.has(P.date)).map(P=>{let x=y.get(P.date),C=P.date===w;return{name:P.date,value:"\u699C",coord:[x,t[x].high],symbol:"circle",symbolSize:C?22:17,symbolOffset:[0,-12],itemStyle:{color:C?"#e11d48":"rgba(244, 63, 94, 0.85)",borderColor:C?"#fff":"rgba(255,255,255,0.6)",borderWidth:C?1.5:.8},label:{show:!0,color:"#fff",fontSize:C?10:9,fontWeight:700,formatter:"\u699C"}}});s.setOption({animation:!1,grid:{left:42,right:12,top:30,bottom:26},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:te("--surface-3"),borderColor:i,textStyle:{color:te("--text"),fontSize:11}},xAxis:{type:"category",data:p.map(P=>P.slice(5)),axisLabel:{color:r,fontSize:9},axisLine:{lineStyle:{color:i}}},yAxis:{scale:!0,axisLabel:{color:r,fontSize:9},splitLine:{lineStyle:{color:i,type:"dashed",opacity:.4}}},series:[{name:"\u65E5K",type:"candlestick",data:v,itemStyle:{color:a,color0:c,borderColor:a,borderColor0:c},markPoint:{data:N},markArea:w&&y.has(w)?{silent:!0,itemStyle:{color:"rgba(244, 63, 94, 0.12)"},data:[[{xAxis:y.get(w)},{xAxis:y.get(w)}]]}:void 0},{name:"MA5",type:"line",data:Bu(t,5),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:u}},{name:"MA10",type:"line",data:Bu(t,10),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:d}},{name:"MA20",type:"line",data:Bu(t,20),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:"#a78bfa"}}]}),s.on("click",P=>{P.componentType==="markPoint"&&P.name&&Tn(n.code,P.name)})}function Oo(){let n=document.getElementById("lhb-modal-body"),e=document.getElementById("lhb-modal-title"),t=document.getElementById("lhb-modal-code");if(!n)return;let{code:s,loading:r,data:i}=_.lhbModal;if(e&&(e.textContent=i?.name||s||"--"),t&&(t.textContent=i?.symbol||s||"--"),r){n.innerHTML='<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u62C9\u53D6 65 \u65E5 K \u7EBF\u4E0E\u5E2D\u4F4D\u660E\u7EC6...</p></div>';return}if(!i){n.innerHTML='<div class="fp-empty-card">\u6682\u672A\u83B7\u53D6\u5230\u8BE5\u80A1\u9F99\u864E\u699C\u8BE6\u60C5</div>';return}let a=i.active||{},c=Array.isArray(i.lhb_history)?i.lhb_history:[],u=c.findIndex(C=>C.date===i.date),d=u>=0&&u+1<c.length?c[u+1].date:"",p=u>0?c[u-1].date:"",y={inst:"lhb-cat-inst",north:"lhb-cat-north",youzi:"lhb-cat-youzi",foreign:"lhb-cat-foreign",quant:"lhb-cat-quant",retail:"lhb-cat-retail"},v=(C,$)=>!C||!C.length?'<div class="dim" style="padding:10px;font-size:12px;text-align:center">\u6682\u65E0\u5E2D\u4F4D\u660E\u7EC6</div>':C.map(F=>{let M=String(F.name||"").replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""),W=$==="buy"?`<span class="up mono"><strong>${ps(F.buy_amt)}</strong></span>`:`<span class="down mono"><strong>${ps(F.sell_amt)}</strong></span>`,K=$==="buy"?F.sell_amt>0?`<span class="down mono">${ps(F.sell_amt)}</span>`:'<span class="dim mono">0.00</span>':F.buy_amt>0?`<span class="up mono">${ps(F.buy_amt)}</span>`:'<span class="dim mono">0.00</span>';return`
          <div class="lhb-seat-line">
            <div style="min-width:0;display:flex;align-items:center;gap:5px;flex-wrap:wrap">
              ${F.tag?`<span class="lhb-cat-badge ${y[F.category]||"lhb-cat-quant"}">${f(F.tag)}</span>`:""}
              <span style="line-height:1.3">${f(M)}</span>
            </div>
            <div class="lhb-seat-amounts">${W}${K}</div>
          </div>`}).join(""),w=Number(a.change_pct||0),N=Number(i.net_total||0),P=_.lhbChartMode||"kline",x=String(i.up_reason||"").trim();n.innerHTML=`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
      <div style="display:flex;gap:5px">
        <button type="button" class="chip ${P==="kline"?"active":""}" data-lhb-cmode="kline">\u65E5K (65\u65E5)</button>
        <button type="button" class="chip ${P==="tline1"?"active":""}" data-lhb-cmode="tline1">\u5F53\u65E5\u5206\u65F6</button>
        <button type="button" class="chip ${P==="tline5"?"active":""}" data-lhb-cmode="tline5">5\u65E5\u5206\u65F6</button>
      </div>
      <span class="dim mono" style="font-size:10.5px">${P==="kline"?"\u524D\u590D\u6743 \xB7 \u7EA2\u300C\u699C\u300D\u53EF\u70B9":P==="tline1"?"\u817E\u8BAF\u5206\u949F + \u5747\u4EF7\u7EBF":"\u8D22\u8054\u793E 5 \u65E5\u5206\u65F6"}</span>
    </div>
    <div id="chart-lhb-kline" style="width:100%;height:205px"></div>

    <div class="lhb-date-nav">
      <div style="display:flex;align-items:center;gap:8px;font-size:13px">
        <span class="muted">\u6536\u76D8</span>
        <strong class="mono ${w>=0?"up":"down"}">${Number(a.close||0).toFixed(2)}</strong>
        <strong class="mono ${w>=0?"up":"down"}">${w>=0?"+":""}${w.toFixed(2)}%</strong>
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="lhb-date-older" ${d?"":"disabled"} style="padding:2px 8px" title="\u4E0A\u4E00\u4E0A\u699C\u65E5">\u25C0</button>
        <select id="lhb-date-select" class="select date-picker-select mono" style="padding:3px 6px;font-size:11px">
          ${c.map(C=>`<option value="${f(C.date)}" ${C.date===i.date?"selected":""}>${f(C.date)}${C.is_3day?" (3\u65E5)":""}</option>`).join("")}
        </select>
        <button type="button" class="btn btn-sm" id="lhb-date-newer" ${p?"":"disabled"} style="padding:2px 8px" title="\u4E0B\u4E00\u4E0A\u699C\u65E5">\u25B6</button>
      </div>
    </div>

    <div class="lhb-kpi-strip">
      <div><span class="muted">\u6D41\u901A\u5E02\u503C</span> <strong class="mono">${a.free_cap?Uu(a.free_cap):"--"}</strong></div>
      <div><span class="muted">\u6362\u624B\u7387</span> <strong class="mono">${a.turnover_pct?`${a.turnover_pct.toFixed(2)}%`:"--"}</strong></div>
      <div><span class="muted">\u4ECA\u65E5\u51C0\u4E70</span> <strong class="mono ${N>=0?"up":"down"}">${N>=0?"+":""}${Uu(N)}</strong></div>
      <div><span class="muted">\u6210\u4EA4\u989D</span> <strong class="mono">${a.accum_amount?Uu(a.accum_amount):"--"}</strong></div>
    </div>

    ${x?`<div class="lhb-reason-box"><strong>\u6838\u5FC3\u903B\u8F91\uFF1A</strong>${f(x)}</div>`:""}
    ${a.reason?`<div class="dim" style="font-size:11px;padding:0 2px">\u4E0A\u699C\u7406\u7531\uFF1A<span style="color:var(--text-muted)">${f(a.reason)}</span>\uFF08\u5171 ${c.length} \u6B21\u4E0A\u699C \xB7 \u53EF\u70B9 K \u7EBF\u4E0A\u7EA2\u300C\u699C\u300D\u5207\u6362\u65E5\u671F\uFF09</div>`:""}

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u4E70\u5165\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u4E70\u4E0B\u5356</span>
      </div>
      ${v(i.seats?.buy,"buy")}
      <div class="lhb-seat-footer">
        <span class="muted">\u4E70\u5165\u603B\u8BA1</span>
        <span class="up mono">${ps(i.buy_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u5356\u51FA\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u5356\u4E0B\u4E70</span>
      </div>
      ${v(i.seats?.sell,"sell")}
      <div class="lhb-seat-footer">
        <span class="muted">\u5356\u51FA\u603B\u8BA1</span>
        <span class="down mono">${ps(i.sell_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="drawer-actions" style="justify-content:flex-end">
      <button type="button" class="btn btn-sm" id="lhb-modal-kline">\u770B\u5B8C\u6574 K \u7EBF\u5206\u6790 \u2192</button>
      <button type="button" class="btn btn-primary btn-sm" id="lhb-modal-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
    </div>
  `,n.querySelectorAll("[data-lhb-cmode]").forEach(C=>{C.addEventListener("click",()=>{let $=C.getAttribute("data-lhb-cmode")||"kline";_.lhbChartMode=$,Oo()})}),document.getElementById("lhb-date-older")?.addEventListener("click",()=>{d&&Tn(i.code,d)}),document.getElementById("lhb-date-newer")?.addEventListener("click",()=>{p&&Tn(i.code,p)}),document.getElementById("lhb-date-select")?.addEventListener("change",C=>{C.target.value&&Tn(i.code,C.target.value)}),document.getElementById("lhb-modal-kline")?.addEventListener("click",()=>{$o(),Rn(i.name,i.symbol)}),document.getElementById("lhb-modal-wl")?.addEventListener("click",async()=>{if(!await Sn())return;let C=[...new Set([...i.seats?.buy||[],...i.seats?.sell||[]].map($=>$.tag).filter(Boolean))];try{await hs({code:i.symbol||i.code,name:i.name,sector:C.length?`\u9F99\u864E\u699C:${C.slice(0,3).join("/")}`:"\u9F99\u864E\u699C",entryPlan:"\u6838\u9A8C\u6B21\u65E5\u6EA2\u4EF7\u4E0E\u673A\u6784/\u6E38\u8D44\u627F\u63A5\u529B\u5EA6",stopLoss:`\u8DCC\u7834\u9F99\u864E\u699C\u5F53\u65E5\u6536\u76D8\u4EF7 ${Number(a.close||0).toFixed(2)} \u5143\u9632\u5B88`,positionPlan:"\u5F85\u5B9A",status:"watching",note:String(x||a.reason||"").slice(0,180)}),z(`\u5DF2\u5C06 ${i.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}}),setTimeout(P==="kline"?()=>zI(i):()=>HI(i.code,P==="tline5"?5:1),30)}async function HI(n,e=1){let t=document.getElementById("chart-lhb-kline");if(!t||!window.echarts)return;let s=`${n}|${e}`,r=_.lhbTlineCache[s];if(!r){t.innerHTML=`<div class="muted" style="padding:70px 0;text-align:center;font-size:12px">\u6B63\u5728\u52A0\u8F7D${e===5?" 5 \u65E5":"\u5F53\u65E5"}\u5206\u65F6...</div>`;try{let P=await fetch(`/api/stock/tline?code=${encodeURIComponent(n)}&days=${e}`);r=await P.json(),P.ok&&r?.available&&(_.lhbTlineCache[s]=r)}catch{r=null}}let i=document.getElementById("chart-lhb-kline");if(!i||_.lhbChartMode==="kline")return;if(!r||!r.available||!Array.isArray(r.points)||!r.points.length){i.innerHTML=`<div class="muted" style="padding:70px 0;text-align:center;font-size:12px">\u6682\u65E0${e===5?" 5 \u65E5":"\u5F53\u65E5"}\u5206\u65F6\u6570\u636E</div>`;return}r.up_reason&&_.lhbModal.data&&!_.lhbModal.data.up_reason&&_.lhbModal.code===n&&(_.lhbModal.data.up_reason=r.up_reason),i.innerHTML="";let a={surface:te("--surface")||"#18181b",border:te("--border")||"#27272a",text:te("--text")||"#f4f4f5",muted:te("--text-muted")||"#a1a1aa",split:te("--border-subtle")||"rgba(255,255,255,0.06)"};An("lhbKline");let c=window.echarts.init(i);_.charts.lhbKline=c;let u=r.points.map(P=>P.time),d=r.points.map(P=>P.price),p=r.points.map(P=>P.av_px),y=r.points.map((P,x)=>{let C=x>0?r.points[x-1].price:r.preclose||P.price;return{value:P.vol,itemStyle:{color:P.price>=C?"rgba(244,63,94,0.6)":"rgba(16,185,129,0.6)"}}}),v=Number(r.preclose)||d[0]||0,w=d[d.length-1]??v,N=w>=v?"#f43f5e":"#10b981";c.setOption({animation:!1,tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:a.surface,borderColor:a.border,textStyle:{color:a.text,fontSize:11},formatter:P=>{let x=P?.[0];if(!x)return"";let C=x.dataIndex,$=r.points[C],F=v>0?(($.price-v)/v*100).toFixed(2):"0.00";return`<div style="font-family:monospace"><div>${f($.time)}</div><div>\u4EF7\u683C\uFF1A<b>${$.price.toFixed(2)}</b> (${Number(F)>=0?"+":""}${F}%)</div><div>\u5747\u4EF7\uFF1A${$.av_px.toFixed(2)}</div></div>`}},axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:48,right:14,top:14,height:"60%"},{left:48,right:14,top:"76%",height:"18%"}],xAxis:[{type:"category",data:u,boundaryGap:!1,axisLine:{lineStyle:{color:a.border}},axisLabel:{show:!1},axisTick:{show:!1}},{type:"category",gridIndex:1,data:u,boundaryGap:!1,axisLine:{lineStyle:{color:a.border}},axisLabel:{color:a.muted,fontSize:9,interval:Math.max(0,Math.floor(u.length/4))},axisTick:{show:!1}}],yAxis:[{scale:!0,axisLabel:{color:a.muted,fontSize:10,formatter:P=>Number(P).toFixed(2)},splitLine:{lineStyle:{color:a.split}}},{gridIndex:1,axisLabel:{show:!1},axisLine:{show:!1},splitLine:{show:!1}}],series:[{name:"\u5206\u65F6",type:"line",data:d,symbol:"none",lineStyle:{color:N,width:1.8},areaStyle:{color:w>=v?"rgba(244,63,94,0.12)":"rgba(16,185,129,0.12)"},markLine:v>0?{symbol:"none",silent:!0,label:{color:a.muted,fontSize:9,formatter:`\u6628\u6536 ${v.toFixed(2)}`},lineStyle:{color:a.muted,type:"dashed",width:1},data:[{yAxis:v}]}:void 0},{name:"\u5747\u4EF7",type:"line",data:p,symbol:"none",lineStyle:{color:"#f59e0b",width:1.2,type:"dashed"}},{name:"\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:y,barMaxWidth:4}]})}async function Tn(n,e="",t="kline"){let s=document.getElementById("lhb-detail-modal");if(!s)return;let r=String(n||"").replace(/^(sh|sz|bj)/i,"").trim();if(r){_.lhbChartMode=t||"kline",s.classList.remove("hidden"),_.lhbModal={code:r,date:e,data:_.lhbModal.code===r?_.lhbModal.data:null,loading:!0},Oo();try{let i=e?`?date=${encodeURIComponent(e)}`:"",a=await fetch(`/api/lhb/stock/${encodeURIComponent(r)}${i}`),c=await a.json();if(!a.ok)throw new Error(c.error||"\u52A0\u8F7D\u5931\u8D25");_.lhbModal={code:r,date:c.date,data:c,loading:!1},Oo()}catch(i){_.lhbModal={code:r,date:e,data:null,loading:!1},Oo(),z(i?.message||"\u83B7\u53D6\u5355\u80A1\u9F99\u864E\u699C\u8BE6\u60C5\u5931\u8D25",3e3)}}}function $o(){document.getElementById("lhb-detail-modal")?.classList.add("hidden"),An("lhbKline")}function ju(){let n=document.getElementById("plate-modal-title"),e=document.getElementById("plate-modal-sub"),t=document.getElementById("plate-modal-body");if(!t)return;let s=_.plateModal||{};if(n&&(n.textContent=s.name||s.code||"\u677F\u5757\u8BE6\u60C5"),e&&(e.textContent=s.data?.total?`\u6210\u5206\u80A1 ${s.data.total} \u53EA`:"\u8D22\u8054\u793E\u6210\u5206\u80A1"),s.loading){t.innerHTML='<div class="muted" style="padding:36px 0;text-align:center;font-size:13px">\u6B63\u5728\u52A0\u8F7D\u677F\u5757\u6210\u5206\u80A1\u4E0E\u4EBA\u6C14\u9F99\u5934...</div>';return}let r=s.data;if(!r||!r.available){t.innerHTML='<div class="fp-empty-card">\u6682\u65E0\u8BE5\u677F\u5757\u6210\u5206\u80A1\u6570\u636E\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5</div>';return}let i=Array.isArray(r.popular)&&r.popular.length?`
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
  `,t.querySelectorAll("[data-pm-tline]").forEach(a=>{a.addEventListener("click",()=>{let c=a.getAttribute("data-pm-tline");c&&(Sr(),Tn(c,"","tline1"))})}),t.querySelectorAll("[data-pm-kline]").forEach(a=>{a.addEventListener("click",()=>{let c=a.getAttribute("data-pm-kline")||"",u=a.getAttribute("data-pm-symbol")||"";Sr(),Rn(c,u)})})}async function GI(n,e=""){let t=document.getElementById("plate-drill-modal");if(!(!t||!n)){t.classList.remove("hidden"),_.plateModal={code:n,name:e||n,data:null,loading:!0},ju();try{let s=await fetch(`/api/cls/plate/${encodeURIComponent(n)}?name=${encodeURIComponent(e||"")}`),r=await s.json();if(!s.ok)throw new Error(r.error||"\u52A0\u8F7D\u5931\u8D25");_.plateModal={code:n,name:e||r.plate_name||n,data:r,loading:!1},ju()}catch(s){_.plateModal={code:n,name:e||n,data:null,loading:!1},ju(),z(s?.message||"\u677F\u5757\u6210\u5206\u80A1\u52A0\u8F7D\u5931\u8D25",3e3)}}}function Sr(){document.getElementById("plate-drill-modal")?.classList.add("hidden")}function hg(n){let e=_.fupanla?.lhb?.items||[];if(!e.length||!_.lhbModal.code)return;let t=e.findIndex(r=>r.code===_.lhbModal.code),s=t<0?0:(t+n+e.length)%e.length;Tn(e[s].code,_.fupanla?.lhb?.date||"")}function pg(n){let e=String(n??"").match(/(\d+)/);return e?Number(e[1]):0}function Hu(n,e){if(!window.echarts||!_.snapshot)return;let t=document.getElementById(n);if(!t)return;let s=[..._.snapshot.history||[]].reverse();if(!s.length)return;An(e);let r=window.echarts.init(t);_.charts[e]=r;let i=te("--text-muted"),a=te("--border"),c=te("--up"),u=te("--accent"),d=s.map(w=>Number(w.zt_count)||0),p=d.filter(w=>w>0&&w<=300),y=p.length?Math.max(...p):120,v=Math.max(100,Math.ceil(y*1.25/20)*20);r.setOption({animation:!1,grid:{left:32,right:38,top:24,bottom:26},legend:{top:0,textStyle:{color:i,fontSize:10},data:["\u6700\u9AD8\u8FDE\u677F","\u6DA8\u505C\u5BB6\u6570"]},tooltip:{trigger:"axis",backgroundColor:te("--surface-3"),borderColor:a,textStyle:{color:te("--text"),fontSize:12},formatter:w=>{let N=w?.[0]?.dataIndex??0,P=s[N];if(!P)return"";let x=pg(P.max_height),C=Number(P.zt_count)||0,$=C>v?' <span style="color:#f59e0b">\uFF08\u4E0A\u6E38\u6781\u503C\uFF0C\u67F1\u9AD8\u5DF2\u622A\u9876\uFF09</span>':"";return`
          <div style="font-weight:700;margin-bottom:2px">${f(P.date)}</div>
          <div>\u6700\u9AD8\u8FDE\u677F\uFF1A<strong style="color:${c}">${x}\u677F</strong>${P.top_stock?`\uFF08${f(P.top_stock)}\uFF09`:""}</div>
          <div>\u6DA8\u505C\u5BB6\u6570\uFF1A<strong>${C}</strong> \u5BB6${$} \xB7 \u8DCC\u505C ${f(P.dt_count??0)} \u5BB6</div>
          <div>\u60C5\u7EEA\u5EA6\uFF1A${f(P.degree??"--")} \u5206\uFF08${f(P.status||"")}\uFF09</div>`}},xAxis:{type:"category",data:s.map(w=>String(w.date||"").slice(5)),axisLabel:{color:i,fontSize:10},axisLine:{lineStyle:{color:a}}},yAxis:[{type:"value",name:"\u677F",nameTextStyle:{color:i,fontSize:10},minInterval:1,axisLabel:{color:i,fontSize:10,formatter:"{value}"},splitLine:{lineStyle:{color:a,type:"dashed",opacity:.45}}},{type:"value",name:"\u5BB6",max:v,nameTextStyle:{color:i,fontSize:10},axisLabel:{color:i,fontSize:10},splitLine:{show:!1}}],series:[{name:"\u6DA8\u505C\u5BB6\u6570",type:"bar",yAxisIndex:1,barMaxWidth:12,data:d.map(w=>({value:Math.min(w,v),itemStyle:{color:w>v?"#f59e0b":u,opacity:w>v?.55:.3,borderRadius:[2,2,0,0]}}))},{name:"\u6700\u9AD8\u8FDE\u677F",type:"line",yAxisIndex:0,smooth:!1,symbol:"circle",symbolSize:6,lineStyle:{color:c,width:2.2},itemStyle:{color:c},label:{show:!0,position:"top",color:c,fontSize:9,formatter:w=>w.value>0?`${w.value}`:""},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(244, 63, 94, 0.22)"},{offset:1,color:"rgba(244, 63, 94, 0.02)"}])},data:s.map(w=>pg(w.max_height))}]}),r.on("click",w=>{let N=s[w.dataIndex];N&&N.date&&fs(N.date)})}function Rn(n,e=""){let s=(Array.isArray(_.snapshot?.focus)?_.snapshot.focus:[]).find(r=>e&&r.code===e||n&&r.name===n);s?(_.selectedFocusCode=s.code,Vo(),ct("focus"),z(`\u5DF2\u5B9A\u4F4D ${s.name} \u65E5 K \u7EBF`)):(ct("focus"),setTimeout(()=>{let r=document.getElementById("wl-code"),i=document.getElementById("wl-name");r&&e&&(r.value=e),i&&n&&(i.value=n)},60),z(`${n||e} \u6682\u672A\u542B K \u7EBF\u5FEB\u7167\uFF0C\u5DF2\u4E3A\u4F60\u9884\u586B\u81F3\u65B0\u589E\u89C2\u5BDF\u6C60\u8868\u5355`,3500))}function KI(){if(!window.echarts||!_.snapshot)return;let n=te("--text-muted"),e=te("--border"),t=te("--up"),s=te("--down"),r=te("--warn"),i=document.getElementById("chart-history");if(i){An("history");let c=[..._.snapshot.history||[]].reverse(),u=window.echarts.init(i);_.charts.history=u,u.setOption({animation:!1,grid:{left:32,right:14,top:18,bottom:26},tooltip:{trigger:"axis",backgroundColor:te("--surface-3"),borderColor:e,textStyle:{color:te("--text"),fontSize:12}},xAxis:{type:"category",data:c.map(d=>String(d.date||"").slice(5)),axisLabel:{color:n,fontSize:10},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",min:0,max:100,axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{name:"\u60C5\u7EEA\u5EA6",type:"line",smooth:!0,symbolSize:5,data:c.map(d=>Number(d.degree)||0),lineStyle:{color:r,width:2},itemStyle:{color:r},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(245, 158, 11, 0.28)"},{offset:1,color:"rgba(245, 158, 11, 0.02)"}])},markLine:{silent:!0,symbol:"none",label:{show:!1},data:[{yAxis:80,lineStyle:{color:t,type:"dashed",width:1}},{yAxis:25,lineStyle:{color:s,type:"dashed",width:1}}]}}]}),u.on("click",d=>{let p=c[d.dataIndex];p&&p.date&&fs(p.date)})}let a=document.getElementById("chart-dist");if(a){An("dist");let c=_.snapshot.mood?.distribution_bins||{},u=["\u8DCC\u505C","<-8","-8~-6","-6~-4","-4~-2","-2~0","\u5E73","0~2","2~4","4~6","6~8",">8","\u6DA8\u505C"],d=[c.down_num||0,c.down_10||0,c.down_8||0,c.down_6||0,c.down_4||0,c.down_2||0,c.flat_num||0,c.up_2||0,c.up_4||0,c.up_6||0,c.up_8||0,c.up_10||0,c.up_num||0],p=window.echarts.init(a);_.charts.dist=p,p.setOption({animation:!1,grid:{left:36,right:12,top:18,bottom:28},tooltip:{trigger:"axis",backgroundColor:te("--surface-3"),borderColor:e,textStyle:{color:te("--text"),fontSize:12}},xAxis:{type:"category",data:u,axisLabel:{color:n,fontSize:9,interval:0,rotate:28},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{type:"bar",data:d.map((y,v)=>({value:y,itemStyle:{color:v<6?s:v===6?n:t,borderRadius:[3,3,0,0]}}))}]})}}function WI(){let n=_.fupanla?.abnormal||_.snapshot?.dingpan_lite?.abnormal||null;if(!n||!n.available)return`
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
        ${t.map(r=>{let i=String(r.rule_short||""),a=i.includes("200")?200:100,c=Math.max(0,Number(r.deviation_pct)||0),u=Math.min(100,c/a*100),d=u>=90||r.is_triggered?"danger":u>=75?"warn":"",p=Number(r.required_change_pct),y=Number.isFinite(p)?`${p>=0?"+":""}${p.toFixed(2)}%`:"--",v=Number(r.trigger_price)>0?`${Number(r.trigger_price).toFixed(2)}\u5143`:"--";return`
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
                  <div class="abn-bar-fill ${d}" style="width:${u.toFixed(1)}%"></div>
                </div>
                <div class="item-desc" style="margin-top:6px">
                  \u89E6\u7EBF\u6DA8\u5E45\uFF1A<strong class="up mono">${y}</strong> \xB7 \u89E6\u7EBF\u4EF7\uFF1A<strong class="mono">${v}</strong>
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
      </div>`}function QI(){let e=(_.snapshot?.crowding||{}).monitor_tracks||{},t=_.snapshot?.strategy?.crowding_monitor_plan||null,s=e.sectors_ranked||[],r=e.space_dragons||[],i=e.trend_cores||[],a=e.broken_recovery||[],c=e.speculative_bonds||[],u=t&&t.headline?`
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
                ${t.stock_rows.map(p=>`
                  <tr class="clickable" data-jump-name="${f(p.name)}" data-jump-code="${f(p.code||"")}">
                    <td><strong>${f(p.name)}</strong> <span class="mono dim">${f(p.code||"")}</span></td>
                    <td><span class="badge badge-neutral">${f(p.sector||"")}</span></td>
                    <td style="font-size:12px">${f(p.verdict||"")}</td>
                    <td style="font-size:12px" class="muted">${f(p.trigger||"")}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:""}
        ${(t.opp_scenarios||[]).length?`
          <div class="grid-2" style="margin-top:10px">
            ${t.opp_scenarios.map(p=>`
              <div class="mini-card">
                <div class="item-top">
                  <strong>${f(p.title)}</strong>
                  <span class="badge badge-accent">${f(p.action||"")}</span>
                </div>
                <div class="item-desc">\u89E6\u53D1\uFF1A${f(p.trigger||"")}</div>
                ${p.invalid?`<div class="item-desc down">\u5931\u6548\uFF1A${f(p.invalid)}</div>`:""}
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
                ${s.slice(0,8).map(p=>`
                  <tr>
                    <td><strong>${f(p.name)}</strong></td>
                    <td><span class="badge ${String(p.sector_type||"").includes("\u4E3B\u5347")?"badge-up":"badge-warn"}">${f(p.sector_type||"--")}</span></td>
                    <td class="mono">${f(p.count??0)} / ${f(p.continuation_count??0)}</td>
                    <td class="mono">${f(p.max_height??0)}\u677F</td>
                    <td class="mono ${Number(p.sector_up_ratio_pct)>=50?"up":"down"}">${Number(p.sector_up_ratio_pct||0).toFixed(1)}%</td>
                    <td class="mono"><strong>${Number(p.composite_score||0).toFixed(1)}</strong></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:""}
        ${r.length?`
          <details class="details-toggle" open>
            <summary>\u7A7A\u95F4\u9F99\u68AF\u961F\uFF08${r.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${r.slice(0,6).map(p=>`
                <div class="mini-card clickable" data-jump-name="${f(p.name)}" data-jump-code="${f(p.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${f(p.name)} <span class="mono dim">${f(p.limit_streak||"")}\u677F</span></strong>
                    <span class="mono ${Number(p.r1)>=0?"up":"down"}">${Number(p.r1)>=0?"+":""}${Number(p.r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${f(p.sector||"")} \xB7 \u6210\u4EA4 ${Number(p.amount_yi||0).toFixed(2)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${i.length?`
          <details class="details-toggle">
            <summary>\u5BB9\u91CF\u4E2D\u519B\u6838\u5FC3\uFF08${i.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${i.slice(0,6).map(p=>`
                <div class="mini-card clickable" data-jump-name="${f(p.name)}" data-jump-code="${f(p.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${f(p.name)}</strong>
                    <span class="mono ${Number(p.r1)>=0?"up":"down"}">${Number(p.r1)>=0?"+":""}${Number(p.r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${f(p.sector||"")} \xB7 5\u65E5 ${Number(p.r5||0).toFixed(1)}% \xB7 \u6210\u4EA4 ${Number(p.amount_yi||0).toFixed(2)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${a.length?`
          <details class="details-toggle">
            <summary>\u65AD\u677F\u6838\u5FC3\u89C2\u5BDF\uFF08${a.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${a.slice(0,6).map(p=>`
                <div class="mini-card clickable" data-jump-name="${f(p.name)}" data-jump-code="${f(p.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${f(p.name)}</strong>
                    <span class="badge badge-neutral">${f(p.stage||"\u5F85\u9A8C")}</span>
                  </div>
                  <div class="item-desc">\u5F53\u65E5 <span class="${Number(p.r1)>=0?"up":"down"}">${Number(p.r1||0).toFixed(2)}%</span> \xB7 5\u65E5 ${Number(p.r5||0).toFixed(1)}%</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${c.length?`
          <details class="details-toggle">
            <summary>\u6D3B\u8DC3\u6295\u673A\u8F6C\u503A\u4E0E\u5F3A\u8D4E\u76D1\u6D4B\uFF08${c.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${c.map(p=>`
                <div class="mini-card">
                  <div class="item-top">
                    <strong>${f(p.name)} <span class="mono dim">${f(p.code||"")}</span></strong>
                    <span class="mono ${Number(p.bond_r1)>=0?"up":"down"}">${Number(p.bond_r1)>=0?"+":""}${Number(p.bond_r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${f(p.stock_name||"")} \xB7 \u6EA2\u4EF7 ${Number(p.premium_pct||0).toFixed(1)}% \xB7 \u6210\u4EA4 ${Number(p.amount_yi||0).toFixed(1)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
      </div>`:"";return u+d}function JI(n){let e=n.limitPct/100,t=Math.max(.01,Number(n.close)||10),s=Number(n.ret10)||0,r=Number(n.ret30)||0,i=t/(1+s/100),a=t/(1+r/100),c=[];for(let u=1;u<=3;u+=1){let d=t*Math.pow(1+e,u),p=(d/i-1)*100,y=(d/a-1)*100,v=100-p,w=200-y,N="safe",P="\u5B89\u5168\u57AB\u5145\u88D5";v<=0||w<=0?(N="danger",P="\u89E6\u53D1\u4E25\u91CD\u5F02\u52A8\u7EA2\u7EBF"):(v<15||w<25)&&(N="warn",P="\u903C\u8FD1\u7EA2\u7EBF\xB7\u9632\u4E3B\u52A8\u65AD\u677F"),c.push({n:u,simPx:d,simRet10:p,simRet30:y,safety10:v,safety30:w,level:N,label:P})}return c}function fg(){return JI(_.calc).map(e=>`
    <div class="calc-card ${e.level}">
      <div class="item-top">
        <strong class="mono">+${e.n} \u677F</strong>
        <span class="mono ${e.level==="danger"?"up":e.level==="warn"?"warn":"down"}">${e.simPx.toFixed(2)}\u5143</span>
      </div>
      <div class="item-desc mono">10\u65E5 ${e.simRet10>=0?"+":""}${e.simRet10.toFixed(1)}% (\u4F59${e.safety10.toFixed(1)}%)</div>
      <div class="item-desc mono">30\u65E5 ${e.simRet30>=0?"+":""}${e.simRet30.toFixed(1)}% (\u4F59${e.safety30.toFixed(1)}%)</div>
      <div style="margin-top:6px"><span class="badge ${e.level==="danger"?"badge-up":e.level==="warn"?"badge-warn":"badge-down"}">${e.label}</span></div>
    </div>`).join("")}function YI(n){let e=n.pro_counts||{};if(!_.user)return`
      <div class="locked-box">
        <strong>\u767B\u5F55\u540E\u89E3\u9501\u5B8C\u6574\u4E09\u6218\u6CD5\u4F5C\u6218\u5BA4</strong>
        <p class="muted" style="font-size:12px">\u5305\u542B ${f(e.stockTargets||0)} \u7EC4\u80A1\u7968\u6838\u5FC3\u4E70\u70B9/\u6B62\u635F\u9884\u6848\u3001${f(e.cbTargets||0)} \u53EA\u53EF\u8F6C\u503A T+0 \u5957\u5229\u6C60\u4E0E\u6668\u4F1A\u4F5C\u6218\u5361\u7247\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="pro-signin-btn">\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55\u89E3\u9501</button>
      </div>`;let t=_.proData;if(!t)return'<div class="muted" style="font-size:12px;padding:8px 0">\u6B63\u5728\u6838\u9A8C\u4F1A\u5458\u6743\u9650...</div>';if(!t.unlocked){let a=t.previewStockTargets?.[0];return`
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
    </div>`:"";return s+r+i}function Pr(){let n=document.getElementById("tab-strategy");if(!n||!_.snapshot)return;let e=_.snapshot.strategy||{},t=e.conditional_execution_plan||null,s=e.adaptive_tactics_plan||null,r=e.abnormal_radar||[],i=e.iron_rules||[],a=e.action_timeline||e.checklist||[],c=e.scenarios||[],u=e.avoid_list||[];n.innerHTML=`
    ${WI()}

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

    ${QI()}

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
              ${(d.bullets||[]).map(p=>`
                <div class="item-desc" style="margin-top:6px">
                  <strong>${f(p.label||"")}\uFF1A</strong>${f(p.text||"")}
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
            ${r.map((d,p)=>`
              <tr class="clickable" data-radar-idx="${p}">
                <td><strong>${f(d.name)}</strong> <span class="mono dim">${f(d.code)}</span></td>
                <td>${f(d.sector||"--")}</td>
                <td class="mono">${Number(d.latest_close||0).toFixed(2)}</td>
                <td class="mono up">+${Number(d.ret10||0).toFixed(1)}%</td>
                <td class="mono">${Number(d.ret30||0).toFixed(1)}%</td>
                <td>${_g(d.risk_level,d.risk_text)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E25\u91CD\u5F02\u52A8\u6DA8\u5E45\u901F\u7B97\u5668</div>
        <span class="panel-sub" id="calc-target-label">\u5F53\u524D\uFF1A${f(_.calc.name)}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label for="calc-close">\u6700\u65B0\u6536\u76D8\u4EF7 (\u5143)</label>
          <input id="calc-close" class="input mono" type="number" step="0.01" value="${f(_.calc.close)}" />
        </div>
        <div class="field">
          <label for="calc-ret10">\u5F53\u524D 10 \u65E5\u6DA8\u5E45 (%)</label>
          <input id="calc-ret10" class="input mono" type="number" step="0.1" value="${f(_.calc.ret10)}" />
        </div>
        <div class="field">
          <label for="calc-ret30">\u5F53\u524D 30 \u65E5\u6DA8\u5E45 (%)</label>
          <input id="calc-ret30" class="input mono" type="number" step="0.1" value="${f(_.calc.ret30)}" />
        </div>
        <div class="field">
          <label for="calc-limit">\u6DA8\u505C\u677F\u5E45\u5EA6</label>
          <select id="calc-limit" class="select">
            <option value="10" ${_.calc.limitPct===10?"selected":""}>\u4E3B\u677F (+10%)</option>
            <option value="20" ${_.calc.limitPct===20?"selected":""}>\u521B\u4E1A / \u79D1\u521B (+20%)</option>
          </select>
        </div>
      </div>
      <div id="calc-results" class="calc-results">${fg()}</div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E09\u6218\u6CD5\u9884\u6848\u4F5C\u6218\u5BA4</div>
        <span class="badge ${_.proData?.vipUnlocked?"badge-up":_.proData?.unlocked?"badge-accent":"badge-neutral"}">
          ${_.proData?.vipUnlocked?"VIP \u5DF2\u89E3\u9501":_.proData?.unlocked?"\u6807\u51C6\u5DF2\u89E3\u9501":"\u6743\u9650\u5206\u5C42"}
        </span>
      </div>
      ${YI(e)}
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
        <span class="panel-sub">${u.length} \u53EA</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${u.slice(0,12).map(d=>`<span class="badge badge-down" style="white-space:normal;text-align:left;line-height:1.4">${f(d)}</span>`).join("")}
      </div>
    </div>
  `,n.querySelectorAll("[data-radar-idx]").forEach(d=>{d.addEventListener("click",()=>{let p=r[Number(d.getAttribute("data-radar-idx"))];p&&(_.calc={name:p.name,close:Number(p.latest_close)||10,ret10:Number(p.ret10)||0,ret30:Number(p.ret30)||0,limitPct:p.is_20cm?20:10},Pr(),z(`\u5DF2\u5C06 ${p.name} \u586B\u5165\u901F\u7B97\u5668`))})}),["calc-close","calc-ret10","calc-ret30","calc-limit"].forEach(d=>{let p=document.getElementById(d);p&&p.addEventListener("input",()=>{_.calc.close=Number(document.getElementById("calc-close")?.value)||0,_.calc.ret10=Number(document.getElementById("calc-ret10")?.value)||0,_.calc.ret30=Number(document.getElementById("calc-ret30")?.value)||0,_.calc.limitPct=Number(document.getElementById("calc-limit")?.value)||10;let y=document.getElementById("calc-results");y&&(y.innerHTML=fg())})}),document.getElementById("pro-signin-btn")?.addEventListener("click",gs),document.getElementById("go-redeem-btn")?.addEventListener("click",()=>ct("notes")),n.querySelectorAll("[data-jump-name]").forEach(d=>{d.addEventListener("click",()=>Rn(d.getAttribute("data-jump-name"),d.getAttribute("data-jump-code")||""))}),n.querySelectorAll("[data-cep-add]").forEach(d=>{d.addEventListener("click",async()=>{let p=d.getAttribute("data-cep-add"),y=(t?.rows||[]).find(v=>v.code===p);if(y&&await Sn())try{await hs({code:y.code,name:y.name,sector:y.plate_name||y.sector||"",entryPlan:y.trigger||y.action||"",stopLoss:y.invalid||"",positionPlan:t.position_summary||"\u5F85\u5B9A",status:"watching",note:`${y.marker||""} \xB7 ${y.action||""}`.slice(0,180)}),z(`\u5DF2\u5C06 ${y.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}})})}function kg(n,e){return _.confirmDeleteKey===n?(clearTimeout(_.confirmDeleteTimer),_.confirmDeleteKey=null,!0):(_.confirmDeleteKey=n,clearTimeout(_.confirmDeleteTimer),e(),_.confirmDeleteTimer=setTimeout(()=>{_.confirmDeleteKey===n&&(_.confirmDeleteKey=null,e())},3e3),!1)}function XI(n){let e=document.getElementById("wl-edit-modal");!e||!n||(document.getElementById("wl-edit-title").textContent=`\u7F16\u8F91 \xB7 ${n.name} (${n.code})`,document.getElementById("wl-edit-id").value=n.id,document.getElementById("wl-edit-sector").value=n.sector||"",document.getElementById("wl-edit-pos").value=n.positionPlan||"",document.getElementById("wl-edit-status").value=n.status||"watching",document.getElementById("wl-edit-entry").value=n.entryPlan||"",document.getElementById("wl-edit-stop").value=n.stopLoss||"",document.getElementById("wl-edit-note").value=n.note||"",e.classList.remove("hidden"))}function Tr(){document.getElementById("wl-edit-modal")?.classList.add("hidden")}function Cg(){return _.user?_.watchlist.length?_.watchlist.map(n=>{let e=Do[n.status]||Do.watching,t=_.confirmDeleteKey===`wl:${n.id}`;return`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong>${f(n.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${f(n.code)}</span>
              ${n.sector?`<span class="badge badge-neutral" style="margin-left:6px">${f(n.sector)}</span>`:""}
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <select class="select" style="width:auto;padding:3px 6px;font-size:11px" data-wl-status="${f(n.id)}">
                ${Object.entries(Do).map(([s,r])=>`<option value="${s}" ${n.status===s?"selected":""}>${r.label}</option>`).join("")}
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
      </div>`}function Ng(){document.getElementById("wl-signin-btn")?.addEventListener("click",gs),document.querySelectorAll("[data-wl-edit]").forEach(n=>{n.addEventListener("click",()=>{let e=n.getAttribute("data-wl-edit"),t=_.watchlist.find(s=>s.id===e);t&&XI(t)})}),document.querySelectorAll("[data-wl-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-wl-del");if(e){if(!kg(`wl:${e}`,Qu)){z("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u79FB\u9664",2800);return}try{await rg(e),z("\u5DF2\u4ECE\u89C2\u5BDF\u6C60\u79FB\u9664")}catch{z("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})}),document.querySelectorAll("[data-wl-status]").forEach(n=>{n.addEventListener("change",async()=>{let e=n.getAttribute("data-wl-status");try{await Mu(e,{status:n.value}),z("\u72B6\u6001\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{z("\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}})})}function Qu(){let n=document.getElementById("wl-list-container");n&&(n.innerHTML=Cg(),Ng(),Ju())}function Vo(){let n=document.getElementById("tab-focus");if(!n||!_.snapshot)return;let e=_.snapshot.focus||[],t=e.find(s=>s.code===_.selectedFocusCode)||e[0];n.innerHTML=`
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
              ${t.abnormal?_g(t.abnormal.risk_level,t.abnormal.risk_text):""}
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
          <span class="panel-sub mono">${_.watchlist.length} \u53EA</span>
        </div>
        <div id="wl-list-container">${Cg()}</div>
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
  `,n.querySelectorAll("[data-focus-code]").forEach(s=>{s.addEventListener("click",()=>{_.selectedFocusCode=s.getAttribute("data-focus-code"),Vo(),Ju()})}),document.getElementById("quick-add-wl")?.addEventListener("click",async()=>{if(t&&await Sn())try{await hs({code:t.code,name:t.name,sector:t.sector_label||t.sector||"",entryPlan:t.entry_rule||"",stopLoss:t.defense_rule||"",positionPlan:"\u5F85\u5B9A",status:"watching",note:`\u5F02\u52A8\u53C2\u8003\uFF1A${t.abnormal?.risk_text||"--"}`}),z(`\u5DF2\u5C06 ${t.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u6DFB\u52A0\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u4EE3\u7801\u683C\u5F0F\u6216\u767B\u5F55\u72B6\u6001",3500)}}),document.getElementById("wl-form")?.addEventListener("submit",async s=>{if(s.preventDefault(),!await Sn())return;let r=document.getElementById("wl-code").value.trim(),i=document.getElementById("wl-name").value.trim();if(!/^[a-zA-Z0-9.]+$/.test(r)){z("\u4EE3\u7801\u53EA\u80FD\u5305\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u5C0F\u6570\u70B9");return}try{await hs({code:r,name:i,sector:document.getElementById("wl-sector").value,positionPlan:document.getElementById("wl-pos").value,entryPlan:document.getElementById("wl-entry").value,stopLoss:document.getElementById("wl-stop").value,note:document.getElementById("wl-note").value,status:"watching"}),s.target.reset(),z(`\u5DF2\u4FDD\u5B58 ${i} \u81F3\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{z("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),Ng()}function mg(n){let e=String(n||"").match(/([0-9]+(?:\.[0-9]{1,3})?)/);if(!e)return null;let t=Number(e[1]);return Number.isFinite(t)&&t>0?t:null}function Ju(){if(!window.echarts||!_.snapshot)return;let n=document.getElementById("chart-kline");if(!n)return;let e=_.snapshot.focus||[],t=e.find(M=>M.code===_.selectedFocusCode)||e[0];if(!t||!Array.isArray(t.candles)||!t.candles.length)return;An("kline");let s=window.echarts.init(n);_.charts.kline=s;let r=te("--text-muted"),i=te("--border"),a=te("--up"),c=te("--down"),u=te("--warn"),d=te("--accent"),p=t.candles.map(M=>String(M.time||"").slice(5)),y=t.candles.map(M=>[M.open,M.close,M.low,M.high]),v=t.candles.map(M=>({value:M.volume||0,itemStyle:{color:M.close>=M.open?a:c,opacity:.55}})),w=new Map((t.ema5||[]).map(M=>[M.time,M.value])),N=new Map((t.ema20||[]).map(M=>[M.time,M.value])),P=t.candles.map(M=>w.get(M.time)??null),x=t.candles.map(M=>N.get(M.time)??null),C=String(t.code||"").toLowerCase(),$=(_.watchlist||[]).find(M=>{let W=String(M.code||"").toLowerCase();return W&&(W===C||C.endsWith(W)||W.endsWith(C))}),F=[];if($){let M=mg($.entryPlan),W=mg($.stopLoss),K=Number(t.latest_close)||0;M&&(!K||M>K*.4&&M<K*2.2)&&F.push({yAxis:M,name:"\u4E70\u5165\u53C2\u8003",lineStyle:{color:a,type:"dashed",width:1.5},label:{formatter:`\u4E70\u70B9 ${M}`,color:a,fontSize:10}}),W&&(!K||W>K*.4&&W<K*2.2)&&F.push({yAxis:W,name:"\u6B62\u635F\u53C2\u8003",lineStyle:{color:c,type:"dashed",width:1.5},label:{formatter:`\u6B62\u635F ${W}`,color:c,fontSize:10}})}s.setOption({animation:!1,legend:{top:0,textStyle:{color:r,fontSize:11},data:["K\u7EBF","EMA5","EMA20"]},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:te("--surface-3"),borderColor:i,textStyle:{color:te("--text"),fontSize:11}},axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:42,right:12,top:28,height:"58%"},{left:42,right:12,top:"74%",height:"18%"}],xAxis:[{type:"category",data:p,axisLabel:{show:!1},axisLine:{lineStyle:{color:i}}},{type:"category",gridIndex:1,data:p,axisLabel:{color:r,fontSize:10},axisLine:{lineStyle:{color:i}}}],yAxis:[{scale:!0,axisLabel:{color:r,fontSize:10},splitLine:{lineStyle:{color:i,type:"dashed",opacity:.4}}},{scale:!0,gridIndex:1,splitNumber:2,axisLabel:{show:!1},splitLine:{show:!1}}],dataZoom:[{type:"inside",xAxisIndex:[0,1],start:20,end:100}],series:[{name:"K\u7EBF",type:"candlestick",data:y,itemStyle:{color:a,color0:c,borderColor:a,borderColor0:c},markLine:F.length?{silent:!0,symbol:"none",data:F}:void 0},{name:"EMA5",type:"line",data:P,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:u}},{name:"EMA20",type:"line",data:x,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:d}},{name:"\u6210\u4EA4\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:v}]})}function Dg(){return _.user?_.notes.length?_.notes.map(n=>{let e=qu[n.discipline]||qu.followed,t=_.confirmDeleteKey===`note:${n.id}`;return`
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
      </div>`}function Og(){document.getElementById("notes-signin-btn")?.addEventListener("click",gs),document.querySelectorAll("[data-note-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-note-del");if(e){if(!kg(`note:${e}`,$g)){z("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u5220\u9664\u7B14\u8BB0",2800);return}try{await og(e),z("\u590D\u76D8\u8BB0\u5F55\u5DF2\u5220\u9664")}catch{z("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})})}function $g(){let n=document.getElementById("notes-list-container");n&&(n.innerHTML=Dg(),Og())}function Yu(){let n=document.getElementById("tab-notes");if(!n)return;let e=_.snapshot?.meta||{},t=_.snapshot?.mood||{},s=_.snapshot?.strategy||{},r=s.headline_scope||null,i=t.color_tag||"amber",a=e.report_date||new Date().toISOString().slice(0,10),c=Ar[_.profile?.tier||"free"]||Ar.free,u=_.profile?.expiresAt?_.profile.expiresAt.slice(0,10):"\u957F\u671F\u4F53\u9A8C";n.innerHTML=`
    ${r?`
      <div class="anchor-strip">
        <div class="anchor-left">
          <span class="badge badge-accent">\u4ECA\u65E5\u951A\u70B9</span>
          <strong>${f(r.label||"\u7B49\u5F85\u786E\u8BA4")}</strong>
          <span class="muted">\u5EFA\u8BAE\u4ED3\u4F4D\uFF1A<strong class="mono">${f(r.position||s.recommended_position||"--")}</strong></span>
        </div>
        <div class="anchor-links">
          ${(r.names||[]).map(d=>`<button type="button" class="stock-pill" data-jump-name="${f(d)}">${f(d)} <span class="stock-pill-plate">\u770BK\u7EBF \u2192</span></button>`).join("")}
        </div>
      </div>`:""}

    <div class="hero-grid">
      <div class="panel mood-hero">
        <div class="degree-ring ${f(i)}">
          <div class="degree-val mono ${i==="rose"?"up":i==="emerald"?"down":"warn"}">${f(t.degree??"--")}</div>
          <div class="degree-unit">\u60C5\u7EEA\u5EA6</div>
        </div>
        <div class="mood-meta">
          <div class="mood-status">${f(t.status_text||"\u76D8\u540E\u590D\u76D8")}</div>
          <div>
            <span class="badge ${i==="rose"?"badge-up":i==="emerald"?"badge-down":"badge-warn"}">
              ${i==="rose"?"\u987A\u52BF\u8FDB\u653B":i==="emerald"?"\u51B0\u70B9\u9632\u5B88":"\u5206\u6B67\u8BD5\u9519"}
            </span>
          </div>
          <div class="mood-pos">\u5EFA\u8BAE\u4ED3\u4F4D\uFF1A<strong>${f(s.recommended_position||"\u63A7\u4ED3\u89C2\u5BDF")}</strong></div>
        </div>
      </div>

      <div class="panel">
        <div class="kpi-grid">
          <div class="kpi-cell">
            <div class="kpi-label">\u4E24\u5E02\u6210\u4EA4</div>
            <div class="kpi-value mono">${f(t.turnover||"--")}</div>
            <div class="kpi-sub mono">${f(t.turnover_change||"")}</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">\u6DA8\u505C / \u8DCC\u505C</div>
            <div class="kpi-value mono"><span class="up">${f(t.zt_count??0)}</span> / <span class="down">${f(t.dt_count??0)}</span></div>
            <div class="kpi-sub mono">\u70B8\u677F\u7387 ${f(t.broken_ratio??0)}%</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">\u4E0A\u6DA8 / \u4E0B\u8DCC</div>
            <div class="kpi-value mono"><span class="up">${f(t.up_count??0)}</span>/<span class="down">${f(t.down_count??0)}</span></div>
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
            ${(_.snapshot?.history||[]).map(d=>`<option value="${f(d.date)}" ${d.date===(e.report_date||"")?"selected":""}>${f(d.date)} (${f(d.degree)}\u5206)</option>`).join("")}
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
              <strong>${f(_.user.displayName||"Google \u7528\u6237")}</strong>
              <div class="item-desc mono">${f(_.user.email||"")}</div>
              <div class="item-desc">\u6743\u76CA\u5230\u671F\uFF1A${f(u)}</div>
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
            \u57FA\u51C6\uFF1A<span class="mono">${f(e.report_date||"--")}</span> \u2192 <span class="mono">${f(e.target_date||"--")}</span> \xB7 \u6765\u6E90\uFF1A${vg(_.snapshot?.source)}
            ${e.updated_at?`<br />\u66F4\u65B0\u65F6\u95F4\uFF1A<span class="mono">${f(e.updated_at)}</span>`:""}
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
            <input id="note-date" class="input mono" type="date" required value="${f(a)}" />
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
      <div id="notes-list-container">${Dg()}</div>
    </div>
  `,document.getElementById("acct-signin-btn")?.addEventListener("click",gs),document.getElementById("logout-btn")?.addEventListener("click",async()=>{await Xm(),z("\u5DF2\u9000\u51FA\u767B\u5F55")}),document.getElementById("export-json-btn")?.addEventListener("click",()=>{if(!_.watchlist.length&&!_.notes.length){z("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let d={exportedAt:new Date().toISOString(),account:_.user?.email||"",reportDate:e.report_date||"",watchlist:_.watchlist,notes:_.notes};gg(`\u91CF\u5316\u7EC8\u7AEF\u5907\u4EFD_${e.report_date||"latest"}.json`,JSON.stringify(d,null,2),"application/json;charset=utf-8"),z("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD\u6587\u4EF6")}),document.getElementById("export-md-btn")?.addEventListener("click",()=>{if(!_.watchlist.length&&!_.notes.length){z("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let d=[`# \u91CF\u5316\u6295\u7814\u4E2A\u4EBA\u590D\u76D8\u5907\u4EFD\uFF08${e.report_date||""}\uFF09`,"",`> \u5BFC\u51FA\u65F6\u95F4\uFF1A${new Date().toLocaleString("zh-CN")}`,"",`## \u4E00\u3001\u4E2A\u4EBA\u89C2\u5BDF\u6C60\uFF08${_.watchlist.length} \u53EA\uFF09`,"",..._.watchlist.map(p=>`- **${p.name} (${p.code})** [${(Do[p.status]||{}).label||p.status}] \u677F\u5757\uFF1A${p.sector||"--"} | \u4ED3\u4F4D\uFF1A${p.positionPlan||"--"}
  - \u4E70\u5165\u89E6\u53D1\uFF1A${p.entryPlan||"--"}
  - \u786C\u6027\u6B62\u635F\uFF1A${p.stopLoss||"--"}
  - \u5907\u6CE8\uFF1A${p.note||"--"}`),"",`## \u4E8C\u3001\u6BCF\u65E5\u590D\u76D8\u7B14\u8BB0\uFF08${_.notes.length} \u7BC7\uFF09`,"",..._.notes.map(p=>`### ${p.tradeDate} \xB7 ${p.title}\uFF08${(qu[p.discipline]||{}).label||p.discipline} \xB7 \u60C5\u7EEA ${p.moodScore}\u5206\uFF09

${p.content}
`)];gg(`\u91CF\u5316\u590D\u76D8\u5F52\u6863_${e.report_date||"latest"}.md`,d.join(`
`),"text/markdown;charset=utf-8"),z("\u5DF2\u5BFC\u51FA Markdown \u590D\u76D8\u5F52\u6863")}),document.getElementById("history-date-select")?.addEventListener("change",d=>{fs(d.target.value)}),n.querySelectorAll("[data-jump-name]").forEach(d=>{d.addEventListener("click",()=>Rn(d.getAttribute("data-jump-name")))}),document.getElementById("refresh-snapshot-btn")?.addEventListener("click",async d=>{let p=d.currentTarget;p.disabled=!0,p.textContent="\u68C0\u67E5\u4E2D...";try{let y=await fetch("/api/snapshot/refresh",{method:"POST"}),v=await y.json();if(!y.ok){z(v.error||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25",3500);return}_.lhbRangeData=null,await Promise.all([Gu(),Ku(!0)]),ms(),z(v.updated?`\u5DF2\u540C\u6B65\u6700\u65B0\u6570\u636E\uFF1A${v.reportDate}\uFF08${v.updatedAt||""}\uFF09`:`\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u6570\u636E\uFF1A${v.reportDate}\uFF08${v.updatedAt||""}\uFF09`,3500)}catch{z("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}finally{p.disabled=!1,p.textContent="\u68C0\u67E5\u6700\u65B0\u6570\u636E"}}),document.getElementById("note-mood")?.addEventListener("input",d=>{let p=document.getElementById("note-mood-val");p&&(p.textContent=d.target.value)}),document.getElementById("redeem-form")?.addEventListener("submit",async d=>{if(d.preventDefault(),!await Sn())return;let p=document.getElementById("redeem-input").value.trim();try{let y={"Content-Type":"application/json",...await Vu()},v=await fetch("/api/redeem",{method:"POST",headers:y,body:JSON.stringify({code:p})}),w=await v.json();if(!v.ok){z(w.error||"\u5151\u6362\u5931\u8D25",3500);return}_.profile=w.profile,z(`\u5151\u6362\u6210\u529F\uFF01\u5F53\u524D\u7B49\u7EA7\uFF1A${Ar[w.profile.tier]?.label||w.profile.tier}`,3500),await Tg()}catch{z("\u7F51\u7EDC\u5F02\u5E38\uFF0C\u5151\u6362\u5931\u8D25",3500)}}),document.getElementById("note-form")?.addEventListener("submit",async d=>{if(d.preventDefault(),!!await Sn())try{await ig({tradeDate:document.getElementById("note-date").value,discipline:document.getElementById("note-disc").value,title:document.getElementById("note-title").value,moodScore:Number(document.getElementById("note-mood").value),content:document.getElementById("note-content").value}),d.target.reset(),document.getElementById("note-date").value=a,document.getElementById("note-mood").value="60",document.getElementById("note-mood-val").textContent="60",z("\u590D\u76D8\u7B14\u8BB0\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{z("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),Og()}function gg(n,e,t){let s=new Blob([e],{type:t}),r=URL.createObjectURL(s),i=document.createElement("a");i.href=r,i.download=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function Mo(){_.tab==="fupan"&&_.fupanSub==="market"&&_.fupanMarketMode==="tianti"&&Hu("chart-height-fp","heightFp"),_.tab==="notes"&&(KI(),Hu("chart-height-notes","heightNotes")),_.tab==="focus"&&Ju()}function ct(n){_.tab=n,document.querySelectorAll(".tab-panel").forEach(e=>e.classList.add("hidden")),document.getElementById(`tab-${n}`)?.classList.remove("hidden"),document.querySelectorAll("[data-tab]").forEach(e=>{e.classList.toggle("active",e.getAttribute("data-tab")===n)}),setTimeout(Mo,40)}function ZI(){let n=new Map,e=(i,a,c,u,d={})=>{let p=String(i||"").trim(),y=String(a||"").trim();if(!p&&!y)return;let v=p||y;n.has(v)||n.set(v,{name:p||y,code:y,sector:c||"",tags:new Set,radar:null,hasKline:!1});let w=n.get(v);!w.code&&y&&(w.code=y),!w.sector&&c&&(w.sector=c),u&&w.tags.add(u),d.radar&&(w.radar=d.radar),d.hasKline&&(w.hasKline=!0)},t=_.snapshot||{},s=_.fupanla||{};(t.focus||[]).forEach(i=>e(i.name,i.code,i.sector_label||i.sector,"\u542BK\u7EBF",{hasKline:!0})),(s.ladder_stocks||t.mood?.tianti_stocks||[]).forEach(i=>e(i.name,i.symbol||i.code,i.plate_name||i.theme_name||i.sector,`${i.height||1}\u677F\u68AF\u961F`)),(s.drawdown?.items||[]).forEach(i=>e(i.name,i.symbol||i.code,i.plate,`\u56DE\u64A4${i.max_drawdown_pct}%`)),(s.lhb?.items||[]).forEach(i=>e(i.name,i.symbol||i.code,"",i.net_amt>=0?"\u9F99\u864E\u51C0\u4E70":"\u9F99\u864E\u51C0\u5356")),(t.strategy?.abnormal_radar||[]).forEach(i=>e(i.name,i.code,i.sector,i.risk_level==="danger"?"\u5F02\u52A8\u5371\u9669":i.risk_level==="warning"?"\u5F02\u52A8\u8B66\u6212":"\u5F02\u52A8\u96F7\u8FBE",{radar:i})),(t.strategy?.conditional_execution_plan?.rows||[]).forEach(i=>e(i.name,i.code,i.plate_name||i.sector,i.marker?`\u6267\u884C:${i.marker}`:"\u6761\u4EF6\u8BA1\u5212"));let r=t.crowding?.monitor_tracks||{};return(r.space_dragons||[]).forEach(i=>e(i.name,i.code,i.sector,"\u7A7A\u95F4\u9F99")),(r.trend_cores||[]).forEach(i=>e(i.name,i.code,i.sector,"\u5BB9\u91CF\u4E2D\u519B")),(r.broken_recovery||[]).forEach(i=>e(i.name,i.code,i.sector,"\u65AD\u677F\u6838\u5FC3")),(_.watchlist||[]).forEach(i=>e(i.name,i.code,i.sector,"\u6211\u7684\u89C2\u5BDF\u6C60")),[...n.values()].map(i=>({...i,tags:[...i.tags]}))}function Lg(n=""){let e=document.getElementById("search-results");if(!e)return;let t=String(n||"").trim().toLowerCase(),s=ZI(),r=t?s.filter(i=>i.name.toLowerCase().includes(t)||i.code.toLowerCase().includes(t)||i.sector.toLowerCase().includes(t)||i.tags.some(a=>a.toLowerCase().includes(t))):s.slice(0,12);if(!r.length){e.innerHTML=`<div class="muted" style="padding:14px;text-align:center;font-size:12px">\u672A\u627E\u5230\u5339\u914D\u300C${f(n)}\u300D\u7684\u6807\u7684</div>`;return}e.innerHTML=r.slice(0,24).map((i,a)=>`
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
    </div>`).join(""),e.querySelectorAll("[data-sr-kline]").forEach(i=>{i.addEventListener("click",()=>{let a=r[Number(i.getAttribute("data-sr-kline"))];Rr(),a&&Rn(a.name,a.code)})}),e.querySelectorAll("[data-sr-calc]").forEach(i=>{i.addEventListener("click",()=>{let a=r[Number(i.getAttribute("data-sr-calc"))];if(Rr(),a?.radar){let c=a.radar;_.calc={name:c.name,close:Number(c.latest_close)||10,ret10:Number(c.ret10)||0,ret30:Number(c.ret30)||0,limitPct:c.is_20cm?20:10},Pr(),ct("strategy"),z(`\u5DF2\u5C06 ${c.name} \u586B\u5165\u901F\u7B97\u5668`)}})})}function yg(){let n=document.getElementById("search-modal"),e=document.getElementById("search-input");!n||!e||(n.classList.remove("hidden"),e.value="",Lg(""),setTimeout(()=>e.focus(),40))}function Rr(){document.getElementById("search-modal")?.classList.add("hidden")}async function eE(){cg(_.theme),"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{}),document.getElementById("theme-toggle")?.addEventListener("click",()=>{cg(_.theme==="dark"?"light":"dark")}),document.getElementById("search-open-btn")?.addEventListener("click",yg),document.getElementById("search-close-btn")?.addEventListener("click",Rr),document.getElementById("search-modal")?.addEventListener("click",i=>{i.target.id==="search-modal"&&Rr()}),document.getElementById("search-input")?.addEventListener("input",i=>{Lg(i.target.value)}),document.getElementById("wl-edit-close-btn")?.addEventListener("click",Tr),document.getElementById("wl-edit-cancel-btn")?.addEventListener("click",Tr),document.getElementById("wl-edit-modal")?.addEventListener("click",i=>{i.target.id==="wl-edit-modal"&&Tr()}),document.getElementById("wl-edit-form")?.addEventListener("submit",async i=>{i.preventDefault();let a=document.getElementById("wl-edit-id").value;if(a)try{await Mu(a,{sector:document.getElementById("wl-edit-sector").value,positionPlan:document.getElementById("wl-edit-pos").value,status:document.getElementById("wl-edit-status").value,entryPlan:document.getElementById("wl-edit-entry").value,stopLoss:document.getElementById("wl-edit-stop").value,note:document.getElementById("wl-edit-note").value}),Tr(),z("\u89C2\u5BDF\u6C60\u9884\u6848\u5DF2\u66F4\u65B0\u5E76\u540C\u6B65\u4E91\u7AEF")}catch{z("\u4FDD\u5B58\u4FEE\u6539\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),document.getElementById("back-to-latest-btn")?.addEventListener("click",Eg),document.getElementById("lhb-modal-close")?.addEventListener("click",$o),document.getElementById("lhb-modal-prev")?.addEventListener("click",()=>hg(-1)),document.getElementById("lhb-modal-next")?.addEventListener("click",()=>hg(1)),document.getElementById("lhb-detail-modal")?.addEventListener("click",i=>{i.target.id==="lhb-detail-modal"&&$o()}),document.getElementById("plate-modal-close")?.addEventListener("click",Sr),document.getElementById("plate-drill-modal")?.addEventListener("click",i=>{i.target.id==="plate-drill-modal"&&Sr()}),document.addEventListener("keydown",i=>{(i.metaKey||i.ctrlKey)&&i.key.toLowerCase()==="k"?(i.preventDefault(),yg()):i.key==="Escape"&&(Rr(),Tr(),$o(),Sr())}),document.getElementById("auth-btn")?.addEventListener("click",async()=>{_.user?ct("notes"):await gs()}),document.querySelectorAll("[data-tab]").forEach(i=>{i.addEventListener("click",()=>ct(i.getAttribute("data-tab")))}),window.addEventListener("resize",()=>{Object.values(_.charts).forEach(i=>{try{i.resize()}catch{}})}),Zm(async i=>{_.user=i||null,OI(_.user),zu(),await Tg(),_.tab==="focus"&&Qu()});let n=ug(bg),e=ug(wg),t=!1;(n||e)&&(e&&(_.fupanla=e),n&&(_.latestSnapshot=n,Lo(n,!1)),document.getElementById("loading-view")?.classList.add("hidden"),ms(),ct("fupan"),t=!0);let s=Gu().then(()=>{t?_.activeHistoryDate||(Pr(),Vo(),Yu(),_.tab==="fupan"&&de(),Mo()):(document.getElementById("loading-view")?.classList.add("hidden"),ms(),ct("fupan"),t=!0)}).catch(i=>{if(!t){let a=document.getElementById("loading-view");a&&(a.innerHTML=`<p class="up">\u52A0\u8F7D\u884C\u60C5\u5FEB\u7167\u5931\u8D25\uFF1A${f(i?.message||"\u8BF7\u7A0D\u540E\u5237\u65B0")}</p>`)}}),r=Ku().then(()=>{_.fupanla&&(t?!_.activeHistoryDate&&_.tab==="fupan"&&document.activeElement?.id!=="fp-reason-search"&&de():(document.getElementById("loading-view")?.classList.add("hidden"),de(),ct("fupan"),t=!0))}).catch(()=>{});t||await Promise.race([s,r])}window.addEventListener("DOMContentLoaded",eE);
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
