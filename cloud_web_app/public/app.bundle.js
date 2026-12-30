var bh=()=>{};var Ih=function(n){let e=[],t=0;for(let s=0;s<n.length;s++){let i=n.charCodeAt(s);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},By=function(n){let e=[],t=0,s=0;for(;t<n.length;){let i=n[t++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){let r=n[t++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){let r=n[t++],a=n[t++],c=n[t++],l=((i&7)<<18|(r&63)<<12|(a&63)<<6|c&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{let r=n[t++],a=n[t++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|a&63)}}return e.join("")},Th={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<n.length;i+=3){let r=n[i],a=i+1<n.length,c=a?n[i+1]:0,l=i+2<n.length,u=l?n[i+2]:0,p=r>>2,g=(r&3)<<4|c>>4,y=(c&15)<<2|u>>6,_=u&63;l||(_=64,a||(y=64)),s.push(t[p],t[g],t[y],t[_])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Ih(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):By(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<n.length;){let r=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let u=i<n.length?t[n.charAt(i)]:64;++i;let g=i<n.length?t[n.charAt(i)]:64;if(++i,r==null||c==null||u==null||g==null)throw new xo;let y=r<<2|c>>4;if(s.push(y),u!==64){let _=c<<4&240|u>>2;if(s.push(_),g!==64){let $=u<<6&192|g;s.push($)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},xo=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},jy=function(n){let e=Ih(n);return Th.encodeByteArray(e,!0)},js=function(n){return jy(n).replace(/\./g,"")},cr=function(n){try{return Th.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Ah(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var zy=()=>Ah().__FIREBASE_DEFAULTS__,qy=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Hy=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&cr(n[1]);return e&&JSON.parse(e)},lr=()=>{try{return bh()||zy()||qy()||Hy()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Ro=n=>{var e,t;return(t=(e=lr())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},Sh=n=>{let e=Ro(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},Po=()=>{var n;return(n=lr())===null||n===void 0?void 0:n.config},Co=n=>{var e;return(e=lr())===null||e===void 0?void 0:e[`_${n}`]};var or=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}};function Lt(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ur(n){return(await fetch(n,{credentials:"include"})).ok}function xh(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},s=e||"demo-project",i=n.iat||0,r=n.sub||n.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}}},n);return[js(JSON.stringify(t)),js(JSON.stringify(a)),""].join(".")}var Bs={};function Gy(){let n={prod:[],emulator:[]};for(let e of Object.keys(Bs))Bs[e]?n.emulator.push(e):n.prod.push(e);return n}function Ky(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var wh=!1;function dr(n,e){if(typeof window>"u"||typeof document>"u"||!Lt(window.location.host)||Bs[n]===e||Bs[n]||wh)return;Bs[n]=e;function t(y){return`__firebase__banner__${y}`}let s="__firebase__banner",r=Gy().prod.length>0;function a(){let y=document.getElementById(s);y&&y.remove()}function c(y){y.style.display="flex",y.style.background="#7faaf0",y.style.position="fixed",y.style.bottom="5px",y.style.left="5px",y.style.padding=".5em",y.style.borderRadius="5px",y.style.alignItems="center"}function l(y,_){y.setAttribute("width","24"),y.setAttribute("id",_),y.setAttribute("height","24"),y.setAttribute("viewBox","0 0 24 24"),y.setAttribute("fill","none"),y.style.marginLeft="-6px"}function u(){let y=document.createElement("span");return y.style.cursor="pointer",y.style.marginLeft="16px",y.style.fontSize="24px",y.innerHTML=" &times;",y.onclick=()=>{wh=!0,a()},y}function p(y,_){y.setAttribute("id",_),y.innerText="Learn more",y.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",y.setAttribute("target","__blank"),y.style.paddingLeft="5px",y.style.textDecoration="underline"}function g(){let y=Ky(s),_=t("text"),$=document.getElementById(_)||document.createElement("span"),w=t("learnmore"),k=document.getElementById(w)||document.createElement("a"),D=t("preprendIcon"),L=document.getElementById(D)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(y.created){let S=y.element;c(S),p(k,w);let R=u();l(L,D),S.append(L,$,k,R),document.body.appendChild(S)}r?($.innerText="Preview backend disconnected.",L.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(L.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,$.innerText="Preview backend running in this workspace."),$.setAttribute("id",_)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}function be(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function kh(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(be())}function Wy(){var n;let e=(n=lr())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Rh(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Ph(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Ch(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function $h(){let n=be();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function Nh(){return!Wy()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function $o(){try{return typeof indexedDB=="object"}catch{return!1}}function Dh(){return new Promise((n,e)=>{try{let t=!0,s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var r;e(((r=i.error)===null||r===void 0?void 0:r.message)||"")}}catch(t){e(t)}})}var Qy="FirebaseError",Ue=class n extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=Qy,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ft.prototype.create)}},ft=class{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){let s=t[0]||{},i=`${this.service}/${e}`,r=this.errors[e],a=r?Jy(r,s):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new Ue(i,c,s)}};function Jy(n,e){return n.replace(Yy,(t,s)=>{let i=e[s];return i!=null?String(i):`<${s}?>`})}var Yy=/\{\$([^}]+)}/g;function Lh(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function nt(n,e){if(n===e)return!0;let t=Object.keys(n),s=Object.keys(e);for(let i of t){if(!s.includes(i))return!1;let r=n[i],a=e[i];if(Eh(r)&&Eh(a)){if(!nt(r,a))return!1}else if(r!==a)return!1}for(let i of s)if(!t.includes(i))return!1;return!0}function Eh(n){return n!==null&&typeof n=="object"}function Un(n){let e=[];for(let[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Bn(n){let e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){let[i,r]=s.split("=");e[decodeURIComponent(i)]=decodeURIComponent(r)}}),e}function jn(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Oh(n,e){let t=new ko(n,e);return t.subscribe.bind(t)}var ko=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let i;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");Xy(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:s},i.next===void 0&&(i.next=So),i.error===void 0&&(i.error=So),i.complete===void 0&&(i.complete=So);let r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Xy(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function So(){}var VI=14400*1e3;function fe(n){return n&&n._delegate?n._delegate:n}var He=class{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var an="[DEFAULT]";var No=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let s=new or;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let s=this.normalizeInstanceIdentifier(e?.identifier),i=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(ev(e))try{this.getOrInitializeService({instanceIdentifier:an})}catch{}for(let[t,s]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=an){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=an){return this.instances.has(e)}getOptions(e=an){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:s,options:t});for(let[r,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(r);s===c&&a.resolve(i)}return i}onInit(e,t){var s;let i=this.normalizeInstanceIdentifier(t),r=(s=this.onInitCallbacks.get(i))!==null&&s!==void 0?s:new Set;r.add(e),this.onInitCallbacks.set(i,r);let a=this.instances.get(i);return a&&e(a,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,t){let s=this.onInitCallbacks.get(t);if(s)for(let i of s)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:Zy(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=an){return this.component?this.component.multipleInstances?e:an:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Zy(n){return n===an?void 0:n}function ev(n){return n.instantiationMode==="EAGER"}var hr=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new No(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var tv=[],Z;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(Z||(Z={}));var nv={debug:Z.DEBUG,verbose:Z.VERBOSE,info:Z.INFO,warn:Z.WARN,error:Z.ERROR,silent:Z.SILENT},sv=Z.INFO,iv={[Z.DEBUG]:"log",[Z.VERBOSE]:"log",[Z.INFO]:"info",[Z.WARN]:"warn",[Z.ERROR]:"error"},rv=(n,e,...t)=>{if(e<n.logLevel)return;let s=new Date().toISOString(),i=iv[e];if(i)console[i](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},Ot=class{constructor(e){this.name=e,this._logLevel=sv,this._logHandler=rv,this._userLogHandler=null,tv.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Z))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?nv[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Z.DEBUG,...e),this._logHandler(this,Z.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Z.VERBOSE,...e),this._logHandler(this,Z.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Z.INFO,...e),this._logHandler(this,Z.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Z.WARN,...e),this._logHandler(this,Z.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Z.ERROR,...e),this._logHandler(this,Z.ERROR,...e)}};var av=(n,e)=>e.some(t=>n instanceof t),Vh,Mh;function ov(){return Vh||(Vh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function cv(){return Mh||(Mh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Fh=new WeakMap,Lo=new WeakMap,Uh=new WeakMap,Do=new WeakMap,Vo=new WeakMap;function lv(n){let e=new Promise((t,s)=>{let i=()=>{n.removeEventListener("success",r),n.removeEventListener("error",a)},r=()=>{t(st(n.result)),i()},a=()=>{s(n.error),i()};n.addEventListener("success",r),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Fh.set(t,n)}).catch(()=>{}),Vo.set(e,n),e}function uv(n){if(Lo.has(n))return;let e=new Promise((t,s)=>{let i=()=>{n.removeEventListener("complete",r),n.removeEventListener("error",a),n.removeEventListener("abort",a)},r=()=>{t(),i()},a=()=>{s(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",r),n.addEventListener("error",a),n.addEventListener("abort",a)});Lo.set(n,e)}var Oo={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Lo.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Uh.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return st(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Bh(n){Oo=n(Oo)}function dv(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let s=n.call(pr(this),e,...t);return Uh.set(s,e.sort?e.sort():[e]),st(s)}:cv().includes(n)?function(...e){return n.apply(pr(this),e),st(Fh.get(this))}:function(...e){return st(n.apply(pr(this),e))}}function hv(n){return typeof n=="function"?dv(n):(n instanceof IDBTransaction&&uv(n),av(n,ov())?new Proxy(n,Oo):n)}function st(n){if(n instanceof IDBRequest)return lv(n);if(Do.has(n))return Do.get(n);let e=hv(n);return e!==n&&(Do.set(n,e),Vo.set(e,n)),e}var pr=n=>Vo.get(n);function zh(n,e,{blocked:t,upgrade:s,blocking:i,terminated:r}={}){let a=indexedDB.open(n,e),c=st(a);return s&&a.addEventListener("upgradeneeded",l=>{s(st(a.result),l.oldVersion,l.newVersion,st(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),c}var pv=["get","getKey","getAll","getAllKeys","count"],fv=["put","add","delete","clear"],Mo=new Map;function jh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Mo.get(e))return Mo.get(e);let t=e.replace(/FromIndex$/,""),s=e!==t,i=fv.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(i||pv.includes(t)))return;let r=async function(a,...c){let l=this.transaction(a,i?"readwrite":"readonly"),u=l.store;return s&&(u=u.index(c.shift())),(await Promise.all([u[t](...c),i&&l.done]))[0]};return Mo.set(e,r),r}Bh(n=>({...n,get:(e,t,s)=>jh(e,t)||n.get(e,t,s),has:(e,t)=>!!jh(e,t)||n.has(e,t)}));var Uo=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(mv(t)){let s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}};function mv(n){let e=n.getComponent();return e?.type==="VERSION"}var Bo="@firebase/app",qh="0.13.2";var mt=new Ot("@firebase/app"),gv="@firebase/app-compat",yv="@firebase/analytics-compat",vv="@firebase/analytics",_v="@firebase/app-check-compat",bv="@firebase/app-check",wv="@firebase/auth",Ev="@firebase/auth-compat",Iv="@firebase/database",Tv="@firebase/data-connect",Av="@firebase/database-compat",Sv="@firebase/functions",xv="@firebase/functions-compat",kv="@firebase/installations",Rv="@firebase/installations-compat",Pv="@firebase/messaging",Cv="@firebase/messaging-compat",$v="@firebase/performance",Nv="@firebase/performance-compat",Dv="@firebase/remote-config",Lv="@firebase/remote-config-compat",Ov="@firebase/storage",Vv="@firebase/storage-compat",Mv="@firebase/firestore",Fv="@firebase/ai",Uv="@firebase/firestore-compat",Bv="firebase",jv="11.10.0";var jo="[DEFAULT]",zv={[Bo]:"fire-core",[gv]:"fire-core-compat",[vv]:"fire-analytics",[yv]:"fire-analytics-compat",[bv]:"fire-app-check",[_v]:"fire-app-check-compat",[wv]:"fire-auth",[Ev]:"fire-auth-compat",[Iv]:"fire-rtdb",[Tv]:"fire-data-connect",[Av]:"fire-rtdb-compat",[Sv]:"fire-fn",[xv]:"fire-fn-compat",[kv]:"fire-iid",[Rv]:"fire-iid-compat",[Pv]:"fire-fcm",[Cv]:"fire-fcm-compat",[$v]:"fire-perf",[Nv]:"fire-perf-compat",[Dv]:"fire-rc",[Lv]:"fire-rc-compat",[Ov]:"fire-gcs",[Vv]:"fire-gcs-compat",[Mv]:"fire-fst",[Uv]:"fire-fst-compat",[Fv]:"fire-vertex","fire-js":"fire-js",[Bv]:"fire-js-all"};var fr=new Map,qv=new Map,zo=new Map;function Hh(n,e){try{n.container.addComponent(e)}catch(t){mt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Mt(n){let e=n.name;if(zo.has(e))return mt.debug(`There were multiple attempts to register component ${e}.`),!1;zo.set(e,n);for(let t of fr.values())Hh(t,n);for(let t of qv.values())Hh(t,n);return!0}function qs(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Be(n){return n==null?!1:n.settings!==void 0}var Hv={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Vt=new ft("app","Firebase",Hv);var qo=class{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new He("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Vt.create("app-deleted",{appName:this._name})}};var Ft=jv;function Ko(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let s=Object.assign({name:jo,automaticDataCollectionEnabled:!0},e),i=s.name;if(typeof i!="string"||!i)throw Vt.create("bad-app-name",{appName:String(i)});if(t||(t=Po()),!t)throw Vt.create("no-options");let r=fr.get(i);if(r){if(nt(t,r.options)&&nt(s,r.config))return r;throw Vt.create("duplicate-app",{appName:i})}let a=new hr(i);for(let l of zo.values())a.addComponent(l);let c=new qo(t,s,a);return fr.set(i,c),c}function mr(n=jo){let e=fr.get(n);if(!e&&n===jo&&Po())return Ko();if(!e)throw Vt.create("no-app",{appName:n});return e}function Je(n,e,t){var s;let i=(s=zv[n])!==null&&s!==void 0?s:n;t&&(i+=`-${t}`);let r=i.match(/\s|\//),a=e.match(/\s|\//);if(r||a){let c=[`Unable to register library "${i}" with version "${e}":`];r&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),mt.warn(c.join(" "));return}Mt(new He(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var Gv="firebase-heartbeat-database",Kv=1,zs="firebase-heartbeat-store",Fo=null;function Qh(){return Fo||(Fo=zh(Gv,Kv,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(zs)}catch(t){console.warn(t)}}}}).catch(n=>{throw Vt.create("idb-open",{originalErrorMessage:n.message})})),Fo}async function Wv(n){try{let t=(await Qh()).transaction(zs),s=await t.objectStore(zs).get(Jh(n));return await t.done,s}catch(e){if(e instanceof Ue)mt.warn(e.message);else{let t=Vt.create("idb-get",{originalErrorMessage:e?.message});mt.warn(t.message)}}}async function Gh(n,e){try{let s=(await Qh()).transaction(zs,"readwrite");await s.objectStore(zs).put(e,Jh(n)),await s.done}catch(t){if(t instanceof Ue)mt.warn(t.message);else{let s=Vt.create("idb-set",{originalErrorMessage:t?.message});mt.warn(s.message)}}}function Jh(n){return`${n.name}!${n.options.appId}`}var Qv=1024,Jv=30,Ho=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Go(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=Kh();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(a=>a.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>Jv){let a=Xv(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){mt.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Kh(),{heartbeatsToSend:s,unsentEntries:i}=Yv(this._heartbeatsCache.heartbeats),r=js(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(t){return mt.warn(t),""}}};function Kh(){return new Date().toISOString().substring(0,10)}function Yv(n,e=Qv){let t=[],s=n.slice();for(let i of n){let r=t.find(a=>a.agent===i.agent);if(r){if(r.dates.push(i.date),Wh(t)>e){r.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),Wh(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}var Go=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return $o()?Dh().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await Wv(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Gh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Gh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function Wh(n){return js(JSON.stringify({version:2,heartbeats:n})).length}function Xv(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}function Zv(n){Mt(new He("platform-logger",e=>new Uo(e),"PRIVATE")),Mt(new He("heartbeat",e=>new Ho(e),"PRIVATE")),Je(Bo,qh,n),Je(Bo,qh,"esm2017"),Je("fire-js","")}Zv("");var e_="firebase",t_="11.10.0";Je(e_,t_,"app");function gr(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,s=Object.getOwnPropertySymbols(n);i<s.length;i++)e.indexOf(s[i])<0&&Object.prototype.propertyIsEnumerable.call(n,s[i])&&(t[s[i]]=n[s[i]]);return t}function mp(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var gp=mp,yp=new ft("auth","Firebase",mp());var Ir=new Ot("@firebase/auth");function n_(n,...e){Ir.logLevel<=Z.WARN&&Ir.warn(`Auth (${Ft}): ${n}`,...e)}function vr(n,...e){Ir.logLevel<=Z.ERROR&&Ir.error(`Auth (${Ft}): ${n}`,...e)}function Ge(n,...e){throw vc(n,...e)}function Ye(n,...e){return vc(n,...e)}function yc(n,e,t){let s=Object.assign(Object.assign({},gp()),{[e]:t});return new ft("auth","Firebase",s).create(e,{appName:n.name})}function on(n){return yc(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function s_(n,e,t){let s=t;if(!(e instanceof s))throw s.name!==e.constructor.name&&Ge(n,"argument-error"),yc(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function vc(n,...e){if(typeof n!="string"){let t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return yp.create(n,...e)}function H(n,e,...t){if(!n)throw vc(e,...t)}function it(n){let e="INTERNAL ASSERTION FAILED: "+n;throw vr(e),new Error(e)}function yt(n,e){n||it(e)}function Zo(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function i_(){return Yh()==="http:"||Yh()==="https:"}function Yh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function r_(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(i_()||Ph()||"connection"in navigator)?navigator.onLine:!0}function a_(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var cn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,yt(t>e,"Short delay should be less than long delay!"),this.isMobile=kh()||Ch()}get(){return r_()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function _c(n,e){yt(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var Tr=class{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;it("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;it("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;it("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var o_={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var c_=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],l_=new cn(3e4,6e4);function we(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Re(n,e,t,s,i={}){return vp(n,i,async()=>{let r={},a={};s&&(e==="GET"?a=s:r={body:JSON.stringify(s)});let c=Un(Object.assign({key:n.config.apiKey},a)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);let u=Object.assign({method:e,headers:l},r);return Rh()||(u.referrerPolicy="no-referrer"),n.emulatorConfig&&Lt(n.emulatorConfig.host)&&(u.credentials="include"),Tr.fetch()(await _p(n,n.config.apiHost,t,c),u)})}async function vp(n,e,t){n._canInitEmulator=!1;let s=Object.assign(Object.assign({},o_),e);try{let i=new ec(n),r=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await r.json();if("needConfirmation"in a)throw Gs(n,"account-exists-with-different-credential",a);if(r.ok&&!("errorMessage"in a))return a;{let c=r.ok?a.errorMessage:a.error.message,[l,u]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Gs(n,"credential-already-in-use",a);if(l==="EMAIL_EXISTS")throw Gs(n,"email-already-in-use",a);if(l==="USER_DISABLED")throw Gs(n,"user-disabled",a);let p=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw yc(n,p,u);Ge(n,p)}}catch(i){if(i instanceof Ue)throw i;Ge(n,"network-request-failed",{message:String(i)})}}async function fn(n,e,t,s,i={}){let r=await Re(n,e,t,s,i);return"mfaPendingCredential"in r&&Ge(n,"multi-factor-auth-required",{_serverResponse:r}),r}async function _p(n,e,t,s){let i=`${e}${t}?${s}`,r=n,a=r.config.emulator?_c(n.config,i):`${n.config.apiScheme}://${i}`;return c_.includes(t)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(a).toString():a}function u_(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var ec=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(Ye(this.auth,"network-request-failed")),l_.get())})}};function Gs(n,e,t){let s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);let i=Ye(n,e,s);return i.customData._tokenResponse=t,i}function Xh(n){return n!==void 0&&n.enterprise!==void 0}var Ar=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return u_(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function bp(n,e){return Re(n,"GET","/v2/recaptchaConfig",we(n,e))}async function d_(n,e){return Re(n,"POST","/v1/accounts:delete",e)}async function Sr(n,e){return Re(n,"POST","/v1/accounts:lookup",e)}function Ks(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function wp(n,e=!1){let t=fe(n),s=await t.getIdToken(e),i=bc(s);H(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let r=typeof i.firebase=="object"?i.firebase:void 0,a=r?.sign_in_provider;return{claims:i,token:s,authTime:Ks(Wo(i.auth_time)),issuedAtTime:Ks(Wo(i.iat)),expirationTime:Ks(Wo(i.exp)),signInProvider:a||null,signInSecondFactor:r?.sign_in_second_factor||null}}function Wo(n){return Number(n)*1e3}function bc(n){let[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return vr("JWT malformed, contained fewer than 3 sections"),null;try{let i=cr(t);return i?JSON.parse(i):(vr("Failed to decode base64 JWT payload"),null)}catch(i){return vr("Caught error parsing JWT payload as JSON",i?.toString()),null}}function Zh(n){let e=bc(n);return H(e,"internal-error"),H(typeof e.exp<"u","internal-error"),H(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Ys(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof Ue&&h_(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function h_({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var tc=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var Xs=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ks(this.lastLoginAt),this.creationTime=Ks(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function xr(n){var e;let t=n.auth,s=await n.getIdToken(),i=await Ys(n,Sr(t,{idToken:s}));H(i?.users.length,t,"internal-error");let r=i.users[0];n._notifyReloadListener(r);let a=!((e=r.providerUserInfo)===null||e===void 0)&&e.length?Ip(r.providerUserInfo):[],c=p_(n.providerData,a),l=n.isAnonymous,u=!(n.email&&r.passwordHash)&&!c?.length,p=l?u:!1,g={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:c,metadata:new Xs(r.createdAt,r.lastLoginAt),isAnonymous:p};Object.assign(n,g)}async function Ep(n){let e=fe(n);await xr(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function p_(n,e){return[...n.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function Ip(n){return n.map(e=>{var{providerId:t}=e,s=gr(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}async function f_(n,e){let t=await vp(n,{},async()=>{let s=Un({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=n.config,a=await _p(n,i,"/v1/token",`key=${r}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let l={method:"POST",headers:c,body:s};return n.emulatorConfig&&Lt(n.emulatorConfig.host)&&(l.credentials="include"),Tr.fetch()(a,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function m_(n,e){return Re(n,"POST","/v2/accounts:revokeToken",we(n,e))}var Ws=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){H(e.idToken,"internal-error"),H(typeof e.idToken<"u","internal-error"),H(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Zh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){H(e.length!==0,"internal-error");let t=Zh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(H(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:s,refreshToken:i,expiresIn:r}=await f_(e,t);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){let{refreshToken:s,accessToken:i,expirationTime:r}=t,a=new n;return s&&(H(typeof s=="string","internal-error",{appName:e}),a.refreshToken=s),i&&(H(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),r&&(H(typeof r=="number","internal-error",{appName:e}),a.expirationTime=r),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return it("not implemented")}};function Ut(n,e){H(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Bt=class n{constructor(e){var{uid:t,auth:s,stsTokenManager:i}=e,r=gr(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new tc(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new Xs(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){let t=await Ys(this,this.stsTokenManager.getToken(this.auth,e));return H(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return wp(this,e)}reload(){return Ep(this)}_assign(e){this!==e&&(H(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){H(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await xr(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Be(this.auth.app))return Promise.reject(on(this.auth));let e=await this.getIdToken();return await Ys(this,d_(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,i,r,a,c,l,u,p;let g=(s=t.displayName)!==null&&s!==void 0?s:void 0,y=(i=t.email)!==null&&i!==void 0?i:void 0,_=(r=t.phoneNumber)!==null&&r!==void 0?r:void 0,$=(a=t.photoURL)!==null&&a!==void 0?a:void 0,w=(c=t.tenantId)!==null&&c!==void 0?c:void 0,k=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,D=(u=t.createdAt)!==null&&u!==void 0?u:void 0,L=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:S,emailVerified:R,isAnonymous:V,providerData:F,stsTokenManager:T}=t;H(S&&T,e,"internal-error");let b=Ws.fromJSON(this.name,T);H(typeof S=="string",e,"internal-error"),Ut(g,e.name),Ut(y,e.name),H(typeof R=="boolean",e,"internal-error"),H(typeof V=="boolean",e,"internal-error"),Ut(_,e.name),Ut($,e.name),Ut(w,e.name),Ut(k,e.name),Ut(D,e.name),Ut(L,e.name);let E=new n({uid:S,auth:e,email:y,emailVerified:R,displayName:g,isAnonymous:V,photoURL:$,phoneNumber:_,tenantId:w,stsTokenManager:b,createdAt:D,lastLoginAt:L});return F&&Array.isArray(F)&&(E.providerData=F.map(A=>Object.assign({},A))),k&&(E._redirectEventId=k),E}static async _fromIdTokenResponse(e,t,s=!1){let i=new Ws;i.updateFromServerResponse(t);let r=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await xr(r),r}static async _fromGetAccountInfoResponse(e,t,s){let i=t.users[0];H(i.localId!==void 0,"internal-error");let r=i.providerUserInfo!==void 0?Ip(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!r?.length,c=new Ws;c.updateFromIdToken(s);let l=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new Xs(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!r?.length};return Object.assign(l,u),l}};var ep=new Map;function gt(n){yt(n instanceof Function,"Expected a class definition");let e=ep.get(n);return e?(yt(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,ep.set(n,e),e)}var kr=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};kr.type="NONE";var nc=kr;function _r(n,e,t){return`firebase:${n}:${e}:${t}`}var Rr=class n{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;let{config:i,name:r}=this.auth;this.fullUserKey=_r(this.userKey,i.apiKey,r),this.fullPersistenceKey=_r("persistence",i.apiKey,r),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Sr(this.auth,{idToken:e}).catch(()=>{});return t?Bt._fromGetAccountInfoResponse(this.auth,t,e):null}return Bt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new n(gt(nc),e,s);let i=(await Promise.all(t.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u),r=i[0]||gt(nc),a=_r(s,e.config.apiKey,e.name),c=null;for(let u of t)try{let p=await u._get(a);if(p){let g;if(typeof p=="string"){let y=await Sr(e,{idToken:p}).catch(()=>{});if(!y)break;g=await Bt._fromGetAccountInfoResponse(e,y,p)}else g=Bt._fromJSON(e,p);u!==r&&(c=g),r=u;break}}catch{}let l=i.filter(u=>u._shouldAllowMigration);return!r._shouldAllowMigration||!l.length?new n(r,e,s):(r=l[0],c&&await r._set(a,c.toJSON()),await Promise.all(t.map(async u=>{if(u!==r)try{await u._remove(a)}catch{}})),new n(r,e,s))}};function tp(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(xp(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Tp(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Rp(e))return"Blackberry";if(Pp(e))return"Webos";if(Ap(e))return"Safari";if((e.includes("chrome/")||Sp(e))&&!e.includes("edge/"))return"Chrome";if(kp(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if(s?.length===2)return s[1]}return"Other"}function Tp(n=be()){return/firefox\//i.test(n)}function Ap(n=be()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Sp(n=be()){return/crios\//i.test(n)}function xp(n=be()){return/iemobile/i.test(n)}function kp(n=be()){return/android/i.test(n)}function Rp(n=be()){return/blackberry/i.test(n)}function Pp(n=be()){return/webos/i.test(n)}function wc(n=be()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function g_(n=be()){var e;return wc(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function y_(){return $h()&&document.documentMode===10}function Cp(n=be()){return wc(n)||kp(n)||Pp(n)||Rp(n)||/windows phone/i.test(n)||xp(n)}function $p(n,e=[]){let t;switch(n){case"Browser":t=tp(be());break;case"Worker":t=`${tp(be())}-${n}`;break;default:t=n}let s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Ft}/${s}`}var sc=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let s=r=>new Promise((a,c)=>{try{let l=e(r);a(l)}catch(l){c(l)}});s.onAbort=t,this.queue.push(s);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}};async function v_(n,e={}){return Re(n,"GET","/v2/passwordPolicy",we(n,e))}var __=6,ic=class{constructor(e){var t,s,i,r;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:__,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(r=e.forceUpgradeOnSignin)!==null&&r!==void 0?r:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,i,r,a,c;let l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(s=l.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsLowercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(r=l.containsUppercaseLetter)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(a=l.containsNumericCharacter)!==null&&a!==void 0?a:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){let s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}};var rc=class{constructor(e,t,s,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Pr(this),this.idTokenSubscription=new Pr(this),this.beforeStateQueue=new sc(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=yp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=gt(t)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted&&(this.persistenceManager=await Rr.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((r=this.currentUser)===null||r===void 0?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Sr(this,{idToken:e}),s=await Bt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Be(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}let s=await this.assertedPersistence.getCurrentUser(),i=s,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i?._redirectEventId,l=await this.tryRedirectSignIn(e);(!a||a===c)&&l?.user&&(i=l.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return H(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await xr(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=a_()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Be(this.app))return Promise.reject(on(this));let t=e?fe(e):null;return t&&H(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&H(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Be(this.app)?Promise.reject(on(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Be(this.app)?Promise.reject(on(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(gt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await v_(this),t=new ic(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ft("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await m_(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&gt(e)||this._popupRedirectResolver;H(t,this,"argument-error"),this.redirectPersistenceManager=await Rr.create(this,[gt(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,i){if(this._deleted)return()=>{};let r=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(H(c,this,"internal-error"),c.then(()=>{a||r(this.currentUser)}),typeof t=="function"){let l=e.addObserver(t,s,i);return()=>{a=!0,l()}}else{let l=e.addObserver(t);return()=>{a=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return H(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=$p(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Be(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&n_(`Error while retrieving App Check token: ${t.error}`),t?.token}};function mn(n){return fe(n)}var Pr=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Oh(t=>this.observer=t)}get next(){return H(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Wr={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function b_(n){Wr=n}function Np(n){return Wr.loadJS(n)}function w_(){return Wr.recaptchaEnterpriseScript}function E_(){return Wr.gapiScript}function Dp(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var ac=class{constructor(){this.enterprise=new oc}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},oc=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var I_="recaptcha-enterprise",Qs="NO_RECAPTCHA",Cr=class{constructor(e){this.type=I_,this.auth=mn(e)}async verify(e="verify",t=!1){async function s(r){if(!t){if(r.tenantId==null&&r._agentRecaptchaConfig!=null)return r._agentRecaptchaConfig.siteKey;if(r.tenantId!=null&&r._tenantRecaptchaConfigs[r.tenantId]!==void 0)return r._tenantRecaptchaConfigs[r.tenantId].siteKey}return new Promise(async(a,c)=>{bp(r,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let u=new Ar(l);return r.tenantId==null?r._agentRecaptchaConfig=u:r._tenantRecaptchaConfigs[r.tenantId]=u,a(u.siteKey)}}).catch(l=>{c(l)})})}function i(r,a,c){let l=window.grecaptcha;Xh(l)?l.enterprise.ready(()=>{l.enterprise.execute(r,{action:e}).then(u=>{a(u)}).catch(()=>{a(Qs)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new ac().execute("siteKey",{action:"verify"}):new Promise((r,a)=>{s(this.auth).then(c=>{if(!t&&Xh(window.grecaptcha))i(c,r,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let l=w_();l.length!==0&&(l+=c),Np(l).then(()=>{i(c,r,a)}).catch(u=>{a(u)})}}).catch(c=>{a(c)})})}};async function Hs(n,e,t,s=!1,i=!1){let r=new Cr(n),a;if(i)a=Qs;else try{a=await r.verify(t)}catch{a=await r.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let l=c.phoneEnrollmentInfo.phoneNumber,u=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return s?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Js(n,e,t,s,i){var r,a;if(i==="EMAIL_PASSWORD_PROVIDER")if(!((r=n._getRecaptchaConfig())===null||r===void 0)&&r.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await Hs(n,e,t,t==="getOobCode");return s(n,c)}else return s(n,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let l=await Hs(n,e,t,t==="getOobCode");return s(n,l)}else return Promise.reject(c)});else if(i==="PHONE_PROVIDER")if(!((a=n._getRecaptchaConfig())===null||a===void 0)&&a.isProviderEnabled("PHONE_PROVIDER")){let c=await Hs(n,e,t);return s(n,c).catch(async l=>{var u;if(((u=n._getRecaptchaConfig())===null||u===void 0?void 0:u.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(l.code==="auth/missing-recaptcha-token"||l.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let p=await Hs(n,e,t,!1,!0);return s(n,p)}return Promise.reject(l)})}else{let c=await Hs(n,e,t,!1,!0);return s(n,c)}else return Promise.reject(i+" provider is not supported.")}async function T_(n){let e=mn(n),t=await bp(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),s=new Ar(t);e.tenantId==null?e._agentRecaptchaConfig=s:e._tenantRecaptchaConfigs[e.tenantId]=s,s.isAnyProviderEnabled()&&new Cr(e).verify()}function Lp(n,e){let t=qs(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),r=t.getOptions();if(nt(r,e??{}))return i;Ge(i,"already-initialized")}return t.initialize({options:e})}function A_(n,e){let t=e?.persistence||[],s=(Array.isArray(t)?t:[t]).map(gt);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e?.popupRedirectResolver)}function Op(n,e,t){let s=mn(n);H(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");let i=!!t?.disableWarnings,r=Vp(e),{host:a,port:c}=S_(e),l=c===null?"":`:${c}`,u={url:`${r}//${a}${l}/`},p=Object.freeze({host:a,port:c,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){H(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),H(nt(u,s.config.emulator)&&nt(p,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=u,s.emulatorConfig=p,s.settings.appVerificationDisabledForTesting=!0,Lt(a)?(ur(`${r}//${a}${l}`),dr("Auth",!0)):i||x_()}function Vp(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function S_(n){let e=Vp(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let s=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){let r=i[1];return{host:r,port:np(s.substr(r.length+1))}}else{let[r,a]=s.split(":");return{host:r,port:np(a)}}}function np(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function x_(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var ln=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return it("not implemented")}_getIdTokenResponse(e){return it("not implemented")}_linkToIdToken(e,t){return it("not implemented")}_getReauthenticationResolver(e){return it("not implemented")}};async function k_(n,e){return Re(n,"POST","/v1/accounts:signUp",e)}async function R_(n,e){return fn(n,"POST","/v1/accounts:signInWithPassword",we(n,e))}async function P_(n,e){return fn(n,"POST","/v1/accounts:signInWithEmailLink",we(n,e))}async function C_(n,e){return fn(n,"POST","/v1/accounts:signInWithEmailLink",we(n,e))}var Zs=class n extends ln{constructor(e,t,s,i=null){super("password",s),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new n(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Js(e,t,"signInWithPassword",R_,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return P_(e,{email:this._email,oobCode:this._password});default:Ge(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Js(e,s,"signUpPassword",k_,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return C_(e,{idToken:t,email:this._email,oobCode:this._password});default:Ge(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function zn(n,e){return fn(n,"POST","/v1/accounts:signInWithIdp",we(n,e))}var $_="http://localhost",un=class n extends ln{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Ge("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i}=t,r=gr(t,["providerId","signInMethod"]);if(!s||!i)return null;let a=new n(s,i);return a.idToken=r.idToken||void 0,a.accessToken=r.accessToken||void 0,a.secret=r.secret,a.nonce=r.nonce,a.pendingToken=r.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return zn(e,t)}_linkToIdToken(e,t){let s=this.buildRequest();return s.idToken=t,zn(e,s)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,zn(e,t)}buildRequest(){let e={requestUri:$_,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Un(t)}return e}};async function sp(n,e){return Re(n,"POST","/v1/accounts:sendVerificationCode",we(n,e))}async function N_(n,e){return fn(n,"POST","/v1/accounts:signInWithPhoneNumber",we(n,e))}async function D_(n,e){let t=await fn(n,"POST","/v1/accounts:signInWithPhoneNumber",we(n,e));if(t.temporaryProof)throw Gs(n,"account-exists-with-different-credential",t);return t}var L_={USER_NOT_FOUND:"user-not-found"};async function O_(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return fn(n,"POST","/v1/accounts:signInWithPhoneNumber",we(n,t),L_)}var ei=class n extends ln{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return N_(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return D_(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return O_(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:s,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:s,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:s,phoneNumber:i,temporaryProof:r}=e;return!s&&!t&&!i&&!r?null:new n({verificationId:t,verificationCode:s,phoneNumber:i,temporaryProof:r})}};function V_(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function M_(n){let e=Bn(jn(n)).link,t=e?Bn(jn(e)).deep_link_id:null,s=Bn(jn(n)).deep_link_id;return(s?Bn(jn(s)).link:null)||s||t||e||n}var $r=class n{constructor(e){var t,s,i,r,a,c;let l=Bn(jn(e)),u=(t=l.apiKey)!==null&&t!==void 0?t:null,p=(s=l.oobCode)!==null&&s!==void 0?s:null,g=V_((i=l.mode)!==null&&i!==void 0?i:null);H(u&&p&&g,"argument-error"),this.apiKey=u,this.operation=g,this.code=p,this.continueUrl=(r=l.continueUrl)!==null&&r!==void 0?r:null,this.languageCode=(a=l.lang)!==null&&a!==void 0?a:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=M_(e);try{return new n(t)}catch{return null}}};var qn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Zs._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let s=$r.parseLink(t);return H(s,"argument-error"),Zs._fromEmailAndCode(e,s.code,s.tenantId)}};qn.PROVIDER_ID="password";qn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";qn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var ti=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var dn=class extends ti{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var ni=class n extends dn{constructor(){super("facebook.com")}static credential(e){return un._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};ni.FACEBOOK_SIGN_IN_METHOD="facebook.com";ni.PROVIDER_ID="facebook.com";var hn=class n extends dn{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return un._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return n.credential(t,s)}catch{return null}}};hn.GOOGLE_SIGN_IN_METHOD="google.com";hn.PROVIDER_ID="google.com";var si=class n extends dn{constructor(){super("github.com")}static credential(e){return un._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};si.GITHUB_SIGN_IN_METHOD="github.com";si.PROVIDER_ID="github.com";var ii=class n extends dn{constructor(){super("twitter.com")}static credential(e,t){return un._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return n.credential(t,s)}catch{return null}}};ii.TWITTER_SIGN_IN_METHOD="twitter.com";ii.PROVIDER_ID="twitter.com";var ri=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,i=!1){let r=await Bt._fromIdTokenResponse(e,s,i),a=ip(s);return new n({user:r,providerId:a,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);let i=ip(s);return new n({user:e,providerId:i,_tokenResponse:s,operationType:t})}};function ip(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var cc=class n extends Ue{constructor(e,t,s,i){var r;super(t.code,t.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(r=e.tenantId)!==null&&r!==void 0?r:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,i){return new n(e,t,s,i)}};function Mp(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?cc._fromErrorAndOperation(n,r,e,s):r})}async function F_(n,e,t=!1){let s=await Ys(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return ri._forOperation(n,"link",s)}async function U_(n,e,t=!1){let{auth:s}=n;if(Be(s.app))return Promise.reject(on(s));let i="reauthenticate";try{let r=await Ys(n,Mp(s,i,e,n),t);H(r.idToken,s,"internal-error");let a=bc(r.idToken);H(a,s,"internal-error");let{sub:c}=a;return H(n.uid===c,s,"user-mismatch"),ri._forOperation(n,i,r)}catch(r){throw r?.code==="auth/user-not-found"&&Ge(s,"user-mismatch"),r}}async function B_(n,e,t=!1){if(Be(n.app))return Promise.reject(on(n));let s="signIn",i=await Mp(n,s,e),r=await ri._fromIdTokenResponse(n,s,i);return t||await n._updateCurrentUser(r.user),r}function Fp(n,e,t,s){return fe(n).onIdTokenChanged(e,t,s)}function Up(n,e,t){return fe(n).beforeAuthStateChanged(e,t)}function Ec(n,e,t,s){return fe(n).onAuthStateChanged(e,t,s)}function Ic(n){return fe(n).signOut()}function rp(n,e){return Re(n,"POST","/v2/accounts/mfaEnrollment:start",we(n,e))}function j_(n,e){return Re(n,"POST","/v2/accounts/mfaEnrollment:finalize",we(n,e))}function z_(n,e){return Re(n,"POST","/v2/accounts/mfaEnrollment:start",we(n,e))}function q_(n,e){return Re(n,"POST","/v2/accounts/mfaEnrollment:finalize",we(n,e))}var Nr="__sak";var Dr=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Nr,"1"),this.storage.removeItem(Nr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var H_=1e3,G_=10,Lr=class extends Dr{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Cp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let s=this.storage.getItem(t),i=this.localCache[t];s!==i&&e(t,i,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,l)=>{this.notifyListeners(a,l)});return}let s=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(s);!t&&this.localCache[s]===a||this.notifyListeners(s,a)},r=this.storage.getItem(s);y_()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,G_):i()}notifyListeners(e,t){this.localCache[e]=t;let s=this.listeners[e];if(s)for(let i of Array.from(s))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},H_)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Lr.type="LOCAL";var Bp=Lr;var K_=1e3;function Qo(n){var e,t;let s=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),i=RegExp(`${s}=([^;]+)`);return(t=(e=document.cookie.match(i))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function Jo(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var lc=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Jo(e);if(window.cookieStore){let s=await window.cookieStore.get(t);return s?.value}return Qo(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let s=Jo(e);document.cookie=`${s}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let s=Jo(e);if(window.cookieStore){let c=(u=>{let p=u.changed.find(y=>y.name===s);p&&t(p.value),u.deleted.find(y=>y.name===s)&&t(null)}),l=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,l),window.cookieStore.addEventListener("change",c)}let i=Qo(s),r=setInterval(()=>{let c=Qo(s);c!==i&&(t(c),i=c)},K_),a=()=>clearInterval(r);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let s=this.listenerUnsubscribes.get(t);s&&(s(),this.listenerUnsubscribes.delete(t))}};lc.type="COOKIE";var Or=class extends Dr{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Or.type="SESSION";var Tc=Or;function W_(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Vr=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let s=new n(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:s,eventType:i,data:r}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:i});let c=Array.from(a).map(async u=>u(t.origin,r)),l=await W_(c);t.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Vr.receivers=[];function Ac(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}var uc=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,a;return new Promise((c,l)=>{let u=Ac("",20);i.port1.start();let p=setTimeout(()=>{l(new Error("unsupported_event"))},s);a={messageChannel:i,onMessage(g){let y=g;if(y.data.eventId===u)switch(y.data.status){case"ack":clearTimeout(p),r=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),c(y.data.response);break;default:clearTimeout(p),clearTimeout(r),l(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:u,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function rt(){return window}function Q_(n){rt().location.href=n}function jp(){return typeof rt().WorkerGlobalScope<"u"&&typeof rt().importScripts=="function"}async function J_(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Y_(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function X_(){return jp()?self:null}var zp="firebaseLocalStorageDb",Z_=1,Mr="firebaseLocalStorage",qp="fbase_key",pn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Qr(n,e){return n.transaction([Mr],e?"readwrite":"readonly").objectStore(Mr)}function eb(){let n=indexedDB.deleteDatabase(zp);return new pn(n).toPromise()}function dc(){let n=indexedDB.open(zp,Z_);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let s=n.result;try{s.createObjectStore(Mr,{keyPath:qp})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let s=n.result;s.objectStoreNames.contains(Mr)?e(s):(s.close(),await eb(),e(await dc()))})})}async function ap(n,e,t){let s=Qr(n,!0).put({[qp]:e,value:t});return new pn(s).toPromise()}async function tb(n,e){let t=Qr(n,!1).get(e),s=await new pn(t).toPromise();return s===void 0?null:s.value}function op(n,e){let t=Qr(n,!0).delete(e);return new pn(t).toPromise()}var nb=800,sb=3,Fr=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await dc(),this.db)}async _withRetries(e){let t=0;for(;;)try{let s=await this._openDb();return await e(s)}catch(s){if(t++>sb)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return jp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Vr._getInstance(X_()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await J_(),!this.activeServiceWorker)return;this.sender=new uc(this.activeServiceWorker);let s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Y_()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await dc();return await ap(e,Nr,"1"),await op(e,Nr),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>ap(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(s=>tb(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>op(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let r=Qr(i,!1).getAll();return new pn(r).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],s=new Set;if(e.length!==0)for(let{fbase_key:i,value:r}of e)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(r)&&(this.notifyListeners(i,r),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let s=this.listeners[e];if(s)for(let i of Array.from(s))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),nb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Fr.type="LOCAL";var Hp=Fr;function cp(n,e){return Re(n,"POST","/v2/accounts/mfaSignIn:start",we(n,e))}function ib(n,e){return Re(n,"POST","/v2/accounts/mfaSignIn:finalize",we(n,e))}function rb(n,e){return Re(n,"POST","/v2/accounts/mfaSignIn:finalize",we(n,e))}var d0=Dp("rcb"),h0=new cn(3e4,6e4);var br="recaptcha";async function ab(n,e,t){var s;if(!n._getRecaptchaConfig())try{await T_(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let r=i.session;if("phoneNumber"in i){H(r.type==="enroll",n,"internal-error");let a={idToken:r.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Js(n,a,"mfaSmsEnrollment",async(p,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===Qs){H(t?.type===br,p,"argument-error");let y=await Yo(p,g,t);return rp(p,y)}return rp(p,g)},"PHONE_PROVIDER").catch(p=>Promise.reject(p))).phoneSessionInfo.sessionInfo}else{H(r.type==="signin",n,"internal-error");let a=((s=i.multiFactorHint)===null||s===void 0?void 0:s.uid)||i.multiFactorUid;H(a,n,"missing-multi-factor-info");let c={mfaPendingCredential:r.credential,mfaEnrollmentId:a,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Js(n,c,"mfaSmsSignIn",async(g,y)=>{if(y.phoneSignInInfo.captchaResponse===Qs){H(t?.type===br,g,"argument-error");let _=await Yo(g,y,t);return cp(g,_)}return cp(g,y)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let r={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Js(n,r,"sendVerificationCode",async(u,p)=>{if(p.captchaResponse===Qs){H(t?.type===br,u,"argument-error");let g=await Yo(u,p,t);return sp(u,g)}return sp(u,p)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Yo(n,e,t){H(t.type===br,n,"argument-error");let s=await t.verify();H(typeof s=="string",n,"argument-error");let i=Object.assign({},e);if("phoneEnrollmentInfo"in i){let r=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,l=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:r,recaptchaToken:s,captchaResponse:a,clientType:c,recaptchaVersion:l}}),i}else if("phoneSignInInfo"in i){let r=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:s,captchaResponse:r,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:s}),i}var ai=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=mn(e)}verifyPhoneNumber(e,t){return ab(this.auth,e,fe(t))}static credential(e,t){return ei._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:s}=e;return t&&s?ei._fromTokenResponse(t,s):null}};ai.PROVIDER_ID="phone";ai.PHONE_SIGN_IN_METHOD="phone";function Gp(n,e){return e?gt(e):(H(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}var oi=class extends ln{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return zn(e,this._buildIdpRequest())}_linkToIdToken(e,t){return zn(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return zn(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function ob(n){return B_(n.auth,new oi(n),n.bypassAuthState)}function cb(n){let{auth:e,user:t}=n;return H(t,e,"internal-error"),U_(t,new oi(n),n.bypassAuthState)}async function lb(n){let{auth:e,user:t}=n;return H(t,e,"internal-error"),F_(t,new oi(n),n.bypassAuthState)}var Ur=class{constructor(e,t,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:s,postBody:i,tenantId:r,error:a,type:c}=e;if(a){this.reject(a);return}let l={auth:this.auth,requestUri:t,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return ob;case"linkViaPopup":case"linkViaRedirect":return lb;case"reauthViaPopup":case"reauthViaRedirect":return cb;default:Ge(this.auth,"internal-error")}}resolve(e){yt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){yt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var ub=new cn(2e3,1e4);async function Sc(n,e,t){if(Be(n.app))return Promise.reject(Ye(n,"operation-not-supported-in-this-environment"));let s=mn(n);s_(n,e,ti);let i=Gp(s,t);return new Br(s,"signInViaPopup",e,i).executeNotNull()}var Br=class n extends Ur{constructor(e,t,s,i,r){super(e,t,i,r),this.provider=s,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return H(e,this.auth,"internal-error"),e}async onExecution(){yt(this.filter.length===1,"Popup operations only handle one event");let e=Ac();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Ye(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Ye(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ye(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,ub.get())};e()}};Br.currentPopupAction=null;var db="pendingRedirect",wr=new Map,hc=class extends Ur{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=wr.get(this.auth._key());if(!e){try{let s=await hb(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}wr.set(this.auth._key(),e)}return this.bypassAuthState||wr.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function hb(n,e){let t=mb(e),s=fb(n);if(!await s._isAvailable())return!1;let i=await s._get(t)==="true";return await s._remove(t),i}function pb(n,e){wr.set(n._key(),e)}function fb(n){return gt(n._redirectPersistence)}function mb(n){return _r(db,n.config.apiKey,n.name)}async function gb(n,e,t=!1){if(Be(n.app))return Promise.reject(on(n));let s=mn(n),i=Gp(s,e),a=await new hc(s,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await s._persistUserIfCurrent(a.user),await s._setRedirectUser(null,e)),a}var yb=600*1e3,pc=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!vb(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!Kp(e)){let i=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(Ye(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=yb&&this.cachedEventUids.clear(),this.cachedEventUids.has(lp(e))}saveEventToCache(e){this.cachedEventUids.add(lp(e)),this.lastProcessedEventTime=Date.now()}};function lp(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function Kp({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function vb(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Kp(n);default:return!1}}async function _b(n,e={}){return Re(n,"GET","/v1/projects",e)}var bb=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,wb=/^https?/;async function Eb(n){if(n.config.emulator)return;let{authorizedDomains:e}=await _b(n);for(let t of e)try{if(Ib(t))return}catch{}Ge(n,"unauthorized-domain")}function Ib(n){let e=Zo(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){let a=new URL(n);return a.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===s}if(!wb.test(t))return!1;if(bb.test(n))return s===n;let i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}var Tb=new cn(3e4,6e4);function up(){let n=rt().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function Ab(n){return new Promise((e,t)=>{var s,i,r;function a(){up(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{up(),t(Ye(n,"network-request-failed"))},timeout:Tb.get()})}if(!((i=(s=rt().gapi)===null||s===void 0?void 0:s.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((r=rt().gapi)===null||r===void 0)&&r.load)a();else{let c=Dp("iframefcb");return rt()[c]=()=>{gapi.load?a():t(Ye(n,"network-request-failed"))},Np(`${E_()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw Er=null,e})}var Er=null;function Sb(n){return Er=Er||Ab(n),Er}var xb=new cn(5e3,15e3),kb="__/auth/iframe",Rb="emulator/auth/iframe",Pb={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Cb=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function $b(n){let e=n.config;H(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?_c(e,Rb):`https://${n.config.authDomain}/${kb}`,s={apiKey:e.apiKey,appName:n.name,v:Ft},i=Cb.get(n.config.apiHost);i&&(s.eid=i);let r=n._getFrameworks();return r.length&&(s.fw=r.join(",")),`${t}?${Un(s).slice(1)}`}async function Nb(n){let e=await Sb(n),t=rt().gapi;return H(t,n,"internal-error"),e.open({where:document.body,url:$b(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Pb,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});let a=Ye(n,"network-request-failed"),c=rt().setTimeout(()=>{r(a)},xb.get());function l(){rt().clearTimeout(c),i(s)}s.ping(l).then(l,()=>{r(a)})}))}var Db={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Lb=500,Ob=600,Vb="_blank",Mb="http://localhost",jr=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function Fb(n,e,t,s=Lb,i=Ob){let r=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-s)/2,0).toString(),c="",l=Object.assign(Object.assign({},Db),{width:s.toString(),height:i.toString(),top:r,left:a}),u=be().toLowerCase();t&&(c=Sp(u)?Vb:t),Tp(u)&&(e=e||Mb,l.scrollbars="yes");let p=Object.entries(l).reduce((y,[_,$])=>`${y}${_}=${$},`,"");if(g_(u)&&c!=="_self")return Ub(e||"",c),new jr(null);let g=window.open(e||"",c,p);H(g,n,"popup-blocked");try{g.focus()}catch{}return new jr(g)}function Ub(n,e){let t=document.createElement("a");t.href=n,t.target=e;let s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}var Bb="__/auth/handler",jb="emulator/auth/handler",zb=encodeURIComponent("fac");async function dp(n,e,t,s,i,r){H(n.config.authDomain,n,"auth-domain-config-required"),H(n.config.apiKey,n,"invalid-api-key");let a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:Ft,eventId:i};if(e instanceof ti){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",Lh(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[p,g]of Object.entries(r||{}))a[p]=g}if(e instanceof dn){let p=e.getScopes().filter(g=>g!=="");p.length>0&&(a.scopes=p.join(","))}n.tenantId&&(a.tid=n.tenantId);let c=a;for(let p of Object.keys(c))c[p]===void 0&&delete c[p];let l=await n._getAppCheckToken(),u=l?`#${zb}=${encodeURIComponent(l)}`:"";return`${qb(n)}?${Un(c).slice(1)}${u}`}function qb({config:n}){return n.emulator?_c(n,jb):`https://${n.authDomain}/${Bb}`}var Xo="webStorageSupport",fc=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Tc,this._completeRedirectFn=gb,this._overrideRedirectResult=pb}async _openPopup(e,t,s,i){var r;yt((r=this.eventManagers[e._key()])===null||r===void 0?void 0:r.manager,"_initialize() not called before _openPopup()");let a=await dp(e,t,s,Zo(),i);return Fb(e,a,Ac())}async _openRedirect(e,t,s,i){await this._originValidation(e);let r=await dp(e,t,s,Zo(),i);return Q_(r),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:i,promise:r}=this.eventManagers[t];return i?Promise.resolve(i):(yt(r,"If manager is not set, promise should be"),r)}let s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){let t=await Nb(e),s=new pc(e);return t.register("authEvent",i=>(H(i?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Xo,{type:Xo},i=>{var r;let a=(r=i?.[0])===null||r===void 0?void 0:r[Xo];a!==void 0&&t(!!a),Ge(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Eb(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Cp()||Ap()||wc()}},Wp=fc,zr=class{constructor(e){this.factorId=e}_process(e,t,s){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,s);case"signin":return this._finalizeSignIn(e,t.credential);default:return it("unexpected MultiFactorSessionType")}}},mc=class n extends zr{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,s){return j_(e,{idToken:t,displayName:s,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return ib(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},qr=class{constructor(){}static assertion(e){return mc._fromCredential(e)}};qr.FACTOR_ID="phone";var Hr=class{static assertionForEnrollment(e,t){return Gr._fromSecret(e,t)}static assertionForSignIn(e,t){return Gr._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let s=e;H(typeof((t=s.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let i=await z_(s.user.auth,{idToken:s.credential,totpEnrollmentInfo:{}});return Kr._fromStartTotpMfaEnrollmentResponse(i,s.user.auth)}};Hr.FACTOR_ID="totp";var Gr=class n extends zr{constructor(e,t,s){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=s}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,s){return H(typeof this.secret<"u",e,"argument-error"),q_(e,{idToken:t,displayName:s,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){H(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let s={verificationCode:this.otp};return rb(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:s})}},Kr=class n{constructor(e,t,s,i,r,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=s,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=r}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var s;let i=!1;return(yr(e)||yr(t))&&(i=!0),i&&(yr(e)&&(e=((s=this.auth.currentUser)===null||s===void 0?void 0:s.email)||"unknownuser"),yr(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function yr(n){return typeof n>"u"||n?.length===0}var hp="@firebase/auth",pp="1.10.8";var gc=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){H(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function Hb(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Gb(n){Mt(new He("auth",(e,{options:t})=>{let s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=s.options;H(a&&!a.includes(":"),"invalid-api-key",{appName:s.name});let l={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:$p(n)},u=new rc(s,i,r,l);return A_(u,t),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),Mt(new He("auth-internal",e=>{let t=mn(e.getProvider("auth").getImmediate());return(s=>new gc(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Je(hp,pp,Hb(n)),Je(hp,pp,"esm2017")}var Kb=300,Wb=Co("authIdTokenMaxAge")||Kb,fp=null,Qb=n=>async e=>{let t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>Wb)return;let i=t?.token;fp!==i&&(fp=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function xc(n=mr()){let e=qs(n,"auth");if(e.isInitialized())return e.getImmediate();let t=Lp(n,{popupRedirectResolver:Wp,persistence:[Hp,Bp,Tc]}),s=Co("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){let r=new URL(s,location.origin);if(location.origin===r.origin){let a=Qb(r.toString());Up(t,a,()=>a(t.currentUser)),Fp(t,c=>a(c))}}let i=Ro("auth");return i&&Op(t,`http://${i}`),t}function Jb(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}b_({loadJS(n){return new Promise((e,t)=>{let s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=i=>{let r=Ye("internal-error");r.customData=i,t(r)},s.type="text/javascript",s.charset="UTF-8",Jb().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Gb("Browser");var Qp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Jp={};var vt,kc;(function(){var n;function e(T,b){function E(){}E.prototype=b.prototype,T.D=b.prototype,T.prototype=new E,T.prototype.constructor=T,T.C=function(A,x,C){for(var I=Array(arguments.length-2),pe=2;pe<arguments.length;pe++)I[pe-2]=arguments[pe];return b.prototype[x].apply(A,I)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(T,b,E){E||(E=0);var A=Array(16);if(typeof b=="string")for(var x=0;16>x;++x)A[x]=b.charCodeAt(E++)|b.charCodeAt(E++)<<8|b.charCodeAt(E++)<<16|b.charCodeAt(E++)<<24;else for(x=0;16>x;++x)A[x]=b[E++]|b[E++]<<8|b[E++]<<16|b[E++]<<24;b=T.g[0],E=T.g[1],x=T.g[2];var C=T.g[3],I=b+(C^E&(x^C))+A[0]+3614090360&4294967295;b=E+(I<<7&4294967295|I>>>25),I=C+(x^b&(E^x))+A[1]+3905402710&4294967295,C=b+(I<<12&4294967295|I>>>20),I=x+(E^C&(b^E))+A[2]+606105819&4294967295,x=C+(I<<17&4294967295|I>>>15),I=E+(b^x&(C^b))+A[3]+3250441966&4294967295,E=x+(I<<22&4294967295|I>>>10),I=b+(C^E&(x^C))+A[4]+4118548399&4294967295,b=E+(I<<7&4294967295|I>>>25),I=C+(x^b&(E^x))+A[5]+1200080426&4294967295,C=b+(I<<12&4294967295|I>>>20),I=x+(E^C&(b^E))+A[6]+2821735955&4294967295,x=C+(I<<17&4294967295|I>>>15),I=E+(b^x&(C^b))+A[7]+4249261313&4294967295,E=x+(I<<22&4294967295|I>>>10),I=b+(C^E&(x^C))+A[8]+1770035416&4294967295,b=E+(I<<7&4294967295|I>>>25),I=C+(x^b&(E^x))+A[9]+2336552879&4294967295,C=b+(I<<12&4294967295|I>>>20),I=x+(E^C&(b^E))+A[10]+4294925233&4294967295,x=C+(I<<17&4294967295|I>>>15),I=E+(b^x&(C^b))+A[11]+2304563134&4294967295,E=x+(I<<22&4294967295|I>>>10),I=b+(C^E&(x^C))+A[12]+1804603682&4294967295,b=E+(I<<7&4294967295|I>>>25),I=C+(x^b&(E^x))+A[13]+4254626195&4294967295,C=b+(I<<12&4294967295|I>>>20),I=x+(E^C&(b^E))+A[14]+2792965006&4294967295,x=C+(I<<17&4294967295|I>>>15),I=E+(b^x&(C^b))+A[15]+1236535329&4294967295,E=x+(I<<22&4294967295|I>>>10),I=b+(x^C&(E^x))+A[1]+4129170786&4294967295,b=E+(I<<5&4294967295|I>>>27),I=C+(E^x&(b^E))+A[6]+3225465664&4294967295,C=b+(I<<9&4294967295|I>>>23),I=x+(b^E&(C^b))+A[11]+643717713&4294967295,x=C+(I<<14&4294967295|I>>>18),I=E+(C^b&(x^C))+A[0]+3921069994&4294967295,E=x+(I<<20&4294967295|I>>>12),I=b+(x^C&(E^x))+A[5]+3593408605&4294967295,b=E+(I<<5&4294967295|I>>>27),I=C+(E^x&(b^E))+A[10]+38016083&4294967295,C=b+(I<<9&4294967295|I>>>23),I=x+(b^E&(C^b))+A[15]+3634488961&4294967295,x=C+(I<<14&4294967295|I>>>18),I=E+(C^b&(x^C))+A[4]+3889429448&4294967295,E=x+(I<<20&4294967295|I>>>12),I=b+(x^C&(E^x))+A[9]+568446438&4294967295,b=E+(I<<5&4294967295|I>>>27),I=C+(E^x&(b^E))+A[14]+3275163606&4294967295,C=b+(I<<9&4294967295|I>>>23),I=x+(b^E&(C^b))+A[3]+4107603335&4294967295,x=C+(I<<14&4294967295|I>>>18),I=E+(C^b&(x^C))+A[8]+1163531501&4294967295,E=x+(I<<20&4294967295|I>>>12),I=b+(x^C&(E^x))+A[13]+2850285829&4294967295,b=E+(I<<5&4294967295|I>>>27),I=C+(E^x&(b^E))+A[2]+4243563512&4294967295,C=b+(I<<9&4294967295|I>>>23),I=x+(b^E&(C^b))+A[7]+1735328473&4294967295,x=C+(I<<14&4294967295|I>>>18),I=E+(C^b&(x^C))+A[12]+2368359562&4294967295,E=x+(I<<20&4294967295|I>>>12),I=b+(E^x^C)+A[5]+4294588738&4294967295,b=E+(I<<4&4294967295|I>>>28),I=C+(b^E^x)+A[8]+2272392833&4294967295,C=b+(I<<11&4294967295|I>>>21),I=x+(C^b^E)+A[11]+1839030562&4294967295,x=C+(I<<16&4294967295|I>>>16),I=E+(x^C^b)+A[14]+4259657740&4294967295,E=x+(I<<23&4294967295|I>>>9),I=b+(E^x^C)+A[1]+2763975236&4294967295,b=E+(I<<4&4294967295|I>>>28),I=C+(b^E^x)+A[4]+1272893353&4294967295,C=b+(I<<11&4294967295|I>>>21),I=x+(C^b^E)+A[7]+4139469664&4294967295,x=C+(I<<16&4294967295|I>>>16),I=E+(x^C^b)+A[10]+3200236656&4294967295,E=x+(I<<23&4294967295|I>>>9),I=b+(E^x^C)+A[13]+681279174&4294967295,b=E+(I<<4&4294967295|I>>>28),I=C+(b^E^x)+A[0]+3936430074&4294967295,C=b+(I<<11&4294967295|I>>>21),I=x+(C^b^E)+A[3]+3572445317&4294967295,x=C+(I<<16&4294967295|I>>>16),I=E+(x^C^b)+A[6]+76029189&4294967295,E=x+(I<<23&4294967295|I>>>9),I=b+(E^x^C)+A[9]+3654602809&4294967295,b=E+(I<<4&4294967295|I>>>28),I=C+(b^E^x)+A[12]+3873151461&4294967295,C=b+(I<<11&4294967295|I>>>21),I=x+(C^b^E)+A[15]+530742520&4294967295,x=C+(I<<16&4294967295|I>>>16),I=E+(x^C^b)+A[2]+3299628645&4294967295,E=x+(I<<23&4294967295|I>>>9),I=b+(x^(E|~C))+A[0]+4096336452&4294967295,b=E+(I<<6&4294967295|I>>>26),I=C+(E^(b|~x))+A[7]+1126891415&4294967295,C=b+(I<<10&4294967295|I>>>22),I=x+(b^(C|~E))+A[14]+2878612391&4294967295,x=C+(I<<15&4294967295|I>>>17),I=E+(C^(x|~b))+A[5]+4237533241&4294967295,E=x+(I<<21&4294967295|I>>>11),I=b+(x^(E|~C))+A[12]+1700485571&4294967295,b=E+(I<<6&4294967295|I>>>26),I=C+(E^(b|~x))+A[3]+2399980690&4294967295,C=b+(I<<10&4294967295|I>>>22),I=x+(b^(C|~E))+A[10]+4293915773&4294967295,x=C+(I<<15&4294967295|I>>>17),I=E+(C^(x|~b))+A[1]+2240044497&4294967295,E=x+(I<<21&4294967295|I>>>11),I=b+(x^(E|~C))+A[8]+1873313359&4294967295,b=E+(I<<6&4294967295|I>>>26),I=C+(E^(b|~x))+A[15]+4264355552&4294967295,C=b+(I<<10&4294967295|I>>>22),I=x+(b^(C|~E))+A[6]+2734768916&4294967295,x=C+(I<<15&4294967295|I>>>17),I=E+(C^(x|~b))+A[13]+1309151649&4294967295,E=x+(I<<21&4294967295|I>>>11),I=b+(x^(E|~C))+A[4]+4149444226&4294967295,b=E+(I<<6&4294967295|I>>>26),I=C+(E^(b|~x))+A[11]+3174756917&4294967295,C=b+(I<<10&4294967295|I>>>22),I=x+(b^(C|~E))+A[2]+718787259&4294967295,x=C+(I<<15&4294967295|I>>>17),I=E+(C^(x|~b))+A[9]+3951481745&4294967295,T.g[0]=T.g[0]+b&4294967295,T.g[1]=T.g[1]+(x+(I<<21&4294967295|I>>>11))&4294967295,T.g[2]=T.g[2]+x&4294967295,T.g[3]=T.g[3]+C&4294967295}s.prototype.u=function(T,b){b===void 0&&(b=T.length);for(var E=b-this.blockSize,A=this.B,x=this.h,C=0;C<b;){if(x==0)for(;C<=E;)i(this,T,C),C+=this.blockSize;if(typeof T=="string"){for(;C<b;)if(A[x++]=T.charCodeAt(C++),x==this.blockSize){i(this,A),x=0;break}}else for(;C<b;)if(A[x++]=T[C++],x==this.blockSize){i(this,A),x=0;break}}this.h=x,this.o+=b},s.prototype.v=function(){var T=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);T[0]=128;for(var b=1;b<T.length-8;++b)T[b]=0;var E=8*this.o;for(b=T.length-8;b<T.length;++b)T[b]=E&255,E/=256;for(this.u(T),T=Array(16),b=E=0;4>b;++b)for(var A=0;32>A;A+=8)T[E++]=this.g[b]>>>A&255;return T};function r(T,b){var E=c;return Object.prototype.hasOwnProperty.call(E,T)?E[T]:E[T]=b(T)}function a(T,b){this.h=b;for(var E=[],A=!0,x=T.length-1;0<=x;x--){var C=T[x]|0;A&&C==b||(E[x]=C,A=!1)}this.g=E}var c={};function l(T){return-128<=T&&128>T?r(T,function(b){return new a([b|0],0>b?-1:0)}):new a([T|0],0>T?-1:0)}function u(T){if(isNaN(T)||!isFinite(T))return g;if(0>T)return k(u(-T));for(var b=[],E=1,A=0;T>=E;A++)b[A]=T/E|0,E*=4294967296;return new a(b,0)}function p(T,b){if(T.length==0)throw Error("number format error: empty string");if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(T.charAt(0)=="-")return k(p(T.substring(1),b));if(0<=T.indexOf("-"))throw Error('number format error: interior "-" character');for(var E=u(Math.pow(b,8)),A=g,x=0;x<T.length;x+=8){var C=Math.min(8,T.length-x),I=parseInt(T.substring(x,x+C),b);8>C?(C=u(Math.pow(b,C)),A=A.j(C).add(u(I))):(A=A.j(E),A=A.add(u(I)))}return A}var g=l(0),y=l(1),_=l(16777216);n=a.prototype,n.m=function(){if(w(this))return-k(this).m();for(var T=0,b=1,E=0;E<this.g.length;E++){var A=this.i(E);T+=(0<=A?A:4294967296+A)*b,b*=4294967296}return T},n.toString=function(T){if(T=T||10,2>T||36<T)throw Error("radix out of range: "+T);if($(this))return"0";if(w(this))return"-"+k(this).toString(T);for(var b=u(Math.pow(T,6)),E=this,A="";;){var x=R(E,b).g;E=D(E,x.j(b));var C=((0<E.g.length?E.g[0]:E.h)>>>0).toString(T);if(E=x,$(E))return C+A;for(;6>C.length;)C="0"+C;A=C+A}},n.i=function(T){return 0>T?0:T<this.g.length?this.g[T]:this.h};function $(T){if(T.h!=0)return!1;for(var b=0;b<T.g.length;b++)if(T.g[b]!=0)return!1;return!0}function w(T){return T.h==-1}n.l=function(T){return T=D(this,T),w(T)?-1:$(T)?0:1};function k(T){for(var b=T.g.length,E=[],A=0;A<b;A++)E[A]=~T.g[A];return new a(E,~T.h).add(y)}n.abs=function(){return w(this)?k(this):this},n.add=function(T){for(var b=Math.max(this.g.length,T.g.length),E=[],A=0,x=0;x<=b;x++){var C=A+(this.i(x)&65535)+(T.i(x)&65535),I=(C>>>16)+(this.i(x)>>>16)+(T.i(x)>>>16);A=I>>>16,C&=65535,I&=65535,E[x]=I<<16|C}return new a(E,E[E.length-1]&-2147483648?-1:0)};function D(T,b){return T.add(k(b))}n.j=function(T){if($(this)||$(T))return g;if(w(this))return w(T)?k(this).j(k(T)):k(k(this).j(T));if(w(T))return k(this.j(k(T)));if(0>this.l(_)&&0>T.l(_))return u(this.m()*T.m());for(var b=this.g.length+T.g.length,E=[],A=0;A<2*b;A++)E[A]=0;for(A=0;A<this.g.length;A++)for(var x=0;x<T.g.length;x++){var C=this.i(A)>>>16,I=this.i(A)&65535,pe=T.i(x)>>>16,Rt=T.i(x)&65535;E[2*A+2*x]+=I*Rt,L(E,2*A+2*x),E[2*A+2*x+1]+=C*Rt,L(E,2*A+2*x+1),E[2*A+2*x+1]+=I*pe,L(E,2*A+2*x+1),E[2*A+2*x+2]+=C*pe,L(E,2*A+2*x+2)}for(A=0;A<b;A++)E[A]=E[2*A+1]<<16|E[2*A];for(A=b;A<2*b;A++)E[A]=0;return new a(E,0)};function L(T,b){for(;(T[b]&65535)!=T[b];)T[b+1]+=T[b]>>>16,T[b]&=65535,b++}function S(T,b){this.g=T,this.h=b}function R(T,b){if($(b))throw Error("division by zero");if($(T))return new S(g,g);if(w(T))return b=R(k(T),b),new S(k(b.g),k(b.h));if(w(b))return b=R(T,k(b)),new S(k(b.g),b.h);if(30<T.g.length){if(w(T)||w(b))throw Error("slowDivide_ only works with positive integers.");for(var E=y,A=b;0>=A.l(T);)E=V(E),A=V(A);var x=F(E,1),C=F(A,1);for(A=F(A,2),E=F(E,2);!$(A);){var I=C.add(A);0>=I.l(T)&&(x=x.add(E),C=I),A=F(A,1),E=F(E,1)}return b=D(T,x.j(b)),new S(x,b)}for(x=g;0<=T.l(b);){for(E=Math.max(1,Math.floor(T.m()/b.m())),A=Math.ceil(Math.log(E)/Math.LN2),A=48>=A?1:Math.pow(2,A-48),C=u(E),I=C.j(b);w(I)||0<I.l(T);)E-=A,C=u(E),I=C.j(b);$(C)&&(C=y),x=x.add(C),T=D(T,I)}return new S(x,T)}n.A=function(T){return R(this,T).h},n.and=function(T){for(var b=Math.max(this.g.length,T.g.length),E=[],A=0;A<b;A++)E[A]=this.i(A)&T.i(A);return new a(E,this.h&T.h)},n.or=function(T){for(var b=Math.max(this.g.length,T.g.length),E=[],A=0;A<b;A++)E[A]=this.i(A)|T.i(A);return new a(E,this.h|T.h)},n.xor=function(T){for(var b=Math.max(this.g.length,T.g.length),E=[],A=0;A<b;A++)E[A]=this.i(A)^T.i(A);return new a(E,this.h^T.h)};function V(T){for(var b=T.g.length+1,E=[],A=0;A<b;A++)E[A]=T.i(A)<<1|T.i(A-1)>>>31;return new a(E,T.h)}function F(T,b){var E=b>>5;b%=32;for(var A=T.g.length-E,x=[],C=0;C<A;C++)x[C]=0<b?T.i(C+E)>>>b|T.i(C+E+1)<<32-b:T.i(C+E);return new a(x,T.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,kc=Jp.Md5=s,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=u,a.fromString=p,vt=Jp.Integer=a}).apply(typeof Qp<"u"?Qp:typeof self<"u"?self:typeof window<"u"?window:{});var Jr=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},_t={};var Rc,Yb,Hn,Pc,ci,Yr,Cc,$c,Nc;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,d,f){return o==Array.prototype||o==Object.prototype||(o[d]=f.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Jr=="object"&&Jr];for(var d=0;d<o.length;++d){var f=o[d];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var s=t(this);function i(o,d){if(d)e:{var f=s;o=o.split(".");for(var v=0;v<o.length-1;v++){var P=o[v];if(!(P in f))break e;f=f[P]}o=o[o.length-1],v=f[o],d=d(v),d!=v&&d!=null&&e(f,o,{configurable:!0,writable:!0,value:d})}}function r(o,d){o instanceof String&&(o+="");var f=0,v=!1,P={next:function(){if(!v&&f<o.length){var N=f++;return{value:d(N,o[N]),done:!1}}return v=!0,{done:!0,value:void 0}}};return P[Symbol.iterator]=function(){return P},P}i("Array.prototype.values",function(o){return o||function(){return r(this,function(d,f){return f})}});var a=a||{},c=this||self;function l(o){var d=typeof o;return d=d!="object"?d:o?Array.isArray(o)?"array":d:"null",d=="array"||d=="object"&&typeof o.length=="number"}function u(o){var d=typeof o;return d=="object"&&o!=null||d=="function"}function p(o,d,f){return o.call.apply(o.bind,arguments)}function g(o,d,f){if(!o)throw Error();if(2<arguments.length){var v=Array.prototype.slice.call(arguments,2);return function(){var P=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(P,v),o.apply(d,P)}}return function(){return o.apply(d,arguments)}}function y(o,d,f){return y=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:g,y.apply(null,arguments)}function _(o,d){var f=Array.prototype.slice.call(arguments,1);return function(){var v=f.slice();return v.push.apply(v,arguments),o.apply(this,v)}}function $(o,d){function f(){}f.prototype=d.prototype,o.aa=d.prototype,o.prototype=new f,o.prototype.constructor=o,o.Qb=function(v,P,N){for(var B=Array(arguments.length-2),re=2;re<arguments.length;re++)B[re-2]=arguments[re];return d.prototype[P].apply(v,B)}}function w(o){let d=o.length;if(0<d){let f=Array(d);for(let v=0;v<d;v++)f[v]=o[v];return f}return[]}function k(o,d){for(let f=1;f<arguments.length;f++){let v=arguments[f];if(l(v)){let P=o.length||0,N=v.length||0;o.length=P+N;for(let B=0;B<N;B++)o[P+B]=v[B]}else o.push(v)}}class D{constructor(d,f){this.i=d,this.j=f,this.h=0,this.g=null}get(){let d;return 0<this.h?(this.h--,d=this.g,this.g=d.next,d.next=null):d=this.i(),d}}function L(o){return/^[\s\xa0]*$/.test(o)}function S(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function R(o){return R[" "](o),o}R[" "]=function(){};var V=S().indexOf("Gecko")!=-1&&!(S().toLowerCase().indexOf("webkit")!=-1&&S().indexOf("Edge")==-1)&&!(S().indexOf("Trident")!=-1||S().indexOf("MSIE")!=-1)&&S().indexOf("Edge")==-1;function F(o,d,f){for(let v in o)d.call(f,o[v],v,o)}function T(o,d){for(let f in o)d.call(void 0,o[f],f,o)}function b(o){let d={};for(let f in o)d[f]=o[f];return d}let E="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function A(o,d){let f,v;for(let P=1;P<arguments.length;P++){v=arguments[P];for(f in v)o[f]=v[f];for(let N=0;N<E.length;N++)f=E[N],Object.prototype.hasOwnProperty.call(v,f)&&(o[f]=v[f])}}function x(o){var d=1;o=o.split(":");let f=[];for(;0<d&&o.length;)f.push(o.shift()),d--;return o.length&&f.push(o.join(":")),f}function C(o){c.setTimeout(()=>{throw o},0)}function I(){var o=Pt;let d=null;return o.g&&(d=o.g,o.g=o.g.next,o.g||(o.h=null),d.next=null),d}class pe{constructor(){this.h=this.g=null}add(d,f){let v=Rt.get();v.set(d,f),this.h?this.h.next=v:this.g=v,this.h=v}}var Rt=new D(()=>new _d,o=>o.reset());class _d{constructor(){this.next=this.g=this.h=null}set(d,f){this.h=d,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let qe,$e=!1,Pt=new pe,ji=()=>{let o=c.Promise.resolve(void 0);qe=()=>{o.then(Ct)}};var Ct=()=>{for(var o;o=I();){try{o.h.call(o.g)}catch(f){C(f)}var d=Rt;d.j(o),100>d.h&&(d.h++,o.next=d.g,d.g=o)}$e=!1};function Ne(){this.s=this.s,this.C=this.C}Ne.prototype.s=!1,Ne.prototype.ma=function(){this.s||(this.s=!0,this.N())},Ne.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function le(o,d){this.type=o,this.g=this.target=d,this.defaultPrevented=!1}le.prototype.h=function(){this.defaultPrevented=!0};var U=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,d=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let f=()=>{};c.addEventListener("test",f,d),c.removeEventListener("test",f,d)}catch{}return o})();function te(o,d){if(le.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var f=this.type=o.type,v=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=d,d=o.relatedTarget){if(V){e:{try{R(d.nodeName);var P=!0;break e}catch{}P=!1}P||(d=null)}}else f=="mouseover"?d=o.fromElement:f=="mouseout"&&(d=o.toElement);this.relatedTarget=d,v?(this.clientX=v.clientX!==void 0?v.clientX:v.pageX,this.clientY=v.clientY!==void 0?v.clientY:v.pageY,this.screenX=v.screenX||0,this.screenY=v.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:J[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&te.aa.h.call(this)}}$(te,le);var J={2:"touch",3:"pen",4:"mouse"};te.prototype.h=function(){te.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var De="closure_listenable_"+(1e6*Math.random()|0),en=0;function zi(o,d,f,v,P){this.listener=o,this.proxy=null,this.src=d,this.type=f,this.capture=!!v,this.ha=P,this.key=++en,this.da=this.fa=!1}function qi(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function Hi(o){this.src=o,this.g={},this.h=0}Hi.prototype.add=function(o,d,f,v,P){var N=o.toString();o=this.g[N],o||(o=this.g[N]=[],this.h++);var B=no(o,d,v,P);return-1<B?(d=o[B],f||(d.fa=!1)):(d=new zi(d,this.src,N,!!v,P),d.fa=f,o.push(d)),d};function to(o,d){var f=d.type;if(f in o.g){var v=o.g[f],P=Array.prototype.indexOf.call(v,d,void 0),N;(N=0<=P)&&Array.prototype.splice.call(v,P,1),N&&(qi(d),o.g[f].length==0&&(delete o.g[f],o.h--))}}function no(o,d,f,v){for(var P=0;P<o.length;++P){var N=o[P];if(!N.da&&N.listener==d&&N.capture==!!f&&N.ha==v)return P}return-1}var so="closure_lm_"+(1e6*Math.random()|0),io={};function bd(o,d,f,v,P){if(v&&v.once)return Ed(o,d,f,v,P);if(Array.isArray(d)){for(var N=0;N<d.length;N++)bd(o,d[N],f,v,P);return null}return f=co(f),o&&o[De]?o.K(d,f,u(v)?!!v.capture:!!v,P):wd(o,d,f,!1,v,P)}function wd(o,d,f,v,P,N){if(!d)throw Error("Invalid event type");var B=u(P)?!!P.capture:!!P,re=ao(o);if(re||(o[so]=re=new Hi(o)),f=re.add(d,f,v,B,N),f.proxy)return f;if(v=py(),f.proxy=v,v.src=o,v.listener=f,o.addEventListener)U||(P=B),P===void 0&&(P=!1),o.addEventListener(d.toString(),v,P);else if(o.attachEvent)o.attachEvent(Td(d.toString()),v);else if(o.addListener&&o.removeListener)o.addListener(v);else throw Error("addEventListener and attachEvent are unavailable.");return f}function py(){function o(f){return d.call(o.src,o.listener,f)}let d=fy;return o}function Ed(o,d,f,v,P){if(Array.isArray(d)){for(var N=0;N<d.length;N++)Ed(o,d[N],f,v,P);return null}return f=co(f),o&&o[De]?o.L(d,f,u(v)?!!v.capture:!!v,P):wd(o,d,f,!0,v,P)}function Id(o,d,f,v,P){if(Array.isArray(d))for(var N=0;N<d.length;N++)Id(o,d[N],f,v,P);else v=u(v)?!!v.capture:!!v,f=co(f),o&&o[De]?(o=o.i,d=String(d).toString(),d in o.g&&(N=o.g[d],f=no(N,f,v,P),-1<f&&(qi(N[f]),Array.prototype.splice.call(N,f,1),N.length==0&&(delete o.g[d],o.h--)))):o&&(o=ao(o))&&(d=o.g[d.toString()],o=-1,d&&(o=no(d,f,v,P)),(f=-1<o?d[o]:null)&&ro(f))}function ro(o){if(typeof o!="number"&&o&&!o.da){var d=o.src;if(d&&d[De])to(d.i,o);else{var f=o.type,v=o.proxy;d.removeEventListener?d.removeEventListener(f,v,o.capture):d.detachEvent?d.detachEvent(Td(f),v):d.addListener&&d.removeListener&&d.removeListener(v),(f=ao(d))?(to(f,o),f.h==0&&(f.src=null,d[so]=null)):qi(o)}}}function Td(o){return o in io?io[o]:io[o]="on"+o}function fy(o,d){if(o.da)o=!0;else{d=new te(d,this);var f=o.listener,v=o.ha||o.src;o.fa&&ro(o),o=f.call(v,d)}return o}function ao(o){return o=o[so],o instanceof Hi?o:null}var oo="__closure_events_fn_"+(1e9*Math.random()>>>0);function co(o){return typeof o=="function"?o:(o[oo]||(o[oo]=function(d){return o.handleEvent(d)}),o[oo])}function Se(){Ne.call(this),this.i=new Hi(this),this.M=this,this.F=null}$(Se,Ne),Se.prototype[De]=!0,Se.prototype.removeEventListener=function(o,d,f,v){Id(this,o,d,f,v)};function Le(o,d){var f,v=o.F;if(v)for(f=[];v;v=v.F)f.push(v);if(o=o.M,v=d.type||d,typeof d=="string")d=new le(d,o);else if(d instanceof le)d.target=d.target||o;else{var P=d;d=new le(v,o),A(d,P)}if(P=!0,f)for(var N=f.length-1;0<=N;N--){var B=d.g=f[N];P=Gi(B,v,!0,d)&&P}if(B=d.g=o,P=Gi(B,v,!0,d)&&P,P=Gi(B,v,!1,d)&&P,f)for(N=0;N<f.length;N++)B=d.g=f[N],P=Gi(B,v,!1,d)&&P}Se.prototype.N=function(){if(Se.aa.N.call(this),this.i){var o=this.i,d;for(d in o.g){for(var f=o.g[d],v=0;v<f.length;v++)qi(f[v]);delete o.g[d],o.h--}}this.F=null},Se.prototype.K=function(o,d,f,v){return this.i.add(String(o),d,!1,f,v)},Se.prototype.L=function(o,d,f,v){return this.i.add(String(o),d,!0,f,v)};function Gi(o,d,f,v){if(d=o.i.g[String(d)],!d)return!0;d=d.concat();for(var P=!0,N=0;N<d.length;++N){var B=d[N];if(B&&!B.da&&B.capture==f){var re=B.listener,Te=B.ha||B.src;B.fa&&to(o.i,B),P=re.call(Te,v)!==!1&&P}}return P&&!v.defaultPrevented}function Ad(o,d,f){if(typeof o=="function")f&&(o=y(o,f));else if(o&&typeof o.handleEvent=="function")o=y(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(d)?-1:c.setTimeout(o,d||0)}function Sd(o){o.g=Ad(()=>{o.g=null,o.i&&(o.i=!1,Sd(o))},o.l);let d=o.h;o.h=null,o.m.apply(null,d)}class my extends Ne{constructor(d,f){super(),this.m=d,this.l=f,this.h=null,this.i=!1,this.g=null}j(d){this.h=arguments,this.g?this.i=!0:Sd(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function xs(o){Ne.call(this),this.h=o,this.g={}}$(xs,Ne);var xd=[];function kd(o){F(o.g,function(d,f){this.g.hasOwnProperty(f)&&ro(d)},o),o.g={}}xs.prototype.N=function(){xs.aa.N.call(this),kd(this)},xs.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var lo=c.JSON.stringify,gy=c.JSON.parse,yy=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function uo(){}uo.prototype.h=null;function Rd(o){return o.h||(o.h=o.i())}function Pd(){}var ks={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ho(){le.call(this,"d")}$(ho,le);function po(){le.call(this,"c")}$(po,le);var tn={},Cd=null;function Ki(){return Cd=Cd||new Se}tn.La="serverreachability";function $d(o){le.call(this,tn.La,o)}$($d,le);function Rs(o){let d=Ki();Le(d,new $d(d))}tn.STAT_EVENT="statevent";function Nd(o,d){le.call(this,tn.STAT_EVENT,o),this.stat=d}$(Nd,le);function Oe(o){let d=Ki();Le(d,new Nd(d,o))}tn.Ma="timingevent";function Dd(o,d){le.call(this,tn.Ma,o),this.size=d}$(Dd,le);function Ps(o,d){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},d)}function Cs(){this.g=!0}Cs.prototype.xa=function(){this.g=!1};function vy(o,d,f,v,P,N){o.info(function(){if(o.g)if(N)for(var B="",re=N.split("&"),Te=0;Te<re.length;Te++){var se=re[Te].split("=");if(1<se.length){var xe=se[0];se=se[1];var ke=xe.split("_");B=2<=ke.length&&ke[1]=="type"?B+(xe+"="+se+"&"):B+(xe+"=redacted&")}}else B=null;else B=N;return"XMLHTTP REQ ("+v+") [attempt "+P+"]: "+d+`
`+f+`
`+B})}function _y(o,d,f,v,P,N,B){o.info(function(){return"XMLHTTP RESP ("+v+") [ attempt "+P+"]: "+d+`
`+f+`
`+N+" "+B})}function On(o,d,f,v){o.info(function(){return"XMLHTTP TEXT ("+d+"): "+wy(o,f)+(v?" "+v:"")})}function by(o,d){o.info(function(){return"TIMEOUT: "+d})}Cs.prototype.info=function(){};function wy(o,d){if(!o.g)return d;if(!d)return null;try{var f=JSON.parse(d);if(f){for(o=0;o<f.length;o++)if(Array.isArray(f[o])){var v=f[o];if(!(2>v.length)){var P=v[1];if(Array.isArray(P)&&!(1>P.length)){var N=P[0];if(N!="noop"&&N!="stop"&&N!="close")for(var B=1;B<P.length;B++)P[B]=""}}}}return lo(f)}catch{return d}}var Wi={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Ld={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},fo;function Qi(){}$(Qi,uo),Qi.prototype.g=function(){return new XMLHttpRequest},Qi.prototype.i=function(){return{}},fo=new Qi;function $t(o,d,f,v){this.j=o,this.i=d,this.l=f,this.R=v||1,this.U=new xs(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Od}function Od(){this.i=null,this.g="",this.h=!1}var Vd={},mo={};function go(o,d,f){o.L=1,o.v=Zi(ht(d)),o.m=f,o.P=!0,Md(o,null)}function Md(o,d){o.F=Date.now(),Ji(o),o.A=ht(o.v);var f=o.A,v=o.R;Array.isArray(v)||(v=[String(v)]),Xd(f.i,"t",v),o.C=0,f=o.j.J,o.h=new Od,o.g=gh(o.j,f?d:null,!o.m),0<o.O&&(o.M=new my(y(o.Y,o,o.g),o.O)),d=o.U,f=o.g,v=o.ca;var P="readystatechange";Array.isArray(P)||(P&&(xd[0]=P.toString()),P=xd);for(var N=0;N<P.length;N++){var B=bd(f,P[N],v||d.handleEvent,!1,d.h||d);if(!B)break;d.g[B.key]=B}d=o.H?b(o.H):{},o.m?(o.u||(o.u="POST"),d["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,d)):(o.u="GET",o.g.ea(o.A,o.u,null,d)),Rs(),vy(o.i,o.u,o.A,o.l,o.R,o.m)}$t.prototype.ca=function(o){o=o.target;let d=this.M;d&&pt(o)==3?d.j():this.Y(o)},$t.prototype.Y=function(o){try{if(o==this.g)e:{let ke=pt(this.g);var d=this.g.Ba();let Fn=this.g.Z();if(!(3>ke)&&(ke!=3||this.g&&(this.h.h||this.g.oa()||rh(this.g)))){this.J||ke!=4||d==7||(d==8||0>=Fn?Rs(3):Rs(2)),yo(this);var f=this.g.Z();this.X=f;t:if(Fd(this)){var v=rh(this.g);o="";var P=v.length,N=pt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){nn(this),$s(this);var B="";break t}this.h.i=new c.TextDecoder}for(d=0;d<P;d++)this.h.h=!0,o+=this.h.i.decode(v[d],{stream:!(N&&d==P-1)});v.length=0,this.h.g+=o,this.C=0,B=this.h.g}else B=this.g.oa();if(this.o=f==200,_y(this.i,this.u,this.A,this.l,this.R,ke,f),this.o){if(this.T&&!this.K){t:{if(this.g){var re,Te=this.g;if((re=Te.g?Te.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!L(re)){var se=re;break t}}se=null}if(f=se)On(this.i,this.l,f,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,vo(this,f);else{this.o=!1,this.s=3,Oe(12),nn(this),$s(this);break e}}if(this.P){f=!0;let Qe;for(;!this.J&&this.C<B.length;)if(Qe=Ey(this,B),Qe==mo){ke==4&&(this.s=4,Oe(14),f=!1),On(this.i,this.l,null,"[Incomplete Response]");break}else if(Qe==Vd){this.s=4,Oe(15),On(this.i,this.l,B,"[Invalid Chunk]"),f=!1;break}else On(this.i,this.l,Qe,null),vo(this,Qe);if(Fd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ke!=4||B.length!=0||this.h.h||(this.s=1,Oe(16),f=!1),this.o=this.o&&f,!f)On(this.i,this.l,B,"[Invalid Chunked Response]"),nn(this),$s(this);else if(0<B.length&&!this.W){this.W=!0;var xe=this.j;xe.g==this&&xe.ba&&!xe.M&&(xe.j.info("Great, no buffering proxy detected. Bytes received: "+B.length),To(xe),xe.M=!0,Oe(11))}}else On(this.i,this.l,B,null),vo(this,B);ke==4&&nn(this),this.o&&!this.J&&(ke==4?hh(this.j,this):(this.o=!1,Ji(this)))}else Fy(this.g),f==400&&0<B.indexOf("Unknown SID")?(this.s=3,Oe(12)):(this.s=0,Oe(13)),nn(this),$s(this)}}}catch{}finally{}};function Fd(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function Ey(o,d){var f=o.C,v=d.indexOf(`
`,f);return v==-1?mo:(f=Number(d.substring(f,v)),isNaN(f)?Vd:(v+=1,v+f>d.length?mo:(d=d.slice(v,v+f),o.C=v+f,d)))}$t.prototype.cancel=function(){this.J=!0,nn(this)};function Ji(o){o.S=Date.now()+o.I,Ud(o,o.I)}function Ud(o,d){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Ps(y(o.ba,o),d)}function yo(o){o.B&&(c.clearTimeout(o.B),o.B=null)}$t.prototype.ba=function(){this.B=null;let o=Date.now();0<=o-this.S?(by(this.i,this.A),this.L!=2&&(Rs(),Oe(17)),nn(this),this.s=2,$s(this)):Ud(this,this.S-o)};function $s(o){o.j.G==0||o.J||hh(o.j,o)}function nn(o){yo(o);var d=o.M;d&&typeof d.ma=="function"&&d.ma(),o.M=null,kd(o.U),o.g&&(d=o.g,o.g=null,d.abort(),d.ma())}function vo(o,d){try{var f=o.j;if(f.G!=0&&(f.g==o||_o(f.h,o))){if(!o.K&&_o(f.h,o)&&f.G==3){try{var v=f.Da.g.parse(d)}catch{v=null}if(Array.isArray(v)&&v.length==3){var P=v;if(P[0]==0){e:if(!f.u){if(f.g)if(f.g.F+3e3<o.F)ir(f),nr(f);else break e;Io(f),Oe(18)}}else f.za=P[1],0<f.za-f.T&&37500>P[2]&&f.F&&f.v==0&&!f.C&&(f.C=Ps(y(f.Za,f),6e3));if(1>=zd(f.h)&&f.ca){try{f.ca()}catch{}f.ca=void 0}}else rn(f,11)}else if((o.K||f.g==o)&&ir(f),!L(d))for(P=f.Da.g.parse(d),d=0;d<P.length;d++){let se=P[d];if(f.T=se[0],se=se[1],f.G==2)if(se[0]=="c"){f.K=se[1],f.ia=se[2];let xe=se[3];xe!=null&&(f.la=xe,f.j.info("VER="+f.la));let ke=se[4];ke!=null&&(f.Aa=ke,f.j.info("SVER="+f.Aa));let Fn=se[5];Fn!=null&&typeof Fn=="number"&&0<Fn&&(v=1.5*Fn,f.L=v,f.j.info("backChannelRequestTimeoutMs_="+v)),v=f;let Qe=o.g;if(Qe){let ar=Qe.g?Qe.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(ar){var N=v.h;N.g||ar.indexOf("spdy")==-1&&ar.indexOf("quic")==-1&&ar.indexOf("h2")==-1||(N.j=N.l,N.g=new Set,N.h&&(bo(N,N.h),N.h=null))}if(v.D){let Ao=Qe.g?Qe.g.getResponseHeader("X-HTTP-Session-Id"):null;Ao&&(v.ya=Ao,ae(v.I,v.D,Ao))}}f.G=3,f.l&&f.l.ua(),f.ba&&(f.R=Date.now()-o.F,f.j.info("Handshake RTT: "+f.R+"ms")),v=f;var B=o;if(v.qa=mh(v,v.J?v.ia:null,v.W),B.K){qd(v.h,B);var re=B,Te=v.L;Te&&(re.I=Te),re.B&&(yo(re),Ji(re)),v.g=B}else uh(v);0<f.i.length&&sr(f)}else se[0]!="stop"&&se[0]!="close"||rn(f,7);else f.G==3&&(se[0]=="stop"||se[0]=="close"?se[0]=="stop"?rn(f,7):Eo(f):se[0]!="noop"&&f.l&&f.l.ta(se),f.v=0)}}Rs(4)}catch{}}var Iy=class{constructor(o,d){this.g=o,this.map=d}};function Bd(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function jd(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function zd(o){return o.h?1:o.g?o.g.size:0}function _o(o,d){return o.h?o.h==d:o.g?o.g.has(d):!1}function bo(o,d){o.g?o.g.add(d):o.h=d}function qd(o,d){o.h&&o.h==d?o.h=null:o.g&&o.g.has(d)&&o.g.delete(d)}Bd.prototype.cancel=function(){if(this.i=Hd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Hd(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let d=o.i;for(let f of o.g.values())d=d.concat(f.D);return d}return w(o.i)}function Ty(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(l(o)){for(var d=[],f=o.length,v=0;v<f;v++)d.push(o[v]);return d}d=[],f=0;for(v in o)d[f++]=o[v];return d}function Ay(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(l(o)||typeof o=="string"){var d=[];o=o.length;for(var f=0;f<o;f++)d.push(f);return d}d=[],f=0;for(let v in o)d[f++]=v;return d}}}function Gd(o,d){if(o.forEach&&typeof o.forEach=="function")o.forEach(d,void 0);else if(l(o)||typeof o=="string")Array.prototype.forEach.call(o,d,void 0);else for(var f=Ay(o),v=Ty(o),P=v.length,N=0;N<P;N++)d.call(void 0,v[N],f&&f[N],o)}var Kd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Sy(o,d){if(o){o=o.split("&");for(var f=0;f<o.length;f++){var v=o[f].indexOf("="),P=null;if(0<=v){var N=o[f].substring(0,v);P=o[f].substring(v+1)}else N=o[f];d(N,P?decodeURIComponent(P.replace(/\+/g," ")):"")}}}function sn(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof sn){this.h=o.h,Yi(this,o.j),this.o=o.o,this.g=o.g,Xi(this,o.s),this.l=o.l;var d=o.i,f=new Ls;f.i=d.i,d.g&&(f.g=new Map(d.g),f.h=d.h),Wd(this,f),this.m=o.m}else o&&(d=String(o).match(Kd))?(this.h=!1,Yi(this,d[1]||"",!0),this.o=Ns(d[2]||""),this.g=Ns(d[3]||"",!0),Xi(this,d[4]),this.l=Ns(d[5]||"",!0),Wd(this,d[6]||"",!0),this.m=Ns(d[7]||"")):(this.h=!1,this.i=new Ls(null,this.h))}sn.prototype.toString=function(){var o=[],d=this.j;d&&o.push(Ds(d,Qd,!0),":");var f=this.g;return(f||d=="file")&&(o.push("//"),(d=this.o)&&o.push(Ds(d,Qd,!0),"@"),o.push(encodeURIComponent(String(f)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.s,f!=null&&o.push(":",String(f))),(f=this.l)&&(this.g&&f.charAt(0)!="/"&&o.push("/"),o.push(Ds(f,f.charAt(0)=="/"?Ry:ky,!0))),(f=this.i.toString())&&o.push("?",f),(f=this.m)&&o.push("#",Ds(f,Cy)),o.join("")};function ht(o){return new sn(o)}function Yi(o,d,f){o.j=f?Ns(d,!0):d,o.j&&(o.j=o.j.replace(/:$/,""))}function Xi(o,d){if(d){if(d=Number(d),isNaN(d)||0>d)throw Error("Bad port number "+d);o.s=d}else o.s=null}function Wd(o,d,f){d instanceof Ls?(o.i=d,$y(o.i,o.h)):(f||(d=Ds(d,Py)),o.i=new Ls(d,o.h))}function ae(o,d,f){o.i.set(d,f)}function Zi(o){return ae(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function Ns(o,d){return o?d?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Ds(o,d,f){return typeof o=="string"?(o=encodeURI(o).replace(d,xy),f&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function xy(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var Qd=/[#\/\?@]/g,ky=/[#\?:]/g,Ry=/[#\?]/g,Py=/[#\?@]/g,Cy=/#/g;function Ls(o,d){this.h=this.g=null,this.i=o||null,this.j=!!d}function Nt(o){o.g||(o.g=new Map,o.h=0,o.i&&Sy(o.i,function(d,f){o.add(decodeURIComponent(d.replace(/\+/g," ")),f)}))}n=Ls.prototype,n.add=function(o,d){Nt(this),this.i=null,o=Vn(this,o);var f=this.g.get(o);return f||this.g.set(o,f=[]),f.push(d),this.h+=1,this};function Jd(o,d){Nt(o),d=Vn(o,d),o.g.has(d)&&(o.i=null,o.h-=o.g.get(d).length,o.g.delete(d))}function Yd(o,d){return Nt(o),d=Vn(o,d),o.g.has(d)}n.forEach=function(o,d){Nt(this),this.g.forEach(function(f,v){f.forEach(function(P){o.call(d,P,v,this)},this)},this)},n.na=function(){Nt(this);let o=Array.from(this.g.values()),d=Array.from(this.g.keys()),f=[];for(let v=0;v<d.length;v++){let P=o[v];for(let N=0;N<P.length;N++)f.push(d[v])}return f},n.V=function(o){Nt(this);let d=[];if(typeof o=="string")Yd(this,o)&&(d=d.concat(this.g.get(Vn(this,o))));else{o=Array.from(this.g.values());for(let f=0;f<o.length;f++)d=d.concat(o[f])}return d},n.set=function(o,d){return Nt(this),this.i=null,o=Vn(this,o),Yd(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[d]),this.h+=1,this},n.get=function(o,d){return o?(o=this.V(o),0<o.length?String(o[0]):d):d};function Xd(o,d,f){Jd(o,d),0<f.length&&(o.i=null,o.g.set(Vn(o,d),w(f)),o.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],d=Array.from(this.g.keys());for(var f=0;f<d.length;f++){var v=d[f];let N=encodeURIComponent(String(v)),B=this.V(v);for(v=0;v<B.length;v++){var P=N;B[v]!==""&&(P+="="+encodeURIComponent(String(B[v]))),o.push(P)}}return this.i=o.join("&")};function Vn(o,d){return d=String(d),o.j&&(d=d.toLowerCase()),d}function $y(o,d){d&&!o.j&&(Nt(o),o.i=null,o.g.forEach(function(f,v){var P=v.toLowerCase();v!=P&&(Jd(this,v),Xd(this,P,f))},o)),o.j=d}function Ny(o,d){let f=new Cs;if(c.Image){let v=new Image;v.onload=_(Dt,f,"TestLoadImage: loaded",!0,d,v),v.onerror=_(Dt,f,"TestLoadImage: error",!1,d,v),v.onabort=_(Dt,f,"TestLoadImage: abort",!1,d,v),v.ontimeout=_(Dt,f,"TestLoadImage: timeout",!1,d,v),c.setTimeout(function(){v.ontimeout&&v.ontimeout()},1e4),v.src=o}else d(!1)}function Dy(o,d){let f=new Cs,v=new AbortController,P=setTimeout(()=>{v.abort(),Dt(f,"TestPingServer: timeout",!1,d)},1e4);fetch(o,{signal:v.signal}).then(N=>{clearTimeout(P),N.ok?Dt(f,"TestPingServer: ok",!0,d):Dt(f,"TestPingServer: server error",!1,d)}).catch(()=>{clearTimeout(P),Dt(f,"TestPingServer: error",!1,d)})}function Dt(o,d,f,v,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),v(f)}catch{}}function Ly(){this.g=new yy}function Oy(o,d,f){let v=f||"";try{Gd(o,function(P,N){let B=P;u(P)&&(B=lo(P)),d.push(v+N+"="+encodeURIComponent(B))})}catch(P){throw d.push(v+"type="+encodeURIComponent("_badmap")),P}}function Os(o){this.l=o.Ub||null,this.j=o.eb||!1}$(Os,uo),Os.prototype.g=function(){return new er(this.l,this.j)},Os.prototype.i=(function(o){return function(){return o}})({});function er(o,d){Se.call(this),this.D=o,this.o=d,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}$(er,Se),n=er.prototype,n.open=function(o,d){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=d,this.readyState=1,Ms(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let d={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(d.body=o),(this.D||c).fetch(new Request(this.A,d)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Vs(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Ms(this)),this.g&&(this.readyState=3,Ms(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Zd(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Zd(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var d=o.value?o.value:new Uint8Array(0);(d=this.v.decode(d,{stream:!o.done}))&&(this.response=this.responseText+=d)}o.done?Vs(this):Ms(this),this.readyState==3&&Zd(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Vs(this))},n.Qa=function(o){this.g&&(this.response=o,Vs(this))},n.ga=function(){this.g&&Vs(this)};function Vs(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Ms(o)}n.setRequestHeader=function(o,d){this.u.append(o,d)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],d=this.h.entries();for(var f=d.next();!f.done;)f=f.value,o.push(f[0]+": "+f[1]),f=d.next();return o.join(`\r
`)};function Ms(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(er.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function eh(o){let d="";return F(o,function(f,v){d+=v,d+=":",d+=f,d+=`\r
`}),d}function wo(o,d,f){e:{for(v in f){var v=!1;break e}v=!0}v||(f=eh(f),typeof o=="string"?f!=null&&encodeURIComponent(String(f)):ae(o,d,f))}function de(o){Se.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}$(de,Se);var Vy=/^https?$/i,My=["POST","PUT"];n=de.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,d,f,v){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);d=d?d.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():fo.g(),this.v=this.o?Rd(this.o):Rd(fo),this.g.onreadystatechange=y(this.Ea,this);try{this.B=!0,this.g.open(d,String(o),!0),this.B=!1}catch(N){th(this,N);return}if(o=f||"",f=new Map(this.headers),v)if(Object.getPrototypeOf(v)===Object.prototype)for(var P in v)f.set(P,v[P]);else if(typeof v.keys=="function"&&typeof v.get=="function")for(let N of v.keys())f.set(N,v.get(N));else throw Error("Unknown input type for opt_headers: "+String(v));v=Array.from(f.keys()).find(N=>N.toLowerCase()=="content-type"),P=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call(My,d,void 0))||v||P||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[N,B]of f)this.g.setRequestHeader(N,B);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{ih(this),this.u=!0,this.g.send(o),this.u=!1}catch(N){th(this,N)}};function th(o,d){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=d,o.m=5,nh(o),tr(o)}function nh(o){o.A||(o.A=!0,Le(o,"complete"),Le(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,Le(this,"complete"),Le(this,"abort"),tr(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),tr(this,!0)),de.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?sh(this):this.bb())},n.bb=function(){sh(this)};function sh(o){if(o.h&&typeof a<"u"&&(!o.v[1]||pt(o)!=4||o.Z()!=2)){if(o.u&&pt(o)==4)Ad(o.Ea,0,o);else if(Le(o,"readystatechange"),pt(o)==4){o.h=!1;try{let B=o.Z();e:switch(B){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var d=!0;break e;default:d=!1}var f;if(!(f=d)){var v;if(v=B===0){var P=String(o.D).match(Kd)[1]||null;!P&&c.self&&c.self.location&&(P=c.self.location.protocol.slice(0,-1)),v=!Vy.test(P?P.toLowerCase():"")}f=v}if(f)Le(o,"complete"),Le(o,"success");else{o.m=6;try{var N=2<pt(o)?o.g.statusText:""}catch{N=""}o.l=N+" ["+o.Z()+"]",nh(o)}}finally{tr(o)}}}}function tr(o,d){if(o.g){ih(o);let f=o.g,v=o.v[0]?()=>{}:null;o.g=null,o.v=null,d||Le(o,"ready");try{f.onreadystatechange=v}catch{}}}function ih(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function pt(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<pt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var d=this.g.responseText;return o&&d.indexOf(o)==0&&(d=d.substring(o.length)),gy(d)}};function rh(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Fy(o){let d={};o=(o.g&&2<=pt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let v=0;v<o.length;v++){if(L(o[v]))continue;var f=x(o[v]);let P=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let N=d[P]||[];d[P]=N,N.push(f)}T(d,function(v){return v.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Fs(o,d,f){return f&&f.internalChannelParams&&f.internalChannelParams[o]||d}function ah(o){this.Aa=0,this.i=[],this.j=new Cs,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Fs("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Fs("baseRetryDelayMs",5e3,o),this.cb=Fs("retryDelaySeedMs",1e4,o),this.Wa=Fs("forwardChannelMaxRetries",2,o),this.wa=Fs("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new Bd(o&&o.concurrentRequestLimit),this.Da=new Ly,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=ah.prototype,n.la=8,n.G=1,n.connect=function(o,d,f,v){Oe(0),this.W=o,this.H=d||{},f&&v!==void 0&&(this.H.OSID=f,this.H.OAID=v),this.F=this.X,this.I=mh(this,null,this.W),sr(this)};function Eo(o){if(oh(o),o.G==3){var d=o.U++,f=ht(o.I);if(ae(f,"SID",o.K),ae(f,"RID",d),ae(f,"TYPE","terminate"),Us(o,f),d=new $t(o,o.j,d),d.L=2,d.v=Zi(ht(f)),f=!1,c.navigator&&c.navigator.sendBeacon)try{f=c.navigator.sendBeacon(d.v.toString(),"")}catch{}!f&&c.Image&&(new Image().src=d.v,f=!0),f||(d.g=gh(d.j,null),d.g.ea(d.v)),d.F=Date.now(),Ji(d)}fh(o)}function nr(o){o.g&&(To(o),o.g.cancel(),o.g=null)}function oh(o){nr(o),o.u&&(c.clearTimeout(o.u),o.u=null),ir(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function sr(o){if(!jd(o.h)&&!o.s){o.s=!0;var d=o.Ga;qe||ji(),$e||(qe(),$e=!0),Pt.add(d,o),o.B=0}}function Uy(o,d){return zd(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=d.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Ps(y(o.Ga,o,d),ph(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;let P=new $t(this,this.j,o),N=this.o;if(this.S&&(N?(N=b(N),A(N,this.S)):N=this.S),this.m!==null||this.O||(P.H=N,N=null),this.P)e:{for(var d=0,f=0;f<this.i.length;f++){t:{var v=this.i[f];if("__data__"in v.map&&(v=v.map.__data__,typeof v=="string")){v=v.length;break t}v=void 0}if(v===void 0)break;if(d+=v,4096<d){d=f;break e}if(d===4096||f===this.i.length-1){d=f+1;break e}}d=1e3}else d=1e3;d=lh(this,P,d),f=ht(this.I),ae(f,"RID",o),ae(f,"CVER",22),this.D&&ae(f,"X-HTTP-Session-Id",this.D),Us(this,f),N&&(this.O?d="headers="+encodeURIComponent(String(eh(N)))+"&"+d:this.m&&wo(f,this.m,N)),bo(this.h,P),this.Ua&&ae(f,"TYPE","init"),this.P?(ae(f,"$req",d),ae(f,"SID","null"),P.T=!0,go(P,f,null)):go(P,f,d),this.G=2}}else this.G==3&&(o?ch(this,o):this.i.length==0||jd(this.h)||ch(this))};function ch(o,d){var f;d?f=d.l:f=o.U++;let v=ht(o.I);ae(v,"SID",o.K),ae(v,"RID",f),ae(v,"AID",o.T),Us(o,v),o.m&&o.o&&wo(v,o.m,o.o),f=new $t(o,o.j,f,o.B+1),o.m===null&&(f.H=o.o),d&&(o.i=d.D.concat(o.i)),d=lh(o,f,1e3),f.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),bo(o.h,f),go(f,v,d)}function Us(o,d){o.H&&F(o.H,function(f,v){ae(d,v,f)}),o.l&&Gd({},function(f,v){ae(d,v,f)})}function lh(o,d,f){f=Math.min(o.i.length,f);var v=o.l?y(o.l.Na,o.l,o):null;e:{var P=o.i;let N=-1;for(;;){let B=["count="+f];N==-1?0<f?(N=P[0].g,B.push("ofs="+N)):N=0:B.push("ofs="+N);let re=!0;for(let Te=0;Te<f;Te++){let se=P[Te].g,xe=P[Te].map;if(se-=N,0>se)N=Math.max(0,P[Te].g-100),re=!1;else try{Oy(xe,B,"req"+se+"_")}catch{v&&v(xe)}}if(re){v=B.join("&");break e}}}return o=o.i.splice(0,f),d.D=o,v}function uh(o){if(!o.g&&!o.u){o.Y=1;var d=o.Fa;qe||ji(),$e||(qe(),$e=!0),Pt.add(d,o),o.v=0}}function Io(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Ps(y(o.Fa,o),ph(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,dh(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Ps(y(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Oe(10),nr(this),dh(this))};function To(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function dh(o){o.g=new $t(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var d=ht(o.qa);ae(d,"RID","rpc"),ae(d,"SID",o.K),ae(d,"AID",o.T),ae(d,"CI",o.F?"0":"1"),!o.F&&o.ja&&ae(d,"TO",o.ja),ae(d,"TYPE","xmlhttp"),Us(o,d),o.m&&o.o&&wo(d,o.m,o.o),o.L&&(o.g.I=o.L);var f=o.g;o=o.ia,f.L=1,f.v=Zi(ht(d)),f.m=null,f.P=!0,Md(f,o)}n.Za=function(){this.C!=null&&(this.C=null,nr(this),Io(this),Oe(19))};function ir(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function hh(o,d){var f=null;if(o.g==d){ir(o),To(o),o.g=null;var v=2}else if(_o(o.h,d))f=d.D,qd(o.h,d),v=1;else return;if(o.G!=0){if(d.o)if(v==1){f=d.m?d.m.length:0,d=Date.now()-d.F;var P=o.B;v=Ki(),Le(v,new Dd(v,f)),sr(o)}else uh(o);else if(P=d.s,P==3||P==0&&0<d.X||!(v==1&&Uy(o,d)||v==2&&Io(o)))switch(f&&0<f.length&&(d=o.h,d.i=d.i.concat(f)),P){case 1:rn(o,5);break;case 4:rn(o,10);break;case 3:rn(o,6);break;default:rn(o,2)}}}function ph(o,d){let f=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(f*=2),f*d}function rn(o,d){if(o.j.info("Error code "+d),d==2){var f=y(o.fb,o),v=o.Xa;let P=!v;v=new sn(v||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Yi(v,"https"),Zi(v),P?Ny(v.toString(),f):Dy(v.toString(),f)}else Oe(2);o.G=0,o.l&&o.l.sa(d),fh(o),oh(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),Oe(2)):(this.j.info("Failed to ping google.com"),Oe(1))};function fh(o){if(o.G=0,o.ka=[],o.l){let d=Hd(o.h);(d.length!=0||o.i.length!=0)&&(k(o.ka,d),k(o.ka,o.i),o.h.i.length=0,w(o.i),o.i.length=0),o.l.ra()}}function mh(o,d,f){var v=f instanceof sn?ht(f):new sn(f);if(v.g!="")d&&(v.g=d+"."+v.g),Xi(v,v.s);else{var P=c.location;v=P.protocol,d=d?d+"."+P.hostname:P.hostname,P=+P.port;var N=new sn(null);v&&Yi(N,v),d&&(N.g=d),P&&Xi(N,P),f&&(N.l=f),v=N}return f=o.D,d=o.ya,f&&d&&ae(v,f,d),ae(v,"VER",o.la),Us(o,v),v}function gh(o,d,f){if(d&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return d=o.Ca&&!o.pa?new de(new Os({eb:f})):new de(o.pa),d.Ha(o.J),d}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function yh(){}n=yh.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function rr(){}rr.prototype.g=function(o,d){return new Fe(o,d)};function Fe(o,d){Se.call(this),this.g=new ah(d),this.l=o,this.h=d&&d.messageUrlParams||null,o=d&&d.messageHeaders||null,d&&d.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=d&&d.initMessageHeaders||null,d&&d.messageContentType&&(o?o["X-WebChannel-Content-Type"]=d.messageContentType:o={"X-WebChannel-Content-Type":d.messageContentType}),d&&d.va&&(o?o["X-WebChannel-Client-Profile"]=d.va:o={"X-WebChannel-Client-Profile":d.va}),this.g.S=o,(o=d&&d.Sb)&&!L(o)&&(this.g.m=o),this.v=d&&d.supportsCrossDomainXhr||!1,this.u=d&&d.sendRawJson||!1,(d=d&&d.httpSessionIdParam)&&!L(d)&&(this.g.D=d,o=this.h,o!==null&&d in o&&(o=this.h,d in o&&delete o[d])),this.j=new Mn(this)}$(Fe,Se),Fe.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Fe.prototype.close=function(){Eo(this.g)},Fe.prototype.o=function(o){var d=this.g;if(typeof o=="string"){var f={};f.__data__=o,o=f}else this.u&&(f={},f.__data__=lo(o),o=f);d.i.push(new Iy(d.Ya++,o)),d.G==3&&sr(d)},Fe.prototype.N=function(){this.g.l=null,delete this.j,Eo(this.g),delete this.g,Fe.aa.N.call(this)};function vh(o){ho.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var d=o.__sm__;if(d){e:{for(let f in d){o=f;break e}o=void 0}(this.i=o)&&(o=this.i,d=d!==null&&o in d?d[o]:void 0),this.data=d}else this.data=o}$(vh,ho);function _h(){po.call(this),this.status=1}$(_h,po);function Mn(o){this.g=o}$(Mn,yh),Mn.prototype.ua=function(){Le(this.g,"a")},Mn.prototype.ta=function(o){Le(this.g,new vh(o))},Mn.prototype.sa=function(o){Le(this.g,new _h)},Mn.prototype.ra=function(){Le(this.g,"b")},rr.prototype.createWebChannel=rr.prototype.g,Fe.prototype.send=Fe.prototype.o,Fe.prototype.open=Fe.prototype.m,Fe.prototype.close=Fe.prototype.close,Nc=_t.createWebChannelTransport=function(){return new rr},$c=_t.getStatEventTarget=function(){return Ki()},Cc=_t.Event=tn,Yr=_t.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Wi.NO_ERROR=0,Wi.TIMEOUT=8,Wi.HTTP_ERROR=6,ci=_t.ErrorCode=Wi,Ld.COMPLETE="complete",Pc=_t.EventType=Ld,Pd.EventType=ks,ks.OPEN="a",ks.CLOSE="b",ks.ERROR="c",ks.MESSAGE="d",Se.prototype.listen=Se.prototype.K,Hn=_t.WebChannel=Pd,Yb=_t.FetchXmlHttpFactory=Os,de.prototype.listenOnce=de.prototype.L,de.prototype.getLastError=de.prototype.Ka,de.prototype.getLastErrorCode=de.prototype.Ba,de.prototype.getStatus=de.prototype.Z,de.prototype.getResponseJson=de.prototype.Oa,de.prototype.getResponseText=de.prototype.oa,de.prototype.send=de.prototype.ea,de.prototype.setWithCredentials=de.prototype.Ha,Rc=_t.XhrIo=de}).apply(typeof Jr<"u"?Jr:typeof self<"u"?self:typeof window<"u"?window:{});var Yp="@firebase/firestore",Xp="4.8.0";var Ee=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};Ee.UNAUTHENTICATED=new Ee(null),Ee.GOOGLE_CREDENTIALS=new Ee("google-credentials-uid"),Ee.FIRST_PARTY=new Ee("first-party-uid"),Ee.MOCK_USER=new Ee("mock-user");var gs="11.10.0";var bn=new Ot("@firebase/firestore");function Gn(){return bn.logLevel}function q(n,...e){if(bn.logLevel<=Z.DEBUG){let t=e.map(Iu);bn.debug(`Firestore (${gs}): ${n}`,...t)}}function Et(n,...e){if(bn.logLevel<=Z.ERROR){let t=e.map(Iu);bn.error(`Firestore (${gs}): ${n}`,...t)}}function Kt(n,...e){if(bn.logLevel<=Z.WARN){let t=e.map(Iu);bn.warn(`Firestore (${gs}): ${n}`,...t)}}function Iu(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function K(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,Gf(n,s,t)}function Gf(n,e,t){let s=`FIRESTORE (${gs}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw Et(s),new Error(s)}function ie(n,e,t,s){let i="Unexpected state";typeof t=="string"?i=t:s=t,n||Gf(e,i,s)}function Q(n,e){return n}var O={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},z=class extends Ue{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var bt=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};var ia=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Mc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(Ee.UNAUTHENTICATED)))}shutdown(){}},Fc=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Uc=class{constructor(e){this.t=e,this.currentUser=Ee.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ie(this.o===void 0,42304);let s=this.i,i=l=>this.i!==s?(s=this.i,t(l)):Promise.resolve(),r=new bt;this.o=()=>{this.i++,this.currentUser=this.u(),r.resolve(),r=new bt,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let l=r;e.enqueueRetryable((async()=>{await l.promise,await i(this.currentUser)}))},c=l=>{q("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){let l=this.t.getImmediate({optional:!0});l?c(l):(q("FirebaseAuthCredentialsProvider","Auth not yet detected"),r.resolve(),r=new bt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?(q("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(ie(typeof s.accessToken=="string",31837,{l:s}),new ia(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return ie(e===null||typeof e=="string",2055,{h:e}),new Ee(e)}},Bc=class{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=Ee.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},jc=class{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new Bc(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(Ee.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},ra=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},zc=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Be(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){ie(this.o===void 0,3512);let s=r=>{r.error!=null&&q("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${r.error.message}`);let a=r.token!==this.m;return this.m=r.token,q("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(r.token):Promise.resolve()};this.o=r=>{e.enqueueRetryable((()=>s(r)))};let i=r=>{q("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=r,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((r=>i(r))),setTimeout((()=>{if(!this.appCheck){let r=this.V.getImmediate({optional:!0});r?i(r):q("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new ra(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(ie(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new ra(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function Xb(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}function Kf(){return new TextEncoder}var fi=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),s="";for(;s.length<20;){let i=Xb(40);for(let r=0;r<i.length;++r)s.length<20&&i[r]<t&&(s+=e.charAt(i[r]%62))}return s}};function X(n,e){return n<e?-1:n>e?1:0}function qc(n,e){let t=0;for(;t<n.length&&t<e.length;){let s=n.codePointAt(t),i=e.codePointAt(t);if(s!==i){if(s<128&&i<128)return X(s,i);{let r=Kf(),a=Zb(r.encode(Zp(n,t)),r.encode(Zp(e,t)));return a!==0?a:X(s,i)}}t+=s>65535?2:1}return X(n.length,e.length)}function Zp(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function Zb(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return X(n[t],e[t]);return X(n.length,e.length)}function es(n,e,t){return n.length===e.length&&n.every(((s,i)=>t(s,e[i])))}var ef="__name__",aa=class n{constructor(e,t,s){t===void 0?t=0:t>e.length&&K(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&K(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let s=Math.min(e.length,t.length);for(let i=0;i<s;i++){let r=n.compareSegments(e.get(i),t.get(i));if(r!==0)return r}return X(e.length,t.length)}static compareSegments(e,t){let s=n.isNumericId(e),i=n.isNumericId(t);return s&&!i?-1:!s&&i?1:s&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):qc(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return vt.fromString(e.substring(4,e.length-2))}},ce=class n extends aa{construct(e,t,s){return new n(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let s of e){if(s.indexOf("//")>=0)throw new z(O.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},ew=/^[_a-zA-Z][_a-zA-Z0-9]*$/,ze=class n extends aa{construct(e,t,s){return new n(e,t,s)}static isValidIdentifier(e){return ew.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===ef}static keyField(){return new n([ef])}static fromServerFormat(e){let t=[],s="",i=0,r=()=>{if(s.length===0)throw new z(O.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new z(O.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let l=e[i+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new z(O.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=l,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(s+=c,i++):(r(),i++)}if(r(),a)throw new z(O.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var G=class n{constructor(e){this.path=e}static fromPath(e){return new n(ce.fromString(e))}static fromName(e){return new n(ce.fromString(e).popFirst(5))}static empty(){return new n(ce.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ce.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ce.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ce(e.slice()))}};function Wf(n,e,t){if(!t)throw new z(O.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function tw(n,e,t,s){if(e===!0&&s===!0)throw new z(O.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function tf(n){if(!G.isDocumentKey(n))throw new z(O.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function nf(n){if(G.isDocumentKey(n))throw new z(O.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function Qf(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Va(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":K(12329,{type:typeof n})}function jt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new z(O.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Va(n);throw new z(O.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function ve(n,e){let t={typeString:n};return e&&(t.value=e),t}function xi(n,e){if(!Qf(n))throw new z(O.INVALID_ARGUMENT,"JSON must be an object");let t;for(let s in e)if(e[s]){let i=e[s].typeString,r="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}let a=n[s];if(i&&typeof a!==i){t=`JSON field '${s}' must be a ${i}.`;break}if(r!==void 0&&a!==r.value){t=`Expected '${s}' field to equal '${r.value}'`;break}}if(t)throw new z(O.INVALID_ARGUMENT,t);return!0}var sf=-62135596800,rf=1e6,_e=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*rf);return new n(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new z(O.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new z(O.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<sf)throw new z(O.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new z(O.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/rf}_compareTo(e){return this.seconds===e.seconds?X(this.nanoseconds,e.nanoseconds):X(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(xi(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-sf;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};_e._jsonSchemaVersion="firestore/timestamp/1.0",_e._jsonSchema={type:ve("string",_e._jsonSchemaVersion),seconds:ve("number"),nanoseconds:ve("number")};var Y=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new _e(0,0))}static max(){return new n(new _e(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var mi=-1,Hc=class{constructor(e,t,s,i){this.indexId=e,this.collectionGroup=t,this.fields=s,this.indexState=i}};Hc.UNKNOWN_ID=-1;function nw(n,e){let t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,i=Y.fromTimestamp(s===1e9?new _e(t+1,0):new _e(t,s));return new wn(i,G.empty(),e)}function sw(n){return new wn(n.readTime,n.key,mi)}var wn=class n{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new n(Y.min(),G.empty(),mi)}static max(){return new n(Y.max(),G.empty(),mi)}};function iw(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=G.comparator(n.documentKey,e.documentKey),t!==0?t:X(n.largestBatchId,e.largestBatchId))}var rw="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Gc=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};async function ys(n){if(n.code!==O.FAILED_PRECONDITION||n.message!==rw)throw n;q("LocalStore","Unexpectedly lost primary lease")}var M=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&K(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((s,i)=>{this.nextCallback=r=>{this.wrapSuccess(e,r).next(s,i)},this.catchCallback=r=>{this.wrapFailure(t,r).next(s,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,s)=>{t(e)}))}static reject(e){return new n(((t,s)=>{s(e)}))}static waitFor(e){return new n(((t,s)=>{let i=0,r=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++r,a&&r===i&&t()}),(l=>s(l)))})),a=!0,r===i&&t()}))}static or(e){let t=n.resolve(!1);for(let s of e)t=t.next((i=>i?n.resolve(i):s()));return t}static forEach(e,t){let s=[];return e.forEach(((i,r)=>{s.push(t.call(this,i,r))})),this.waitFor(s)}static mapArray(e,t){return new n(((s,i)=>{let r=e.length,a=new Array(r),c=0;for(let l=0;l<r;l++){let u=l;t(e[u]).next((p=>{a[u]=p,++c,c===r&&s(a)}),(p=>i(p)))}}))}static doWhile(e,t){return new n(((s,i)=>{let r=()=>{e()===!0?t().next((()=>{r()}),i):s()};r()}))}};function aw(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function vs(n){return n.name==="IndexedDbTransactionError"}var ts=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};ts.ue=-1;var Tu=-1;function Ma(n){return n==null}function gi(n){return n===0&&1/n==-1/0}function ow(n){return typeof n=="number"&&Number.isInteger(n)&&!gi(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var Jf="";function cw(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=af(e)),e=lw(n.get(t),e);return af(e)}function lw(n,e){let t=e,s=n.length;for(let i=0;i<s;i++){let r=n.charAt(i);switch(r){case"\0":t+="";break;case Jf:t+="";break;default:t+=r}}return t}function af(n){return n+Jf+""}var uw="remoteDocuments",Yf="owner";var Xf="mutationQueues";var Zf="mutations";var em="documentMutations",dw="remoteDocumentsV14";var tm="remoteDocumentGlobal";var nm="targets";var sm="targetDocuments";var im="targetGlobal",rm="collectionParents";var am="clientMetadata";var om="bundles";var cm="namedQueries";var hw="indexConfiguration";var pw="indexState";var fw="indexEntries";var lm="documentOverlays";var mw="globals";var gw=[Xf,Zf,em,uw,nm,Yf,im,sm,am,tm,rm,om,cm],LT=[...gw,lm],yw=[Xf,Zf,em,dw,nm,Yf,im,sm,am,tm,rm,om,cm,lm],vw=yw,_w=[...vw,hw,pw,fw];var OT=[..._w,mw];function of(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Xt(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function um(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var he=class n{constructor(e,t){this.comparator=e,this.root=t||at.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,at.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,at.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){let i=this.comparator(e,s.key);if(i===0)return t+s.left.size;i<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){let e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Jn(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Jn(this.root,e,this.comparator,!1)}getReverseIterator(){return new Jn(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Jn(this.root,e,this.comparator,!0)}},Jn=class{constructor(e,t,s,i){this.isReverse=i,this.nodeStack=[];let r=1;for(;!e.isEmpty();)if(r=t?s(e.key,t):1,t&&i&&(r*=-1),r<0)e=this.isReverse?e.left:e.right;else{if(r===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},at=class n{constructor(e,t,s,i,r){this.key=e,this.value=t,this.color=s??n.RED,this.left=i??n.EMPTY,this.right=r??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,i,r){return new n(e??this.key,t??this.value,s??this.color,i??this.left,r??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let i=this,r=s(e,i.key);return i=r<0?i.copy(null,null,null,i.left.insert(e,t,s),null):r===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,s)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;s=i.right.min(),i=i.copy(s.key,s.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw K(43730,{key:this.key,value:this.value});if(this.right.isRed())throw K(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw K(27949);return e+(this.isRed()?0:1)}};at.EMPTY=null,at.RED=!0,at.BLACK=!1;at.EMPTY=new class{constructor(){this.size=0}get key(){throw K(57766)}get value(){throw K(16141)}get color(){throw K(16727)}get left(){throw K(29726)}get right(){throw K(36894)}copy(e,t,s,i,r){return this}insert(e,t,s){return new at(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var Ie=class n{constructor(e){this.comparator=e,this.data=new he(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){let s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){let i=s.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new oa(this.data.getIterator())}getIteratorFrom(e){return new oa(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,r=s.getNext().key;if(this.comparator(i,r)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},oa=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var We=class n{constructor(e){this.fields=e,e.sort(ze.comparator)}static empty(){return new n([])}unionWith(e){let t=new Ie(ze.comparator);for(let s of this.fields)t=t.add(s);for(let s of e)t=t.add(s);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return es(this.fields,e.fields,((t,s)=>t.isEqual(s)))}};var ca=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Ce=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(r){throw typeof DOMException<"u"&&r instanceof DOMException?new ca("Invalid base64 string: "+r):r}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let r="";for(let a=0;a<i.length;++a)r+=String.fromCharCode(i[a]);return r})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let s=new Uint8Array(t.length);for(let i=0;i<t.length;i++)s[i]=t.charCodeAt(i);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return X(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Ce.EMPTY_BYTE_STRING=new Ce("");var bw=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function It(n){if(ie(!!n,39018),typeof n=="string"){let e=0,t=bw.exec(n);if(ie(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:oe(n.seconds),nanos:oe(n.nanos)}}function oe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Tt(n){return typeof n=="string"?Ce.fromBase64String(n):Ce.fromUint8Array(n)}var dm="server_timestamp",hm="__type__",pm="__previous_value__",fm="__local_write_time__";function Au(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[hm])===null||t===void 0?void 0:t.stringValue)===dm}function Fa(n){let e=n.mapValue.fields[pm];return Au(e)?Fa(e):e}function yi(n){let e=It(n.mapValue.fields[fm].timestampValue);return new _e(e.seconds,e.nanos)}var Kc=class{constructor(e,t,s,i,r,a,c,l,u,p){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=i,this.ssl=r,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=u,this.isUsingEmulator=p}},la="(default)",ua=class n{constructor(e,t){this.projectId=e,this.database=t||la}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===la}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var Su="__type__",mm="__max__",Xr={mapValue:{fields:{__type__:{stringValue:mm}}}},xu="__vector__",ns="value";function Wt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Au(n)?4:ym(n)?9007199254740991:gm(n)?10:11:K(28295,{value:n})}function lt(n,e){if(n===e)return!0;let t=Wt(n);if(t!==Wt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return yi(n).isEqual(yi(e));case 3:return(function(i,r){if(typeof i.timestampValue=="string"&&typeof r.timestampValue=="string"&&i.timestampValue.length===r.timestampValue.length)return i.timestampValue===r.timestampValue;let a=It(i.timestampValue),c=It(r.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,r){return Tt(i.bytesValue).isEqual(Tt(r.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,r){return oe(i.geoPointValue.latitude)===oe(r.geoPointValue.latitude)&&oe(i.geoPointValue.longitude)===oe(r.geoPointValue.longitude)})(n,e);case 2:return(function(i,r){if("integerValue"in i&&"integerValue"in r)return oe(i.integerValue)===oe(r.integerValue);if("doubleValue"in i&&"doubleValue"in r){let a=oe(i.doubleValue),c=oe(r.doubleValue);return a===c?gi(a)===gi(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return es(n.arrayValue.values||[],e.arrayValue.values||[],lt);case 10:case 11:return(function(i,r){let a=i.mapValue.fields||{},c=r.mapValue.fields||{};if(of(a)!==of(c))return!1;for(let l in a)if(a.hasOwnProperty(l)&&(c[l]===void 0||!lt(a[l],c[l])))return!1;return!0})(n,e);default:return K(52216,{left:n})}}function vi(n,e){return(n.values||[]).find((t=>lt(t,e)))!==void 0}function ss(n,e){if(n===e)return 0;let t=Wt(n),s=Wt(e);if(t!==s)return X(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return X(n.booleanValue,e.booleanValue);case 2:return(function(r,a){let c=oe(r.integerValue||r.doubleValue),l=oe(a.integerValue||a.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return cf(n.timestampValue,e.timestampValue);case 4:return cf(yi(n),yi(e));case 5:return qc(n.stringValue,e.stringValue);case 6:return(function(r,a){let c=Tt(r),l=Tt(a);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(r,a){let c=r.split("/"),l=a.split("/");for(let u=0;u<c.length&&u<l.length;u++){let p=X(c[u],l[u]);if(p!==0)return p}return X(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(r,a){let c=X(oe(r.latitude),oe(a.latitude));return c!==0?c:X(oe(r.longitude),oe(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return lf(n.arrayValue,e.arrayValue);case 10:return(function(r,a){var c,l,u,p;let g=r.fields||{},y=a.fields||{},_=(c=g[ns])===null||c===void 0?void 0:c.arrayValue,$=(l=y[ns])===null||l===void 0?void 0:l.arrayValue,w=X(((u=_?.values)===null||u===void 0?void 0:u.length)||0,((p=$?.values)===null||p===void 0?void 0:p.length)||0);return w!==0?w:lf(_,$)})(n.mapValue,e.mapValue);case 11:return(function(r,a){if(r===Xr.mapValue&&a===Xr.mapValue)return 0;if(r===Xr.mapValue)return 1;if(a===Xr.mapValue)return-1;let c=r.fields||{},l=Object.keys(c),u=a.fields||{},p=Object.keys(u);l.sort(),p.sort();for(let g=0;g<l.length&&g<p.length;++g){let y=qc(l[g],p[g]);if(y!==0)return y;let _=ss(c[l[g]],u[p[g]]);if(_!==0)return _}return X(l.length,p.length)})(n.mapValue,e.mapValue);default:throw K(23264,{le:t})}}function cf(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return X(n,e);let t=It(n),s=It(e),i=X(t.seconds,s.seconds);return i!==0?i:X(t.nanos,s.nanos)}function lf(n,e){let t=n.values||[],s=e.values||[];for(let i=0;i<t.length&&i<s.length;++i){let r=ss(t[i],s[i]);if(r)return r}return X(t.length,s.length)}function is(n){return Wc(n)}function Wc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let s=It(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Tt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return G.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",i=!0;for(let r of t.values||[])i?i=!1:s+=",",s+=Wc(r);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){let s=Object.keys(t.fields||{}).sort(),i="{",r=!0;for(let a of s)r?r=!1:i+=",",i+=`${a}:${Wc(t.fields[a])}`;return i+"}"})(n.mapValue):K(61005,{value:n})}function ta(n){switch(Wt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Fa(n);return e?16+ta(e):16;case 5:return 2*n.stringValue.length;case 6:return Tt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((i,r)=>i+ta(r)),0)})(n.arrayValue);case 10:case 11:return(function(s){let i=0;return Xt(s.fields,((r,a)=>{i+=r.length+ta(a)})),i})(n.mapValue);default:throw K(13486,{value:n})}}function uf(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Qc(n){return!!n&&"integerValue"in n}function ku(n){return!!n&&"arrayValue"in n}function df(n){return!!n&&"nullValue"in n}function hf(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function na(n){return!!n&&"mapValue"in n}function gm(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Su])===null||t===void 0?void 0:t.stringValue)===xu}function ui(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return Xt(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=ui(s))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ui(n.arrayValue.values[t]);return e}return Object.assign({},n)}function ym(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===mm}var MT={mapValue:{fields:{[Su]:{stringValue:xu},[ns]:{arrayValue:{}}}}};var je=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!na(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ui(t)}setAll(e){let t=ze.emptyPath(),s={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let l=this.getFieldsMap(t);this.applyChanges(l,s,i),s={},i=[],t=c.popLast()}a?s[c.lastSegment()]=ui(a):i.push(c.lastSegment())}));let r=this.getFieldsMap(t);this.applyChanges(r,s,i)}delete(e){let t=this.field(e.popLast());na(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return lt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let i=t.mapValue.fields[e.get(s)];na(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,s){Xt(t,((i,r)=>e[i]=r));for(let i of s)delete e[i]}clone(){return new n(ui(this.value))}};function vm(n){let e=[];return Xt(n.fields,((t,s)=>{let i=new ze([t]);if(na(s)){let r=vm(s.mapValue).fields;if(r.length===0)e.push(i);else for(let a of r)e.push(i.child(a))}else e.push(i)})),new We(e)}var Xe=class n{constructor(e,t,s,i,r,a,c){this.key=e,this.documentType=t,this.version=s,this.readTime=i,this.createTime=r,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,Y.min(),Y.min(),Y.min(),je.empty(),0)}static newFoundDocument(e,t,s,i){return new n(e,1,t,Y.min(),s,i,0)}static newNoDocument(e,t){return new n(e,2,t,Y.min(),Y.min(),je.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,Y.min(),Y.min(),je.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(Y.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=je.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=je.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Y.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var rs=class{constructor(e,t){this.position=e,this.inclusive=t}};function pf(n,e,t){let s=0;for(let i=0;i<n.position.length;i++){let r=e[i],a=n.position[i];if(r.field.isKeyField()?s=G.comparator(G.fromName(a.referenceValue),t.key):s=ss(a,t.data.field(r.field)),r.dir==="desc"&&(s*=-1),s!==0)break}return s}function ff(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!lt(n.position[t],e.position[t]))return!1;return!0}var as=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function ww(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var da=class{},ye=class n extends da{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new Yc(e,t,s):t==="array-contains"?new el(e,s):t==="in"?new tl(e,s):t==="not-in"?new nl(e,s):t==="array-contains-any"?new sl(e,s):new n(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new Xc(e,s):new Zc(e,s)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(ss(t,this.value)):t!==null&&Wt(this.value)===Wt(t)&&this.matchesComparison(ss(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return K(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Ze=class n extends da{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return _m(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function _m(n){return n.op==="and"}function bm(n){return Ew(n)&&_m(n)}function Ew(n){for(let e of n.filters)if(e instanceof Ze)return!1;return!0}function Jc(n){if(n instanceof ye)return n.field.canonicalString()+n.op.toString()+is(n.value);if(bm(n))return n.filters.map((e=>Jc(e))).join(",");{let e=n.filters.map((t=>Jc(t))).join(",");return`${n.op}(${e})`}}function wm(n,e){return n instanceof ye?(function(s,i){return i instanceof ye&&s.op===i.op&&s.field.isEqual(i.field)&&lt(s.value,i.value)})(n,e):n instanceof Ze?(function(s,i){return i instanceof Ze&&s.op===i.op&&s.filters.length===i.filters.length?s.filters.reduce(((r,a,c)=>r&&wm(a,i.filters[c])),!0):!1})(n,e):void K(19439)}function Em(n){return n instanceof ye?(function(t){return`${t.field.canonicalString()} ${t.op} ${is(t.value)}`})(n):n instanceof Ze?(function(t){return t.op.toString()+" {"+t.getFilters().map(Em).join(" ,")+"}"})(n):"Filter"}var Yc=class extends ye{constructor(e,t,s){super(e,t,s),this.key=G.fromName(s.referenceValue)}matches(e){let t=G.comparator(e.key,this.key);return this.matchesComparison(t)}},Xc=class extends ye{constructor(e,t){super(e,"in",t),this.keys=Im("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},Zc=class extends ye{constructor(e,t){super(e,"not-in",t),this.keys=Im("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function Im(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>G.fromName(s.referenceValue)))}var el=class extends ye{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return ku(t)&&vi(t.arrayValue,this.value)}},tl=class extends ye{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&vi(this.value.arrayValue,t)}},nl=class extends ye{constructor(e,t){super(e,"not-in",t)}matches(e){if(vi(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!vi(this.value.arrayValue,t)}},sl=class extends ye{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!ku(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>vi(this.value.arrayValue,s)))}};var il=class{constructor(e,t=null,s=[],i=[],r=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=i,this.limit=r,this.startAt=a,this.endAt=c,this.Pe=null}};function mf(n,e=null,t=[],s=[],i=null,r=null,a=null){return new il(n,e,t,s,i,r,a)}function Ru(n){let e=Q(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>Jc(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(r){return r.field.canonicalString()+r.dir})(s))).join(","),Ma(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>is(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>is(s))).join(",")),e.Pe=t}return e.Pe}function Pu(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!ww(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!wm(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!ff(n.startAt,e.startAt)&&ff(n.endAt,e.endAt)}function rl(n){return G.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var En=class{constructor(e,t=null,s=[],i=[],r=null,a="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=i,this.limit=r,this.limitType=a,this.startAt=c,this.endAt=l,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function Iw(n,e,t,s,i,r,a,c){return new En(n,e,t,s,i,r,a,c)}function Cu(n){return new En(n)}function gf(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Tm(n){return n.collectionGroup!==null}function di(n){let e=Q(n);if(e.Te===null){e.Te=[];let t=new Set;for(let r of e.explicitOrderBy)e.Te.push(r),t.add(r.field.canonicalString());let s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new Ie(ze.comparator);return a.filters.forEach((l=>{l.getFlattenedFilters().forEach((u=>{u.isInequality()&&(c=c.add(u.field))}))})),c})(e).forEach((r=>{t.has(r.canonicalString())||r.isKeyField()||e.Te.push(new as(r,s))})),t.has(ze.keyField().canonicalString())||e.Te.push(new as(ze.keyField(),s))}return e.Te}function ot(n){let e=Q(n);return e.Ie||(e.Ie=Tw(e,di(n))),e.Ie}function Tw(n,e){if(n.limitType==="F")return mf(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let r=i.dir==="desc"?"asc":"desc";return new as(i.field,r)}));let t=n.endAt?new rs(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new rs(n.startAt.position,n.startAt.inclusive):null;return mf(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function al(n,e){let t=n.filters.concat([e]);return new En(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function ol(n,e,t){return new En(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Ua(n,e){return Pu(ot(n),ot(e))&&n.limitType===e.limitType}function Am(n){return`${Ru(ot(n))}|lt:${n.limitType}`}function Kn(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((i=>Em(i))).join(", ")}]`),Ma(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((i=>is(i))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((i=>is(i))).join(",")),`Target(${s})`})(ot(n))}; limitType=${n.limitType})`}function Ba(n,e){return e.isFoundDocument()&&(function(s,i){let r=i.key.path;return s.collectionGroup!==null?i.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(r):G.isDocumentKey(s.path)?s.path.isEqual(r):s.path.isImmediateParentOf(r)})(n,e)&&(function(s,i){for(let r of di(s))if(!r.field.isKeyField()&&i.data.field(r.field)===null)return!1;return!0})(n,e)&&(function(s,i){for(let r of s.filters)if(!r.matches(i))return!1;return!0})(n,e)&&(function(s,i){return!(s.startAt&&!(function(a,c,l){let u=pf(a,c,l);return a.inclusive?u<=0:u<0})(s.startAt,di(s),i)||s.endAt&&!(function(a,c,l){let u=pf(a,c,l);return a.inclusive?u>=0:u>0})(s.endAt,di(s),i))})(n,e)}function Aw(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Sm(n){return(e,t)=>{let s=!1;for(let i of di(n)){let r=Sw(i,e,t);if(r!==0)return r;s=s||i.field.isKeyField()}return 0}}function Sw(n,e,t){let s=n.field.isKeyField()?G.comparator(e.key,t.key):(function(r,a,c){let l=a.data.field(r),u=c.data.field(r);return l!==null&&u!==null?ss(l,u):K(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return K(19790,{direction:n.dir})}}var At=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(let[i,r]of s)if(this.equalsFn(i,e))return r}}has(e){return this.get(e)!==void 0}set(e,t){let s=this.mapKeyFn(e),i=this.inner[s];if(i===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let r=0;r<i.length;r++)if(this.equalsFn(i[r][0],e))return void(i[r]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return s.length===1?delete this.inner[t]:s.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Xt(this.inner,((t,s)=>{for(let[i,r]of s)e(i,r)}))}isEmpty(){return um(this.inner)}size(){return this.innerSize}};var xw=new he(G.comparator);function St(){return xw}var xm=new he(G.comparator);function li(...n){let e=xm;for(let t of n)e=e.insert(t.key,t);return e}function km(n){let e=xm;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function gn(){return hi()}function Rm(){return hi()}function hi(){return new At((n=>n.toString()),((n,e)=>n.isEqual(e)))}var kw=new he(G.comparator),Rw=new Ie(G.comparator);function ee(...n){let e=Rw;for(let t of n)e=e.add(t);return e}var Pw=new Ie(X);function Cw(){return Pw}function $u(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:gi(e)?"-0":e}}function Pm(n){return{integerValue:""+n}}function $w(n,e){return ow(e)?Pm(e):$u(n,e)}var os=class{constructor(){this._=void 0}};function Nw(n,e,t){return n instanceof cs?(function(i,r){let a={fields:{[hm]:{stringValue:dm},[fm]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return r&&Au(r)&&(r=Fa(r)),r&&(a.fields[pm]=r),{mapValue:a}})(t,e):n instanceof In?$m(n,e):n instanceof Tn?Nm(n,e):(function(i,r){let a=Cm(i,r),c=yf(a)+yf(i.Ee);return Qc(a)&&Qc(i.Ee)?Pm(c):$u(i.serializer,c)})(n,e)}function Dw(n,e,t){return n instanceof In?$m(n,e):n instanceof Tn?Nm(n,e):t}function Cm(n,e){return n instanceof ls?(function(s){return Qc(s)||(function(r){return!!r&&"doubleValue"in r})(s)})(e)?e:{integerValue:0}:null}var cs=class extends os{},In=class extends os{constructor(e){super(),this.elements=e}};function $m(n,e){let t=Dm(e);for(let s of n.elements)t.some((i=>lt(i,s)))||t.push(s);return{arrayValue:{values:t}}}var Tn=class extends os{constructor(e){super(),this.elements=e}};function Nm(n,e){let t=Dm(e);for(let s of n.elements)t=t.filter((i=>!lt(i,s)));return{arrayValue:{values:t}}}var ls=class extends os{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function yf(n){return oe(n.integerValue||n.doubleValue)}function Dm(n){return ku(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function Lw(n,e){return n.field.isEqual(e.field)&&(function(s,i){return s instanceof In&&i instanceof In||s instanceof Tn&&i instanceof Tn?es(s.elements,i.elements,lt):s instanceof ls&&i instanceof ls?lt(s.Ee,i.Ee):s instanceof cs&&i instanceof cs})(n.transform,e.transform)}var cl=class{constructor(e,t){this.version=e,this.transformResults=t}},wt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function sa(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var us=class{};function Lm(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new _i(n.key,wt.none()):new An(n.key,n.data,wt.none());{let t=n.data,s=je.empty(),i=new Ie(ze.comparator);for(let r of e.fields)if(!i.has(r)){let a=t.field(r);a===null&&r.length>1&&(r=r.popLast(),a=t.field(r)),a===null?s.delete(r):s.set(r,a),i=i.add(r)}return new ut(n.key,s,new We(i.toArray()),wt.none())}}function Ow(n,e,t){n instanceof An?(function(i,r,a){let c=i.value.clone(),l=_f(i.fieldTransforms,r,a.transformResults);c.setAll(l),r.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof ut?(function(i,r,a){if(!sa(i.precondition,r))return void r.convertToUnknownDocument(a.version);let c=_f(i.fieldTransforms,r,a.transformResults),l=r.data;l.setAll(Om(i)),l.setAll(c),r.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):(function(i,r,a){r.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function pi(n,e,t,s){return n instanceof An?(function(r,a,c,l){if(!sa(r.precondition,a))return c;let u=r.value.clone(),p=bf(r.fieldTransforms,l,a);return u.setAll(p),a.convertToFoundDocument(a.version,u).setHasLocalMutations(),null})(n,e,t,s):n instanceof ut?(function(r,a,c,l){if(!sa(r.precondition,a))return c;let u=bf(r.fieldTransforms,l,a),p=a.data;return p.setAll(Om(r)),p.setAll(u),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),c===null?null:c.unionWith(r.fieldMask.fields).unionWith(r.fieldTransforms.map((g=>g.field)))})(n,e,t,s):(function(r,a,c){return sa(r.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function Vw(n,e){let t=null;for(let s of n.fieldTransforms){let i=e.data.field(s.field),r=Cm(s.transform,i||null);r!=null&&(t===null&&(t=je.empty()),t.set(s.field,r))}return t||null}function vf(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,i){return s===void 0&&i===void 0||!(!s||!i)&&es(s,i,((r,a)=>Lw(r,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var An=class extends us{constructor(e,t,s,i=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},ut=class extends us{constructor(e,t,s,i,r=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=i,this.fieldTransforms=r,this.type=1}getFieldMask(){return this.fieldMask}};function Om(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let s=n.data.field(t);e.set(t,s)}})),e}function _f(n,e,t){let s=new Map;ie(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){let r=n[i],a=r.transform,c=e.data.field(r.field);s.set(r.field,Dw(a,c,t[i]))}return s}function bf(n,e,t){let s=new Map;for(let i of n){let r=i.transform,a=t.data.field(i.field);s.set(i.field,Nw(r,a,e))}return s}var _i=class extends us{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},ll=class extends us{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var ul=class{constructor(e,t,s,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=i}applyToRemoteDocument(e,t){let s=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let r=this.mutations[i];r.key.isEqual(e.key)&&Ow(r,e,s[i])}}applyToLocalView(e,t){for(let s of this.baseMutations)s.key.isEqual(e.key)&&(t=pi(s,e,t,this.localWriteTime));for(let s of this.mutations)s.key.isEqual(e.key)&&(t=pi(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let s=Rm();return this.mutations.forEach((i=>{let r=e.get(i.key),a=r.overlayedDocument,c=this.applyToLocalView(a,r.mutatedFields);c=t.has(i.key)?null:c;let l=Lm(a,c);l!==null&&s.set(i.key,l),a.isValidDocument()||a.convertToNoDocument(Y.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),ee())}isEqual(e){return this.batchId===e.batchId&&es(this.mutations,e.mutations,((t,s)=>vf(t,s)))&&es(this.baseMutations,e.baseMutations,((t,s)=>vf(t,s)))}},dl=class n{constructor(e,t,s,i){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=i}static from(e,t,s){ie(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let i=(function(){return kw})(),r=e.mutations;for(let a=0;a<r.length;a++)i=i.insert(r[a].key,s[a].version);return new n(e,t,s,i)}};var hl=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var pl=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var me,ne;function Mw(n){switch(n){case O.OK:return K(64938);case O.CANCELLED:case O.UNKNOWN:case O.DEADLINE_EXCEEDED:case O.RESOURCE_EXHAUSTED:case O.INTERNAL:case O.UNAVAILABLE:case O.UNAUTHENTICATED:return!1;case O.INVALID_ARGUMENT:case O.NOT_FOUND:case O.ALREADY_EXISTS:case O.PERMISSION_DENIED:case O.FAILED_PRECONDITION:case O.ABORTED:case O.OUT_OF_RANGE:case O.UNIMPLEMENTED:case O.DATA_LOSS:return!0;default:return K(15467,{code:n})}}function Vm(n){if(n===void 0)return Et("GRPC error has no .code"),O.UNKNOWN;switch(n){case me.OK:return O.OK;case me.CANCELLED:return O.CANCELLED;case me.UNKNOWN:return O.UNKNOWN;case me.DEADLINE_EXCEEDED:return O.DEADLINE_EXCEEDED;case me.RESOURCE_EXHAUSTED:return O.RESOURCE_EXHAUSTED;case me.INTERNAL:return O.INTERNAL;case me.UNAVAILABLE:return O.UNAVAILABLE;case me.UNAUTHENTICATED:return O.UNAUTHENTICATED;case me.INVALID_ARGUMENT:return O.INVALID_ARGUMENT;case me.NOT_FOUND:return O.NOT_FOUND;case me.ALREADY_EXISTS:return O.ALREADY_EXISTS;case me.PERMISSION_DENIED:return O.PERMISSION_DENIED;case me.FAILED_PRECONDITION:return O.FAILED_PRECONDITION;case me.ABORTED:return O.ABORTED;case me.OUT_OF_RANGE:return O.OUT_OF_RANGE;case me.UNIMPLEMENTED:return O.UNIMPLEMENTED;case me.DATA_LOSS:return O.DATA_LOSS;default:return K(39323,{code:n})}}(ne=me||(me={}))[ne.OK=0]="OK",ne[ne.CANCELLED=1]="CANCELLED",ne[ne.UNKNOWN=2]="UNKNOWN",ne[ne.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ne[ne.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ne[ne.NOT_FOUND=5]="NOT_FOUND",ne[ne.ALREADY_EXISTS=6]="ALREADY_EXISTS",ne[ne.PERMISSION_DENIED=7]="PERMISSION_DENIED",ne[ne.UNAUTHENTICATED=16]="UNAUTHENTICATED",ne[ne.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ne[ne.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ne[ne.ABORTED=10]="ABORTED",ne[ne.OUT_OF_RANGE=11]="OUT_OF_RANGE",ne[ne.UNIMPLEMENTED=12]="UNIMPLEMENTED",ne[ne.INTERNAL=13]="INTERNAL",ne[ne.UNAVAILABLE=14]="UNAVAILABLE",ne[ne.DATA_LOSS=15]="DATA_LOSS";var wf=null;var Fw=new vt([4294967295,4294967295],0);function Ef(n){let e=Kf().encode(n),t=new kc;return t.update(e),new Uint8Array(t.digest())}function If(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),i=e.getUint32(8,!0),r=e.getUint32(12,!0);return[new vt([t,s],0),new vt([i,r],0)]}var fl=class n{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new yn(`Invalid padding: ${t}`);if(s<0)throw new yn(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new yn(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new yn(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=vt.fromNumber(this.fe)}pe(e,t,s){let i=e.add(t.multiply(vt.fromNumber(s)));return i.compare(Fw)===1&&(i=new vt([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=Ef(e),[s,i]=If(t);for(let r=0;r<this.hashCount;r++){let a=this.pe(s,i,r);if(!this.ye(a))return!1}return!0}static create(e,t,s){let i=e%8==0?0:8-e%8,r=new Uint8Array(Math.ceil(e/8)),a=new n(r,i,t);return s.forEach((c=>a.insert(c))),a}insert(e){if(this.fe===0)return;let t=Ef(e),[s,i]=If(t);for(let r=0;r<this.hashCount;r++){let a=this.pe(s,i,r);this.we(a)}}we(e){let t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}},yn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var ha=class n{constructor(e,t,s,i,r){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=i,this.resolvedLimboDocuments=r}static createSynthesizedRemoteEventForCurrentChange(e,t,s){let i=new Map;return i.set(e,bi.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new n(Y.min(),i,new he(X),St(),ee())}},bi=class n{constructor(e,t,s,i,r){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=i,this.removedDocuments=r}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new n(s,t,ee(),ee(),ee())}};var Yn=class{constructor(e,t,s,i){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=i}},pa=class{constructor(e,t){this.targetId=e,this.De=t}},fa=class{constructor(e,t,s=Ce.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=i}},ma=class{constructor(){this.ve=0,this.Ce=Tf(),this.Fe=Ce.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=ee(),t=ee(),s=ee();return this.Ce.forEach(((i,r)=>{switch(r){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:s=s.add(i);break;default:K(38017,{changeType:r})}})),new bi(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=Tf()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,ie(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},ml=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=St(),this.je=Zr(),this.Je=Zr(),this.He=new he(X)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{let s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:K(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,i)=>{this.nt(i)&&t(i)}))}it(e){let t=e.targetId,s=e.De.count,i=this.st(t);if(i){let r=i.target;if(rl(r))if(s===0){let a=new G(r.path);this.Xe(t,a,Xe.newNoDocument(a,Y.min()))}else ie(s===1,20013,{expectedCount:s});else{let a=this.ot(t);if(a!==s){let c=this._t(e),l=c?this.ut(c,e,a):1;if(l!==0){this.rt(t);let u=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,u)}wf?.ct((function(p,g,y,_,$){var w,k,D,L,S,R;let V={localCacheCount:p,existenceFilterCount:g.count,databaseId:y.database,projectId:y.projectId},F=g.unchangedNames;return F&&(V.bloomFilter={applied:$===0,hashCount:(w=F?.hashCount)!==null&&w!==void 0?w:0,bitmapLength:(L=(D=(k=F?.bits)===null||k===void 0?void 0:k.bitmap)===null||D===void 0?void 0:D.length)!==null&&L!==void 0?L:0,padding:(R=(S=F?.bits)===null||S===void 0?void 0:S.padding)!==null&&R!==void 0?R:0,mightContain:T=>{var b;return(b=_?.mightContain(T))!==null&&b!==void 0&&b}}),V})(a,e.De,this.We.lt(),c,l))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:s="",padding:i=0},hashCount:r=0}=t,a,c;try{a=Tt(s).toUint8Array()}catch(l){if(l instanceof ca)return Kt("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new fl(a,i,r)}catch(l){return Kt(l instanceof yn?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.fe===0?null:c}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){let s=this.We.getRemoteKeysForTarget(t),i=0;return s.forEach((r=>{let a=this.We.lt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${r.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,r,null),i++)})),i}Pt(e){let t=new Map;this.Ge.forEach(((r,a)=>{let c=this.st(a);if(c){if(r.current&&rl(c.target)){let l=new G(c.target.path);this.Tt(l).has(a)||this.It(a,l)||this.Xe(a,l,Xe.newNoDocument(l,e))}r.Ne&&(t.set(a,r.Le()),r.ke())}}));let s=ee();this.Je.forEach(((r,a)=>{let c=!0;a.forEachWhile((l=>{let u=this.st(l);return!u||u.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(s=s.add(r))})),this.ze.forEach(((r,a)=>a.setReadTime(e)));let i=new ha(e,t,this.He,this.ze,s);return this.ze=St(),this.je=Zr(),this.Je=Zr(),this.He=new he(X),i}Ze(e,t){if(!this.nt(e))return;let s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;let i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new ma,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new Ie(X),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new Ie(X),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||q("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new ma),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function Zr(){return new he(G.comparator)}function Tf(){return new he(G.comparator)}var Uw={asc:"ASCENDING",desc:"DESCENDING"},Bw={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},jw={and:"AND",or:"OR"},gl=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function yl(n,e){return n.useProto3Json||Ma(e)?e:{value:e}}function ga(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Mm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function zw(n,e){return ga(n,e.toTimestamp())}function ct(n){return ie(!!n,49232),Y.fromTimestamp((function(t){let s=It(t);return new _e(s.seconds,s.nanos)})(n))}function Nu(n,e){return vl(n,e).canonicalString()}function vl(n,e){let t=(function(i){return new ce(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Fm(n){let e=ce.fromString(n);return ie(qm(e),10190,{key:e.toString()}),e}function _l(n,e){return Nu(n.databaseId,e.path)}function Dc(n,e){let t=Fm(e);if(t.get(1)!==n.databaseId.projectId)throw new z(O.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new z(O.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new G(Bm(t))}function Um(n,e){return Nu(n.databaseId,e)}function qw(n){let e=Fm(n);return e.length===4?ce.emptyPath():Bm(e)}function bl(n){return new ce(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Bm(n){return ie(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Af(n,e,t){return{name:_l(n,e),fields:t.value.mapValue.fields}}function Hw(n,e){let t;if("targetChange"in e){e.targetChange;let s=(function(u){return u==="NO_CHANGE"?0:u==="ADD"?1:u==="REMOVE"?2:u==="CURRENT"?3:u==="RESET"?4:K(39313,{state:u})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],r=(function(u,p){return u.useProto3Json?(ie(p===void 0||typeof p=="string",58123),Ce.fromBase64String(p||"")):(ie(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),Ce.fromUint8Array(p||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(u){let p=u.code===void 0?O.UNKNOWN:Vm(u.code);return new z(p,u.message||"")})(a);t=new fa(s,i,r,c||null)}else if("documentChange"in e){e.documentChange;let s=e.documentChange;s.document,s.document.name,s.document.updateTime;let i=Dc(n,s.document.name),r=ct(s.document.updateTime),a=s.document.createTime?ct(s.document.createTime):Y.min(),c=new je({mapValue:{fields:s.document.fields}}),l=Xe.newFoundDocument(i,r,a,c),u=s.targetIds||[],p=s.removedTargetIds||[];t=new Yn(u,p,l.key,l)}else if("documentDelete"in e){e.documentDelete;let s=e.documentDelete;s.document;let i=Dc(n,s.document),r=s.readTime?ct(s.readTime):Y.min(),a=Xe.newNoDocument(i,r),c=s.removedTargetIds||[];t=new Yn([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let s=e.documentRemove;s.document;let i=Dc(n,s.document),r=s.removedTargetIds||[];t=new Yn([],r,i,null)}else{if(!("filter"in e))return K(11601,{At:e});{e.filter;let s=e.filter;s.targetId;let{count:i=0,unchangedNames:r}=s,a=new pl(i,r),c=s.targetId;t=new pa(c,a)}}return t}function Gw(n,e){let t;if(e instanceof An)t={update:Af(n,e.key,e.value)};else if(e instanceof _i)t={delete:_l(n,e.key)};else if(e instanceof ut)t={update:Af(n,e.key,e.data),updateMask:tE(e.fieldMask)};else{if(!(e instanceof ll))return K(16599,{Rt:e.type});t={verify:_l(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(r,a){let c=a.transform;if(c instanceof cs)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof In)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof Tn)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof ls)return{fieldPath:a.field.canonicalString(),increment:c.Ee};throw K(20930,{transform:a.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(i,r){return r.updateTime!==void 0?{updateTime:zw(i,r.updateTime)}:r.exists!==void 0?{exists:r.exists}:K(27497)})(n,e.precondition)),t}function Kw(n,e){return n&&n.length>0?(ie(e!==void 0,14353),n.map((t=>(function(i,r){let a=i.updateTime?ct(i.updateTime):ct(r);return a.isEqual(Y.min())&&(a=ct(r)),new cl(a,i.transformResults||[])})(t,e)))):[]}function Ww(n,e){return{documents:[Um(n,e.path)]}}function Qw(n,e){let t={structuredQuery:{}},s=e.path,i;e.collectionGroup!==null?(i=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=Um(n,i);let r=(function(u){if(u.length!==0)return zm(Ze.create(u,"and"))})(e.filters);r&&(t.structuredQuery.where=r);let a=(function(u){if(u.length!==0)return u.map((p=>(function(y){return{field:Wn(y.field),direction:Xw(y.dir)}})(p)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=yl(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(u){return{before:u.inclusive,values:u.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(u){return{before:!u.inclusive,values:u.position}})(e.endAt)),{Vt:t,parent:i}}function Jw(n){let e=qw(n.parent),t=n.structuredQuery,s=t.from?t.from.length:0,i=null;if(s>0){ie(s===1,65062);let p=t.from[0];p.allDescendants?i=p.collectionId:e=e.child(p.collectionId)}let r=[];t.where&&(r=(function(g){let y=jm(g);return y instanceof Ze&&bm(y)?y.getFilters():[y]})(t.where));let a=[];t.orderBy&&(a=(function(g){return g.map((y=>(function($){return new as(Qn($.field),(function(k){switch(k){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})($.direction))})(y)))})(t.orderBy));let c=null;t.limit&&(c=(function(g){let y;return y=typeof g=="object"?g.value:g,Ma(y)?null:y})(t.limit));let l=null;t.startAt&&(l=(function(g){let y=!!g.before,_=g.values||[];return new rs(_,y)})(t.startAt));let u=null;return t.endAt&&(u=(function(g){let y=!g.before,_=g.values||[];return new rs(_,y)})(t.endAt)),Iw(e,i,a,r,c,"F",l,u)}function Yw(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return K(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function jm(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let s=Qn(t.unaryFilter.field);return ye.create(s,"==",{doubleValue:NaN});case"IS_NULL":let i=Qn(t.unaryFilter.field);return ye.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let r=Qn(t.unaryFilter.field);return ye.create(r,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Qn(t.unaryFilter.field);return ye.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return K(61313);default:return K(60726)}})(n):n.fieldFilter!==void 0?(function(t){return ye.create(Qn(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return K(58110);default:return K(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Ze.create(t.compositeFilter.filters.map((s=>jm(s))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return K(1026)}})(t.compositeFilter.op))})(n):K(30097,{filter:n})}function Xw(n){return Uw[n]}function Zw(n){return Bw[n]}function eE(n){return jw[n]}function Wn(n){return{fieldPath:n.canonicalString()}}function Qn(n){return ze.fromServerFormat(n.fieldPath)}function zm(n){return n instanceof ye?(function(t){if(t.op==="=="){if(hf(t.value))return{unaryFilter:{field:Wn(t.field),op:"IS_NAN"}};if(df(t.value))return{unaryFilter:{field:Wn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(hf(t.value))return{unaryFilter:{field:Wn(t.field),op:"IS_NOT_NAN"}};if(df(t.value))return{unaryFilter:{field:Wn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Wn(t.field),op:Zw(t.op),value:t.value}}})(n):n instanceof Ze?(function(t){let s=t.getFilters().map((i=>zm(i)));return s.length===1?s[0]:{compositeFilter:{op:eE(t.op),filters:s}}})(n):K(54877,{filter:n})}function tE(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function qm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var wi=class n{constructor(e,t,s,i,r=Y.min(),a=Y.min(),c=Ce.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=i,this.snapshotVersion=r,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var wl=class{constructor(e){this.gt=e}};function nE(n){let e=Jw({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?ol(e,e.limit,"L"):e}var ya=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(oe(e.integerValue));else if("doubleValue"in e){let s=oe(e.doubleValue);isNaN(s)?this.Ct(t,13):(this.Ct(t,15),gi(s)?t.Ft(0):t.Ft(s))}else if("timestampValue"in e){let s=e.timestampValue;this.Ct(t,20),typeof s=="string"&&(s=It(s)),t.Mt(`${s.seconds||""}`),t.Ft(s.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(Tt(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let s=e.geoPointValue;this.Ct(t,45),t.Ft(s.latitude||0),t.Ft(s.longitude||0)}else"mapValue"in e?ym(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):gm(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):K(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let s=e.fields||{};this.Ct(t,55);for(let i of Object.keys(s))this.xt(i,t),this.Dt(s[i],t)}Lt(e,t){var s,i;let r=e.fields||{};this.Ct(t,53);let a=ns,c=((i=(s=r[a].arrayValue)===null||s===void 0?void 0:s.values)===null||i===void 0?void 0:i.length)||0;this.Ct(t,15),t.Ft(oe(c)),this.xt(a,t),this.Dt(r[a],t)}qt(e,t){let s=e.values||[];this.Ct(t,50);for(let i of s)this.Dt(i,t)}Bt(e,t){this.Ct(t,37),G.fromName(e).path.forEach((s=>{this.Ct(t,60),this.$t(s,t)}))}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};ya.Ut=new ya;var El=class{constructor(){this.Dn=new Il}addToCollectionParentIndex(e,t){return this.Dn.add(t),M.resolve()}getCollectionParents(e,t){return M.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return M.resolve()}deleteFieldIndex(e,t){return M.resolve()}deleteAllFieldIndexes(e){return M.resolve()}createTargetIndexes(e,t){return M.resolve()}getDocumentsMatchingTarget(e,t){return M.resolve(null)}getIndexType(e,t){return M.resolve(0)}getFieldIndexes(e,t){return M.resolve([])}getNextCollectionGroupToUpdate(e){return M.resolve(null)}getMinOffset(e,t){return M.resolve(wn.min())}getMinOffsetFromCollectionGroup(e,t){return M.resolve(wn.min())}updateCollectionGroup(e,t,s){return M.resolve()}updateIndexEntries(e,t){return M.resolve()}},Il=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),s=e.popLast(),i=this.index[t]||new Ie(ce.comparator),r=!i.has(s);return this.index[t]=i.add(s),r}has(e){let t=e.lastSegment(),s=e.popLast(),i=this.index[t];return i&&i.has(s)}getEntries(e){return(this.index[e]||new Ie(ce.comparator)).toArray()}};var FT=new Uint8Array(0);var Sf={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Hm=41943040,Ke=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}};Ke.DEFAULT_COLLECTION_PERCENTILE=10,Ke.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Ke.DEFAULT=new Ke(Hm,Ke.DEFAULT_COLLECTION_PERCENTILE,Ke.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Ke.DISABLED=new Ke(-1,0,0);var Ei=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var xf="LruGarbageCollector",sE=1048576;function kf([n,e],[t,s]){let i=X(n,t);return i===0?X(e,s):i}var Tl=class{constructor(e){this.Tr=e,this.buffer=new Ie(kf),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let s=this.buffer.last();kf(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}},Al=class{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){q(xf,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){vs(t)?q(xf,"Ignoring IndexedDB error during garbage collection: ",t):await ys(t)}await this.Rr(3e5)}))}},Sl=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return M.resolve(ts.ue);let s=new Tl(t);return this.Vr.forEachTarget(e,(i=>s.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>s.Er(i))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(q("LruGarbageCollector","Garbage collection skipped; disabled"),M.resolve(Sf)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(q("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Sf):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,i,r,a,c,l,u,p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(q("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),i=this.params.maximumSequenceNumbersToCollect):i=g,a=Date.now(),this.nthSequenceNumber(e,i)))).next((g=>(s=g,c=Date.now(),this.removeTargets(e,s,t)))).next((g=>(r=g,l=Date.now(),this.removeOrphanedDocuments(e,s)))).next((g=>(u=Date.now(),Gn()<=Z.DEBUG&&q("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${r} targets in `+(l-c)+`ms
	Removed ${g} documents in `+(u-l)+`ms
Total Duration: ${u-p}ms`),M.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:r,documentsRemoved:g}))))}};function iE(n,e){return new Sl(n,e)}var xl=class{constructor(){this.changes=new At((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Xe.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let s=this.changes.get(t);return s!==void 0?M.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var kl=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var Rl=class{constructor(e,t,s,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=i}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(s=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(s!==null&&pi(s.mutation,i,We.empty(),_e.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,ee()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=ee()){let i=gn();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,s).next((r=>{let a=li();return r.forEach(((c,l)=>{a=a.insert(c,l.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let s=gn();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,ee())))}populateOverlays(e,t,s){let i=[];return s.forEach((r=>{t.has(r)||i.push(r)})),this.documentOverlayCache.getOverlays(e,i).next((r=>{r.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,s,i){let r=St(),a=hi(),c=(function(){return hi()})();return t.forEach(((l,u)=>{let p=s.get(u.key);i.has(u.key)&&(p===void 0||p.mutation instanceof ut)?r=r.insert(u.key,u):p!==void 0?(a.set(u.key,p.mutation.getFieldMask()),pi(p.mutation,u,p.mutation.getFieldMask(),_e.now())):a.set(u.key,We.empty())})),this.recalculateAndSaveOverlays(e,r).next((l=>(l.forEach(((u,p)=>a.set(u,p))),t.forEach(((u,p)=>{var g;return c.set(u,new kl(p,(g=a.get(u))!==null&&g!==void 0?g:null))})),c)))}recalculateAndSaveOverlays(e,t){let s=hi(),i=new he(((a,c)=>a-c)),r=ee();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((l=>{let u=t.get(l);if(u===null)return;let p=s.get(l)||We.empty();p=c.applyToLocalView(u,p),s.set(l,p);let g=(i.get(c.batchId)||ee()).add(l);i=i.insert(c.batchId,g)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let l=c.getNext(),u=l.key,p=l.value,g=Rm();p.forEach((y=>{if(!r.has(y)){let _=Lm(t.get(y),s.get(y));_!==null&&g.set(y,_),r=r.add(y)}})),a.push(this.documentOverlayCache.saveOverlays(e,u,g))}return M.waitFor(a)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,i){return(function(a){return G.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Tm(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,i):this.getDocumentsMatchingCollectionQuery(e,t,s,i)}getNextDocuments(e,t,s,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,i).next((r=>{let a=i-r.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,i-r.size):M.resolve(gn()),c=mi,l=r;return a.next((u=>M.forEach(u,((p,g)=>(c<g.largestBatchId&&(c=g.largestBatchId),r.get(p)?M.resolve():this.remoteDocumentCache.getEntry(e,p).next((y=>{l=l.insert(p,y)}))))).next((()=>this.populateOverlays(e,u,r))).next((()=>this.computeViews(e,l,u,ee()))).next((p=>({batchId:c,changes:km(p)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new G(t)).next((s=>{let i=li();return s.isFoundDocument()&&(i=i.insert(s.key,s)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,i){let r=t.collectionGroup,a=li();return this.indexManager.getCollectionParents(e,r).next((c=>M.forEach(c,(l=>{let u=(function(g,y){return new En(y,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(t,l.child(r));return this.getDocumentsMatchingCollectionQuery(e,u,s,i).next((p=>{p.forEach(((g,y)=>{a=a.insert(g,y)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,s,i){let r;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((a=>(r=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,r,i)))).next((a=>{r.forEach(((l,u)=>{let p=u.getKey();a.get(p)===null&&(a=a.insert(p,Xe.newInvalidDocument(p)))}));let c=li();return a.forEach(((l,u)=>{let p=r.get(l);p!==void 0&&pi(p.mutation,u,We.empty(),_e.now()),Ba(t,u)&&(c=c.insert(l,u))})),c}))}};var Pl=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return M.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:ct(i.createTime)}})(t)),M.resolve()}getNamedQuery(e,t){return M.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:nE(i.bundledQuery),readTime:ct(i.readTime)}})(t)),M.resolve()}};var Cl=class{constructor(){this.overlays=new he(G.comparator),this.kr=new Map}getOverlay(e,t){return M.resolve(this.overlays.get(t))}getOverlays(e,t){let s=gn();return M.forEach(t,(i=>this.getOverlay(e,i).next((r=>{r!==null&&s.set(i,r)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((i,r)=>{this.wt(e,t,r)})),M.resolve()}removeOverlaysForBatchId(e,t,s){let i=this.kr.get(s);return i!==void 0&&(i.forEach((r=>this.overlays=this.overlays.remove(r))),this.kr.delete(s)),M.resolve()}getOverlaysForCollection(e,t,s){let i=gn(),r=t.length+1,a=new G(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let l=c.getNext().value,u=l.getKey();if(!t.isPrefixOf(u.path))break;u.path.length===r&&l.largestBatchId>s&&i.set(l.getKey(),l)}return M.resolve(i)}getOverlaysForCollectionGroup(e,t,s,i){let r=new he(((u,p)=>u-p)),a=this.overlays.getIterator();for(;a.hasNext();){let u=a.getNext().value;if(u.getKey().getCollectionGroup()===t&&u.largestBatchId>s){let p=r.get(u.largestBatchId);p===null&&(p=gn(),r=r.insert(u.largestBatchId,p)),p.set(u.getKey(),u)}}let c=gn(),l=r.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((u,p)=>c.set(u,p))),!(c.size()>=i)););return M.resolve(c)}wt(e,t,s){let i=this.overlays.get(s.key);if(i!==null){let a=this.kr.get(i.largestBatchId).delete(s.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(s.key,new hl(t,s));let r=this.kr.get(t);r===void 0&&(r=ee(),this.kr.set(t,r)),this.kr.set(t,r.add(s.key))}};var $l=class{constructor(){this.sessionToken=Ce.EMPTY_BYTE_STRING}getSessionToken(e){return M.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,M.resolve()}};var Ii=class{constructor(){this.qr=new Ie(ge.Qr),this.$r=new Ie(ge.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let s=new ge(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new ge(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){let t=new G(new ce([])),s=new ge(t,e),i=new ge(t,e+1),r=[];return this.$r.forEachInRange([s,i],(a=>{this.Wr(a),r.push(a.key)})),r}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new G(new ce([])),s=new ge(t,e),i=new ge(t,e+1),r=ee();return this.$r.forEachInRange([s,i],(a=>{r=r.add(a.key)})),r}containsKey(e){let t=new ge(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}},ge=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return G.comparator(e.key,t.key)||X(e.Hr,t.Hr)}static Ur(e,t){return X(e.Hr,t.Hr)||G.comparator(e.key,t.key)}};var Nl=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new Ie(ge.Qr)}checkEmpty(e){return M.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,i){let r=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new ul(r,t,s,i);this.mutationQueue.push(a);for(let c of i)this.Yr=this.Yr.add(new ge(c.key,r)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return M.resolve(a)}lookupMutationBatch(e,t){return M.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let s=t+1,i=this.Xr(s),r=i<0?0:i;return M.resolve(this.mutationQueue.length>r?this.mutationQueue[r]:null)}getHighestUnacknowledgedBatchId(){return M.resolve(this.mutationQueue.length===0?Tu:this.er-1)}getAllMutationBatches(e){return M.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let s=new ge(t,0),i=new ge(t,Number.POSITIVE_INFINITY),r=[];return this.Yr.forEachInRange([s,i],(a=>{let c=this.Zr(a.Hr);r.push(c)})),M.resolve(r)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new Ie(X);return t.forEach((i=>{let r=new ge(i,0),a=new ge(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([r,a],(c=>{s=s.add(c.Hr)}))})),M.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){let s=t.path,i=s.length+1,r=s;G.isDocumentKey(r)||(r=r.child(""));let a=new ge(new G(r),0),c=new Ie(X);return this.Yr.forEachWhile((l=>{let u=l.key.path;return!!s.isPrefixOf(u)&&(u.length===i&&(c=c.add(l.Hr)),!0)}),a),M.resolve(this.ei(c))}ei(e){let t=[];return e.forEach((s=>{let i=this.Zr(s);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){ie(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return M.forEach(t.mutations,(i=>{let r=new ge(i.key,t.batchId);return s=s.delete(r),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){let s=new ge(t,0),i=this.Yr.firstAfterOrEqual(s);return M.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,M.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var Dl=class{constructor(e){this.ni=e,this.docs=(function(){return new he(G.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let s=t.key,i=this.docs.get(s),r=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:a}),this.size+=a-r,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let s=this.docs.get(t);return M.resolve(s?s.document.mutableCopy():Xe.newInvalidDocument(t))}getEntries(e,t){let s=St();return t.forEach((i=>{let r=this.docs.get(i);s=s.insert(i,r?r.document.mutableCopy():Xe.newInvalidDocument(i))})),M.resolve(s)}getDocumentsMatchingQuery(e,t,s,i){let r=St(),a=t.path,c=new G(a.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:u,value:{document:p}}=l.getNext();if(!a.isPrefixOf(u.path))break;u.path.length>a.length+1||iw(sw(p),s)<=0||(i.has(p.key)||Ba(t,p))&&(r=r.insert(p.key,p.mutableCopy()))}return M.resolve(r)}getAllFromCollectionGroup(e,t,s,i){K(9500)}ri(e,t){return M.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new Ll(this)}getSize(e){return M.resolve(this.size)}},Ll=class extends xl{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach(((s,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(s)})),M.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var Ol=class{constructor(e){this.persistence=e,this.ii=new At((t=>Ru(t)),Pu),this.lastRemoteSnapshotVersion=Y.min(),this.highestTargetId=0,this.si=0,this.oi=new Ii,this.targetCount=0,this._i=Ei.ar()}forEachTarget(e,t){return this.ii.forEach(((s,i)=>t(i))),M.resolve()}getLastRemoteSnapshotVersion(e){return M.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return M.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),M.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),M.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new Ei(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,M.resolve()}updateTargetData(e,t){return this.hr(t),M.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,M.resolve()}removeTargets(e,t,s){let i=0,r=[];return this.ii.forEach(((a,c)=>{c.sequenceNumber<=t&&s.get(c.targetId)===null&&(this.ii.delete(a),r.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),M.waitFor(r).next((()=>i))}getTargetCount(e){return M.resolve(this.targetCount)}getTargetData(e,t){let s=this.ii.get(t)||null;return M.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),M.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);let i=this.persistence.referenceDelegate,r=[];return i&&t.forEach((a=>{r.push(i.markPotentiallyOrphaned(e,a))})),M.waitFor(r)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),M.resolve()}getMatchingKeysForTargetId(e,t){let s=this.oi.Jr(t);return M.resolve(s)}containsKey(e,t){return M.resolve(this.oi.containsKey(t))}};var va=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new ts(0),this.ci=!1,this.ci=!0,this.li=new $l,this.referenceDelegate=e(this),this.hi=new Ol(this),this.indexManager=new El,this.remoteDocumentCache=(function(i){return new Dl(i)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new wl(t),this.Ti=new Pl(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Cl,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new Nl(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){q("MemoryPersistence","Starting transaction:",e);let i=new Vl(this.ui.next());return this.referenceDelegate.Ii(),s(i).next((r=>this.referenceDelegate.di(i).next((()=>r)))).toPromise().then((r=>(i.raiseOnCommittedEvent(),r)))}Ei(e,t){return M.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}},Vl=class extends Gc{constructor(e){super(),this.currentSequenceNumber=e}},Ml=class n{constructor(e){this.persistence=e,this.Ai=new Ii,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw K(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),M.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),M.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),M.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));let s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((r=>this.mi.add(r.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return M.forEach(this.mi,(s=>{let i=G.fromPath(s);return this.fi(e,i).next((r=>{r||t.removeEntry(i,Y.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return M.or([()=>M.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},_a=class n{constructor(e,t){this.persistence=e,this.gi=new At((s=>cw(s.path)),((s,i)=>s.isEqual(i))),this.garbageCollector=iE(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return M.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((i=>s+i))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return M.forEach(this.gi,((s,i)=>this.Sr(e,s,i).next((r=>r?M.resolve():t(i)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0,i=this.persistence.getRemoteDocumentCache(),r=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((c=>{c||(s++,r.removeEntry(a,Y.min()))})))).next((()=>r.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),M.resolve()}removeTarget(e,t){let s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),M.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),M.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),M.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=ta(e.data.value)),t}Sr(e,t,s){return M.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.gi.get(t);return M.resolve(i!==void 0&&i>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var Fl=class n{constructor(e,t,s,i){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=i}static Es(e,t){let s=ee(),i=ee();for(let r of t.docChanges)switch(r.type){case 0:s=s.add(r.doc.key);break;case 1:i=i.add(r.doc.key)}return new n(e,t.fromCache,s,i)}};var Ul=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var Bl=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return Nh()?8:aw(be())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,i){let r={result:null};return this.ps(e,t).next((a=>{r.result=a})).next((()=>{if(!r.result)return this.ys(e,t,i,s).next((a=>{r.result=a}))})).next((()=>{if(r.result)return;let a=new Ul;return this.ws(e,t,a).next((c=>{if(r.result=c,this.Rs)return this.Ss(e,t,a,c.size)}))})).next((()=>r.result))}Ss(e,t,s,i){return s.documentReadCount<this.Vs?(Gn()<=Z.DEBUG&&q("QueryEngine","SDK will not create cache indexes for query:",Kn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),M.resolve()):(Gn()<=Z.DEBUG&&q("QueryEngine","Query:",Kn(t),"scans",s.documentReadCount,"local documents and returns",i,"documents as results."),s.documentReadCount>this.fs*i?(Gn()<=Z.DEBUG&&q("QueryEngine","The SDK decides to create cache indexes for query:",Kn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,ot(t))):M.resolve())}ps(e,t){if(gf(t))return M.resolve(null);let s=ot(t);return this.indexManager.getIndexType(e,s).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=ol(t,null,"F"),s=ot(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((r=>{let a=ee(...r);return this.gs.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,s).next((l=>{let u=this.bs(t,c);return this.Ds(t,u,a,l.readTime)?this.ps(e,ol(t,null,"F")):this.vs(e,u,t,l)}))))})))))}ys(e,t,s,i){return gf(t)||i.isEqual(Y.min())?M.resolve(null):this.gs.getDocuments(e,s).next((r=>{let a=this.bs(t,r);return this.Ds(t,a,s,i)?M.resolve(null):(Gn()<=Z.DEBUG&&q("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Kn(t)),this.vs(e,a,t,nw(i,mi)).next((c=>c)))}))}bs(e,t){let s=new Ie(Sm(e));return t.forEach(((i,r)=>{Ba(e,r)&&(s=s.add(r))})),s}Ds(e,t,s,i){if(e.limit===null)return!1;if(s.size!==t.size)return!0;let r=e.limitType==="F"?t.last():t.first();return!!r&&(r.hasPendingWrites||r.version.compareTo(i)>0)}ws(e,t,s){return Gn()<=Z.DEBUG&&q("QueryEngine","Using full collection scan to execute query:",Kn(t)),this.gs.getDocumentsMatchingQuery(e,t,wn.min(),s)}vs(e,t,s,i){return this.gs.getDocumentsMatchingQuery(e,s,i).next((r=>(t.forEach((a=>{r=r.insert(a.key,a)})),r)))}};var Du="LocalStore",rE=3e8,jl=class{constructor(e,t,s,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new he(X),this.Ms=new At((r=>Ru(r)),Pu),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Rl(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}};function aE(n,e,t,s){return new jl(n,e,t,s)}async function Gm(n,e){let t=Q(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let i;return t.mutationQueue.getAllMutationBatches(s).next((r=>(i=r,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((r=>{let a=[],c=[],l=ee();for(let u of i){a.push(u.batchId);for(let p of u.mutations)l=l.add(p.key)}for(let u of r){c.push(u.batchId);for(let p of u.mutations)l=l.add(p.key)}return t.localDocuments.getDocuments(s,l).next((u=>({Bs:u,removedBatchIds:a,addedBatchIds:c})))}))}))}function oE(n,e){let t=Q(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{let i=e.batch.keys(),r=t.Os.newChangeBuffer({trackRemovals:!0});return(function(c,l,u,p){let g=u.batch,y=g.keys(),_=M.resolve();return y.forEach(($=>{_=_.next((()=>p.getEntry(l,$))).next((w=>{let k=u.docVersions.get($);ie(k!==null,48541),w.version.compareTo(k)<0&&(g.applyToRemoteDocument(w,u),w.isValidDocument()&&(w.setReadTime(u.commitVersion),p.addEntry(w)))}))})),_.next((()=>c.mutationQueue.removeMutationBatch(l,g)))})(t,s,e,r).next((()=>r.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(c){let l=ee();for(let u=0;u<c.mutationResults.length;++u)c.mutationResults[u].transformResults.length>0&&(l=l.add(c.batch.mutations[u].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(s,i)))}))}function Km(n){let e=Q(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function cE(n,e){let t=Q(n),s=e.snapshotVersion,i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(r=>{let a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;let c=[];e.targetChanges.forEach(((p,g)=>{let y=i.get(g);if(!y)return;c.push(t.hi.removeMatchingKeys(r,p.removedDocuments,g).next((()=>t.hi.addMatchingKeys(r,p.addedDocuments,g))));let _=y.withSequenceNumber(r.currentSequenceNumber);e.targetMismatches.get(g)!==null?_=_.withResumeToken(Ce.EMPTY_BYTE_STRING,Y.min()).withLastLimboFreeSnapshotVersion(Y.min()):p.resumeToken.approximateByteSize()>0&&(_=_.withResumeToken(p.resumeToken,s)),i=i.insert(g,_),(function(w,k,D){return w.resumeToken.approximateByteSize()===0||k.snapshotVersion.toMicroseconds()-w.snapshotVersion.toMicroseconds()>=rE?!0:D.addedDocuments.size+D.modifiedDocuments.size+D.removedDocuments.size>0})(y,_,p)&&c.push(t.hi.updateTargetData(r,_))}));let l=St(),u=ee();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(r,p))})),c.push(lE(r,a,e.documentUpdates).next((p=>{l=p.Ls,u=p.ks}))),!s.isEqual(Y.min())){let p=t.hi.getLastRemoteSnapshotVersion(r).next((g=>t.hi.setTargetsMetadata(r,r.currentSequenceNumber,s)));c.push(p)}return M.waitFor(c).next((()=>a.apply(r))).next((()=>t.localDocuments.getLocalViewOfDocuments(r,l,u))).next((()=>l))})).then((r=>(t.Fs=i,r)))}function lE(n,e,t){let s=ee(),i=ee();return t.forEach((r=>s=s.add(r))),e.getEntries(n,s).next((r=>{let a=St();return t.forEach(((c,l)=>{let u=r.get(c);l.isFoundDocument()!==u.isFoundDocument()&&(i=i.add(c)),l.isNoDocument()&&l.version.isEqual(Y.min())?(e.removeEntry(c,l.readTime),a=a.insert(c,l)):!u.isValidDocument()||l.version.compareTo(u.version)>0||l.version.compareTo(u.version)===0&&u.hasPendingWrites?(e.addEntry(l),a=a.insert(c,l)):q(Du,"Ignoring outdated watch update for ",c,". Current version:",u.version," Watch version:",l.version)})),{Ls:a,ks:i}}))}function uE(n,e){let t=Q(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=Tu),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function dE(n,e){let t=Q(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let i;return t.hi.getTargetData(s,e).next((r=>r?(i=r,M.resolve(i)):t.hi.allocateTargetId(s).next((a=>(i=new wi(e,a,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,i).next((()=>i)))))))})).then((s=>{let i=t.Fs.get(s.targetId);return(i===null||s.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function zl(n,e,t){let s=Q(n),i=s.Fs.get(e),r=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",r,(a=>s.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!vs(a))throw a;q(Du,`Failed to update sequence numbers for target ${e}: ${a}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(i.target)}function Rf(n,e,t){let s=Q(n),i=Y.min(),r=ee();return s.persistence.runTransaction("Execute query","readwrite",(a=>(function(l,u,p){let g=Q(l),y=g.Ms.get(p);return y!==void 0?M.resolve(g.Fs.get(y)):g.hi.getTargetData(u,p)})(s,a,ot(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(a,c.targetId).next((l=>{r=l}))})).next((()=>s.Cs.getDocumentsMatchingQuery(a,e,t?i:Y.min(),t?r:ee()))).next((c=>(hE(s,Aw(e),c),{documents:c,qs:r})))))}function hE(n,e,t){let s=n.xs.get(e)||Y.min();t.forEach(((i,r)=>{r.readTime.compareTo(s)>0&&(s=r.readTime)})),n.xs.set(e,s)}var ba=class{constructor(){this.activeTargetIds=Cw()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var ql=class{constructor(){this.Fo=new ba,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new ba,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var Hl=class{xo(e){}shutdown(){}};var Pf="ConnectivityMonitor",wa=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){q(Pf,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){q(Pf,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var ea=null;function Gl(){return ea===null?ea=(function(){return 268435456+Math.round(2147483648*Math.random())})():ea++,"0x"+ea.toString(16)}var Lc="RestConnection",pE={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Kl=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${i}`,this.Ko=this.databaseId.database===la?`project_id=${s}`:`project_id=${s}&database_id=${i}`}Wo(e,t,s,i,r){let a=Gl(),c=this.Go(e,t.toUriEncodedString());q(Lc,`Sending RPC '${e}' ${a}:`,c,s);let l={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(l,i,r);let{host:u}=new URL(c),p=Lt(u);return this.jo(e,c,l,s,p).then((g=>(q(Lc,`Received RPC '${e}' ${a}: `,g),g)),(g=>{throw Kt(Lc,`RPC '${e}' ${a} failed with error: `,g,"url: ",c,"request:",s),g}))}Jo(e,t,s,i,r,a){return this.Wo(e,t,s,i,r)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+gs})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,r)=>e[r]=i)),s&&s.headers.forEach(((i,r)=>e[r]=i))}Go(e,t){let s=pE[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}};var Wl=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var Pe="WebChannelConnection",Ql=class extends Kl{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,i,r){let a=Gl();return new Promise(((c,l)=>{let u=new Rc;u.setWithCredentials(!0),u.listenOnce(Pc.COMPLETE,(()=>{try{switch(u.getLastErrorCode()){case ci.NO_ERROR:let g=u.getResponseJson();q(Pe,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(g)),c(g);break;case ci.TIMEOUT:q(Pe,`RPC '${e}' ${a} timed out`),l(new z(O.DEADLINE_EXCEEDED,"Request time out"));break;case ci.HTTP_ERROR:let y=u.getStatus();if(q(Pe,`RPC '${e}' ${a} failed with status:`,y,"response text:",u.getResponseText()),y>0){let _=u.getResponseJson();Array.isArray(_)&&(_=_[0]);let $=_?.error;if($&&$.status&&$.message){let w=(function(D){let L=D.toLowerCase().replace(/_/g,"-");return Object.values(O).indexOf(L)>=0?L:O.UNKNOWN})($.status);l(new z(w,$.message))}else l(new z(O.UNKNOWN,"Server responded with status "+u.getStatus()))}else l(new z(O.UNAVAILABLE,"Connection failed."));break;default:K(9055,{c_:e,streamId:a,l_:u.getLastErrorCode(),h_:u.getLastError()})}}finally{q(Pe,`RPC '${e}' ${a} completed.`)}}));let p=JSON.stringify(i);q(Pe,`RPC '${e}' ${a} sending request:`,i),u.send(t,"POST",p,s,15)}))}P_(e,t,s){let i=Gl(),r=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Nc(),c=$c(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(l.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(l.useFetchStreams=!0),this.zo(l.initMessageHeaders,t,s),l.encodeInitMessageHeaders=!0;let p=r.join("");q(Pe,`Creating RPC '${e}' stream ${i}: ${p}`,l);let g=a.createWebChannel(p,l);this.T_(g);let y=!1,_=!1,$=new Wl({Ho:k=>{_?q(Pe,`Not sending because RPC '${e}' stream ${i} is closed:`,k):(y||(q(Pe,`Opening RPC '${e}' stream ${i} transport.`),g.open(),y=!0),q(Pe,`RPC '${e}' stream ${i} sending:`,k),g.send(k))},Yo:()=>g.close()}),w=(k,D,L)=>{k.listen(D,(S=>{try{L(S)}catch(R){setTimeout((()=>{throw R}),0)}}))};return w(g,Hn.EventType.OPEN,(()=>{_||(q(Pe,`RPC '${e}' stream ${i} transport opened.`),$.s_())})),w(g,Hn.EventType.CLOSE,(()=>{_||(_=!0,q(Pe,`RPC '${e}' stream ${i} transport closed`),$.__(),this.I_(g))})),w(g,Hn.EventType.ERROR,(k=>{_||(_=!0,Kt(Pe,`RPC '${e}' stream ${i} transport errored. Name:`,k.name,"Message:",k.message),$.__(new z(O.UNAVAILABLE,"The operation could not be completed")))})),w(g,Hn.EventType.MESSAGE,(k=>{var D;if(!_){let L=k.data[0];ie(!!L,16349);let S=L,R=S?.error||((D=S[0])===null||D===void 0?void 0:D.error);if(R){q(Pe,`RPC '${e}' stream ${i} received error:`,R);let V=R.status,F=(function(E){let A=me[E];if(A!==void 0)return Vm(A)})(V),T=R.message;F===void 0&&(F=O.INTERNAL,T="Unknown error status: "+V+" with message "+R.message),_=!0,$.__(new z(F,T)),g.close()}else q(Pe,`RPC '${e}' stream ${i} received:`,L),$.a_(L)}})),w(c,Cc.STAT_EVENT,(k=>{k.stat===Yr.PROXY?q(Pe,`RPC '${e}' stream ${i} detected buffering proxy`):k.stat===Yr.NOPROXY&&q(Pe,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{$.o_()}),0),$}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}};function Oc(){return typeof document<"u"?document:null}function ja(n){return new gl(n,!0)}var Ea=class{constructor(e,t,s=1e3,i=1.5,r=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=i,this.A_=r,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-s);i>0&&q("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var Cf="PersistentStream",Ia=class{constructor(e,t,s,i,r,a,c,l){this.Fi=e,this.w_=s,this.S_=i,this.connection=r,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new Ea(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===O.RESOURCE_EXHAUSTED?(Et(t.toString()),Et("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===O.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,i])=>{this.b_===t&&this.W_(s,i)}),(s=>{e((()=>{let i=new z(O.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(i)}))}))}W_(e,t){let s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{s((()=>this.G_(i)))})),this.stream.onMessage((i=>{s((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return q(Cf,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(q(Cf,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},Jl=class extends Ia{constructor(e,t,s,i,r,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,i,a),this.serializer=r}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=Hw(this.serializer,e),s=(function(r){if(!("targetChange"in r))return Y.min();let a=r.targetChange;return a.targetIds&&a.targetIds.length?Y.min():a.readTime?ct(a.readTime):Y.min()})(e);return this.listener.J_(t,s)}H_(e){let t={};t.database=bl(this.serializer),t.addTarget=(function(r,a){let c,l=a.target;if(c=rl(l)?{documents:Ww(r,l)}:{query:Qw(r,l).Vt},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=Mm(r,a.resumeToken);let u=yl(r,a.expectedCount);u!==null&&(c.expectedCount=u)}else if(a.snapshotVersion.compareTo(Y.min())>0){c.readTime=ga(r,a.snapshotVersion.toTimestamp());let u=yl(r,a.expectedCount);u!==null&&(c.expectedCount=u)}return c})(this.serializer,e);let s=Yw(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){let t={};t.database=bl(this.serializer),t.removeTarget=e,this.k_(t)}},Yl=class extends Ia{constructor(e,t,s,i,r,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,i,a),this.serializer=r}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return ie(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ie(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){ie(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=Kw(e.writeResults,e.commitTime),s=ct(e.commitTime);return this.listener.ta(s,t)}na(){let e={};e.database=bl(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map((s=>Gw(this.serializer,s)))};this.k_(t)}};var Xl=class{},Zl=class extends Xl{constructor(e,t,s,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new z(O.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([r,a])=>this.connection.Wo(e,vl(t,s),i,r,a))).catch((r=>{throw r.name==="FirebaseError"?(r.code===O.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),r):new z(O.UNKNOWN,r.toString())}))}Jo(e,t,s,i,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Jo(e,vl(t,s),i,a,c,r))).catch((a=>{throw a.name==="FirebaseError"?(a.code===O.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new z(O.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}},eu=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Et(t),this._a=!1):q("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var Sn="RemoteStore",tu=class{constructor(e,t,s,i,r){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=r,this.Ea.xo((a=>{s.enqueueAndForget((async()=>{xn(this)&&(q(Sn,"Restarting streams for network reachability change."),await(async function(l){let u=Q(l);u.Ia.add(4),await ki(u),u.Aa.set("Unknown"),u.Ia.delete(4),await za(u)})(this))}))})),this.Aa=new eu(s,i)}};async function za(n){if(xn(n))for(let e of n.da)await e(!0)}async function ki(n){for(let e of n.da)await e(!1)}function Wm(n,e){let t=Q(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Mu(t)?Vu(t):_s(t).x_()&&Ou(t,e))}function Lu(n,e){let t=Q(n),s=_s(t);t.Ta.delete(e),s.x_()&&Qm(t,e),t.Ta.size===0&&(s.x_()?s.B_():xn(t)&&t.Aa.set("Unknown"))}function Ou(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Y.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}_s(n).H_(e)}function Qm(n,e){n.Ra.$e(e),_s(n).Y_(e)}function Vu(n){n.Ra=new ml({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),_s(n).start(),n.Aa.aa()}function Mu(n){return xn(n)&&!_s(n).M_()&&n.Ta.size>0}function xn(n){return Q(n).Ia.size===0}function Jm(n){n.Ra=void 0}async function fE(n){n.Aa.set("Online")}async function mE(n){n.Ta.forEach(((e,t)=>{Ou(n,e)}))}async function gE(n,e){Jm(n),Mu(n)?(n.Aa.la(e),Vu(n)):n.Aa.set("Unknown")}async function yE(n,e,t){if(n.Aa.set("Online"),e instanceof fa&&e.state===2&&e.cause)try{await(async function(i,r){let a=r.cause;for(let c of r.targetIds)i.Ta.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ta.delete(c),i.Ra.removeTarget(c))})(n,e)}catch(s){q(Sn,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await Ta(n,s)}else if(e instanceof Yn?n.Ra.Ye(e):e instanceof pa?n.Ra.it(e):n.Ra.et(e),!t.isEqual(Y.min()))try{let s=await Km(n.localStore);t.compareTo(s)>=0&&await(function(r,a){let c=r.Ra.Pt(a);return c.targetChanges.forEach(((l,u)=>{if(l.resumeToken.approximateByteSize()>0){let p=r.Ta.get(u);p&&r.Ta.set(u,p.withResumeToken(l.resumeToken,a))}})),c.targetMismatches.forEach(((l,u)=>{let p=r.Ta.get(l);if(!p)return;r.Ta.set(l,p.withResumeToken(Ce.EMPTY_BYTE_STRING,p.snapshotVersion)),Qm(r,l);let g=new wi(p.target,l,u,p.sequenceNumber);Ou(r,g)})),r.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(s){q(Sn,"Failed to raise snapshot:",s),await Ta(n,s)}}async function Ta(n,e,t){if(!vs(e))throw e;n.Ia.add(1),await ki(n),n.Aa.set("Offline"),t||(t=()=>Km(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{q(Sn,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await za(n)}))}function Ym(n,e){return e().catch((t=>Ta(n,t,e)))}async function qa(n){let e=Q(n),t=Qt(e),s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Tu;for(;vE(e);)try{let i=await uE(e.localStore,s);if(i===null){e.Pa.length===0&&t.B_();break}s=i.batchId,_E(e,i)}catch(i){await Ta(e,i)}Xm(e)&&Zm(e)}function vE(n){return xn(n)&&n.Pa.length<10}function _E(n,e){n.Pa.push(e);let t=Qt(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function Xm(n){return xn(n)&&!Qt(n).M_()&&n.Pa.length>0}function Zm(n){Qt(n).start()}async function bE(n){Qt(n).na()}async function wE(n){let e=Qt(n);for(let t of n.Pa)e.X_(t.mutations)}async function EE(n,e,t){let s=n.Pa.shift(),i=dl.from(s,e,t);await Ym(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await qa(n)}async function IE(n,e){e&&Qt(n).Z_&&await(async function(s,i){if((function(a){return Mw(a)&&a!==O.ABORTED})(i.code)){let r=s.Pa.shift();Qt(s).N_(),await Ym(s,(()=>s.remoteSyncer.rejectFailedWrite(r.batchId,i))),await qa(s)}})(n,e),Xm(n)&&Zm(n)}async function $f(n,e){let t=Q(n);t.asyncQueue.verifyOperationInProgress(),q(Sn,"RemoteStore received new credentials");let s=xn(t);t.Ia.add(3),await ki(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await za(t)}async function TE(n,e){let t=Q(n);e?(t.Ia.delete(2),await za(t)):e||(t.Ia.add(2),await ki(t),t.Aa.set("Unknown"))}function _s(n){return n.Va||(n.Va=(function(t,s,i){let r=Q(t);return r.ia(),new Jl(s,r.connection,r.authCredentials,r.appCheckCredentials,r.serializer,i)})(n.datastore,n.asyncQueue,{Zo:fE.bind(null,n),e_:mE.bind(null,n),n_:gE.bind(null,n),J_:yE.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),Mu(n)?Vu(n):n.Aa.set("Unknown")):(await n.Va.stop(),Jm(n))}))),n.Va}function Qt(n){return n.ma||(n.ma=(function(t,s,i){let r=Q(t);return r.ia(),new Yl(s,r.connection,r.authCredentials,r.appCheckCredentials,r.serializer,i)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:bE.bind(null,n),n_:IE.bind(null,n),ea:wE.bind(null,n),ta:EE.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await qa(n)):(await n.ma.stop(),n.Pa.length>0&&(q(Sn,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}var nu=class n{constructor(e,t,s,i,r){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=i,this.removalCallback=r,this.deferred=new bt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,i,r){let a=Date.now()+s,c=new n(e,t,a,i,r);return c.start(s),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new z(O.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Fu(n,e){if(Et("AsyncQueue",`${e}: ${n}`),vs(n))return new z(O.UNAVAILABLE,`${e}: ${n}`);throw n}var Aa=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||G.comparator(t.key,s.key):(t,s)=>G.comparator(t.key,s.key),this.keyedMap=li(),this.sortedSet=new he(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,r=s.getNext().key;if(!i.isEqual(r))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let s=new n;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}};var Sa=class{constructor(){this.fa=new he(G.comparator)}track(e){let t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):K(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}},ds=class n{constructor(e,t,s,i,r,a,c,l,u){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=i,this.mutatedKeys=r,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=u}static fromInitialDocuments(e,t,s,i,r){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,Aa.emptySet(t),a,s,i,!0,!1,r)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ua(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==s[i].type||!t[i].doc.isEqual(s[i].doc))return!1;return!0}};var su=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}},iu=class{constructor(){this.queries=Nf(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){let i=Q(t),r=i.queries;i.queries=Nf(),r.forEach(((a,c)=>{for(let l of c.wa)l.onError(s)}))})(this,new z(O.ABORTED,"Firestore shutting down"))}};function Nf(){return new At((n=>Am(n)),Ua)}async function AE(n,e){let t=Q(n),s=3,i=e.query,r=t.queries.get(i);r?!r.Sa()&&e.ba()&&(s=2):(r=new su,s=e.ba()?0:1);try{switch(s){case 0:r.ya=await t.onListen(i,!0);break;case 1:r.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=Fu(a,`Initialization of query '${Kn(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,r),r.wa.push(e),e.va(t.onlineState),r.ya&&e.Ca(r.ya)&&Uu(t)}async function SE(n,e){let t=Q(n),s=e.query,i=3,r=t.queries.get(s);if(r){let a=r.wa.indexOf(e);a>=0&&(r.wa.splice(a,1),r.wa.length===0?i=e.ba()?0:1:!r.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function xE(n,e){let t=Q(n),s=!1;for(let i of e){let r=i.query,a=t.queries.get(r);if(a){for(let c of a.wa)c.Ca(i)&&(s=!0);a.ya=i}}s&&Uu(t)}function kE(n,e,t){let s=Q(n),i=s.queries.get(e);if(i)for(let r of i.wa)r.onError(t);s.queries.delete(e)}function Uu(n){n.Da.forEach((e=>{e.next()}))}var ru,Df;(Df=ru||(ru={})).Fa="default",Df.Cache="cache";var au=class{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){let s=[];for(let i of e.docChanges)i.type!==3&&s.push(i);e=new ds(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=ds.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==ru.Cache}};var xa=class{constructor(e){this.key=e}},ka=class{constructor(e){this.key=e}},ou=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=ee(),this.mutatedKeys=ee(),this.Xa=Sm(e),this.eu=new Aa(this.Xa)}get tu(){return this.Ha}nu(e,t){let s=t?t.ru:new Sa,i=t?t.eu:this.eu,r=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,l=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,u=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((p,g)=>{let y=i.get(p),_=Ba(this.query,g)?g:null,$=!!y&&this.mutatedKeys.has(y.key),w=!!_&&(_.hasLocalMutations||this.mutatedKeys.has(_.key)&&_.hasCommittedMutations),k=!1;y&&_?y.data.isEqual(_.data)?$!==w&&(s.track({type:3,doc:_}),k=!0):this.iu(y,_)||(s.track({type:2,doc:_}),k=!0,(l&&this.Xa(_,l)>0||u&&this.Xa(_,u)<0)&&(c=!0)):!y&&_?(s.track({type:0,doc:_}),k=!0):y&&!_&&(s.track({type:1,doc:y}),k=!0,(l||u)&&(c=!0)),k&&(_?(a=a.add(_),r=w?r.add(p):r.delete(p)):(a=a.delete(p),r=r.delete(p)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),r=r.delete(p.key),s.track({type:1,doc:p})}return{eu:a,ru:s,Ds:c,mutatedKeys:r}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,i){let r=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let a=e.ru.pa();a.sort(((p,g)=>(function(_,$){let w=k=>{switch(k){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return K(20277,{At:k})}};return w(_)-w($)})(p.type,g.type)||this.Xa(p.doc,g.doc))),this.su(s),i=i!=null&&i;let c=t&&!i?this.ou():[],l=this.Za.size===0&&this.current&&!i?1:0,u=l!==this.Ya;return this.Ya=l,a.length!==0||u?{snapshot:new ds(this.query,e.eu,r,a,e.mutatedKeys,l===0,u,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Sa,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=ee(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));let t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new ka(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new xa(s))})),t}uu(e){this.Ha=e.qs,this.Za=ee();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return ds.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Bu="SyncEngine",cu=class{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}},lu=class{constructor(e){this.key=e,this.lu=!1}},uu=class{constructor(e,t,s,i,r,a){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=i,this.currentUser=r,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new At((c=>Am(c)),Ua),this.Tu=new Map,this.Iu=new Set,this.du=new he(G.comparator),this.Eu=new Map,this.Au=new Ii,this.Ru={},this.Vu=new Map,this.mu=Ei.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function RE(n,e,t=!0){let s=rg(n),i,r=s.Pu.get(e);return r?(s.sharedClientState.addLocalQueryTarget(r.targetId),i=r.view.cu()):i=await eg(s,e,t,!0),i}async function PE(n,e){let t=rg(n);await eg(t,e,!0,!1)}async function eg(n,e,t,s){let i=await dE(n.localStore,ot(e)),r=i.targetId,a=n.sharedClientState.addLocalQueryTarget(r,t),c;return s&&(c=await CE(n,e,r,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&Wm(n.remoteStore,i),c}async function CE(n,e,t,s,i){n.gu=(g,y,_)=>(async function(w,k,D,L){let S=k.view.nu(D);S.Ds&&(S=await Rf(w.localStore,k.query,!1).then((({documents:T})=>k.view.nu(T,S))));let R=L&&L.targetChanges.get(k.targetId),V=L&&L.targetMismatches.get(k.targetId)!=null,F=k.view.applyChanges(S,w.isPrimaryClient,R,V);return Of(w,k.targetId,F._u),F.snapshot})(n,g,y,_);let r=await Rf(n.localStore,e,!0),a=new ou(e,r.qs),c=a.nu(r.documents),l=bi.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",i),u=a.applyChanges(c,n.isPrimaryClient,l);Of(n,t,u._u);let p=new cu(e,t,a);return n.Pu.set(e,p),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),u.snapshot}async function $E(n,e,t){let s=Q(n),i=s.Pu.get(e),r=s.Tu.get(i.targetId);if(r.length>1)return s.Tu.set(i.targetId,r.filter((a=>!Ua(a,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(i.targetId),s.sharedClientState.isActiveQueryTarget(i.targetId)||await zl(s.localStore,i.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(i.targetId),t&&Lu(s.remoteStore,i.targetId),du(s,i.targetId)})).catch(ys)):(du(s,i.targetId),await zl(s.localStore,i.targetId,!0))}async function NE(n,e){let t=Q(n),s=t.Pu.get(e),i=t.Tu.get(s.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),Lu(t.remoteStore,s.targetId))}async function DE(n,e,t){let s=BE(n);try{let i=await(function(a,c){let l=Q(a),u=_e.now(),p=c.reduce(((_,$)=>_.add($.key)),ee()),g,y;return l.persistence.runTransaction("Locally write mutations","readwrite",(_=>{let $=St(),w=ee();return l.Os.getEntries(_,p).next((k=>{$=k,$.forEach(((D,L)=>{L.isValidDocument()||(w=w.add(D))}))})).next((()=>l.localDocuments.getOverlayedDocuments(_,$))).next((k=>{g=k;let D=[];for(let L of c){let S=Vw(L,g.get(L.key).overlayedDocument);S!=null&&D.push(new ut(L.key,S,vm(S.value.mapValue),wt.exists(!0)))}return l.mutationQueue.addMutationBatch(_,u,D,c)})).next((k=>{y=k;let D=k.applyToLocalDocumentSet(g,w);return l.documentOverlayCache.saveOverlays(_,k.batchId,D)}))})).then((()=>({batchId:y.batchId,changes:km(g)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(i.batchId),(function(a,c,l){let u=a.Ru[a.currentUser.toKey()];u||(u=new he(X)),u=u.insert(c,l),a.Ru[a.currentUser.toKey()]=u})(s,i.batchId,t),await Ri(s,i.changes),await qa(s.remoteStore)}catch(i){let r=Fu(i,"Failed to persist write");t.reject(r)}}async function tg(n,e){let t=Q(n);try{let s=await cE(t.localStore,e);e.targetChanges.forEach(((i,r)=>{let a=t.Eu.get(r);a&&(ie(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?ie(a.lu,14607):i.removedDocuments.size>0&&(ie(a.lu,42227),a.lu=!1))})),await Ri(t,s,e)}catch(s){await ys(s)}}function Lf(n,e,t){let s=Q(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){let i=[];s.Pu.forEach(((r,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let l=Q(a);l.onlineState=c;let u=!1;l.queries.forEach(((p,g)=>{for(let y of g.wa)y.va(c)&&(u=!0)})),u&&Uu(l)})(s.eventManager,e),i.length&&s.hu.J_(i),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function LE(n,e,t){let s=Q(n);s.sharedClientState.updateQueryState(e,"rejected",t);let i=s.Eu.get(e),r=i&&i.key;if(r){let a=new he(G.comparator);a=a.insert(r,Xe.newNoDocument(r,Y.min()));let c=ee().add(r),l=new ha(Y.min(),new Map,new he(X),a,c);await tg(s,l),s.du=s.du.remove(r),s.Eu.delete(e),ju(s)}else await zl(s.localStore,e,!1).then((()=>du(s,e,t))).catch(ys)}async function OE(n,e){let t=Q(n),s=e.batch.batchId;try{let i=await oE(t.localStore,e);sg(t,s,null),ng(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await Ri(t,i)}catch(i){await ys(i)}}async function VE(n,e,t){let s=Q(n);try{let i=await(function(a,c){let l=Q(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",(u=>{let p;return l.mutationQueue.lookupMutationBatch(u,c).next((g=>(ie(g!==null,37113),p=g.keys(),l.mutationQueue.removeMutationBatch(u,g)))).next((()=>l.mutationQueue.performConsistencyCheck(u))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(u,p,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(u,p))).next((()=>l.localDocuments.getDocuments(u,p)))}))})(s.localStore,e);sg(s,e,t),ng(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await Ri(s,i)}catch(i){await ys(i)}}function ng(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function sg(n,e,t){let s=Q(n),i=s.Ru[s.currentUser.toKey()];if(i){let r=i.get(e);r&&(t?r.reject(t):r.resolve(),i=i.remove(e)),s.Ru[s.currentUser.toKey()]=i}}function du(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||ig(n,s)}))}function ig(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Lu(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),ju(n))}function Of(n,e,t){for(let s of t)s instanceof xa?(n.Au.addReference(s.key,e),ME(n,s)):s instanceof ka?(q(Bu,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||ig(n,s.key)):K(19791,{yu:s})}function ME(n,e){let t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||(q(Bu,"New document in limbo: "+t),n.Iu.add(s),ju(n))}function ju(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new G(ce.fromString(e)),s=n.mu.next();n.Eu.set(s,new lu(t)),n.du=n.du.insert(t,s),Wm(n.remoteStore,new wi(ot(Cu(t.path)),s,"TargetPurposeLimboResolution",ts.ue))}}async function Ri(n,e,t){let s=Q(n),i=[],r=[],a=[];s.Pu.isEmpty()||(s.Pu.forEach(((c,l)=>{a.push(s.gu(l,e,t).then((u=>{var p;if((u||t)&&s.isPrimaryClient){let g=u?!u.fromCache:(p=t?.targetChanges.get(l.targetId))===null||p===void 0?void 0:p.current;s.sharedClientState.updateQueryState(l.targetId,g?"current":"not-current")}if(u){i.push(u);let g=Fl.Es(l.targetId,u);r.push(g)}})))})),await Promise.all(a),s.hu.J_(i),await(async function(l,u){let p=Q(l);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>M.forEach(u,(y=>M.forEach(y.Is,(_=>p.persistence.referenceDelegate.addReference(g,y.targetId,_))).next((()=>M.forEach(y.ds,(_=>p.persistence.referenceDelegate.removeReference(g,y.targetId,_)))))))))}catch(g){if(!vs(g))throw g;q(Du,"Failed to update sequence numbers: "+g)}for(let g of u){let y=g.targetId;if(!g.fromCache){let _=p.Fs.get(y),$=_.snapshotVersion,w=_.withLastLimboFreeSnapshotVersion($);p.Fs=p.Fs.insert(y,w)}}})(s.localStore,r))}async function FE(n,e){let t=Q(n);if(!t.currentUser.isEqual(e)){q(Bu,"User change. New user:",e.toKey());let s=await Gm(t.localStore,e);t.currentUser=e,(function(r,a){r.Vu.forEach((c=>{c.forEach((l=>{l.reject(new z(O.CANCELLED,a))}))})),r.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await Ri(t,s.Bs)}}function UE(n,e){let t=Q(n),s=t.Eu.get(e);if(s&&s.lu)return ee().add(s.key);{let i=ee(),r=t.Tu.get(e);if(!r)return i;for(let a of r){let c=t.Pu.get(a);i=i.unionWith(c.view.tu)}return i}}function rg(n){let e=Q(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=tg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=UE.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=LE.bind(null,e),e.hu.J_=xE.bind(null,e.eventManager),e.hu.pu=kE.bind(null,e.eventManager),e}function BE(n){let e=Q(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=OE.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=VE.bind(null,e),e}var hs=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ja(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return aE(this.persistence,new Bl,e.initialUser,this.serializer)}Du(e){return new va(Ml.Vi,this.serializer)}bu(e){return new ql}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};hs.provider={build:()=>new hs};var hu=class extends hs{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){ie(this.persistence.referenceDelegate instanceof _a,46915);let s=this.persistence.referenceDelegate.garbageCollector;return new Al(s,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?Ke.withCacheSize(this.cacheSizeBytes):Ke.DEFAULT;return new va((s=>_a.Vi(s,t)),this.serializer)}};var Ti=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>Lf(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=FE.bind(null,this.syncEngine),await TE(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new iu})()}createDatastore(e){let t=ja(e.databaseInfo.databaseId),s=(function(r){return new Ql(r)})(e.databaseInfo);return(function(r,a,c,l){return new Zl(r,a,c,l)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,i,r,a,c){return new tu(s,i,r,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>Lf(this.syncEngine,t,0)),(function(){return wa.C()?new wa:new Hl})())}createSyncEngine(e,t){return(function(i,r,a,c,l,u,p){let g=new uu(i,r,a,c,l,u);return p&&(g.fu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){let r=Q(i);q(Sn,"RemoteStore shutting down."),r.Ia.add(5),await ki(r),r.Ea.shutdown(),r.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Ti.provider={build:()=>new Ti};var pu=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Et("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};var Jt="FirestoreClient",fu=class{constructor(e,t,s,i,r){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=i,this.user=Ee.UNAUTHENTICATED,this.clientId=fi.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=r,this.authCredentials.start(s,(async a=>{q(Jt,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(s,(a=>(q(Jt,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new bt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let s=Fu(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}};async function Vc(n,e){n.asyncQueue.verifyOperationInProgress(),q(Jt,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async i=>{s.isEqual(i)||(await Gm(e.localStore,i),s=i)})),e.persistence.setDatabaseDeletedListener((()=>{Kt("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{q("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{Kt("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function Vf(n,e){n.asyncQueue.verifyOperationInProgress();let t=await jE(n);q(Jt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>$f(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,i)=>$f(e.remoteStore,i))),n._onlineComponents=e}async function jE(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){q(Jt,"Using user provided OfflineComponentProvider");try{await Vc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===O.FAILED_PRECONDITION||i.code===O.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;Kt("Error using user provided cache. Falling back to memory cache: "+t),await Vc(n,new hs)}}else q(Jt,"Using default OfflineComponentProvider"),await Vc(n,new hu(void 0));return n._offlineComponents}async function ag(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(q(Jt,"Using user provided OnlineComponentProvider"),await Vf(n,n._uninitializedComponentsProvider._online)):(q(Jt,"Using default OnlineComponentProvider"),await Vf(n,new Ti))),n._onlineComponents}function zE(n){return ag(n).then((e=>e.syncEngine))}async function Mf(n){let e=await ag(n),t=e.eventManager;return t.onListen=RE.bind(null,e.syncEngine),t.onUnlisten=$E.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=PE.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=NE.bind(null,e.syncEngine),t}function og(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var Ff=new Map;var cg="firestore.googleapis.com",Uf=!0,Ra=class{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new z(O.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=cg,this.ssl=Uf}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Uf;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Hm;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<sE)throw new z(O.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}tw("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=og((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new z(O.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new z(O.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new z(O.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,i){return s.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},ps=class{constructor(e,t,s,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Ra({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new z(O.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new z(O.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Ra(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new Mc;switch(s.type){case"firstParty":return new jc(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new z(O.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let s=Ff.get(t);s&&(q("ComponentProvider","Removing Datastore"),Ff.delete(t),s.terminate())})(this),Promise.resolve()}};function qE(n,e,t,s={}){var i;n=jt(n,ps);let r=Lt(e),a=n._getSettings(),c=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),l=`${e}:${t}`;r&&(ur(`https://${l}`),dr("Firestore",!0)),a.host!==cg&&a.host!==l&&Kt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u=Object.assign(Object.assign({},a),{host:l,ssl:r,emulatorOptions:s});if(!nt(u,c)&&(n._setSettings(u),s.mockUserToken)){let p,g;if(typeof s.mockUserToken=="string")p=s.mockUserToken,g=Ee.MOCK_USER;else{p=xh(s.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let y=s.mockUserToken.sub||s.mockUserToken.user_id;if(!y)throw new z(O.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new Ee(y)}n._authCredentials=new Fc(new ia(p,g))}}var fs=class n{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Ae=class n{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new zt(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(xi(t,n._jsonSchema))return new n(e,s||null,new G(ce.fromString(t.referencePath)))}};Ae._jsonSchemaVersion="firestore/documentReference/1.0",Ae._jsonSchema={type:ve("string",Ae._jsonSchemaVersion),referencePath:ve("string")};var zt=class n extends fs{constructor(e,t,s){super(e,t,Cu(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ae(this.firestore,null,new G(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Pi(n,e,...t){if(n=fe(n),Wf("collection","path",e),n instanceof ps){let s=ce.fromString(e,...t);return nf(s),new zt(n,null,s)}{if(!(n instanceof Ae||n instanceof zt))throw new z(O.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(ce.fromString(e,...t));return nf(s),new zt(n.firestore,null,s)}}function Ci(n,e,...t){if(n=fe(n),arguments.length===1&&(e=fi.newId()),Wf("doc","path",e),n instanceof ps){let s=ce.fromString(e,...t);return tf(s),new Ae(n,null,new G(s))}{if(!(n instanceof Ae||n instanceof zt))throw new z(O.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(ce.fromString(e,...t));return tf(s),new Ae(n.firestore,n instanceof zt?n.converter:null,new G(s))}}var Bf="AsyncQueue",Pa=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new Ea(this,"async_queue_retry"),this.oc=()=>{let s=Oc();s&&q(Bf,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;let t=Oc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=Oc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));let t=new bt;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!vs(e))throw e;q(Bf,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){let t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,Et("INTERNAL UNHANDLED ERROR: ",jf(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let i=nu.createAndSchedule(this,e,t,s,(r=>this.lc(r)));return this.ec.push(i),i}ac(){this.tc&&K(47125,{hc:jf(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function jf(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function zf(n){return(function(t,s){if(typeof t!="object"||t===null)return!1;let i=t;for(let r of s)if(r in i&&typeof i[r]=="function")return!0;return!1})(n,["next","error","complete"])}var Yt=class extends ps{constructor(e,t,s,i){super(e,t,s,i),this.type="firestore",this._queue=new Pa,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Pa(e),this._firestoreClient=void 0,await e}}};function lg(n,e){let t=typeof n=="object"?n:mr(),s=typeof n=="string"?n:e||la,i=qs(t,"firestore").getImmediate({identifier:s});if(!i._initialized){let r=Sh("firestore");r&&qE(i,...r)}return i}function ug(n){if(n._terminated)throw new z(O.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||HE(n),n._firestoreClient}function HE(n){var e,t,s;let i=n._freezeSettings(),r=(function(c,l,u,p){return new Kc(c,l,u,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,og(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=i.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new fu(n._authCredentials,n._appCheckCredentials,n._queue,r,n._componentsProvider&&(function(c){let l=c?._online.build();return{_offline:c?._offline.build(l),_online:l}})(n._componentsProvider))}var qt=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(Ce.fromBase64String(e))}catch(t){throw new z(O.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(Ce.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(xi(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};qt._jsonSchemaVersion="firestore/bytes/1.0",qt._jsonSchema={type:ve("string",qt._jsonSchemaVersion),bytes:ve("string")};var ms=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new z(O.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new ze(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Ai=class{constructor(e){this._methodName=e}};var Ht=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new z(O.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new z(O.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return X(this._lat,e._lat)||X(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(xi(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Ht._jsonSchemaVersion="firestore/geoPoint/1.0",Ht._jsonSchema={type:ve("string",Ht._jsonSchemaVersion),latitude:ve("number"),longitude:ve("number")};var Gt=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,i){if(s.length!==i.length)return!1;for(let r=0;r<s.length;++r)if(s[r]!==i[r])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(xi(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new z(O.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Gt._jsonSchemaVersion="firestore/vectorValue/1.0",Gt._jsonSchema={type:ve("string",Gt._jsonSchemaVersion),vectorValues:ve("object")};var GE=/^__.*__$/,mu=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new ut(e,this.data,this.fieldMask,t,this.fieldTransforms):new An(e,this.data,t,this.fieldTransforms)}},Ca=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return new ut(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function dg(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw K(40011,{Ec:n})}}var gu=class n{constructor(e,t,s,i,r,a){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=i,r===void 0&&this.Ac(),this.fieldTransforms=r||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let s=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:s,mc:!1});return i.fc(e),i}gc(e){var t;let s=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:s,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Na(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(dg(this.Ec)&&GE.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},yu=class{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||ja(e)}Dc(e,t,s,i=!1){return new gu({Ec:e,methodName:t,bc:s,path:ze.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function zu(n){let e=n._freezeSettings(),t=ja(n._databaseId);return new yu(n._databaseId,!!e.ignoreUndefinedProperties,t)}function KE(n,e,t,s,i,r={}){let a=n.Dc(r.merge||r.mergeFields?2:0,e,t,i);qu("Data must be an object, but it was:",a,s);let c=hg(s,a),l,u;if(r.merge)l=new We(a.fieldMask),u=a.fieldTransforms;else if(r.mergeFields){let p=[];for(let g of r.mergeFields){let y=vu(e,g,t);if(!a.contains(y))throw new z(O.INVALID_ARGUMENT,`Field '${y}' is specified in your field mask but missing from your input data.`);fg(p,y)||p.push(y)}l=new We(p),u=a.fieldTransforms.filter((g=>l.covers(g.field)))}else l=null,u=a.fieldTransforms;return new mu(new je(c),l,u)}var $a=class n extends Ai{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function WE(n,e,t,s){let i=n.Dc(1,e,t);qu("Data must be an object, but it was:",i,s);let r=[],a=je.empty();Xt(s,((l,u)=>{let p=Hu(e,l,t);u=fe(u);let g=i.gc(p);if(u instanceof $a)r.push(p);else{let y=$i(u,g);y!=null&&(r.push(p),a.set(p,y))}}));let c=new We(r);return new Ca(a,c,i.fieldTransforms)}function QE(n,e,t,s,i,r){let a=n.Dc(1,e,t),c=[vu(e,s,t)],l=[i];if(r.length%2!=0)throw new z(O.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let y=0;y<r.length;y+=2)c.push(vu(e,r[y])),l.push(r[y+1]);let u=[],p=je.empty();for(let y=c.length-1;y>=0;--y)if(!fg(u,c[y])){let _=c[y],$=l[y];$=fe($);let w=a.gc(_);if($ instanceof $a)u.push(_);else{let k=$i($,w);k!=null&&(u.push(_),p.set(_,k))}}let g=new We(u);return new Ca(p,g,a.fieldTransforms)}function JE(n,e,t,s=!1){return $i(t,n.Dc(s?4:3,e))}function $i(n,e){if(pg(n=fe(n)))return qu("Unsupported field value:",e,n),hg(n,e);if(n instanceof Ai)return(function(s,i){if(!dg(i.Ec))throw i.wc(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${s._methodName}() is not currently supported inside arrays`);let r=s._toFieldTransform(i);r&&i.fieldTransforms.push(r)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,i){let r=[],a=0;for(let c of s){let l=$i(c,i.yc(a));l==null&&(l={nullValue:"NULL_VALUE"}),r.push(l),a++}return{arrayValue:{values:r}}})(n,e)}return(function(s,i){if((s=fe(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return $w(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let r=_e.fromDate(s);return{timestampValue:ga(i.serializer,r)}}if(s instanceof _e){let r=new _e(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:ga(i.serializer,r)}}if(s instanceof Ht)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof qt)return{bytesValue:Mm(i.serializer,s._byteString)};if(s instanceof Ae){let r=i.databaseId,a=s.firestore._databaseId;if(!a.isEqual(r))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${r.projectId}/${r.database}`);return{referenceValue:Nu(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof Gt)return(function(a,c){return{mapValue:{fields:{[Su]:{stringValue:xu},[ns]:{arrayValue:{values:a.toArray().map((u=>{if(typeof u!="number")throw c.wc("VectorValues must only contain numeric values.");return $u(c.serializer,u)}))}}}}}})(s,i);throw i.wc(`Unsupported field value: ${Va(s)}`)})(n,e)}function hg(n,e){let t={};return um(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Xt(n,((s,i)=>{let r=$i(i,e.Vc(s));r!=null&&(t[s]=r)})),{mapValue:{fields:t}}}function pg(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof _e||n instanceof Ht||n instanceof qt||n instanceof Ae||n instanceof Ai||n instanceof Gt)}function qu(n,e,t){if(!pg(t)||!Qf(t)){let s=Va(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function vu(n,e,t){if((e=fe(e))instanceof ms)return e._internalPath;if(typeof e=="string")return Hu(n,e);throw Na("Field path arguments must be of type string or ",n,!1,void 0,t)}var YE=new RegExp("[~\\*/\\[\\]]");function Hu(n,e,t){if(e.search(YE)>=0)throw Na(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new ms(...e.split("."))._internalPath}catch{throw Na(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Na(n,e,t,s,i){let r=s&&!s.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(r||a)&&(l+=" (found",r&&(l+=` in field ${s}`),a&&(l+=` in document ${i}`),l+=")"),new z(O.INVALID_ARGUMENT,c+n+l)}function fg(n,e){return n.some((t=>t.isEqual(e)))}var Da=class{constructor(e,t,s,i,r){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=i,this._converter=r}get id(){return this._key.path.lastSegment()}get ref(){return new Ae(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new _u(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Gu("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},_u=class extends Da{data(){return super.data()}};function Gu(n,e){return typeof e=="string"?Hu(n,e):e instanceof ms?e._internalPath:e._delegate._internalPath}function XE(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new z(O.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Si=class{},bu=class extends Si{};function Ku(n,e,...t){let s=[];e instanceof Si&&s.push(e),s=s.concat(t),(function(r){let a=r.filter((l=>l instanceof wu)).length,c=r.filter((l=>l instanceof La)).length;if(a>1||a>0&&c>0)throw new z(O.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(let i of s)n=i._apply(n);return n}var La=class n extends bu{constructor(e,t,s){super(),this._field=e,this._op=t,this._value=s,this.type="where"}static _create(e,t,s){return new n(e,t,s)}_apply(e){let t=this._parse(e);return mg(e._query,t),new fs(e.firestore,e.converter,al(e._query,t))}_parse(e){let t=zu(e.firestore);return(function(r,a,c,l,u,p,g){let y;if(u.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new z(O.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){Hf(g,p);let $=[];for(let w of g)$.push(qf(l,r,w));y={arrayValue:{values:$}}}else y=qf(l,r,g)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||Hf(g,p),y=JE(c,a,g,p==="in"||p==="not-in");return ye.create(u,p,y)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Wu(n,e,t){let s=e,i=Gu("where",n);return La._create(i,s,t)}var wu=class n extends Si{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((s=>s._parse(e))).filter((s=>s.getFilters().length>0));return t.length===1?t[0]:Ze.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,r){let a=i,c=r.getFlattenedFilters();for(let l of c)mg(a,l),a=al(a,l)})(e._query,t),new fs(e.firestore,e.converter,al(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function qf(n,e,t){if(typeof(t=fe(t))=="string"){if(t==="")throw new z(O.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Tm(e)&&t.indexOf("/")!==-1)throw new z(O.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let s=e.path.child(ce.fromString(t));if(!G.isDocumentKey(s))throw new z(O.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return uf(n,new G(s))}if(t instanceof Ae)return uf(n,t._key);throw new z(O.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Va(t)}.`)}function Hf(n,e){if(!Array.isArray(n)||n.length===0)throw new z(O.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function mg(n,e){let t=(function(i,r){for(let a of i)for(let c of a.getFlattenedFilters())if(r.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new z(O.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new z(O.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var Eu=class{convertValue(e,t="none"){switch(Wt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return oe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Tt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw K(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let s={};return Xt(e,((i,r)=>{s[i]=this.convertValue(r,t)})),s}convertVectorValue(e){var t,s,i;let r=(i=(s=(t=e.fields)===null||t===void 0?void 0:t[ns].arrayValue)===null||s===void 0?void 0:s.values)===null||i===void 0?void 0:i.map((a=>oe(a.doubleValue)));return new Gt(r)}convertGeoPoint(e){return new Ht(oe(e.latitude),oe(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let s=Fa(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(yi(e));default:return null}}convertTimestamp(e){let t=It(e);return new _e(t.seconds,t.nanos)}convertDocumentKey(e,t){let s=ce.fromString(e);ie(qm(s),9688,{name:e});let i=new ua(s.get(1),s.get(3)),r=new G(s.popFirst(5));return i.isEqual(t)||Et(`Document ${r} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),r}};function ZE(n,e,t){let s;return s=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,s}var vn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},_n=class n extends Da{constructor(e,t,s,i,r,a){super(e,t,s,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=r}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Xn(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let s=this._document.data.field(Gu("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new z(O.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};_n._jsonSchemaVersion="firestore/documentSnapshot/1.0",_n._jsonSchema={type:ve("string",_n._jsonSchemaVersion),bundleSource:ve("string","DocumentSnapshot"),bundleName:ve("string"),bundle:ve("string")};var Xn=class extends _n{data(e={}){return super.data(e)}},Zn=class n{constructor(e,t,s,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new vn(i.hasPendingWrites,i.fromCache),this.query=s}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new Xn(this._firestore,this._userDataWriter,s.key,s,new vn(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new z(O.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,r){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let l=new Xn(i._firestore,i._userDataWriter,c.doc.key,c.doc,new vn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>r||c.type!==3)).map((c=>{let l=new Xn(i._firestore,i._userDataWriter,c.doc.key,c.doc,new vn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),u=-1,p=-1;return c.type!==0&&(u=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),p=a.indexOf(c.doc.key)),{type:eI(c.type),doc:l,oldIndex:u,newIndex:p}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new z(O.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=fi.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],s=[],i=[];return this.docs.forEach((r=>{r._document!==null&&(t.push(r._document),s.push(this._userDataWriter.convertObjectMap(r._document.data.value.mapValue.fields,"previous")),i.push(r.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function eI(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return K(61501,{type:n})}}Zn._jsonSchemaVersion="firestore/querySnapshot/1.0",Zn._jsonSchema={type:ve("string",Zn._jsonSchemaVersion),bundleSource:ve("string","QuerySnapshot"),bundleName:ve("string"),bundle:ve("string")};var Oa=class extends Eu{constructor(e){super(),this.firestore=e}convertBytes(e){return new qt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ae(this.firestore,null,t)}};function gg(n,e,t,...s){n=jt(n,Ae);let i=jt(n.firestore,Yt),r=zu(i),a;return a=typeof(e=fe(e))=="string"||e instanceof ms?QE(r,"updateDoc",n._key,e,t,s):WE(r,"updateDoc",n._key,e),Xu(i,[a.toMutation(n._key,wt.exists(!0))])}function Qu(n){return Xu(jt(n.firestore,Yt),[new _i(n._key,wt.none())])}function Ju(n,e){let t=jt(n.firestore,Yt),s=Ci(n),i=ZE(n.converter,e);return Xu(t,[KE(zu(n.firestore),"addDoc",s._key,i,n.converter!==null,{}).toMutation(s._key,wt.exists(!1))]).then((()=>s))}function Yu(n,...e){var t,s,i;n=fe(n);let r={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||zf(e[a])||(r=e[a++]);let c={includeMetadataChanges:r.includeMetadataChanges,source:r.source};if(zf(e[a])){let g=e[a];e[a]=(t=g.next)===null||t===void 0?void 0:t.bind(g),e[a+1]=(s=g.error)===null||s===void 0?void 0:s.bind(g),e[a+2]=(i=g.complete)===null||i===void 0?void 0:i.bind(g)}let l,u,p;if(n instanceof Ae)u=jt(n.firestore,Yt),p=Cu(n._key.path),l={next:g=>{e[a]&&e[a](tI(u,n,g))},error:e[a+1],complete:e[a+2]};else{let g=jt(n,fs);u=jt(g.firestore,Yt),p=g._query;let y=new Oa(u);l={next:_=>{e[a]&&e[a](new Zn(u,y,g,_))},error:e[a+1],complete:e[a+2]},XE(n._query)}return(function(y,_,$,w){let k=new pu(w),D=new au(_,k,$);return y.asyncQueue.enqueueAndForget((async()=>AE(await Mf(y),D))),()=>{k.Ou(),y.asyncQueue.enqueueAndForget((async()=>SE(await Mf(y),D)))}})(ug(u),p,c,l)}function Xu(n,e){return(function(s,i){let r=new bt;return s.asyncQueue.enqueueAndForget((async()=>DE(await zE(s),i,r))),r.promise})(ug(n),e)}function tI(n,e,t){let s=t.docs.get(e._key),i=new Oa(n);return new _n(n,i,e._key,s,new vn(t.hasPendingWrites,t.fromCache),e.converter)}(function(e,t=!0){(function(i){gs=i})(Ft),Mt(new He("firestore",((s,{instanceIdentifier:i,options:r})=>{let a=s.getProvider("app").getImmediate(),c=new Yt(new Uc(s.getProvider("auth-internal")),new zc(a,s.getProvider("app-check-internal")),(function(u,p){if(!Object.prototype.hasOwnProperty.apply(u.options,["projectId"]))throw new z(O.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ua(u.options.projectId,p)})(a,i),a);return r=Object.assign({useFetchStreams:t},r),c._setSettings(r),c}),"PUBLIC").setMultipleInstances(!0)),Je(Yp,Xp,e),Je(Yp,Xp,"esm2017")})();var Zu={apiKey:"AIzaSyA4xqPpLmVWDmozxSEiXi8CRpNlQW_c4PQ",appId:"1:639999146694:web:6017805d70549227c5f5c7",authDomain:"inner-tube-94flp.firebaseapp.com",messagingSenderId:"639999146694",projectId:"inner-tube-94flp",projectNumber:"639999146694",storageBucket:"inner-tube-94flp.firebasestorage.app",version:"2",firestoreDatabaseId:"quant-terminal-db"};function yg(){let n=new URL(window.location.href);return n.hostname==="127.0.0.1"?(n.hostname="localhost",window.location.replace(n.toString()),!0):!1}var vg=Ko(Zu),kn=lg(vg,Zu.firestoreDatabaseId),xt=xc(vg),Rn={CREATE:"create",UPDATE:"update",DELETE:"delete",LIST:"list",GET:"get",WRITE:"write"};function Pn(n,e,t){let s=xt.currentUser,i={error:n instanceof Error?n.message:String(n),operationType:e,path:t,authInfo:{userId:s?.uid||null,email:s?.email||null,emailVerified:s?.emailVerified??null,isAnonymous:s?.isAnonymous??null,tenantId:s?.tenantId||null,providerInfo:s?.providerData?.map(r=>({providerId:r.providerId,email:r.email}))||[]}};throw console.error("Firestore Error: ",JSON.stringify(i)),new Error(JSON.stringify(i))}async function _g(){let n=new hn;return n.setCustomParameters({prompt:"select_account"}),Sc(xt,n)}async function bg(){return Ic(xt)}function wg(n){return Ec(xt,n)}async function ed(){let n=xt.currentUser;return n?{Authorization:`Bearer ${await n.getIdToken()}`}:{}}function Eg(){try{return window.self!==window.top}catch{return!0}}function Ig(n){let e=n?.code||"";return["auth/popup-blocked","auth/popup-closed-by-user","auth/cancelled-popup-request","auth/unauthorized-domain"].includes(e)}function Tg(n,e,t){let s=Ku(Pi(kn,"watchlist"),Wu("ownerId","==",n));return Yu(s,i=>{let r=i.docs.map(a=>({id:a.id,...a.data()})).sort((a,c)=>String(c.updatedAt||"").localeCompare(String(a.updatedAt||"")));e(r)},i=>{try{Pn(i,Rn.LIST,"watchlist")}catch(r){t?.(r)}})}function Ag(n,e,t){let s=Ku(Pi(kn,"notes"),Wu("ownerId","==",n));return Yu(s,i=>{let r=i.docs.map(a=>({id:a.id,...a.data()})).sort((a,c)=>String(c.tradeDate||"").localeCompare(String(a.tradeDate||""))||String(c.updatedAt||"").localeCompare(String(a.updatedAt||"")));e(r)},i=>{try{Pn(i,Rn.LIST,"notes")}catch(r){t?.(r)}})}async function Cn(n){let e=xt.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),s={ownerId:e.uid,code:String(n.code||"").trim().slice(0,20),name:String(n.name||"").trim().slice(0,60),sector:String(n.sector||"").trim().slice(0,60),entryPlan:String(n.entryPlan||"").trim().slice(0,300),stopLoss:String(n.stopLoss||"").trim().slice(0,200),positionPlan:String(n.positionPlan||"").trim().slice(0,80),status:["watching","holding","exited","skipped"].includes(n.status)?n.status:"watching",note:String(n.note||"").trim().slice(0,600),createdAt:t,updatedAt:t};try{return await Ju(Pi(kn,"watchlist"),s)}catch(i){Pn(i,Rn.CREATE,"watchlist")}}async function td(n,e){let t=new Date().toISOString(),s={...e.sector!==void 0?{sector:String(e.sector).trim().slice(0,60)}:{},...e.entryPlan!==void 0?{entryPlan:String(e.entryPlan).trim().slice(0,300)}:{},...e.stopLoss!==void 0?{stopLoss:String(e.stopLoss).trim().slice(0,200)}:{},...e.positionPlan!==void 0?{positionPlan:String(e.positionPlan).trim().slice(0,80)}:{},...e.status!==void 0&&["watching","holding","exited","skipped"].includes(e.status)?{status:e.status}:{},...e.note!==void 0?{note:String(e.note).trim().slice(0,600)}:{},updatedAt:t};try{return await gg(Ci(kn,"watchlist",n),s)}catch(i){Pn(i,Rn.UPDATE,`watchlist/${n}`)}}async function Sg(n){try{return await Qu(Ci(kn,"watchlist",n))}catch(e){Pn(e,Rn.DELETE,`watchlist/${n}`)}}async function nd(n){let e=xt.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),s=Math.min(100,Math.max(0,Math.round(Number(n.moodScore)||50))),i={ownerId:e.uid,tradeDate:String(n.tradeDate||"").trim().slice(0,10),title:String(n.title||"").trim().slice(0,120),content:String(n.content||"").trim().slice(0,3e3),discipline:["followed","partial","violated"].includes(n.discipline)?n.discipline:"followed",moodScore:s,createdAt:t,updatedAt:t};try{return await Ju(Pi(kn,"notes"),i)}catch(r){Pn(r,Rn.CREATE,"notes")}}async function xg(n){try{return await Qu(Ci(kn,"notes",n))}catch(e){Pn(e,Rn.DELETE,`notes/${n}`)}}if(yg())throw new Error("Redirecting to localhost for authentication");var m={tab:"intraday",intradaySub:"sectors",accountSub:"focus",snapshot:null,latestSnapshot:null,fupanla:null,fupanSub:"tianti",fupanDdMode:"zb",fupanMarketMode:"tianti",fupanHighlightMode:"highlights",fupanPoolMode:"zb",clsFundDays:"d1",clsFeedFilter:"all",clsFeedQuery:"",newsSub:"live",tgArchive:null,tgArchiveLoading:!1,tgArchiveDate:"all",tgArchiveCat:"all",tgArchiveQuery:"",tgCoreRoleFilter:"all",newsPendingCount:0,newsPendingHighlight:0,newsPendingCls:null,newsPollTimer:null,sectorRadar:null,sectorRadarLoading:!1,sectorRankMode:"fused",selectedZtPlateCode:"",ztPlateStocksCache:{},ztPlateStocksLoading:!1,fupanLhbMode:"matrix",fupanLhbCat:"all",lhbStockSort:{col:"net_amt",dir:"desc"},lhbRangeDays:5,lhbRangeData:null,lhbRangeLoading:!1,lhbRangeSort:"days",historyLhbData:null,historyPoolsData:null,lhbModal:{code:null,date:null,data:null,loading:!1},lhbChartMode:"kline",lhbTlineCache:{},plateModal:{code:null,name:"",data:null,loading:!1},selectedLhbStock:null,fupanDrawdownSort:"dd",fupanThemeFilter:null,fupanReasonQuery:"",selectedFupanStock:null,fpStockChartMode:"kline",fpStockKlineCache:{},activeHistoryDate:null,selectedLadderStock:null,selectedFocusCode:null,confirmDeleteKey:null,confirmDeleteTimer:null,user:null,profile:null,proData:null,watchlist:[],notes:[],unsubWatchlist:null,unsubNotes:null,calc:{name:"\u8363\u8054\u79D1\u6280",close:12.6,ret10:90.91,ret30:85.29,limitPct:10},charts:{},theme:localStorage.getItem("qt_theme")||"dark"},Ha={watching:{label:"\u89C2\u5BDF\u4E2D",cls:"badge-accent"},holding:{label:"\u5DF2\u4ECB\u5165",cls:"badge-up"},exited:{label:"\u5DF2\u6B62\u76C8/\u51FA",cls:"badge-down"},skipped:{label:"\u5DF2\u653E\u5F03",cls:"badge-neutral"}},od={followed:{label:"\u4E25\u683C\u9075\u5B88",cls:"badge-down"},partial:{label:"\u57FA\u672C\u9075\u5B88",cls:"badge-warn"},violated:{label:"\u8FDD\u80CC\u7EAA\u5F8B",cls:"badge-up"}},Di={free:{label:"\u4F53\u9A8C\u7248",cls:"badge-neutral"},standard:{label:"\u6807\u51C6\u4F1A\u5458",cls:"badge-accent"},vip:{label:"VIP \u4F1A\u5458",cls:"badge-up"}};function h(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(n,e=2800){let t=document.getElementById("toast");t&&(t.textContent=n,t.classList.remove("hidden"),clearTimeout(j._timer),j._timer=setTimeout(()=>t.classList.add("hidden"),e))}function kg(n){let e=document.getElementById("popup-fallback-banner"),t=document.getElementById("popup-fallback-text"),s=document.getElementById("open-browser-link");!e||!s||(n&&t&&(t.textContent=n),s.href=window.location.href,e.classList.remove("hidden"))}function sI(){document.getElementById("popup-fallback-banner")?.classList.add("hidden")}function Rg(n){m.theme=n==="light"?"light":"dark",document.documentElement.setAttribute("data-theme",m.theme),localStorage.setItem("qt_theme",m.theme);let e=document.getElementById("theme-toggle");e&&(e.textContent=m.theme==="dark"?"\u2600":"\u263E");let t=document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",m.theme==="dark"?"#09090b":"#f4f4f5"),eo()}function W(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}function dt(n){if(m.charts[n]){try{m.charts[n].dispose()}catch{}delete m.charts[n]}}function Mi(n){if(!n)return"--:--";let e=new Date(Number(n)*1e3);return Number.isNaN(e.getTime())?"--:--":e.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:!1,timeZone:"Asia/Shanghai"})}function zg(n,e){return n==="danger"?`<span class="badge badge-up">${h(e||"\u6781\u5EA6\u5371\u9669")}</span>`:n==="warn"||n==="warning"?`<span class="badge badge-warn">${h(e||"\u8B66\u6212\u9632\u65AD\u677F")}</span>`:`<span class="badge badge-down">${h(e||"\u5B89\u5168\u57AB\u5145\u88D5")}</span>`}async function Ts(){Eg()&&kg("\u68C0\u6D4B\u5230\u5904\u4E8E\u5185\u5D4C\u9884\u89C8\u7A97\u53E3\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002");try{return await _g(),sI(),j("\u5DF2\u767B\u5F55 Google \u8D26\u53F7"),!0}catch(n){if(console.warn("Google \u767B\u5F55\u5F02\u5E38:",n),Ig(n)){let t=(n?.code||"")==="auth/unauthorized-domain"?"\u5F53\u524D\u57DF\u540D\u767B\u5F55\u6388\u6743\u6B63\u5728\u751F\u6548\u4E2D\uFF08\u7EA6\u9700 1 \u5206\u949F\uFF09\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u6216\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u7A97\u53E3\u6253\u5F00\u3002":"\u767B\u5F55\u5F39\u7A97\u88AB\u62E6\u622A\u6216\u5DF2\u5173\u95ED\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002";kg(t),j(t,4200)}else j(`\u767B\u5F55\u5931\u8D25\uFF1A${n?.message||"\u8BF7\u7A0D\u540E\u91CD\u8BD5"}`,3500);return!1}}async function kt(){return xt.currentUser?!0:Ts()}function cd(){let n=document.getElementById("auth-btn");if(n)if(m.user){let e=Di[m.profile?.tier||"free"]||Di.free,t=(m.user.displayName||m.user.email||"\u5DF2\u767B\u5F55").slice(0,8);n.classList.add("signed-in"),n.textContent=`${t} \xB7 ${e.label}`}else n.classList.remove("signed-in"),n.textContent="Google \u767B\u5F55"}function qg(n){return n==="github-pages"?"\u6700\u65B0\u5B9E\u65F6\u6E90":n==="cloud"?"\u4E91\u7AEF\u540C\u6B65":"\u5185\u7F6E\u57FA\u51C6"}function iI(){let n=document.getElementById("history-mode-banner"),e=document.getElementById("history-mode-text");!n||!e||(m.activeHistoryDate?(e.textContent=`\u6B63\u5728\u56DE\u770B\u5386\u53F2\u4EA4\u6613\u65E5 ${m.activeHistoryDate}\uFF08\u590D\u76D8\u65F6\u5149\u673A\u6A21\u5F0F\uFF0C\u89C2\u5BDF\u6C60\u4E0E\u7B14\u8BB0\u4ECD\u4E3A\u60A8\u5F53\u524D\u8D26\u6237\u6570\u636E\uFF09`,n.classList.remove("hidden")):n.classList.add("hidden"))}function rI(n){let e=Number(n)||0;return e<=0?"--":e>=1e8?`${(e/1e8).toFixed(2)}\u4EBF`:`${Math.round(e/1e4)}\u4E07`}function Pg(n){let e=n?.mood||{},t=Array.isArray(e.tianti_stocks)?e.tianti_stocks:[],s=new Map;t.forEach(a=>{let c=a.plate_name||a.sector||"\u5176\u4ED6";s.has(c)||s.set(c,{name:c,count:0,amount_yi:0,codes:[]});let l=s.get(c);l.count+=1,l.codes.push(String(a.code||""))});let i=[...s.values()].sort((a,c)=>c.count-a.count).slice(0,6),r=new Map;return i.forEach((a,c)=>a.codes.forEach(l=>r.set(l,{name:a.name,idx:c}))),{source:m.activeHistoryDate?"history-snapshot":"bundle-fallback",date:n?.meta?.report_date||"",market_stats:{up_count:Number(e.up_count)||0,down_count:Number(e.down_count)||0,zt_count:Number(e.zt_count)||t.length,dt_count:Number(e.dt_count)||0,broken_ratio:Number(e.broken_ratio)||0,yesterday_zt_perf:Number(e.yesterday_zt_perf)||0},theme_summary:i,ladder_stocks:t.map(a=>{let c=String(a.code||""),l=r.get(c),u=!!a.is_first_board;return{code:c,symbol:a.symbol||c,name:a.name||"",height:Number(a.height)||1,time_sec:Number(a.first_limit_time)||0,time_label:u?"\u4E00\u5B57":Mi(a.first_limit_time),is_one_word:u,plate_name:a.plate_name||a.sector||"",theme_name:l?.name||a.plate_name||"\u5176\u4ED6",theme_idx:l?l.idx:5,float_yi:rI(a.float_market_val),order_yi:"--",limit_reason:a.limit_reason||""}}),plate_reasons:[],panmian_highlights:(e.panmian_events||[]).map(a=>({time_sec:Number(a.time_sec)||0,time_label:Mi(a.time_sec),tag_name:a.tag_name||"\u5F02\u52A8",tag_type:Number(a.tag_type)||1,plate_name:a.plate_name||"",detail:a.detail||"",stocks:a.stocks||[]})),abnormal:n?.dingpan_lite?.abnormal||null,dist_bins:e.distribution_bins||{}}}function dd(){return m.activeHistoryDate?{...Pg(m.snapshot),lhb:m.historyLhbData||null,pools:m.historyPoolsData||null}:m.fupanla?{...m.fupanla,abnormal:m.fupanla.abnormal||m.snapshot?.dingpan_lite?.abnormal||null,dist_bins:m.fupanla.dist_bins||m.snapshot?.mood?.distribution_bins||{}}:Pg(m.snapshot)}function Ja(n,e=!1){m.snapshot=n,m.selectedLadderStock=null,m.selectedFupanStock=null;let t=n.meta||{},s=document.getElementById("header-date");if(s){let a=e?"\u5386\u53F2\u56DE\u653E":qg(n.source),c=!e&&t.stale_warning?` \xB7 \u6EDE\u540E${t.stale_days}\u5929`:"";s.textContent=`${t.report_date||"--"} \u2192 ${t.target_date||"--"} \xB7 ${a}${c}`}let i=n.strategy?.abnormal_radar||[];if(i.length>0){let a=i[0];m.calc={name:a.name||"\u793A\u4F8B\u6807\u7684",close:Number(a.latest_close)||10,ret10:Number(a.ret10)||0,ret30:Number(a.ret30)||0,limitPct:a.is_20cm?20:10}}let r=n.focus||[];r.length>0&&!r.some(a=>a.code===m.selectedFocusCode)&&(m.selectedFocusCode=r[0].code),iI()}function Nn(){Me(),ue(),Ve(),Zt(),As(),Ss(),Is(),eo()}var Hg="qt_cache_snapshot_v1",Gg="qt_cache_fupanla_v1";function Kg(n,e){try{localStorage.setItem(n,JSON.stringify({savedAt:Date.now(),data:e}))}catch{}}function Cg(n){try{let e=localStorage.getItem(n);if(!e)return null;let t=JSON.parse(e);return!t||!t.data||typeof t.data!="object"||Date.now()-(Number(t.savedAt)||0)>7*86400*1e3?null:t.data}catch{return null}}async function hd(){let n=await fetch("/api/snapshot");if(!n.ok)throw new Error("\u5FEB\u7167\u52A0\u8F7D\u5931\u8D25");let e=await n.json();m.latestSnapshot=e,m.activeHistoryDate=null,Kg(Hg,e),Ja(e,!1),e.meta?.stale_warning&&j(`\u63D0\u793A\uFF1A\u5F53\u524D\u5FEB\u7167\u57FA\u51C6\u65E5\u4E3A ${e.meta.report_date}\uFF08\u8DDD\u4ECA ${e.meta.stale_days} \u5929\uFF09\uFF0C\u53EF\u524D\u5F80\u300C\u60C5\u7EEA\u8D26\u6237\u300D\u68C0\u67E5\u66F4\u65B0`,4500)}async function Bi(n=!1){try{let t=await fetch(n?"/api/fupanla?force=1":"/api/fupanla");if(!t.ok)throw new Error(`HTTP ${t.status}`);let s=await t.json();m.fupanla=s,Kg(Gg,s)}catch(e){console.warn("\u83B7\u53D6 /api/fupanla \u5931\u8D25\uFF0C\u4FDD\u7559\u73B0\u6709\u7F13\u5B58/\u5FEB\u7167\u56DE\u9000:",e?.message||e),m.fupanla||(m.fupanla=null)}}async function $g(n=5){let e=m.activeHistoryDate||m.fupanla?.lhb?.date||m.fupanla?.date||"";m.lhbRangeDays=n,m.lhbRangeLoading=!0,m.tab==="fupan"&&m.fupanSub==="lhb"&&m.fupanLhbMode==="range"&&ue();try{let t=e?`?days=${n}&end=${encodeURIComponent(e)}`:`?days=${n}`,s=await fetch(`/api/lhb/range${t}`),i=await s.json();m.lhbRangeData=s.ok?i:null}catch{m.lhbRangeData=null}finally{m.lhbRangeLoading=!1,m.tab==="fupan"&&m.fupanSub==="lhb"&&m.fupanLhbMode==="range"&&ue()}}async function Dn(n=!1){m.sectorRadarLoading=!0,m.tab==="intraday"&&m.intradaySub==="sectors"&&Me();try{let e=await fetch(n?"/api/sector-radar?force=1":"/api/sector-radar"),t=await e.json();if(e.ok&&t?.available){m.sectorRadar=t;let s=t.cls_up_num?.[0]?.cls_code||"";!m.selectedZtPlateCode&&s&&(m.selectedZtPlateCode=s,pd(s))}}catch(e){console.warn("\u83B7\u53D6\u53CC\u6E90\u677F\u5757\u4E3B\u7EBF\u96F7\u8FBE\u5931\u8D25:",e?.message||e)}finally{m.sectorRadarLoading=!1,m.tab==="intraday"&&m.intradaySub==="sectors"&&Me()}}async function pd(n){let e=String(n||"").trim();if(e){if(m.selectedZtPlateCode=e,m.ztPlateStocksCache[e]){m.tab==="intraday"&&m.intradaySub==="sectors"&&Me();return}m.ztPlateStocksLoading=!0,m.tab==="intraday"&&m.intradaySub==="sectors"&&Me();try{let t=await fetch(`/api/cls/plate-up/${encodeURIComponent(e)}`),s=await t.json();t.ok&&(m.ztPlateStocksCache[e]=Array.isArray(s.stocks)?s.stocks:[])}catch{m.ztPlateStocksCache[e]=[]}finally{m.ztPlateStocksLoading=!1,m.tab==="intraday"&&m.intradaySub==="sectors"&&Me()}}}async function $n(n){let e=String(n||"").trim(),t=m.latestSnapshot?.meta?.report_date||"";if(!e||e===t){Wg();return}j(`\u6B63\u5728\u52A0\u8F7D ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C...`,2e3);try{let[s,i]=await Promise.all([fetch(`/api/snapshot/${encodeURIComponent(e)}`),fetch(`/api/lhb/by-date?date=${encodeURIComponent(e)}`).catch(()=>null)]),r=await s.json();if(!s.ok){j(r.error||`\u672A\u627E\u5230 ${e} \u7684\u5386\u53F2\u5F52\u6863`,3500);return}if(m.activeHistoryDate=e,m.lhbRangeData=null,i&&i.ok){let a=await i.json().catch(()=>null);m.historyLhbData=a?.lhb||null,m.historyPoolsData=a?.pools||null}else m.historyLhbData=null,m.historyPoolsData=null;Ja(r,!0),Nn(),j(`\u5DF2\u5207\u6362\u81F3 ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C`,2500)}catch{j("\u52A0\u8F7D\u5386\u53F2\u5FEB\u7167\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}}function Wg(){m.latestSnapshot&&(m.activeHistoryDate=null,m.historyLhbData=null,m.historyPoolsData=null,m.lhbRangeData=null,Ja(m.latestSnapshot,!1),Nn(),j(`\u5DF2\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5 ${m.latestSnapshot.meta?.report_date||""}`,2200))}async function Qg(){if(!m.user){m.profile=null,m.proData=null,cd();return}try{let n=await ed(),[e,t]=await Promise.all([fetch("/api/membership",{headers:n}),fetch("/api/strategy/pro",{headers:n})]);e.ok&&(m.profile=await e.json()),t.ok&&(m.proData=await t.json())}catch(n){console.warn("\u83B7\u53D6\u8D26\u6237\u4E0E\u8FDB\u9636\u9884\u6848\u5931\u8D25:",n)}cd(),Zt(),Ss()}function aI(){m.unsubWatchlist?.(),m.unsubNotes?.(),m.unsubWatchlist=null,m.unsubNotes=null,m.watchlist=[],m.notes=[]}function oI(n){aI(),n&&(m.unsubWatchlist=Tg(n.uid,e=>{m.watchlist=e,m.tab==="account"&&m.accountSub==="focus"&&vd()},e=>{j("\u89C2\u5BDF\u6C60\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}),m.unsubNotes=Ag(n.uid,e=>{m.notes=e,m.tab==="account"&&m.accountSub==="notes"&&dy()},e=>{j("\u590D\u76D8\u7B14\u8BB0\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}))}function Jg(n,e,t){let s=String(e||"").replace(/^(sh|sz|bj)/i,"").padStart(6,"0");for(let i of n.plate_reasons||[])for(let r of i.stocks||[])if(s&&r.code===s||t&&r.name===t)return{...r,group_plate:i.plate_name||""};return null}function cI(n){return n==="kaipanla-live"?{text:"\u5F00\u76D8\u5566\u76F4\u8FDE",cls:"badge-up"}:n==="history-snapshot"?{text:"\u5386\u53F2\u56DE\u653E",cls:"badge-accent"}:{text:"\u5FEB\u7167\u56DE\u9000",cls:"badge-neutral"}}function lI(n){if(!n||!n.available)return"";let e=[],t=new Set,s=(u,p)=>{(u||[]).forEach(g=>{let y=`${g.code}|${g.rule_short}`;t.has(y)||(t.add(y),e.push({...g,_label:p}))})};if(s(n.tomorrow_triggers,"\u660E\u65E5\u9884\u8B66"),s(n.today_triggers,"\u4ECA\u65E5\u89E6\u7EBF"),!e.length)return"";let i=e[0],r=Number(i.required_change_pct),a=Number.isFinite(r)?`${r>=0?"+":""}${r.toFixed(2)}%`:"--",c=Number(i.trigger_price)>0?`${Number(i.trigger_price).toFixed(2)}\u5143`:"--";return`
    <div class="fp-abn-strip">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">
        <span class="badge badge-up">${n.source==="kaipanla-live"?"\u5F00\u76D8\u5566\u5B9E\u65F6\u5F02\u52A8":"\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8"}</span>
        <strong>${h(i.name)}</strong>
        <span class="muted mono">${h(i.rule_short||"")} \xB7 \u504F\u79BB${Number(i.deviation_pct||0).toFixed(1)}%</span>
        <span>\u518D\u6DA8 <strong class="up mono">${a}</strong>\uFF08<span class="mono">${c}</span>\uFF09\u89E6\u7EBF${e.length>1?` \xB7 \u5171 ${e.length} \u53EA`:""}</span>
      </div>
      <button type="button" class="btn btn-sm" id="fp-goto-abnormal">\u67E5\u770B\u8FDB\u5EA6\u6761 \u2192</button>
    </div>`}function fd(n,e=!1){let t=Array.isArray(n)?n:[];return t.length?e?`
      <div class="panel" style="padding:8px 10px;margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:11px">
          <span class="badge badge-accent">\u9694\u591C\u7F8E\u80A1</span>
          ${t.slice(0,6).map(s=>`<span class="mono" style="white-space:nowrap">${h(s.name)} <strong class="${s.chg_pct>=0?"up":"down"}">${h(s.chg_str)}</strong></span>`).join('<span class="dim">\xB7</span>')}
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
              <strong>${h(s.name)}</strong>
              <span class="mono ${s.chg_pct>=0?"up":"down"}" style="font-weight:800">${h(s.chg_str)}</span>
            </div>
            <div class="mono dim" style="font-size:10px">${Number(s.last_px||0).toFixed(2)}</div>
            <div style="font-size:10px;color:var(--accent);margin-top:2px">${h(s.a_theme||"")}</div>
          </div>`).join("")}
      </div>
    </div>`:""}function uI(n){let e=Array.isArray(n)?n:[];return e.length?`
    <div class="cls-index-strip" aria-label="\u516D\u5927\u4E3B\u8981\u6307\u6570\u5B9E\u65F6\u62A5\u4EF7">
      ${e.map(t=>{let s=Number(t.change_pct)>0?"up":Number(t.change_pct)<0?"down":"muted";return`
            <div class="cls-idx-card">
              <span class="cls-idx-name">${h(t.name)}</span>
              <span class="cls-idx-px mono ${s}">${Number(t.last_px||0).toFixed(2)}</span>
              <span class="cls-idx-chg mono ${s}">${h(t.change_str||"--")}</span>
            </div>`}).join("")}
    </div>`:""}function dI(n,e=""){let t=n?.emotion?.limit_board,s=n?.limit_perf;if((!t||!Array.isArray(t.tiers)||!t.tiers.length)&&!s)return"";let i=t?.tiers||[],r=t?.counts||[],a=t?.rates||[];return`
    <div class="fp-promote-bar">
      <div style="display:flex;flex-direction:column;gap:5px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge badge-up">\u8D22\u8054\u793E\u5B9E\u65F6\u664B\u7EA7\u7387</span>
          ${e?`<span class="dim" style="font-size:10.5px">\u4E0B\u65B9\u5929\u68AF\u4E3A\u5F00\u76D8\u5566 ${h(e)} \u5F52\u6863</span>`:""}
        </div>
        ${i.length?`<div class="fp-promote-tiers">
                ${i.map((c,l)=>{let u=r[l]??"0",p=a[l]&&a[l]!=="\u8FDE\u677F\u7387"?a[l]:"";return`<span class="fp-promote-chip"><strong>${h(c)}</strong><b class="up mono">${h(u)}</b>${p?`<span class="mono muted">${h(p)}</span>`:""}</span>`}).join("")}
              </div>`:""}
      </div>
      ${s?`<div style="display:flex;flex-wrap:wrap;gap:10px;font-size:11.5px;align-items:center">
              <span>\u6DA8\u505C <strong class="up mono">${h(s.limit_up_num||"--")}</strong><span class="dim mono"> / \u6628${h(s.limit_up_num_yd||"--")}</span></span>
              <span>\u5C01\u677F <strong class="up mono">${h(s.up_ratio||"--")}</strong><span class="dim mono"> / \u6628${h(s.up_ratio_yd||"--")}</span></span>
              <span>\u8FDE\u677F <strong class="mono" style="color:var(--accent)">${h(s.continuous_limit_rate||"--")}</strong><span class="dim mono"> / \u6628${h(s.continuous_limit_rate_yd||"--")}</span></span>
            </div>`:""}
    </div>`}function Yg(n){let e=n.cls||{};if(!e.available)return`
      <div class="fp-empty-card">
        <strong>\u98CE\u53E3\u4E0E\u8D44\u91D1\u70ED\u529B\u56FE \xB7 \u6682\u65E0\u8D22\u8054\u793E\u5B9E\u65F6\u6570\u636E</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">
          \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u4E0B\u4E0D\u5C55\u793A\u76D8\u4E2D\u5B9E\u65F6\u4E3B\u7EBF\u98CE\u53E3\u4E0E\u8D44\u91D1\u6D41\uFF1B\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u5373\u53EF\u83B7\u53D6\u3002
        </p>
      </div>`;let t=e.mainline||{},s=Array.isArray(t.chances)?t.chances:[],i=Array.isArray(t.winds)?t.winds:[],r=t.styles||null,a=m.clsFundDays==="d5"?"d5":"d1",c=e.fund_heat?.[a]||{inflow:[],outflow:[]},l=Array.isArray(c.inflow)?c.inflow:[],u=Array.isArray(c.outflow)?c.outflow:[],p=Math.max(1,...l.map(k=>Math.abs(Number(k.inflow_num)||0))),g=Math.max(1,...u.map(k=>Math.abs(Number(k.inflow_num)||0))),y=`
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
          ${l.length?l.map(k=>{let D=Math.min(100,Math.round(Math.abs(Number(k.inflow_num)||0)/p*100));return`
                  <div class="cls-fund-row cls-plate-clickable" data-plate-code="${h(k.plate_code)}" data-plate-name="${h(k.plate_name)}" title="\u70B9\u51FB\u67E5\u770B ${h(k.plate_name)} \u6210\u5206\u80A1">
                    <div class="cls-fund-bar inflow" style="width:${D}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h(k.plate_name)}</strong>
                    <span class="mono ${Number(k.change_num)>=0?"up":"down"}" style="text-align:right">${h(k.change_str||"--")}</span>
                    <span class="mono up" style="text-align:right;font-weight:700">${h(k.inflow_str||"--")}</span>
                  </div>`}).join(""):'<div class="muted" style="padding:12px;font-size:12px">\u6682\u65E0\u51C0\u6D41\u5165\u6570\u636E</div>'}
        </div>
        <div class="cls-fund-col">
          <div class="cls-fund-hdr"><span class="down">\u4E3B\u529B\u51C0\u6D41\u51FA Top ${u.length}</span><span class="dim mono" style="font-weight:500">\u6DA8\u8DCC / \u51C0\u989D</span></div>
          ${u.length?u.map(k=>{let D=Math.min(100,Math.round(Math.abs(Number(k.inflow_num)||0)/g*100));return`
                  <div class="cls-fund-row cls-plate-clickable" data-plate-code="${h(k.plate_code)}" data-plate-name="${h(k.plate_name)}" title="\u70B9\u51FB\u67E5\u770B ${h(k.plate_name)} \u6210\u5206\u80A1">
                    <div class="cls-fund-bar outflow" style="width:${D}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h(k.plate_name)}</strong>
                    <span class="mono ${Number(k.change_num)>=0?"up":"down"}" style="text-align:right">${h(k.change_str||"--")}</span>
                    <span class="mono down" style="text-align:right;font-weight:700">${h(k.inflow_str||"--")}</span>
                  </div>`}).join(""):'<div class="muted" style="padding:12px;font-size:12px">\u6682\u65E0\u51C0\u6D41\u51FA\u6570\u636E</div>'}
        </div>
      </div>
    </div>`,_=s.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u4E3B\u7EBF\u673A\u4F1A \xB7 \u8D44\u91D1\u4E3B\u6218\u573A</div>
          <span class="badge badge-up">\u8D22\u8054\u793E\u4E3B\u7EBF</span>
        </div>
        <span class="panel-sub">\u70B9\u677F\u5757\u770B\u6210\u5206\u80A1 \xB7 \u70B9\u9F99\u5934\u8DF3 K \u7EBF</span>
      </div>
      ${s.map(k=>`
        <div class="cls-wind-card" style="margin-bottom:8px;border-left:3px solid var(--up)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <strong style="font-size:14px">${h(k.title)}</strong>
            <div style="display:flex;gap:5px">
              ${k.hot?`<span class="badge badge-up mono">\u70ED\u5EA6 ${h(k.hot)}</span>`:""}
              ${k.continued?`<span class="badge badge-warn mono">\u6301\u7EED ${h(k.continued)}</span>`:""}
            </div>
          </div>
          ${k.desc?`<div class="muted" style="font-size:12px;line-height:1.5">${h(k.desc)}</div>`:""}
          ${(k.plates||[]).map(D=>`
            <div style="padding-top:6px;border-top:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:5px">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:12px">
                <div>
                  <button type="button" class="btn btn-sm" style="padding:2px 7px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${h(D.plate_code)}" data-plate-name="${h(D.plate_name)}">${h(D.plate_name)} \u2192</button>
                  ${D.rise_count?`<span class="badge badge-up mono" style="margin-left:5px">${h(D.rise_count)}\u6DA8\u505C</span>`:""}
                  ${D.rise_range!==null?`<span class="mono ${Number(D.rise_range)>=0?"up":"down"}" style="margin-left:5px;font-weight:700">${Number(D.rise_range)>=0?"+":""}${Number(D.rise_range).toFixed(2)}%</span>`:""}
                </div>
                ${D.reason?`<span class="dim" style="font-size:11px">${h(D.reason)}</span>`:""}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px">
                ${(D.faucets||[]).map(L=>`
                  <button type="button" class="stock-pill" data-jump-name="${h(L.name)}" data-jump-code="${h(L.symbol||L.code)}">
                    <span>${h(L.name)}</span>
                    ${L.rise_range!==null?`<span class="mono ${Number(L.rise_range)>=0?"up":"down"}" style="font-size:10px;margin-left:3px">${Number(L.rise_range)>=0?"+":""}${Number(L.rise_range).toFixed(1)}%</span>`:""}
                    ${L.reason?`<span class="stock-pill-plate">${h(L.reason)}</span>`:""}
                  </button>`).join("")}
              </div>
            </div>`).join("")}
        </div>`).join("")}
    </div>`:"",$=i.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u4ECA\u65E5\u98CE\u53E3 \xB7 \u9F99\u5934\u68AF\u961F</div>
          <span class="badge badge-warn">${i.length} \u5927\u65B9\u5411</span>
        </div>
        <span class="panel-sub">\u70B9\u98CE\u53E3\u540D\u4E0B\u94BB\u6210\u5206\u80A1</span>
      </div>
      <div class="cls-wind-grid">
        ${i.map(k=>`
          <div class="cls-wind-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
              ${k.plate_code?`<button type="button" class="btn btn-sm" style="padding:2px 7px;font-size:12.5px;font-weight:700;color:var(--accent)" data-plate-code="${h(k.plate_code)}" data-plate-name="${h(k.title)}">${h(k.title)} \u2192</button>`:`<strong style="font-size:13px">${h(k.title)}</strong>`}
              ${k.hot?`<span class="badge badge-up mono">\u70ED\u5EA6 ${h(k.hot)}</span>`:""}
            </div>
            ${k.interpret?`<div class="muted" style="font-size:11.5px;line-height:1.45">${h(k.interpret)}</div>`:""}
            ${Array.isArray(k.faucets)&&k.faucets.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:2px">
                    ${k.faucets.map(D=>`
                      <button type="button" class="stock-pill" data-jump-name="${h(D.name)}" data-jump-code="${h(D.symbol||D.code)}">
                        <span>${h(D.name)}</span>
                        ${D.rise_range!==null?`<span class="mono ${Number(D.rise_range)>=0?"up":"down"}" style="font-size:10px;margin-left:3px">${Number(D.rise_range)>=0?"+":""}${Number(D.rise_range).toFixed(1)}%</span>`:""}
                      </button>`).join("")}
                  </div>`:""}
          </div>`).join("")}
      </div>
    </div>`:"",w=r?`
    <div class="panel" style="padding:10px 12px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge badge-neutral">\u5E02\u573A\u98CE\u683C</span>
          <strong style="font-size:13px">${h(r.title||r.index_name)}</strong>
          ${r.index_name?`<span class="mono dim" style="font-size:11px">${h(r.index_name)} 30\u65E5</span>`:""}
          ${r.index_change30?`<span class="mono ${String(r.index_change30).startsWith("-")?"down":"up"}" style="font-weight:700;font-size:12px">${h(r.index_change30)}</span>`:""}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px">
          ${(r.stacks||[]).map(k=>`
            <button type="button" class="stock-pill" data-jump-name="${h(k.name)}" data-jump-code="${h(k.symbol||k.code)}">
              ${h(k.name)} <span class="mono ${String(k.rise_range).startsWith("-")?"down":"up"}" style="font-size:10px">${h(k.rise_range)}</span>
            </button>`).join("")}
        </div>
      </div>
      ${r.interpret?`<div class="muted" style="font-size:11.5px;line-height:1.45">${h(r.interpret)}</div>`:""}
    </div>`:"";return`${_}${$}${w}${y}${fd(e.us_quotes,!1)}`}function md(){if(!window.echarts)return;let n=document.getElementById("chart-sector-scatter"),e=m.sectorRadar;if(!n||!e||!Array.isArray(e.fused_ranking)||!e.fused_ranking.length)return;dt("sectorScatter");let t=window.echarts.init(n);m.charts.sectorScatter=t;let s=W("--text-muted")||"#a1a1aa",i=W("--border")||"#27272a",r=W("--border-subtle")||"rgba(255,255,255,0.06)",a=W("--surface")||"#18181b",c=W("--text")||"#f4f4f5",l=e.fused_ranking.filter(p=>p.change_pct!==null&&p.net_yi!==null).slice(0,22),u=Math.max(100,...l.map(p=>Number(p.kpl_strength)||0));t.setOption({animation:!1,tooltip:{trigger:"item",backgroundColor:a,borderColor:i,textStyle:{color:c,fontSize:11},formatter:p=>{let g=p.data?.raw;if(!g)return"";let y=`${g.change_pct>=0?"+":""}${g.change_pct.toFixed(2)}%`,_=`${g.net_yi>=0?"+":""}${g.net_yi.toFixed(2)}\u4EBF`,$=g.kpl_strength>0?`<div>\u5F00\u76D8\u5566\u5F3A\u5EA6\uFF1A<b>${g.kpl_strength}</b></div>`:"",w=g.zt_count>0?`<div>\u6DA8\u505C\u5BB6\u6570\uFF1A<b>${g.zt_count}</b></div>`:"",k=g.leader?.name?`<div>\u98CE\u5411\u6807\uFF1A${h(g.leader.name)}</div>`:"";return`<div style="font-family:monospace"><div><b>${h(g.name)}</b>\uFF08\u7EFC\u5408 ${g.score} \u5206\uFF09</div><div>\u6DA8\u5E45\uFF1A<b>${y}</b> | \u4E3B\u529B\uFF1A<b>${_}</b></div>${$}${w}${k}</div>`}},grid:{left:48,right:20,top:24,bottom:32},xAxis:{type:"value",name:"\u6DA8\u5E45%",nameLocation:"end",nameTextStyle:{color:s,fontSize:10},axisLabel:{color:s,fontSize:10},splitLine:{lineStyle:{color:r}},axisLine:{lineStyle:{color:i}}},yAxis:{type:"value",name:"\u51C0\u989D(\u4EBF)",nameTextStyle:{color:s,fontSize:10},axisLabel:{color:s,fontSize:10},splitLine:{lineStyle:{color:r}},axisLine:{lineStyle:{color:i}}},series:[{type:"scatter",symbolSize:(p,g)=>{let y=g?.data?.raw||{};return y.kpl_strength>0?Math.max(14,Math.min(36,12+y.kpl_strength/u*24)):Math.max(12,Math.min(26,12+(y.zt_count||0)*1.6))},label:{show:!0,position:"top",color:c,fontSize:10,formatter:p=>String(p.data?.raw?.name||"").slice(0,5)},labelLayout:{hideOverlap:!0},data:l.map(p=>({value:[p.change_pct,p.net_yi],raw:p,itemStyle:{color:p.is_resonant&&p.net_yi>=0?"rgba(244,63,94,0.82)":p.net_yi>=0?"rgba(245,158,11,0.78)":"rgba(16,185,129,0.75)",borderColor:p.is_resonant?"#fff":"transparent",borderWidth:p.is_resonant?1.2:0}})),markLine:{symbol:"none",silent:!0,lineStyle:{color:s,type:"dashed",width:1,opacity:.6},label:{show:!1},data:[{xAxis:0},{yAxis:0}]}}]}),t.on("click",p=>{let g=p?.data?.raw;g&&(g.cls_code?yd(g.cls_code,g.name):j(`\u300C${g.name}\u300D\u4E3A\u5F00\u76D8\u5566\u72EC\u6709\u6307\u6570\uFF0C\u6682\u4E0D\u652F\u6301\u8D22\u8054\u793E\u6210\u5206\u80A1\u4E0B\u94BB`,2500))})}function Xg(){if(m.sectorRadarLoading&&!m.sectorRadar)return'<div class="fp-empty-card"><div class="spinner" style="margin:0 auto 10px"></div><strong>\u6B63\u5728\u878D\u5408\u5F00\u76D8\u5566\u5F3A\u5EA6\u4E0E\u8D22\u8054\u793E\u677F\u5757\u6570\u636E...</strong></div>';let n=m.sectorRadar;if(!n||!n.available)return`
      <div class="fp-empty-card">
        <strong>\u677F\u5757\u4E3B\u7EBF\u4E0E\u98CE\u5411\u6807 \xB7 \u6682\u65E0\u6570\u636E</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u62C9\u53D6\u5F00\u76D8\u5566\u5F3A\u5EA6\u699C\u4E0E\u8D22\u8054\u793E\u5B9E\u65F6\u677F\u5757\u5168\u666F\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="sec-refresh-btn" style="margin-top:10px">\u52A0\u8F7D\u53CC\u6E90\u677F\u5757\u6570\u636E</button>
      </div>`;let e=m.sectorRankMode||"fused",t=Array.isArray(n.bellwethers)?n.bellwethers:[],s=Array.isArray(n.cls_up_num)?n.cls_up_num:[],i=m.selectedZtPlateCode||s[0]?.cls_code||"",r=m.ztPlateStocksCache[i]||[],a=t.length?`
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
        ${t.map(y=>{let _=y.change_pct,$=_!=null&&Number.isFinite(Number(_));return`
            <div class="sec-bw-card" data-bw-code="${h(y.code)}" data-bw-name="${h(y.name)}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
                <span class="badge ${h(y.role_cls||"badge-neutral")}" style="font-size:9.5px;padding:1px 5px">${h(y.role)}</span>
                ${$?`<span class="mono ${Number(_)>=0?"up":"down"}" style="font-size:11.5px;font-weight:800">${Number(_)>=0?"+":""}${Number(_).toFixed(1)}%</span>`:'<span class="dim" style="font-size:10px">--</span>'}
              </div>
              <div style="display:flex;align-items:baseline;justify-content:space-between;gap:4px">
                <strong style="font-size:13px">${h(y.name)}</strong>
                <span class="mono dim" style="font-size:10px">${h(y.code)}</span>
              </div>
              <div style="font-size:10.5px;color:var(--accent);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h(y.plate_name||"")}</div>
              <div class="dim" style="font-size:10px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h(y.reason||"")}</div>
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
    </div>`,l="",u="";if(e==="kpl")u='<th>#</th><th>\u677F\u5757\uFF08\u5F00\u76D8\u5566\uFF09</th><th style="text-align:right">\u5F3A\u5EA6</th><th style="text-align:right">\u6DA8\u5E45</th><th style="text-align:right">\u4E3B\u529B\u51C0\u989D</th><th style="text-align:right">\u6210\u4EA4\u989D</th><th style="text-align:right">\u91CF\u6BD4</th>',l=(n.kpl_ranking||[]).map(y=>`
      <tr>
        <td class="mono dim">${y.rank}</td>
        <td><strong>${h(y.name)}</strong></td>
        <td class="mono up" style="text-align:right"><strong>${y.strength}</strong></td>
        <td class="mono ${y.change_pct>=0?"up":"down"}" style="text-align:right;font-weight:700">${y.change_pct>=0?"+":""}${y.change_pct.toFixed(2)}%</td>
        <td class="mono ${y.net_yi>=0?"up":"down"}" style="text-align:right">${y.net_yi>=0?"+":""}${y.net_yi.toFixed(2)}\u4EBF</td>
        <td class="mono muted" style="text-align:right">${y.amount_yi.toFixed(0)}\u4EBF</td>
        <td class="mono muted" style="text-align:right">${y.vol_ratio.toFixed(2)}</td>
      </tr>`).join("");else if(e==="concept"||e==="industry"){let y=e==="industry"?n.cls_industries||[]:n.cls_concepts||[];u='<th>#</th><th>\u677F\u5757\uFF08\u70B9\u51FB\u4E0B\u94BB\uFF09</th><th style="text-align:right">\u6DA8\u5E45</th><th style="text-align:right">\u4E3B\u529B\u51C0\u989D</th><th style="text-align:center">\u6DA8:\u8DCC</th><th style="text-align:center">\u6DA8\u505C</th><th>\u9886\u6DA8\u98CE\u5411\u6807</th>',l=y.map(_=>`
      <tr>
        <td class="mono dim">${_.rank}</td>
        <td><button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${h(_.cls_code)}" data-plate-name="${h(_.name)}">${h(_.name)} \u2192</button></td>
        <td class="mono ${_.change_pct>=0?"up":"down"}" style="text-align:right;font-weight:700">${_.change_pct>=0?"+":""}${_.change_pct.toFixed(2)}%</td>
        <td class="mono ${_.net_yi>=0?"up":"down"}" style="text-align:right">${_.net_yi>=0?"+":""}${_.net_yi.toFixed(2)}\u4EBF</td>
        <td class="mono muted" style="text-align:center;font-size:11px"><span class="up">${_.up_count}</span>:<span class="down">${_.down_count}</span></td>
        <td class="mono up" style="text-align:center;font-weight:700">${_.zt_count}</td>
        <td>${_.leader?`<button type="button" class="stock-pill" data-bw-code="${h(_.leader.code)}" data-bw-name="${h(_.leader.name)}">${h(_.leader.name)} <span class="mono ${_.leader.change_pct>=0?"up":"down"}" style="font-size:10px">${_.leader.change_pct>=0?"+":""}${_.leader.change_pct.toFixed(1)}%</span></button>`:"--"}</td>
      </tr>`).join("")}else u='<th>#</th><th>\u677F\u5757 / \u5171\u632F\u6807\u7B7E</th><th style="text-align:left">\u4E3B\u7EBF\u5206</th><th style="text-align:right">\u5F3A\u5EA6</th><th style="text-align:right">\u6DA8\u5E45</th><th style="text-align:right">\u4E3B\u529B\u51C0\u989D</th><th style="text-align:center">\u6DA8\u505C</th><th>\u9886\u6DA8\u98CE\u5411\u6807</th>',l=(n.fused_ranking||[]).map((y,_)=>`
      <tr>
        <td class="mono dim">${_+1}</td>
        <td style="min-width:130px">
          <div>
            ${y.cls_code?`<button type="button" class="btn btn-sm" style="padding:1px 6px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${h(y.cls_code)}" data-plate-name="${h(y.name)}">${h(y.name)} \u2192</button>`:`<strong>${h(y.name)}</strong>`}
          </div>
          ${y.tags?.length?`<div style="display:flex;gap:3px;flex-wrap:wrap;margin-top:3px">${y.tags.map($=>`<span class="badge ${h($.cls)}" style="font-size:9px;padding:1px 4px">${h($.label)}</span>`).join("")}</div>`:""}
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
        <td>${y.leader?`<button type="button" class="stock-pill" data-bw-code="${h(y.leader.code)}" data-bw-name="${h(y.leader.name)}">${h(y.leader.name)}</button>`:"--"}</td>
      </tr>`).join("");let p=`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u53CC\u6E90\u5171\u632F\u4E3B\u7EBF\u8BC4\u5206\u699C</div>
          <span class="badge badge-warn">\u5F00\u76D8\u5566\u5F3A\u5EA6 \xD7 \u8D22\u8054\u793E\u8D44\u91D1/\u5BBD\u5EA6</span>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          ${[["fused","\u7EFC\u5408\u5171\u632F"],["kpl","\u5F00\u76D8\u5566\u5F3A\u5EA6"],["concept","\u8D22\u8054\u793E\u6982\u5FF5"],["industry","\u884C\u4E1A\u4E3B\u7EBF"]].map(([y,_])=>`<button type="button" class="chip ${e===y?"active":""}" data-sec-rmode="${y}">${_}</button>`).join("")}
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr>${u}</tr></thead>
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
            <button type="button" class="sec-zt-pitem ${y.cls_code===i?"active":""}" data-zt-pcode="${h(y.cls_code)}">
              <span>${h(y.name)}</span>
              <span class="badge badge-up mono" style="font-size:10px">${y.up_num}\u5BB6</span>
            </button>`).join("")}
        </div>
        <div class="sec-zt-right">
          ${m.ztPlateStocksLoading&&!r.length?'<div class="muted" style="padding:40px 0;text-align:center;font-size:12px">\u6B63\u5728\u52A0\u8F7D\u6DA8\u505C\u660E\u7EC6...</div>':r.length?`
                <div style="display:flex;flex-wrap:wrap;gap:6px">
                  ${r.map(y=>`
                    <button type="button" class="stock-pill" data-bw-code="${h(y.code)}" data-bw-name="${h(y.name)}" style="padding:5px 9px">
                      <strong>${h(y.name)}</strong>
                      <span class="mono ${y.change_num>=0?"up":"down"}" style="margin-left:4px;font-size:11px;font-weight:700">${h(y.change)}</span>
                    </button>`).join("")}
                </div>`:'<div class="muted" style="padding:40px 0;text-align:center;font-size:12px">\u70B9\u51FB\u5DE6\u4FA7\u677F\u5757\u67E5\u770B\u5B9E\u65F6\u6DA8\u505C/\u5927\u6DA8\u660E\u7EC6</div>'}
        </div>
      </div>
    </div>`:"";return`${a}${c}${p}${g}`}function Ng(n){let e=m.fupanMarketMode,t="";if(e==="sectors")return`${t}${Xg()}`;if(e==="cls")return`${t}${Yg(n)}`;if(e==="lhb"){let R=n.lhb||{},V=Array.isArray(R.items)?[...R.items]:[],F=Array.isArray(R.seat_matrix)?R.seat_matrix:[],T=R.stock_seats||{},b=m.fupanLhbMode||"matrix",E=m.fupanLhbCat||"all";if(!R.available||!V.length&&!F.length)return`
        ${t}
        <div class="fp-empty-card">
          <strong>\u9F99\u864E\u699C\u52A8\u5411 \xB7 \u6682\u65E0\u5F53\u65E5\u699C\u5355\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6216\u76D8\u540E\u699C\u5355\u5C1A\u672A\u53D1\u5E03\u65F6\u6682\u4E0D\u5C55\u793A\uFF0C\u56DE\u5230\u6700\u65B0\u6536\u76D8\u540E\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u3002
          </p>
        </div>`;let A=U=>{let te=Number(U)||0,J=Math.abs(te),De=te<0?"-":"";if(J>=1e8)return`${De}${(J/1e8).toFixed(2)}\u4EBF`;if(J>=1e4){let en=J/1e4;return`${De}${en>=100?Math.round(en):en.toFixed(1)}\u4E07`}return`${De}${Math.round(J)}\u5143`},x={inst:{text:"\u673A\u6784",cls:"lhb-cat-inst"},north:{text:"\u5317\u5411",cls:"lhb-cat-north"},youzi:{text:"\u6E38\u8D44",cls:"lhb-cat-youzi"},foreign:{text:"\u5916\u8D44",cls:"lhb-cat-foreign"},quant:{text:"\u91CF\u5316",cls:"lhb-cat-quant"},retail:{text:"\u6563\u6237",cls:"lhb-cat-retail"}},C=F.filter(U=>E==="all"?!0:E==="inst"?U.category==="inst"||U.category==="north":E==="quant"?U.category==="quant"||U.category==="foreign":U.category===E),I=m.selectedLhbStock,pe=I?V.find(U=>U.code===I):null,Rt=I?T[I]:null,_d=I?`
        <div id="lhb-stock-drawer" class="panel" style="border-left:3px solid var(--accent)">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:15px">${h(pe?.name||I)}</strong>
              <span class="mono dim" style="margin-left:6px">${h(pe?.symbol||I)}</span>
              ${pe?.is_3day?'<span class="lhb-tag-3d" style="margin-left:5px;padding:1px 4px">3\u65E5</span>':""}
              ${pe?`<span class="mono ${pe.change_pct>=0?"up":"down"}" style="margin-left:8px;font-weight:700">${pe.change_pct>=0?"+":""}${pe.change_pct.toFixed(2)}%</span>`:""}
            </div>
            <button type="button" class="icon-btn" id="lhb-close-drawer" aria-label="\u5173\u95ED\u5E2D\u4F4D\u8BE6\u60C5">\u2715</button>
          </div>
          ${pe?.reason?`<div class="item-desc" style="margin-top:4px">${h(pe.reason)}</div>`:""}
          ${(pe?.seat_tags||[]).length?`<div class="lhb-seat-row-tags" style="margin-top:6px">
                  ${pe.seat_tags.map(U=>`<span class="lhb-cat-badge ${x[U.category]?.cls||"lhb-cat-quant"}">${h(U.label)}</span>`).join("")}
                </div>`:""}
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="up">\u4E70\u5165\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(Rt?.buy||[]).slice(0,5).map(U=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${U.tag?`<span class="lhb-cat-badge ${x[U.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${h(U.tag)}</span>`:""}
                    <span class="muted">${h(U.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono up" style="white-space:nowrap">${A(U.buy_amt)}</strong>
                </div>`).join("")||'<div class="dim" style="font-size:11px">\u6682\u65E0\u660E\u7EC6</div>'}
            </div>
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="down">\u5356\u51FA\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(Rt?.sell||[]).slice(0,5).map(U=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${U.tag?`<span class="lhb-cat-badge ${x[U.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${h(U.tag)}</span>`:""}
                    <span class="muted">${h(U.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono down" style="white-space:nowrap">-${A(U.sell_amt)}</strong>
                </div>`).join("")||'<div class="dim" style="font-size:11px">\u6682\u65E0\u660E\u7EC6</div>'}
            </div>
          </div>
          <div class="drawer-actions">
            <button type="button" class="btn btn-sm" id="lhb-open-kline">\u770B\u65E5 K \u7EBF \u2192</button>
            <button type="button" class="btn btn-primary btn-sm" id="lhb-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
          </div>
        </div>`:"",qe=`
      <div class="panel" style="padding:10px 12px">
        <div class="panel-header" style="margin-bottom:8px;flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u9F99\u864E\u699C\u52A8\u5411</div>
            <span class="badge badge-accent">${m.activeHistoryDate?"\u5386\u53F2\u56DE\u653E":"\u5F53\u65E5\u4E0A\u699C"} ${V.length} \u53EA \xB7 ${h(R.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="chip ${b==="matrix"?"active":""}" data-fp-lhb="matrix">\u5E2D\u4F4D\u77E9\u9635</button>
            <button type="button" class="chip ${b==="stocks"?"active":""}" data-fp-lhb="stocks">\u80A1\u7968</button>
            <button type="button" class="chip ${b==="dept"?"active":""}" data-fp-lhb="dept">\u8425\u4E1A\u90E8</button>
            <button type="button" class="chip ${b==="range"?"active":""}" data-fp-lhb="range">\u533A\u95F4\u699C</button>
          </div>
        </div>
        ${b==="matrix"?`<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px">
                ${[["all",`\u5168\u90E8(${F.length})`],["inst","\u673A\u6784/\u5317\u5411"],["youzi","\u4E00\u7EBF\u6E38\u8D44"],["quant","\u5916\u8D44/\u91CF\u5316"],["retail","\u6563\u6237\u5E2D\u4F4D"]].map(([U,te])=>`<button type="button" class="btn btn-sm ${E===U?"btn-primary":""}" style="padding:3px 9px;font-size:11px;white-space:nowrap" data-fp-lhbcat="${U}">${te}</button>`).join("")}
              </div>`:b==="range"?`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                  ${[3,5,10].map(U=>`<button type="button" class="btn btn-sm ${m.lhbRangeDays===U?"btn-primary":""}" style="padding:3px 10px;font-size:11px" data-lhb-rdays="${U}">\u8FD1${U}\u65E5</button>`).join("")}
                  <span class="dim" style="font-size:11px;margin-left:4px">\u6392\u5E8F\uFF1A</span>
                  <button type="button" class="btn btn-sm ${m.lhbRangeSort==="days"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="days">\u6309\u4E0A\u699C\u5929\u6570</button>
                  <button type="button" class="btn btn-sm ${m.lhbRangeSort==="net"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="net">\u6309\u533A\u95F4\u51C0\u4E70</button>
                </div>`:""}
        <div class="dim" style="font-size:10px;margin-top:6px">
          \u6E38\u8D44\u6807\u7B7E\u6309\u8FD1\u4E00\u5E74\u516C\u5F00\u62A5\u9053\u6574\u7406\uFF08\u5DF2\u9002\u914D\u56FD\u6CF0\u6D77\u901A\u66F4\u540D\uFF09\uFF1B\u70B9\u51FB\u4EFB\u610F\u80A1\u7968\u5F39\u51FA <strong>65\u65E5 K \u7EBF\u7EA2\u300C\u699C\u300D\u6253\u70B9 + \u4E70\u5356\u8425\u4E1A\u90E8\u53CC\u884C\u91D1\u989D</strong> \u8BE6\u60C5\u3002
        </div>
      </div>`;if(b==="matrix")return`
        ${t}
        ${qe}
        <div class="lhb-matrix">
          ${C.map(U=>{let te=x[U.category]||x.quant;return`
                <div class="lhb-row">
                  <div class="lhb-seat-col" title="${h(U.tag_note||"")}">
                    <div class="lhb-seat-sticky">
                      <span class="lhb-cat-badge ${te.cls}">${te.text}</span>
                      <div class="lhb-seat-name">${h(U.label)}</div>
                      ${U.buy_total>0?`<div class="lhb-seat-stat mono up">\u4E70: ${A(U.buy_total)}</div>`:""}
                      ${U.sell_total<0?`<div class="lhb-seat-stat mono down">\u5356: ${A(U.sell_total)}</div>`:""}
                    </div>
                  </div>
                  <div class="lhb-stocks-grid">
                    ${(U.stocks||[]).map(J=>`
                      <button type="button" class="lhb-stock-cell" data-lhb-open="${h(J.code)}">
                        <span class="lhb-sname-wrap">
                          <span class="lhb-sname">${h(J.name)}</span>
                          ${J.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </span>
                        <span class="lhb-amt mono ${J.amount>=0?"up":"down"}">(${A(J.amount)})</span>
                      </button>`).join("")}
                  </div>
                </div>`}).join("")}
        </div>`;if(b==="range"){if(m.lhbRangeLoading)return`${t}${qe}<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u805A\u5408\u8FD1 ${m.lhbRangeDays} \u65E5\u9F99\u864E\u699C\u4E0A\u699C\u9891\u6B21...</p></div>`;let U=m.lhbRangeData,te=Array.isArray(U?.items)?[...U.items]:[];return te.length?(te.sort((J,De)=>m.lhbRangeSort==="net"?De.net_total-J.net_total:De.days_count-J.days_count||De.net_total-J.net_total),`
        ${t}
        ${qe}
        <div class="panel">
          <div class="panel-header" style="flex-wrap:wrap">
            <div class="panel-title">\u8FD1 ${h(U.days)} \u65E5\u53CD\u590D\u4E0A\u699C\u62B1\u56E2\u699C</div>
            <span class="panel-sub mono">${h(U.start_date)} ~ ${h(U.end_date)}</span>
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
                ${te.map(J=>`
                  <tr class="clickable" data-lhb-open="${h(J.code)}" data-lhb-date="${h(J.latest_date)}">
                    <td>
                      <div class="lhb-sname-wrap">
                        <strong>${h(J.name)}</strong>
                        ${J.has_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                      </div>
                      <div class="mono dim" style="font-size:10px">${h(J.code)} \xB7 \u6700\u8FD1 ${h(String(J.latest_date).slice(5))}</div>
                    </td>
                    <td style="text-align:center"><span class="badge ${J.days_count>=3?"badge-up":"badge-warn"} mono">${h(J.days_count)}\u5929</span></td>
                    <td class="mono ${J.net_total>=0?"up":"down"}" style="text-align:right"><strong>${J.net_total>=0?"+":""}${A(J.net_total)}</strong></td>
                    <td class="mono muted" style="text-align:right">${(J.buy_total/1e8).toFixed(2)}/${(J.sell_total/1e8).toFixed(2)}</td>
                    <td class="mono ${J.latest_pct>=0?"up":"down"}" style="text-align:right">${J.latest_pct>=0?"+":""}${J.latest_pct.toFixed(2)}%</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`):`${t}${qe}<div class="fp-empty-card">\u6682\u65E0\u533A\u95F4\u9F99\u864E\u699C\u6570\u636E</div>`}if(b==="dept"){let U=Array.isArray(R.dept_ranking)?R.dept_ranking:[];return`
        ${t}
        ${qe}
        <div class="panel">
          <div class="panel-header">
            <div class="panel-title">\u6D3B\u8DC3\u8425\u4E1A\u90E8\u6392\u884C</div>
            <span class="panel-sub mono">Top ${U.length}\uFF08\u6309\u603B\u6210\u4EA4\u989D\uFF09</span>
          </div>
          ${U.map(te=>`
            <div class="list-item">
              <div class="item-top" style="flex-wrap:wrap;gap:6px">
                <div style="min-width:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  ${te.tag?`<span class="lhb-cat-badge ${x[te.category]?.cls||"lhb-cat-quant"}">${h(te.tag)}</span>`:""}
                  <strong style="font-size:12px">${h(te.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</strong>
                </div>
                <div class="mono" style="font-size:11px;display:flex;gap:8px;white-space:nowrap">
                  <span class="up">\u4E70 ${A(te.buy_total)}</span>
                  <span class="down">\u5356 ${A(te.sell_total)}</span>
                  <strong class="${te.net_total>=0?"up":"down"}">\u51C0 ${te.net_total>=0?"+":""}${A(te.net_total)}</strong>
                </div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                ${(te.stocks||[]).map(J=>`
                  <button type="button" class="stock-pill" data-lhb-open="${h(J.code)}">
                    <span>${h(J.name)}</span>
                    ${J.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                    <span class="mono ${J.net_amt>=0?"up":"down"}" style="font-size:10px">${J.net_amt>=0?"+":""}${A(J.net_amt)}</span>
                  </button>`).join("")}
              </div>
            </div>`).join("")}
        </div>`}let $e=m.lhbStockSort||{col:"net_amt",dir:"desc"},Pt=(U,te)=>Number(U[te])||0,ji=[...V].sort((U,te)=>$e.dir==="asc"?Pt(U,$e.col)-Pt(te,$e.col):Pt(te,$e.col)-Pt(U,$e.col)),Ct=U=>$e.col===U?$e.dir==="asc"?" \u25B2":" \u25BC":" \u2195",Ne=U=>$e.col===U?"active":"",le=U=>$e.col===U?"lhb-sort-col-active":"";return`
      ${t}
      ${qe}
      <div class="panel">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>\u80A1\u7968 / \u884C\u4E1A / \u5E2D\u4F4D</th>
                <th class="lhb-sort-th ${Ne("change_pct")}" data-lhb-sort="change_pct" style="text-align:right">\u6DA8\u5E45${Ct("change_pct")}</th>
                <th class="lhb-sort-th ${Ne("net_amt")}" data-lhb-sort="net_amt" style="text-align:right">\u51C0\u4E70\u5165${Ct("net_amt")}</th>
                <th class="lhb-sort-th ${Ne("turnover_pct")}" data-lhb-sort="turnover_pct" style="text-align:right">\u6362\u624B${Ct("turnover_pct")}</th>
                <th class="lhb-sort-th ${Ne("accum_amount")}" data-lhb-sort="accum_amount" style="text-align:right">\u6210\u4EA4\u989D${Ct("accum_amount")}</th>
                <th class="lhb-sort-th ${Ne("free_cap")}" data-lhb-sort="free_cap" style="text-align:right">\u6D41\u901A\u5E02\u503C${Ct("free_cap")}</th>
                <th class="lhb-sort-th ${Ne("total_cap")}" data-lhb-sort="total_cap" style="text-align:right">\u603B\u5E02\u503C${Ct("total_cap")}</th>
              </tr>
            </thead>
            <tbody>
              ${ji.map(U=>{let te=`${U.net_amt>=0?"+":""}${A(U.net_amt)}`,J=U.accum_amount>0?A(U.accum_amount):"--",De=U.free_cap>0?A(U.free_cap):"--",en=U.total_cap>0?A(U.total_cap):"--";return`
                    <tr class="clickable" data-lhb-open="${h(U.code)}">
                      <td>
                        <div class="lhb-sname-wrap">
                          <strong>${h(U.name)}</strong>
                          ${U.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </div>
                        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:10px">
                          <span class="mono dim">${h(U.code)}</span>
                          ${U.industry?`<span style="color:var(--accent)">${h(U.industry)}</span>`:""}
                        </div>
                        ${(U.seat_tags||[]).length?`<div class="lhb-seat-row-tags">
                                ${U.seat_tags.map(zi=>`<span class="lhb-cat-badge ${x[zi.category]?.cls||"lhb-cat-quant"}">${h(zi.label)}</span>`).join("")}
                              </div>`:""}
                      </td>
                      <td class="mono ${le("change_pct")} ${U.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${U.change_pct>=0?"+":""}${U.change_pct.toFixed(2)}%</strong></td>
                      <td class="mono ${le("net_amt")} ${U.net_amt>=0?"up":"down"}" style="text-align:right"><strong>${te}</strong></td>
                      <td class="mono ${le("turnover_pct")} muted" style="text-align:right">${U.turnover_pct>0?`${U.turnover_pct.toFixed(1)}%`:"--"}</td>
                      <td class="mono ${le("accum_amount")}" style="text-align:right">${J}</td>
                      <td class="mono ${le("free_cap")} muted" style="text-align:right">${De}</td>
                      <td class="mono ${le("total_cap")} muted" style="text-align:right">${en}</td>
                    </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>`}let s=Array.isArray(n.theme_summary)?n.theme_summary.slice(0,6):[],i=Array.isArray(n.ladder_stocks)?n.ladder_stocks:[],r=m.fupanThemeFilter,a=s.length?`
      <div class="fp-theme-grid">
        ${s.map((R,V)=>{let F=r===R.name,T=Number(R.amount_yi)||0,b=T>0?`\u6210\u4EA4\u989D${Math.floor(T)}\u4EBF`:"\u70B9\u51FB\u7B5B\u9009\u9AD8\u4EAE";return`
              <button type="button" class="fp-theme-card ${F?"active":""}" data-fp-theme="${h(R.name)}">
                <div class="fp-theme-name tc-${V%6}">${h(R.name)}(${h(R.count)})</div>
                <div class="fp-theme-amt mono">${b}</div>
              </button>`}).join("")}
      </div>
      ${r?`<div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;padding:0 2px">
               <span class="muted">\u5DF2\u7B5B\u9009\u9AD8\u4EAE\u9898\u6750\uFF1A<strong class="up">${h(r)}</strong></span>
               <button type="button" class="btn btn-sm" id="fp-clear-theme">\u6E05\u9664\u7B5B\u9009</button>
             </div>`:""}`:"",c=new Map;i.forEach(R=>{let V=Math.max(1,Number(R.height)||1);c.has(V)||c.set(V,[]),c.get(V).push(R)});let l=[...c.keys()].sort((R,V)=>V-R);l.forEach(R=>{c.get(R).sort((V,F)=>V.is_one_word!==F.is_one_word?V.is_one_word?-1:1:(Number(V.time_sec)||0)-(Number(F.time_sec)||0))});let u=new Map;(n.plate_reasons||[]).forEach(R=>{(R.stocks||[]).forEach(V=>{V.code&&V.amount_yi&&V.amount_yi!=="--"&&u.set(V.code,V.amount_yi)})});let p=l.length?`
      <div class="fp-matrix">
        ${l.map(R=>{let V=R===1?"\u9996\u677F":`${R}\u677F`,F=c.get(R);return`
              <div class="fp-row">
                <div class="fp-row-label mono">${V}</div>
                <div class="fp-row-cells">
                  ${F.map(T=>{let b=m.selectedFupanStock===T.code,E=!r||T.theme_name===r||T.plate_name===r,A=`tc-${Math.min(5,Math.max(0,Number(T.theme_idx??5)))}`,x=T.amount_yi||u.get(T.code)||"",C=x.endsWith("\u4EBF")&&parseFloat(x)>=10;return`
                        <button type="button" class="fp-cell ${b?"selected":""} ${E?"":"dimmed"}" data-fp-stock="${h(T.code)}">
                          ${x?`<span class="fp-amt mono ${C?"big":""}">${h(x)}</span>`:""}
                          <span class="fp-time mono ${T.is_one_word?"oneword":""}">${h(T.time_label||"--:--")}</span>
                          <span class="fp-sname">${h(T.name)}</span>
                          <span class="fp-splate ${A}">${h(T.plate_name||T.theme_name||"")}</span>
                        </button>`}).join("")}
                </div>
              </div>`}).join("")}
      </div>`:'<div class="fp-empty-card">\u6682\u65E0\u6DA8\u505C\u5929\u68AF\u6570\u636E</div>',g=i.find(R=>R.code===m.selectedFupanStock),y=g?Jg(n,g.code,g.name):null,_=Array.isArray(m.snapshot?.focus)?m.snapshot.focus:[],$=g?_.find(R=>R.name===g.name||R.code===g.symbol||String(R.code||"").endsWith(g.code)):null,w=m.fpStockChartMode||"kline",k=g&&(y?.amount_yi||g.amount_yi||u.get(g.code))||"--",D=g?`
      <div id="fp-stock-drawer" class="panel" style="border-left:3px solid var(--up)">
        <div class="item-top" style="flex-wrap:wrap">
          <div>
            <strong style="font-size:15px">${h(g.name)}</strong>
            <span class="mono dim" style="margin-left:6px">${h(g.symbol||g.code)}</span>
            <span class="badge badge-up mono" style="margin-left:6px">${h(y?.height_desc||(g.height===1?"\u9996\u677F":`${g.height}\u677F`))}</span>
            <span class="badge badge-neutral" style="margin-left:4px">${h(g.plate_name||g.theme_name||"")}</span>
          </div>
          <button type="button" class="icon-btn" id="fp-close-drawer" aria-label="\u5173\u95ED\u8BE6\u60C5">\u2715</button>
        </div>
        <div class="sub-facts">
          <span class="sub-fact-pill mono">\u6210\u4EA4\u989D\uFF1A${h(k)}</span>
          <span class="sub-fact-pill mono">\u5C01\u677F\uFF1A${h(g.time_label||"--:--")}</span>
          <span class="sub-fact-pill mono">\u5B9E\u9645\u6D41\u901A\uFF1A${h(y?.float_yi||g.float_yi||"--")}</span>
          <span class="sub-fact-pill mono">\u5C01\u5355\uFF1A${h(y?.order_yi||g.order_yi||"--")}</span>
          ${y?`<span class="sub-fact-pill">\u5F00\u677F\uFF1A${h(y.opened||"--")}</span>`:""}
          ${y?.turnover_pct?`<span class="sub-fact-pill mono">\u6362\u624B\uFF1A${y.turnover_pct.toFixed(1)}%</span>`:""}
        </div>
        <div class="fp-reason-body">${h(y?.reason_text||g.limit_reason||"\u6682\u65E0\u8BE6\u7EC6\u6DA8\u505C\u903B\u8F91\u8BF4\u660E\uFF0C\u53EF\u5207\u6362\u81F3\u300C\u6DA8\u505C\u539F\u56E0\u300D\u67E5\u770B")}</div>
        <div style="margin-top:10px;padding:10px 10px 6px;border-radius:8px;background:var(--surface-2);border:1px solid var(--border-subtle)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;margin-bottom:6px">
            <div style="display:flex;gap:5px;flex-wrap:wrap">
              <button type="button" class="chip ${w==="kline"?"active":""}" data-fp-cmode="kline">\u65E5K (65\u65E5)</button>
              <button type="button" class="chip ${w==="tline1"?"active":""}" data-fp-cmode="tline1">\u5F53\u65E5\u5206\u65F6</button>
              <button type="button" class="chip ${w==="tline5"?"active":""}" data-fp-cmode="tline5">5\u65E5\u5206\u65F6</button>
            </div>
            <span class="dim mono" id="fp-chart-hint" style="font-size:10.5px">${w==="kline"?"\u524D\u590D\u6743 \xB7 MA5/10/20 \xB7 \u91CF\u80FDVOL5/10 \xB7 \u7EA2\u300C\u699C\u300D\u53EF\u70B9":w==="tline1"?"\u817E\u8BAF\u5206\u949F + \u5747\u4EF7\u7EBF":"\u8D22\u8054\u793E 5 \u65E5\u5206\u65F6"}</span>
          </div>
          <div id="chart-fp-stock-kline" style="width:100%;height:280px"></div>
        </div>
        <div class="drawer-actions">
          <button type="button" class="btn btn-primary btn-sm" id="fp-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
          <button type="button" class="btn btn-sm" id="fp-open-lhb-modal">\u9F99\u864E\u699C\u5E2D\u4F4D</button>
          <button type="button" class="btn btn-sm" id="fp-open-kline">${$?"\u53BB\u5B8C\u6574\u63A8\u6F14 \u2192":"\u9884\u586B\u89C2\u5BDF\u6C60 \u2192"}</button>
        </div>
      </div>`:"",L=Array.isArray(m.snapshot?.history)&&m.snapshot.history.length?`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">\u8FD1 30 \u65E5\u6700\u9AD8\u8FDE\u677F\u9AD8\u5EA6\u6298\u7EBF\u56FE</div>
          <span class="panel-sub">\u6298\u7EBF=\u5386\u53F2\u6700\u9AD8\u677F\u53E3\u5F84 \xB7 \u67F1\u72B6=\u6DA8\u505C\u5BB6\u6570\uFF08\u6781\u503C\u5DF2\u622A\u9876\uFF09\xB7 \u70B9\u51FB\u65E5\u671F\u56DE\u6EAF</span>
        </div>
        <div id="chart-height-fp" class="chart-box" style="height:210px"></div>
      </div>`:"",S=m.activeHistoryDate?"":dI(n.cls,n.date);return`${t}${S}${a}${p}${D}${L}`}var Ya={midday:{label:"\u5348\u8BC4",cls:"badge-up",key:!0},close:{label:"\u6536\u8BC4",cls:"badge-up",key:!0},comment:{label:"\u5FEB\u8BC4",cls:"badge-accent",key:!0},turnover:{label:"\u91CF\u80FD",cls:"badge-warn",key:!1},fund:{label:"\u4E3B\u529B\u76D1\u63A7",cls:"badge-warn",key:!1},limit:{label:"\u6DA8\u505C\u8FFD\u8E2A",cls:"badge-up",key:!1}};function Zg(n){let e=Array.isArray(n.cls?.telegraph)?n.cls.telegraph:[],t=Array.isArray(n.cls?.watch_telegraph)?n.cls.watch_telegraph:[],s=Array.isArray(n.panmian_highlights)?n.panmian_highlights:[],i=new Map;[...t,...e].forEach(a=>{let c=String(a.id||`${a.time_sec}|${a.title}`),l=i.get(c);l?(l.is_red=l.is_red||a.is_red,l.is_watch=l.is_watch||a.is_watch,!l.watch_type&&a.watch_type&&(l.watch_type=a.watch_type),(a.brief||"").length>(l.brief||"").length&&(l.brief=a.brief),Array.isArray(a.images)&&a.images.length&&(l.images=[...new Set([...l.images||[],...a.images])].slice(0,4))):i.set(c,{...a})});let r=[];return i.forEach(a=>{let c=Ya[a.watch_type]||null,l=!!(a.is_watch||Array.isArray(a.categories)&&a.categories.includes("watch")||c),u=c?c.label:a.is_red?"\u52A0\u7EA2\u5FEB\u8BAF":l?"\u770B\u76D8":"\u8D22\u8054\u793E",p=c?c.cls:a.is_red?"badge-up":l?"badge-accent":"badge-neutral";r.push({id:a.id||"",origin:"cls",is_red:!!a.is_red,is_watch:l,watch_type:a.watch_type||"",is_key_recap:!!c?.key,time_sec:Number(a.time_sec)||0,date_label:a.date_label||"",time_label:a.time_label||Mi(a.time_sec),badge:u,badge_cls:p,title:a.title||"",body:a.brief||"",images:Array.isArray(a.images)?a.images:[],plates:(a.plates||[]).map(g=>g.name).filter(Boolean),stocks:(a.stocks||[]).map(g=>({name:g.name,code:g.symbol||g.code}))})}),s.forEach(a=>{let c=(Array.isArray(a.stocks)?a.stocks:[]).slice(0,6).map(l=>({name:Array.isArray(l)?l[1]:l?.name||l?.Name||"",code:Array.isArray(l)?l[0]:l?.code||l?.Code||""})).filter(l=>l.name);r.push({origin:"kpl",is_red:Number(a.tag_type)===2,is_watch:!1,watch_type:"",is_key_recap:!1,time_sec:Number(a.time_sec)||0,date_label:"",time_label:a.time_label||Mi(a.time_sec),badge:a.tag_name||"\u76D8\u9762\u5F02\u52A8",badge_cls:Number(a.tag_type)===2?"badge-warn":"badge-neutral",title:a.plate_name||"",body:a.detail||"",images:[],plates:a.plate_name?[a.plate_name]:[],stocks:c})}),r.sort((a,c)=>(c.time_sec||0)-(a.time_sec||0)),r}function Xa(n,e=""){let t=Array.isArray(n)?n.filter(Boolean):[];return t.length?`<div class="tg-thumb-row">${t.slice(0,4).map((s,i)=>`
      <button type="button" class="tg-thumb-btn" data-zoom-img="${h(s)}" data-zoom-title="${h(e||"\u770B\u76D8\u914D\u56FE")}" title="\u70B9\u51FB\u67E5\u770B\u9AD8\u6E05\u539F\u56FE">
        <img src="${h(s)}" alt="${h(e||"\u770B\u76D8\u914D\u56FE")}" loading="lazy" referrerpolicy="no-referrer" />
        <span class="tg-thumb-badge">\u56FE${t.length>1?i+1:""}</span>
      </button>`).join("")}</div>`:""}function hI(n,e){let t=m.watchlist||[];if(!t.length)return!1;let s=String(n||"").replace(/\D/g,"").slice(-6),i=String(e||"").trim();return t.some(r=>{let a=String(r.code||"").replace(/\D/g,"").slice(-6),c=String(r.name||"").trim();return s&&a&&s===a||i&&c&&i===c})}function gd(n,e,t){let s=m.watchlist||[];if(!s.length)return[];let i=`${n||""} ${e||""}`,r=new Set((t||[]).map(l=>String(l.code||"").replace(/\D/g,"").slice(-6)).filter(Boolean)),a=new Set((t||[]).map(l=>String(l.name||"").trim()).filter(Boolean)),c=[];for(let l of s){let u=String(l.code||"").replace(/\D/g,"").slice(-6),p=String(l.name||"").trim();(u&&r.has(u)||p&&(a.has(p)||p.length>=2&&i.includes(p)))&&c.push(p||u)}return[...new Set(c)].slice(0,3)}function Fi(n){let e=m.clsFeedFilter||"all",t=String(m.clsFeedQuery||"").trim().toLowerCase(),s=Zg(n).map(r=>({...r,wl_hits:gd(r.title,r.body,r.stocks)})),i=s.filter(r=>!(e==="watchlist"&&!r.wl_hits.length||e==="watch"&&!r.is_watch||e==="red"&&!r.is_red||e==="cls"&&r.origin!=="cls"||e==="kpl"&&r.origin!=="kpl"||t&&![r.title,r.body,...r.plates,...r.stocks.map(c=>`${c.name} ${c.code}`)].join(" ").toLowerCase().includes(t)));return{total:s.length,wlTotal:s.filter(r=>r.wl_hits.length).length,filtered:i}}function Wa(n,e){return e<n?`${e} / ${n} \u6761`:`${n} \u6761`}function Qa(n,e=null){let t=e||Fi(n).filtered;return t.length?t.slice(0,100).map(s=>{let i=Array.isArray(s.wl_hits)?s.wl_hits:gd(s.title,s.body,s.stocks);return`
    <div class="list-item ${i.length?"tg-wl-item":s.is_red&&s.origin==="cls"?"cls-red-item":s.is_watch&&s.origin==="cls"?"cls-watch-item":""}">
      <div class="item-top" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="mono dim">${h(s.time_label||"--:--")}</span>
          ${i.length?`<span class="badge badge-warn" style="font-size:10px">\u2605 \u81EA\u9009:${h(i.join("/"))}</span>`:""}
          <span class="badge ${s.badge_cls}">${h(s.badge)}</span>
          ${s.is_watch&&s.is_red&&s.watch_type?'<span class="badge badge-up" style="font-size:9.5px">\u52A0\u7EA2</span>':""}
          ${s.title?`<strong style="font-size:12.5px;${(s.is_red||s.is_key_recap)&&s.origin==="cls"?"color:var(--up)":""}">${h(s.title)}</strong>`:""}
        </div>
        ${s.plates.length&&s.origin==="cls"?`<div style="display:flex;gap:4px;flex-wrap:wrap">${s.plates.slice(0,2).map(a=>`<span class="badge badge-neutral" style="font-size:10px">${h(a)}</span>`).join("")}</div>`:""}
      </div>
      ${s.body&&s.body!==s.title?`<div class="item-desc" style="margin-top:4px">${h(s.body)}</div>`:""}
      ${Xa(s.images,s.title)}
      ${s.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
              ${s.stocks.slice(0,6).map(a=>`<button type="button" class="stock-pill" data-jump-name="${h(a.name)}" data-jump-code="${h(a.code)}">${h(a.name)}</button>`).join("")}
            </div>`:""}
    </div>`}).join(""):'<div class="fp-empty-card" style="margin:8px 0">\u672A\u5339\u914D\u5230\u76F8\u5173\u7535\u62A5\u6216\u76D8\u9762\u5F02\u52A8\uFF08\u53EF\u6E05\u7A7A\u5173\u952E\u8BCD\u6216\u5207\u6362\u7B5B\u9009\uFF09</div>'}function pI(n){let e=m.fupanHighlightMode,t=n.pools||{},s=(t.zb_count||0)+(t.dt_count||0),i=(n.cls?.telegraph?.length||0)+(n.panmian_highlights?.length||0),r=`
    <div class="fp-radios">
      <button type="button" class="fp-radio ${e==="pools"?"active":""}" data-fp-hmode="pools">
        <span>${e==="pools"?"\u25CF":"\u25CB"}</span> \u70B8\u677F/\u8DCC\u505C${s>0?`<span class="mono muted" style="font-size:10px;margin-left:3px">${s}</span>`:""}
      </button>
      <button type="button" class="fp-radio ${e==="drawdown"?"active":""}" data-fp-hmode="drawdown">
        <span>${e==="drawdown"?"\u25CF":"\u25CB"}</span> \u5927\u5E45\u56DE\u64A4
      </button>
    </div>`;if(e==="feed"){let c=m.clsFeedFilter||"all",{total:l,filtered:u}=Fi(n);return`
      ${r}
      ${fd(n.cls?.us_quotes,!0)}
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u8D22\u8054\u793E\u7535\u62A5 \xD7 \u5F00\u76D8\u5566\u5F02\u52A8 \u878D\u5408\u76F4\u64AD\u6D41</div>
            <span class="badge badge-up">\u52A0\u7EA2\u50AC\u5316 + \u4E2A\u80A1\u53CD\u67E5</span>
          </div>
          <span class="panel-sub mono" id="cls-feed-count">${Wa(l,u.length)}</span>
        </div>
        <div class="cls-filter-bar">
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            ${[["all","\u5168\u90E8"],["red","\u4EC5\u52A0\u7EA2"],["cls","\u8D22\u8054\u793E\u5FEB\u8BAF"],["kpl","\u76D8\u9762\u5F02\u52A8"]].map(([p,g])=>`<button type="button" class="chip ${c===p?"active":""}" data-cls-ffilter="${p}">${g}</button>`).join("")}
          </div>
          <input id="cls-feed-search" class="input cls-search-input" type="search" value="${h(m.clsFeedQuery||"")}" placeholder="\u641C\u4E2A\u80A1/\u677F\u5757/\u5173\u952E\u8BCD\u53CD\u67E5\u50AC\u5316..." />
        </div>
        <div id="cls-feed-list">${Qa(n,u)}</div>
      </div>`}if(e==="pools"){let c=m.fupanPoolMode==="dt"?"dt":"zb",l=Array.isArray(t.zb)?t.zb:[],u=Array.isArray(t.dt)?t.dt:[],p=Number(t.zb_count??l.length)||0,g=Number(t.dt_count??u.length)||0;if(!t.available&&!l.length&&!u.length)return`
        ${r}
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
            <span class="badge ${c==="zb"?"badge-warn":"badge-down"}">\u4E1C\u8D22\u76F4\u8FDE ${h(t.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="chip ${c==="zb"?"active":""}" data-fp-pool="zb">\u70B8\u677F\u6C60 (${p})</button>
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
                ${l.map(_=>`
                  <tr class="clickable" data-jump-name="${h(_.name)}" data-jump-code="${h(_.symbol||_.code)}">
                    <td>
                      <strong>${h(_.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${h(_.code)}</span>
                        ${_.plate?` \xB7 <span style="color:var(--accent)">${h(_.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(_.price||0).toFixed(2)}</div>
                      <div class="${_.change_pct>=0?"up":"down"}" style="font-weight:700">${_.change_pct>=0?"+":""}${Number(_.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono muted" style="text-align:center">${h(_.first_time||"--:--")}</td>
                    <td style="text-align:center;font-size:11px">
                      <span class="badge badge-warn mono">${h(_.open_count||0)}\u6B21</span>
                      ${_.zt_stat?`<div class="dim mono" style="margin-top:2px;font-size:10px">${h(_.zt_stat)}</div>`:""}
                    </td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(_.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(_.turnover_pct||0).toFixed(1)}%</div>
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
                ${u.map(_=>`
                  <tr class="clickable" data-jump-name="${h(_.name)}" data-jump-code="${h(_.symbol||_.code)}">
                    <td>
                      <strong>${h(_.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${h(_.code)}</span>
                        ${_.plate?` \xB7 <span style="color:var(--accent)">${h(_.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(_.price||0).toFixed(2)}</div>
                      <div class="down" style="font-weight:700">${Number(_.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono" style="text-align:center;font-size:11px">
                      <div class="muted">${h(_.last_time||"--:--")}</div>
                      <div class="down" style="font-size:10px">${Number(_.days||1)>1?`\u8FDE\u8DCC${_.days}\u5929`:"\u9996\u677F\u8DCC\u505C"}</div>
                    </td>
                    <td class="mono down" style="text-align:right"><strong>${Number(_.fund_wan||0).toLocaleString("zh-CN")}</strong></td>
                    <td class="mono muted" style="text-align:center">${h(_.open_count||0)}</td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(_.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(_.turnover_pct||0).toFixed(1)}%</div>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:'<div class="fp-empty-card">\u5F53\u65E5\u6682\u65E0\u8DCC\u505C\u4E2A\u80A1</div>'}
      </div>`;return`${r}${y}`}if(e==="drawdown"){let c=n.drawdown||{},l=Array.isArray(c.items)?[...c.items]:[],u=m.fupanDrawdownSort||"dd",p=l.sort((g,y)=>u==="pct"?g.change_pct-y.change_pct:g.max_drawdown_pct-y.max_drawdown_pct);return!c.available||!p.length?`
        ${r}
        <div class="fp-empty-card">
          <strong>\u5927\u5E45\u56DE\u64A4 \xB7 \u6682\u65E0\u5F53\u65E5\u5B9E\u7B97\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6682\u4E0D\u56DE\u7B97\u76D8\u4E2D\u6700\u9AD8\u4EF7\u56DE\u64A4\uFF1B\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5373\u53EF\u5B9E\u65F6\u8BA1\u7B97\u6628\u65E5\u6DA8\u505C + \u4ECA\u65E5\u70B8\u677F\u80A1\u7684\u6700\u5927\u56DE\u64A4\u3002
          </p>
        </div>`:`
      ${r}
      <div class="alert-bar amber" style="font-size:12px">
        <strong>(${p.length}\u4E2A)</strong> \u7EDF\u8BA1\u53E3\u5F84\uFF1A\u6628\u65E5\u6DA8\u505C(${h(c.prev_date||"")}) + \u4ECA\u65E5\u70B8\u677F\u80A1\uFF08\u5171 ${h(c.pool_count||p.length)} \u53EA\uFF09\uFF0C\u6309 <strong>(\u6536\u76D8\u4EF7 / \u5F53\u65E5\u6700\u9AD8\u4EF7 - 1)</strong> \u5B9E\u65F6\u8BA1\u7B97\uFF08\u4E0E\u5F00\u76D8\u5566\u516C\u5F0F\u4E00\u81F4\uFF09\u3002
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
              ${p.map(g=>`
                <tr class="clickable" data-jump-name="${h(g.name)}" data-jump-code="${h(g.symbol||g.code)}">
                  <td><strong>${h(g.name)}</strong><div class="mono dim" style="font-size:10px">${h(g.code)}</div></td>
                  <td class="mono ${g.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${g.change_pct>=0?"+":""}${g.change_pct.toFixed(2)}%</strong></td>
                  <td class="mono down" style="text-align:right"><strong>${g.max_drawdown_pct.toFixed(2)}%</strong></td>
                  <td style="font-size:11px">
                    <span style="color:var(--accent)">${h(g.plate||"--")}</span>
                    <div class="dim">${h(g.source_tag||"")}</div>
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`}let a=Array.isArray(n.panmian_highlights)?n.panmian_highlights:[];return a.length?`
    ${r}
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u76D8\u9762\u4EAE\u70B9\u65F6\u95F4\u7EBF</div>
        <span class="panel-sub mono">${a.length} \u6761</span>
      </div>
      ${a.map(c=>`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <span class="mono dim">${h(c.time_label||Mi(c.time_sec))}</span>
              <span class="badge ${c.tag_type===2?"badge-up":"badge-neutral"}" style="margin-left:6px">${h(c.tag_name||"\u5F02\u52A8")}</span>
              ${c.plate_name?`<strong style="margin-left:6px;font-size:12px">${h(c.plate_name)}</strong>`:""}
            </div>
          </div>
          <div class="item-desc">${h(c.detail||"")}</div>
          ${Array.isArray(c.stocks)&&c.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                  ${c.stocks.slice(0,6).map(l=>{let u=Array.isArray(l)?l[1]:l?.name||l?.Name||"",p=Array.isArray(l)?l[0]:l?.code||l?.Code||"";return u?`<button type="button" class="stock-pill" data-jump-name="${h(u)}" data-jump-code="${h(p)}">${h(u)}</button>`:""}).join("")}
                </div>`:""}
        </div>`).join("")}
    </div>`:`${r}<div class="fp-empty-card">\u6682\u65E0\u76D8\u9762\u4EAE\u70B9\u65F6\u95F4\u7EBF\u6570\u636E</div>`}function fI(n){let e=n.market_stats||{},t=n.dist_bins||{},s=Number(t.up_num)||Number(e.zt_count)||0,i=Number(t.down_num)||Number(e.dt_count)||0,r=Number(e.yesterday_zt_perf||0),a=String(m.fupanReasonQuery||"").trim().toLowerCase(),c=Array.isArray(n.plate_reasons)?n.plate_reasons:[],l=c.map(u=>{if(!a)return u;let p=String(u.plate_name||"").toLowerCase().includes(a),g=(u.stocks||[]).filter(y=>p||String(y.name||"").toLowerCase().includes(a)||String(y.code||"").toLowerCase().includes(a)||String(y.plate_tag||"").toLowerCase().includes(a)||String(y.reason_text||"").toLowerCase().includes(a));return{...u,stocks:g}}).filter(u=>(u.stocks||[]).length>0);return`
    <div style="display:flex;gap:8px;align-items:center">
      <input id="fp-reason-search" class="input" type="search" placeholder="\u8BF7\u8F93\u5165\u677F\u5757/\u4E2A\u80A1/\u6DA8\u505C\u5173\u952E\u5B57\uFF08\u5982 \u91CF\u5B50 / \u6052\u5B9D / \u673A\u5668\u4EBA\uFF09" value="${h(m.fupanReasonQuery)}" />
      ${m.fupanReasonQuery?'<button type="button" class="btn btn-sm" id="fp-reason-clear">\u6E05\u7A7A</button>':""}
    </div>

    <div class="fp-summary-grid">
      <div class="fp-summary-cell">
        <span class="muted">\u6DA8\u8DCC\u5BF9\u6BD4</span>
        <span class="mono"><strong class="up">${h(e.up_count??0)}</strong> : <strong class="down">${h(e.down_count??0)}</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">\u6628\u65E5\u6DA8\u505C\u8868\u73B0</span>
        <span class="mono ${r>=0?"up":"down"}"><strong>${r>=0?"+":""}${r.toFixed(2)}%</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">\u6DA8\u8DCC\u505C(\u542BST/\u5317\u4EA4)</span>
        <span class="mono"><strong class="up">${h(s)}</strong> : <strong class="down">${h(i)}</strong></span>
      </div>
      <div class="fp-summary-cell">
        <span class="muted">\u7834\u677F\u7387</span>
        <span class="mono up"><strong>${Number(e.broken_ratio||0).toFixed(2)}%</strong></span>
      </div>
    </div>

    <div id="fp-reasons-list">
      ${ey(l,c.length>0,a)}
    </div>`}function ey(n,e,t){return e?n.length?n.map(s=>`
      <div class="fp-reason-card">
        <div class="fp-plate-bar">
          <span>${h(s.plate_name)} <span style="font-size:12px;font-weight:500;opacity:0.9">${h(s.stocks.length)}\u5BB6\u6DA8\u505C</span></span>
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
          ${(s.stocks||[]).map(i=>`
            <div class="fp-reason-item">
              <div class="fp-reason-head">
                <button type="button" class="fp-reason-stock-btn" data-jump-name="${h(i.name)}" data-jump-code="${h(i.symbol||i.code)}">
                  <strong>${h(i.name)}</strong>
                  <span class="mono dim" style="font-size:10px">${h(i.code)}</span>
                </button>
                <span class="mono r-center">${h(i.time_label||"--:--")}</span>
                <span class="r-center" style="color:var(--accent);font-weight:600;font-size:11px">${h(i.height_desc||"\u9996\u677F")}</span>
                <span class="mono r-right">${h(i.float_yi||"--")}</span>
                <span class="r-center" style="font-size:11px;color:var(--accent);line-height:1.25">${h(i.plate_tag||s.plate_name||"--")}</span>
                <span class="r-center ${i.opened==="\u662F"?"warn":""}">${h(i.opened||"\u5426")}</span>
                <span class="mono r-right">${h(i.order_yi||"--")}</span>
              </div>
              <div class="fp-reason-body">${h(i.reason_text||"\u6682\u65E0\u8BE6\u7EC6\u6DA8\u505C\u903B\u8F91")}</div>
            </div>`).join("")}
        </div>
      </div>`).join(""):`<div class="fp-empty-card">\u672A\u627E\u5230\u5339\u914D\u300C${h(t)}\u300D\u7684\u6DA8\u505C\u677F\u5757\u6216\u903B\u8F91</div>`:`
      <div class="fp-empty-card">
        <strong>\u5F53\u524D\u4E3A\u5FEB\u7167/\u5386\u53F2\u6A21\u5F0F\uFF0C\u672A\u5305\u542B\u5B8C\u6574\u677F\u5757\u6DA8\u505C\u539F\u56E0\u660E\u7EC6</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u786E\u4FDD\u76F4\u8FDE\u5F00\u76D8\u5566\u590D\u76D8\u5566\u63A5\u53E3\u6B63\u5E38\uFF0C\u5373\u53EF\u67E5\u770B 1./2. \u5B8C\u6574\u6DA8\u505C\u903B\u8F91\u3002</p>
      </div>`}function ws(n){n?.querySelectorAll("[data-jump-name]").forEach(e=>{e.addEventListener("click",()=>Ln(e.getAttribute("data-jump-name"),e.getAttribute("data-jump-code")||""))})}function Me(){let n=document.getElementById("intraday-shell"),e=document.getElementById("tab-strategy");if(!n||!m.snapshot&&!m.fupanla)return;let t=dd(),s=t.market_stats||{},i=m.intradaySub||"sectors",r=t.cls?.emotion||null,a=String(t.cls?.commentary||"").trim(),c=!!(r&&(r.up_count>0||r.down_count>0)),l=c?r.limit_up_count:s.zt_count??0,u=c?r.limit_down_count:s.dt_count??0,p=c?r.up_count:s.up_count??0,g=c?r.down_count:s.down_count??0,y=Number(s.yesterday_zt_perf||0),_=r?`
        ${r.turnover_str?`<span class="dim">|</span><span>\u91CF\u80FD <strong class="mono">${h(r.turnover_str)}</strong>${r.turnover_change_str?`<span class="mono ${String(r.turnover_change_str).startsWith("-")?"down":"up"}" style="font-size:11px;margin-left:2px">(${h(r.turnover_change_str)})</span>`:""}</span>`:""}
        ${r.preview_energy_str?`<span class="dim">|</span><span>\u9884\u6D4B <strong class="mono">${h(r.preview_energy_str)}</strong></span>`:""}
        ${r.up_ratio_str?`<span class="dim">|</span><span>\u5C01\u677F <strong class="mono up">${h(r.up_ratio_str)}</strong></span>`:""}
        ${r.market_degree?`<span class="dim">|</span><span>\u6E29\u5EA6 <strong class="mono ${Number(r.market_degree)>=50?"up":"down"}">${h(r.market_degree)}</strong></span>`:""}`:"",$=String(t.cls?.commentary_article_id||"").trim(),w=String(t.cls?.commentary_type||"\u76D8\u8BC4").trim(),k=a?`
    <div class="cls-commentary-bar">
      <span class="badge badge-up" style="flex-shrink:0">\u8D22\u8054\u793E${h(w)}</span>
      <span class="cls-c-txt">${h(a)}</span>
      ${$?`<button type="button" class="btn btn-sm" style="flex-shrink:0" data-open-cls-art="${h($)}" data-cls-art-title="${h(a)}">\u5168\u6587 \u2192</button>`:""}
    </div>`:"",D=i==="cls"?Yg(t):i==="abnormal"?"":Xg();n.innerHTML=`
    ${uI(t.cls?.indices)}
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        <span class="badge ${c?"badge-up":"badge-neutral"}" style="font-size:10px;padding:1px 5px">${c?"\u5B9E\u65F6\u76D8\u4E2D":"\u76D8\u9762\u5FEB\u7167"}</span>
        <span>\u6DA8\u505C<b class="up mono">${h(l)}</b></span>
        <span class="dim">/</span>
        <span>\u8DCC\u505C<b class="down mono">${h(u)}</b></span>
        <span class="dim">|</span>
        <span>\u6DA8\u8DCC <strong class="up mono">${h(p)}</strong>:<strong class="down mono">${h(g)}</strong></span>
        ${c&&r.yesterday_perf_str?`<span class="dim">|</span><span>\u6628\u677F <strong class="mono ${String(r.yesterday_perf_str).startsWith("-")?"down":"up"}">${h(r.yesterday_perf_str)}</strong></span>`:`<span class="dim">|</span><span>\u6628\u677F <strong class="mono ${y>=0?"up":"down"}">${y>=0?"+":""}${y.toFixed(2)}%</strong></span>`}
        ${_}
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="intraday-refresh-btn" title="\u5237\u65B0\u5B9E\u65F6\u76D8\u9762\u4E0E\u677F\u5757\u4E3B\u7EBF">\u21BB \u5237\u65B0\u5B9E\u65F6</button>
      </div>
    </div>

    ${k}
    ${lI(t.abnormal)}

    <div class="fp-subtabs" role="tablist" aria-label="\u76D8\u4E2D\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${i==="sectors"?"active":""}" data-id-sub="sectors">\u4E3B\u7EBF\u98CE\u5411\u6807</button>
      <button type="button" class="fp-subtab ${i==="cls"?"active":""}" data-id-sub="cls">\u8D44\u91D1\u98CE\u53E3</button>
      <button type="button" class="fp-subtab ${i==="abnormal"?"active":""}" data-id-sub="abnormal">\u5B9E\u65F6\u5F02\u52A8</button>
    </div>

    ${D}
  `,e&&e.classList.toggle("hidden",i!=="abnormal"),document.getElementById("fp-goto-abnormal")?.addEventListener("click",()=>{m.intradaySub="abnormal",Me(),Zt()}),document.getElementById("intraday-refresh-btn")?.addEventListener("click",async L=>{let S=L.currentTarget;S.disabled=!0,S.textContent="\u5237\u65B0\u4E2D\u2026";try{m.ztPlateStocksCache={},await Promise.all([Bi(!0),Dn(!0)]),Me(),j("\u5DF2\u5237\u65B0\u6700\u65B0\u76D8\u4E2D\u6570\u636E\u4E0E\u677F\u5757\u4E3B\u7EBF")}catch{j("\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{S.disabled=!1,S.textContent="\u21BB \u5237\u65B0\u5B9E\u65F6"}}),n.querySelectorAll("[data-id-sub]").forEach(L=>{L.addEventListener("click",()=>{let S=L.getAttribute("data-id-sub")||"sectors";if(m.intradaySub=S,S==="sectors"&&!m.sectorRadar&&!m.sectorRadarLoading){Dn();return}Me(),S==="abnormal"&&Zt()})}),document.getElementById("sec-refresh-btn")?.addEventListener("click",()=>{m.ztPlateStocksCache={},Dn(!0)}),n.querySelectorAll("[data-sec-rmode]").forEach(L=>{L.addEventListener("click",()=>{m.sectorRankMode=L.getAttribute("data-sec-rmode")||"fused",Me()})}),n.querySelectorAll("[data-zt-pcode]").forEach(L=>{L.addEventListener("click",()=>{let S=L.getAttribute("data-zt-pcode");S&&pd(S)})}),n.querySelectorAll("[data-cls-fdays]").forEach(L=>{L.addEventListener("click",()=>{m.clsFundDays=L.getAttribute("data-cls-fdays")==="d5"?"d5":"d1",Me()})}),n.querySelectorAll("[data-plate-code]").forEach(L=>{L.addEventListener("click",()=>{let S=L.getAttribute("data-plate-code")||"",R=L.getAttribute("data-plate-name")||S;S&&yd(S,R)})}),n.querySelectorAll("[data-bw-code]").forEach(L=>{L.addEventListener("click",()=>{let S=L.getAttribute("data-bw-code");S&&tt(S,"","tline1")})}),n.querySelectorAll("[data-open-cls-art]").forEach(L=>{L.addEventListener("click",()=>{let S=L.getAttribute("data-open-cls-art"),R=L.getAttribute("data-cls-art-title")||"\u8D22\u8054\u793E\u76D8\u8BC4\u5168\u6587";S&&ty(S,R)})}),ws(n),m.tab==="intraday"&&i==="sectors"&&m.sectorRadar?.available&&setTimeout(()=>md(),30)}async function Es(n,e="\u5DF2\u590D\u5236\u6458\u8981"){let t=String(n||"").trim();if(t)try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(t);else{let s=document.createElement("textarea");s.value=t,s.style.position="fixed",s.style.left="-9999px",document.body.appendChild(s),s.select(),document.execCommand("copy"),s.remove()}j(e)}catch{j("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u4E2D\u590D\u5236",2600)}}function mI(n){if(!n)return"";let e=n.mode==="data-mirror",t=Array.isArray(n.stocks)?n.stocks:[],s=Array.isArray(n.themes)?n.themes:[],i=Array.isArray(n.catalysts)?n.catalysts:[];return`
    <div class="cls-summary-card synthesized" style="margin-top:6px">
      <div class="cls-summary-hdr">
        <div class="cls-summary-title">
          <span>${e?"\u6570\u636E\u76F4\u8FDE\u5BF9\u7167\uFF08\u514DKey \xB7 \u514D\u8D39\u7248\uFF09":"AI \u8BC6\u56FE\u7ED3\u6784\u5316\u63D0\u53D6"}</span>
          <span class="badge badge-up" style="font-size:9.5px">${h(n.image_type||"\u914D\u56FE")}</span>
        </div>
        <button type="button" class="btn btn-sm" id="ocr-copy-btn">\u590D\u5236\u7ED3\u679C</button>
      </div>
      ${n.summary?`<div style="font-size:12px;line-height:1.5">${h(n.summary)}</div>`:""}
      ${n.market_facts?`<div class="cls-summary-limit">${h(n.market_facts)}</div>`:""}
      ${s.length?`<div style="display:flex;gap:5px;flex-wrap:wrap">
              ${s.map(r=>`<span class="badge badge-accent" style="font-size:10px">${h(r.name)}${r.count!==null?` \xB7 ${r.count}\u53EA`:""}</span>`).join("")}
            </div>`:""}
      ${t.length?`<div class="table-wrap" style="max-height:220px;overflow:auto">
              <table class="data-table">
                <thead><tr><th>\u4E2A\u80A1</th><th>\u677F\u6570</th><th>\u65F6\u95F4</th><th>\u539F\u56E0</th></tr></thead>
                <tbody>
                  ${t.map(r=>`
                    <tr>
                      <td><strong style="font-size:12px">${h(r.name)}</strong>${r.is_leader?' <span class="badge badge-up" style="font-size:9px">\u524D\u6392</span>':""}</td>
                      <td class="mono up">${h(r.board||"--")}</td>
                      <td class="mono dim">${h(r.time||"--")}</td>
                      <td style="font-size:11.5px">${h(r.reason||"--")}</td>
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>`:""}
      ${i.length?`<ul class="tg-fc-reasons">${i.map(r=>`<li>${h(r)}</li>`).join("")}</ul>`:""}
      <div class="dim mono" style="font-size:10px">\u6A21\u578B\uFF1A${h(n.model||"gemini-2.5-flash")}${e?" \xB7 \u5B9E\u65F6\u76F4\u8FDE\u5F00\u76D8\u5566\u4E0E\u8D22\u8054\u793E\uFF0C\u6C38\u4E45 $0":" \xB7 \u7ED3\u679C\u5DF2\u6C38\u4E45\u7F13\u5B58"}</div>
    </div>`}function gI(n){let t=[`\u3010${n.mode==="data-mirror"?"\u514DKey\u6570\u636E\u5BF9\u7167":"AI \u8BC6\u56FE"} \xB7 ${n.image_type||"\u914D\u56FE"}\u3011${n.title||""}`];return n.summary&&t.push(n.summary),n.market_facts&&t.push(`\u5173\u952E\u6570\u5B57\uFF1A${n.market_facts}`),n.themes?.length&&t.push(`\u677F\u5757\u5206\u5E03\uFF1A${n.themes.map(s=>`${s.name}${s.count!==null?`(${s.count})`:""}`).join("\u3001")}`),n.stocks?.length&&(t.push("\u4E2A\u80A1\u660E\u7EC6\uFF1A"),n.stocks.slice(0,35).forEach(s=>t.push(`- ${s.name} | ${s.board||"--"} | ${s.time||"--"} | ${s.reason||"--"}`))),t.join(`
`)}function yI(n,e="\u8D22\u8054\u793E\u770B\u76D8\u539F\u56FE"){let t=String(n||"").trim();if(!t)return;let s=document.getElementById("plate-drill-modal"),i=document.getElementById("plate-modal-title"),r=document.getElementById("plate-modal-sub"),a=document.getElementById("plate-modal-body");if(!s||!a)return;i&&(i.textContent=e||"\u770B\u76D8\u914D\u56FE"),r&&(r.className="badge badge-accent",r.textContent="\u9AD8\u6E05\u539F\u56FE\uFF08\u957F\u56FE\u53EF\u4E0A\u4E0B\u6EDA\u52A8\uFF09"),a.innerHTML=`
    <div class="tg-lightbox-wrap" style="max-height:54vh">
      <img src="${h(t)}" alt="${h(e)}" referrerpolicy="no-referrer" />
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
        <button type="button" class="btn btn-primary btn-sm" id="ocr-run-btn">\u63D0\u53D6\u7ED3\u6784\u5316\u6570\u636E\uFF08\u514D\u8D39\uFF09</button>
        <span class="dim" id="ocr-status-txt" style="font-size:11px">\u6B63\u5728\u68C0\u67E5\u8BC6\u56FE\u72B6\u6001...</span>
      </div>
      <a href="${h(t)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">\u65B0\u6807\u7B7E\u6253\u5F00\u539F\u56FE \u2197</a>
    </div>
    <div id="ocr-result-box"></div>`,s.classList.remove("hidden");let c=document.getElementById("ocr-status-txt"),l=document.getElementById("ocr-run-btn"),u=document.getElementById("ocr-result-box"),p=!1,g=(y,_)=>{if(!u)return;let $=y.mode==="data-mirror";u.innerHTML=mI(y),c&&(c.textContent=$?"\u5DF2\u901A\u8FC7\u514DKey\u6570\u636E\u6E90\u76F4\u8FDE\u751F\u6210\uFF08\u6C38\u4E45 $0\uFF09":_?"\u5DF2\u547D\u4E2D\u4E91\u7AEF\u8BC6\u56FE\u7F13\u5B58":"\u8BC6\u522B\u5B8C\u6210\u5E76\u5DF2\u6C38\u4E45\u7F13\u5B58"),l&&(l.textContent=$?"\u5237\u65B0\u5BF9\u7167\u8868":"\u91CD\u65B0\u8BC6\u522B"),!$&&m.tgArchive&&(m.tgArchive.ocr_cache_map={...m.tgArchive.ocr_cache_map||{},[t]:{analyzed_at:y.analyzed_at,image_type:y.image_type,stock_count:(y.stocks||[]).length}}),document.getElementById("ocr-copy-btn")?.addEventListener("click",()=>{Es(gI(y),$?"\u5DF2\u590D\u5236\u5BF9\u7167\u8868":"\u5DF2\u590D\u5236\u8BC6\u56FE\u7ED3\u679C")})};fetch(`/api/telegraph/ocr?url=${encodeURIComponent(t)}`,{cache:"no-cache"}).then(y=>y.json()).then(y=>{p=!!y?.configured,y?.cached&&y.result?g(y.result,!0):y&&!y.configured?(l&&(l.textContent="\u63D0\u53D6\u7ED3\u6784\u5316\u6570\u636E\uFF08\u514D\u8D39\uFF09"),c&&(c.textContent="\u514DKey\u514D\u8D39\u76F4\u8FDE\u5C31\u7EEA\uFF08\u914D\u7F6E GEMINI_API_KEY \u53EF\u5347\u7EA7 AI \u76F4\u8BFB\u539F\u56FE\uFF09")):(l&&(l.textContent="AI \u8BC6\u56FE\u63D0\u53D6"),c&&(c.textContent=`\u5C31\u7EEA\uFF08${y?.model||"gemini-2.5-flash"} \xB7 \u6BCF\u56FE\u4EC5\u8C03 1 \u6B21\uFF09`))}).catch(()=>{c&&(c.textContent="\u70B9\u51FB\u6309\u94AE\u63D0\u53D6\u7ED3\u6784\u5316\u6DA8\u505C/\u4E3B\u7EBF\u5BF9\u7167\u8868")}),l?.addEventListener("click",async()=>{l.disabled=!0,c&&(c.textContent=p?"AI \u6B63\u5728\u8BC6\u522B\u56FE\u7247\u6587\u5B57\u4E0E\u6DA8\u505C\u68AF\u961F...":"\u6B63\u5728\u76F4\u8FDE\u5F00\u76D8\u5566\u4E0E\u8D22\u8054\u793E\u63D0\u53D6\u7ED3\u6784\u5316\u6570\u636E...");try{let _=await(await fetch("/api/telegraph/ocr",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({url:t,title:e,force:!!u?.innerHTML})})).json();if(_?.ok&&_.result)g(_.result,!!_.cached);else if(_?.reason==="NOT_CONFIGURED")c&&(c.textContent="\u4E91\u7AEF\u5C1A\u672A\u914D\u7F6E GEMINI_API_KEY"),u&&(u.innerHTML=`<div class="fp-empty-card" style="margin-top:6px"><strong>\u5F85\u914D\u7F6E\u89C6\u89C9\u6A21\u578B\u5BC6\u94A5</strong><p class="dim" style="margin-top:4px">${h(_.message||"\u8BF7\u5728 Cloud Run \u73AF\u5883\u53D8\u91CF\u4E2D\u6DFB\u52A0 GEMINI_API_KEY \u540E\u5237\u65B0\u91CD\u8BD5\u3002")}</p></div>`);else throw new Error(_?.error||"\u63D0\u53D6\u5931\u8D25")}catch(y){c&&(c.textContent=`\u63D0\u53D6\u5931\u8D25\uFF1A${y?.message||"\u8BF7\u7A0D\u540E\u91CD\u8BD5"}`)}finally{l.disabled=!1}})}async function Ui(n="auto"){let e=document.getElementById("plate-drill-modal"),t=document.getElementById("plate-modal-title"),s=document.getElementById("plate-modal-sub"),i=document.getElementById("plate-modal-body");if(!(!e||!i)){t&&(t.textContent="\u6BCF\u65E5\u4E00\u9875\u7EB8\u91CF\u5316\u7B80\u62A5"),s&&(s.className="badge badge-accent",s.textContent="\u6C47\u603B\u751F\u6210\u4E2D..."),i.innerHTML='<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u6574\u5408\u4E3B\u5FEB\u7167\u3001\u7535\u62A5\u5F52\u6863\u3001\u7F8E\u80A1\u4E0E\u9F99\u864E\u699C\u5E2D\u4F4D...</p></div>',e.classList.remove("hidden");try{let r=await fetch(`/api/briefing?mode=${encodeURIComponent(n)}`,{cache:"no-cache"});if(!r.ok)throw new Error(`HTTP ${r.status}`);let a=await r.json();if(!a?.ok)throw new Error(a?.error||"\u751F\u6210\u5931\u8D25");t&&(t.textContent=a.title||"\u6BCF\u65E5\u91CF\u5316\u7B80\u62A5"),s&&(s.className="badge badge-up",s.textContent=`${a.mode_label||"\u7B80\u62A5"} \xB7 ${a.date||""}`),i.innerHTML=`
      <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;justify-content:space-between">
        <div style="display:flex;gap:5px">
          <button type="button" class="chip ${a.mode==="pre"?"active":""}" id="bf-mode-pre">\u76D8\u524D\u65E9\u62A5</button>
          <button type="button" class="chip ${a.mode==="post"?"active":""}" id="bf-mode-post">\u76D8\u540E\u590D\u76D8</button>
        </div>
        <span class="dim mono" style="font-size:11px">\u7EA6 ${String(a.markdown||"").length} \u5B57</span>
      </div>
      <div class="cls-article-body" style="background:rgba(148,163,184,0.06);border:1px solid var(--border-subtle);border-radius:8px;padding:10px 12px">
        <pre style="margin:0;white-space:pre-wrap;font-family:inherit;font-size:12.5px;line-height:1.6">${h(a.markdown||"")}</pre>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
        <button type="button" class="btn btn-sm" id="bf-copy-btn">\u590D\u5236\u5168\u6587</button>
        <button type="button" class="btn btn-sm" id="bf-download-btn">\u4E0B\u8F7D .md</button>
        <button type="button" class="btn btn-sm" id="bf-fill-note-btn">\u586B\u5165\u7B14\u8BB0\u8349\u7A3F</button>
        <button type="button" class="btn btn-primary btn-sm" id="bf-save-note-btn">\u5B58\u5165\u4E91\u7AEF\u7B14\u8BB0</button>
      </div>`,document.getElementById("bf-mode-pre")?.addEventListener("click",()=>Ui("pre")),document.getElementById("bf-mode-post")?.addEventListener("click",()=>Ui("post")),document.getElementById("bf-copy-btn")?.addEventListener("click",()=>{Es(a.markdown||"","\u5DF2\u590D\u5236\u7B80\u62A5\u5168\u6587")}),document.getElementById("bf-download-btn")?.addEventListener("click",()=>{ud(`\u91CF\u5316\u7B80\u62A5_${a.date||"today"}_${a.mode||"post"}.md`,a.markdown||"","text/markdown;charset=utf-8")}),document.getElementById("bf-fill-note-btn")?.addEventListener("click",()=>{e.classList.add("hidden"),m.tab="account",m.accountSub="notes",et("account"),setTimeout(()=>{let c=document.getElementById("note-date"),l=document.getElementById("note-title"),u=document.getElementById("note-mood"),p=document.getElementById("note-mood-val"),g=document.getElementById("note-content");c&&a.date&&(c.value=a.date),l&&(l.value=String(a.title||"").slice(0,120)),u&&(u.value=String(a.mood_score??50)),p&&(p.textContent=String(a.mood_score??50)),g&&(g.value=String(a.markdown||"").slice(0,3e3)),j("\u5DF2\u586B\u5165\u590D\u76D8\u7B14\u8BB0\u8349\u7A3F\uFF0C\u53EF\u4FEE\u6539\u540E\u4FDD\u5B58")},60)}),document.getElementById("bf-save-note-btn")?.addEventListener("click",async()=>{if(!await kt())return;let c=document.getElementById("bf-save-note-btn");c&&(c.disabled=!0);try{await nd({tradeDate:a.date||new Date().toISOString().slice(0,10),discipline:"followed",title:String(a.title||"\u6BCF\u65E5\u91CF\u5316\u7B80\u62A5").slice(0,120),moodScore:Number(a.mood_score??50),content:String(a.markdown||"").slice(0,3e3)}),j("\u7B80\u62A5\u5DF2\u5B58\u5165\u4E91\u7AEF\u590D\u76D8\u7B14\u8BB0")}catch{j("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3200)}finally{c&&(c.disabled=!1)}})}catch(r){s&&(s.className="badge badge-neutral",s.textContent="\u751F\u6210\u5931\u8D25"),i.innerHTML=`<div class="fp-empty-card"><strong>\u7B80\u62A5\u751F\u6210\u5931\u8D25</strong><p class="dim">${h(r?.message||"\u8BF7\u7A0D\u540E\u91CD\u8BD5")}</p></div>`}}}function ld(n){n&&n.querySelectorAll("[data-zoom-img]").forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation();let s=e.getAttribute("data-zoom-img"),i=e.getAttribute("data-zoom-title")||"\u770B\u76D8\u914D\u56FE";s&&yI(s,i)})})}function vI(n){if(!n)return;let e=document.getElementById("plate-drill-modal"),t=document.getElementById("plate-modal-title"),s=document.getElementById("plate-modal-sub"),i=document.getElementById("plate-modal-body");if(!e||!i)return;let r=Ya[n.watch_type]||{label:"\u770B\u76D8",cls:"badge-accent"};t&&(t.textContent=n.title||"\u770B\u76D8\u901F\u8BC4"),s&&(s.className=`badge ${r.cls}`,s.textContent=`${r.label} \xB7 ${n.date_label||""} ${n.time_label||""}`.trim()),i.innerHTML=`
    <div class="cls-article-body">
      <p>${h(n.brief||n.title||"\u6682\u65E0\u6B63\u6587")}</p>
      ${Xa(n.images,n.title)}
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px">
      <button type="button" class="btn btn-sm" id="watch-recap-copy-btn">\u590D\u5236\u8981\u70B9</button>
    </div>`,document.getElementById("watch-recap-copy-btn")?.addEventListener("click",()=>{Es(`\u3010${n.time_label||""} ${n.title||""}\u3011
${n.brief||""}`,"\u5DF2\u590D\u5236\u770B\u76D8\u8981\u70B9")}),ld(i),e.classList.remove("hidden")}async function ty(n,e="\u8D22\u8054\u793E\u76D8\u8BC4\u5168\u6587"){let t=String(n||"").trim();if(!t)return;let s=document.getElementById("plate-drill-modal"),i=document.getElementById("plate-modal-title"),r=document.getElementById("plate-modal-sub"),a=document.getElementById("plate-modal-body");if(!(!s||!a)){i&&(i.textContent=e),r&&(r.className="badge badge-accent",r.textContent="\u8D22\u8054\u793E\u539F\u6587\u52A0\u8F7D\u4E2D..."),a.innerHTML='<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u6293\u53D6\u8D22\u8054\u793E\u5348\u62A5/\u6536\u8BC4\u5168\u6587...</p></div>',s.classList.remove("hidden");try{let c=await fetch(`/api/cls/article/${encodeURIComponent(t)}`);if(!c.ok)throw new Error(`HTTP ${c.status}`);let l=await c.json();if(!l.available||!Array.isArray(l.paragraphs)||!l.paragraphs.length)throw new Error("\u539F\u6587\u6682\u4E0D\u53EF\u7528");i&&(i.textContent=l.title||e),r&&(r.className="badge badge-up",r.textContent=`${l.type||"\u76D8\u8BC4"} \xB7 ${l.date_label||""} ${l.time_label||""}`.trim());let u=l.paragraphs.map(p=>`<p class="${/^(一|二|三|四|五|六|七|八)、|【[^】]{2,18}】$/.test(p.trim())?"cls-art-heading":""}">${h(p)}</p>`).join("");a.innerHTML=`
      <div class="cls-article-body">${u}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px">
        <a href="${h(l.source_url||`https://www.cls.cn/detail/${t}`)}" target="_blank" rel="noopener noreferrer" class="dim" style="font-size:11.5px;text-decoration:underline">\u6253\u5F00\u8D22\u8054\u793E\u539F\u7F51\u9875 \u2197</a>
        <button type="button" class="btn btn-sm" id="cls-art-copy-btn">\u590D\u5236\u5168\u6587</button>
      </div>`,document.getElementById("cls-art-copy-btn")?.addEventListener("click",()=>{Es(`${l.title||""}

${l.paragraphs.join(`
`)}`,"\u5DF2\u590D\u5236\u76D8\u8BC4\u5168\u6587")})}catch(c){r&&(r.className="badge badge-neutral",r.textContent="\u6293\u53D6\u964D\u7EA7"),a.innerHTML=`
      <div class="fp-empty-card">
        <strong>\u6682\u65F6\u65E0\u6CD5\u76F4\u63A5\u62C9\u53D6\u8BE5\u7BC7\u5168\u6587</strong>
        <p class="dim" style="margin:6px 0">${h(c?.message||"\u7F51\u7EDC\u6CE2\u52A8")}</p>
        <a href="https://www.cls.cn/detail/${encodeURIComponent(t)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">\u524D\u5F80\u8D22\u8054\u793E\u67E5\u770B\u539F\u6587 \u2197</a>
      </div>`}}}function Dg(n){if(!n)return"";let e=n.status==="official"?"official":n.status==="synthesized"?"synthesized":"",t=n.status==="official"?"badge-up":n.status==="synthesized"?"badge-accent":"badge-neutral",s=(Array.isArray(n.bullets)?n.bullets:[]).map(i=>`<li><strong>${h(i.label)}\uFF1A</strong>${h(i.text)}</li>`).join("");return`
    <div class="cls-summary-card ${e}">
      <div class="cls-summary-hdr">
        <div class="cls-summary-title">
          <span>${h(n.title)}</span>
          <span class="mono dim" style="font-weight:400;font-size:11px">${h(n.time_label||"")}</span>
        </div>
        <span class="badge ${t}" style="font-size:10px">${h(n.source_label||"")}</span>
      </div>
      <div class="cls-summary-headline">${h(n.headline||"")}</div>
      ${n.summary?`<div class="cls-summary-official">${h(n.summary)}</div>`:""}
      ${n.limit_note?`<div class="cls-summary-limit">${h(n.limit_note)}</div>`:""}
      ${s?`<ul class="cls-summary-bullets">${s}</ul>`:""}
      <div class="cls-summary-foot">
        ${n.article_id?`<button type="button" class="btn btn-sm" data-open-cls-art="${h(n.article_id)}" data-cls-art-title="${h(n.headline||n.title)}">\u9605\u8BFB\u5168\u6587 \u2192</button>`:""}
        <button type="button" class="btn btn-sm" data-copy-summary="${h(n.slot)}">\u590D\u5236\u6458\u8981</button>
      </div>
    </div>`}function _I(n){let e=n?.session_summaries,t=e?.official_commentary||(n?.commentary?{title:n.commentary,article_id:n.commentary_article_id||"",type:n.commentary_type||"\u76D8\u8BC4"}:null),s=Array.isArray(e?.watch_recaps)?e.watch_recaps:[],i=t?.title?`<div class="cls-commentary-bar" style="margin-bottom:0">
        <span class="badge badge-up" style="flex-shrink:0">\u8D22\u8054\u793E${h(t.type||"\u76D8\u8BC4")}</span>
        <span class="cls-c-txt">${h(t.title)}</span>
        ${t.article_id?`<button type="button" class="btn btn-sm" style="flex-shrink:0" data-open-cls-art="${h(t.article_id)}" data-cls-art-title="${h(t.title)}">\u5168\u6587 \u2192</button>`:""}
      </div>`:"",r=e?.midday_card||e?.close_card?`<div class="cls-summary-grid">
        ${Dg(e.midday_card)}
        ${Dg(e.close_card)}
      </div>`:"",a=s.length?`<div class="cls-recap-timeline" aria-label="\u76D8\u4E2D\u770B\u76D8\u5FEB\u8BC4\u65F6\u95F4\u8F74">
        ${s.map((c,l)=>{let u=Ya[c.watch_type]||{label:"\u770B\u76D8",cls:"badge-accent",key:!1};return`<button type="button" class="cls-recap-chip ${u.key?"is-key":""}" data-watch-recap-idx="${l}" title="${h(c.title)}">
              <div class="cls-recap-chip-top">
                <span class="mono dim">${h(c.time_label||"--:--")}</span>
                <span class="badge ${u.cls}" style="font-size:9.5px;padding:1px 5px">${h(u.label)}</span>
              </div>
              <div class="cls-recap-chip-txt">${h(c.title)}</div>
            </button>`}).join("")}
      </div>`:"";return!i&&!r&&!a?"":`<div class="cls-session-hub">${i}${r}${a}</div>`}async function sd(n=!1){if(!m.tgArchiveLoading){m.tgArchiveLoading=!0;try{if(n){let s=await fetch("/api/telegraph/backfill",{method:"POST"});if(s.status===429)j("\u56DE\u6EAF\u51B7\u5374\u4E2D\uFF0C\u8BF7 1 \u5206\u949F\u540E\u518D\u8BD5",2600);else if(!s.ok)throw new Error(`HTTP ${s.status}`)}let e=await fetch("/api/telegraph/archive?date=all&cat=all&limit=500");if(!e.ok)throw new Error(`HTTP ${e.status}`);let t=await e.json();t?.ok&&(m.tgArchive=t)}catch(e){console.warn("\u52A0\u8F7D\u4E03\u65E5\u7535\u62A5\u5F52\u6863\u5931\u8D25:",e?.message||e),n&&j("\u56DE\u6EAF\u4E03\u65E5\u7535\u62A5\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{m.tgArchiveLoading=!1,m.tab==="news"&&m.newsSub!=="live"&&Ve()}}}function bI(){let n=document.getElementById("chart-tg-trend");if(!n||typeof window.echarts>"u")return;let e=m.tgArchive?.analysis?.trend_series||[];if(!e.length)return;if(m.charts.tgTrend)try{m.charts.tgTrend.dispose()}catch{}let t=window.echarts.init(n);m.charts.tgTrend=t;let s=W("--up")||"#f43f5e",i=W("--down")||"#10b981",r=W("--accent")||"#3b82f6",a=W("--text-muted")||"#a1a1aa",c=W("--border")||"rgba(148,163,184,0.22)";t.setOption({backgroundColor:"transparent",tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:W("--surface")||"#18181b",borderColor:c,textStyle:{color:W("--text")||"#f4f4f5",fontSize:12}},legend:{top:0,textStyle:{color:a,fontSize:11},data:["\u6210\u4EA4\u989D(\u4E07\u4EBF)","\u60C5\u7EEA\u8BC4\u5206","\u664B\u7EA7\u7387(%)"]},grid:{left:42,right:44,top:32,bottom:26},xAxis:{type:"category",data:e.map(l=>l.short_date),axisLabel:{color:a,fontSize:11},axisLine:{lineStyle:{color:c}}},yAxis:[{type:"value",name:"\u4E07\u4EBF",nameTextStyle:{color:a,fontSize:10},axisLabel:{color:a,fontSize:10},splitLine:{lineStyle:{color:c,type:"dashed"}}},{type:"value",min:0,max:100,name:"\u5206/%",nameTextStyle:{color:a,fontSize:10},axisLabel:{color:a,fontSize:10},splitLine:{show:!1}}],series:[{name:"\u6210\u4EA4\u989D(\u4E07\u4EBF)",type:"bar",barMaxWidth:28,data:e.map(l=>l.turnover_wan_yi),itemStyle:{color:"rgba(148,163,184,0.38)",borderRadius:[4,4,0,0]}},{name:"\u60C5\u7EEA\u8BC4\u5206",type:"line",yAxisIndex:1,smooth:!0,symbolSize:7,data:e.map(l=>l.sentiment_score),lineStyle:{color:s,width:2.2},itemStyle:{color:s}},{name:"\u664B\u7EA7\u7387(%)",type:"line",yAxisIndex:1,smooth:!0,symbolSize:6,data:e.map(l=>l.promote_rate),lineStyle:{color:r,width:2,type:"dashed"},itemStyle:{color:i}}]})}function wI(){if(!m.tgArchive)return'<div class="loading-state" style="padding:36px 0"><div class="spinner"></div><p>\u6B63\u5728\u6C47\u603B\u8FD1 7 \u65E5\u770B\u76D8\u70B9\u8BC4\u3001\u6838\u5FC3\u62B1\u56E2\u80A1\u4E0E\u660E\u65E5\u677F\u5757\u9884\u5224...</p></div>';let n=m.tgArchive.analysis||{},e=m.tgArchive.meta||{},t=n.independent_judgment||{},s=n.tomorrow_forecast||{},i=Array.isArray(n.trend_series)?n.trend_series:[],r=Array.isArray(n.theme_heat)?n.theme_heat:[],a=Array.isArray(n.core_stocks)?n.core_stocks:[],c=m.tgCoreRoleFilter||"all",l=c==="all"?a:a.filter(w=>w.role===c),u=Array.isArray(n.turning_points)?n.turning_points:[],p=Array.isArray(n.image_gallery)?n.image_gallery:[],g=Array.isArray(n.daily_reviews)?n.daily_reviews:[],y=Object.values(e.day_counts||{}).reduce((w,k)=>w+(k.total||0),0),_=t.stance_level==="bearish"?"bearish":t.stance_level==="bullish"?"bullish":"",$={high_leader:{label:"\u9AD8\u6807\u9886\u6DA8",cls:"badge-up"},cluster_core:{label:"\u62B1\u56E2\u6838\u5FC3",cls:"badge-accent"},divergent:{label:"\u5206\u6B67\u627F\u63A5",cls:"badge-warn"},fade_warn:{label:"\u9000\u6F6E\u8B66\u60D5",cls:"badge-down"},focus:{label:"\u6838\u5FC3\u5173\u6CE8",cls:"badge-neutral"}};return`
    <div class="tg-stance-banner ${_}">
      <div style="display:flex;flex-direction:column;gap:3px;min-width:0;flex:1">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge ${t.stance_level==="bearish"?"badge-down":t.stance_level==="bullish"?"badge-up":"badge-accent"}">\u91CF\u5316\u72EC\u7ACB\u7814\u5224</span>
          <strong style="font-size:13.5px">${h(t.stance_title||"\u9707\u8361\u89C2\u5BDF")}</strong>
        </div>
        <div class="dim" style="font-size:11.5px">
          \u6700\u65B0\u5468\u671F\uFF1A<strong class="mono">${h(t.latest_date||"--")}</strong> \xB7 ${h(t.latest_phase||"--")}\uFF08\u60C5\u7EEA\u5206 <strong class="mono">${h(t.latest_score??"--")}</strong>\uFF09
          \xB7 \u5DF2\u7F13\u5B58\u8FD17\u65E5 <strong class="mono">${y}</strong> \u6761\uFF08${h(e.coverage||"")}\uFF09
        </div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        <button type="button" class="btn btn-primary btn-sm" id="tg-briefing-btn">\u751F\u6210\u4E00\u9875\u7EB8\u7B80\u62A5</button>
        <button type="button" class="btn btn-sm" id="tg-copy-review-btn">\u590D\u5236\u5468\u5EA6\u6458\u8981</button>
        <button type="button" class="btn btn-sm" id="tg-backfill-btn" ${m.tgArchiveLoading?"disabled":""}>${m.tgArchiveLoading?"\u56DE\u6EAF\u4E2D...":"\u21BB \u8865\u9F507\u65E5"}</button>
      </div>
    </div>

    <!-- 1. \u660E\u65E5\u677F\u5757\u9884\u5224\uFF08\u7ED3\u5408\u65B0\u95FB + \u9694\u591C\u7F8E\u80A1 + \u8D44\u91D1 + \u60C5\u7EEA\u5468\u671F\uFF09 -->
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u660E\u65E5\u677F\u5757\u89C2\u5BDF\u4E0E\u9884\u5224\uFF08\u7F8E\u80A1 \xD7 \u65B0\u95FB \xD7 \u8206\u60C5 \xD7 \u8D44\u91D1\uFF09</div>
          <span class="badge badge-warn">\u57FA\u4E8E ${h(s.base_date||"--")} \u6536\u76D8\u4E0E\u6700\u65B0\u6D88\u606F</span>
        </div>
        <span class="panel-sub">${h(s.disclaimer||"")}</span>
      </div>
      ${s.sentiment_guard?`<div class="cls-summary-limit" style="margin-bottom:8px"><strong>\u4ED3\u4F4D\u5B88\u536B\uFF1A</strong>${h(s.sentiment_guard)}</div>`:""}
      ${Array.isArray(s.us_summary)&&s.us_summary.length?`<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px;font-size:11px">
              <span class="dim">\u7F8E\u80A1\u6620\u5C04\u951A\u70B9\uFF1A</span>
              ${s.us_summary.map(w=>`<span class="badge ${Number(w.chg_pct)>=0?"badge-up":"badge-down"}" style="font-size:10.5px">${h(w.name)} ${h(w.chg_str)}</span>`).join("")}
            </div>`:""}
      <div class="tg-forecast-grid">
        <div>
          <div style="font-size:12px;font-weight:700;margin-bottom:6px;color:var(--up)">\u25B2 \u4F18\u5148\u89C2\u5BDF / \u50AC\u5316\u535A\u5F08</div>
          ${s.watch_long?.length?s.watch_long.map(w=>`
                <div class="tg-fc-card ${w.bucket==="bullish"?"bull":"cat"}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                    <div style="display:flex;align-items:center;gap:6px">
                      <strong style="font-size:13px">${h(w.theme)}</strong>
                      <span class="badge ${w.bucket==="bullish"?"badge-up":"badge-accent"}" style="font-size:10px">${h(w.signal)}</span>
                      <span class="dim" style="font-size:10.5px">\u7F6E\u4FE1\u5EA6:${h(w.confidence)}</span>
                    </div>
                    <span class="mono up" style="font-size:11px;font-weight:700">\u5F97\u5206 ${w.score>=0?"+":""}${w.score}</span>
                  </div>
                  <ul class="tg-fc-reasons">${(w.reasons||[]).map(k=>`<li>${h(k)}</li>`).join("")}</ul>
                  <div class="dim" style="font-size:11px"><strong>\u786E\u8BA4\u6761\u4EF6\uFF1A</strong>${h(w.trigger)}</div>
                  ${w.stocks?.length?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:2px">
                          ${w.stocks.map(k=>`<button type="button" class="stock-pill" data-tg-stock-code="${h(k.code)}" data-tg-stock-name="${h(k.name)}">${h(k.name)} <span class="dim">${h(k.role_label)}</span></button>`).join("")}
                        </div>`:""}
                </div>`).join(""):'<div class="fp-empty-card">\u5F53\u524D\u6D88\u606F\u4E0E\u7F8E\u80A1\u7EC4\u5408\u4E0B\u6682\u672A\u51FA\u73B0\u9AD8\u7F6E\u4FE1\u5EA6\u504F\u591A\u65B9\u5411</div>'}
        </div>
        <div>
          <div style="font-size:12px;font-weight:700;margin-bottom:6px;color:var(--down)">\u25BC \u627F\u538B\u56DE\u907F / \u9000\u6F6E\u8B66\u60D5</div>
          ${s.watch_avoid?.length?s.watch_avoid.map(w=>`
                <div class="tg-fc-card bear">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                    <div style="display:flex;align-items:center;gap:6px">
                      <strong style="font-size:13px">${h(w.theme)}</strong>
                      <span class="badge badge-down" style="font-size:10px">${h(w.signal)}</span>
                    </div>
                    <span class="mono down" style="font-size:11px;font-weight:700">${w.score}</span>
                  </div>
                  <ul class="tg-fc-reasons">${(w.reasons||[]).map(k=>`<li>${h(k)}</li>`).join("")}</ul>
                  <div class="dim" style="font-size:11px">${h(w.trigger)}</div>
                </div>`).join(""):'<div class="fp-empty-card">\u6682\u65E0\u660E\u663E\u5171\u632F\u627F\u538B\u65B9\u5411</div>'}
        </div>
      </div>
    </div>

    <!-- 1.5 \u9884\u5224\u56DE\u6D4B\u4E0E\u80DC\u7387\u8FFD\u8E2A -->
    ${(()=>{let w=n.forecast_backtest||{},k=Number(w.verified_days)>0&&Number(w.total_picks)>0;return`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u660E\u65E5\u9884\u5224 \xB7 \u6B21\u65E5\u81EA\u52A8\u56DE\u6D4B\u4E0E\u80DC\u7387\u8FFD\u8E2A</div>
            <span class="badge ${k?"badge-up":"badge-accent"}">${k?`\u5DF2\u9A8C\u771F ${w.verified_days} \u4E2A\u4EA4\u6613\u65E5`:"\u5DF2\u5B58\u6863\u57FA\u51C6 \xB7 \u5F85\u6B21\u65E5\u6536\u76D8\u9A8C\u771F"}</span>
          </div>
          <span class="panel-sub">${w.pending_date?`\u5F85\u9A8C\u771F\u57FA\u51C6\uFF1A${h(w.pending_date)}`:"\u6BCF\u65E5\u6536\u76D8\u81EA\u52A8\u5FEB\u7167\u5F52\u6863"}</span>
        </div>
        <div class="tg-bt-strip">
          <div class="tg-bt-kpi">
            <span class="lbl">\u7EFC\u5408\u547D\u4E2D\u7387</span>
            <span class="val mono ${w.hit_rate!==null&&w.hit_rate>=55?"up":""}">${w.hit_rate!==null&&w.hit_rate!==void 0?`${w.hit_rate}%`:"\u5F85\u9A8C\u771F"}</span>
          </div>
          <div class="tg-bt-kpi">
            <span class="lbl">\u504F\u5F3A\u7EC4\u547D\u4E2D / \u5747\u5E45</span>
            <span class="val mono up">${k?`${w.long_hit}/${w.long_total}${w.long_avg_chg!==null?` \xB7 ${w.long_avg_chg>=0?"+":""}${w.long_avg_chg}%`:""}`:"\u5F85\u9A8C\u771F"}</span>
          </div>
          <div class="tg-bt-kpi">
            <span class="lbl">\u56DE\u907F\u7EC4\u547D\u4E2D / \u5747\u5E45</span>
            <span class="val mono down">${k?`${w.avoid_hit}/${w.avoid_total}${w.avoid_avg_chg!==null?` \xB7 ${w.avoid_avg_chg>=0?"+":""}${w.avoid_avg_chg}%`:""}`:"\u5F85\u9A8C\u771F"}</span>
          </div>
          <div class="tg-bt-kpi">
            <span class="lbl">\u7D2F\u8BA1\u8DDF\u8E2A\u5929\u6570</span>
            <span class="val mono">${h(w.total_days||0)} \u5929</span>
          </div>
        </div>
        ${k?`<div style="display:flex;flex-direction:column;gap:5px">
                ${(w.records||[]).slice(0,4).map(D=>`
                  <div style="font-size:11.5px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;border-bottom:1px dashed var(--border-subtle);padding-bottom:4px">
                    <span><strong class="mono">${h(D.base_date)}</strong> \u2192 <strong class="mono">${h(D.verify_date||"\u5F85\u6536\u76D8")}</strong></span>
                    <span class="mono ${D.status==="verified"?"up":"dim"}">${D.status==="verified"?`\u547D\u4E2D ${D.day_hit}/${D.day_total}`:`\u5DF2\u5B58\u6863 ${D.day_total} \u4E2A\u65B9\u5411`}</span>
                  </div>`).join("")}
              </div>`:`<div class="dim" style="font-size:11.5px;line-height:1.45">\u8BF4\u660E\uFF1A\u5DF2\u5C06 <strong class="mono">${h(w.pending_date||s.base_date||"--")}</strong> \u7684\u9884\u5224\u7ED3\u679C\u6301\u4E45\u5316\u5199\u5165\u4E91\u7AEF\u57FA\u51C6\u5E93\uFF0C\u5C06\u5728\u4E0B\u4E2A\u4EA4\u6613\u65E5\u6536\u76D8\u540E\u81EA\u52A8\u5BF9\u7167\u771F\u5B9E\u677F\u5757\u6DA8\u8DCC\u5E45\u4E0E\u6D3B\u8DC3\u5EA6\u6253\u5206\uFF0C\u7EDD\u4E0D\u4F2A\u9020\u5386\u53F2\u56DE\u6D4B\u80DC\u7387\u3002</div>`}
      </div>`})()}

    <!-- 2. \u8D22\u8054\u793E\u539F\u6587 vs \u91CF\u5316\u72EC\u7ACB\u5224\u65AD\u5BF9\u7167 -->
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">\u770B\u76D8\u539F\u6587 vs \u91CF\u5316\u72EC\u7ACB\u5224\u65AD</div>
        <span class="panel-sub">\u62D2\u7EDD\u590D\u8BFB\u539F\u6587 \xB7 \u57FA\u4E8E\u8DE8\u65E5\u664B\u7EA7\u7387/\u91CF\u80FD/\u8DCC\u505C\u659C\u7387\u7ED9\u51FA\u4FEE\u6B63</span>
      </div>
      ${(t.comparisons||[]).map(w=>`
        <div class="tg-compare-item">
          <div style="display:flex;align-items:center;gap:6px">
            <span class="badge ${w.tag==="bearish"?"badge-down":w.tag==="bullish"?"badge-up":"badge-neutral"}">${h(w.dim)}</span>
          </div>
          <div class="tg-compare-off">${h(w.official)}</div>
          <div class="tg-compare-jdg"><strong>\u72EC\u7ACB\u5224\u65AD\uFF1A</strong>${h(w.judgment)}</div>
        </div>`).join("")}
      <div class="tg-forecast-grid" style="margin-top:8px">
        <div class="cls-summary-limit">
          <strong>\u98CE\u9669\u7EA2\u7EBF\uFF1A</strong>
          <ul class="tg-fc-reasons" style="color:inherit;margin-top:3px">${(t.risk_flags||[]).map(w=>`<li>${h(w)}</li>`).join("")}</ul>
        </div>
        <div class="cls-summary-official">
          <strong>\u6B21\u65E5\u9A8C\u8BC1\u951A\u70B9\uFF1A</strong>
          <ul class="tg-fc-reasons" style="margin-top:3px">${(t.next_anchors||[]).map(w=>`<li>${h(w)}</li>`).join("")}</ul>
        </div>
      </div>
    </div>

    <!-- 3. \u8FD1 5 \u65E5\u60C5\u7EEA\u4E0E\u91CF\u80FD\u8D8B\u52BF\u56FE -->
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">\u8FD1 5 \u65E5\u91CF\u80FD \xD7 \u60C5\u7EEA\u5206 \xD7 \u8FDE\u677F\u664B\u7EA7\u7387\u8D70\u52BF</div>
        <span class="panel-sub">\u6570\u636E\u76F4\u63A5\u63D0\u53D6\u81EA\u6BCF\u65E5\u770B\u76D8\u6536\u8BC4 / \u8FDE\u677F\u80A1\u5206\u6790\u539F\u6587</span>
      </div>
      <div id="chart-tg-trend" class="chart-box" style="height:220px"></div>
      <div class="table-wrap" style="margin-top:8px">
        <table class="data-table">
          <thead>
            <tr>
              <th>\u4EA4\u6613\u65E5</th>
              <th>\u9636\u6BB5</th>
              <th>\u60C5\u7EEA\u5206</th>
              <th>\u6210\u4EA4\u989D</th>
              <th>\u589E\u51CF(\u4EBF)</th>
              <th>\u6DA8\u505C</th>
              <th>\u8FDE\u677F</th>
              <th>\u664B\u7EA7\u7387</th>
              <th>\u5C01\u677F\u7387</th>
              <th>\u8DCC\u505C\u63D0\u793A</th>
            </tr>
          </thead>
          <tbody>
            ${[...i].reverse().map(w=>`
              <tr>
                <td class="mono">${h(w.short_date)}</td>
                <td><span class="badge ${w.sentiment_score<42?"badge-down":w.sentiment_score>=65?"badge-up":"badge-neutral"}">${h(w.phase)}</span></td>
                <td class="mono ${w.sentiment_score>=55?"up":"down"}">${w.sentiment_score}</td>
                <td class="mono">${w.turnover_wan_yi!==null?`${w.turnover_wan_yi}\u4E07\u4EBF`:"--"}</td>
                <td class="mono ${w.vol_delta_yi!==null?w.vol_delta_yi>=0?"up":"down":""}">${w.vol_delta_yi!==null?`${w.vol_delta_yi>=0?"+":""}${w.vol_delta_yi}`:"--"}</td>
                <td class="mono">${w.zt_count??"--"}</td>
                <td class="mono">${w.lb_count??"--"}</td>
                <td class="mono ${w.promote_rate!==null&&w.promote_rate<20?"down":""}">${w.promote_rate!==null?`${w.promote_rate}%`:"--"}</td>
                <td class="mono">${w.seal_rate!==null?`${w.seal_rate}%`:"--"}</td>
                <td class="mono ${w.dt_count_hint!==null&&w.dt_count_hint>=30?"down":""}">${w.dt_count_hint??"--"}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <!-- 4. 7 \u65E5\u6838\u5FC3\u9886\u6DA8\u80A1 / \u9636\u6BB5\u62B1\u56E2\u80A1\u8DDF\u8E2A -->
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">7 \u65E5\u70B9\u8BC4\u6838\u5FC3\u80A1 \xB7 \u9886\u6DA8 / \u62B1\u56E2 / \u9000\u6F6E\u8DDF\u8E2A</div>
        <span class="panel-sub">\u70B9\u4E2A\u80A1\u770B\u5206\u65F6\u4E0E\u9F99\u864E\u699C\uFF08\u5171\u8FFD\u8E2A ${a.length} \u53EA\uFF09</span>
      </div>
      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px">
        ${[["all",`\u5168\u90E8 ${a.length}`],["high_leader","\u9AD8\u6807\u9886\u6DA8"],["cluster_core","\u62B1\u56E2\u6838\u5FC3"],["divergent","\u5206\u6B67\u627F\u63A5"],["fade_warn","\u9000\u6F6E\u8B66\u60D5"]].map(([w,k])=>`<button type="button" class="chip ${c===w?"active":""}" data-tg-role="${w}">${k}</button>`).join("")}
      </div>
      ${l.length?`<div class="tg-stock-grid">
              ${l.slice(0,20).map(w=>{let k=$[w.role]||$.focus,D=w.quote||null,L=w.lhb||null,S=hI(w.code,w.name),R=D?Number(D.chg_pct)>=0?"up":"down":"",V=Array.isArray(L?.tags)?L.tags.slice(0,2):[];return`
                  <div class="tg-stock-card ${h(w.role)}" role="button" tabindex="0" data-tg-stock-code="${h(w.code)}" data-tg-stock-name="${h(w.name)}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:4px">
                      <strong style="font-size:13px">${h(w.name)}</strong>
                      <span class="badge ${k.cls}" style="font-size:9.5px">${h(k.label)}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:4px">
                      <span class="mono dim" style="font-size:10.5px">${w.code?h(w.code):"\u5F85\u8865\u4EE3\u7801"} \xB7 ${w.day_count}\u5929/${w.mentions}\u6B21</span>
                      ${D?`<span class="mono ${R}" style="font-size:11px;font-weight:700">${h(D.last_px)} ${h(D.chg_str)}</span>`:""}
                    </div>
                    ${w.latest_board||L?.net_str||V.length?`<div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center">
                            ${w.latest_board?`<span class="badge ${w.latest_board.includes("\u8DCC\u505C")?"badge-down":"badge-up"}" style="font-size:9.5px">${h(w.latest_board)}</span>`:""}
                            ${L?.net_str?`<span class="badge ${Number(L.net_amt)>=0?"badge-up":"badge-down"}" style="font-size:9.5px">\u699C${h(L.net_str)}</span>`:""}
                            ${V.map(F=>`<span class="badge badge-warn" style="font-size:9.5px">${h(F)}</span>`).join("")}
                          </div>`:""}
                    <div class="dim" style="font-size:10.5px;line-height:1.35">${h((w.last_context||"").slice(0,46))}</div>
                    <div class="tg-stock-foot">
                      <div style="display:flex;gap:3px;flex-wrap:wrap">
                        ${(w.themes||[]).slice(0,2).map(F=>`<span class="badge badge-neutral" style="font-size:9px">${h(F)}</span>`).join("")}
                      </div>
                      <button type="button" class="tg-wl-btn ${S?"saved":""}" data-tg-add-wl="${h(w.code)}" data-tg-wl-name="${h(w.name)}" data-tg-wl-sector="${h((w.themes||[])[0]||w.role_label||"\u6838\u5FC3\u62B1\u56E2")}" data-tg-wl-note="${h((w.last_context||"").slice(0,120))}" ${S?"disabled":""}>${S?"\u2605 \u5DF2\u81EA\u9009":"\u2606 \u52A0\u81EA\u9009"}</button>
                    </div>
                  </div>`}).join("")}
            </div>`:'<div class="fp-empty-card">\u8BE5\u5206\u7C7B\u4E0B\u6682\u65E0\u5339\u914D\u4E2A\u80A1</div>'}
    </div>

    <!-- 5. 7 \u65E5\u4E3B\u7EBF\u9891\u6B21\u5F3A\u5F31 + \u5173\u952E\u8F6C\u6298\u4E0E\u89C4\u5F8B\u6C89\u6DC0 -->
    <div class="tg-forecast-grid">
      <div class="panel">
        <div class="panel-header"><div class="panel-title">7 \u65E5\u4E3B\u7EBF\u9898\u6750\u9891\u6B21\u4E0E\u6301\u7EED\u6027</div></div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${r.map(w=>`
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;border-bottom:1px solid var(--border-subtle);padding-bottom:5px">
              <div style="display:flex;align-items:center;gap:6px">
                <strong>${h(w.name)}</strong>
                <span class="badge ${w.status==="\u6301\u7EED\u6D3B\u8DC3"?"badge-up":w.status==="\u9000\u6F6E\u8D70\u5F31"?"badge-down":"badge-warn"}" style="font-size:10px">${h(w.status)}</span>
              </div>
              <span class="mono dim">\u6D3B\u8DC3 ${w.hot_days}\u5929 / \u5206\u6B67 ${w.weak_days}\u5929</span>
            </div>`).join("")}
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="panel-title">\u4E00\u5468\u5173\u952E\u8F6C\u6298\u70B9 & \u5B66\u4E60\u6C89\u6DC0</div></div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px">
          ${u.slice(0,6).map(w=>`
            <div style="font-size:11.8px;display:flex;gap:6px;align-items:flex-start">
              <span class="mono dim" style="flex-shrink:0">${h(w.date.slice(5))}</span>
              <span class="badge ${w.kind==="risk"?"badge-down":w.kind==="up"?"badge-up":"badge-warn"}" style="flex-shrink:0;font-size:10px">${h(w.label)}</span>
            </div>`).join("")}
        </div>
        <div class="cls-summary-official">
          <strong>\u8DE8\u65E5\u5B66\u4E60\u89C4\u5F8B\uFF1A</strong>
          <ul class="tg-fc-reasons" style="margin-top:3px">${(t.learnings||[]).map(w=>`<li>${h(w)}</li>`).join("")}</ul>
        </div>
      </div>
    </div>

    <!-- 6. \u770B\u76D8\u539F\u56FE\u56FE\u96C6\uFF08\u6DA8\u505C\u957F\u56FE / \u8FDE\u677F\u5929\u68AF / \u4EBA\u6C14\u70B9\u8BC4\uFF09 -->
    ${p.length?(()=>{let w=m.tgArchive?.ocr_cache_map||{},k=!!m.tgArchive?.ocr_configured;return`<div class="panel">
            <div class="panel-header" style="flex-wrap:wrap">
              <div class="panel-title">\u8FD1 7 \u65E5\u770B\u76D8\u9AD8\u6E05\u914D\u56FE\u5E93\uFF08${p.length} \u5F20\uFF09</div>
              <span class="panel-sub">${k?"\u70B9\u51FB\u539F\u56FE\u5373\u53EF AI \u8BC6\u56FE\u63D0\u53D6\uFF08\u6C38\u4E45\u7F13\u5B58\uFF0C\u6BCF\u56FE\u4EC5\u8C03 1 \u6B21\uFF09":"\u70B9\u51FB\u67E5\u770B\u9AD8\u6E05\u539F\u56FE\uFF0C\u652F\u6301\u514DKey\u514D\u8D39\u63D0\u53D6\u540C\u65E5\u6DA8\u505C/\u4E3B\u7EBF\u5BF9\u7167\u8868\uFF08\u914D GEMINI_API_KEY \u53EF\u5347\u7EA7 AI \u8BFB\u56FE\uFF09"}</span>
            </div>
            <div class="tg-gallery-grid">
              ${p.map(D=>{let L=w[D.url];return`
                <button type="button" class="tg-gallery-card" style="position:relative" data-zoom-img="${h(D.url)}" data-zoom-title="${h(`${D.date} ${D.time_label} ${D.title}`)}">
                  <img src="${h(D.url)}" alt="${h(D.title)}" loading="lazy" referrerpolicy="no-referrer" />
                  ${L?`<span class="badge badge-up" style="position:absolute;top:5px;right:5px;font-size:9px;padding:1px 5px">\u5DF2\u8BC6\u56FE${L.stock_count?`\xB7${L.stock_count}\u80A1`:""}</span>`:""}
                  <div class="tg-gallery-cap"><span class="mono dim">${h(D.date.slice(5))}</span> ${h(D.title)}</div>
                </button>`}).join("")}
            </div>
          </div>`})():""}

    <!-- 7. \u6BCF\u65E5\u70B9\u8BC4\u539F\u6587\u5F52\u6863\u5C55\u5F00\u62BD\u5C49 -->
    <div class="panel">
      <div class="panel-header"><div class="panel-title">\u6BCF\u65E5\u770B\u76D8\u70B9\u8BC4\u539F\u59CB\u5F52\u6863</div><span class="panel-sub">\u70B9\u51FB\u5C55\u5F00\u67E5\u770B\u5F53\u65E5\u5168\u90E8\u70B9\u8BC4\u4E0E\u914D\u56FE</span></div>
      ${g.map((w,k)=>`
        <details class="tg-day-card" ${k===0?"open":""}>
          <summary>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <strong class="mono">${h(w.date)}</strong>
              <span class="badge ${w.sentiment_score<42?"badge-down":w.sentiment_score>=65?"badge-up":"badge-neutral"}">${h(w.phase)} ${w.sentiment_score}</span>
              <span class="dim" style="font-size:11.5px">${h(w.headline||"")}</span>
            </div>
            <span class="mono dim" style="font-size:11px">\u70B9\u8BC4 ${w.commentary_count} \u6761 \xB7 \u56FE ${w.images?.length||0} \u5F20</span>
          </summary>
          <div class="tg-day-body">
            ${(w.source_items||[]).map(D=>`
              <div class="list-item cls-watch-item" style="padding:7px 9px">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px">
                  <span class="mono dim" style="font-size:11px">${h(D.time_label)}</span>
                  <strong style="font-size:12px">${h(D.title)}</strong>
                </div>
                <div class="item-desc" style="white-space:pre-line">${h(D.brief)}</div>
                ${Xa(D.images,`${w.date} ${D.title}`)}
              </div>`).join("")}
          </div>
        </details>`).join("")}
    </div>
  `}function EI(){if(!m.tgArchive)return'<div class="loading-state" style="padding:36px 0"><div class="spinner"></div><p>\u6B63\u5728\u8BFB\u53D6\u8FD1 7 \u65E5\u7535\u62A5\u7F13\u5B58...</p></div>';let n=m.tgArchive.meta||{},e=Array.isArray(n.dates)?n.dates:[],t=Array.isArray(m.tgArchive.items)?m.tgArchive.items:[],s=m.tgArchiveDate||"all",i=m.tgArchiveCat||"all",r=String(m.tgArchiveQuery||"").trim().toLowerCase(),a=t.filter(l=>{if(s!=="all"&&l.date_label!==s)return!1;let u=["midday","close","comment"].includes(l.watch_type)||/午评|午报|收评|盘评|快评|市场主线|涨停分析|连板股分析|人气板块及个股点评|今日投资舆情热点|美股盘前要闻/.test(l.title||"");return!(i==="commentary"&&!u||i==="watch"&&!l.is_watch||i==="red"&&!l.is_red||i==="images"&&!(Array.isArray(l.images)&&l.images.length)||r&&!`${l.title||""} ${l.brief||""} ${(l.plates||[]).map(g=>g.name).join(" ")} ${(l.stocks||[]).map(g=>`${g.name} ${g.code}`).join(" ")}`.toLowerCase().includes(r))});return`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u8FD1 7 \u65E5\u7535\u62A5\u6301\u4E45\u5316\u7F13\u5B58\u5E93</div>
          <span class="badge badge-accent">${Object.values(n.day_counts||{}).reduce((l,u)=>l+(u.total||0),0)} \u6761</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <span class="panel-sub">${h(n.coverage||"")}</span>
          <button type="button" class="btn btn-sm" id="tg-arch-backfill-btn" ${m.tgArchiveLoading?"disabled":""}>${m.tgArchiveLoading?"\u56DE\u6EAF\u4E2D...":"\u21BB \u8865\u9F50"}</button>
        </div>
      </div>

      <div style="display:flex;gap:5px;flex-wrap:wrap;margin-bottom:8px">
        <button type="button" class="chip ${s==="all"?"active":""}" data-arch-date="all">\u8FD17\u65E5\u5168\u91CF</button>
        ${e.map(l=>{let u=n.day_counts?.[l]||{};return`<button type="button" class="chip ${s===l?"active":""}" data-arch-date="${h(l)}">${h(l.slice(5))} <span class="mono muted">${u.total||0}</span></button>`}).join("")}
      </div>

      <div class="cls-filter-bar">
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          ${[["all","\u5168\u90E8"],["commentary","\u70B9\u8BC4\u603B\u7ED3"],["watch","\u770B\u76D8"],["red","\u4EC5\u52A0\u7EA2"],["images","\u542B\u56FE"]].map(([l,u])=>`<button type="button" class="chip ${i===l?"active":""}" data-arch-cat="${l}">${u}</button>`).join("")}
        </div>
        <input id="tg-arch-search" class="input cls-search-input" type="search" value="${h(m.tgArchiveQuery||"")}" placeholder="\u68C0\u7D22\u8FD17\u65E5\u5173\u952E\u8BCD/\u4E2A\u80A1/\u677F\u5757..." />
      </div>

      <div class="dim" style="font-size:11px;margin-bottom:8px">\u547D\u4E2D <strong class="mono">${a.length}</strong> \u6761\uFF08\u6700\u591A\u5C55\u793A\u524D 150 \u6761\uFF09</div>

      <div>
        ${a.length?a.slice(0,150).map(l=>{let u=Ya[l.watch_type]||null,p=u?u.label:l.is_red?"\u52A0\u7EA2":l.is_watch?"\u770B\u76D8":"\u5FEB\u8BAF",g=u?u.cls:l.is_red?"badge-up":l.is_watch?"badge-accent":"badge-neutral";return`
                  <div class="list-item ${l.is_red?"cls-red-item":l.is_watch?"cls-watch-item":""}">
                    <div class="item-top" style="flex-wrap:wrap">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                        <span class="mono dim">${h((l.date_label||"").slice(5))} ${h(l.time_label||"")}</span>
                        <span class="badge ${g}">${h(p)}</span>
                        <strong style="font-size:12.5px;${l.is_red?"color:var(--up)":""}">${h(l.title||"")}</strong>
                      </div>
                    </div>
                    ${l.brief&&l.brief!==l.title?`<div class="item-desc" style="margin-top:4px;white-space:pre-line">${h(l.brief)}</div>`:""}
                    ${Xa(l.images,`${l.date_label||""} ${l.title||""}`)}
                  </div>`}).join(""):'<div class="fp-empty-card">\u672A\u627E\u5230\u5339\u914D\u7684\u5386\u53F2\u7535\u62A5</div>'}
      </div>
    </div>
  `}function ny(){try{let n=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Shanghai",weekday:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).formatToParts(new Date),e=Object.fromEntries(n.map(s=>[s.type,s.value]));if(e.weekday==="Sat"||e.weekday==="Sun")return!1;let t=(Number(e.hour)===24?0:Number(e.hour))*100+Number(e.minute);return t>=915&&t<=1530}catch{return!1}}async function II(){if(!(document.hidden||m.tab!=="news"||m.newsSub!=="live")&&ny()&&document.activeElement?.id!=="cls-feed-search")try{let n=await fetch("/api/cls");if(!n.ok)return;let e=await n.json();if(!e?.available)return;let t=m.fupanla?.cls||{},s=new Set([...t.telegraph||[],...t.watch_telegraph||[]].map(l=>String(l.id||`${l.time_sec}|${l.title}`))),i=[...e.telegraph||[],...e.watch_telegraph||[]],r=new Set,a=0,c=0;for(let l of i){let u=String(l.id||`${l.time_sec}|${l.title}`);if(r.has(u)||s.has(u))continue;r.add(u),a+=1;let p=gd(l.title,l.brief,l.stocks);(l.is_red||l.is_watch||p.length)&&(c+=1)}a>0&&(m.newsPendingCount=a,m.newsPendingHighlight=c,m.newsPendingCls=e,Ve())}catch{}}function TI(){m.newsPollTimer||(m.newsPollTimer=setInterval(()=>{II().catch(()=>{})},60*1e3))}function Ve(){let n=document.getElementById("tab-news");if(!n)return;let e=m.newsSub||"live",t=dd(),s=ny();e!=="live"&&!m.tgArchive&&!m.tgArchiveLoading&&sd(!1);let i=`
    <div class="fp-subtabs tg-subtabs" role="tablist" aria-label="\u7535\u62A5\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${e==="live"?"active":""}" data-news-sub="live">\u5B9E\u65F6\u7535\u62A5</button>
      <button type="button" class="fp-subtab ${e==="review"?"active":""}" data-news-sub="review">\u7814\u5224\u4E0E7\u65E5\u56DE\u987E</button>
      <button type="button" class="fp-subtab ${e==="archive"?"active":""}" data-news-sub="archive">7\u65E5\u5386\u53F2\u7535\u62A5</button>
    </div>`,r="";if(e==="review")r=wI();else if(e==="archive")r=EI();else{let a=m.clsFeedFilter||"all",l=Zg(t).filter(_=>_.is_watch).length,{total:u,wlTotal:p,filtered:g}=Fi(t);r=`
      ${m.newsPendingCount>0?`<button type="button" class="tg-new-banner" id="tg-apply-new-btn">\u26A1 \u6536\u5230 ${m.newsPendingCount} \u6761\u65B0\u7535\u62A5${m.newsPendingHighlight>0?`\uFF08\u542B ${m.newsPendingHighlight} \u6761\u52A0\u7EA2/\u770B\u76D8/\u81EA\u9009\uFF09`:""} \xB7 \u70B9\u51FB\u7ACB\u5373\u52A0\u8F7D</button>`:""}
      ${_I(t.cls)}
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u8D22\u8054\u793E\u7535\u62A5\uFF08\u542B\u770B\u76D8\uFF09\xD7 \u5F00\u76D8\u5566\u5F02\u52A8</div>
            <span class="tg-poll-pill" title="${s?"\u76D8\u4E2D\u6BCF 60 \u79D2\u81EA\u52A8\u9759\u9ED8\u68C0\u6D4B\u65B0\u7535\u62A5":"\u5F53\u524D\u975E A \u80A1\u76D8\u4E2D\u65F6\u6BB5\uFF0C\u81EA\u52A8\u4F11\u7720\u7701\u6D41\u91CF"}">
              <span class="tg-poll-dot ${s?"live":""}"></span>${s?"\u76D8\u4E2D\u76EF\u76D8 60s":"\u4F11\u7720\u5F85\u5F00\u76D8"}
            </span>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span class="panel-sub mono" id="cls-feed-count">${Wa(u,g.length)}</span>
            <button type="button" class="btn btn-sm" id="news-refresh-btn" title="\u5237\u65B0\u6700\u65B0\u7535\u62A5">\u21BB</button>
          </div>
        </div>
        <div class="cls-filter-bar">
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            ${[["all","\u5168\u90E8"],["watchlist",p>0?`\u2605 \u81EA\u9009 ${p}`:"\u2605 \u81EA\u9009"],["watch",l>0?`\u770B\u76D8 ${l}`:"\u770B\u76D8"],["red","\u4EC5\u52A0\u7EA2"],["cls","\u8D22\u8054\u793E\u5FEB\u8BAF"],["kpl","\u76D8\u9762\u5F02\u52A8"]].map(([_,$])=>`<button type="button" class="chip ${a===_?"active":""}" data-news-filter="${_}">${$}</button>`).join("")}
          </div>
          <input id="cls-feed-search" class="input cls-search-input" type="search" value="${h(m.clsFeedQuery||"")}" placeholder="\u641C\u4E2A\u80A1/\u677F\u5757/\u5348\u8BC4/\u5FEB\u8BC4\u53CD\u67E5..." />
        </div>
        <div id="cls-feed-list">${Qa(t,g)}</div>
      </div>`}if(n.innerHTML=`
    ${fd(t.cls?.us_quotes,!0)}
    ${i}
    ${r}
  `,n.querySelectorAll("[data-news-sub]").forEach(a=>{a.addEventListener("click",()=>{m.newsSub=a.getAttribute("data-news-sub")||"live",Ve()})}),ld(n),e==="live"){document.getElementById("tg-apply-new-btn")?.addEventListener("click",()=>{m.newsPendingCls&&m.fupanla&&(m.fupanla={...m.fupanla,cls:m.newsPendingCls}),m.newsPendingCount=0,m.newsPendingHighlight=0,m.newsPendingCls=null,Ve(),j("\u5DF2\u52A0\u8F7D\u6700\u65B0\u7535\u62A5\u5FEB\u8BAF")});let a=Array.isArray(t.cls?.session_summaries?.watch_recaps)?t.cls.session_summaries.watch_recaps:[];n.querySelectorAll("[data-open-cls-art]").forEach(c=>{c.addEventListener("click",()=>{let l=c.getAttribute("data-open-cls-art"),u=c.getAttribute("data-cls-art-title")||"\u8D22\u8054\u793E\u76D8\u8BC4\u5168\u6587";l&&ty(l,u)})}),n.querySelectorAll("[data-copy-summary]").forEach(c=>{c.addEventListener("click",()=>{let u=c.getAttribute("data-copy-summary")==="midday"?t.cls?.session_summaries?.midday_card:t.cls?.session_summaries?.close_card;u?.copy_text&&Es(u.copy_text,`\u5DF2\u590D\u5236${u.title}`)})}),n.querySelectorAll("[data-watch-recap-idx]").forEach(c=>{c.addEventListener("click",()=>{let l=Number(c.getAttribute("data-watch-recap-idx"));Number.isFinite(l)&&a[l]&&vI(a[l])})}),document.getElementById("news-refresh-btn")?.addEventListener("click",async c=>{let l=c.currentTarget;l.disabled=!0;try{await Bi(!0),m.newsPendingCount=0,m.newsPendingHighlight=0,m.newsPendingCls=null,Ve(),j("\u5DF2\u5237\u65B0\u6700\u65B0\u770B\u76D8\u4E0E\u7535\u62A5\u5FEB\u8BAF")}catch{j("\u7535\u62A5\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{l.disabled=!1}}),n.querySelectorAll("[data-news-filter]").forEach(c=>{c.addEventListener("click",()=>{m.clsFeedFilter=c.getAttribute("data-news-filter")||"all",Ve()})}),document.getElementById("cls-feed-search")?.addEventListener("input",c=>{m.clsFeedQuery=c.target.value||"";let l=Fi(t),u=document.getElementById("cls-feed-count");u&&(u.textContent=Wa(l.total,l.filtered.length));let p=document.getElementById("cls-feed-list");p&&(p.innerHTML=Qa(t,l.filtered),ws(p),ld(p))}),ws(n)}else e==="review"?(document.getElementById("tg-briefing-btn")?.addEventListener("click",()=>Ui("auto")),document.getElementById("tg-copy-review-btn")?.addEventListener("click",()=>{m.tgArchive?.analysis?.copy_text&&Es(m.tgArchive.analysis.copy_text,"\u5DF2\u590D\u5236\u5468\u5EA6\u7814\u5224\u4E0E\u9884\u5224\u6458\u8981")}),document.getElementById("tg-backfill-btn")?.addEventListener("click",()=>sd(!0)),n.querySelectorAll("[data-tg-role]").forEach(a=>{a.addEventListener("click",()=>{m.tgCoreRoleFilter=a.getAttribute("data-tg-role")||"all",Ve()})}),n.querySelectorAll("[data-tg-add-wl]").forEach(a=>{a.addEventListener("click",async c=>{if(c.stopPropagation(),!await kt())return;let l=a.getAttribute("data-tg-add-wl")||"",u=a.getAttribute("data-tg-wl-name")||"",p=a.getAttribute("data-tg-wl-sector")||"\u6838\u5FC3\u62B1\u56E2",g=a.getAttribute("data-tg-wl-note")||"";a.disabled=!0;try{await Cn({code:l||u,name:u,sector:p,entryPlan:"\u8DDF\u8E2A\u7ADE\u4EF7\u6EA2\u4EF7\u4E0E\u524D\u6392\u627F\u63A5\u529B\u5EA6",stopLoss:"\u65AD\u677F\u4E14\u6B21\u65E5\u65E0\u53CD\u5305\u51CF\u4ED3\u9632\u5B88",positionPlan:"\u8F7B\u4ED3\u89C2\u5BDF",status:"watching",note:g}),a.classList.add("saved"),a.textContent="\u2605 \u5DF2\u81EA\u9009",j(`\u5DF2\u5C06 ${u} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{a.disabled=!1,j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3200)}})}),n.querySelectorAll("[data-tg-stock-code]").forEach(a=>{a.addEventListener("click",()=>{let c=a.getAttribute("data-tg-stock-code")||"",l=a.getAttribute("data-tg-stock-name")||"";c&&/^\d{6}$/.test(c)?tt(c,"","tline1"):l&&j(`\u300C${l}\u300D\u6682\u672A\u5339\u914D\u5230 6 \u4F4D\u4EE3\u7801\uFF0C\u53EF\u5728\u9876\u90E8\u641C\u7D22\u67E5\u770B`,2600)})}),setTimeout(()=>bI(),40)):e==="archive"&&(document.getElementById("tg-arch-backfill-btn")?.addEventListener("click",()=>sd(!0)),n.querySelectorAll("[data-arch-date]").forEach(a=>{a.addEventListener("click",()=>{m.tgArchiveDate=a.getAttribute("data-arch-date")||"all",Ve()})}),n.querySelectorAll("[data-arch-cat]").forEach(a=>{a.addEventListener("click",()=>{m.tgArchiveCat=a.getAttribute("data-arch-cat")||"all",Ve()})}),document.getElementById("tg-arch-search")?.addEventListener("input",a=>{m.tgArchiveQuery=a.target.value||"";let c=a.target.selectionStart||0;Ve();let l=document.getElementById("tg-arch-search");if(l){l.focus();try{l.setSelectionRange(c,c)}catch{}}}))}function AI(){let n=m.snapshot?.meta||{},e=m.snapshot?.mood||{},t=m.snapshot?.strategy||{},s=t.headline_scope||null,i=e.color_tag||"amber";return`
    ${s?`
      <div class="anchor-strip">
        <div class="anchor-left">
          <span class="badge badge-accent">\u4ECA\u65E5\u951A\u70B9</span>
          <strong>${h(s.label||"\u7B49\u5F85\u786E\u8BA4")}</strong>
          <span class="muted">\u5EFA\u8BAE\u4ED3\u4F4D\uFF1A<strong class="mono">${h(s.position||t.recommended_position||"--")}</strong></span>
        </div>
        <div class="anchor-links">
          ${(s.names||[]).map(r=>`<button type="button" class="stock-pill" data-jump-name="${h(r)}">${h(r)} <span class="stock-pill-plate">\u770BK\u7EBF \u2192</span></button>`).join("")}
        </div>
      </div>`:""}

    <div class="hero-grid">
      <div class="panel mood-hero">
        <div class="degree-ring ${h(i)}">
          <div class="degree-val mono ${i==="rose"?"up":i==="emerald"?"down":"warn"}">${h(e.degree??"--")}</div>
          <div class="degree-unit">\u60C5\u7EEA\u5EA6</div>
        </div>
        <div class="mood-meta">
          <div class="mood-status">${h(e.status_text||"\u76D8\u540E\u590D\u76D8")}</div>
          <div>
            <span class="badge ${i==="rose"?"badge-up":i==="emerald"?"badge-down":"badge-warn"}">
              ${i==="rose"?"\u987A\u52BF\u8FDB\u653B":i==="emerald"?"\u51B0\u70B9\u9632\u5B88":"\u5206\u6B67\u8BD5\u9519"}
            </span>
          </div>
          <div class="mood-pos">\u5EFA\u8BAE\u4ED3\u4F4D\uFF1A<strong>${h(t.recommended_position||"\u63A7\u4ED3\u89C2\u5BDF")}</strong></div>
        </div>
      </div>

      <div class="panel">
        <div class="kpi-grid">
          <div class="kpi-cell">
            <div class="kpi-label">\u4E24\u5E02\u6210\u4EA4</div>
            <div class="kpi-value mono">${h(e.turnover||"--")}</div>
            <div class="kpi-sub mono">${h(e.turnover_change||"")}</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">\u6DA8\u505C / \u8DCC\u505C</div>
            <div class="kpi-value mono"><span class="up">${h(e.zt_count??0)}</span> / <span class="down">${h(e.dt_count??0)}</span></div>
            <div class="kpi-sub mono">\u70B8\u677F\u7387 ${h(e.broken_ratio??0)}%</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">\u4E0A\u6DA8 / \u4E0B\u8DCC</div>
            <div class="kpi-value mono"><span class="up">${h(e.up_count??0)}</span>/<span class="down">${h(e.down_count??0)}</span></div>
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
            ${(m.snapshot?.history||[]).map(r=>`<option value="${h(r.date)}" ${r.date===(n.report_date||"")?"selected":""}>${h(r.date)} (${h(r.degree)}\u5206)</option>`).join("")}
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
  `}function Is(){let n=document.getElementById("account-subtabs"),e=document.getElementById("tab-focus"),t=document.getElementById("tab-notes");if(!n)return;let s=m.accountSub||"focus";n.innerHTML=`
    <div class="fp-subtabs" role="tablist" aria-label="\u6211\u7684\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${s==="focus"?"active":""}" data-acct-sub="focus">\u81EA\u9009K\u7EBF</button>
      <button type="button" class="fp-subtab ${s==="notes"?"active":""}" data-acct-sub="notes">\u590D\u76D8\u7B14\u8BB0</button>
      <button type="button" class="fp-subtab ${s==="profile"?"active":""}" data-acct-sub="profile">\u8D26\u6237\u8BBE\u7F6E</button>
    </div>
  `,e&&e.classList.toggle("hidden",s!=="focus"),t&&t.classList.toggle("hidden",s==="focus"),n.querySelectorAll("[data-acct-sub]").forEach(i=>{i.addEventListener("click",()=>{m.accountSub=i.getAttribute("data-acct-sub")||"focus",Is(),Ss(),m.accountSub==="focus"&&(As(),setTimeout(()=>Za(),40))})})}function ue(){let n=document.getElementById("tab-fupan");if(!n||!m.snapshot&&!m.fupanla)return;let e=dd(),t=e.market_stats||{},s=cI(e.source),i=["tianti","lhb","reasons","drawdown","mood"].includes(m.fupanSub)?m.fupanSub:"tianti";m.fupanSub=i;let r=Number(t.yesterday_zt_perf||0),a=m.activeHistoryDate||e.date||m.snapshot?.meta?.report_date||"--",c=(m.snapshot?.history||[]).map(S=>String(S.date||"").trim()).filter(Boolean);a&&a!=="--"&&!c.includes(a)&&c.push(a);let l=[...new Set(c)].sort((S,R)=>S<R?1:S>R?-1:0),u=l.indexOf(a),p=u>=0&&u+1<l.length?l[u+1]:"",g=u>0?l[u-1]:"",y="";i==="tianti"?(m.fupanMarketMode="tianti",y=Ng(e)):i==="lhb"?(m.fupanMarketMode="lhb",y=Ng(e)):i==="reasons"?y=fI(e):i==="drawdown"?(m.fupanHighlightMode!=="drawdown"&&m.fupanHighlightMode!=="pools"&&(m.fupanHighlightMode="pools"),y=pI(e)):y=AI();let _=m.activeHistoryDate?{}:e.data_dates||{},$=[_.cls_date,_.pool_date,_.lhb_date,_.kpl_date].filter(Boolean).sort().slice(-1)[0]||"",w=S=>S&&S.length>=10?S.slice(5):S||"--",k=(S,R,V)=>{if(!R)return"";let F=!!($&&R<$);return`<span class="fp-date-pill ${F?"lagging":"fresh"}">${h(S)} <b class="mono">${h(w(R))}</b>${F?` \xB7 ${h(V)}`:""}</span>`},D=!m.activeHistoryDate&&$?`<div class="fp-source-dates" aria-label="\u5404\u6570\u636E\u6E90\u5B9E\u9645\u65E5\u671F">
          ${k("\u8D22\u8054\u793E\u60C5\u7EEA",_.cls_date,"\u66F4\u65B0\u4E2D")}
          ${k("\u70B8\u677F/\u8DCC\u505C\u6C60",_.pool_date,"\u66F4\u65B0\u4E2D")}
          ${k("\u5F00\u76D8\u5566\u5929\u68AF/\u539F\u56E0",_.kpl_date,"\u4E0A\u6E38\u66F4\u65B0\u4E2D")}
          ${k("\u9F99\u864E\u699C",_.lhb_date,"\u5F85\u516C\u5E03")}
          ${_.kpl_date&&$>_.kpl_date?'<span class="dim" style="font-size:10.5px">\uFF08\u76D8\u540E\u6BCF 5 \u5206\u949F\u81EA\u52A8\u91CD\u62C9\uFF09</span>':""}
        </div>`:"";n.innerHTML=`
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        <span class="badge ${s.cls}">${s.text}${_.kpl_date?` \xB7 ${h(w(_.kpl_date))}`:""}</span>
        <span>\u6DA8\u505C<b class="up mono">${h(t.zt_count??0)}</b></span>
        <span class="dim">/</span>
        <span>\u8DCC\u505C<b class="down mono">${h(t.dt_count??0)}</b></span>
        <span class="dim">|</span>
        <span>\u6DA8\u8DCC <strong class="up mono">${h(t.up_count??0)}</strong>:<strong class="down mono">${h(t.down_count??0)}</strong></span>
        <span class="dim">|</span>
        <span>\u6628\u677F <strong class="mono ${r>=0?"up":"down"}">${r>=0?"+":""}${r.toFixed(2)}%</strong></span>
        <span class="dim">|</span>
        <span>\u7834\u677F <strong class="mono up">${Number(t.broken_ratio||0).toFixed(1)}%</strong></span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <div class="fp-date-switcher" style="display:inline-flex;align-items:center;gap:4px">
          <button type="button" class="btn btn-sm" id="fp-date-prev" ${p?"":"disabled"} title="${p?`\u4E0A\u4E00\u4EA4\u6613\u65E5 ${p}`:"\u5DF2\u662F\u8BB0\u5F55\u6700\u65E9\u65E5\u671F"}" style="padding:2px 6px">\u25C0</button>
          <select id="fp-date-select" class="select mono" aria-label="\u5207\u6362\u590D\u76D8\u4EA4\u6613\u65E5" style="height:26px;padding:0 6px;font-size:12px;width:auto;min-width:108px">
            ${l.length?l.map(S=>`<option value="${h(S)}" ${S===a?"selected":""}>${h(S)}</option>`).join(""):`<option value="${h(a)}" selected>${h(a)}</option>`}
          </select>
          <button type="button" class="btn btn-sm" id="fp-date-next" ${g?"":"disabled"} title="${g?`\u4E0B\u4E00\u4EA4\u6613\u65E5 ${g}`:"\u5DF2\u662F\u6700\u65B0\u4EA4\u6613\u65E5"}" style="padding:2px 6px">\u25B6</button>
        </div>
        <button type="button" class="btn btn-sm" id="fp-refresh-btn" title="\u5237\u65B0\u590D\u76D8\u6570\u636E">\u21BB</button>
      </div>
    </div>

    ${D}

    <div class="fp-subtabs fp-subtabs-scroll" role="tablist" aria-label="\u590D\u76D8\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${i==="tianti"?"active":""}" data-fp-sub="tianti">\u6DA8\u505C\u5929\u68AF</button>
      <button type="button" class="fp-subtab ${i==="lhb"?"active":""}" data-fp-sub="lhb">\u9F99\u864E\u699C</button>
      <button type="button" class="fp-subtab ${i==="reasons"?"active":""}" data-fp-sub="reasons">\u6DA8\u505C\u539F\u56E0</button>
      <button type="button" class="fp-subtab ${i==="drawdown"?"active":""}" data-fp-sub="drawdown">\u56DE\u64A4\u70B8\u677F</button>
      <button type="button" class="fp-subtab ${i==="mood"?"active":""}" data-fp-sub="mood">\u60C5\u7EEA\u5468\u671F</button>
    </div>

    ${y}
  `,document.getElementById("history-date-select")?.addEventListener("change",S=>{$n(S.target.value)}),i==="mood"&&m.tab==="fupan"&&setTimeout(()=>{ry(),Oi("chart-height-notes","heightNotes")},30),i==="tianti"&&m.tab==="fupan"&&setTimeout(()=>Oi("chart-height-fp","heightFp"),30),document.getElementById("fp-goto-abnormal")?.addEventListener("click",()=>{m.intradaySub="abnormal",et("intraday")}),document.getElementById("fp-date-prev")?.addEventListener("click",()=>{p&&$n(p)}),document.getElementById("fp-date-next")?.addEventListener("click",()=>{g&&$n(g)}),document.getElementById("fp-date-select")?.addEventListener("change",S=>{let R=S.target.value;R&&$n(R)}),document.getElementById("fp-refresh-btn")?.addEventListener("click",async S=>{let R=S.currentTarget;R.disabled=!0,R.textContent="\u2026";try{m.lhbRangeData=null,await Promise.all([hd(),Bi(!0)]),Nn(),j("\u5DF2\u5237\u65B0\u590D\u76D8\u5566\u6700\u65B0\u76D8\u9762")}catch{j("\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{R.disabled=!1,R.textContent="\u21BB"}}),n.querySelectorAll("[data-fp-sub]").forEach(S=>{S.addEventListener("click",()=>{m.fupanSub=S.getAttribute("data-fp-sub"),ue()})}),n.querySelectorAll("[data-fp-mmode]").forEach(S=>{S.addEventListener("click",()=>{let R=S.getAttribute("data-fp-mmode");if(m.fupanMarketMode=R,m.selectedFupanStock=null,R==="sectors"&&!m.sectorRadar&&!m.sectorRadarLoading){Dn();return}ue()})}),document.getElementById("sec-refresh-btn")?.addEventListener("click",()=>{m.ztPlateStocksCache={},Dn(!0)}),n.querySelectorAll("[data-sec-rmode]").forEach(S=>{S.addEventListener("click",()=>{m.sectorRankMode=S.getAttribute("data-sec-rmode")||"fused",ue()})}),n.querySelectorAll("[data-zt-pcode]").forEach(S=>{S.addEventListener("click",()=>{let R=S.getAttribute("data-zt-pcode");R&&pd(R)})}),n.querySelectorAll("[data-bw-code]").forEach(S=>{S.addEventListener("click",()=>{let R=S.getAttribute("data-bw-code");R&&tt(R,"","tline1")})}),i==="market"&&m.fupanMarketMode==="sectors"&&m.sectorRadar?.available&&setTimeout(()=>md(),30),n.querySelectorAll("[data-fp-hmode]").forEach(S=>{S.addEventListener("click",()=>{m.fupanHighlightMode=S.getAttribute("data-fp-hmode"),ue()})}),n.querySelectorAll("[data-fp-pool]").forEach(S=>{S.addEventListener("click",()=>{m.fupanPoolMode=S.getAttribute("data-fp-pool")==="dt"?"dt":"zb",ue()})}),n.querySelectorAll("[data-cls-fdays]").forEach(S=>{S.addEventListener("click",()=>{m.clsFundDays=S.getAttribute("data-cls-fdays")==="d5"?"d5":"d1",ue()})}),n.querySelectorAll("[data-plate-code]").forEach(S=>{S.addEventListener("click",()=>{let R=S.getAttribute("data-plate-code")||"",V=S.getAttribute("data-plate-name")||R;R&&yd(R,V)})}),n.querySelectorAll("[data-cls-ffilter]").forEach(S=>{S.addEventListener("click",()=>{m.clsFeedFilter=S.getAttribute("data-cls-ffilter")||"all",ue()})}),document.getElementById("cls-feed-search")?.addEventListener("input",S=>{m.clsFeedQuery=S.target.value||"";let{total:R,filtered:V}=Fi(e),F=document.getElementById("cls-feed-count");F&&(F.textContent=Wa(R,V.length));let T=document.getElementById("cls-feed-list");T&&(T.innerHTML=Qa(e,V),ws(T))}),n.querySelectorAll("[data-fp-lhb]").forEach(S=>{S.addEventListener("click",()=>{let R=S.getAttribute("data-fp-lhb");if(m.fupanLhbMode=R,m.selectedLhbStock=null,R==="range"&&!m.lhbRangeData&&!m.lhbRangeLoading){$g(m.lhbRangeDays||5);return}ue()})}),n.querySelectorAll("[data-lhb-rdays]").forEach(S=>{S.addEventListener("click",()=>{let R=Number(S.getAttribute("data-lhb-rdays"))||5;$g(R)})}),n.querySelectorAll("[data-lhb-rsort]").forEach(S=>{S.addEventListener("click",()=>{m.lhbRangeSort=S.getAttribute("data-lhb-rsort")==="net"?"net":"days",ue()})}),n.querySelectorAll("[data-fp-lhbcat]").forEach(S=>{S.addEventListener("click",()=>{m.fupanLhbCat=S.getAttribute("data-fp-lhbcat"),ue()})}),n.querySelectorAll("[data-lhb-sort]").forEach(S=>{S.addEventListener("click",()=>{let R=S.getAttribute("data-lhb-sort"),V=m.lhbStockSort||{col:"net_amt",dir:"desc"},F=V.col===R&&V.dir==="desc"?"asc":"desc";m.lhbStockSort={col:R,dir:F},ue()})}),n.querySelectorAll("[data-lhb-open]").forEach(S=>{S.addEventListener("click",()=>{let R=S.getAttribute("data-lhb-open"),V=S.getAttribute("data-lhb-date")||e.lhb?.date||e.date||"";R&&tt(R,V)})}),n.querySelectorAll("[data-fp-ddsort]").forEach(S=>{S.addEventListener("click",()=>{m.fupanDrawdownSort=S.getAttribute("data-fp-ddsort"),ue()})}),n.querySelectorAll("[data-fp-theme]").forEach(S=>{S.addEventListener("click",()=>{let R=S.getAttribute("data-fp-theme");m.fupanThemeFilter=m.fupanThemeFilter===R?null:R,ue()})}),document.getElementById("fp-clear-theme")?.addEventListener("click",()=>{m.fupanThemeFilter=null,ue()}),n.querySelectorAll("[data-fp-stock]").forEach(S=>{S.addEventListener("click",()=>{let R=S.getAttribute("data-fp-stock"),V=m.selectedFupanStock===R?null:R;m.selectedFupanStock=V,ue(),V&&setTimeout(()=>{document.getElementById("fp-stock-drawer")?.scrollIntoView({behavior:"smooth",block:"nearest"})},40)})}),document.getElementById("fp-close-drawer")?.addEventListener("click",()=>{m.selectedFupanStock=null,dt("fpStockChart"),ue()}),document.getElementById("fp-open-lhb-modal")?.addEventListener("click",()=>{let S=(e.ladder_stocks||[]).find(R=>R.code===m.selectedFupanStock);S&&tt(S.code,"",m.fpStockChartMode||"kline")}),n.querySelectorAll("[data-fp-cmode]").forEach(S=>{S.addEventListener("click",()=>{let R=S.getAttribute("data-fp-cmode")||"kline";if(m.fpStockChartMode===R)return;m.fpStockChartMode=R,n.querySelectorAll("[data-fp-cmode]").forEach(F=>F.classList.toggle("active",F===S));let V=document.getElementById("fp-chart-hint");V&&(V.textContent=R==="kline"?"\u524D\u590D\u6743 \xB7 MA5/10/20 \xB7 \u91CF\u80FDVOL5/10 \xB7 \u7EA2\u300C\u699C\u300D\u53EF\u70B9":R==="tline1"?"\u817E\u8BAF\u5206\u949F + \u5747\u4EF7\u7EBF":"\u8D22\u8054\u793E 5 \u65E5\u5206\u65F6"),m.selectedFupanStock&&Vg(m.selectedFupanStock)})}),document.getElementById("fp-open-kline")?.addEventListener("click",()=>{let S=(e.ladder_stocks||[]).find(R=>R.code===m.selectedFupanStock);S&&Ln(S.name,S.symbol||S.code)}),document.getElementById("fp-add-wl")?.addEventListener("click",async()=>{let S=(e.ladder_stocks||[]).find(V=>V.code===m.selectedFupanStock);if(!S||!await kt())return;let R=Jg(e,S.code,S.name);try{await Cn({code:S.symbol||S.code,name:S.name,sector:S.plate_name||S.theme_name||"",entryPlan:`${S.height===1?"\u9996\u677F":`${S.height}\u677F`}\u68AF\u961F\u89C2\u5BDF\uFF0C\u6838\u9A8C\u5206\u65F6\u627F\u63A5\u4E0E\u5C01\u5355\u8D28\u91CF`,stopLoss:"\u8DCC\u7834\u6628\u65E5\u6DA8\u505C\u6536\u76D8\u4EF7\u9632\u5B88",positionPlan:"\u5F85\u5B9A",status:"watching",note:String(R?.reason_text||S.limit_reason||"").slice(0,180)}),j(`\u5DF2\u5C06 ${S.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}});let L=document.getElementById("fp-reason-search");L&&L.addEventListener("input",S=>{m.fupanReasonQuery=S.target.value;let R=String(m.fupanReasonQuery||"").trim().toLowerCase(),V=Array.isArray(e.plate_reasons)?e.plate_reasons:[],F=V.map(b=>{if(!R)return b;let E=String(b.plate_name||"").toLowerCase().includes(R),A=(b.stocks||[]).filter(x=>E||String(x.name||"").toLowerCase().includes(R)||String(x.code||"").toLowerCase().includes(R)||String(x.plate_tag||"").toLowerCase().includes(R)||String(x.reason_text||"").toLowerCase().includes(R));return{...b,stocks:A}}).filter(b=>(b.stocks||[]).length>0),T=document.getElementById("fp-reasons-list");T&&(T.innerHTML=ey(F,V.length>0,R),ws(T))}),document.getElementById("fp-reason-clear")?.addEventListener("click",()=>{m.fupanReasonQuery="",ue()}),ws(n),m.tab==="fupan"&&m.fupanSub==="tianti"&&setTimeout(()=>{Oi("chart-height-fp","heightFp"),m.selectedFupanStock?Vg(m.selectedFupanStock):dt("fpStockChart")},20)}function bs(n){return((Number(n)||0)/1e4).toFixed(2)}function id(n){let e=Number(n)||0,t=Math.abs(e),s=e<0?"-":"";return t>=1e8?`${s}${(t/1e8).toFixed(2)}\u4EBF`:t>=1e4?`${s}${(t/1e4).toFixed(2)}\u4E07`:`${s}${Math.round(t)}\u5143`}function rd(n,e){return n.map((t,s)=>{if(s<e-1)return null;let i=0;for(let r=s-e+1;r<=s;r+=1)i+=n[r].close;return Number((i/e).toFixed(2))})}function Lg(n){let e=Number(n)||0;return e>=1e8?`${(e/1e8).toFixed(2)}\u4EBF\u624B`:e>=1e4?`${(e/1e4).toFixed(1)}\u4E07\u624B`:`${Math.round(e)}\u624B`}function Og(n,e){return n.map((t,s)=>{if(s<e-1)return null;let i=0;for(let r=s-e+1;r<=s;r+=1)i+=Number(n[r].vol)||0;return Number((i/e).toFixed(0))})}function sy(n,e,t){if(!window.echarts||!n)return;let s=Array.isArray(t?.klines)?t.klines:[];if(!s.length){n.innerHTML='<div class="muted" style="padding:75px 0;text-align:center;font-size:12px">\u6682\u65E0\u65E5 K \u7EBF\u6570\u636E</div>';return}n.innerHTML="",dt(e);let i=window.echarts.init(n);m.charts[e]=i;let r=W("--text-muted"),a=W("--border"),c=W("--up"),l=W("--down"),u=W("--warn"),p=W("--accent"),g=s.map(V=>V.date),y=g.map(V=>V.slice(5)),_=new Map(g.map((V,F)=>[V,F])),$=s.map(V=>[V.open,V.close,V.low,V.high]),w=s.map(V=>{let F=Number(V.close)>=Number(V.open);return{value:Number(V.vol)||0,itemStyle:{color:F?"rgba(244, 63, 94, 0.72)":"rgba(16, 185, 129, 0.72)"}}}),k=Og(s,5),D=Og(s,10),L=t.date||"",S=(t.lhb_history||[]).filter(V=>_.has(V.date)).map(V=>{let F=_.get(V.date),T=V.date===L;return{name:V.date,value:"\u699C",coord:[F,s[F].high],symbol:"circle",symbolSize:T?22:17,symbolOffset:[0,-12],itemStyle:{color:T?"#e11d48":"rgba(244, 63, 94, 0.85)",borderColor:T?"#fff":"rgba(255,255,255,0.6)",borderWidth:T?1.5:.8},label:{show:!0,color:"#fff",fontSize:T?10:9,fontWeight:700,formatter:"\u699C"}}}),R=L&&_.has(L)?{silent:!0,itemStyle:{color:"rgba(244, 63, 94, 0.12)"},data:[[{xAxis:_.get(L)},{xAxis:_.get(L)}]]}:void 0;i.setOption({animation:!1,axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:48,right:12,top:26,height:"55%"},{left:48,right:12,top:"70%",bottom:22}],tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:W("--surface-3"),borderColor:a,textStyle:{color:W("--text"),fontSize:11},formatter:V=>{let F=V?.[0]?.dataIndex;if(F===void 0||!s[F])return"";let T=s[F],b=F>0?Number(s[F-1].close):Number(T.open),E=b>0?((Number(T.close)-b)/b*100).toFixed(2):"0.00",A=Number(E)>=0?c:l,x=k[F];return`
          <div style="font-family:monospace;line-height:1.5">
            <div style="font-weight:700;margin-bottom:2px">${h(T.date)}</div>
            <div>\u5F00 ${Number(T.open).toFixed(2)} \xB7 \u6536 <b style="color:${A}">${Number(T.close).toFixed(2)} (${Number(E)>=0?"+":""}${E}%)</b></div>
            <div>\u9AD8 ${Number(T.high).toFixed(2)} \xB7 \u4F4E ${Number(T.low).toFixed(2)}</div>
            <div>\u91CF\u80FD <b>${Lg(T.vol)}</b>${x!==null?` <span style="opacity:.75">(5\u65E5\u5747 ${Lg(x)})</span>`:""}</div>
          </div>`}},xAxis:[{type:"category",data:y,axisLine:{lineStyle:{color:a}},axisLabel:{show:!1},axisTick:{show:!1}},{type:"category",gridIndex:1,data:y,axisLine:{lineStyle:{color:a}},axisLabel:{color:r,fontSize:9},axisTick:{show:!1}}],yAxis:[{scale:!0,axisLabel:{color:r,fontSize:9},splitLine:{lineStyle:{color:a,type:"dashed",opacity:.4}}},{gridIndex:1,splitNumber:2,axisLabel:{color:r,fontSize:9,formatter:V=>{let F=Number(V)||0;return F===0?"0":F>=1e8?`${(F/1e8).toFixed(1)}\u4EBF`:F>=1e4?`${(F/1e4).toFixed(0)}\u4E07`:String(Math.round(F))}},axisLine:{show:!1},splitLine:{lineStyle:{color:a,type:"dashed",opacity:.25}}}],series:[{name:"\u65E5K",type:"candlestick",data:$,itemStyle:{color:c,color0:l,borderColor:c,borderColor0:l},markPoint:{data:S},markArea:R},{name:"MA5",type:"line",data:rd(s,5),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:u}},{name:"MA10",type:"line",data:rd(s,10),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:p}},{name:"MA20",type:"line",data:rd(s,20),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:"#a78bfa"}},{name:"\u6210\u4EA4\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:w,barMaxWidth:8,markArea:R},{name:"VOL5",type:"line",xAxisIndex:1,yAxisIndex:1,data:k,smooth:!0,showSymbol:!1,lineStyle:{width:1,color:u,opacity:.85}},{name:"VOL10",type:"line",xAxisIndex:1,yAxisIndex:1,data:D,smooth:!0,showSymbol:!1,lineStyle:{width:1,color:p,opacity:.8}}]}),i.on("click",V=>{V.componentType==="markPoint"&&V.name&&tt(t.code,V.name)})}function iy(n,e,t){if(!window.echarts||!n||!t)return;n.innerHTML="";let s={surface:W("--surface")||"#18181b",border:W("--border")||"#27272a",text:W("--text")||"#f4f4f5",muted:W("--text-muted")||"#a1a1aa",split:W("--border-subtle")||"rgba(255,255,255,0.06)"};dt(e);let i=window.echarts.init(n);m.charts[e]=i;let r=t.points.map(y=>y.time),a=t.points.map(y=>y.price),c=t.points.map(y=>y.av_px),l=t.points.map((y,_)=>{let $=_>0?t.points[_-1].price:t.preclose||y.price;return{value:y.vol,itemStyle:{color:y.price>=$?"rgba(244,63,94,0.6)":"rgba(16,185,129,0.6)"}}}),u=Number(t.preclose)||a[0]||0,p=a[a.length-1]??u,g=p>=u?"#f43f5e":"#10b981";i.setOption({animation:!1,tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:s.surface,borderColor:s.border,textStyle:{color:s.text,fontSize:11},formatter:y=>{let _=y?.[0];if(!_)return"";let $=t.points[_.dataIndex],w=u>0?(($.price-u)/u*100).toFixed(2):"0.00";return`<div style="font-family:monospace"><div>${h($.time)}</div><div>\u4EF7\u683C\uFF1A<b>${$.price.toFixed(2)}</b> (${Number(w)>=0?"+":""}${w}%)</div><div>\u5747\u4EF7\uFF1A${$.av_px.toFixed(2)}</div></div>`}},axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:50,right:14,top:12,bottom:68},{left:50,right:14,top:"71%",bottom:22}],xAxis:[{type:"category",data:r,boundaryGap:!1,axisLine:{lineStyle:{color:s.border}},axisLabel:{show:!1},axisTick:{show:!1}},{type:"category",gridIndex:1,data:r,boundaryGap:!1,axisLine:{lineStyle:{color:s.border}},axisLabel:{color:s.muted,fontSize:9,interval:Math.max(0,Math.floor(r.length/4))},axisTick:{show:!1}}],yAxis:[{scale:!0,axisLabel:{color:s.muted,fontSize:10,formatter:y=>Number(y).toFixed(2)},splitLine:{lineStyle:{color:s.split}}},{gridIndex:1,axisLabel:{show:!1},axisLine:{show:!1},splitLine:{show:!1}}],series:[{name:"\u5206\u65F6",type:"line",data:a,symbol:"none",lineStyle:{color:g,width:1.8},areaStyle:{color:p>=u?"rgba(244,63,94,0.12)":"rgba(16,185,129,0.12)"},markLine:u>0?{symbol:"none",silent:!0,label:{color:s.muted,fontSize:9,formatter:`\u6628\u6536 ${u.toFixed(2)}`},lineStyle:{color:s.muted,type:"dashed",width:1},data:[{yAxis:u}]}:void 0},{name:"\u5747\u4EF7",type:"line",data:c,symbol:"none",lineStyle:{color:"#f59e0b",width:1.2,type:"dashed"}},{name:"\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:l,barMaxWidth:4}]})}function SI(n){let e=document.getElementById("chart-lhb-kline");e&&sy(e,"lhbKline",n)}async function Vg(n){let e=document.getElementById("chart-fp-stock-kline");if(!e||!window.echarts)return;let t=String(n||"").replace(/^(sh|sz|bj)/i,"").trim();if(!/^\d{6}$/.test(t)){e.innerHTML='<div class="muted" style="padding:75px 0;text-align:center;font-size:12px">\u65E0\u6548\u80A1\u7968\u4EE3\u7801</div>';return}let s=m.fpStockChartMode||"kline";if(s==="kline"){let l=m.fpStockKlineCache[t];if(!l){e.innerHTML='<div class="muted" style="padding:82px 0;text-align:center;font-size:12px">\u6B63\u5728\u52A0\u8F7D 65 \u65E5\u524D\u590D\u6743 K \u7EBF...</div>';try{let p=await fetch(`/api/lhb/stock/${encodeURIComponent(t)}`),g=await p.json();p.ok&&g?.klines?.length&&(l=g,m.fpStockKlineCache[t]=l)}catch{l=null}}let u=document.getElementById("chart-fp-stock-kline");if(!u||m.selectedFupanStock!==n||(m.fpStockChartMode||"kline")!=="kline")return;if(!l||!Array.isArray(l.klines)||!l.klines.length){u.innerHTML='<div class="muted" style="padding:82px 0;text-align:center;font-size:12px">\u6682\u672A\u83B7\u53D6\u5230\u8BE5\u80A1\u65E5 K \u7EBF\u6570\u636E</div>';return}sy(u,"fpStockChart",l);return}let i=s==="tline5"?5:1,r=`${t}|${i}`,a=m.lhbTlineCache[r];if(!a){e.innerHTML=`<div class="muted" style="padding:82px 0;text-align:center;font-size:12px">\u6B63\u5728\u52A0\u8F7D${i===5?" 5 \u65E5":"\u5F53\u65E5"}\u5206\u65F6...</div>`;try{let l=await fetch(`/api/stock/tline?code=${encodeURIComponent(t)}&days=${i}`);a=await l.json(),l.ok&&a?.available&&(m.lhbTlineCache[r]=a)}catch{a=null}}let c=document.getElementById("chart-fp-stock-kline");if(!(!c||m.selectedFupanStock!==n||m.fpStockChartMode!==s)){if(!a||!a.available||!Array.isArray(a.points)||!a.points.length){c.innerHTML=`<div class="muted" style="padding:82px 0;text-align:center;font-size:12px">\u6682\u65E0${i===5?" 5 \u65E5":"\u5F53\u65E5"}\u5206\u65F6\u6570\u636E</div>`;return}iy(c,"fpStockChart",a)}}function Ga(){let n=document.getElementById("lhb-modal-body"),e=document.getElementById("lhb-modal-title"),t=document.getElementById("lhb-modal-code");if(!n)return;let{code:s,loading:i,data:r}=m.lhbModal;if(e&&(e.textContent=r?.name||s||"--"),t&&(t.textContent=r?.symbol||s||"--"),i){n.innerHTML='<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u62C9\u53D6 65 \u65E5 K \u7EBF\u4E0E\u5E2D\u4F4D\u660E\u7EC6...</p></div>';return}if(!r){n.innerHTML='<div class="fp-empty-card">\u6682\u672A\u83B7\u53D6\u5230\u8BE5\u80A1\u9F99\u864E\u699C\u8BE6\u60C5</div>';return}let a=r.active||{},c=Array.isArray(r.lhb_history)?r.lhb_history:[],l=c.findIndex(D=>D.date===r.date),u=l>=0&&l+1<c.length?c[l+1].date:"",p=l>0?c[l-1].date:"",g={inst:"lhb-cat-inst",north:"lhb-cat-north",youzi:"lhb-cat-youzi",foreign:"lhb-cat-foreign",quant:"lhb-cat-quant",retail:"lhb-cat-retail"},y=(D,L)=>!D||!D.length?'<div class="dim" style="padding:10px;font-size:12px;text-align:center">\u6682\u65E0\u5E2D\u4F4D\u660E\u7EC6</div>':D.map(S=>{let R=String(S.name||"").replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""),V=L==="buy"?`<span class="up mono"><strong>${bs(S.buy_amt)}</strong></span>`:`<span class="down mono"><strong>${bs(S.sell_amt)}</strong></span>`,F=L==="buy"?S.sell_amt>0?`<span class="down mono">${bs(S.sell_amt)}</span>`:'<span class="dim mono">0.00</span>':S.buy_amt>0?`<span class="up mono">${bs(S.buy_amt)}</span>`:'<span class="dim mono">0.00</span>';return`
          <div class="lhb-seat-line">
            <div style="min-width:0;display:flex;align-items:center;gap:5px;flex-wrap:wrap">
              ${S.tag?`<span class="lhb-cat-badge ${g[S.category]||"lhb-cat-quant"}">${h(S.tag)}</span>`:""}
              <span style="line-height:1.3">${h(R)}</span>
            </div>
            <div class="lhb-seat-amounts">${V}${F}</div>
          </div>`}).join(""),_=Number(a.change_pct||0),$=Number(r.net_total||0),w=m.lhbChartMode||"kline",k=String(r.up_reason||"").trim();n.innerHTML=`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
      <div style="display:flex;gap:5px">
        <button type="button" class="chip ${w==="kline"?"active":""}" data-lhb-cmode="kline">\u65E5K (65\u65E5)</button>
        <button type="button" class="chip ${w==="tline1"?"active":""}" data-lhb-cmode="tline1">\u5F53\u65E5\u5206\u65F6</button>
        <button type="button" class="chip ${w==="tline5"?"active":""}" data-lhb-cmode="tline5">5\u65E5\u5206\u65F6</button>
      </div>
      <span class="dim mono" style="font-size:10.5px">${w==="kline"?"\u524D\u590D\u6743 \xB7 \u91CF\u80FDVOL5/10 \xB7 \u7EA2\u300C\u699C\u300D\u53EF\u70B9":w==="tline1"?"\u817E\u8BAF\u5206\u949F + \u5747\u4EF7\u7EBF":"\u8D22\u8054\u793E 5 \u65E5\u5206\u65F6"}</span>
    </div>
    <div id="chart-lhb-kline" style="width:100%;height:255px"></div>

    <div class="lhb-date-nav">
      <div style="display:flex;align-items:center;gap:8px;font-size:13px">
        <span class="muted">\u6536\u76D8</span>
        <strong class="mono ${_>=0?"up":"down"}">${Number(a.close||0).toFixed(2)}</strong>
        <strong class="mono ${_>=0?"up":"down"}">${_>=0?"+":""}${_.toFixed(2)}%</strong>
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="lhb-date-older" ${u?"":"disabled"} style="padding:2px 8px" title="\u4E0A\u4E00\u4E0A\u699C\u65E5">\u25C0</button>
        <select id="lhb-date-select" class="select date-picker-select mono" style="padding:3px 6px;font-size:11px">
          ${c.map(D=>`<option value="${h(D.date)}" ${D.date===r.date?"selected":""}>${h(D.date)}${D.is_3day?" (3\u65E5)":""}</option>`).join("")}
        </select>
        <button type="button" class="btn btn-sm" id="lhb-date-newer" ${p?"":"disabled"} style="padding:2px 8px" title="\u4E0B\u4E00\u4E0A\u699C\u65E5">\u25B6</button>
      </div>
    </div>

    <div class="lhb-kpi-strip">
      <div><span class="muted">\u6D41\u901A\u5E02\u503C</span> <strong class="mono">${a.free_cap?id(a.free_cap):"--"}</strong></div>
      <div><span class="muted">\u6362\u624B\u7387</span> <strong class="mono">${a.turnover_pct?`${a.turnover_pct.toFixed(2)}%`:"--"}</strong></div>
      <div><span class="muted">\u4ECA\u65E5\u51C0\u4E70</span> <strong class="mono ${$>=0?"up":"down"}">${$>=0?"+":""}${id($)}</strong></div>
      <div><span class="muted">\u6210\u4EA4\u989D</span> <strong class="mono">${a.accum_amount?id(a.accum_amount):"--"}</strong></div>
    </div>

    ${k?`<div class="lhb-reason-box"><strong>\u6838\u5FC3\u903B\u8F91\uFF1A</strong>${h(k)}</div>`:""}
    ${a.reason?`<div class="dim" style="font-size:11px;padding:0 2px">\u4E0A\u699C\u7406\u7531\uFF1A<span style="color:var(--text-muted)">${h(a.reason)}</span>\uFF08\u5171 ${c.length} \u6B21\u4E0A\u699C \xB7 \u53EF\u70B9 K \u7EBF\u4E0A\u7EA2\u300C\u699C\u300D\u5207\u6362\u65E5\u671F\uFF09</div>`:""}

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u4E70\u5165\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u4E70\u4E0B\u5356</span>
      </div>
      ${y(r.seats?.buy,"buy")}
      <div class="lhb-seat-footer">
        <span class="muted">\u4E70\u5165\u603B\u8BA1</span>
        <span class="up mono">${bs(r.buy_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u5356\u51FA\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u5356\u4E0B\u4E70</span>
      </div>
      ${y(r.seats?.sell,"sell")}
      <div class="lhb-seat-footer">
        <span class="muted">\u5356\u51FA\u603B\u8BA1</span>
        <span class="down mono">${bs(r.sell_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="drawer-actions" style="justify-content:flex-end">
      <button type="button" class="btn btn-sm" id="lhb-modal-kline">\u770B\u5B8C\u6574 K \u7EBF\u5206\u6790 \u2192</button>
      <button type="button" class="btn btn-primary btn-sm" id="lhb-modal-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
    </div>
  `,n.querySelectorAll("[data-lhb-cmode]").forEach(D=>{D.addEventListener("click",()=>{let L=D.getAttribute("data-lhb-cmode")||"kline";m.lhbChartMode=L,Ga()})}),document.getElementById("lhb-date-older")?.addEventListener("click",()=>{u&&tt(r.code,u)}),document.getElementById("lhb-date-newer")?.addEventListener("click",()=>{p&&tt(r.code,p)}),document.getElementById("lhb-date-select")?.addEventListener("change",D=>{D.target.value&&tt(r.code,D.target.value)}),document.getElementById("lhb-modal-kline")?.addEventListener("click",()=>{Ka(),Ln(r.name,r.symbol)}),document.getElementById("lhb-modal-wl")?.addEventListener("click",async()=>{if(!await kt())return;let D=[...new Set([...r.seats?.buy||[],...r.seats?.sell||[]].map(L=>L.tag).filter(Boolean))];try{await Cn({code:r.symbol||r.code,name:r.name,sector:D.length?`\u9F99\u864E\u699C:${D.slice(0,3).join("/")}`:"\u9F99\u864E\u699C",entryPlan:"\u6838\u9A8C\u6B21\u65E5\u6EA2\u4EF7\u4E0E\u673A\u6784/\u6E38\u8D44\u627F\u63A5\u529B\u5EA6",stopLoss:`\u8DCC\u7834\u9F99\u864E\u699C\u5F53\u65E5\u6536\u76D8\u4EF7 ${Number(a.close||0).toFixed(2)} \u5143\u9632\u5B88`,positionPlan:"\u5F85\u5B9A",status:"watching",note:String(k||a.reason||"").slice(0,180)}),j(`\u5DF2\u5C06 ${r.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}}),setTimeout(w==="kline"?()=>SI(r):()=>xI(r.code,w==="tline5"?5:1),30)}async function xI(n,e=1){let t=document.getElementById("chart-lhb-kline");if(!t||!window.echarts)return;let s=`${n}|${e}`,i=m.lhbTlineCache[s];if(!i){t.innerHTML=`<div class="muted" style="padding:70px 0;text-align:center;font-size:12px">\u6B63\u5728\u52A0\u8F7D${e===5?" 5 \u65E5":"\u5F53\u65E5"}\u5206\u65F6...</div>`;try{let a=await fetch(`/api/stock/tline?code=${encodeURIComponent(n)}&days=${e}`);i=await a.json(),a.ok&&i?.available&&(m.lhbTlineCache[s]=i)}catch{i=null}}let r=document.getElementById("chart-lhb-kline");if(!(!r||m.lhbChartMode==="kline")){if(!i||!i.available||!Array.isArray(i.points)||!i.points.length){r.innerHTML=`<div class="muted" style="padding:70px 0;text-align:center;font-size:12px">\u6682\u65E0${e===5?" 5 \u65E5":"\u5F53\u65E5"}\u5206\u65F6\u6570\u636E</div>`;return}i.up_reason&&m.lhbModal.data&&!m.lhbModal.data.up_reason&&m.lhbModal.code===n&&(m.lhbModal.data.up_reason=i.up_reason),iy(r,"lhbKline",i)}}async function tt(n,e="",t="kline"){let s=document.getElementById("lhb-detail-modal");if(!s)return;let i=String(n||"").replace(/^(sh|sz|bj)/i,"").trim();if(i){m.lhbChartMode=t||"kline",s.classList.remove("hidden"),m.lhbModal={code:i,date:e,data:m.lhbModal.code===i?m.lhbModal.data:null,loading:!0},Ga();try{let r=e?`?date=${encodeURIComponent(e)}`:"",a=await fetch(`/api/lhb/stock/${encodeURIComponent(i)}${r}`),c=await a.json();if(!a.ok)throw new Error(c.error||"\u52A0\u8F7D\u5931\u8D25");m.lhbModal={code:i,date:c.date,data:c,loading:!1},Ga()}catch(r){m.lhbModal={code:i,date:e,data:null,loading:!1},Ga(),j(r?.message||"\u83B7\u53D6\u5355\u80A1\u9F99\u864E\u699C\u8BE6\u60C5\u5931\u8D25",3e3)}}}function Ka(){document.getElementById("lhb-detail-modal")?.classList.add("hidden"),dt("lhbKline")}function ad(){let n=document.getElementById("plate-modal-title"),e=document.getElementById("plate-modal-sub"),t=document.getElementById("plate-modal-body");if(!t)return;let s=m.plateModal||{};if(n&&(n.textContent=s.name||s.code||"\u677F\u5757\u8BE6\u60C5"),e&&(e.textContent=s.data?.total?`\u6210\u5206\u80A1 ${s.data.total} \u53EA`:"\u8D22\u8054\u793E\u6210\u5206\u80A1"),s.loading){t.innerHTML='<div class="muted" style="padding:36px 0;text-align:center;font-size:13px">\u6B63\u5728\u52A0\u8F7D\u677F\u5757\u6210\u5206\u80A1\u4E0E\u4EBA\u6C14\u9F99\u5934...</div>';return}let i=s.data;if(!i||!i.available){t.innerHTML='<div class="fp-empty-card">\u6682\u65E0\u8BE5\u677F\u5757\u6210\u5206\u80A1\u6570\u636E\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5</div>';return}let r=Array.isArray(i.popular)&&i.popular.length?`
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <span class="badge badge-up">\u4EBA\u6C14\u9F99\u5934</span>
        ${i.popular.map(a=>`
          <button type="button" class="stock-pill" data-pm-tline="${h(a.code)}" data-pm-name="${h(a.name)}">
            ${h(a.name)} <span class="mono ${String(a.change).startsWith("-")?"down":"up"}" style="font-size:10px">${h(a.change||"")}</span>
          </button>`).join("")}
      </div>`:"";t.innerHTML=`
    ${r}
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
          ${(i.stocks||[]).map(a=>`
            <tr>
              <td style="min-width:170px">
                <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap">
                  <strong>${h(a.name)}</strong>
                  <span class="mono dim" style="font-size:10px">${h(a.code)}</span>
                  ${a.is_core?'<span class="badge badge-warn" style="font-size:9px;padding:1px 4px">\u6838\u5FC3</span>':""}
                </div>
                ${a.assoc_desc?`<div class="dim" style="font-size:10.5px;line-height:1.35;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${h(a.assoc_desc)}</div>`:""}
              </td>
              <td class="mono" style="text-align:right">${h(a.last_px)}</td>
              <td class="mono ${a.change_num>=0?"up":"down"}" style="text-align:right;font-weight:700">${h(a.change)}</td>
              <td class="mono muted" style="text-align:right;font-size:11px">${h(a.float_cap||"--")}</td>
              <td style="text-align:center;white-space:nowrap">
                <button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:10.5px" data-pm-tline="${h(a.code)}" data-pm-name="${h(a.name)}">\u5206\u65F6</button>
                <button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:10.5px" data-pm-kline="${h(a.name)}" data-pm-symbol="${h(a.symbol||a.code)}">K\u7EBF</button>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>
  `,t.querySelectorAll("[data-pm-tline]").forEach(a=>{a.addEventListener("click",()=>{let c=a.getAttribute("data-pm-tline");c&&(Li(),tt(c,"","tline1"))})}),t.querySelectorAll("[data-pm-kline]").forEach(a=>{a.addEventListener("click",()=>{let c=a.getAttribute("data-pm-kline")||"",l=a.getAttribute("data-pm-symbol")||"";Li(),Ln(c,l)})})}async function yd(n,e=""){let t=document.getElementById("plate-drill-modal");if(!(!t||!n)){t.classList.remove("hidden"),m.plateModal={code:n,name:e||n,data:null,loading:!0},ad();try{let s=await fetch(`/api/cls/plate/${encodeURIComponent(n)}?name=${encodeURIComponent(e||"")}`),i=await s.json();if(!s.ok)throw new Error(i.error||"\u52A0\u8F7D\u5931\u8D25");m.plateModal={code:n,name:e||i.plate_name||n,data:i,loading:!1},ad()}catch(s){m.plateModal={code:n,name:e||n,data:null,loading:!1},ad(),j(s?.message||"\u677F\u5757\u6210\u5206\u80A1\u52A0\u8F7D\u5931\u8D25",3e3)}}}function Li(){document.getElementById("plate-drill-modal")?.classList.add("hidden")}function Mg(n){let e=m.fupanla?.lhb?.items||[];if(!e.length||!m.lhbModal.code)return;let t=e.findIndex(i=>i.code===m.lhbModal.code),s=t<0?0:(t+n+e.length)%e.length;tt(e[s].code,m.fupanla?.lhb?.date||"")}function Fg(n){let e=String(n??"").match(/(\d+)/);return e?Number(e[1]):0}function Oi(n,e){if(!window.echarts||!m.snapshot)return;let t=document.getElementById(n);if(!t)return;let s=[...m.snapshot.history||[]].reverse();if(!s.length)return;dt(e);let i=window.echarts.init(t);m.charts[e]=i;let r=W("--text-muted"),a=W("--border"),c=W("--up"),l=W("--accent"),u=s.map(_=>Number(_.zt_count)||0),p=u.filter(_=>_>0&&_<=300),g=p.length?Math.max(...p):120,y=Math.max(100,Math.ceil(g*1.25/20)*20);i.setOption({animation:!1,grid:{left:32,right:38,top:24,bottom:26},legend:{top:0,textStyle:{color:r,fontSize:10},data:["\u6700\u9AD8\u8FDE\u677F","\u6DA8\u505C\u5BB6\u6570"]},tooltip:{trigger:"axis",backgroundColor:W("--surface-3"),borderColor:a,textStyle:{color:W("--text"),fontSize:12},formatter:_=>{let $=_?.[0]?.dataIndex??0,w=s[$];if(!w)return"";let k=Fg(w.max_height),D=Number(w.zt_count)||0,L=D>y?' <span style="color:#f59e0b">\uFF08\u4E0A\u6E38\u6781\u503C\uFF0C\u67F1\u9AD8\u5DF2\u622A\u9876\uFF09</span>':"";return`
          <div style="font-weight:700;margin-bottom:2px">${h(w.date)}</div>
          <div>\u6700\u9AD8\u8FDE\u677F\uFF1A<strong style="color:${c}">${k}\u677F</strong>${w.top_stock?`\uFF08${h(w.top_stock)}\uFF09`:""}</div>
          <div>\u6DA8\u505C\u5BB6\u6570\uFF1A<strong>${D}</strong> \u5BB6${L} \xB7 \u8DCC\u505C ${h(w.dt_count??0)} \u5BB6</div>
          <div>\u60C5\u7EEA\u5EA6\uFF1A${h(w.degree??"--")} \u5206\uFF08${h(w.status||"")}\uFF09</div>`}},xAxis:{type:"category",data:s.map(_=>String(_.date||"").slice(5)),axisLabel:{color:r,fontSize:10},axisLine:{lineStyle:{color:a}}},yAxis:[{type:"value",name:"\u677F",nameTextStyle:{color:r,fontSize:10},minInterval:1,axisLabel:{color:r,fontSize:10,formatter:"{value}"},splitLine:{lineStyle:{color:a,type:"dashed",opacity:.45}}},{type:"value",name:"\u5BB6",max:y,nameTextStyle:{color:r,fontSize:10},axisLabel:{color:r,fontSize:10},splitLine:{show:!1}}],series:[{name:"\u6DA8\u505C\u5BB6\u6570",type:"bar",yAxisIndex:1,barMaxWidth:12,data:u.map(_=>({value:Math.min(_,y),itemStyle:{color:_>y?"#f59e0b":l,opacity:_>y?.55:.3,borderRadius:[2,2,0,0]}}))},{name:"\u6700\u9AD8\u8FDE\u677F",type:"line",yAxisIndex:0,smooth:!1,symbol:"circle",symbolSize:6,lineStyle:{color:c,width:2.2},itemStyle:{color:c},label:{show:!0,position:"top",color:c,fontSize:9,formatter:_=>_.value>0?`${_.value}`:""},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(244, 63, 94, 0.22)"},{offset:1,color:"rgba(244, 63, 94, 0.02)"}])},data:s.map(_=>Fg(_.max_height))}]}),i.on("click",_=>{let $=s[_.dataIndex];$&&$.date&&$n($.date)})}function Ln(n,e=""){let s=(Array.isArray(m.snapshot?.focus)?m.snapshot.focus:[]).find(i=>e&&i.code===e||n&&i.name===n);s?(m.selectedFocusCode=s.code,m.accountSub="focus",Is(),As(),et("account"),j(`\u5DF2\u5B9A\u4F4D ${s.name} \u65E5 K \u7EBF`)):(m.accountSub="focus",Is(),et("account"),setTimeout(()=>{let i=document.getElementById("wl-code"),r=document.getElementById("wl-name");i&&e&&(i.value=e),r&&n&&(r.value=n)},60),j(`${n||e} \u6682\u672A\u542B K \u7EBF\u5FEB\u7167\uFF0C\u5DF2\u4E3A\u4F60\u9884\u586B\u81F3\u65B0\u589E\u89C2\u5BDF\u6C60\u8868\u5355`,3500))}function ry(){if(!window.echarts||!m.snapshot)return;let n=W("--text-muted"),e=W("--border"),t=W("--up"),s=W("--down"),i=W("--warn"),r=document.getElementById("chart-history");if(r){dt("history");let c=[...m.snapshot.history||[]].reverse(),l=window.echarts.init(r);m.charts.history=l,l.setOption({animation:!1,grid:{left:32,right:14,top:18,bottom:26},tooltip:{trigger:"axis",backgroundColor:W("--surface-3"),borderColor:e,textStyle:{color:W("--text"),fontSize:12}},xAxis:{type:"category",data:c.map(u=>String(u.date||"").slice(5)),axisLabel:{color:n,fontSize:10},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",min:0,max:100,axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{name:"\u60C5\u7EEA\u5EA6",type:"line",smooth:!0,symbolSize:5,data:c.map(u=>Number(u.degree)||0),lineStyle:{color:i,width:2},itemStyle:{color:i},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(245, 158, 11, 0.28)"},{offset:1,color:"rgba(245, 158, 11, 0.02)"}])},markLine:{silent:!0,symbol:"none",label:{show:!1},data:[{yAxis:80,lineStyle:{color:t,type:"dashed",width:1}},{yAxis:25,lineStyle:{color:s,type:"dashed",width:1}}]}}]}),l.on("click",u=>{let p=c[u.dataIndex];p&&p.date&&$n(p.date)})}let a=document.getElementById("chart-dist");if(a){dt("dist");let c=m.snapshot.mood?.distribution_bins||{},l=["\u8DCC\u505C","<-8","-8~-6","-6~-4","-4~-2","-2~0","\u5E73","0~2","2~4","4~6","6~8",">8","\u6DA8\u505C"],u=[c.down_num||0,c.down_10||0,c.down_8||0,c.down_6||0,c.down_4||0,c.down_2||0,c.flat_num||0,c.up_2||0,c.up_4||0,c.up_6||0,c.up_8||0,c.up_10||0,c.up_num||0],p=window.echarts.init(a);m.charts.dist=p,p.setOption({animation:!1,grid:{left:36,right:12,top:18,bottom:28},tooltip:{trigger:"axis",backgroundColor:W("--surface-3"),borderColor:e,textStyle:{color:W("--text"),fontSize:12}},xAxis:{type:"category",data:l,axisLabel:{color:n,fontSize:9,interval:0,rotate:28},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{type:"bar",data:u.map((g,y)=>({value:g,itemStyle:{color:y<6?s:y===6?n:t,borderRadius:[3,3,0,0]}}))}]})}}function kI(){let n=m.fupanla?.abnormal||m.snapshot?.dingpan_lite?.abnormal||null;if(!n||!n.available)return`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8\u89E6\u7EBF\u8FDB\u5EA6\u6761</div>
          <span class="badge badge-neutral">\u6682\u65E0\u76F4\u8FDE\u6570\u636E</span>
        </div>
        <div class="muted" style="font-size:12px">\u5F53\u524D\u4EA4\u6613\u65E5\u5FEB\u7167\u6682\u672A\u9644\u5E26\u4E25\u91CD\u5F02\u52A8\u504F\u79BB\u503C\u5217\u8868\uFF0C\u53EF\u4F7F\u7528\u4E0B\u65B9\u901F\u7B97\u5668\u6D4B\u7B97\u3002</div>
      </div>`;let e=new Set,t=[],s=(i,r)=>{(i||[]).forEach(a=>{let c=`${a.code}|${a.rule_short}|${a.window_days}`;e.has(c)||(e.add(c),t.push({...a,_badge:r}))})};return s(n.tomorrow_triggers,"\u660E\u65E5\u9884\u8B66"),s(n.today_triggers,"\u4ECA\u65E5\u89E6\u7EBF"),s(n.hot_deviation,"\u9AD8\u504F\u79BB"),s(n.zdjk_list,"\u91CD\u70B9\u76D1\u63A7"),t.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">\u5F00\u76D8\u5566\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8\u89E6\u7EBF\u8FDB\u5EA6\u6761</div>
        <span class="panel-sub mono">\u57FA\u51C6 ${h(n.date||"--")} \xB7 \u5171 ${h(t.length)} \u6761</span>
      </div>
      <div class="grid-2">
        ${t.map(i=>{let r=String(i.rule_short||""),a=r.includes("200")?200:100,c=Math.max(0,Number(i.deviation_pct)||0),l=Math.min(100,c/a*100),u=l>=90||i.is_triggered?"danger":l>=75?"warn":"",p=Number(i.required_change_pct),g=Number.isFinite(p)?`${p>=0?"+":""}${p.toFixed(2)}%`:"--",y=Number(i.trigger_price)>0?`${Number(i.trigger_price).toFixed(2)}\u5143`:"--";return`
              <div class="mini-card clickable" data-jump-name="${h(i.name)}" data-jump-code="${h(i.symbol||i.code)}" style="cursor:pointer">
                <div class="item-top" style="flex-wrap:wrap">
                  <div>
                    <strong>${h(i.name)}</strong>
                    <span class="mono dim" style="margin-left:5px">${h(i.code)}</span>
                    ${i.tag?`<span class="badge badge-neutral" style="margin-left:5px">${h(i.tag)}</span>`:""}
                  </div>
                  <span class="badge ${u==="danger"?"badge-up":u==="warn"?"badge-warn":"badge-down"}">${h(i._badge)}</span>
                </div>
                <div class="item-desc mono" style="margin-top:6px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <span>${h(r||`${a}%\u89C4\u5219`)}\uFF08\u7B2C${h(i.window_days||"--")}\u65E5\uFF09</span>
                  <strong class="${u==="danger"?"up":u==="warn"?"warn":"down"}">${c.toFixed(2)}% / ${a}%</strong>
                </div>
                <div class="abn-bar-track">
                  <div class="abn-bar-fill ${u}" style="width:${l.toFixed(1)}%"></div>
                </div>
                <div class="item-desc" style="margin-top:6px">
                  \u89E6\u7EBF\u6DA8\u5E45\uFF1A<strong class="up mono">${g}</strong> \xB7 \u89E6\u7EBF\u4EF7\uFF1A<strong class="mono">${y}</strong>
                  ${i.space_pct!=null?` \xB7 \u5269\u4F59\u7A7A\u95F4 <span class="mono">${Number(i.space_pct).toFixed(2)}%</span>`:""}
                </div>
              </div>`}).join("")}
      </div>
    </div>`:`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8\u89E6\u7EBF\u8FDB\u5EA6\u6761</div>
          <span class="badge badge-down">\u4ECA\u65E5\u65E0\u903C\u8FD1\u7EA2\u7EBF\u6807\u7684</span>
        </div>
        <div class="muted" style="font-size:12px">\u57FA\u51C6\u65E5 ${h(n.date||"--")} \xB7 \u5168\u5E02\u573A\u6682\u65E0\u4E25\u91CD\u5F02\u52A8\u5373\u5C06\u89E6\u7EBF\u9884\u8B66\u3002</div>
      </div>`}function RI(){let e=(m.snapshot?.crowding||{}).monitor_tracks||{},t=m.snapshot?.strategy?.crowding_monitor_plan||null,s=e.sectors_ranked||[],i=e.space_dragons||[],r=e.trend_cores||[],a=e.broken_recovery||[],c=e.speculative_bonds||[],l=t&&t.headline?`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">${h(t.title||"\u62B1\u56E2\u65B9\u5411\u4E0E\u98CE\u63A7\u951A\u70B9")}</div>
          ${t.primary_sector?`<span class="badge badge-warn">\u89C2\u5BDF\u4E3B\u7EBF \xB7 ${h(t.primary_sector)}</span>`:""}
        </div>
        <div class="alert-bar amber"><strong>${h(t.headline)}</strong></div>
        ${t.stance?`<p class="item-desc" style="margin-top:8px">${h(t.stance)}</p>`:""}
        ${(t.stock_rows||[]).length?`
          <div class="table-wrap" style="margin-top:10px">
            <table class="data-table">
              <thead><tr><th>\u951A\u5B9A\u6807\u7684</th><th>\u5B9A\u4F4D</th><th>\u5224\u65AD\u7ED3\u8BBA</th><th>\u4E3B\u89E6\u53D1\u6761\u4EF6</th></tr></thead>
              <tbody>
                ${t.stock_rows.map(p=>`
                  <tr class="clickable" data-jump-name="${h(p.name)}" data-jump-code="${h(p.code||"")}">
                    <td><strong>${h(p.name)}</strong> <span class="mono dim">${h(p.code||"")}</span></td>
                    <td><span class="badge badge-neutral">${h(p.sector||"")}</span></td>
                    <td style="font-size:12px">${h(p.verdict||"")}</td>
                    <td style="font-size:12px" class="muted">${h(p.trigger||"")}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:""}
        ${(t.opp_scenarios||[]).length?`
          <div class="grid-2" style="margin-top:10px">
            ${t.opp_scenarios.map(p=>`
              <div class="mini-card">
                <div class="item-top">
                  <strong>${h(p.title)}</strong>
                  <span class="badge badge-accent">${h(p.action||"")}</span>
                </div>
                <div class="item-desc">\u89E6\u53D1\uFF1A${h(p.trigger||"")}</div>
                ${p.invalid?`<div class="item-desc down">\u5931\u6548\uFF1A${h(p.invalid)}</div>`:""}
              </div>`).join("")}
          </div>`:""}
      </div>`:"",u=i.length||r.length||a.length||c.length||s.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u62B1\u56E2\u68AF\u961F\u4E0E\u677F\u5757\u5F3A\u5EA6</div>
          <span class="panel-sub mono">\u57FA\u51C6 ${h(e.baseline_date||"")}</span>
        </div>
        ${s.length?`
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>\u677F\u5757\u540D\u79F0</th><th>\u9636\u6BB5\u5B9A\u6027</th><th>\u6DA8\u505C/\u664B\u7EA7</th><th>\u6700\u9AD8\u677F</th><th>\u4E0A\u6DA8\u5360\u6BD4</th><th>\u5F3A\u5EA6\u5206</th></tr></thead>
              <tbody>
                ${s.slice(0,8).map(p=>`
                  <tr>
                    <td><strong>${h(p.name)}</strong></td>
                    <td><span class="badge ${String(p.sector_type||"").includes("\u4E3B\u5347")?"badge-up":"badge-warn"}">${h(p.sector_type||"--")}</span></td>
                    <td class="mono">${h(p.count??0)} / ${h(p.continuation_count??0)}</td>
                    <td class="mono">${h(p.max_height??0)}\u677F</td>
                    <td class="mono ${Number(p.sector_up_ratio_pct)>=50?"up":"down"}">${Number(p.sector_up_ratio_pct||0).toFixed(1)}%</td>
                    <td class="mono"><strong>${Number(p.composite_score||0).toFixed(1)}</strong></td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:""}
        ${i.length?`
          <details class="details-toggle" open>
            <summary>\u7A7A\u95F4\u9F99\u68AF\u961F\uFF08${i.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${i.slice(0,6).map(p=>`
                <div class="mini-card clickable" data-jump-name="${h(p.name)}" data-jump-code="${h(p.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${h(p.name)} <span class="mono dim">${h(p.limit_streak||"")}\u677F</span></strong>
                    <span class="mono ${Number(p.r1)>=0?"up":"down"}">${Number(p.r1)>=0?"+":""}${Number(p.r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${h(p.sector||"")} \xB7 \u6210\u4EA4 ${Number(p.amount_yi||0).toFixed(2)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${r.length?`
          <details class="details-toggle">
            <summary>\u5BB9\u91CF\u4E2D\u519B\u6838\u5FC3\uFF08${r.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${r.slice(0,6).map(p=>`
                <div class="mini-card clickable" data-jump-name="${h(p.name)}" data-jump-code="${h(p.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${h(p.name)}</strong>
                    <span class="mono ${Number(p.r1)>=0?"up":"down"}">${Number(p.r1)>=0?"+":""}${Number(p.r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${h(p.sector||"")} \xB7 5\u65E5 ${Number(p.r5||0).toFixed(1)}% \xB7 \u6210\u4EA4 ${Number(p.amount_yi||0).toFixed(2)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${a.length?`
          <details class="details-toggle">
            <summary>\u65AD\u677F\u6838\u5FC3\u89C2\u5BDF\uFF08${a.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${a.slice(0,6).map(p=>`
                <div class="mini-card clickable" data-jump-name="${h(p.name)}" data-jump-code="${h(p.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${h(p.name)}</strong>
                    <span class="badge badge-neutral">${h(p.stage||"\u5F85\u9A8C")}</span>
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
                    <strong>${h(p.name)} <span class="mono dim">${h(p.code||"")}</span></strong>
                    <span class="mono ${Number(p.bond_r1)>=0?"up":"down"}">${Number(p.bond_r1)>=0?"+":""}${Number(p.bond_r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${h(p.stock_name||"")} \xB7 \u6EA2\u4EF7 ${Number(p.premium_pct||0).toFixed(1)}% \xB7 \u6210\u4EA4 ${Number(p.amount_yi||0).toFixed(1)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
      </div>`:"";return l+u}function PI(n){let e=n.limitPct/100,t=Math.max(.01,Number(n.close)||10),s=Number(n.ret10)||0,i=Number(n.ret30)||0,r=t/(1+s/100),a=t/(1+i/100),c=[];for(let l=1;l<=3;l+=1){let u=t*Math.pow(1+e,l),p=(u/r-1)*100,g=(u/a-1)*100,y=100-p,_=200-g,$="safe",w="\u5B89\u5168\u57AB\u5145\u88D5";y<=0||_<=0?($="danger",w="\u89E6\u53D1\u4E25\u91CD\u5F02\u52A8\u7EA2\u7EBF"):(y<15||_<25)&&($="warn",w="\u903C\u8FD1\u7EA2\u7EBF\xB7\u9632\u4E3B\u52A8\u65AD\u677F"),c.push({n:l,simPx:u,simRet10:p,simRet30:g,safety10:y,safety30:_,level:$,label:w})}return c}function Ug(){return PI(m.calc).map(e=>`
    <div class="calc-card ${e.level}">
      <div class="item-top">
        <strong class="mono">+${e.n} \u677F</strong>
        <span class="mono ${e.level==="danger"?"up":e.level==="warn"?"warn":"down"}">${e.simPx.toFixed(2)}\u5143</span>
      </div>
      <div class="item-desc mono">10\u65E5 ${e.simRet10>=0?"+":""}${e.simRet10.toFixed(1)}% (\u4F59${e.safety10.toFixed(1)}%)</div>
      <div class="item-desc mono">30\u65E5 ${e.simRet30>=0?"+":""}${e.simRet30.toFixed(1)}% (\u4F59${e.safety30.toFixed(1)}%)</div>
      <div style="margin-top:6px"><span class="badge ${e.level==="danger"?"badge-up":e.level==="warn"?"badge-warn":"badge-down"}">${e.label}</span></div>
    </div>`).join("")}function CI(n){let e=n.pro_counts||{};if(!m.user)return`
      <div class="locked-box">
        <strong>\u767B\u5F55\u540E\u89E3\u9501\u5B8C\u6574\u4E09\u6218\u6CD5\u4F5C\u6218\u5BA4</strong>
        <p class="muted" style="font-size:12px">\u5305\u542B ${h(e.stockTargets||0)} \u7EC4\u80A1\u7968\u6838\u5FC3\u4E70\u70B9/\u6B62\u635F\u9884\u6848\u3001${h(e.cbTargets||0)} \u53EA\u53EF\u8F6C\u503A T+0 \u5957\u5229\u6C60\u4E0E\u6668\u4F1A\u4F5C\u6218\u5361\u7247\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="pro-signin-btn">\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55\u89E3\u9501</button>
      </div>`;let t=m.proData;if(!t)return'<div class="muted" style="font-size:12px;padding:8px 0">\u6B63\u5728\u6838\u9A8C\u4F1A\u5458\u6743\u9650...</div>';if(!t.unlocked){let a=t.previewStockTargets?.[0];return`
      ${a?`
        <div class="mini-card" style="margin-bottom:10px">
          <div class="item-top">
            <strong>\u3010\u793A\u4F8B\u9884\u89C8\u3011${h(a.role)} \xB7 ${h(a.name)}</strong>
            <span class="badge badge-neutral">\u4F53\u9A8C\u7248\u4EC5\u5F00\u653E1\u6761</span>
          </div>
          <div class="item-desc">${h(a.metric||"")}</div>
        </div>`:""}
      <div class="locked-box">
        <strong>\u5347\u7EA7\u6807\u51C6/VIP \u89E3\u9501\u5168\u90E8 ${h(e.stockTargets||0)} \u7EC4\u6218\u6CD5 + \u8F6C\u503A T+0 + \u6668\u4F1A\u4F5C\u6218\u5361</strong>
        <p class="muted" style="font-size:12px">\u5F53\u524D\u8D26\u6237\u7B49\u7EA7\uFF1A\u4F53\u9A8C\u7248\uFF08free\uFF09\u3002\u8BF7\u524D\u5F80\u300C\u590D\u76D8\u8D26\u6237\u300D\u9875\u9762\u8F93\u5165\u6FC0\u6D3B\u7801\u5347\u7EA7\uFF0C\u5B9E\u65F6\u751F\u6548\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="go-redeem-btn">\u53BB\u8F93\u5165\u6FC0\u6D3B\u7801\u5347\u7EA7</button>
      </div>`}let s=(t.baotuan_stock_targets||[]).map(a=>`
    <div class="mini-card" style="margin-bottom:8px">
      <div class="item-top">
        <strong>${h(a.role)} \xB7 ${h(a.name)}</strong>
        <span class="badge badge-up">${h(a.sector||"")}</span>
      </div>
      <div class="item-desc">${h(a.metric||"")}</div>
      ${(a.stock_details||[]).map(c=>`
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle);font-size:12px">
          <div class="item-top">
            <strong>${h(c.name)} <span class="mono dim">${h(c.code)}</span></strong>
            <span class="badge badge-neutral">${h(c.badge||"")}</span>
          </div>
          <div class="item-desc mono">${h(c.metrics||"")}</div>
          <div class="item-desc"><span class="up"><strong>\u4E70\u5165\u89E6\u53D1\uFF1A</strong></span>${h(c.buy_trigger||"")}</div>
          <div class="item-desc"><span class="down"><strong>\u6B62\u635F\u5E95\u7EBF\uFF1A</strong></span>${h(c.stop_loss||"")}</div>
        </div>`).join("")}
    </div>`).join(""),i=t.vipUnlocked&&(t.baotuan_cb_targets||[]).length?`
    <div style="margin-top:12px">
      <h4 style="font-size:13px;margin-bottom:8px">VIP \xB7 \u53EF\u8F6C\u503A T+0 \u5957\u5229\u5171\u632F\u6C60</h4>
      <div class="grid-2">
        ${t.baotuan_cb_targets.map(a=>`
          <div class="mini-card">
            <div class="item-top">
              <strong>${h(a.bond_name)} <span class="mono dim">${h(a.bond_code)}</span></strong>
              <span class="badge badge-up">${h(a.pos||"T+0")}</span>
            </div>
            <div class="item-desc">${h(a.stock_name)} \xB7 ${h(a.stock_pct)}</div>
            <div class="item-desc mono">${h(a.bond_metrics)}</div>
            <div class="item-desc"><span class="up"><strong>\u6267\u884C\uFF1A</strong></span>${h(a.action)}</div>
            <div class="item-desc"><span class="down"><strong>\u6B62\u635F\uFF1A</strong></span>${h(a.stop)}</div>
          </div>`).join("")}
      </div>
    </div>`:t.vipUnlocked?"":'<div class="alert-bar amber" style="margin-top:10px">\u5F53\u524D\u4E3A\u6807\u51C6\u4F1A\u5458\uFF0C\u5347\u7EA7 <strong>VIP \u4F1A\u5458</strong> \u53EF\u8FDB\u4E00\u6B65\u89E3\u9501\u53EF\u8F6C\u503A T+0 \u6C60\u4E0E\u6668\u4F1A\u4F5C\u6218\u5361\u7247\u3002</div>',r=t.vipUnlocked&&t.morning_card?`
    <div style="margin-top:12px">
      <h4 style="font-size:13px;margin-bottom:8px">VIP \xB7 \u6668\u4F1A\u64CD\u76D8\u4F5C\u6218\u5361\u7247</h4>
      <pre class="morning-pre mono">${h(t.morning_card)}</pre>
    </div>`:"";return s+i+r}function Zt(){let n=document.getElementById("tab-strategy");if(!n||!m.snapshot)return;let e=m.snapshot.strategy||{},t=e.conditional_execution_plan||null,s=e.adaptive_tactics_plan||null,i=e.abnormal_radar||[],r=e.iron_rules||[],a=e.action_timeline||e.checklist||[],c=e.scenarios||[],l=e.avoid_list||[];n.innerHTML=`
    ${kI()}

    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">${h(e.title||"\u660E\u65E5\u5B9E\u6218\u63A8\u6F14")}</div>
        <span class="badge badge-warn">\u4ED3\u4F4D ${h(e.recommended_position||"--")}</span>
      </div>
      ${e.melt_text?`<div class="alert-bar">${h(e.melt_text)}</div>`:""}
      ${r.length?`<details class="details-toggle">
               <summary>\u5C55\u5F00\u98CE\u63A7\u94C1\u5F8B\u6458\u8981\uFF08${r.length} \u6761\uFF09</summary>
               <div style="margin-top:6px">
                 ${r.map(u=>`
                   <div class="list-item">
                     <strong style="font-size:13px">${h(u.tag)}</strong>
                     <div class="item-desc">${h(u.sub||u.detail||"")}</div>
                   </div>`).join("")}
               </div>
             </details>`:""}
    </div>

    ${RI()}

    ${t&&Array.isArray(t.rows)&&t.rows.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">${h(t.title||"\u660E\u65E5\u6761\u4EF6\u6267\u884C\u8BA1\u5212\u4E0E\u951A\u5B9A\u6807\u7684")}</div>
          <span class="badge badge-up">${h(t.position_summary||"")}</span>
        </div>
        <div class="grid-2">
          ${t.rows.map(u=>`
            <div class="mini-card">
              <div class="item-top">
                <div>
                  <span class="badge ${u.role_tone==="attack"?"badge-up":"badge-accent"}">${h(u.marker||"\u89C2\u5BDF")}</span>
                  <strong style="margin-left:6px">${h(u.name)}</strong>
                  <span class="mono dim">${h(u.code||"")}</span>
                </div>
                <span class="mono muted" style="font-size:11px">${h(u.meta||"")}</span>
              </div>
              <div class="item-desc" style="margin-top:6px"><strong class="up">\u6267\u884C\uFF1A</strong>${h(u.action||"")}</div>
              <div class="item-desc"><strong>\u89E6\u53D1\uFF1A</strong>${h(u.trigger||"")}</div>
              <div class="item-desc"><strong class="down">\u5931\u6548\uFF1A</strong>${h(u.invalid||"")}</div>
              ${Array.isArray(u.catalyst_news)&&u.catalyst_news.length?`<div class="item-desc"><span class="badge badge-neutral">\u7535\u62A5</span> ${h(u.catalyst_news[0].title)}</div>`:""}
              <div class="drawer-actions">
                <button type="button" class="btn btn-sm" data-jump-name="${h(u.name)}" data-jump-code="${h(u.code||"")}">\u770B K \u7EBF \u2192</button>
                <button type="button" class="btn btn-primary btn-sm" data-cep-add="${h(u.code||"")}">+ \u89C2\u5BDF\u6C60</button>
              </div>
            </div>`).join("")}
        </div>
      </div>`:""}

    ${s&&Array.isArray(s.cards)&&s.cards.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">${h(s.title||"\u56DB\u5927\u6218\u6CD5\u81EA\u9002\u5E94\u63A8\u6F14")}</div>
          <span class="panel-sub">${h(s.subtitle||"")}</span>
        </div>
        <div class="grid-2">
          ${s.cards.map(u=>`
            <div class="tactic-card ${h(u.tone||"")}">
              <div class="item-top">
                <strong style="font-size:13px">${h(u.name)}</strong>
                <span class="badge ${u.badge_tone==="purple"?"badge-purple":u.badge_tone==="gold"?"badge-warn":"badge-neutral"}">${h(u.badge||"")}</span>
              </div>
              ${(u.bullets||[]).map(p=>`
                <div class="item-desc" style="margin-top:6px">
                  <strong>${h(p.label||"")}\uFF1A</strong>${h(p.text||"")}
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
                  ${s.checklist_rows.map(u=>`
                    <tr>
                      <td><strong>${h(u.tactic)}</strong></td>
                      <td>${h(u.targets)}</td>
                      <td><span class="badge badge-neutral">${h(u.state)}</span></td>
                      <td class="muted">${h(u.action)}</td>
                      <td class="down">${h(u.stop)}</td>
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
            ${i.map((u,p)=>`
              <tr class="clickable" data-radar-idx="${p}">
                <td><strong>${h(u.name)}</strong> <span class="mono dim">${h(u.code)}</span></td>
                <td>${h(u.sector||"--")}</td>
                <td class="mono">${Number(u.latest_close||0).toFixed(2)}</td>
                <td class="mono up">+${Number(u.ret10||0).toFixed(1)}%</td>
                <td class="mono">${Number(u.ret30||0).toFixed(1)}%</td>
                <td>${zg(u.risk_level,u.risk_text)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E25\u91CD\u5F02\u52A8\u6DA8\u5E45\u901F\u7B97\u5668</div>
        <span class="panel-sub" id="calc-target-label">\u5F53\u524D\uFF1A${h(m.calc.name)}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label for="calc-close">\u6700\u65B0\u6536\u76D8\u4EF7 (\u5143)</label>
          <input id="calc-close" class="input mono" type="number" step="0.01" value="${h(m.calc.close)}" />
        </div>
        <div class="field">
          <label for="calc-ret10">\u5F53\u524D 10 \u65E5\u6DA8\u5E45 (%)</label>
          <input id="calc-ret10" class="input mono" type="number" step="0.1" value="${h(m.calc.ret10)}" />
        </div>
        <div class="field">
          <label for="calc-ret30">\u5F53\u524D 30 \u65E5\u6DA8\u5E45 (%)</label>
          <input id="calc-ret30" class="input mono" type="number" step="0.1" value="${h(m.calc.ret30)}" />
        </div>
        <div class="field">
          <label for="calc-limit">\u6DA8\u505C\u677F\u5E45\u5EA6</label>
          <select id="calc-limit" class="select">
            <option value="10" ${m.calc.limitPct===10?"selected":""}>\u4E3B\u677F (+10%)</option>
            <option value="20" ${m.calc.limitPct===20?"selected":""}>\u521B\u4E1A / \u79D1\u521B (+20%)</option>
          </select>
        </div>
      </div>
      <div id="calc-results" class="calc-results">${Ug()}</div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E09\u6218\u6CD5\u9884\u6848\u4F5C\u6218\u5BA4</div>
        <span class="badge ${m.proData?.vipUnlocked?"badge-up":m.proData?.unlocked?"badge-accent":"badge-neutral"}">
          ${m.proData?.vipUnlocked?"VIP \u5DF2\u89E3\u9501":m.proData?.unlocked?"\u6807\u51C6\u5DF2\u89E3\u9501":"\u6743\u9650\u5206\u5C42"}
        </span>
      </div>
      ${CI(e)}
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u660E\u65E5\u4E09\u60C5\u666F\u63A8\u6F14</div>
        </div>
        ${c.map(u=>`
          <div class="list-item">
            <div class="item-top">
              <strong>${h(u.name)}</strong>
              <span class="badge ${u.color==="rose"?"badge-up":u.color==="emerald"?"badge-down":"badge-warn"}">${h(u.pos||"")}</span>
            </div>
            <div class="item-desc">${h(u.premise||"")}</div>
          </div>`).join("")}
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u7ADE\u4EF7\u4E0E\u76D8\u4E2D\u884C\u52A8\u68C0\u67E5\u8868</div>
        </div>
        ${a.map(u=>`
          <div class="list-item">
            <strong class="mono" style="font-size:12px">${h(u.time)}</strong>
            <div class="item-desc">${h(u.focus)}</div>
            <div class="item-desc"><span class="up">\u901A\u8FC7\uFF1A</span>${h(u.pass_cond||"")}</div>
            <div class="item-desc"><span class="down">\u653E\u5F03\uFF1A</span>${h(u.fail_cond||"")}</div>
          </div>`).join("")}
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u907F\u5751\u4E0E\u65AD\u677F\u8B66\u793A\u6E05\u5355</div>
        <span class="panel-sub">${l.length} \u53EA</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${l.slice(0,12).map(u=>`<span class="badge badge-down" style="white-space:normal;text-align:left;line-height:1.4">${h(u)}</span>`).join("")}
      </div>
    </div>
  `,n.querySelectorAll("[data-radar-idx]").forEach(u=>{u.addEventListener("click",()=>{let p=i[Number(u.getAttribute("data-radar-idx"))];p&&(m.calc={name:p.name,close:Number(p.latest_close)||10,ret10:Number(p.ret10)||0,ret30:Number(p.ret30)||0,limitPct:p.is_20cm?20:10},Zt(),j(`\u5DF2\u5C06 ${p.name} \u586B\u5165\u901F\u7B97\u5668`))})}),["calc-close","calc-ret10","calc-ret30","calc-limit"].forEach(u=>{let p=document.getElementById(u);p&&p.addEventListener("input",()=>{m.calc.close=Number(document.getElementById("calc-close")?.value)||0,m.calc.ret10=Number(document.getElementById("calc-ret10")?.value)||0,m.calc.ret30=Number(document.getElementById("calc-ret30")?.value)||0,m.calc.limitPct=Number(document.getElementById("calc-limit")?.value)||10;let g=document.getElementById("calc-results");g&&(g.innerHTML=Ug())})}),document.getElementById("pro-signin-btn")?.addEventListener("click",Ts),document.getElementById("go-redeem-btn")?.addEventListener("click",()=>{m.accountSub="profile",Is(),Ss(),et("account")}),n.querySelectorAll("[data-jump-name]").forEach(u=>{u.addEventListener("click",()=>Ln(u.getAttribute("data-jump-name"),u.getAttribute("data-jump-code")||""))}),n.querySelectorAll("[data-cep-add]").forEach(u=>{u.addEventListener("click",async()=>{let p=u.getAttribute("data-cep-add"),g=(t?.rows||[]).find(y=>y.code===p);if(g&&await kt())try{await Cn({code:g.code,name:g.name,sector:g.plate_name||g.sector||"",entryPlan:g.trigger||g.action||"",stopLoss:g.invalid||"",positionPlan:t.position_summary||"\u5F85\u5B9A",status:"watching",note:`${g.marker||""} \xB7 ${g.action||""}`.slice(0,180)}),j(`\u5DF2\u5C06 ${g.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}})})}function ay(n,e){return m.confirmDeleteKey===n?(clearTimeout(m.confirmDeleteTimer),m.confirmDeleteKey=null,!0):(m.confirmDeleteKey=n,clearTimeout(m.confirmDeleteTimer),e(),m.confirmDeleteTimer=setTimeout(()=>{m.confirmDeleteKey===n&&(m.confirmDeleteKey=null,e())},3e3),!1)}function $I(n){let e=document.getElementById("wl-edit-modal");!e||!n||(document.getElementById("wl-edit-title").textContent=`\u7F16\u8F91 \xB7 ${n.name} (${n.code})`,document.getElementById("wl-edit-id").value=n.id,document.getElementById("wl-edit-sector").value=n.sector||"",document.getElementById("wl-edit-pos").value=n.positionPlan||"",document.getElementById("wl-edit-status").value=n.status||"watching",document.getElementById("wl-edit-entry").value=n.entryPlan||"",document.getElementById("wl-edit-stop").value=n.stopLoss||"",document.getElementById("wl-edit-note").value=n.note||"",e.classList.remove("hidden"))}function Ni(){document.getElementById("wl-edit-modal")?.classList.add("hidden")}function oy(){return m.user?m.watchlist.length?m.watchlist.map(n=>{let e=Ha[n.status]||Ha.watching,t=m.confirmDeleteKey===`wl:${n.id}`;return`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong>${h(n.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${h(n.code)}</span>
              ${n.sector?`<span class="badge badge-neutral" style="margin-left:6px">${h(n.sector)}</span>`:""}
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <select class="select" style="width:auto;padding:3px 6px;font-size:11px" data-wl-status="${h(n.id)}">
                ${Object.entries(Ha).map(([s,i])=>`<option value="${s}" ${n.status===s?"selected":""}>${i.label}</option>`).join("")}
              </select>
              <button type="button" class="btn btn-edit-sm" data-wl-edit="${h(n.id)}">\u7F16\u8F91</button>
              <button type="button" class="btn ${t?"btn-confirm-del":"btn-ghost-danger"}" data-wl-del="${h(n.id)}">${t?"\u786E\u8BA4\u5220?":"\u5220\u9664"}</button>
            </div>
          </div>
          <div class="item-desc">
            <span class="badge ${e.cls}" style="margin-right:6px">${e.label}</span>
            ${n.positionPlan?`\u8BA1\u5212\u4ED3\u4F4D\uFF1A<strong>${h(n.positionPlan)}</strong>`:""}
          </div>
          ${n.entryPlan?`<div class="item-desc"><span class="up">\u4E70\u5165\u89E6\u53D1\uFF1A</span>${h(n.entryPlan)}</div>`:""}
          ${n.stopLoss?`<div class="item-desc"><span class="down">\u786C\u6027\u6B62\u635F\uFF1A</span>${h(n.stopLoss)}</div>`:""}
          ${n.note?`<div class="item-desc">\u5907\u6CE8\uFF1A${h(n.note)}</div>`:""}
        </div>`}).join(""):'<div class="muted" style="font-size:12px;padding:8px 0">\u89C2\u5BDF\u6C60\u6682\u65E0\u8BB0\u5F55\uFF0C\u70B9\u51FB\u4E0A\u65B9\u300C\u52A0\u5165\u6211\u7684\u89C2\u5BDF\u6C60\u300D\u6216\u5728\u53F3\u4FA7\u8868\u5355\u624B\u52A8\u6DFB\u52A0\u3002</div>':`
      <div class="locked-box">
        <strong>\u6211\u7684\u4E91\u7AEF\u89C2\u5BDF\u6C60</strong>
        <p class="muted" style="font-size:12px">\u767B\u5F55 Google \u8D26\u53F7\u540E\uFF0C\u53EF\u4E00\u952E\u6536\u85CF\u4E0A\u65B9\u6807\u7684\u5E76\u8BB0\u5F55\u4E2A\u4EBA\u4E70\u5165\u89E6\u53D1\u4EF7\u3001\u786C\u6027\u6B62\u635F\u4E0E\u4ED3\u4F4D\u8BA1\u5212\uFF0C\u624B\u673A\u7535\u8111\u5B9E\u65F6\u540C\u6B65\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="wl-signin-btn">\u767B\u5F55\u542F\u7528\u89C2\u5BDF\u6C60</button>
      </div>`}function cy(){document.getElementById("wl-signin-btn")?.addEventListener("click",Ts),document.querySelectorAll("[data-wl-edit]").forEach(n=>{n.addEventListener("click",()=>{let e=n.getAttribute("data-wl-edit"),t=m.watchlist.find(s=>s.id===e);t&&$I(t)})}),document.querySelectorAll("[data-wl-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-wl-del");if(e){if(!ay(`wl:${e}`,vd)){j("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u79FB\u9664",2800);return}try{await Sg(e),j("\u5DF2\u4ECE\u89C2\u5BDF\u6C60\u79FB\u9664")}catch{j("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})}),document.querySelectorAll("[data-wl-status]").forEach(n=>{n.addEventListener("change",async()=>{let e=n.getAttribute("data-wl-status");try{await td(e,{status:n.value}),j("\u72B6\u6001\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{j("\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}})})}function vd(){let n=document.getElementById("wl-list-container");n&&(n.innerHTML=oy(),cy(),Za())}function As(){let n=document.getElementById("tab-focus");if(!n||!m.snapshot)return;let e=m.snapshot.focus||[],t=e.find(s=>s.code===m.selectedFocusCode)||e[0];n.innerHTML=`
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u91CD\u70B9\u89C2\u5BDF\u6C60\u4E0E\u65E5 K \u7EBF\u7ED3\u6784</div>
        <span class="panel-sub">${e.length} \u53EA\u6838\u5FC3\u6807\u7684</span>
      </div>
      <div class="chip-strip">
        ${e.map(s=>{let i=Number(s.height),r=String(s.pool_type||"").match(/(\d+)\s*板/),a=i>0?`${i}\u677F`:r?`${r[1]}\u677F`:"\u89C2\u5BDF";return`
          <button type="button" class="chip ${t&&s.code===t.code?"active":""}" data-focus-code="${h(s.code)}">
            ${h(s.name)} \xB7 ${h(a)}
          </button>`}).join("")}
      </div>
      ${t?`
        <div style="margin-top:12px">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:16px">${h(t.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${h(t.code)}</span>
              <span class="badge badge-neutral" style="margin-left:6px">${h(t.sector_label||t.sector||"")}</span>
              ${t.abnormal?zg(t.abnormal.risk_level,t.abnormal.risk_text):""}
            </div>
            <div style="display:flex;align-items:center;gap:8px">
              <span class="mono up" style="font-size:18px;font-weight:800">${Number(t.latest_close||0).toFixed(2)}\u5143</span>
              <button type="button" class="btn btn-primary btn-sm" id="quick-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
            </div>
          </div>
          <div id="chart-kline" class="chart-box-tall" style="margin-top:10px"></div>
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc"><span class="up"><strong>\u4ECB\u5165\u6838\u9A8C\uFF1A</strong></span>${h(t.entry_rule||"--")}</div>
              <div class="item-desc" style="margin-top:6px"><span class="down"><strong>\u9632\u5B88\u5E95\u7EBF\uFF1A</strong></span>${h(t.defense_rule||"--")}</div>
            </div>
            <div class="mini-card">
              <div class="item-desc"><strong>\u6DA8\u505C\u903B\u8F91\uFF1A</strong>${h(t.limit_reason||"--")}</div>
              ${Array.isArray(t.catalyst_news)&&t.catalyst_news.length?`
                <div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-subtle)">
                  <div class="item-desc" style="margin-bottom:4px"><span class="badge badge-accent">\u50AC\u5316\u7535\u62A5</span> <strong>\u6700\u65B0\u76F8\u5173\u8D44\u8BAF</strong></div>
                  ${t.catalyst_news.slice(0,3).map(s=>`
                    <div class="item-desc" style="margin-top:4px">
                      <span class="mono dim">${h(s.time_str||"")}</span>
                      <strong style="margin-left:4px">${h(s.title||"")}</strong>
                      ${s.brief?`<div class="dim" style="margin-top:2px;line-height:1.45">${h(s.brief)}</div>`:""}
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
        <div id="wl-list-container">${oy()}</div>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u65B0\u589E / \u5B9A\u5236\u89C2\u5BDF\u9884\u6848</div>
        </div>
        <form id="wl-form" class="form-grid" style="grid-template-columns:1fr 1fr">
          <div class="field">
            <label for="wl-code">\u80A1\u7968 / \u8F6C\u503A\u4EE3\u7801</label>
            <input id="wl-code" class="input mono" required maxlength="20" placeholder="\u5982 sz000158" value="${h(t?.code||"")}" />
          </div>
          <div class="field">
            <label for="wl-name">\u6807\u7684\u540D\u79F0</label>
            <input id="wl-name" class="input" required maxlength="60" placeholder="\u5982 \u5E38\u5C71\u5317\u660E" value="${h(t?.name||"")}" />
          </div>
          <div class="field">
            <label for="wl-sector">\u4E3B\u7EBF\u677F\u5757</label>
            <input id="wl-sector" class="input" maxlength="60" placeholder="\u5982 AI\u7B97\u529B" value="${h(t?.sector_label||t?.sector||"")}" />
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
  `,n.querySelectorAll("[data-focus-code]").forEach(s=>{s.addEventListener("click",()=>{m.selectedFocusCode=s.getAttribute("data-focus-code"),As(),Za()})}),document.getElementById("quick-add-wl")?.addEventListener("click",async()=>{if(t&&await kt())try{await Cn({code:t.code,name:t.name,sector:t.sector_label||t.sector||"",entryPlan:t.entry_rule||"",stopLoss:t.defense_rule||"",positionPlan:"\u5F85\u5B9A",status:"watching",note:`\u5F02\u52A8\u53C2\u8003\uFF1A${t.abnormal?.risk_text||"--"}`}),j(`\u5DF2\u5C06 ${t.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u6DFB\u52A0\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u4EE3\u7801\u683C\u5F0F\u6216\u767B\u5F55\u72B6\u6001",3500)}}),document.getElementById("wl-form")?.addEventListener("submit",async s=>{if(s.preventDefault(),!await kt())return;let i=document.getElementById("wl-code").value.trim(),r=document.getElementById("wl-name").value.trim();if(!/^[a-zA-Z0-9.]+$/.test(i)){j("\u4EE3\u7801\u53EA\u80FD\u5305\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u5C0F\u6570\u70B9");return}try{await Cn({code:i,name:r,sector:document.getElementById("wl-sector").value,positionPlan:document.getElementById("wl-pos").value,entryPlan:document.getElementById("wl-entry").value,stopLoss:document.getElementById("wl-stop").value,note:document.getElementById("wl-note").value,status:"watching"}),s.target.reset(),j(`\u5DF2\u4FDD\u5B58 ${r} \u81F3\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),cy()}function Bg(n){let e=String(n||"").match(/([0-9]+(?:\.[0-9]{1,3})?)/);if(!e)return null;let t=Number(e[1]);return Number.isFinite(t)&&t>0?t:null}function Za(){if(!window.echarts||!m.snapshot)return;let n=document.getElementById("chart-kline");if(!n)return;let e=m.snapshot.focus||[],t=e.find(R=>R.code===m.selectedFocusCode)||e[0];if(!t||!Array.isArray(t.candles)||!t.candles.length)return;dt("kline");let s=window.echarts.init(n);m.charts.kline=s;let i=W("--text-muted"),r=W("--border"),a=W("--up"),c=W("--down"),l=W("--warn"),u=W("--accent"),p=t.candles.map(R=>String(R.time||"").slice(5)),g=t.candles.map(R=>[R.open,R.close,R.low,R.high]),y=t.candles.map(R=>({value:R.volume||0,itemStyle:{color:R.close>=R.open?a:c,opacity:.55}})),_=new Map((t.ema5||[]).map(R=>[R.time,R.value])),$=new Map((t.ema20||[]).map(R=>[R.time,R.value])),w=t.candles.map(R=>_.get(R.time)??null),k=t.candles.map(R=>$.get(R.time)??null),D=String(t.code||"").toLowerCase(),L=(m.watchlist||[]).find(R=>{let V=String(R.code||"").toLowerCase();return V&&(V===D||D.endsWith(V)||V.endsWith(D))}),S=[];if(L){let R=Bg(L.entryPlan),V=Bg(L.stopLoss),F=Number(t.latest_close)||0;R&&(!F||R>F*.4&&R<F*2.2)&&S.push({yAxis:R,name:"\u4E70\u5165\u53C2\u8003",lineStyle:{color:a,type:"dashed",width:1.5},label:{formatter:`\u4E70\u70B9 ${R}`,color:a,fontSize:10}}),V&&(!F||V>F*.4&&V<F*2.2)&&S.push({yAxis:V,name:"\u6B62\u635F\u53C2\u8003",lineStyle:{color:c,type:"dashed",width:1.5},label:{formatter:`\u6B62\u635F ${V}`,color:c,fontSize:10}})}s.setOption({animation:!1,legend:{top:0,textStyle:{color:i,fontSize:11},data:["K\u7EBF","EMA5","EMA20"]},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:W("--surface-3"),borderColor:r,textStyle:{color:W("--text"),fontSize:11}},axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:42,right:12,top:28,height:"58%"},{left:42,right:12,top:"74%",height:"18%"}],xAxis:[{type:"category",data:p,axisLabel:{show:!1},axisLine:{lineStyle:{color:r}}},{type:"category",gridIndex:1,data:p,axisLabel:{color:i,fontSize:10},axisLine:{lineStyle:{color:r}}}],yAxis:[{scale:!0,axisLabel:{color:i,fontSize:10},splitLine:{lineStyle:{color:r,type:"dashed",opacity:.4}}},{scale:!0,gridIndex:1,splitNumber:2,axisLabel:{show:!1},splitLine:{show:!1}}],dataZoom:[{type:"inside",xAxisIndex:[0,1],start:20,end:100}],series:[{name:"K\u7EBF",type:"candlestick",data:g,itemStyle:{color:a,color0:c,borderColor:a,borderColor0:c},markLine:S.length?{silent:!0,symbol:"none",data:S}:void 0},{name:"EMA5",type:"line",data:w,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:l}},{name:"EMA20",type:"line",data:k,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:u}},{name:"\u6210\u4EA4\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:y}]})}function ly(){return m.user?m.notes.length?m.notes.map(n=>{let e=od[n.discipline]||od.followed,t=m.confirmDeleteKey===`note:${n.id}`;return`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <span class="mono dim">${h(n.tradeDate)}</span>
              <strong style="margin-left:6px">${h(n.title)}</strong>
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <span class="badge ${e.cls}">${e.label}</span>
              <span class="badge badge-neutral mono">${h(n.moodScore)}\u5206</span>
              <button type="button" class="btn ${t?"btn-confirm-del":"btn-ghost-danger"}" data-note-del="${h(n.id)}">${t?"\u786E\u8BA4\u5220?":"\u5220\u9664"}</button>
            </div>
          </div>
          <p class="item-desc" style="white-space:pre-wrap">${h(n.content)}</p>
        </div>`}).join(""):'<div class="muted" style="font-size:12px;padding:8px 0">\u6682\u65E0\u590D\u76D8\u8BB0\u5F55\uFF0C\u5199\u4E0B\u4ECA\u5929\u7B2C\u4E00\u7BC7\u76D8\u540E\u590D\u76D8\u5427\u3002</div>':`
      <div class="locked-box">
        <strong>\u767B\u5F55\u4FDD\u5B58\u6BCF\u65E5\u590D\u76D8\u7B14\u8BB0</strong>
        <p class="muted" style="font-size:12px">\u76D8\u540E\u60C5\u7EEA\u6253\u5206\u3001\u7EAA\u5F8B\u6253\u5361\u4E0E\u590D\u76D8\u603B\u7ED3\u5C06\u5B9E\u65F6\u540C\u6B65\u81F3\u4E2A\u4EBA\u4E91\u7AEF\u7A7A\u95F4\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="notes-signin-btn">\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55</button>
      </div>`}function uy(){document.getElementById("notes-signin-btn")?.addEventListener("click",Ts),document.querySelectorAll("[data-note-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-note-del");if(e){if(!ay(`note:${e}`,dy)){j("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u5220\u9664\u7B14\u8BB0",2800);return}try{await xg(e),j("\u590D\u76D8\u8BB0\u5F55\u5DF2\u5220\u9664")}catch{j("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})})}function dy(){let n=document.getElementById("notes-list-container");n&&(n.innerHTML=ly(),uy())}function Ss(){let n=document.getElementById("tab-notes");if(!n)return;let e=m.snapshot?.meta||{},t=e.report_date||new Date().toISOString().slice(0,10),s=Di[m.profile?.tier||"free"]||Di.free,i=m.profile?.expiresAt?m.profile.expiresAt.slice(0,10):"\u957F\u671F\u4F53\u9A8C",r=m.accountSub==="profile",a=`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u8D26\u6237\u4E0E\u4F1A\u5458\u6743\u76CA</div>
          <span class="badge ${s.cls}">${s.label}</span>
        </div>
        ${m.user?`
          <div class="item-top" style="margin-bottom:10px">
            <div>
              <strong>${h(m.user.displayName||"Google \u7528\u6237")}</strong>
              <div class="item-desc mono">${h(m.user.email||"")}</div>
              <div class="item-desc">\u6743\u76CA\u5230\u671F\uFF1A${h(i)}</div>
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
            \u57FA\u51C6\uFF1A<span class="mono">${h(e.report_date||"--")}</span> \u2192 <span class="mono">${h(e.target_date||"--")}</span> \xB7 \u6765\u6E90\uFF1A${qg(m.snapshot?.source)}
            ${e.updated_at?`<br />\u66F4\u65B0\u65F6\u95F4\uFF1A<span class="mono">${h(e.updated_at)}</span>`:""}
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:6px">
            <button type="button" class="btn btn-sm" id="refresh-snapshot-btn">\u68C0\u67E5\u6700\u65B0\u6570\u636E</button>
            <button type="button" class="btn btn-sm" id="export-json-btn">\u5BFC\u51FA JSON</button>
            <button type="button" class="btn btn-sm" id="export-md-btn">\u5BFC\u51FA MD</button>
          </div>
        </div>
      </div>`,c=`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">\u5199\u76D8\u540E\u590D\u76D8\u4E0E\u7EAA\u5F8B\u6253\u5361</div>
          <div style="display:flex;gap:6px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" id="notes-briefing-pre-btn">\u76D8\u524D\u65E9\u62A5</button>
            <button type="button" class="btn btn-primary btn-sm" id="notes-briefing-post-btn">\u4E00\u952E\u751F\u6210\u76D8\u540E\u7B80\u62A5</button>
          </div>
        </div>
        <form id="note-form" class="form-grid" style="grid-template-columns:1fr 1fr">
          <div class="field">
            <label for="note-date">\u4EA4\u6613\u65E5\u671F</label>
            <input id="note-date" class="input mono" type="date" required value="${h(t)}" />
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
      <div id="notes-list-container">${ly()}</div>
    </div>`;n.innerHTML=r?a:c,document.getElementById("notes-briefing-pre-btn")?.addEventListener("click",()=>Ui("pre")),document.getElementById("notes-briefing-post-btn")?.addEventListener("click",()=>Ui("post")),document.getElementById("acct-signin-btn")?.addEventListener("click",Ts),document.getElementById("logout-btn")?.addEventListener("click",async()=>{await bg(),j("\u5DF2\u9000\u51FA\u767B\u5F55")}),document.getElementById("export-json-btn")?.addEventListener("click",()=>{if(!m.watchlist.length&&!m.notes.length){j("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let l={exportedAt:new Date().toISOString(),account:m.user?.email||"",reportDate:e.report_date||"",watchlist:m.watchlist,notes:m.notes};ud(`\u91CF\u5316\u7EC8\u7AEF\u5907\u4EFD_${e.report_date||"latest"}.json`,JSON.stringify(l,null,2),"application/json;charset=utf-8"),j("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD\u6587\u4EF6")}),document.getElementById("export-md-btn")?.addEventListener("click",()=>{if(!m.watchlist.length&&!m.notes.length){j("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let l=[`# \u91CF\u5316\u6295\u7814\u4E2A\u4EBA\u590D\u76D8\u5907\u4EFD\uFF08${e.report_date||""}\uFF09`,"",`> \u5BFC\u51FA\u65F6\u95F4\uFF1A${new Date().toLocaleString("zh-CN")}`,"",`## \u4E00\u3001\u4E2A\u4EBA\u89C2\u5BDF\u6C60\uFF08${m.watchlist.length} \u53EA\uFF09`,"",...m.watchlist.map(u=>`- **${u.name} (${u.code})** [${(Ha[u.status]||{}).label||u.status}] \u677F\u5757\uFF1A${u.sector||"--"} | \u4ED3\u4F4D\uFF1A${u.positionPlan||"--"}
  - \u4E70\u5165\u89E6\u53D1\uFF1A${u.entryPlan||"--"}
  - \u786C\u6027\u6B62\u635F\uFF1A${u.stopLoss||"--"}
  - \u5907\u6CE8\uFF1A${u.note||"--"}`),"",`## \u4E8C\u3001\u6BCF\u65E5\u590D\u76D8\u7B14\u8BB0\uFF08${m.notes.length} \u7BC7\uFF09`,"",...m.notes.map(u=>`### ${u.tradeDate} \xB7 ${u.title}\uFF08${(od[u.discipline]||{}).label||u.discipline} \xB7 \u60C5\u7EEA ${u.moodScore}\u5206\uFF09

${u.content}
`)];ud(`\u91CF\u5316\u590D\u76D8\u5F52\u6863_${e.report_date||"latest"}.md`,l.join(`
`),"text/markdown;charset=utf-8"),j("\u5DF2\u5BFC\u51FA Markdown \u590D\u76D8\u5F52\u6863")}),document.getElementById("history-date-select")?.addEventListener("change",l=>{$n(l.target.value)}),n.querySelectorAll("[data-jump-name]").forEach(l=>{l.addEventListener("click",()=>Ln(l.getAttribute("data-jump-name")))}),document.getElementById("refresh-snapshot-btn")?.addEventListener("click",async l=>{let u=l.currentTarget;u.disabled=!0,u.textContent="\u68C0\u67E5\u4E2D...";try{let p=await fetch("/api/snapshot/refresh",{method:"POST"}),g=await p.json();if(!p.ok){j(g.error||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25",3500);return}m.lhbRangeData=null,await Promise.all([hd(),Bi(!0)]),Nn(),j(g.updated?`\u5DF2\u540C\u6B65\u6700\u65B0\u6570\u636E\uFF1A${g.reportDate}\uFF08${g.updatedAt||""}\uFF09`:`\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u6570\u636E\uFF1A${g.reportDate}\uFF08${g.updatedAt||""}\uFF09`,3500)}catch{j("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}finally{u.disabled=!1,u.textContent="\u68C0\u67E5\u6700\u65B0\u6570\u636E"}}),document.getElementById("note-mood")?.addEventListener("input",l=>{let u=document.getElementById("note-mood-val");u&&(u.textContent=l.target.value)}),document.getElementById("redeem-form")?.addEventListener("submit",async l=>{if(l.preventDefault(),!await kt())return;let u=document.getElementById("redeem-input").value.trim();try{let p={"Content-Type":"application/json",...await ed()},g=await fetch("/api/redeem",{method:"POST",headers:p,body:JSON.stringify({code:u})}),y=await g.json();if(!g.ok){j(y.error||"\u5151\u6362\u5931\u8D25",3500);return}m.profile=y.profile,j(`\u5151\u6362\u6210\u529F\uFF01\u5F53\u524D\u7B49\u7EA7\uFF1A${Di[y.profile.tier]?.label||y.profile.tier}`,3500),await Qg()}catch{j("\u7F51\u7EDC\u5F02\u5E38\uFF0C\u5151\u6362\u5931\u8D25",3500)}}),document.getElementById("note-form")?.addEventListener("submit",async l=>{if(l.preventDefault(),!!await kt())try{await nd({tradeDate:document.getElementById("note-date").value,discipline:document.getElementById("note-disc").value,title:document.getElementById("note-title").value,moodScore:Number(document.getElementById("note-mood").value),content:document.getElementById("note-content").value}),l.target.reset(),document.getElementById("note-date").value=t,document.getElementById("note-mood").value="60",document.getElementById("note-mood-val").textContent="60",j("\u590D\u76D8\u7B14\u8BB0\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{j("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),uy()}function ud(n,e,t){let s=new Blob([e],{type:t}),i=URL.createObjectURL(s),r=document.createElement("a");r.href=i,r.download=n,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function eo(){m.tab==="intraday"&&m.intradaySub==="sectors"&&m.sectorRadar?.available&&md(),m.tab==="fupan"&&m.fupanSub==="tianti"&&Oi("chart-height-fp","heightFp"),m.tab==="fupan"&&m.fupanSub==="mood"&&(ry(),Oi("chart-height-notes","heightNotes")),m.tab==="account"&&m.accountSub==="focus"&&Za()}function et(n){m.tab=n,document.querySelectorAll(".tab-panel").forEach(e=>e.classList.add("hidden")),document.getElementById(`tab-${n}`)?.classList.remove("hidden"),document.querySelectorAll("[data-tab]").forEach(e=>{e.classList.toggle("active",e.getAttribute("data-tab")===n)}),n==="intraday"?(Me(),m.intradaySub==="sectors"&&!m.sectorRadar&&!m.sectorRadarLoading?Dn():m.intradaySub==="abnormal"&&Zt()):n==="fupan"?ue():n==="news"?Ve():n==="account"&&(Is(),m.accountSub==="focus"?As():Ss()),setTimeout(eo,40)}function NI(){let n=new Map,e=(r,a,c,l,u={})=>{let p=String(r||"").trim(),g=String(a||"").trim();if(!p&&!g)return;let y=p||g;n.has(y)||n.set(y,{name:p||g,code:g,sector:c||"",tags:new Set,radar:null,hasKline:!1});let _=n.get(y);!_.code&&g&&(_.code=g),!_.sector&&c&&(_.sector=c),l&&_.tags.add(l),u.radar&&(_.radar=u.radar),u.hasKline&&(_.hasKline=!0)},t=m.snapshot||{},s=m.fupanla||{};(t.focus||[]).forEach(r=>e(r.name,r.code,r.sector_label||r.sector,"\u542BK\u7EBF",{hasKline:!0})),(s.ladder_stocks||t.mood?.tianti_stocks||[]).forEach(r=>e(r.name,r.symbol||r.code,r.plate_name||r.theme_name||r.sector,`${r.height||1}\u677F\u68AF\u961F`)),(s.drawdown?.items||[]).forEach(r=>e(r.name,r.symbol||r.code,r.plate,`\u56DE\u64A4${r.max_drawdown_pct}%`)),(s.lhb?.items||[]).forEach(r=>e(r.name,r.symbol||r.code,"",r.net_amt>=0?"\u9F99\u864E\u51C0\u4E70":"\u9F99\u864E\u51C0\u5356")),(t.strategy?.abnormal_radar||[]).forEach(r=>e(r.name,r.code,r.sector,r.risk_level==="danger"?"\u5F02\u52A8\u5371\u9669":r.risk_level==="warning"?"\u5F02\u52A8\u8B66\u6212":"\u5F02\u52A8\u96F7\u8FBE",{radar:r})),(t.strategy?.conditional_execution_plan?.rows||[]).forEach(r=>e(r.name,r.code,r.plate_name||r.sector,r.marker?`\u6267\u884C:${r.marker}`:"\u6761\u4EF6\u8BA1\u5212"));let i=t.crowding?.monitor_tracks||{};return(i.space_dragons||[]).forEach(r=>e(r.name,r.code,r.sector,"\u7A7A\u95F4\u9F99")),(i.trend_cores||[]).forEach(r=>e(r.name,r.code,r.sector,"\u5BB9\u91CF\u4E2D\u519B")),(i.broken_recovery||[]).forEach(r=>e(r.name,r.code,r.sector,"\u65AD\u677F\u6838\u5FC3")),(m.watchlist||[]).forEach(r=>e(r.name,r.code,r.sector,"\u6211\u7684\u89C2\u5BDF\u6C60")),[...n.values()].map(r=>({...r,tags:[...r.tags]}))}function hy(n=""){let e=document.getElementById("search-results");if(!e)return;let t=String(n||"").trim().toLowerCase(),s=NI(),i=t?s.filter(r=>r.name.toLowerCase().includes(t)||r.code.toLowerCase().includes(t)||r.sector.toLowerCase().includes(t)||r.tags.some(a=>a.toLowerCase().includes(t))):s.slice(0,12);if(!i.length){e.innerHTML=`<div class="muted" style="padding:14px;text-align:center;font-size:12px">\u672A\u627E\u5230\u5339\u914D\u300C${h(n)}\u300D\u7684\u6807\u7684</div>`;return}e.innerHTML=i.slice(0,24).map((r,a)=>`
    <div class="search-item">
      <div class="item-top" style="flex-wrap:wrap">
        <div>
          <strong>${h(r.name)}</strong>
          <span class="mono dim" style="margin-left:6px">${h(r.code)}</span>
          ${r.sector?`<span class="muted" style="margin-left:6px;font-size:11px">${h(r.sector)}</span>`:""}
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-sm" data-sr-kline="${a}">${r.hasKline?"\u770BK\u7EBF":"\u53BB\u89C2\u5BDF\u6C60"}</button>
          ${r.radar?`<button type="button" class="btn btn-primary btn-sm" data-sr-calc="${a}">\u586B\u901F\u7B97\u5668</button>`:""}
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:4px">
        ${r.tags.map(c=>`<span class="badge ${c.includes("\u5371\u9669")?"badge-up":c.includes("\u89C2\u5BDF\u6C60")?"badge-accent":c.includes("\u8B66\u6212")?"badge-warn":"badge-neutral"}">${h(c)}</span>`).join("")}
      </div>
    </div>`).join(""),e.querySelectorAll("[data-sr-kline]").forEach(r=>{r.addEventListener("click",()=>{let a=i[Number(r.getAttribute("data-sr-kline"))];Vi(),a&&Ln(a.name,a.code)})}),e.querySelectorAll("[data-sr-calc]").forEach(r=>{r.addEventListener("click",()=>{let a=i[Number(r.getAttribute("data-sr-calc"))];if(Vi(),a?.radar){let c=a.radar;m.calc={name:c.name,close:Number(c.latest_close)||10,ret10:Number(c.ret10)||0,ret30:Number(c.ret30)||0,limitPct:c.is_20cm?20:10},Zt(),m.intradaySub="abnormal",et("intraday"),j(`\u5DF2\u5C06 ${c.name} \u586B\u5165\u901F\u7B97\u5668`)}})})}function jg(){let n=document.getElementById("search-modal"),e=document.getElementById("search-input");!n||!e||(n.classList.remove("hidden"),e.value="",hy(""),setTimeout(()=>e.focus(),40))}function Vi(){document.getElementById("search-modal")?.classList.add("hidden")}async function DI(){Rg(m.theme),"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{}),document.getElementById("theme-toggle")?.addEventListener("click",()=>{Rg(m.theme==="dark"?"light":"dark")}),document.getElementById("search-open-btn")?.addEventListener("click",jg),document.getElementById("search-close-btn")?.addEventListener("click",Vi),document.getElementById("search-modal")?.addEventListener("click",a=>{a.target.id==="search-modal"&&Vi()}),document.getElementById("search-input")?.addEventListener("input",a=>{hy(a.target.value)}),document.getElementById("wl-edit-close-btn")?.addEventListener("click",Ni),document.getElementById("wl-edit-cancel-btn")?.addEventListener("click",Ni),document.getElementById("wl-edit-modal")?.addEventListener("click",a=>{a.target.id==="wl-edit-modal"&&Ni()}),document.getElementById("wl-edit-form")?.addEventListener("submit",async a=>{a.preventDefault();let c=document.getElementById("wl-edit-id").value;if(c)try{await td(c,{sector:document.getElementById("wl-edit-sector").value,positionPlan:document.getElementById("wl-edit-pos").value,status:document.getElementById("wl-edit-status").value,entryPlan:document.getElementById("wl-edit-entry").value,stopLoss:document.getElementById("wl-edit-stop").value,note:document.getElementById("wl-edit-note").value}),Ni(),j("\u89C2\u5BDF\u6C60\u9884\u6848\u5DF2\u66F4\u65B0\u5E76\u540C\u6B65\u4E91\u7AEF")}catch{j("\u4FDD\u5B58\u4FEE\u6539\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),document.getElementById("back-to-latest-btn")?.addEventListener("click",Wg),document.getElementById("lhb-modal-close")?.addEventListener("click",Ka),document.getElementById("lhb-modal-prev")?.addEventListener("click",()=>Mg(-1)),document.getElementById("lhb-modal-next")?.addEventListener("click",()=>Mg(1)),document.getElementById("lhb-detail-modal")?.addEventListener("click",a=>{a.target.id==="lhb-detail-modal"&&Ka()}),document.getElementById("plate-modal-close")?.addEventListener("click",Li),document.getElementById("plate-drill-modal")?.addEventListener("click",a=>{a.target.id==="plate-drill-modal"&&Li()}),document.addEventListener("keydown",a=>{(a.metaKey||a.ctrlKey)&&a.key.toLowerCase()==="k"?(a.preventDefault(),jg()):a.key==="Escape"&&(Vi(),Ni(),Ka(),Li())}),document.getElementById("auth-btn")?.addEventListener("click",async()=>{m.user?(m.accountSub="profile",et("account")):await Ts()}),document.querySelectorAll("[data-tab]").forEach(a=>{a.addEventListener("click",()=>et(a.getAttribute("data-tab")))}),window.addEventListener("resize",()=>{Object.values(m.charts).forEach(a=>{try{a.resize()}catch{}})}),wg(async a=>{m.user=a||null,oI(m.user),cd(),await Qg(),m.tab==="account"&&m.accountSub==="focus"&&vd()});let n=Cg(Hg),e=Cg(Gg),t=!1;(n||e)&&(e&&(m.fupanla=e),n&&(m.latestSnapshot=n,Ja(n,!1)),document.getElementById("loading-view")?.classList.add("hidden"),Nn(),et("intraday"),t=!0);let s=Dn().catch(()=>{}),i=hd().then(()=>{t?m.activeHistoryDate||(Zt(),As(),Ss(),m.tab==="intraday"&&Me(),m.tab==="fupan"&&ue(),m.tab==="news"&&Ve(),eo()):(document.getElementById("loading-view")?.classList.add("hidden"),Nn(),et("intraday"),t=!0)}).catch(a=>{if(!t){let c=document.getElementById("loading-view");c&&(c.innerHTML=`<p class="up">\u52A0\u8F7D\u884C\u60C5\u5FEB\u7167\u5931\u8D25\uFF1A${h(a?.message||"\u8BF7\u7A0D\u540E\u5237\u65B0")}</p>`)}}),r=Bi().then(()=>{m.fupanla&&(t?m.activeHistoryDate||(m.tab==="intraday"?Me():m.tab==="fupan"&&document.activeElement?.id!=="fp-reason-search"?ue():m.tab==="news"&&m.newsSub==="live"&&document.activeElement?.id!=="cls-feed-search"&&Ve()):(document.getElementById("loading-view")?.classList.add("hidden"),Nn(),et("intraday"),t=!0))}).catch(()=>{});t||await Promise.race([i,r,s]),TI()}window.addEventListener("DOMContentLoaded",DI);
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
