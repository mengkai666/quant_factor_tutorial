var mh=()=>{};var _h=function(n){let e=[],t=0;for(let s=0;s<n.length;s++){let i=n.charCodeAt(s);i<128?e[t++]=i:i<2048?(e[t++]=i>>6|192,e[t++]=i&63|128):(i&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(i=65536+((i&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=i>>18|240,e[t++]=i>>12&63|128,e[t++]=i>>6&63|128,e[t++]=i&63|128):(e[t++]=i>>12|224,e[t++]=i>>6&63|128,e[t++]=i&63|128)}return e},Ly=function(n){let e=[],t=0,s=0;for(;t<n.length;){let i=n[t++];if(i<128)e[s++]=String.fromCharCode(i);else if(i>191&&i<224){let r=n[t++];e[s++]=String.fromCharCode((i&31)<<6|r&63)}else if(i>239&&i<365){let r=n[t++],a=n[t++],c=n[t++],l=((i&7)<<18|(r&63)<<12|(a&63)<<6|c&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{let r=n[t++],a=n[t++];e[s++]=String.fromCharCode((i&15)<<12|(r&63)<<6|a&63)}}return e.join("")},vh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let i=0;i<n.length;i+=3){let r=n[i],a=i+1<n.length,c=a?n[i+1]:0,l=i+2<n.length,u=l?n[i+2]:0,p=r>>2,g=(r&3)<<4|c>>4,_=(c&15)<<2|u>>6,b=u&63;l||(b=64,a||(_=64)),s.push(t[p],t[g],t[_],t[b])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(_h(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Ly(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let i=0;i<n.length;){let r=t[n.charAt(i++)],c=i<n.length?t[n.charAt(i)]:0;++i;let u=i<n.length?t[n.charAt(i)]:64;++i;let g=i<n.length?t[n.charAt(i)]:64;if(++i,r==null||c==null||u==null||g==null)throw new Ao;let _=r<<2|c>>4;if(s.push(_),u!==64){let b=c<<4&240|u>>2;if(s.push(b),g!==64){let E=u<<6&192|g;s.push(E)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Ao=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Oy=function(n){let e=_h(n);return vh.encodeByteArray(e,!0)},Bs=function(n){return Oy(n).replace(/\./g,"")},rr=function(n){try{return vh.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function bh(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var Vy=()=>bh().__FIREBASE_DEFAULTS__,My=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Fy=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&rr(n[1]);return e&&JSON.parse(e)},ar=()=>{try{return mh()||Vy()||My()||Fy()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},xo=n=>{var e,t;return(t=(e=ar())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},wh=n=>{let e=xo(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]},ko=()=>{var n;return(n=ar())===null||n===void 0?void 0:n.config},Ro=n=>{var e;return(e=ar())===null||e===void 0?void 0:e[`_${n}`]};var ir=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}};function Ct(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function or(n){return(await fetch(n,{credentials:"include"})).ok}function Eh(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},s=e||"demo-project",i=n.iat||0,r=n.sub||n.user_id;if(!r)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let a=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:i,exp:i+3600,auth_time:i,sub:r,user_id:r,firebase:{sign_in_provider:"custom",identities:{}}},n);return[Bs(JSON.stringify(t)),Bs(JSON.stringify(a)),""].join(".")}var Us={};function Uy(){let n={prod:[],emulator:[]};for(let e of Object.keys(Us))Us[e]?n.emulator.push(e):n.prod.push(e);return n}function By(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var gh=!1;function cr(n,e){if(typeof window>"u"||typeof document>"u"||!Ct(window.location.host)||Us[n]===e||Us[n]||gh)return;Us[n]=e;function t(_){return`__firebase__banner__${_}`}let s="__firebase__banner",r=Uy().prod.length>0;function a(){let _=document.getElementById(s);_&&_.remove()}function c(_){_.style.display="flex",_.style.background="#7faaf0",_.style.position="fixed",_.style.bottom="5px",_.style.left="5px",_.style.padding=".5em",_.style.borderRadius="5px",_.style.alignItems="center"}function l(_,b){_.setAttribute("width","24"),_.setAttribute("id",b),_.setAttribute("height","24"),_.setAttribute("viewBox","0 0 24 24"),_.setAttribute("fill","none"),_.style.marginLeft="-6px"}function u(){let _=document.createElement("span");return _.style.cursor="pointer",_.style.marginLeft="16px",_.style.fontSize="24px",_.innerHTML=" &times;",_.onclick=()=>{gh=!0,a()},_}function p(_,b){_.setAttribute("id",b),_.innerText="Learn more",_.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",_.setAttribute("target","__blank"),_.style.paddingLeft="5px",_.style.textDecoration="underline"}function g(){let _=By(s),b=t("text"),E=document.getElementById(b)||document.createElement("span"),y=t("learnmore"),A=document.getElementById(y)||document.createElement("a"),P=t("preprendIcon"),N=document.getElementById(P)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(_.created){let L=_.element;c(L),p(A,y);let M=u();l(N,P),L.append(N,E,A,M),document.body.appendChild(L)}r?(E.innerText="Preview backend disconnected.",N.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(N.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,E.innerText="Preview backend running in this workspace."),E.setAttribute("id",b)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",g):g()}function _e(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Ih(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(_e())}function jy(){var n;let e=(n=ar())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function Th(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Ah(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function Sh(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function xh(){let n=_e();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}function kh(){return!jy()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function Po(){try{return typeof indexedDB=="object"}catch{return!1}}function Rh(){return new Promise((n,e)=>{try{let t=!0,s="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(s);i.onsuccess=()=>{i.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},i.onupgradeneeded=()=>{t=!1},i.onerror=()=>{var r;e(((r=i.error)===null||r===void 0?void 0:r.message)||"")}}catch(t){e(t)}})}var zy="FirebaseError",Ve=class n extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=zy,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,ft.prototype.create)}},ft=class{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){let s=t[0]||{},i=`${this.service}/${e}`,r=this.errors[e],a=r?qy(r,s):"Error",c=`${this.serviceName}: ${a} (${i}).`;return new Ve(i,c,s)}};function qy(n,e){return n.replace(Hy,(t,s)=>{let i=e[s];return i!=null?String(i):`<${s}?>`})}var Hy=/\{\$([^}]+)}/g;function Ph(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function et(n,e){if(n===e)return!0;let t=Object.keys(n),s=Object.keys(e);for(let i of t){if(!s.includes(i))return!1;let r=n[i],a=e[i];if(yh(r)&&yh(a)){if(!et(r,a))return!1}else if(r!==a)return!1}for(let i of s)if(!t.includes(i))return!1;return!0}function yh(n){return n!==null&&typeof n=="object"}function Fn(n){let e=[];for(let[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(i=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Un(n){let e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){let[i,r]=s.split("=");e[decodeURIComponent(i)]=decodeURIComponent(r)}}),e}function Bn(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function Ch(n,e){let t=new So(n,e);return t.subscribe.bind(t)}var So=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let i;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");Gy(e,["next","error","complete"])?i=e:i={next:e,error:t,complete:s},i.next===void 0&&(i.next=To),i.error===void 0&&(i.error=To),i.complete===void 0&&(i.complete=To);let r=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),r}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Gy(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function To(){}var RI=14400*1e3;function he(n){return n&&n._delegate?n._delegate:n}var je=class{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var sn="[DEFAULT]";var Co=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let s=new ir;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{let i=this.getOrInitializeService({instanceIdentifier:t});i&&s.resolve(i)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let s=this.normalizeInstanceIdentifier(e?.identifier),i=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(r){if(i)return null;throw r}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Ky(e))try{this.getOrInitializeService({instanceIdentifier:sn})}catch{}for(let[t,s]of this.instancesDeferred.entries()){let i=this.normalizeInstanceIdentifier(t);try{let r=this.getOrInitializeService({instanceIdentifier:i});s.resolve(r)}catch{}}}}clearInstance(e=sn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=sn){return this.instances.has(e)}getOptions(e=sn){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let i=this.getOrInitializeService({instanceIdentifier:s,options:t});for(let[r,a]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(r);s===c&&a.resolve(i)}return i}onInit(e,t){var s;let i=this.normalizeInstanceIdentifier(t),r=(s=this.onInitCallbacks.get(i))!==null&&s!==void 0?s:new Set;r.add(e),this.onInitCallbacks.set(i,r);let a=this.instances.get(i);return a&&e(a,i),()=>{r.delete(e)}}invokeOnInitCallbacks(e,t){let s=this.onInitCallbacks.get(t);if(s)for(let i of s)try{i(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:Wy(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=sn){return this.component?this.component.multipleInstances?e:sn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function Wy(n){return n===sn?void 0:n}function Ky(n){return n.instantiationMode==="EAGER"}var lr=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Co(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var Qy=[],ee;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ee||(ee={}));var Jy={debug:ee.DEBUG,verbose:ee.VERBOSE,info:ee.INFO,warn:ee.WARN,error:ee.ERROR,silent:ee.SILENT},Yy=ee.INFO,Xy={[ee.DEBUG]:"log",[ee.VERBOSE]:"log",[ee.INFO]:"info",[ee.WARN]:"warn",[ee.ERROR]:"error"},Zy=(n,e,...t)=>{if(e<n.logLevel)return;let s=new Date().toISOString(),i=Xy[e];if(i)console[i](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},$t=class{constructor(e){this.name=e,this._logLevel=Yy,this._logHandler=Zy,this._userLogHandler=null,Qy.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ee))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Jy[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ee.DEBUG,...e),this._logHandler(this,ee.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ee.VERBOSE,...e),this._logHandler(this,ee.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ee.INFO,...e),this._logHandler(this,ee.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ee.WARN,...e),this._logHandler(this,ee.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ee.ERROR,...e),this._logHandler(this,ee.ERROR,...e)}};var e_=(n,e)=>e.some(t=>n instanceof t),$h,Nh;function t_(){return $h||($h=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function n_(){return Nh||(Nh=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Dh=new WeakMap,No=new WeakMap,Lh=new WeakMap,$o=new WeakMap,Lo=new WeakMap;function s_(n){let e=new Promise((t,s)=>{let i=()=>{n.removeEventListener("success",r),n.removeEventListener("error",a)},r=()=>{t(tt(n.result)),i()},a=()=>{s(n.error),i()};n.addEventListener("success",r),n.addEventListener("error",a)});return e.then(t=>{t instanceof IDBCursor&&Dh.set(t,n)}).catch(()=>{}),Lo.set(e,n),e}function i_(n){if(No.has(n))return;let e=new Promise((t,s)=>{let i=()=>{n.removeEventListener("complete",r),n.removeEventListener("error",a),n.removeEventListener("abort",a)},r=()=>{t(),i()},a=()=>{s(n.error||new DOMException("AbortError","AbortError")),i()};n.addEventListener("complete",r),n.addEventListener("error",a),n.addEventListener("abort",a)});No.set(n,e)}var Do={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return No.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Lh.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return tt(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Oh(n){Do=n(Do)}function r_(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let s=n.call(ur(this),e,...t);return Lh.set(s,e.sort?e.sort():[e]),tt(s)}:n_().includes(n)?function(...e){return n.apply(ur(this),e),tt(Dh.get(this))}:function(...e){return tt(n.apply(ur(this),e))}}function a_(n){return typeof n=="function"?r_(n):(n instanceof IDBTransaction&&i_(n),e_(n,t_())?new Proxy(n,Do):n)}function tt(n){if(n instanceof IDBRequest)return s_(n);if($o.has(n))return $o.get(n);let e=a_(n);return e!==n&&($o.set(n,e),Lo.set(e,n)),e}var ur=n=>Lo.get(n);function Mh(n,e,{blocked:t,upgrade:s,blocking:i,terminated:r}={}){let a=indexedDB.open(n,e),c=tt(a);return s&&a.addEventListener("upgradeneeded",l=>{s(tt(a.result),l.oldVersion,l.newVersion,tt(a.transaction),l)}),t&&a.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{r&&l.addEventListener("close",()=>r()),i&&l.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),c}var o_=["get","getKey","getAll","getAllKeys","count"],c_=["put","add","delete","clear"],Oo=new Map;function Vh(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Oo.get(e))return Oo.get(e);let t=e.replace(/FromIndex$/,""),s=e!==t,i=c_.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(i||o_.includes(t)))return;let r=async function(a,...c){let l=this.transaction(a,i?"readwrite":"readonly"),u=l.store;return s&&(u=u.index(c.shift())),(await Promise.all([u[t](...c),i&&l.done]))[0]};return Oo.set(e,r),r}Oh(n=>({...n,get:(e,t,s)=>Vh(e,t)||n.get(e,t,s),has:(e,t)=>!!Vh(e,t)||n.has(e,t)}));var Mo=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(l_(t)){let s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}};function l_(n){let e=n.getComponent();return e?.type==="VERSION"}var Fo="@firebase/app",Fh="0.13.2";var mt=new $t("@firebase/app"),u_="@firebase/app-compat",d_="@firebase/analytics-compat",h_="@firebase/analytics",p_="@firebase/app-check-compat",f_="@firebase/app-check",m_="@firebase/auth",g_="@firebase/auth-compat",y_="@firebase/database",__="@firebase/data-connect",v_="@firebase/database-compat",b_="@firebase/functions",w_="@firebase/functions-compat",E_="@firebase/installations",I_="@firebase/installations-compat",T_="@firebase/messaging",A_="@firebase/messaging-compat",S_="@firebase/performance",x_="@firebase/performance-compat",k_="@firebase/remote-config",R_="@firebase/remote-config-compat",P_="@firebase/storage",C_="@firebase/storage-compat",$_="@firebase/firestore",N_="@firebase/ai",D_="@firebase/firestore-compat",L_="firebase",O_="11.10.0";var Uo="[DEFAULT]",V_={[Fo]:"fire-core",[u_]:"fire-core-compat",[h_]:"fire-analytics",[d_]:"fire-analytics-compat",[f_]:"fire-app-check",[p_]:"fire-app-check-compat",[m_]:"fire-auth",[g_]:"fire-auth-compat",[y_]:"fire-rtdb",[__]:"fire-data-connect",[v_]:"fire-rtdb-compat",[b_]:"fire-fn",[w_]:"fire-fn-compat",[E_]:"fire-iid",[I_]:"fire-iid-compat",[T_]:"fire-fcm",[A_]:"fire-fcm-compat",[S_]:"fire-perf",[x_]:"fire-perf-compat",[k_]:"fire-rc",[R_]:"fire-rc-compat",[P_]:"fire-gcs",[C_]:"fire-gcs-compat",[$_]:"fire-fst",[D_]:"fire-fst-compat",[N_]:"fire-vertex","fire-js":"fire-js",[L_]:"fire-js-all"};var dr=new Map,M_=new Map,Bo=new Map;function Uh(n,e){try{n.container.addComponent(e)}catch(t){mt.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function Dt(n){let e=n.name;if(Bo.has(e))return mt.debug(`There were multiple attempts to register component ${e}.`),!1;Bo.set(e,n);for(let t of dr.values())Uh(t,n);for(let t of M_.values())Uh(t,n);return!0}function zs(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Me(n){return n==null?!1:n.settings!==void 0}var F_={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Nt=new ft("app","Firebase",F_);var jo=class{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new je("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Nt.create("app-deleted",{appName:this._name})}};var Lt=O_;function Ho(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let s=Object.assign({name:Uo,automaticDataCollectionEnabled:!0},e),i=s.name;if(typeof i!="string"||!i)throw Nt.create("bad-app-name",{appName:String(i)});if(t||(t=ko()),!t)throw Nt.create("no-options");let r=dr.get(i);if(r){if(et(t,r.options)&&et(s,r.config))return r;throw Nt.create("duplicate-app",{appName:i})}let a=new lr(i);for(let l of Bo.values())a.addComponent(l);let c=new jo(t,s,a);return dr.set(i,c),c}function hr(n=Uo){let e=dr.get(n);if(!e&&n===Uo&&ko())return Ho();if(!e)throw Nt.create("no-app",{appName:n});return e}function Qe(n,e,t){var s;let i=(s=V_[n])!==null&&s!==void 0?s:n;t&&(i+=`-${t}`);let r=i.match(/\s|\//),a=e.match(/\s|\//);if(r||a){let c=[`Unable to register library "${i}" with version "${e}":`];r&&c.push(`library name "${i}" contains illegal characters (whitespace or "/")`),r&&a&&c.push("and"),a&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),mt.warn(c.join(" "));return}Dt(new je(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}var U_="firebase-heartbeat-database",B_=1,js="firebase-heartbeat-store",Vo=null;function qh(){return Vo||(Vo=Mh(U_,B_,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(js)}catch(t){console.warn(t)}}}}).catch(n=>{throw Nt.create("idb-open",{originalErrorMessage:n.message})})),Vo}async function j_(n){try{let t=(await qh()).transaction(js),s=await t.objectStore(js).get(Hh(n));return await t.done,s}catch(e){if(e instanceof Ve)mt.warn(e.message);else{let t=Nt.create("idb-get",{originalErrorMessage:e?.message});mt.warn(t.message)}}}async function Bh(n,e){try{let s=(await qh()).transaction(js,"readwrite");await s.objectStore(js).put(e,Hh(n)),await s.done}catch(t){if(t instanceof Ve)mt.warn(t.message);else{let s=Nt.create("idb-set",{originalErrorMessage:t?.message});mt.warn(s.message)}}}function Hh(n){return`${n.name}!${n.options.appId}`}var z_=1024,q_=30,zo=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new qo(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{let i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),r=jh();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===r||this._heartbeatsCache.heartbeats.some(a=>a.date===r))return;if(this._heartbeatsCache.heartbeats.push({date:r,agent:i}),this._heartbeatsCache.heartbeats.length>q_){let a=G_(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(a,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){mt.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=jh(),{heartbeatsToSend:s,unsentEntries:i}=H_(this._heartbeatsCache.heartbeats),r=Bs(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),r}catch(t){return mt.warn(t),""}}};function jh(){return new Date().toISOString().substring(0,10)}function H_(n,e=z_){let t=[],s=n.slice();for(let i of n){let r=t.find(a=>a.agent===i.agent);if(r){if(r.dates.push(i.date),zh(t)>e){r.dates.pop();break}}else if(t.push({agent:i.agent,dates:[i.date]}),zh(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}var qo=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Po()?Rh().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await j_(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Bh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let i=await this.read();return Bh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}};function zh(n){return Bs(JSON.stringify({version:2,heartbeats:n})).length}function G_(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}function W_(n){Dt(new je("platform-logger",e=>new Mo(e),"PRIVATE")),Dt(new je("heartbeat",e=>new zo(e),"PRIVATE")),Qe(Fo,Fh,n),Qe(Fo,Fh,"esm2017"),Qe("fire-js","")}W_("");var K_="firebase",Q_="11.10.0";Qe(K_,Q_,"app");function pr(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,s=Object.getOwnPropertySymbols(n);i<s.length;i++)e.indexOf(s[i])<0&&Object.prototype.propertyIsEnumerable.call(n,s[i])&&(t[s[i]]=n[s[i]]);return t}function up(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var dp=up,hp=new ft("auth","Firebase",up());var br=new $t("@firebase/auth");function J_(n,...e){br.logLevel<=ee.WARN&&br.warn(`Auth (${Lt}): ${n}`,...e)}function mr(n,...e){br.logLevel<=ee.ERROR&&br.error(`Auth (${Lt}): ${n}`,...e)}function ze(n,...e){throw gc(n,...e)}function Je(n,...e){return gc(n,...e)}function mc(n,e,t){let s=Object.assign(Object.assign({},dp()),{[e]:t});return new ft("auth","Firebase",s).create(e,{appName:n.name})}function rn(n){return mc(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Y_(n,e,t){let s=t;if(!(e instanceof s))throw s.name!==e.constructor.name&&ze(n,"argument-error"),mc(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function gc(n,...e){if(typeof n!="string"){let t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return hp.create(n,...e)}function z(n,e,...t){if(!n)throw gc(e,...t)}function nt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw mr(e),new Error(e)}function yt(n,e){n||nt(e)}function Yo(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function X_(){return Gh()==="http:"||Gh()==="https:"}function Gh(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function Z_(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(X_()||Ah()||"connection"in navigator)?navigator.onLine:!0}function ev(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var an=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,yt(t>e,"Short delay should be less than long delay!"),this.isMobile=Ih()||Sh()}get(){return Z_()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function yc(n,e){yt(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var wr=class{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;nt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;nt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;nt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var tv={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var nv=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],sv=new an(3e4,6e4);function ve(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function ke(n,e,t,s,i={}){return pp(n,i,async()=>{let r={},a={};s&&(e==="GET"?a=s:r={body:JSON.stringify(s)});let c=Fn(Object.assign({key:n.config.apiKey},a)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);let u=Object.assign({method:e,headers:l},r);return Th()||(u.referrerPolicy="no-referrer"),n.emulatorConfig&&Ct(n.emulatorConfig.host)&&(u.credentials="include"),wr.fetch()(await fp(n,n.config.apiHost,t,c),u)})}async function pp(n,e,t){n._canInitEmulator=!1;let s=Object.assign(Object.assign({},tv),e);try{let i=new Xo(n),r=await Promise.race([t(),i.promise]);i.clearNetworkTimeout();let a=await r.json();if("needConfirmation"in a)throw Hs(n,"account-exists-with-different-credential",a);if(r.ok&&!("errorMessage"in a))return a;{let c=r.ok?a.errorMessage:a.error.message,[l,u]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Hs(n,"credential-already-in-use",a);if(l==="EMAIL_EXISTS")throw Hs(n,"email-already-in-use",a);if(l==="USER_DISABLED")throw Hs(n,"user-disabled",a);let p=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw mc(n,p,u);ze(n,p)}}catch(i){if(i instanceof Ve)throw i;ze(n,"network-request-failed",{message:String(i)})}}async function hn(n,e,t,s,i={}){let r=await ke(n,e,t,s,i);return"mfaPendingCredential"in r&&ze(n,"multi-factor-auth-required",{_serverResponse:r}),r}async function fp(n,e,t,s){let i=`${e}${t}?${s}`,r=n,a=r.config.emulator?yc(n.config,i):`${n.config.apiScheme}://${i}`;return nv.includes(t)&&(await r._persistenceManagerAvailable,r._getPersistenceType()==="COOKIE")?r._getPersistence()._getFinalTarget(a).toString():a}function iv(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Xo=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(Je(this.auth,"network-request-failed")),sv.get())})}};function Hs(n,e,t){let s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);let i=Je(n,e,s);return i.customData._tokenResponse=t,i}function Wh(n){return n!==void 0&&n.enterprise!==void 0}var Er=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return iv(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function mp(n,e){return ke(n,"GET","/v2/recaptchaConfig",ve(n,e))}async function rv(n,e){return ke(n,"POST","/v1/accounts:delete",e)}async function Ir(n,e){return ke(n,"POST","/v1/accounts:lookup",e)}function Gs(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function gp(n,e=!1){let t=he(n),s=await t.getIdToken(e),i=_c(s);z(i&&i.exp&&i.auth_time&&i.iat,t.auth,"internal-error");let r=typeof i.firebase=="object"?i.firebase:void 0,a=r?.sign_in_provider;return{claims:i,token:s,authTime:Gs(Go(i.auth_time)),issuedAtTime:Gs(Go(i.iat)),expirationTime:Gs(Go(i.exp)),signInProvider:a||null,signInSecondFactor:r?.sign_in_second_factor||null}}function Go(n){return Number(n)*1e3}function _c(n){let[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return mr("JWT malformed, contained fewer than 3 sections"),null;try{let i=rr(t);return i?JSON.parse(i):(mr("Failed to decode base64 JWT payload"),null)}catch(i){return mr("Caught error parsing JWT payload as JSON",i?.toString()),null}}function Kh(n){let e=_c(n);return z(e,"internal-error"),z(typeof e.exp<"u","internal-error"),z(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function Js(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof Ve&&av(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function av({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var Zo=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;let i=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var Ys=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Gs(this.lastLoginAt),this.creationTime=Gs(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function Tr(n){var e;let t=n.auth,s=await n.getIdToken(),i=await Js(n,Ir(t,{idToken:s}));z(i?.users.length,t,"internal-error");let r=i.users[0];n._notifyReloadListener(r);let a=!((e=r.providerUserInfo)===null||e===void 0)&&e.length?_p(r.providerUserInfo):[],c=ov(n.providerData,a),l=n.isAnonymous,u=!(n.email&&r.passwordHash)&&!c?.length,p=l?u:!1,g={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:c,metadata:new Ys(r.createdAt,r.lastLoginAt),isAnonymous:p};Object.assign(n,g)}async function yp(n){let e=he(n);await Tr(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function ov(n,e){return[...n.filter(s=>!e.some(i=>i.providerId===s.providerId)),...e]}function _p(n){return n.map(e=>{var{providerId:t}=e,s=pr(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}async function cv(n,e){let t=await pp(n,{},async()=>{let s=Fn({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:r}=n.config,a=await fp(n,i,"/v1/token",`key=${r}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let l={method:"POST",headers:c,body:s};return n.emulatorConfig&&Ct(n.emulatorConfig.host)&&(l.credentials="include"),wr.fetch()(a,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function lv(n,e){return ke(n,"POST","/v2/accounts:revokeToken",ve(n,e))}var Ws=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){z(e.idToken,"internal-error"),z(typeof e.idToken<"u","internal-error"),z(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Kh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){z(e.length!==0,"internal-error");let t=Kh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(z(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:s,refreshToken:i,expiresIn:r}=await cv(e,t);this.updateTokensAndExpiration(s,i,Number(r))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){let{refreshToken:s,accessToken:i,expirationTime:r}=t,a=new n;return s&&(z(typeof s=="string","internal-error",{appName:e}),a.refreshToken=s),i&&(z(typeof i=="string","internal-error",{appName:e}),a.accessToken=i),r&&(z(typeof r=="number","internal-error",{appName:e}),a.expirationTime=r),a}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return nt("not implemented")}};function Ot(n,e){z(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Vt=class n{constructor(e){var{uid:t,auth:s,stsTokenManager:i}=e,r=pr(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Zo(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=r.displayName||null,this.email=r.email||null,this.emailVerified=r.emailVerified||!1,this.phoneNumber=r.phoneNumber||null,this.photoURL=r.photoURL||null,this.isAnonymous=r.isAnonymous||!1,this.tenantId=r.tenantId||null,this.providerData=r.providerData?[...r.providerData]:[],this.metadata=new Ys(r.createdAt||void 0,r.lastLoginAt||void 0)}async getIdToken(e){let t=await Js(this,this.stsTokenManager.getToken(this.auth,e));return z(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return gp(this,e)}reload(){return yp(this)}_assign(e){this!==e&&(z(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){z(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await Tr(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Me(this.auth.app))return Promise.reject(rn(this.auth));let e=await this.getIdToken();return await Js(this,rv(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,i,r,a,c,l,u,p;let g=(s=t.displayName)!==null&&s!==void 0?s:void 0,_=(i=t.email)!==null&&i!==void 0?i:void 0,b=(r=t.phoneNumber)!==null&&r!==void 0?r:void 0,E=(a=t.photoURL)!==null&&a!==void 0?a:void 0,y=(c=t.tenantId)!==null&&c!==void 0?c:void 0,A=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,P=(u=t.createdAt)!==null&&u!==void 0?u:void 0,N=(p=t.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:L,emailVerified:M,isAnonymous:Q,providerData:H,stsTokenManager:S}=t;z(L&&S,e,"internal-error");let w=Ws.fromJSON(this.name,S);z(typeof L=="string",e,"internal-error"),Ot(g,e.name),Ot(_,e.name),z(typeof M=="boolean",e,"internal-error"),z(typeof Q=="boolean",e,"internal-error"),Ot(b,e.name),Ot(E,e.name),Ot(y,e.name),Ot(A,e.name),Ot(P,e.name),Ot(N,e.name);let I=new n({uid:L,auth:e,email:_,emailVerified:M,displayName:g,isAnonymous:Q,photoURL:E,phoneNumber:b,tenantId:y,stsTokenManager:w,createdAt:P,lastLoginAt:N});return H&&Array.isArray(H)&&(I.providerData=H.map(x=>Object.assign({},x))),A&&(I._redirectEventId=A),I}static async _fromIdTokenResponse(e,t,s=!1){let i=new Ws;i.updateFromServerResponse(t);let r=new n({uid:t.localId,auth:e,stsTokenManager:i,isAnonymous:s});return await Tr(r),r}static async _fromGetAccountInfoResponse(e,t,s){let i=t.users[0];z(i.localId!==void 0,"internal-error");let r=i.providerUserInfo!==void 0?_p(i.providerUserInfo):[],a=!(i.email&&i.passwordHash)&&!r?.length,c=new Ws;c.updateFromIdToken(s);let l=new n({uid:i.localId,auth:e,stsTokenManager:c,isAnonymous:a}),u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:r,metadata:new Ys(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!r?.length};return Object.assign(l,u),l}};var Qh=new Map;function gt(n){yt(n instanceof Function,"Expected a class definition");let e=Qh.get(n);return e?(yt(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,Qh.set(n,e),e)}var Ar=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};Ar.type="NONE";var ec=Ar;function gr(n,e,t){return`firebase:${n}:${e}:${t}`}var Sr=class n{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;let{config:i,name:r}=this.auth;this.fullUserKey=gr(this.userKey,i.apiKey,r),this.fullPersistenceKey=gr("persistence",i.apiKey,r),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Ir(this.auth,{idToken:e}).catch(()=>{});return t?Vt._fromGetAccountInfoResponse(this.auth,t,e):null}return Vt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new n(gt(ec),e,s);let i=(await Promise.all(t.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u),r=i[0]||gt(ec),a=gr(s,e.config.apiKey,e.name),c=null;for(let u of t)try{let p=await u._get(a);if(p){let g;if(typeof p=="string"){let _=await Ir(e,{idToken:p}).catch(()=>{});if(!_)break;g=await Vt._fromGetAccountInfoResponse(e,_,p)}else g=Vt._fromJSON(e,p);u!==r&&(c=g),r=u;break}}catch{}let l=i.filter(u=>u._shouldAllowMigration);return!r._shouldAllowMigration||!l.length?new n(r,e,s):(r=l[0],c&&await r._set(a,c.toJSON()),await Promise.all(t.map(async u=>{if(u!==r)try{await u._remove(a)}catch{}})),new n(r,e,s))}};function Jh(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Ep(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(vp(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Tp(e))return"Blackberry";if(Ap(e))return"Webos";if(bp(e))return"Safari";if((e.includes("chrome/")||wp(e))&&!e.includes("edge/"))return"Chrome";if(Ip(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if(s?.length===2)return s[1]}return"Other"}function vp(n=_e()){return/firefox\//i.test(n)}function bp(n=_e()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function wp(n=_e()){return/crios\//i.test(n)}function Ep(n=_e()){return/iemobile/i.test(n)}function Ip(n=_e()){return/android/i.test(n)}function Tp(n=_e()){return/blackberry/i.test(n)}function Ap(n=_e()){return/webos/i.test(n)}function vc(n=_e()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function uv(n=_e()){var e;return vc(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function dv(){return xh()&&document.documentMode===10}function Sp(n=_e()){return vc(n)||Ip(n)||Ap(n)||Tp(n)||/windows phone/i.test(n)||Ep(n)}function xp(n,e=[]){let t;switch(n){case"Browser":t=Jh(_e());break;case"Worker":t=`${Jh(_e())}-${n}`;break;default:t=n}let s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Lt}/${s}`}var tc=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let s=r=>new Promise((a,c)=>{try{let l=e(r);a(l)}catch(l){c(l)}});s.onAbort=t,this.queue.push(s);let i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(let i of t)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}};async function hv(n,e={}){return ke(n,"GET","/v2/passwordPolicy",ve(n,e))}var pv=6,nc=class{constructor(e){var t,s,i,r;let a=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=a.minPasswordLength)!==null&&t!==void 0?t:pv,a.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=a.maxPasswordLength),a.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=a.containsLowercaseCharacter),a.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=a.containsUppercaseCharacter),a.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=a.containsNumericCharacter),a.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=a.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(r=e.forceUpgradeOnSignin)!==null&&r!==void 0?r:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,i,r,a,c;let l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(s=l.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsLowercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(r=l.containsUppercaseLetter)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(a=l.containsNumericCharacter)!==null&&a!==void 0?a:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){let s=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),i&&(t.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let i=0;i<e.length;i++)s=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,i,r){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=r))}};var sc=class{constructor(e,t,s,i){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new xr(this),this.idTokenSubscription=new xr(this),this.beforeStateQueue=new tc(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=hp,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise(r=>this._resolvePersistenceManagerAvailable=r)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=gt(t)),this._initializationPromise=this.queue(async()=>{var s,i,r;if(!this._deleted&&(this.persistenceManager=await Sr.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((i=this._popupRedirectResolver)===null||i===void 0)&&i._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((r=this.currentUser)===null||r===void 0?void 0:r.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Ir(this,{idToken:e}),s=await Vt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Me(this.app)){let a=this.app.settings.authIdToken;return a?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(a).then(c,c))}):this.directlySetCurrentUser(null)}let s=await this.assertedPersistence.getCurrentUser(),i=s,r=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let a=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=i?._redirectEventId,l=await this.tryRedirectSignIn(e);(!a||a===c)&&l?.user&&(i=l.user,r=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(r)try{await this.beforeStateQueue.runMiddleware(i)}catch(a){i=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(a))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return z(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Tr(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=ev()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Me(this.app))return Promise.reject(rn(this));let t=e?he(e):null;return t&&z(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&z(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Me(this.app)?Promise.reject(rn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Me(this.app)?Promise.reject(rn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(gt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await hv(this),t=new nc(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new ft("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await lv(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&gt(e)||this._popupRedirectResolver;z(t,this,"argument-error"),this.redirectPersistenceManager=await Sr.create(this,[gt(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,i){if(this._deleted)return()=>{};let r=typeof t=="function"?t:t.next.bind(t),a=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(z(c,this,"internal-error"),c.then(()=>{a||r(this.currentUser)}),typeof t=="function"){let l=e.addObserver(t,s,i);return()=>{a=!0,l()}}else{let l=e.addObserver(t);return()=>{a=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return z(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=xp(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);let i=await this._getAppCheckToken();return i&&(t["X-Firebase-AppCheck"]=i),t}async _getAppCheckToken(){var e;if(Me(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&J_(`Error while retrieving App Check token: ${t.error}`),t?.token}};function pn(n){return he(n)}var xr=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=Ch(t=>this.observer=t)}get next(){return z(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Hr={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function fv(n){Hr=n}function kp(n){return Hr.loadJS(n)}function mv(){return Hr.recaptchaEnterpriseScript}function gv(){return Hr.gapiScript}function Rp(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var ic=class{constructor(){this.enterprise=new rc}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},rc=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var yv="recaptcha-enterprise",Ks="NO_RECAPTCHA",kr=class{constructor(e){this.type=yv,this.auth=pn(e)}async verify(e="verify",t=!1){async function s(r){if(!t){if(r.tenantId==null&&r._agentRecaptchaConfig!=null)return r._agentRecaptchaConfig.siteKey;if(r.tenantId!=null&&r._tenantRecaptchaConfigs[r.tenantId]!==void 0)return r._tenantRecaptchaConfigs[r.tenantId].siteKey}return new Promise(async(a,c)=>{mp(r,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let u=new Er(l);return r.tenantId==null?r._agentRecaptchaConfig=u:r._tenantRecaptchaConfigs[r.tenantId]=u,a(u.siteKey)}}).catch(l=>{c(l)})})}function i(r,a,c){let l=window.grecaptcha;Wh(l)?l.enterprise.ready(()=>{l.enterprise.execute(r,{action:e}).then(u=>{a(u)}).catch(()=>{a(Ks)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new ic().execute("siteKey",{action:"verify"}):new Promise((r,a)=>{s(this.auth).then(c=>{if(!t&&Wh(window.grecaptcha))i(c,r,a);else{if(typeof window>"u"){a(new Error("RecaptchaVerifier is only supported in browser"));return}let l=mv();l.length!==0&&(l+=c),kp(l).then(()=>{i(c,r,a)}).catch(u=>{a(u)})}}).catch(c=>{a(c)})})}};async function qs(n,e,t,s=!1,i=!1){let r=new kr(n),a;if(i)a=Ks;else try{a=await r.verify(t)}catch{a=await r.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let l=c.phoneEnrollmentInfo.phoneNumber,u=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:u,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:a,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return s?Object.assign(c,{captchaResp:a}):Object.assign(c,{captchaResponse:a}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Qs(n,e,t,s,i){var r,a;if(i==="EMAIL_PASSWORD_PROVIDER")if(!((r=n._getRecaptchaConfig())===null||r===void 0)&&r.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await qs(n,e,t,t==="getOobCode");return s(n,c)}else return s(n,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let l=await qs(n,e,t,t==="getOobCode");return s(n,l)}else return Promise.reject(c)});else if(i==="PHONE_PROVIDER")if(!((a=n._getRecaptchaConfig())===null||a===void 0)&&a.isProviderEnabled("PHONE_PROVIDER")){let c=await qs(n,e,t);return s(n,c).catch(async l=>{var u;if(((u=n._getRecaptchaConfig())===null||u===void 0?void 0:u.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(l.code==="auth/missing-recaptcha-token"||l.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let p=await qs(n,e,t,!1,!0);return s(n,p)}return Promise.reject(l)})}else{let c=await qs(n,e,t,!1,!0);return s(n,c)}else return Promise.reject(i+" provider is not supported.")}async function _v(n){let e=pn(n),t=await mp(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),s=new Er(t);e.tenantId==null?e._agentRecaptchaConfig=s:e._tenantRecaptchaConfigs[e.tenantId]=s,s.isAnyProviderEnabled()&&new kr(e).verify()}function Pp(n,e){let t=zs(n,"auth");if(t.isInitialized()){let i=t.getImmediate(),r=t.getOptions();if(et(r,e??{}))return i;ze(i,"already-initialized")}return t.initialize({options:e})}function vv(n,e){let t=e?.persistence||[],s=(Array.isArray(t)?t:[t]).map(gt);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e?.popupRedirectResolver)}function Cp(n,e,t){let s=pn(n);z(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");let i=!!t?.disableWarnings,r=$p(e),{host:a,port:c}=bv(e),l=c===null?"":`:${c}`,u={url:`${r}//${a}${l}/`},p=Object.freeze({host:a,port:c,protocol:r.replace(":",""),options:Object.freeze({disableWarnings:i})});if(!s._canInitEmulator){z(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),z(et(u,s.config.emulator)&&et(p,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=u,s.emulatorConfig=p,s.settings.appVerificationDisabledForTesting=!0,Ct(a)?(or(`${r}//${a}${l}`),cr("Auth",!0)):i||wv()}function $p(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function bv(n){let e=$p(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let s=t[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(s);if(i){let r=i[1];return{host:r,port:Yh(s.substr(r.length+1))}}else{let[r,a]=s.split(":");return{host:r,port:Yh(a)}}}function Yh(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function wv(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var on=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return nt("not implemented")}_getIdTokenResponse(e){return nt("not implemented")}_linkToIdToken(e,t){return nt("not implemented")}_getReauthenticationResolver(e){return nt("not implemented")}};async function Ev(n,e){return ke(n,"POST","/v1/accounts:signUp",e)}async function Iv(n,e){return hn(n,"POST","/v1/accounts:signInWithPassword",ve(n,e))}async function Tv(n,e){return hn(n,"POST","/v1/accounts:signInWithEmailLink",ve(n,e))}async function Av(n,e){return hn(n,"POST","/v1/accounts:signInWithEmailLink",ve(n,e))}var Xs=class n extends on{constructor(e,t,s,i=null){super("password",s),this._email=e,this._password=t,this._tenantId=i}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new n(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Qs(e,t,"signInWithPassword",Iv,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Tv(e,{email:this._email,oobCode:this._password});default:ze(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Qs(e,s,"signUpPassword",Ev,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return Av(e,{idToken:t,email:this._email,oobCode:this._password});default:ze(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function jn(n,e){return hn(n,"POST","/v1/accounts:signInWithIdp",ve(n,e))}var Sv="http://localhost",cn=class n extends on{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):ze("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:i}=t,r=pr(t,["providerId","signInMethod"]);if(!s||!i)return null;let a=new n(s,i);return a.idToken=r.idToken||void 0,a.accessToken=r.accessToken||void 0,a.secret=r.secret,a.nonce=r.nonce,a.pendingToken=r.pendingToken||null,a}_getIdTokenResponse(e){let t=this.buildRequest();return jn(e,t)}_linkToIdToken(e,t){let s=this.buildRequest();return s.idToken=t,jn(e,s)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,jn(e,t)}buildRequest(){let e={requestUri:Sv,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Fn(t)}return e}};async function Xh(n,e){return ke(n,"POST","/v1/accounts:sendVerificationCode",ve(n,e))}async function xv(n,e){return hn(n,"POST","/v1/accounts:signInWithPhoneNumber",ve(n,e))}async function kv(n,e){let t=await hn(n,"POST","/v1/accounts:signInWithPhoneNumber",ve(n,e));if(t.temporaryProof)throw Hs(n,"account-exists-with-different-credential",t);return t}var Rv={USER_NOT_FOUND:"user-not-found"};async function Pv(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return hn(n,"POST","/v1/accounts:signInWithPhoneNumber",ve(n,t),Rv)}var Zs=class n extends on{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return xv(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return kv(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return Pv(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:s,verificationCode:i}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:s,code:i}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:s,phoneNumber:i,temporaryProof:r}=e;return!s&&!t&&!i&&!r?null:new n({verificationId:t,verificationCode:s,phoneNumber:i,temporaryProof:r})}};function Cv(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function $v(n){let e=Un(Bn(n)).link,t=e?Un(Bn(e)).deep_link_id:null,s=Un(Bn(n)).deep_link_id;return(s?Un(Bn(s)).link:null)||s||t||e||n}var Rr=class n{constructor(e){var t,s,i,r,a,c;let l=Un(Bn(e)),u=(t=l.apiKey)!==null&&t!==void 0?t:null,p=(s=l.oobCode)!==null&&s!==void 0?s:null,g=Cv((i=l.mode)!==null&&i!==void 0?i:null);z(u&&p&&g,"argument-error"),this.apiKey=u,this.operation=g,this.code=p,this.continueUrl=(r=l.continueUrl)!==null&&r!==void 0?r:null,this.languageCode=(a=l.lang)!==null&&a!==void 0?a:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=$v(e);try{return new n(t)}catch{return null}}};var zn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return Xs._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let s=Rr.parseLink(t);return z(s,"argument-error"),Xs._fromEmailAndCode(e,s.code,s.tenantId)}};zn.PROVIDER_ID="password";zn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";zn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var ei=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var ln=class extends ei{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var ti=class n extends ln{constructor(){super("facebook.com")}static credential(e){return cn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};ti.FACEBOOK_SIGN_IN_METHOD="facebook.com";ti.PROVIDER_ID="facebook.com";var un=class n extends ln{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return cn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return n.credential(t,s)}catch{return null}}};un.GOOGLE_SIGN_IN_METHOD="google.com";un.PROVIDER_ID="google.com";var ni=class n extends ln{constructor(){super("github.com")}static credential(e){return cn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};ni.GITHUB_SIGN_IN_METHOD="github.com";ni.PROVIDER_ID="github.com";var si=class n extends ln{constructor(){super("twitter.com")}static credential(e,t){return cn._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return n.credential(t,s)}catch{return null}}};si.TWITTER_SIGN_IN_METHOD="twitter.com";si.PROVIDER_ID="twitter.com";var ii=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,i=!1){let r=await Vt._fromIdTokenResponse(e,s,i),a=Zh(s);return new n({user:r,providerId:a,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);let i=Zh(s);return new n({user:e,providerId:i,_tokenResponse:s,operationType:t})}};function Zh(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var ac=class n extends Ve{constructor(e,t,s,i){var r;super(t.code,t.message),this.operationType=s,this.user=i,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(r=e.tenantId)!==null&&r!==void 0?r:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,i){return new n(e,t,s,i)}};function Np(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(r=>{throw r.code==="auth/multi-factor-auth-required"?ac._fromErrorAndOperation(n,r,e,s):r})}async function Nv(n,e,t=!1){let s=await Js(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return ii._forOperation(n,"link",s)}async function Dv(n,e,t=!1){let{auth:s}=n;if(Me(s.app))return Promise.reject(rn(s));let i="reauthenticate";try{let r=await Js(n,Np(s,i,e,n),t);z(r.idToken,s,"internal-error");let a=_c(r.idToken);z(a,s,"internal-error");let{sub:c}=a;return z(n.uid===c,s,"user-mismatch"),ii._forOperation(n,i,r)}catch(r){throw r?.code==="auth/user-not-found"&&ze(s,"user-mismatch"),r}}async function Lv(n,e,t=!1){if(Me(n.app))return Promise.reject(rn(n));let s="signIn",i=await Np(n,s,e),r=await ii._fromIdTokenResponse(n,s,i);return t||await n._updateCurrentUser(r.user),r}function Dp(n,e,t,s){return he(n).onIdTokenChanged(e,t,s)}function Lp(n,e,t){return he(n).beforeAuthStateChanged(e,t)}function bc(n,e,t,s){return he(n).onAuthStateChanged(e,t,s)}function wc(n){return he(n).signOut()}function ep(n,e){return ke(n,"POST","/v2/accounts/mfaEnrollment:start",ve(n,e))}function Ov(n,e){return ke(n,"POST","/v2/accounts/mfaEnrollment:finalize",ve(n,e))}function Vv(n,e){return ke(n,"POST","/v2/accounts/mfaEnrollment:start",ve(n,e))}function Mv(n,e){return ke(n,"POST","/v2/accounts/mfaEnrollment:finalize",ve(n,e))}var Pr="__sak";var Cr=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(Pr,"1"),this.storage.removeItem(Pr),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var Fv=1e3,Uv=10,$r=class extends Cr{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Sp(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let s=this.storage.getItem(t),i=this.localCache[t];s!==i&&e(t,i,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((a,c,l)=>{this.notifyListeners(a,l)});return}let s=e.key;t?this.detachListener():this.stopPolling();let i=()=>{let a=this.storage.getItem(s);!t&&this.localCache[s]===a||this.notifyListeners(s,a)},r=this.storage.getItem(s);dv()&&r!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Uv):i()}notifyListeners(e,t){this.localCache[e]=t;let s=this.listeners[e];if(s)for(let i of Array.from(s))i(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},Fv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};$r.type="LOCAL";var Op=$r;var Bv=1e3;function Wo(n){var e,t;let s=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),i=RegExp(`${s}=([^;]+)`);return(t=(e=document.cookie.match(i))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function Ko(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var oc=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=Ko(e);if(window.cookieStore){let s=await window.cookieStore.get(t);return s?.value}return Wo(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let s=Ko(e);document.cookie=`${s}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let s=Ko(e);if(window.cookieStore){let c=(u=>{let p=u.changed.find(_=>_.name===s);p&&t(p.value),u.deleted.find(_=>_.name===s)&&t(null)}),l=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,l),window.cookieStore.addEventListener("change",c)}let i=Wo(s),r=setInterval(()=>{let c=Wo(s);c!==i&&(t(c),i=c)},Bv),a=()=>clearInterval(r);this.listenerUnsubscribes.set(t,a)}_removeListener(e,t){let s=this.listenerUnsubscribes.get(t);s&&(s(),this.listenerUnsubscribes.delete(t))}};oc.type="COOKIE";var Nr=class extends Cr{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Nr.type="SESSION";var Ec=Nr;function jv(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Dr=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(i=>i.isListeningto(e));if(t)return t;let s=new n(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:s,eventType:i,data:r}=t.data,a=this.handlersMap[i];if(!a?.size)return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:i});let c=Array.from(a).map(async u=>u(t.origin,r)),l=await jv(c);t.ports[0].postMessage({status:"done",eventId:s,eventType:i,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Dr.receivers=[];function Ic(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}var cc=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){let i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let r,a;return new Promise((c,l)=>{let u=Ic("",20);i.port1.start();let p=setTimeout(()=>{l(new Error("unsupported_event"))},s);a={messageChannel:i,onMessage(g){let _=g;if(_.data.eventId===u)switch(_.data.status){case"ack":clearTimeout(p),r=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(r),c(_.data.response);break;default:clearTimeout(p),clearTimeout(r),l(new Error("invalid_response"));break}}},this.handlers.add(a),i.port1.addEventListener("message",a.onMessage),this.target.postMessage({eventType:e,eventId:u,data:t},[i.port2])}).finally(()=>{a&&this.removeMessageHandler(a)})}};function st(){return window}function zv(n){st().location.href=n}function Vp(){return typeof st().WorkerGlobalScope<"u"&&typeof st().importScripts=="function"}async function qv(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Hv(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Gv(){return Vp()?self:null}var Mp="firebaseLocalStorageDb",Wv=1,Lr="firebaseLocalStorage",Fp="fbase_key",dn=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Gr(n,e){return n.transaction([Lr],e?"readwrite":"readonly").objectStore(Lr)}function Kv(){let n=indexedDB.deleteDatabase(Mp);return new dn(n).toPromise()}function lc(){let n=indexedDB.open(Mp,Wv);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let s=n.result;try{s.createObjectStore(Lr,{keyPath:Fp})}catch(i){t(i)}}),n.addEventListener("success",async()=>{let s=n.result;s.objectStoreNames.contains(Lr)?e(s):(s.close(),await Kv(),e(await lc()))})})}async function tp(n,e,t){let s=Gr(n,!0).put({[Fp]:e,value:t});return new dn(s).toPromise()}async function Qv(n,e){let t=Gr(n,!1).get(e),s=await new dn(t).toPromise();return s===void 0?null:s.value}function np(n,e){let t=Gr(n,!0).delete(e);return new dn(t).toPromise()}var Jv=800,Yv=3,Or=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await lc(),this.db)}async _withRetries(e){let t=0;for(;;)try{let s=await this._openDb();return await e(s)}catch(s){if(t++>Yv)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Vp()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Dr._getInstance(Gv()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await qv(),!this.activeServiceWorker)return;this.sender=new cc(this.activeServiceWorker);let s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Hv()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await lc();return await tp(e,Pr,"1"),await np(e,Pr),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>tp(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(s=>Qv(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>np(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(i=>{let r=Gr(i,!1).getAll();return new dn(r).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],s=new Set;if(e.length!==0)for(let{fbase_key:i,value:r}of e)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(r)&&(this.notifyListeners(i,r),t.push(i));for(let i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),t.push(i));return t}notifyListeners(e,t){this.localCache[e]=t;let s=this.listeners[e];if(s)for(let i of Array.from(s))i(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Jv)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Or.type="LOCAL";var Up=Or;function sp(n,e){return ke(n,"POST","/v2/accounts/mfaSignIn:start",ve(n,e))}function Xv(n,e){return ke(n,"POST","/v2/accounts/mfaSignIn:finalize",ve(n,e))}function Zv(n,e){return ke(n,"POST","/v2/accounts/mfaSignIn:finalize",ve(n,e))}var s0=Rp("rcb"),i0=new an(3e4,6e4);var yr="recaptcha";async function eb(n,e,t){var s;if(!n._getRecaptchaConfig())try{await _v(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let i;if(typeof e=="string"?i={phoneNumber:e}:i=e,"session"in i){let r=i.session;if("phoneNumber"in i){z(r.type==="enroll",n,"internal-error");let a={idToken:r.credential,phoneEnrollmentInfo:{phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Qs(n,a,"mfaSmsEnrollment",async(p,g)=>{if(g.phoneEnrollmentInfo.captchaResponse===Ks){z(t?.type===yr,p,"argument-error");let _=await Qo(p,g,t);return ep(p,_)}return ep(p,g)},"PHONE_PROVIDER").catch(p=>Promise.reject(p))).phoneSessionInfo.sessionInfo}else{z(r.type==="signin",n,"internal-error");let a=((s=i.multiFactorHint)===null||s===void 0?void 0:s.uid)||i.multiFactorUid;z(a,n,"missing-multi-factor-info");let c={mfaPendingCredential:r.credential,mfaEnrollmentId:a,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Qs(n,c,"mfaSmsSignIn",async(g,_)=>{if(_.phoneSignInInfo.captchaResponse===Ks){z(t?.type===yr,g,"argument-error");let b=await Qo(g,_,t);return sp(g,b)}return sp(g,_)},"PHONE_PROVIDER").catch(g=>Promise.reject(g))).phoneResponseInfo.sessionInfo}}else{let r={phoneNumber:i.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Qs(n,r,"sendVerificationCode",async(u,p)=>{if(p.captchaResponse===Ks){z(t?.type===yr,u,"argument-error");let g=await Qo(u,p,t);return Xh(u,g)}return Xh(u,p)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function Qo(n,e,t){z(t.type===yr,n,"argument-error");let s=await t.verify();z(typeof s=="string",n,"argument-error");let i=Object.assign({},e);if("phoneEnrollmentInfo"in i){let r=i.phoneEnrollmentInfo.phoneNumber,a=i.phoneEnrollmentInfo.captchaResponse,c=i.phoneEnrollmentInfo.clientType,l=i.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(i,{phoneEnrollmentInfo:{phoneNumber:r,recaptchaToken:s,captchaResponse:a,clientType:c,recaptchaVersion:l}}),i}else if("phoneSignInInfo"in i){let r=i.phoneSignInInfo.captchaResponse,a=i.phoneSignInInfo.clientType,c=i.phoneSignInInfo.recaptchaVersion;return Object.assign(i,{phoneSignInInfo:{recaptchaToken:s,captchaResponse:r,clientType:a,recaptchaVersion:c}}),i}else return Object.assign(i,{recaptchaToken:s}),i}var ri=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=pn(e)}verifyPhoneNumber(e,t){return eb(this.auth,e,he(t))}static credential(e,t){return Zs._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:s}=e;return t&&s?Zs._fromTokenResponse(t,s):null}};ri.PROVIDER_ID="phone";ri.PHONE_SIGN_IN_METHOD="phone";function Bp(n,e){return e?gt(e):(z(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}var ai=class extends on{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return jn(e,this._buildIdpRequest())}_linkToIdToken(e,t){return jn(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return jn(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function tb(n){return Lv(n.auth,new ai(n),n.bypassAuthState)}function nb(n){let{auth:e,user:t}=n;return z(t,e,"internal-error"),Dv(t,new ai(n),n.bypassAuthState)}async function sb(n){let{auth:e,user:t}=n;return z(t,e,"internal-error"),Nv(t,new ai(n),n.bypassAuthState)}var Vr=class{constructor(e,t,s,i,r=!1){this.auth=e,this.resolver=s,this.user=i,this.bypassAuthState=r,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:s,postBody:i,tenantId:r,error:a,type:c}=e;if(a){this.reject(a);return}let l={auth:this.auth,requestUri:t,sessionId:s,tenantId:r||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return tb;case"linkViaPopup":case"linkViaRedirect":return sb;case"reauthViaPopup":case"reauthViaRedirect":return nb;default:ze(this.auth,"internal-error")}}resolve(e){yt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){yt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var ib=new an(2e3,1e4);async function Tc(n,e,t){if(Me(n.app))return Promise.reject(Je(n,"operation-not-supported-in-this-environment"));let s=pn(n);Y_(n,e,ei);let i=Bp(s,t);return new Mr(s,"signInViaPopup",e,i).executeNotNull()}var Mr=class n extends Vr{constructor(e,t,s,i,r){super(e,t,i,r),this.provider=s,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return z(e,this.auth,"internal-error"),e}async onExecution(){yt(this.filter.length===1,"Popup operations only handle one event");let e=Ic();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Je(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Je(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Je(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,ib.get())};e()}};Mr.currentPopupAction=null;var rb="pendingRedirect",_r=new Map,uc=class extends Vr{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=_r.get(this.auth._key());if(!e){try{let s=await ab(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}_r.set(this.auth._key(),e)}return this.bypassAuthState||_r.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function ab(n,e){let t=lb(e),s=cb(n);if(!await s._isAvailable())return!1;let i=await s._get(t)==="true";return await s._remove(t),i}function ob(n,e){_r.set(n._key(),e)}function cb(n){return gt(n._redirectPersistence)}function lb(n){return gr(rb,n.config.apiKey,n.name)}async function ub(n,e,t=!1){if(Me(n.app))return Promise.reject(rn(n));let s=pn(n),i=Bp(s,e),a=await new uc(s,i,t).execute();return a&&!t&&(delete a.user._redirectEventId,await s._persistUserIfCurrent(a.user),await s._setRedirectUser(null,e)),a}var db=600*1e3,dc=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!hb(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!jp(e)){let i=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(Je(this.auth,i))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=db&&this.cachedEventUids.clear(),this.cachedEventUids.has(ip(e))}saveEventToCache(e){this.cachedEventUids.add(ip(e)),this.lastProcessedEventTime=Date.now()}};function ip(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function jp({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function hb(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return jp(n);default:return!1}}async function pb(n,e={}){return ke(n,"GET","/v1/projects",e)}var fb=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,mb=/^https?/;async function gb(n){if(n.config.emulator)return;let{authorizedDomains:e}=await pb(n);for(let t of e)try{if(yb(t))return}catch{}ze(n,"unauthorized-domain")}function yb(n){let e=Yo(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){let a=new URL(n);return a.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&a.hostname===s}if(!mb.test(t))return!1;if(fb.test(n))return s===n;let i=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(s)}var _b=new an(3e4,6e4);function rp(){let n=st().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function vb(n){return new Promise((e,t)=>{var s,i,r;function a(){rp(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{rp(),t(Je(n,"network-request-failed"))},timeout:_b.get()})}if(!((i=(s=st().gapi)===null||s===void 0?void 0:s.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((r=st().gapi)===null||r===void 0)&&r.load)a();else{let c=Rp("iframefcb");return st()[c]=()=>{gapi.load?a():t(Je(n,"network-request-failed"))},kp(`${gv()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw vr=null,e})}var vr=null;function bb(n){return vr=vr||vb(n),vr}var wb=new an(5e3,15e3),Eb="__/auth/iframe",Ib="emulator/auth/iframe",Tb={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Ab=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Sb(n){let e=n.config;z(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?yc(e,Ib):`https://${n.config.authDomain}/${Eb}`,s={apiKey:e.apiKey,appName:n.name,v:Lt},i=Ab.get(n.config.apiHost);i&&(s.eid=i);let r=n._getFrameworks();return r.length&&(s.fw=r.join(",")),`${t}?${Fn(s).slice(1)}`}async function xb(n){let e=await bb(n),t=st().gapi;return z(t,n,"internal-error"),e.open({where:document.body,url:Sb(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Tb,dontclear:!0},s=>new Promise(async(i,r)=>{await s.restyle({setHideOnLeave:!1});let a=Je(n,"network-request-failed"),c=st().setTimeout(()=>{r(a)},wb.get());function l(){st().clearTimeout(c),i(s)}s.ping(l).then(l,()=>{r(a)})}))}var kb={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Rb=500,Pb=600,Cb="_blank",$b="http://localhost",Fr=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function Nb(n,e,t,s=Rb,i=Pb){let r=Math.max((window.screen.availHeight-i)/2,0).toString(),a=Math.max((window.screen.availWidth-s)/2,0).toString(),c="",l=Object.assign(Object.assign({},kb),{width:s.toString(),height:i.toString(),top:r,left:a}),u=_e().toLowerCase();t&&(c=wp(u)?Cb:t),vp(u)&&(e=e||$b,l.scrollbars="yes");let p=Object.entries(l).reduce((_,[b,E])=>`${_}${b}=${E},`,"");if(uv(u)&&c!=="_self")return Db(e||"",c),new Fr(null);let g=window.open(e||"",c,p);z(g,n,"popup-blocked");try{g.focus()}catch{}return new Fr(g)}function Db(n,e){let t=document.createElement("a");t.href=n,t.target=e;let s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}var Lb="__/auth/handler",Ob="emulator/auth/handler",Vb=encodeURIComponent("fac");async function ap(n,e,t,s,i,r){z(n.config.authDomain,n,"auth-domain-config-required"),z(n.config.apiKey,n,"invalid-api-key");let a={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:Lt,eventId:i};if(e instanceof ei){e.setDefaultLanguage(n.languageCode),a.providerId=e.providerId||"",Ph(e.getCustomParameters())||(a.customParameters=JSON.stringify(e.getCustomParameters()));for(let[p,g]of Object.entries(r||{}))a[p]=g}if(e instanceof ln){let p=e.getScopes().filter(g=>g!=="");p.length>0&&(a.scopes=p.join(","))}n.tenantId&&(a.tid=n.tenantId);let c=a;for(let p of Object.keys(c))c[p]===void 0&&delete c[p];let l=await n._getAppCheckToken(),u=l?`#${Vb}=${encodeURIComponent(l)}`:"";return`${Mb(n)}?${Fn(c).slice(1)}${u}`}function Mb({config:n}){return n.emulator?yc(n,Ob):`https://${n.authDomain}/${Lb}`}var Jo="webStorageSupport",hc=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Ec,this._completeRedirectFn=ub,this._overrideRedirectResult=ob}async _openPopup(e,t,s,i){var r;yt((r=this.eventManagers[e._key()])===null||r===void 0?void 0:r.manager,"_initialize() not called before _openPopup()");let a=await ap(e,t,s,Yo(),i);return Nb(e,a,Ic())}async _openRedirect(e,t,s,i){await this._originValidation(e);let r=await ap(e,t,s,Yo(),i);return zv(r),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:i,promise:r}=this.eventManagers[t];return i?Promise.resolve(i):(yt(r,"If manager is not set, promise should be"),r)}let s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){let t=await xb(e),s=new dc(e);return t.register("authEvent",i=>(z(i?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(Jo,{type:Jo},i=>{var r;let a=(r=i?.[0])===null||r===void 0?void 0:r[Jo];a!==void 0&&t(!!a),ze(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=gb(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Sp()||bp()||vc()}},zp=hc,Ur=class{constructor(e){this.factorId=e}_process(e,t,s){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,s);case"signin":return this._finalizeSignIn(e,t.credential);default:return nt("unexpected MultiFactorSessionType")}}},pc=class n extends Ur{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,s){return Ov(e,{idToken:t,displayName:s,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Xv(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Br=class{constructor(){}static assertion(e){return pc._fromCredential(e)}};Br.FACTOR_ID="phone";var jr=class{static assertionForEnrollment(e,t){return zr._fromSecret(e,t)}static assertionForSignIn(e,t){return zr._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let s=e;z(typeof((t=s.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let i=await Vv(s.user.auth,{idToken:s.credential,totpEnrollmentInfo:{}});return qr._fromStartTotpMfaEnrollmentResponse(i,s.user.auth)}};jr.FACTOR_ID="totp";var zr=class n extends Ur{constructor(e,t,s){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=s}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,s){return z(typeof this.secret<"u",e,"argument-error"),Mv(e,{idToken:t,displayName:s,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){z(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let s={verificationCode:this.otp};return Zv(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:s})}},qr=class n{constructor(e,t,s,i,r,a,c){this.sessionInfo=a,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=s,this.codeIntervalSeconds=i,this.enrollmentCompletionDeadline=r}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var s;let i=!1;return(fr(e)||fr(t))&&(i=!0),i&&(fr(e)&&(e=((s=this.auth.currentUser)===null||s===void 0?void 0:s.email)||"unknownuser"),fr(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function fr(n){return typeof n>"u"||n?.length===0}var op="@firebase/auth",cp="1.10.8";var fc=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){z(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function Fb(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Ub(n){Dt(new je("auth",(e,{options:t})=>{let s=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),r=e.getProvider("app-check-internal"),{apiKey:a,authDomain:c}=s.options;z(a&&!a.includes(":"),"invalid-api-key",{appName:s.name});let l={apiKey:a,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:xp(n)},u=new sc(s,i,r,l);return vv(u,t),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),Dt(new je("auth-internal",e=>{let t=pn(e.getProvider("auth").getImmediate());return(s=>new fc(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Qe(op,cp,Fb(n)),Qe(op,cp,"esm2017")}var Bb=300,jb=Ro("authIdTokenMaxAge")||Bb,lp=null,zb=n=>async e=>{let t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>jb)return;let i=t?.token;lp!==i&&(lp=i,await fetch(n,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function Ac(n=hr()){let e=zs(n,"auth");if(e.isInitialized())return e.getImmediate();let t=Pp(n,{popupRedirectResolver:zp,persistence:[Up,Op,Ec]}),s=Ro("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){let r=new URL(s,location.origin);if(location.origin===r.origin){let a=zb(r.toString());Lp(t,a,()=>a(t.currentUser)),Dp(t,c=>a(c))}}let i=xo("auth");return i&&Cp(t,`http://${i}`),t}function qb(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}fv({loadJS(n){return new Promise((e,t)=>{let s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=i=>{let r=Je("internal-error");r.customData=i,t(r)},s.type="text/javascript",s.charset="UTF-8",qb().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Ub("Browser");var qp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},Hp={};var _t,Sc;(function(){var n;function e(S,w){function I(){}I.prototype=w.prototype,S.D=w.prototype,S.prototype=new I,S.prototype.constructor=S,S.C=function(x,k,C){for(var T=Array(arguments.length-2),Te=2;Te<arguments.length;Te++)T[Te-2]=arguments[Te];return w.prototype[k].apply(x,T)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(S,w,I){I||(I=0);var x=Array(16);if(typeof w=="string")for(var k=0;16>k;++k)x[k]=w.charCodeAt(I++)|w.charCodeAt(I++)<<8|w.charCodeAt(I++)<<16|w.charCodeAt(I++)<<24;else for(k=0;16>k;++k)x[k]=w[I++]|w[I++]<<8|w[I++]<<16|w[I++]<<24;w=S.g[0],I=S.g[1],k=S.g[2];var C=S.g[3],T=w+(C^I&(k^C))+x[0]+3614090360&4294967295;w=I+(T<<7&4294967295|T>>>25),T=C+(k^w&(I^k))+x[1]+3905402710&4294967295,C=w+(T<<12&4294967295|T>>>20),T=k+(I^C&(w^I))+x[2]+606105819&4294967295,k=C+(T<<17&4294967295|T>>>15),T=I+(w^k&(C^w))+x[3]+3250441966&4294967295,I=k+(T<<22&4294967295|T>>>10),T=w+(C^I&(k^C))+x[4]+4118548399&4294967295,w=I+(T<<7&4294967295|T>>>25),T=C+(k^w&(I^k))+x[5]+1200080426&4294967295,C=w+(T<<12&4294967295|T>>>20),T=k+(I^C&(w^I))+x[6]+2821735955&4294967295,k=C+(T<<17&4294967295|T>>>15),T=I+(w^k&(C^w))+x[7]+4249261313&4294967295,I=k+(T<<22&4294967295|T>>>10),T=w+(C^I&(k^C))+x[8]+1770035416&4294967295,w=I+(T<<7&4294967295|T>>>25),T=C+(k^w&(I^k))+x[9]+2336552879&4294967295,C=w+(T<<12&4294967295|T>>>20),T=k+(I^C&(w^I))+x[10]+4294925233&4294967295,k=C+(T<<17&4294967295|T>>>15),T=I+(w^k&(C^w))+x[11]+2304563134&4294967295,I=k+(T<<22&4294967295|T>>>10),T=w+(C^I&(k^C))+x[12]+1804603682&4294967295,w=I+(T<<7&4294967295|T>>>25),T=C+(k^w&(I^k))+x[13]+4254626195&4294967295,C=w+(T<<12&4294967295|T>>>20),T=k+(I^C&(w^I))+x[14]+2792965006&4294967295,k=C+(T<<17&4294967295|T>>>15),T=I+(w^k&(C^w))+x[15]+1236535329&4294967295,I=k+(T<<22&4294967295|T>>>10),T=w+(k^C&(I^k))+x[1]+4129170786&4294967295,w=I+(T<<5&4294967295|T>>>27),T=C+(I^k&(w^I))+x[6]+3225465664&4294967295,C=w+(T<<9&4294967295|T>>>23),T=k+(w^I&(C^w))+x[11]+643717713&4294967295,k=C+(T<<14&4294967295|T>>>18),T=I+(C^w&(k^C))+x[0]+3921069994&4294967295,I=k+(T<<20&4294967295|T>>>12),T=w+(k^C&(I^k))+x[5]+3593408605&4294967295,w=I+(T<<5&4294967295|T>>>27),T=C+(I^k&(w^I))+x[10]+38016083&4294967295,C=w+(T<<9&4294967295|T>>>23),T=k+(w^I&(C^w))+x[15]+3634488961&4294967295,k=C+(T<<14&4294967295|T>>>18),T=I+(C^w&(k^C))+x[4]+3889429448&4294967295,I=k+(T<<20&4294967295|T>>>12),T=w+(k^C&(I^k))+x[9]+568446438&4294967295,w=I+(T<<5&4294967295|T>>>27),T=C+(I^k&(w^I))+x[14]+3275163606&4294967295,C=w+(T<<9&4294967295|T>>>23),T=k+(w^I&(C^w))+x[3]+4107603335&4294967295,k=C+(T<<14&4294967295|T>>>18),T=I+(C^w&(k^C))+x[8]+1163531501&4294967295,I=k+(T<<20&4294967295|T>>>12),T=w+(k^C&(I^k))+x[13]+2850285829&4294967295,w=I+(T<<5&4294967295|T>>>27),T=C+(I^k&(w^I))+x[2]+4243563512&4294967295,C=w+(T<<9&4294967295|T>>>23),T=k+(w^I&(C^w))+x[7]+1735328473&4294967295,k=C+(T<<14&4294967295|T>>>18),T=I+(C^w&(k^C))+x[12]+2368359562&4294967295,I=k+(T<<20&4294967295|T>>>12),T=w+(I^k^C)+x[5]+4294588738&4294967295,w=I+(T<<4&4294967295|T>>>28),T=C+(w^I^k)+x[8]+2272392833&4294967295,C=w+(T<<11&4294967295|T>>>21),T=k+(C^w^I)+x[11]+1839030562&4294967295,k=C+(T<<16&4294967295|T>>>16),T=I+(k^C^w)+x[14]+4259657740&4294967295,I=k+(T<<23&4294967295|T>>>9),T=w+(I^k^C)+x[1]+2763975236&4294967295,w=I+(T<<4&4294967295|T>>>28),T=C+(w^I^k)+x[4]+1272893353&4294967295,C=w+(T<<11&4294967295|T>>>21),T=k+(C^w^I)+x[7]+4139469664&4294967295,k=C+(T<<16&4294967295|T>>>16),T=I+(k^C^w)+x[10]+3200236656&4294967295,I=k+(T<<23&4294967295|T>>>9),T=w+(I^k^C)+x[13]+681279174&4294967295,w=I+(T<<4&4294967295|T>>>28),T=C+(w^I^k)+x[0]+3936430074&4294967295,C=w+(T<<11&4294967295|T>>>21),T=k+(C^w^I)+x[3]+3572445317&4294967295,k=C+(T<<16&4294967295|T>>>16),T=I+(k^C^w)+x[6]+76029189&4294967295,I=k+(T<<23&4294967295|T>>>9),T=w+(I^k^C)+x[9]+3654602809&4294967295,w=I+(T<<4&4294967295|T>>>28),T=C+(w^I^k)+x[12]+3873151461&4294967295,C=w+(T<<11&4294967295|T>>>21),T=k+(C^w^I)+x[15]+530742520&4294967295,k=C+(T<<16&4294967295|T>>>16),T=I+(k^C^w)+x[2]+3299628645&4294967295,I=k+(T<<23&4294967295|T>>>9),T=w+(k^(I|~C))+x[0]+4096336452&4294967295,w=I+(T<<6&4294967295|T>>>26),T=C+(I^(w|~k))+x[7]+1126891415&4294967295,C=w+(T<<10&4294967295|T>>>22),T=k+(w^(C|~I))+x[14]+2878612391&4294967295,k=C+(T<<15&4294967295|T>>>17),T=I+(C^(k|~w))+x[5]+4237533241&4294967295,I=k+(T<<21&4294967295|T>>>11),T=w+(k^(I|~C))+x[12]+1700485571&4294967295,w=I+(T<<6&4294967295|T>>>26),T=C+(I^(w|~k))+x[3]+2399980690&4294967295,C=w+(T<<10&4294967295|T>>>22),T=k+(w^(C|~I))+x[10]+4293915773&4294967295,k=C+(T<<15&4294967295|T>>>17),T=I+(C^(k|~w))+x[1]+2240044497&4294967295,I=k+(T<<21&4294967295|T>>>11),T=w+(k^(I|~C))+x[8]+1873313359&4294967295,w=I+(T<<6&4294967295|T>>>26),T=C+(I^(w|~k))+x[15]+4264355552&4294967295,C=w+(T<<10&4294967295|T>>>22),T=k+(w^(C|~I))+x[6]+2734768916&4294967295,k=C+(T<<15&4294967295|T>>>17),T=I+(C^(k|~w))+x[13]+1309151649&4294967295,I=k+(T<<21&4294967295|T>>>11),T=w+(k^(I|~C))+x[4]+4149444226&4294967295,w=I+(T<<6&4294967295|T>>>26),T=C+(I^(w|~k))+x[11]+3174756917&4294967295,C=w+(T<<10&4294967295|T>>>22),T=k+(w^(C|~I))+x[2]+718787259&4294967295,k=C+(T<<15&4294967295|T>>>17),T=I+(C^(k|~w))+x[9]+3951481745&4294967295,S.g[0]=S.g[0]+w&4294967295,S.g[1]=S.g[1]+(k+(T<<21&4294967295|T>>>11))&4294967295,S.g[2]=S.g[2]+k&4294967295,S.g[3]=S.g[3]+C&4294967295}s.prototype.u=function(S,w){w===void 0&&(w=S.length);for(var I=w-this.blockSize,x=this.B,k=this.h,C=0;C<w;){if(k==0)for(;C<=I;)i(this,S,C),C+=this.blockSize;if(typeof S=="string"){for(;C<w;)if(x[k++]=S.charCodeAt(C++),k==this.blockSize){i(this,x),k=0;break}}else for(;C<w;)if(x[k++]=S[C++],k==this.blockSize){i(this,x),k=0;break}}this.h=k,this.o+=w},s.prototype.v=function(){var S=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);S[0]=128;for(var w=1;w<S.length-8;++w)S[w]=0;var I=8*this.o;for(w=S.length-8;w<S.length;++w)S[w]=I&255,I/=256;for(this.u(S),S=Array(16),w=I=0;4>w;++w)for(var x=0;32>x;x+=8)S[I++]=this.g[w]>>>x&255;return S};function r(S,w){var I=c;return Object.prototype.hasOwnProperty.call(I,S)?I[S]:I[S]=w(S)}function a(S,w){this.h=w;for(var I=[],x=!0,k=S.length-1;0<=k;k--){var C=S[k]|0;x&&C==w||(I[k]=C,x=!1)}this.g=I}var c={};function l(S){return-128<=S&&128>S?r(S,function(w){return new a([w|0],0>w?-1:0)}):new a([S|0],0>S?-1:0)}function u(S){if(isNaN(S)||!isFinite(S))return g;if(0>S)return A(u(-S));for(var w=[],I=1,x=0;S>=I;x++)w[x]=S/I|0,I*=4294967296;return new a(w,0)}function p(S,w){if(S.length==0)throw Error("number format error: empty string");if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(S.charAt(0)=="-")return A(p(S.substring(1),w));if(0<=S.indexOf("-"))throw Error('number format error: interior "-" character');for(var I=u(Math.pow(w,8)),x=g,k=0;k<S.length;k+=8){var C=Math.min(8,S.length-k),T=parseInt(S.substring(k,k+C),w);8>C?(C=u(Math.pow(w,C)),x=x.j(C).add(u(T))):(x=x.j(I),x=x.add(u(T)))}return x}var g=l(0),_=l(1),b=l(16777216);n=a.prototype,n.m=function(){if(y(this))return-A(this).m();for(var S=0,w=1,I=0;I<this.g.length;I++){var x=this.i(I);S+=(0<=x?x:4294967296+x)*w,w*=4294967296}return S},n.toString=function(S){if(S=S||10,2>S||36<S)throw Error("radix out of range: "+S);if(E(this))return"0";if(y(this))return"-"+A(this).toString(S);for(var w=u(Math.pow(S,6)),I=this,x="";;){var k=M(I,w).g;I=P(I,k.j(w));var C=((0<I.g.length?I.g[0]:I.h)>>>0).toString(S);if(I=k,E(I))return C+x;for(;6>C.length;)C="0"+C;x=C+x}},n.i=function(S){return 0>S?0:S<this.g.length?this.g[S]:this.h};function E(S){if(S.h!=0)return!1;for(var w=0;w<S.g.length;w++)if(S.g[w]!=0)return!1;return!0}function y(S){return S.h==-1}n.l=function(S){return S=P(this,S),y(S)?-1:E(S)?0:1};function A(S){for(var w=S.g.length,I=[],x=0;x<w;x++)I[x]=~S.g[x];return new a(I,~S.h).add(_)}n.abs=function(){return y(this)?A(this):this},n.add=function(S){for(var w=Math.max(this.g.length,S.g.length),I=[],x=0,k=0;k<=w;k++){var C=x+(this.i(k)&65535)+(S.i(k)&65535),T=(C>>>16)+(this.i(k)>>>16)+(S.i(k)>>>16);x=T>>>16,C&=65535,T&=65535,I[k]=T<<16|C}return new a(I,I[I.length-1]&-2147483648?-1:0)};function P(S,w){return S.add(A(w))}n.j=function(S){if(E(this)||E(S))return g;if(y(this))return y(S)?A(this).j(A(S)):A(A(this).j(S));if(y(S))return A(this.j(A(S)));if(0>this.l(b)&&0>S.l(b))return u(this.m()*S.m());for(var w=this.g.length+S.g.length,I=[],x=0;x<2*w;x++)I[x]=0;for(x=0;x<this.g.length;x++)for(var k=0;k<S.g.length;k++){var C=this.i(x)>>>16,T=this.i(x)&65535,Te=S.i(k)>>>16,Ce=S.i(k)&65535;I[2*x+2*k]+=T*Ce,N(I,2*x+2*k),I[2*x+2*k+1]+=C*Ce,N(I,2*x+2*k+1),I[2*x+2*k+1]+=T*Te,N(I,2*x+2*k+1),I[2*x+2*k+2]+=C*Te,N(I,2*x+2*k+2)}for(x=0;x<w;x++)I[x]=I[2*x+1]<<16|I[2*x];for(x=w;x<2*w;x++)I[x]=0;return new a(I,0)};function N(S,w){for(;(S[w]&65535)!=S[w];)S[w+1]+=S[w]>>>16,S[w]&=65535,w++}function L(S,w){this.g=S,this.h=w}function M(S,w){if(E(w))throw Error("division by zero");if(E(S))return new L(g,g);if(y(S))return w=M(A(S),w),new L(A(w.g),A(w.h));if(y(w))return w=M(S,A(w)),new L(A(w.g),w.h);if(30<S.g.length){if(y(S)||y(w))throw Error("slowDivide_ only works with positive integers.");for(var I=_,x=w;0>=x.l(S);)I=Q(I),x=Q(x);var k=H(I,1),C=H(x,1);for(x=H(x,2),I=H(I,2);!E(x);){var T=C.add(x);0>=T.l(S)&&(k=k.add(I),C=T),x=H(x,1),I=H(I,1)}return w=P(S,k.j(w)),new L(k,w)}for(k=g;0<=S.l(w);){for(I=Math.max(1,Math.floor(S.m()/w.m())),x=Math.ceil(Math.log(I)/Math.LN2),x=48>=x?1:Math.pow(2,x-48),C=u(I),T=C.j(w);y(T)||0<T.l(S);)I-=x,C=u(I),T=C.j(w);E(C)&&(C=_),k=k.add(C),S=P(S,T)}return new L(k,S)}n.A=function(S){return M(this,S).h},n.and=function(S){for(var w=Math.max(this.g.length,S.g.length),I=[],x=0;x<w;x++)I[x]=this.i(x)&S.i(x);return new a(I,this.h&S.h)},n.or=function(S){for(var w=Math.max(this.g.length,S.g.length),I=[],x=0;x<w;x++)I[x]=this.i(x)|S.i(x);return new a(I,this.h|S.h)},n.xor=function(S){for(var w=Math.max(this.g.length,S.g.length),I=[],x=0;x<w;x++)I[x]=this.i(x)^S.i(x);return new a(I,this.h^S.h)};function Q(S){for(var w=S.g.length+1,I=[],x=0;x<w;x++)I[x]=S.i(x)<<1|S.i(x-1)>>>31;return new a(I,S.h)}function H(S,w){var I=w>>5;w%=32;for(var x=S.g.length-I,k=[],C=0;C<x;C++)k[C]=0<w?S.i(C+I)>>>w|S.i(C+I+1)<<32-w:S.i(C+I);return new a(k,S.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,Sc=Hp.Md5=s,a.prototype.add=a.prototype.add,a.prototype.multiply=a.prototype.j,a.prototype.modulo=a.prototype.A,a.prototype.compare=a.prototype.l,a.prototype.toNumber=a.prototype.m,a.prototype.toString=a.prototype.toString,a.prototype.getBits=a.prototype.i,a.fromNumber=u,a.fromString=p,_t=Hp.Integer=a}).apply(typeof qp<"u"?qp:typeof self<"u"?self:typeof window<"u"?window:{});var Wr=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},vt={};var xc,Hb,qn,kc,oi,Kr,Rc,Pc,Cc;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(o,d,f){return o==Array.prototype||o==Object.prototype||(o[d]=f.value),o};function t(o){o=[typeof globalThis=="object"&&globalThis,o,typeof window=="object"&&window,typeof self=="object"&&self,typeof Wr=="object"&&Wr];for(var d=0;d<o.length;++d){var f=o[d];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var s=t(this);function i(o,d){if(d)e:{var f=s;o=o.split(".");for(var v=0;v<o.length-1;v++){var R=o[v];if(!(R in f))break e;f=f[R]}o=o[o.length-1],v=f[o],d=d(v),d!=v&&d!=null&&e(f,o,{configurable:!0,writable:!0,value:d})}}function r(o,d){o instanceof String&&(o+="");var f=0,v=!1,R={next:function(){if(!v&&f<o.length){var $=f++;return{value:d($,o[$]),done:!1}}return v=!0,{done:!0,value:void 0}}};return R[Symbol.iterator]=function(){return R},R}i("Array.prototype.values",function(o){return o||function(){return r(this,function(d,f){return f})}});var a=a||{},c=this||self;function l(o){var d=typeof o;return d=d!="object"?d:o?Array.isArray(o)?"array":d:"null",d=="array"||d=="object"&&typeof o.length=="number"}function u(o){var d=typeof o;return d=="object"&&o!=null||d=="function"}function p(o,d,f){return o.call.apply(o.bind,arguments)}function g(o,d,f){if(!o)throw Error();if(2<arguments.length){var v=Array.prototype.slice.call(arguments,2);return function(){var R=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(R,v),o.apply(d,R)}}return function(){return o.apply(d,arguments)}}function _(o,d,f){return _=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:g,_.apply(null,arguments)}function b(o,d){var f=Array.prototype.slice.call(arguments,1);return function(){var v=f.slice();return v.push.apply(v,arguments),o.apply(this,v)}}function E(o,d){function f(){}f.prototype=d.prototype,o.aa=d.prototype,o.prototype=new f,o.prototype.constructor=o,o.Qb=function(v,R,$){for(var F=Array(arguments.length-2),re=2;re<arguments.length;re++)F[re-2]=arguments[re];return d.prototype[R].apply(v,F)}}function y(o){let d=o.length;if(0<d){let f=Array(d);for(let v=0;v<d;v++)f[v]=o[v];return f}return[]}function A(o,d){for(let f=1;f<arguments.length;f++){let v=arguments[f];if(l(v)){let R=o.length||0,$=v.length||0;o.length=R+$;for(let F=0;F<$;F++)o[R+F]=v[F]}else o.push(v)}}class P{constructor(d,f){this.i=d,this.j=f,this.h=0,this.g=null}get(){let d;return 0<this.h?(this.h--,d=this.g,this.g=d.next,d.next=null):d=this.i(),d}}function N(o){return/^[\s\xa0]*$/.test(o)}function L(){var o=c.navigator;return o&&(o=o.userAgent)?o:""}function M(o){return M[" "](o),o}M[" "]=function(){};var Q=L().indexOf("Gecko")!=-1&&!(L().toLowerCase().indexOf("webkit")!=-1&&L().indexOf("Edge")==-1)&&!(L().indexOf("Trident")!=-1||L().indexOf("MSIE")!=-1)&&L().indexOf("Edge")==-1;function H(o,d,f){for(let v in o)d.call(f,o[v],v,o)}function S(o,d){for(let f in o)d.call(void 0,o[f],f,o)}function w(o){let d={};for(let f in o)d[f]=o[f];return d}let I="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function x(o,d){let f,v;for(let R=1;R<arguments.length;R++){v=arguments[R];for(f in v)o[f]=v[f];for(let $=0;$<I.length;$++)f=I[$],Object.prototype.hasOwnProperty.call(v,f)&&(o[f]=v[f])}}function k(o){var d=1;o=o.split(":");let f=[];for(;0<d&&o.length;)f.push(o.shift()),d--;return o.length&&f.push(o.join(":")),f}function C(o){c.setTimeout(()=>{throw o},0)}function T(){var o=Ze;let d=null;return o.g&&(d=o.g,o.g=o.g.next,o.g||(o.h=null),d.next=null),d}class Te{constructor(){this.h=this.g=null}add(d,f){let v=Ce.get();v.set(d,f),this.h?this.h.next=v:this.g=v,this.h=v}}var Ce=new P(()=>new Dn,o=>o.reset());class Dn{constructor(){this.next=this.g=this.h=null}set(d,f){this.h=d,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let Xt,Be=!1,Ze=new Te,dt=()=>{let o=c.Promise.resolve(void 0);Xt=()=>{o.then(V)}};var V=()=>{for(var o;o=T();){try{o.h.call(o.g)}catch(f){C(f)}var d=Ce;d.j(o),100>d.h&&(d.h++,o.next=d.g,d.g=o)}Be=!1};function Z(){this.s=this.s,this.C=this.C}Z.prototype.s=!1,Z.prototype.ma=function(){this.s||(this.s=!0,this.N())},Z.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function q(o,d){this.type=o,this.g=this.target=d,this.defaultPrevented=!1}q.prototype.h=function(){this.defaultPrevented=!0};var Ge=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var o=!1,d=Object.defineProperty({},"passive",{get:function(){o=!0}});try{let f=()=>{};c.addEventListener("test",f,d),c.removeEventListener("test",f,d)}catch{}return o})();function We(o,d){if(q.call(this,o?o.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,o){var f=this.type=o.type,v=o.changedTouches&&o.changedTouches.length?o.changedTouches[0]:null;if(this.target=o.target||o.srcElement,this.g=d,d=o.relatedTarget){if(Q){e:{try{M(d.nodeName);var R=!0;break e}catch{}R=!1}R||(d=null)}}else f=="mouseover"?d=o.fromElement:f=="mouseout"&&(d=o.toElement);this.relatedTarget=d,v?(this.clientX=v.clientX!==void 0?v.clientX:v.pageX,this.clientY=v.clientY!==void 0?v.clientY:v.pageY,this.screenX=v.screenX||0,this.screenY=v.screenY||0):(this.clientX=o.clientX!==void 0?o.clientX:o.pageX,this.clientY=o.clientY!==void 0?o.clientY:o.pageY,this.screenX=o.screenX||0,this.screenY=o.screenY||0),this.button=o.button,this.key=o.key||"",this.ctrlKey=o.ctrlKey,this.altKey=o.altKey,this.shiftKey=o.shiftKey,this.metaKey=o.metaKey,this.pointerId=o.pointerId||0,this.pointerType=typeof o.pointerType=="string"?o.pointerType:Ui[o.pointerType]||"",this.state=o.state,this.i=o,o.defaultPrevented&&We.aa.h.call(this)}}E(We,q);var Ui={2:"touch",3:"pen",4:"mouse"};We.prototype.h=function(){We.aa.h.call(this);var o=this.i;o.preventDefault?o.preventDefault():o.returnValue=!1};var As="closure_listenable_"+(1e6*Math.random()|0),ry=0;function ay(o,d,f,v,R){this.listener=o,this.proxy=null,this.src=d,this.type=f,this.capture=!!v,this.ha=R,this.key=++ry,this.da=this.fa=!1}function Bi(o){o.da=!0,o.listener=null,o.proxy=null,o.src=null,o.ha=null}function ji(o){this.src=o,this.g={},this.h=0}ji.prototype.add=function(o,d,f,v,R){var $=o.toString();o=this.g[$],o||(o=this.g[$]=[],this.h++);var F=eo(o,d,v,R);return-1<F?(d=o[F],f||(d.fa=!1)):(d=new ay(d,this.src,$,!!v,R),d.fa=f,o.push(d)),d};function Za(o,d){var f=d.type;if(f in o.g){var v=o.g[f],R=Array.prototype.indexOf.call(v,d,void 0),$;($=0<=R)&&Array.prototype.splice.call(v,R,1),$&&(Bi(d),o.g[f].length==0&&(delete o.g[f],o.h--))}}function eo(o,d,f,v){for(var R=0;R<o.length;++R){var $=o[R];if(!$.da&&$.listener==d&&$.capture==!!f&&$.ha==v)return R}return-1}var to="closure_lm_"+(1e6*Math.random()|0),no={};function md(o,d,f,v,R){if(v&&v.once)return yd(o,d,f,v,R);if(Array.isArray(d)){for(var $=0;$<d.length;$++)md(o,d[$],f,v,R);return null}return f=ao(f),o&&o[As]?o.K(d,f,u(v)?!!v.capture:!!v,R):gd(o,d,f,!1,v,R)}function gd(o,d,f,v,R,$){if(!d)throw Error("Invalid event type");var F=u(R)?!!R.capture:!!R,re=io(o);if(re||(o[to]=re=new ji(o)),f=re.add(d,f,v,F,$),f.proxy)return f;if(v=oy(),f.proxy=v,v.src=o,v.listener=f,o.addEventListener)Ge||(R=F),R===void 0&&(R=!1),o.addEventListener(d.toString(),v,R);else if(o.attachEvent)o.attachEvent(vd(d.toString()),v);else if(o.addListener&&o.removeListener)o.addListener(v);else throw Error("addEventListener and attachEvent are unavailable.");return f}function oy(){function o(f){return d.call(o.src,o.listener,f)}let d=cy;return o}function yd(o,d,f,v,R){if(Array.isArray(d)){for(var $=0;$<d.length;$++)yd(o,d[$],f,v,R);return null}return f=ao(f),o&&o[As]?o.L(d,f,u(v)?!!v.capture:!!v,R):gd(o,d,f,!0,v,R)}function _d(o,d,f,v,R){if(Array.isArray(d))for(var $=0;$<d.length;$++)_d(o,d[$],f,v,R);else v=u(v)?!!v.capture:!!v,f=ao(f),o&&o[As]?(o=o.i,d=String(d).toString(),d in o.g&&($=o.g[d],f=eo($,f,v,R),-1<f&&(Bi($[f]),Array.prototype.splice.call($,f,1),$.length==0&&(delete o.g[d],o.h--)))):o&&(o=io(o))&&(d=o.g[d.toString()],o=-1,d&&(o=eo(d,f,v,R)),(f=-1<o?d[o]:null)&&so(f))}function so(o){if(typeof o!="number"&&o&&!o.da){var d=o.src;if(d&&d[As])Za(d.i,o);else{var f=o.type,v=o.proxy;d.removeEventListener?d.removeEventListener(f,v,o.capture):d.detachEvent?d.detachEvent(vd(f),v):d.addListener&&d.removeListener&&d.removeListener(v),(f=io(d))?(Za(f,o),f.h==0&&(f.src=null,d[to]=null)):Bi(o)}}}function vd(o){return o in no?no[o]:no[o]="on"+o}function cy(o,d){if(o.da)o=!0;else{d=new We(d,this);var f=o.listener,v=o.ha||o.src;o.fa&&so(o),o=f.call(v,d)}return o}function io(o){return o=o[to],o instanceof ji?o:null}var ro="__closure_events_fn_"+(1e9*Math.random()>>>0);function ao(o){return typeof o=="function"?o:(o[ro]||(o[ro]=function(d){return o.handleEvent(d)}),o[ro])}function Ae(){Z.call(this),this.i=new ji(this),this.M=this,this.F=null}E(Ae,Z),Ae.prototype[As]=!0,Ae.prototype.removeEventListener=function(o,d,f,v){_d(this,o,d,f,v)};function $e(o,d){var f,v=o.F;if(v)for(f=[];v;v=v.F)f.push(v);if(o=o.M,v=d.type||d,typeof d=="string")d=new q(d,o);else if(d instanceof q)d.target=d.target||o;else{var R=d;d=new q(v,o),x(d,R)}if(R=!0,f)for(var $=f.length-1;0<=$;$--){var F=d.g=f[$];R=zi(F,v,!0,d)&&R}if(F=d.g=o,R=zi(F,v,!0,d)&&R,R=zi(F,v,!1,d)&&R,f)for($=0;$<f.length;$++)F=d.g=f[$],R=zi(F,v,!1,d)&&R}Ae.prototype.N=function(){if(Ae.aa.N.call(this),this.i){var o=this.i,d;for(d in o.g){for(var f=o.g[d],v=0;v<f.length;v++)Bi(f[v]);delete o.g[d],o.h--}}this.F=null},Ae.prototype.K=function(o,d,f,v){return this.i.add(String(o),d,!1,f,v)},Ae.prototype.L=function(o,d,f,v){return this.i.add(String(o),d,!0,f,v)};function zi(o,d,f,v){if(d=o.i.g[String(d)],!d)return!0;d=d.concat();for(var R=!0,$=0;$<d.length;++$){var F=d[$];if(F&&!F.da&&F.capture==f){var re=F.listener,Ee=F.ha||F.src;F.fa&&Za(o.i,F),R=re.call(Ee,v)!==!1&&R}}return R&&!v.defaultPrevented}function bd(o,d,f){if(typeof o=="function")f&&(o=_(o,f));else if(o&&typeof o.handleEvent=="function")o=_(o.handleEvent,o);else throw Error("Invalid listener argument");return 2147483647<Number(d)?-1:c.setTimeout(o,d||0)}function wd(o){o.g=bd(()=>{o.g=null,o.i&&(o.i=!1,wd(o))},o.l);let d=o.h;o.h=null,o.m.apply(null,d)}class ly extends Z{constructor(d,f){super(),this.m=d,this.l=f,this.h=null,this.i=!1,this.g=null}j(d){this.h=arguments,this.g?this.i=!0:wd(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ss(o){Z.call(this),this.h=o,this.g={}}E(Ss,Z);var Ed=[];function Id(o){H(o.g,function(d,f){this.g.hasOwnProperty(f)&&so(d)},o),o.g={}}Ss.prototype.N=function(){Ss.aa.N.call(this),Id(this)},Ss.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var oo=c.JSON.stringify,uy=c.JSON.parse,dy=class{stringify(o){return c.JSON.stringify(o,void 0)}parse(o){return c.JSON.parse(o,void 0)}};function co(){}co.prototype.h=null;function Td(o){return o.h||(o.h=o.i())}function Ad(){}var xs={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function lo(){q.call(this,"d")}E(lo,q);function uo(){q.call(this,"c")}E(uo,q);var Zt={},Sd=null;function qi(){return Sd=Sd||new Ae}Zt.La="serverreachability";function xd(o){q.call(this,Zt.La,o)}E(xd,q);function ks(o){let d=qi();$e(d,new xd(d))}Zt.STAT_EVENT="statevent";function kd(o,d){q.call(this,Zt.STAT_EVENT,o),this.stat=d}E(kd,q);function Ne(o){let d=qi();$e(d,new kd(d,o))}Zt.Ma="timingevent";function Rd(o,d){q.call(this,Zt.Ma,o),this.size=d}E(Rd,q);function Rs(o,d){if(typeof o!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){o()},d)}function Ps(){this.g=!0}Ps.prototype.xa=function(){this.g=!1};function hy(o,d,f,v,R,$){o.info(function(){if(o.g)if($)for(var F="",re=$.split("&"),Ee=0;Ee<re.length;Ee++){var se=re[Ee].split("=");if(1<se.length){var Se=se[0];se=se[1];var xe=Se.split("_");F=2<=xe.length&&xe[1]=="type"?F+(Se+"="+se+"&"):F+(Se+"=redacted&")}}else F=null;else F=$;return"XMLHTTP REQ ("+v+") [attempt "+R+"]: "+d+`
`+f+`
`+F})}function py(o,d,f,v,R,$,F){o.info(function(){return"XMLHTTP RESP ("+v+") [ attempt "+R+"]: "+d+`
`+f+`
`+$+" "+F})}function Ln(o,d,f,v){o.info(function(){return"XMLHTTP TEXT ("+d+"): "+my(o,f)+(v?" "+v:"")})}function fy(o,d){o.info(function(){return"TIMEOUT: "+d})}Ps.prototype.info=function(){};function my(o,d){if(!o.g)return d;if(!d)return null;try{var f=JSON.parse(d);if(f){for(o=0;o<f.length;o++)if(Array.isArray(f[o])){var v=f[o];if(!(2>v.length)){var R=v[1];if(Array.isArray(R)&&!(1>R.length)){var $=R[0];if($!="noop"&&$!="stop"&&$!="close")for(var F=1;F<R.length;F++)R[F]=""}}}}return oo(f)}catch{return d}}var Hi={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Pd={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},ho;function Gi(){}E(Gi,co),Gi.prototype.g=function(){return new XMLHttpRequest},Gi.prototype.i=function(){return{}},ho=new Gi;function kt(o,d,f,v){this.j=o,this.i=d,this.l=f,this.R=v||1,this.U=new Ss(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Cd}function Cd(){this.i=null,this.g="",this.h=!1}var $d={},po={};function fo(o,d,f){o.L=1,o.v=Ji(ht(d)),o.m=f,o.P=!0,Nd(o,null)}function Nd(o,d){o.F=Date.now(),Wi(o),o.A=ht(o.v);var f=o.A,v=o.R;Array.isArray(v)||(v=[String(v)]),Wd(f.i,"t",v),o.C=0,f=o.j.J,o.h=new Cd,o.g=dh(o.j,f?d:null,!o.m),0<o.O&&(o.M=new ly(_(o.Y,o,o.g),o.O)),d=o.U,f=o.g,v=o.ca;var R="readystatechange";Array.isArray(R)||(R&&(Ed[0]=R.toString()),R=Ed);for(var $=0;$<R.length;$++){var F=md(f,R[$],v||d.handleEvent,!1,d.h||d);if(!F)break;d.g[F.key]=F}d=o.H?w(o.H):{},o.m?(o.u||(o.u="POST"),d["Content-Type"]="application/x-www-form-urlencoded",o.g.ea(o.A,o.u,o.m,d)):(o.u="GET",o.g.ea(o.A,o.u,null,d)),ks(),hy(o.i,o.u,o.A,o.l,o.R,o.m)}kt.prototype.ca=function(o){o=o.target;let d=this.M;d&&pt(o)==3?d.j():this.Y(o)},kt.prototype.Y=function(o){try{if(o==this.g)e:{let xe=pt(this.g);var d=this.g.Ba();let Mn=this.g.Z();if(!(3>xe)&&(xe!=3||this.g&&(this.h.h||this.g.oa()||eh(this.g)))){this.J||xe!=4||d==7||(d==8||0>=Mn?ks(3):ks(2)),mo(this);var f=this.g.Z();this.X=f;t:if(Dd(this)){var v=eh(this.g);o="";var R=v.length,$=pt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){en(this),Cs(this);var F="";break t}this.h.i=new c.TextDecoder}for(d=0;d<R;d++)this.h.h=!0,o+=this.h.i.decode(v[d],{stream:!($&&d==R-1)});v.length=0,this.h.g+=o,this.C=0,F=this.h.g}else F=this.g.oa();if(this.o=f==200,py(this.i,this.u,this.A,this.l,this.R,xe,f),this.o){if(this.T&&!this.K){t:{if(this.g){var re,Ee=this.g;if((re=Ee.g?Ee.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!N(re)){var se=re;break t}}se=null}if(f=se)Ln(this.i,this.l,f,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,go(this,f);else{this.o=!1,this.s=3,Ne(12),en(this),Cs(this);break e}}if(this.P){f=!0;let Ke;for(;!this.J&&this.C<F.length;)if(Ke=gy(this,F),Ke==po){xe==4&&(this.s=4,Ne(14),f=!1),Ln(this.i,this.l,null,"[Incomplete Response]");break}else if(Ke==$d){this.s=4,Ne(15),Ln(this.i,this.l,F,"[Invalid Chunk]"),f=!1;break}else Ln(this.i,this.l,Ke,null),go(this,Ke);if(Dd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),xe!=4||F.length!=0||this.h.h||(this.s=1,Ne(16),f=!1),this.o=this.o&&f,!f)Ln(this.i,this.l,F,"[Invalid Chunked Response]"),en(this),Cs(this);else if(0<F.length&&!this.W){this.W=!0;var Se=this.j;Se.g==this&&Se.ba&&!Se.M&&(Se.j.info("Great, no buffering proxy detected. Bytes received: "+F.length),Eo(Se),Se.M=!0,Ne(11))}}else Ln(this.i,this.l,F,null),go(this,F);xe==4&&en(this),this.o&&!this.J&&(xe==4?oh(this.j,this):(this.o=!1,Wi(this)))}else Ny(this.g),f==400&&0<F.indexOf("Unknown SID")?(this.s=3,Ne(12)):(this.s=0,Ne(13)),en(this),Cs(this)}}}catch{}finally{}};function Dd(o){return o.g?o.u=="GET"&&o.L!=2&&o.j.Ca:!1}function gy(o,d){var f=o.C,v=d.indexOf(`
`,f);return v==-1?po:(f=Number(d.substring(f,v)),isNaN(f)?$d:(v+=1,v+f>d.length?po:(d=d.slice(v,v+f),o.C=v+f,d)))}kt.prototype.cancel=function(){this.J=!0,en(this)};function Wi(o){o.S=Date.now()+o.I,Ld(o,o.I)}function Ld(o,d){if(o.B!=null)throw Error("WatchDog timer not null");o.B=Rs(_(o.ba,o),d)}function mo(o){o.B&&(c.clearTimeout(o.B),o.B=null)}kt.prototype.ba=function(){this.B=null;let o=Date.now();0<=o-this.S?(fy(this.i,this.A),this.L!=2&&(ks(),Ne(17)),en(this),this.s=2,Cs(this)):Ld(this,this.S-o)};function Cs(o){o.j.G==0||o.J||oh(o.j,o)}function en(o){mo(o);var d=o.M;d&&typeof d.ma=="function"&&d.ma(),o.M=null,Id(o.U),o.g&&(d=o.g,o.g=null,d.abort(),d.ma())}function go(o,d){try{var f=o.j;if(f.G!=0&&(f.g==o||yo(f.h,o))){if(!o.K&&yo(f.h,o)&&f.G==3){try{var v=f.Da.g.parse(d)}catch{v=null}if(Array.isArray(v)&&v.length==3){var R=v;if(R[0]==0){e:if(!f.u){if(f.g)if(f.g.F+3e3<o.F)tr(f),Zi(f);else break e;wo(f),Ne(18)}}else f.za=R[1],0<f.za-f.T&&37500>R[2]&&f.F&&f.v==0&&!f.C&&(f.C=Rs(_(f.Za,f),6e3));if(1>=Md(f.h)&&f.ca){try{f.ca()}catch{}f.ca=void 0}}else nn(f,11)}else if((o.K||f.g==o)&&tr(f),!N(d))for(R=f.Da.g.parse(d),d=0;d<R.length;d++){let se=R[d];if(f.T=se[0],se=se[1],f.G==2)if(se[0]=="c"){f.K=se[1],f.ia=se[2];let Se=se[3];Se!=null&&(f.la=Se,f.j.info("VER="+f.la));let xe=se[4];xe!=null&&(f.Aa=xe,f.j.info("SVER="+f.Aa));let Mn=se[5];Mn!=null&&typeof Mn=="number"&&0<Mn&&(v=1.5*Mn,f.L=v,f.j.info("backChannelRequestTimeoutMs_="+v)),v=f;let Ke=o.g;if(Ke){let sr=Ke.g?Ke.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(sr){var $=v.h;$.g||sr.indexOf("spdy")==-1&&sr.indexOf("quic")==-1&&sr.indexOf("h2")==-1||($.j=$.l,$.g=new Set,$.h&&(_o($,$.h),$.h=null))}if(v.D){let Io=Ke.g?Ke.g.getResponseHeader("X-HTTP-Session-Id"):null;Io&&(v.ya=Io,ae(v.I,v.D,Io))}}f.G=3,f.l&&f.l.ua(),f.ba&&(f.R=Date.now()-o.F,f.j.info("Handshake RTT: "+f.R+"ms")),v=f;var F=o;if(v.qa=uh(v,v.J?v.ia:null,v.W),F.K){Fd(v.h,F);var re=F,Ee=v.L;Ee&&(re.I=Ee),re.B&&(mo(re),Wi(re)),v.g=F}else rh(v);0<f.i.length&&er(f)}else se[0]!="stop"&&se[0]!="close"||nn(f,7);else f.G==3&&(se[0]=="stop"||se[0]=="close"?se[0]=="stop"?nn(f,7):bo(f):se[0]!="noop"&&f.l&&f.l.ta(se),f.v=0)}}ks(4)}catch{}}var yy=class{constructor(o,d){this.g=o,this.map=d}};function Od(o){this.l=o||10,c.PerformanceNavigationTiming?(o=c.performance.getEntriesByType("navigation"),o=0<o.length&&(o[0].nextHopProtocol=="hq"||o[0].nextHopProtocol=="h2")):o=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=o?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Vd(o){return o.h?!0:o.g?o.g.size>=o.j:!1}function Md(o){return o.h?1:o.g?o.g.size:0}function yo(o,d){return o.h?o.h==d:o.g?o.g.has(d):!1}function _o(o,d){o.g?o.g.add(d):o.h=d}function Fd(o,d){o.h&&o.h==d?o.h=null:o.g&&o.g.has(d)&&o.g.delete(d)}Od.prototype.cancel=function(){if(this.i=Ud(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let o of this.g.values())o.cancel();this.g.clear()}};function Ud(o){if(o.h!=null)return o.i.concat(o.h.D);if(o.g!=null&&o.g.size!==0){let d=o.i;for(let f of o.g.values())d=d.concat(f.D);return d}return y(o.i)}function _y(o){if(o.V&&typeof o.V=="function")return o.V();if(typeof Map<"u"&&o instanceof Map||typeof Set<"u"&&o instanceof Set)return Array.from(o.values());if(typeof o=="string")return o.split("");if(l(o)){for(var d=[],f=o.length,v=0;v<f;v++)d.push(o[v]);return d}d=[],f=0;for(v in o)d[f++]=o[v];return d}function vy(o){if(o.na&&typeof o.na=="function")return o.na();if(!o.V||typeof o.V!="function"){if(typeof Map<"u"&&o instanceof Map)return Array.from(o.keys());if(!(typeof Set<"u"&&o instanceof Set)){if(l(o)||typeof o=="string"){var d=[];o=o.length;for(var f=0;f<o;f++)d.push(f);return d}d=[],f=0;for(let v in o)d[f++]=v;return d}}}function Bd(o,d){if(o.forEach&&typeof o.forEach=="function")o.forEach(d,void 0);else if(l(o)||typeof o=="string")Array.prototype.forEach.call(o,d,void 0);else for(var f=vy(o),v=_y(o),R=v.length,$=0;$<R;$++)d.call(void 0,v[$],f&&f[$],o)}var jd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function by(o,d){if(o){o=o.split("&");for(var f=0;f<o.length;f++){var v=o[f].indexOf("="),R=null;if(0<=v){var $=o[f].substring(0,v);R=o[f].substring(v+1)}else $=o[f];d($,R?decodeURIComponent(R.replace(/\+/g," ")):"")}}}function tn(o){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,o instanceof tn){this.h=o.h,Ki(this,o.j),this.o=o.o,this.g=o.g,Qi(this,o.s),this.l=o.l;var d=o.i,f=new Ds;f.i=d.i,d.g&&(f.g=new Map(d.g),f.h=d.h),zd(this,f),this.m=o.m}else o&&(d=String(o).match(jd))?(this.h=!1,Ki(this,d[1]||"",!0),this.o=$s(d[2]||""),this.g=$s(d[3]||"",!0),Qi(this,d[4]),this.l=$s(d[5]||"",!0),zd(this,d[6]||"",!0),this.m=$s(d[7]||"")):(this.h=!1,this.i=new Ds(null,this.h))}tn.prototype.toString=function(){var o=[],d=this.j;d&&o.push(Ns(d,qd,!0),":");var f=this.g;return(f||d=="file")&&(o.push("//"),(d=this.o)&&o.push(Ns(d,qd,!0),"@"),o.push(encodeURIComponent(String(f)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.s,f!=null&&o.push(":",String(f))),(f=this.l)&&(this.g&&f.charAt(0)!="/"&&o.push("/"),o.push(Ns(f,f.charAt(0)=="/"?Iy:Ey,!0))),(f=this.i.toString())&&o.push("?",f),(f=this.m)&&o.push("#",Ns(f,Ay)),o.join("")};function ht(o){return new tn(o)}function Ki(o,d,f){o.j=f?$s(d,!0):d,o.j&&(o.j=o.j.replace(/:$/,""))}function Qi(o,d){if(d){if(d=Number(d),isNaN(d)||0>d)throw Error("Bad port number "+d);o.s=d}else o.s=null}function zd(o,d,f){d instanceof Ds?(o.i=d,Sy(o.i,o.h)):(f||(d=Ns(d,Ty)),o.i=new Ds(d,o.h))}function ae(o,d,f){o.i.set(d,f)}function Ji(o){return ae(o,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),o}function $s(o,d){return o?d?decodeURI(o.replace(/%25/g,"%2525")):decodeURIComponent(o):""}function Ns(o,d,f){return typeof o=="string"?(o=encodeURI(o).replace(d,wy),f&&(o=o.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),o):null}function wy(o){return o=o.charCodeAt(0),"%"+(o>>4&15).toString(16)+(o&15).toString(16)}var qd=/[#\/\?@]/g,Ey=/[#\?:]/g,Iy=/[#\?]/g,Ty=/[#\?@]/g,Ay=/#/g;function Ds(o,d){this.h=this.g=null,this.i=o||null,this.j=!!d}function Rt(o){o.g||(o.g=new Map,o.h=0,o.i&&by(o.i,function(d,f){o.add(decodeURIComponent(d.replace(/\+/g," ")),f)}))}n=Ds.prototype,n.add=function(o,d){Rt(this),this.i=null,o=On(this,o);var f=this.g.get(o);return f||this.g.set(o,f=[]),f.push(d),this.h+=1,this};function Hd(o,d){Rt(o),d=On(o,d),o.g.has(d)&&(o.i=null,o.h-=o.g.get(d).length,o.g.delete(d))}function Gd(o,d){return Rt(o),d=On(o,d),o.g.has(d)}n.forEach=function(o,d){Rt(this),this.g.forEach(function(f,v){f.forEach(function(R){o.call(d,R,v,this)},this)},this)},n.na=function(){Rt(this);let o=Array.from(this.g.values()),d=Array.from(this.g.keys()),f=[];for(let v=0;v<d.length;v++){let R=o[v];for(let $=0;$<R.length;$++)f.push(d[v])}return f},n.V=function(o){Rt(this);let d=[];if(typeof o=="string")Gd(this,o)&&(d=d.concat(this.g.get(On(this,o))));else{o=Array.from(this.g.values());for(let f=0;f<o.length;f++)d=d.concat(o[f])}return d},n.set=function(o,d){return Rt(this),this.i=null,o=On(this,o),Gd(this,o)&&(this.h-=this.g.get(o).length),this.g.set(o,[d]),this.h+=1,this},n.get=function(o,d){return o?(o=this.V(o),0<o.length?String(o[0]):d):d};function Wd(o,d,f){Hd(o,d),0<f.length&&(o.i=null,o.g.set(On(o,d),y(f)),o.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let o=[],d=Array.from(this.g.keys());for(var f=0;f<d.length;f++){var v=d[f];let $=encodeURIComponent(String(v)),F=this.V(v);for(v=0;v<F.length;v++){var R=$;F[v]!==""&&(R+="="+encodeURIComponent(String(F[v]))),o.push(R)}}return this.i=o.join("&")};function On(o,d){return d=String(d),o.j&&(d=d.toLowerCase()),d}function Sy(o,d){d&&!o.j&&(Rt(o),o.i=null,o.g.forEach(function(f,v){var R=v.toLowerCase();v!=R&&(Hd(this,v),Wd(this,R,f))},o)),o.j=d}function xy(o,d){let f=new Ps;if(c.Image){let v=new Image;v.onload=b(Pt,f,"TestLoadImage: loaded",!0,d,v),v.onerror=b(Pt,f,"TestLoadImage: error",!1,d,v),v.onabort=b(Pt,f,"TestLoadImage: abort",!1,d,v),v.ontimeout=b(Pt,f,"TestLoadImage: timeout",!1,d,v),c.setTimeout(function(){v.ontimeout&&v.ontimeout()},1e4),v.src=o}else d(!1)}function ky(o,d){let f=new Ps,v=new AbortController,R=setTimeout(()=>{v.abort(),Pt(f,"TestPingServer: timeout",!1,d)},1e4);fetch(o,{signal:v.signal}).then($=>{clearTimeout(R),$.ok?Pt(f,"TestPingServer: ok",!0,d):Pt(f,"TestPingServer: server error",!1,d)}).catch(()=>{clearTimeout(R),Pt(f,"TestPingServer: error",!1,d)})}function Pt(o,d,f,v,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),v(f)}catch{}}function Ry(){this.g=new dy}function Py(o,d,f){let v=f||"";try{Bd(o,function(R,$){let F=R;u(R)&&(F=oo(R)),d.push(v+$+"="+encodeURIComponent(F))})}catch(R){throw d.push(v+"type="+encodeURIComponent("_badmap")),R}}function Ls(o){this.l=o.Ub||null,this.j=o.eb||!1}E(Ls,co),Ls.prototype.g=function(){return new Yi(this.l,this.j)},Ls.prototype.i=(function(o){return function(){return o}})({});function Yi(o,d){Ae.call(this),this.D=o,this.o=d,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}E(Yi,Ae),n=Yi.prototype,n.open=function(o,d){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=o,this.A=d,this.readyState=1,Vs(this)},n.send=function(o){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let d={headers:this.u,method:this.B,credentials:this.m,cache:void 0};o&&(d.body=o),(this.D||c).fetch(new Request(this.A,d)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Os(this)),this.readyState=0},n.Sa=function(o){if(this.g&&(this.l=o,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=o.headers,this.readyState=2,Vs(this)),this.g&&(this.readyState=3,Vs(this),this.g)))if(this.responseType==="arraybuffer")o.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in o){if(this.j=o.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;Kd(this)}else o.text().then(this.Ra.bind(this),this.ga.bind(this))};function Kd(o){o.j.read().then(o.Pa.bind(o)).catch(o.ga.bind(o))}n.Pa=function(o){if(this.g){if(this.o&&o.value)this.response.push(o.value);else if(!this.o){var d=o.value?o.value:new Uint8Array(0);(d=this.v.decode(d,{stream:!o.done}))&&(this.response=this.responseText+=d)}o.done?Os(this):Vs(this),this.readyState==3&&Kd(this)}},n.Ra=function(o){this.g&&(this.response=this.responseText=o,Os(this))},n.Qa=function(o){this.g&&(this.response=o,Os(this))},n.ga=function(){this.g&&Os(this)};function Os(o){o.readyState=4,o.l=null,o.j=null,o.v=null,Vs(o)}n.setRequestHeader=function(o,d){this.u.append(o,d)},n.getResponseHeader=function(o){return this.h&&this.h.get(o.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let o=[],d=this.h.entries();for(var f=d.next();!f.done;)f=f.value,o.push(f[0]+": "+f[1]),f=d.next();return o.join(`\r
`)};function Vs(o){o.onreadystatechange&&o.onreadystatechange.call(o)}Object.defineProperty(Yi.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(o){this.m=o?"include":"same-origin"}});function Qd(o){let d="";return H(o,function(f,v){d+=v,d+=":",d+=f,d+=`\r
`}),d}function vo(o,d,f){e:{for(v in f){var v=!1;break e}v=!0}v||(f=Qd(f),typeof o=="string"?f!=null&&encodeURIComponent(String(f)):ae(o,d,f))}function ue(o){Ae.call(this),this.headers=new Map,this.o=o||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}E(ue,Ae);var Cy=/^https?$/i,$y=["POST","PUT"];n=ue.prototype,n.Ha=function(o){this.J=o},n.ea=function(o,d,f,v){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+o);d=d?d.toUpperCase():"GET",this.D=o,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():ho.g(),this.v=this.o?Td(this.o):Td(ho),this.g.onreadystatechange=_(this.Ea,this);try{this.B=!0,this.g.open(d,String(o),!0),this.B=!1}catch($){Jd(this,$);return}if(o=f||"",f=new Map(this.headers),v)if(Object.getPrototypeOf(v)===Object.prototype)for(var R in v)f.set(R,v[R]);else if(typeof v.keys=="function"&&typeof v.get=="function")for(let $ of v.keys())f.set($,v.get($));else throw Error("Unknown input type for opt_headers: "+String(v));v=Array.from(f.keys()).find($=>$.toLowerCase()=="content-type"),R=c.FormData&&o instanceof c.FormData,!(0<=Array.prototype.indexOf.call($y,d,void 0))||v||R||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[$,F]of f)this.g.setRequestHeader($,F);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{Zd(this),this.u=!0,this.g.send(o),this.u=!1}catch($){Jd(this,$)}};function Jd(o,d){o.h=!1,o.g&&(o.j=!0,o.g.abort(),o.j=!1),o.l=d,o.m=5,Yd(o),Xi(o)}function Yd(o){o.A||(o.A=!0,$e(o,"complete"),$e(o,"error"))}n.abort=function(o){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=o||7,$e(this,"complete"),$e(this,"abort"),Xi(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Xi(this,!0)),ue.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?Xd(this):this.bb())},n.bb=function(){Xd(this)};function Xd(o){if(o.h&&typeof a<"u"&&(!o.v[1]||pt(o)!=4||o.Z()!=2)){if(o.u&&pt(o)==4)bd(o.Ea,0,o);else if($e(o,"readystatechange"),pt(o)==4){o.h=!1;try{let F=o.Z();e:switch(F){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var d=!0;break e;default:d=!1}var f;if(!(f=d)){var v;if(v=F===0){var R=String(o.D).match(jd)[1]||null;!R&&c.self&&c.self.location&&(R=c.self.location.protocol.slice(0,-1)),v=!Cy.test(R?R.toLowerCase():"")}f=v}if(f)$e(o,"complete"),$e(o,"success");else{o.m=6;try{var $=2<pt(o)?o.g.statusText:""}catch{$=""}o.l=$+" ["+o.Z()+"]",Yd(o)}}finally{Xi(o)}}}}function Xi(o,d){if(o.g){Zd(o);let f=o.g,v=o.v[0]?()=>{}:null;o.g=null,o.v=null,d||$e(o,"ready");try{f.onreadystatechange=v}catch{}}}function Zd(o){o.I&&(c.clearTimeout(o.I),o.I=null)}n.isActive=function(){return!!this.g};function pt(o){return o.g?o.g.readyState:0}n.Z=function(){try{return 2<pt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(o){if(this.g){var d=this.g.responseText;return o&&d.indexOf(o)==0&&(d=d.substring(o.length)),uy(d)}};function eh(o){try{if(!o.g)return null;if("response"in o.g)return o.g.response;switch(o.H){case"":case"text":return o.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in o.g)return o.g.mozResponseArrayBuffer}return null}catch{return null}}function Ny(o){let d={};o=(o.g&&2<=pt(o)&&o.g.getAllResponseHeaders()||"").split(`\r
`);for(let v=0;v<o.length;v++){if(N(o[v]))continue;var f=k(o[v]);let R=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let $=d[R]||[];d[R]=$,$.push(f)}S(d,function(v){return v.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ms(o,d,f){return f&&f.internalChannelParams&&f.internalChannelParams[o]||d}function th(o){this.Aa=0,this.i=[],this.j=new Ps,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Ms("failFast",!1,o),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Ms("baseRetryDelayMs",5e3,o),this.cb=Ms("retryDelaySeedMs",1e4,o),this.Wa=Ms("forwardChannelMaxRetries",2,o),this.wa=Ms("forwardChannelRequestTimeoutMs",2e4,o),this.pa=o&&o.xmlHttpFactory||void 0,this.Xa=o&&o.Tb||void 0,this.Ca=o&&o.useFetchStreams||!1,this.L=void 0,this.J=o&&o.supportsCrossDomainXhr||!1,this.K="",this.h=new Od(o&&o.concurrentRequestLimit),this.Da=new Ry,this.P=o&&o.fastHandshake||!1,this.O=o&&o.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=o&&o.Rb||!1,o&&o.xa&&this.j.xa(),o&&o.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&o&&o.detectBufferingProxy||!1,this.ja=void 0,o&&o.longPollingTimeout&&0<o.longPollingTimeout&&(this.ja=o.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=th.prototype,n.la=8,n.G=1,n.connect=function(o,d,f,v){Ne(0),this.W=o,this.H=d||{},f&&v!==void 0&&(this.H.OSID=f,this.H.OAID=v),this.F=this.X,this.I=uh(this,null,this.W),er(this)};function bo(o){if(nh(o),o.G==3){var d=o.U++,f=ht(o.I);if(ae(f,"SID",o.K),ae(f,"RID",d),ae(f,"TYPE","terminate"),Fs(o,f),d=new kt(o,o.j,d),d.L=2,d.v=Ji(ht(f)),f=!1,c.navigator&&c.navigator.sendBeacon)try{f=c.navigator.sendBeacon(d.v.toString(),"")}catch{}!f&&c.Image&&(new Image().src=d.v,f=!0),f||(d.g=dh(d.j,null),d.g.ea(d.v)),d.F=Date.now(),Wi(d)}lh(o)}function Zi(o){o.g&&(Eo(o),o.g.cancel(),o.g=null)}function nh(o){Zi(o),o.u&&(c.clearTimeout(o.u),o.u=null),tr(o),o.h.cancel(),o.s&&(typeof o.s=="number"&&c.clearTimeout(o.s),o.s=null)}function er(o){if(!Vd(o.h)&&!o.s){o.s=!0;var d=o.Ga;Xt||dt(),Be||(Xt(),Be=!0),Ze.add(d,o),o.B=0}}function Dy(o,d){return Md(o.h)>=o.h.j-(o.s?1:0)?!1:o.s?(o.i=d.D.concat(o.i),!0):o.G==1||o.G==2||o.B>=(o.Va?0:o.Wa)?!1:(o.s=Rs(_(o.Ga,o,d),ch(o,o.B)),o.B++,!0)}n.Ga=function(o){if(this.s)if(this.s=null,this.G==1){if(!o){this.U=Math.floor(1e5*Math.random()),o=this.U++;let R=new kt(this,this.j,o),$=this.o;if(this.S&&($?($=w($),x($,this.S)):$=this.S),this.m!==null||this.O||(R.H=$,$=null),this.P)e:{for(var d=0,f=0;f<this.i.length;f++){t:{var v=this.i[f];if("__data__"in v.map&&(v=v.map.__data__,typeof v=="string")){v=v.length;break t}v=void 0}if(v===void 0)break;if(d+=v,4096<d){d=f;break e}if(d===4096||f===this.i.length-1){d=f+1;break e}}d=1e3}else d=1e3;d=ih(this,R,d),f=ht(this.I),ae(f,"RID",o),ae(f,"CVER",22),this.D&&ae(f,"X-HTTP-Session-Id",this.D),Fs(this,f),$&&(this.O?d="headers="+encodeURIComponent(String(Qd($)))+"&"+d:this.m&&vo(f,this.m,$)),_o(this.h,R),this.Ua&&ae(f,"TYPE","init"),this.P?(ae(f,"$req",d),ae(f,"SID","null"),R.T=!0,fo(R,f,null)):fo(R,f,d),this.G=2}}else this.G==3&&(o?sh(this,o):this.i.length==0||Vd(this.h)||sh(this))};function sh(o,d){var f;d?f=d.l:f=o.U++;let v=ht(o.I);ae(v,"SID",o.K),ae(v,"RID",f),ae(v,"AID",o.T),Fs(o,v),o.m&&o.o&&vo(v,o.m,o.o),f=new kt(o,o.j,f,o.B+1),o.m===null&&(f.H=o.o),d&&(o.i=d.D.concat(o.i)),d=ih(o,f,1e3),f.I=Math.round(.5*o.wa)+Math.round(.5*o.wa*Math.random()),_o(o.h,f),fo(f,v,d)}function Fs(o,d){o.H&&H(o.H,function(f,v){ae(d,v,f)}),o.l&&Bd({},function(f,v){ae(d,v,f)})}function ih(o,d,f){f=Math.min(o.i.length,f);var v=o.l?_(o.l.Na,o.l,o):null;e:{var R=o.i;let $=-1;for(;;){let F=["count="+f];$==-1?0<f?($=R[0].g,F.push("ofs="+$)):$=0:F.push("ofs="+$);let re=!0;for(let Ee=0;Ee<f;Ee++){let se=R[Ee].g,Se=R[Ee].map;if(se-=$,0>se)$=Math.max(0,R[Ee].g-100),re=!1;else try{Py(Se,F,"req"+se+"_")}catch{v&&v(Se)}}if(re){v=F.join("&");break e}}}return o=o.i.splice(0,f),d.D=o,v}function rh(o){if(!o.g&&!o.u){o.Y=1;var d=o.Fa;Xt||dt(),Be||(Xt(),Be=!0),Ze.add(d,o),o.v=0}}function wo(o){return o.g||o.u||3<=o.v?!1:(o.Y++,o.u=Rs(_(o.Fa,o),ch(o,o.v)),o.v++,!0)}n.Fa=function(){if(this.u=null,ah(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var o=2*this.R;this.j.info("BP detection timer enabled: "+o),this.A=Rs(_(this.ab,this),o)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Ne(10),Zi(this),ah(this))};function Eo(o){o.A!=null&&(c.clearTimeout(o.A),o.A=null)}function ah(o){o.g=new kt(o,o.j,"rpc",o.Y),o.m===null&&(o.g.H=o.o),o.g.O=0;var d=ht(o.qa);ae(d,"RID","rpc"),ae(d,"SID",o.K),ae(d,"AID",o.T),ae(d,"CI",o.F?"0":"1"),!o.F&&o.ja&&ae(d,"TO",o.ja),ae(d,"TYPE","xmlhttp"),Fs(o,d),o.m&&o.o&&vo(d,o.m,o.o),o.L&&(o.g.I=o.L);var f=o.g;o=o.ia,f.L=1,f.v=Ji(ht(d)),f.m=null,f.P=!0,Nd(f,o)}n.Za=function(){this.C!=null&&(this.C=null,Zi(this),wo(this),Ne(19))};function tr(o){o.C!=null&&(c.clearTimeout(o.C),o.C=null)}function oh(o,d){var f=null;if(o.g==d){tr(o),Eo(o),o.g=null;var v=2}else if(yo(o.h,d))f=d.D,Fd(o.h,d),v=1;else return;if(o.G!=0){if(d.o)if(v==1){f=d.m?d.m.length:0,d=Date.now()-d.F;var R=o.B;v=qi(),$e(v,new Rd(v,f)),er(o)}else rh(o);else if(R=d.s,R==3||R==0&&0<d.X||!(v==1&&Dy(o,d)||v==2&&wo(o)))switch(f&&0<f.length&&(d=o.h,d.i=d.i.concat(f)),R){case 1:nn(o,5);break;case 4:nn(o,10);break;case 3:nn(o,6);break;default:nn(o,2)}}}function ch(o,d){let f=o.Ta+Math.floor(Math.random()*o.cb);return o.isActive()||(f*=2),f*d}function nn(o,d){if(o.j.info("Error code "+d),d==2){var f=_(o.fb,o),v=o.Xa;let R=!v;v=new tn(v||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||Ki(v,"https"),Ji(v),R?xy(v.toString(),f):ky(v.toString(),f)}else Ne(2);o.G=0,o.l&&o.l.sa(d),lh(o),nh(o)}n.fb=function(o){o?(this.j.info("Successfully pinged google.com"),Ne(2)):(this.j.info("Failed to ping google.com"),Ne(1))};function lh(o){if(o.G=0,o.ka=[],o.l){let d=Ud(o.h);(d.length!=0||o.i.length!=0)&&(A(o.ka,d),A(o.ka,o.i),o.h.i.length=0,y(o.i),o.i.length=0),o.l.ra()}}function uh(o,d,f){var v=f instanceof tn?ht(f):new tn(f);if(v.g!="")d&&(v.g=d+"."+v.g),Qi(v,v.s);else{var R=c.location;v=R.protocol,d=d?d+"."+R.hostname:R.hostname,R=+R.port;var $=new tn(null);v&&Ki($,v),d&&($.g=d),R&&Qi($,R),f&&($.l=f),v=$}return f=o.D,d=o.ya,f&&d&&ae(v,f,d),ae(v,"VER",o.la),Fs(o,v),v}function dh(o,d,f){if(d&&!o.J)throw Error("Can't create secondary domain capable XhrIo object.");return d=o.Ca&&!o.pa?new ue(new Ls({eb:f})):new ue(o.pa),d.Ha(o.J),d}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function hh(){}n=hh.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function nr(){}nr.prototype.g=function(o,d){return new Oe(o,d)};function Oe(o,d){Ae.call(this),this.g=new th(d),this.l=o,this.h=d&&d.messageUrlParams||null,o=d&&d.messageHeaders||null,d&&d.clientProtocolHeaderRequired&&(o?o["X-Client-Protocol"]="webchannel":o={"X-Client-Protocol":"webchannel"}),this.g.o=o,o=d&&d.initMessageHeaders||null,d&&d.messageContentType&&(o?o["X-WebChannel-Content-Type"]=d.messageContentType:o={"X-WebChannel-Content-Type":d.messageContentType}),d&&d.va&&(o?o["X-WebChannel-Client-Profile"]=d.va:o={"X-WebChannel-Client-Profile":d.va}),this.g.S=o,(o=d&&d.Sb)&&!N(o)&&(this.g.m=o),this.v=d&&d.supportsCrossDomainXhr||!1,this.u=d&&d.sendRawJson||!1,(d=d&&d.httpSessionIdParam)&&!N(d)&&(this.g.D=d,o=this.h,o!==null&&d in o&&(o=this.h,d in o&&delete o[d])),this.j=new Vn(this)}E(Oe,Ae),Oe.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Oe.prototype.close=function(){bo(this.g)},Oe.prototype.o=function(o){var d=this.g;if(typeof o=="string"){var f={};f.__data__=o,o=f}else this.u&&(f={},f.__data__=oo(o),o=f);d.i.push(new yy(d.Ya++,o)),d.G==3&&er(d)},Oe.prototype.N=function(){this.g.l=null,delete this.j,bo(this.g),delete this.g,Oe.aa.N.call(this)};function ph(o){lo.call(this),o.__headers__&&(this.headers=o.__headers__,this.statusCode=o.__status__,delete o.__headers__,delete o.__status__);var d=o.__sm__;if(d){e:{for(let f in d){o=f;break e}o=void 0}(this.i=o)&&(o=this.i,d=d!==null&&o in d?d[o]:void 0),this.data=d}else this.data=o}E(ph,lo);function fh(){uo.call(this),this.status=1}E(fh,uo);function Vn(o){this.g=o}E(Vn,hh),Vn.prototype.ua=function(){$e(this.g,"a")},Vn.prototype.ta=function(o){$e(this.g,new ph(o))},Vn.prototype.sa=function(o){$e(this.g,new fh)},Vn.prototype.ra=function(){$e(this.g,"b")},nr.prototype.createWebChannel=nr.prototype.g,Oe.prototype.send=Oe.prototype.o,Oe.prototype.open=Oe.prototype.m,Oe.prototype.close=Oe.prototype.close,Cc=vt.createWebChannelTransport=function(){return new nr},Pc=vt.getStatEventTarget=function(){return qi()},Rc=vt.Event=Zt,Kr=vt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Hi.NO_ERROR=0,Hi.TIMEOUT=8,Hi.HTTP_ERROR=6,oi=vt.ErrorCode=Hi,Pd.COMPLETE="complete",kc=vt.EventType=Pd,Ad.EventType=xs,xs.OPEN="a",xs.CLOSE="b",xs.ERROR="c",xs.MESSAGE="d",Ae.prototype.listen=Ae.prototype.K,qn=vt.WebChannel=Ad,Hb=vt.FetchXmlHttpFactory=Ls,ue.prototype.listenOnce=ue.prototype.L,ue.prototype.getLastError=ue.prototype.Ka,ue.prototype.getLastErrorCode=ue.prototype.Ba,ue.prototype.getStatus=ue.prototype.Z,ue.prototype.getResponseJson=ue.prototype.Oa,ue.prototype.getResponseText=ue.prototype.oa,ue.prototype.send=ue.prototype.ea,ue.prototype.setWithCredentials=ue.prototype.Ha,xc=vt.XhrIo=ue}).apply(typeof Wr<"u"?Wr:typeof self<"u"?self:typeof window<"u"?window:{});var Gp="@firebase/firestore",Wp="4.8.0";var be=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};be.UNAUTHENTICATED=new be(null),be.GOOGLE_CREDENTIALS=new be("google-credentials-uid"),be.FIRST_PARTY=new be("first-party-uid"),be.MOCK_USER=new be("mock-user");var ms="11.10.0";var _n=new $t("@firebase/firestore");function Hn(){return _n.logLevel}function B(n,...e){if(_n.logLevel<=ee.DEBUG){let t=e.map(wu);_n.debug(`Firestore (${ms}): ${n}`,...t)}}function Et(n,...e){if(_n.logLevel<=ee.ERROR){let t=e.map(wu);_n.error(`Firestore (${ms}): ${n}`,...t)}}function zt(n,...e){if(_n.logLevel<=ee.WARN){let t=e.map(wu);_n.warn(`Firestore (${ms}): ${n}`,...t)}}function wu(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function W(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,Bf(n,s,t)}function Bf(n,e,t){let s=`FIRESTORE (${ms}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw Et(s),new Error(s)}function ie(n,e,t,s){let i="Unexpected state";typeof t=="string"?i=t:s=t,n||Bf(e,i,s)}function J(n,e){return n}var D={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},U=class extends Ve{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var bt=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};var ta=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Oc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(be.UNAUTHENTICATED)))}shutdown(){}},Vc=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Mc=class{constructor(e){this.t=e,this.currentUser=be.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){ie(this.o===void 0,42304);let s=this.i,i=l=>this.i!==s?(s=this.i,t(l)):Promise.resolve(),r=new bt;this.o=()=>{this.i++,this.currentUser=this.u(),r.resolve(),r=new bt,e.enqueueRetryable((()=>i(this.currentUser)))};let a=()=>{let l=r;e.enqueueRetryable((async()=>{await l.promise,await i(this.currentUser)}))},c=l=>{B("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),a())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){let l=this.t.getImmediate({optional:!0});l?c(l):(B("FirebaseAuthCredentialsProvider","Auth not yet detected"),r.resolve(),r=new bt)}}),0),a()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?(B("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(ie(typeof s.accessToken=="string",31837,{l:s}),new ta(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return ie(e===null||typeof e=="string",2055,{h:e}),new be(e)}},Fc=class{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=be.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Uc=class{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new Fc(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(be.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},na=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Bc=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Me(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){ie(this.o===void 0,3512);let s=r=>{r.error!=null&&B("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${r.error.message}`);let a=r.token!==this.m;return this.m=r.token,B("FirebaseAppCheckTokenProvider",`Received ${a?"new":"existing"} token.`),a?t(r.token):Promise.resolve()};this.o=r=>{e.enqueueRetryable((()=>s(r)))};let i=r=>{B("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=r,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((r=>i(r))),setTimeout((()=>{if(!this.appCheck){let r=this.V.getImmediate({optional:!0});r?i(r):B("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new na(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(ie(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new na(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function Gb(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}function jf(){return new TextEncoder}var pi=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),s="";for(;s.length<20;){let i=Gb(40);for(let r=0;r<i.length;++r)s.length<20&&i[r]<t&&(s+=e.charAt(i[r]%62))}return s}};function X(n,e){return n<e?-1:n>e?1:0}function jc(n,e){let t=0;for(;t<n.length&&t<e.length;){let s=n.codePointAt(t),i=e.codePointAt(t);if(s!==i){if(s<128&&i<128)return X(s,i);{let r=jf(),a=Wb(r.encode(Kp(n,t)),r.encode(Kp(e,t)));return a!==0?a:X(s,i)}}t+=s>65535?2:1}return X(n.length,e.length)}function Kp(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function Wb(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return X(n[t],e[t]);return X(n.length,e.length)}function Zn(n,e,t){return n.length===e.length&&n.every(((s,i)=>t(s,e[i])))}var Qp="__name__",sa=class n{constructor(e,t,s){t===void 0?t=0:t>e.length&&W(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&W(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let s=Math.min(e.length,t.length);for(let i=0;i<s;i++){let r=n.compareSegments(e.get(i),t.get(i));if(r!==0)return r}return X(e.length,t.length)}static compareSegments(e,t){let s=n.isNumericId(e),i=n.isNumericId(t);return s&&!i?-1:!s&&i?1:s&&i?n.extractNumericId(e).compare(n.extractNumericId(t)):jc(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return _t.fromString(e.substring(4,e.length-2))}},ce=class n extends sa{construct(e,t,s){return new n(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let s of e){if(s.indexOf("//")>=0)throw new U(D.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((i=>i.length>0)))}return new n(t)}static emptyPath(){return new n([])}},Kb=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Ue=class n extends sa{construct(e,t,s){return new n(e,t,s)}static isValidIdentifier(e){return Kb.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Qp}static keyField(){return new n([Qp])}static fromServerFormat(e){let t=[],s="",i=0,r=()=>{if(s.length===0)throw new U(D.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""},a=!1;for(;i<e.length;){let c=e[i];if(c==="\\"){if(i+1===e.length)throw new U(D.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let l=e[i+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new U(D.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=l,i+=2}else c==="`"?(a=!a,i++):c!=="."||a?(s+=c,i++):(r(),i++)}if(r(),a)throw new U(D.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var G=class n{constructor(e){this.path=e}static fromPath(e){return new n(ce.fromString(e))}static fromName(e){return new n(ce.fromString(e).popFirst(5))}static empty(){return new n(ce.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ce.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ce.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ce(e.slice()))}};function zf(n,e,t){if(!t)throw new U(D.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function Qb(n,e,t,s){if(e===!0&&s===!0)throw new U(D.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Jp(n){if(!G.isDocumentKey(n))throw new U(D.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Yp(n){if(G.isDocumentKey(n))throw new U(D.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function qf(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function Da(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":W(12329,{type:typeof n})}function Mt(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new U(D.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=Da(n);throw new U(D.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function ge(n,e){let t={typeString:n};return e&&(t.value=e),t}function Si(n,e){if(!qf(n))throw new U(D.INVALID_ARGUMENT,"JSON must be an object");let t;for(let s in e)if(e[s]){let i=e[s].typeString,r="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}let a=n[s];if(i&&typeof a!==i){t=`JSON field '${s}' must be a ${i}.`;break}if(r!==void 0&&a!==r.value){t=`Expected '${s}' field to equal '${r.value}'`;break}}if(t)throw new U(D.INVALID_ARGUMENT,t);return!0}var Xp=-62135596800,Zp=1e6,ye=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*Zp);return new n(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new U(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new U(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Xp)throw new U(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new U(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Zp}_compareTo(e){return this.seconds===e.seconds?X(this.nanoseconds,e.nanoseconds):X(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Si(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Xp;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};ye._jsonSchemaVersion="firestore/timestamp/1.0",ye._jsonSchema={type:ge("string",ye._jsonSchemaVersion),seconds:ge("number"),nanoseconds:ge("number")};var Y=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new ye(0,0))}static max(){return new n(new ye(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var fi=-1,zc=class{constructor(e,t,s,i){this.indexId=e,this.collectionGroup=t,this.fields=s,this.indexState=i}};zc.UNKNOWN_ID=-1;function Jb(n,e){let t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,i=Y.fromTimestamp(s===1e9?new ye(t+1,0):new ye(t,s));return new vn(i,G.empty(),e)}function Yb(n){return new vn(n.readTime,n.key,fi)}var vn=class n{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new n(Y.min(),G.empty(),fi)}static max(){return new n(Y.max(),G.empty(),fi)}};function Xb(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=G.comparator(n.documentKey,e.documentKey),t!==0?t:X(n.largestBatchId,e.largestBatchId))}var Zb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",qc=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};async function gs(n){if(n.code!==D.FAILED_PRECONDITION||n.message!==Zb)throw n;B("LocalStore","Unexpectedly lost primary lease")}var O=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&W(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((s,i)=>{this.nextCallback=r=>{this.wrapSuccess(e,r).next(s,i)},this.catchCallback=r=>{this.wrapFailure(t,r).next(s,i)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,s)=>{t(e)}))}static reject(e){return new n(((t,s)=>{s(e)}))}static waitFor(e){return new n(((t,s)=>{let i=0,r=0,a=!1;e.forEach((c=>{++i,c.next((()=>{++r,a&&r===i&&t()}),(l=>s(l)))})),a=!0,r===i&&t()}))}static or(e){let t=n.resolve(!1);for(let s of e)t=t.next((i=>i?n.resolve(i):s()));return t}static forEach(e,t){let s=[];return e.forEach(((i,r)=>{s.push(t.call(this,i,r))})),this.waitFor(s)}static mapArray(e,t){return new n(((s,i)=>{let r=e.length,a=new Array(r),c=0;for(let l=0;l<r;l++){let u=l;t(e[u]).next((p=>{a[u]=p,++c,c===r&&s(a)}),(p=>i(p)))}}))}static doWhile(e,t){return new n(((s,i)=>{let r=()=>{e()===!0?t().next((()=>{r()}),i):s()};r()}))}};function ew(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ys(n){return n.name==="IndexedDbTransactionError"}var es=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};es.ue=-1;var Eu=-1;function La(n){return n==null}function mi(n){return n===0&&1/n==-1/0}function tw(n){return typeof n=="number"&&Number.isInteger(n)&&!mi(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var Hf="";function nw(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=ef(e)),e=sw(n.get(t),e);return ef(e)}function sw(n,e){let t=e,s=n.length;for(let i=0;i<s;i++){let r=n.charAt(i);switch(r){case"\0":t+="";break;case Hf:t+="";break;default:t+=r}}return t}function ef(n){return n+Hf+""}var iw="remoteDocuments",Gf="owner";var Wf="mutationQueues";var Kf="mutations";var Qf="documentMutations",rw="remoteDocumentsV14";var Jf="remoteDocumentGlobal";var Yf="targets";var Xf="targetDocuments";var Zf="targetGlobal",em="collectionParents";var tm="clientMetadata";var nm="bundles";var sm="namedQueries";var aw="indexConfiguration";var ow="indexState";var cw="indexEntries";var im="documentOverlays";var lw="globals";var uw=[Wf,Kf,Qf,iw,Yf,Gf,Zf,Xf,tm,Jf,em,nm,sm],xT=[...uw,im],dw=[Wf,Kf,Qf,rw,Yf,Gf,Zf,Xf,tm,Jf,em,nm,sm,im],hw=dw,pw=[...hw,aw,ow,cw];var kT=[...pw,lw];function tf(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function Kt(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function rm(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var de=class n{constructor(e,t){this.comparator=e,this.root=t||it.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,it.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,it.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){let i=this.comparator(e,s.key);if(i===0)return t+s.left.size;i<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){let e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Qn(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Qn(this.root,e,this.comparator,!1)}getReverseIterator(){return new Qn(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Qn(this.root,e,this.comparator,!0)}},Qn=class{constructor(e,t,s,i){this.isReverse=i,this.nodeStack=[];let r=1;for(;!e.isEmpty();)if(r=t?s(e.key,t):1,t&&i&&(r*=-1),r<0)e=this.isReverse?e.left:e.right;else{if(r===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},it=class n{constructor(e,t,s,i,r){this.key=e,this.value=t,this.color=s??n.RED,this.left=i??n.EMPTY,this.right=r??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,i,r){return new n(e??this.key,t??this.value,s??this.color,i??this.left,r??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let i=this,r=s(e,i.key);return i=r<0?i.copy(null,null,null,i.left.insert(e,t,s),null):r===0?i.copy(null,t,null,null,null):i.copy(null,null,null,null,i.right.insert(e,t,s)),i.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,i=this;if(t(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,t),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),t(e,i.key)===0){if(i.right.isEmpty())return n.EMPTY;s=i.right.min(),i=i.copy(s.key,s.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,t))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw W(43730,{key:this.key,value:this.value});if(this.right.isRed())throw W(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw W(27949);return e+(this.isRed()?0:1)}};it.EMPTY=null,it.RED=!0,it.BLACK=!1;it.EMPTY=new class{constructor(){this.size=0}get key(){throw W(57766)}get value(){throw W(16141)}get color(){throw W(16727)}get left(){throw W(29726)}get right(){throw W(36894)}copy(e,t,s,i,r){return this}insert(e,t,s){return new it(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var we=class n{constructor(e){this.comparator=e,this.data=new de(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){let s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){let i=s.getNext();if(this.comparator(i.key,e[1])>=0)return;t(i.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new ia(this.data.getIterator())}getIteratorFrom(e){return new ia(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){let i=t.getNext().key,r=s.getNext().key;if(this.comparator(i,r)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},ia=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var He=class n{constructor(e){this.fields=e,e.sort(Ue.comparator)}static empty(){return new n([])}unionWith(e){let t=new we(Ue.comparator);for(let s of this.fields)t=t.add(s);for(let s of e)t=t.add(s);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Zn(this.fields,e.fields,((t,s)=>t.isEqual(s)))}};var ra=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Pe=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(i){try{return atob(i)}catch(r){throw typeof DOMException<"u"&&r instanceof DOMException?new ra("Invalid base64 string: "+r):r}})(e);return new n(t)}static fromUint8Array(e){let t=(function(i){let r="";for(let a=0;a<i.length;++a)r+=String.fromCharCode(i[a]);return r})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let s=new Uint8Array(t.length);for(let i=0;i<t.length;i++)s[i]=t.charCodeAt(i);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return X(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Pe.EMPTY_BYTE_STRING=new Pe("");var fw=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function It(n){if(ie(!!n,39018),typeof n=="string"){let e=0,t=fw.exec(n);if(ie(!!t,46558,{timestamp:n}),t[1]){let i=t[1];i=(i+"000000000").substr(0,9),e=Number(i)}let s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:oe(n.seconds),nanos:oe(n.nanos)}}function oe(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function Tt(n){return typeof n=="string"?Pe.fromBase64String(n):Pe.fromUint8Array(n)}var am="server_timestamp",om="__type__",cm="__previous_value__",lm="__local_write_time__";function Iu(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[om])===null||t===void 0?void 0:t.stringValue)===am}function Oa(n){let e=n.mapValue.fields[cm];return Iu(e)?Oa(e):e}function gi(n){let e=It(n.mapValue.fields[lm].timestampValue);return new ye(e.seconds,e.nanos)}var Hc=class{constructor(e,t,s,i,r,a,c,l,u,p){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=i,this.ssl=r,this.forceLongPolling=a,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=u,this.isUsingEmulator=p}},aa="(default)",oa=class n{constructor(e,t){this.projectId=e,this.database=t||aa}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===aa}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var Tu="__type__",um="__max__",Qr={mapValue:{fields:{__type__:{stringValue:um}}}},Au="__vector__",ts="value";function qt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Iu(n)?4:hm(n)?9007199254740991:dm(n)?10:11:W(28295,{value:n})}function ot(n,e){if(n===e)return!0;let t=qt(n);if(t!==qt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return gi(n).isEqual(gi(e));case 3:return(function(i,r){if(typeof i.timestampValue=="string"&&typeof r.timestampValue=="string"&&i.timestampValue.length===r.timestampValue.length)return i.timestampValue===r.timestampValue;let a=It(i.timestampValue),c=It(r.timestampValue);return a.seconds===c.seconds&&a.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(i,r){return Tt(i.bytesValue).isEqual(Tt(r.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(i,r){return oe(i.geoPointValue.latitude)===oe(r.geoPointValue.latitude)&&oe(i.geoPointValue.longitude)===oe(r.geoPointValue.longitude)})(n,e);case 2:return(function(i,r){if("integerValue"in i&&"integerValue"in r)return oe(i.integerValue)===oe(r.integerValue);if("doubleValue"in i&&"doubleValue"in r){let a=oe(i.doubleValue),c=oe(r.doubleValue);return a===c?mi(a)===mi(c):isNaN(a)&&isNaN(c)}return!1})(n,e);case 9:return Zn(n.arrayValue.values||[],e.arrayValue.values||[],ot);case 10:case 11:return(function(i,r){let a=i.mapValue.fields||{},c=r.mapValue.fields||{};if(tf(a)!==tf(c))return!1;for(let l in a)if(a.hasOwnProperty(l)&&(c[l]===void 0||!ot(a[l],c[l])))return!1;return!0})(n,e);default:return W(52216,{left:n})}}function yi(n,e){return(n.values||[]).find((t=>ot(t,e)))!==void 0}function ns(n,e){if(n===e)return 0;let t=qt(n),s=qt(e);if(t!==s)return X(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return X(n.booleanValue,e.booleanValue);case 2:return(function(r,a){let c=oe(r.integerValue||r.doubleValue),l=oe(a.integerValue||a.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return nf(n.timestampValue,e.timestampValue);case 4:return nf(gi(n),gi(e));case 5:return jc(n.stringValue,e.stringValue);case 6:return(function(r,a){let c=Tt(r),l=Tt(a);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(r,a){let c=r.split("/"),l=a.split("/");for(let u=0;u<c.length&&u<l.length;u++){let p=X(c[u],l[u]);if(p!==0)return p}return X(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(r,a){let c=X(oe(r.latitude),oe(a.latitude));return c!==0?c:X(oe(r.longitude),oe(a.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return sf(n.arrayValue,e.arrayValue);case 10:return(function(r,a){var c,l,u,p;let g=r.fields||{},_=a.fields||{},b=(c=g[ts])===null||c===void 0?void 0:c.arrayValue,E=(l=_[ts])===null||l===void 0?void 0:l.arrayValue,y=X(((u=b?.values)===null||u===void 0?void 0:u.length)||0,((p=E?.values)===null||p===void 0?void 0:p.length)||0);return y!==0?y:sf(b,E)})(n.mapValue,e.mapValue);case 11:return(function(r,a){if(r===Qr.mapValue&&a===Qr.mapValue)return 0;if(r===Qr.mapValue)return 1;if(a===Qr.mapValue)return-1;let c=r.fields||{},l=Object.keys(c),u=a.fields||{},p=Object.keys(u);l.sort(),p.sort();for(let g=0;g<l.length&&g<p.length;++g){let _=jc(l[g],p[g]);if(_!==0)return _;let b=ns(c[l[g]],u[p[g]]);if(b!==0)return b}return X(l.length,p.length)})(n.mapValue,e.mapValue);default:throw W(23264,{le:t})}}function nf(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return X(n,e);let t=It(n),s=It(e),i=X(t.seconds,s.seconds);return i!==0?i:X(t.nanos,s.nanos)}function sf(n,e){let t=n.values||[],s=e.values||[];for(let i=0;i<t.length&&i<s.length;++i){let r=ns(t[i],s[i]);if(r)return r}return X(t.length,s.length)}function ss(n){return Gc(n)}function Gc(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let s=It(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return Tt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return G.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",i=!0;for(let r of t.values||[])i?i=!1:s+=",",s+=Gc(r);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){let s=Object.keys(t.fields||{}).sort(),i="{",r=!0;for(let a of s)r?r=!1:i+=",",i+=`${a}:${Gc(t.fields[a])}`;return i+"}"})(n.mapValue):W(61005,{value:n})}function Xr(n){switch(qt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Oa(n);return e?16+Xr(e):16;case 5:return 2*n.stringValue.length;case 6:return Tt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((i,r)=>i+Xr(r)),0)})(n.arrayValue);case 10:case 11:return(function(s){let i=0;return Kt(s.fields,((r,a)=>{i+=r.length+Xr(a)})),i})(n.mapValue);default:throw W(13486,{value:n})}}function rf(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function Wc(n){return!!n&&"integerValue"in n}function Su(n){return!!n&&"arrayValue"in n}function af(n){return!!n&&"nullValue"in n}function of(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function Zr(n){return!!n&&"mapValue"in n}function dm(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Tu])===null||t===void 0?void 0:t.stringValue)===Au}function li(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return Kt(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=li(s))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=li(n.arrayValue.values[t]);return e}return Object.assign({},n)}function hm(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===um}var PT={mapValue:{fields:{[Tu]:{stringValue:Au},[ts]:{arrayValue:{}}}}};var Fe=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!Zr(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=li(t)}setAll(e){let t=Ue.emptyPath(),s={},i=[];e.forEach(((a,c)=>{if(!t.isImmediateParentOf(c)){let l=this.getFieldsMap(t);this.applyChanges(l,s,i),s={},i=[],t=c.popLast()}a?s[c.lastSegment()]=li(a):i.push(c.lastSegment())}));let r=this.getFieldsMap(t);this.applyChanges(r,s,i)}delete(e){let t=this.field(e.popLast());Zr(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return ot(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let i=t.mapValue.fields[e.get(s)];Zr(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=i),t=i}return t.mapValue.fields}applyChanges(e,t,s){Kt(t,((i,r)=>e[i]=r));for(let i of s)delete e[i]}clone(){return new n(li(this.value))}};function pm(n){let e=[];return Kt(n.fields,((t,s)=>{let i=new Ue([t]);if(Zr(s)){let r=pm(s.mapValue).fields;if(r.length===0)e.push(i);else for(let a of r)e.push(i.child(a))}else e.push(i)})),new He(e)}var Ye=class n{constructor(e,t,s,i,r,a,c){this.key=e,this.documentType=t,this.version=s,this.readTime=i,this.createTime=r,this.data=a,this.documentState=c}static newInvalidDocument(e){return new n(e,0,Y.min(),Y.min(),Y.min(),Fe.empty(),0)}static newFoundDocument(e,t,s,i){return new n(e,1,t,Y.min(),s,i,0)}static newNoDocument(e,t){return new n(e,2,t,Y.min(),Y.min(),Fe.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,Y.min(),Y.min(),Fe.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(Y.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Fe.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Fe.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=Y.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var is=class{constructor(e,t){this.position=e,this.inclusive=t}};function cf(n,e,t){let s=0;for(let i=0;i<n.position.length;i++){let r=e[i],a=n.position[i];if(r.field.isKeyField()?s=G.comparator(G.fromName(a.referenceValue),t.key):s=ns(a,t.data.field(r.field)),r.dir==="desc"&&(s*=-1),s!==0)break}return s}function lf(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!ot(n.position[t],e.position[t]))return!1;return!0}var rs=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function mw(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var ca=class{},me=class n extends ca{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new Qc(e,t,s):t==="array-contains"?new Xc(e,s):t==="in"?new Zc(e,s):t==="not-in"?new el(e,s):t==="array-contains-any"?new tl(e,s):new n(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new Jc(e,s):new Yc(e,s)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(ns(t,this.value)):t!==null&&qt(this.value)===qt(t)&&this.matchesComparison(ns(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return W(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Xe=class n extends ca{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return fm(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function fm(n){return n.op==="and"}function mm(n){return gw(n)&&fm(n)}function gw(n){for(let e of n.filters)if(e instanceof Xe)return!1;return!0}function Kc(n){if(n instanceof me)return n.field.canonicalString()+n.op.toString()+ss(n.value);if(mm(n))return n.filters.map((e=>Kc(e))).join(",");{let e=n.filters.map((t=>Kc(t))).join(",");return`${n.op}(${e})`}}function gm(n,e){return n instanceof me?(function(s,i){return i instanceof me&&s.op===i.op&&s.field.isEqual(i.field)&&ot(s.value,i.value)})(n,e):n instanceof Xe?(function(s,i){return i instanceof Xe&&s.op===i.op&&s.filters.length===i.filters.length?s.filters.reduce(((r,a,c)=>r&&gm(a,i.filters[c])),!0):!1})(n,e):void W(19439)}function ym(n){return n instanceof me?(function(t){return`${t.field.canonicalString()} ${t.op} ${ss(t.value)}`})(n):n instanceof Xe?(function(t){return t.op.toString()+" {"+t.getFilters().map(ym).join(" ,")+"}"})(n):"Filter"}var Qc=class extends me{constructor(e,t,s){super(e,t,s),this.key=G.fromName(s.referenceValue)}matches(e){let t=G.comparator(e.key,this.key);return this.matchesComparison(t)}},Jc=class extends me{constructor(e,t){super(e,"in",t),this.keys=_m("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},Yc=class extends me{constructor(e,t){super(e,"not-in",t),this.keys=_m("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function _m(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>G.fromName(s.referenceValue)))}var Xc=class extends me{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return Su(t)&&yi(t.arrayValue,this.value)}},Zc=class extends me{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&yi(this.value.arrayValue,t)}},el=class extends me{constructor(e,t){super(e,"not-in",t)}matches(e){if(yi(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!yi(this.value.arrayValue,t)}},tl=class extends me{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!Su(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>yi(this.value.arrayValue,s)))}};var nl=class{constructor(e,t=null,s=[],i=[],r=null,a=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=i,this.limit=r,this.startAt=a,this.endAt=c,this.Pe=null}};function uf(n,e=null,t=[],s=[],i=null,r=null,a=null){return new nl(n,e,t,s,i,r,a)}function xu(n){let e=J(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>Kc(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(r){return r.field.canonicalString()+r.dir})(s))).join(","),La(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>ss(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>ss(s))).join(",")),e.Pe=t}return e.Pe}function ku(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!mw(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!gm(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!lf(n.startAt,e.startAt)&&lf(n.endAt,e.endAt)}function sl(n){return G.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var bn=class{constructor(e,t=null,s=[],i=[],r=null,a="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=i,this.limit=r,this.limitType=a,this.startAt=c,this.endAt=l,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function yw(n,e,t,s,i,r,a,c){return new bn(n,e,t,s,i,r,a,c)}function Ru(n){return new bn(n)}function df(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function vm(n){return n.collectionGroup!==null}function ui(n){let e=J(n);if(e.Te===null){e.Te=[];let t=new Set;for(let r of e.explicitOrderBy)e.Te.push(r),t.add(r.field.canonicalString());let s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(a){let c=new we(Ue.comparator);return a.filters.forEach((l=>{l.getFlattenedFilters().forEach((u=>{u.isInequality()&&(c=c.add(u.field))}))})),c})(e).forEach((r=>{t.has(r.canonicalString())||r.isKeyField()||e.Te.push(new rs(r,s))})),t.has(Ue.keyField().canonicalString())||e.Te.push(new rs(Ue.keyField(),s))}return e.Te}function rt(n){let e=J(n);return e.Ie||(e.Ie=_w(e,ui(n))),e.Ie}function _w(n,e){if(n.limitType==="F")return uf(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((i=>{let r=i.dir==="desc"?"asc":"desc";return new rs(i.field,r)}));let t=n.endAt?new is(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new is(n.startAt.position,n.startAt.inclusive):null;return uf(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function il(n,e){let t=n.filters.concat([e]);return new bn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function rl(n,e,t){return new bn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Va(n,e){return ku(rt(n),rt(e))&&n.limitType===e.limitType}function bm(n){return`${xu(rt(n))}|lt:${n.limitType}`}function Gn(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((i=>ym(i))).join(", ")}]`),La(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((i=>(function(a){return`${a.field.canonicalString()} (${a.dir})`})(i))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((i=>ss(i))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((i=>ss(i))).join(",")),`Target(${s})`})(rt(n))}; limitType=${n.limitType})`}function Ma(n,e){return e.isFoundDocument()&&(function(s,i){let r=i.key.path;return s.collectionGroup!==null?i.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(r):G.isDocumentKey(s.path)?s.path.isEqual(r):s.path.isImmediateParentOf(r)})(n,e)&&(function(s,i){for(let r of ui(s))if(!r.field.isKeyField()&&i.data.field(r.field)===null)return!1;return!0})(n,e)&&(function(s,i){for(let r of s.filters)if(!r.matches(i))return!1;return!0})(n,e)&&(function(s,i){return!(s.startAt&&!(function(a,c,l){let u=cf(a,c,l);return a.inclusive?u<=0:u<0})(s.startAt,ui(s),i)||s.endAt&&!(function(a,c,l){let u=cf(a,c,l);return a.inclusive?u>=0:u>0})(s.endAt,ui(s),i))})(n,e)}function vw(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function wm(n){return(e,t)=>{let s=!1;for(let i of ui(n)){let r=bw(i,e,t);if(r!==0)return r;s=s||i.field.isKeyField()}return 0}}function bw(n,e,t){let s=n.field.isKeyField()?G.comparator(e.key,t.key):(function(r,a,c){let l=a.data.field(r),u=c.data.field(r);return l!==null&&u!==null?ns(l,u):W(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return W(19790,{direction:n.dir})}}var At=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(let[i,r]of s)if(this.equalsFn(i,e))return r}}has(e){return this.get(e)!==void 0}set(e,t){let s=this.mapKeyFn(e),i=this.inner[s];if(i===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let r=0;r<i.length;r++)if(this.equalsFn(i[r][0],e))return void(i[r]=[e,t]);i.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return s.length===1?delete this.inner[t]:s.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Kt(this.inner,((t,s)=>{for(let[i,r]of s)e(i,r)}))}isEmpty(){return rm(this.inner)}size(){return this.innerSize}};var ww=new de(G.comparator);function St(){return ww}var Em=new de(G.comparator);function ci(...n){let e=Em;for(let t of n)e=e.insert(t.key,t);return e}function Im(n){let e=Em;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function fn(){return di()}function Tm(){return di()}function di(){return new At((n=>n.toString()),((n,e)=>n.isEqual(e)))}var Ew=new de(G.comparator),Iw=new we(G.comparator);function te(...n){let e=Iw;for(let t of n)e=e.add(t);return e}var Tw=new we(X);function Aw(){return Tw}function Pu(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:mi(e)?"-0":e}}function Am(n){return{integerValue:""+n}}function Sw(n,e){return tw(e)?Am(e):Pu(n,e)}var as=class{constructor(){this._=void 0}};function xw(n,e,t){return n instanceof os?(function(i,r){let a={fields:{[om]:{stringValue:am},[lm]:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return r&&Iu(r)&&(r=Oa(r)),r&&(a.fields[cm]=r),{mapValue:a}})(t,e):n instanceof wn?xm(n,e):n instanceof En?km(n,e):(function(i,r){let a=Sm(i,r),c=hf(a)+hf(i.Ee);return Wc(a)&&Wc(i.Ee)?Am(c):Pu(i.serializer,c)})(n,e)}function kw(n,e,t){return n instanceof wn?xm(n,e):n instanceof En?km(n,e):t}function Sm(n,e){return n instanceof cs?(function(s){return Wc(s)||(function(r){return!!r&&"doubleValue"in r})(s)})(e)?e:{integerValue:0}:null}var os=class extends as{},wn=class extends as{constructor(e){super(),this.elements=e}};function xm(n,e){let t=Rm(e);for(let s of n.elements)t.some((i=>ot(i,s)))||t.push(s);return{arrayValue:{values:t}}}var En=class extends as{constructor(e){super(),this.elements=e}};function km(n,e){let t=Rm(e);for(let s of n.elements)t=t.filter((i=>!ot(i,s)));return{arrayValue:{values:t}}}var cs=class extends as{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function hf(n){return oe(n.integerValue||n.doubleValue)}function Rm(n){return Su(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function Rw(n,e){return n.field.isEqual(e.field)&&(function(s,i){return s instanceof wn&&i instanceof wn||s instanceof En&&i instanceof En?Zn(s.elements,i.elements,ot):s instanceof cs&&i instanceof cs?ot(s.Ee,i.Ee):s instanceof os&&i instanceof os})(n.transform,e.transform)}var al=class{constructor(e,t){this.version=e,this.transformResults=t}},wt=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function ea(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var ls=class{};function Pm(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new _i(n.key,wt.none()):new In(n.key,n.data,wt.none());{let t=n.data,s=Fe.empty(),i=new we(Ue.comparator);for(let r of e.fields)if(!i.has(r)){let a=t.field(r);a===null&&r.length>1&&(r=r.popLast(),a=t.field(r)),a===null?s.delete(r):s.set(r,a),i=i.add(r)}return new ct(n.key,s,new He(i.toArray()),wt.none())}}function Pw(n,e,t){n instanceof In?(function(i,r,a){let c=i.value.clone(),l=ff(i.fieldTransforms,r,a.transformResults);c.setAll(l),r.convertToFoundDocument(a.version,c).setHasCommittedMutations()})(n,e,t):n instanceof ct?(function(i,r,a){if(!ea(i.precondition,r))return void r.convertToUnknownDocument(a.version);let c=ff(i.fieldTransforms,r,a.transformResults),l=r.data;l.setAll(Cm(i)),l.setAll(c),r.convertToFoundDocument(a.version,l).setHasCommittedMutations()})(n,e,t):(function(i,r,a){r.convertToNoDocument(a.version).setHasCommittedMutations()})(0,e,t)}function hi(n,e,t,s){return n instanceof In?(function(r,a,c,l){if(!ea(r.precondition,a))return c;let u=r.value.clone(),p=mf(r.fieldTransforms,l,a);return u.setAll(p),a.convertToFoundDocument(a.version,u).setHasLocalMutations(),null})(n,e,t,s):n instanceof ct?(function(r,a,c,l){if(!ea(r.precondition,a))return c;let u=mf(r.fieldTransforms,l,a),p=a.data;return p.setAll(Cm(r)),p.setAll(u),a.convertToFoundDocument(a.version,p).setHasLocalMutations(),c===null?null:c.unionWith(r.fieldMask.fields).unionWith(r.fieldTransforms.map((g=>g.field)))})(n,e,t,s):(function(r,a,c){return ea(r.precondition,a)?(a.convertToNoDocument(a.version).setHasLocalMutations(),null):c})(n,e,t)}function Cw(n,e){let t=null;for(let s of n.fieldTransforms){let i=e.data.field(s.field),r=Sm(s.transform,i||null);r!=null&&(t===null&&(t=Fe.empty()),t.set(s.field,r))}return t||null}function pf(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,i){return s===void 0&&i===void 0||!(!s||!i)&&Zn(s,i,((r,a)=>Rw(r,a)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var In=class extends ls{constructor(e,t,s,i=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}},ct=class extends ls{constructor(e,t,s,i,r=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=i,this.fieldTransforms=r,this.type=1}getFieldMask(){return this.fieldMask}};function Cm(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let s=n.data.field(t);e.set(t,s)}})),e}function ff(n,e,t){let s=new Map;ie(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let i=0;i<t.length;i++){let r=n[i],a=r.transform,c=e.data.field(r.field);s.set(r.field,kw(a,c,t[i]))}return s}function mf(n,e,t){let s=new Map;for(let i of n){let r=i.transform,a=t.data.field(i.field);s.set(i.field,xw(r,a,e))}return s}var _i=class extends ls{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},ol=class extends ls{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var cl=class{constructor(e,t,s,i){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=i}applyToRemoteDocument(e,t){let s=t.mutationResults;for(let i=0;i<this.mutations.length;i++){let r=this.mutations[i];r.key.isEqual(e.key)&&Pw(r,e,s[i])}}applyToLocalView(e,t){for(let s of this.baseMutations)s.key.isEqual(e.key)&&(t=hi(s,e,t,this.localWriteTime));for(let s of this.mutations)s.key.isEqual(e.key)&&(t=hi(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let s=Tm();return this.mutations.forEach((i=>{let r=e.get(i.key),a=r.overlayedDocument,c=this.applyToLocalView(a,r.mutatedFields);c=t.has(i.key)?null:c;let l=Pm(a,c);l!==null&&s.set(i.key,l),a.isValidDocument()||a.convertToNoDocument(Y.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),te())}isEqual(e){return this.batchId===e.batchId&&Zn(this.mutations,e.mutations,((t,s)=>pf(t,s)))&&Zn(this.baseMutations,e.baseMutations,((t,s)=>pf(t,s)))}},ll=class n{constructor(e,t,s,i){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=i}static from(e,t,s){ie(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let i=(function(){return Ew})(),r=e.mutations;for(let a=0;a<r.length;a++)i=i.insert(r[a].key,s[a].version);return new n(e,t,s,i)}};var ul=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var dl=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var pe,ne;function $w(n){switch(n){case D.OK:return W(64938);case D.CANCELLED:case D.UNKNOWN:case D.DEADLINE_EXCEEDED:case D.RESOURCE_EXHAUSTED:case D.INTERNAL:case D.UNAVAILABLE:case D.UNAUTHENTICATED:return!1;case D.INVALID_ARGUMENT:case D.NOT_FOUND:case D.ALREADY_EXISTS:case D.PERMISSION_DENIED:case D.FAILED_PRECONDITION:case D.ABORTED:case D.OUT_OF_RANGE:case D.UNIMPLEMENTED:case D.DATA_LOSS:return!0;default:return W(15467,{code:n})}}function $m(n){if(n===void 0)return Et("GRPC error has no .code"),D.UNKNOWN;switch(n){case pe.OK:return D.OK;case pe.CANCELLED:return D.CANCELLED;case pe.UNKNOWN:return D.UNKNOWN;case pe.DEADLINE_EXCEEDED:return D.DEADLINE_EXCEEDED;case pe.RESOURCE_EXHAUSTED:return D.RESOURCE_EXHAUSTED;case pe.INTERNAL:return D.INTERNAL;case pe.UNAVAILABLE:return D.UNAVAILABLE;case pe.UNAUTHENTICATED:return D.UNAUTHENTICATED;case pe.INVALID_ARGUMENT:return D.INVALID_ARGUMENT;case pe.NOT_FOUND:return D.NOT_FOUND;case pe.ALREADY_EXISTS:return D.ALREADY_EXISTS;case pe.PERMISSION_DENIED:return D.PERMISSION_DENIED;case pe.FAILED_PRECONDITION:return D.FAILED_PRECONDITION;case pe.ABORTED:return D.ABORTED;case pe.OUT_OF_RANGE:return D.OUT_OF_RANGE;case pe.UNIMPLEMENTED:return D.UNIMPLEMENTED;case pe.DATA_LOSS:return D.DATA_LOSS;default:return W(39323,{code:n})}}(ne=pe||(pe={}))[ne.OK=0]="OK",ne[ne.CANCELLED=1]="CANCELLED",ne[ne.UNKNOWN=2]="UNKNOWN",ne[ne.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ne[ne.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ne[ne.NOT_FOUND=5]="NOT_FOUND",ne[ne.ALREADY_EXISTS=6]="ALREADY_EXISTS",ne[ne.PERMISSION_DENIED=7]="PERMISSION_DENIED",ne[ne.UNAUTHENTICATED=16]="UNAUTHENTICATED",ne[ne.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ne[ne.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ne[ne.ABORTED=10]="ABORTED",ne[ne.OUT_OF_RANGE=11]="OUT_OF_RANGE",ne[ne.UNIMPLEMENTED=12]="UNIMPLEMENTED",ne[ne.INTERNAL=13]="INTERNAL",ne[ne.UNAVAILABLE=14]="UNAVAILABLE",ne[ne.DATA_LOSS=15]="DATA_LOSS";var gf=null;var Nw=new _t([4294967295,4294967295],0);function yf(n){let e=jf().encode(n),t=new Sc;return t.update(e),new Uint8Array(t.digest())}function _f(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),i=e.getUint32(8,!0),r=e.getUint32(12,!0);return[new _t([t,s],0),new _t([i,r],0)]}var hl=class n{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new mn(`Invalid padding: ${t}`);if(s<0)throw new mn(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new mn(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new mn(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=_t.fromNumber(this.fe)}pe(e,t,s){let i=e.add(t.multiply(_t.fromNumber(s)));return i.compare(Nw)===1&&(i=new _t([i.getBits(0),i.getBits(1)],0)),i.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=yf(e),[s,i]=_f(t);for(let r=0;r<this.hashCount;r++){let a=this.pe(s,i,r);if(!this.ye(a))return!1}return!0}static create(e,t,s){let i=e%8==0?0:8-e%8,r=new Uint8Array(Math.ceil(e/8)),a=new n(r,i,t);return s.forEach((c=>a.insert(c))),a}insert(e){if(this.fe===0)return;let t=yf(e),[s,i]=_f(t);for(let r=0;r<this.hashCount;r++){let a=this.pe(s,i,r);this.we(a)}}we(e){let t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}},mn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var la=class n{constructor(e,t,s,i,r){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=i,this.resolvedLimboDocuments=r}static createSynthesizedRemoteEventForCurrentChange(e,t,s){let i=new Map;return i.set(e,vi.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new n(Y.min(),i,new de(X),St(),te())}},vi=class n{constructor(e,t,s,i,r){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=i,this.removedDocuments=r}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new n(s,t,te(),te(),te())}};var Jn=class{constructor(e,t,s,i){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=i}},ua=class{constructor(e,t){this.targetId=e,this.De=t}},da=class{constructor(e,t,s=Pe.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=i}},ha=class{constructor(){this.ve=0,this.Ce=vf(),this.Fe=Pe.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=te(),t=te(),s=te();return this.Ce.forEach(((i,r)=>{switch(r){case 0:e=e.add(i);break;case 2:t=t.add(i);break;case 1:s=s.add(i);break;default:W(38017,{changeType:r})}})),new vi(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=vf()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,ie(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},pl=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=St(),this.je=Jr(),this.Je=Jr(),this.He=new de(X)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{let s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:W(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,i)=>{this.nt(i)&&t(i)}))}it(e){let t=e.targetId,s=e.De.count,i=this.st(t);if(i){let r=i.target;if(sl(r))if(s===0){let a=new G(r.path);this.Xe(t,a,Ye.newNoDocument(a,Y.min()))}else ie(s===1,20013,{expectedCount:s});else{let a=this.ot(t);if(a!==s){let c=this._t(e),l=c?this.ut(c,e,a):1;if(l!==0){this.rt(t);let u=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,u)}gf?.ct((function(p,g,_,b,E){var y,A,P,N,L,M;let Q={localCacheCount:p,existenceFilterCount:g.count,databaseId:_.database,projectId:_.projectId},H=g.unchangedNames;return H&&(Q.bloomFilter={applied:E===0,hashCount:(y=H?.hashCount)!==null&&y!==void 0?y:0,bitmapLength:(N=(P=(A=H?.bits)===null||A===void 0?void 0:A.bitmap)===null||P===void 0?void 0:P.length)!==null&&N!==void 0?N:0,padding:(M=(L=H?.bits)===null||L===void 0?void 0:L.padding)!==null&&M!==void 0?M:0,mightContain:S=>{var w;return(w=b?.mightContain(S))!==null&&w!==void 0&&w}}),Q})(a,e.De,this.We.lt(),c,l))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:s="",padding:i=0},hashCount:r=0}=t,a,c;try{a=Tt(s).toUint8Array()}catch(l){if(l instanceof ra)return zt("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new hl(a,i,r)}catch(l){return zt(l instanceof mn?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.fe===0?null:c}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){let s=this.We.getRemoteKeysForTarget(t),i=0;return s.forEach((r=>{let a=this.We.lt(),c=`projects/${a.projectId}/databases/${a.database}/documents/${r.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,r,null),i++)})),i}Pt(e){let t=new Map;this.Ge.forEach(((r,a)=>{let c=this.st(a);if(c){if(r.current&&sl(c.target)){let l=new G(c.target.path);this.Tt(l).has(a)||this.It(a,l)||this.Xe(a,l,Ye.newNoDocument(l,e))}r.Ne&&(t.set(a,r.Le()),r.ke())}}));let s=te();this.Je.forEach(((r,a)=>{let c=!0;a.forEachWhile((l=>{let u=this.st(l);return!u||u.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(s=s.add(r))})),this.ze.forEach(((r,a)=>a.setReadTime(e)));let i=new la(e,t,this.He,this.ze,s);return this.ze=St(),this.je=Jr(),this.Je=Jr(),this.He=new de(X),i}Ze(e,t){if(!this.nt(e))return;let s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;let i=this.tt(e);this.It(e,t)?i.qe(t,1):i.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new ha,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new we(X),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new we(X),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||B("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new ha),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function Jr(){return new de(G.comparator)}function vf(){return new de(G.comparator)}var Dw={asc:"ASCENDING",desc:"DESCENDING"},Lw={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Ow={and:"AND",or:"OR"},fl=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function ml(n,e){return n.useProto3Json||La(e)?e:{value:e}}function pa(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function Nm(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function Vw(n,e){return pa(n,e.toTimestamp())}function at(n){return ie(!!n,49232),Y.fromTimestamp((function(t){let s=It(t);return new ye(s.seconds,s.nanos)})(n))}function Cu(n,e){return gl(n,e).canonicalString()}function gl(n,e){let t=(function(i){return new ce(["projects",i.projectId,"databases",i.database])})(n).child("documents");return e===void 0?t:t.child(e)}function Dm(n){let e=ce.fromString(n);return ie(Fm(e),10190,{key:e.toString()}),e}function yl(n,e){return Cu(n.databaseId,e.path)}function $c(n,e){let t=Dm(e);if(t.get(1)!==n.databaseId.projectId)throw new U(D.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new U(D.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new G(Om(t))}function Lm(n,e){return Cu(n.databaseId,e)}function Mw(n){let e=Dm(n);return e.length===4?ce.emptyPath():Om(e)}function _l(n){return new ce(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function Om(n){return ie(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function bf(n,e,t){return{name:yl(n,e),fields:t.value.mapValue.fields}}function Fw(n,e){let t;if("targetChange"in e){e.targetChange;let s=(function(u){return u==="NO_CHANGE"?0:u==="ADD"?1:u==="REMOVE"?2:u==="CURRENT"?3:u==="RESET"?4:W(39313,{state:u})})(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],r=(function(u,p){return u.useProto3Json?(ie(p===void 0||typeof p=="string",58123),Pe.fromBase64String(p||"")):(ie(p===void 0||p instanceof Buffer||p instanceof Uint8Array,16193),Pe.fromUint8Array(p||new Uint8Array))})(n,e.targetChange.resumeToken),a=e.targetChange.cause,c=a&&(function(u){let p=u.code===void 0?D.UNKNOWN:$m(u.code);return new U(p,u.message||"")})(a);t=new da(s,i,r,c||null)}else if("documentChange"in e){e.documentChange;let s=e.documentChange;s.document,s.document.name,s.document.updateTime;let i=$c(n,s.document.name),r=at(s.document.updateTime),a=s.document.createTime?at(s.document.createTime):Y.min(),c=new Fe({mapValue:{fields:s.document.fields}}),l=Ye.newFoundDocument(i,r,a,c),u=s.targetIds||[],p=s.removedTargetIds||[];t=new Jn(u,p,l.key,l)}else if("documentDelete"in e){e.documentDelete;let s=e.documentDelete;s.document;let i=$c(n,s.document),r=s.readTime?at(s.readTime):Y.min(),a=Ye.newNoDocument(i,r),c=s.removedTargetIds||[];t=new Jn([],c,a.key,a)}else if("documentRemove"in e){e.documentRemove;let s=e.documentRemove;s.document;let i=$c(n,s.document),r=s.removedTargetIds||[];t=new Jn([],r,i,null)}else{if(!("filter"in e))return W(11601,{At:e});{e.filter;let s=e.filter;s.targetId;let{count:i=0,unchangedNames:r}=s,a=new dl(i,r),c=s.targetId;t=new ua(c,a)}}return t}function Uw(n,e){let t;if(e instanceof In)t={update:bf(n,e.key,e.value)};else if(e instanceof _i)t={delete:yl(n,e.key)};else if(e instanceof ct)t={update:bf(n,e.key,e.data),updateMask:Qw(e.fieldMask)};else{if(!(e instanceof ol))return W(16599,{Rt:e.type});t={verify:yl(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(r,a){let c=a.transform;if(c instanceof os)return{fieldPath:a.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof wn)return{fieldPath:a.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof En)return{fieldPath:a.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof cs)return{fieldPath:a.field.canonicalString(),increment:c.Ee};throw W(20930,{transform:a.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(i,r){return r.updateTime!==void 0?{updateTime:Vw(i,r.updateTime)}:r.exists!==void 0?{exists:r.exists}:W(27497)})(n,e.precondition)),t}function Bw(n,e){return n&&n.length>0?(ie(e!==void 0,14353),n.map((t=>(function(i,r){let a=i.updateTime?at(i.updateTime):at(r);return a.isEqual(Y.min())&&(a=at(r)),new al(a,i.transformResults||[])})(t,e)))):[]}function jw(n,e){return{documents:[Lm(n,e.path)]}}function zw(n,e){let t={structuredQuery:{}},s=e.path,i;e.collectionGroup!==null?(i=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=Lm(n,i);let r=(function(u){if(u.length!==0)return Mm(Xe.create(u,"and"))})(e.filters);r&&(t.structuredQuery.where=r);let a=(function(u){if(u.length!==0)return u.map((p=>(function(_){return{field:Wn(_.field),direction:Gw(_.dir)}})(p)))})(e.orderBy);a&&(t.structuredQuery.orderBy=a);let c=ml(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(u){return{before:u.inclusive,values:u.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(u){return{before:!u.inclusive,values:u.position}})(e.endAt)),{Vt:t,parent:i}}function qw(n){let e=Mw(n.parent),t=n.structuredQuery,s=t.from?t.from.length:0,i=null;if(s>0){ie(s===1,65062);let p=t.from[0];p.allDescendants?i=p.collectionId:e=e.child(p.collectionId)}let r=[];t.where&&(r=(function(g){let _=Vm(g);return _ instanceof Xe&&mm(_)?_.getFilters():[_]})(t.where));let a=[];t.orderBy&&(a=(function(g){return g.map((_=>(function(E){return new rs(Kn(E.field),(function(A){switch(A){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(E.direction))})(_)))})(t.orderBy));let c=null;t.limit&&(c=(function(g){let _;return _=typeof g=="object"?g.value:g,La(_)?null:_})(t.limit));let l=null;t.startAt&&(l=(function(g){let _=!!g.before,b=g.values||[];return new is(b,_)})(t.startAt));let u=null;return t.endAt&&(u=(function(g){let _=!g.before,b=g.values||[];return new is(b,_)})(t.endAt)),yw(e,i,a,r,c,"F",l,u)}function Hw(n,e){let t=(function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return W(28987,{purpose:i})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function Vm(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let s=Kn(t.unaryFilter.field);return me.create(s,"==",{doubleValue:NaN});case"IS_NULL":let i=Kn(t.unaryFilter.field);return me.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let r=Kn(t.unaryFilter.field);return me.create(r,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let a=Kn(t.unaryFilter.field);return me.create(a,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return W(61313);default:return W(60726)}})(n):n.fieldFilter!==void 0?(function(t){return me.create(Kn(t.fieldFilter.field),(function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return W(58110);default:return W(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Xe.create(t.compositeFilter.filters.map((s=>Vm(s))),(function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return W(1026)}})(t.compositeFilter.op))})(n):W(30097,{filter:n})}function Gw(n){return Dw[n]}function Ww(n){return Lw[n]}function Kw(n){return Ow[n]}function Wn(n){return{fieldPath:n.canonicalString()}}function Kn(n){return Ue.fromServerFormat(n.fieldPath)}function Mm(n){return n instanceof me?(function(t){if(t.op==="=="){if(of(t.value))return{unaryFilter:{field:Wn(t.field),op:"IS_NAN"}};if(af(t.value))return{unaryFilter:{field:Wn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(of(t.value))return{unaryFilter:{field:Wn(t.field),op:"IS_NOT_NAN"}};if(af(t.value))return{unaryFilter:{field:Wn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Wn(t.field),op:Ww(t.op),value:t.value}}})(n):n instanceof Xe?(function(t){let s=t.getFilters().map((i=>Mm(i)));return s.length===1?s[0]:{compositeFilter:{op:Kw(t.op),filters:s}}})(n):W(54877,{filter:n})}function Qw(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function Fm(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var bi=class n{constructor(e,t,s,i,r=Y.min(),a=Y.min(),c=Pe.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=i,this.snapshotVersion=r,this.lastLimboFreeSnapshotVersion=a,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var vl=class{constructor(e){this.gt=e}};function Jw(n){let e=qw({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?rl(e,e.limit,"L"):e}var fa=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(oe(e.integerValue));else if("doubleValue"in e){let s=oe(e.doubleValue);isNaN(s)?this.Ct(t,13):(this.Ct(t,15),mi(s)?t.Ft(0):t.Ft(s))}else if("timestampValue"in e){let s=e.timestampValue;this.Ct(t,20),typeof s=="string"&&(s=It(s)),t.Mt(`${s.seconds||""}`),t.Ft(s.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(Tt(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let s=e.geoPointValue;this.Ct(t,45),t.Ft(s.latitude||0),t.Ft(s.longitude||0)}else"mapValue"in e?hm(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):dm(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):W(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let s=e.fields||{};this.Ct(t,55);for(let i of Object.keys(s))this.xt(i,t),this.Dt(s[i],t)}Lt(e,t){var s,i;let r=e.fields||{};this.Ct(t,53);let a=ts,c=((i=(s=r[a].arrayValue)===null||s===void 0?void 0:s.values)===null||i===void 0?void 0:i.length)||0;this.Ct(t,15),t.Ft(oe(c)),this.xt(a,t),this.Dt(r[a],t)}qt(e,t){let s=e.values||[];this.Ct(t,50);for(let i of s)this.Dt(i,t)}Bt(e,t){this.Ct(t,37),G.fromName(e).path.forEach((s=>{this.Ct(t,60),this.$t(s,t)}))}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};fa.Ut=new fa;var bl=class{constructor(){this.Dn=new wl}addToCollectionParentIndex(e,t){return this.Dn.add(t),O.resolve()}getCollectionParents(e,t){return O.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return O.resolve()}deleteFieldIndex(e,t){return O.resolve()}deleteAllFieldIndexes(e){return O.resolve()}createTargetIndexes(e,t){return O.resolve()}getDocumentsMatchingTarget(e,t){return O.resolve(null)}getIndexType(e,t){return O.resolve(0)}getFieldIndexes(e,t){return O.resolve([])}getNextCollectionGroupToUpdate(e){return O.resolve(null)}getMinOffset(e,t){return O.resolve(vn.min())}getMinOffsetFromCollectionGroup(e,t){return O.resolve(vn.min())}updateCollectionGroup(e,t,s){return O.resolve()}updateIndexEntries(e,t){return O.resolve()}},wl=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),s=e.popLast(),i=this.index[t]||new we(ce.comparator),r=!i.has(s);return this.index[t]=i.add(s),r}has(e){let t=e.lastSegment(),s=e.popLast(),i=this.index[t];return i&&i.has(s)}getEntries(e){return(this.index[e]||new we(ce.comparator)).toArray()}};var CT=new Uint8Array(0);var wf={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Um=41943040,qe=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}};qe.DEFAULT_COLLECTION_PERCENTILE=10,qe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,qe.DEFAULT=new qe(Um,qe.DEFAULT_COLLECTION_PERCENTILE,qe.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),qe.DISABLED=new qe(-1,0,0);var wi=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var Ef="LruGarbageCollector",Yw=1048576;function If([n,e],[t,s]){let i=X(n,t);return i===0?X(e,s):i}var El=class{constructor(e){this.Tr=e,this.buffer=new we(If),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let s=this.buffer.last();If(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}},Il=class{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){B(Ef,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){ys(t)?B(Ef,"Ignoring IndexedDB error during garbage collection: ",t):await gs(t)}await this.Rr(3e5)}))}},Tl=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return O.resolve(es.ue);let s=new El(t);return this.Vr.forEachTarget(e,(i=>s.Er(i.sequenceNumber))).next((()=>this.Vr.gr(e,(i=>s.Er(i))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(B("LruGarbageCollector","Garbage collection skipped; disabled"),O.resolve(wf)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(B("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),wf):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,i,r,a,c,l,u,p=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((g=>(g>this.params.maximumSequenceNumbersToCollect?(B("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${g}`),i=this.params.maximumSequenceNumbersToCollect):i=g,a=Date.now(),this.nthSequenceNumber(e,i)))).next((g=>(s=g,c=Date.now(),this.removeTargets(e,s,t)))).next((g=>(r=g,l=Date.now(),this.removeOrphanedDocuments(e,s)))).next((g=>(u=Date.now(),Hn()<=ee.DEBUG&&B("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${a-p}ms
	Determined least recently used ${i} in `+(c-a)+`ms
	Removed ${r} targets in `+(l-c)+`ms
	Removed ${g} documents in `+(u-l)+`ms
Total Duration: ${u-p}ms`),O.resolve({didRun:!0,sequenceNumbersCollected:i,targetsRemoved:r,documentsRemoved:g}))))}};function Xw(n,e){return new Tl(n,e)}var Al=class{constructor(){this.changes=new At((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Ye.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let s=this.changes.get(t);return s!==void 0?O.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var Sl=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var xl=class{constructor(e,t,s,i){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=i}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((i=>(s=i,this.remoteDocumentCache.getEntry(e,t)))).next((i=>(s!==null&&hi(s.mutation,i,He.empty(),ye.now()),i)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,te()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=te()){let i=fn();return this.populateOverlays(e,i,t).next((()=>this.computeViews(e,t,i,s).next((r=>{let a=ci();return r.forEach(((c,l)=>{a=a.insert(c,l.overlayedDocument)})),a}))))}getOverlayedDocuments(e,t){let s=fn();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,te())))}populateOverlays(e,t,s){let i=[];return s.forEach((r=>{t.has(r)||i.push(r)})),this.documentOverlayCache.getOverlays(e,i).next((r=>{r.forEach(((a,c)=>{t.set(a,c)}))}))}computeViews(e,t,s,i){let r=St(),a=di(),c=(function(){return di()})();return t.forEach(((l,u)=>{let p=s.get(u.key);i.has(u.key)&&(p===void 0||p.mutation instanceof ct)?r=r.insert(u.key,u):p!==void 0?(a.set(u.key,p.mutation.getFieldMask()),hi(p.mutation,u,p.mutation.getFieldMask(),ye.now())):a.set(u.key,He.empty())})),this.recalculateAndSaveOverlays(e,r).next((l=>(l.forEach(((u,p)=>a.set(u,p))),t.forEach(((u,p)=>{var g;return c.set(u,new Sl(p,(g=a.get(u))!==null&&g!==void 0?g:null))})),c)))}recalculateAndSaveOverlays(e,t){let s=di(),i=new de(((a,c)=>a-c)),r=te();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((a=>{for(let c of a)c.keys().forEach((l=>{let u=t.get(l);if(u===null)return;let p=s.get(l)||He.empty();p=c.applyToLocalView(u,p),s.set(l,p);let g=(i.get(c.batchId)||te()).add(l);i=i.insert(c.batchId,g)}))})).next((()=>{let a=[],c=i.getReverseIterator();for(;c.hasNext();){let l=c.getNext(),u=l.key,p=l.value,g=Tm();p.forEach((_=>{if(!r.has(_)){let b=Pm(t.get(_),s.get(_));b!==null&&g.set(_,b),r=r.add(_)}})),a.push(this.documentOverlayCache.saveOverlays(e,u,g))}return O.waitFor(a)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,i){return(function(a){return G.isDocumentKey(a.path)&&a.collectionGroup===null&&a.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):vm(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,i):this.getDocumentsMatchingCollectionQuery(e,t,s,i)}getNextDocuments(e,t,s,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,i).next((r=>{let a=i-r.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,i-r.size):O.resolve(fn()),c=fi,l=r;return a.next((u=>O.forEach(u,((p,g)=>(c<g.largestBatchId&&(c=g.largestBatchId),r.get(p)?O.resolve():this.remoteDocumentCache.getEntry(e,p).next((_=>{l=l.insert(p,_)}))))).next((()=>this.populateOverlays(e,u,r))).next((()=>this.computeViews(e,l,u,te()))).next((p=>({batchId:c,changes:Im(p)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new G(t)).next((s=>{let i=ci();return s.isFoundDocument()&&(i=i.insert(s.key,s)),i}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,i){let r=t.collectionGroup,a=ci();return this.indexManager.getCollectionParents(e,r).next((c=>O.forEach(c,(l=>{let u=(function(g,_){return new bn(_,null,g.explicitOrderBy.slice(),g.filters.slice(),g.limit,g.limitType,g.startAt,g.endAt)})(t,l.child(r));return this.getDocumentsMatchingCollectionQuery(e,u,s,i).next((p=>{p.forEach(((g,_)=>{a=a.insert(g,_)}))}))})).next((()=>a))))}getDocumentsMatchingCollectionQuery(e,t,s,i){let r;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((a=>(r=a,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,r,i)))).next((a=>{r.forEach(((l,u)=>{let p=u.getKey();a.get(p)===null&&(a=a.insert(p,Ye.newInvalidDocument(p)))}));let c=ci();return a.forEach(((l,u)=>{let p=r.get(l);p!==void 0&&hi(p.mutation,u,He.empty(),ye.now()),Ma(t,u)&&(c=c.insert(l,u))})),c}))}};var kl=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return O.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(i){return{id:i.id,version:i.version,createTime:at(i.createTime)}})(t)),O.resolve()}getNamedQuery(e,t){return O.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(i){return{name:i.name,query:Jw(i.bundledQuery),readTime:at(i.readTime)}})(t)),O.resolve()}};var Rl=class{constructor(){this.overlays=new de(G.comparator),this.kr=new Map}getOverlay(e,t){return O.resolve(this.overlays.get(t))}getOverlays(e,t){let s=fn();return O.forEach(t,(i=>this.getOverlay(e,i).next((r=>{r!==null&&s.set(i,r)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((i,r)=>{this.wt(e,t,r)})),O.resolve()}removeOverlaysForBatchId(e,t,s){let i=this.kr.get(s);return i!==void 0&&(i.forEach((r=>this.overlays=this.overlays.remove(r))),this.kr.delete(s)),O.resolve()}getOverlaysForCollection(e,t,s){let i=fn(),r=t.length+1,a=new G(t.child("")),c=this.overlays.getIteratorFrom(a);for(;c.hasNext();){let l=c.getNext().value,u=l.getKey();if(!t.isPrefixOf(u.path))break;u.path.length===r&&l.largestBatchId>s&&i.set(l.getKey(),l)}return O.resolve(i)}getOverlaysForCollectionGroup(e,t,s,i){let r=new de(((u,p)=>u-p)),a=this.overlays.getIterator();for(;a.hasNext();){let u=a.getNext().value;if(u.getKey().getCollectionGroup()===t&&u.largestBatchId>s){let p=r.get(u.largestBatchId);p===null&&(p=fn(),r=r.insert(u.largestBatchId,p)),p.set(u.getKey(),u)}}let c=fn(),l=r.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((u,p)=>c.set(u,p))),!(c.size()>=i)););return O.resolve(c)}wt(e,t,s){let i=this.overlays.get(s.key);if(i!==null){let a=this.kr.get(i.largestBatchId).delete(s.key);this.kr.set(i.largestBatchId,a)}this.overlays=this.overlays.insert(s.key,new ul(t,s));let r=this.kr.get(t);r===void 0&&(r=te(),this.kr.set(t,r)),this.kr.set(t,r.add(s.key))}};var Pl=class{constructor(){this.sessionToken=Pe.EMPTY_BYTE_STRING}getSessionToken(e){return O.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,O.resolve()}};var Ei=class{constructor(){this.qr=new we(fe.Qr),this.$r=new we(fe.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let s=new fe(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new fe(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){let t=new G(new ce([])),s=new fe(t,e),i=new fe(t,e+1),r=[];return this.$r.forEachInRange([s,i],(a=>{this.Wr(a),r.push(a.key)})),r}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new G(new ce([])),s=new fe(t,e),i=new fe(t,e+1),r=te();return this.$r.forEachInRange([s,i],(a=>{r=r.add(a.key)})),r}containsKey(e){let t=new fe(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}},fe=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return G.comparator(e.key,t.key)||X(e.Hr,t.Hr)}static Ur(e,t){return X(e.Hr,t.Hr)||G.comparator(e.key,t.key)}};var Cl=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new we(fe.Qr)}checkEmpty(e){return O.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,i){let r=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let a=new cl(r,t,s,i);this.mutationQueue.push(a);for(let c of i)this.Yr=this.Yr.add(new fe(c.key,r)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return O.resolve(a)}lookupMutationBatch(e,t){return O.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let s=t+1,i=this.Xr(s),r=i<0?0:i;return O.resolve(this.mutationQueue.length>r?this.mutationQueue[r]:null)}getHighestUnacknowledgedBatchId(){return O.resolve(this.mutationQueue.length===0?Eu:this.er-1)}getAllMutationBatches(e){return O.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let s=new fe(t,0),i=new fe(t,Number.POSITIVE_INFINITY),r=[];return this.Yr.forEachInRange([s,i],(a=>{let c=this.Zr(a.Hr);r.push(c)})),O.resolve(r)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new we(X);return t.forEach((i=>{let r=new fe(i,0),a=new fe(i,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([r,a],(c=>{s=s.add(c.Hr)}))})),O.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){let s=t.path,i=s.length+1,r=s;G.isDocumentKey(r)||(r=r.child(""));let a=new fe(new G(r),0),c=new we(X);return this.Yr.forEachWhile((l=>{let u=l.key.path;return!!s.isPrefixOf(u)&&(u.length===i&&(c=c.add(l.Hr)),!0)}),a),O.resolve(this.ei(c))}ei(e){let t=[];return e.forEach((s=>{let i=this.Zr(s);i!==null&&t.push(i)})),t}removeMutationBatch(e,t){ie(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return O.forEach(t.mutations,(i=>{let r=new fe(i.key,t.batchId);return s=s.delete(r),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){let s=new fe(t,0),i=this.Yr.firstAfterOrEqual(s);return O.resolve(t.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,O.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var $l=class{constructor(e){this.ni=e,this.docs=(function(){return new de(G.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let s=t.key,i=this.docs.get(s),r=i?i.size:0,a=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:a}),this.size+=a-r,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let s=this.docs.get(t);return O.resolve(s?s.document.mutableCopy():Ye.newInvalidDocument(t))}getEntries(e,t){let s=St();return t.forEach((i=>{let r=this.docs.get(i);s=s.insert(i,r?r.document.mutableCopy():Ye.newInvalidDocument(i))})),O.resolve(s)}getDocumentsMatchingQuery(e,t,s,i){let r=St(),a=t.path,c=new G(a.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:u,value:{document:p}}=l.getNext();if(!a.isPrefixOf(u.path))break;u.path.length>a.length+1||Xb(Yb(p),s)<=0||(i.has(p.key)||Ma(t,p))&&(r=r.insert(p.key,p.mutableCopy()))}return O.resolve(r)}getAllFromCollectionGroup(e,t,s,i){W(9500)}ri(e,t){return O.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new Nl(this)}getSize(e){return O.resolve(this.size)}},Nl=class extends Al{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach(((s,i)=>{i.isValidDocument()?t.push(this.Or.addEntry(e,i)):this.Or.removeEntry(s)})),O.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var Dl=class{constructor(e){this.persistence=e,this.ii=new At((t=>xu(t)),ku),this.lastRemoteSnapshotVersion=Y.min(),this.highestTargetId=0,this.si=0,this.oi=new Ei,this.targetCount=0,this._i=wi.ar()}forEachTarget(e,t){return this.ii.forEach(((s,i)=>t(i))),O.resolve()}getLastRemoteSnapshotVersion(e){return O.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return O.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),O.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),O.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new wi(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,O.resolve()}updateTargetData(e,t){return this.hr(t),O.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,O.resolve()}removeTargets(e,t,s){let i=0,r=[];return this.ii.forEach(((a,c)=>{c.sequenceNumber<=t&&s.get(c.targetId)===null&&(this.ii.delete(a),r.push(this.removeMatchingKeysForTargetId(e,c.targetId)),i++)})),O.waitFor(r).next((()=>i))}getTargetCount(e){return O.resolve(this.targetCount)}getTargetData(e,t){let s=this.ii.get(t)||null;return O.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),O.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);let i=this.persistence.referenceDelegate,r=[];return i&&t.forEach((a=>{r.push(i.markPotentiallyOrphaned(e,a))})),O.waitFor(r)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),O.resolve()}getMatchingKeysForTargetId(e,t){let s=this.oi.Jr(t);return O.resolve(s)}containsKey(e,t){return O.resolve(this.oi.containsKey(t))}};var ma=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new es(0),this.ci=!1,this.ci=!0,this.li=new Pl,this.referenceDelegate=e(this),this.hi=new Dl(this),this.indexManager=new bl,this.remoteDocumentCache=(function(i){return new $l(i)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new vl(t),this.Ti=new kl(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Rl,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new Cl(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){B("MemoryPersistence","Starting transaction:",e);let i=new Ll(this.ui.next());return this.referenceDelegate.Ii(),s(i).next((r=>this.referenceDelegate.di(i).next((()=>r)))).toPromise().then((r=>(i.raiseOnCommittedEvent(),r)))}Ei(e,t){return O.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}},Ll=class extends qc{constructor(e){super(),this.currentSequenceNumber=e}},Ol=class n{constructor(e){this.persistence=e,this.Ai=new Ei,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw W(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),O.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),O.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),O.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((i=>this.mi.add(i.toString())));let s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((i=>{i.forEach((r=>this.mi.add(r.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return O.forEach(this.mi,(s=>{let i=G.fromPath(s);return this.fi(e,i).next((r=>{r||t.removeEntry(i,Y.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return O.or([()=>O.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},ga=class n{constructor(e,t){this.persistence=e,this.gi=new At((s=>nw(s.path)),((s,i)=>s.isEqual(i))),this.garbageCollector=Xw(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return O.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((i=>s+i))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return O.forEach(this.gi,((s,i)=>this.Sr(e,s,i).next((r=>r?O.resolve():t(i)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0,i=this.persistence.getRemoteDocumentCache(),r=i.newChangeBuffer();return i.ri(e,(a=>this.Sr(e,a,t).next((c=>{c||(s++,r.removeEntry(a,Y.min()))})))).next((()=>r.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),O.resolve()}removeTarget(e,t){let s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),O.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),O.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),O.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Xr(e.data.value)),t}Sr(e,t,s){return O.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let i=this.gi.get(t);return O.resolve(i!==void 0&&i>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var Vl=class n{constructor(e,t,s,i){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=i}static Es(e,t){let s=te(),i=te();for(let r of t.docChanges)switch(r.type){case 0:s=s.add(r.doc.key);break;case 1:i=i.add(r.doc.key)}return new n(e,t.fromCache,s,i)}};var Ml=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var Fl=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return kh()?8:ew(_e())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,i){let r={result:null};return this.ps(e,t).next((a=>{r.result=a})).next((()=>{if(!r.result)return this.ys(e,t,i,s).next((a=>{r.result=a}))})).next((()=>{if(r.result)return;let a=new Ml;return this.ws(e,t,a).next((c=>{if(r.result=c,this.Rs)return this.Ss(e,t,a,c.size)}))})).next((()=>r.result))}Ss(e,t,s,i){return s.documentReadCount<this.Vs?(Hn()<=ee.DEBUG&&B("QueryEngine","SDK will not create cache indexes for query:",Gn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),O.resolve()):(Hn()<=ee.DEBUG&&B("QueryEngine","Query:",Gn(t),"scans",s.documentReadCount,"local documents and returns",i,"documents as results."),s.documentReadCount>this.fs*i?(Hn()<=ee.DEBUG&&B("QueryEngine","The SDK decides to create cache indexes for query:",Gn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,rt(t))):O.resolve())}ps(e,t){if(df(t))return O.resolve(null);let s=rt(t);return this.indexManager.getIndexType(e,s).next((i=>i===0?null:(t.limit!==null&&i===1&&(t=rl(t,null,"F"),s=rt(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((r=>{let a=te(...r);return this.gs.getDocuments(e,a).next((c=>this.indexManager.getMinOffset(e,s).next((l=>{let u=this.bs(t,c);return this.Ds(t,u,a,l.readTime)?this.ps(e,rl(t,null,"F")):this.vs(e,u,t,l)}))))})))))}ys(e,t,s,i){return df(t)||i.isEqual(Y.min())?O.resolve(null):this.gs.getDocuments(e,s).next((r=>{let a=this.bs(t,r);return this.Ds(t,a,s,i)?O.resolve(null):(Hn()<=ee.DEBUG&&B("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Gn(t)),this.vs(e,a,t,Jb(i,fi)).next((c=>c)))}))}bs(e,t){let s=new we(wm(e));return t.forEach(((i,r)=>{Ma(e,r)&&(s=s.add(r))})),s}Ds(e,t,s,i){if(e.limit===null)return!1;if(s.size!==t.size)return!0;let r=e.limitType==="F"?t.last():t.first();return!!r&&(r.hasPendingWrites||r.version.compareTo(i)>0)}ws(e,t,s){return Hn()<=ee.DEBUG&&B("QueryEngine","Using full collection scan to execute query:",Gn(t)),this.gs.getDocumentsMatchingQuery(e,t,vn.min(),s)}vs(e,t,s,i){return this.gs.getDocumentsMatchingQuery(e,s,i).next((r=>(t.forEach((a=>{r=r.insert(a.key,a)})),r)))}};var $u="LocalStore",Zw=3e8,Ul=class{constructor(e,t,s,i){this.persistence=e,this.Cs=t,this.serializer=i,this.Fs=new de(X),this.Ms=new At((r=>xu(r)),ku),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new xl(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}};function eE(n,e,t,s){return new Ul(n,e,t,s)}async function Bm(n,e){let t=J(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let i;return t.mutationQueue.getAllMutationBatches(s).next((r=>(i=r,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((r=>{let a=[],c=[],l=te();for(let u of i){a.push(u.batchId);for(let p of u.mutations)l=l.add(p.key)}for(let u of r){c.push(u.batchId);for(let p of u.mutations)l=l.add(p.key)}return t.localDocuments.getDocuments(s,l).next((u=>({Bs:u,removedBatchIds:a,addedBatchIds:c})))}))}))}function tE(n,e){let t=J(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{let i=e.batch.keys(),r=t.Os.newChangeBuffer({trackRemovals:!0});return(function(c,l,u,p){let g=u.batch,_=g.keys(),b=O.resolve();return _.forEach((E=>{b=b.next((()=>p.getEntry(l,E))).next((y=>{let A=u.docVersions.get(E);ie(A!==null,48541),y.version.compareTo(A)<0&&(g.applyToRemoteDocument(y,u),y.isValidDocument()&&(y.setReadTime(u.commitVersion),p.addEntry(y)))}))})),b.next((()=>c.mutationQueue.removeMutationBatch(l,g)))})(t,s,e,r).next((()=>r.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,i,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(c){let l=te();for(let u=0;u<c.mutationResults.length;++u)c.mutationResults[u].transformResults.length>0&&(l=l.add(c.batch.mutations[u].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(s,i)))}))}function jm(n){let e=J(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function nE(n,e){let t=J(n),s=e.snapshotVersion,i=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(r=>{let a=t.Os.newChangeBuffer({trackRemovals:!0});i=t.Fs;let c=[];e.targetChanges.forEach(((p,g)=>{let _=i.get(g);if(!_)return;c.push(t.hi.removeMatchingKeys(r,p.removedDocuments,g).next((()=>t.hi.addMatchingKeys(r,p.addedDocuments,g))));let b=_.withSequenceNumber(r.currentSequenceNumber);e.targetMismatches.get(g)!==null?b=b.withResumeToken(Pe.EMPTY_BYTE_STRING,Y.min()).withLastLimboFreeSnapshotVersion(Y.min()):p.resumeToken.approximateByteSize()>0&&(b=b.withResumeToken(p.resumeToken,s)),i=i.insert(g,b),(function(y,A,P){return y.resumeToken.approximateByteSize()===0||A.snapshotVersion.toMicroseconds()-y.snapshotVersion.toMicroseconds()>=Zw?!0:P.addedDocuments.size+P.modifiedDocuments.size+P.removedDocuments.size>0})(_,b,p)&&c.push(t.hi.updateTargetData(r,b))}));let l=St(),u=te();if(e.documentUpdates.forEach((p=>{e.resolvedLimboDocuments.has(p)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(r,p))})),c.push(sE(r,a,e.documentUpdates).next((p=>{l=p.Ls,u=p.ks}))),!s.isEqual(Y.min())){let p=t.hi.getLastRemoteSnapshotVersion(r).next((g=>t.hi.setTargetsMetadata(r,r.currentSequenceNumber,s)));c.push(p)}return O.waitFor(c).next((()=>a.apply(r))).next((()=>t.localDocuments.getLocalViewOfDocuments(r,l,u))).next((()=>l))})).then((r=>(t.Fs=i,r)))}function sE(n,e,t){let s=te(),i=te();return t.forEach((r=>s=s.add(r))),e.getEntries(n,s).next((r=>{let a=St();return t.forEach(((c,l)=>{let u=r.get(c);l.isFoundDocument()!==u.isFoundDocument()&&(i=i.add(c)),l.isNoDocument()&&l.version.isEqual(Y.min())?(e.removeEntry(c,l.readTime),a=a.insert(c,l)):!u.isValidDocument()||l.version.compareTo(u.version)>0||l.version.compareTo(u.version)===0&&u.hasPendingWrites?(e.addEntry(l),a=a.insert(c,l)):B($u,"Ignoring outdated watch update for ",c,". Current version:",u.version," Watch version:",l.version)})),{Ls:a,ks:i}}))}function iE(n,e){let t=J(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=Eu),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function rE(n,e){let t=J(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let i;return t.hi.getTargetData(s,e).next((r=>r?(i=r,O.resolve(i)):t.hi.allocateTargetId(s).next((a=>(i=new bi(e,a,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,i).next((()=>i)))))))})).then((s=>{let i=t.Fs.get(s.targetId);return(i===null||s.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function Bl(n,e,t){let s=J(n),i=s.Fs.get(e),r=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",r,(a=>s.persistence.referenceDelegate.removeTarget(a,i)))}catch(a){if(!ys(a))throw a;B($u,`Failed to update sequence numbers for target ${e}: ${a}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(i.target)}function Tf(n,e,t){let s=J(n),i=Y.min(),r=te();return s.persistence.runTransaction("Execute query","readwrite",(a=>(function(l,u,p){let g=J(l),_=g.Ms.get(p);return _!==void 0?O.resolve(g.Fs.get(_)):g.hi.getTargetData(u,p)})(s,a,rt(e)).next((c=>{if(c)return i=c.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(a,c.targetId).next((l=>{r=l}))})).next((()=>s.Cs.getDocumentsMatchingQuery(a,e,t?i:Y.min(),t?r:te()))).next((c=>(aE(s,vw(e),c),{documents:c,qs:r})))))}function aE(n,e,t){let s=n.xs.get(e)||Y.min();t.forEach(((i,r)=>{r.readTime.compareTo(s)>0&&(s=r.readTime)})),n.xs.set(e,s)}var ya=class{constructor(){this.activeTargetIds=Aw()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var jl=class{constructor(){this.Fo=new ya,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new ya,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var zl=class{xo(e){}shutdown(){}};var Af="ConnectivityMonitor",_a=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){B(Af,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){B(Af,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var Yr=null;function ql(){return Yr===null?Yr=(function(){return 268435456+Math.round(2147483648*Math.random())})():Yr++,"0x"+Yr.toString(16)}var Nc="RestConnection",oE={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},Hl=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),i=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${i}`,this.Ko=this.databaseId.database===aa?`project_id=${s}`:`project_id=${s}&database_id=${i}`}Wo(e,t,s,i,r){let a=ql(),c=this.Go(e,t.toUriEncodedString());B(Nc,`Sending RPC '${e}' ${a}:`,c,s);let l={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(l,i,r);let{host:u}=new URL(c),p=Ct(u);return this.jo(e,c,l,s,p).then((g=>(B(Nc,`Received RPC '${e}' ${a}: `,g),g)),(g=>{throw zt(Nc,`RPC '${e}' ${a} failed with error: `,g,"url: ",c,"request:",s),g}))}Jo(e,t,s,i,r,a){return this.Wo(e,t,s,i,r)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ms})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((i,r)=>e[r]=i)),s&&s.headers.forEach(((i,r)=>e[r]=i))}Go(e,t){let s=oE[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}};var Gl=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var Re="WebChannelConnection",Wl=class extends Hl{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,i,r){let a=ql();return new Promise(((c,l)=>{let u=new xc;u.setWithCredentials(!0),u.listenOnce(kc.COMPLETE,(()=>{try{switch(u.getLastErrorCode()){case oi.NO_ERROR:let g=u.getResponseJson();B(Re,`XHR for RPC '${e}' ${a} received:`,JSON.stringify(g)),c(g);break;case oi.TIMEOUT:B(Re,`RPC '${e}' ${a} timed out`),l(new U(D.DEADLINE_EXCEEDED,"Request time out"));break;case oi.HTTP_ERROR:let _=u.getStatus();if(B(Re,`RPC '${e}' ${a} failed with status:`,_,"response text:",u.getResponseText()),_>0){let b=u.getResponseJson();Array.isArray(b)&&(b=b[0]);let E=b?.error;if(E&&E.status&&E.message){let y=(function(P){let N=P.toLowerCase().replace(/_/g,"-");return Object.values(D).indexOf(N)>=0?N:D.UNKNOWN})(E.status);l(new U(y,E.message))}else l(new U(D.UNKNOWN,"Server responded with status "+u.getStatus()))}else l(new U(D.UNAVAILABLE,"Connection failed."));break;default:W(9055,{c_:e,streamId:a,l_:u.getLastErrorCode(),h_:u.getLastError()})}}finally{B(Re,`RPC '${e}' ${a} completed.`)}}));let p=JSON.stringify(i);B(Re,`RPC '${e}' ${a} sending request:`,i),u.send(t,"POST",p,s,15)}))}P_(e,t,s){let i=ql(),r=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],a=Cc(),c=Pc(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(l.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(l.useFetchStreams=!0),this.zo(l.initMessageHeaders,t,s),l.encodeInitMessageHeaders=!0;let p=r.join("");B(Re,`Creating RPC '${e}' stream ${i}: ${p}`,l);let g=a.createWebChannel(p,l);this.T_(g);let _=!1,b=!1,E=new Gl({Ho:A=>{b?B(Re,`Not sending because RPC '${e}' stream ${i} is closed:`,A):(_||(B(Re,`Opening RPC '${e}' stream ${i} transport.`),g.open(),_=!0),B(Re,`RPC '${e}' stream ${i} sending:`,A),g.send(A))},Yo:()=>g.close()}),y=(A,P,N)=>{A.listen(P,(L=>{try{N(L)}catch(M){setTimeout((()=>{throw M}),0)}}))};return y(g,qn.EventType.OPEN,(()=>{b||(B(Re,`RPC '${e}' stream ${i} transport opened.`),E.s_())})),y(g,qn.EventType.CLOSE,(()=>{b||(b=!0,B(Re,`RPC '${e}' stream ${i} transport closed`),E.__(),this.I_(g))})),y(g,qn.EventType.ERROR,(A=>{b||(b=!0,zt(Re,`RPC '${e}' stream ${i} transport errored. Name:`,A.name,"Message:",A.message),E.__(new U(D.UNAVAILABLE,"The operation could not be completed")))})),y(g,qn.EventType.MESSAGE,(A=>{var P;if(!b){let N=A.data[0];ie(!!N,16349);let L=N,M=L?.error||((P=L[0])===null||P===void 0?void 0:P.error);if(M){B(Re,`RPC '${e}' stream ${i} received error:`,M);let Q=M.status,H=(function(I){let x=pe[I];if(x!==void 0)return $m(x)})(Q),S=M.message;H===void 0&&(H=D.INTERNAL,S="Unknown error status: "+Q+" with message "+M.message),b=!0,E.__(new U(H,S)),g.close()}else B(Re,`RPC '${e}' stream ${i} received:`,N),E.a_(N)}})),y(c,Rc.STAT_EVENT,(A=>{A.stat===Kr.PROXY?B(Re,`RPC '${e}' stream ${i} detected buffering proxy`):A.stat===Kr.NOPROXY&&B(Re,`RPC '${e}' stream ${i} detected no buffering proxy`)})),setTimeout((()=>{E.o_()}),0),E}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}};function Dc(){return typeof document<"u"?document:null}function Fa(n){return new fl(n,!0)}var va=class{constructor(e,t,s=1e3,i=1.5,r=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=i,this.A_=r,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),i=Math.max(0,t-s);i>0&&B("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,i,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var Sf="PersistentStream",ba=class{constructor(e,t,s,i,r,a,c,l){this.Fi=e,this.w_=s,this.S_=i,this.connection=r,this.authCredentialsProvider=a,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new va(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===D.RESOURCE_EXHAUSTED?(Et(t.toString()),Et("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===D.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,i])=>{this.b_===t&&this.W_(s,i)}),(s=>{e((()=>{let i=new U(D.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(i)}))}))}W_(e,t){let s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((i=>{s((()=>this.G_(i)))})),this.stream.onMessage((i=>{s((()=>++this.C_==1?this.j_(i):this.onNext(i)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return B(Sf,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(B(Sf,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},Kl=class extends ba{constructor(e,t,s,i,r,a){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,i,a),this.serializer=r}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=Fw(this.serializer,e),s=(function(r){if(!("targetChange"in r))return Y.min();let a=r.targetChange;return a.targetIds&&a.targetIds.length?Y.min():a.readTime?at(a.readTime):Y.min()})(e);return this.listener.J_(t,s)}H_(e){let t={};t.database=_l(this.serializer),t.addTarget=(function(r,a){let c,l=a.target;if(c=sl(l)?{documents:jw(r,l)}:{query:zw(r,l).Vt},c.targetId=a.targetId,a.resumeToken.approximateByteSize()>0){c.resumeToken=Nm(r,a.resumeToken);let u=ml(r,a.expectedCount);u!==null&&(c.expectedCount=u)}else if(a.snapshotVersion.compareTo(Y.min())>0){c.readTime=pa(r,a.snapshotVersion.toTimestamp());let u=ml(r,a.expectedCount);u!==null&&(c.expectedCount=u)}return c})(this.serializer,e);let s=Hw(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){let t={};t.database=_l(this.serializer),t.removeTarget=e,this.k_(t)}},Ql=class extends ba{constructor(e,t,s,i,r,a){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,i,a),this.serializer=r}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return ie(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ie(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){ie(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=Bw(e.writeResults,e.commitTime),s=at(e.commitTime);return this.listener.ta(s,t)}na(){let e={};e.database=_l(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map((s=>Uw(this.serializer,s)))};this.k_(t)}};var Jl=class{},Yl=class extends Jl{constructor(e,t,s,i){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=i,this.ra=!1}ia(){if(this.ra)throw new U(D.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([r,a])=>this.connection.Wo(e,gl(t,s),i,r,a))).catch((r=>{throw r.name==="FirebaseError"?(r.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),r):new U(D.UNKNOWN,r.toString())}))}Jo(e,t,s,i,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([a,c])=>this.connection.Jo(e,gl(t,s),i,a,c,r))).catch((a=>{throw a.name==="FirebaseError"?(a.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),a):new U(D.UNKNOWN,a.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}},Xl=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(Et(t),this._a=!1):B("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var Tn="RemoteStore",Zl=class{constructor(e,t,s,i,r){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=r,this.Ea.xo((a=>{s.enqueueAndForget((async()=>{An(this)&&(B(Tn,"Restarting streams for network reachability change."),await(async function(l){let u=J(l);u.Ia.add(4),await xi(u),u.Aa.set("Unknown"),u.Ia.delete(4),await Ua(u)})(this))}))})),this.Aa=new Xl(s,i)}};async function Ua(n){if(An(n))for(let e of n.da)await e(!0)}async function xi(n){for(let e of n.da)await e(!1)}function zm(n,e){let t=J(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Ou(t)?Lu(t):_s(t).x_()&&Du(t,e))}function Nu(n,e){let t=J(n),s=_s(t);t.Ta.delete(e),s.x_()&&qm(t,e),t.Ta.size===0&&(s.x_()?s.B_():An(t)&&t.Aa.set("Unknown"))}function Du(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(Y.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}_s(n).H_(e)}function qm(n,e){n.Ra.$e(e),_s(n).Y_(e)}function Lu(n){n.Ra=new pl({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),_s(n).start(),n.Aa.aa()}function Ou(n){return An(n)&&!_s(n).M_()&&n.Ta.size>0}function An(n){return J(n).Ia.size===0}function Hm(n){n.Ra=void 0}async function cE(n){n.Aa.set("Online")}async function lE(n){n.Ta.forEach(((e,t)=>{Du(n,e)}))}async function uE(n,e){Hm(n),Ou(n)?(n.Aa.la(e),Lu(n)):n.Aa.set("Unknown")}async function dE(n,e,t){if(n.Aa.set("Online"),e instanceof da&&e.state===2&&e.cause)try{await(async function(i,r){let a=r.cause;for(let c of r.targetIds)i.Ta.has(c)&&(await i.remoteSyncer.rejectListen(c,a),i.Ta.delete(c),i.Ra.removeTarget(c))})(n,e)}catch(s){B(Tn,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await wa(n,s)}else if(e instanceof Jn?n.Ra.Ye(e):e instanceof ua?n.Ra.it(e):n.Ra.et(e),!t.isEqual(Y.min()))try{let s=await jm(n.localStore);t.compareTo(s)>=0&&await(function(r,a){let c=r.Ra.Pt(a);return c.targetChanges.forEach(((l,u)=>{if(l.resumeToken.approximateByteSize()>0){let p=r.Ta.get(u);p&&r.Ta.set(u,p.withResumeToken(l.resumeToken,a))}})),c.targetMismatches.forEach(((l,u)=>{let p=r.Ta.get(l);if(!p)return;r.Ta.set(l,p.withResumeToken(Pe.EMPTY_BYTE_STRING,p.snapshotVersion)),qm(r,l);let g=new bi(p.target,l,u,p.sequenceNumber);Du(r,g)})),r.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(s){B(Tn,"Failed to raise snapshot:",s),await wa(n,s)}}async function wa(n,e,t){if(!ys(e))throw e;n.Ia.add(1),await xi(n),n.Aa.set("Offline"),t||(t=()=>jm(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{B(Tn,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Ua(n)}))}function Gm(n,e){return e().catch((t=>wa(n,t,e)))}async function Ba(n){let e=J(n),t=Ht(e),s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Eu;for(;hE(e);)try{let i=await iE(e.localStore,s);if(i===null){e.Pa.length===0&&t.B_();break}s=i.batchId,pE(e,i)}catch(i){await wa(e,i)}Wm(e)&&Km(e)}function hE(n){return An(n)&&n.Pa.length<10}function pE(n,e){n.Pa.push(e);let t=Ht(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function Wm(n){return An(n)&&!Ht(n).M_()&&n.Pa.length>0}function Km(n){Ht(n).start()}async function fE(n){Ht(n).na()}async function mE(n){let e=Ht(n);for(let t of n.Pa)e.X_(t.mutations)}async function gE(n,e,t){let s=n.Pa.shift(),i=ll.from(s,e,t);await Gm(n,(()=>n.remoteSyncer.applySuccessfulWrite(i))),await Ba(n)}async function yE(n,e){e&&Ht(n).Z_&&await(async function(s,i){if((function(a){return $w(a)&&a!==D.ABORTED})(i.code)){let r=s.Pa.shift();Ht(s).N_(),await Gm(s,(()=>s.remoteSyncer.rejectFailedWrite(r.batchId,i))),await Ba(s)}})(n,e),Wm(n)&&Km(n)}async function xf(n,e){let t=J(n);t.asyncQueue.verifyOperationInProgress(),B(Tn,"RemoteStore received new credentials");let s=An(t);t.Ia.add(3),await xi(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Ua(t)}async function _E(n,e){let t=J(n);e?(t.Ia.delete(2),await Ua(t)):e||(t.Ia.add(2),await xi(t),t.Aa.set("Unknown"))}function _s(n){return n.Va||(n.Va=(function(t,s,i){let r=J(t);return r.ia(),new Kl(s,r.connection,r.authCredentials,r.appCheckCredentials,r.serializer,i)})(n.datastore,n.asyncQueue,{Zo:cE.bind(null,n),e_:lE.bind(null,n),n_:uE.bind(null,n),J_:dE.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),Ou(n)?Lu(n):n.Aa.set("Unknown")):(await n.Va.stop(),Hm(n))}))),n.Va}function Ht(n){return n.ma||(n.ma=(function(t,s,i){let r=J(t);return r.ia(),new Ql(s,r.connection,r.authCredentials,r.appCheckCredentials,r.serializer,i)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:fE.bind(null,n),n_:yE.bind(null,n),ea:mE.bind(null,n),ta:gE.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await Ba(n)):(await n.ma.stop(),n.Pa.length>0&&(B(Tn,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}var eu=class n{constructor(e,t,s,i,r){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=i,this.removalCallback=r,this.deferred=new bt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((a=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,i,r){let a=Date.now()+s,c=new n(e,t,a,i,r);return c.start(s),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new U(D.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Vu(n,e){if(Et("AsyncQueue",`${e}: ${n}`),ys(n))return new U(D.UNAVAILABLE,`${e}: ${n}`);throw n}var Ea=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||G.comparator(t.key,s.key):(t,s)=>G.comparator(t.key,s.key),this.keyedMap=ci(),this.sortedSet=new de(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){let i=t.getNext().key,r=s.getNext().key;if(!i.isEqual(r))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let s=new n;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}};var Ia=class{constructor(){this.fa=new de(G.comparator)}track(e){let t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):W(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}},us=class n{constructor(e,t,s,i,r,a,c,l,u){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=i,this.mutatedKeys=r,this.fromCache=a,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=u}static fromInitialDocuments(e,t,s,i,r){let a=[];return t.forEach((c=>{a.push({type:0,doc:c})})),new n(e,t,Ea.emptySet(t),a,s,i,!0,!1,r)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Va(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let i=0;i<t.length;i++)if(t[i].type!==s[i].type||!t[i].doc.isEqual(s[i].doc))return!1;return!0}};var tu=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}},nu=class{constructor(){this.queries=kf(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){let i=J(t),r=i.queries;i.queries=kf(),r.forEach(((a,c)=>{for(let l of c.wa)l.onError(s)}))})(this,new U(D.ABORTED,"Firestore shutting down"))}};function kf(){return new At((n=>bm(n)),Va)}async function vE(n,e){let t=J(n),s=3,i=e.query,r=t.queries.get(i);r?!r.Sa()&&e.ba()&&(s=2):(r=new tu,s=e.ba()?0:1);try{switch(s){case 0:r.ya=await t.onListen(i,!0);break;case 1:r.ya=await t.onListen(i,!1);break;case 2:await t.onFirstRemoteStoreListen(i)}}catch(a){let c=Vu(a,`Initialization of query '${Gn(e.query)}' failed`);return void e.onError(c)}t.queries.set(i,r),r.wa.push(e),e.va(t.onlineState),r.ya&&e.Ca(r.ya)&&Mu(t)}async function bE(n,e){let t=J(n),s=e.query,i=3,r=t.queries.get(s);if(r){let a=r.wa.indexOf(e);a>=0&&(r.wa.splice(a,1),r.wa.length===0?i=e.ba()?0:1:!r.Sa()&&e.ba()&&(i=2))}switch(i){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function wE(n,e){let t=J(n),s=!1;for(let i of e){let r=i.query,a=t.queries.get(r);if(a){for(let c of a.wa)c.Ca(i)&&(s=!0);a.ya=i}}s&&Mu(t)}function EE(n,e,t){let s=J(n),i=s.queries.get(e);if(i)for(let r of i.wa)r.onError(t);s.queries.delete(e)}function Mu(n){n.Da.forEach((e=>{e.next()}))}var su,Rf;(Rf=su||(su={})).Fa="default",Rf.Cache="cache";var iu=class{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){let s=[];for(let i of e.docChanges)i.type!==3&&s.push(i);e=new us(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=us.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==su.Cache}};var Ta=class{constructor(e){this.key=e}},Aa=class{constructor(e){this.key=e}},ru=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=te(),this.mutatedKeys=te(),this.Xa=wm(e),this.eu=new Ea(this.Xa)}get tu(){return this.Ha}nu(e,t){let s=t?t.ru:new Ia,i=t?t.eu:this.eu,r=t?t.mutatedKeys:this.mutatedKeys,a=i,c=!1,l=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,u=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal(((p,g)=>{let _=i.get(p),b=Ma(this.query,g)?g:null,E=!!_&&this.mutatedKeys.has(_.key),y=!!b&&(b.hasLocalMutations||this.mutatedKeys.has(b.key)&&b.hasCommittedMutations),A=!1;_&&b?_.data.isEqual(b.data)?E!==y&&(s.track({type:3,doc:b}),A=!0):this.iu(_,b)||(s.track({type:2,doc:b}),A=!0,(l&&this.Xa(b,l)>0||u&&this.Xa(b,u)<0)&&(c=!0)):!_&&b?(s.track({type:0,doc:b}),A=!0):_&&!b&&(s.track({type:1,doc:_}),A=!0,(l||u)&&(c=!0)),A&&(b?(a=a.add(b),r=y?r.add(p):r.delete(p)):(a=a.delete(p),r=r.delete(p)))})),this.query.limit!==null)for(;a.size>this.query.limit;){let p=this.query.limitType==="F"?a.last():a.first();a=a.delete(p.key),r=r.delete(p.key),s.track({type:1,doc:p})}return{eu:a,ru:s,Ds:c,mutatedKeys:r}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,i){let r=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let a=e.ru.pa();a.sort(((p,g)=>(function(b,E){let y=A=>{switch(A){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return W(20277,{At:A})}};return y(b)-y(E)})(p.type,g.type)||this.Xa(p.doc,g.doc))),this.su(s),i=i!=null&&i;let c=t&&!i?this.ou():[],l=this.Za.size===0&&this.current&&!i?1:0,u=l!==this.Ya;return this.Ya=l,a.length!==0||u?{snapshot:new us(this.query,e.eu,r,a,e.mutatedKeys,l===0,u,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new Ia,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=te(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));let t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new Aa(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new Ta(s))})),t}uu(e){this.Ha=e.qs,this.Za=te();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return us.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Fu="SyncEngine",au=class{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}},ou=class{constructor(e){this.key=e,this.lu=!1}},cu=class{constructor(e,t,s,i,r,a){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=i,this.currentUser=r,this.maxConcurrentLimboResolutions=a,this.hu={},this.Pu=new At((c=>bm(c)),Va),this.Tu=new Map,this.Iu=new Set,this.du=new de(G.comparator),this.Eu=new Map,this.Au=new Ei,this.Ru={},this.Vu=new Map,this.mu=wi.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function IE(n,e,t=!0){let s=eg(n),i,r=s.Pu.get(e);return r?(s.sharedClientState.addLocalQueryTarget(r.targetId),i=r.view.cu()):i=await Qm(s,e,t,!0),i}async function TE(n,e){let t=eg(n);await Qm(t,e,!0,!1)}async function Qm(n,e,t,s){let i=await rE(n.localStore,rt(e)),r=i.targetId,a=n.sharedClientState.addLocalQueryTarget(r,t),c;return s&&(c=await AE(n,e,r,a==="current",i.resumeToken)),n.isPrimaryClient&&t&&zm(n.remoteStore,i),c}async function AE(n,e,t,s,i){n.gu=(g,_,b)=>(async function(y,A,P,N){let L=A.view.nu(P);L.Ds&&(L=await Tf(y.localStore,A.query,!1).then((({documents:S})=>A.view.nu(S,L))));let M=N&&N.targetChanges.get(A.targetId),Q=N&&N.targetMismatches.get(A.targetId)!=null,H=A.view.applyChanges(L,y.isPrimaryClient,M,Q);return Cf(y,A.targetId,H._u),H.snapshot})(n,g,_,b);let r=await Tf(n.localStore,e,!0),a=new ru(e,r.qs),c=a.nu(r.documents),l=vi.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",i),u=a.applyChanges(c,n.isPrimaryClient,l);Cf(n,t,u._u);let p=new au(e,t,a);return n.Pu.set(e,p),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),u.snapshot}async function SE(n,e,t){let s=J(n),i=s.Pu.get(e),r=s.Tu.get(i.targetId);if(r.length>1)return s.Tu.set(i.targetId,r.filter((a=>!Va(a,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(i.targetId),s.sharedClientState.isActiveQueryTarget(i.targetId)||await Bl(s.localStore,i.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(i.targetId),t&&Nu(s.remoteStore,i.targetId),lu(s,i.targetId)})).catch(gs)):(lu(s,i.targetId),await Bl(s.localStore,i.targetId,!0))}async function xE(n,e){let t=J(n),s=t.Pu.get(e),i=t.Tu.get(s.targetId);t.isPrimaryClient&&i.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),Nu(t.remoteStore,s.targetId))}async function kE(n,e,t){let s=LE(n);try{let i=await(function(a,c){let l=J(a),u=ye.now(),p=c.reduce(((b,E)=>b.add(E.key)),te()),g,_;return l.persistence.runTransaction("Locally write mutations","readwrite",(b=>{let E=St(),y=te();return l.Os.getEntries(b,p).next((A=>{E=A,E.forEach(((P,N)=>{N.isValidDocument()||(y=y.add(P))}))})).next((()=>l.localDocuments.getOverlayedDocuments(b,E))).next((A=>{g=A;let P=[];for(let N of c){let L=Cw(N,g.get(N.key).overlayedDocument);L!=null&&P.push(new ct(N.key,L,pm(L.value.mapValue),wt.exists(!0)))}return l.mutationQueue.addMutationBatch(b,u,P,c)})).next((A=>{_=A;let P=A.applyToLocalDocumentSet(g,y);return l.documentOverlayCache.saveOverlays(b,A.batchId,P)}))})).then((()=>({batchId:_.batchId,changes:Im(g)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(i.batchId),(function(a,c,l){let u=a.Ru[a.currentUser.toKey()];u||(u=new de(X)),u=u.insert(c,l),a.Ru[a.currentUser.toKey()]=u})(s,i.batchId,t),await ki(s,i.changes),await Ba(s.remoteStore)}catch(i){let r=Vu(i,"Failed to persist write");t.reject(r)}}async function Jm(n,e){let t=J(n);try{let s=await nE(t.localStore,e);e.targetChanges.forEach(((i,r)=>{let a=t.Eu.get(r);a&&(ie(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1,22616),i.addedDocuments.size>0?a.lu=!0:i.modifiedDocuments.size>0?ie(a.lu,14607):i.removedDocuments.size>0&&(ie(a.lu,42227),a.lu=!1))})),await ki(t,s,e)}catch(s){await gs(s)}}function Pf(n,e,t){let s=J(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){let i=[];s.Pu.forEach(((r,a)=>{let c=a.view.va(e);c.snapshot&&i.push(c.snapshot)})),(function(a,c){let l=J(a);l.onlineState=c;let u=!1;l.queries.forEach(((p,g)=>{for(let _ of g.wa)_.va(c)&&(u=!0)})),u&&Mu(l)})(s.eventManager,e),i.length&&s.hu.J_(i),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function RE(n,e,t){let s=J(n);s.sharedClientState.updateQueryState(e,"rejected",t);let i=s.Eu.get(e),r=i&&i.key;if(r){let a=new de(G.comparator);a=a.insert(r,Ye.newNoDocument(r,Y.min()));let c=te().add(r),l=new la(Y.min(),new Map,new de(X),a,c);await Jm(s,l),s.du=s.du.remove(r),s.Eu.delete(e),Uu(s)}else await Bl(s.localStore,e,!1).then((()=>lu(s,e,t))).catch(gs)}async function PE(n,e){let t=J(n),s=e.batch.batchId;try{let i=await tE(t.localStore,e);Xm(t,s,null),Ym(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await ki(t,i)}catch(i){await gs(i)}}async function CE(n,e,t){let s=J(n);try{let i=await(function(a,c){let l=J(a);return l.persistence.runTransaction("Reject batch","readwrite-primary",(u=>{let p;return l.mutationQueue.lookupMutationBatch(u,c).next((g=>(ie(g!==null,37113),p=g.keys(),l.mutationQueue.removeMutationBatch(u,g)))).next((()=>l.mutationQueue.performConsistencyCheck(u))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(u,p,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(u,p))).next((()=>l.localDocuments.getDocuments(u,p)))}))})(s.localStore,e);Xm(s,e,t),Ym(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await ki(s,i)}catch(i){await gs(i)}}function Ym(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function Xm(n,e,t){let s=J(n),i=s.Ru[s.currentUser.toKey()];if(i){let r=i.get(e);r&&(t?r.reject(t):r.resolve(),i=i.remove(e)),s.Ru[s.currentUser.toKey()]=i}}function lu(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||Zm(n,s)}))}function Zm(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(Nu(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Uu(n))}function Cf(n,e,t){for(let s of t)s instanceof Ta?(n.Au.addReference(s.key,e),$E(n,s)):s instanceof Aa?(B(Fu,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||Zm(n,s.key)):W(19791,{yu:s})}function $E(n,e){let t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||(B(Fu,"New document in limbo: "+t),n.Iu.add(s),Uu(n))}function Uu(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new G(ce.fromString(e)),s=n.mu.next();n.Eu.set(s,new ou(t)),n.du=n.du.insert(t,s),zm(n.remoteStore,new bi(rt(Ru(t.path)),s,"TargetPurposeLimboResolution",es.ue))}}async function ki(n,e,t){let s=J(n),i=[],r=[],a=[];s.Pu.isEmpty()||(s.Pu.forEach(((c,l)=>{a.push(s.gu(l,e,t).then((u=>{var p;if((u||t)&&s.isPrimaryClient){let g=u?!u.fromCache:(p=t?.targetChanges.get(l.targetId))===null||p===void 0?void 0:p.current;s.sharedClientState.updateQueryState(l.targetId,g?"current":"not-current")}if(u){i.push(u);let g=Vl.Es(l.targetId,u);r.push(g)}})))})),await Promise.all(a),s.hu.J_(i),await(async function(l,u){let p=J(l);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",(g=>O.forEach(u,(_=>O.forEach(_.Is,(b=>p.persistence.referenceDelegate.addReference(g,_.targetId,b))).next((()=>O.forEach(_.ds,(b=>p.persistence.referenceDelegate.removeReference(g,_.targetId,b)))))))))}catch(g){if(!ys(g))throw g;B($u,"Failed to update sequence numbers: "+g)}for(let g of u){let _=g.targetId;if(!g.fromCache){let b=p.Fs.get(_),E=b.snapshotVersion,y=b.withLastLimboFreeSnapshotVersion(E);p.Fs=p.Fs.insert(_,y)}}})(s.localStore,r))}async function NE(n,e){let t=J(n);if(!t.currentUser.isEqual(e)){B(Fu,"User change. New user:",e.toKey());let s=await Bm(t.localStore,e);t.currentUser=e,(function(r,a){r.Vu.forEach((c=>{c.forEach((l=>{l.reject(new U(D.CANCELLED,a))}))})),r.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await ki(t,s.Bs)}}function DE(n,e){let t=J(n),s=t.Eu.get(e);if(s&&s.lu)return te().add(s.key);{let i=te(),r=t.Tu.get(e);if(!r)return i;for(let a of r){let c=t.Pu.get(a);i=i.unionWith(c.view.tu)}return i}}function eg(n){let e=J(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Jm.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=DE.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=RE.bind(null,e),e.hu.J_=wE.bind(null,e.eventManager),e.hu.pu=EE.bind(null,e.eventManager),e}function LE(n){let e=J(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=PE.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=CE.bind(null,e),e}var ds=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Fa(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return eE(this.persistence,new Fl,e.initialUser,this.serializer)}Du(e){return new ma(Ol.Vi,this.serializer)}bu(e){return new jl}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};ds.provider={build:()=>new ds};var uu=class extends ds{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){ie(this.persistence.referenceDelegate instanceof ga,46915);let s=this.persistence.referenceDelegate.garbageCollector;return new Il(s,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?qe.withCacheSize(this.cacheSizeBytes):qe.DEFAULT;return new ma((s=>ga.Vi(s,t)),this.serializer)}};var Ii=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>Pf(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=NE.bind(null,this.syncEngine),await _E(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new nu})()}createDatastore(e){let t=Fa(e.databaseInfo.databaseId),s=(function(r){return new Wl(r)})(e.databaseInfo);return(function(r,a,c,l){return new Yl(r,a,c,l)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,i,r,a,c){return new Zl(s,i,r,a,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>Pf(this.syncEngine,t,0)),(function(){return _a.C()?new _a:new zl})())}createSyncEngine(e,t){return(function(i,r,a,c,l,u,p){let g=new cu(i,r,a,c,l,u);return p&&(g.fu=!0),g})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(i){let r=J(i);B(Tn,"RemoteStore shutting down."),r.Ia.add(5),await xi(r),r.Ea.shutdown(),r.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Ii.provider={build:()=>new Ii};var du=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):Et("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};var Gt="FirestoreClient",hu=class{constructor(e,t,s,i,r){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=i,this.user=be.UNAUTHENTICATED,this.clientId=pi.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=r,this.authCredentials.start(s,(async a=>{B(Gt,"Received user=",a.uid),await this.authCredentialListener(a),this.user=a})),this.appCheckCredentials.start(s,(a=>(B(Gt,"Received new app check token=",a),this.appCheckCredentialListener(a,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new bt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let s=Vu(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}};async function Lc(n,e){n.asyncQueue.verifyOperationInProgress(),B(Gt,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async i=>{s.isEqual(i)||(await Bm(e.localStore,i),s=i)})),e.persistence.setDatabaseDeletedListener((()=>{zt("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{B("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((i=>{zt("Terminating Firestore due to IndexedDb database deletion failed",i)}))})),n._offlineComponents=e}async function $f(n,e){n.asyncQueue.verifyOperationInProgress();let t=await OE(n);B(Gt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>xf(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,i)=>xf(e.remoteStore,i))),n._onlineComponents=e}async function OE(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){B(Gt,"Using user provided OfflineComponentProvider");try{await Lc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(i){return i.name==="FirebaseError"?i.code===D.FAILED_PRECONDITION||i.code===D.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11})(t))throw t;zt("Error using user provided cache. Falling back to memory cache: "+t),await Lc(n,new ds)}}else B(Gt,"Using default OfflineComponentProvider"),await Lc(n,new uu(void 0));return n._offlineComponents}async function tg(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(B(Gt,"Using user provided OnlineComponentProvider"),await $f(n,n._uninitializedComponentsProvider._online)):(B(Gt,"Using default OnlineComponentProvider"),await $f(n,new Ii))),n._onlineComponents}function VE(n){return tg(n).then((e=>e.syncEngine))}async function Nf(n){let e=await tg(n),t=e.eventManager;return t.onListen=IE.bind(null,e.syncEngine),t.onUnlisten=SE.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=TE.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=xE.bind(null,e.syncEngine),t}function ng(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var Df=new Map;var sg="firestore.googleapis.com",Lf=!0,Sa=class{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new U(D.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=sg,this.ssl=Lf}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:Lf;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=Um;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<Yw)throw new U(D.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}Qb("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=ng((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new U(D.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new U(D.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new U(D.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,i){return s.timeoutSeconds===i.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},hs=class{constructor(e,t,s,i){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Sa({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new U(D.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new U(D.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Sa(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new Oc;switch(s.type){case"firstParty":return new Uc(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new U(D.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let s=Df.get(t);s&&(B("ComponentProvider","Removing Datastore"),Df.delete(t),s.terminate())})(this),Promise.resolve()}};function ME(n,e,t,s={}){var i;n=Mt(n,hs);let r=Ct(e),a=n._getSettings(),c=Object.assign(Object.assign({},a),{emulatorOptions:n._getEmulatorOptions()}),l=`${e}:${t}`;r&&(or(`https://${l}`),cr("Firestore",!0)),a.host!==sg&&a.host!==l&&zt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u=Object.assign(Object.assign({},a),{host:l,ssl:r,emulatorOptions:s});if(!et(u,c)&&(n._setSettings(u),s.mockUserToken)){let p,g;if(typeof s.mockUserToken=="string")p=s.mockUserToken,g=be.MOCK_USER;else{p=Eh(s.mockUserToken,(i=n._app)===null||i===void 0?void 0:i.options.projectId);let _=s.mockUserToken.sub||s.mockUserToken.user_id;if(!_)throw new U(D.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");g=new be(_)}n._authCredentials=new Vc(new ta(p,g))}}var ps=class n{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Ie=class n{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Ft(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(Si(t,n._jsonSchema))return new n(e,s||null,new G(ce.fromString(t.referencePath)))}};Ie._jsonSchemaVersion="firestore/documentReference/1.0",Ie._jsonSchema={type:ge("string",Ie._jsonSchemaVersion),referencePath:ge("string")};var Ft=class n extends ps{constructor(e,t,s){super(e,t,Ru(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ie(this.firestore,null,new G(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function Ri(n,e,...t){if(n=he(n),zf("collection","path",e),n instanceof hs){let s=ce.fromString(e,...t);return Yp(s),new Ft(n,null,s)}{if(!(n instanceof Ie||n instanceof Ft))throw new U(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(ce.fromString(e,...t));return Yp(s),new Ft(n.firestore,null,s)}}function Pi(n,e,...t){if(n=he(n),arguments.length===1&&(e=pi.newId()),zf("doc","path",e),n instanceof hs){let s=ce.fromString(e,...t);return Jp(s),new Ie(n,null,new G(s))}{if(!(n instanceof Ie||n instanceof Ft))throw new U(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(ce.fromString(e,...t));return Jp(s),new Ie(n.firestore,n instanceof Ft?n.converter:null,new G(s))}}var Of="AsyncQueue",xa=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new va(this,"async_queue_retry"),this.oc=()=>{let s=Dc();s&&B(Of,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;let t=Dc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=Dc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));let t=new bt;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!ys(e))throw e;B(Of,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){let t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,Et("INTERNAL UNHANDLED ERROR: ",Vf(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let i=eu.createAndSchedule(this,e,t,s,(r=>this.lc(r)));return this.ec.push(i),i}ac(){this.tc&&W(47125,{hc:Vf(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function Vf(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function Mf(n){return(function(t,s){if(typeof t!="object"||t===null)return!1;let i=t;for(let r of s)if(r in i&&typeof i[r]=="function")return!0;return!1})(n,["next","error","complete"])}var Wt=class extends hs{constructor(e,t,s,i){super(e,t,s,i),this.type="firestore",this._queue=new xa,this._persistenceKey=i?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new xa(e),this._firestoreClient=void 0,await e}}};function ig(n,e){let t=typeof n=="object"?n:hr(),s=typeof n=="string"?n:e||aa,i=zs(t,"firestore").getImmediate({identifier:s});if(!i._initialized){let r=wh("firestore");r&&ME(i,...r)}return i}function rg(n){if(n._terminated)throw new U(D.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||FE(n),n._firestoreClient}function FE(n){var e,t,s;let i=n._freezeSettings(),r=(function(c,l,u,p){return new Hc(c,l,u,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,ng(p.experimentalLongPollingOptions),p.useFetchStreams,p.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,i);n._componentsProvider||!((t=i.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=i.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),n._firestoreClient=new hu(n._authCredentials,n._appCheckCredentials,n._queue,r,n._componentsProvider&&(function(c){let l=c?._online.build();return{_offline:c?._offline.build(l),_online:l}})(n._componentsProvider))}var Ut=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(Pe.fromBase64String(e))}catch(t){throw new U(D.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(Pe.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Si(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};Ut._jsonSchemaVersion="firestore/bytes/1.0",Ut._jsonSchema={type:ge("string",Ut._jsonSchemaVersion),bytes:ge("string")};var fs=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new U(D.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Ue(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var Ti=class{constructor(e){this._methodName=e}};var Bt=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new U(D.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new U(D.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return X(this._lat,e._lat)||X(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Si(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Bt._jsonSchemaVersion="firestore/geoPoint/1.0",Bt._jsonSchema={type:ge("string",Bt._jsonSchemaVersion),latitude:ge("number"),longitude:ge("number")};var jt=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,i){if(s.length!==i.length)return!1;for(let r=0;r<s.length;++r)if(s[r]!==i[r])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Si(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new U(D.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};jt._jsonSchemaVersion="firestore/vectorValue/1.0",jt._jsonSchema={type:ge("string",jt._jsonSchemaVersion),vectorValues:ge("object")};var UE=/^__.*__$/,pu=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new ct(e,this.data,this.fieldMask,t,this.fieldTransforms):new In(e,this.data,t,this.fieldTransforms)}},ka=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return new ct(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function ag(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw W(40011,{Ec:n})}}var fu=class n{constructor(e,t,s,i,r,a){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=i,r===void 0&&this.Ac(),this.fieldTransforms=r||[],this.fieldMask=a||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let s=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:s,mc:!1});return i.fc(e),i}gc(e){var t;let s=(t=this.path)===null||t===void 0?void 0:t.child(e),i=this.Rc({path:s,mc:!1});return i.Ac(),i}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Pa(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(ag(this.Ec)&&UE.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},mu=class{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||Fa(e)}Dc(e,t,s,i=!1){return new fu({Ec:e,methodName:t,bc:s,path:Ue.emptyPath(),mc:!1,Sc:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Bu(n){let e=n._freezeSettings(),t=Fa(n._databaseId);return new mu(n._databaseId,!!e.ignoreUndefinedProperties,t)}function BE(n,e,t,s,i,r={}){let a=n.Dc(r.merge||r.mergeFields?2:0,e,t,i);ju("Data must be an object, but it was:",a,s);let c=og(s,a),l,u;if(r.merge)l=new He(a.fieldMask),u=a.fieldTransforms;else if(r.mergeFields){let p=[];for(let g of r.mergeFields){let _=gu(e,g,t);if(!a.contains(_))throw new U(D.INVALID_ARGUMENT,`Field '${_}' is specified in your field mask but missing from your input data.`);lg(p,_)||p.push(_)}l=new He(p),u=a.fieldTransforms.filter((g=>l.covers(g.field)))}else l=null,u=a.fieldTransforms;return new pu(new Fe(c),l,u)}var Ra=class n extends Ti{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function jE(n,e,t,s){let i=n.Dc(1,e,t);ju("Data must be an object, but it was:",i,s);let r=[],a=Fe.empty();Kt(s,((l,u)=>{let p=zu(e,l,t);u=he(u);let g=i.gc(p);if(u instanceof Ra)r.push(p);else{let _=Ci(u,g);_!=null&&(r.push(p),a.set(p,_))}}));let c=new He(r);return new ka(a,c,i.fieldTransforms)}function zE(n,e,t,s,i,r){let a=n.Dc(1,e,t),c=[gu(e,s,t)],l=[i];if(r.length%2!=0)throw new U(D.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let _=0;_<r.length;_+=2)c.push(gu(e,r[_])),l.push(r[_+1]);let u=[],p=Fe.empty();for(let _=c.length-1;_>=0;--_)if(!lg(u,c[_])){let b=c[_],E=l[_];E=he(E);let y=a.gc(b);if(E instanceof Ra)u.push(b);else{let A=Ci(E,y);A!=null&&(u.push(b),p.set(b,A))}}let g=new He(u);return new ka(p,g,a.fieldTransforms)}function qE(n,e,t,s=!1){return Ci(t,n.Dc(s?4:3,e))}function Ci(n,e){if(cg(n=he(n)))return ju("Unsupported field value:",e,n),og(n,e);if(n instanceof Ti)return(function(s,i){if(!ag(i.Ec))throw i.wc(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.wc(`${s._methodName}() is not currently supported inside arrays`);let r=s._toFieldTransform(i);r&&i.fieldTransforms.push(r)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,i){let r=[],a=0;for(let c of s){let l=Ci(c,i.yc(a));l==null&&(l={nullValue:"NULL_VALUE"}),r.push(l),a++}return{arrayValue:{values:r}}})(n,e)}return(function(s,i){if((s=he(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return Sw(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let r=ye.fromDate(s);return{timestampValue:pa(i.serializer,r)}}if(s instanceof ye){let r=new ye(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:pa(i.serializer,r)}}if(s instanceof Bt)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Ut)return{bytesValue:Nm(i.serializer,s._byteString)};if(s instanceof Ie){let r=i.databaseId,a=s.firestore._databaseId;if(!a.isEqual(r))throw i.wc(`Document reference is for database ${a.projectId}/${a.database} but should be for database ${r.projectId}/${r.database}`);return{referenceValue:Cu(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof jt)return(function(a,c){return{mapValue:{fields:{[Tu]:{stringValue:Au},[ts]:{arrayValue:{values:a.toArray().map((u=>{if(typeof u!="number")throw c.wc("VectorValues must only contain numeric values.");return Pu(c.serializer,u)}))}}}}}})(s,i);throw i.wc(`Unsupported field value: ${Da(s)}`)})(n,e)}function og(n,e){let t={};return rm(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Kt(n,((s,i)=>{let r=Ci(i,e.Vc(s));r!=null&&(t[s]=r)})),{mapValue:{fields:t}}}function cg(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof ye||n instanceof Bt||n instanceof Ut||n instanceof Ie||n instanceof Ti||n instanceof jt)}function ju(n,e,t){if(!cg(t)||!qf(t)){let s=Da(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function gu(n,e,t){if((e=he(e))instanceof fs)return e._internalPath;if(typeof e=="string")return zu(n,e);throw Pa("Field path arguments must be of type string or ",n,!1,void 0,t)}var HE=new RegExp("[~\\*/\\[\\]]");function zu(n,e,t){if(e.search(HE)>=0)throw Pa(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new fs(...e.split("."))._internalPath}catch{throw Pa(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Pa(n,e,t,s,i){let r=s&&!s.isEmpty(),a=i!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(r||a)&&(l+=" (found",r&&(l+=` in field ${s}`),a&&(l+=` in document ${i}`),l+=")"),new U(D.INVALID_ARGUMENT,c+n+l)}function lg(n,e){return n.some((t=>t.isEqual(e)))}var Ca=class{constructor(e,t,s,i,r){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=i,this._converter=r}get id(){return this._key.path.lastSegment()}get ref(){return new Ie(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new yu(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(qu("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},yu=class extends Ca{data(){return super.data()}};function qu(n,e){return typeof e=="string"?zu(n,e):e instanceof fs?e._internalPath:e._delegate._internalPath}function GE(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new U(D.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Ai=class{},_u=class extends Ai{};function Hu(n,e,...t){let s=[];e instanceof Ai&&s.push(e),s=s.concat(t),(function(r){let a=r.filter((l=>l instanceof vu)).length,c=r.filter((l=>l instanceof $a)).length;if(a>1||a>0&&c>0)throw new U(D.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(let i of s)n=i._apply(n);return n}var $a=class n extends _u{constructor(e,t,s){super(),this._field=e,this._op=t,this._value=s,this.type="where"}static _create(e,t,s){return new n(e,t,s)}_apply(e){let t=this._parse(e);return ug(e._query,t),new ps(e.firestore,e.converter,il(e._query,t))}_parse(e){let t=Bu(e.firestore);return(function(r,a,c,l,u,p,g){let _;if(u.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new U(D.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){Uf(g,p);let E=[];for(let y of g)E.push(Ff(l,r,y));_={arrayValue:{values:E}}}else _=Ff(l,r,g)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||Uf(g,p),_=qE(c,a,g,p==="in"||p==="not-in");return me.create(u,p,_)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function Gu(n,e,t){let s=e,i=qu("where",n);return $a._create(i,s,t)}var vu=class n extends Ai{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((s=>s._parse(e))).filter((s=>s.getFilters().length>0));return t.length===1?t[0]:Xe.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(i,r){let a=i,c=r.getFlattenedFilters();for(let l of c)ug(a,l),a=il(a,l)})(e._query,t),new ps(e.firestore,e.converter,il(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function Ff(n,e,t){if(typeof(t=he(t))=="string"){if(t==="")throw new U(D.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!vm(e)&&t.indexOf("/")!==-1)throw new U(D.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let s=e.path.child(ce.fromString(t));if(!G.isDocumentKey(s))throw new U(D.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return rf(n,new G(s))}if(t instanceof Ie)return rf(n,t._key);throw new U(D.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${Da(t)}.`)}function Uf(n,e){if(!Array.isArray(n)||n.length===0)throw new U(D.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function ug(n,e){let t=(function(i,r){for(let a of i)for(let c of a.getFlattenedFilters())if(r.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new U(D.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new U(D.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var bu=class{convertValue(e,t="none"){switch(qt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return oe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(Tt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw W(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let s={};return Kt(e,((i,r)=>{s[i]=this.convertValue(r,t)})),s}convertVectorValue(e){var t,s,i;let r=(i=(s=(t=e.fields)===null||t===void 0?void 0:t[ts].arrayValue)===null||s===void 0?void 0:s.values)===null||i===void 0?void 0:i.map((a=>oe(a.doubleValue)));return new jt(r)}convertGeoPoint(e){return new Bt(oe(e.latitude),oe(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let s=Oa(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(gi(e));default:return null}}convertTimestamp(e){let t=It(e);return new ye(t.seconds,t.nanos)}convertDocumentKey(e,t){let s=ce.fromString(e);ie(Fm(s),9688,{name:e});let i=new oa(s.get(1),s.get(3)),r=new G(s.popFirst(5));return i.isEqual(t)||Et(`Document ${r} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),r}};function WE(n,e,t){let s;return s=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,s}var gn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},yn=class n extends Ca{constructor(e,t,s,i,r,a){super(e,t,s,i,a),this._firestore=e,this._firestoreImpl=e,this.metadata=r}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Yn(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let s=this._document.data.field(qu("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new U(D.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};yn._jsonSchemaVersion="firestore/documentSnapshot/1.0",yn._jsonSchema={type:ge("string",yn._jsonSchemaVersion),bundleSource:ge("string","DocumentSnapshot"),bundleName:ge("string"),bundle:ge("string")};var Yn=class extends yn{data(e={}){return super.data(e)}},Xn=class n{constructor(e,t,s,i){this._firestore=e,this._userDataWriter=t,this._snapshot=i,this.metadata=new gn(i.hasPendingWrites,i.fromCache),this.query=s}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new Yn(this._firestore,this._userDataWriter,s.key,s,new gn(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new U(D.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(i,r){if(i._snapshot.oldDocs.isEmpty()){let a=0;return i._snapshot.docChanges.map((c=>{let l=new Yn(i._firestore,i._userDataWriter,c.doc.key,c.doc,new gn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:a++}}))}{let a=i._snapshot.oldDocs;return i._snapshot.docChanges.filter((c=>r||c.type!==3)).map((c=>{let l=new Yn(i._firestore,i._userDataWriter,c.doc.key,c.doc,new gn(i._snapshot.mutatedKeys.has(c.doc.key),i._snapshot.fromCache),i.query.converter),u=-1,p=-1;return c.type!==0&&(u=a.indexOf(c.doc.key),a=a.delete(c.doc.key)),c.type!==1&&(a=a.add(c.doc),p=a.indexOf(c.doc.key)),{type:KE(c.type),doc:l,oldIndex:u,newIndex:p}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new U(D.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=pi.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],s=[],i=[];return this.docs.forEach((r=>{r._document!==null&&(t.push(r._document),s.push(this._userDataWriter.convertObjectMap(r._document.data.value.mapValue.fields,"previous")),i.push(r.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function KE(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return W(61501,{type:n})}}Xn._jsonSchemaVersion="firestore/querySnapshot/1.0",Xn._jsonSchema={type:ge("string",Xn._jsonSchemaVersion),bundleSource:ge("string","QuerySnapshot"),bundleName:ge("string"),bundle:ge("string")};var Na=class extends bu{constructor(e){super(),this.firestore=e}convertBytes(e){return new Ut(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ie(this.firestore,null,t)}};function dg(n,e,t,...s){n=Mt(n,Ie);let i=Mt(n.firestore,Wt),r=Bu(i),a;return a=typeof(e=he(e))=="string"||e instanceof fs?zE(r,"updateDoc",n._key,e,t,s):jE(r,"updateDoc",n._key,e),Ju(i,[a.toMutation(n._key,wt.exists(!0))])}function Wu(n){return Ju(Mt(n.firestore,Wt),[new _i(n._key,wt.none())])}function Ku(n,e){let t=Mt(n.firestore,Wt),s=Pi(n),i=WE(n.converter,e);return Ju(t,[BE(Bu(n.firestore),"addDoc",s._key,i,n.converter!==null,{}).toMutation(s._key,wt.exists(!1))]).then((()=>s))}function Qu(n,...e){var t,s,i;n=he(n);let r={includeMetadataChanges:!1,source:"default"},a=0;typeof e[a]!="object"||Mf(e[a])||(r=e[a++]);let c={includeMetadataChanges:r.includeMetadataChanges,source:r.source};if(Mf(e[a])){let g=e[a];e[a]=(t=g.next)===null||t===void 0?void 0:t.bind(g),e[a+1]=(s=g.error)===null||s===void 0?void 0:s.bind(g),e[a+2]=(i=g.complete)===null||i===void 0?void 0:i.bind(g)}let l,u,p;if(n instanceof Ie)u=Mt(n.firestore,Wt),p=Ru(n._key.path),l={next:g=>{e[a]&&e[a](QE(u,n,g))},error:e[a+1],complete:e[a+2]};else{let g=Mt(n,ps);u=Mt(g.firestore,Wt),p=g._query;let _=new Na(u);l={next:b=>{e[a]&&e[a](new Xn(u,_,g,b))},error:e[a+1],complete:e[a+2]},GE(n._query)}return(function(_,b,E,y){let A=new du(y),P=new iu(b,A,E);return _.asyncQueue.enqueueAndForget((async()=>vE(await Nf(_),P))),()=>{A.Ou(),_.asyncQueue.enqueueAndForget((async()=>bE(await Nf(_),P)))}})(rg(u),p,c,l)}function Ju(n,e){return(function(s,i){let r=new bt;return s.asyncQueue.enqueueAndForget((async()=>kE(await VE(s),i,r))),r.promise})(rg(n),e)}function QE(n,e,t){let s=t.docs.get(e._key),i=new Na(n);return new yn(n,i,e._key,s,new gn(t.hasPendingWrites,t.fromCache),e.converter)}(function(e,t=!0){(function(i){ms=i})(Lt),Dt(new je("firestore",((s,{instanceIdentifier:i,options:r})=>{let a=s.getProvider("app").getImmediate(),c=new Wt(new Mc(s.getProvider("auth-internal")),new Bc(a,s.getProvider("app-check-internal")),(function(u,p){if(!Object.prototype.hasOwnProperty.apply(u.options,["projectId"]))throw new U(D.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new oa(u.options.projectId,p)})(a,i),a);return r=Object.assign({useFetchStreams:t},r),c._setSettings(r),c}),"PUBLIC").setMultipleInstances(!0)),Qe(Gp,Wp,e),Qe(Gp,Wp,"esm2017")})();var Yu={apiKey:"AIzaSyA4xqPpLmVWDmozxSEiXi8CRpNlQW_c4PQ",appId:"1:639999146694:web:6017805d70549227c5f5c7",authDomain:"inner-tube-94flp.firebaseapp.com",messagingSenderId:"639999146694",projectId:"inner-tube-94flp",projectNumber:"639999146694",storageBucket:"inner-tube-94flp.firebasestorage.app",version:"2",firestoreDatabaseId:"quant-terminal-db"};function hg(){let n=new URL(window.location.href);return n.hostname==="127.0.0.1"?(n.hostname="localhost",window.location.replace(n.toString()),!0):!1}var pg=Ho(Yu),Sn=ig(pg,Yu.firestoreDatabaseId),xt=Ac(pg),xn={CREATE:"create",UPDATE:"update",DELETE:"delete",LIST:"list",GET:"get",WRITE:"write"};function kn(n,e,t){let s=xt.currentUser,i={error:n instanceof Error?n.message:String(n),operationType:e,path:t,authInfo:{userId:s?.uid||null,email:s?.email||null,emailVerified:s?.emailVerified??null,isAnonymous:s?.isAnonymous??null,tenantId:s?.tenantId||null,providerInfo:s?.providerData?.map(r=>({providerId:r.providerId,email:r.email}))||[]}};throw console.error("Firestore Error: ",JSON.stringify(i)),new Error(JSON.stringify(i))}async function fg(){let n=new un;return n.setCustomParameters({prompt:"select_account"}),Tc(xt,n)}async function mg(){return wc(xt)}function gg(n){return bc(xt,n)}async function Xu(){let n=xt.currentUser;return n?{Authorization:`Bearer ${await n.getIdToken()}`}:{}}function yg(){try{return window.self!==window.top}catch{return!0}}function _g(n){let e=n?.code||"";return["auth/popup-blocked","auth/popup-closed-by-user","auth/cancelled-popup-request","auth/unauthorized-domain"].includes(e)}function vg(n,e,t){let s=Hu(Ri(Sn,"watchlist"),Gu("ownerId","==",n));return Qu(s,i=>{let r=i.docs.map(a=>({id:a.id,...a.data()})).sort((a,c)=>String(c.updatedAt||"").localeCompare(String(a.updatedAt||"")));e(r)},i=>{try{kn(i,xn.LIST,"watchlist")}catch(r){t?.(r)}})}function bg(n,e,t){let s=Hu(Ri(Sn,"notes"),Gu("ownerId","==",n));return Qu(s,i=>{let r=i.docs.map(a=>({id:a.id,...a.data()})).sort((a,c)=>String(c.tradeDate||"").localeCompare(String(a.tradeDate||""))||String(c.updatedAt||"").localeCompare(String(a.updatedAt||"")));e(r)},i=>{try{kn(i,xn.LIST,"notes")}catch(r){t?.(r)}})}async function Rn(n){let e=xt.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),s={ownerId:e.uid,code:String(n.code||"").trim().slice(0,20),name:String(n.name||"").trim().slice(0,60),sector:String(n.sector||"").trim().slice(0,60),entryPlan:String(n.entryPlan||"").trim().slice(0,300),stopLoss:String(n.stopLoss||"").trim().slice(0,200),positionPlan:String(n.positionPlan||"").trim().slice(0,80),status:["watching","holding","exited","skipped"].includes(n.status)?n.status:"watching",note:String(n.note||"").trim().slice(0,600),createdAt:t,updatedAt:t};try{return await Ku(Ri(Sn,"watchlist"),s)}catch(i){kn(i,xn.CREATE,"watchlist")}}async function Zu(n,e){let t=new Date().toISOString(),s={...e.sector!==void 0?{sector:String(e.sector).trim().slice(0,60)}:{},...e.entryPlan!==void 0?{entryPlan:String(e.entryPlan).trim().slice(0,300)}:{},...e.stopLoss!==void 0?{stopLoss:String(e.stopLoss).trim().slice(0,200)}:{},...e.positionPlan!==void 0?{positionPlan:String(e.positionPlan).trim().slice(0,80)}:{},...e.status!==void 0&&["watching","holding","exited","skipped"].includes(e.status)?{status:e.status}:{},...e.note!==void 0?{note:String(e.note).trim().slice(0,600)}:{},updatedAt:t};try{return await dg(Pi(Sn,"watchlist",n),s)}catch(i){kn(i,xn.UPDATE,`watchlist/${n}`)}}async function wg(n){try{return await Wu(Pi(Sn,"watchlist",n))}catch(e){kn(e,xn.DELETE,`watchlist/${n}`)}}async function Eg(n){let e=xt.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),s=Math.min(100,Math.max(0,Math.round(Number(n.moodScore)||50))),i={ownerId:e.uid,tradeDate:String(n.tradeDate||"").trim().slice(0,10),title:String(n.title||"").trim().slice(0,120),content:String(n.content||"").trim().slice(0,3e3),discipline:["followed","partial","violated"].includes(n.discipline)?n.discipline:"followed",moodScore:s,createdAt:t,updatedAt:t};try{return await Ku(Ri(Sn,"notes"),i)}catch(r){kn(r,xn.CREATE,"notes")}}async function Ig(n){try{return await Wu(Pi(Sn,"notes",n))}catch(e){kn(e,xn.DELETE,`notes/${n}`)}}if(hg())throw new Error("Redirecting to localhost for authentication");var m={tab:"intraday",intradaySub:"sectors",accountSub:"focus",snapshot:null,latestSnapshot:null,fupanla:null,fupanSub:"tianti",fupanDdMode:"zb",fupanMarketMode:"tianti",fupanHighlightMode:"highlights",fupanPoolMode:"zb",clsFundDays:"d1",clsFeedFilter:"all",clsFeedQuery:"",newsSub:"live",tgArchive:null,tgArchiveLoading:!1,tgArchiveDate:"all",tgArchiveCat:"all",tgArchiveQuery:"",tgCoreRoleFilter:"all",newsPendingCount:0,newsPendingHighlight:0,newsPendingCls:null,newsPollTimer:null,sectorRadar:null,sectorRadarLoading:!1,sectorRankMode:"fused",selectedZtPlateCode:"",ztPlateStocksCache:{},ztPlateStocksLoading:!1,fupanLhbMode:"matrix",fupanLhbCat:"all",lhbStockSort:{col:"net_amt",dir:"desc"},lhbRangeDays:5,lhbRangeData:null,lhbRangeLoading:!1,lhbRangeSort:"days",historyLhbData:null,historyPoolsData:null,lhbModal:{code:null,date:null,data:null,loading:!1},lhbChartMode:"kline",lhbTlineCache:{},plateModal:{code:null,name:"",data:null,loading:!1},selectedLhbStock:null,fupanDrawdownSort:"dd",fupanThemeFilter:null,fupanReasonQuery:"",selectedFupanStock:null,activeHistoryDate:null,selectedLadderStock:null,selectedFocusCode:null,confirmDeleteKey:null,confirmDeleteTimer:null,user:null,profile:null,proData:null,watchlist:[],notes:[],unsubWatchlist:null,unsubNotes:null,calc:{name:"\u8363\u8054\u79D1\u6280",close:12.6,ret10:90.91,ret30:85.29,limitPct:10},charts:{},theme:localStorage.getItem("qt_theme")||"dark"},ja={watching:{label:"\u89C2\u5BDF\u4E2D",cls:"badge-accent"},holding:{label:"\u5DF2\u4ECB\u5165",cls:"badge-up"},exited:{label:"\u5DF2\u6B62\u76C8/\u51FA",cls:"badge-down"},skipped:{label:"\u5DF2\u653E\u5F03",cls:"badge-neutral"}},id={followed:{label:"\u4E25\u683C\u9075\u5B88",cls:"badge-down"},partial:{label:"\u57FA\u672C\u9075\u5B88",cls:"badge-warn"},violated:{label:"\u8FDD\u80CC\u7EAA\u5F8B",cls:"badge-up"}},Ni={free:{label:"\u4F53\u9A8C\u7248",cls:"badge-neutral"},standard:{label:"\u6807\u51C6\u4F1A\u5458",cls:"badge-accent"},vip:{label:"VIP \u4F1A\u5458",cls:"badge-up"}};function h(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(n,e=2800){let t=document.getElementById("toast");t&&(t.textContent=n,t.classList.remove("hidden"),clearTimeout(j._timer),j._timer=setTimeout(()=>t.classList.add("hidden"),e))}function Tg(n){let e=document.getElementById("popup-fallback-banner"),t=document.getElementById("popup-fallback-text"),s=document.getElementById("open-browser-link");!e||!s||(n&&t&&(t.textContent=n),s.href=window.location.href,e.classList.remove("hidden"))}function YE(){document.getElementById("popup-fallback-banner")?.classList.add("hidden")}function Ag(n){m.theme=n==="light"?"light":"dark",document.documentElement.setAttribute("data-theme",m.theme),localStorage.setItem("qt_theme",m.theme);let e=document.getElementById("theme-toggle");e&&(e.textContent=m.theme==="dark"?"\u2600":"\u263E");let t=document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",m.theme==="dark"?"#09090b":"#f4f4f5"),Xa()}function K(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}function Qt(n){if(m.charts[n]){try{m.charts[n].dispose()}catch{}delete m.charts[n]}}function Vi(n){if(!n)return"--:--";let e=new Date(Number(n)*1e3);return Number.isNaN(e.getTime())?"--:--":e.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:!1,timeZone:"Asia/Shanghai"})}function Vg(n,e){return n==="danger"?`<span class="badge badge-up">${h(e||"\u6781\u5EA6\u5371\u9669")}</span>`:n==="warn"||n==="warning"?`<span class="badge badge-warn">${h(e||"\u8B66\u6212\u9632\u65AD\u677F")}</span>`:`<span class="badge badge-down">${h(e||"\u5B89\u5168\u57AB\u5145\u88D5")}</span>`}async function Es(){yg()&&Tg("\u68C0\u6D4B\u5230\u5904\u4E8E\u5185\u5D4C\u9884\u89C8\u7A97\u53E3\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002");try{return await fg(),YE(),j("\u5DF2\u767B\u5F55 Google \u8D26\u53F7"),!0}catch(n){if(console.warn("Google \u767B\u5F55\u5F02\u5E38:",n),_g(n)){let t=(n?.code||"")==="auth/unauthorized-domain"?"\u5F53\u524D\u57DF\u540D\u767B\u5F55\u6388\u6743\u6B63\u5728\u751F\u6548\u4E2D\uFF08\u7EA6\u9700 1 \u5206\u949F\uFF09\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u6216\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u7A97\u53E3\u6253\u5F00\u3002":"\u767B\u5F55\u5F39\u7A97\u88AB\u62E6\u622A\u6216\u5DF2\u5173\u95ED\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002";Tg(t),j(t,4200)}else j(`\u767B\u5F55\u5931\u8D25\uFF1A${n?.message||"\u8BF7\u7A0D\u540E\u91CD\u8BD5"}`,3500);return!1}}async function Jt(){return xt.currentUser?!0:Es()}function rd(){let n=document.getElementById("auth-btn");if(n)if(m.user){let e=Ni[m.profile?.tier||"free"]||Ni.free,t=(m.user.displayName||m.user.email||"\u5DF2\u767B\u5F55").slice(0,8);n.classList.add("signed-in"),n.textContent=`${t} \xB7 ${e.label}`}else n.classList.remove("signed-in"),n.textContent="Google \u767B\u5F55"}function Mg(n){return n==="github-pages"?"\u6700\u65B0\u5B9E\u65F6\u6E90":n==="cloud"?"\u4E91\u7AEF\u540C\u6B65":"\u5185\u7F6E\u57FA\u51C6"}function XE(){let n=document.getElementById("history-mode-banner"),e=document.getElementById("history-mode-text");!n||!e||(m.activeHistoryDate?(e.textContent=`\u6B63\u5728\u56DE\u770B\u5386\u53F2\u4EA4\u6613\u65E5 ${m.activeHistoryDate}\uFF08\u590D\u76D8\u65F6\u5149\u673A\u6A21\u5F0F\uFF0C\u89C2\u5BDF\u6C60\u4E0E\u7B14\u8BB0\u4ECD\u4E3A\u60A8\u5F53\u524D\u8D26\u6237\u6570\u636E\uFF09`,n.classList.remove("hidden")):n.classList.add("hidden"))}function ZE(n){let e=Number(n)||0;return e<=0?"--":e>=1e8?`${(e/1e8).toFixed(2)}\u4EBF`:`${Math.round(e/1e4)}\u4E07`}function Sg(n){let e=n?.mood||{},t=Array.isArray(e.tianti_stocks)?e.tianti_stocks:[],s=new Map;t.forEach(a=>{let c=a.plate_name||a.sector||"\u5176\u4ED6";s.has(c)||s.set(c,{name:c,count:0,amount_yi:0,codes:[]});let l=s.get(c);l.count+=1,l.codes.push(String(a.code||""))});let i=[...s.values()].sort((a,c)=>c.count-a.count).slice(0,6),r=new Map;return i.forEach((a,c)=>a.codes.forEach(l=>r.set(l,{name:a.name,idx:c}))),{source:m.activeHistoryDate?"history-snapshot":"bundle-fallback",date:n?.meta?.report_date||"",market_stats:{up_count:Number(e.up_count)||0,down_count:Number(e.down_count)||0,zt_count:Number(e.zt_count)||t.length,dt_count:Number(e.dt_count)||0,broken_ratio:Number(e.broken_ratio)||0,yesterday_zt_perf:Number(e.yesterday_zt_perf)||0},theme_summary:i,ladder_stocks:t.map(a=>{let c=String(a.code||""),l=r.get(c),u=!!a.is_first_board;return{code:c,symbol:a.symbol||c,name:a.name||"",height:Number(a.height)||1,time_sec:Number(a.first_limit_time)||0,time_label:u?"\u4E00\u5B57":Vi(a.first_limit_time),is_one_word:u,plate_name:a.plate_name||a.sector||"",theme_name:l?.name||a.plate_name||"\u5176\u4ED6",theme_idx:l?l.idx:5,float_yi:ZE(a.float_market_val),order_yi:"--",limit_reason:a.limit_reason||""}}),plate_reasons:[],panmian_highlights:(e.panmian_events||[]).map(a=>({time_sec:Number(a.time_sec)||0,time_label:Vi(a.time_sec),tag_name:a.tag_name||"\u5F02\u52A8",tag_type:Number(a.tag_type)||1,plate_name:a.plate_name||"",detail:a.detail||"",stocks:a.stocks||[]})),abnormal:n?.dingpan_lite?.abnormal||null,dist_bins:e.distribution_bins||{}}}function od(){return m.activeHistoryDate?{...Sg(m.snapshot),lhb:m.historyLhbData||null,pools:m.historyPoolsData||null}:m.fupanla?{...m.fupanla,abnormal:m.fupanla.abnormal||m.snapshot?.dingpan_lite?.abnormal||null,dist_bins:m.fupanla.dist_bins||m.snapshot?.mood?.distribution_bins||{}}:Sg(m.snapshot)}function Ka(n,e=!1){m.snapshot=n,m.selectedLadderStock=null,m.selectedFupanStock=null;let t=n.meta||{},s=document.getElementById("header-date");if(s){let a=e?"\u5386\u53F2\u56DE\u653E":Mg(n.source),c=!e&&t.stale_warning?` \xB7 \u6EDE\u540E${t.stale_days}\u5929`:"";s.textContent=`${t.report_date||"--"} \u2192 ${t.target_date||"--"} \xB7 ${a}${c}`}let i=n.strategy?.abnormal_radar||[];if(i.length>0){let a=i[0];m.calc={name:a.name||"\u793A\u4F8B\u6807\u7684",close:Number(a.latest_close)||10,ret10:Number(a.ret10)||0,ret30:Number(a.ret30)||0,limitPct:a.is_20cm?20:10}}let r=n.focus||[];r.length>0&&!r.some(a=>a.code===m.selectedFocusCode)&&(m.selectedFocusCode=r[0].code),XE()}function Cn(){Le(),le(),De(),Yt(),Is(),Ts(),ws(),Xa()}var Fg="qt_cache_snapshot_v1",Ug="qt_cache_fupanla_v1";function Bg(n,e){try{localStorage.setItem(n,JSON.stringify({savedAt:Date.now(),data:e}))}catch{}}function xg(n){try{let e=localStorage.getItem(n);if(!e)return null;let t=JSON.parse(e);return!t||!t.data||typeof t.data!="object"||Date.now()-(Number(t.savedAt)||0)>7*86400*1e3?null:t.data}catch{return null}}async function cd(){let n=await fetch("/api/snapshot");if(!n.ok)throw new Error("\u5FEB\u7167\u52A0\u8F7D\u5931\u8D25");let e=await n.json();m.latestSnapshot=e,m.activeHistoryDate=null,Bg(Fg,e),Ka(e,!1),e.meta?.stale_warning&&j(`\u63D0\u793A\uFF1A\u5F53\u524D\u5FEB\u7167\u57FA\u51C6\u65E5\u4E3A ${e.meta.report_date}\uFF08\u8DDD\u4ECA ${e.meta.stale_days} \u5929\uFF09\uFF0C\u53EF\u524D\u5F80\u300C\u60C5\u7EEA\u8D26\u6237\u300D\u68C0\u67E5\u66F4\u65B0`,4500)}async function Fi(n=!1){try{let t=await fetch(n?"/api/fupanla?force=1":"/api/fupanla");if(!t.ok)throw new Error(`HTTP ${t.status}`);let s=await t.json();m.fupanla=s,Bg(Ug,s)}catch(e){console.warn("\u83B7\u53D6 /api/fupanla \u5931\u8D25\uFF0C\u4FDD\u7559\u73B0\u6709\u7F13\u5B58/\u5FEB\u7167\u56DE\u9000:",e?.message||e),m.fupanla||(m.fupanla=null)}}async function kg(n=5){let e=m.activeHistoryDate||m.fupanla?.lhb?.date||m.fupanla?.date||"";m.lhbRangeDays=n,m.lhbRangeLoading=!0,m.tab==="fupan"&&m.fupanSub==="lhb"&&m.fupanLhbMode==="range"&&le();try{let t=e?`?days=${n}&end=${encodeURIComponent(e)}`:`?days=${n}`,s=await fetch(`/api/lhb/range${t}`),i=await s.json();m.lhbRangeData=s.ok?i:null}catch{m.lhbRangeData=null}finally{m.lhbRangeLoading=!1,m.tab==="fupan"&&m.fupanSub==="lhb"&&m.fupanLhbMode==="range"&&le()}}async function $n(n=!1){m.sectorRadarLoading=!0,m.tab==="intraday"&&m.intradaySub==="sectors"&&Le();try{let e=await fetch(n?"/api/sector-radar?force=1":"/api/sector-radar"),t=await e.json();if(e.ok&&t?.available){m.sectorRadar=t;let s=t.cls_up_num?.[0]?.cls_code||"";!m.selectedZtPlateCode&&s&&(m.selectedZtPlateCode=s,ld(s))}}catch(e){console.warn("\u83B7\u53D6\u53CC\u6E90\u677F\u5757\u4E3B\u7EBF\u96F7\u8FBE\u5931\u8D25:",e?.message||e)}finally{m.sectorRadarLoading=!1,m.tab==="intraday"&&m.intradaySub==="sectors"&&Le()}}async function ld(n){let e=String(n||"").trim();if(e){if(m.selectedZtPlateCode=e,m.ztPlateStocksCache[e]){m.tab==="intraday"&&m.intradaySub==="sectors"&&Le();return}m.ztPlateStocksLoading=!0,m.tab==="intraday"&&m.intradaySub==="sectors"&&Le();try{let t=await fetch(`/api/cls/plate-up/${encodeURIComponent(e)}`),s=await t.json();t.ok&&(m.ztPlateStocksCache[e]=Array.isArray(s.stocks)?s.stocks:[])}catch{m.ztPlateStocksCache[e]=[]}finally{m.ztPlateStocksLoading=!1,m.tab==="intraday"&&m.intradaySub==="sectors"&&Le()}}}async function Pn(n){let e=String(n||"").trim(),t=m.latestSnapshot?.meta?.report_date||"";if(!e||e===t){jg();return}j(`\u6B63\u5728\u52A0\u8F7D ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C...`,2e3);try{let[s,i]=await Promise.all([fetch(`/api/snapshot/${encodeURIComponent(e)}`),fetch(`/api/lhb/by-date?date=${encodeURIComponent(e)}`).catch(()=>null)]),r=await s.json();if(!s.ok){j(r.error||`\u672A\u627E\u5230 ${e} \u7684\u5386\u53F2\u5F52\u6863`,3500);return}if(m.activeHistoryDate=e,m.lhbRangeData=null,i&&i.ok){let a=await i.json().catch(()=>null);m.historyLhbData=a?.lhb||null,m.historyPoolsData=a?.pools||null}else m.historyLhbData=null,m.historyPoolsData=null;Ka(r,!0),Cn(),j(`\u5DF2\u5207\u6362\u81F3 ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C`,2500)}catch{j("\u52A0\u8F7D\u5386\u53F2\u5FEB\u7167\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}}function jg(){m.latestSnapshot&&(m.activeHistoryDate=null,m.historyLhbData=null,m.historyPoolsData=null,m.lhbRangeData=null,Ka(m.latestSnapshot,!1),Cn(),j(`\u5DF2\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5 ${m.latestSnapshot.meta?.report_date||""}`,2200))}async function zg(){if(!m.user){m.profile=null,m.proData=null,rd();return}try{let n=await Xu(),[e,t]=await Promise.all([fetch("/api/membership",{headers:n}),fetch("/api/strategy/pro",{headers:n})]);e.ok&&(m.profile=await e.json()),t.ok&&(m.proData=await t.json())}catch(n){console.warn("\u83B7\u53D6\u8D26\u6237\u4E0E\u8FDB\u9636\u9884\u6848\u5931\u8D25:",n)}rd(),Yt(),Ts()}function eI(){m.unsubWatchlist?.(),m.unsubNotes?.(),m.unsubWatchlist=null,m.unsubNotes=null,m.watchlist=[],m.notes=[]}function tI(n){eI(),n&&(m.unsubWatchlist=vg(n.uid,e=>{m.watchlist=e,m.tab==="account"&&m.accountSub==="focus"&&fd()},e=>{j("\u89C2\u5BDF\u6C60\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}),m.unsubNotes=bg(n.uid,e=>{m.notes=e,m.tab==="account"&&m.accountSub==="notes"&&sy()},e=>{j("\u590D\u76D8\u7B14\u8BB0\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}))}function qg(n,e,t){let s=String(e||"").replace(/^(sh|sz|bj)/i,"").padStart(6,"0");for(let i of n.plate_reasons||[])for(let r of i.stocks||[])if(s&&r.code===s||t&&r.name===t)return{...r,group_plate:i.plate_name||""};return null}function nI(n){return n==="kaipanla-live"?{text:"\u5F00\u76D8\u5566\u76F4\u8FDE",cls:"badge-up"}:n==="history-snapshot"?{text:"\u5386\u53F2\u56DE\u653E",cls:"badge-accent"}:{text:"\u5FEB\u7167\u56DE\u9000",cls:"badge-neutral"}}function sI(n){if(!n||!n.available)return"";let e=[],t=new Set,s=(u,p)=>{(u||[]).forEach(g=>{let _=`${g.code}|${g.rule_short}`;t.has(_)||(t.add(_),e.push({...g,_label:p}))})};if(s(n.tomorrow_triggers,"\u660E\u65E5\u9884\u8B66"),s(n.today_triggers,"\u4ECA\u65E5\u89E6\u7EBF"),!e.length)return"";let i=e[0],r=Number(i.required_change_pct),a=Number.isFinite(r)?`${r>=0?"+":""}${r.toFixed(2)}%`:"--",c=Number(i.trigger_price)>0?`${Number(i.trigger_price).toFixed(2)}\u5143`:"--";return`
    <div class="fp-abn-strip">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">
        <span class="badge badge-up">${n.source==="kaipanla-live"?"\u5F00\u76D8\u5566\u5B9E\u65F6\u5F02\u52A8":"\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8"}</span>
        <strong>${h(i.name)}</strong>
        <span class="muted mono">${h(i.rule_short||"")} \xB7 \u504F\u79BB${Number(i.deviation_pct||0).toFixed(1)}%</span>
        <span>\u518D\u6DA8 <strong class="up mono">${a}</strong>\uFF08<span class="mono">${c}</span>\uFF09\u89E6\u7EBF${e.length>1?` \xB7 \u5171 ${e.length} \u53EA`:""}</span>
      </div>
      <button type="button" class="btn btn-sm" id="fp-goto-abnormal">\u67E5\u770B\u8FDB\u5EA6\u6761 \u2192</button>
    </div>`}function ud(n,e=!1){let t=Array.isArray(n)?n:[];return t.length?e?`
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
    </div>`:""}function iI(n){let e=Array.isArray(n)?n:[];return e.length?`
    <div class="cls-index-strip" aria-label="\u516D\u5927\u4E3B\u8981\u6307\u6570\u5B9E\u65F6\u62A5\u4EF7">
      ${e.map(t=>{let s=Number(t.change_pct)>0?"up":Number(t.change_pct)<0?"down":"muted";return`
            <div class="cls-idx-card">
              <span class="cls-idx-name">${h(t.name)}</span>
              <span class="cls-idx-px mono ${s}">${Number(t.last_px||0).toFixed(2)}</span>
              <span class="cls-idx-chg mono ${s}">${h(t.change_str||"--")}</span>
            </div>`}).join("")}
    </div>`:""}function rI(n,e=""){let t=n?.emotion?.limit_board,s=n?.limit_perf;if((!t||!Array.isArray(t.tiers)||!t.tiers.length)&&!s)return"";let i=t?.tiers||[],r=t?.counts||[],a=t?.rates||[];return`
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
    </div>`}function Hg(n){let e=n.cls||{};if(!e.available)return`
      <div class="fp-empty-card">
        <strong>\u98CE\u53E3\u4E0E\u8D44\u91D1\u70ED\u529B\u56FE \xB7 \u6682\u65E0\u8D22\u8054\u793E\u5B9E\u65F6\u6570\u636E</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">
          \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u4E0B\u4E0D\u5C55\u793A\u76D8\u4E2D\u5B9E\u65F6\u4E3B\u7EBF\u98CE\u53E3\u4E0E\u8D44\u91D1\u6D41\uFF1B\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u5373\u53EF\u83B7\u53D6\u3002
        </p>
      </div>`;let t=e.mainline||{},s=Array.isArray(t.chances)?t.chances:[],i=Array.isArray(t.winds)?t.winds:[],r=t.styles||null,a=m.clsFundDays==="d5"?"d5":"d1",c=e.fund_heat?.[a]||{inflow:[],outflow:[]},l=Array.isArray(c.inflow)?c.inflow:[],u=Array.isArray(c.outflow)?c.outflow:[],p=Math.max(1,...l.map(A=>Math.abs(Number(A.inflow_num)||0))),g=Math.max(1,...u.map(A=>Math.abs(Number(A.inflow_num)||0))),_=`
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
          ${l.length?l.map(A=>{let P=Math.min(100,Math.round(Math.abs(Number(A.inflow_num)||0)/p*100));return`
                  <div class="cls-fund-row cls-plate-clickable" data-plate-code="${h(A.plate_code)}" data-plate-name="${h(A.plate_name)}" title="\u70B9\u51FB\u67E5\u770B ${h(A.plate_name)} \u6210\u5206\u80A1">
                    <div class="cls-fund-bar inflow" style="width:${P}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h(A.plate_name)}</strong>
                    <span class="mono ${Number(A.change_num)>=0?"up":"down"}" style="text-align:right">${h(A.change_str||"--")}</span>
                    <span class="mono up" style="text-align:right;font-weight:700">${h(A.inflow_str||"--")}</span>
                  </div>`}).join(""):'<div class="muted" style="padding:12px;font-size:12px">\u6682\u65E0\u51C0\u6D41\u5165\u6570\u636E</div>'}
        </div>
        <div class="cls-fund-col">
          <div class="cls-fund-hdr"><span class="down">\u4E3B\u529B\u51C0\u6D41\u51FA Top ${u.length}</span><span class="dim mono" style="font-weight:500">\u6DA8\u8DCC / \u51C0\u989D</span></div>
          ${u.length?u.map(A=>{let P=Math.min(100,Math.round(Math.abs(Number(A.inflow_num)||0)/g*100));return`
                  <div class="cls-fund-row cls-plate-clickable" data-plate-code="${h(A.plate_code)}" data-plate-name="${h(A.plate_name)}" title="\u70B9\u51FB\u67E5\u770B ${h(A.plate_name)} \u6210\u5206\u80A1">
                    <div class="cls-fund-bar outflow" style="width:${P}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h(A.plate_name)}</strong>
                    <span class="mono ${Number(A.change_num)>=0?"up":"down"}" style="text-align:right">${h(A.change_str||"--")}</span>
                    <span class="mono down" style="text-align:right;font-weight:700">${h(A.inflow_str||"--")}</span>
                  </div>`}).join(""):'<div class="muted" style="padding:12px;font-size:12px">\u6682\u65E0\u51C0\u6D41\u51FA\u6570\u636E</div>'}
        </div>
      </div>
    </div>`,b=s.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u4E3B\u7EBF\u673A\u4F1A \xB7 \u8D44\u91D1\u4E3B\u6218\u573A</div>
          <span class="badge badge-up">\u8D22\u8054\u793E\u4E3B\u7EBF</span>
        </div>
        <span class="panel-sub">\u70B9\u677F\u5757\u770B\u6210\u5206\u80A1 \xB7 \u70B9\u9F99\u5934\u8DF3 K \u7EBF</span>
      </div>
      ${s.map(A=>`
        <div class="cls-wind-card" style="margin-bottom:8px;border-left:3px solid var(--up)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <strong style="font-size:14px">${h(A.title)}</strong>
            <div style="display:flex;gap:5px">
              ${A.hot?`<span class="badge badge-up mono">\u70ED\u5EA6 ${h(A.hot)}</span>`:""}
              ${A.continued?`<span class="badge badge-warn mono">\u6301\u7EED ${h(A.continued)}</span>`:""}
            </div>
          </div>
          ${A.desc?`<div class="muted" style="font-size:12px;line-height:1.5">${h(A.desc)}</div>`:""}
          ${(A.plates||[]).map(P=>`
            <div style="padding-top:6px;border-top:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:5px">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:12px">
                <div>
                  <button type="button" class="btn btn-sm" style="padding:2px 7px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${h(P.plate_code)}" data-plate-name="${h(P.plate_name)}">${h(P.plate_name)} \u2192</button>
                  ${P.rise_count?`<span class="badge badge-up mono" style="margin-left:5px">${h(P.rise_count)}\u6DA8\u505C</span>`:""}
                  ${P.rise_range!==null?`<span class="mono ${Number(P.rise_range)>=0?"up":"down"}" style="margin-left:5px;font-weight:700">${Number(P.rise_range)>=0?"+":""}${Number(P.rise_range).toFixed(2)}%</span>`:""}
                </div>
                ${P.reason?`<span class="dim" style="font-size:11px">${h(P.reason)}</span>`:""}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px">
                ${(P.faucets||[]).map(N=>`
                  <button type="button" class="stock-pill" data-jump-name="${h(N.name)}" data-jump-code="${h(N.symbol||N.code)}">
                    <span>${h(N.name)}</span>
                    ${N.rise_range!==null?`<span class="mono ${Number(N.rise_range)>=0?"up":"down"}" style="font-size:10px;margin-left:3px">${Number(N.rise_range)>=0?"+":""}${Number(N.rise_range).toFixed(1)}%</span>`:""}
                    ${N.reason?`<span class="stock-pill-plate">${h(N.reason)}</span>`:""}
                  </button>`).join("")}
              </div>
            </div>`).join("")}
        </div>`).join("")}
    </div>`:"",E=i.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u4ECA\u65E5\u98CE\u53E3 \xB7 \u9F99\u5934\u68AF\u961F</div>
          <span class="badge badge-warn">${i.length} \u5927\u65B9\u5411</span>
        </div>
        <span class="panel-sub">\u70B9\u98CE\u53E3\u540D\u4E0B\u94BB\u6210\u5206\u80A1</span>
      </div>
      <div class="cls-wind-grid">
        ${i.map(A=>`
          <div class="cls-wind-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
              ${A.plate_code?`<button type="button" class="btn btn-sm" style="padding:2px 7px;font-size:12.5px;font-weight:700;color:var(--accent)" data-plate-code="${h(A.plate_code)}" data-plate-name="${h(A.title)}">${h(A.title)} \u2192</button>`:`<strong style="font-size:13px">${h(A.title)}</strong>`}
              ${A.hot?`<span class="badge badge-up mono">\u70ED\u5EA6 ${h(A.hot)}</span>`:""}
            </div>
            ${A.interpret?`<div class="muted" style="font-size:11.5px;line-height:1.45">${h(A.interpret)}</div>`:""}
            ${Array.isArray(A.faucets)&&A.faucets.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:2px">
                    ${A.faucets.map(P=>`
                      <button type="button" class="stock-pill" data-jump-name="${h(P.name)}" data-jump-code="${h(P.symbol||P.code)}">
                        <span>${h(P.name)}</span>
                        ${P.rise_range!==null?`<span class="mono ${Number(P.rise_range)>=0?"up":"down"}" style="font-size:10px;margin-left:3px">${Number(P.rise_range)>=0?"+":""}${Number(P.rise_range).toFixed(1)}%</span>`:""}
                      </button>`).join("")}
                  </div>`:""}
          </div>`).join("")}
      </div>
    </div>`:"",y=r?`
    <div class="panel" style="padding:10px 12px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge badge-neutral">\u5E02\u573A\u98CE\u683C</span>
          <strong style="font-size:13px">${h(r.title||r.index_name)}</strong>
          ${r.index_name?`<span class="mono dim" style="font-size:11px">${h(r.index_name)} 30\u65E5</span>`:""}
          ${r.index_change30?`<span class="mono ${String(r.index_change30).startsWith("-")?"down":"up"}" style="font-weight:700;font-size:12px">${h(r.index_change30)}</span>`:""}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px">
          ${(r.stacks||[]).map(A=>`
            <button type="button" class="stock-pill" data-jump-name="${h(A.name)}" data-jump-code="${h(A.symbol||A.code)}">
              ${h(A.name)} <span class="mono ${String(A.rise_range).startsWith("-")?"down":"up"}" style="font-size:10px">${h(A.rise_range)}</span>
            </button>`).join("")}
        </div>
      </div>
      ${r.interpret?`<div class="muted" style="font-size:11.5px;line-height:1.45">${h(r.interpret)}</div>`:""}
    </div>`:"";return`${b}${E}${y}${_}${ud(e.us_quotes,!1)}`}function dd(){if(!window.echarts)return;let n=document.getElementById("chart-sector-scatter"),e=m.sectorRadar;if(!n||!e||!Array.isArray(e.fused_ranking)||!e.fused_ranking.length)return;Qt("sectorScatter");let t=window.echarts.init(n);m.charts.sectorScatter=t;let s=K("--text-muted")||"#a1a1aa",i=K("--border")||"#27272a",r=K("--border-subtle")||"rgba(255,255,255,0.06)",a=K("--surface")||"#18181b",c=K("--text")||"#f4f4f5",l=e.fused_ranking.filter(p=>p.change_pct!==null&&p.net_yi!==null).slice(0,22),u=Math.max(100,...l.map(p=>Number(p.kpl_strength)||0));t.setOption({animation:!1,tooltip:{trigger:"item",backgroundColor:a,borderColor:i,textStyle:{color:c,fontSize:11},formatter:p=>{let g=p.data?.raw;if(!g)return"";let _=`${g.change_pct>=0?"+":""}${g.change_pct.toFixed(2)}%`,b=`${g.net_yi>=0?"+":""}${g.net_yi.toFixed(2)}\u4EBF`,E=g.kpl_strength>0?`<div>\u5F00\u76D8\u5566\u5F3A\u5EA6\uFF1A<b>${g.kpl_strength}</b></div>`:"",y=g.zt_count>0?`<div>\u6DA8\u505C\u5BB6\u6570\uFF1A<b>${g.zt_count}</b></div>`:"",A=g.leader?.name?`<div>\u98CE\u5411\u6807\uFF1A${h(g.leader.name)}</div>`:"";return`<div style="font-family:monospace"><div><b>${h(g.name)}</b>\uFF08\u7EFC\u5408 ${g.score} \u5206\uFF09</div><div>\u6DA8\u5E45\uFF1A<b>${_}</b> | \u4E3B\u529B\uFF1A<b>${b}</b></div>${E}${y}${A}</div>`}},grid:{left:48,right:20,top:24,bottom:32},xAxis:{type:"value",name:"\u6DA8\u5E45%",nameLocation:"end",nameTextStyle:{color:s,fontSize:10},axisLabel:{color:s,fontSize:10},splitLine:{lineStyle:{color:r}},axisLine:{lineStyle:{color:i}}},yAxis:{type:"value",name:"\u51C0\u989D(\u4EBF)",nameTextStyle:{color:s,fontSize:10},axisLabel:{color:s,fontSize:10},splitLine:{lineStyle:{color:r}},axisLine:{lineStyle:{color:i}}},series:[{type:"scatter",symbolSize:(p,g)=>{let _=g?.data?.raw||{};return _.kpl_strength>0?Math.max(14,Math.min(36,12+_.kpl_strength/u*24)):Math.max(12,Math.min(26,12+(_.zt_count||0)*1.6))},label:{show:!0,position:"top",color:c,fontSize:10,formatter:p=>String(p.data?.raw?.name||"").slice(0,5)},labelLayout:{hideOverlap:!0},data:l.map(p=>({value:[p.change_pct,p.net_yi],raw:p,itemStyle:{color:p.is_resonant&&p.net_yi>=0?"rgba(244,63,94,0.82)":p.net_yi>=0?"rgba(245,158,11,0.78)":"rgba(16,185,129,0.75)",borderColor:p.is_resonant?"#fff":"transparent",borderWidth:p.is_resonant?1.2:0}})),markLine:{symbol:"none",silent:!0,lineStyle:{color:s,type:"dashed",width:1,opacity:.6},label:{show:!1},data:[{xAxis:0},{yAxis:0}]}}]}),t.on("click",p=>{let g=p?.data?.raw;g&&(g.cls_code?pd(g.cls_code,g.name):j(`\u300C${g.name}\u300D\u4E3A\u5F00\u76D8\u5566\u72EC\u6709\u6307\u6570\uFF0C\u6682\u4E0D\u652F\u6301\u8D22\u8054\u793E\u6210\u5206\u80A1\u4E0B\u94BB`,2500))})}function Gg(){if(m.sectorRadarLoading&&!m.sectorRadar)return'<div class="fp-empty-card"><div class="spinner" style="margin:0 auto 10px"></div><strong>\u6B63\u5728\u878D\u5408\u5F00\u76D8\u5566\u5F3A\u5EA6\u4E0E\u8D22\u8054\u793E\u677F\u5757\u6570\u636E...</strong></div>';let n=m.sectorRadar;if(!n||!n.available)return`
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
        ${t.map(_=>{let b=_.change_pct,E=b!=null&&Number.isFinite(Number(b));return`
            <div class="sec-bw-card" data-bw-code="${h(_.code)}" data-bw-name="${h(_.name)}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
                <span class="badge ${h(_.role_cls||"badge-neutral")}" style="font-size:9.5px;padding:1px 5px">${h(_.role)}</span>
                ${E?`<span class="mono ${Number(b)>=0?"up":"down"}" style="font-size:11.5px;font-weight:800">${Number(b)>=0?"+":""}${Number(b).toFixed(1)}%</span>`:'<span class="dim" style="font-size:10px">--</span>'}
              </div>
              <div style="display:flex;align-items:baseline;justify-content:space-between;gap:4px">
                <strong style="font-size:13px">${h(_.name)}</strong>
                <span class="mono dim" style="font-size:10px">${h(_.code)}</span>
              </div>
              <div style="font-size:10.5px;color:var(--accent);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h(_.plate_name||"")}</div>
              <div class="dim" style="font-size:10px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${h(_.reason||"")}</div>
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
    </div>`,l="",u="";if(e==="kpl")u='<th>#</th><th>\u677F\u5757\uFF08\u5F00\u76D8\u5566\uFF09</th><th style="text-align:right">\u5F3A\u5EA6</th><th style="text-align:right">\u6DA8\u5E45</th><th style="text-align:right">\u4E3B\u529B\u51C0\u989D</th><th style="text-align:right">\u6210\u4EA4\u989D</th><th style="text-align:right">\u91CF\u6BD4</th>',l=(n.kpl_ranking||[]).map(_=>`
      <tr>
        <td class="mono dim">${_.rank}</td>
        <td><strong>${h(_.name)}</strong></td>
        <td class="mono up" style="text-align:right"><strong>${_.strength}</strong></td>
        <td class="mono ${_.change_pct>=0?"up":"down"}" style="text-align:right;font-weight:700">${_.change_pct>=0?"+":""}${_.change_pct.toFixed(2)}%</td>
        <td class="mono ${_.net_yi>=0?"up":"down"}" style="text-align:right">${_.net_yi>=0?"+":""}${_.net_yi.toFixed(2)}\u4EBF</td>
        <td class="mono muted" style="text-align:right">${_.amount_yi.toFixed(0)}\u4EBF</td>
        <td class="mono muted" style="text-align:right">${_.vol_ratio.toFixed(2)}</td>
      </tr>`).join("");else if(e==="concept"||e==="industry"){let _=e==="industry"?n.cls_industries||[]:n.cls_concepts||[];u='<th>#</th><th>\u677F\u5757\uFF08\u70B9\u51FB\u4E0B\u94BB\uFF09</th><th style="text-align:right">\u6DA8\u5E45</th><th style="text-align:right">\u4E3B\u529B\u51C0\u989D</th><th style="text-align:center">\u6DA8:\u8DCC</th><th style="text-align:center">\u6DA8\u505C</th><th>\u9886\u6DA8\u98CE\u5411\u6807</th>',l=_.map(b=>`
      <tr>
        <td class="mono dim">${b.rank}</td>
        <td><button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${h(b.cls_code)}" data-plate-name="${h(b.name)}">${h(b.name)} \u2192</button></td>
        <td class="mono ${b.change_pct>=0?"up":"down"}" style="text-align:right;font-weight:700">${b.change_pct>=0?"+":""}${b.change_pct.toFixed(2)}%</td>
        <td class="mono ${b.net_yi>=0?"up":"down"}" style="text-align:right">${b.net_yi>=0?"+":""}${b.net_yi.toFixed(2)}\u4EBF</td>
        <td class="mono muted" style="text-align:center;font-size:11px"><span class="up">${b.up_count}</span>:<span class="down">${b.down_count}</span></td>
        <td class="mono up" style="text-align:center;font-weight:700">${b.zt_count}</td>
        <td>${b.leader?`<button type="button" class="stock-pill" data-bw-code="${h(b.leader.code)}" data-bw-name="${h(b.leader.name)}">${h(b.leader.name)} <span class="mono ${b.leader.change_pct>=0?"up":"down"}" style="font-size:10px">${b.leader.change_pct>=0?"+":""}${b.leader.change_pct.toFixed(1)}%</span></button>`:"--"}</td>
      </tr>`).join("")}else u='<th>#</th><th>\u677F\u5757 / \u5171\u632F\u6807\u7B7E</th><th style="text-align:left">\u4E3B\u7EBF\u5206</th><th style="text-align:right">\u5F3A\u5EA6</th><th style="text-align:right">\u6DA8\u5E45</th><th style="text-align:right">\u4E3B\u529B\u51C0\u989D</th><th style="text-align:center">\u6DA8\u505C</th><th>\u9886\u6DA8\u98CE\u5411\u6807</th>',l=(n.fused_ranking||[]).map((_,b)=>`
      <tr>
        <td class="mono dim">${b+1}</td>
        <td style="min-width:130px">
          <div>
            ${_.cls_code?`<button type="button" class="btn btn-sm" style="padding:1px 6px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${h(_.cls_code)}" data-plate-name="${h(_.name)}">${h(_.name)} \u2192</button>`:`<strong>${h(_.name)}</strong>`}
          </div>
          ${_.tags?.length?`<div style="display:flex;gap:3px;flex-wrap:wrap;margin-top:3px">${_.tags.map(E=>`<span class="badge ${h(E.cls)}" style="font-size:9px;padding:1px 4px">${h(E.label)}</span>`).join("")}</div>`:""}
        </td>
        <td>
          <div class="sec-score-bar">
            <span class="sec-score-track"><span class="sec-score-fill" style="width:${_.score}%"></span></span>
            <strong class="mono">${_.score}</strong>
          </div>
        </td>
        <td class="mono muted" style="text-align:right">${_.kpl_strength>0?_.kpl_strength:"--"}</td>
        <td class="mono ${_.change_pct>=0?"up":"down"}" style="text-align:right;font-weight:700">${_.change_pct>=0?"+":""}${_.change_pct.toFixed(2)}%</td>
        <td class="mono ${_.net_yi>=0?"up":"down"}" style="text-align:right">${_.net_yi!==0?`${_.net_yi>=0?"+":""}${_.net_yi.toFixed(2)}\u4EBF`:"--"}</td>
        <td class="mono up" style="text-align:center;font-weight:700">${_.zt_count>0?_.zt_count:"--"}</td>
        <td>${_.leader?`<button type="button" class="stock-pill" data-bw-code="${h(_.leader.code)}" data-bw-name="${h(_.leader.name)}">${h(_.leader.name)}</button>`:"--"}</td>
      </tr>`).join("");let p=`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u53CC\u6E90\u5171\u632F\u4E3B\u7EBF\u8BC4\u5206\u699C</div>
          <span class="badge badge-warn">\u5F00\u76D8\u5566\u5F3A\u5EA6 \xD7 \u8D22\u8054\u793E\u8D44\u91D1/\u5BBD\u5EA6</span>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          ${[["fused","\u7EFC\u5408\u5171\u632F"],["kpl","\u5F00\u76D8\u5566\u5F3A\u5EA6"],["concept","\u8D22\u8054\u793E\u6982\u5FF5"],["industry","\u884C\u4E1A\u4E3B\u7EBF"]].map(([_,b])=>`<button type="button" class="chip ${e===_?"active":""}" data-sec-rmode="${_}">${b}</button>`).join("")}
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
          ${s.slice(0,16).map(_=>`
            <button type="button" class="sec-zt-pitem ${_.cls_code===i?"active":""}" data-zt-pcode="${h(_.cls_code)}">
              <span>${h(_.name)}</span>
              <span class="badge badge-up mono" style="font-size:10px">${_.up_num}\u5BB6</span>
            </button>`).join("")}
        </div>
        <div class="sec-zt-right">
          ${m.ztPlateStocksLoading&&!r.length?'<div class="muted" style="padding:40px 0;text-align:center;font-size:12px">\u6B63\u5728\u52A0\u8F7D\u6DA8\u505C\u660E\u7EC6...</div>':r.length?`
                <div style="display:flex;flex-wrap:wrap;gap:6px">
                  ${r.map(_=>`
                    <button type="button" class="stock-pill" data-bw-code="${h(_.code)}" data-bw-name="${h(_.name)}" style="padding:5px 9px">
                      <strong>${h(_.name)}</strong>
                      <span class="mono ${_.change_num>=0?"up":"down"}" style="margin-left:4px;font-size:11px;font-weight:700">${h(_.change)}</span>
                    </button>`).join("")}
                </div>`:'<div class="muted" style="padding:40px 0;text-align:center;font-size:12px">\u70B9\u51FB\u5DE6\u4FA7\u677F\u5757\u67E5\u770B\u5B9E\u65F6\u6DA8\u505C/\u5927\u6DA8\u660E\u7EC6</div>'}
        </div>
      </div>
    </div>`:"";return`${a}${c}${p}${g}`}function Rg(n){let e=m.fupanMarketMode,t="";if(e==="sectors")return`${t}${Gg()}`;if(e==="cls")return`${t}${Hg(n)}`;if(e==="lhb"){let P=n.lhb||{},N=Array.isArray(P.items)?[...P.items]:[],L=Array.isArray(P.seat_matrix)?P.seat_matrix:[],M=P.stock_seats||{},Q=m.fupanLhbMode||"matrix",H=m.fupanLhbCat||"all";if(!P.available||!N.length&&!L.length)return`
        ${t}
        <div class="fp-empty-card">
          <strong>\u9F99\u864E\u699C\u52A8\u5411 \xB7 \u6682\u65E0\u5F53\u65E5\u699C\u5355\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6216\u76D8\u540E\u699C\u5355\u5C1A\u672A\u53D1\u5E03\u65F6\u6682\u4E0D\u5C55\u793A\uFF0C\u56DE\u5230\u6700\u65B0\u6536\u76D8\u540E\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u3002
          </p>
        </div>`;let S=V=>{let Z=Number(V)||0,q=Math.abs(Z),Ge=Z<0?"-":"";if(q>=1e8)return`${Ge}${(q/1e8).toFixed(2)}\u4EBF`;if(q>=1e4){let We=q/1e4;return`${Ge}${We>=100?Math.round(We):We.toFixed(1)}\u4E07`}return`${Ge}${Math.round(q)}\u5143`},w={inst:{text:"\u673A\u6784",cls:"lhb-cat-inst"},north:{text:"\u5317\u5411",cls:"lhb-cat-north"},youzi:{text:"\u6E38\u8D44",cls:"lhb-cat-youzi"},foreign:{text:"\u5916\u8D44",cls:"lhb-cat-foreign"},quant:{text:"\u91CF\u5316",cls:"lhb-cat-quant"},retail:{text:"\u6563\u6237",cls:"lhb-cat-retail"}},I=L.filter(V=>H==="all"?!0:H==="inst"?V.category==="inst"||V.category==="north":H==="quant"?V.category==="quant"||V.category==="foreign":V.category===H),x=m.selectedLhbStock,k=x?N.find(V=>V.code===x):null,C=x?M[x]:null,T=x?`
        <div id="lhb-stock-drawer" class="panel" style="border-left:3px solid var(--accent)">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:15px">${h(k?.name||x)}</strong>
              <span class="mono dim" style="margin-left:6px">${h(k?.symbol||x)}</span>
              ${k?.is_3day?'<span class="lhb-tag-3d" style="margin-left:5px;padding:1px 4px">3\u65E5</span>':""}
              ${k?`<span class="mono ${k.change_pct>=0?"up":"down"}" style="margin-left:8px;font-weight:700">${k.change_pct>=0?"+":""}${k.change_pct.toFixed(2)}%</span>`:""}
            </div>
            <button type="button" class="icon-btn" id="lhb-close-drawer" aria-label="\u5173\u95ED\u5E2D\u4F4D\u8BE6\u60C5">\u2715</button>
          </div>
          ${k?.reason?`<div class="item-desc" style="margin-top:4px">${h(k.reason)}</div>`:""}
          ${(k?.seat_tags||[]).length?`<div class="lhb-seat-row-tags" style="margin-top:6px">
                  ${k.seat_tags.map(V=>`<span class="lhb-cat-badge ${w[V.category]?.cls||"lhb-cat-quant"}">${h(V.label)}</span>`).join("")}
                </div>`:""}
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="up">\u4E70\u5165\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(C?.buy||[]).slice(0,5).map(V=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${V.tag?`<span class="lhb-cat-badge ${w[V.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${h(V.tag)}</span>`:""}
                    <span class="muted">${h(V.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono up" style="white-space:nowrap">${S(V.buy_amt)}</strong>
                </div>`).join("")||'<div class="dim" style="font-size:11px">\u6682\u65E0\u660E\u7EC6</div>'}
            </div>
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="down">\u5356\u51FA\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(C?.sell||[]).slice(0,5).map(V=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${V.tag?`<span class="lhb-cat-badge ${w[V.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${h(V.tag)}</span>`:""}
                    <span class="muted">${h(V.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono down" style="white-space:nowrap">-${S(V.sell_amt)}</strong>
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
            <span class="badge badge-accent">${m.activeHistoryDate?"\u5386\u53F2\u56DE\u653E":"\u5F53\u65E5\u4E0A\u699C"} ${N.length} \u53EA \xB7 ${h(P.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="chip ${Q==="matrix"?"active":""}" data-fp-lhb="matrix">\u5E2D\u4F4D\u77E9\u9635</button>
            <button type="button" class="chip ${Q==="stocks"?"active":""}" data-fp-lhb="stocks">\u80A1\u7968</button>
            <button type="button" class="chip ${Q==="dept"?"active":""}" data-fp-lhb="dept">\u8425\u4E1A\u90E8</button>
            <button type="button" class="chip ${Q==="range"?"active":""}" data-fp-lhb="range">\u533A\u95F4\u699C</button>
          </div>
        </div>
        ${Q==="matrix"?`<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px">
                ${[["all",`\u5168\u90E8(${L.length})`],["inst","\u673A\u6784/\u5317\u5411"],["youzi","\u4E00\u7EBF\u6E38\u8D44"],["quant","\u5916\u8D44/\u91CF\u5316"],["retail","\u6563\u6237\u5E2D\u4F4D"]].map(([V,Z])=>`<button type="button" class="btn btn-sm ${H===V?"btn-primary":""}" style="padding:3px 9px;font-size:11px;white-space:nowrap" data-fp-lhbcat="${V}">${Z}</button>`).join("")}
              </div>`:Q==="range"?`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                  ${[3,5,10].map(V=>`<button type="button" class="btn btn-sm ${m.lhbRangeDays===V?"btn-primary":""}" style="padding:3px 10px;font-size:11px" data-lhb-rdays="${V}">\u8FD1${V}\u65E5</button>`).join("")}
                  <span class="dim" style="font-size:11px;margin-left:4px">\u6392\u5E8F\uFF1A</span>
                  <button type="button" class="btn btn-sm ${m.lhbRangeSort==="days"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="days">\u6309\u4E0A\u699C\u5929\u6570</button>
                  <button type="button" class="btn btn-sm ${m.lhbRangeSort==="net"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="net">\u6309\u533A\u95F4\u51C0\u4E70</button>
                </div>`:""}
        <div class="dim" style="font-size:10px;margin-top:6px">
          \u6E38\u8D44\u6807\u7B7E\u6309\u8FD1\u4E00\u5E74\u516C\u5F00\u62A5\u9053\u6574\u7406\uFF08\u5DF2\u9002\u914D\u56FD\u6CF0\u6D77\u901A\u66F4\u540D\uFF09\uFF1B\u70B9\u51FB\u4EFB\u610F\u80A1\u7968\u5F39\u51FA <strong>65\u65E5 K \u7EBF\u7EA2\u300C\u699C\u300D\u6253\u70B9 + \u4E70\u5356\u8425\u4E1A\u90E8\u53CC\u884C\u91D1\u989D</strong> \u8BE6\u60C5\u3002
        </div>
      </div>`;if(Q==="matrix")return`
        ${t}
        ${Te}
        <div class="lhb-matrix">
          ${I.map(V=>{let Z=w[V.category]||w.quant;return`
                <div class="lhb-row">
                  <div class="lhb-seat-col" title="${h(V.tag_note||"")}">
                    <div class="lhb-seat-sticky">
                      <span class="lhb-cat-badge ${Z.cls}">${Z.text}</span>
                      <div class="lhb-seat-name">${h(V.label)}</div>
                      ${V.buy_total>0?`<div class="lhb-seat-stat mono up">\u4E70: ${S(V.buy_total)}</div>`:""}
                      ${V.sell_total<0?`<div class="lhb-seat-stat mono down">\u5356: ${S(V.sell_total)}</div>`:""}
                    </div>
                  </div>
                  <div class="lhb-stocks-grid">
                    ${(V.stocks||[]).map(q=>`
                      <button type="button" class="lhb-stock-cell" data-lhb-open="${h(q.code)}">
                        <span class="lhb-sname-wrap">
                          <span class="lhb-sname">${h(q.name)}</span>
                          ${q.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </span>
                        <span class="lhb-amt mono ${q.amount>=0?"up":"down"}">(${S(q.amount)})</span>
                      </button>`).join("")}
                  </div>
                </div>`}).join("")}
        </div>`;if(Q==="range"){if(m.lhbRangeLoading)return`${t}${Te}<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u805A\u5408\u8FD1 ${m.lhbRangeDays} \u65E5\u9F99\u864E\u699C\u4E0A\u699C\u9891\u6B21...</p></div>`;let V=m.lhbRangeData,Z=Array.isArray(V?.items)?[...V.items]:[];return Z.length?(Z.sort((q,Ge)=>m.lhbRangeSort==="net"?Ge.net_total-q.net_total:Ge.days_count-q.days_count||Ge.net_total-q.net_total),`
        ${t}
        ${Te}
        <div class="panel">
          <div class="panel-header" style="flex-wrap:wrap">
            <div class="panel-title">\u8FD1 ${h(V.days)} \u65E5\u53CD\u590D\u4E0A\u699C\u62B1\u56E2\u699C</div>
            <span class="panel-sub mono">${h(V.start_date)} ~ ${h(V.end_date)}</span>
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
                  <tr class="clickable" data-lhb-open="${h(q.code)}" data-lhb-date="${h(q.latest_date)}">
                    <td>
                      <div class="lhb-sname-wrap">
                        <strong>${h(q.name)}</strong>
                        ${q.has_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                      </div>
                      <div class="mono dim" style="font-size:10px">${h(q.code)} \xB7 \u6700\u8FD1 ${h(String(q.latest_date).slice(5))}</div>
                    </td>
                    <td style="text-align:center"><span class="badge ${q.days_count>=3?"badge-up":"badge-warn"} mono">${h(q.days_count)}\u5929</span></td>
                    <td class="mono ${q.net_total>=0?"up":"down"}" style="text-align:right"><strong>${q.net_total>=0?"+":""}${S(q.net_total)}</strong></td>
                    <td class="mono muted" style="text-align:right">${(q.buy_total/1e8).toFixed(2)}/${(q.sell_total/1e8).toFixed(2)}</td>
                    <td class="mono ${q.latest_pct>=0?"up":"down"}" style="text-align:right">${q.latest_pct>=0?"+":""}${q.latest_pct.toFixed(2)}%</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`):`${t}${Te}<div class="fp-empty-card">\u6682\u65E0\u533A\u95F4\u9F99\u864E\u699C\u6570\u636E</div>`}if(Q==="dept"){let V=Array.isArray(P.dept_ranking)?P.dept_ranking:[];return`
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
                  ${Z.tag?`<span class="lhb-cat-badge ${w[Z.category]?.cls||"lhb-cat-quant"}">${h(Z.tag)}</span>`:""}
                  <strong style="font-size:12px">${h(Z.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</strong>
                </div>
                <div class="mono" style="font-size:11px;display:flex;gap:8px;white-space:nowrap">
                  <span class="up">\u4E70 ${S(Z.buy_total)}</span>
                  <span class="down">\u5356 ${S(Z.sell_total)}</span>
                  <strong class="${Z.net_total>=0?"up":"down"}">\u51C0 ${Z.net_total>=0?"+":""}${S(Z.net_total)}</strong>
                </div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                ${(Z.stocks||[]).map(q=>`
                  <button type="button" class="stock-pill" data-lhb-open="${h(q.code)}">
                    <span>${h(q.name)}</span>
                    ${q.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                    <span class="mono ${q.net_amt>=0?"up":"down"}" style="font-size:10px">${q.net_amt>=0?"+":""}${S(q.net_amt)}</span>
                  </button>`).join("")}
              </div>
            </div>`).join("")}
        </div>`}let Ce=m.lhbStockSort||{col:"net_amt",dir:"desc"},Dn=(V,Z)=>Number(V[Z])||0,Xt=[...N].sort((V,Z)=>Ce.dir==="asc"?Dn(V,Ce.col)-Dn(Z,Ce.col):Dn(Z,Ce.col)-Dn(V,Ce.col)),Be=V=>Ce.col===V?Ce.dir==="asc"?" \u25B2":" \u25BC":" \u2195",Ze=V=>Ce.col===V?"active":"",dt=V=>Ce.col===V?"lhb-sort-col-active":"";return`
      ${t}
      ${Te}
      <div class="panel">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>\u80A1\u7968 / \u884C\u4E1A / \u5E2D\u4F4D</th>
                <th class="lhb-sort-th ${Ze("change_pct")}" data-lhb-sort="change_pct" style="text-align:right">\u6DA8\u5E45${Be("change_pct")}</th>
                <th class="lhb-sort-th ${Ze("net_amt")}" data-lhb-sort="net_amt" style="text-align:right">\u51C0\u4E70\u5165${Be("net_amt")}</th>
                <th class="lhb-sort-th ${Ze("turnover_pct")}" data-lhb-sort="turnover_pct" style="text-align:right">\u6362\u624B${Be("turnover_pct")}</th>
                <th class="lhb-sort-th ${Ze("accum_amount")}" data-lhb-sort="accum_amount" style="text-align:right">\u6210\u4EA4\u989D${Be("accum_amount")}</th>
                <th class="lhb-sort-th ${Ze("free_cap")}" data-lhb-sort="free_cap" style="text-align:right">\u6D41\u901A\u5E02\u503C${Be("free_cap")}</th>
                <th class="lhb-sort-th ${Ze("total_cap")}" data-lhb-sort="total_cap" style="text-align:right">\u603B\u5E02\u503C${Be("total_cap")}</th>
              </tr>
            </thead>
            <tbody>
              ${Xt.map(V=>{let Z=`${V.net_amt>=0?"+":""}${S(V.net_amt)}`,q=V.accum_amount>0?S(V.accum_amount):"--",Ge=V.free_cap>0?S(V.free_cap):"--",We=V.total_cap>0?S(V.total_cap):"--";return`
                    <tr class="clickable" data-lhb-open="${h(V.code)}">
                      <td>
                        <div class="lhb-sname-wrap">
                          <strong>${h(V.name)}</strong>
                          ${V.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </div>
                        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:10px">
                          <span class="mono dim">${h(V.code)}</span>
                          ${V.industry?`<span style="color:var(--accent)">${h(V.industry)}</span>`:""}
                        </div>
                        ${(V.seat_tags||[]).length?`<div class="lhb-seat-row-tags">
                                ${V.seat_tags.map(Ui=>`<span class="lhb-cat-badge ${w[Ui.category]?.cls||"lhb-cat-quant"}">${h(Ui.label)}</span>`).join("")}
                              </div>`:""}
                      </td>
                      <td class="mono ${dt("change_pct")} ${V.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${V.change_pct>=0?"+":""}${V.change_pct.toFixed(2)}%</strong></td>
                      <td class="mono ${dt("net_amt")} ${V.net_amt>=0?"up":"down"}" style="text-align:right"><strong>${Z}</strong></td>
                      <td class="mono ${dt("turnover_pct")} muted" style="text-align:right">${V.turnover_pct>0?`${V.turnover_pct.toFixed(1)}%`:"--"}</td>
                      <td class="mono ${dt("accum_amount")}" style="text-align:right">${q}</td>
                      <td class="mono ${dt("free_cap")} muted" style="text-align:right">${Ge}</td>
                      <td class="mono ${dt("total_cap")} muted" style="text-align:right">${We}</td>
                    </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>`}let s=Array.isArray(n.theme_summary)?n.theme_summary.slice(0,6):[],i=Array.isArray(n.ladder_stocks)?n.ladder_stocks:[],r=m.fupanThemeFilter,a=s.length?`
      <div class="fp-theme-grid">
        ${s.map((P,N)=>{let L=r===P.name,M=Number(P.amount_yi)||0,Q=M>0?`\u6210\u4EA4\u989D${Math.floor(M)}\u4EBF`:"\u70B9\u51FB\u7B5B\u9009\u9AD8\u4EAE";return`
              <button type="button" class="fp-theme-card ${L?"active":""}" data-fp-theme="${h(P.name)}">
                <div class="fp-theme-name tc-${N%6}">${h(P.name)}(${h(P.count)})</div>
                <div class="fp-theme-amt mono">${Q}</div>
              </button>`}).join("")}
      </div>
      ${r?`<div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;padding:0 2px">
               <span class="muted">\u5DF2\u7B5B\u9009\u9AD8\u4EAE\u9898\u6750\uFF1A<strong class="up">${h(r)}</strong></span>
               <button type="button" class="btn btn-sm" id="fp-clear-theme">\u6E05\u9664\u7B5B\u9009</button>
             </div>`:""}`:"",c=new Map;i.forEach(P=>{let N=Math.max(1,Number(P.height)||1);c.has(N)||c.set(N,[]),c.get(N).push(P)});let l=[...c.keys()].sort((P,N)=>N-P);l.forEach(P=>{c.get(P).sort((N,L)=>N.is_one_word!==L.is_one_word?N.is_one_word?-1:1:(Number(N.time_sec)||0)-(Number(L.time_sec)||0))});let u=l.length?`
      <div class="fp-matrix">
        ${l.map(P=>{let N=P===1?"\u9996\u677F":`${P}\u677F`,L=c.get(P);return`
              <div class="fp-row">
                <div class="fp-row-label mono">${N}</div>
                <div class="fp-row-cells">
                  ${L.map(M=>{let Q=m.selectedFupanStock===M.code,H=!r||M.theme_name===r||M.plate_name===r,S=`tc-${Math.min(5,Math.max(0,Number(M.theme_idx??5)))}`;return`
                        <button type="button" class="fp-cell ${Q?"selected":""} ${H?"":"dimmed"}" data-fp-stock="${h(M.code)}">
                          <span class="fp-time mono ${M.is_one_word?"oneword":""}">${h(M.time_label||"--:--")}</span>
                          <span class="fp-sname">${h(M.name)}</span>
                          <span class="fp-splate ${S}">${h(M.plate_name||M.theme_name||"")}</span>
                        </button>`}).join("")}
                </div>
              </div>`}).join("")}
      </div>`:'<div class="fp-empty-card">\u6682\u65E0\u6DA8\u505C\u5929\u68AF\u6570\u636E</div>',p=i.find(P=>P.code===m.selectedFupanStock),g=p?qg(n,p.code,p.name):null,_=Array.isArray(m.snapshot?.focus)?m.snapshot.focus:[],b=p?_.find(P=>P.name===p.name||P.code===p.symbol||String(P.code||"").endsWith(p.code)):null,E=p?`
      <div id="fp-stock-drawer" class="panel" style="border-left:3px solid var(--up)">
        <div class="item-top" style="flex-wrap:wrap">
          <div>
            <strong style="font-size:15px">${h(p.name)}</strong>
            <span class="mono dim" style="margin-left:6px">${h(p.symbol||p.code)}</span>
            <span class="badge badge-up mono" style="margin-left:6px">${h(g?.height_desc||(p.height===1?"\u9996\u677F":`${p.height}\u677F`))}</span>
            <span class="badge badge-neutral" style="margin-left:4px">${h(p.plate_name||p.theme_name||"")}</span>
          </div>
          <button type="button" class="icon-btn" id="fp-close-drawer" aria-label="\u5173\u95ED\u8BE6\u60C5">\u2715</button>
        </div>
        <div class="sub-facts">
          <span class="sub-fact-pill mono">\u5C01\u677F\uFF1A${h(p.time_label||"--:--")}</span>
          <span class="sub-fact-pill mono">\u5B9E\u9645\u6D41\u901A\uFF1A${h(g?.float_yi||p.float_yi||"--")}</span>
          <span class="sub-fact-pill mono">\u5C01\u5355\uFF1A${h(g?.order_yi||p.order_yi||"--")}</span>
          ${g?`<span class="sub-fact-pill">\u5F00\u677F\uFF1A${h(g.opened||"--")}</span>`:""}
          ${g?.turnover_pct?`<span class="sub-fact-pill mono">\u6362\u624B\uFF1A${g.turnover_pct.toFixed(1)}%</span>`:""}
        </div>
        <div class="fp-reason-body">${h(g?.reason_text||p.limit_reason||"\u6682\u65E0\u8BE6\u7EC6\u6DA8\u505C\u903B\u8F91\u8BF4\u660E\uFF0C\u53EF\u5207\u6362\u81F3\u300C\u6DA8\u505C\u539F\u56E0\u300D\u6216\u70B9\u51FB\u4E0B\u65B9\u67E5\u770B K \u7EBF")}</div>
        <div class="drawer-actions">
          <button type="button" class="btn btn-sm" id="fp-open-kline">${b?"\u770B\u65E5 K \u7EBF \u2192":"\u9884\u586B\u89C2\u5BDF\u6C60 \u2192"}</button>
          <button type="button" class="btn btn-primary btn-sm" id="fp-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
        </div>
      </div>`:"",y=Array.isArray(m.snapshot?.history)&&m.snapshot.history.length?`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">\u8FD1 30 \u65E5\u6700\u9AD8\u8FDE\u677F\u9AD8\u5EA6\u6298\u7EBF\u56FE</div>
          <span class="panel-sub">\u6298\u7EBF=\u5386\u53F2\u6700\u9AD8\u677F\u53E3\u5F84 \xB7 \u67F1\u72B6=\u6DA8\u505C\u5BB6\u6570\uFF08\u6781\u503C\u5DF2\u622A\u9876\uFF09\xB7 \u70B9\u51FB\u65E5\u671F\u56DE\u6EAF</span>
        </div>
        <div id="chart-height-fp" class="chart-box" style="height:210px"></div>
      </div>`:"",A=m.activeHistoryDate?"":rI(n.cls,n.date);return`${t}${A}${a}${u}${E}${y}`}var Qa={midday:{label:"\u5348\u8BC4",cls:"badge-up",key:!0},close:{label:"\u6536\u8BC4",cls:"badge-up",key:!0},comment:{label:"\u5FEB\u8BC4",cls:"badge-accent",key:!0},turnover:{label:"\u91CF\u80FD",cls:"badge-warn",key:!1},fund:{label:"\u4E3B\u529B\u76D1\u63A7",cls:"badge-warn",key:!1},limit:{label:"\u6DA8\u505C\u8FFD\u8E2A",cls:"badge-up",key:!1}};function Wg(n){let e=Array.isArray(n.cls?.telegraph)?n.cls.telegraph:[],t=Array.isArray(n.cls?.watch_telegraph)?n.cls.watch_telegraph:[],s=Array.isArray(n.panmian_highlights)?n.panmian_highlights:[],i=new Map;[...t,...e].forEach(a=>{let c=String(a.id||`${a.time_sec}|${a.title}`),l=i.get(c);l?(l.is_red=l.is_red||a.is_red,l.is_watch=l.is_watch||a.is_watch,!l.watch_type&&a.watch_type&&(l.watch_type=a.watch_type),(a.brief||"").length>(l.brief||"").length&&(l.brief=a.brief),Array.isArray(a.images)&&a.images.length&&(l.images=[...new Set([...l.images||[],...a.images])].slice(0,4))):i.set(c,{...a})});let r=[];return i.forEach(a=>{let c=Qa[a.watch_type]||null,l=!!(a.is_watch||Array.isArray(a.categories)&&a.categories.includes("watch")||c),u=c?c.label:a.is_red?"\u52A0\u7EA2\u5FEB\u8BAF":l?"\u770B\u76D8":"\u8D22\u8054\u793E",p=c?c.cls:a.is_red?"badge-up":l?"badge-accent":"badge-neutral";r.push({id:a.id||"",origin:"cls",is_red:!!a.is_red,is_watch:l,watch_type:a.watch_type||"",is_key_recap:!!c?.key,time_sec:Number(a.time_sec)||0,date_label:a.date_label||"",time_label:a.time_label||Vi(a.time_sec),badge:u,badge_cls:p,title:a.title||"",body:a.brief||"",images:Array.isArray(a.images)?a.images:[],plates:(a.plates||[]).map(g=>g.name).filter(Boolean),stocks:(a.stocks||[]).map(g=>({name:g.name,code:g.symbol||g.code}))})}),s.forEach(a=>{let c=(Array.isArray(a.stocks)?a.stocks:[]).slice(0,6).map(l=>({name:Array.isArray(l)?l[1]:l?.name||l?.Name||"",code:Array.isArray(l)?l[0]:l?.code||l?.Code||""})).filter(l=>l.name);r.push({origin:"kpl",is_red:Number(a.tag_type)===2,is_watch:!1,watch_type:"",is_key_recap:!1,time_sec:Number(a.time_sec)||0,date_label:"",time_label:a.time_label||Vi(a.time_sec),badge:a.tag_name||"\u76D8\u9762\u5F02\u52A8",badge_cls:Number(a.tag_type)===2?"badge-warn":"badge-neutral",title:a.plate_name||"",body:a.detail||"",images:[],plates:a.plate_name?[a.plate_name]:[],stocks:c})}),r.sort((a,c)=>(c.time_sec||0)-(a.time_sec||0)),r}function Ja(n,e=""){let t=Array.isArray(n)?n.filter(Boolean):[];return t.length?`<div class="tg-thumb-row">${t.slice(0,4).map((s,i)=>`
      <button type="button" class="tg-thumb-btn" data-zoom-img="${h(s)}" data-zoom-title="${h(e||"\u770B\u76D8\u914D\u56FE")}" title="\u70B9\u51FB\u67E5\u770B\u9AD8\u6E05\u539F\u56FE">
        <img src="${h(s)}" alt="${h(e||"\u770B\u76D8\u914D\u56FE")}" loading="lazy" referrerpolicy="no-referrer" />
        <span class="tg-thumb-badge">\u56FE${t.length>1?i+1:""}</span>
      </button>`).join("")}</div>`:""}function aI(n,e){let t=m.watchlist||[];if(!t.length)return!1;let s=String(n||"").replace(/\D/g,"").slice(-6),i=String(e||"").trim();return t.some(r=>{let a=String(r.code||"").replace(/\D/g,"").slice(-6),c=String(r.name||"").trim();return s&&a&&s===a||i&&c&&i===c})}function hd(n,e,t){let s=m.watchlist||[];if(!s.length)return[];let i=`${n||""} ${e||""}`,r=new Set((t||[]).map(l=>String(l.code||"").replace(/\D/g,"").slice(-6)).filter(Boolean)),a=new Set((t||[]).map(l=>String(l.name||"").trim()).filter(Boolean)),c=[];for(let l of s){let u=String(l.code||"").replace(/\D/g,"").slice(-6),p=String(l.name||"").trim();(u&&r.has(u)||p&&(a.has(p)||p.length>=2&&i.includes(p)))&&c.push(p||u)}return[...new Set(c)].slice(0,3)}function Mi(n){let e=m.clsFeedFilter||"all",t=String(m.clsFeedQuery||"").trim().toLowerCase(),s=Wg(n).map(r=>({...r,wl_hits:hd(r.title,r.body,r.stocks)})),i=s.filter(r=>!(e==="watchlist"&&!r.wl_hits.length||e==="watch"&&!r.is_watch||e==="red"&&!r.is_red||e==="cls"&&r.origin!=="cls"||e==="kpl"&&r.origin!=="kpl"||t&&![r.title,r.body,...r.plates,...r.stocks.map(c=>`${c.name} ${c.code}`)].join(" ").toLowerCase().includes(t)));return{total:s.length,wlTotal:s.filter(r=>r.wl_hits.length).length,filtered:i}}function Ha(n,e){return e<n?`${e} / ${n} \u6761`:`${n} \u6761`}function Ga(n,e=null){let t=e||Mi(n).filtered;return t.length?t.slice(0,100).map(s=>{let i=Array.isArray(s.wl_hits)?s.wl_hits:hd(s.title,s.body,s.stocks);return`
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
      ${Ja(s.images,s.title)}
      ${s.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
              ${s.stocks.slice(0,6).map(a=>`<button type="button" class="stock-pill" data-jump-name="${h(a.name)}" data-jump-code="${h(a.code)}">${h(a.name)}</button>`).join("")}
            </div>`:""}
    </div>`}).join(""):'<div class="fp-empty-card" style="margin:8px 0">\u672A\u5339\u914D\u5230\u76F8\u5173\u7535\u62A5\u6216\u76D8\u9762\u5F02\u52A8\uFF08\u53EF\u6E05\u7A7A\u5173\u952E\u8BCD\u6216\u5207\u6362\u7B5B\u9009\uFF09</div>'}function oI(n){let e=m.fupanHighlightMode,t=n.pools||{},s=(t.zb_count||0)+(t.dt_count||0),i=(n.cls?.telegraph?.length||0)+(n.panmian_highlights?.length||0),r=`
    <div class="fp-radios">
      <button type="button" class="fp-radio ${e==="pools"?"active":""}" data-fp-hmode="pools">
        <span>${e==="pools"?"\u25CF":"\u25CB"}</span> \u70B8\u677F/\u8DCC\u505C${s>0?`<span class="mono muted" style="font-size:10px;margin-left:3px">${s}</span>`:""}
      </button>
      <button type="button" class="fp-radio ${e==="drawdown"?"active":""}" data-fp-hmode="drawdown">
        <span>${e==="drawdown"?"\u25CF":"\u25CB"}</span> \u5927\u5E45\u56DE\u64A4
      </button>
    </div>`;if(e==="feed"){let c=m.clsFeedFilter||"all",{total:l,filtered:u}=Mi(n);return`
      ${r}
      ${ud(n.cls?.us_quotes,!0)}
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u8D22\u8054\u793E\u7535\u62A5 \xD7 \u5F00\u76D8\u5566\u5F02\u52A8 \u878D\u5408\u76F4\u64AD\u6D41</div>
            <span class="badge badge-up">\u52A0\u7EA2\u50AC\u5316 + \u4E2A\u80A1\u53CD\u67E5</span>
          </div>
          <span class="panel-sub mono" id="cls-feed-count">${Ha(l,u.length)}</span>
        </div>
        <div class="cls-filter-bar">
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            ${[["all","\u5168\u90E8"],["red","\u4EC5\u52A0\u7EA2"],["cls","\u8D22\u8054\u793E\u5FEB\u8BAF"],["kpl","\u76D8\u9762\u5F02\u52A8"]].map(([p,g])=>`<button type="button" class="chip ${c===p?"active":""}" data-cls-ffilter="${p}">${g}</button>`).join("")}
          </div>
          <input id="cls-feed-search" class="input cls-search-input" type="search" value="${h(m.clsFeedQuery||"")}" placeholder="\u641C\u4E2A\u80A1/\u677F\u5757/\u5173\u952E\u8BCD\u53CD\u67E5\u50AC\u5316..." />
        </div>
        <div id="cls-feed-list">${Ga(n,u)}</div>
      </div>`}if(e==="pools"){let c=m.fupanPoolMode==="dt"?"dt":"zb",l=Array.isArray(t.zb)?t.zb:[],u=Array.isArray(t.dt)?t.dt:[],p=Number(t.zb_count??l.length)||0,g=Number(t.dt_count??u.length)||0;if(!t.available&&!l.length&&!u.length)return`
        ${r}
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
                ${l.map(b=>`
                  <tr class="clickable" data-jump-name="${h(b.name)}" data-jump-code="${h(b.symbol||b.code)}">
                    <td>
                      <strong>${h(b.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${h(b.code)}</span>
                        ${b.plate?` \xB7 <span style="color:var(--accent)">${h(b.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(b.price||0).toFixed(2)}</div>
                      <div class="${b.change_pct>=0?"up":"down"}" style="font-weight:700">${b.change_pct>=0?"+":""}${Number(b.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono muted" style="text-align:center">${h(b.first_time||"--:--")}</td>
                    <td style="text-align:center;font-size:11px">
                      <span class="badge badge-warn mono">${h(b.open_count||0)}\u6B21</span>
                      ${b.zt_stat?`<div class="dim mono" style="margin-top:2px;font-size:10px">${h(b.zt_stat)}</div>`:""}
                    </td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(b.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(b.turnover_pct||0).toFixed(1)}%</div>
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
                ${u.map(b=>`
                  <tr class="clickable" data-jump-name="${h(b.name)}" data-jump-code="${h(b.symbol||b.code)}">
                    <td>
                      <strong>${h(b.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${h(b.code)}</span>
                        ${b.plate?` \xB7 <span style="color:var(--accent)">${h(b.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(b.price||0).toFixed(2)}</div>
                      <div class="down" style="font-weight:700">${Number(b.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono" style="text-align:center;font-size:11px">
                      <div class="muted">${h(b.last_time||"--:--")}</div>
                      <div class="down" style="font-size:10px">${Number(b.days||1)>1?`\u8FDE\u8DCC${b.days}\u5929`:"\u9996\u677F\u8DCC\u505C"}</div>
                    </td>
                    <td class="mono down" style="text-align:right"><strong>${Number(b.fund_wan||0).toLocaleString("zh-CN")}</strong></td>
                    <td class="mono muted" style="text-align:center">${h(b.open_count||0)}</td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(b.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(b.turnover_pct||0).toFixed(1)}%</div>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:'<div class="fp-empty-card">\u5F53\u65E5\u6682\u65E0\u8DCC\u505C\u4E2A\u80A1</div>'}
      </div>`;return`${r}${_}`}if(e==="drawdown"){let c=n.drawdown||{},l=Array.isArray(c.items)?[...c.items]:[],u=m.fupanDrawdownSort||"dd",p=l.sort((g,_)=>u==="pct"?g.change_pct-_.change_pct:g.max_drawdown_pct-_.max_drawdown_pct);return!c.available||!p.length?`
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
              <span class="mono dim">${h(c.time_label||Vi(c.time_sec))}</span>
              <span class="badge ${c.tag_type===2?"badge-up":"badge-neutral"}" style="margin-left:6px">${h(c.tag_name||"\u5F02\u52A8")}</span>
              ${c.plate_name?`<strong style="margin-left:6px;font-size:12px">${h(c.plate_name)}</strong>`:""}
            </div>
          </div>
          <div class="item-desc">${h(c.detail||"")}</div>
          ${Array.isArray(c.stocks)&&c.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                  ${c.stocks.slice(0,6).map(l=>{let u=Array.isArray(l)?l[1]:l?.name||l?.Name||"",p=Array.isArray(l)?l[0]:l?.code||l?.Code||"";return u?`<button type="button" class="stock-pill" data-jump-name="${h(u)}" data-jump-code="${h(p)}">${h(u)}</button>`:""}).join("")}
                </div>`:""}
        </div>`).join("")}
    </div>`:`${r}<div class="fp-empty-card">\u6682\u65E0\u76D8\u9762\u4EAE\u70B9\u65F6\u95F4\u7EBF\u6570\u636E</div>`}function cI(n){let e=n.market_stats||{},t=n.dist_bins||{},s=Number(t.up_num)||Number(e.zt_count)||0,i=Number(t.down_num)||Number(e.dt_count)||0,r=Number(e.yesterday_zt_perf||0),a=String(m.fupanReasonQuery||"").trim().toLowerCase(),c=Array.isArray(n.plate_reasons)?n.plate_reasons:[],l=c.map(u=>{if(!a)return u;let p=String(u.plate_name||"").toLowerCase().includes(a),g=(u.stocks||[]).filter(_=>p||String(_.name||"").toLowerCase().includes(a)||String(_.code||"").toLowerCase().includes(a)||String(_.plate_tag||"").toLowerCase().includes(a)||String(_.reason_text||"").toLowerCase().includes(a));return{...u,stocks:g}}).filter(u=>(u.stocks||[]).length>0);return`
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
      ${Kg(l,c.length>0,a)}
    </div>`}function Kg(n,e,t){return e?n.length?n.map(s=>`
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
      </div>`}function bs(n){n?.querySelectorAll("[data-jump-name]").forEach(e=>{e.addEventListener("click",()=>Nn(e.getAttribute("data-jump-name"),e.getAttribute("data-jump-code")||""))})}function Le(){let n=document.getElementById("intraday-shell"),e=document.getElementById("tab-strategy");if(!n||!m.snapshot&&!m.fupanla)return;let t=od(),s=t.market_stats||{},i=m.intradaySub||"sectors",r=t.cls?.emotion||null,a=String(t.cls?.commentary||"").trim(),c=!!(r&&(r.up_count>0||r.down_count>0)),l=c?r.limit_up_count:s.zt_count??0,u=c?r.limit_down_count:s.dt_count??0,p=c?r.up_count:s.up_count??0,g=c?r.down_count:s.down_count??0,_=Number(s.yesterday_zt_perf||0),b=r?`
        ${r.turnover_str?`<span class="dim">|</span><span>\u91CF\u80FD <strong class="mono">${h(r.turnover_str)}</strong>${r.turnover_change_str?`<span class="mono ${String(r.turnover_change_str).startsWith("-")?"down":"up"}" style="font-size:11px;margin-left:2px">(${h(r.turnover_change_str)})</span>`:""}</span>`:""}
        ${r.preview_energy_str?`<span class="dim">|</span><span>\u9884\u6D4B <strong class="mono">${h(r.preview_energy_str)}</strong></span>`:""}
        ${r.up_ratio_str?`<span class="dim">|</span><span>\u5C01\u677F <strong class="mono up">${h(r.up_ratio_str)}</strong></span>`:""}
        ${r.market_degree?`<span class="dim">|</span><span>\u6E29\u5EA6 <strong class="mono ${Number(r.market_degree)>=50?"up":"down"}">${h(r.market_degree)}</strong></span>`:""}`:"",E=String(t.cls?.commentary_article_id||"").trim(),y=String(t.cls?.commentary_type||"\u76D8\u8BC4").trim(),A=a?`
    <div class="cls-commentary-bar">
      <span class="badge badge-up" style="flex-shrink:0">\u8D22\u8054\u793E${h(y)}</span>
      <span class="cls-c-txt">${h(a)}</span>
      ${E?`<button type="button" class="btn btn-sm" style="flex-shrink:0" data-open-cls-art="${h(E)}" data-cls-art-title="${h(a)}">\u5168\u6587 \u2192</button>`:""}
    </div>`:"",P=i==="cls"?Hg(t):i==="abnormal"?"":Gg();n.innerHTML=`
    ${iI(t.cls?.indices)}
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        <span class="badge ${c?"badge-up":"badge-neutral"}" style="font-size:10px;padding:1px 5px">${c?"\u5B9E\u65F6\u76D8\u4E2D":"\u76D8\u9762\u5FEB\u7167"}</span>
        <span>\u6DA8\u505C<b class="up mono">${h(l)}</b></span>
        <span class="dim">/</span>
        <span>\u8DCC\u505C<b class="down mono">${h(u)}</b></span>
        <span class="dim">|</span>
        <span>\u6DA8\u8DCC <strong class="up mono">${h(p)}</strong>:<strong class="down mono">${h(g)}</strong></span>
        ${c&&r.yesterday_perf_str?`<span class="dim">|</span><span>\u6628\u677F <strong class="mono ${String(r.yesterday_perf_str).startsWith("-")?"down":"up"}">${h(r.yesterday_perf_str)}</strong></span>`:`<span class="dim">|</span><span>\u6628\u677F <strong class="mono ${_>=0?"up":"down"}">${_>=0?"+":""}${_.toFixed(2)}%</strong></span>`}
        ${b}
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="intraday-refresh-btn" title="\u5237\u65B0\u5B9E\u65F6\u76D8\u9762\u4E0E\u677F\u5757\u4E3B\u7EBF">\u21BB \u5237\u65B0\u5B9E\u65F6</button>
      </div>
    </div>

    ${A}
    ${sI(t.abnormal)}

    <div class="fp-subtabs" role="tablist" aria-label="\u76D8\u4E2D\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${i==="sectors"?"active":""}" data-id-sub="sectors">\u4E3B\u7EBF\u98CE\u5411\u6807</button>
      <button type="button" class="fp-subtab ${i==="cls"?"active":""}" data-id-sub="cls">\u8D44\u91D1\u98CE\u53E3</button>
      <button type="button" class="fp-subtab ${i==="abnormal"?"active":""}" data-id-sub="abnormal">\u5B9E\u65F6\u5F02\u52A8</button>
    </div>

    ${P}
  `,e&&e.classList.toggle("hidden",i!=="abnormal"),document.getElementById("fp-goto-abnormal")?.addEventListener("click",()=>{m.intradaySub="abnormal",Le(),Yt()}),document.getElementById("intraday-refresh-btn")?.addEventListener("click",async N=>{let L=N.currentTarget;L.disabled=!0,L.textContent="\u5237\u65B0\u4E2D\u2026";try{m.ztPlateStocksCache={},await Promise.all([Fi(!0),$n(!0)]),Le(),j("\u5DF2\u5237\u65B0\u6700\u65B0\u76D8\u4E2D\u6570\u636E\u4E0E\u677F\u5757\u4E3B\u7EBF")}catch{j("\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{L.disabled=!1,L.textContent="\u21BB \u5237\u65B0\u5B9E\u65F6"}}),n.querySelectorAll("[data-id-sub]").forEach(N=>{N.addEventListener("click",()=>{let L=N.getAttribute("data-id-sub")||"sectors";if(m.intradaySub=L,L==="sectors"&&!m.sectorRadar&&!m.sectorRadarLoading){$n();return}Le(),L==="abnormal"&&Yt()})}),document.getElementById("sec-refresh-btn")?.addEventListener("click",()=>{m.ztPlateStocksCache={},$n(!0)}),n.querySelectorAll("[data-sec-rmode]").forEach(N=>{N.addEventListener("click",()=>{m.sectorRankMode=N.getAttribute("data-sec-rmode")||"fused",Le()})}),n.querySelectorAll("[data-zt-pcode]").forEach(N=>{N.addEventListener("click",()=>{let L=N.getAttribute("data-zt-pcode");L&&ld(L)})}),n.querySelectorAll("[data-cls-fdays]").forEach(N=>{N.addEventListener("click",()=>{m.clsFundDays=N.getAttribute("data-cls-fdays")==="d5"?"d5":"d1",Le()})}),n.querySelectorAll("[data-plate-code]").forEach(N=>{N.addEventListener("click",()=>{let L=N.getAttribute("data-plate-code")||"",M=N.getAttribute("data-plate-name")||L;L&&pd(L,M)})}),n.querySelectorAll("[data-bw-code]").forEach(N=>{N.addEventListener("click",()=>{let L=N.getAttribute("data-bw-code");L&&ut(L,"","tline1")})}),n.querySelectorAll("[data-open-cls-art]").forEach(N=>{N.addEventListener("click",()=>{let L=N.getAttribute("data-open-cls-art"),M=N.getAttribute("data-cls-art-title")||"\u8D22\u8054\u793E\u76D8\u8BC4\u5168\u6587";L&&Qg(L,M)})}),bs(n),m.tab==="intraday"&&i==="sectors"&&m.sectorRadar?.available&&setTimeout(()=>dd(),30)}async function Wa(n,e="\u5DF2\u590D\u5236\u6458\u8981"){let t=String(n||"").trim();if(t)try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(t);else{let s=document.createElement("textarea");s.value=t,s.style.position="fixed",s.style.left="-9999px",document.body.appendChild(s),s.select(),document.execCommand("copy"),s.remove()}j(e)}catch{j("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u4E2D\u590D\u5236",2600)}}function lI(n,e="\u8D22\u8054\u793E\u770B\u76D8\u539F\u56FE"){let t=String(n||"").trim();if(!t)return;let s=document.getElementById("plate-drill-modal"),i=document.getElementById("plate-modal-title"),r=document.getElementById("plate-modal-sub"),a=document.getElementById("plate-modal-body");!s||!a||(i&&(i.textContent=e||"\u770B\u76D8\u914D\u56FE"),r&&(r.className="badge badge-accent",r.textContent="\u9AD8\u6E05\u539F\u56FE\uFF08\u957F\u56FE\u53EF\u4E0A\u4E0B\u6EDA\u52A8\uFF09"),a.innerHTML=`
    <div class="tg-lightbox-wrap">
      <img src="${h(t)}" alt="${h(e)}" referrerpolicy="no-referrer" />
    </div>
    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap">
      <span class="dim" style="font-size:11px">\u63D0\u793A\uFF1A\u5F53\u524D\u5DF2\u63D0\u53D6\u9AD8\u6E05\u539F\u56FE\u4F9B\u6D4F\u89C8\uFF0C\u4E91\u7AEF\u6682\u672A\u63A5\u5165\u4ED8\u8D39 OCR \u89C6\u89C9\u8BC6\u522B\u3002</span>
      <a href="${h(t)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">\u65B0\u6807\u7B7E\u6253\u5F00\u539F\u56FE \u2197</a>
    </div>`,s.classList.remove("hidden"))}function ad(n){n&&n.querySelectorAll("[data-zoom-img]").forEach(e=>{e.addEventListener("click",t=>{t.stopPropagation();let s=e.getAttribute("data-zoom-img"),i=e.getAttribute("data-zoom-title")||"\u770B\u76D8\u914D\u56FE";s&&lI(s,i)})})}function uI(n){if(!n)return;let e=document.getElementById("plate-drill-modal"),t=document.getElementById("plate-modal-title"),s=document.getElementById("plate-modal-sub"),i=document.getElementById("plate-modal-body");if(!e||!i)return;let r=Qa[n.watch_type]||{label:"\u770B\u76D8",cls:"badge-accent"};t&&(t.textContent=n.title||"\u770B\u76D8\u901F\u8BC4"),s&&(s.className=`badge ${r.cls}`,s.textContent=`${r.label} \xB7 ${n.date_label||""} ${n.time_label||""}`.trim()),i.innerHTML=`
    <div class="cls-article-body">
      <p>${h(n.brief||n.title||"\u6682\u65E0\u6B63\u6587")}</p>
      ${Ja(n.images,n.title)}
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px">
      <button type="button" class="btn btn-sm" id="watch-recap-copy-btn">\u590D\u5236\u8981\u70B9</button>
    </div>`,document.getElementById("watch-recap-copy-btn")?.addEventListener("click",()=>{Wa(`\u3010${n.time_label||""} ${n.title||""}\u3011
${n.brief||""}`,"\u5DF2\u590D\u5236\u770B\u76D8\u8981\u70B9")}),ad(i),e.classList.remove("hidden")}async function Qg(n,e="\u8D22\u8054\u793E\u76D8\u8BC4\u5168\u6587"){let t=String(n||"").trim();if(!t)return;let s=document.getElementById("plate-drill-modal"),i=document.getElementById("plate-modal-title"),r=document.getElementById("plate-modal-sub"),a=document.getElementById("plate-modal-body");if(!(!s||!a)){i&&(i.textContent=e),r&&(r.className="badge badge-accent",r.textContent="\u8D22\u8054\u793E\u539F\u6587\u52A0\u8F7D\u4E2D..."),a.innerHTML='<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u6293\u53D6\u8D22\u8054\u793E\u5348\u62A5/\u6536\u8BC4\u5168\u6587...</p></div>',s.classList.remove("hidden");try{let c=await fetch(`/api/cls/article/${encodeURIComponent(t)}`);if(!c.ok)throw new Error(`HTTP ${c.status}`);let l=await c.json();if(!l.available||!Array.isArray(l.paragraphs)||!l.paragraphs.length)throw new Error("\u539F\u6587\u6682\u4E0D\u53EF\u7528");i&&(i.textContent=l.title||e),r&&(r.className="badge badge-up",r.textContent=`${l.type||"\u76D8\u8BC4"} \xB7 ${l.date_label||""} ${l.time_label||""}`.trim());let u=l.paragraphs.map(p=>`<p class="${/^(一|二|三|四|五|六|七|八)、|【[^】]{2,18}】$/.test(p.trim())?"cls-art-heading":""}">${h(p)}</p>`).join("");a.innerHTML=`
      <div class="cls-article-body">${u}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px">
        <a href="${h(l.source_url||`https://www.cls.cn/detail/${t}`)}" target="_blank" rel="noopener noreferrer" class="dim" style="font-size:11.5px;text-decoration:underline">\u6253\u5F00\u8D22\u8054\u793E\u539F\u7F51\u9875 \u2197</a>
        <button type="button" class="btn btn-sm" id="cls-art-copy-btn">\u590D\u5236\u5168\u6587</button>
      </div>`,document.getElementById("cls-art-copy-btn")?.addEventListener("click",()=>{Wa(`${l.title||""}

${l.paragraphs.join(`
`)}`,"\u5DF2\u590D\u5236\u76D8\u8BC4\u5168\u6587")})}catch(c){r&&(r.className="badge badge-neutral",r.textContent="\u6293\u53D6\u964D\u7EA7"),a.innerHTML=`
      <div class="fp-empty-card">
        <strong>\u6682\u65F6\u65E0\u6CD5\u76F4\u63A5\u62C9\u53D6\u8BE5\u7BC7\u5168\u6587</strong>
        <p class="dim" style="margin:6px 0">${h(c?.message||"\u7F51\u7EDC\u6CE2\u52A8")}</p>
        <a href="https://www.cls.cn/detail/${encodeURIComponent(t)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">\u524D\u5F80\u8D22\u8054\u793E\u67E5\u770B\u539F\u6587 \u2197</a>
      </div>`}}}function Pg(n){if(!n)return"";let e=n.status==="official"?"official":n.status==="synthesized"?"synthesized":"",t=n.status==="official"?"badge-up":n.status==="synthesized"?"badge-accent":"badge-neutral",s=(Array.isArray(n.bullets)?n.bullets:[]).map(i=>`<li><strong>${h(i.label)}\uFF1A</strong>${h(i.text)}</li>`).join("");return`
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
    </div>`}function dI(n){let e=n?.session_summaries,t=e?.official_commentary||(n?.commentary?{title:n.commentary,article_id:n.commentary_article_id||"",type:n.commentary_type||"\u76D8\u8BC4"}:null),s=Array.isArray(e?.watch_recaps)?e.watch_recaps:[],i=t?.title?`<div class="cls-commentary-bar" style="margin-bottom:0">
        <span class="badge badge-up" style="flex-shrink:0">\u8D22\u8054\u793E${h(t.type||"\u76D8\u8BC4")}</span>
        <span class="cls-c-txt">${h(t.title)}</span>
        ${t.article_id?`<button type="button" class="btn btn-sm" style="flex-shrink:0" data-open-cls-art="${h(t.article_id)}" data-cls-art-title="${h(t.title)}">\u5168\u6587 \u2192</button>`:""}
      </div>`:"",r=e?.midday_card||e?.close_card?`<div class="cls-summary-grid">
        ${Pg(e.midday_card)}
        ${Pg(e.close_card)}
      </div>`:"",a=s.length?`<div class="cls-recap-timeline" aria-label="\u76D8\u4E2D\u770B\u76D8\u5FEB\u8BC4\u65F6\u95F4\u8F74">
        ${s.map((c,l)=>{let u=Qa[c.watch_type]||{label:"\u770B\u76D8",cls:"badge-accent",key:!1};return`<button type="button" class="cls-recap-chip ${u.key?"is-key":""}" data-watch-recap-idx="${l}" title="${h(c.title)}">
              <div class="cls-recap-chip-top">
                <span class="mono dim">${h(c.time_label||"--:--")}</span>
                <span class="badge ${u.cls}" style="font-size:9.5px;padding:1px 5px">${h(u.label)}</span>
              </div>
              <div class="cls-recap-chip-txt">${h(c.title)}</div>
            </button>`}).join("")}
      </div>`:"";return!i&&!r&&!a?"":`<div class="cls-session-hub">${i}${r}${a}</div>`}async function ed(n=!1){if(!m.tgArchiveLoading){m.tgArchiveLoading=!0;try{if(n){let s=await fetch("/api/telegraph/backfill",{method:"POST"});if(s.status===429)j("\u56DE\u6EAF\u51B7\u5374\u4E2D\uFF0C\u8BF7 1 \u5206\u949F\u540E\u518D\u8BD5",2600);else if(!s.ok)throw new Error(`HTTP ${s.status}`)}let e=await fetch("/api/telegraph/archive?date=all&cat=all&limit=500");if(!e.ok)throw new Error(`HTTP ${e.status}`);let t=await e.json();t?.ok&&(m.tgArchive=t)}catch(e){console.warn("\u52A0\u8F7D\u4E03\u65E5\u7535\u62A5\u5F52\u6863\u5931\u8D25:",e?.message||e),n&&j("\u56DE\u6EAF\u4E03\u65E5\u7535\u62A5\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{m.tgArchiveLoading=!1,m.tab==="news"&&m.newsSub!=="live"&&De()}}}function hI(){let n=document.getElementById("chart-tg-trend");if(!n||typeof window.echarts>"u")return;let e=m.tgArchive?.analysis?.trend_series||[];if(!e.length)return;if(m.charts.tgTrend)try{m.charts.tgTrend.dispose()}catch{}let t=window.echarts.init(n);m.charts.tgTrend=t;let s=K("--up")||"#f43f5e",i=K("--down")||"#10b981",r=K("--accent")||"#3b82f6",a=K("--text-muted")||"#a1a1aa",c=K("--border")||"rgba(148,163,184,0.22)";t.setOption({backgroundColor:"transparent",tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:K("--surface")||"#18181b",borderColor:c,textStyle:{color:K("--text")||"#f4f4f5",fontSize:12}},legend:{top:0,textStyle:{color:a,fontSize:11},data:["\u6210\u4EA4\u989D(\u4E07\u4EBF)","\u60C5\u7EEA\u8BC4\u5206","\u664B\u7EA7\u7387(%)"]},grid:{left:42,right:44,top:32,bottom:26},xAxis:{type:"category",data:e.map(l=>l.short_date),axisLabel:{color:a,fontSize:11},axisLine:{lineStyle:{color:c}}},yAxis:[{type:"value",name:"\u4E07\u4EBF",nameTextStyle:{color:a,fontSize:10},axisLabel:{color:a,fontSize:10},splitLine:{lineStyle:{color:c,type:"dashed"}}},{type:"value",min:0,max:100,name:"\u5206/%",nameTextStyle:{color:a,fontSize:10},axisLabel:{color:a,fontSize:10},splitLine:{show:!1}}],series:[{name:"\u6210\u4EA4\u989D(\u4E07\u4EBF)",type:"bar",barMaxWidth:28,data:e.map(l=>l.turnover_wan_yi),itemStyle:{color:"rgba(148,163,184,0.38)",borderRadius:[4,4,0,0]}},{name:"\u60C5\u7EEA\u8BC4\u5206",type:"line",yAxisIndex:1,smooth:!0,symbolSize:7,data:e.map(l=>l.sentiment_score),lineStyle:{color:s,width:2.2},itemStyle:{color:s}},{name:"\u664B\u7EA7\u7387(%)",type:"line",yAxisIndex:1,smooth:!0,symbolSize:6,data:e.map(l=>l.promote_rate),lineStyle:{color:r,width:2,type:"dashed"},itemStyle:{color:i}}]})}function pI(){if(!m.tgArchive)return'<div class="loading-state" style="padding:36px 0"><div class="spinner"></div><p>\u6B63\u5728\u6C47\u603B\u8FD1 7 \u65E5\u770B\u76D8\u70B9\u8BC4\u3001\u6838\u5FC3\u62B1\u56E2\u80A1\u4E0E\u660E\u65E5\u677F\u5757\u9884\u5224...</p></div>';let n=m.tgArchive.analysis||{},e=m.tgArchive.meta||{},t=n.independent_judgment||{},s=n.tomorrow_forecast||{},i=Array.isArray(n.trend_series)?n.trend_series:[],r=Array.isArray(n.theme_heat)?n.theme_heat:[],a=Array.isArray(n.core_stocks)?n.core_stocks:[],c=m.tgCoreRoleFilter||"all",l=c==="all"?a:a.filter(y=>y.role===c),u=Array.isArray(n.turning_points)?n.turning_points:[],p=Array.isArray(n.image_gallery)?n.image_gallery:[],g=Array.isArray(n.daily_reviews)?n.daily_reviews:[],_=Object.values(e.day_counts||{}).reduce((y,A)=>y+(A.total||0),0),b=t.stance_level==="bearish"?"bearish":t.stance_level==="bullish"?"bullish":"",E={high_leader:{label:"\u9AD8\u6807\u9886\u6DA8",cls:"badge-up"},cluster_core:{label:"\u62B1\u56E2\u6838\u5FC3",cls:"badge-accent"},divergent:{label:"\u5206\u6B67\u627F\u63A5",cls:"badge-warn"},fade_warn:{label:"\u9000\u6F6E\u8B66\u60D5",cls:"badge-down"},focus:{label:"\u6838\u5FC3\u5173\u6CE8",cls:"badge-neutral"}};return`
    <div class="tg-stance-banner ${b}">
      <div style="display:flex;flex-direction:column;gap:3px;min-width:0;flex:1">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge ${t.stance_level==="bearish"?"badge-down":t.stance_level==="bullish"?"badge-up":"badge-accent"}">\u91CF\u5316\u72EC\u7ACB\u7814\u5224</span>
          <strong style="font-size:13.5px">${h(t.stance_title||"\u9707\u8361\u89C2\u5BDF")}</strong>
        </div>
        <div class="dim" style="font-size:11.5px">
          \u6700\u65B0\u5468\u671F\uFF1A<strong class="mono">${h(t.latest_date||"--")}</strong> \xB7 ${h(t.latest_phase||"--")}\uFF08\u60C5\u7EEA\u5206 <strong class="mono">${h(t.latest_score??"--")}</strong>\uFF09
          \xB7 \u5DF2\u7F13\u5B58\u8FD17\u65E5 <strong class="mono">${_}</strong> \u6761\uFF08${h(e.coverage||"")}\uFF09
        </div>
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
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
              ${s.us_summary.map(y=>`<span class="badge ${Number(y.chg_pct)>=0?"badge-up":"badge-down"}" style="font-size:10.5px">${h(y.name)} ${h(y.chg_str)}</span>`).join("")}
            </div>`:""}
      <div class="tg-forecast-grid">
        <div>
          <div style="font-size:12px;font-weight:700;margin-bottom:6px;color:var(--up)">\u25B2 \u4F18\u5148\u89C2\u5BDF / \u50AC\u5316\u535A\u5F08</div>
          ${s.watch_long?.length?s.watch_long.map(y=>`
                <div class="tg-fc-card ${y.bucket==="bullish"?"bull":"cat"}">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap">
                    <div style="display:flex;align-items:center;gap:6px">
                      <strong style="font-size:13px">${h(y.theme)}</strong>
                      <span class="badge ${y.bucket==="bullish"?"badge-up":"badge-accent"}" style="font-size:10px">${h(y.signal)}</span>
                      <span class="dim" style="font-size:10.5px">\u7F6E\u4FE1\u5EA6:${h(y.confidence)}</span>
                    </div>
                    <span class="mono up" style="font-size:11px;font-weight:700">\u5F97\u5206 ${y.score>=0?"+":""}${y.score}</span>
                  </div>
                  <ul class="tg-fc-reasons">${(y.reasons||[]).map(A=>`<li>${h(A)}</li>`).join("")}</ul>
                  <div class="dim" style="font-size:11px"><strong>\u786E\u8BA4\u6761\u4EF6\uFF1A</strong>${h(y.trigger)}</div>
                  ${y.stocks?.length?`<div style="display:flex;gap:5px;flex-wrap:wrap;margin-top:2px">
                          ${y.stocks.map(A=>`<button type="button" class="stock-pill" data-tg-stock-code="${h(A.code)}" data-tg-stock-name="${h(A.name)}">${h(A.name)} <span class="dim">${h(A.role_label)}</span></button>`).join("")}
                        </div>`:""}
                </div>`).join(""):'<div class="fp-empty-card">\u5F53\u524D\u6D88\u606F\u4E0E\u7F8E\u80A1\u7EC4\u5408\u4E0B\u6682\u672A\u51FA\u73B0\u9AD8\u7F6E\u4FE1\u5EA6\u504F\u591A\u65B9\u5411</div>'}
        </div>
        <div>
          <div style="font-size:12px;font-weight:700;margin-bottom:6px;color:var(--down)">\u25BC \u627F\u538B\u56DE\u907F / \u9000\u6F6E\u8B66\u60D5</div>
          ${s.watch_avoid?.length?s.watch_avoid.map(y=>`
                <div class="tg-fc-card bear">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                    <div style="display:flex;align-items:center;gap:6px">
                      <strong style="font-size:13px">${h(y.theme)}</strong>
                      <span class="badge badge-down" style="font-size:10px">${h(y.signal)}</span>
                    </div>
                    <span class="mono down" style="font-size:11px;font-weight:700">${y.score}</span>
                  </div>
                  <ul class="tg-fc-reasons">${(y.reasons||[]).map(A=>`<li>${h(A)}</li>`).join("")}</ul>
                  <div class="dim" style="font-size:11px">${h(y.trigger)}</div>
                </div>`).join(""):'<div class="fp-empty-card">\u6682\u65E0\u660E\u663E\u5171\u632F\u627F\u538B\u65B9\u5411</div>'}
        </div>
      </div>
    </div>

    <!-- 1.5 \u9884\u5224\u56DE\u6D4B\u4E0E\u80DC\u7387\u8FFD\u8E2A -->
    ${(()=>{let y=n.forecast_backtest||{},A=Number(y.verified_days)>0&&Number(y.total_picks)>0;return`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u660E\u65E5\u9884\u5224 \xB7 \u6B21\u65E5\u81EA\u52A8\u56DE\u6D4B\u4E0E\u80DC\u7387\u8FFD\u8E2A</div>
            <span class="badge ${A?"badge-up":"badge-accent"}">${A?`\u5DF2\u9A8C\u771F ${y.verified_days} \u4E2A\u4EA4\u6613\u65E5`:"\u5DF2\u5B58\u6863\u57FA\u51C6 \xB7 \u5F85\u6B21\u65E5\u6536\u76D8\u9A8C\u771F"}</span>
          </div>
          <span class="panel-sub">${y.pending_date?`\u5F85\u9A8C\u771F\u57FA\u51C6\uFF1A${h(y.pending_date)}`:"\u6BCF\u65E5\u6536\u76D8\u81EA\u52A8\u5FEB\u7167\u5F52\u6863"}</span>
        </div>
        <div class="tg-bt-strip">
          <div class="tg-bt-kpi">
            <span class="lbl">\u7EFC\u5408\u547D\u4E2D\u7387</span>
            <span class="val mono ${y.hit_rate!==null&&y.hit_rate>=55?"up":""}">${y.hit_rate!==null&&y.hit_rate!==void 0?`${y.hit_rate}%`:"\u5F85\u9A8C\u771F"}</span>
          </div>
          <div class="tg-bt-kpi">
            <span class="lbl">\u504F\u5F3A\u7EC4\u547D\u4E2D / \u5747\u5E45</span>
            <span class="val mono up">${A?`${y.long_hit}/${y.long_total}${y.long_avg_chg!==null?` \xB7 ${y.long_avg_chg>=0?"+":""}${y.long_avg_chg}%`:""}`:"\u5F85\u9A8C\u771F"}</span>
          </div>
          <div class="tg-bt-kpi">
            <span class="lbl">\u56DE\u907F\u7EC4\u547D\u4E2D / \u5747\u5E45</span>
            <span class="val mono down">${A?`${y.avoid_hit}/${y.avoid_total}${y.avoid_avg_chg!==null?` \xB7 ${y.avoid_avg_chg>=0?"+":""}${y.avoid_avg_chg}%`:""}`:"\u5F85\u9A8C\u771F"}</span>
          </div>
          <div class="tg-bt-kpi">
            <span class="lbl">\u7D2F\u8BA1\u8DDF\u8E2A\u5929\u6570</span>
            <span class="val mono">${h(y.total_days||0)} \u5929</span>
          </div>
        </div>
        ${A?`<div style="display:flex;flex-direction:column;gap:5px">
                ${(y.records||[]).slice(0,4).map(P=>`
                  <div style="font-size:11.5px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;border-bottom:1px dashed var(--border-subtle);padding-bottom:4px">
                    <span><strong class="mono">${h(P.base_date)}</strong> \u2192 <strong class="mono">${h(P.verify_date||"\u5F85\u6536\u76D8")}</strong></span>
                    <span class="mono ${P.status==="verified"?"up":"dim"}">${P.status==="verified"?`\u547D\u4E2D ${P.day_hit}/${P.day_total}`:`\u5DF2\u5B58\u6863 ${P.day_total} \u4E2A\u65B9\u5411`}</span>
                  </div>`).join("")}
              </div>`:`<div class="dim" style="font-size:11.5px;line-height:1.45">\u8BF4\u660E\uFF1A\u5DF2\u5C06 <strong class="mono">${h(y.pending_date||s.base_date||"--")}</strong> \u7684\u9884\u5224\u7ED3\u679C\u6301\u4E45\u5316\u5199\u5165\u4E91\u7AEF\u57FA\u51C6\u5E93\uFF0C\u5C06\u5728\u4E0B\u4E2A\u4EA4\u6613\u65E5\u6536\u76D8\u540E\u81EA\u52A8\u5BF9\u7167\u771F\u5B9E\u677F\u5757\u6DA8\u8DCC\u5E45\u4E0E\u6D3B\u8DC3\u5EA6\u6253\u5206\uFF0C\u7EDD\u4E0D\u4F2A\u9020\u5386\u53F2\u56DE\u6D4B\u80DC\u7387\u3002</div>`}
      </div>`})()}

    <!-- 2. \u8D22\u8054\u793E\u539F\u6587 vs \u91CF\u5316\u72EC\u7ACB\u5224\u65AD\u5BF9\u7167 -->
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">\u770B\u76D8\u539F\u6587 vs \u91CF\u5316\u72EC\u7ACB\u5224\u65AD</div>
        <span class="panel-sub">\u62D2\u7EDD\u590D\u8BFB\u539F\u6587 \xB7 \u57FA\u4E8E\u8DE8\u65E5\u664B\u7EA7\u7387/\u91CF\u80FD/\u8DCC\u505C\u659C\u7387\u7ED9\u51FA\u4FEE\u6B63</span>
      </div>
      ${(t.comparisons||[]).map(y=>`
        <div class="tg-compare-item">
          <div style="display:flex;align-items:center;gap:6px">
            <span class="badge ${y.tag==="bearish"?"badge-down":y.tag==="bullish"?"badge-up":"badge-neutral"}">${h(y.dim)}</span>
          </div>
          <div class="tg-compare-off">${h(y.official)}</div>
          <div class="tg-compare-jdg"><strong>\u72EC\u7ACB\u5224\u65AD\uFF1A</strong>${h(y.judgment)}</div>
        </div>`).join("")}
      <div class="tg-forecast-grid" style="margin-top:8px">
        <div class="cls-summary-limit">
          <strong>\u98CE\u9669\u7EA2\u7EBF\uFF1A</strong>
          <ul class="tg-fc-reasons" style="color:inherit;margin-top:3px">${(t.risk_flags||[]).map(y=>`<li>${h(y)}</li>`).join("")}</ul>
        </div>
        <div class="cls-summary-official">
          <strong>\u6B21\u65E5\u9A8C\u8BC1\u951A\u70B9\uFF1A</strong>
          <ul class="tg-fc-reasons" style="margin-top:3px">${(t.next_anchors||[]).map(y=>`<li>${h(y)}</li>`).join("")}</ul>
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
            ${[...i].reverse().map(y=>`
              <tr>
                <td class="mono">${h(y.short_date)}</td>
                <td><span class="badge ${y.sentiment_score<42?"badge-down":y.sentiment_score>=65?"badge-up":"badge-neutral"}">${h(y.phase)}</span></td>
                <td class="mono ${y.sentiment_score>=55?"up":"down"}">${y.sentiment_score}</td>
                <td class="mono">${y.turnover_wan_yi!==null?`${y.turnover_wan_yi}\u4E07\u4EBF`:"--"}</td>
                <td class="mono ${y.vol_delta_yi!==null?y.vol_delta_yi>=0?"up":"down":""}">${y.vol_delta_yi!==null?`${y.vol_delta_yi>=0?"+":""}${y.vol_delta_yi}`:"--"}</td>
                <td class="mono">${y.zt_count??"--"}</td>
                <td class="mono">${y.lb_count??"--"}</td>
                <td class="mono ${y.promote_rate!==null&&y.promote_rate<20?"down":""}">${y.promote_rate!==null?`${y.promote_rate}%`:"--"}</td>
                <td class="mono">${y.seal_rate!==null?`${y.seal_rate}%`:"--"}</td>
                <td class="mono ${y.dt_count_hint!==null&&y.dt_count_hint>=30?"down":""}">${y.dt_count_hint??"--"}</td>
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
        ${[["all",`\u5168\u90E8 ${a.length}`],["high_leader","\u9AD8\u6807\u9886\u6DA8"],["cluster_core","\u62B1\u56E2\u6838\u5FC3"],["divergent","\u5206\u6B67\u627F\u63A5"],["fade_warn","\u9000\u6F6E\u8B66\u60D5"]].map(([y,A])=>`<button type="button" class="chip ${c===y?"active":""}" data-tg-role="${y}">${A}</button>`).join("")}
      </div>
      ${l.length?`<div class="tg-stock-grid">
              ${l.slice(0,20).map(y=>{let A=E[y.role]||E.focus,P=y.quote||null,N=y.lhb||null,L=aI(y.code,y.name),M=P?Number(P.chg_pct)>=0?"up":"down":"",Q=Array.isArray(N?.tags)?N.tags.slice(0,2):[];return`
                  <div class="tg-stock-card ${h(y.role)}" role="button" tabindex="0" data-tg-stock-code="${h(y.code)}" data-tg-stock-name="${h(y.name)}">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:4px">
                      <strong style="font-size:13px">${h(y.name)}</strong>
                      <span class="badge ${A.cls}" style="font-size:9.5px">${h(A.label)}</span>
                    </div>
                    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:4px">
                      <span class="mono dim" style="font-size:10.5px">${y.code?h(y.code):"\u5F85\u8865\u4EE3\u7801"} \xB7 ${y.day_count}\u5929/${y.mentions}\u6B21</span>
                      ${P?`<span class="mono ${M}" style="font-size:11px;font-weight:700">${h(P.last_px)} ${h(P.chg_str)}</span>`:""}
                    </div>
                    ${y.latest_board||N?.net_str||Q.length?`<div style="display:flex;gap:4px;flex-wrap:wrap;align-items:center">
                            ${y.latest_board?`<span class="badge ${y.latest_board.includes("\u8DCC\u505C")?"badge-down":"badge-up"}" style="font-size:9.5px">${h(y.latest_board)}</span>`:""}
                            ${N?.net_str?`<span class="badge ${Number(N.net_amt)>=0?"badge-up":"badge-down"}" style="font-size:9.5px">\u699C${h(N.net_str)}</span>`:""}
                            ${Q.map(H=>`<span class="badge badge-warn" style="font-size:9.5px">${h(H)}</span>`).join("")}
                          </div>`:""}
                    <div class="dim" style="font-size:10.5px;line-height:1.35">${h((y.last_context||"").slice(0,46))}</div>
                    <div class="tg-stock-foot">
                      <div style="display:flex;gap:3px;flex-wrap:wrap">
                        ${(y.themes||[]).slice(0,2).map(H=>`<span class="badge badge-neutral" style="font-size:9px">${h(H)}</span>`).join("")}
                      </div>
                      <button type="button" class="tg-wl-btn ${L?"saved":""}" data-tg-add-wl="${h(y.code)}" data-tg-wl-name="${h(y.name)}" data-tg-wl-sector="${h((y.themes||[])[0]||y.role_label||"\u6838\u5FC3\u62B1\u56E2")}" data-tg-wl-note="${h((y.last_context||"").slice(0,120))}" ${L?"disabled":""}>${L?"\u2605 \u5DF2\u81EA\u9009":"\u2606 \u52A0\u81EA\u9009"}</button>
                    </div>
                  </div>`}).join("")}
            </div>`:'<div class="fp-empty-card">\u8BE5\u5206\u7C7B\u4E0B\u6682\u65E0\u5339\u914D\u4E2A\u80A1</div>'}
    </div>

    <!-- 5. 7 \u65E5\u4E3B\u7EBF\u9891\u6B21\u5F3A\u5F31 + \u5173\u952E\u8F6C\u6298\u4E0E\u89C4\u5F8B\u6C89\u6DC0 -->
    <div class="tg-forecast-grid">
      <div class="panel">
        <div class="panel-header"><div class="panel-title">7 \u65E5\u4E3B\u7EBF\u9898\u6750\u9891\u6B21\u4E0E\u6301\u7EED\u6027</div></div>
        <div style="display:flex;flex-direction:column;gap:6px">
          ${r.map(y=>`
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;border-bottom:1px solid var(--border-subtle);padding-bottom:5px">
              <div style="display:flex;align-items:center;gap:6px">
                <strong>${h(y.name)}</strong>
                <span class="badge ${y.status==="\u6301\u7EED\u6D3B\u8DC3"?"badge-up":y.status==="\u9000\u6F6E\u8D70\u5F31"?"badge-down":"badge-warn"}" style="font-size:10px">${h(y.status)}</span>
              </div>
              <span class="mono dim">\u6D3B\u8DC3 ${y.hot_days}\u5929 / \u5206\u6B67 ${y.weak_days}\u5929</span>
            </div>`).join("")}
        </div>
      </div>
      <div class="panel">
        <div class="panel-header"><div class="panel-title">\u4E00\u5468\u5173\u952E\u8F6C\u6298\u70B9 & \u5B66\u4E60\u6C89\u6DC0</div></div>
        <div style="display:flex;flex-direction:column;gap:6px;margin-bottom:8px">
          ${u.slice(0,6).map(y=>`
            <div style="font-size:11.8px;display:flex;gap:6px;align-items:flex-start">
              <span class="mono dim" style="flex-shrink:0">${h(y.date.slice(5))}</span>
              <span class="badge ${y.kind==="risk"?"badge-down":y.kind==="up"?"badge-up":"badge-warn"}" style="flex-shrink:0;font-size:10px">${h(y.label)}</span>
            </div>`).join("")}
        </div>
        <div class="cls-summary-official">
          <strong>\u8DE8\u65E5\u5B66\u4E60\u89C4\u5F8B\uFF1A</strong>
          <ul class="tg-fc-reasons" style="margin-top:3px">${(t.learnings||[]).map(y=>`<li>${h(y)}</li>`).join("")}</ul>
        </div>
      </div>
    </div>

    <!-- 6. \u770B\u76D8\u539F\u56FE\u56FE\u96C6\uFF08\u6DA8\u505C\u957F\u56FE / \u8FDE\u677F\u5929\u68AF / \u4EBA\u6C14\u70B9\u8BC4\uFF09 -->
    ${p.length?`<div class="panel">
            <div class="panel-header" style="flex-wrap:wrap">
              <div class="panel-title">\u8FD1 7 \u65E5\u770B\u76D8\u9AD8\u6E05\u914D\u56FE\u5E93\uFF08${p.length} \u5F20\uFF09</div>
              <span class="panel-sub">${h(n.image_ocr_note||"")}</span>
            </div>
            <div class="tg-gallery-grid">
              ${p.map(y=>`
                <button type="button" class="tg-gallery-card" data-zoom-img="${h(y.url)}" data-zoom-title="${h(`${y.date} ${y.time_label} ${y.title}`)}">
                  <img src="${h(y.url)}" alt="${h(y.title)}" loading="lazy" referrerpolicy="no-referrer" />
                  <div class="tg-gallery-cap"><span class="mono dim">${h(y.date.slice(5))}</span> ${h(y.title)}</div>
                </button>`).join("")}
            </div>
          </div>`:""}

    <!-- 7. \u6BCF\u65E5\u70B9\u8BC4\u539F\u6587\u5F52\u6863\u5C55\u5F00\u62BD\u5C49 -->
    <div class="panel">
      <div class="panel-header"><div class="panel-title">\u6BCF\u65E5\u770B\u76D8\u70B9\u8BC4\u539F\u59CB\u5F52\u6863</div><span class="panel-sub">\u70B9\u51FB\u5C55\u5F00\u67E5\u770B\u5F53\u65E5\u5168\u90E8\u70B9\u8BC4\u4E0E\u914D\u56FE</span></div>
      ${g.map((y,A)=>`
        <details class="tg-day-card" ${A===0?"open":""}>
          <summary>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
              <strong class="mono">${h(y.date)}</strong>
              <span class="badge ${y.sentiment_score<42?"badge-down":y.sentiment_score>=65?"badge-up":"badge-neutral"}">${h(y.phase)} ${y.sentiment_score}</span>
              <span class="dim" style="font-size:11.5px">${h(y.headline||"")}</span>
            </div>
            <span class="mono dim" style="font-size:11px">\u70B9\u8BC4 ${y.commentary_count} \u6761 \xB7 \u56FE ${y.images?.length||0} \u5F20</span>
          </summary>
          <div class="tg-day-body">
            ${(y.source_items||[]).map(P=>`
              <div class="list-item cls-watch-item" style="padding:7px 9px">
                <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:3px">
                  <span class="mono dim" style="font-size:11px">${h(P.time_label)}</span>
                  <strong style="font-size:12px">${h(P.title)}</strong>
                </div>
                <div class="item-desc" style="white-space:pre-line">${h(P.brief)}</div>
                ${Ja(P.images,`${y.date} ${P.title}`)}
              </div>`).join("")}
          </div>
        </details>`).join("")}
    </div>
  `}function fI(){if(!m.tgArchive)return'<div class="loading-state" style="padding:36px 0"><div class="spinner"></div><p>\u6B63\u5728\u8BFB\u53D6\u8FD1 7 \u65E5\u7535\u62A5\u7F13\u5B58...</p></div>';let n=m.tgArchive.meta||{},e=Array.isArray(n.dates)?n.dates:[],t=Array.isArray(m.tgArchive.items)?m.tgArchive.items:[],s=m.tgArchiveDate||"all",i=m.tgArchiveCat||"all",r=String(m.tgArchiveQuery||"").trim().toLowerCase(),a=t.filter(l=>{if(s!=="all"&&l.date_label!==s)return!1;let u=["midday","close","comment"].includes(l.watch_type)||/午评|午报|收评|盘评|快评|市场主线|涨停分析|连板股分析|人气板块及个股点评|今日投资舆情热点|美股盘前要闻/.test(l.title||"");return!(i==="commentary"&&!u||i==="watch"&&!l.is_watch||i==="red"&&!l.is_red||i==="images"&&!(Array.isArray(l.images)&&l.images.length)||r&&!`${l.title||""} ${l.brief||""} ${(l.plates||[]).map(g=>g.name).join(" ")} ${(l.stocks||[]).map(g=>`${g.name} ${g.code}`).join(" ")}`.toLowerCase().includes(r))});return`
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
        ${a.length?a.slice(0,150).map(l=>{let u=Qa[l.watch_type]||null,p=u?u.label:l.is_red?"\u52A0\u7EA2":l.is_watch?"\u770B\u76D8":"\u5FEB\u8BAF",g=u?u.cls:l.is_red?"badge-up":l.is_watch?"badge-accent":"badge-neutral";return`
                  <div class="list-item ${l.is_red?"cls-red-item":l.is_watch?"cls-watch-item":""}">
                    <div class="item-top" style="flex-wrap:wrap">
                      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                        <span class="mono dim">${h((l.date_label||"").slice(5))} ${h(l.time_label||"")}</span>
                        <span class="badge ${g}">${h(p)}</span>
                        <strong style="font-size:12.5px;${l.is_red?"color:var(--up)":""}">${h(l.title||"")}</strong>
                      </div>
                    </div>
                    ${l.brief&&l.brief!==l.title?`<div class="item-desc" style="margin-top:4px;white-space:pre-line">${h(l.brief)}</div>`:""}
                    ${Ja(l.images,`${l.date_label||""} ${l.title||""}`)}
                  </div>`}).join(""):'<div class="fp-empty-card">\u672A\u627E\u5230\u5339\u914D\u7684\u5386\u53F2\u7535\u62A5</div>'}
      </div>
    </div>
  `}function Jg(){try{let n=new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Shanghai",weekday:"short",hour:"2-digit",minute:"2-digit",hour12:!1}).formatToParts(new Date),e=Object.fromEntries(n.map(s=>[s.type,s.value]));if(e.weekday==="Sat"||e.weekday==="Sun")return!1;let t=(Number(e.hour)===24?0:Number(e.hour))*100+Number(e.minute);return t>=915&&t<=1530}catch{return!1}}async function mI(){if(!(document.hidden||m.tab!=="news"||m.newsSub!=="live")&&Jg()&&document.activeElement?.id!=="cls-feed-search")try{let n=await fetch("/api/cls");if(!n.ok)return;let e=await n.json();if(!e?.available)return;let t=m.fupanla?.cls||{},s=new Set([...t.telegraph||[],...t.watch_telegraph||[]].map(l=>String(l.id||`${l.time_sec}|${l.title}`))),i=[...e.telegraph||[],...e.watch_telegraph||[]],r=new Set,a=0,c=0;for(let l of i){let u=String(l.id||`${l.time_sec}|${l.title}`);if(r.has(u)||s.has(u))continue;r.add(u),a+=1;let p=hd(l.title,l.brief,l.stocks);(l.is_red||l.is_watch||p.length)&&(c+=1)}a>0&&(m.newsPendingCount=a,m.newsPendingHighlight=c,m.newsPendingCls=e,De())}catch{}}function gI(){m.newsPollTimer||(m.newsPollTimer=setInterval(()=>{mI().catch(()=>{})},60*1e3))}function De(){let n=document.getElementById("tab-news");if(!n)return;let e=m.newsSub||"live",t=od(),s=Jg();e!=="live"&&!m.tgArchive&&!m.tgArchiveLoading&&ed(!1);let i=`
    <div class="fp-subtabs tg-subtabs" role="tablist" aria-label="\u7535\u62A5\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${e==="live"?"active":""}" data-news-sub="live">\u5B9E\u65F6\u7535\u62A5</button>
      <button type="button" class="fp-subtab ${e==="review"?"active":""}" data-news-sub="review">\u7814\u5224\u4E0E7\u65E5\u56DE\u987E</button>
      <button type="button" class="fp-subtab ${e==="archive"?"active":""}" data-news-sub="archive">7\u65E5\u5386\u53F2\u7535\u62A5</button>
    </div>`,r="";if(e==="review")r=pI();else if(e==="archive")r=fI();else{let a=m.clsFeedFilter||"all",l=Wg(t).filter(b=>b.is_watch).length,{total:u,wlTotal:p,filtered:g}=Mi(t);r=`
      ${m.newsPendingCount>0?`<button type="button" class="tg-new-banner" id="tg-apply-new-btn">\u26A1 \u6536\u5230 ${m.newsPendingCount} \u6761\u65B0\u7535\u62A5${m.newsPendingHighlight>0?`\uFF08\u542B ${m.newsPendingHighlight} \u6761\u52A0\u7EA2/\u770B\u76D8/\u81EA\u9009\uFF09`:""} \xB7 \u70B9\u51FB\u7ACB\u5373\u52A0\u8F7D</button>`:""}
      ${dI(t.cls)}
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u8D22\u8054\u793E\u7535\u62A5\uFF08\u542B\u770B\u76D8\uFF09\xD7 \u5F00\u76D8\u5566\u5F02\u52A8</div>
            <span class="tg-poll-pill" title="${s?"\u76D8\u4E2D\u6BCF 60 \u79D2\u81EA\u52A8\u9759\u9ED8\u68C0\u6D4B\u65B0\u7535\u62A5":"\u5F53\u524D\u975E A \u80A1\u76D8\u4E2D\u65F6\u6BB5\uFF0C\u81EA\u52A8\u4F11\u7720\u7701\u6D41\u91CF"}">
              <span class="tg-poll-dot ${s?"live":""}"></span>${s?"\u76D8\u4E2D\u76EF\u76D8 60s":"\u4F11\u7720\u5F85\u5F00\u76D8"}
            </span>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span class="panel-sub mono" id="cls-feed-count">${Ha(u,g.length)}</span>
            <button type="button" class="btn btn-sm" id="news-refresh-btn" title="\u5237\u65B0\u6700\u65B0\u7535\u62A5">\u21BB</button>
          </div>
        </div>
        <div class="cls-filter-bar">
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            ${[["all","\u5168\u90E8"],["watchlist",p>0?`\u2605 \u81EA\u9009 ${p}`:"\u2605 \u81EA\u9009"],["watch",l>0?`\u770B\u76D8 ${l}`:"\u770B\u76D8"],["red","\u4EC5\u52A0\u7EA2"],["cls","\u8D22\u8054\u793E\u5FEB\u8BAF"],["kpl","\u76D8\u9762\u5F02\u52A8"]].map(([b,E])=>`<button type="button" class="chip ${a===b?"active":""}" data-news-filter="${b}">${E}</button>`).join("")}
          </div>
          <input id="cls-feed-search" class="input cls-search-input" type="search" value="${h(m.clsFeedQuery||"")}" placeholder="\u641C\u4E2A\u80A1/\u677F\u5757/\u5348\u8BC4/\u5FEB\u8BC4\u53CD\u67E5..." />
        </div>
        <div id="cls-feed-list">${Ga(t,g)}</div>
      </div>`}if(n.innerHTML=`
    ${ud(t.cls?.us_quotes,!0)}
    ${i}
    ${r}
  `,n.querySelectorAll("[data-news-sub]").forEach(a=>{a.addEventListener("click",()=>{m.newsSub=a.getAttribute("data-news-sub")||"live",De()})}),ad(n),e==="live"){document.getElementById("tg-apply-new-btn")?.addEventListener("click",()=>{m.newsPendingCls&&m.fupanla&&(m.fupanla={...m.fupanla,cls:m.newsPendingCls}),m.newsPendingCount=0,m.newsPendingHighlight=0,m.newsPendingCls=null,De(),j("\u5DF2\u52A0\u8F7D\u6700\u65B0\u7535\u62A5\u5FEB\u8BAF")});let a=Array.isArray(t.cls?.session_summaries?.watch_recaps)?t.cls.session_summaries.watch_recaps:[];n.querySelectorAll("[data-open-cls-art]").forEach(c=>{c.addEventListener("click",()=>{let l=c.getAttribute("data-open-cls-art"),u=c.getAttribute("data-cls-art-title")||"\u8D22\u8054\u793E\u76D8\u8BC4\u5168\u6587";l&&Qg(l,u)})}),n.querySelectorAll("[data-copy-summary]").forEach(c=>{c.addEventListener("click",()=>{let u=c.getAttribute("data-copy-summary")==="midday"?t.cls?.session_summaries?.midday_card:t.cls?.session_summaries?.close_card;u?.copy_text&&Wa(u.copy_text,`\u5DF2\u590D\u5236${u.title}`)})}),n.querySelectorAll("[data-watch-recap-idx]").forEach(c=>{c.addEventListener("click",()=>{let l=Number(c.getAttribute("data-watch-recap-idx"));Number.isFinite(l)&&a[l]&&uI(a[l])})}),document.getElementById("news-refresh-btn")?.addEventListener("click",async c=>{let l=c.currentTarget;l.disabled=!0;try{await Fi(!0),m.newsPendingCount=0,m.newsPendingHighlight=0,m.newsPendingCls=null,De(),j("\u5DF2\u5237\u65B0\u6700\u65B0\u770B\u76D8\u4E0E\u7535\u62A5\u5FEB\u8BAF")}catch{j("\u7535\u62A5\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{l.disabled=!1}}),n.querySelectorAll("[data-news-filter]").forEach(c=>{c.addEventListener("click",()=>{m.clsFeedFilter=c.getAttribute("data-news-filter")||"all",De()})}),document.getElementById("cls-feed-search")?.addEventListener("input",c=>{m.clsFeedQuery=c.target.value||"";let l=Mi(t),u=document.getElementById("cls-feed-count");u&&(u.textContent=Ha(l.total,l.filtered.length));let p=document.getElementById("cls-feed-list");p&&(p.innerHTML=Ga(t,l.filtered),bs(p),ad(p))}),bs(n)}else e==="review"?(document.getElementById("tg-copy-review-btn")?.addEventListener("click",()=>{m.tgArchive?.analysis?.copy_text&&Wa(m.tgArchive.analysis.copy_text,"\u5DF2\u590D\u5236\u5468\u5EA6\u7814\u5224\u4E0E\u9884\u5224\u6458\u8981")}),document.getElementById("tg-backfill-btn")?.addEventListener("click",()=>ed(!0)),n.querySelectorAll("[data-tg-role]").forEach(a=>{a.addEventListener("click",()=>{m.tgCoreRoleFilter=a.getAttribute("data-tg-role")||"all",De()})}),n.querySelectorAll("[data-tg-add-wl]").forEach(a=>{a.addEventListener("click",async c=>{if(c.stopPropagation(),!await Jt())return;let l=a.getAttribute("data-tg-add-wl")||"",u=a.getAttribute("data-tg-wl-name")||"",p=a.getAttribute("data-tg-wl-sector")||"\u6838\u5FC3\u62B1\u56E2",g=a.getAttribute("data-tg-wl-note")||"";a.disabled=!0;try{await Rn({code:l||u,name:u,sector:p,entryPlan:"\u8DDF\u8E2A\u7ADE\u4EF7\u6EA2\u4EF7\u4E0E\u524D\u6392\u627F\u63A5\u529B\u5EA6",stopLoss:"\u65AD\u677F\u4E14\u6B21\u65E5\u65E0\u53CD\u5305\u51CF\u4ED3\u9632\u5B88",positionPlan:"\u8F7B\u4ED3\u89C2\u5BDF",status:"watching",note:g}),a.classList.add("saved"),a.textContent="\u2605 \u5DF2\u81EA\u9009",j(`\u5DF2\u5C06 ${u} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{a.disabled=!1,j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3200)}})}),n.querySelectorAll("[data-tg-stock-code]").forEach(a=>{a.addEventListener("click",()=>{let c=a.getAttribute("data-tg-stock-code")||"",l=a.getAttribute("data-tg-stock-name")||"";c&&/^\d{6}$/.test(c)?ut(c,"","tline1"):l&&j(`\u300C${l}\u300D\u6682\u672A\u5339\u914D\u5230 6 \u4F4D\u4EE3\u7801\uFF0C\u53EF\u5728\u9876\u90E8\u641C\u7D22\u67E5\u770B`,2600)})}),setTimeout(()=>hI(),40)):e==="archive"&&(document.getElementById("tg-arch-backfill-btn")?.addEventListener("click",()=>ed(!0)),n.querySelectorAll("[data-arch-date]").forEach(a=>{a.addEventListener("click",()=>{m.tgArchiveDate=a.getAttribute("data-arch-date")||"all",De()})}),n.querySelectorAll("[data-arch-cat]").forEach(a=>{a.addEventListener("click",()=>{m.tgArchiveCat=a.getAttribute("data-arch-cat")||"all",De()})}),document.getElementById("tg-arch-search")?.addEventListener("input",a=>{m.tgArchiveQuery=a.target.value||"";let c=a.target.selectionStart||0;De();let l=document.getElementById("tg-arch-search");if(l){l.focus();try{l.setSelectionRange(c,c)}catch{}}}))}function yI(){let n=m.snapshot?.meta||{},e=m.snapshot?.mood||{},t=m.snapshot?.strategy||{},s=t.headline_scope||null,i=e.color_tag||"amber";return`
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
  `}function ws(){let n=document.getElementById("account-subtabs"),e=document.getElementById("tab-focus"),t=document.getElementById("tab-notes");if(!n)return;let s=m.accountSub||"focus";n.innerHTML=`
    <div class="fp-subtabs" role="tablist" aria-label="\u6211\u7684\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${s==="focus"?"active":""}" data-acct-sub="focus">\u81EA\u9009K\u7EBF</button>
      <button type="button" class="fp-subtab ${s==="notes"?"active":""}" data-acct-sub="notes">\u590D\u76D8\u7B14\u8BB0</button>
      <button type="button" class="fp-subtab ${s==="profile"?"active":""}" data-acct-sub="profile">\u8D26\u6237\u8BBE\u7F6E</button>
    </div>
  `,e&&e.classList.toggle("hidden",s!=="focus"),t&&t.classList.toggle("hidden",s==="focus"),n.querySelectorAll("[data-acct-sub]").forEach(i=>{i.addEventListener("click",()=>{m.accountSub=i.getAttribute("data-acct-sub")||"focus",ws(),Ts(),m.accountSub==="focus"&&(Is(),setTimeout(()=>Ya(),40))})})}function le(){let n=document.getElementById("tab-fupan");if(!n||!m.snapshot&&!m.fupanla)return;let e=od(),t=e.market_stats||{},s=nI(e.source),i=["tianti","lhb","reasons","drawdown","mood"].includes(m.fupanSub)?m.fupanSub:"tianti";m.fupanSub=i;let r=Number(t.yesterday_zt_perf||0),a=m.activeHistoryDate||e.date||m.snapshot?.meta?.report_date||"--",c=(m.snapshot?.history||[]).map(E=>String(E.date||"").trim()).filter(Boolean);a&&a!=="--"&&!c.includes(a)&&c.push(a);let l=[...new Set(c)].sort((E,y)=>E<y?1:E>y?-1:0),u=l.indexOf(a),p=u>=0&&u+1<l.length?l[u+1]:"",g=u>0?l[u-1]:"",_="";i==="tianti"?(m.fupanMarketMode="tianti",_=Rg(e)):i==="lhb"?(m.fupanMarketMode="lhb",_=Rg(e)):i==="reasons"?_=cI(e):i==="drawdown"?(m.fupanHighlightMode!=="drawdown"&&m.fupanHighlightMode!=="pools"&&(m.fupanHighlightMode="pools"),_=oI(e)):_=yI(),n.innerHTML=`
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        <span class="badge ${s.cls}">${s.text}</span>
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
            ${l.length?l.map(E=>`<option value="${h(E)}" ${E===a?"selected":""}>${h(E)}</option>`).join(""):`<option value="${h(a)}" selected>${h(a)}</option>`}
          </select>
          <button type="button" class="btn btn-sm" id="fp-date-next" ${g?"":"disabled"} title="${g?`\u4E0B\u4E00\u4EA4\u6613\u65E5 ${g}`:"\u5DF2\u662F\u6700\u65B0\u4EA4\u6613\u65E5"}" style="padding:2px 6px">\u25B6</button>
        </div>
        <button type="button" class="btn btn-sm" id="fp-refresh-btn" title="\u5237\u65B0\u590D\u76D8\u6570\u636E">\u21BB</button>
      </div>
    </div>

    <div class="fp-subtabs fp-subtabs-scroll" role="tablist" aria-label="\u590D\u76D8\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${i==="tianti"?"active":""}" data-fp-sub="tianti">\u6DA8\u505C\u5929\u68AF</button>
      <button type="button" class="fp-subtab ${i==="lhb"?"active":""}" data-fp-sub="lhb">\u9F99\u864E\u699C</button>
      <button type="button" class="fp-subtab ${i==="reasons"?"active":""}" data-fp-sub="reasons">\u6DA8\u505C\u539F\u56E0</button>
      <button type="button" class="fp-subtab ${i==="drawdown"?"active":""}" data-fp-sub="drawdown">\u56DE\u64A4\u70B8\u677F</button>
      <button type="button" class="fp-subtab ${i==="mood"?"active":""}" data-fp-sub="mood">\u60C5\u7EEA\u5468\u671F</button>
    </div>

    ${_}
  `,document.getElementById("history-date-select")?.addEventListener("change",E=>{Pn(E.target.value)}),i==="mood"&&m.tab==="fupan"&&setTimeout(()=>{Yg(),Li("chart-height-notes","heightNotes")},30),i==="tianti"&&m.tab==="fupan"&&setTimeout(()=>Li("chart-height-fp","heightFp"),30),document.getElementById("fp-goto-abnormal")?.addEventListener("click",()=>{m.intradaySub="abnormal",lt("intraday")}),document.getElementById("fp-date-prev")?.addEventListener("click",()=>{p&&Pn(p)}),document.getElementById("fp-date-next")?.addEventListener("click",()=>{g&&Pn(g)}),document.getElementById("fp-date-select")?.addEventListener("change",E=>{let y=E.target.value;y&&Pn(y)}),document.getElementById("fp-refresh-btn")?.addEventListener("click",async E=>{let y=E.currentTarget;y.disabled=!0,y.textContent="\u2026";try{m.lhbRangeData=null,await Promise.all([cd(),Fi(!0)]),Cn(),j("\u5DF2\u5237\u65B0\u590D\u76D8\u5566\u6700\u65B0\u76D8\u9762")}catch{j("\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{y.disabled=!1,y.textContent="\u21BB"}}),n.querySelectorAll("[data-fp-sub]").forEach(E=>{E.addEventListener("click",()=>{m.fupanSub=E.getAttribute("data-fp-sub"),le()})}),n.querySelectorAll("[data-fp-mmode]").forEach(E=>{E.addEventListener("click",()=>{let y=E.getAttribute("data-fp-mmode");if(m.fupanMarketMode=y,m.selectedFupanStock=null,y==="sectors"&&!m.sectorRadar&&!m.sectorRadarLoading){$n();return}le()})}),document.getElementById("sec-refresh-btn")?.addEventListener("click",()=>{m.ztPlateStocksCache={},$n(!0)}),n.querySelectorAll("[data-sec-rmode]").forEach(E=>{E.addEventListener("click",()=>{m.sectorRankMode=E.getAttribute("data-sec-rmode")||"fused",le()})}),n.querySelectorAll("[data-zt-pcode]").forEach(E=>{E.addEventListener("click",()=>{let y=E.getAttribute("data-zt-pcode");y&&ld(y)})}),n.querySelectorAll("[data-bw-code]").forEach(E=>{E.addEventListener("click",()=>{let y=E.getAttribute("data-bw-code");y&&ut(y,"","tline1")})}),i==="market"&&m.fupanMarketMode==="sectors"&&m.sectorRadar?.available&&setTimeout(()=>dd(),30),n.querySelectorAll("[data-fp-hmode]").forEach(E=>{E.addEventListener("click",()=>{m.fupanHighlightMode=E.getAttribute("data-fp-hmode"),le()})}),n.querySelectorAll("[data-fp-pool]").forEach(E=>{E.addEventListener("click",()=>{m.fupanPoolMode=E.getAttribute("data-fp-pool")==="dt"?"dt":"zb",le()})}),n.querySelectorAll("[data-cls-fdays]").forEach(E=>{E.addEventListener("click",()=>{m.clsFundDays=E.getAttribute("data-cls-fdays")==="d5"?"d5":"d1",le()})}),n.querySelectorAll("[data-plate-code]").forEach(E=>{E.addEventListener("click",()=>{let y=E.getAttribute("data-plate-code")||"",A=E.getAttribute("data-plate-name")||y;y&&pd(y,A)})}),n.querySelectorAll("[data-cls-ffilter]").forEach(E=>{E.addEventListener("click",()=>{m.clsFeedFilter=E.getAttribute("data-cls-ffilter")||"all",le()})}),document.getElementById("cls-feed-search")?.addEventListener("input",E=>{m.clsFeedQuery=E.target.value||"";let{total:y,filtered:A}=Mi(e),P=document.getElementById("cls-feed-count");P&&(P.textContent=Ha(y,A.length));let N=document.getElementById("cls-feed-list");N&&(N.innerHTML=Ga(e,A),bs(N))}),n.querySelectorAll("[data-fp-lhb]").forEach(E=>{E.addEventListener("click",()=>{let y=E.getAttribute("data-fp-lhb");if(m.fupanLhbMode=y,m.selectedLhbStock=null,y==="range"&&!m.lhbRangeData&&!m.lhbRangeLoading){kg(m.lhbRangeDays||5);return}le()})}),n.querySelectorAll("[data-lhb-rdays]").forEach(E=>{E.addEventListener("click",()=>{let y=Number(E.getAttribute("data-lhb-rdays"))||5;kg(y)})}),n.querySelectorAll("[data-lhb-rsort]").forEach(E=>{E.addEventListener("click",()=>{m.lhbRangeSort=E.getAttribute("data-lhb-rsort")==="net"?"net":"days",le()})}),n.querySelectorAll("[data-fp-lhbcat]").forEach(E=>{E.addEventListener("click",()=>{m.fupanLhbCat=E.getAttribute("data-fp-lhbcat"),le()})}),n.querySelectorAll("[data-lhb-sort]").forEach(E=>{E.addEventListener("click",()=>{let y=E.getAttribute("data-lhb-sort"),A=m.lhbStockSort||{col:"net_amt",dir:"desc"},P=A.col===y&&A.dir==="desc"?"asc":"desc";m.lhbStockSort={col:y,dir:P},le()})}),n.querySelectorAll("[data-lhb-open]").forEach(E=>{E.addEventListener("click",()=>{let y=E.getAttribute("data-lhb-open"),A=E.getAttribute("data-lhb-date")||e.lhb?.date||e.date||"";y&&ut(y,A)})}),n.querySelectorAll("[data-fp-ddsort]").forEach(E=>{E.addEventListener("click",()=>{m.fupanDrawdownSort=E.getAttribute("data-fp-ddsort"),le()})}),n.querySelectorAll("[data-fp-theme]").forEach(E=>{E.addEventListener("click",()=>{let y=E.getAttribute("data-fp-theme");m.fupanThemeFilter=m.fupanThemeFilter===y?null:y,le()})}),document.getElementById("fp-clear-theme")?.addEventListener("click",()=>{m.fupanThemeFilter=null,le()}),n.querySelectorAll("[data-fp-stock]").forEach(E=>{E.addEventListener("click",()=>{let y=E.getAttribute("data-fp-stock"),A=m.selectedFupanStock===y?null:y;m.selectedFupanStock=A,le(),A&&setTimeout(()=>{document.getElementById("fp-stock-drawer")?.scrollIntoView({behavior:"smooth",block:"nearest"})},40)})}),document.getElementById("fp-close-drawer")?.addEventListener("click",()=>{m.selectedFupanStock=null,le()}),document.getElementById("fp-open-kline")?.addEventListener("click",()=>{let E=(e.ladder_stocks||[]).find(y=>y.code===m.selectedFupanStock);E&&Nn(E.name,E.symbol||E.code)}),document.getElementById("fp-add-wl")?.addEventListener("click",async()=>{let E=(e.ladder_stocks||[]).find(A=>A.code===m.selectedFupanStock);if(!E||!await Jt())return;let y=qg(e,E.code,E.name);try{await Rn({code:E.symbol||E.code,name:E.name,sector:E.plate_name||E.theme_name||"",entryPlan:`${E.height===1?"\u9996\u677F":`${E.height}\u677F`}\u68AF\u961F\u89C2\u5BDF\uFF0C\u6838\u9A8C\u5206\u65F6\u627F\u63A5\u4E0E\u5C01\u5355\u8D28\u91CF`,stopLoss:"\u8DCC\u7834\u6628\u65E5\u6DA8\u505C\u6536\u76D8\u4EF7\u9632\u5B88",positionPlan:"\u5F85\u5B9A",status:"watching",note:String(y?.reason_text||E.limit_reason||"").slice(0,180)}),j(`\u5DF2\u5C06 ${E.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}});let b=document.getElementById("fp-reason-search");b&&b.addEventListener("input",E=>{m.fupanReasonQuery=E.target.value;let y=String(m.fupanReasonQuery||"").trim().toLowerCase(),A=Array.isArray(e.plate_reasons)?e.plate_reasons:[],P=A.map(L=>{if(!y)return L;let M=String(L.plate_name||"").toLowerCase().includes(y),Q=(L.stocks||[]).filter(H=>M||String(H.name||"").toLowerCase().includes(y)||String(H.code||"").toLowerCase().includes(y)||String(H.plate_tag||"").toLowerCase().includes(y)||String(H.reason_text||"").toLowerCase().includes(y));return{...L,stocks:Q}}).filter(L=>(L.stocks||[]).length>0),N=document.getElementById("fp-reasons-list");N&&(N.innerHTML=Kg(P,A.length>0,y),bs(N))}),document.getElementById("fp-reason-clear")?.addEventListener("click",()=>{m.fupanReasonQuery="",le()}),bs(n),m.tab==="fupan"&&m.fupanSub==="tianti"&&setTimeout(()=>Li("chart-height-fp","heightFp"),20)}function vs(n){return((Number(n)||0)/1e4).toFixed(2)}function td(n){let e=Number(n)||0,t=Math.abs(e),s=e<0?"-":"";return t>=1e8?`${s}${(t/1e8).toFixed(2)}\u4EBF`:t>=1e4?`${s}${(t/1e4).toFixed(2)}\u4E07`:`${s}${Math.round(t)}\u5143`}function nd(n,e){return n.map((t,s)=>{if(s<e-1)return null;let i=0;for(let r=s-e+1;r<=s;r+=1)i+=n[r].close;return Number((i/e).toFixed(2))})}function _I(n){if(!window.echarts)return;let e=document.getElementById("chart-lhb-kline");if(!e)return;let t=Array.isArray(n?.klines)?n.klines:[];if(!t.length)return;Qt("lhbKline");let s=window.echarts.init(e);m.charts.lhbKline=s;let i=K("--text-muted"),r=K("--border"),a=K("--up"),c=K("--down"),l=K("--warn"),u=K("--accent"),p=t.map(y=>y.date),g=new Map(p.map((y,A)=>[y,A])),_=t.map(y=>[y.open,y.close,y.low,y.high]),b=n.date||"",E=(n.lhb_history||[]).filter(y=>g.has(y.date)).map(y=>{let A=g.get(y.date),P=y.date===b;return{name:y.date,value:"\u699C",coord:[A,t[A].high],symbol:"circle",symbolSize:P?22:17,symbolOffset:[0,-12],itemStyle:{color:P?"#e11d48":"rgba(244, 63, 94, 0.85)",borderColor:P?"#fff":"rgba(255,255,255,0.6)",borderWidth:P?1.5:.8},label:{show:!0,color:"#fff",fontSize:P?10:9,fontWeight:700,formatter:"\u699C"}}});s.setOption({animation:!1,grid:{left:42,right:12,top:30,bottom:26},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:K("--surface-3"),borderColor:r,textStyle:{color:K("--text"),fontSize:11}},xAxis:{type:"category",data:p.map(y=>y.slice(5)),axisLabel:{color:i,fontSize:9},axisLine:{lineStyle:{color:r}}},yAxis:{scale:!0,axisLabel:{color:i,fontSize:9},splitLine:{lineStyle:{color:r,type:"dashed",opacity:.4}}},series:[{name:"\u65E5K",type:"candlestick",data:_,itemStyle:{color:a,color0:c,borderColor:a,borderColor0:c},markPoint:{data:E},markArea:b&&g.has(b)?{silent:!0,itemStyle:{color:"rgba(244, 63, 94, 0.12)"},data:[[{xAxis:g.get(b)},{xAxis:g.get(b)}]]}:void 0},{name:"MA5",type:"line",data:nd(t,5),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:l}},{name:"MA10",type:"line",data:nd(t,10),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:u}},{name:"MA20",type:"line",data:nd(t,20),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:"#a78bfa"}}]}),s.on("click",y=>{y.componentType==="markPoint"&&y.name&&ut(n.code,y.name)})}function za(){let n=document.getElementById("lhb-modal-body"),e=document.getElementById("lhb-modal-title"),t=document.getElementById("lhb-modal-code");if(!n)return;let{code:s,loading:i,data:r}=m.lhbModal;if(e&&(e.textContent=r?.name||s||"--"),t&&(t.textContent=r?.symbol||s||"--"),i){n.innerHTML='<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u62C9\u53D6 65 \u65E5 K \u7EBF\u4E0E\u5E2D\u4F4D\u660E\u7EC6...</p></div>';return}if(!r){n.innerHTML='<div class="fp-empty-card">\u6682\u672A\u83B7\u53D6\u5230\u8BE5\u80A1\u9F99\u864E\u699C\u8BE6\u60C5</div>';return}let a=r.active||{},c=Array.isArray(r.lhb_history)?r.lhb_history:[],l=c.findIndex(P=>P.date===r.date),u=l>=0&&l+1<c.length?c[l+1].date:"",p=l>0?c[l-1].date:"",g={inst:"lhb-cat-inst",north:"lhb-cat-north",youzi:"lhb-cat-youzi",foreign:"lhb-cat-foreign",quant:"lhb-cat-quant",retail:"lhb-cat-retail"},_=(P,N)=>!P||!P.length?'<div class="dim" style="padding:10px;font-size:12px;text-align:center">\u6682\u65E0\u5E2D\u4F4D\u660E\u7EC6</div>':P.map(L=>{let M=String(L.name||"").replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""),Q=N==="buy"?`<span class="up mono"><strong>${vs(L.buy_amt)}</strong></span>`:`<span class="down mono"><strong>${vs(L.sell_amt)}</strong></span>`,H=N==="buy"?L.sell_amt>0?`<span class="down mono">${vs(L.sell_amt)}</span>`:'<span class="dim mono">0.00</span>':L.buy_amt>0?`<span class="up mono">${vs(L.buy_amt)}</span>`:'<span class="dim mono">0.00</span>';return`
          <div class="lhb-seat-line">
            <div style="min-width:0;display:flex;align-items:center;gap:5px;flex-wrap:wrap">
              ${L.tag?`<span class="lhb-cat-badge ${g[L.category]||"lhb-cat-quant"}">${h(L.tag)}</span>`:""}
              <span style="line-height:1.3">${h(M)}</span>
            </div>
            <div class="lhb-seat-amounts">${Q}${H}</div>
          </div>`}).join(""),b=Number(a.change_pct||0),E=Number(r.net_total||0),y=m.lhbChartMode||"kline",A=String(r.up_reason||"").trim();n.innerHTML=`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
      <div style="display:flex;gap:5px">
        <button type="button" class="chip ${y==="kline"?"active":""}" data-lhb-cmode="kline">\u65E5K (65\u65E5)</button>
        <button type="button" class="chip ${y==="tline1"?"active":""}" data-lhb-cmode="tline1">\u5F53\u65E5\u5206\u65F6</button>
        <button type="button" class="chip ${y==="tline5"?"active":""}" data-lhb-cmode="tline5">5\u65E5\u5206\u65F6</button>
      </div>
      <span class="dim mono" style="font-size:10.5px">${y==="kline"?"\u524D\u590D\u6743 \xB7 \u7EA2\u300C\u699C\u300D\u53EF\u70B9":y==="tline1"?"\u817E\u8BAF\u5206\u949F + \u5747\u4EF7\u7EBF":"\u8D22\u8054\u793E 5 \u65E5\u5206\u65F6"}</span>
    </div>
    <div id="chart-lhb-kline" style="width:100%;height:205px"></div>

    <div class="lhb-date-nav">
      <div style="display:flex;align-items:center;gap:8px;font-size:13px">
        <span class="muted">\u6536\u76D8</span>
        <strong class="mono ${b>=0?"up":"down"}">${Number(a.close||0).toFixed(2)}</strong>
        <strong class="mono ${b>=0?"up":"down"}">${b>=0?"+":""}${b.toFixed(2)}%</strong>
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="lhb-date-older" ${u?"":"disabled"} style="padding:2px 8px" title="\u4E0A\u4E00\u4E0A\u699C\u65E5">\u25C0</button>
        <select id="lhb-date-select" class="select date-picker-select mono" style="padding:3px 6px;font-size:11px">
          ${c.map(P=>`<option value="${h(P.date)}" ${P.date===r.date?"selected":""}>${h(P.date)}${P.is_3day?" (3\u65E5)":""}</option>`).join("")}
        </select>
        <button type="button" class="btn btn-sm" id="lhb-date-newer" ${p?"":"disabled"} style="padding:2px 8px" title="\u4E0B\u4E00\u4E0A\u699C\u65E5">\u25B6</button>
      </div>
    </div>

    <div class="lhb-kpi-strip">
      <div><span class="muted">\u6D41\u901A\u5E02\u503C</span> <strong class="mono">${a.free_cap?td(a.free_cap):"--"}</strong></div>
      <div><span class="muted">\u6362\u624B\u7387</span> <strong class="mono">${a.turnover_pct?`${a.turnover_pct.toFixed(2)}%`:"--"}</strong></div>
      <div><span class="muted">\u4ECA\u65E5\u51C0\u4E70</span> <strong class="mono ${E>=0?"up":"down"}">${E>=0?"+":""}${td(E)}</strong></div>
      <div><span class="muted">\u6210\u4EA4\u989D</span> <strong class="mono">${a.accum_amount?td(a.accum_amount):"--"}</strong></div>
    </div>

    ${A?`<div class="lhb-reason-box"><strong>\u6838\u5FC3\u903B\u8F91\uFF1A</strong>${h(A)}</div>`:""}
    ${a.reason?`<div class="dim" style="font-size:11px;padding:0 2px">\u4E0A\u699C\u7406\u7531\uFF1A<span style="color:var(--text-muted)">${h(a.reason)}</span>\uFF08\u5171 ${c.length} \u6B21\u4E0A\u699C \xB7 \u53EF\u70B9 K \u7EBF\u4E0A\u7EA2\u300C\u699C\u300D\u5207\u6362\u65E5\u671F\uFF09</div>`:""}

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u4E70\u5165\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u4E70\u4E0B\u5356</span>
      </div>
      ${_(r.seats?.buy,"buy")}
      <div class="lhb-seat-footer">
        <span class="muted">\u4E70\u5165\u603B\u8BA1</span>
        <span class="up mono">${vs(r.buy_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u5356\u51FA\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u5356\u4E0B\u4E70</span>
      </div>
      ${_(r.seats?.sell,"sell")}
      <div class="lhb-seat-footer">
        <span class="muted">\u5356\u51FA\u603B\u8BA1</span>
        <span class="down mono">${vs(r.sell_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="drawer-actions" style="justify-content:flex-end">
      <button type="button" class="btn btn-sm" id="lhb-modal-kline">\u770B\u5B8C\u6574 K \u7EBF\u5206\u6790 \u2192</button>
      <button type="button" class="btn btn-primary btn-sm" id="lhb-modal-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
    </div>
  `,n.querySelectorAll("[data-lhb-cmode]").forEach(P=>{P.addEventListener("click",()=>{let N=P.getAttribute("data-lhb-cmode")||"kline";m.lhbChartMode=N,za()})}),document.getElementById("lhb-date-older")?.addEventListener("click",()=>{u&&ut(r.code,u)}),document.getElementById("lhb-date-newer")?.addEventListener("click",()=>{p&&ut(r.code,p)}),document.getElementById("lhb-date-select")?.addEventListener("change",P=>{P.target.value&&ut(r.code,P.target.value)}),document.getElementById("lhb-modal-kline")?.addEventListener("click",()=>{qa(),Nn(r.name,r.symbol)}),document.getElementById("lhb-modal-wl")?.addEventListener("click",async()=>{if(!await Jt())return;let P=[...new Set([...r.seats?.buy||[],...r.seats?.sell||[]].map(N=>N.tag).filter(Boolean))];try{await Rn({code:r.symbol||r.code,name:r.name,sector:P.length?`\u9F99\u864E\u699C:${P.slice(0,3).join("/")}`:"\u9F99\u864E\u699C",entryPlan:"\u6838\u9A8C\u6B21\u65E5\u6EA2\u4EF7\u4E0E\u673A\u6784/\u6E38\u8D44\u627F\u63A5\u529B\u5EA6",stopLoss:`\u8DCC\u7834\u9F99\u864E\u699C\u5F53\u65E5\u6536\u76D8\u4EF7 ${Number(a.close||0).toFixed(2)} \u5143\u9632\u5B88`,positionPlan:"\u5F85\u5B9A",status:"watching",note:String(A||a.reason||"").slice(0,180)}),j(`\u5DF2\u5C06 ${r.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}}),setTimeout(y==="kline"?()=>_I(r):()=>vI(r.code,y==="tline5"?5:1),30)}async function vI(n,e=1){let t=document.getElementById("chart-lhb-kline");if(!t||!window.echarts)return;let s=`${n}|${e}`,i=m.lhbTlineCache[s];if(!i){t.innerHTML=`<div class="muted" style="padding:70px 0;text-align:center;font-size:12px">\u6B63\u5728\u52A0\u8F7D${e===5?" 5 \u65E5":"\u5F53\u65E5"}\u5206\u65F6...</div>`;try{let y=await fetch(`/api/stock/tline?code=${encodeURIComponent(n)}&days=${e}`);i=await y.json(),y.ok&&i?.available&&(m.lhbTlineCache[s]=i)}catch{i=null}}let r=document.getElementById("chart-lhb-kline");if(!r||m.lhbChartMode==="kline")return;if(!i||!i.available||!Array.isArray(i.points)||!i.points.length){r.innerHTML=`<div class="muted" style="padding:70px 0;text-align:center;font-size:12px">\u6682\u65E0${e===5?" 5 \u65E5":"\u5F53\u65E5"}\u5206\u65F6\u6570\u636E</div>`;return}i.up_reason&&m.lhbModal.data&&!m.lhbModal.data.up_reason&&m.lhbModal.code===n&&(m.lhbModal.data.up_reason=i.up_reason),r.innerHTML="";let a={surface:K("--surface")||"#18181b",border:K("--border")||"#27272a",text:K("--text")||"#f4f4f5",muted:K("--text-muted")||"#a1a1aa",split:K("--border-subtle")||"rgba(255,255,255,0.06)"};Qt("lhbKline");let c=window.echarts.init(r);m.charts.lhbKline=c;let l=i.points.map(y=>y.time),u=i.points.map(y=>y.price),p=i.points.map(y=>y.av_px),g=i.points.map((y,A)=>{let P=A>0?i.points[A-1].price:i.preclose||y.price;return{value:y.vol,itemStyle:{color:y.price>=P?"rgba(244,63,94,0.6)":"rgba(16,185,129,0.6)"}}}),_=Number(i.preclose)||u[0]||0,b=u[u.length-1]??_,E=b>=_?"#f43f5e":"#10b981";c.setOption({animation:!1,tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:a.surface,borderColor:a.border,textStyle:{color:a.text,fontSize:11},formatter:y=>{let A=y?.[0];if(!A)return"";let P=A.dataIndex,N=i.points[P],L=_>0?((N.price-_)/_*100).toFixed(2):"0.00";return`<div style="font-family:monospace"><div>${h(N.time)}</div><div>\u4EF7\u683C\uFF1A<b>${N.price.toFixed(2)}</b> (${Number(L)>=0?"+":""}${L}%)</div><div>\u5747\u4EF7\uFF1A${N.av_px.toFixed(2)}</div></div>`}},axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:50,right:14,top:12,bottom:68},{left:50,right:14,top:"71%",bottom:22}],xAxis:[{type:"category",data:l,boundaryGap:!1,axisLine:{lineStyle:{color:a.border}},axisLabel:{show:!1},axisTick:{show:!1}},{type:"category",gridIndex:1,data:l,boundaryGap:!1,axisLine:{lineStyle:{color:a.border}},axisLabel:{color:a.muted,fontSize:9,interval:Math.max(0,Math.floor(l.length/4))},axisTick:{show:!1}}],yAxis:[{scale:!0,axisLabel:{color:a.muted,fontSize:10,formatter:y=>Number(y).toFixed(2)},splitLine:{lineStyle:{color:a.split}}},{gridIndex:1,axisLabel:{show:!1},axisLine:{show:!1},splitLine:{show:!1}}],series:[{name:"\u5206\u65F6",type:"line",data:u,symbol:"none",lineStyle:{color:E,width:1.8},areaStyle:{color:b>=_?"rgba(244,63,94,0.12)":"rgba(16,185,129,0.12)"},markLine:_>0?{symbol:"none",silent:!0,label:{color:a.muted,fontSize:9,formatter:`\u6628\u6536 ${_.toFixed(2)}`},lineStyle:{color:a.muted,type:"dashed",width:1},data:[{yAxis:_}]}:void 0},{name:"\u5747\u4EF7",type:"line",data:p,symbol:"none",lineStyle:{color:"#f59e0b",width:1.2,type:"dashed"}},{name:"\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:g,barMaxWidth:4}]})}async function ut(n,e="",t="kline"){let s=document.getElementById("lhb-detail-modal");if(!s)return;let i=String(n||"").replace(/^(sh|sz|bj)/i,"").trim();if(i){m.lhbChartMode=t||"kline",s.classList.remove("hidden"),m.lhbModal={code:i,date:e,data:m.lhbModal.code===i?m.lhbModal.data:null,loading:!0},za();try{let r=e?`?date=${encodeURIComponent(e)}`:"",a=await fetch(`/api/lhb/stock/${encodeURIComponent(i)}${r}`),c=await a.json();if(!a.ok)throw new Error(c.error||"\u52A0\u8F7D\u5931\u8D25");m.lhbModal={code:i,date:c.date,data:c,loading:!1},za()}catch(r){m.lhbModal={code:i,date:e,data:null,loading:!1},za(),j(r?.message||"\u83B7\u53D6\u5355\u80A1\u9F99\u864E\u699C\u8BE6\u60C5\u5931\u8D25",3e3)}}}function qa(){document.getElementById("lhb-detail-modal")?.classList.add("hidden"),Qt("lhbKline")}function sd(){let n=document.getElementById("plate-modal-title"),e=document.getElementById("plate-modal-sub"),t=document.getElementById("plate-modal-body");if(!t)return;let s=m.plateModal||{};if(n&&(n.textContent=s.name||s.code||"\u677F\u5757\u8BE6\u60C5"),e&&(e.textContent=s.data?.total?`\u6210\u5206\u80A1 ${s.data.total} \u53EA`:"\u8D22\u8054\u793E\u6210\u5206\u80A1"),s.loading){t.innerHTML='<div class="muted" style="padding:36px 0;text-align:center;font-size:13px">\u6B63\u5728\u52A0\u8F7D\u677F\u5757\u6210\u5206\u80A1\u4E0E\u4EBA\u6C14\u9F99\u5934...</div>';return}let i=s.data;if(!i||!i.available){t.innerHTML='<div class="fp-empty-card">\u6682\u65E0\u8BE5\u677F\u5757\u6210\u5206\u80A1\u6570\u636E\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5</div>';return}let r=Array.isArray(i.popular)&&i.popular.length?`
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
  `,t.querySelectorAll("[data-pm-tline]").forEach(a=>{a.addEventListener("click",()=>{let c=a.getAttribute("data-pm-tline");c&&(Di(),ut(c,"","tline1"))})}),t.querySelectorAll("[data-pm-kline]").forEach(a=>{a.addEventListener("click",()=>{let c=a.getAttribute("data-pm-kline")||"",l=a.getAttribute("data-pm-symbol")||"";Di(),Nn(c,l)})})}async function pd(n,e=""){let t=document.getElementById("plate-drill-modal");if(!(!t||!n)){t.classList.remove("hidden"),m.plateModal={code:n,name:e||n,data:null,loading:!0},sd();try{let s=await fetch(`/api/cls/plate/${encodeURIComponent(n)}?name=${encodeURIComponent(e||"")}`),i=await s.json();if(!s.ok)throw new Error(i.error||"\u52A0\u8F7D\u5931\u8D25");m.plateModal={code:n,name:e||i.plate_name||n,data:i,loading:!1},sd()}catch(s){m.plateModal={code:n,name:e||n,data:null,loading:!1},sd(),j(s?.message||"\u677F\u5757\u6210\u5206\u80A1\u52A0\u8F7D\u5931\u8D25",3e3)}}}function Di(){document.getElementById("plate-drill-modal")?.classList.add("hidden")}function Cg(n){let e=m.fupanla?.lhb?.items||[];if(!e.length||!m.lhbModal.code)return;let t=e.findIndex(i=>i.code===m.lhbModal.code),s=t<0?0:(t+n+e.length)%e.length;ut(e[s].code,m.fupanla?.lhb?.date||"")}function $g(n){let e=String(n??"").match(/(\d+)/);return e?Number(e[1]):0}function Li(n,e){if(!window.echarts||!m.snapshot)return;let t=document.getElementById(n);if(!t)return;let s=[...m.snapshot.history||[]].reverse();if(!s.length)return;Qt(e);let i=window.echarts.init(t);m.charts[e]=i;let r=K("--text-muted"),a=K("--border"),c=K("--up"),l=K("--accent"),u=s.map(b=>Number(b.zt_count)||0),p=u.filter(b=>b>0&&b<=300),g=p.length?Math.max(...p):120,_=Math.max(100,Math.ceil(g*1.25/20)*20);i.setOption({animation:!1,grid:{left:32,right:38,top:24,bottom:26},legend:{top:0,textStyle:{color:r,fontSize:10},data:["\u6700\u9AD8\u8FDE\u677F","\u6DA8\u505C\u5BB6\u6570"]},tooltip:{trigger:"axis",backgroundColor:K("--surface-3"),borderColor:a,textStyle:{color:K("--text"),fontSize:12},formatter:b=>{let E=b?.[0]?.dataIndex??0,y=s[E];if(!y)return"";let A=$g(y.max_height),P=Number(y.zt_count)||0,N=P>_?' <span style="color:#f59e0b">\uFF08\u4E0A\u6E38\u6781\u503C\uFF0C\u67F1\u9AD8\u5DF2\u622A\u9876\uFF09</span>':"";return`
          <div style="font-weight:700;margin-bottom:2px">${h(y.date)}</div>
          <div>\u6700\u9AD8\u8FDE\u677F\uFF1A<strong style="color:${c}">${A}\u677F</strong>${y.top_stock?`\uFF08${h(y.top_stock)}\uFF09`:""}</div>
          <div>\u6DA8\u505C\u5BB6\u6570\uFF1A<strong>${P}</strong> \u5BB6${N} \xB7 \u8DCC\u505C ${h(y.dt_count??0)} \u5BB6</div>
          <div>\u60C5\u7EEA\u5EA6\uFF1A${h(y.degree??"--")} \u5206\uFF08${h(y.status||"")}\uFF09</div>`}},xAxis:{type:"category",data:s.map(b=>String(b.date||"").slice(5)),axisLabel:{color:r,fontSize:10},axisLine:{lineStyle:{color:a}}},yAxis:[{type:"value",name:"\u677F",nameTextStyle:{color:r,fontSize:10},minInterval:1,axisLabel:{color:r,fontSize:10,formatter:"{value}"},splitLine:{lineStyle:{color:a,type:"dashed",opacity:.45}}},{type:"value",name:"\u5BB6",max:_,nameTextStyle:{color:r,fontSize:10},axisLabel:{color:r,fontSize:10},splitLine:{show:!1}}],series:[{name:"\u6DA8\u505C\u5BB6\u6570",type:"bar",yAxisIndex:1,barMaxWidth:12,data:u.map(b=>({value:Math.min(b,_),itemStyle:{color:b>_?"#f59e0b":l,opacity:b>_?.55:.3,borderRadius:[2,2,0,0]}}))},{name:"\u6700\u9AD8\u8FDE\u677F",type:"line",yAxisIndex:0,smooth:!1,symbol:"circle",symbolSize:6,lineStyle:{color:c,width:2.2},itemStyle:{color:c},label:{show:!0,position:"top",color:c,fontSize:9,formatter:b=>b.value>0?`${b.value}`:""},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(244, 63, 94, 0.22)"},{offset:1,color:"rgba(244, 63, 94, 0.02)"}])},data:s.map(b=>$g(b.max_height))}]}),i.on("click",b=>{let E=s[b.dataIndex];E&&E.date&&Pn(E.date)})}function Nn(n,e=""){let s=(Array.isArray(m.snapshot?.focus)?m.snapshot.focus:[]).find(i=>e&&i.code===e||n&&i.name===n);s?(m.selectedFocusCode=s.code,m.accountSub="focus",ws(),Is(),lt("account"),j(`\u5DF2\u5B9A\u4F4D ${s.name} \u65E5 K \u7EBF`)):(m.accountSub="focus",ws(),lt("account"),setTimeout(()=>{let i=document.getElementById("wl-code"),r=document.getElementById("wl-name");i&&e&&(i.value=e),r&&n&&(r.value=n)},60),j(`${n||e} \u6682\u672A\u542B K \u7EBF\u5FEB\u7167\uFF0C\u5DF2\u4E3A\u4F60\u9884\u586B\u81F3\u65B0\u589E\u89C2\u5BDF\u6C60\u8868\u5355`,3500))}function Yg(){if(!window.echarts||!m.snapshot)return;let n=K("--text-muted"),e=K("--border"),t=K("--up"),s=K("--down"),i=K("--warn"),r=document.getElementById("chart-history");if(r){Qt("history");let c=[...m.snapshot.history||[]].reverse(),l=window.echarts.init(r);m.charts.history=l,l.setOption({animation:!1,grid:{left:32,right:14,top:18,bottom:26},tooltip:{trigger:"axis",backgroundColor:K("--surface-3"),borderColor:e,textStyle:{color:K("--text"),fontSize:12}},xAxis:{type:"category",data:c.map(u=>String(u.date||"").slice(5)),axisLabel:{color:n,fontSize:10},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",min:0,max:100,axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{name:"\u60C5\u7EEA\u5EA6",type:"line",smooth:!0,symbolSize:5,data:c.map(u=>Number(u.degree)||0),lineStyle:{color:i,width:2},itemStyle:{color:i},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(245, 158, 11, 0.28)"},{offset:1,color:"rgba(245, 158, 11, 0.02)"}])},markLine:{silent:!0,symbol:"none",label:{show:!1},data:[{yAxis:80,lineStyle:{color:t,type:"dashed",width:1}},{yAxis:25,lineStyle:{color:s,type:"dashed",width:1}}]}}]}),l.on("click",u=>{let p=c[u.dataIndex];p&&p.date&&Pn(p.date)})}let a=document.getElementById("chart-dist");if(a){Qt("dist");let c=m.snapshot.mood?.distribution_bins||{},l=["\u8DCC\u505C","<-8","-8~-6","-6~-4","-4~-2","-2~0","\u5E73","0~2","2~4","4~6","6~8",">8","\u6DA8\u505C"],u=[c.down_num||0,c.down_10||0,c.down_8||0,c.down_6||0,c.down_4||0,c.down_2||0,c.flat_num||0,c.up_2||0,c.up_4||0,c.up_6||0,c.up_8||0,c.up_10||0,c.up_num||0],p=window.echarts.init(a);m.charts.dist=p,p.setOption({animation:!1,grid:{left:36,right:12,top:18,bottom:28},tooltip:{trigger:"axis",backgroundColor:K("--surface-3"),borderColor:e,textStyle:{color:K("--text"),fontSize:12}},xAxis:{type:"category",data:l,axisLabel:{color:n,fontSize:9,interval:0,rotate:28},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{type:"bar",data:u.map((g,_)=>({value:g,itemStyle:{color:_<6?s:_===6?n:t,borderRadius:[3,3,0,0]}}))}]})}}function bI(){let n=m.fupanla?.abnormal||m.snapshot?.dingpan_lite?.abnormal||null;if(!n||!n.available)return`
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
        ${t.map(i=>{let r=String(i.rule_short||""),a=r.includes("200")?200:100,c=Math.max(0,Number(i.deviation_pct)||0),l=Math.min(100,c/a*100),u=l>=90||i.is_triggered?"danger":l>=75?"warn":"",p=Number(i.required_change_pct),g=Number.isFinite(p)?`${p>=0?"+":""}${p.toFixed(2)}%`:"--",_=Number(i.trigger_price)>0?`${Number(i.trigger_price).toFixed(2)}\u5143`:"--";return`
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
                  \u89E6\u7EBF\u6DA8\u5E45\uFF1A<strong class="up mono">${g}</strong> \xB7 \u89E6\u7EBF\u4EF7\uFF1A<strong class="mono">${_}</strong>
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
      </div>`}function wI(){let e=(m.snapshot?.crowding||{}).monitor_tracks||{},t=m.snapshot?.strategy?.crowding_monitor_plan||null,s=e.sectors_ranked||[],i=e.space_dragons||[],r=e.trend_cores||[],a=e.broken_recovery||[],c=e.speculative_bonds||[],l=t&&t.headline?`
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
      </div>`:"";return l+u}function EI(n){let e=n.limitPct/100,t=Math.max(.01,Number(n.close)||10),s=Number(n.ret10)||0,i=Number(n.ret30)||0,r=t/(1+s/100),a=t/(1+i/100),c=[];for(let l=1;l<=3;l+=1){let u=t*Math.pow(1+e,l),p=(u/r-1)*100,g=(u/a-1)*100,_=100-p,b=200-g,E="safe",y="\u5B89\u5168\u57AB\u5145\u88D5";_<=0||b<=0?(E="danger",y="\u89E6\u53D1\u4E25\u91CD\u5F02\u52A8\u7EA2\u7EBF"):(_<15||b<25)&&(E="warn",y="\u903C\u8FD1\u7EA2\u7EBF\xB7\u9632\u4E3B\u52A8\u65AD\u677F"),c.push({n:l,simPx:u,simRet10:p,simRet30:g,safety10:_,safety30:b,level:E,label:y})}return c}function Ng(){return EI(m.calc).map(e=>`
    <div class="calc-card ${e.level}">
      <div class="item-top">
        <strong class="mono">+${e.n} \u677F</strong>
        <span class="mono ${e.level==="danger"?"up":e.level==="warn"?"warn":"down"}">${e.simPx.toFixed(2)}\u5143</span>
      </div>
      <div class="item-desc mono">10\u65E5 ${e.simRet10>=0?"+":""}${e.simRet10.toFixed(1)}% (\u4F59${e.safety10.toFixed(1)}%)</div>
      <div class="item-desc mono">30\u65E5 ${e.simRet30>=0?"+":""}${e.simRet30.toFixed(1)}% (\u4F59${e.safety30.toFixed(1)}%)</div>
      <div style="margin-top:6px"><span class="badge ${e.level==="danger"?"badge-up":e.level==="warn"?"badge-warn":"badge-down"}">${e.label}</span></div>
    </div>`).join("")}function II(n){let e=n.pro_counts||{};if(!m.user)return`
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
    </div>`:"";return s+i+r}function Yt(){let n=document.getElementById("tab-strategy");if(!n||!m.snapshot)return;let e=m.snapshot.strategy||{},t=e.conditional_execution_plan||null,s=e.adaptive_tactics_plan||null,i=e.abnormal_radar||[],r=e.iron_rules||[],a=e.action_timeline||e.checklist||[],c=e.scenarios||[],l=e.avoid_list||[];n.innerHTML=`
    ${bI()}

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

    ${wI()}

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
                <td>${Vg(u.risk_level,u.risk_text)}</td>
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
      <div id="calc-results" class="calc-results">${Ng()}</div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E09\u6218\u6CD5\u9884\u6848\u4F5C\u6218\u5BA4</div>
        <span class="badge ${m.proData?.vipUnlocked?"badge-up":m.proData?.unlocked?"badge-accent":"badge-neutral"}">
          ${m.proData?.vipUnlocked?"VIP \u5DF2\u89E3\u9501":m.proData?.unlocked?"\u6807\u51C6\u5DF2\u89E3\u9501":"\u6743\u9650\u5206\u5C42"}
        </span>
      </div>
      ${II(e)}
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
  `,n.querySelectorAll("[data-radar-idx]").forEach(u=>{u.addEventListener("click",()=>{let p=i[Number(u.getAttribute("data-radar-idx"))];p&&(m.calc={name:p.name,close:Number(p.latest_close)||10,ret10:Number(p.ret10)||0,ret30:Number(p.ret30)||0,limitPct:p.is_20cm?20:10},Yt(),j(`\u5DF2\u5C06 ${p.name} \u586B\u5165\u901F\u7B97\u5668`))})}),["calc-close","calc-ret10","calc-ret30","calc-limit"].forEach(u=>{let p=document.getElementById(u);p&&p.addEventListener("input",()=>{m.calc.close=Number(document.getElementById("calc-close")?.value)||0,m.calc.ret10=Number(document.getElementById("calc-ret10")?.value)||0,m.calc.ret30=Number(document.getElementById("calc-ret30")?.value)||0,m.calc.limitPct=Number(document.getElementById("calc-limit")?.value)||10;let g=document.getElementById("calc-results");g&&(g.innerHTML=Ng())})}),document.getElementById("pro-signin-btn")?.addEventListener("click",Es),document.getElementById("go-redeem-btn")?.addEventListener("click",()=>{m.accountSub="profile",ws(),Ts(),lt("account")}),n.querySelectorAll("[data-jump-name]").forEach(u=>{u.addEventListener("click",()=>Nn(u.getAttribute("data-jump-name"),u.getAttribute("data-jump-code")||""))}),n.querySelectorAll("[data-cep-add]").forEach(u=>{u.addEventListener("click",async()=>{let p=u.getAttribute("data-cep-add"),g=(t?.rows||[]).find(_=>_.code===p);if(g&&await Jt())try{await Rn({code:g.code,name:g.name,sector:g.plate_name||g.sector||"",entryPlan:g.trigger||g.action||"",stopLoss:g.invalid||"",positionPlan:t.position_summary||"\u5F85\u5B9A",status:"watching",note:`${g.marker||""} \xB7 ${g.action||""}`.slice(0,180)}),j(`\u5DF2\u5C06 ${g.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}})})}function Xg(n,e){return m.confirmDeleteKey===n?(clearTimeout(m.confirmDeleteTimer),m.confirmDeleteKey=null,!0):(m.confirmDeleteKey=n,clearTimeout(m.confirmDeleteTimer),e(),m.confirmDeleteTimer=setTimeout(()=>{m.confirmDeleteKey===n&&(m.confirmDeleteKey=null,e())},3e3),!1)}function TI(n){let e=document.getElementById("wl-edit-modal");!e||!n||(document.getElementById("wl-edit-title").textContent=`\u7F16\u8F91 \xB7 ${n.name} (${n.code})`,document.getElementById("wl-edit-id").value=n.id,document.getElementById("wl-edit-sector").value=n.sector||"",document.getElementById("wl-edit-pos").value=n.positionPlan||"",document.getElementById("wl-edit-status").value=n.status||"watching",document.getElementById("wl-edit-entry").value=n.entryPlan||"",document.getElementById("wl-edit-stop").value=n.stopLoss||"",document.getElementById("wl-edit-note").value=n.note||"",e.classList.remove("hidden"))}function $i(){document.getElementById("wl-edit-modal")?.classList.add("hidden")}function Zg(){return m.user?m.watchlist.length?m.watchlist.map(n=>{let e=ja[n.status]||ja.watching,t=m.confirmDeleteKey===`wl:${n.id}`;return`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong>${h(n.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${h(n.code)}</span>
              ${n.sector?`<span class="badge badge-neutral" style="margin-left:6px">${h(n.sector)}</span>`:""}
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <select class="select" style="width:auto;padding:3px 6px;font-size:11px" data-wl-status="${h(n.id)}">
                ${Object.entries(ja).map(([s,i])=>`<option value="${s}" ${n.status===s?"selected":""}>${i.label}</option>`).join("")}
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
      </div>`}function ey(){document.getElementById("wl-signin-btn")?.addEventListener("click",Es),document.querySelectorAll("[data-wl-edit]").forEach(n=>{n.addEventListener("click",()=>{let e=n.getAttribute("data-wl-edit"),t=m.watchlist.find(s=>s.id===e);t&&TI(t)})}),document.querySelectorAll("[data-wl-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-wl-del");if(e){if(!Xg(`wl:${e}`,fd)){j("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u79FB\u9664",2800);return}try{await wg(e),j("\u5DF2\u4ECE\u89C2\u5BDF\u6C60\u79FB\u9664")}catch{j("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})}),document.querySelectorAll("[data-wl-status]").forEach(n=>{n.addEventListener("change",async()=>{let e=n.getAttribute("data-wl-status");try{await Zu(e,{status:n.value}),j("\u72B6\u6001\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{j("\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}})})}function fd(){let n=document.getElementById("wl-list-container");n&&(n.innerHTML=Zg(),ey(),Ya())}function Is(){let n=document.getElementById("tab-focus");if(!n||!m.snapshot)return;let e=m.snapshot.focus||[],t=e.find(s=>s.code===m.selectedFocusCode)||e[0];n.innerHTML=`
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
              ${t.abnormal?Vg(t.abnormal.risk_level,t.abnormal.risk_text):""}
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
        <div id="wl-list-container">${Zg()}</div>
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
  `,n.querySelectorAll("[data-focus-code]").forEach(s=>{s.addEventListener("click",()=>{m.selectedFocusCode=s.getAttribute("data-focus-code"),Is(),Ya()})}),document.getElementById("quick-add-wl")?.addEventListener("click",async()=>{if(t&&await Jt())try{await Rn({code:t.code,name:t.name,sector:t.sector_label||t.sector||"",entryPlan:t.entry_rule||"",stopLoss:t.defense_rule||"",positionPlan:"\u5F85\u5B9A",status:"watching",note:`\u5F02\u52A8\u53C2\u8003\uFF1A${t.abnormal?.risk_text||"--"}`}),j(`\u5DF2\u5C06 ${t.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u6DFB\u52A0\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u4EE3\u7801\u683C\u5F0F\u6216\u767B\u5F55\u72B6\u6001",3500)}}),document.getElementById("wl-form")?.addEventListener("submit",async s=>{if(s.preventDefault(),!await Jt())return;let i=document.getElementById("wl-code").value.trim(),r=document.getElementById("wl-name").value.trim();if(!/^[a-zA-Z0-9.]+$/.test(i)){j("\u4EE3\u7801\u53EA\u80FD\u5305\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u5C0F\u6570\u70B9");return}try{await Rn({code:i,name:r,sector:document.getElementById("wl-sector").value,positionPlan:document.getElementById("wl-pos").value,entryPlan:document.getElementById("wl-entry").value,stopLoss:document.getElementById("wl-stop").value,note:document.getElementById("wl-note").value,status:"watching"}),s.target.reset(),j(`\u5DF2\u4FDD\u5B58 ${r} \u81F3\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),ey()}function Dg(n){let e=String(n||"").match(/([0-9]+(?:\.[0-9]{1,3})?)/);if(!e)return null;let t=Number(e[1]);return Number.isFinite(t)&&t>0?t:null}function Ya(){if(!window.echarts||!m.snapshot)return;let n=document.getElementById("chart-kline");if(!n)return;let e=m.snapshot.focus||[],t=e.find(M=>M.code===m.selectedFocusCode)||e[0];if(!t||!Array.isArray(t.candles)||!t.candles.length)return;Qt("kline");let s=window.echarts.init(n);m.charts.kline=s;let i=K("--text-muted"),r=K("--border"),a=K("--up"),c=K("--down"),l=K("--warn"),u=K("--accent"),p=t.candles.map(M=>String(M.time||"").slice(5)),g=t.candles.map(M=>[M.open,M.close,M.low,M.high]),_=t.candles.map(M=>({value:M.volume||0,itemStyle:{color:M.close>=M.open?a:c,opacity:.55}})),b=new Map((t.ema5||[]).map(M=>[M.time,M.value])),E=new Map((t.ema20||[]).map(M=>[M.time,M.value])),y=t.candles.map(M=>b.get(M.time)??null),A=t.candles.map(M=>E.get(M.time)??null),P=String(t.code||"").toLowerCase(),N=(m.watchlist||[]).find(M=>{let Q=String(M.code||"").toLowerCase();return Q&&(Q===P||P.endsWith(Q)||Q.endsWith(P))}),L=[];if(N){let M=Dg(N.entryPlan),Q=Dg(N.stopLoss),H=Number(t.latest_close)||0;M&&(!H||M>H*.4&&M<H*2.2)&&L.push({yAxis:M,name:"\u4E70\u5165\u53C2\u8003",lineStyle:{color:a,type:"dashed",width:1.5},label:{formatter:`\u4E70\u70B9 ${M}`,color:a,fontSize:10}}),Q&&(!H||Q>H*.4&&Q<H*2.2)&&L.push({yAxis:Q,name:"\u6B62\u635F\u53C2\u8003",lineStyle:{color:c,type:"dashed",width:1.5},label:{formatter:`\u6B62\u635F ${Q}`,color:c,fontSize:10}})}s.setOption({animation:!1,legend:{top:0,textStyle:{color:i,fontSize:11},data:["K\u7EBF","EMA5","EMA20"]},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:K("--surface-3"),borderColor:r,textStyle:{color:K("--text"),fontSize:11}},axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:42,right:12,top:28,height:"58%"},{left:42,right:12,top:"74%",height:"18%"}],xAxis:[{type:"category",data:p,axisLabel:{show:!1},axisLine:{lineStyle:{color:r}}},{type:"category",gridIndex:1,data:p,axisLabel:{color:i,fontSize:10},axisLine:{lineStyle:{color:r}}}],yAxis:[{scale:!0,axisLabel:{color:i,fontSize:10},splitLine:{lineStyle:{color:r,type:"dashed",opacity:.4}}},{scale:!0,gridIndex:1,splitNumber:2,axisLabel:{show:!1},splitLine:{show:!1}}],dataZoom:[{type:"inside",xAxisIndex:[0,1],start:20,end:100}],series:[{name:"K\u7EBF",type:"candlestick",data:g,itemStyle:{color:a,color0:c,borderColor:a,borderColor0:c},markLine:L.length?{silent:!0,symbol:"none",data:L}:void 0},{name:"EMA5",type:"line",data:y,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:l}},{name:"EMA20",type:"line",data:A,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:u}},{name:"\u6210\u4EA4\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:_}]})}function ty(){return m.user?m.notes.length?m.notes.map(n=>{let e=id[n.discipline]||id.followed,t=m.confirmDeleteKey===`note:${n.id}`;return`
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
      </div>`}function ny(){document.getElementById("notes-signin-btn")?.addEventListener("click",Es),document.querySelectorAll("[data-note-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-note-del");if(e){if(!Xg(`note:${e}`,sy)){j("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u5220\u9664\u7B14\u8BB0",2800);return}try{await Ig(e),j("\u590D\u76D8\u8BB0\u5F55\u5DF2\u5220\u9664")}catch{j("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})})}function sy(){let n=document.getElementById("notes-list-container");n&&(n.innerHTML=ty(),ny())}function Ts(){let n=document.getElementById("tab-notes");if(!n)return;let e=m.snapshot?.meta||{},t=e.report_date||new Date().toISOString().slice(0,10),s=Ni[m.profile?.tier||"free"]||Ni.free,i=m.profile?.expiresAt?m.profile.expiresAt.slice(0,10):"\u957F\u671F\u4F53\u9A8C",r=m.accountSub==="profile",a=`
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
            \u57FA\u51C6\uFF1A<span class="mono">${h(e.report_date||"--")}</span> \u2192 <span class="mono">${h(e.target_date||"--")}</span> \xB7 \u6765\u6E90\uFF1A${Mg(m.snapshot?.source)}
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
        <div class="panel-header">
          <div class="panel-title">\u5199\u76D8\u540E\u590D\u76D8\u4E0E\u7EAA\u5F8B\u6253\u5361</div>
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
      <div id="notes-list-container">${ty()}</div>
    </div>`;n.innerHTML=r?a:c,document.getElementById("acct-signin-btn")?.addEventListener("click",Es),document.getElementById("logout-btn")?.addEventListener("click",async()=>{await mg(),j("\u5DF2\u9000\u51FA\u767B\u5F55")}),document.getElementById("export-json-btn")?.addEventListener("click",()=>{if(!m.watchlist.length&&!m.notes.length){j("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let l={exportedAt:new Date().toISOString(),account:m.user?.email||"",reportDate:e.report_date||"",watchlist:m.watchlist,notes:m.notes};Lg(`\u91CF\u5316\u7EC8\u7AEF\u5907\u4EFD_${e.report_date||"latest"}.json`,JSON.stringify(l,null,2),"application/json;charset=utf-8"),j("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD\u6587\u4EF6")}),document.getElementById("export-md-btn")?.addEventListener("click",()=>{if(!m.watchlist.length&&!m.notes.length){j("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let l=[`# \u91CF\u5316\u6295\u7814\u4E2A\u4EBA\u590D\u76D8\u5907\u4EFD\uFF08${e.report_date||""}\uFF09`,"",`> \u5BFC\u51FA\u65F6\u95F4\uFF1A${new Date().toLocaleString("zh-CN")}`,"",`## \u4E00\u3001\u4E2A\u4EBA\u89C2\u5BDF\u6C60\uFF08${m.watchlist.length} \u53EA\uFF09`,"",...m.watchlist.map(u=>`- **${u.name} (${u.code})** [${(ja[u.status]||{}).label||u.status}] \u677F\u5757\uFF1A${u.sector||"--"} | \u4ED3\u4F4D\uFF1A${u.positionPlan||"--"}
  - \u4E70\u5165\u89E6\u53D1\uFF1A${u.entryPlan||"--"}
  - \u786C\u6027\u6B62\u635F\uFF1A${u.stopLoss||"--"}
  - \u5907\u6CE8\uFF1A${u.note||"--"}`),"",`## \u4E8C\u3001\u6BCF\u65E5\u590D\u76D8\u7B14\u8BB0\uFF08${m.notes.length} \u7BC7\uFF09`,"",...m.notes.map(u=>`### ${u.tradeDate} \xB7 ${u.title}\uFF08${(id[u.discipline]||{}).label||u.discipline} \xB7 \u60C5\u7EEA ${u.moodScore}\u5206\uFF09

${u.content}
`)];Lg(`\u91CF\u5316\u590D\u76D8\u5F52\u6863_${e.report_date||"latest"}.md`,l.join(`
`),"text/markdown;charset=utf-8"),j("\u5DF2\u5BFC\u51FA Markdown \u590D\u76D8\u5F52\u6863")}),document.getElementById("history-date-select")?.addEventListener("change",l=>{Pn(l.target.value)}),n.querySelectorAll("[data-jump-name]").forEach(l=>{l.addEventListener("click",()=>Nn(l.getAttribute("data-jump-name")))}),document.getElementById("refresh-snapshot-btn")?.addEventListener("click",async l=>{let u=l.currentTarget;u.disabled=!0,u.textContent="\u68C0\u67E5\u4E2D...";try{let p=await fetch("/api/snapshot/refresh",{method:"POST"}),g=await p.json();if(!p.ok){j(g.error||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25",3500);return}m.lhbRangeData=null,await Promise.all([cd(),Fi(!0)]),Cn(),j(g.updated?`\u5DF2\u540C\u6B65\u6700\u65B0\u6570\u636E\uFF1A${g.reportDate}\uFF08${g.updatedAt||""}\uFF09`:`\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u6570\u636E\uFF1A${g.reportDate}\uFF08${g.updatedAt||""}\uFF09`,3500)}catch{j("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}finally{u.disabled=!1,u.textContent="\u68C0\u67E5\u6700\u65B0\u6570\u636E"}}),document.getElementById("note-mood")?.addEventListener("input",l=>{let u=document.getElementById("note-mood-val");u&&(u.textContent=l.target.value)}),document.getElementById("redeem-form")?.addEventListener("submit",async l=>{if(l.preventDefault(),!await Jt())return;let u=document.getElementById("redeem-input").value.trim();try{let p={"Content-Type":"application/json",...await Xu()},g=await fetch("/api/redeem",{method:"POST",headers:p,body:JSON.stringify({code:u})}),_=await g.json();if(!g.ok){j(_.error||"\u5151\u6362\u5931\u8D25",3500);return}m.profile=_.profile,j(`\u5151\u6362\u6210\u529F\uFF01\u5F53\u524D\u7B49\u7EA7\uFF1A${Ni[_.profile.tier]?.label||_.profile.tier}`,3500),await zg()}catch{j("\u7F51\u7EDC\u5F02\u5E38\uFF0C\u5151\u6362\u5931\u8D25",3500)}}),document.getElementById("note-form")?.addEventListener("submit",async l=>{if(l.preventDefault(),!!await Jt())try{await Eg({tradeDate:document.getElementById("note-date").value,discipline:document.getElementById("note-disc").value,title:document.getElementById("note-title").value,moodScore:Number(document.getElementById("note-mood").value),content:document.getElementById("note-content").value}),l.target.reset(),document.getElementById("note-date").value=t,document.getElementById("note-mood").value="60",document.getElementById("note-mood-val").textContent="60",j("\u590D\u76D8\u7B14\u8BB0\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{j("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),ny()}function Lg(n,e,t){let s=new Blob([e],{type:t}),i=URL.createObjectURL(s),r=document.createElement("a");r.href=i,r.download=n,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(i),1e3)}function Xa(){m.tab==="intraday"&&m.intradaySub==="sectors"&&m.sectorRadar?.available&&dd(),m.tab==="fupan"&&m.fupanSub==="tianti"&&Li("chart-height-fp","heightFp"),m.tab==="fupan"&&m.fupanSub==="mood"&&(Yg(),Li("chart-height-notes","heightNotes")),m.tab==="account"&&m.accountSub==="focus"&&Ya()}function lt(n){m.tab=n,document.querySelectorAll(".tab-panel").forEach(e=>e.classList.add("hidden")),document.getElementById(`tab-${n}`)?.classList.remove("hidden"),document.querySelectorAll("[data-tab]").forEach(e=>{e.classList.toggle("active",e.getAttribute("data-tab")===n)}),n==="intraday"?(Le(),m.intradaySub==="sectors"&&!m.sectorRadar&&!m.sectorRadarLoading?$n():m.intradaySub==="abnormal"&&Yt()):n==="fupan"?le():n==="news"?De():n==="account"&&(ws(),m.accountSub==="focus"?Is():Ts()),setTimeout(Xa,40)}function AI(){let n=new Map,e=(r,a,c,l,u={})=>{let p=String(r||"").trim(),g=String(a||"").trim();if(!p&&!g)return;let _=p||g;n.has(_)||n.set(_,{name:p||g,code:g,sector:c||"",tags:new Set,radar:null,hasKline:!1});let b=n.get(_);!b.code&&g&&(b.code=g),!b.sector&&c&&(b.sector=c),l&&b.tags.add(l),u.radar&&(b.radar=u.radar),u.hasKline&&(b.hasKline=!0)},t=m.snapshot||{},s=m.fupanla||{};(t.focus||[]).forEach(r=>e(r.name,r.code,r.sector_label||r.sector,"\u542BK\u7EBF",{hasKline:!0})),(s.ladder_stocks||t.mood?.tianti_stocks||[]).forEach(r=>e(r.name,r.symbol||r.code,r.plate_name||r.theme_name||r.sector,`${r.height||1}\u677F\u68AF\u961F`)),(s.drawdown?.items||[]).forEach(r=>e(r.name,r.symbol||r.code,r.plate,`\u56DE\u64A4${r.max_drawdown_pct}%`)),(s.lhb?.items||[]).forEach(r=>e(r.name,r.symbol||r.code,"",r.net_amt>=0?"\u9F99\u864E\u51C0\u4E70":"\u9F99\u864E\u51C0\u5356")),(t.strategy?.abnormal_radar||[]).forEach(r=>e(r.name,r.code,r.sector,r.risk_level==="danger"?"\u5F02\u52A8\u5371\u9669":r.risk_level==="warning"?"\u5F02\u52A8\u8B66\u6212":"\u5F02\u52A8\u96F7\u8FBE",{radar:r})),(t.strategy?.conditional_execution_plan?.rows||[]).forEach(r=>e(r.name,r.code,r.plate_name||r.sector,r.marker?`\u6267\u884C:${r.marker}`:"\u6761\u4EF6\u8BA1\u5212"));let i=t.crowding?.monitor_tracks||{};return(i.space_dragons||[]).forEach(r=>e(r.name,r.code,r.sector,"\u7A7A\u95F4\u9F99")),(i.trend_cores||[]).forEach(r=>e(r.name,r.code,r.sector,"\u5BB9\u91CF\u4E2D\u519B")),(i.broken_recovery||[]).forEach(r=>e(r.name,r.code,r.sector,"\u65AD\u677F\u6838\u5FC3")),(m.watchlist||[]).forEach(r=>e(r.name,r.code,r.sector,"\u6211\u7684\u89C2\u5BDF\u6C60")),[...n.values()].map(r=>({...r,tags:[...r.tags]}))}function iy(n=""){let e=document.getElementById("search-results");if(!e)return;let t=String(n||"").trim().toLowerCase(),s=AI(),i=t?s.filter(r=>r.name.toLowerCase().includes(t)||r.code.toLowerCase().includes(t)||r.sector.toLowerCase().includes(t)||r.tags.some(a=>a.toLowerCase().includes(t))):s.slice(0,12);if(!i.length){e.innerHTML=`<div class="muted" style="padding:14px;text-align:center;font-size:12px">\u672A\u627E\u5230\u5339\u914D\u300C${h(n)}\u300D\u7684\u6807\u7684</div>`;return}e.innerHTML=i.slice(0,24).map((r,a)=>`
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
    </div>`).join(""),e.querySelectorAll("[data-sr-kline]").forEach(r=>{r.addEventListener("click",()=>{let a=i[Number(r.getAttribute("data-sr-kline"))];Oi(),a&&Nn(a.name,a.code)})}),e.querySelectorAll("[data-sr-calc]").forEach(r=>{r.addEventListener("click",()=>{let a=i[Number(r.getAttribute("data-sr-calc"))];if(Oi(),a?.radar){let c=a.radar;m.calc={name:c.name,close:Number(c.latest_close)||10,ret10:Number(c.ret10)||0,ret30:Number(c.ret30)||0,limitPct:c.is_20cm?20:10},Yt(),m.intradaySub="abnormal",lt("intraday"),j(`\u5DF2\u5C06 ${c.name} \u586B\u5165\u901F\u7B97\u5668`)}})})}function Og(){let n=document.getElementById("search-modal"),e=document.getElementById("search-input");!n||!e||(n.classList.remove("hidden"),e.value="",iy(""),setTimeout(()=>e.focus(),40))}function Oi(){document.getElementById("search-modal")?.classList.add("hidden")}async function SI(){Ag(m.theme),"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{}),document.getElementById("theme-toggle")?.addEventListener("click",()=>{Ag(m.theme==="dark"?"light":"dark")}),document.getElementById("search-open-btn")?.addEventListener("click",Og),document.getElementById("search-close-btn")?.addEventListener("click",Oi),document.getElementById("search-modal")?.addEventListener("click",a=>{a.target.id==="search-modal"&&Oi()}),document.getElementById("search-input")?.addEventListener("input",a=>{iy(a.target.value)}),document.getElementById("wl-edit-close-btn")?.addEventListener("click",$i),document.getElementById("wl-edit-cancel-btn")?.addEventListener("click",$i),document.getElementById("wl-edit-modal")?.addEventListener("click",a=>{a.target.id==="wl-edit-modal"&&$i()}),document.getElementById("wl-edit-form")?.addEventListener("submit",async a=>{a.preventDefault();let c=document.getElementById("wl-edit-id").value;if(c)try{await Zu(c,{sector:document.getElementById("wl-edit-sector").value,positionPlan:document.getElementById("wl-edit-pos").value,status:document.getElementById("wl-edit-status").value,entryPlan:document.getElementById("wl-edit-entry").value,stopLoss:document.getElementById("wl-edit-stop").value,note:document.getElementById("wl-edit-note").value}),$i(),j("\u89C2\u5BDF\u6C60\u9884\u6848\u5DF2\u66F4\u65B0\u5E76\u540C\u6B65\u4E91\u7AEF")}catch{j("\u4FDD\u5B58\u4FEE\u6539\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),document.getElementById("back-to-latest-btn")?.addEventListener("click",jg),document.getElementById("lhb-modal-close")?.addEventListener("click",qa),document.getElementById("lhb-modal-prev")?.addEventListener("click",()=>Cg(-1)),document.getElementById("lhb-modal-next")?.addEventListener("click",()=>Cg(1)),document.getElementById("lhb-detail-modal")?.addEventListener("click",a=>{a.target.id==="lhb-detail-modal"&&qa()}),document.getElementById("plate-modal-close")?.addEventListener("click",Di),document.getElementById("plate-drill-modal")?.addEventListener("click",a=>{a.target.id==="plate-drill-modal"&&Di()}),document.addEventListener("keydown",a=>{(a.metaKey||a.ctrlKey)&&a.key.toLowerCase()==="k"?(a.preventDefault(),Og()):a.key==="Escape"&&(Oi(),$i(),qa(),Di())}),document.getElementById("auth-btn")?.addEventListener("click",async()=>{m.user?(m.accountSub="profile",lt("account")):await Es()}),document.querySelectorAll("[data-tab]").forEach(a=>{a.addEventListener("click",()=>lt(a.getAttribute("data-tab")))}),window.addEventListener("resize",()=>{Object.values(m.charts).forEach(a=>{try{a.resize()}catch{}})}),gg(async a=>{m.user=a||null,tI(m.user),rd(),await zg(),m.tab==="account"&&m.accountSub==="focus"&&fd()});let n=xg(Fg),e=xg(Ug),t=!1;(n||e)&&(e&&(m.fupanla=e),n&&(m.latestSnapshot=n,Ka(n,!1)),document.getElementById("loading-view")?.classList.add("hidden"),Cn(),lt("intraday"),t=!0);let s=$n().catch(()=>{}),i=cd().then(()=>{t?m.activeHistoryDate||(Yt(),Is(),Ts(),m.tab==="intraday"&&Le(),m.tab==="fupan"&&le(),m.tab==="news"&&De(),Xa()):(document.getElementById("loading-view")?.classList.add("hidden"),Cn(),lt("intraday"),t=!0)}).catch(a=>{if(!t){let c=document.getElementById("loading-view");c&&(c.innerHTML=`<p class="up">\u52A0\u8F7D\u884C\u60C5\u5FEB\u7167\u5931\u8D25\uFF1A${h(a?.message||"\u8BF7\u7A0D\u540E\u5237\u65B0")}</p>`)}}),r=Fi().then(()=>{m.fupanla&&(t?m.activeHistoryDate||(m.tab==="intraday"?Le():m.tab==="fupan"&&document.activeElement?.id!=="fp-reason-search"?le():m.tab==="news"&&m.newsSub==="live"&&document.activeElement?.id!=="cls-feed-search"&&De()):(document.getElementById("loading-view")?.classList.add("hidden"),Cn(),lt("intraday"),t=!0))}).catch(()=>{});t||await Promise.race([i,r,s]),gI()}window.addEventListener("DOMContentLoaded",SI);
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
