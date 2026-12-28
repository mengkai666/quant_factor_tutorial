var Ih=()=>{};var Ah=function(n){let e=[],t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},o_=function(n){let e=[],t=0,s=0;for(;t<n.length;){let r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){let i=n[t++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){let i=n[t++],o=n[t++],c=n[t++],l=((r&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{let i=n[t++],o=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|o&63)}}return e.join("")},Sh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){let i=n[r],o=r+1<n.length,c=o?n[r+1]:0,l=r+2<n.length,u=l?n[r+2]:0,h=i>>2,y=(i&3)<<4|c>>4,m=(c&15)<<2|u>>6,v=u&63;l||(v=64,o||(m=64)),s.push(t[h],t[y],t[m],t[v])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(Ah(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):o_(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){let i=t[n.charAt(r++)],c=r<n.length?t[n.charAt(r)]:0;++r;let u=r<n.length?t[n.charAt(r)]:64;++r;let y=r<n.length?t[n.charAt(r)]:64;if(++r,i==null||c==null||u==null||y==null)throw new Ra;let m=i<<2|c>>4;if(s.push(m),u!==64){let v=c<<4&240|u>>2;if(s.push(v),y!==64){let w=u<<6&192|y;s.push(w)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Ra=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},a_=function(n){let e=Ah(n);return Sh.encodeByteArray(e,!0)},ka=function(n){return a_(n).replace(/\./g,"")},xh=function(n){try{return Sh.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function c_(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var l_=()=>c_().__FIREBASE_DEFAULTS__,u_=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},d_=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&xh(n[1]);return e&&JSON.parse(e)},h_=()=>{try{return Ih()||l_()||u_()||d_()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}};var Pa=()=>{var n;return(n=h_())===null||n===void 0?void 0:n.config};var ui=class{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,s)=>{t?this.reject(t):this.resolve(s),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,s))}}};function Ch(){try{return typeof indexedDB=="object"}catch{return!1}}function Rh(){return new Promise((n,e)=>{try{let t=!0,s="validate-browser-context-for-indexeddb-analytics-module",r=self.indexedDB.open(s);r.onsuccess=()=>{r.result.close(),t||self.indexedDB.deleteDatabase(s),n(!0)},r.onupgradeneeded=()=>{t=!1},r.onerror=()=>{var i;e(((i=r.error)===null||i===void 0?void 0:i.message)||"")}}catch(t){e(t)}})}var f_="FirebaseError",Xt=class n extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=f_,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Us.prototype.create)}},Us=class{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){let s=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?p_(i,s):"Error",c=`${this.serviceName}: ${o} (${r}).`;return new Xt(r,c,s)}};function p_(n,e){return n.replace(m_,(t,s)=>{let r=e[s];return r!=null?String(r):`<${s}?>`})}var m_=/\{\$([^}]+)}/g;function di(n,e){if(n===e)return!0;let t=Object.keys(n),s=Object.keys(e);for(let r of t){if(!s.includes(r))return!1;let i=n[r],o=e[r];if(Th(i)&&Th(o)){if(!di(i,o))return!1}else if(i!==o)return!1}for(let r of s)if(!t.includes(r))return!1;return!0}function Th(n){return n!==null&&typeof n=="object"}var x0=14400*1e3;var en=class{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Zt="[DEFAULT]";var Na=class{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){let t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){let s=new ui;if(this.instancesDeferred.set(t,s),this.isInitialized(t)||this.shouldAutoInitialize())try{let r=this.getOrInitializeService({instanceIdentifier:t});r&&s.resolve(r)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){var t;let s=this.normalizeInstanceIdentifier(e?.identifier),r=(t=e?.optional)!==null&&t!==void 0?t:!1;if(this.isInitialized(s)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:s})}catch(i){if(r)return null;throw i}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(y_(e))try{this.getOrInitializeService({instanceIdentifier:Zt})}catch{}for(let[t,s]of this.instancesDeferred.entries()){let r=this.normalizeInstanceIdentifier(t);try{let i=this.getOrInitializeService({instanceIdentifier:r});s.resolve(i)}catch{}}}}clearInstance(e=Zt){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){let e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Zt){return this.instances.has(e)}getOptions(e=Zt){return this.instancesOptions.get(e)||{}}initialize(e={}){let{options:t={}}=e,s=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(s))throw Error(`${this.name}(${s}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);let r=this.getOrInitializeService({instanceIdentifier:s,options:t});for(let[i,o]of this.instancesDeferred.entries()){let c=this.normalizeInstanceIdentifier(i);s===c&&o.resolve(r)}return r}onInit(e,t){var s;let r=this.normalizeInstanceIdentifier(t),i=(s=this.onInitCallbacks.get(r))!==null&&s!==void 0?s:new Set;i.add(e),this.onInitCallbacks.set(r,i);let o=this.instances.get(r);return o&&e(o,r),()=>{i.delete(e)}}invokeOnInitCallbacks(e,t){let s=this.onInitCallbacks.get(t);if(s)for(let r of s)try{r(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let s=this.instances.get(e);if(!s&&this.component&&(s=this.component.instanceFactory(this.container,{instanceIdentifier:g_(e),options:t}),this.instances.set(e,s),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(s,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,s)}catch{}return s||null}normalizeInstanceIdentifier(e=Zt){return this.component?this.component.multipleInstances?e:Zt:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}};function g_(n){return n===Zt?void 0:n}function y_(n){return n.instantiationMode==="EAGER"}var hi=class{constructor(e){this.name=e,this.providers=new Map}addComponent(e){let t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);let t=new Na(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}};var __=[],ce;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ce||(ce={}));var v_={debug:ce.DEBUG,verbose:ce.VERBOSE,info:ce.INFO,warn:ce.WARN,error:ce.ERROR,silent:ce.SILENT},b_=ce.INFO,w_={[ce.DEBUG]:"log",[ce.VERBOSE]:"log",[ce.INFO]:"info",[ce.WARN]:"warn",[ce.ERROR]:"error"},E_=(n,e,...t)=>{if(e<n.logLevel)return;let s=new Date().toISOString(),r=w_[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},fi=class{constructor(e){this.name=e,this._logLevel=b_,this._logHandler=E_,this._userLogHandler=null,__.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ce))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?v_[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ce.DEBUG,...e),this._logHandler(this,ce.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ce.VERBOSE,...e),this._logHandler(this,ce.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ce.INFO,...e),this._logHandler(this,ce.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ce.WARN,...e),this._logHandler(this,ce.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ce.ERROR,...e),this._logHandler(this,ce.ERROR,...e)}};var I_=(n,e)=>e.some(t=>n instanceof t),kh,Ph;function T_(){return kh||(kh=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function A_(){return Ph||(Ph=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}var Nh=new WeakMap,Oa=new WeakMap,Dh=new WeakMap,Da=new WeakMap,La=new WeakMap;function S_(n){let e=new Promise((t,s)=>{let r=()=>{n.removeEventListener("success",i),n.removeEventListener("error",o)},i=()=>{t(Ze(n.result)),r()},o=()=>{s(n.error),r()};n.addEventListener("success",i),n.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&Nh.set(t,n)}).catch(()=>{}),La.set(e,n),e}function x_(n){if(Oa.has(n))return;let e=new Promise((t,s)=>{let r=()=>{n.removeEventListener("complete",i),n.removeEventListener("error",o),n.removeEventListener("abort",o)},i=()=>{t(),r()},o=()=>{s(n.error||new DOMException("AbortError","AbortError")),r()};n.addEventListener("complete",i),n.addEventListener("error",o),n.addEventListener("abort",o)});Oa.set(n,e)}var $a={get(n,e,t){if(n instanceof IDBTransaction){if(e==="done")return Oa.get(n);if(e==="objectStoreNames")return n.objectStoreNames||Dh.get(n);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return Ze(n[e])},set(n,e,t){return n[e]=t,!0},has(n,e){return n instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in n}};function Oh(n){$a=n($a)}function C_(n){return n===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){let s=n.call(pi(this),e,...t);return Dh.set(s,e.sort?e.sort():[e]),Ze(s)}:A_().includes(n)?function(...e){return n.apply(pi(this),e),Ze(Nh.get(this))}:function(...e){return Ze(n.apply(pi(this),e))}}function R_(n){return typeof n=="function"?C_(n):(n instanceof IDBTransaction&&x_(n),I_(n,T_())?new Proxy(n,$a):n)}function Ze(n){if(n instanceof IDBRequest)return S_(n);if(Da.has(n))return Da.get(n);let e=R_(n);return e!==n&&(Da.set(n,e),La.set(e,n)),e}var pi=n=>La.get(n);function Lh(n,e,{blocked:t,upgrade:s,blocking:r,terminated:i}={}){let o=indexedDB.open(n,e),c=Ze(o);return s&&o.addEventListener("upgradeneeded",l=>{s(Ze(o.result),l.oldVersion,l.newVersion,Ze(o.transaction),l)}),t&&o.addEventListener("blocked",l=>t(l.oldVersion,l.newVersion,l)),c.then(l=>{i&&l.addEventListener("close",()=>i()),r&&l.addEventListener("versionchange",u=>r(u.oldVersion,u.newVersion,u))}).catch(()=>{}),c}var k_=["get","getKey","getAll","getAllKeys","count"],P_=["put","add","delete","clear"],Va=new Map;function $h(n,e){if(!(n instanceof IDBDatabase&&!(e in n)&&typeof e=="string"))return;if(Va.get(e))return Va.get(e);let t=e.replace(/FromIndex$/,""),s=e!==t,r=P_.includes(t);if(!(t in(s?IDBIndex:IDBObjectStore).prototype)||!(r||k_.includes(t)))return;let i=async function(o,...c){let l=this.transaction(o,r?"readwrite":"readonly"),u=l.store;return s&&(u=u.index(c.shift())),(await Promise.all([u[t](...c),r&&l.done]))[0]};return Va.set(e,i),i}Oh(n=>({...n,get:(e,t,s)=>$h(e,t)||n.get(e,t,s),has:(e,t)=>!!$h(e,t)||n.has(e,t)}));var Fa=class{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(N_(t)){let s=t.getImmediate();return`${s.library}/${s.version}`}else return null}).filter(t=>t).join(" ")}};function N_(n){let e=n.getComponent();return e?.type==="VERSION"}var Ba="@firebase/app",Vh="0.13.2";var ht=new fi("@firebase/app"),D_="@firebase/app-compat",O_="@firebase/analytics-compat",$_="@firebase/analytics",L_="@firebase/app-check-compat",V_="@firebase/app-check",M_="@firebase/auth",F_="@firebase/auth-compat",B_="@firebase/database",U_="@firebase/data-connect",j_="@firebase/database-compat",z_="@firebase/functions",q_="@firebase/functions-compat",H_="@firebase/installations",W_="@firebase/installations-compat",G_="@firebase/messaging",K_="@firebase/messaging-compat",Q_="@firebase/performance",J_="@firebase/performance-compat",Y_="@firebase/remote-config",X_="@firebase/remote-config-compat",Z_="@firebase/storage",ev="@firebase/storage-compat",tv="@firebase/firestore",nv="@firebase/ai",sv="@firebase/firestore-compat",rv="firebase",iv="11.10.0";var Ua="[DEFAULT]",ov={[Ba]:"fire-core",[D_]:"fire-core-compat",[$_]:"fire-analytics",[O_]:"fire-analytics-compat",[V_]:"fire-app-check",[L_]:"fire-app-check-compat",[M_]:"fire-auth",[F_]:"fire-auth-compat",[B_]:"fire-rtdb",[U_]:"fire-data-connect",[j_]:"fire-rtdb-compat",[z_]:"fire-fn",[q_]:"fire-fn-compat",[H_]:"fire-iid",[W_]:"fire-iid-compat",[G_]:"fire-fcm",[K_]:"fire-fcm-compat",[Q_]:"fire-perf",[J_]:"fire-perf-compat",[Y_]:"fire-rc",[X_]:"fire-rc-compat",[Z_]:"fire-gcs",[ev]:"fire-gcs-compat",[tv]:"fire-fst",[sv]:"fire-fst-compat",[nv]:"fire-vertex","fire-js":"fire-js",[rv]:"fire-js-all"};var mi=new Map,av=new Map,ja=new Map;function Mh(n,e){try{n.container.addComponent(e)}catch(t){ht.debug(`Component ${e.name} failed to register with FirebaseApp ${n.name}`,t)}}function kt(n){let e=n.name;if(ja.has(e))return ht.debug(`There were multiple attempts to register component ${e}.`),!1;ja.set(e,n);for(let t of mi.values())Mh(t,n);for(let t of av.values())Mh(t,n);return!0}function zs(n,e){let t=n.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),n.container.getProvider(e)}function Ve(n){return n==null?!1:n.settings!==void 0}var cv={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Rt=new Us("app","Firebase",cv);var za=class{constructor(e,t,s){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},t),this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=s,this.container.addComponent(new en("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Rt.create("app-deleted",{appName:this._name})}};var Pt=iv;function Wa(n,e={}){let t=n;typeof e!="object"&&(e={name:e});let s=Object.assign({name:Ua,automaticDataCollectionEnabled:!0},e),r=s.name;if(typeof r!="string"||!r)throw Rt.create("bad-app-name",{appName:String(r)});if(t||(t=Pa()),!t)throw Rt.create("no-options");let i=mi.get(r);if(i){if(di(t,i.options)&&di(s,i.config))return i;throw Rt.create("duplicate-app",{appName:r})}let o=new hi(r);for(let l of ja.values())o.addComponent(l);let c=new za(t,s,o);return mi.set(r,c),c}function gi(n=Ua){let e=mi.get(n);if(!e&&n===Ua&&Pa())return Wa();if(!e)throw Rt.create("no-app",{appName:n});return e}function Ge(n,e,t){var s;let r=(s=ov[n])!==null&&s!==void 0?s:n;t&&(r+=`-${t}`);let i=r.match(/\s|\//),o=e.match(/\s|\//);if(i||o){let c=[`Unable to register library "${r}" with version "${e}":`];i&&c.push(`library name "${r}" contains illegal characters (whitespace or "/")`),i&&o&&c.push("and"),o&&c.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ht.warn(c.join(" "));return}kt(new en(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}var lv="firebase-heartbeat-database",uv=1,js="firebase-heartbeat-store",Ma=null;function jh(){return Ma||(Ma=Lh(lv,uv,{upgrade:(n,e)=>{switch(e){case 0:try{n.createObjectStore(js)}catch(t){console.warn(t)}}}}).catch(n=>{throw Rt.create("idb-open",{originalErrorMessage:n.message})})),Ma}async function dv(n){try{let t=(await jh()).transaction(js),s=await t.objectStore(js).get(zh(n));return await t.done,s}catch(e){if(e instanceof Xt)ht.warn(e.message);else{let t=Rt.create("idb-get",{originalErrorMessage:e?.message});ht.warn(t.message)}}}async function Fh(n,e){try{let s=(await jh()).transaction(js,"readwrite");await s.objectStore(js).put(e,zh(n)),await s.done}catch(t){if(t instanceof Xt)ht.warn(t.message);else{let s=Rt.create("idb-set",{originalErrorMessage:t?.message});ht.warn(s.message)}}}function zh(n){return`${n.name}!${n.options.appId}`}var hv=1024,fv=30,qa=class{constructor(e){this.container=e,this._heartbeatsCache=null;let t=this.container.getProvider("app").getImmediate();this._storage=new Ha(t),this._heartbeatsCachePromise=this._storage.read().then(s=>(this._heartbeatsCache=s,s))}async triggerHeartbeat(){var e,t;try{let r=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Bh();if(((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((t=this._heartbeatsCache)===null||t===void 0?void 0:t.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:r}),this._heartbeatsCache.heartbeats.length>fv){let o=mv(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(s){ht.warn(s)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";let t=Bh(),{heartbeatsToSend:s,unsentEntries:r}=pv(this._heartbeatsCache.heartbeats),i=ka(JSON.stringify({version:2,heartbeats:s}));return this._heartbeatsCache.lastSentHeartbeatDate=t,r.length>0?(this._heartbeatsCache.heartbeats=r,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(t){return ht.warn(t),""}}};function Bh(){return new Date().toISOString().substring(0,10)}function pv(n,e=hv){let t=[],s=n.slice();for(let r of n){let i=t.find(o=>o.agent===r.agent);if(i){if(i.dates.push(r.date),Uh(t)>e){i.dates.pop();break}}else if(t.push({agent:r.agent,dates:[r.date]}),Uh(t)>e){t.pop();break}s=s.slice(1)}return{heartbeatsToSend:t,unsentEntries:s}}var Ha=class{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Ch()?Rh().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){let t=await dv(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var t;if(await this._canUseIndexedDBPromise){let r=await this.read();return Fh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var t;if(await this._canUseIndexedDBPromise){let r=await this.read();return Fh(this.app,{lastSentHeartbeatDate:(t=e.lastSentHeartbeatDate)!==null&&t!==void 0?t:r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}};function Uh(n){return ka(JSON.stringify({version:2,heartbeats:n})).length}function mv(n){if(n.length===0)return-1;let e=0,t=n[0].date;for(let s=1;s<n.length;s++)n[s].date<t&&(t=n[s].date,e=s);return e}function gv(n){kt(new en("platform-logger",e=>new Fa(e),"PRIVATE")),kt(new en("heartbeat",e=>new qa(e),"PRIVATE")),Ge(Ba,Vh,n),Ge(Ba,Vh,"esm2017"),Ge("fire-js","")}gv("");var yv="firebase",_v="11.10.0";Ge(yv,_v,"app");var qh=()=>{};var vv=function(n){let e=[],t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},bv=function(n){let e=[],t=0,s=0;for(;t<n.length;){let r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){let i=n[t++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){let i=n[t++],o=n[t++],c=n[t++],l=((r&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{let i=n[t++],o=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|o&63)}}return e.join("")},wv={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){let i=n[r],o=r+1<n.length,c=o?n[r+1]:0,l=r+2<n.length,u=l?n[r+2]:0,h=i>>2,y=(i&3)<<4|c>>4,m=(c&15)<<2|u>>6,v=u&63;l||(v=64,o||(m=64)),s.push(t[h],t[y],t[m],t[v])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(vv(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):bv(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){let i=t[n.charAt(r++)],c=r<n.length?t[n.charAt(r)]:0;++r;let u=r<n.length?t[n.charAt(r)]:64;++r;let y=r<n.length?t[n.charAt(r)]:64;if(++r,i==null||c==null||u==null||y==null)throw new Ka;let m=i<<2|c>>4;if(s.push(m),u!==64){let v=c<<4&240|u>>2;if(s.push(v),y!==64){let w=u<<6&192|y;s.push(w)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Ka=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}};var Ja=function(n){try{return wv.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function Ev(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var Iv=()=>Ev().__FIREBASE_DEFAULTS__,Tv=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Av=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Ja(n[1]);return e&&JSON.parse(e)},Gh=()=>{try{return qh()||Iv()||Tv()||Av()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Kh=n=>{var e,t;return(t=(e=Gh())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]};var Ya=n=>{var e;return(e=Gh())===null||e===void 0?void 0:e[`_${n}`]};function Hs(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Qh(n){return(await fetch(n,{credentials:"include"})).ok}var qs={};function Sv(){let n={prod:[],emulator:[]};for(let e of Object.keys(qs))qs[e]?n.emulator.push(e):n.prod.push(e);return n}function xv(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var Hh=!1;function Jh(n,e){if(typeof window>"u"||typeof document>"u"||!Hs(window.location.host)||qs[n]===e||qs[n]||Hh)return;qs[n]=e;function t(m){return`__firebase__banner__${m}`}let s="__firebase__banner",i=Sv().prod.length>0;function o(){let m=document.getElementById(s);m&&m.remove()}function c(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function l(m,v){m.setAttribute("width","24"),m.setAttribute("id",v),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function u(){let m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{Hh=!0,o()},m}function h(m,v){m.setAttribute("id",v),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function y(){let m=xv(s),v=t("text"),w=document.getElementById(v)||document.createElement("span"),A=t("learnmore"),T=document.getElementById(A)||document.createElement("a"),k=t("preprendIcon"),O=document.getElementById(k)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){let V=m.element;c(V),h(T,A);let F=u();l(O,k),V.append(O,w,T,F),document.body.appendChild(V)}i?(w.innerText="Preview backend disconnected.",O.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(O.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,w.innerText="Preview backend running in this workspace."),w.setAttribute("id",v)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",y):y()}function Ce(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Yh(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ce())}function Xh(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Zh(){let n=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof n=="object"&&n.id!==void 0}function ef(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function tf(){let n=Ce();return n.indexOf("MSIE ")>=0||n.indexOf("Trident/")>=0}var Cv="FirebaseError",tn=class n extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=Cv,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,nn.prototype.create)}},nn=class{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){let s=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?Rv(i,s):"Error",c=`${this.serviceName}: ${o} (${r}).`;return new tn(r,c,s)}};function Rv(n,e){return n.replace(kv,(t,s)=>{let r=e[s];return r!=null?String(r):`<${s}?>`})}var kv=/\{\$([^}]+)}/g;function nf(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}function Ws(n,e){if(n===e)return!0;let t=Object.keys(n),s=Object.keys(e);for(let r of t){if(!s.includes(r))return!1;let i=n[r],o=e[r];if(Wh(i)&&Wh(o)){if(!Ws(i,o))return!1}else if(i!==o)return!1}for(let r of s)if(!t.includes(r))return!1;return!0}function Wh(n){return n!==null&&typeof n=="object"}function Mn(n){let e=[];for(let[t,s]of Object.entries(n))Array.isArray(s)?s.forEach(r=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(r))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(s));return e.length?"&"+e.join("&"):""}function Fn(n){let e={};return n.replace(/^\?/,"").split("&").forEach(s=>{if(s){let[r,i]=s.split("=");e[decodeURIComponent(r)]=decodeURIComponent(i)}}),e}function Bn(n){let e=n.indexOf("?");if(!e)return"";let t=n.indexOf("#",e);return n.substring(e,t>0?t:void 0)}function sf(n,e){let t=new Qa(n,e);return t.subscribe.bind(t)}var Qa=class{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(s=>{this.error(s)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,s){let r;if(e===void 0&&t===void 0&&s===void 0)throw new Error("Missing Observer.");Pv(e,["next","error","complete"])?r=e:r={next:e,error:t,complete:s},r.next===void 0&&(r.next=Ga),r.error===void 0&&(r.error=Ga),r.complete===void 0&&(r.complete=Ga);let i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?r.error(this.finalError):r.complete()}catch{}}),this.observers.push(r),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(s){typeof console<"u"&&console.error&&console.error(s)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}};function Pv(n,e){if(typeof n!="object"||n===null)return!1;for(let t of e)if(t in n&&typeof n[t]=="function")return!0;return!1}function Ga(){}var Y0=14400*1e3;function et(n){return n&&n._delegate?n._delegate:n}var Nv=[],ie;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(ie||(ie={}));var Dv={debug:ie.DEBUG,verbose:ie.VERBOSE,info:ie.INFO,warn:ie.WARN,error:ie.ERROR,silent:ie.SILENT},Ov=ie.INFO,$v={[ie.DEBUG]:"log",[ie.VERBOSE]:"log",[ie.INFO]:"info",[ie.WARN]:"warn",[ie.ERROR]:"error"},Lv=(n,e,...t)=>{if(e<n.logLevel)return;let s=new Date().toISOString(),r=$v[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},yi=class{constructor(e){this.name=e,this._logLevel=Ov,this._logHandler=Lv,this._userLogHandler=null,Nv.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ie))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Dv[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ie.DEBUG,...e),this._logHandler(this,ie.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ie.VERBOSE,...e),this._logHandler(this,ie.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ie.INFO,...e),this._logHandler(this,ie.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ie.WARN,...e),this._logHandler(this,ie.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ie.ERROR,...e),this._logHandler(this,ie.ERROR,...e)}};function _i(n,e){var t={};for(var s in n)Object.prototype.hasOwnProperty.call(n,s)&&e.indexOf(s)<0&&(t[s]=n[s]);if(n!=null&&typeof Object.getOwnPropertySymbols=="function")for(var r=0,s=Object.getOwnPropertySymbols(n);r<s.length;r++)e.indexOf(s[r])<0&&Object.prototype.propertyIsEnumerable.call(n,s[r])&&(t[s[r]]=n[s[r]]);return t}var Gs=class{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};function If(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}var Tf=If,Af=new nn("auth","Firebase",If());var Ai=new yi("@firebase/auth");function Vv(n,...e){Ai.logLevel<=ie.WARN&&Ai.warn(`Auth (${Pt}): ${n}`,...e)}function bi(n,...e){Ai.logLevel<=ie.ERROR&&Ai.error(`Auth (${Pt}): ${n}`,...e)}function Ue(n,...e){throw Ec(n,...e)}function Ke(n,...e){return Ec(n,...e)}function wc(n,e,t){let s=Object.assign(Object.assign({},Tf()),{[e]:t});return new nn("auth","Firebase",s).create(e,{appName:n.name})}function sn(n){return wc(n,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Mv(n,e,t){let s=t;if(!(e instanceof s))throw s.name!==e.constructor.name&&Ue(n,"argument-error"),wc(n,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Ec(n,...e){if(typeof n!="string"){let t=e[0],s=[...e.slice(1)];return s[0]&&(s[0].appName=n.name),n._errorFactory.create(t,...s)}return Af.create(n,...e)}function z(n,e,...t){if(!n)throw Ec(e,...t)}function tt(n){let e="INTERNAL ASSERTION FAILED: "+n;throw bi(e),new Error(e)}function pt(n,e){n||tt(e)}function sc(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.href)||""}function Fv(){return rf()==="http:"||rf()==="https:"}function rf(){var n;return typeof self<"u"&&((n=self.location)===null||n===void 0?void 0:n.protocol)||null}function Bv(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(Fv()||Zh()||"connection"in navigator)?navigator.onLine:!0}function Uv(){if(typeof navigator>"u")return null;let n=navigator;return n.languages&&n.languages[0]||n.language||null}var rn=class{constructor(e,t){this.shortDelay=e,this.longDelay=t,pt(t>e,"Short delay should be less than long delay!"),this.isMobile=Yh()||ef()}get(){return Bv()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}};function Ic(n,e){pt(n.emulator,"Emulator should always be set here");let{url:t}=n.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}var Si=class{static initialize(e,t,s){this.fetchImpl=e,t&&(this.headersImpl=t),s&&(this.responseImpl=s)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;tt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;tt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;tt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}};var jv={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};var zv=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],qv=new rn(3e4,6e4);function ve(n,e){return n.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:n.tenantId}):e}async function Re(n,e,t,s,r={}){return Sf(n,r,async()=>{let i={},o={};s&&(e==="GET"?o=s:i={body:JSON.stringify(s)});let c=Mn(Object.assign({key:n.config.apiKey},o)).slice(1),l=await n._getAdditionalHeaders();l["Content-Type"]="application/json",n.languageCode&&(l["X-Firebase-Locale"]=n.languageCode);let u=Object.assign({method:e,headers:l},i);return Xh()||(u.referrerPolicy="no-referrer"),n.emulatorConfig&&Hs(n.emulatorConfig.host)&&(u.credentials="include"),Si.fetch()(await xf(n,n.config.apiHost,t,c),u)})}async function Sf(n,e,t){n._canInitEmulator=!1;let s=Object.assign(Object.assign({},jv),e);try{let r=new rc(n),i=await Promise.race([t(),r.promise]);r.clearNetworkTimeout();let o=await i.json();if("needConfirmation"in o)throw Qs(n,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{let c=i.ok?o.errorMessage:o.error.message,[l,u]=c.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Qs(n,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw Qs(n,"email-already-in-use",o);if(l==="USER_DISABLED")throw Qs(n,"user-disabled",o);let h=s[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw wc(n,h,u);Ue(n,h)}}catch(r){if(r instanceof tn)throw r;Ue(n,"network-request-failed",{message:String(r)})}}async function dn(n,e,t,s,r={}){let i=await Re(n,e,t,s,r);return"mfaPendingCredential"in i&&Ue(n,"multi-factor-auth-required",{_serverResponse:i}),i}async function xf(n,e,t,s){let r=`${e}${t}?${s}`,i=n,o=i.config.emulator?Ic(n.config,r):`${n.config.apiScheme}://${r}`;return zv.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function Hv(n){switch(n){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var rc=class{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,s)=>{this.timer=setTimeout(()=>s(Ke(this.auth,"network-request-failed")),qv.get())})}};function Qs(n,e,t){let s={appName:n.name};t.email&&(s.email=t.email),t.phoneNumber&&(s.phoneNumber=t.phoneNumber);let r=Ke(n,e,s);return r.customData._tokenResponse=t,r}function of(n){return n!==void 0&&n.enterprise!==void 0}var xi=class{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(let t of this.recaptchaEnforcementState)if(t.provider&&t.provider===e)return Hv(t.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}};async function Cf(n,e){return Re(n,"GET","/v2/recaptchaConfig",ve(n,e))}async function Wv(n,e){return Re(n,"POST","/v1/accounts:delete",e)}async function Ci(n,e){return Re(n,"POST","/v1/accounts:lookup",e)}function Js(n){if(n)try{let e=new Date(Number(n));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function Rf(n,e=!1){let t=et(n),s=await t.getIdToken(e),r=Tc(s);z(r&&r.exp&&r.auth_time&&r.iat,t.auth,"internal-error");let i=typeof r.firebase=="object"?r.firebase:void 0,o=i?.sign_in_provider;return{claims:r,token:s,authTime:Js(Xa(r.auth_time)),issuedAtTime:Js(Xa(r.iat)),expirationTime:Js(Xa(r.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function Xa(n){return Number(n)*1e3}function Tc(n){let[e,t,s]=n.split(".");if(e===void 0||t===void 0||s===void 0)return bi("JWT malformed, contained fewer than 3 sections"),null;try{let r=Ja(t);return r?JSON.parse(r):(bi("Failed to decode base64 JWT payload"),null)}catch(r){return bi("Caught error parsing JWT payload as JSON",r?.toString()),null}}function af(n){let e=Tc(n);return z(e,"internal-error"),z(typeof e.exp<"u","internal-error"),z(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}async function er(n,e,t=!1){if(t)return e;try{return await e}catch(s){throw s instanceof tn&&Gv(s)&&n.auth.currentUser===n&&await n.auth.signOut(),s}}function Gv({code:n}){return n==="auth/user-disabled"||n==="auth/user-token-expired"}var ic=class{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var t;if(e){let s=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),s}else{this.errorBackoff=3e4;let r=((t=this.user.stsTokenManager.expirationTime)!==null&&t!==void 0?t:0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;let t=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},t)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){e?.code==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}};var tr=class{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Js(this.lastLoginAt),this.creationTime=Js(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}};async function Ri(n){var e;let t=n.auth,s=await n.getIdToken(),r=await er(n,Ci(t,{idToken:s}));z(r?.users.length,t,"internal-error");let i=r.users[0];n._notifyReloadListener(i);let o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Pf(i.providerUserInfo):[],c=Kv(n.providerData,o),l=n.isAnonymous,u=!(n.email&&i.passwordHash)&&!c?.length,h=l?u:!1,y={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:c,metadata:new tr(i.createdAt,i.lastLoginAt),isAnonymous:h};Object.assign(n,y)}async function kf(n){let e=et(n);await Ri(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function Kv(n,e){return[...n.filter(s=>!e.some(r=>r.providerId===s.providerId)),...e]}function Pf(n){return n.map(e=>{var{providerId:t}=e,s=_i(e,["providerId"]);return{providerId:t,uid:s.rawId||"",displayName:s.displayName||null,email:s.email||null,phoneNumber:s.phoneNumber||null,photoURL:s.photoUrl||null}})}async function Qv(n,e){let t=await Sf(n,{},async()=>{let s=Mn({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:r,apiKey:i}=n.config,o=await xf(n,r,"/v1/token",`key=${i}`),c=await n._getAdditionalHeaders();c["Content-Type"]="application/x-www-form-urlencoded";let l={method:"POST",headers:c,body:s};return n.emulatorConfig&&Hs(n.emulatorConfig.host)&&(l.credentials="include"),Si.fetch()(o,l)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function Jv(n,e){return Re(n,"POST","/v2/accounts:revokeToken",ve(n,e))}var Ys=class n{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){z(e.idToken,"internal-error"),z(typeof e.idToken<"u","internal-error"),z(typeof e.refreshToken<"u","internal-error");let t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):af(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){z(e.length!==0,"internal-error");let t=af(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(z(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){let{accessToken:s,refreshToken:r,expiresIn:i}=await Qv(e,t);this.updateTokensAndExpiration(s,r,Number(i))}updateTokensAndExpiration(e,t,s){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+s*1e3}static fromJSON(e,t){let{refreshToken:s,accessToken:r,expirationTime:i}=t,o=new n;return s&&(z(typeof s=="string","internal-error",{appName:e}),o.refreshToken=s),r&&(z(typeof r=="string","internal-error",{appName:e}),o.accessToken=r),i&&(z(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new n,this.toJSON())}_performRefresh(){return tt("not implemented")}};function Nt(n,e){z(typeof n=="string"||typeof n>"u","internal-error",{appName:e})}var Dt=class n{constructor(e){var{uid:t,auth:s,stsTokenManager:r}=e,i=_i(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new ic(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=t,this.auth=s,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new tr(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){let t=await er(this,this.stsTokenManager.getToken(this.auth,e));return z(t,this.auth,"internal-error"),this.accessToken!==t&&(this.accessToken=t,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),t}getIdTokenResult(e){return Rf(this,e)}reload(){return kf(this)}_assign(e){this!==e&&(z(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>Object.assign({},t)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){let t=new n(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return t.metadata._copy(this.metadata),t}_onReload(e){z(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let s=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),s=!0),t&&await Ri(this),await this.auth._persistUserIfCurrent(this),s&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ve(this.auth.app))return Promise.reject(sn(this.auth));let e=await this.getIdToken();return await er(this,Wv(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){var s,r,i,o,c,l,u,h;let y=(s=t.displayName)!==null&&s!==void 0?s:void 0,m=(r=t.email)!==null&&r!==void 0?r:void 0,v=(i=t.phoneNumber)!==null&&i!==void 0?i:void 0,w=(o=t.photoURL)!==null&&o!==void 0?o:void 0,A=(c=t.tenantId)!==null&&c!==void 0?c:void 0,T=(l=t._redirectEventId)!==null&&l!==void 0?l:void 0,k=(u=t.createdAt)!==null&&u!==void 0?u:void 0,O=(h=t.lastLoginAt)!==null&&h!==void 0?h:void 0,{uid:V,emailVerified:F,isAnonymous:K,providerData:W,stsTokenManager:S}=t;z(V&&S,e,"internal-error");let b=Ys.fromJSON(this.name,S);z(typeof V=="string",e,"internal-error"),Nt(y,e.name),Nt(m,e.name),z(typeof F=="boolean",e,"internal-error"),z(typeof K=="boolean",e,"internal-error"),Nt(v,e.name),Nt(w,e.name),Nt(A,e.name),Nt(T,e.name),Nt(k,e.name),Nt(O,e.name);let E=new n({uid:V,auth:e,email:m,emailVerified:F,displayName:y,isAnonymous:K,photoURL:w,phoneNumber:v,tenantId:A,stsTokenManager:b,createdAt:k,lastLoginAt:O});return W&&Array.isArray(W)&&(E.providerData=W.map(x=>Object.assign({},x))),T&&(E._redirectEventId=T),E}static async _fromIdTokenResponse(e,t,s=!1){let r=new Ys;r.updateFromServerResponse(t);let i=new n({uid:t.localId,auth:e,stsTokenManager:r,isAnonymous:s});return await Ri(i),i}static async _fromGetAccountInfoResponse(e,t,s){let r=t.users[0];z(r.localId!==void 0,"internal-error");let i=r.providerUserInfo!==void 0?Pf(r.providerUserInfo):[],o=!(r.email&&r.passwordHash)&&!i?.length,c=new Ys;c.updateFromIdToken(s);let l=new n({uid:r.localId,auth:e,stsTokenManager:c,isAnonymous:o}),u={uid:r.localId,displayName:r.displayName||null,photoURL:r.photoUrl||null,email:r.email||null,emailVerified:r.emailVerified||!1,phoneNumber:r.phoneNumber||null,tenantId:r.tenantId||null,providerData:i,metadata:new tr(r.createdAt,r.lastLoginAt),isAnonymous:!(r.email&&r.passwordHash)&&!i?.length};return Object.assign(l,u),l}};var cf=new Map;function ft(n){pt(n instanceof Function,"Expected a class definition");let e=cf.get(n);return e?(pt(e instanceof n,"Instance stored in cache mismatched with class"),e):(e=new n,cf.set(n,e),e)}var ki=class{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){let t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}};ki.type="NONE";var oc=ki;function wi(n,e,t){return`firebase:${n}:${e}:${t}`}var Pi=class n{constructor(e,t,s){this.persistence=e,this.auth=t,this.userKey=s;let{config:r,name:i}=this.auth;this.fullUserKey=wi(this.userKey,r.apiKey,i),this.fullPersistenceKey=wi("persistence",r.apiKey,i),this.boundEventHandler=t._onStorageEvent.bind(t),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){let e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){let t=await Ci(this.auth,{idToken:e}).catch(()=>{});return t?Dt._fromGetAccountInfoResponse(this.auth,t,e):null}return Dt._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;let t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,t,s="authUser"){if(!t.length)return new n(ft(oc),e,s);let r=(await Promise.all(t.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u),i=r[0]||ft(oc),o=wi(s,e.config.apiKey,e.name),c=null;for(let u of t)try{let h=await u._get(o);if(h){let y;if(typeof h=="string"){let m=await Ci(e,{idToken:h}).catch(()=>{});if(!m)break;y=await Dt._fromGetAccountInfoResponse(e,m,h)}else y=Dt._fromJSON(e,h);u!==i&&(c=y),i=u;break}}catch{}let l=r.filter(u=>u._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new n(i,e,s):(i=l[0],c&&await i._set(o,c.toJSON()),await Promise.all(t.map(async u=>{if(u!==i)try{await u._remove(o)}catch{}})),new n(i,e,s))}};function lf(n){let e=n.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if($f(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Nf(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Vf(e))return"Blackberry";if(Mf(e))return"Webos";if(Df(e))return"Safari";if((e.includes("chrome/")||Of(e))&&!e.includes("edge/"))return"Chrome";if(Lf(e))return"Android";{let t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,s=n.match(t);if(s?.length===2)return s[1]}return"Other"}function Nf(n=Ce()){return/firefox\//i.test(n)}function Df(n=Ce()){let e=n.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Of(n=Ce()){return/crios\//i.test(n)}function $f(n=Ce()){return/iemobile/i.test(n)}function Lf(n=Ce()){return/android/i.test(n)}function Vf(n=Ce()){return/blackberry/i.test(n)}function Mf(n=Ce()){return/webos/i.test(n)}function Ac(n=Ce()){return/iphone|ipad|ipod/i.test(n)||/macintosh/i.test(n)&&/mobile/i.test(n)}function Yv(n=Ce()){var e;return Ac(n)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function Xv(){return tf()&&document.documentMode===10}function Ff(n=Ce()){return Ac(n)||Lf(n)||Mf(n)||Vf(n)||/windows phone/i.test(n)||$f(n)}function Bf(n,e=[]){let t;switch(n){case"Browser":t=lf(Ce());break;case"Worker":t=`${lf(Ce())}-${n}`;break;default:t=n}let s=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Pt}/${s}`}var ac=class{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){let s=i=>new Promise((o,c)=>{try{let l=e(i);o(l)}catch(l){c(l)}});s.onAbort=t,this.queue.push(s);let r=this.queue.length-1;return()=>{this.queue[r]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;let t=[];try{for(let s of this.queue)await s(e),s.onAbort&&t.push(s.onAbort)}catch(s){t.reverse();for(let r of t)try{r()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:s?.message})}}};async function Zv(n,e={}){return Re(n,"GET","/v2/passwordPolicy",ve(n,e))}var eb=6,cc=class{constructor(e){var t,s,r,i;let o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(t=o.minPasswordLength)!==null&&t!==void 0?t:eb,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(r=(s=e.allowedNonAlphanumericCharacters)===null||s===void 0?void 0:s.join(""))!==null&&r!==void 0?r:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var t,s,r,i,o,c;let l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(t=l.meetsMinPasswordLength)!==null&&t!==void 0?t:!0),l.isValid&&(l.isValid=(s=l.meetsMaxPasswordLength)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(r=l.containsLowercaseLetter)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(o=l.containsNumericCharacter)!==null&&o!==void 0?o:!0),l.isValid&&(l.isValid=(c=l.containsNonAlphanumericCharacter)!==null&&c!==void 0?c:!0),l}validatePasswordLengthOptions(e,t){let s=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;s&&(t.meetsMinPasswordLength=e.length>=s),r&&(t.meetsMaxPasswordLength=e.length<=r)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let s;for(let r=0;r<e.length;r++)s=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,s>="a"&&s<="z",s>="A"&&s<="Z",s>="0"&&s<="9",this.allowedNonAlphanumericCharacters.includes(s))}updatePasswordCharacterOptionsStatuses(e,t,s,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=s)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}};var lc=class{constructor(e,t,s,r){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=s,this.config=r,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Ni(this),this.idTokenSubscription=new Ni(this),this.beforeStateQueue=new ac(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Af,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=r.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=ft(t)),this._initializationPromise=this.queue(async()=>{var s,r,i;if(!this._deleted&&(this.persistenceManager=await Pi.create(this,e),(s=this._resolvePersistenceManagerAvailable)===null||s===void 0||s.call(this),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(t),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{let t=await Ci(this,{idToken:e}),s=await Dt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(s)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var t;if(Ve(this.app)){let o=this.app.settings.authIdToken;return o?new Promise(c=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(c,c))}):this.directlySetCurrentUser(null)}let s=await this.assertedPersistence.getCurrentUser(),r=s,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();let o=(t=this.redirectUser)===null||t===void 0?void 0:t._redirectEventId,c=r?._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===c)&&l?.user&&(r=l.user,i=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=s,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return z(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e){try{await Ri(e)}catch(t){if(t?.code!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=Uv()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ve(this.app))return Promise.reject(sn(this));let t=e?et(e):null;return t&&z(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&z(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ve(this.app)?Promise.reject(sn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ve(this.app)?Promise.reject(sn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ft(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();let t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){let e=await Zv(this),t=new cc(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new nn("auth","Firebase",e())}onAuthStateChanged(e,t,s){return this.registerStateListener(this.authStateSubscription,e,t,s)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,s){return this.registerStateListener(this.idTokenSubscription,e,t,s)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{let s=this.onAuthStateChanged(()=>{s(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){let t=await this.currentUser.getIdToken(),s={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(s.tenantId=this.tenantId),await Jv(this,s)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,t){let s=await this.getOrInitRedirectPersistenceManager(t);return e===null?s.removeCurrentUser():s.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){let t=e&&ft(e)||this._popupRedirectResolver;z(t,this,"argument-error"),this.redirectPersistenceManager=await Pi.create(this,[ft(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var t,s;return this._isInitialized&&await this.queue(async()=>{}),((t=this._currentUser)===null||t===void 0?void 0:t._redirectEventId)===e?this._currentUser:((s=this.redirectUser)===null||s===void 0?void 0:s._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,t;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);let s=(t=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&t!==void 0?t:null;this.lastNotifiedUid!==s&&(this.lastNotifiedUid=s,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,s,r){if(this._deleted)return()=>{};let i=typeof t=="function"?t:t.next.bind(t),o=!1,c=this._isInitialized?Promise.resolve():this._initializationPromise;if(z(c,this,"internal-error"),c.then(()=>{o||i(this.currentUser)}),typeof t=="function"){let l=e.addObserver(t,s,r);return()=>{o=!0,l()}}else{let l=e.addObserver(t);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return z(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Bf(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;let t={"X-Client-Version":this.clientVersion};this.app.options.appId&&(t["X-Firebase-gmpid"]=this.app.options.appId);let s=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());s&&(t["X-Firebase-Client"]=s);let r=await this._getAppCheckToken();return r&&(t["X-Firebase-AppCheck"]=r),t}async _getAppCheckToken(){var e;if(Ve(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;let t=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return t?.error&&Vv(`Error while retrieving App Check token: ${t.error}`),t?.token}};function hn(n){return et(n)}var Ni=class{constructor(e){this.auth=e,this.observer=null,this.addObserver=sf(t=>this.observer=t)}get next(){return z(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}};var Ji={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function tb(n){Ji=n}function Uf(n){return Ji.loadJS(n)}function nb(){return Ji.recaptchaEnterpriseScript}function sb(){return Ji.gapiScript}function jf(n){return`__${n}${Math.floor(Math.random()*1e6)}`}var uc=class{constructor(){this.enterprise=new dc}ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}},dc=class{ready(e){e()}execute(e,t){return Promise.resolve("token")}render(e,t){return""}};var rb="recaptcha-enterprise",Xs="NO_RECAPTCHA",Di=class{constructor(e){this.type=rb,this.auth=hn(e)}async verify(e="verify",t=!1){async function s(i){if(!t){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,c)=>{Cf(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)c(new Error("recaptcha Enterprise site key undefined"));else{let u=new xi(l);return i.tenantId==null?i._agentRecaptchaConfig=u:i._tenantRecaptchaConfigs[i.tenantId]=u,o(u.siteKey)}}).catch(l=>{c(l)})})}function r(i,o,c){let l=window.grecaptcha;of(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(u=>{o(u)}).catch(()=>{o(Xs)})}):c(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new uc().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{s(this.auth).then(c=>{if(!t&&of(window.grecaptcha))r(c,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=nb();l.length!==0&&(l+=c),Uf(l).then(()=>{r(c,i,o)}).catch(u=>{o(u)})}}).catch(c=>{o(c)})})}};async function Ks(n,e,t,s=!1,r=!1){let i=new Di(n),o;if(r)o=Xs;else try{o=await i.verify(t)}catch{o=await i.verify(t,!0)}let c=Object.assign({},e);if(t==="mfaSmsEnrollment"||t==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in c){let l=c.phoneEnrollmentInfo.phoneNumber,u=c.phoneEnrollmentInfo.recaptchaToken;Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:u,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in c){let l=c.phoneSignInInfo.recaptchaToken;Object.assign(c,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return c}return s?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),c}async function Zs(n,e,t,s,r){var i,o;if(r==="EMAIL_PASSWORD_PROVIDER")if(!((i=n._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){let c=await Ks(n,e,t,t==="getOobCode");return s(n,c)}else return s(n,e).catch(async c=>{if(c.code==="auth/missing-recaptcha-token"){console.log(`${t} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);let l=await Ks(n,e,t,t==="getOobCode");return s(n,l)}else return Promise.reject(c)});else if(r==="PHONE_PROVIDER")if(!((o=n._getRecaptchaConfig())===null||o===void 0)&&o.isProviderEnabled("PHONE_PROVIDER")){let c=await Ks(n,e,t);return s(n,c).catch(async l=>{var u;if(((u=n._getRecaptchaConfig())===null||u===void 0?void 0:u.getProviderEnforcementState("PHONE_PROVIDER"))==="AUDIT"&&(l.code==="auth/missing-recaptcha-token"||l.code==="auth/invalid-app-credential")){console.log(`Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ${t} flow.`);let h=await Ks(n,e,t,!1,!0);return s(n,h)}return Promise.reject(l)})}else{let c=await Ks(n,e,t,!1,!0);return s(n,c)}else return Promise.reject(r+" provider is not supported.")}async function ib(n){let e=hn(n),t=await Cf(e,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}),s=new xi(t);e.tenantId==null?e._agentRecaptchaConfig=s:e._tenantRecaptchaConfigs[e.tenantId]=s,s.isAnyProviderEnabled()&&new Di(e).verify()}function zf(n,e){let t=zs(n,"auth");if(t.isInitialized()){let r=t.getImmediate(),i=t.getOptions();if(Ws(i,e??{}))return r;Ue(r,"already-initialized")}return t.initialize({options:e})}function ob(n,e){let t=e?.persistence||[],s=(Array.isArray(t)?t:[t]).map(ft);e?.errorMap&&n._updateErrorMap(e.errorMap),n._initializeWithPersistence(s,e?.popupRedirectResolver)}function qf(n,e,t){let s=hn(n);z(/^https?:\/\//.test(e),s,"invalid-emulator-scheme");let r=!!t?.disableWarnings,i=Hf(e),{host:o,port:c}=ab(e),l=c===null?"":`:${c}`,u={url:`${i}//${o}${l}/`},h=Object.freeze({host:o,port:c,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:r})});if(!s._canInitEmulator){z(s.config.emulator&&s.emulatorConfig,s,"emulator-config-failed"),z(Ws(u,s.config.emulator)&&Ws(h,s.emulatorConfig),s,"emulator-config-failed");return}s.config.emulator=u,s.emulatorConfig=h,s.settings.appVerificationDisabledForTesting=!0,Hs(o)?(Qh(`${i}//${o}${l}`),Jh("Auth",!0)):r||cb()}function Hf(n){let e=n.indexOf(":");return e<0?"":n.substr(0,e+1)}function ab(n){let e=Hf(n),t=/(\/\/)?([^?#/]+)/.exec(n.substr(e.length));if(!t)return{host:"",port:null};let s=t[2].split("@").pop()||"",r=/^(\[[^\]]+\])(:|$)/.exec(s);if(r){let i=r[1];return{host:i,port:uf(s.substr(i.length+1))}}else{let[i,o]=s.split(":");return{host:i,port:uf(o)}}}function uf(n){if(!n)return null;let e=Number(n);return isNaN(e)?null:e}function cb(){function n(){let e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",n):n())}var on=class{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return tt("not implemented")}_getIdTokenResponse(e){return tt("not implemented")}_linkToIdToken(e,t){return tt("not implemented")}_getReauthenticationResolver(e){return tt("not implemented")}};async function lb(n,e){return Re(n,"POST","/v1/accounts:signUp",e)}async function ub(n,e){return dn(n,"POST","/v1/accounts:signInWithPassword",ve(n,e))}async function db(n,e){return dn(n,"POST","/v1/accounts:signInWithEmailLink",ve(n,e))}async function hb(n,e){return dn(n,"POST","/v1/accounts:signInWithEmailLink",ve(n,e))}var nr=class n extends on{constructor(e,t,s,r=null){super("password",s),this._email=e,this._password=t,this._tenantId=r}static _fromEmailAndPassword(e,t){return new n(e,t,"password")}static _fromEmailAndCode(e,t,s=null){return new n(e,t,"emailLink",s)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e;if(t?.email&&t?.password){if(t.signInMethod==="password")return this._fromEmailAndPassword(t.email,t.password);if(t.signInMethod==="emailLink")return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":let t={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Zs(e,t,"signInWithPassword",ub,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return db(e,{email:this._email,oobCode:this._password});default:Ue(e,"internal-error")}}async _linkToIdToken(e,t){switch(this.signInMethod){case"password":let s={idToken:t,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Zs(e,s,"signUpPassword",lb,"EMAIL_PASSWORD_PROVIDER");case"emailLink":return hb(e,{idToken:t,email:this._email,oobCode:this._password});default:Ue(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}};async function Un(n,e){return dn(n,"POST","/v1/accounts:signInWithIdp",ve(n,e))}var fb="http://localhost",an=class n extends on{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){let t=new n(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):Ue("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){let t=typeof e=="string"?JSON.parse(e):e,{providerId:s,signInMethod:r}=t,i=_i(t,["providerId","signInMethod"]);if(!s||!r)return null;let o=new n(s,r);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){let t=this.buildRequest();return Un(e,t)}_linkToIdToken(e,t){let s=this.buildRequest();return s.idToken=t,Un(e,s)}_getReauthenticationResolver(e){let t=this.buildRequest();return t.autoCreate=!1,Un(e,t)}buildRequest(){let e={requestUri:fb,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{let t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=Mn(t)}return e}};async function df(n,e){return Re(n,"POST","/v1/accounts:sendVerificationCode",ve(n,e))}async function pb(n,e){return dn(n,"POST","/v1/accounts:signInWithPhoneNumber",ve(n,e))}async function mb(n,e){let t=await dn(n,"POST","/v1/accounts:signInWithPhoneNumber",ve(n,e));if(t.temporaryProof)throw Qs(n,"account-exists-with-different-credential",t);return t}var gb={USER_NOT_FOUND:"user-not-found"};async function yb(n,e){let t=Object.assign(Object.assign({},e),{operation:"REAUTH"});return dn(n,"POST","/v1/accounts:signInWithPhoneNumber",ve(n,t),gb)}var sr=class n extends on{constructor(e){super("phone","phone"),this.params=e}static _fromVerification(e,t){return new n({verificationId:e,verificationCode:t})}static _fromTokenResponse(e,t){return new n({phoneNumber:e,temporaryProof:t})}_getIdTokenResponse(e){return pb(e,this._makeVerificationRequest())}_linkToIdToken(e,t){return mb(e,Object.assign({idToken:t},this._makeVerificationRequest()))}_getReauthenticationResolver(e){return yb(e,this._makeVerificationRequest())}_makeVerificationRequest(){let{temporaryProof:e,phoneNumber:t,verificationId:s,verificationCode:r}=this.params;return e&&t?{temporaryProof:e,phoneNumber:t}:{sessionInfo:s,code:r}}toJSON(){let e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}static fromJSON(e){typeof e=="string"&&(e=JSON.parse(e));let{verificationId:t,verificationCode:s,phoneNumber:r,temporaryProof:i}=e;return!s&&!t&&!r&&!i?null:new n({verificationId:t,verificationCode:s,phoneNumber:r,temporaryProof:i})}};function _b(n){switch(n){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function vb(n){let e=Fn(Bn(n)).link,t=e?Fn(Bn(e)).deep_link_id:null,s=Fn(Bn(n)).deep_link_id;return(s?Fn(Bn(s)).link:null)||s||t||e||n}var Oi=class n{constructor(e){var t,s,r,i,o,c;let l=Fn(Bn(e)),u=(t=l.apiKey)!==null&&t!==void 0?t:null,h=(s=l.oobCode)!==null&&s!==void 0?s:null,y=_b((r=l.mode)!==null&&r!==void 0?r:null);z(u&&h&&y,"argument-error"),this.apiKey=u,this.operation=y,this.code=h,this.continueUrl=(i=l.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=l.lang)!==null&&o!==void 0?o:null,this.tenantId=(c=l.tenantId)!==null&&c!==void 0?c:null}static parseLink(e){let t=vb(e);try{return new n(t)}catch{return null}}};var jn=class n{constructor(){this.providerId=n.PROVIDER_ID}static credential(e,t){return nr._fromEmailAndPassword(e,t)}static credentialWithLink(e,t){let s=Oi.parseLink(t);return z(s,"argument-error"),nr._fromEmailAndCode(e,s.code,s.tenantId)}};jn.PROVIDER_ID="password";jn.EMAIL_PASSWORD_SIGN_IN_METHOD="password";jn.EMAIL_LINK_SIGN_IN_METHOD="emailLink";var rr=class{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}};var cn=class extends rr{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}};var ir=class n extends cn{constructor(){super("facebook.com")}static credential(e){return an._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};ir.FACEBOOK_SIGN_IN_METHOD="facebook.com";ir.PROVIDER_ID="facebook.com";var ln=class n extends cn{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return an._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthIdToken:t,oauthAccessToken:s}=e;if(!t&&!s)return null;try{return n.credential(t,s)}catch{return null}}};ln.GOOGLE_SIGN_IN_METHOD="google.com";ln.PROVIDER_ID="google.com";var or=class n extends cn{constructor(){super("github.com")}static credential(e){return an._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return n.credential(e.oauthAccessToken)}catch{return null}}};or.GITHUB_SIGN_IN_METHOD="github.com";or.PROVIDER_ID="github.com";var ar=class n extends cn{constructor(){super("twitter.com")}static credential(e,t){return an._fromParams({providerId:n.PROVIDER_ID,signInMethod:n.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return n.credentialFromTaggedObject(e)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{oauthAccessToken:t,oauthTokenSecret:s}=e;if(!t||!s)return null;try{return n.credential(t,s)}catch{return null}}};ar.TWITTER_SIGN_IN_METHOD="twitter.com";ar.PROVIDER_ID="twitter.com";var cr=class n{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,s,r=!1){let i=await Dt._fromIdTokenResponse(e,s,r),o=hf(s);return new n({user:i,providerId:o,_tokenResponse:s,operationType:t})}static async _forOperation(e,t,s){await e._updateTokensIfNecessary(s,!0);let r=hf(s);return new n({user:e,providerId:r,_tokenResponse:s,operationType:t})}};function hf(n){return n.providerId?n.providerId:"phoneNumber"in n?"phone":null}var hc=class n extends tn{constructor(e,t,s,r){var i;super(t.code,t.message),this.operationType=s,this.user=r,Object.setPrototypeOf(this,n.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:t.customData._serverResponse,operationType:s}}static _fromErrorAndOperation(e,t,s,r){return new n(e,t,s,r)}};function Wf(n,e,t,s){return(e==="reauthenticate"?t._getReauthenticationResolver(n):t._getIdTokenResponse(n)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?hc._fromErrorAndOperation(n,i,e,s):i})}async function bb(n,e,t=!1){let s=await er(n,e._linkToIdToken(n.auth,await n.getIdToken()),t);return cr._forOperation(n,"link",s)}async function wb(n,e,t=!1){let{auth:s}=n;if(Ve(s.app))return Promise.reject(sn(s));let r="reauthenticate";try{let i=await er(n,Wf(s,r,e,n),t);z(i.idToken,s,"internal-error");let o=Tc(i.idToken);z(o,s,"internal-error");let{sub:c}=o;return z(n.uid===c,s,"user-mismatch"),cr._forOperation(n,r,i)}catch(i){throw i?.code==="auth/user-not-found"&&Ue(s,"user-mismatch"),i}}async function Eb(n,e,t=!1){if(Ve(n.app))return Promise.reject(sn(n));let s="signIn",r=await Wf(n,s,e),i=await cr._fromIdTokenResponse(n,s,r);return t||await n._updateCurrentUser(i.user),i}function Gf(n,e,t,s){return et(n).onIdTokenChanged(e,t,s)}function Kf(n,e,t){return et(n).beforeAuthStateChanged(e,t)}function Sc(n,e,t,s){return et(n).onAuthStateChanged(e,t,s)}function xc(n){return et(n).signOut()}function ff(n,e){return Re(n,"POST","/v2/accounts/mfaEnrollment:start",ve(n,e))}function Ib(n,e){return Re(n,"POST","/v2/accounts/mfaEnrollment:finalize",ve(n,e))}function Tb(n,e){return Re(n,"POST","/v2/accounts/mfaEnrollment:start",ve(n,e))}function Ab(n,e){return Re(n,"POST","/v2/accounts/mfaEnrollment:finalize",ve(n,e))}var $i="__sak";var Li=class{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem($i,"1"),this.storage.removeItem($i),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){let t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}};var Sb=1e3,xb=10,Vi=class extends Li{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Ff(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(let t of Object.keys(this.listeners)){let s=this.storage.getItem(t),r=this.localCache[t];s!==r&&e(t,r,s)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,c,l)=>{this.notifyListeners(o,l)});return}let s=e.key;t?this.detachListener():this.stopPolling();let r=()=>{let o=this.storage.getItem(s);!t&&this.localCache[s]===o||this.notifyListeners(s,o)},i=this.storage.getItem(s);Xv()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(r,xb):r()}notifyListeners(e,t){this.localCache[e]=t;let s=this.listeners[e];if(s)for(let r of Array.from(s))r(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,s)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:s}),!0)})},Sb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){let t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}};Vi.type="LOCAL";var Qf=Vi;var Cb=1e3;function Za(n){var e,t;let s=n.replace(/[\\^$.*+?()[\]{}|]/g,"\\$&"),r=RegExp(`${s}=([^;]+)`);return(t=(e=document.cookie.match(r))===null||e===void 0?void 0:e[1])!==null&&t!==void 0?t:null}function ec(n){return`${window.location.protocol==="http:"?"__dev_":"__HOST-"}FIREBASE_${n.split(":")[3]}`}var fc=class{constructor(){this.type="COOKIE",this.listenerUnsubscribes=new Map}_getFinalTarget(e){if(typeof window===void 0)return e;let t=new URL(`${window.location.origin}/__cookies__`);return t.searchParams.set("finalTarget",e),t}async _isAvailable(){var e;return typeof isSecureContext=="boolean"&&!isSecureContext||typeof navigator>"u"||typeof document>"u"?!1:(e=navigator.cookieEnabled)!==null&&e!==void 0?e:!0}async _set(e,t){}async _get(e){if(!this._isAvailable())return null;let t=ec(e);if(window.cookieStore){let s=await window.cookieStore.get(t);return s?.value}return Za(t)}async _remove(e){if(!this._isAvailable()||!await this._get(e))return;let s=ec(e);document.cookie=`${s}=;Max-Age=34560000;Partitioned;Secure;SameSite=Strict;Path=/;Priority=High`,await fetch("/__cookies__",{method:"DELETE"}).catch(()=>{})}_addListener(e,t){if(!this._isAvailable())return;let s=ec(e);if(window.cookieStore){let c=(u=>{let h=u.changed.find(m=>m.name===s);h&&t(h.value),u.deleted.find(m=>m.name===s)&&t(null)}),l=()=>window.cookieStore.removeEventListener("change",c);return this.listenerUnsubscribes.set(t,l),window.cookieStore.addEventListener("change",c)}let r=Za(s),i=setInterval(()=>{let c=Za(s);c!==r&&(t(c),r=c)},Cb),o=()=>clearInterval(i);this.listenerUnsubscribes.set(t,o)}_removeListener(e,t){let s=this.listenerUnsubscribes.get(t);s&&(s(),this.listenerUnsubscribes.delete(t))}};fc.type="COOKIE";var Mi=class extends Li{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}};Mi.type="SESSION";var Cc=Mi;function Rb(n){return Promise.all(n.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}var Fi=class n{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){let t=this.receivers.find(r=>r.isListeningto(e));if(t)return t;let s=new n(e);return this.receivers.push(s),s}isListeningto(e){return this.eventTarget===e}async handleEvent(e){let t=e,{eventId:s,eventType:r,data:i}=t.data,o=this.handlersMap[r];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:s,eventType:r});let c=Array.from(o).map(async u=>u(t.origin,i)),l=await Rb(c);t.ports[0].postMessage({status:"done",eventId:s,eventType:r,response:l})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}};Fi.receivers=[];function Rc(n="",e=10){let t="";for(let s=0;s<e;s++)t+=Math.floor(Math.random()*10);return n+t}var pc=class{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,s=50){let r=typeof MessageChannel<"u"?new MessageChannel:null;if(!r)throw new Error("connection_unavailable");let i,o;return new Promise((c,l)=>{let u=Rc("",20);r.port1.start();let h=setTimeout(()=>{l(new Error("unsupported_event"))},s);o={messageChannel:r,onMessage(y){let m=y;if(m.data.eventId===u)switch(m.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),c(m.data.response);break;default:clearTimeout(h),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),r.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:t},[r.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}};function nt(){return window}function kb(n){nt().location.href=n}function Jf(){return typeof nt().WorkerGlobalScope<"u"&&typeof nt().importScripts=="function"}async function Pb(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Nb(){var n;return((n=navigator?.serviceWorker)===null||n===void 0?void 0:n.controller)||null}function Db(){return Jf()?self:null}var Yf="firebaseLocalStorageDb",Ob=1,Bi="firebaseLocalStorage",Xf="fbase_key",un=class{constructor(e){this.request=e}toPromise(){return new Promise((e,t)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{t(this.request.error)})})}};function Yi(n,e){return n.transaction([Bi],e?"readwrite":"readonly").objectStore(Bi)}function $b(){let n=indexedDB.deleteDatabase(Yf);return new un(n).toPromise()}function mc(){let n=indexedDB.open(Yf,Ob);return new Promise((e,t)=>{n.addEventListener("error",()=>{t(n.error)}),n.addEventListener("upgradeneeded",()=>{let s=n.result;try{s.createObjectStore(Bi,{keyPath:Xf})}catch(r){t(r)}}),n.addEventListener("success",async()=>{let s=n.result;s.objectStoreNames.contains(Bi)?e(s):(s.close(),await $b(),e(await mc()))})})}async function pf(n,e,t){let s=Yi(n,!0).put({[Xf]:e,value:t});return new un(s).toPromise()}async function Lb(n,e){let t=Yi(n,!1).get(e),s=await new un(t).toPromise();return s===void 0?null:s.value}function mf(n,e){let t=Yi(n,!0).delete(e);return new un(t).toPromise()}var Vb=800,Mb=3,Ui=class{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await mc(),this.db)}async _withRetries(e){let t=0;for(;;)try{let s=await this._openDb();return await e(s)}catch(s){if(t++>Mb)throw s;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Jf()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Fi._getInstance(Db()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){var e,t;if(this.activeServiceWorker=await Pb(),!this.activeServiceWorker)return;this.sender=new pc(this.activeServiceWorker);let s=await this.sender._send("ping",{},800);s&&!((e=s[0])===null||e===void 0)&&e.fulfilled&&!((t=s[0])===null||t===void 0)&&t.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Nb()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;let e=await mc();return await pf(e,$i,"1"),await mf(e,$i),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,t){return this._withPendingWrite(async()=>(await this._withRetries(s=>pf(s,e,t)),this.localCache[e]=t,this.notifyServiceWorker(e)))}async _get(e){let t=await this._withRetries(s=>Lb(s,e));return this.localCache[e]=t,t}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(t=>mf(t,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){let e=await this._withRetries(r=>{let i=Yi(r,!1).getAll();return new un(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];let t=[],s=new Set;if(e.length!==0)for(let{fbase_key:r,value:i}of e)s.add(r),JSON.stringify(this.localCache[r])!==JSON.stringify(i)&&(this.notifyListeners(r,i),t.push(r));for(let r of Object.keys(this.localCache))this.localCache[r]&&!s.has(r)&&(this.notifyListeners(r,null),t.push(r));return t}notifyListeners(e,t){this.localCache[e]=t;let s=this.listeners[e];if(s)for(let r of Array.from(s))r(t)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Vb)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}};Ui.type="LOCAL";var Zf=Ui;function gf(n,e){return Re(n,"POST","/v2/accounts/mfaSignIn:start",ve(n,e))}function Fb(n,e){return Re(n,"POST","/v2/accounts/mfaSignIn:finalize",ve(n,e))}function Bb(n,e){return Re(n,"POST","/v2/accounts/mfaSignIn:finalize",ve(n,e))}var lT=jf("rcb"),uT=new rn(3e4,6e4);var Ei="recaptcha";async function Ub(n,e,t){var s;if(!n._getRecaptchaConfig())try{await ib(n)}catch{console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.")}try{let r;if(typeof e=="string"?r={phoneNumber:e}:r=e,"session"in r){let i=r.session;if("phoneNumber"in r){z(i.type==="enroll",n,"internal-error");let o={idToken:i.credential,phoneEnrollmentInfo:{phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"}};return(await Zs(n,o,"mfaSmsEnrollment",async(h,y)=>{if(y.phoneEnrollmentInfo.captchaResponse===Xs){z(t?.type===Ei,h,"argument-error");let m=await tc(h,y,t);return ff(h,m)}return ff(h,y)},"PHONE_PROVIDER").catch(h=>Promise.reject(h))).phoneSessionInfo.sessionInfo}else{z(i.type==="signin",n,"internal-error");let o=((s=r.multiFactorHint)===null||s===void 0?void 0:s.uid)||r.multiFactorUid;z(o,n,"missing-multi-factor-info");let c={mfaPendingCredential:i.credential,mfaEnrollmentId:o,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}};return(await Zs(n,c,"mfaSmsSignIn",async(y,m)=>{if(m.phoneSignInInfo.captchaResponse===Xs){z(t?.type===Ei,y,"argument-error");let v=await tc(y,m,t);return gf(y,v)}return gf(y,m)},"PHONE_PROVIDER").catch(y=>Promise.reject(y))).phoneResponseInfo.sessionInfo}}else{let i={phoneNumber:r.phoneNumber,clientType:"CLIENT_TYPE_WEB"};return(await Zs(n,i,"sendVerificationCode",async(u,h)=>{if(h.captchaResponse===Xs){z(t?.type===Ei,u,"argument-error");let y=await tc(u,h,t);return df(u,y)}return df(u,h)},"PHONE_PROVIDER").catch(u=>Promise.reject(u))).sessionInfo}}finally{t?._reset()}}async function tc(n,e,t){z(t.type===Ei,n,"argument-error");let s=await t.verify();z(typeof s=="string",n,"argument-error");let r=Object.assign({},e);if("phoneEnrollmentInfo"in r){let i=r.phoneEnrollmentInfo.phoneNumber,o=r.phoneEnrollmentInfo.captchaResponse,c=r.phoneEnrollmentInfo.clientType,l=r.phoneEnrollmentInfo.recaptchaVersion;return Object.assign(r,{phoneEnrollmentInfo:{phoneNumber:i,recaptchaToken:s,captchaResponse:o,clientType:c,recaptchaVersion:l}}),r}else if("phoneSignInInfo"in r){let i=r.phoneSignInInfo.captchaResponse,o=r.phoneSignInInfo.clientType,c=r.phoneSignInInfo.recaptchaVersion;return Object.assign(r,{phoneSignInInfo:{recaptchaToken:s,captchaResponse:i,clientType:o,recaptchaVersion:c}}),r}else return Object.assign(r,{recaptchaToken:s}),r}var lr=class n{constructor(e){this.providerId=n.PROVIDER_ID,this.auth=hn(e)}verifyPhoneNumber(e,t){return Ub(this.auth,e,et(t))}static credential(e,t){return sr._fromVerification(e,t)}static credentialFromResult(e){let t=e;return n.credentialFromTaggedObject(t)}static credentialFromError(e){return n.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;let{phoneNumber:t,temporaryProof:s}=e;return t&&s?sr._fromTokenResponse(t,s):null}};lr.PROVIDER_ID="phone";lr.PHONE_SIGN_IN_METHOD="phone";function ep(n,e){return e?ft(e):(z(n._popupRedirectResolver,n,"argument-error"),n._popupRedirectResolver)}var ur=class extends on{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Un(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Un(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Un(e,this._buildIdpRequest())}_buildIdpRequest(e){let t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}};function jb(n){return Eb(n.auth,new ur(n),n.bypassAuthState)}function zb(n){let{auth:e,user:t}=n;return z(t,e,"internal-error"),wb(t,new ur(n),n.bypassAuthState)}async function qb(n){let{auth:e,user:t}=n;return z(t,e,"internal-error"),bb(t,new ur(n),n.bypassAuthState)}var ji=class{constructor(e,t,s,r,i=!1){this.auth=e,this.resolver=s,this.user=r,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(s){this.reject(s)}})}async onAuthEvent(e){let{urlResponse:t,sessionId:s,postBody:r,tenantId:i,error:o,type:c}=e;if(o){this.reject(o);return}let l={auth:this.auth,requestUri:t,sessionId:s,tenantId:i||void 0,postBody:r||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(c)(l))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return jb;case"linkViaPopup":case"linkViaRedirect":return qb;case"reauthViaPopup":case"reauthViaRedirect":return zb;default:Ue(this.auth,"internal-error")}}resolve(e){pt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){pt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}};var Hb=new rn(2e3,1e4);async function kc(n,e,t){if(Ve(n.app))return Promise.reject(Ke(n,"operation-not-supported-in-this-environment"));let s=hn(n);Mv(n,e,rr);let r=ep(s,t);return new zi(s,"signInViaPopup",e,r).executeNotNull()}var zi=class n extends ji{constructor(e,t,s,r,i){super(e,t,r,i),this.provider=s,this.authWindow=null,this.pollId=null,n.currentPopupAction&&n.currentPopupAction.cancel(),n.currentPopupAction=this}async executeNotNull(){let e=await this.execute();return z(e,this.auth,"internal-error"),e}async onExecution(){pt(this.filter.length===1,"Popup operations only handle one event");let e=Rc();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(Ke(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Ke(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,n.currentPopupAction=null}pollUserCancellation(){let e=()=>{var t,s;if(!((s=(t=this.authWindow)===null||t===void 0?void 0:t.window)===null||s===void 0)&&s.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ke(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Hb.get())};e()}};zi.currentPopupAction=null;var Wb="pendingRedirect",Ii=new Map,gc=class extends ji{constructor(e,t,s=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,s),this.eventId=null}async execute(){let e=Ii.get(this.auth._key());if(!e){try{let s=await Gb(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(s)}catch(t){e=()=>Promise.reject(t)}Ii.set(this.auth._key(),e)}return this.bypassAuthState||Ii.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){let t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}};async function Gb(n,e){let t=Jb(e),s=Qb(n);if(!await s._isAvailable())return!1;let r=await s._get(t)==="true";return await s._remove(t),r}function Kb(n,e){Ii.set(n._key(),e)}function Qb(n){return ft(n._redirectPersistence)}function Jb(n){return wi(Wb,n.config.apiKey,n.name)}async function Yb(n,e,t=!1){if(Ve(n.app))return Promise.reject(sn(n));let s=hn(n),r=ep(s,e),o=await new gc(s,r,t).execute();return o&&!t&&(delete o.user._redirectEventId,await s._persistUserIfCurrent(o.user),await s._setRedirectUser(null,e)),o}var Xb=600*1e3,yc=class{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(s=>{this.isEventForConsumer(e,s)&&(t=!0,this.sendToConsumer(e,s),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Zb(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){var s;if(e.error&&!tp(e)){let r=((s=e.error.code)===null||s===void 0?void 0:s.split("auth/")[1])||"internal-error";t.onError(Ke(this.auth,r))}else t.onAuthEvent(e)}isEventForConsumer(e,t){let s=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&s}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Xb&&this.cachedEventUids.clear(),this.cachedEventUids.has(yf(e))}saveEventToCache(e){this.cachedEventUids.add(yf(e)),this.lastProcessedEventTime=Date.now()}};function yf(n){return[n.type,n.eventId,n.sessionId,n.tenantId].filter(e=>e).join("-")}function tp({type:n,error:e}){return n==="unknown"&&e?.code==="auth/no-auth-event"}function Zb(n){switch(n.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return tp(n);default:return!1}}async function ew(n,e={}){return Re(n,"GET","/v1/projects",e)}var tw=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,nw=/^https?/;async function sw(n){if(n.config.emulator)return;let{authorizedDomains:e}=await ew(n);for(let t of e)try{if(rw(t))return}catch{}Ue(n,"unauthorized-domain")}function rw(n){let e=sc(),{protocol:t,hostname:s}=new URL(e);if(n.startsWith("chrome-extension://")){let o=new URL(n);return o.hostname===""&&s===""?t==="chrome-extension:"&&n.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===s}if(!nw.test(t))return!1;if(tw.test(n))return s===n;let r=n.replace(/\./g,"\\.");return new RegExp("^(.+\\."+r+"|"+r+")$","i").test(s)}var iw=new rn(3e4,6e4);function _f(){let n=nt().___jsl;if(n?.H){for(let e of Object.keys(n.H))if(n.H[e].r=n.H[e].r||[],n.H[e].L=n.H[e].L||[],n.H[e].r=[...n.H[e].L],n.CP)for(let t=0;t<n.CP.length;t++)n.CP[t]=null}}function ow(n){return new Promise((e,t)=>{var s,r,i;function o(){_f(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{_f(),t(Ke(n,"network-request-failed"))},timeout:iw.get()})}if(!((r=(s=nt().gapi)===null||s===void 0?void 0:s.iframes)===null||r===void 0)&&r.Iframe)e(gapi.iframes.getContext());else if(!((i=nt().gapi)===null||i===void 0)&&i.load)o();else{let c=jf("iframefcb");return nt()[c]=()=>{gapi.load?o():t(Ke(n,"network-request-failed"))},Uf(`${sb()}?onload=${c}`).catch(l=>t(l))}}).catch(e=>{throw Ti=null,e})}var Ti=null;function aw(n){return Ti=Ti||ow(n),Ti}var cw=new rn(5e3,15e3),lw="__/auth/iframe",uw="emulator/auth/iframe",dw={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},hw=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function fw(n){let e=n.config;z(e.authDomain,n,"auth-domain-config-required");let t=e.emulator?Ic(e,uw):`https://${n.config.authDomain}/${lw}`,s={apiKey:e.apiKey,appName:n.name,v:Pt},r=hw.get(n.config.apiHost);r&&(s.eid=r);let i=n._getFrameworks();return i.length&&(s.fw=i.join(",")),`${t}?${Mn(s).slice(1)}`}async function pw(n){let e=await aw(n),t=nt().gapi;return z(t,n,"internal-error"),e.open({where:document.body,url:fw(n),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:dw,dontclear:!0},s=>new Promise(async(r,i)=>{await s.restyle({setHideOnLeave:!1});let o=Ke(n,"network-request-failed"),c=nt().setTimeout(()=>{i(o)},cw.get());function l(){nt().clearTimeout(c),r(s)}s.ping(l).then(l,()=>{i(o)})}))}var mw={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},gw=500,yw=600,_w="_blank",vw="http://localhost",qi=class{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}};function bw(n,e,t,s=gw,r=yw){let i=Math.max((window.screen.availHeight-r)/2,0).toString(),o=Math.max((window.screen.availWidth-s)/2,0).toString(),c="",l=Object.assign(Object.assign({},mw),{width:s.toString(),height:r.toString(),top:i,left:o}),u=Ce().toLowerCase();t&&(c=Of(u)?_w:t),Nf(u)&&(e=e||vw,l.scrollbars="yes");let h=Object.entries(l).reduce((m,[v,w])=>`${m}${v}=${w},`,"");if(Yv(u)&&c!=="_self")return ww(e||"",c),new qi(null);let y=window.open(e||"",c,h);z(y,n,"popup-blocked");try{y.focus()}catch{}return new qi(y)}function ww(n,e){let t=document.createElement("a");t.href=n,t.target=e;let s=document.createEvent("MouseEvent");s.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(s)}var Ew="__/auth/handler",Iw="emulator/auth/handler",Tw=encodeURIComponent("fac");async function vf(n,e,t,s,r,i){z(n.config.authDomain,n,"auth-domain-config-required"),z(n.config.apiKey,n,"invalid-api-key");let o={apiKey:n.config.apiKey,appName:n.name,authType:t,redirectUrl:s,v:Pt,eventId:r};if(e instanceof rr){e.setDefaultLanguage(n.languageCode),o.providerId=e.providerId||"",nf(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(let[h,y]of Object.entries(i||{}))o[h]=y}if(e instanceof cn){let h=e.getScopes().filter(y=>y!=="");h.length>0&&(o.scopes=h.join(","))}n.tenantId&&(o.tid=n.tenantId);let c=o;for(let h of Object.keys(c))c[h]===void 0&&delete c[h];let l=await n._getAppCheckToken(),u=l?`#${Tw}=${encodeURIComponent(l)}`:"";return`${Aw(n)}?${Mn(c).slice(1)}${u}`}function Aw({config:n}){return n.emulator?Ic(n,Iw):`https://${n.authDomain}/${Ew}`}var nc="webStorageSupport",_c=class{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Cc,this._completeRedirectFn=Yb,this._overrideRedirectResult=Kb}async _openPopup(e,t,s,r){var i;pt((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");let o=await vf(e,t,s,sc(),r);return bw(e,o,Rc())}async _openRedirect(e,t,s,r){await this._originValidation(e);let i=await vf(e,t,s,sc(),r);return kb(i),new Promise(()=>{})}_initialize(e){let t=e._key();if(this.eventManagers[t]){let{manager:r,promise:i}=this.eventManagers[t];return r?Promise.resolve(r):(pt(i,"If manager is not set, promise should be"),i)}let s=this.initAndGetManager(e);return this.eventManagers[t]={promise:s},s.catch(()=>{delete this.eventManagers[t]}),s}async initAndGetManager(e){let t=await pw(e),s=new yc(e);return t.register("authEvent",r=>(z(r?.authEvent,e,"invalid-auth-event"),{status:s.onEvent(r.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:s},this.iframes[e._key()]=t,s}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(nc,{type:nc},r=>{var i;let o=(i=r?.[0])===null||i===void 0?void 0:i[nc];o!==void 0&&t(!!o),Ue(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){let t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=sw(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return Ff()||Df()||Ac()}},np=_c,Hi=class{constructor(e){this.factorId=e}_process(e,t,s){switch(t.type){case"enroll":return this._finalizeEnroll(e,t.credential,s);case"signin":return this._finalizeSignIn(e,t.credential);default:return tt("unexpected MultiFactorSessionType")}}},vc=class n extends Hi{constructor(e){super("phone"),this.credential=e}static _fromCredential(e){return new n(e)}_finalizeEnroll(e,t,s){return Ib(e,{idToken:t,displayName:s,phoneVerificationInfo:this.credential._makeVerificationRequest()})}_finalizeSignIn(e,t){return Fb(e,{mfaPendingCredential:t,phoneVerificationInfo:this.credential._makeVerificationRequest()})}},Wi=class{constructor(){}static assertion(e){return vc._fromCredential(e)}};Wi.FACTOR_ID="phone";var Gi=class{static assertionForEnrollment(e,t){return Ki._fromSecret(e,t)}static assertionForSignIn(e,t){return Ki._fromEnrollmentId(e,t)}static async generateSecret(e){var t;let s=e;z(typeof((t=s.user)===null||t===void 0?void 0:t.auth)<"u","internal-error");let r=await Tb(s.user.auth,{idToken:s.credential,totpEnrollmentInfo:{}});return Qi._fromStartTotpMfaEnrollmentResponse(r,s.user.auth)}};Gi.FACTOR_ID="totp";var Ki=class n extends Hi{constructor(e,t,s){super("totp"),this.otp=e,this.enrollmentId=t,this.secret=s}static _fromSecret(e,t){return new n(t,void 0,e)}static _fromEnrollmentId(e,t){return new n(t,e)}async _finalizeEnroll(e,t,s){return z(typeof this.secret<"u",e,"argument-error"),Ab(e,{idToken:t,displayName:s,totpVerificationInfo:this.secret._makeTotpVerificationInfo(this.otp)})}async _finalizeSignIn(e,t){z(this.enrollmentId!==void 0&&this.otp!==void 0,e,"argument-error");let s={verificationCode:this.otp};return Bb(e,{mfaPendingCredential:t,mfaEnrollmentId:this.enrollmentId,totpVerificationInfo:s})}},Qi=class n{constructor(e,t,s,r,i,o,c){this.sessionInfo=o,this.auth=c,this.secretKey=e,this.hashingAlgorithm=t,this.codeLength=s,this.codeIntervalSeconds=r,this.enrollmentCompletionDeadline=i}static _fromStartTotpMfaEnrollmentResponse(e,t){return new n(e.totpSessionInfo.sharedSecretKey,e.totpSessionInfo.hashingAlgorithm,e.totpSessionInfo.verificationCodeLength,e.totpSessionInfo.periodSec,new Date(e.totpSessionInfo.finalizeEnrollmentTime).toUTCString(),e.totpSessionInfo.sessionInfo,t)}_makeTotpVerificationInfo(e){return{sessionInfo:this.sessionInfo,verificationCode:e}}generateQrCodeUrl(e,t){var s;let r=!1;return(vi(e)||vi(t))&&(r=!0),r&&(vi(e)&&(e=((s=this.auth.currentUser)===null||s===void 0?void 0:s.email)||"unknownuser"),vi(t)&&(t=this.auth.name)),`otpauth://totp/${t}:${e}?secret=${this.secretKey}&issuer=${t}&algorithm=${this.hashingAlgorithm}&digits=${this.codeLength}`}};function vi(n){return typeof n>"u"||n?.length===0}var bf="@firebase/auth",wf="1.10.8";var bc=class{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;let t=this.auth.onIdTokenChanged(s=>{e(s?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();let t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){z(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}};function Sw(n){switch(n){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function xw(n){kt(new Gs("auth",(e,{options:t})=>{let s=e.getProvider("app").getImmediate(),r=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:c}=s.options;z(o&&!o.includes(":"),"invalid-api-key",{appName:s.name});let l={apiKey:o,authDomain:c,clientPlatform:n,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Bf(n)},u=new lc(s,r,i,l);return ob(u,t),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,s)=>{e.getProvider("auth-internal").initialize()})),kt(new Gs("auth-internal",e=>{let t=hn(e.getProvider("auth").getImmediate());return(s=>new bc(s))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),Ge(bf,wf,Sw(n)),Ge(bf,wf,"esm2017")}var Cw=300,Rw=Ya("authIdTokenMaxAge")||Cw,Ef=null,kw=n=>async e=>{let t=e&&await e.getIdTokenResult(),s=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(s&&s>Rw)return;let r=t?.token;Ef!==r&&(Ef=r,await fetch(n,{method:r?"POST":"DELETE",headers:r?{Authorization:`Bearer ${r}`}:{}}))};function Pc(n=gi()){let e=zs(n,"auth");if(e.isInitialized())return e.getImmediate();let t=zf(n,{popupRedirectResolver:np,persistence:[Zf,Qf,Cc]}),s=Ya("authTokenSyncURL");if(s&&typeof isSecureContext=="boolean"&&isSecureContext){let i=new URL(s,location.origin);if(location.origin===i.origin){let o=kw(i.toString());Kf(t,o,()=>o(t.currentUser)),Gf(t,c=>o(c))}}let r=Kh("auth");return r&&qf(t,`http://${r}`),t}function Pw(){var n,e;return(e=(n=document.getElementsByTagName("head"))===null||n===void 0?void 0:n[0])!==null&&e!==void 0?e:document}tb({loadJS(n){return new Promise((e,t)=>{let s=document.createElement("script");s.setAttribute("src",n),s.onload=e,s.onerror=r=>{let i=Ke("internal-error");i.customData=r,t(i)},s.type="text/javascript",s.charset="UTF-8",Pw().appendChild(s)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});xw("Browser");var sp=()=>{};var ap=function(n){let e=[],t=0;for(let s=0;s<n.length;s++){let r=n.charCodeAt(s);r<128?e[t++]=r:r<2048?(e[t++]=r>>6|192,e[t++]=r&63|128):(r&64512)===55296&&s+1<n.length&&(n.charCodeAt(s+1)&64512)===56320?(r=65536+((r&1023)<<10)+(n.charCodeAt(++s)&1023),e[t++]=r>>18|240,e[t++]=r>>12&63|128,e[t++]=r>>6&63|128,e[t++]=r&63|128):(e[t++]=r>>12|224,e[t++]=r>>6&63|128,e[t++]=r&63|128)}return e},Nw=function(n){let e=[],t=0,s=0;for(;t<n.length;){let r=n[t++];if(r<128)e[s++]=String.fromCharCode(r);else if(r>191&&r<224){let i=n[t++];e[s++]=String.fromCharCode((r&31)<<6|i&63)}else if(r>239&&r<365){let i=n[t++],o=n[t++],c=n[t++],l=((r&7)<<18|(i&63)<<12|(o&63)<<6|c&63)-65536;e[s++]=String.fromCharCode(55296+(l>>10)),e[s++]=String.fromCharCode(56320+(l&1023))}else{let i=n[t++],o=n[t++];e[s++]=String.fromCharCode((r&15)<<12|(i&63)<<6|o&63)}}return e.join("")},cp={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(n,e){if(!Array.isArray(n))throw Error("encodeByteArray takes an array as a parameter");this.init_();let t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,s=[];for(let r=0;r<n.length;r+=3){let i=n[r],o=r+1<n.length,c=o?n[r+1]:0,l=r+2<n.length,u=l?n[r+2]:0,h=i>>2,y=(i&3)<<4|c>>4,m=(c&15)<<2|u>>6,v=u&63;l||(v=64,o||(m=64)),s.push(t[h],t[y],t[m],t[v])}return s.join("")},encodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(n):this.encodeByteArray(ap(n),e)},decodeString(n,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(n):Nw(this.decodeStringToByteArray(n,e))},decodeStringToByteArray(n,e){this.init_();let t=e?this.charToByteMapWebSafe_:this.charToByteMap_,s=[];for(let r=0;r<n.length;){let i=t[n.charAt(r++)],c=r<n.length?t[n.charAt(r)]:0;++r;let u=r<n.length?t[n.charAt(r)]:64;++r;let y=r<n.length?t[n.charAt(r)]:64;if(++r,i==null||c==null||u==null||y==null)throw new Nc;let m=i<<2|c>>4;if(s.push(m),u!==64){let v=c<<4&240|u>>2;if(s.push(v),y!==64){let w=u<<6&192|y;s.push(w)}}}return s},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let n=0;n<this.ENCODED_VALS.length;n++)this.byteToCharMap_[n]=this.ENCODED_VALS.charAt(n),this.charToByteMap_[this.byteToCharMap_[n]]=n,this.byteToCharMapWebSafe_[n]=this.ENCODED_VALS_WEBSAFE.charAt(n),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[n]]=n,n>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(n)]=n,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(n)]=n)}}},Nc=class extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}},Dw=function(n){let e=ap(n);return cp.encodeByteArray(e,!0)},rp=function(n){return Dw(n).replace(/\./g,"")},Ow=function(n){try{return cp.decodeString(n,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};function lp(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}var $w=()=>lp().__FIREBASE_DEFAULTS__,Lw=()=>{if(typeof process>"u"||typeof process.env>"u")return;let n=process.env.__FIREBASE_DEFAULTS__;if(n)return JSON.parse(n)},Vw=()=>{if(typeof document>"u")return;let n;try{n=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}let e=n&&Ow(n[1]);return e&&JSON.parse(e)},up=()=>{try{return sp()||$w()||Lw()||Vw()}catch(n){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${n}`);return}},Mw=n=>{var e,t;return(t=(e=up())===null||e===void 0?void 0:e.emulatorHosts)===null||t===void 0?void 0:t[n]},dp=n=>{let e=Mw(n);if(!e)return;let t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);let s=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),s]:[e.substring(0,t),s]};function Xi(n){try{return(n.startsWith("http://")||n.startsWith("https://")?new URL(n).hostname:n).endsWith(".cloudworkstations.dev")}catch{return!1}}async function hp(n){return(await fetch(n,{credentials:"include"})).ok}function fp(n,e){if(n.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');let t={alg:"none",type:"JWT"},s=e||"demo-project",r=n.iat||0,i=n.sub||n.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");let o=Object.assign({iss:`https://securetoken.google.com/${s}`,aud:s,iat:r,exp:r+3600,auth_time:r,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},n);return[rp(JSON.stringify(t)),rp(JSON.stringify(o)),""].join(".")}var dr={};function Fw(){let n={prod:[],emulator:[]};for(let e of Object.keys(dr))dr[e]?n.emulator.push(e):n.prod.push(e);return n}function Bw(n){let e=document.getElementById(n),t=!1;return e||(e=document.createElement("div"),e.setAttribute("id",n),t=!0),{created:t,element:e}}var ip=!1;function pp(n,e){if(typeof window>"u"||typeof document>"u"||!Xi(window.location.host)||dr[n]===e||dr[n]||ip)return;dr[n]=e;function t(m){return`__firebase__banner__${m}`}let s="__firebase__banner",i=Fw().prod.length>0;function o(){let m=document.getElementById(s);m&&m.remove()}function c(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function l(m,v){m.setAttribute("width","24"),m.setAttribute("id",v),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function u(){let m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{ip=!0,o()},m}function h(m,v){m.setAttribute("id",v),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function y(){let m=Bw(s),v=t("text"),w=document.getElementById(v)||document.createElement("span"),A=t("learnmore"),T=document.getElementById(A)||document.createElement("a"),k=t("preprendIcon"),O=document.getElementById(k)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){let V=m.element;c(V),h(T,A);let F=u();l(O,k),V.append(O,w,T,F),document.body.appendChild(V)}i?(w.innerText="Preview backend disconnected.",O.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(O.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,w.innerText="Preview backend running in this workspace."),w.setAttribute("id",v)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",y):y()}function mp(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Uw(){var n;let e=(n=up())===null||n===void 0?void 0:n.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function gp(){return!Uw()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}var jw="FirebaseError",hr=class n extends Error{constructor(e,t,s){super(t),this.code=e,this.customData=s,this.name=jw,Object.setPrototypeOf(this,n.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Dc.prototype.create)}},Dc=class{constructor(e,t,s){this.service=e,this.serviceName=t,this.errors=s}create(e,...t){let s=t[0]||{},r=`${this.service}/${e}`,i=this.errors[e],o=i?zw(i,s):"Error",c=`${this.serviceName}: ${o} (${r}).`;return new hr(r,c,s)}};function zw(n,e){return n.replace(qw,(t,s)=>{let r=e[s];return r!=null?String(r):`<${s}?>`})}var qw=/\{\$([^}]+)}/g;function Oc(n,e){if(n===e)return!0;let t=Object.keys(n),s=Object.keys(e);for(let r of t){if(!s.includes(r))return!1;let i=n[r],o=e[r];if(op(i)&&op(o)){if(!Oc(i,o))return!1}else if(i!==o)return!1}for(let r of s)if(!t.includes(r))return!1;return!0}function op(n){return n!==null&&typeof n=="object"}var I1=14400*1e3;function Qe(n){return n&&n._delegate?n._delegate:n}var Zi=class{constructor(e,t,s){this.name=e,this.instanceFactory=t,this.type=s,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}};var Hw=[],te;(function(n){n[n.DEBUG=0]="DEBUG",n[n.VERBOSE=1]="VERBOSE",n[n.INFO=2]="INFO",n[n.WARN=3]="WARN",n[n.ERROR=4]="ERROR",n[n.SILENT=5]="SILENT"})(te||(te={}));var Ww={debug:te.DEBUG,verbose:te.VERBOSE,info:te.INFO,warn:te.WARN,error:te.ERROR,silent:te.SILENT},Gw=te.INFO,Kw={[te.DEBUG]:"log",[te.VERBOSE]:"log",[te.INFO]:"info",[te.WARN]:"warn",[te.ERROR]:"error"},Qw=(n,e,...t)=>{if(e<n.logLevel)return;let s=new Date().toISOString(),r=Kw[e];if(r)console[r](`[${s}]  ${n.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)},eo=class{constructor(e){this.name=e,this._logLevel=Gw,this._logHandler=Qw,this._userLogHandler=null,Hw.push(this)}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in te))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Ww[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,te.DEBUG,...e),this._logHandler(this,te.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,te.VERBOSE,...e),this._logHandler(this,te.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,te.INFO,...e),this._logHandler(this,te.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,te.WARN,...e),this._logHandler(this,te.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,te.ERROR,...e),this._logHandler(this,te.ERROR,...e)}};var yp=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},_p={};var mt,$c;(function(){var n;function e(S,b){function E(){}E.prototype=b.prototype,S.D=b.prototype,S.prototype=new E,S.prototype.constructor=S,S.C=function(x,C,P){for(var I=Array(arguments.length-2),Te=2;Te<arguments.length;Te++)I[Te-2]=arguments[Te];return b.prototype[C].apply(x,I)}}function t(){this.blockSize=-1}function s(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(s,t),s.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function r(S,b,E){E||(E=0);var x=Array(16);if(typeof b=="string")for(var C=0;16>C;++C)x[C]=b.charCodeAt(E++)|b.charCodeAt(E++)<<8|b.charCodeAt(E++)<<16|b.charCodeAt(E++)<<24;else for(C=0;16>C;++C)x[C]=b[E++]|b[E++]<<8|b[E++]<<16|b[E++]<<24;b=S.g[0],E=S.g[1],C=S.g[2];var P=S.g[3],I=b+(P^E&(C^P))+x[0]+3614090360&4294967295;b=E+(I<<7&4294967295|I>>>25),I=P+(C^b&(E^C))+x[1]+3905402710&4294967295,P=b+(I<<12&4294967295|I>>>20),I=C+(E^P&(b^E))+x[2]+606105819&4294967295,C=P+(I<<17&4294967295|I>>>15),I=E+(b^C&(P^b))+x[3]+3250441966&4294967295,E=C+(I<<22&4294967295|I>>>10),I=b+(P^E&(C^P))+x[4]+4118548399&4294967295,b=E+(I<<7&4294967295|I>>>25),I=P+(C^b&(E^C))+x[5]+1200080426&4294967295,P=b+(I<<12&4294967295|I>>>20),I=C+(E^P&(b^E))+x[6]+2821735955&4294967295,C=P+(I<<17&4294967295|I>>>15),I=E+(b^C&(P^b))+x[7]+4249261313&4294967295,E=C+(I<<22&4294967295|I>>>10),I=b+(P^E&(C^P))+x[8]+1770035416&4294967295,b=E+(I<<7&4294967295|I>>>25),I=P+(C^b&(E^C))+x[9]+2336552879&4294967295,P=b+(I<<12&4294967295|I>>>20),I=C+(E^P&(b^E))+x[10]+4294925233&4294967295,C=P+(I<<17&4294967295|I>>>15),I=E+(b^C&(P^b))+x[11]+2304563134&4294967295,E=C+(I<<22&4294967295|I>>>10),I=b+(P^E&(C^P))+x[12]+1804603682&4294967295,b=E+(I<<7&4294967295|I>>>25),I=P+(C^b&(E^C))+x[13]+4254626195&4294967295,P=b+(I<<12&4294967295|I>>>20),I=C+(E^P&(b^E))+x[14]+2792965006&4294967295,C=P+(I<<17&4294967295|I>>>15),I=E+(b^C&(P^b))+x[15]+1236535329&4294967295,E=C+(I<<22&4294967295|I>>>10),I=b+(C^P&(E^C))+x[1]+4129170786&4294967295,b=E+(I<<5&4294967295|I>>>27),I=P+(E^C&(b^E))+x[6]+3225465664&4294967295,P=b+(I<<9&4294967295|I>>>23),I=C+(b^E&(P^b))+x[11]+643717713&4294967295,C=P+(I<<14&4294967295|I>>>18),I=E+(P^b&(C^P))+x[0]+3921069994&4294967295,E=C+(I<<20&4294967295|I>>>12),I=b+(C^P&(E^C))+x[5]+3593408605&4294967295,b=E+(I<<5&4294967295|I>>>27),I=P+(E^C&(b^E))+x[10]+38016083&4294967295,P=b+(I<<9&4294967295|I>>>23),I=C+(b^E&(P^b))+x[15]+3634488961&4294967295,C=P+(I<<14&4294967295|I>>>18),I=E+(P^b&(C^P))+x[4]+3889429448&4294967295,E=C+(I<<20&4294967295|I>>>12),I=b+(C^P&(E^C))+x[9]+568446438&4294967295,b=E+(I<<5&4294967295|I>>>27),I=P+(E^C&(b^E))+x[14]+3275163606&4294967295,P=b+(I<<9&4294967295|I>>>23),I=C+(b^E&(P^b))+x[3]+4107603335&4294967295,C=P+(I<<14&4294967295|I>>>18),I=E+(P^b&(C^P))+x[8]+1163531501&4294967295,E=C+(I<<20&4294967295|I>>>12),I=b+(C^P&(E^C))+x[13]+2850285829&4294967295,b=E+(I<<5&4294967295|I>>>27),I=P+(E^C&(b^E))+x[2]+4243563512&4294967295,P=b+(I<<9&4294967295|I>>>23),I=C+(b^E&(P^b))+x[7]+1735328473&4294967295,C=P+(I<<14&4294967295|I>>>18),I=E+(P^b&(C^P))+x[12]+2368359562&4294967295,E=C+(I<<20&4294967295|I>>>12),I=b+(E^C^P)+x[5]+4294588738&4294967295,b=E+(I<<4&4294967295|I>>>28),I=P+(b^E^C)+x[8]+2272392833&4294967295,P=b+(I<<11&4294967295|I>>>21),I=C+(P^b^E)+x[11]+1839030562&4294967295,C=P+(I<<16&4294967295|I>>>16),I=E+(C^P^b)+x[14]+4259657740&4294967295,E=C+(I<<23&4294967295|I>>>9),I=b+(E^C^P)+x[1]+2763975236&4294967295,b=E+(I<<4&4294967295|I>>>28),I=P+(b^E^C)+x[4]+1272893353&4294967295,P=b+(I<<11&4294967295|I>>>21),I=C+(P^b^E)+x[7]+4139469664&4294967295,C=P+(I<<16&4294967295|I>>>16),I=E+(C^P^b)+x[10]+3200236656&4294967295,E=C+(I<<23&4294967295|I>>>9),I=b+(E^C^P)+x[13]+681279174&4294967295,b=E+(I<<4&4294967295|I>>>28),I=P+(b^E^C)+x[0]+3936430074&4294967295,P=b+(I<<11&4294967295|I>>>21),I=C+(P^b^E)+x[3]+3572445317&4294967295,C=P+(I<<16&4294967295|I>>>16),I=E+(C^P^b)+x[6]+76029189&4294967295,E=C+(I<<23&4294967295|I>>>9),I=b+(E^C^P)+x[9]+3654602809&4294967295,b=E+(I<<4&4294967295|I>>>28),I=P+(b^E^C)+x[12]+3873151461&4294967295,P=b+(I<<11&4294967295|I>>>21),I=C+(P^b^E)+x[15]+530742520&4294967295,C=P+(I<<16&4294967295|I>>>16),I=E+(C^P^b)+x[2]+3299628645&4294967295,E=C+(I<<23&4294967295|I>>>9),I=b+(C^(E|~P))+x[0]+4096336452&4294967295,b=E+(I<<6&4294967295|I>>>26),I=P+(E^(b|~C))+x[7]+1126891415&4294967295,P=b+(I<<10&4294967295|I>>>22),I=C+(b^(P|~E))+x[14]+2878612391&4294967295,C=P+(I<<15&4294967295|I>>>17),I=E+(P^(C|~b))+x[5]+4237533241&4294967295,E=C+(I<<21&4294967295|I>>>11),I=b+(C^(E|~P))+x[12]+1700485571&4294967295,b=E+(I<<6&4294967295|I>>>26),I=P+(E^(b|~C))+x[3]+2399980690&4294967295,P=b+(I<<10&4294967295|I>>>22),I=C+(b^(P|~E))+x[10]+4293915773&4294967295,C=P+(I<<15&4294967295|I>>>17),I=E+(P^(C|~b))+x[1]+2240044497&4294967295,E=C+(I<<21&4294967295|I>>>11),I=b+(C^(E|~P))+x[8]+1873313359&4294967295,b=E+(I<<6&4294967295|I>>>26),I=P+(E^(b|~C))+x[15]+4264355552&4294967295,P=b+(I<<10&4294967295|I>>>22),I=C+(b^(P|~E))+x[6]+2734768916&4294967295,C=P+(I<<15&4294967295|I>>>17),I=E+(P^(C|~b))+x[13]+1309151649&4294967295,E=C+(I<<21&4294967295|I>>>11),I=b+(C^(E|~P))+x[4]+4149444226&4294967295,b=E+(I<<6&4294967295|I>>>26),I=P+(E^(b|~C))+x[11]+3174756917&4294967295,P=b+(I<<10&4294967295|I>>>22),I=C+(b^(P|~E))+x[2]+718787259&4294967295,C=P+(I<<15&4294967295|I>>>17),I=E+(P^(C|~b))+x[9]+3951481745&4294967295,S.g[0]=S.g[0]+b&4294967295,S.g[1]=S.g[1]+(C+(I<<21&4294967295|I>>>11))&4294967295,S.g[2]=S.g[2]+C&4294967295,S.g[3]=S.g[3]+P&4294967295}s.prototype.u=function(S,b){b===void 0&&(b=S.length);for(var E=b-this.blockSize,x=this.B,C=this.h,P=0;P<b;){if(C==0)for(;P<=E;)r(this,S,P),P+=this.blockSize;if(typeof S=="string"){for(;P<b;)if(x[C++]=S.charCodeAt(P++),C==this.blockSize){r(this,x),C=0;break}}else for(;P<b;)if(x[C++]=S[P++],C==this.blockSize){r(this,x),C=0;break}}this.h=C,this.o+=b},s.prototype.v=function(){var S=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);S[0]=128;for(var b=1;b<S.length-8;++b)S[b]=0;var E=8*this.o;for(b=S.length-8;b<S.length;++b)S[b]=E&255,E/=256;for(this.u(S),S=Array(16),b=E=0;4>b;++b)for(var x=0;32>x;x+=8)S[E++]=this.g[b]>>>x&255;return S};function i(S,b){var E=c;return Object.prototype.hasOwnProperty.call(E,S)?E[S]:E[S]=b(S)}function o(S,b){this.h=b;for(var E=[],x=!0,C=S.length-1;0<=C;C--){var P=S[C]|0;x&&P==b||(E[C]=P,x=!1)}this.g=E}var c={};function l(S){return-128<=S&&128>S?i(S,function(b){return new o([b|0],0>b?-1:0)}):new o([S|0],0>S?-1:0)}function u(S){if(isNaN(S)||!isFinite(S))return y;if(0>S)return T(u(-S));for(var b=[],E=1,x=0;S>=E;x++)b[x]=S/E|0,E*=4294967296;return new o(b,0)}function h(S,b){if(S.length==0)throw Error("number format error: empty string");if(b=b||10,2>b||36<b)throw Error("radix out of range: "+b);if(S.charAt(0)=="-")return T(h(S.substring(1),b));if(0<=S.indexOf("-"))throw Error('number format error: interior "-" character');for(var E=u(Math.pow(b,8)),x=y,C=0;C<S.length;C+=8){var P=Math.min(8,S.length-C),I=parseInt(S.substring(C,C+P),b);8>P?(P=u(Math.pow(b,P)),x=x.j(P).add(u(I))):(x=x.j(E),x=x.add(u(I)))}return x}var y=l(0),m=l(1),v=l(16777216);n=o.prototype,n.m=function(){if(A(this))return-T(this).m();for(var S=0,b=1,E=0;E<this.g.length;E++){var x=this.i(E);S+=(0<=x?x:4294967296+x)*b,b*=4294967296}return S},n.toString=function(S){if(S=S||10,2>S||36<S)throw Error("radix out of range: "+S);if(w(this))return"0";if(A(this))return"-"+T(this).toString(S);for(var b=u(Math.pow(S,6)),E=this,x="";;){var C=F(E,b).g;E=k(E,C.j(b));var P=((0<E.g.length?E.g[0]:E.h)>>>0).toString(S);if(E=C,w(E))return P+x;for(;6>P.length;)P="0"+P;x=P+x}},n.i=function(S){return 0>S?0:S<this.g.length?this.g[S]:this.h};function w(S){if(S.h!=0)return!1;for(var b=0;b<S.g.length;b++)if(S.g[b]!=0)return!1;return!0}function A(S){return S.h==-1}n.l=function(S){return S=k(this,S),A(S)?-1:w(S)?0:1};function T(S){for(var b=S.g.length,E=[],x=0;x<b;x++)E[x]=~S.g[x];return new o(E,~S.h).add(m)}n.abs=function(){return A(this)?T(this):this},n.add=function(S){for(var b=Math.max(this.g.length,S.g.length),E=[],x=0,C=0;C<=b;C++){var P=x+(this.i(C)&65535)+(S.i(C)&65535),I=(P>>>16)+(this.i(C)>>>16)+(S.i(C)>>>16);x=I>>>16,P&=65535,I&=65535,E[C]=I<<16|P}return new o(E,E[E.length-1]&-2147483648?-1:0)};function k(S,b){return S.add(T(b))}n.j=function(S){if(w(this)||w(S))return y;if(A(this))return A(S)?T(this).j(T(S)):T(T(this).j(S));if(A(S))return T(this.j(T(S)));if(0>this.l(v)&&0>S.l(v))return u(this.m()*S.m());for(var b=this.g.length+S.g.length,E=[],x=0;x<2*b;x++)E[x]=0;for(x=0;x<this.g.length;x++)for(var C=0;C<S.g.length;C++){var P=this.i(x)>>>16,I=this.i(x)&65535,Te=S.i(C)>>>16,Ne=S.i(C)&65535;E[2*x+2*C]+=I*Ne,O(E,2*x+2*C),E[2*x+2*C+1]+=P*Ne,O(E,2*x+2*C+1),E[2*x+2*C+1]+=I*Te,O(E,2*x+2*C+1),E[2*x+2*C+2]+=P*Te,O(E,2*x+2*C+2)}for(x=0;x<b;x++)E[x]=E[2*x+1]<<16|E[2*x];for(x=b;x<2*b;x++)E[x]=0;return new o(E,0)};function O(S,b){for(;(S[b]&65535)!=S[b];)S[b+1]+=S[b]>>>16,S[b]&=65535,b++}function V(S,b){this.g=S,this.h=b}function F(S,b){if(w(b))throw Error("division by zero");if(w(S))return new V(y,y);if(A(S))return b=F(T(S),b),new V(T(b.g),T(b.h));if(A(b))return b=F(S,T(b)),new V(T(b.g),b.h);if(30<S.g.length){if(A(S)||A(b))throw Error("slowDivide_ only works with positive integers.");for(var E=m,x=b;0>=x.l(S);)E=K(E),x=K(x);var C=W(E,1),P=W(x,1);for(x=W(x,2),E=W(E,2);!w(x);){var I=P.add(x);0>=I.l(S)&&(C=C.add(E),P=I),x=W(x,1),E=W(E,1)}return b=k(S,C.j(b)),new V(C,b)}for(C=y;0<=S.l(b);){for(E=Math.max(1,Math.floor(S.m()/b.m())),x=Math.ceil(Math.log(E)/Math.LN2),x=48>=x?1:Math.pow(2,x-48),P=u(E),I=P.j(b);A(I)||0<I.l(S);)E-=x,P=u(E),I=P.j(b);w(P)&&(P=m),C=C.add(P),S=k(S,I)}return new V(C,S)}n.A=function(S){return F(this,S).h},n.and=function(S){for(var b=Math.max(this.g.length,S.g.length),E=[],x=0;x<b;x++)E[x]=this.i(x)&S.i(x);return new o(E,this.h&S.h)},n.or=function(S){for(var b=Math.max(this.g.length,S.g.length),E=[],x=0;x<b;x++)E[x]=this.i(x)|S.i(x);return new o(E,this.h|S.h)},n.xor=function(S){for(var b=Math.max(this.g.length,S.g.length),E=[],x=0;x<b;x++)E[x]=this.i(x)^S.i(x);return new o(E,this.h^S.h)};function K(S){for(var b=S.g.length+1,E=[],x=0;x<b;x++)E[x]=S.i(x)<<1|S.i(x-1)>>>31;return new o(E,S.h)}function W(S,b){var E=b>>5;b%=32;for(var x=S.g.length-E,C=[],P=0;P<x;P++)C[P]=0<b?S.i(P+E)>>>b|S.i(P+E+1)<<32-b:S.i(P+E);return new o(C,S.h)}s.prototype.digest=s.prototype.v,s.prototype.reset=s.prototype.s,s.prototype.update=s.prototype.u,$c=_p.Md5=s,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=u,o.fromString=h,mt=_p.Integer=o}).apply(typeof yp<"u"?yp:typeof self<"u"?self:typeof window<"u"?window:{});var to=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{},gt={};var Lc,Jw,zn,Vc,fr,no,Mc,Fc,Bc;(function(){var n,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,d,f){return a==Array.prototype||a==Object.prototype||(a[d]=f.value),a};function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof to=="object"&&to];for(var d=0;d<a.length;++d){var f=a[d];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var s=t(this);function r(a,d){if(d)e:{var f=s;a=a.split(".");for(var _=0;_<a.length-1;_++){var R=a[_];if(!(R in f))break e;f=f[R]}a=a[a.length-1],_=f[a],d=d(_),d!=_&&d!=null&&e(f,a,{configurable:!0,writable:!0,value:d})}}function i(a,d){a instanceof String&&(a+="");var f=0,_=!1,R={next:function(){if(!_&&f<a.length){var N=f++;return{value:d(N,a[N]),done:!1}}return _=!0,{done:!0,value:void 0}}};return R[Symbol.iterator]=function(){return R},R}r("Array.prototype.values",function(a){return a||function(){return i(this,function(d,f){return f})}});var o=o||{},c=this||self;function l(a){var d=typeof a;return d=d!="object"?d:a?Array.isArray(a)?"array":d:"null",d=="array"||d=="object"&&typeof a.length=="number"}function u(a){var d=typeof a;return d=="object"&&a!=null||d=="function"}function h(a,d,f){return a.call.apply(a.bind,arguments)}function y(a,d,f){if(!a)throw Error();if(2<arguments.length){var _=Array.prototype.slice.call(arguments,2);return function(){var R=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(R,_),a.apply(d,R)}}return function(){return a.apply(d,arguments)}}function m(a,d,f){return m=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?h:y,m.apply(null,arguments)}function v(a,d){var f=Array.prototype.slice.call(arguments,1);return function(){var _=f.slice();return _.push.apply(_,arguments),a.apply(this,_)}}function w(a,d){function f(){}f.prototype=d.prototype,a.aa=d.prototype,a.prototype=new f,a.prototype.constructor=a,a.Qb=function(_,R,N){for(var M=Array(arguments.length-2),oe=2;oe<arguments.length;oe++)M[oe-2]=arguments[oe];return d.prototype[R].apply(_,M)}}function A(a){let d=a.length;if(0<d){let f=Array(d);for(let _=0;_<d;_++)f[_]=a[_];return f}return[]}function T(a,d){for(let f=1;f<arguments.length;f++){let _=arguments[f];if(l(_)){let R=a.length||0,N=_.length||0;a.length=R+N;for(let M=0;M<N;M++)a[R+M]=_[M]}else a.push(_)}}class k{constructor(d,f){this.i=d,this.j=f,this.h=0,this.g=null}get(){let d;return 0<this.h?(this.h--,d=this.g,this.g=d.next,d.next=null):d=this.i(),d}}function O(a){return/^[\s\xa0]*$/.test(a)}function V(){var a=c.navigator;return a&&(a=a.userAgent)?a:""}function F(a){return F[" "](a),a}F[" "]=function(){};var K=V().indexOf("Gecko")!=-1&&!(V().toLowerCase().indexOf("webkit")!=-1&&V().indexOf("Edge")==-1)&&!(V().indexOf("Trident")!=-1||V().indexOf("MSIE")!=-1)&&V().indexOf("Edge")==-1;function W(a,d,f){for(let _ in a)d.call(f,a[_],_,a)}function S(a,d){for(let f in a)d.call(void 0,a[f],f,a)}function b(a){let d={};for(let f in a)d[f]=a[f];return d}let E="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function x(a,d){let f,_;for(let R=1;R<arguments.length;R++){_=arguments[R];for(f in _)a[f]=_[f];for(let N=0;N<E.length;N++)f=E[N],Object.prototype.hasOwnProperty.call(_,f)&&(a[f]=_[f])}}function C(a){var d=1;a=a.split(":");let f=[];for(;0<d&&a.length;)f.push(a.shift()),d--;return a.length&&f.push(a.join(":")),f}function P(a){c.setTimeout(()=>{throw a},0)}function I(){var a=Xe;let d=null;return a.g&&(d=a.g,a.g=a.g.next,a.g||(a.h=null),d.next=null),d}class Te{constructor(){this.h=this.g=null}add(d,f){let _=Ne.get();_.set(d,f),this.h?this.h.next=_:this.g=_,this.h=_}}var Ne=new k(()=>new Dn,a=>a.reset());class Dn{constructor(){this.next=this.g=this.h=null}set(d,f){this.h=d,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let Gt,Be=!1,Xe=new Te,lt=()=>{let a=c.Promise.resolve(void 0);Gt=()=>{a.then(L)}};var L=()=>{for(var a;a=I();){try{a.h.call(a.g)}catch(f){P(f)}var d=Ne;d.j(a),100>d.h&&(d.h++,a.next=d.g,d.g=a)}Be=!1};function Z(){this.s=this.s,this.C=this.C}Z.prototype.s=!1,Z.prototype.ma=function(){this.s||(this.s=!0,this.N())},Z.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function q(a,d){this.type=a,this.g=this.target=d,this.defaultPrevented=!1}q.prototype.h=function(){this.defaultPrevented=!0};var qe=(function(){if(!c.addEventListener||!Object.defineProperty)return!1;var a=!1,d=Object.defineProperty({},"passive",{get:function(){a=!0}});try{let f=()=>{};c.addEventListener("test",f,d),c.removeEventListener("test",f,d)}catch{}return a})();function He(a,d){if(q.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var f=this.type=a.type,_=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=d,d=a.relatedTarget){if(K){e:{try{F(d.nodeName);var R=!0;break e}catch{}R=!1}R||(d=null)}}else f=="mouseover"?d=a.fromElement:f=="mouseout"&&(d=a.toElement);this.relatedTarget=d,_?(this.clientX=_.clientX!==void 0?_.clientX:_.pageX,this.clientY=_.clientY!==void 0?_.clientY:_.pageY,this.screenX=_.screenX||0,this.screenY=_.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:Wr[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&He.aa.h.call(this)}}w(He,q);var Wr={2:"touch",3:"pen",4:"mouse"};He.prototype.h=function(){He.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var Ss="closure_listenable_"+(1e6*Math.random()|0),ky=0;function Py(a,d,f,_,R){this.listener=a,this.proxy=null,this.src=d,this.type=f,this.capture=!!_,this.ha=R,this.key=++ky,this.da=this.fa=!1}function Gr(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Kr(a){this.src=a,this.g={},this.h=0}Kr.prototype.add=function(a,d,f,_,R){var N=a.toString();a=this.g[N],a||(a=this.g[N]=[],this.h++);var M=oa(a,d,_,R);return-1<M?(d=a[M],f||(d.fa=!1)):(d=new Py(d,this.src,N,!!_,R),d.fa=f,a.push(d)),d};function ia(a,d){var f=d.type;if(f in a.g){var _=a.g[f],R=Array.prototype.indexOf.call(_,d,void 0),N;(N=0<=R)&&Array.prototype.splice.call(_,R,1),N&&(Gr(d),a.g[f].length==0&&(delete a.g[f],a.h--))}}function oa(a,d,f,_){for(var R=0;R<a.length;++R){var N=a[R];if(!N.da&&N.listener==d&&N.capture==!!f&&N.ha==_)return R}return-1}var aa="closure_lm_"+(1e6*Math.random()|0),ca={};function Id(a,d,f,_,R){if(_&&_.once)return Ad(a,d,f,_,R);if(Array.isArray(d)){for(var N=0;N<d.length;N++)Id(a,d[N],f,_,R);return null}return f=ha(f),a&&a[Ss]?a.K(d,f,u(_)?!!_.capture:!!_,R):Td(a,d,f,!1,_,R)}function Td(a,d,f,_,R,N){if(!d)throw Error("Invalid event type");var M=u(R)?!!R.capture:!!R,oe=ua(a);if(oe||(a[aa]=oe=new Kr(a)),f=oe.add(d,f,_,M,N),f.proxy)return f;if(_=Ny(),f.proxy=_,_.src=a,_.listener=f,a.addEventListener)qe||(R=M),R===void 0&&(R=!1),a.addEventListener(d.toString(),_,R);else if(a.attachEvent)a.attachEvent(xd(d.toString()),_);else if(a.addListener&&a.removeListener)a.addListener(_);else throw Error("addEventListener and attachEvent are unavailable.");return f}function Ny(){function a(f){return d.call(a.src,a.listener,f)}let d=Dy;return a}function Ad(a,d,f,_,R){if(Array.isArray(d)){for(var N=0;N<d.length;N++)Ad(a,d[N],f,_,R);return null}return f=ha(f),a&&a[Ss]?a.L(d,f,u(_)?!!_.capture:!!_,R):Td(a,d,f,!0,_,R)}function Sd(a,d,f,_,R){if(Array.isArray(d))for(var N=0;N<d.length;N++)Sd(a,d[N],f,_,R);else _=u(_)?!!_.capture:!!_,f=ha(f),a&&a[Ss]?(a=a.i,d=String(d).toString(),d in a.g&&(N=a.g[d],f=oa(N,f,_,R),-1<f&&(Gr(N[f]),Array.prototype.splice.call(N,f,1),N.length==0&&(delete a.g[d],a.h--)))):a&&(a=ua(a))&&(d=a.g[d.toString()],a=-1,d&&(a=oa(d,f,_,R)),(f=-1<a?d[a]:null)&&la(f))}function la(a){if(typeof a!="number"&&a&&!a.da){var d=a.src;if(d&&d[Ss])ia(d.i,a);else{var f=a.type,_=a.proxy;d.removeEventListener?d.removeEventListener(f,_,a.capture):d.detachEvent?d.detachEvent(xd(f),_):d.addListener&&d.removeListener&&d.removeListener(_),(f=ua(d))?(ia(f,a),f.h==0&&(f.src=null,d[aa]=null)):Gr(a)}}}function xd(a){return a in ca?ca[a]:ca[a]="on"+a}function Dy(a,d){if(a.da)a=!0;else{d=new He(d,this);var f=a.listener,_=a.ha||a.src;a.fa&&la(a),a=f.call(_,d)}return a}function ua(a){return a=a[aa],a instanceof Kr?a:null}var da="__closure_events_fn_"+(1e9*Math.random()>>>0);function ha(a){return typeof a=="function"?a:(a[da]||(a[da]=function(d){return a.handleEvent(d)}),a[da])}function Ae(){Z.call(this),this.i=new Kr(this),this.M=this,this.F=null}w(Ae,Z),Ae.prototype[Ss]=!0,Ae.prototype.removeEventListener=function(a,d,f,_){Sd(this,a,d,f,_)};function De(a,d){var f,_=a.F;if(_)for(f=[];_;_=_.F)f.push(_);if(a=a.M,_=d.type||d,typeof d=="string")d=new q(d,a);else if(d instanceof q)d.target=d.target||a;else{var R=d;d=new q(_,a),x(d,R)}if(R=!0,f)for(var N=f.length-1;0<=N;N--){var M=d.g=f[N];R=Qr(M,_,!0,d)&&R}if(M=d.g=a,R=Qr(M,_,!0,d)&&R,R=Qr(M,_,!1,d)&&R,f)for(N=0;N<f.length;N++)M=d.g=f[N],R=Qr(M,_,!1,d)&&R}Ae.prototype.N=function(){if(Ae.aa.N.call(this),this.i){var a=this.i,d;for(d in a.g){for(var f=a.g[d],_=0;_<f.length;_++)Gr(f[_]);delete a.g[d],a.h--}}this.F=null},Ae.prototype.K=function(a,d,f,_){return this.i.add(String(a),d,!1,f,_)},Ae.prototype.L=function(a,d,f,_){return this.i.add(String(a),d,!0,f,_)};function Qr(a,d,f,_){if(d=a.i.g[String(d)],!d)return!0;d=d.concat();for(var R=!0,N=0;N<d.length;++N){var M=d[N];if(M&&!M.da&&M.capture==f){var oe=M.listener,Ee=M.ha||M.src;M.fa&&ia(a.i,M),R=oe.call(Ee,_)!==!1&&R}}return R&&!_.defaultPrevented}function Cd(a,d,f){if(typeof a=="function")f&&(a=m(a,f));else if(a&&typeof a.handleEvent=="function")a=m(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(d)?-1:c.setTimeout(a,d||0)}function Rd(a){a.g=Cd(()=>{a.g=null,a.i&&(a.i=!1,Rd(a))},a.l);let d=a.h;a.h=null,a.m.apply(null,d)}class Oy extends Z{constructor(d,f){super(),this.m=d,this.l=f,this.h=null,this.i=!1,this.g=null}j(d){this.h=arguments,this.g?this.i=!0:Rd(this)}N(){super.N(),this.g&&(c.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function xs(a){Z.call(this),this.h=a,this.g={}}w(xs,Z);var kd=[];function Pd(a){W(a.g,function(d,f){this.g.hasOwnProperty(f)&&la(d)},a),a.g={}}xs.prototype.N=function(){xs.aa.N.call(this),Pd(this)},xs.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var fa=c.JSON.stringify,$y=c.JSON.parse,Ly=class{stringify(a){return c.JSON.stringify(a,void 0)}parse(a){return c.JSON.parse(a,void 0)}};function pa(){}pa.prototype.h=null;function Nd(a){return a.h||(a.h=a.i())}function Dd(){}var Cs={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function ma(){q.call(this,"d")}w(ma,q);function ga(){q.call(this,"c")}w(ga,q);var Kt={},Od=null;function Jr(){return Od=Od||new Ae}Kt.La="serverreachability";function $d(a){q.call(this,Kt.La,a)}w($d,q);function Rs(a){let d=Jr();De(d,new $d(d))}Kt.STAT_EVENT="statevent";function Ld(a,d){q.call(this,Kt.STAT_EVENT,a),this.stat=d}w(Ld,q);function Oe(a){let d=Jr();De(d,new Ld(d,a))}Kt.Ma="timingevent";function Vd(a,d){q.call(this,Kt.Ma,a),this.size=d}w(Vd,q);function ks(a,d){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return c.setTimeout(function(){a()},d)}function Ps(){this.g=!0}Ps.prototype.xa=function(){this.g=!1};function Vy(a,d,f,_,R,N){a.info(function(){if(a.g)if(N)for(var M="",oe=N.split("&"),Ee=0;Ee<oe.length;Ee++){var se=oe[Ee].split("=");if(1<se.length){var Se=se[0];se=se[1];var xe=Se.split("_");M=2<=xe.length&&xe[1]=="type"?M+(Se+"="+se+"&"):M+(Se+"=redacted&")}}else M=null;else M=N;return"XMLHTTP REQ ("+_+") [attempt "+R+"]: "+d+`
`+f+`
`+M})}function My(a,d,f,_,R,N,M){a.info(function(){return"XMLHTTP RESP ("+_+") [ attempt "+R+"]: "+d+`
`+f+`
`+N+" "+M})}function On(a,d,f,_){a.info(function(){return"XMLHTTP TEXT ("+d+"): "+By(a,f)+(_?" "+_:"")})}function Fy(a,d){a.info(function(){return"TIMEOUT: "+d})}Ps.prototype.info=function(){};function By(a,d){if(!a.g)return d;if(!d)return null;try{var f=JSON.parse(d);if(f){for(a=0;a<f.length;a++)if(Array.isArray(f[a])){var _=f[a];if(!(2>_.length)){var R=_[1];if(Array.isArray(R)&&!(1>R.length)){var N=R[0];if(N!="noop"&&N!="stop"&&N!="close")for(var M=1;M<R.length;M++)R[M]=""}}}}return fa(f)}catch{return d}}var Yr={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Md={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},ya;function Xr(){}w(Xr,pa),Xr.prototype.g=function(){return new XMLHttpRequest},Xr.prototype.i=function(){return{}},ya=new Xr;function St(a,d,f,_){this.j=a,this.i=d,this.l=f,this.R=_||1,this.U=new xs(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Fd}function Fd(){this.i=null,this.g="",this.h=!1}var Bd={},_a={};function va(a,d,f){a.L=1,a.v=ni(ut(d)),a.m=f,a.P=!0,Ud(a,null)}function Ud(a,d){a.F=Date.now(),Zr(a),a.A=ut(a.v);var f=a.A,_=a.R;Array.isArray(_)||(_=[String(_)]),th(f.i,"t",_),a.C=0,f=a.j.J,a.h=new Fd,a.g=vh(a.j,f?d:null,!a.m),0<a.O&&(a.M=new Oy(m(a.Y,a,a.g),a.O)),d=a.U,f=a.g,_=a.ca;var R="readystatechange";Array.isArray(R)||(R&&(kd[0]=R.toString()),R=kd);for(var N=0;N<R.length;N++){var M=Id(f,R[N],_||d.handleEvent,!1,d.h||d);if(!M)break;d.g[M.key]=M}d=a.H?b(a.H):{},a.m?(a.u||(a.u="POST"),d["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,d)):(a.u="GET",a.g.ea(a.A,a.u,null,d)),Rs(),Vy(a.i,a.u,a.A,a.l,a.R,a.m)}St.prototype.ca=function(a){a=a.target;let d=this.M;d&&dt(a)==3?d.j():this.Y(a)},St.prototype.Y=function(a){try{if(a==this.g)e:{let xe=dt(this.g);var d=this.g.Ba();let Vn=this.g.Z();if(!(3>xe)&&(xe!=3||this.g&&(this.h.h||this.g.oa()||ch(this.g)))){this.J||xe!=4||d==7||(d==8||0>=Vn?Rs(3):Rs(2)),ba(this);var f=this.g.Z();this.X=f;t:if(jd(this)){var _=ch(this.g);a="";var R=_.length,N=dt(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Qt(this),Ns(this);var M="";break t}this.h.i=new c.TextDecoder}for(d=0;d<R;d++)this.h.h=!0,a+=this.h.i.decode(_[d],{stream:!(N&&d==R-1)});_.length=0,this.h.g+=a,this.C=0,M=this.h.g}else M=this.g.oa();if(this.o=f==200,My(this.i,this.u,this.A,this.l,this.R,xe,f),this.o){if(this.T&&!this.K){t:{if(this.g){var oe,Ee=this.g;if((oe=Ee.g?Ee.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!O(oe)){var se=oe;break t}}se=null}if(f=se)On(this.i,this.l,f,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,wa(this,f);else{this.o=!1,this.s=3,Oe(12),Qt(this),Ns(this);break e}}if(this.P){f=!0;let We;for(;!this.J&&this.C<M.length;)if(We=Uy(this,M),We==_a){xe==4&&(this.s=4,Oe(14),f=!1),On(this.i,this.l,null,"[Incomplete Response]");break}else if(We==Bd){this.s=4,Oe(15),On(this.i,this.l,M,"[Invalid Chunk]"),f=!1;break}else On(this.i,this.l,We,null),wa(this,We);if(jd(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),xe!=4||M.length!=0||this.h.h||(this.s=1,Oe(16),f=!1),this.o=this.o&&f,!f)On(this.i,this.l,M,"[Invalid Chunked Response]"),Qt(this),Ns(this);else if(0<M.length&&!this.W){this.W=!0;var Se=this.j;Se.g==this&&Se.ba&&!Se.M&&(Se.j.info("Great, no buffering proxy detected. Bytes received: "+M.length),xa(Se),Se.M=!0,Oe(11))}}else On(this.i,this.l,M,null),wa(this,M);xe==4&&Qt(this),this.o&&!this.J&&(xe==4?mh(this.j,this):(this.o=!1,Zr(this)))}else r_(this.g),f==400&&0<M.indexOf("Unknown SID")?(this.s=3,Oe(12)):(this.s=0,Oe(13)),Qt(this),Ns(this)}}}catch{}finally{}};function jd(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Uy(a,d){var f=a.C,_=d.indexOf(`
`,f);return _==-1?_a:(f=Number(d.substring(f,_)),isNaN(f)?Bd:(_+=1,_+f>d.length?_a:(d=d.slice(_,_+f),a.C=_+f,d)))}St.prototype.cancel=function(){this.J=!0,Qt(this)};function Zr(a){a.S=Date.now()+a.I,zd(a,a.I)}function zd(a,d){if(a.B!=null)throw Error("WatchDog timer not null");a.B=ks(m(a.ba,a),d)}function ba(a){a.B&&(c.clearTimeout(a.B),a.B=null)}St.prototype.ba=function(){this.B=null;let a=Date.now();0<=a-this.S?(Fy(this.i,this.A),this.L!=2&&(Rs(),Oe(17)),Qt(this),this.s=2,Ns(this)):zd(this,this.S-a)};function Ns(a){a.j.G==0||a.J||mh(a.j,a)}function Qt(a){ba(a);var d=a.M;d&&typeof d.ma=="function"&&d.ma(),a.M=null,Pd(a.U),a.g&&(d=a.g,a.g=null,d.abort(),d.ma())}function wa(a,d){try{var f=a.j;if(f.G!=0&&(f.g==a||Ea(f.h,a))){if(!a.K&&Ea(f.h,a)&&f.G==3){try{var _=f.Da.g.parse(d)}catch{_=null}if(Array.isArray(_)&&_.length==3){var R=_;if(R[0]==0){e:if(!f.u){if(f.g)if(f.g.F+3e3<a.F)ai(f),ii(f);else break e;Sa(f),Oe(18)}}else f.za=R[1],0<f.za-f.T&&37500>R[2]&&f.F&&f.v==0&&!f.C&&(f.C=ks(m(f.Za,f),6e3));if(1>=Wd(f.h)&&f.ca){try{f.ca()}catch{}f.ca=void 0}}else Yt(f,11)}else if((a.K||f.g==a)&&ai(f),!O(d))for(R=f.Da.g.parse(d),d=0;d<R.length;d++){let se=R[d];if(f.T=se[0],se=se[1],f.G==2)if(se[0]=="c"){f.K=se[1],f.ia=se[2];let Se=se[3];Se!=null&&(f.la=Se,f.j.info("VER="+f.la));let xe=se[4];xe!=null&&(f.Aa=xe,f.j.info("SVER="+f.Aa));let Vn=se[5];Vn!=null&&typeof Vn=="number"&&0<Vn&&(_=1.5*Vn,f.L=_,f.j.info("backChannelRequestTimeoutMs_="+_)),_=f;let We=a.g;if(We){let li=We.g?We.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(li){var N=_.h;N.g||li.indexOf("spdy")==-1&&li.indexOf("quic")==-1&&li.indexOf("h2")==-1||(N.j=N.l,N.g=new Set,N.h&&(Ia(N,N.h),N.h=null))}if(_.D){let Ca=We.g?We.g.getResponseHeader("X-HTTP-Session-Id"):null;Ca&&(_.ya=Ca,ae(_.I,_.D,Ca))}}f.G=3,f.l&&f.l.ua(),f.ba&&(f.R=Date.now()-a.F,f.j.info("Handshake RTT: "+f.R+"ms")),_=f;var M=a;if(_.qa=_h(_,_.J?_.ia:null,_.W),M.K){Gd(_.h,M);var oe=M,Ee=_.L;Ee&&(oe.I=Ee),oe.B&&(ba(oe),Zr(oe)),_.g=M}else fh(_);0<f.i.length&&oi(f)}else se[0]!="stop"&&se[0]!="close"||Yt(f,7);else f.G==3&&(se[0]=="stop"||se[0]=="close"?se[0]=="stop"?Yt(f,7):Aa(f):se[0]!="noop"&&f.l&&f.l.ta(se),f.v=0)}}Rs(4)}catch{}}var jy=class{constructor(a,d){this.g=a,this.map=d}};function qd(a){this.l=a||10,c.PerformanceNavigationTiming?(a=c.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(c.chrome&&c.chrome.loadTimes&&c.chrome.loadTimes()&&c.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function Hd(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function Wd(a){return a.h?1:a.g?a.g.size:0}function Ea(a,d){return a.h?a.h==d:a.g?a.g.has(d):!1}function Ia(a,d){a.g?a.g.add(d):a.h=d}function Gd(a,d){a.h&&a.h==d?a.h=null:a.g&&a.g.has(d)&&a.g.delete(d)}qd.prototype.cancel=function(){if(this.i=Kd(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(let a of this.g.values())a.cancel();this.g.clear()}};function Kd(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let d=a.i;for(let f of a.g.values())d=d.concat(f.D);return d}return A(a.i)}function zy(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(l(a)){for(var d=[],f=a.length,_=0;_<f;_++)d.push(a[_]);return d}d=[],f=0;for(_ in a)d[f++]=a[_];return d}function qy(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(l(a)||typeof a=="string"){var d=[];a=a.length;for(var f=0;f<a;f++)d.push(f);return d}d=[],f=0;for(let _ in a)d[f++]=_;return d}}}function Qd(a,d){if(a.forEach&&typeof a.forEach=="function")a.forEach(d,void 0);else if(l(a)||typeof a=="string")Array.prototype.forEach.call(a,d,void 0);else for(var f=qy(a),_=zy(a),R=_.length,N=0;N<R;N++)d.call(void 0,_[N],f&&f[N],a)}var Jd=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Hy(a,d){if(a){a=a.split("&");for(var f=0;f<a.length;f++){var _=a[f].indexOf("="),R=null;if(0<=_){var N=a[f].substring(0,_);R=a[f].substring(_+1)}else N=a[f];d(N,R?decodeURIComponent(R.replace(/\+/g," ")):"")}}}function Jt(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof Jt){this.h=a.h,ei(this,a.j),this.o=a.o,this.g=a.g,ti(this,a.s),this.l=a.l;var d=a.i,f=new $s;f.i=d.i,d.g&&(f.g=new Map(d.g),f.h=d.h),Yd(this,f),this.m=a.m}else a&&(d=String(a).match(Jd))?(this.h=!1,ei(this,d[1]||"",!0),this.o=Ds(d[2]||""),this.g=Ds(d[3]||"",!0),ti(this,d[4]),this.l=Ds(d[5]||"",!0),Yd(this,d[6]||"",!0),this.m=Ds(d[7]||"")):(this.h=!1,this.i=new $s(null,this.h))}Jt.prototype.toString=function(){var a=[],d=this.j;d&&a.push(Os(d,Xd,!0),":");var f=this.g;return(f||d=="file")&&(a.push("//"),(d=this.o)&&a.push(Os(d,Xd,!0),"@"),a.push(encodeURIComponent(String(f)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.s,f!=null&&a.push(":",String(f))),(f=this.l)&&(this.g&&f.charAt(0)!="/"&&a.push("/"),a.push(Os(f,f.charAt(0)=="/"?Ky:Gy,!0))),(f=this.i.toString())&&a.push("?",f),(f=this.m)&&a.push("#",Os(f,Jy)),a.join("")};function ut(a){return new Jt(a)}function ei(a,d,f){a.j=f?Ds(d,!0):d,a.j&&(a.j=a.j.replace(/:$/,""))}function ti(a,d){if(d){if(d=Number(d),isNaN(d)||0>d)throw Error("Bad port number "+d);a.s=d}else a.s=null}function Yd(a,d,f){d instanceof $s?(a.i=d,Yy(a.i,a.h)):(f||(d=Os(d,Qy)),a.i=new $s(d,a.h))}function ae(a,d,f){a.i.set(d,f)}function ni(a){return ae(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function Ds(a,d){return a?d?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Os(a,d,f){return typeof a=="string"?(a=encodeURI(a).replace(d,Wy),f&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Wy(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var Xd=/[#\/\?@]/g,Gy=/[#\?:]/g,Ky=/[#\?]/g,Qy=/[#\?@]/g,Jy=/#/g;function $s(a,d){this.h=this.g=null,this.i=a||null,this.j=!!d}function xt(a){a.g||(a.g=new Map,a.h=0,a.i&&Hy(a.i,function(d,f){a.add(decodeURIComponent(d.replace(/\+/g," ")),f)}))}n=$s.prototype,n.add=function(a,d){xt(this),this.i=null,a=$n(this,a);var f=this.g.get(a);return f||this.g.set(a,f=[]),f.push(d),this.h+=1,this};function Zd(a,d){xt(a),d=$n(a,d),a.g.has(d)&&(a.i=null,a.h-=a.g.get(d).length,a.g.delete(d))}function eh(a,d){return xt(a),d=$n(a,d),a.g.has(d)}n.forEach=function(a,d){xt(this),this.g.forEach(function(f,_){f.forEach(function(R){a.call(d,R,_,this)},this)},this)},n.na=function(){xt(this);let a=Array.from(this.g.values()),d=Array.from(this.g.keys()),f=[];for(let _=0;_<d.length;_++){let R=a[_];for(let N=0;N<R.length;N++)f.push(d[_])}return f},n.V=function(a){xt(this);let d=[];if(typeof a=="string")eh(this,a)&&(d=d.concat(this.g.get($n(this,a))));else{a=Array.from(this.g.values());for(let f=0;f<a.length;f++)d=d.concat(a[f])}return d},n.set=function(a,d){return xt(this),this.i=null,a=$n(this,a),eh(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[d]),this.h+=1,this},n.get=function(a,d){return a?(a=this.V(a),0<a.length?String(a[0]):d):d};function th(a,d,f){Zd(a,d),0<f.length&&(a.i=null,a.g.set($n(a,d),A(f)),a.h+=f.length)}n.toString=function(){if(this.i)return this.i;if(!this.g)return"";let a=[],d=Array.from(this.g.keys());for(var f=0;f<d.length;f++){var _=d[f];let N=encodeURIComponent(String(_)),M=this.V(_);for(_=0;_<M.length;_++){var R=N;M[_]!==""&&(R+="="+encodeURIComponent(String(M[_]))),a.push(R)}}return this.i=a.join("&")};function $n(a,d){return d=String(d),a.j&&(d=d.toLowerCase()),d}function Yy(a,d){d&&!a.j&&(xt(a),a.i=null,a.g.forEach(function(f,_){var R=_.toLowerCase();_!=R&&(Zd(this,_),th(this,R,f))},a)),a.j=d}function Xy(a,d){let f=new Ps;if(c.Image){let _=new Image;_.onload=v(Ct,f,"TestLoadImage: loaded",!0,d,_),_.onerror=v(Ct,f,"TestLoadImage: error",!1,d,_),_.onabort=v(Ct,f,"TestLoadImage: abort",!1,d,_),_.ontimeout=v(Ct,f,"TestLoadImage: timeout",!1,d,_),c.setTimeout(function(){_.ontimeout&&_.ontimeout()},1e4),_.src=a}else d(!1)}function Zy(a,d){let f=new Ps,_=new AbortController,R=setTimeout(()=>{_.abort(),Ct(f,"TestPingServer: timeout",!1,d)},1e4);fetch(a,{signal:_.signal}).then(N=>{clearTimeout(R),N.ok?Ct(f,"TestPingServer: ok",!0,d):Ct(f,"TestPingServer: server error",!1,d)}).catch(()=>{clearTimeout(R),Ct(f,"TestPingServer: error",!1,d)})}function Ct(a,d,f,_,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),_(f)}catch{}}function e_(){this.g=new Ly}function t_(a,d,f){let _=f||"";try{Qd(a,function(R,N){let M=R;u(R)&&(M=fa(R)),d.push(_+N+"="+encodeURIComponent(M))})}catch(R){throw d.push(_+"type="+encodeURIComponent("_badmap")),R}}function Ls(a){this.l=a.Ub||null,this.j=a.eb||!1}w(Ls,pa),Ls.prototype.g=function(){return new si(this.l,this.j)},Ls.prototype.i=(function(a){return function(){return a}})({});function si(a,d){Ae.call(this),this.D=a,this.o=d,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}w(si,Ae),n=si.prototype,n.open=function(a,d){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=d,this.readyState=1,Ms(this)},n.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;let d={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(d.body=a),(this.D||c).fetch(new Request(this.A,d)).then(this.Sa.bind(this),this.ga.bind(this))},n.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Vs(this)),this.readyState=0},n.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Ms(this)),this.g&&(this.readyState=3,Ms(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof c.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;nh(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function nh(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}n.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var d=a.value?a.value:new Uint8Array(0);(d=this.v.decode(d,{stream:!a.done}))&&(this.response=this.responseText+=d)}a.done?Vs(this):Ms(this),this.readyState==3&&nh(this)}},n.Ra=function(a){this.g&&(this.response=this.responseText=a,Vs(this))},n.Qa=function(a){this.g&&(this.response=a,Vs(this))},n.ga=function(){this.g&&Vs(this)};function Vs(a){a.readyState=4,a.l=null,a.j=null,a.v=null,Ms(a)}n.setRequestHeader=function(a,d){this.u.append(a,d)},n.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},n.getAllResponseHeaders=function(){if(!this.h)return"";let a=[],d=this.h.entries();for(var f=d.next();!f.done;)f=f.value,a.push(f[0]+": "+f[1]),f=d.next();return a.join(`\r
`)};function Ms(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(si.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function sh(a){let d="";return W(a,function(f,_){d+=_,d+=":",d+=f,d+=`\r
`}),d}function Ta(a,d,f){e:{for(_ in f){var _=!1;break e}_=!0}_||(f=sh(f),typeof a=="string"?f!=null&&encodeURIComponent(String(f)):ae(a,d,f))}function he(a){Ae.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}w(he,Ae);var n_=/^https?$/i,s_=["POST","PUT"];n=he.prototype,n.Ha=function(a){this.J=a},n.ea=function(a,d,f,_){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);d=d?d.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():ya.g(),this.v=this.o?Nd(this.o):Nd(ya),this.g.onreadystatechange=m(this.Ea,this);try{this.B=!0,this.g.open(d,String(a),!0),this.B=!1}catch(N){rh(this,N);return}if(a=f||"",f=new Map(this.headers),_)if(Object.getPrototypeOf(_)===Object.prototype)for(var R in _)f.set(R,_[R]);else if(typeof _.keys=="function"&&typeof _.get=="function")for(let N of _.keys())f.set(N,_.get(N));else throw Error("Unknown input type for opt_headers: "+String(_));_=Array.from(f.keys()).find(N=>N.toLowerCase()=="content-type"),R=c.FormData&&a instanceof c.FormData,!(0<=Array.prototype.indexOf.call(s_,d,void 0))||_||R||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(let[N,M]of f)this.g.setRequestHeader(N,M);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{ah(this),this.u=!0,this.g.send(a),this.u=!1}catch(N){rh(this,N)}};function rh(a,d){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=d,a.m=5,ih(a),ri(a)}function ih(a){a.A||(a.A=!0,De(a,"complete"),De(a,"error"))}n.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,De(this,"complete"),De(this,"abort"),ri(this))},n.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ri(this,!0)),he.aa.N.call(this)},n.Ea=function(){this.s||(this.B||this.u||this.j?oh(this):this.bb())},n.bb=function(){oh(this)};function oh(a){if(a.h&&typeof o<"u"&&(!a.v[1]||dt(a)!=4||a.Z()!=2)){if(a.u&&dt(a)==4)Cd(a.Ea,0,a);else if(De(a,"readystatechange"),dt(a)==4){a.h=!1;try{let M=a.Z();e:switch(M){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var d=!0;break e;default:d=!1}var f;if(!(f=d)){var _;if(_=M===0){var R=String(a.D).match(Jd)[1]||null;!R&&c.self&&c.self.location&&(R=c.self.location.protocol.slice(0,-1)),_=!n_.test(R?R.toLowerCase():"")}f=_}if(f)De(a,"complete"),De(a,"success");else{a.m=6;try{var N=2<dt(a)?a.g.statusText:""}catch{N=""}a.l=N+" ["+a.Z()+"]",ih(a)}}finally{ri(a)}}}}function ri(a,d){if(a.g){ah(a);let f=a.g,_=a.v[0]?()=>{}:null;a.g=null,a.v=null,d||De(a,"ready");try{f.onreadystatechange=_}catch{}}}function ah(a){a.I&&(c.clearTimeout(a.I),a.I=null)}n.isActive=function(){return!!this.g};function dt(a){return a.g?a.g.readyState:0}n.Z=function(){try{return 2<dt(this)?this.g.status:-1}catch{return-1}},n.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},n.Oa=function(a){if(this.g){var d=this.g.responseText;return a&&d.indexOf(a)==0&&(d=d.substring(a.length)),$y(d)}};function ch(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function r_(a){let d={};a=(a.g&&2<=dt(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let _=0;_<a.length;_++){if(O(a[_]))continue;var f=C(a[_]);let R=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();let N=d[R]||[];d[R]=N,N.push(f)}S(d,function(_){return _.join(", ")})}n.Ba=function(){return this.m},n.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Fs(a,d,f){return f&&f.internalChannelParams&&f.internalChannelParams[a]||d}function lh(a){this.Aa=0,this.i=[],this.j=new Ps,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Fs("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Fs("baseRetryDelayMs",5e3,a),this.cb=Fs("retryDelaySeedMs",1e4,a),this.Wa=Fs("forwardChannelMaxRetries",2,a),this.wa=Fs("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new qd(a&&a.concurrentRequestLimit),this.Da=new e_,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}n=lh.prototype,n.la=8,n.G=1,n.connect=function(a,d,f,_){Oe(0),this.W=a,this.H=d||{},f&&_!==void 0&&(this.H.OSID=f,this.H.OAID=_),this.F=this.X,this.I=_h(this,null,this.W),oi(this)};function Aa(a){if(uh(a),a.G==3){var d=a.U++,f=ut(a.I);if(ae(f,"SID",a.K),ae(f,"RID",d),ae(f,"TYPE","terminate"),Bs(a,f),d=new St(a,a.j,d),d.L=2,d.v=ni(ut(f)),f=!1,c.navigator&&c.navigator.sendBeacon)try{f=c.navigator.sendBeacon(d.v.toString(),"")}catch{}!f&&c.Image&&(new Image().src=d.v,f=!0),f||(d.g=vh(d.j,null),d.g.ea(d.v)),d.F=Date.now(),Zr(d)}yh(a)}function ii(a){a.g&&(xa(a),a.g.cancel(),a.g=null)}function uh(a){ii(a),a.u&&(c.clearTimeout(a.u),a.u=null),ai(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&c.clearTimeout(a.s),a.s=null)}function oi(a){if(!Hd(a.h)&&!a.s){a.s=!0;var d=a.Ga;Gt||lt(),Be||(Gt(),Be=!0),Xe.add(d,a),a.B=0}}function i_(a,d){return Wd(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=d.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=ks(m(a.Ga,a,d),gh(a,a.B)),a.B++,!0)}n.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;let R=new St(this,this.j,a),N=this.o;if(this.S&&(N?(N=b(N),x(N,this.S)):N=this.S),this.m!==null||this.O||(R.H=N,N=null),this.P)e:{for(var d=0,f=0;f<this.i.length;f++){t:{var _=this.i[f];if("__data__"in _.map&&(_=_.map.__data__,typeof _=="string")){_=_.length;break t}_=void 0}if(_===void 0)break;if(d+=_,4096<d){d=f;break e}if(d===4096||f===this.i.length-1){d=f+1;break e}}d=1e3}else d=1e3;d=hh(this,R,d),f=ut(this.I),ae(f,"RID",a),ae(f,"CVER",22),this.D&&ae(f,"X-HTTP-Session-Id",this.D),Bs(this,f),N&&(this.O?d="headers="+encodeURIComponent(String(sh(N)))+"&"+d:this.m&&Ta(f,this.m,N)),Ia(this.h,R),this.Ua&&ae(f,"TYPE","init"),this.P?(ae(f,"$req",d),ae(f,"SID","null"),R.T=!0,va(R,f,null)):va(R,f,d),this.G=2}}else this.G==3&&(a?dh(this,a):this.i.length==0||Hd(this.h)||dh(this))};function dh(a,d){var f;d?f=d.l:f=a.U++;let _=ut(a.I);ae(_,"SID",a.K),ae(_,"RID",f),ae(_,"AID",a.T),Bs(a,_),a.m&&a.o&&Ta(_,a.m,a.o),f=new St(a,a.j,f,a.B+1),a.m===null&&(f.H=a.o),d&&(a.i=d.D.concat(a.i)),d=hh(a,f,1e3),f.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),Ia(a.h,f),va(f,_,d)}function Bs(a,d){a.H&&W(a.H,function(f,_){ae(d,_,f)}),a.l&&Qd({},function(f,_){ae(d,_,f)})}function hh(a,d,f){f=Math.min(a.i.length,f);var _=a.l?m(a.l.Na,a.l,a):null;e:{var R=a.i;let N=-1;for(;;){let M=["count="+f];N==-1?0<f?(N=R[0].g,M.push("ofs="+N)):N=0:M.push("ofs="+N);let oe=!0;for(let Ee=0;Ee<f;Ee++){let se=R[Ee].g,Se=R[Ee].map;if(se-=N,0>se)N=Math.max(0,R[Ee].g-100),oe=!1;else try{t_(Se,M,"req"+se+"_")}catch{_&&_(Se)}}if(oe){_=M.join("&");break e}}}return a=a.i.splice(0,f),d.D=a,_}function fh(a){if(!a.g&&!a.u){a.Y=1;var d=a.Fa;Gt||lt(),Be||(Gt(),Be=!0),Xe.add(d,a),a.v=0}}function Sa(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=ks(m(a.Fa,a),gh(a,a.v)),a.v++,!0)}n.Fa=function(){if(this.u=null,ph(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=ks(m(this.ab,this),a)}},n.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Oe(10),ii(this),ph(this))};function xa(a){a.A!=null&&(c.clearTimeout(a.A),a.A=null)}function ph(a){a.g=new St(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var d=ut(a.qa);ae(d,"RID","rpc"),ae(d,"SID",a.K),ae(d,"AID",a.T),ae(d,"CI",a.F?"0":"1"),!a.F&&a.ja&&ae(d,"TO",a.ja),ae(d,"TYPE","xmlhttp"),Bs(a,d),a.m&&a.o&&Ta(d,a.m,a.o),a.L&&(a.g.I=a.L);var f=a.g;a=a.ia,f.L=1,f.v=ni(ut(d)),f.m=null,f.P=!0,Ud(f,a)}n.Za=function(){this.C!=null&&(this.C=null,ii(this),Sa(this),Oe(19))};function ai(a){a.C!=null&&(c.clearTimeout(a.C),a.C=null)}function mh(a,d){var f=null;if(a.g==d){ai(a),xa(a),a.g=null;var _=2}else if(Ea(a.h,d))f=d.D,Gd(a.h,d),_=1;else return;if(a.G!=0){if(d.o)if(_==1){f=d.m?d.m.length:0,d=Date.now()-d.F;var R=a.B;_=Jr(),De(_,new Vd(_,f)),oi(a)}else fh(a);else if(R=d.s,R==3||R==0&&0<d.X||!(_==1&&i_(a,d)||_==2&&Sa(a)))switch(f&&0<f.length&&(d=a.h,d.i=d.i.concat(f)),R){case 1:Yt(a,5);break;case 4:Yt(a,10);break;case 3:Yt(a,6);break;default:Yt(a,2)}}}function gh(a,d){let f=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(f*=2),f*d}function Yt(a,d){if(a.j.info("Error code "+d),d==2){var f=m(a.fb,a),_=a.Xa;let R=!_;_=new Jt(_||"//www.google.com/images/cleardot.gif"),c.location&&c.location.protocol=="http"||ei(_,"https"),ni(_),R?Xy(_.toString(),f):Zy(_.toString(),f)}else Oe(2);a.G=0,a.l&&a.l.sa(d),yh(a),uh(a)}n.fb=function(a){a?(this.j.info("Successfully pinged google.com"),Oe(2)):(this.j.info("Failed to ping google.com"),Oe(1))};function yh(a){if(a.G=0,a.ka=[],a.l){let d=Kd(a.h);(d.length!=0||a.i.length!=0)&&(T(a.ka,d),T(a.ka,a.i),a.h.i.length=0,A(a.i),a.i.length=0),a.l.ra()}}function _h(a,d,f){var _=f instanceof Jt?ut(f):new Jt(f);if(_.g!="")d&&(_.g=d+"."+_.g),ti(_,_.s);else{var R=c.location;_=R.protocol,d=d?d+"."+R.hostname:R.hostname,R=+R.port;var N=new Jt(null);_&&ei(N,_),d&&(N.g=d),R&&ti(N,R),f&&(N.l=f),_=N}return f=a.D,d=a.ya,f&&d&&ae(_,f,d),ae(_,"VER",a.la),Bs(a,_),_}function vh(a,d,f){if(d&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return d=a.Ca&&!a.pa?new he(new Ls({eb:f})):new he(a.pa),d.Ha(a.J),d}n.isActive=function(){return!!this.l&&this.l.isActive(this)};function bh(){}n=bh.prototype,n.ua=function(){},n.ta=function(){},n.sa=function(){},n.ra=function(){},n.isActive=function(){return!0},n.Na=function(){};function ci(){}ci.prototype.g=function(a,d){return new Le(a,d)};function Le(a,d){Ae.call(this),this.g=new lh(d),this.l=a,this.h=d&&d.messageUrlParams||null,a=d&&d.messageHeaders||null,d&&d.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=d&&d.initMessageHeaders||null,d&&d.messageContentType&&(a?a["X-WebChannel-Content-Type"]=d.messageContentType:a={"X-WebChannel-Content-Type":d.messageContentType}),d&&d.va&&(a?a["X-WebChannel-Client-Profile"]=d.va:a={"X-WebChannel-Client-Profile":d.va}),this.g.S=a,(a=d&&d.Sb)&&!O(a)&&(this.g.m=a),this.v=d&&d.supportsCrossDomainXhr||!1,this.u=d&&d.sendRawJson||!1,(d=d&&d.httpSessionIdParam)&&!O(d)&&(this.g.D=d,a=this.h,a!==null&&d in a&&(a=this.h,d in a&&delete a[d])),this.j=new Ln(this)}w(Le,Ae),Le.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},Le.prototype.close=function(){Aa(this.g)},Le.prototype.o=function(a){var d=this.g;if(typeof a=="string"){var f={};f.__data__=a,a=f}else this.u&&(f={},f.__data__=fa(a),a=f);d.i.push(new jy(d.Ya++,a)),d.G==3&&oi(d)},Le.prototype.N=function(){this.g.l=null,delete this.j,Aa(this.g),delete this.g,Le.aa.N.call(this)};function wh(a){ma.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var d=a.__sm__;if(d){e:{for(let f in d){a=f;break e}a=void 0}(this.i=a)&&(a=this.i,d=d!==null&&a in d?d[a]:void 0),this.data=d}else this.data=a}w(wh,ma);function Eh(){ga.call(this),this.status=1}w(Eh,ga);function Ln(a){this.g=a}w(Ln,bh),Ln.prototype.ua=function(){De(this.g,"a")},Ln.prototype.ta=function(a){De(this.g,new wh(a))},Ln.prototype.sa=function(a){De(this.g,new Eh)},Ln.prototype.ra=function(){De(this.g,"b")},ci.prototype.createWebChannel=ci.prototype.g,Le.prototype.send=Le.prototype.o,Le.prototype.open=Le.prototype.m,Le.prototype.close=Le.prototype.close,Bc=gt.createWebChannelTransport=function(){return new ci},Fc=gt.getStatEventTarget=function(){return Jr()},Mc=gt.Event=Kt,no=gt.Stat={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Yr.NO_ERROR=0,Yr.TIMEOUT=8,Yr.HTTP_ERROR=6,fr=gt.ErrorCode=Yr,Md.COMPLETE="complete",Vc=gt.EventType=Md,Dd.EventType=Cs,Cs.OPEN="a",Cs.CLOSE="b",Cs.ERROR="c",Cs.MESSAGE="d",Ae.prototype.listen=Ae.prototype.K,zn=gt.WebChannel=Dd,Jw=gt.FetchXmlHttpFactory=Ls,he.prototype.listenOnce=he.prototype.L,he.prototype.getLastError=he.prototype.Ka,he.prototype.getLastErrorCode=he.prototype.Ba,he.prototype.getStatus=he.prototype.Z,he.prototype.getResponseJson=he.prototype.Oa,he.prototype.getResponseText=he.prototype.oa,he.prototype.send=he.prototype.ea,he.prototype.setWithCredentials=he.prototype.Ha,Lc=gt.XhrIo=he}).apply(typeof to<"u"?to:typeof self<"u"?self:typeof window<"u"?window:{});var vp="@firebase/firestore",bp="4.8.0";var be=class{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}};be.UNAUTHENTICATED=new be(null),be.GOOGLE_CREDENTIALS=new be("google-credentials-uid"),be.FIRST_PARTY=new be("first-party-uid"),be.MOCK_USER=new be("mock-user");var ps="11.10.0";var yn=new eo("@firebase/firestore");function qn(){return yn.logLevel}function U(n,...e){if(yn.logLevel<=te.DEBUG){let t=e.map(ku);yn.debug(`Firestore (${ps}): ${n}`,...t)}}function vt(n,...e){if(yn.logLevel<=te.ERROR){let t=e.map(ku);yn.error(`Firestore (${ps}): ${n}`,...t)}}function Ft(n,...e){if(yn.logLevel<=te.WARN){let t=e.map(ku);yn.warn(`Firestore (${ps}): ${n}`,...t)}}function ku(n){if(typeof n=="string")return n;try{return(function(t){return JSON.stringify(t)})(n)}catch{return n}}function G(n,e,t){let s="Unexpected state";typeof e=="string"?s=e:t=e,fm(n,s,t)}function fm(n,e,t){let s=`FIRESTORE (${ps}) INTERNAL ASSERTION FAILED: ${e} (ID: ${n.toString(16)})`;if(t!==void 0)try{s+=" CONTEXT: "+JSON.stringify(t)}catch{s+=" CONTEXT: "+t}throw vt(s),new Error(s)}function re(n,e,t,s){let r="Unexpected state";typeof t=="string"?r=t:s=t,n||fm(e,r,s)}function Q(n,e){return n}var D={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"},B=class extends hr{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}};var yt=class{constructor(){this.promise=new Promise(((e,t)=>{this.resolve=e,this.reject=t}))}};var lo=class{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}},Hc=class{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable((()=>t(be.UNAUTHENTICATED)))}shutdown(){}},Wc=class{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable((()=>t(this.token.user)))}shutdown(){this.changeListener=null}},Gc=class{constructor(e){this.t=e,this.currentUser=be.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,t){re(this.o===void 0,42304);let s=this.i,r=l=>this.i!==s?(s=this.i,t(l)):Promise.resolve(),i=new yt;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new yt,e.enqueueRetryable((()=>r(this.currentUser)))};let o=()=>{let l=i;e.enqueueRetryable((async()=>{await l.promise,await r(this.currentUser)}))},c=l=>{U("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit((l=>c(l))),setTimeout((()=>{if(!this.auth){let l=this.t.getImmediate({optional:!0});l?c(l):(U("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new yt)}}),0),o()}getToken(){let e=this.i,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then((s=>this.i!==e?(U("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):s?(re(typeof s.accessToken=="string",31837,{l:s}),new lo(s.accessToken,this.currentUser)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){let e=this.auth&&this.auth.getUid();return re(e===null||typeof e=="string",2055,{h:e}),new be(e)}},Kc=class{constructor(e,t,s){this.P=e,this.T=t,this.I=s,this.type="FirstParty",this.user=be.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);let e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}},Qc=class{constructor(e,t,s){this.P=e,this.T=t,this.I=s}getToken(){return Promise.resolve(new Kc(this.P,this.T,this.I))}start(e,t){e.enqueueRetryable((()=>t(be.FIRST_PARTY)))}shutdown(){}invalidateToken(){}},uo=class{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}},Jc=class{constructor(e,t){this.V=t,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ve(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,t){re(this.o===void 0,3512);let s=i=>{i.error!=null&&U("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);let o=i.token!==this.m;return this.m=i.token,U("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable((()=>s(i)))};let r=i=>{U("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit((i=>r(i))),setTimeout((()=>{if(!this.appCheck){let i=this.V.getImmediate({optional:!0});i?r(i):U("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}}),0)}getToken(){if(this.p)return Promise.resolve(new uo(this.p));let e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then((t=>t?(re(typeof t.token=="string",44558,{tokenResult:t}),this.m=t.token,new uo(t.token)):null)):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}};function Yw(n){let e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(n);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let s=0;s<n;s++)t[s]=Math.floor(256*Math.random());return t}function pm(){return new TextEncoder}var vr=class{static newId(){let e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516),s="";for(;s.length<20;){let r=Yw(40);for(let i=0;i<r.length;++i)s.length<20&&r[i]<t&&(s+=e.charAt(r[i]%62))}return s}};function X(n,e){return n<e?-1:n>e?1:0}function Yc(n,e){let t=0;for(;t<n.length&&t<e.length;){let s=n.codePointAt(t),r=e.codePointAt(t);if(s!==r){if(s<128&&r<128)return X(s,r);{let i=pm(),o=Xw(i.encode(wp(n,t)),i.encode(wp(e,t)));return o!==0?o:X(s,r)}}t+=s>65535?2:1}return X(n.length,e.length)}function wp(n,e){return n.codePointAt(e)>65535?n.substring(e,e+2):n.substring(e,e+1)}function Xw(n,e){for(let t=0;t<n.length&&t<e.length;++t)if(n[t]!==e[t])return X(n[t],e[t]);return X(n.length,e.length)}function Xn(n,e,t){return n.length===e.length&&n.every(((s,r)=>t(s,e[r])))}var Ep="__name__",ho=class n{constructor(e,t,s){t===void 0?t=0:t>e.length&&G(637,{offset:t,range:e.length}),s===void 0?s=e.length-t:s>e.length-t&&G(1746,{length:s,range:e.length-t}),this.segments=e,this.offset=t,this.len=s}get length(){return this.len}isEqual(e){return n.comparator(this,e)===0}child(e){let t=this.segments.slice(this.offset,this.limit());return e instanceof n?e.forEach((s=>{t.push(s)})):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,s=this.limit();t<s;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){let s=Math.min(e.length,t.length);for(let r=0;r<s;r++){let i=n.compareSegments(e.get(r),t.get(r));if(i!==0)return i}return X(e.length,t.length)}static compareSegments(e,t){let s=n.isNumericId(e),r=n.isNumericId(t);return s&&!r?-1:!s&&r?1:s&&r?n.extractNumericId(e).compare(n.extractNumericId(t)):Yc(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return mt.fromString(e.substring(4,e.length-2))}},ue=class n extends ho{construct(e,t,s){return new n(e,t,s)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){let t=[];for(let s of e){if(s.indexOf("//")>=0)throw new B(D.INVALID_ARGUMENT,`Invalid segment (${s}). Paths must not contain // in them.`);t.push(...s.split("/").filter((r=>r.length>0)))}return new n(t)}static emptyPath(){return new n([])}},Zw=/^[_a-zA-Z][_a-zA-Z0-9]*$/,Fe=class n extends ho{construct(e,t,s){return new n(e,t,s)}static isValidIdentifier(e){return Zw.test(e)}canonicalString(){return this.toArray().map((e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),n.isValidIdentifier(e)||(e="`"+e+"`"),e))).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Ep}static keyField(){return new n([Ep])}static fromServerFormat(e){let t=[],s="",r=0,i=()=>{if(s.length===0)throw new B(D.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(s),s=""},o=!1;for(;r<e.length;){let c=e[r];if(c==="\\"){if(r+1===e.length)throw new B(D.INVALID_ARGUMENT,"Path has trailing escape character: "+e);let l=e[r+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new B(D.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);s+=l,r+=2}else c==="`"?(o=!o,r++):c!=="."||o?(s+=c,r++):(i(),r++)}if(i(),o)throw new B(D.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new n(t)}static emptyPath(){return new n([])}};var H=class n{constructor(e){this.path=e}static fromPath(e){return new n(ue.fromString(e))}static fromName(e){return new n(ue.fromString(e).popFirst(5))}static empty(){return new n(ue.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ue.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return ue.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new n(new ue(e.slice()))}};function mm(n,e,t){if(!t)throw new B(D.INVALID_ARGUMENT,`Function ${n}() cannot be called with an empty ${e}.`)}function eE(n,e,t,s){if(e===!0&&s===!0)throw new B(D.INVALID_ARGUMENT,`${n} and ${t} cannot be used together.`)}function Ip(n){if(!H.isDocumentKey(n))throw new B(D.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${n} has ${n.length}.`)}function Tp(n){if(H.isDocumentKey(n))throw new B(D.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${n} has ${n.length}.`)}function gm(n){return typeof n=="object"&&n!==null&&(Object.getPrototypeOf(n)===Object.prototype||Object.getPrototypeOf(n)===null)}function zo(n){if(n===void 0)return"undefined";if(n===null)return"null";if(typeof n=="string")return n.length>20&&(n=`${n.substring(0,20)}...`),JSON.stringify(n);if(typeof n=="number"||typeof n=="boolean")return""+n;if(typeof n=="object"){if(n instanceof Array)return"an array";{let e=(function(s){return s.constructor?s.constructor.name:null})(n);return e?`a custom ${e} object`:"an object"}}return typeof n=="function"?"a function":G(12329,{type:typeof n})}function Ot(n,e){if("_delegate"in n&&(n=n._delegate),!(n instanceof e)){if(e.name===n.constructor.name)throw new B(D.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{let t=zo(n);throw new B(D.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return n}function ye(n,e){let t={typeString:n};return e&&(t.value=e),t}function Nr(n,e){if(!gm(n))throw new B(D.INVALID_ARGUMENT,"JSON must be an object");let t;for(let s in e)if(e[s]){let r=e[s].typeString,i="value"in e[s]?{value:e[s].value}:void 0;if(!(s in n)){t=`JSON missing required field: '${s}'`;break}let o=n[s];if(r&&typeof o!==r){t=`JSON field '${s}' must be a ${r}.`;break}if(i!==void 0&&o!==i.value){t=`Expected '${s}' field to equal '${i.value}'`;break}}if(t)throw new B(D.INVALID_ARGUMENT,t);return!0}var Ap=-62135596800,Sp=1e6,_e=class n{static now(){return n.fromMillis(Date.now())}static fromDate(e){return n.fromMillis(e.getTime())}static fromMillis(e){let t=Math.floor(e/1e3),s=Math.floor((e-1e3*t)*Sp);return new n(t,s)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new B(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new B(D.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<Ap)throw new B(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new B(D.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Sp}_compareTo(e){return this.seconds===e.seconds?X(this.nanoseconds,e.nanoseconds):X(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:n._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Nr(e,n._jsonSchema))return new n(e.seconds,e.nanoseconds)}valueOf(){let e=this.seconds-Ap;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}};_e._jsonSchemaVersion="firestore/timestamp/1.0",_e._jsonSchema={type:ye("string",_e._jsonSchemaVersion),seconds:ye("number"),nanoseconds:ye("number")};var J=class n{static fromTimestamp(e){return new n(e)}static min(){return new n(new _e(0,0))}static max(){return new n(new _e(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}};var br=-1,Xc=class{constructor(e,t,s,r){this.indexId=e,this.collectionGroup=t,this.fields=s,this.indexState=r}};Xc.UNKNOWN_ID=-1;function tE(n,e){let t=n.toTimestamp().seconds,s=n.toTimestamp().nanoseconds+1,r=J.fromTimestamp(s===1e9?new _e(t+1,0):new _e(t,s));return new _n(r,H.empty(),e)}function nE(n){return new _n(n.readTime,n.key,br)}var _n=class n{constructor(e,t,s){this.readTime=e,this.documentKey=t,this.largestBatchId=s}static min(){return new n(J.min(),H.empty(),br)}static max(){return new n(J.max(),H.empty(),br)}};function sE(n,e){let t=n.readTime.compareTo(e.readTime);return t!==0?t:(t=H.comparator(n.documentKey,e.documentKey),t!==0?t:X(n.largestBatchId,e.largestBatchId))}var rE="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.",Zc=class{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach((e=>e()))}};async function ms(n){if(n.code!==D.FAILED_PRECONDITION||n.message!==rE)throw n;U("LocalStore","Unexpectedly lost primary lease")}var $=class n{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e((t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)}),(t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)}))}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&G(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new n(((s,r)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(s,r)},this.catchCallback=i=>{this.wrapFailure(t,i).next(s,r)}}))}toPromise(){return new Promise(((e,t)=>{this.next(e,t)}))}wrapUserFunction(e){try{let t=e();return t instanceof n?t:n.resolve(t)}catch(t){return n.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction((()=>e(t))):n.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction((()=>e(t))):n.reject(t)}static resolve(e){return new n(((t,s)=>{t(e)}))}static reject(e){return new n(((t,s)=>{s(e)}))}static waitFor(e){return new n(((t,s)=>{let r=0,i=0,o=!1;e.forEach((c=>{++r,c.next((()=>{++i,o&&i===r&&t()}),(l=>s(l)))})),o=!0,i===r&&t()}))}static or(e){let t=n.resolve(!1);for(let s of e)t=t.next((r=>r?n.resolve(r):s()));return t}static forEach(e,t){let s=[];return e.forEach(((r,i)=>{s.push(t.call(this,r,i))})),this.waitFor(s)}static mapArray(e,t){return new n(((s,r)=>{let i=e.length,o=new Array(i),c=0;for(let l=0;l<i;l++){let u=l;t(e[u]).next((h=>{o[u]=h,++c,c===i&&s(o)}),(h=>r(h)))}}))}static doWhile(e,t){return new n(((s,r)=>{let i=()=>{e()===!0?t().next((()=>{i()}),r):s()};i()}))}};function iE(n){let e=n.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function gs(n){return n.name==="IndexedDbTransactionError"}var Zn=class{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=s=>this._e(s),this.ae=s=>t.writeSequenceNumber(s))}_e(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){let e=++this.previousValue;return this.ae&&this.ae(e),e}};Zn.ue=-1;var Pu=-1;function qo(n){return n==null}function wr(n){return n===0&&1/n==-1/0}function oE(n){return typeof n=="number"&&Number.isInteger(n)&&!wr(n)&&n<=Number.MAX_SAFE_INTEGER&&n>=Number.MIN_SAFE_INTEGER}var ym="";function aE(n){let e="";for(let t=0;t<n.length;t++)e.length>0&&(e=xp(e)),e=cE(n.get(t),e);return xp(e)}function cE(n,e){let t=e,s=n.length;for(let r=0;r<s;r++){let i=n.charAt(r);switch(i){case"\0":t+="";break;case ym:t+="";break;default:t+=i}}return t}function xp(n){return n+ym+""}var lE="remoteDocuments",_m="owner";var vm="mutationQueues";var bm="mutations";var wm="documentMutations",uE="remoteDocumentsV14";var Em="remoteDocumentGlobal";var Im="targets";var Tm="targetDocuments";var Am="targetGlobal",Sm="collectionParents";var xm="clientMetadata";var Cm="bundles";var Rm="namedQueries";var dE="indexConfiguration";var hE="indexState";var fE="indexEntries";var km="documentOverlays";var pE="globals";var mE=[vm,bm,wm,lE,Im,_m,Am,Tm,xm,Em,Sm,Cm,Rm],j1=[...mE,km],gE=[vm,bm,wm,uE,Im,_m,Am,Tm,xm,Em,Sm,Cm,Rm,km],yE=gE,_E=[...yE,dE,hE,fE];var z1=[..._E,pE];function Cp(n){let e=0;for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e++;return e}function qt(n,e){for(let t in n)Object.prototype.hasOwnProperty.call(n,t)&&e(t,n[t])}function Pm(n){for(let e in n)if(Object.prototype.hasOwnProperty.call(n,e))return!1;return!0}var fe=class n{constructor(e,t){this.comparator=e,this.root=t||st.EMPTY}insert(e,t){return new n(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,st.BLACK,null,null))}remove(e){return new n(this.comparator,this.root.remove(e,this.comparator).copy(null,null,st.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){let s=this.comparator(e,t.key);if(s===0)return t.value;s<0?t=t.left:s>0&&(t=t.right)}return null}indexOf(e){let t=0,s=this.root;for(;!s.isEmpty();){let r=this.comparator(e,s.key);if(r===0)return t+s.left.size;r<0?s=s.left:(t+=s.left.size+1,s=s.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal(((t,s)=>(e(t,s),!1)))}toString(){let e=[];return this.inorderTraversal(((t,s)=>(e.push(`${t}:${s}`),!1))),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Kn(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Kn(this.root,e,this.comparator,!1)}getReverseIterator(){return new Kn(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Kn(this.root,e,this.comparator,!0)}},Kn=class{constructor(e,t,s,r){this.isReverse=r,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?s(e.key,t):1,t&&r&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop(),t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;let e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}},st=class n{constructor(e,t,s,r,i){this.key=e,this.value=t,this.color=s??n.RED,this.left=r??n.EMPTY,this.right=i??n.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,s,r,i){return new n(e??this.key,t??this.value,s??this.color,r??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,s){let r=this,i=s(e,r.key);return r=i<0?r.copy(null,null,null,r.left.insert(e,t,s),null):i===0?r.copy(null,t,null,null,null):r.copy(null,null,null,null,r.right.insert(e,t,s)),r.fixUp()}removeMin(){if(this.left.isEmpty())return n.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let s,r=this;if(t(e,r.key)<0)r.left.isEmpty()||r.left.isRed()||r.left.left.isRed()||(r=r.moveRedLeft()),r=r.copy(null,null,null,r.left.remove(e,t),null);else{if(r.left.isRed()&&(r=r.rotateRight()),r.right.isEmpty()||r.right.isRed()||r.right.left.isRed()||(r=r.moveRedRight()),t(e,r.key)===0){if(r.right.isEmpty())return n.EMPTY;s=r.right.min(),r=r.copy(s.key,s.value,null,null,r.right.removeMin())}r=r.copy(null,null,null,null,r.right.remove(e,t))}return r.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){let e=this.copy(null,null,n.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){let e=this.copy(null,null,n.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){let e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){let e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw G(43730,{key:this.key,value:this.value});if(this.right.isRed())throw G(14113,{key:this.key,value:this.value});let e=this.left.check();if(e!==this.right.check())throw G(27949);return e+(this.isRed()?0:1)}};st.EMPTY=null,st.RED=!0,st.BLACK=!1;st.EMPTY=new class{constructor(){this.size=0}get key(){throw G(57766)}get value(){throw G(16141)}get color(){throw G(16727)}get left(){throw G(29726)}get right(){throw G(36894)}copy(e,t,s,r,i){return this}insert(e,t,s){return new st(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};var we=class n{constructor(e){this.comparator=e,this.data=new fe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal(((t,s)=>(e(t),!1)))}forEachInRange(e,t){let s=this.data.getIteratorFrom(e[0]);for(;s.hasNext();){let r=s.getNext();if(this.comparator(r.key,e[1])>=0)return;t(r.key)}}forEachWhile(e,t){let s;for(s=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();s.hasNext();)if(!e(s.getNext().key))return}firstAfterOrEqual(e){let t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new fo(this.data.getIterator())}getIteratorFrom(e){return new fo(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach((s=>{t=t.add(s)})),t}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.data.getIterator(),s=e.data.getIterator();for(;t.hasNext();){let r=t.getNext().key,i=s.getNext().key;if(this.comparator(r,i)!==0)return!1}return!0}toArray(){let e=[];return this.forEach((t=>{e.push(t)})),e}toString(){let e=[];return this.forEach((t=>e.push(t))),"SortedSet("+e.toString()+")"}copy(e){let t=new n(this.comparator);return t.data=e,t}},fo=class{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}};var ze=class n{constructor(e){this.fields=e,e.sort(Fe.comparator)}static empty(){return new n([])}unionWith(e){let t=new we(Fe.comparator);for(let s of this.fields)t=t.add(s);for(let s of e)t=t.add(s);return new n(t.toArray())}covers(e){for(let t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Xn(this.fields,e.fields,((t,s)=>t.isEqual(s)))}};var po=class extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}};var Pe=class n{constructor(e){this.binaryString=e}static fromBase64String(e){let t=(function(r){try{return atob(r)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new po("Invalid base64 string: "+i):i}})(e);return new n(t)}static fromUint8Array(e){let t=(function(r){let i="";for(let o=0;o<r.length;++o)i+=String.fromCharCode(r[o]);return i})(e);return new n(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){let s=new Uint8Array(t.length);for(let r=0;r<t.length;r++)s[r]=t.charCodeAt(r);return s})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return X(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}};Pe.EMPTY_BYTE_STRING=new Pe("");var vE=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function bt(n){if(re(!!n,39018),typeof n=="string"){let e=0,t=vE.exec(n);if(re(!!t,46558,{timestamp:n}),t[1]){let r=t[1];r=(r+"000000000").substr(0,9),e=Number(r)}let s=new Date(n);return{seconds:Math.floor(s.getTime()/1e3),nanos:e}}return{seconds:le(n.seconds),nanos:le(n.nanos)}}function le(n){return typeof n=="number"?n:typeof n=="string"?Number(n):0}function wt(n){return typeof n=="string"?Pe.fromBase64String(n):Pe.fromUint8Array(n)}var Nm="server_timestamp",Dm="__type__",Om="__previous_value__",$m="__local_write_time__";function Nu(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Dm])===null||t===void 0?void 0:t.stringValue)===Nm}function Ho(n){let e=n.mapValue.fields[Om];return Nu(e)?Ho(e):e}function Er(n){let e=bt(n.mapValue.fields[$m].timestampValue);return new _e(e.seconds,e.nanos)}var el=class{constructor(e,t,s,r,i,o,c,l,u,h){this.databaseId=e,this.appId=t,this.persistenceKey=s,this.host=r,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=c,this.longPollingOptions=l,this.useFetchStreams=u,this.isUsingEmulator=h}},mo="(default)",go=class n{constructor(e,t){this.projectId=e,this.database=t||mo}static empty(){return new n("","")}get isDefaultDatabase(){return this.database===mo}isEqual(e){return e instanceof n&&e.projectId===this.projectId&&e.database===this.database}};var Du="__type__",Lm="__max__",so={mapValue:{fields:{__type__:{stringValue:Lm}}}},Ou="__vector__",es="value";function Bt(n){return"nullValue"in n?0:"booleanValue"in n?1:"integerValue"in n||"doubleValue"in n?2:"timestampValue"in n?3:"stringValue"in n?5:"bytesValue"in n?6:"referenceValue"in n?7:"geoPointValue"in n?8:"arrayValue"in n?9:"mapValue"in n?Nu(n)?4:Mm(n)?9007199254740991:Vm(n)?10:11:G(28295,{value:n})}function ot(n,e){if(n===e)return!0;let t=Bt(n);if(t!==Bt(e))return!1;switch(t){case 0:case 9007199254740991:return!0;case 1:return n.booleanValue===e.booleanValue;case 4:return Er(n).isEqual(Er(e));case 3:return(function(r,i){if(typeof r.timestampValue=="string"&&typeof i.timestampValue=="string"&&r.timestampValue.length===i.timestampValue.length)return r.timestampValue===i.timestampValue;let o=bt(r.timestampValue),c=bt(i.timestampValue);return o.seconds===c.seconds&&o.nanos===c.nanos})(n,e);case 5:return n.stringValue===e.stringValue;case 6:return(function(r,i){return wt(r.bytesValue).isEqual(wt(i.bytesValue))})(n,e);case 7:return n.referenceValue===e.referenceValue;case 8:return(function(r,i){return le(r.geoPointValue.latitude)===le(i.geoPointValue.latitude)&&le(r.geoPointValue.longitude)===le(i.geoPointValue.longitude)})(n,e);case 2:return(function(r,i){if("integerValue"in r&&"integerValue"in i)return le(r.integerValue)===le(i.integerValue);if("doubleValue"in r&&"doubleValue"in i){let o=le(r.doubleValue),c=le(i.doubleValue);return o===c?wr(o)===wr(c):isNaN(o)&&isNaN(c)}return!1})(n,e);case 9:return Xn(n.arrayValue.values||[],e.arrayValue.values||[],ot);case 10:case 11:return(function(r,i){let o=r.mapValue.fields||{},c=i.mapValue.fields||{};if(Cp(o)!==Cp(c))return!1;for(let l in o)if(o.hasOwnProperty(l)&&(c[l]===void 0||!ot(o[l],c[l])))return!1;return!0})(n,e);default:return G(52216,{left:n})}}function Ir(n,e){return(n.values||[]).find((t=>ot(t,e)))!==void 0}function ts(n,e){if(n===e)return 0;let t=Bt(n),s=Bt(e);if(t!==s)return X(t,s);switch(t){case 0:case 9007199254740991:return 0;case 1:return X(n.booleanValue,e.booleanValue);case 2:return(function(i,o){let c=le(i.integerValue||i.doubleValue),l=le(o.integerValue||o.doubleValue);return c<l?-1:c>l?1:c===l?0:isNaN(c)?isNaN(l)?0:-1:1})(n,e);case 3:return Rp(n.timestampValue,e.timestampValue);case 4:return Rp(Er(n),Er(e));case 5:return Yc(n.stringValue,e.stringValue);case 6:return(function(i,o){let c=wt(i),l=wt(o);return c.compareTo(l)})(n.bytesValue,e.bytesValue);case 7:return(function(i,o){let c=i.split("/"),l=o.split("/");for(let u=0;u<c.length&&u<l.length;u++){let h=X(c[u],l[u]);if(h!==0)return h}return X(c.length,l.length)})(n.referenceValue,e.referenceValue);case 8:return(function(i,o){let c=X(le(i.latitude),le(o.latitude));return c!==0?c:X(le(i.longitude),le(o.longitude))})(n.geoPointValue,e.geoPointValue);case 9:return kp(n.arrayValue,e.arrayValue);case 10:return(function(i,o){var c,l,u,h;let y=i.fields||{},m=o.fields||{},v=(c=y[es])===null||c===void 0?void 0:c.arrayValue,w=(l=m[es])===null||l===void 0?void 0:l.arrayValue,A=X(((u=v?.values)===null||u===void 0?void 0:u.length)||0,((h=w?.values)===null||h===void 0?void 0:h.length)||0);return A!==0?A:kp(v,w)})(n.mapValue,e.mapValue);case 11:return(function(i,o){if(i===so.mapValue&&o===so.mapValue)return 0;if(i===so.mapValue)return 1;if(o===so.mapValue)return-1;let c=i.fields||{},l=Object.keys(c),u=o.fields||{},h=Object.keys(u);l.sort(),h.sort();for(let y=0;y<l.length&&y<h.length;++y){let m=Yc(l[y],h[y]);if(m!==0)return m;let v=ts(c[l[y]],u[h[y]]);if(v!==0)return v}return X(l.length,h.length)})(n.mapValue,e.mapValue);default:throw G(23264,{le:t})}}function Rp(n,e){if(typeof n=="string"&&typeof e=="string"&&n.length===e.length)return X(n,e);let t=bt(n),s=bt(e),r=X(t.seconds,s.seconds);return r!==0?r:X(t.nanos,s.nanos)}function kp(n,e){let t=n.values||[],s=e.values||[];for(let r=0;r<t.length&&r<s.length;++r){let i=ts(t[r],s[r]);if(i)return i}return X(t.length,s.length)}function ns(n){return tl(n)}function tl(n){return"nullValue"in n?"null":"booleanValue"in n?""+n.booleanValue:"integerValue"in n?""+n.integerValue:"doubleValue"in n?""+n.doubleValue:"timestampValue"in n?(function(t){let s=bt(t);return`time(${s.seconds},${s.nanos})`})(n.timestampValue):"stringValue"in n?n.stringValue:"bytesValue"in n?(function(t){return wt(t).toBase64()})(n.bytesValue):"referenceValue"in n?(function(t){return H.fromName(t).toString()})(n.referenceValue):"geoPointValue"in n?(function(t){return`geo(${t.latitude},${t.longitude})`})(n.geoPointValue):"arrayValue"in n?(function(t){let s="[",r=!0;for(let i of t.values||[])r?r=!1:s+=",",s+=tl(i);return s+"]"})(n.arrayValue):"mapValue"in n?(function(t){let s=Object.keys(t.fields||{}).sort(),r="{",i=!0;for(let o of s)i?i=!1:r+=",",r+=`${o}:${tl(t.fields[o])}`;return r+"}"})(n.mapValue):G(61005,{value:n})}function oo(n){switch(Bt(n)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:let e=Ho(n);return e?16+oo(e):16;case 5:return 2*n.stringValue.length;case 6:return wt(n.bytesValue).approximateByteSize();case 7:return n.referenceValue.length;case 9:return(function(s){return(s.values||[]).reduce(((r,i)=>r+oo(i)),0)})(n.arrayValue);case 10:case 11:return(function(s){let r=0;return qt(s.fields,((i,o)=>{r+=i.length+oo(o)})),r})(n.mapValue);default:throw G(13486,{value:n})}}function Pp(n,e){return{referenceValue:`projects/${n.projectId}/databases/${n.database}/documents/${e.path.canonicalString()}`}}function nl(n){return!!n&&"integerValue"in n}function $u(n){return!!n&&"arrayValue"in n}function Np(n){return!!n&&"nullValue"in n}function Dp(n){return!!n&&"doubleValue"in n&&isNaN(Number(n.doubleValue))}function ao(n){return!!n&&"mapValue"in n}function Vm(n){var e,t;return((t=(((e=n?.mapValue)===null||e===void 0?void 0:e.fields)||{})[Du])===null||t===void 0?void 0:t.stringValue)===Ou}function mr(n){if(n.geoPointValue)return{geoPointValue:Object.assign({},n.geoPointValue)};if(n.timestampValue&&typeof n.timestampValue=="object")return{timestampValue:Object.assign({},n.timestampValue)};if(n.mapValue){let e={mapValue:{fields:{}}};return qt(n.mapValue.fields,((t,s)=>e.mapValue.fields[t]=mr(s))),e}if(n.arrayValue){let e={arrayValue:{values:[]}};for(let t=0;t<(n.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=mr(n.arrayValue.values[t]);return e}return Object.assign({},n)}function Mm(n){return(((n.mapValue||{}).fields||{}).__type__||{}).stringValue===Lm}var H1={mapValue:{fields:{[Du]:{stringValue:Ou},[es]:{arrayValue:{}}}}};var Me=class n{constructor(e){this.value=e}static empty(){return new n({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let s=0;s<e.length-1;++s)if(t=(t.mapValue.fields||{})[e.get(s)],!ao(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=mr(t)}setAll(e){let t=Fe.emptyPath(),s={},r=[];e.forEach(((o,c)=>{if(!t.isImmediateParentOf(c)){let l=this.getFieldsMap(t);this.applyChanges(l,s,r),s={},r=[],t=c.popLast()}o?s[c.lastSegment()]=mr(o):r.push(c.lastSegment())}));let i=this.getFieldsMap(t);this.applyChanges(i,s,r)}delete(e){let t=this.field(e.popLast());ao(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return ot(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let s=0;s<e.length;++s){let r=t.mapValue.fields[e.get(s)];ao(r)&&r.mapValue.fields||(r={mapValue:{fields:{}}},t.mapValue.fields[e.get(s)]=r),t=r}return t.mapValue.fields}applyChanges(e,t,s){qt(t,((r,i)=>e[r]=i));for(let r of s)delete e[r]}clone(){return new n(mr(this.value))}};function Fm(n){let e=[];return qt(n.fields,((t,s)=>{let r=new Fe([t]);if(ao(s)){let i=Fm(s.mapValue).fields;if(i.length===0)e.push(r);else for(let o of i)e.push(r.child(o))}else e.push(r)})),new ze(e)}var Je=class n{constructor(e,t,s,r,i,o,c){this.key=e,this.documentType=t,this.version=s,this.readTime=r,this.createTime=i,this.data=o,this.documentState=c}static newInvalidDocument(e){return new n(e,0,J.min(),J.min(),J.min(),Me.empty(),0)}static newFoundDocument(e,t,s,r){return new n(e,1,t,J.min(),s,r,0)}static newNoDocument(e,t){return new n(e,2,t,J.min(),J.min(),Me.empty(),0)}static newUnknownDocument(e,t){return new n(e,3,t,J.min(),J.min(),Me.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(J.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Me.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Me.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=J.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof n&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new n(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}};var ss=class{constructor(e,t){this.position=e,this.inclusive=t}};function Op(n,e,t){let s=0;for(let r=0;r<n.position.length;r++){let i=e[r],o=n.position[r];if(i.field.isKeyField()?s=H.comparator(H.fromName(o.referenceValue),t.key):s=ts(o,t.data.field(i.field)),i.dir==="desc"&&(s*=-1),s!==0)break}return s}function $p(n,e){if(n===null)return e===null;if(e===null||n.inclusive!==e.inclusive||n.position.length!==e.position.length)return!1;for(let t=0;t<n.position.length;t++)if(!ot(n.position[t],e.position[t]))return!1;return!0}var rs=class{constructor(e,t="asc"){this.field=e,this.dir=t}};function bE(n,e){return n.dir===e.dir&&n.field.isEqual(e.field)}var yo=class{},ge=class n extends yo{constructor(e,t,s){super(),this.field=e,this.op=t,this.value=s}static create(e,t,s){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,s):new rl(e,t,s):t==="array-contains"?new al(e,s):t==="in"?new cl(e,s):t==="not-in"?new ll(e,s):t==="array-contains-any"?new ul(e,s):new n(e,t,s)}static createKeyFieldInFilter(e,t,s){return t==="in"?new il(e,s):new ol(e,s)}matches(e){let t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(ts(t,this.value)):t!==null&&Bt(this.value)===Bt(t)&&this.matchesComparison(ts(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return G(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}},Ye=class n extends yo{constructor(e,t){super(),this.filters=e,this.op=t,this.he=null}static create(e,t){return new n(e,t)}matches(e){return Bm(this)?this.filters.find((t=>!t.matches(e)))===void 0:this.filters.find((t=>t.matches(e)))!==void 0}getFlattenedFilters(){return this.he!==null||(this.he=this.filters.reduce(((e,t)=>e.concat(t.getFlattenedFilters())),[])),this.he}getFilters(){return Object.assign([],this.filters)}};function Bm(n){return n.op==="and"}function Um(n){return wE(n)&&Bm(n)}function wE(n){for(let e of n.filters)if(e instanceof Ye)return!1;return!0}function sl(n){if(n instanceof ge)return n.field.canonicalString()+n.op.toString()+ns(n.value);if(Um(n))return n.filters.map((e=>sl(e))).join(",");{let e=n.filters.map((t=>sl(t))).join(",");return`${n.op}(${e})`}}function jm(n,e){return n instanceof ge?(function(s,r){return r instanceof ge&&s.op===r.op&&s.field.isEqual(r.field)&&ot(s.value,r.value)})(n,e):n instanceof Ye?(function(s,r){return r instanceof Ye&&s.op===r.op&&s.filters.length===r.filters.length?s.filters.reduce(((i,o,c)=>i&&jm(o,r.filters[c])),!0):!1})(n,e):void G(19439)}function zm(n){return n instanceof ge?(function(t){return`${t.field.canonicalString()} ${t.op} ${ns(t.value)}`})(n):n instanceof Ye?(function(t){return t.op.toString()+" {"+t.getFilters().map(zm).join(" ,")+"}"})(n):"Filter"}var rl=class extends ge{constructor(e,t,s){super(e,t,s),this.key=H.fromName(s.referenceValue)}matches(e){let t=H.comparator(e.key,this.key);return this.matchesComparison(t)}},il=class extends ge{constructor(e,t){super(e,"in",t),this.keys=qm("in",t)}matches(e){return this.keys.some((t=>t.isEqual(e.key)))}},ol=class extends ge{constructor(e,t){super(e,"not-in",t),this.keys=qm("not-in",t)}matches(e){return!this.keys.some((t=>t.isEqual(e.key)))}};function qm(n,e){var t;return(((t=e.arrayValue)===null||t===void 0?void 0:t.values)||[]).map((s=>H.fromName(s.referenceValue)))}var al=class extends ge{constructor(e,t){super(e,"array-contains",t)}matches(e){let t=e.data.field(this.field);return $u(t)&&Ir(t.arrayValue,this.value)}},cl=class extends ge{constructor(e,t){super(e,"in",t)}matches(e){let t=e.data.field(this.field);return t!==null&&Ir(this.value.arrayValue,t)}},ll=class extends ge{constructor(e,t){super(e,"not-in",t)}matches(e){if(Ir(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;let t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!Ir(this.value.arrayValue,t)}},ul=class extends ge{constructor(e,t){super(e,"array-contains-any",t)}matches(e){let t=e.data.field(this.field);return!(!$u(t)||!t.arrayValue.values)&&t.arrayValue.values.some((s=>Ir(this.value.arrayValue,s)))}};var dl=class{constructor(e,t=null,s=[],r=[],i=null,o=null,c=null){this.path=e,this.collectionGroup=t,this.orderBy=s,this.filters=r,this.limit=i,this.startAt=o,this.endAt=c,this.Pe=null}};function Lp(n,e=null,t=[],s=[],r=null,i=null,o=null){return new dl(n,e,t,s,r,i,o)}function Lu(n){let e=Q(n);if(e.Pe===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map((s=>sl(s))).join(","),t+="|ob:",t+=e.orderBy.map((s=>(function(i){return i.field.canonicalString()+i.dir})(s))).join(","),qo(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map((s=>ns(s))).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map((s=>ns(s))).join(",")),e.Pe=t}return e.Pe}function Vu(n,e){if(n.limit!==e.limit||n.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<n.orderBy.length;t++)if(!bE(n.orderBy[t],e.orderBy[t]))return!1;if(n.filters.length!==e.filters.length)return!1;for(let t=0;t<n.filters.length;t++)if(!jm(n.filters[t],e.filters[t]))return!1;return n.collectionGroup===e.collectionGroup&&!!n.path.isEqual(e.path)&&!!$p(n.startAt,e.startAt)&&$p(n.endAt,e.endAt)}function hl(n){return H.isDocumentKey(n.path)&&n.collectionGroup===null&&n.filters.length===0}var vn=class{constructor(e,t=null,s=[],r=[],i=null,o="F",c=null,l=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=s,this.filters=r,this.limit=i,this.limitType=o,this.startAt=c,this.endAt=l,this.Te=null,this.Ie=null,this.de=null,this.startAt,this.endAt}};function EE(n,e,t,s,r,i,o,c){return new vn(n,e,t,s,r,i,o,c)}function Mu(n){return new vn(n)}function Vp(n){return n.filters.length===0&&n.limit===null&&n.startAt==null&&n.endAt==null&&(n.explicitOrderBy.length===0||n.explicitOrderBy.length===1&&n.explicitOrderBy[0].field.isKeyField())}function Hm(n){return n.collectionGroup!==null}function gr(n){let e=Q(n);if(e.Te===null){e.Te=[];let t=new Set;for(let i of e.explicitOrderBy)e.Te.push(i),t.add(i.field.canonicalString());let s=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let c=new we(Fe.comparator);return o.filters.forEach((l=>{l.getFlattenedFilters().forEach((u=>{u.isInequality()&&(c=c.add(u.field))}))})),c})(e).forEach((i=>{t.has(i.canonicalString())||i.isKeyField()||e.Te.push(new rs(i,s))})),t.has(Fe.keyField().canonicalString())||e.Te.push(new rs(Fe.keyField(),s))}return e.Te}function rt(n){let e=Q(n);return e.Ie||(e.Ie=IE(e,gr(n))),e.Ie}function IE(n,e){if(n.limitType==="F")return Lp(n.path,n.collectionGroup,e,n.filters,n.limit,n.startAt,n.endAt);{e=e.map((r=>{let i=r.dir==="desc"?"asc":"desc";return new rs(r.field,i)}));let t=n.endAt?new ss(n.endAt.position,n.endAt.inclusive):null,s=n.startAt?new ss(n.startAt.position,n.startAt.inclusive):null;return Lp(n.path,n.collectionGroup,e,n.filters,n.limit,t,s)}}function fl(n,e){let t=n.filters.concat([e]);return new vn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),t,n.limit,n.limitType,n.startAt,n.endAt)}function pl(n,e,t){return new vn(n.path,n.collectionGroup,n.explicitOrderBy.slice(),n.filters.slice(),e,t,n.startAt,n.endAt)}function Wo(n,e){return Vu(rt(n),rt(e))&&n.limitType===e.limitType}function Wm(n){return`${Lu(rt(n))}|lt:${n.limitType}`}function Hn(n){return`Query(target=${(function(t){let s=t.path.canonicalString();return t.collectionGroup!==null&&(s+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(s+=`, filters: [${t.filters.map((r=>zm(r))).join(", ")}]`),qo(t.limit)||(s+=", limit: "+t.limit),t.orderBy.length>0&&(s+=`, orderBy: [${t.orderBy.map((r=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(r))).join(", ")}]`),t.startAt&&(s+=", startAt: ",s+=t.startAt.inclusive?"b:":"a:",s+=t.startAt.position.map((r=>ns(r))).join(",")),t.endAt&&(s+=", endAt: ",s+=t.endAt.inclusive?"a:":"b:",s+=t.endAt.position.map((r=>ns(r))).join(",")),`Target(${s})`})(rt(n))}; limitType=${n.limitType})`}function Go(n,e){return e.isFoundDocument()&&(function(s,r){let i=r.key.path;return s.collectionGroup!==null?r.key.hasCollectionId(s.collectionGroup)&&s.path.isPrefixOf(i):H.isDocumentKey(s.path)?s.path.isEqual(i):s.path.isImmediateParentOf(i)})(n,e)&&(function(s,r){for(let i of gr(s))if(!i.field.isKeyField()&&r.data.field(i.field)===null)return!1;return!0})(n,e)&&(function(s,r){for(let i of s.filters)if(!i.matches(r))return!1;return!0})(n,e)&&(function(s,r){return!(s.startAt&&!(function(o,c,l){let u=Op(o,c,l);return o.inclusive?u<=0:u<0})(s.startAt,gr(s),r)||s.endAt&&!(function(o,c,l){let u=Op(o,c,l);return o.inclusive?u>=0:u>0})(s.endAt,gr(s),r))})(n,e)}function TE(n){return n.collectionGroup||(n.path.length%2==1?n.path.lastSegment():n.path.get(n.path.length-2))}function Gm(n){return(e,t)=>{let s=!1;for(let r of gr(n)){let i=AE(r,e,t);if(i!==0)return i;s=s||r.field.isKeyField()}return 0}}function AE(n,e,t){let s=n.field.isKeyField()?H.comparator(e.key,t.key):(function(i,o,c){let l=o.data.field(i),u=c.data.field(i);return l!==null&&u!==null?ts(l,u):G(42886)})(n.field,e,t);switch(n.dir){case"asc":return s;case"desc":return-1*s;default:return G(19790,{direction:n.dir})}}var Et=class{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s!==void 0){for(let[r,i]of s)if(this.equalsFn(r,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){let s=this.mapKeyFn(e),r=this.inner[s];if(r===void 0)return this.inner[s]=[[e,t]],void this.innerSize++;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return void(r[i]=[e,t]);r.push([e,t]),this.innerSize++}delete(e){let t=this.mapKeyFn(e),s=this.inner[t];if(s===void 0)return!1;for(let r=0;r<s.length;r++)if(this.equalsFn(s[r][0],e))return s.length===1?delete this.inner[t]:s.splice(r,1),this.innerSize--,!0;return!1}forEach(e){qt(this.inner,((t,s)=>{for(let[r,i]of s)e(r,i)}))}isEmpty(){return Pm(this.inner)}size(){return this.innerSize}};var SE=new fe(H.comparator);function It(){return SE}var Km=new fe(H.comparator);function pr(...n){let e=Km;for(let t of n)e=e.insert(t.key,t);return e}function Qm(n){let e=Km;return n.forEach(((t,s)=>e=e.insert(t,s.overlayedDocument))),e}function fn(){return yr()}function Jm(){return yr()}function yr(){return new Et((n=>n.toString()),((n,e)=>n.isEqual(e)))}var xE=new fe(H.comparator),CE=new we(H.comparator);function ee(...n){let e=CE;for(let t of n)e=e.add(t);return e}var RE=new we(X);function kE(){return RE}function Fu(n,e){if(n.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:wr(e)?"-0":e}}function Ym(n){return{integerValue:""+n}}function PE(n,e){return oE(e)?Ym(e):Fu(n,e)}var is=class{constructor(){this._=void 0}};function NE(n,e,t){return n instanceof os?(function(r,i){let o={fields:{[Dm]:{stringValue:Nm},[$m]:{timestampValue:{seconds:r.seconds,nanos:r.nanoseconds}}}};return i&&Nu(i)&&(i=Ho(i)),i&&(o.fields[Om]=i),{mapValue:o}})(t,e):n instanceof bn?Zm(n,e):n instanceof wn?eg(n,e):(function(r,i){let o=Xm(r,i),c=Mp(o)+Mp(r.Ee);return nl(o)&&nl(r.Ee)?Ym(c):Fu(r.serializer,c)})(n,e)}function DE(n,e,t){return n instanceof bn?Zm(n,e):n instanceof wn?eg(n,e):t}function Xm(n,e){return n instanceof as?(function(s){return nl(s)||(function(i){return!!i&&"doubleValue"in i})(s)})(e)?e:{integerValue:0}:null}var os=class extends is{},bn=class extends is{constructor(e){super(),this.elements=e}};function Zm(n,e){let t=tg(e);for(let s of n.elements)t.some((r=>ot(r,s)))||t.push(s);return{arrayValue:{values:t}}}var wn=class extends is{constructor(e){super(),this.elements=e}};function eg(n,e){let t=tg(e);for(let s of n.elements)t=t.filter((r=>!ot(r,s)));return{arrayValue:{values:t}}}var as=class extends is{constructor(e,t){super(),this.serializer=e,this.Ee=t}};function Mp(n){return le(n.integerValue||n.doubleValue)}function tg(n){return $u(n)&&n.arrayValue.values?n.arrayValue.values.slice():[]}function OE(n,e){return n.field.isEqual(e.field)&&(function(s,r){return s instanceof bn&&r instanceof bn||s instanceof wn&&r instanceof wn?Xn(s.elements,r.elements,ot):s instanceof as&&r instanceof as?ot(s.Ee,r.Ee):s instanceof os&&r instanceof os})(n.transform,e.transform)}var ml=class{constructor(e,t){this.version=e,this.transformResults=t}},_t=class n{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new n}static exists(e){return new n(void 0,e)}static updateTime(e){return new n(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}};function co(n,e){return n.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(n.updateTime):n.exists===void 0||n.exists===e.isFoundDocument()}var cs=class{};function ng(n,e){if(!n.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return n.isNoDocument()?new Tr(n.key,_t.none()):new En(n.key,n.data,_t.none());{let t=n.data,s=Me.empty(),r=new we(Fe.comparator);for(let i of e.fields)if(!r.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?s.delete(i):s.set(i,o),r=r.add(i)}return new at(n.key,s,new ze(r.toArray()),_t.none())}}function $E(n,e,t){n instanceof En?(function(r,i,o){let c=r.value.clone(),l=Bp(r.fieldTransforms,i,o.transformResults);c.setAll(l),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()})(n,e,t):n instanceof at?(function(r,i,o){if(!co(r.precondition,i))return void i.convertToUnknownDocument(o.version);let c=Bp(r.fieldTransforms,i,o.transformResults),l=i.data;l.setAll(sg(r)),l.setAll(c),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()})(n,e,t):(function(r,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function _r(n,e,t,s){return n instanceof En?(function(i,o,c,l){if(!co(i.precondition,o))return c;let u=i.value.clone(),h=Up(i.fieldTransforms,l,o);return u.setAll(h),o.convertToFoundDocument(o.version,u).setHasLocalMutations(),null})(n,e,t,s):n instanceof at?(function(i,o,c,l){if(!co(i.precondition,o))return c;let u=Up(i.fieldTransforms,l,o),h=o.data;return h.setAll(sg(i)),h.setAll(u),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),c===null?null:c.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map((y=>y.field)))})(n,e,t,s):(function(i,o,c){return co(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):c})(n,e,t)}function LE(n,e){let t=null;for(let s of n.fieldTransforms){let r=e.data.field(s.field),i=Xm(s.transform,r||null);i!=null&&(t===null&&(t=Me.empty()),t.set(s.field,i))}return t||null}function Fp(n,e){return n.type===e.type&&!!n.key.isEqual(e.key)&&!!n.precondition.isEqual(e.precondition)&&!!(function(s,r){return s===void 0&&r===void 0||!(!s||!r)&&Xn(s,r,((i,o)=>OE(i,o)))})(n.fieldTransforms,e.fieldTransforms)&&(n.type===0?n.value.isEqual(e.value):n.type!==1||n.data.isEqual(e.data)&&n.fieldMask.isEqual(e.fieldMask))}var En=class extends cs{constructor(e,t,s,r=[]){super(),this.key=e,this.value=t,this.precondition=s,this.fieldTransforms=r,this.type=0}getFieldMask(){return null}},at=class extends cs{constructor(e,t,s,r,i=[]){super(),this.key=e,this.data=t,this.fieldMask=s,this.precondition=r,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}};function sg(n){let e=new Map;return n.fieldMask.fields.forEach((t=>{if(!t.isEmpty()){let s=n.data.field(t);e.set(t,s)}})),e}function Bp(n,e,t){let s=new Map;re(n.length===t.length,32656,{Ae:t.length,Re:n.length});for(let r=0;r<t.length;r++){let i=n[r],o=i.transform,c=e.data.field(i.field);s.set(i.field,DE(o,c,t[r]))}return s}function Up(n,e,t){let s=new Map;for(let r of n){let i=r.transform,o=t.data.field(r.field);s.set(r.field,NE(i,o,e))}return s}var Tr=class extends cs{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}},gl=class extends cs{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}};var yl=class{constructor(e,t,s,r){this.batchId=e,this.localWriteTime=t,this.baseMutations=s,this.mutations=r}applyToRemoteDocument(e,t){let s=t.mutationResults;for(let r=0;r<this.mutations.length;r++){let i=this.mutations[r];i.key.isEqual(e.key)&&$E(i,e,s[r])}}applyToLocalView(e,t){for(let s of this.baseMutations)s.key.isEqual(e.key)&&(t=_r(s,e,t,this.localWriteTime));for(let s of this.mutations)s.key.isEqual(e.key)&&(t=_r(s,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){let s=Jm();return this.mutations.forEach((r=>{let i=e.get(r.key),o=i.overlayedDocument,c=this.applyToLocalView(o,i.mutatedFields);c=t.has(r.key)?null:c;let l=ng(o,c);l!==null&&s.set(r.key,l),o.isValidDocument()||o.convertToNoDocument(J.min())})),s}keys(){return this.mutations.reduce(((e,t)=>e.add(t.key)),ee())}isEqual(e){return this.batchId===e.batchId&&Xn(this.mutations,e.mutations,((t,s)=>Fp(t,s)))&&Xn(this.baseMutations,e.baseMutations,((t,s)=>Fp(t,s)))}},_l=class n{constructor(e,t,s,r){this.batch=e,this.commitVersion=t,this.mutationResults=s,this.docVersions=r}static from(e,t,s){re(e.mutations.length===s.length,58842,{Ve:e.mutations.length,me:s.length});let r=(function(){return xE})(),i=e.mutations;for(let o=0;o<i.length;o++)r=r.insert(i[o].key,s[o].version);return new n(e,t,s,r)}};var vl=class{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};var bl=class{constructor(e,t){this.count=e,this.unchangedNames=t}};var pe,ne;function VE(n){switch(n){case D.OK:return G(64938);case D.CANCELLED:case D.UNKNOWN:case D.DEADLINE_EXCEEDED:case D.RESOURCE_EXHAUSTED:case D.INTERNAL:case D.UNAVAILABLE:case D.UNAUTHENTICATED:return!1;case D.INVALID_ARGUMENT:case D.NOT_FOUND:case D.ALREADY_EXISTS:case D.PERMISSION_DENIED:case D.FAILED_PRECONDITION:case D.ABORTED:case D.OUT_OF_RANGE:case D.UNIMPLEMENTED:case D.DATA_LOSS:return!0;default:return G(15467,{code:n})}}function rg(n){if(n===void 0)return vt("GRPC error has no .code"),D.UNKNOWN;switch(n){case pe.OK:return D.OK;case pe.CANCELLED:return D.CANCELLED;case pe.UNKNOWN:return D.UNKNOWN;case pe.DEADLINE_EXCEEDED:return D.DEADLINE_EXCEEDED;case pe.RESOURCE_EXHAUSTED:return D.RESOURCE_EXHAUSTED;case pe.INTERNAL:return D.INTERNAL;case pe.UNAVAILABLE:return D.UNAVAILABLE;case pe.UNAUTHENTICATED:return D.UNAUTHENTICATED;case pe.INVALID_ARGUMENT:return D.INVALID_ARGUMENT;case pe.NOT_FOUND:return D.NOT_FOUND;case pe.ALREADY_EXISTS:return D.ALREADY_EXISTS;case pe.PERMISSION_DENIED:return D.PERMISSION_DENIED;case pe.FAILED_PRECONDITION:return D.FAILED_PRECONDITION;case pe.ABORTED:return D.ABORTED;case pe.OUT_OF_RANGE:return D.OUT_OF_RANGE;case pe.UNIMPLEMENTED:return D.UNIMPLEMENTED;case pe.DATA_LOSS:return D.DATA_LOSS;default:return G(39323,{code:n})}}(ne=pe||(pe={}))[ne.OK=0]="OK",ne[ne.CANCELLED=1]="CANCELLED",ne[ne.UNKNOWN=2]="UNKNOWN",ne[ne.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ne[ne.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ne[ne.NOT_FOUND=5]="NOT_FOUND",ne[ne.ALREADY_EXISTS=6]="ALREADY_EXISTS",ne[ne.PERMISSION_DENIED=7]="PERMISSION_DENIED",ne[ne.UNAUTHENTICATED=16]="UNAUTHENTICATED",ne[ne.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ne[ne.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ne[ne.ABORTED=10]="ABORTED",ne[ne.OUT_OF_RANGE=11]="OUT_OF_RANGE",ne[ne.UNIMPLEMENTED=12]="UNIMPLEMENTED",ne[ne.INTERNAL=13]="INTERNAL",ne[ne.UNAVAILABLE=14]="UNAVAILABLE",ne[ne.DATA_LOSS=15]="DATA_LOSS";var jp=null;var ME=new mt([4294967295,4294967295],0);function zp(n){let e=pm().encode(n),t=new $c;return t.update(e),new Uint8Array(t.digest())}function qp(n){let e=new DataView(n.buffer),t=e.getUint32(0,!0),s=e.getUint32(4,!0),r=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new mt([t,s],0),new mt([r,i],0)]}var wl=class n{constructor(e,t,s){if(this.bitmap=e,this.padding=t,this.hashCount=s,t<0||t>=8)throw new pn(`Invalid padding: ${t}`);if(s<0)throw new pn(`Invalid hash count: ${s}`);if(e.length>0&&this.hashCount===0)throw new pn(`Invalid hash count: ${s}`);if(e.length===0&&t!==0)throw new pn(`Invalid padding when bitmap length is 0: ${t}`);this.fe=8*e.length-t,this.ge=mt.fromNumber(this.fe)}pe(e,t,s){let r=e.add(t.multiply(mt.fromNumber(s)));return r.compare(ME)===1&&(r=new mt([r.getBits(0),r.getBits(1)],0)),r.modulo(this.ge).toNumber()}ye(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.fe===0)return!1;let t=zp(e),[s,r]=qp(t);for(let i=0;i<this.hashCount;i++){let o=this.pe(s,r,i);if(!this.ye(o))return!1}return!0}static create(e,t,s){let r=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new n(i,r,t);return s.forEach((c=>o.insert(c))),o}insert(e){if(this.fe===0)return;let t=zp(e),[s,r]=qp(t);for(let i=0;i<this.hashCount;i++){let o=this.pe(s,r,i);this.we(o)}}we(e){let t=Math.floor(e/8),s=e%8;this.bitmap[t]|=1<<s}},pn=class extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}};var _o=class n{constructor(e,t,s,r,i){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=s,this.documentUpdates=r,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,t,s){let r=new Map;return r.set(e,Ar.createSynthesizedTargetChangeForCurrentChange(e,t,s)),new n(J.min(),r,new fe(X),It(),ee())}},Ar=class n{constructor(e,t,s,r,i){this.resumeToken=e,this.current=t,this.addedDocuments=s,this.modifiedDocuments=r,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,s){return new n(s,t,ee(),ee(),ee())}};var Qn=class{constructor(e,t,s,r){this.Se=e,this.removedTargetIds=t,this.key=s,this.be=r}},vo=class{constructor(e,t){this.targetId=e,this.De=t}},bo=class{constructor(e,t,s=Pe.EMPTY_BYTE_STRING,r=null){this.state=e,this.targetIds=t,this.resumeToken=s,this.cause=r}},wo=class{constructor(){this.ve=0,this.Ce=Hp(),this.Fe=Pe.EMPTY_BYTE_STRING,this.Me=!1,this.xe=!0}get current(){return this.Me}get resumeToken(){return this.Fe}get Oe(){return this.ve!==0}get Ne(){return this.xe}Be(e){e.approximateByteSize()>0&&(this.xe=!0,this.Fe=e)}Le(){let e=ee(),t=ee(),s=ee();return this.Ce.forEach(((r,i)=>{switch(i){case 0:e=e.add(r);break;case 2:t=t.add(r);break;case 1:s=s.add(r);break;default:G(38017,{changeType:i})}})),new Ar(this.Fe,this.Me,e,t,s)}ke(){this.xe=!1,this.Ce=Hp()}qe(e,t){this.xe=!0,this.Ce=this.Ce.insert(e,t)}Qe(e){this.xe=!0,this.Ce=this.Ce.remove(e)}$e(){this.ve+=1}Ue(){this.ve-=1,re(this.ve>=0,3241,{ve:this.ve})}Ke(){this.xe=!0,this.Me=!0}},El=class{constructor(e){this.We=e,this.Ge=new Map,this.ze=It(),this.je=ro(),this.Je=ro(),this.He=new fe(X)}Ye(e){for(let t of e.Se)e.be&&e.be.isFoundDocument()?this.Ze(t,e.be):this.Xe(t,e.key,e.be);for(let t of e.removedTargetIds)this.Xe(t,e.key,e.be)}et(e){this.forEachTarget(e,(t=>{let s=this.tt(t);switch(e.state){case 0:this.nt(t)&&s.Be(e.resumeToken);break;case 1:s.Ue(),s.Oe||s.ke(),s.Be(e.resumeToken);break;case 2:s.Ue(),s.Oe||this.removeTarget(t);break;case 3:this.nt(t)&&(s.Ke(),s.Be(e.resumeToken));break;case 4:this.nt(t)&&(this.rt(t),s.Be(e.resumeToken));break;default:G(56790,{state:e.state})}}))}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.Ge.forEach(((s,r)=>{this.nt(r)&&t(r)}))}it(e){let t=e.targetId,s=e.De.count,r=this.st(t);if(r){let i=r.target;if(hl(i))if(s===0){let o=new H(i.path);this.Xe(t,o,Je.newNoDocument(o,J.min()))}else re(s===1,20013,{expectedCount:s});else{let o=this.ot(t);if(o!==s){let c=this._t(e),l=c?this.ut(c,e,o):1;if(l!==0){this.rt(t);let u=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.He=this.He.insert(t,u)}jp?.ct((function(h,y,m,v,w){var A,T,k,O,V,F;let K={localCacheCount:h,existenceFilterCount:y.count,databaseId:m.database,projectId:m.projectId},W=y.unchangedNames;return W&&(K.bloomFilter={applied:w===0,hashCount:(A=W?.hashCount)!==null&&A!==void 0?A:0,bitmapLength:(O=(k=(T=W?.bits)===null||T===void 0?void 0:T.bitmap)===null||k===void 0?void 0:k.length)!==null&&O!==void 0?O:0,padding:(F=(V=W?.bits)===null||V===void 0?void 0:V.padding)!==null&&F!==void 0?F:0,mightContain:S=>{var b;return(b=v?.mightContain(S))!==null&&b!==void 0&&b}}),K})(o,e.De,this.We.lt(),c,l))}}}}_t(e){let t=e.De.unchangedNames;if(!t||!t.bits)return null;let{bits:{bitmap:s="",padding:r=0},hashCount:i=0}=t,o,c;try{o=wt(s).toUint8Array()}catch(l){if(l instanceof po)return Ft("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{c=new wl(o,r,i)}catch(l){return Ft(l instanceof pn?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return c.fe===0?null:c}ut(e,t,s){return t.De.count===s-this.ht(e,t.targetId)?0:2}ht(e,t){let s=this.We.getRemoteKeysForTarget(t),r=0;return s.forEach((i=>{let o=this.We.lt(),c=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(c)||(this.Xe(t,i,null),r++)})),r}Pt(e){let t=new Map;this.Ge.forEach(((i,o)=>{let c=this.st(o);if(c){if(i.current&&hl(c.target)){let l=new H(c.target.path);this.Tt(l).has(o)||this.It(o,l)||this.Xe(o,l,Je.newNoDocument(l,e))}i.Ne&&(t.set(o,i.Le()),i.ke())}}));let s=ee();this.Je.forEach(((i,o)=>{let c=!0;o.forEachWhile((l=>{let u=this.st(l);return!u||u.purpose==="TargetPurposeLimboResolution"||(c=!1,!1)})),c&&(s=s.add(i))})),this.ze.forEach(((i,o)=>o.setReadTime(e)));let r=new _o(e,t,this.He,this.ze,s);return this.ze=It(),this.je=ro(),this.Je=ro(),this.He=new fe(X),r}Ze(e,t){if(!this.nt(e))return;let s=this.It(e,t.key)?2:0;this.tt(e).qe(t.key,s),this.ze=this.ze.insert(t.key,t),this.je=this.je.insert(t.key,this.Tt(t.key).add(e)),this.Je=this.Je.insert(t.key,this.dt(t.key).add(e))}Xe(e,t,s){if(!this.nt(e))return;let r=this.tt(e);this.It(e,t)?r.qe(t,1):r.Qe(t),this.Je=this.Je.insert(t,this.dt(t).delete(e)),this.Je=this.Je.insert(t,this.dt(t).add(e)),s&&(this.ze=this.ze.insert(t,s))}removeTarget(e){this.Ge.delete(e)}ot(e){let t=this.tt(e).Le();return this.We.getRemoteKeysForTarget(e).size+t.addedDocuments.size-t.removedDocuments.size}$e(e){this.tt(e).$e()}tt(e){let t=this.Ge.get(e);return t||(t=new wo,this.Ge.set(e,t)),t}dt(e){let t=this.Je.get(e);return t||(t=new we(X),this.Je=this.Je.insert(e,t)),t}Tt(e){let t=this.je.get(e);return t||(t=new we(X),this.je=this.je.insert(e,t)),t}nt(e){let t=this.st(e)!==null;return t||U("WatchChangeAggregator","Detected inactive target",e),t}st(e){let t=this.Ge.get(e);return t&&t.Oe?null:this.We.Et(e)}rt(e){this.Ge.set(e,new wo),this.We.getRemoteKeysForTarget(e).forEach((t=>{this.Xe(e,t,null)}))}It(e,t){return this.We.getRemoteKeysForTarget(e).has(t)}};function ro(){return new fe(H.comparator)}function Hp(){return new fe(H.comparator)}var FE={asc:"ASCENDING",desc:"DESCENDING"},BE={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},UE={and:"AND",or:"OR"},Il=class{constructor(e,t){this.databaseId=e,this.useProto3Json=t}};function Tl(n,e){return n.useProto3Json||qo(e)?e:{value:e}}function Eo(n,e){return n.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function ig(n,e){return n.useProto3Json?e.toBase64():e.toUint8Array()}function jE(n,e){return Eo(n,e.toTimestamp())}function it(n){return re(!!n,49232),J.fromTimestamp((function(t){let s=bt(t);return new _e(s.seconds,s.nanos)})(n))}function Bu(n,e){return Al(n,e).canonicalString()}function Al(n,e){let t=(function(r){return new ue(["projects",r.projectId,"databases",r.database])})(n).child("documents");return e===void 0?t:t.child(e)}function og(n){let e=ue.fromString(n);return re(dg(e),10190,{key:e.toString()}),e}function Sl(n,e){return Bu(n.databaseId,e.path)}function Uc(n,e){let t=og(e);if(t.get(1)!==n.databaseId.projectId)throw new B(D.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+n.databaseId.projectId);if(t.get(3)!==n.databaseId.database)throw new B(D.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+n.databaseId.database);return new H(cg(t))}function ag(n,e){return Bu(n.databaseId,e)}function zE(n){let e=og(n);return e.length===4?ue.emptyPath():cg(e)}function xl(n){return new ue(["projects",n.databaseId.projectId,"databases",n.databaseId.database]).canonicalString()}function cg(n){return re(n.length>4&&n.get(4)==="documents",29091,{key:n.toString()}),n.popFirst(5)}function Wp(n,e,t){return{name:Sl(n,e),fields:t.value.mapValue.fields}}function qE(n,e){let t;if("targetChange"in e){e.targetChange;let s=(function(u){return u==="NO_CHANGE"?0:u==="ADD"?1:u==="REMOVE"?2:u==="CURRENT"?3:u==="RESET"?4:G(39313,{state:u})})(e.targetChange.targetChangeType||"NO_CHANGE"),r=e.targetChange.targetIds||[],i=(function(u,h){return u.useProto3Json?(re(h===void 0||typeof h=="string",58123),Pe.fromBase64String(h||"")):(re(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),Pe.fromUint8Array(h||new Uint8Array))})(n,e.targetChange.resumeToken),o=e.targetChange.cause,c=o&&(function(u){let h=u.code===void 0?D.UNKNOWN:rg(u.code);return new B(h,u.message||"")})(o);t=new bo(s,r,i,c||null)}else if("documentChange"in e){e.documentChange;let s=e.documentChange;s.document,s.document.name,s.document.updateTime;let r=Uc(n,s.document.name),i=it(s.document.updateTime),o=s.document.createTime?it(s.document.createTime):J.min(),c=new Me({mapValue:{fields:s.document.fields}}),l=Je.newFoundDocument(r,i,o,c),u=s.targetIds||[],h=s.removedTargetIds||[];t=new Qn(u,h,l.key,l)}else if("documentDelete"in e){e.documentDelete;let s=e.documentDelete;s.document;let r=Uc(n,s.document),i=s.readTime?it(s.readTime):J.min(),o=Je.newNoDocument(r,i),c=s.removedTargetIds||[];t=new Qn([],c,o.key,o)}else if("documentRemove"in e){e.documentRemove;let s=e.documentRemove;s.document;let r=Uc(n,s.document),i=s.removedTargetIds||[];t=new Qn([],i,r,null)}else{if(!("filter"in e))return G(11601,{At:e});{e.filter;let s=e.filter;s.targetId;let{count:r=0,unchangedNames:i}=s,o=new bl(r,i),c=s.targetId;t=new vo(c,o)}}return t}function HE(n,e){let t;if(e instanceof En)t={update:Wp(n,e.key,e.value)};else if(e instanceof Tr)t={delete:Sl(n,e.key)};else if(e instanceof at)t={update:Wp(n,e.key,e.data),updateMask:eI(e.fieldMask)};else{if(!(e instanceof gl))return G(16599,{Rt:e.type});t={verify:Sl(n,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map((s=>(function(i,o){let c=o.transform;if(c instanceof os)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(c instanceof bn)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:c.elements}};if(c instanceof wn)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:c.elements}};if(c instanceof as)return{fieldPath:o.field.canonicalString(),increment:c.Ee};throw G(20930,{transform:o.transform})})(0,s)))),e.precondition.isNone||(t.currentDocument=(function(r,i){return i.updateTime!==void 0?{updateTime:jE(r,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:G(27497)})(n,e.precondition)),t}function WE(n,e){return n&&n.length>0?(re(e!==void 0,14353),n.map((t=>(function(r,i){let o=r.updateTime?it(r.updateTime):it(i);return o.isEqual(J.min())&&(o=it(i)),new ml(o,r.transformResults||[])})(t,e)))):[]}function GE(n,e){return{documents:[ag(n,e.path)]}}function KE(n,e){let t={structuredQuery:{}},s=e.path,r;e.collectionGroup!==null?(r=s,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(r=s.popLast(),t.structuredQuery.from=[{collectionId:s.lastSegment()}]),t.parent=ag(n,r);let i=(function(u){if(u.length!==0)return ug(Ye.create(u,"and"))})(e.filters);i&&(t.structuredQuery.where=i);let o=(function(u){if(u.length!==0)return u.map((h=>(function(m){return{field:Wn(m.field),direction:YE(m.dir)}})(h)))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);let c=Tl(n,e.limit);return c!==null&&(t.structuredQuery.limit=c),e.startAt&&(t.structuredQuery.startAt=(function(u){return{before:u.inclusive,values:u.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(u){return{before:!u.inclusive,values:u.position}})(e.endAt)),{Vt:t,parent:r}}function QE(n){let e=zE(n.parent),t=n.structuredQuery,s=t.from?t.from.length:0,r=null;if(s>0){re(s===1,65062);let h=t.from[0];h.allDescendants?r=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(y){let m=lg(y);return m instanceof Ye&&Um(m)?m.getFilters():[m]})(t.where));let o=[];t.orderBy&&(o=(function(y){return y.map((m=>(function(w){return new rs(Gn(w.field),(function(T){switch(T){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(w.direction))})(m)))})(t.orderBy));let c=null;t.limit&&(c=(function(y){let m;return m=typeof y=="object"?y.value:y,qo(m)?null:m})(t.limit));let l=null;t.startAt&&(l=(function(y){let m=!!y.before,v=y.values||[];return new ss(v,m)})(t.startAt));let u=null;return t.endAt&&(u=(function(y){let m=!y.before,v=y.values||[];return new ss(v,m)})(t.endAt)),EE(e,r,o,i,c,"F",l,u)}function JE(n,e){let t=(function(r){switch(r){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return G(28987,{purpose:r})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function lg(n){return n.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":let s=Gn(t.unaryFilter.field);return ge.create(s,"==",{doubleValue:NaN});case"IS_NULL":let r=Gn(t.unaryFilter.field);return ge.create(r,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":let i=Gn(t.unaryFilter.field);return ge.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":let o=Gn(t.unaryFilter.field);return ge.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return G(61313);default:return G(60726)}})(n):n.fieldFilter!==void 0?(function(t){return ge.create(Gn(t.fieldFilter.field),(function(r){switch(r){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return G(58110);default:return G(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(n):n.compositeFilter!==void 0?(function(t){return Ye.create(t.compositeFilter.filters.map((s=>lg(s))),(function(r){switch(r){case"AND":return"and";case"OR":return"or";default:return G(1026)}})(t.compositeFilter.op))})(n):G(30097,{filter:n})}function YE(n){return FE[n]}function XE(n){return BE[n]}function ZE(n){return UE[n]}function Wn(n){return{fieldPath:n.canonicalString()}}function Gn(n){return Fe.fromServerFormat(n.fieldPath)}function ug(n){return n instanceof ge?(function(t){if(t.op==="=="){if(Dp(t.value))return{unaryFilter:{field:Wn(t.field),op:"IS_NAN"}};if(Np(t.value))return{unaryFilter:{field:Wn(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(Dp(t.value))return{unaryFilter:{field:Wn(t.field),op:"IS_NOT_NAN"}};if(Np(t.value))return{unaryFilter:{field:Wn(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Wn(t.field),op:XE(t.op),value:t.value}}})(n):n instanceof Ye?(function(t){let s=t.getFilters().map((r=>ug(r)));return s.length===1?s[0]:{compositeFilter:{op:ZE(t.op),filters:s}}})(n):G(54877,{filter:n})}function eI(n){let e=[];return n.fields.forEach((t=>e.push(t.canonicalString()))),{fieldPaths:e}}function dg(n){return n.length>=4&&n.get(0)==="projects"&&n.get(2)==="databases"}var Sr=class n{constructor(e,t,s,r,i=J.min(),o=J.min(),c=Pe.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=t,this.purpose=s,this.sequenceNumber=r,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=c,this.expectedCount=l}withSequenceNumber(e){return new n(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new n(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}};var Cl=class{constructor(e){this.gt=e}};function tI(n){let e=QE({parent:n.parent,structuredQuery:n.structuredQuery});return n.limitType==="LAST"?pl(e,e.limit,"L"):e}var Io=class{constructor(){}bt(e,t){this.Dt(e,t),t.vt()}Dt(e,t){if("nullValue"in e)this.Ct(t,5);else if("booleanValue"in e)this.Ct(t,10),t.Ft(e.booleanValue?1:0);else if("integerValue"in e)this.Ct(t,15),t.Ft(le(e.integerValue));else if("doubleValue"in e){let s=le(e.doubleValue);isNaN(s)?this.Ct(t,13):(this.Ct(t,15),wr(s)?t.Ft(0):t.Ft(s))}else if("timestampValue"in e){let s=e.timestampValue;this.Ct(t,20),typeof s=="string"&&(s=bt(s)),t.Mt(`${s.seconds||""}`),t.Ft(s.nanos||0)}else if("stringValue"in e)this.xt(e.stringValue,t),this.Ot(t);else if("bytesValue"in e)this.Ct(t,30),t.Nt(wt(e.bytesValue)),this.Ot(t);else if("referenceValue"in e)this.Bt(e.referenceValue,t);else if("geoPointValue"in e){let s=e.geoPointValue;this.Ct(t,45),t.Ft(s.latitude||0),t.Ft(s.longitude||0)}else"mapValue"in e?Mm(e)?this.Ct(t,Number.MAX_SAFE_INTEGER):Vm(e)?this.Lt(e.mapValue,t):(this.kt(e.mapValue,t),this.Ot(t)):"arrayValue"in e?(this.qt(e.arrayValue,t),this.Ot(t)):G(19022,{Qt:e})}xt(e,t){this.Ct(t,25),this.$t(e,t)}$t(e,t){t.Mt(e)}kt(e,t){let s=e.fields||{};this.Ct(t,55);for(let r of Object.keys(s))this.xt(r,t),this.Dt(s[r],t)}Lt(e,t){var s,r;let i=e.fields||{};this.Ct(t,53);let o=es,c=((r=(s=i[o].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.length)||0;this.Ct(t,15),t.Ft(le(c)),this.xt(o,t),this.Dt(i[o],t)}qt(e,t){let s=e.values||[];this.Ct(t,50);for(let r of s)this.Dt(r,t)}Bt(e,t){this.Ct(t,37),H.fromName(e).path.forEach((s=>{this.Ct(t,60),this.$t(s,t)}))}Ct(e,t){e.Ft(t)}Ot(e){e.Ft(2)}};Io.Ut=new Io;var Rl=class{constructor(){this.Dn=new kl}addToCollectionParentIndex(e,t){return this.Dn.add(t),$.resolve()}getCollectionParents(e,t){return $.resolve(this.Dn.getEntries(t))}addFieldIndex(e,t){return $.resolve()}deleteFieldIndex(e,t){return $.resolve()}deleteAllFieldIndexes(e){return $.resolve()}createTargetIndexes(e,t){return $.resolve()}getDocumentsMatchingTarget(e,t){return $.resolve(null)}getIndexType(e,t){return $.resolve(0)}getFieldIndexes(e,t){return $.resolve([])}getNextCollectionGroupToUpdate(e){return $.resolve(null)}getMinOffset(e,t){return $.resolve(_n.min())}getMinOffsetFromCollectionGroup(e,t){return $.resolve(_n.min())}updateCollectionGroup(e,t,s){return $.resolve()}updateIndexEntries(e,t){return $.resolve()}},kl=class{constructor(){this.index={}}add(e){let t=e.lastSegment(),s=e.popLast(),r=this.index[t]||new we(ue.comparator),i=!r.has(s);return this.index[t]=r.add(s),i}has(e){let t=e.lastSegment(),s=e.popLast(),r=this.index[t];return r&&r.has(s)}getEntries(e){return(this.index[e]||new we(ue.comparator)).toArray()}};var W1=new Uint8Array(0);var Gp={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},hg=41943040,je=class n{static withCacheSize(e){return new n(e,n.DEFAULT_COLLECTION_PERCENTILE,n.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,s){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=s}};je.DEFAULT_COLLECTION_PERCENTILE=10,je.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,je.DEFAULT=new je(hg,je.DEFAULT_COLLECTION_PERCENTILE,je.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),je.DISABLED=new je(-1,0,0);var xr=class n{constructor(e){this._r=e}next(){return this._r+=2,this._r}static ar(){return new n(0)}static ur(){return new n(-1)}};var Kp="LruGarbageCollector",nI=1048576;function Qp([n,e],[t,s]){let r=X(n,t);return r===0?X(e,s):r}var Pl=class{constructor(e){this.Tr=e,this.buffer=new we(Qp),this.Ir=0}dr(){return++this.Ir}Er(e){let t=[e,this.dr()];if(this.buffer.size<this.Tr)this.buffer=this.buffer.add(t);else{let s=this.buffer.last();Qp(t,s)<0&&(this.buffer=this.buffer.delete(s).add(t))}}get maxValue(){return this.buffer.last()[0]}},Nl=class{constructor(e,t,s){this.garbageCollector=e,this.asyncQueue=t,this.localStore=s,this.Ar=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Rr(6e4)}stop(){this.Ar&&(this.Ar.cancel(),this.Ar=null)}get started(){return this.Ar!==null}Rr(e){U(Kp,`Garbage collection scheduled in ${e}ms`),this.Ar=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,(async()=>{this.Ar=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){gs(t)?U(Kp,"Ignoring IndexedDB error during garbage collection: ",t):await ms(t)}await this.Rr(3e5)}))}},Dl=class{constructor(e,t){this.Vr=e,this.params=t}calculateTargetCount(e,t){return this.Vr.mr(e).next((s=>Math.floor(t/100*s)))}nthSequenceNumber(e,t){if(t===0)return $.resolve(Zn.ue);let s=new Pl(t);return this.Vr.forEachTarget(e,(r=>s.Er(r.sequenceNumber))).next((()=>this.Vr.gr(e,(r=>s.Er(r))))).next((()=>s.maxValue))}removeTargets(e,t,s){return this.Vr.removeTargets(e,t,s)}removeOrphanedDocuments(e,t){return this.Vr.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(U("LruGarbageCollector","Garbage collection skipped; disabled"),$.resolve(Gp)):this.getCacheSize(e).next((s=>s<this.params.cacheSizeCollectionThreshold?(U("LruGarbageCollector",`Garbage collection skipped; Cache size ${s} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Gp):this.pr(e,t)))}getCacheSize(e){return this.Vr.getCacheSize(e)}pr(e,t){let s,r,i,o,c,l,u,h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next((y=>(y>this.params.maximumSequenceNumbersToCollect?(U("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${y}`),r=this.params.maximumSequenceNumbersToCollect):r=y,o=Date.now(),this.nthSequenceNumber(e,r)))).next((y=>(s=y,c=Date.now(),this.removeTargets(e,s,t)))).next((y=>(i=y,l=Date.now(),this.removeOrphanedDocuments(e,s)))).next((y=>(u=Date.now(),qn()<=te.DEBUG&&U("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${r} in `+(c-o)+`ms
	Removed ${i} targets in `+(l-c)+`ms
	Removed ${y} documents in `+(u-l)+`ms
Total Duration: ${u-h}ms`),$.resolve({didRun:!0,sequenceNumbersCollected:r,targetsRemoved:i,documentsRemoved:y}))))}};function sI(n,e){return new Dl(n,e)}var Ol=class{constructor(){this.changes=new Et((e=>e.toString()),((e,t)=>e.isEqual(t))),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Je.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();let s=this.changes.get(t);return s!==void 0?$.resolve(s):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}};var $l=class{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}};var Ll=class{constructor(e,t,s,r){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=s,this.indexManager=r}getDocument(e,t){let s=null;return this.documentOverlayCache.getOverlay(e,t).next((r=>(s=r,this.remoteDocumentCache.getEntry(e,t)))).next((r=>(s!==null&&_r(s.mutation,r,ze.empty(),_e.now()),r)))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.getLocalViewOfDocuments(e,s,ee()).next((()=>s))))}getLocalViewOfDocuments(e,t,s=ee()){let r=fn();return this.populateOverlays(e,r,t).next((()=>this.computeViews(e,t,r,s).next((i=>{let o=pr();return i.forEach(((c,l)=>{o=o.insert(c,l.overlayedDocument)})),o}))))}getOverlayedDocuments(e,t){let s=fn();return this.populateOverlays(e,s,t).next((()=>this.computeViews(e,t,s,ee())))}populateOverlays(e,t,s){let r=[];return s.forEach((i=>{t.has(i)||r.push(i)})),this.documentOverlayCache.getOverlays(e,r).next((i=>{i.forEach(((o,c)=>{t.set(o,c)}))}))}computeViews(e,t,s,r){let i=It(),o=yr(),c=(function(){return yr()})();return t.forEach(((l,u)=>{let h=s.get(u.key);r.has(u.key)&&(h===void 0||h.mutation instanceof at)?i=i.insert(u.key,u):h!==void 0?(o.set(u.key,h.mutation.getFieldMask()),_r(h.mutation,u,h.mutation.getFieldMask(),_e.now())):o.set(u.key,ze.empty())})),this.recalculateAndSaveOverlays(e,i).next((l=>(l.forEach(((u,h)=>o.set(u,h))),t.forEach(((u,h)=>{var y;return c.set(u,new $l(h,(y=o.get(u))!==null&&y!==void 0?y:null))})),c)))}recalculateAndSaveOverlays(e,t){let s=yr(),r=new fe(((o,c)=>o-c)),i=ee();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next((o=>{for(let c of o)c.keys().forEach((l=>{let u=t.get(l);if(u===null)return;let h=s.get(l)||ze.empty();h=c.applyToLocalView(u,h),s.set(l,h);let y=(r.get(c.batchId)||ee()).add(l);r=r.insert(c.batchId,y)}))})).next((()=>{let o=[],c=r.getReverseIterator();for(;c.hasNext();){let l=c.getNext(),u=l.key,h=l.value,y=Jm();h.forEach((m=>{if(!i.has(m)){let v=ng(t.get(m),s.get(m));v!==null&&y.set(m,v),i=i.add(m)}})),o.push(this.documentOverlayCache.saveOverlays(e,u,y))}return $.waitFor(o)})).next((()=>s))}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next((s=>this.recalculateAndSaveOverlays(e,s)))}getDocumentsMatchingQuery(e,t,s,r){return(function(o){return H.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0})(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):Hm(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,s,r):this.getDocumentsMatchingCollectionQuery(e,t,s,r)}getNextDocuments(e,t,s,r){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,s,r).next((i=>{let o=r-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,s.largestBatchId,r-i.size):$.resolve(fn()),c=br,l=i;return o.next((u=>$.forEach(u,((h,y)=>(c<y.largestBatchId&&(c=y.largestBatchId),i.get(h)?$.resolve():this.remoteDocumentCache.getEntry(e,h).next((m=>{l=l.insert(h,m)}))))).next((()=>this.populateOverlays(e,u,i))).next((()=>this.computeViews(e,l,u,ee()))).next((h=>({batchId:c,changes:Qm(h)})))))}))}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new H(t)).next((s=>{let r=pr();return s.isFoundDocument()&&(r=r.insert(s.key,s)),r}))}getDocumentsMatchingCollectionGroupQuery(e,t,s,r){let i=t.collectionGroup,o=pr();return this.indexManager.getCollectionParents(e,i).next((c=>$.forEach(c,(l=>{let u=(function(y,m){return new vn(m,null,y.explicitOrderBy.slice(),y.filters.slice(),y.limit,y.limitType,y.startAt,y.endAt)})(t,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,u,s,r).next((h=>{h.forEach(((y,m)=>{o=o.insert(y,m)}))}))})).next((()=>o))))}getDocumentsMatchingCollectionQuery(e,t,s,r){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,s.largestBatchId).next((o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,s,i,r)))).next((o=>{i.forEach(((l,u)=>{let h=u.getKey();o.get(h)===null&&(o=o.insert(h,Je.newInvalidDocument(h)))}));let c=pr();return o.forEach(((l,u)=>{let h=i.get(l);h!==void 0&&_r(h.mutation,u,ze.empty(),_e.now()),Go(t,u)&&(c=c.insert(l,u))})),c}))}};var Vl=class{constructor(e){this.serializer=e,this.Br=new Map,this.Lr=new Map}getBundleMetadata(e,t){return $.resolve(this.Br.get(t))}saveBundleMetadata(e,t){return this.Br.set(t.id,(function(r){return{id:r.id,version:r.version,createTime:it(r.createTime)}})(t)),$.resolve()}getNamedQuery(e,t){return $.resolve(this.Lr.get(t))}saveNamedQuery(e,t){return this.Lr.set(t.name,(function(r){return{name:r.name,query:tI(r.bundledQuery),readTime:it(r.readTime)}})(t)),$.resolve()}};var Ml=class{constructor(){this.overlays=new fe(H.comparator),this.kr=new Map}getOverlay(e,t){return $.resolve(this.overlays.get(t))}getOverlays(e,t){let s=fn();return $.forEach(t,(r=>this.getOverlay(e,r).next((i=>{i!==null&&s.set(r,i)})))).next((()=>s))}saveOverlays(e,t,s){return s.forEach(((r,i)=>{this.wt(e,t,i)})),$.resolve()}removeOverlaysForBatchId(e,t,s){let r=this.kr.get(s);return r!==void 0&&(r.forEach((i=>this.overlays=this.overlays.remove(i))),this.kr.delete(s)),$.resolve()}getOverlaysForCollection(e,t,s){let r=fn(),i=t.length+1,o=new H(t.child("")),c=this.overlays.getIteratorFrom(o);for(;c.hasNext();){let l=c.getNext().value,u=l.getKey();if(!t.isPrefixOf(u.path))break;u.path.length===i&&l.largestBatchId>s&&r.set(l.getKey(),l)}return $.resolve(r)}getOverlaysForCollectionGroup(e,t,s,r){let i=new fe(((u,h)=>u-h)),o=this.overlays.getIterator();for(;o.hasNext();){let u=o.getNext().value;if(u.getKey().getCollectionGroup()===t&&u.largestBatchId>s){let h=i.get(u.largestBatchId);h===null&&(h=fn(),i=i.insert(u.largestBatchId,h)),h.set(u.getKey(),u)}}let c=fn(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach(((u,h)=>c.set(u,h))),!(c.size()>=r)););return $.resolve(c)}wt(e,t,s){let r=this.overlays.get(s.key);if(r!==null){let o=this.kr.get(r.largestBatchId).delete(s.key);this.kr.set(r.largestBatchId,o)}this.overlays=this.overlays.insert(s.key,new vl(t,s));let i=this.kr.get(t);i===void 0&&(i=ee(),this.kr.set(t,i)),this.kr.set(t,i.add(s.key))}};var Fl=class{constructor(){this.sessionToken=Pe.EMPTY_BYTE_STRING}getSessionToken(e){return $.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,$.resolve()}};var Cr=class{constructor(){this.qr=new we(me.Qr),this.$r=new we(me.Ur)}isEmpty(){return this.qr.isEmpty()}addReference(e,t){let s=new me(e,t);this.qr=this.qr.add(s),this.$r=this.$r.add(s)}Kr(e,t){e.forEach((s=>this.addReference(s,t)))}removeReference(e,t){this.Wr(new me(e,t))}Gr(e,t){e.forEach((s=>this.removeReference(s,t)))}zr(e){let t=new H(new ue([])),s=new me(t,e),r=new me(t,e+1),i=[];return this.$r.forEachInRange([s,r],(o=>{this.Wr(o),i.push(o.key)})),i}jr(){this.qr.forEach((e=>this.Wr(e)))}Wr(e){this.qr=this.qr.delete(e),this.$r=this.$r.delete(e)}Jr(e){let t=new H(new ue([])),s=new me(t,e),r=new me(t,e+1),i=ee();return this.$r.forEachInRange([s,r],(o=>{i=i.add(o.key)})),i}containsKey(e){let t=new me(e,0),s=this.qr.firstAfterOrEqual(t);return s!==null&&e.isEqual(s.key)}},me=class{constructor(e,t){this.key=e,this.Hr=t}static Qr(e,t){return H.comparator(e.key,t.key)||X(e.Hr,t.Hr)}static Ur(e,t){return X(e.Hr,t.Hr)||H.comparator(e.key,t.key)}};var Bl=class{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.er=1,this.Yr=new we(me.Qr)}checkEmpty(e){return $.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,s,r){let i=this.er;this.er++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];let o=new yl(i,t,s,r);this.mutationQueue.push(o);for(let c of r)this.Yr=this.Yr.add(new me(c.key,i)),this.indexManager.addToCollectionParentIndex(e,c.key.path.popLast());return $.resolve(o)}lookupMutationBatch(e,t){return $.resolve(this.Zr(t))}getNextMutationBatchAfterBatchId(e,t){let s=t+1,r=this.Xr(s),i=r<0?0:r;return $.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return $.resolve(this.mutationQueue.length===0?Pu:this.er-1)}getAllMutationBatches(e){return $.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){let s=new me(t,0),r=new me(t,Number.POSITIVE_INFINITY),i=[];return this.Yr.forEachInRange([s,r],(o=>{let c=this.Zr(o.Hr);i.push(c)})),$.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let s=new we(X);return t.forEach((r=>{let i=new me(r,0),o=new me(r,Number.POSITIVE_INFINITY);this.Yr.forEachInRange([i,o],(c=>{s=s.add(c.Hr)}))})),$.resolve(this.ei(s))}getAllMutationBatchesAffectingQuery(e,t){let s=t.path,r=s.length+1,i=s;H.isDocumentKey(i)||(i=i.child(""));let o=new me(new H(i),0),c=new we(X);return this.Yr.forEachWhile((l=>{let u=l.key.path;return!!s.isPrefixOf(u)&&(u.length===r&&(c=c.add(l.Hr)),!0)}),o),$.resolve(this.ei(c))}ei(e){let t=[];return e.forEach((s=>{let r=this.Zr(s);r!==null&&t.push(r)})),t}removeMutationBatch(e,t){re(this.ti(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let s=this.Yr;return $.forEach(t.mutations,(r=>{let i=new me(r.key,t.batchId);return s=s.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,r.key)})).next((()=>{this.Yr=s}))}rr(e){}containsKey(e,t){let s=new me(t,0),r=this.Yr.firstAfterOrEqual(s);return $.resolve(t.isEqual(r&&r.key))}performConsistencyCheck(e){return this.mutationQueue.length,$.resolve()}ti(e,t){return this.Xr(e)}Xr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Zr(e){let t=this.Xr(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}};var Ul=class{constructor(e){this.ni=e,this.docs=(function(){return new fe(H.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){let s=t.key,r=this.docs.get(s),i=r?r.size:0,o=this.ni(t);return this.docs=this.docs.insert(s,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,s.path.popLast())}removeEntry(e){let t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){let s=this.docs.get(t);return $.resolve(s?s.document.mutableCopy():Je.newInvalidDocument(t))}getEntries(e,t){let s=It();return t.forEach((r=>{let i=this.docs.get(r);s=s.insert(r,i?i.document.mutableCopy():Je.newInvalidDocument(r))})),$.resolve(s)}getDocumentsMatchingQuery(e,t,s,r){let i=It(),o=t.path,c=new H(o.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(c);for(;l.hasNext();){let{key:u,value:{document:h}}=l.getNext();if(!o.isPrefixOf(u.path))break;u.path.length>o.length+1||sE(nE(h),s)<=0||(r.has(h.key)||Go(t,h))&&(i=i.insert(h.key,h.mutableCopy()))}return $.resolve(i)}getAllFromCollectionGroup(e,t,s,r){G(9500)}ri(e,t){return $.forEach(this.docs,(s=>t(s)))}newChangeBuffer(e){return new jl(this)}getSize(e){return $.resolve(this.size)}},jl=class extends Ol{constructor(e){super(),this.Or=e}applyChanges(e){let t=[];return this.changes.forEach(((s,r)=>{r.isValidDocument()?t.push(this.Or.addEntry(e,r)):this.Or.removeEntry(s)})),$.waitFor(t)}getFromCache(e,t){return this.Or.getEntry(e,t)}getAllFromCache(e,t){return this.Or.getEntries(e,t)}};var zl=class{constructor(e){this.persistence=e,this.ii=new Et((t=>Lu(t)),Vu),this.lastRemoteSnapshotVersion=J.min(),this.highestTargetId=0,this.si=0,this.oi=new Cr,this.targetCount=0,this._i=xr.ar()}forEachTarget(e,t){return this.ii.forEach(((s,r)=>t(r))),$.resolve()}getLastRemoteSnapshotVersion(e){return $.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return $.resolve(this.si)}allocateTargetId(e){return this.highestTargetId=this._i.next(),$.resolve(this.highestTargetId)}setTargetsMetadata(e,t,s){return s&&(this.lastRemoteSnapshotVersion=s),t>this.si&&(this.si=t),$.resolve()}hr(e){this.ii.set(e.target,e);let t=e.targetId;t>this.highestTargetId&&(this._i=new xr(t),this.highestTargetId=t),e.sequenceNumber>this.si&&(this.si=e.sequenceNumber)}addTargetData(e,t){return this.hr(t),this.targetCount+=1,$.resolve()}updateTargetData(e,t){return this.hr(t),$.resolve()}removeTargetData(e,t){return this.ii.delete(t.target),this.oi.zr(t.targetId),this.targetCount-=1,$.resolve()}removeTargets(e,t,s){let r=0,i=[];return this.ii.forEach(((o,c)=>{c.sequenceNumber<=t&&s.get(c.targetId)===null&&(this.ii.delete(o),i.push(this.removeMatchingKeysForTargetId(e,c.targetId)),r++)})),$.waitFor(i).next((()=>r))}getTargetCount(e){return $.resolve(this.targetCount)}getTargetData(e,t){let s=this.ii.get(t)||null;return $.resolve(s)}addMatchingKeys(e,t,s){return this.oi.Kr(t,s),$.resolve()}removeMatchingKeys(e,t,s){this.oi.Gr(t,s);let r=this.persistence.referenceDelegate,i=[];return r&&t.forEach((o=>{i.push(r.markPotentiallyOrphaned(e,o))})),$.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.oi.zr(t),$.resolve()}getMatchingKeysForTargetId(e,t){let s=this.oi.Jr(t);return $.resolve(s)}containsKey(e,t){return $.resolve(this.oi.containsKey(t))}};var To=class{constructor(e,t){this.ai={},this.overlays={},this.ui=new Zn(0),this.ci=!1,this.ci=!0,this.li=new Fl,this.referenceDelegate=e(this),this.hi=new zl(this),this.indexManager=new Rl,this.remoteDocumentCache=(function(r){return new Ul(r)})((s=>this.referenceDelegate.Pi(s))),this.serializer=new Cl(t),this.Ti=new Vl(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.ci=!1,Promise.resolve()}get started(){return this.ci}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new Ml,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let s=this.ai[e.toKey()];return s||(s=new Bl(t,this.referenceDelegate),this.ai[e.toKey()]=s),s}getGlobalsCache(){return this.li}getTargetCache(){return this.hi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ti}runTransaction(e,t,s){U("MemoryPersistence","Starting transaction:",e);let r=new ql(this.ui.next());return this.referenceDelegate.Ii(),s(r).next((i=>this.referenceDelegate.di(r).next((()=>i)))).toPromise().then((i=>(r.raiseOnCommittedEvent(),i)))}Ei(e,t){return $.or(Object.values(this.ai).map((s=>()=>s.containsKey(e,t))))}},ql=class extends Zc{constructor(e){super(),this.currentSequenceNumber=e}},Hl=class n{constructor(e){this.persistence=e,this.Ai=new Cr,this.Ri=null}static Vi(e){return new n(e)}get mi(){if(this.Ri)return this.Ri;throw G(60996)}addReference(e,t,s){return this.Ai.addReference(s,t),this.mi.delete(s.toString()),$.resolve()}removeReference(e,t,s){return this.Ai.removeReference(s,t),this.mi.add(s.toString()),$.resolve()}markPotentiallyOrphaned(e,t){return this.mi.add(t.toString()),$.resolve()}removeTarget(e,t){this.Ai.zr(t.targetId).forEach((r=>this.mi.add(r.toString())));let s=this.persistence.getTargetCache();return s.getMatchingKeysForTargetId(e,t.targetId).next((r=>{r.forEach((i=>this.mi.add(i.toString())))})).next((()=>s.removeTargetData(e,t)))}Ii(){this.Ri=new Set}di(e){let t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return $.forEach(this.mi,(s=>{let r=H.fromPath(s);return this.fi(e,r).next((i=>{i||t.removeEntry(r,J.min())}))})).next((()=>(this.Ri=null,t.apply(e))))}updateLimboDocument(e,t){return this.fi(e,t).next((s=>{s?this.mi.delete(t.toString()):this.mi.add(t.toString())}))}Pi(e){return 0}fi(e,t){return $.or([()=>$.resolve(this.Ai.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.Ei(e,t)])}},Ao=class n{constructor(e,t){this.persistence=e,this.gi=new Et((s=>aE(s.path)),((s,r)=>s.isEqual(r))),this.garbageCollector=sI(this,t)}static Vi(e,t){return new n(e,t)}Ii(){}di(e){return $.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}mr(e){let t=this.yr(e);return this.persistence.getTargetCache().getTargetCount(e).next((s=>t.next((r=>s+r))))}yr(e){let t=0;return this.gr(e,(s=>{t++})).next((()=>t))}gr(e,t){return $.forEach(this.gi,((s,r)=>this.Sr(e,s,r).next((i=>i?$.resolve():t(r)))))}removeTargets(e,t,s){return this.persistence.getTargetCache().removeTargets(e,t,s)}removeOrphanedDocuments(e,t){let s=0,r=this.persistence.getRemoteDocumentCache(),i=r.newChangeBuffer();return r.ri(e,(o=>this.Sr(e,o,t).next((c=>{c||(s++,i.removeEntry(o,J.min()))})))).next((()=>i.apply(e))).next((()=>s))}markPotentiallyOrphaned(e,t){return this.gi.set(t,e.currentSequenceNumber),$.resolve()}removeTarget(e,t){let s=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,s)}addReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),$.resolve()}removeReference(e,t,s){return this.gi.set(s,e.currentSequenceNumber),$.resolve()}updateLimboDocument(e,t){return this.gi.set(t,e.currentSequenceNumber),$.resolve()}Pi(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=oo(e.data.value)),t}Sr(e,t,s){return $.or([()=>this.persistence.Ei(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{let r=this.gi.get(t);return $.resolve(r!==void 0&&r>s)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}};var Wl=class n{constructor(e,t,s,r){this.targetId=e,this.fromCache=t,this.Is=s,this.ds=r}static Es(e,t){let s=ee(),r=ee();for(let i of t.docChanges)switch(i.type){case 0:s=s.add(i.doc.key);break;case 1:r=r.add(i.doc.key)}return new n(e,t.fromCache,s,r)}};var Gl=class{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}};var Kl=class{constructor(){this.As=!1,this.Rs=!1,this.Vs=100,this.fs=(function(){return gp()?8:iE(mp())>0?6:4})()}initialize(e,t){this.gs=e,this.indexManager=t,this.As=!0}getDocumentsMatchingQuery(e,t,s,r){let i={result:null};return this.ps(e,t).next((o=>{i.result=o})).next((()=>{if(!i.result)return this.ys(e,t,r,s).next((o=>{i.result=o}))})).next((()=>{if(i.result)return;let o=new Gl;return this.ws(e,t,o).next((c=>{if(i.result=c,this.Rs)return this.Ss(e,t,o,c.size)}))})).next((()=>i.result))}Ss(e,t,s,r){return s.documentReadCount<this.Vs?(qn()<=te.DEBUG&&U("QueryEngine","SDK will not create cache indexes for query:",Hn(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Vs,"documents"),$.resolve()):(qn()<=te.DEBUG&&U("QueryEngine","Query:",Hn(t),"scans",s.documentReadCount,"local documents and returns",r,"documents as results."),s.documentReadCount>this.fs*r?(qn()<=te.DEBUG&&U("QueryEngine","The SDK decides to create cache indexes for query:",Hn(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,rt(t))):$.resolve())}ps(e,t){if(Vp(t))return $.resolve(null);let s=rt(t);return this.indexManager.getIndexType(e,s).next((r=>r===0?null:(t.limit!==null&&r===1&&(t=pl(t,null,"F"),s=rt(t)),this.indexManager.getDocumentsMatchingTarget(e,s).next((i=>{let o=ee(...i);return this.gs.getDocuments(e,o).next((c=>this.indexManager.getMinOffset(e,s).next((l=>{let u=this.bs(t,c);return this.Ds(t,u,o,l.readTime)?this.ps(e,pl(t,null,"F")):this.vs(e,u,t,l)}))))})))))}ys(e,t,s,r){return Vp(t)||r.isEqual(J.min())?$.resolve(null):this.gs.getDocuments(e,s).next((i=>{let o=this.bs(t,i);return this.Ds(t,o,s,r)?$.resolve(null):(qn()<=te.DEBUG&&U("QueryEngine","Re-using previous result from %s to execute query: %s",r.toString(),Hn(t)),this.vs(e,o,t,tE(r,br)).next((c=>c)))}))}bs(e,t){let s=new we(Gm(e));return t.forEach(((r,i)=>{Go(e,i)&&(s=s.add(i))})),s}Ds(e,t,s,r){if(e.limit===null)return!1;if(s.size!==t.size)return!0;let i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(r)>0)}ws(e,t,s){return qn()<=te.DEBUG&&U("QueryEngine","Using full collection scan to execute query:",Hn(t)),this.gs.getDocumentsMatchingQuery(e,t,_n.min(),s)}vs(e,t,s,r){return this.gs.getDocumentsMatchingQuery(e,s,r).next((i=>(t.forEach((o=>{i=i.insert(o.key,o)})),i)))}};var Uu="LocalStore",rI=3e8,Ql=class{constructor(e,t,s,r){this.persistence=e,this.Cs=t,this.serializer=r,this.Fs=new fe(X),this.Ms=new Et((i=>Lu(i)),Vu),this.xs=new Map,this.Os=e.getRemoteDocumentCache(),this.hi=e.getTargetCache(),this.Ti=e.getBundleCache(),this.Ns(s)}Ns(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new Ll(this.Os,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Os.setIndexManager(this.indexManager),this.Cs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",(t=>e.collect(t,this.Fs)))}};function iI(n,e,t,s){return new Ql(n,e,t,s)}async function fg(n,e){let t=Q(n);return await t.persistence.runTransaction("Handle user change","readonly",(s=>{let r;return t.mutationQueue.getAllMutationBatches(s).next((i=>(r=i,t.Ns(e),t.mutationQueue.getAllMutationBatches(s)))).next((i=>{let o=[],c=[],l=ee();for(let u of r){o.push(u.batchId);for(let h of u.mutations)l=l.add(h.key)}for(let u of i){c.push(u.batchId);for(let h of u.mutations)l=l.add(h.key)}return t.localDocuments.getDocuments(s,l).next((u=>({Bs:u,removedBatchIds:o,addedBatchIds:c})))}))}))}function oI(n,e){let t=Q(n);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",(s=>{let r=e.batch.keys(),i=t.Os.newChangeBuffer({trackRemovals:!0});return(function(c,l,u,h){let y=u.batch,m=y.keys(),v=$.resolve();return m.forEach((w=>{v=v.next((()=>h.getEntry(l,w))).next((A=>{let T=u.docVersions.get(w);re(T!==null,48541),A.version.compareTo(T)<0&&(y.applyToRemoteDocument(A,u),A.isValidDocument()&&(A.setReadTime(u.commitVersion),h.addEntry(A)))}))})),v.next((()=>c.mutationQueue.removeMutationBatch(l,y)))})(t,s,e,i).next((()=>i.apply(s))).next((()=>t.mutationQueue.performConsistencyCheck(s))).next((()=>t.documentOverlayCache.removeOverlaysForBatchId(s,r,e.batch.batchId))).next((()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(s,(function(c){let l=ee();for(let u=0;u<c.mutationResults.length;++u)c.mutationResults[u].transformResults.length>0&&(l=l.add(c.batch.mutations[u].key));return l})(e)))).next((()=>t.localDocuments.getDocuments(s,r)))}))}function pg(n){let e=Q(n);return e.persistence.runTransaction("Get last remote snapshot version","readonly",(t=>e.hi.getLastRemoteSnapshotVersion(t)))}function aI(n,e){let t=Q(n),s=e.snapshotVersion,r=t.Fs;return t.persistence.runTransaction("Apply remote event","readwrite-primary",(i=>{let o=t.Os.newChangeBuffer({trackRemovals:!0});r=t.Fs;let c=[];e.targetChanges.forEach(((h,y)=>{let m=r.get(y);if(!m)return;c.push(t.hi.removeMatchingKeys(i,h.removedDocuments,y).next((()=>t.hi.addMatchingKeys(i,h.addedDocuments,y))));let v=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(y)!==null?v=v.withResumeToken(Pe.EMPTY_BYTE_STRING,J.min()).withLastLimboFreeSnapshotVersion(J.min()):h.resumeToken.approximateByteSize()>0&&(v=v.withResumeToken(h.resumeToken,s)),r=r.insert(y,v),(function(A,T,k){return A.resumeToken.approximateByteSize()===0||T.snapshotVersion.toMicroseconds()-A.snapshotVersion.toMicroseconds()>=rI?!0:k.addedDocuments.size+k.modifiedDocuments.size+k.removedDocuments.size>0})(m,v,h)&&c.push(t.hi.updateTargetData(i,v))}));let l=It(),u=ee();if(e.documentUpdates.forEach((h=>{e.resolvedLimboDocuments.has(h)&&c.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))})),c.push(cI(i,o,e.documentUpdates).next((h=>{l=h.Ls,u=h.ks}))),!s.isEqual(J.min())){let h=t.hi.getLastRemoteSnapshotVersion(i).next((y=>t.hi.setTargetsMetadata(i,i.currentSequenceNumber,s)));c.push(h)}return $.waitFor(c).next((()=>o.apply(i))).next((()=>t.localDocuments.getLocalViewOfDocuments(i,l,u))).next((()=>l))})).then((i=>(t.Fs=r,i)))}function cI(n,e,t){let s=ee(),r=ee();return t.forEach((i=>s=s.add(i))),e.getEntries(n,s).next((i=>{let o=It();return t.forEach(((c,l)=>{let u=i.get(c);l.isFoundDocument()!==u.isFoundDocument()&&(r=r.add(c)),l.isNoDocument()&&l.version.isEqual(J.min())?(e.removeEntry(c,l.readTime),o=o.insert(c,l)):!u.isValidDocument()||l.version.compareTo(u.version)>0||l.version.compareTo(u.version)===0&&u.hasPendingWrites?(e.addEntry(l),o=o.insert(c,l)):U(Uu,"Ignoring outdated watch update for ",c,". Current version:",u.version," Watch version:",l.version)})),{Ls:o,ks:r}}))}function lI(n,e){let t=Q(n);return t.persistence.runTransaction("Get next mutation batch","readonly",(s=>(e===void 0&&(e=Pu),t.mutationQueue.getNextMutationBatchAfterBatchId(s,e))))}function uI(n,e){let t=Q(n);return t.persistence.runTransaction("Allocate target","readwrite",(s=>{let r;return t.hi.getTargetData(s,e).next((i=>i?(r=i,$.resolve(r)):t.hi.allocateTargetId(s).next((o=>(r=new Sr(e,o,"TargetPurposeListen",s.currentSequenceNumber),t.hi.addTargetData(s,r).next((()=>r)))))))})).then((s=>{let r=t.Fs.get(s.targetId);return(r===null||s.snapshotVersion.compareTo(r.snapshotVersion)>0)&&(t.Fs=t.Fs.insert(s.targetId,s),t.Ms.set(e,s.targetId)),s}))}async function Jl(n,e,t){let s=Q(n),r=s.Fs.get(e),i=t?"readwrite":"readwrite-primary";try{t||await s.persistence.runTransaction("Release target",i,(o=>s.persistence.referenceDelegate.removeTarget(o,r)))}catch(o){if(!gs(o))throw o;U(Uu,`Failed to update sequence numbers for target ${e}: ${o}`)}s.Fs=s.Fs.remove(e),s.Ms.delete(r.target)}function Jp(n,e,t){let s=Q(n),r=J.min(),i=ee();return s.persistence.runTransaction("Execute query","readwrite",(o=>(function(l,u,h){let y=Q(l),m=y.Ms.get(h);return m!==void 0?$.resolve(y.Fs.get(m)):y.hi.getTargetData(u,h)})(s,o,rt(e)).next((c=>{if(c)return r=c.lastLimboFreeSnapshotVersion,s.hi.getMatchingKeysForTargetId(o,c.targetId).next((l=>{i=l}))})).next((()=>s.Cs.getDocumentsMatchingQuery(o,e,t?r:J.min(),t?i:ee()))).next((c=>(dI(s,TE(e),c),{documents:c,qs:i})))))}function dI(n,e,t){let s=n.xs.get(e)||J.min();t.forEach(((r,i)=>{i.readTime.compareTo(s)>0&&(s=i.readTime)})),n.xs.set(e,s)}var So=class{constructor(){this.activeTargetIds=kE()}Gs(e){this.activeTargetIds=this.activeTargetIds.add(e)}zs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Ws(){let e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}};var Yl=class{constructor(){this.Fo=new So,this.Mo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,s){}addLocalQueryTarget(e,t=!0){return t&&this.Fo.Gs(e),this.Mo[e]||"not-current"}updateQueryState(e,t,s){this.Mo[e]=t}removeLocalQueryTarget(e){this.Fo.zs(e)}isLocalQueryTarget(e){return this.Fo.activeTargetIds.has(e)}clearQueryState(e){delete this.Mo[e]}getAllActiveQueryTargets(){return this.Fo.activeTargetIds}isActiveQueryTarget(e){return this.Fo.activeTargetIds.has(e)}start(){return this.Fo=new So,Promise.resolve()}handleUserChange(e,t,s){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}};var Xl=class{xo(e){}shutdown(){}};var Yp="ConnectivityMonitor",xo=class{constructor(){this.Oo=()=>this.No(),this.Bo=()=>this.Lo(),this.ko=[],this.qo()}xo(e){this.ko.push(e)}shutdown(){window.removeEventListener("online",this.Oo),window.removeEventListener("offline",this.Bo)}qo(){window.addEventListener("online",this.Oo),window.addEventListener("offline",this.Bo)}No(){U(Yp,"Network connectivity changed: AVAILABLE");for(let e of this.ko)e(0)}Lo(){U(Yp,"Network connectivity changed: UNAVAILABLE");for(let e of this.ko)e(1)}static C(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}};var io=null;function Zl(){return io===null?io=(function(){return 268435456+Math.round(2147483648*Math.random())})():io++,"0x"+io.toString(16)}var jc="RestConnection",hI={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"},eu=class{get Qo(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;let t=e.ssl?"https":"http",s=encodeURIComponent(this.databaseId.projectId),r=encodeURIComponent(this.databaseId.database);this.$o=t+"://"+e.host,this.Uo=`projects/${s}/databases/${r}`,this.Ko=this.databaseId.database===mo?`project_id=${s}`:`project_id=${s}&database_id=${r}`}Wo(e,t,s,r,i){let o=Zl(),c=this.Go(e,t.toUriEncodedString());U(jc,`Sending RPC '${e}' ${o}:`,c,s);let l={"google-cloud-resource-prefix":this.Uo,"x-goog-request-params":this.Ko};this.zo(l,r,i);let{host:u}=new URL(c),h=Xi(u);return this.jo(e,c,l,s,h).then((y=>(U(jc,`Received RPC '${e}' ${o}: `,y),y)),(y=>{throw Ft(jc,`RPC '${e}' ${o} failed with error: `,y,"url: ",c,"request:",s),y}))}Jo(e,t,s,r,i,o){return this.Wo(e,t,s,r,i)}zo(e,t,s){e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ps})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach(((r,i)=>e[i]=r)),s&&s.headers.forEach(((r,i)=>e[i]=r))}Go(e,t){let s=hI[e];return`${this.$o}/v1/${t}:${s}`}terminate(){}};var tu=class{constructor(e){this.Ho=e.Ho,this.Yo=e.Yo}Zo(e){this.Xo=e}e_(e){this.t_=e}n_(e){this.r_=e}onMessage(e){this.i_=e}close(){this.Yo()}send(e){this.Ho(e)}s_(){this.Xo()}o_(){this.t_()}__(e){this.r_(e)}a_(e){this.i_(e)}};var ke="WebChannelConnection",nu=class extends eu{constructor(e){super(e),this.u_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}jo(e,t,s,r,i){let o=Zl();return new Promise(((c,l)=>{let u=new Lc;u.setWithCredentials(!0),u.listenOnce(Vc.COMPLETE,(()=>{try{switch(u.getLastErrorCode()){case fr.NO_ERROR:let y=u.getResponseJson();U(ke,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(y)),c(y);break;case fr.TIMEOUT:U(ke,`RPC '${e}' ${o} timed out`),l(new B(D.DEADLINE_EXCEEDED,"Request time out"));break;case fr.HTTP_ERROR:let m=u.getStatus();if(U(ke,`RPC '${e}' ${o} failed with status:`,m,"response text:",u.getResponseText()),m>0){let v=u.getResponseJson();Array.isArray(v)&&(v=v[0]);let w=v?.error;if(w&&w.status&&w.message){let A=(function(k){let O=k.toLowerCase().replace(/_/g,"-");return Object.values(D).indexOf(O)>=0?O:D.UNKNOWN})(w.status);l(new B(A,w.message))}else l(new B(D.UNKNOWN,"Server responded with status "+u.getStatus()))}else l(new B(D.UNAVAILABLE,"Connection failed."));break;default:G(9055,{c_:e,streamId:o,l_:u.getLastErrorCode(),h_:u.getLastError()})}}finally{U(ke,`RPC '${e}' ${o} completed.`)}}));let h=JSON.stringify(r);U(ke,`RPC '${e}' ${o} sending request:`,r),u.send(t,"POST",h,s,15)}))}P_(e,t,s){let r=Zl(),i=[this.$o,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Bc(),c=Fc(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},u=this.longPollingOptions.timeoutSeconds;u!==void 0&&(l.longPollingTimeout=Math.round(1e3*u)),this.useFetchStreams&&(l.useFetchStreams=!0),this.zo(l.initMessageHeaders,t,s),l.encodeInitMessageHeaders=!0;let h=i.join("");U(ke,`Creating RPC '${e}' stream ${r}: ${h}`,l);let y=o.createWebChannel(h,l);this.T_(y);let m=!1,v=!1,w=new tu({Ho:T=>{v?U(ke,`Not sending because RPC '${e}' stream ${r} is closed:`,T):(m||(U(ke,`Opening RPC '${e}' stream ${r} transport.`),y.open(),m=!0),U(ke,`RPC '${e}' stream ${r} sending:`,T),y.send(T))},Yo:()=>y.close()}),A=(T,k,O)=>{T.listen(k,(V=>{try{O(V)}catch(F){setTimeout((()=>{throw F}),0)}}))};return A(y,zn.EventType.OPEN,(()=>{v||(U(ke,`RPC '${e}' stream ${r} transport opened.`),w.s_())})),A(y,zn.EventType.CLOSE,(()=>{v||(v=!0,U(ke,`RPC '${e}' stream ${r} transport closed`),w.__(),this.I_(y))})),A(y,zn.EventType.ERROR,(T=>{v||(v=!0,Ft(ke,`RPC '${e}' stream ${r} transport errored. Name:`,T.name,"Message:",T.message),w.__(new B(D.UNAVAILABLE,"The operation could not be completed")))})),A(y,zn.EventType.MESSAGE,(T=>{var k;if(!v){let O=T.data[0];re(!!O,16349);let V=O,F=V?.error||((k=V[0])===null||k===void 0?void 0:k.error);if(F){U(ke,`RPC '${e}' stream ${r} received error:`,F);let K=F.status,W=(function(E){let x=pe[E];if(x!==void 0)return rg(x)})(K),S=F.message;W===void 0&&(W=D.INTERNAL,S="Unknown error status: "+K+" with message "+F.message),v=!0,w.__(new B(W,S)),y.close()}else U(ke,`RPC '${e}' stream ${r} received:`,O),w.a_(O)}})),A(c,Mc.STAT_EVENT,(T=>{T.stat===no.PROXY?U(ke,`RPC '${e}' stream ${r} detected buffering proxy`):T.stat===no.NOPROXY&&U(ke,`RPC '${e}' stream ${r} detected no buffering proxy`)})),setTimeout((()=>{w.o_()}),0),w}terminate(){this.u_.forEach((e=>e.close())),this.u_=[]}T_(e){this.u_.push(e)}I_(e){this.u_=this.u_.filter((t=>t===e))}};function zc(){return typeof document<"u"?document:null}function Ko(n){return new Il(n,!0)}var Co=class{constructor(e,t,s=1e3,r=1.5,i=6e4){this.Fi=e,this.timerId=t,this.d_=s,this.E_=r,this.A_=i,this.R_=0,this.V_=null,this.m_=Date.now(),this.reset()}reset(){this.R_=0}f_(){this.R_=this.A_}g_(e){this.cancel();let t=Math.floor(this.R_+this.p_()),s=Math.max(0,Date.now()-this.m_),r=Math.max(0,t-s);r>0&&U("ExponentialBackoff",`Backing off for ${r} ms (base delay: ${this.R_} ms, delay with jitter: ${t} ms, last attempt: ${s} ms ago)`),this.V_=this.Fi.enqueueAfterDelay(this.timerId,r,(()=>(this.m_=Date.now(),e()))),this.R_*=this.E_,this.R_<this.d_&&(this.R_=this.d_),this.R_>this.A_&&(this.R_=this.A_)}y_(){this.V_!==null&&(this.V_.skipDelay(),this.V_=null)}cancel(){this.V_!==null&&(this.V_.cancel(),this.V_=null)}p_(){return(Math.random()-.5)*this.R_}};var Xp="PersistentStream",Ro=class{constructor(e,t,s,r,i,o,c,l){this.Fi=e,this.w_=s,this.S_=r,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=c,this.listener=l,this.state=0,this.b_=0,this.D_=null,this.v_=null,this.stream=null,this.C_=0,this.F_=new Co(e,t)}M_(){return this.state===1||this.state===5||this.x_()}x_(){return this.state===2||this.state===3}start(){this.C_=0,this.state!==4?this.auth():this.O_()}async stop(){this.M_()&&await this.close(0)}N_(){this.state=0,this.F_.reset()}B_(){this.x_()&&this.D_===null&&(this.D_=this.Fi.enqueueAfterDelay(this.w_,6e4,(()=>this.L_())))}k_(e){this.q_(),this.stream.send(e)}async L_(){if(this.x_())return this.close(0)}q_(){this.D_&&(this.D_.cancel(),this.D_=null)}Q_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,t){this.q_(),this.Q_(),this.F_.cancel(),this.b_++,e!==4?this.F_.reset():t&&t.code===D.RESOURCE_EXHAUSTED?(vt(t.toString()),vt("Using maximum backoff delay to prevent overloading the backend."),this.F_.f_()):t&&t.code===D.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.U_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.n_(t)}U_(){}auth(){this.state=1;let e=this.K_(this.b_),t=this.b_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then((([s,r])=>{this.b_===t&&this.W_(s,r)}),(s=>{e((()=>{let r=new B(D.UNKNOWN,"Fetching auth token failed: "+s.message);return this.G_(r)}))}))}W_(e,t){let s=this.K_(this.b_);this.stream=this.z_(e,t),this.stream.Zo((()=>{s((()=>this.listener.Zo()))})),this.stream.e_((()=>{s((()=>(this.state=2,this.v_=this.Fi.enqueueAfterDelay(this.S_,1e4,(()=>(this.x_()&&(this.state=3),Promise.resolve()))),this.listener.e_())))})),this.stream.n_((r=>{s((()=>this.G_(r)))})),this.stream.onMessage((r=>{s((()=>++this.C_==1?this.j_(r):this.onNext(r)))}))}O_(){this.state=5,this.F_.g_((async()=>{this.state=0,this.start()}))}G_(e){return U(Xp,`close with error: ${e}`),this.stream=null,this.close(4,e)}K_(e){return t=>{this.Fi.enqueueAndForget((()=>this.b_===e?t():(U(Xp,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve())))}}},su=class extends Ro{constructor(e,t,s,r,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,s,r,o),this.serializer=i}z_(e,t){return this.connection.P_("Listen",e,t)}j_(e){return this.onNext(e)}onNext(e){this.F_.reset();let t=qE(this.serializer,e),s=(function(i){if(!("targetChange"in i))return J.min();let o=i.targetChange;return o.targetIds&&o.targetIds.length?J.min():o.readTime?it(o.readTime):J.min()})(e);return this.listener.J_(t,s)}H_(e){let t={};t.database=xl(this.serializer),t.addTarget=(function(i,o){let c,l=o.target;if(c=hl(l)?{documents:GE(i,l)}:{query:KE(i,l).Vt},c.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){c.resumeToken=ig(i,o.resumeToken);let u=Tl(i,o.expectedCount);u!==null&&(c.expectedCount=u)}else if(o.snapshotVersion.compareTo(J.min())>0){c.readTime=Eo(i,o.snapshotVersion.toTimestamp());let u=Tl(i,o.expectedCount);u!==null&&(c.expectedCount=u)}return c})(this.serializer,e);let s=JE(this.serializer,e);s&&(t.labels=s),this.k_(t)}Y_(e){let t={};t.database=xl(this.serializer),t.removeTarget=e,this.k_(t)}},ru=class extends Ro{constructor(e,t,s,r,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,s,r,o),this.serializer=i}get Z_(){return this.C_>0}start(){this.lastStreamToken=void 0,super.start()}U_(){this.Z_&&this.X_([])}z_(e,t){return this.connection.P_("Write",e,t)}j_(e){return re(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,re(!e.writeResults||e.writeResults.length===0,55816),this.listener.ea()}onNext(e){re(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.F_.reset();let t=WE(e.writeResults,e.commitTime),s=it(e.commitTime);return this.listener.ta(s,t)}na(){let e={};e.database=xl(this.serializer),this.k_(e)}X_(e){let t={streamToken:this.lastStreamToken,writes:e.map((s=>HE(this.serializer,s)))};this.k_(t)}};var iu=class{},ou=class extends iu{constructor(e,t,s,r){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=s,this.serializer=r,this.ra=!1}ia(){if(this.ra)throw new B(D.FAILED_PRECONDITION,"The client has already been terminated.")}Wo(e,t,s,r){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([i,o])=>this.connection.Wo(e,Al(t,s),r,i,o))).catch((i=>{throw i.name==="FirebaseError"?(i.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new B(D.UNKNOWN,i.toString())}))}Jo(e,t,s,r,i){return this.ia(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then((([o,c])=>this.connection.Jo(e,Al(t,s),r,o,c,i))).catch((o=>{throw o.name==="FirebaseError"?(o.code===D.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new B(D.UNKNOWN,o.toString())}))}terminate(){this.ra=!0,this.connection.terminate()}},au=class{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.sa=0,this.oa=null,this._a=!0}aa(){this.sa===0&&(this.ua("Unknown"),this.oa=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,(()=>(this.oa=null,this.ca("Backend didn't respond within 10 seconds."),this.ua("Offline"),Promise.resolve()))))}la(e){this.state==="Online"?this.ua("Unknown"):(this.sa++,this.sa>=1&&(this.ha(),this.ca(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ua("Offline")))}set(e){this.ha(),this.sa=0,e==="Online"&&(this._a=!1),this.ua(e)}ua(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}ca(e){let t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this._a?(vt(t),this._a=!1):U("OnlineStateTracker",t)}ha(){this.oa!==null&&(this.oa.cancel(),this.oa=null)}};var In="RemoteStore",cu=class{constructor(e,t,s,r,i){this.localStore=e,this.datastore=t,this.asyncQueue=s,this.remoteSyncer={},this.Pa=[],this.Ta=new Map,this.Ia=new Set,this.da=[],this.Ea=i,this.Ea.xo((o=>{s.enqueueAndForget((async()=>{Tn(this)&&(U(In,"Restarting streams for network reachability change."),await(async function(l){let u=Q(l);u.Ia.add(4),await Dr(u),u.Aa.set("Unknown"),u.Ia.delete(4),await Qo(u)})(this))}))})),this.Aa=new au(s,r)}};async function Qo(n){if(Tn(n))for(let e of n.da)await e(!0)}async function Dr(n){for(let e of n.da)await e(!1)}function mg(n,e){let t=Q(n);t.Ta.has(e.targetId)||(t.Ta.set(e.targetId,e),Hu(t)?qu(t):ys(t).x_()&&zu(t,e))}function ju(n,e){let t=Q(n),s=ys(t);t.Ta.delete(e),s.x_()&&gg(t,e),t.Ta.size===0&&(s.x_()?s.B_():Tn(t)&&t.Aa.set("Unknown"))}function zu(n,e){if(n.Ra.$e(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(J.min())>0){let t=n.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(t)}ys(n).H_(e)}function gg(n,e){n.Ra.$e(e),ys(n).Y_(e)}function qu(n){n.Ra=new El({getRemoteKeysForTarget:e=>n.remoteSyncer.getRemoteKeysForTarget(e),Et:e=>n.Ta.get(e)||null,lt:()=>n.datastore.serializer.databaseId}),ys(n).start(),n.Aa.aa()}function Hu(n){return Tn(n)&&!ys(n).M_()&&n.Ta.size>0}function Tn(n){return Q(n).Ia.size===0}function yg(n){n.Ra=void 0}async function fI(n){n.Aa.set("Online")}async function pI(n){n.Ta.forEach(((e,t)=>{zu(n,e)}))}async function mI(n,e){yg(n),Hu(n)?(n.Aa.la(e),qu(n)):n.Aa.set("Unknown")}async function gI(n,e,t){if(n.Aa.set("Online"),e instanceof bo&&e.state===2&&e.cause)try{await(async function(r,i){let o=i.cause;for(let c of i.targetIds)r.Ta.has(c)&&(await r.remoteSyncer.rejectListen(c,o),r.Ta.delete(c),r.Ra.removeTarget(c))})(n,e)}catch(s){U(In,"Failed to remove targets %s: %s ",e.targetIds.join(","),s),await ko(n,s)}else if(e instanceof Qn?n.Ra.Ye(e):e instanceof vo?n.Ra.it(e):n.Ra.et(e),!t.isEqual(J.min()))try{let s=await pg(n.localStore);t.compareTo(s)>=0&&await(function(i,o){let c=i.Ra.Pt(o);return c.targetChanges.forEach(((l,u)=>{if(l.resumeToken.approximateByteSize()>0){let h=i.Ta.get(u);h&&i.Ta.set(u,h.withResumeToken(l.resumeToken,o))}})),c.targetMismatches.forEach(((l,u)=>{let h=i.Ta.get(l);if(!h)return;i.Ta.set(l,h.withResumeToken(Pe.EMPTY_BYTE_STRING,h.snapshotVersion)),gg(i,l);let y=new Sr(h.target,l,u,h.sequenceNumber);zu(i,y)})),i.remoteSyncer.applyRemoteEvent(c)})(n,t)}catch(s){U(In,"Failed to raise snapshot:",s),await ko(n,s)}}async function ko(n,e,t){if(!gs(e))throw e;n.Ia.add(1),await Dr(n),n.Aa.set("Offline"),t||(t=()=>pg(n.localStore)),n.asyncQueue.enqueueRetryable((async()=>{U(In,"Retrying IndexedDB access"),await t(),n.Ia.delete(1),await Qo(n)}))}function _g(n,e){return e().catch((t=>ko(n,t,e)))}async function Jo(n){let e=Q(n),t=Ut(e),s=e.Pa.length>0?e.Pa[e.Pa.length-1].batchId:Pu;for(;yI(e);)try{let r=await lI(e.localStore,s);if(r===null){e.Pa.length===0&&t.B_();break}s=r.batchId,_I(e,r)}catch(r){await ko(e,r)}vg(e)&&bg(e)}function yI(n){return Tn(n)&&n.Pa.length<10}function _I(n,e){n.Pa.push(e);let t=Ut(n);t.x_()&&t.Z_&&t.X_(e.mutations)}function vg(n){return Tn(n)&&!Ut(n).M_()&&n.Pa.length>0}function bg(n){Ut(n).start()}async function vI(n){Ut(n).na()}async function bI(n){let e=Ut(n);for(let t of n.Pa)e.X_(t.mutations)}async function wI(n,e,t){let s=n.Pa.shift(),r=_l.from(s,e,t);await _g(n,(()=>n.remoteSyncer.applySuccessfulWrite(r))),await Jo(n)}async function EI(n,e){e&&Ut(n).Z_&&await(async function(s,r){if((function(o){return VE(o)&&o!==D.ABORTED})(r.code)){let i=s.Pa.shift();Ut(s).N_(),await _g(s,(()=>s.remoteSyncer.rejectFailedWrite(i.batchId,r))),await Jo(s)}})(n,e),vg(n)&&bg(n)}async function Zp(n,e){let t=Q(n);t.asyncQueue.verifyOperationInProgress(),U(In,"RemoteStore received new credentials");let s=Tn(t);t.Ia.add(3),await Dr(t),s&&t.Aa.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.Ia.delete(3),await Qo(t)}async function II(n,e){let t=Q(n);e?(t.Ia.delete(2),await Qo(t)):e||(t.Ia.add(2),await Dr(t),t.Aa.set("Unknown"))}function ys(n){return n.Va||(n.Va=(function(t,s,r){let i=Q(t);return i.ia(),new su(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:fI.bind(null,n),e_:pI.bind(null,n),n_:mI.bind(null,n),J_:gI.bind(null,n)}),n.da.push((async e=>{e?(n.Va.N_(),Hu(n)?qu(n):n.Aa.set("Unknown")):(await n.Va.stop(),yg(n))}))),n.Va}function Ut(n){return n.ma||(n.ma=(function(t,s,r){let i=Q(t);return i.ia(),new ru(s,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,r)})(n.datastore,n.asyncQueue,{Zo:()=>Promise.resolve(),e_:vI.bind(null,n),n_:EI.bind(null,n),ea:bI.bind(null,n),ta:wI.bind(null,n)}),n.da.push((async e=>{e?(n.ma.N_(),await Jo(n)):(await n.ma.stop(),n.Pa.length>0&&(U(In,`Stopping write stream with ${n.Pa.length} pending writes`),n.Pa=[]))}))),n.ma}var lu=class n{constructor(e,t,s,r,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=s,this.op=r,this.removalCallback=i,this.deferred=new yt,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch((o=>{}))}get promise(){return this.deferred.promise}static createAndSchedule(e,t,s,r,i){let o=Date.now()+s,c=new n(e,t,o,r,i);return c.start(s),c}start(e){this.timerHandle=setTimeout((()=>this.handleDelayElapsed()),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new B(D.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget((()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then((e=>this.deferred.resolve(e)))):Promise.resolve()))}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}};function Wu(n,e){if(vt("AsyncQueue",`${e}: ${n}`),gs(n))return new B(D.UNAVAILABLE,`${e}: ${n}`);throw n}var Po=class n{static emptySet(e){return new n(e.comparator)}constructor(e){this.comparator=e?(t,s)=>e(t,s)||H.comparator(t.key,s.key):(t,s)=>H.comparator(t.key,s.key),this.keyedMap=pr(),this.sortedSet=new fe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){let t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal(((t,s)=>(e(t),!1)))}add(e){let t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){let t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof n)||this.size!==e.size)return!1;let t=this.sortedSet.getIterator(),s=e.sortedSet.getIterator();for(;t.hasNext();){let r=t.getNext().key,i=s.getNext().key;if(!r.isEqual(i))return!1}return!0}toString(){let e=[];return this.forEach((t=>{e.push(t.toString())})),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){let s=new n;return s.comparator=this.comparator,s.keyedMap=e,s.sortedSet=t,s}};var No=class{constructor(){this.fa=new fe(H.comparator)}track(e){let t=e.doc.key,s=this.fa.get(t);s?e.type!==0&&s.type===3?this.fa=this.fa.insert(t,e):e.type===3&&s.type!==1?this.fa=this.fa.insert(t,{type:s.type,doc:e.doc}):e.type===2&&s.type===2?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):e.type===2&&s.type===0?this.fa=this.fa.insert(t,{type:0,doc:e.doc}):e.type===1&&s.type===0?this.fa=this.fa.remove(t):e.type===1&&s.type===2?this.fa=this.fa.insert(t,{type:1,doc:s.doc}):e.type===0&&s.type===1?this.fa=this.fa.insert(t,{type:2,doc:e.doc}):G(63341,{At:e,ga:s}):this.fa=this.fa.insert(t,e)}pa(){let e=[];return this.fa.inorderTraversal(((t,s)=>{e.push(s)})),e}},ls=class n{constructor(e,t,s,r,i,o,c,l,u){this.query=e,this.docs=t,this.oldDocs=s,this.docChanges=r,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=c,this.excludesMetadataChanges=l,this.hasCachedResults=u}static fromInitialDocuments(e,t,s,r,i){let o=[];return t.forEach((c=>{o.push({type:0,doc:c})})),new n(e,t,Po.emptySet(t),o,s,r,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Wo(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;let t=this.docChanges,s=e.docChanges;if(t.length!==s.length)return!1;for(let r=0;r<t.length;r++)if(t[r].type!==s[r].type||!t[r].doc.isEqual(s[r].doc))return!1;return!0}};var uu=class{constructor(){this.ya=void 0,this.wa=[]}Sa(){return this.wa.some((e=>e.ba()))}},du=class{constructor(){this.queries=em(),this.onlineState="Unknown",this.Da=new Set}terminate(){(function(t,s){let r=Q(t),i=r.queries;r.queries=em(),i.forEach(((o,c)=>{for(let l of c.wa)l.onError(s)}))})(this,new B(D.ABORTED,"Firestore shutting down"))}};function em(){return new Et((n=>Wm(n)),Wo)}async function TI(n,e){let t=Q(n),s=3,r=e.query,i=t.queries.get(r);i?!i.Sa()&&e.ba()&&(s=2):(i=new uu,s=e.ba()?0:1);try{switch(s){case 0:i.ya=await t.onListen(r,!0);break;case 1:i.ya=await t.onListen(r,!1);break;case 2:await t.onFirstRemoteStoreListen(r)}}catch(o){let c=Wu(o,`Initialization of query '${Hn(e.query)}' failed`);return void e.onError(c)}t.queries.set(r,i),i.wa.push(e),e.va(t.onlineState),i.ya&&e.Ca(i.ya)&&Gu(t)}async function AI(n,e){let t=Q(n),s=e.query,r=3,i=t.queries.get(s);if(i){let o=i.wa.indexOf(e);o>=0&&(i.wa.splice(o,1),i.wa.length===0?r=e.ba()?0:1:!i.Sa()&&e.ba()&&(r=2))}switch(r){case 0:return t.queries.delete(s),t.onUnlisten(s,!0);case 1:return t.queries.delete(s),t.onUnlisten(s,!1);case 2:return t.onLastRemoteStoreUnlisten(s);default:return}}function SI(n,e){let t=Q(n),s=!1;for(let r of e){let i=r.query,o=t.queries.get(i);if(o){for(let c of o.wa)c.Ca(r)&&(s=!0);o.ya=r}}s&&Gu(t)}function xI(n,e,t){let s=Q(n),r=s.queries.get(e);if(r)for(let i of r.wa)i.onError(t);s.queries.delete(e)}function Gu(n){n.Da.forEach((e=>{e.next()}))}var hu,tm;(tm=hu||(hu={})).Fa="default",tm.Cache="cache";var fu=class{constructor(e,t,s){this.query=e,this.Ma=t,this.xa=!1,this.Oa=null,this.onlineState="Unknown",this.options=s||{}}Ca(e){if(!this.options.includeMetadataChanges){let s=[];for(let r of e.docChanges)r.type!==3&&s.push(r);e=new ls(e.query,e.docs,e.oldDocs,s,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.xa?this.Na(e)&&(this.Ma.next(e),t=!0):this.Ba(e,this.onlineState)&&(this.La(e),t=!0),this.Oa=e,t}onError(e){this.Ma.error(e)}va(e){this.onlineState=e;let t=!1;return this.Oa&&!this.xa&&this.Ba(this.Oa,e)&&(this.La(this.Oa),t=!0),t}Ba(e,t){if(!e.fromCache||!this.ba())return!0;let s=t!=="Offline";return(!this.options.ka||!s)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}Na(e){if(e.docChanges.length>0)return!0;let t=this.Oa&&this.Oa.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}La(e){e=ls.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.xa=!0,this.Ma.next(e)}ba(){return this.options.source!==hu.Cache}};var Do=class{constructor(e){this.key=e}},Oo=class{constructor(e){this.key=e}},pu=class{constructor(e,t){this.query=e,this.Ha=t,this.Ya=null,this.hasCachedResults=!1,this.current=!1,this.Za=ee(),this.mutatedKeys=ee(),this.Xa=Gm(e),this.eu=new Po(this.Xa)}get tu(){return this.Ha}nu(e,t){let s=t?t.ru:new No,r=t?t.eu:this.eu,i=t?t.mutatedKeys:this.mutatedKeys,o=r,c=!1,l=this.query.limitType==="F"&&r.size===this.query.limit?r.last():null,u=this.query.limitType==="L"&&r.size===this.query.limit?r.first():null;if(e.inorderTraversal(((h,y)=>{let m=r.get(h),v=Go(this.query,y)?y:null,w=!!m&&this.mutatedKeys.has(m.key),A=!!v&&(v.hasLocalMutations||this.mutatedKeys.has(v.key)&&v.hasCommittedMutations),T=!1;m&&v?m.data.isEqual(v.data)?w!==A&&(s.track({type:3,doc:v}),T=!0):this.iu(m,v)||(s.track({type:2,doc:v}),T=!0,(l&&this.Xa(v,l)>0||u&&this.Xa(v,u)<0)&&(c=!0)):!m&&v?(s.track({type:0,doc:v}),T=!0):m&&!v&&(s.track({type:1,doc:m}),T=!0,(l||u)&&(c=!0)),T&&(v?(o=o.add(v),i=A?i.add(h):i.delete(h)):(o=o.delete(h),i=i.delete(h)))})),this.query.limit!==null)for(;o.size>this.query.limit;){let h=this.query.limitType==="F"?o.last():o.first();o=o.delete(h.key),i=i.delete(h.key),s.track({type:1,doc:h})}return{eu:o,ru:s,Ds:c,mutatedKeys:i}}iu(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,s,r){let i=this.eu;this.eu=e.eu,this.mutatedKeys=e.mutatedKeys;let o=e.ru.pa();o.sort(((h,y)=>(function(v,w){let A=T=>{switch(T){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return G(20277,{At:T})}};return A(v)-A(w)})(h.type,y.type)||this.Xa(h.doc,y.doc))),this.su(s),r=r!=null&&r;let c=t&&!r?this.ou():[],l=this.Za.size===0&&this.current&&!r?1:0,u=l!==this.Ya;return this.Ya=l,o.length!==0||u?{snapshot:new ls(this.query,e.eu,i,o,e.mutatedKeys,l===0,u,!1,!!s&&s.resumeToken.approximateByteSize()>0),_u:c}:{_u:c}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({eu:this.eu,ru:new No,mutatedKeys:this.mutatedKeys,Ds:!1},!1)):{_u:[]}}au(e){return!this.Ha.has(e)&&!!this.eu.has(e)&&!this.eu.get(e).hasLocalMutations}su(e){e&&(e.addedDocuments.forEach((t=>this.Ha=this.Ha.add(t))),e.modifiedDocuments.forEach((t=>{})),e.removedDocuments.forEach((t=>this.Ha=this.Ha.delete(t))),this.current=e.current)}ou(){if(!this.current)return[];let e=this.Za;this.Za=ee(),this.eu.forEach((s=>{this.au(s.key)&&(this.Za=this.Za.add(s.key))}));let t=[];return e.forEach((s=>{this.Za.has(s)||t.push(new Oo(s))})),this.Za.forEach((s=>{e.has(s)||t.push(new Do(s))})),t}uu(e){this.Ha=e.qs,this.Za=ee();let t=this.nu(e.documents);return this.applyChanges(t,!0)}cu(){return ls.fromInitialDocuments(this.query,this.eu,this.mutatedKeys,this.Ya===0,this.hasCachedResults)}},Ku="SyncEngine",mu=class{constructor(e,t,s){this.query=e,this.targetId=t,this.view=s}},gu=class{constructor(e){this.key=e,this.lu=!1}},yu=class{constructor(e,t,s,r,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=s,this.sharedClientState=r,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.hu={},this.Pu=new Et((c=>Wm(c)),Wo),this.Tu=new Map,this.Iu=new Set,this.du=new fe(H.comparator),this.Eu=new Map,this.Au=new Cr,this.Ru={},this.Vu=new Map,this.mu=xr.ur(),this.onlineState="Unknown",this.fu=void 0}get isPrimaryClient(){return this.fu===!0}};async function CI(n,e,t=!0){let s=Sg(n),r,i=s.Pu.get(e);return i?(s.sharedClientState.addLocalQueryTarget(i.targetId),r=i.view.cu()):r=await wg(s,e,t,!0),r}async function RI(n,e){let t=Sg(n);await wg(t,e,!0,!1)}async function wg(n,e,t,s){let r=await uI(n.localStore,rt(e)),i=r.targetId,o=n.sharedClientState.addLocalQueryTarget(i,t),c;return s&&(c=await kI(n,e,i,o==="current",r.resumeToken)),n.isPrimaryClient&&t&&mg(n.remoteStore,r),c}async function kI(n,e,t,s,r){n.gu=(y,m,v)=>(async function(A,T,k,O){let V=T.view.nu(k);V.Ds&&(V=await Jp(A.localStore,T.query,!1).then((({documents:S})=>T.view.nu(S,V))));let F=O&&O.targetChanges.get(T.targetId),K=O&&O.targetMismatches.get(T.targetId)!=null,W=T.view.applyChanges(V,A.isPrimaryClient,F,K);return sm(A,T.targetId,W._u),W.snapshot})(n,y,m,v);let i=await Jp(n.localStore,e,!0),o=new pu(e,i.qs),c=o.nu(i.documents),l=Ar.createSynthesizedTargetChangeForCurrentChange(t,s&&n.onlineState!=="Offline",r),u=o.applyChanges(c,n.isPrimaryClient,l);sm(n,t,u._u);let h=new mu(e,t,o);return n.Pu.set(e,h),n.Tu.has(t)?n.Tu.get(t).push(e):n.Tu.set(t,[e]),u.snapshot}async function PI(n,e,t){let s=Q(n),r=s.Pu.get(e),i=s.Tu.get(r.targetId);if(i.length>1)return s.Tu.set(r.targetId,i.filter((o=>!Wo(o,e)))),void s.Pu.delete(e);s.isPrimaryClient?(s.sharedClientState.removeLocalQueryTarget(r.targetId),s.sharedClientState.isActiveQueryTarget(r.targetId)||await Jl(s.localStore,r.targetId,!1).then((()=>{s.sharedClientState.clearQueryState(r.targetId),t&&ju(s.remoteStore,r.targetId),_u(s,r.targetId)})).catch(ms)):(_u(s,r.targetId),await Jl(s.localStore,r.targetId,!0))}async function NI(n,e){let t=Q(n),s=t.Pu.get(e),r=t.Tu.get(s.targetId);t.isPrimaryClient&&r.length===1&&(t.sharedClientState.removeLocalQueryTarget(s.targetId),ju(t.remoteStore,s.targetId))}async function DI(n,e,t){let s=BI(n);try{let r=await(function(o,c){let l=Q(o),u=_e.now(),h=c.reduce(((v,w)=>v.add(w.key)),ee()),y,m;return l.persistence.runTransaction("Locally write mutations","readwrite",(v=>{let w=It(),A=ee();return l.Os.getEntries(v,h).next((T=>{w=T,w.forEach(((k,O)=>{O.isValidDocument()||(A=A.add(k))}))})).next((()=>l.localDocuments.getOverlayedDocuments(v,w))).next((T=>{y=T;let k=[];for(let O of c){let V=LE(O,y.get(O.key).overlayedDocument);V!=null&&k.push(new at(O.key,V,Fm(V.value.mapValue),_t.exists(!0)))}return l.mutationQueue.addMutationBatch(v,u,k,c)})).next((T=>{m=T;let k=T.applyToLocalDocumentSet(y,A);return l.documentOverlayCache.saveOverlays(v,T.batchId,k)}))})).then((()=>({batchId:m.batchId,changes:Qm(y)})))})(s.localStore,e);s.sharedClientState.addPendingMutation(r.batchId),(function(o,c,l){let u=o.Ru[o.currentUser.toKey()];u||(u=new fe(X)),u=u.insert(c,l),o.Ru[o.currentUser.toKey()]=u})(s,r.batchId,t),await Or(s,r.changes),await Jo(s.remoteStore)}catch(r){let i=Wu(r,"Failed to persist write");t.reject(i)}}async function Eg(n,e){let t=Q(n);try{let s=await aI(t.localStore,e);e.targetChanges.forEach(((r,i)=>{let o=t.Eu.get(i);o&&(re(r.addedDocuments.size+r.modifiedDocuments.size+r.removedDocuments.size<=1,22616),r.addedDocuments.size>0?o.lu=!0:r.modifiedDocuments.size>0?re(o.lu,14607):r.removedDocuments.size>0&&(re(o.lu,42227),o.lu=!1))})),await Or(t,s,e)}catch(s){await ms(s)}}function nm(n,e,t){let s=Q(n);if(s.isPrimaryClient&&t===0||!s.isPrimaryClient&&t===1){let r=[];s.Pu.forEach(((i,o)=>{let c=o.view.va(e);c.snapshot&&r.push(c.snapshot)})),(function(o,c){let l=Q(o);l.onlineState=c;let u=!1;l.queries.forEach(((h,y)=>{for(let m of y.wa)m.va(c)&&(u=!0)})),u&&Gu(l)})(s.eventManager,e),r.length&&s.hu.J_(r),s.onlineState=e,s.isPrimaryClient&&s.sharedClientState.setOnlineState(e)}}async function OI(n,e,t){let s=Q(n);s.sharedClientState.updateQueryState(e,"rejected",t);let r=s.Eu.get(e),i=r&&r.key;if(i){let o=new fe(H.comparator);o=o.insert(i,Je.newNoDocument(i,J.min()));let c=ee().add(i),l=new _o(J.min(),new Map,new fe(X),o,c);await Eg(s,l),s.du=s.du.remove(i),s.Eu.delete(e),Qu(s)}else await Jl(s.localStore,e,!1).then((()=>_u(s,e,t))).catch(ms)}async function $I(n,e){let t=Q(n),s=e.batch.batchId;try{let r=await oI(t.localStore,e);Tg(t,s,null),Ig(t,s),t.sharedClientState.updateMutationState(s,"acknowledged"),await Or(t,r)}catch(r){await ms(r)}}async function LI(n,e,t){let s=Q(n);try{let r=await(function(o,c){let l=Q(o);return l.persistence.runTransaction("Reject batch","readwrite-primary",(u=>{let h;return l.mutationQueue.lookupMutationBatch(u,c).next((y=>(re(y!==null,37113),h=y.keys(),l.mutationQueue.removeMutationBatch(u,y)))).next((()=>l.mutationQueue.performConsistencyCheck(u))).next((()=>l.documentOverlayCache.removeOverlaysForBatchId(u,h,c))).next((()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(u,h))).next((()=>l.localDocuments.getDocuments(u,h)))}))})(s.localStore,e);Tg(s,e,t),Ig(s,e),s.sharedClientState.updateMutationState(e,"rejected",t),await Or(s,r)}catch(r){await ms(r)}}function Ig(n,e){(n.Vu.get(e)||[]).forEach((t=>{t.resolve()})),n.Vu.delete(e)}function Tg(n,e,t){let s=Q(n),r=s.Ru[s.currentUser.toKey()];if(r){let i=r.get(e);i&&(t?i.reject(t):i.resolve(),r=r.remove(e)),s.Ru[s.currentUser.toKey()]=r}}function _u(n,e,t=null){n.sharedClientState.removeLocalQueryTarget(e);for(let s of n.Tu.get(e))n.Pu.delete(s),t&&n.hu.pu(s,t);n.Tu.delete(e),n.isPrimaryClient&&n.Au.zr(e).forEach((s=>{n.Au.containsKey(s)||Ag(n,s)}))}function Ag(n,e){n.Iu.delete(e.path.canonicalString());let t=n.du.get(e);t!==null&&(ju(n.remoteStore,t),n.du=n.du.remove(e),n.Eu.delete(t),Qu(n))}function sm(n,e,t){for(let s of t)s instanceof Do?(n.Au.addReference(s.key,e),VI(n,s)):s instanceof Oo?(U(Ku,"Document no longer in limbo: "+s.key),n.Au.removeReference(s.key,e),n.Au.containsKey(s.key)||Ag(n,s.key)):G(19791,{yu:s})}function VI(n,e){let t=e.key,s=t.path.canonicalString();n.du.get(t)||n.Iu.has(s)||(U(Ku,"New document in limbo: "+t),n.Iu.add(s),Qu(n))}function Qu(n){for(;n.Iu.size>0&&n.du.size<n.maxConcurrentLimboResolutions;){let e=n.Iu.values().next().value;n.Iu.delete(e);let t=new H(ue.fromString(e)),s=n.mu.next();n.Eu.set(s,new gu(t)),n.du=n.du.insert(t,s),mg(n.remoteStore,new Sr(rt(Mu(t.path)),s,"TargetPurposeLimboResolution",Zn.ue))}}async function Or(n,e,t){let s=Q(n),r=[],i=[],o=[];s.Pu.isEmpty()||(s.Pu.forEach(((c,l)=>{o.push(s.gu(l,e,t).then((u=>{var h;if((u||t)&&s.isPrimaryClient){let y=u?!u.fromCache:(h=t?.targetChanges.get(l.targetId))===null||h===void 0?void 0:h.current;s.sharedClientState.updateQueryState(l.targetId,y?"current":"not-current")}if(u){r.push(u);let y=Wl.Es(l.targetId,u);i.push(y)}})))})),await Promise.all(o),s.hu.J_(r),await(async function(l,u){let h=Q(l);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",(y=>$.forEach(u,(m=>$.forEach(m.Is,(v=>h.persistence.referenceDelegate.addReference(y,m.targetId,v))).next((()=>$.forEach(m.ds,(v=>h.persistence.referenceDelegate.removeReference(y,m.targetId,v)))))))))}catch(y){if(!gs(y))throw y;U(Uu,"Failed to update sequence numbers: "+y)}for(let y of u){let m=y.targetId;if(!y.fromCache){let v=h.Fs.get(m),w=v.snapshotVersion,A=v.withLastLimboFreeSnapshotVersion(w);h.Fs=h.Fs.insert(m,A)}}})(s.localStore,i))}async function MI(n,e){let t=Q(n);if(!t.currentUser.isEqual(e)){U(Ku,"User change. New user:",e.toKey());let s=await fg(t.localStore,e);t.currentUser=e,(function(i,o){i.Vu.forEach((c=>{c.forEach((l=>{l.reject(new B(D.CANCELLED,o))}))})),i.Vu.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,s.removedBatchIds,s.addedBatchIds),await Or(t,s.Bs)}}function FI(n,e){let t=Q(n),s=t.Eu.get(e);if(s&&s.lu)return ee().add(s.key);{let r=ee(),i=t.Tu.get(e);if(!i)return r;for(let o of i){let c=t.Pu.get(o);r=r.unionWith(c.view.tu)}return r}}function Sg(n){let e=Q(n);return e.remoteStore.remoteSyncer.applyRemoteEvent=Eg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=FI.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=OI.bind(null,e),e.hu.J_=SI.bind(null,e.eventManager),e.hu.pu=xI.bind(null,e.eventManager),e}function BI(n){let e=Q(n);return e.remoteStore.remoteSyncer.applySuccessfulWrite=$I.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=LI.bind(null,e),e}var us=class{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Ko(e.databaseInfo.databaseId),this.sharedClientState=this.bu(e),this.persistence=this.Du(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Cu(e,this.localStore),this.indexBackfillerScheduler=this.Fu(e,this.localStore)}Cu(e,t){return null}Fu(e,t){return null}vu(e){return iI(this.persistence,new Kl,e.initialUser,this.serializer)}Du(e){return new To(Hl.Vi,this.serializer)}bu(e){return new Yl}async terminate(){var e,t;(e=this.gcScheduler)===null||e===void 0||e.stop(),(t=this.indexBackfillerScheduler)===null||t===void 0||t.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}};us.provider={build:()=>new us};var vu=class extends us{constructor(e){super(),this.cacheSizeBytes=e}Cu(e,t){re(this.persistence.referenceDelegate instanceof Ao,46915);let s=this.persistence.referenceDelegate.garbageCollector;return new Nl(s,e.asyncQueue,t)}Du(e){let t=this.cacheSizeBytes!==void 0?je.withCacheSize(this.cacheSizeBytes):je.DEFAULT;return new To((s=>Ao.Vi(s,t)),this.serializer)}};var Rr=class{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=s=>nm(this.syncEngine,s,1),this.remoteStore.remoteSyncer.handleCredentialChange=MI.bind(null,this.syncEngine),await II(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new du})()}createDatastore(e){let t=Ko(e.databaseInfo.databaseId),s=(function(i){return new nu(i)})(e.databaseInfo);return(function(i,o,c,l){return new ou(i,o,c,l)})(e.authCredentials,e.appCheckCredentials,s,t)}createRemoteStore(e){return(function(s,r,i,o,c){return new cu(s,r,i,o,c)})(this.localStore,this.datastore,e.asyncQueue,(t=>nm(this.syncEngine,t,0)),(function(){return xo.C()?new xo:new Xl})())}createSyncEngine(e,t){return(function(r,i,o,c,l,u,h){let y=new yu(r,i,o,c,l,u);return h&&(y.fu=!0),y})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){var e,t;await(async function(r){let i=Q(r);U(In,"RemoteStore shutting down."),i.Ia.add(5),await Dr(i),i.Ea.shutdown(),i.Aa.set("Unknown")})(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(t=this.eventManager)===null||t===void 0||t.terminate()}};Rr.provider={build:()=>new Rr};var bu=class{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.xu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.xu(this.observer.error,e):vt("Uncaught Error in snapshot listener:",e.toString()))}Ou(){this.muted=!0}xu(e,t){setTimeout((()=>{this.muted||e(t)}),0)}};var jt="FirestoreClient",wu=class{constructor(e,t,s,r,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=s,this.databaseInfo=r,this.user=be.UNAUTHENTICATED,this.clientId=vr.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(s,(async o=>{U(jt,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o})),this.appCheckCredentials.start(s,(o=>(U(jt,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user))))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();let e=new yt;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted((async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){let s=Wu(t,"Failed to shutdown persistence");e.reject(s)}})),e.promise}};async function qc(n,e){n.asyncQueue.verifyOperationInProgress(),U(jt,"Initializing OfflineComponentProvider");let t=n.configuration;await e.initialize(t);let s=t.initialUser;n.setCredentialChangeListener((async r=>{s.isEqual(r)||(await fg(e.localStore,r),s=r)})),e.persistence.setDatabaseDeletedListener((()=>{Ft("Terminating Firestore due to IndexedDb database deletion"),n.terminate().then((()=>{U("Terminating Firestore due to IndexedDb database deletion completed successfully")})).catch((r=>{Ft("Terminating Firestore due to IndexedDb database deletion failed",r)}))})),n._offlineComponents=e}async function rm(n,e){n.asyncQueue.verifyOperationInProgress();let t=await UI(n);U(jt,"Initializing OnlineComponentProvider"),await e.initialize(t,n.configuration),n.setCredentialChangeListener((s=>Zp(e.remoteStore,s))),n.setAppCheckTokenChangeListener(((s,r)=>Zp(e.remoteStore,r))),n._onlineComponents=e}async function UI(n){if(!n._offlineComponents)if(n._uninitializedComponentsProvider){U(jt,"Using user provided OfflineComponentProvider");try{await qc(n,n._uninitializedComponentsProvider._offline)}catch(e){let t=e;if(!(function(r){return r.name==="FirebaseError"?r.code===D.FAILED_PRECONDITION||r.code===D.UNIMPLEMENTED:!(typeof DOMException<"u"&&r instanceof DOMException)||r.code===22||r.code===20||r.code===11})(t))throw t;Ft("Error using user provided cache. Falling back to memory cache: "+t),await qc(n,new us)}}else U(jt,"Using default OfflineComponentProvider"),await qc(n,new vu(void 0));return n._offlineComponents}async function xg(n){return n._onlineComponents||(n._uninitializedComponentsProvider?(U(jt,"Using user provided OnlineComponentProvider"),await rm(n,n._uninitializedComponentsProvider._online)):(U(jt,"Using default OnlineComponentProvider"),await rm(n,new Rr))),n._onlineComponents}function jI(n){return xg(n).then((e=>e.syncEngine))}async function im(n){let e=await xg(n),t=e.eventManager;return t.onListen=CI.bind(null,e.syncEngine),t.onUnlisten=PI.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=RI.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=NI.bind(null,e.syncEngine),t}function Cg(n){let e={};return n.timeoutSeconds!==void 0&&(e.timeoutSeconds=n.timeoutSeconds),e}var om=new Map;var Rg="firestore.googleapis.com",am=!0,$o=class{constructor(e){var t,s;if(e.host===void 0){if(e.ssl!==void 0)throw new B(D.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Rg,this.ssl=am}else this.host=e.host,this.ssl=(t=e.ssl)!==null&&t!==void 0?t:am;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=hg;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<nI)throw new B(D.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}eE("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Cg((s=e.experimentalLongPollingOptions)!==null&&s!==void 0?s:{}),(function(i){if(i.timeoutSeconds!==void 0){if(isNaN(i.timeoutSeconds))throw new B(D.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (must not be NaN)`);if(i.timeoutSeconds<5)throw new B(D.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (minimum allowed value is 5)`);if(i.timeoutSeconds>30)throw new B(D.INVALID_ARGUMENT,`invalid long polling timeout: ${i.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(s,r){return s.timeoutSeconds===r.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}},ds=class{constructor(e,t,s,r){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=s,this._app=r,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new $o({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new B(D.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new B(D.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new $o(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(s){if(!s)return new Hc;switch(s.type){case"firstParty":return new Qc(s.sessionIndex||"0",s.iamToken||null,s.authTokenFactory||null);case"provider":return s.client;default:throw new B(D.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){let s=om.get(t);s&&(U("ComponentProvider","Removing Datastore"),om.delete(t),s.terminate())})(this),Promise.resolve()}};function zI(n,e,t,s={}){var r;n=Ot(n,ds);let i=Xi(e),o=n._getSettings(),c=Object.assign(Object.assign({},o),{emulatorOptions:n._getEmulatorOptions()}),l=`${e}:${t}`;i&&(hp(`https://${l}`),pp("Firestore",!0)),o.host!==Rg&&o.host!==l&&Ft("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");let u=Object.assign(Object.assign({},o),{host:l,ssl:i,emulatorOptions:s});if(!Oc(u,c)&&(n._setSettings(u),s.mockUserToken)){let h,y;if(typeof s.mockUserToken=="string")h=s.mockUserToken,y=be.MOCK_USER;else{h=fp(s.mockUserToken,(r=n._app)===null||r===void 0?void 0:r.options.projectId);let m=s.mockUserToken.sub||s.mockUserToken.user_id;if(!m)throw new B(D.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");y=new be(m)}n._authCredentials=new Wc(new lo(h,y))}}var hs=class n{constructor(e,t,s){this.converter=t,this._query=s,this.type="query",this.firestore=e}withConverter(e){return new n(this.firestore,e,this._query)}},Ie=class n{constructor(e,t,s){this.converter=t,this._key=s,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new $t(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new n(this.firestore,e,this._key)}toJSON(){return{type:n._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,s){if(Nr(t,n._jsonSchema))return new n(e,s||null,new H(ue.fromString(t.referencePath)))}};Ie._jsonSchemaVersion="firestore/documentReference/1.0",Ie._jsonSchema={type:ye("string",Ie._jsonSchemaVersion),referencePath:ye("string")};var $t=class n extends hs{constructor(e,t,s){super(e,t,Mu(s)),this._path=s,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){let e=this._path.popLast();return e.isEmpty()?null:new Ie(this.firestore,null,new H(e))}withConverter(e){return new n(this.firestore,e,this._path)}};function $r(n,e,...t){if(n=Qe(n),mm("collection","path",e),n instanceof ds){let s=ue.fromString(e,...t);return Tp(s),new $t(n,null,s)}{if(!(n instanceof Ie||n instanceof $t))throw new B(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(ue.fromString(e,...t));return Tp(s),new $t(n.firestore,null,s)}}function Lr(n,e,...t){if(n=Qe(n),arguments.length===1&&(e=vr.newId()),mm("doc","path",e),n instanceof ds){let s=ue.fromString(e,...t);return Ip(s),new Ie(n,null,new H(s))}{if(!(n instanceof Ie||n instanceof $t))throw new B(D.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");let s=n._path.child(ue.fromString(e,...t));return Ip(s),new Ie(n.firestore,n instanceof $t?n.converter:null,new H(s))}}var cm="AsyncQueue",Lo=class{constructor(e=Promise.resolve()){this.Zu=[],this.Xu=!1,this.ec=[],this.tc=null,this.nc=!1,this.rc=!1,this.sc=[],this.F_=new Co(this,"async_queue_retry"),this.oc=()=>{let s=zc();s&&U(cm,"Visibility state changed to "+s.visibilityState),this.F_.y_()},this._c=e;let t=zc();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.oc)}get isShuttingDown(){return this.Xu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.ac(),this.uc(e)}enterRestrictedMode(e){if(!this.Xu){this.Xu=!0,this.rc=e||!1;let t=zc();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.oc)}}enqueue(e){if(this.ac(),this.Xu)return new Promise((()=>{}));let t=new yt;return this.uc((()=>this.Xu&&this.rc?Promise.resolve():(e().then(t.resolve,t.reject),t.promise))).then((()=>t.promise))}enqueueRetryable(e){this.enqueueAndForget((()=>(this.Zu.push(e),this.cc())))}async cc(){if(this.Zu.length!==0){try{await this.Zu[0](),this.Zu.shift(),this.F_.reset()}catch(e){if(!gs(e))throw e;U(cm,"Operation failed with retryable error: "+e)}this.Zu.length>0&&this.F_.g_((()=>this.cc()))}}uc(e){let t=this._c.then((()=>(this.nc=!0,e().catch((s=>{throw this.tc=s,this.nc=!1,vt("INTERNAL UNHANDLED ERROR: ",lm(s)),s})).then((s=>(this.nc=!1,s))))));return this._c=t,t}enqueueAfterDelay(e,t,s){this.ac(),this.sc.indexOf(e)>-1&&(t=0);let r=lu.createAndSchedule(this,e,t,s,(i=>this.lc(i)));return this.ec.push(r),r}ac(){this.tc&&G(47125,{hc:lm(this.tc)})}verifyOperationInProgress(){}async Pc(){let e;do e=this._c,await e;while(e!==this._c)}Tc(e){for(let t of this.ec)if(t.timerId===e)return!0;return!1}Ic(e){return this.Pc().then((()=>{this.ec.sort(((t,s)=>t.targetTimeMs-s.targetTimeMs));for(let t of this.ec)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.Pc()}))}dc(e){this.sc.push(e)}lc(e){let t=this.ec.indexOf(e);this.ec.splice(t,1)}};function lm(n){let e=n.message||"";return n.stack&&(e=n.stack.includes(n.message)?n.stack:n.message+`
`+n.stack),e}function um(n){return(function(t,s){if(typeof t!="object"||t===null)return!1;let r=t;for(let i of s)if(i in r&&typeof r[i]=="function")return!0;return!1})(n,["next","error","complete"])}var zt=class extends ds{constructor(e,t,s,r){super(e,t,s,r),this.type="firestore",this._queue=new Lo,this._persistenceKey=r?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){let e=this._firestoreClient.terminate();this._queue=new Lo(e),this._firestoreClient=void 0,await e}}};function kg(n,e){let t=typeof n=="object"?n:gi(),s=typeof n=="string"?n:e||mo,r=zs(t,"firestore").getImmediate({identifier:s});if(!r._initialized){let i=dp("firestore");i&&zI(r,...i)}return r}function Pg(n){if(n._terminated)throw new B(D.FAILED_PRECONDITION,"The client has already been terminated.");return n._firestoreClient||qI(n),n._firestoreClient}function qI(n){var e,t,s;let r=n._freezeSettings(),i=(function(c,l,u,h){return new el(c,l,u,h.host,h.ssl,h.experimentalForceLongPolling,h.experimentalAutoDetectLongPolling,Cg(h.experimentalLongPollingOptions),h.useFetchStreams,h.isUsingEmulator)})(n._databaseId,((e=n._app)===null||e===void 0?void 0:e.options.appId)||"",n._persistenceKey,r);n._componentsProvider||!((t=r.localCache)===null||t===void 0)&&t._offlineComponentProvider&&(!((s=r.localCache)===null||s===void 0)&&s._onlineComponentProvider)&&(n._componentsProvider={_offline:r.localCache._offlineComponentProvider,_online:r.localCache._onlineComponentProvider}),n._firestoreClient=new wu(n._authCredentials,n._appCheckCredentials,n._queue,i,n._componentsProvider&&(function(c){let l=c?._online.build();return{_offline:c?._offline.build(l),_online:l}})(n._componentsProvider))}var Lt=class n{constructor(e){this._byteString=e}static fromBase64String(e){try{return new n(Pe.fromBase64String(e))}catch(t){throw new B(D.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+t)}}static fromUint8Array(e){return new n(Pe.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:n._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Nr(e,n._jsonSchema))return n.fromBase64String(e.bytes)}};Lt._jsonSchemaVersion="firestore/bytes/1.0",Lt._jsonSchema={type:ye("string",Lt._jsonSchemaVersion),bytes:ye("string")};var fs=class{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new B(D.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Fe(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}};var kr=class{constructor(e){this._methodName=e}};var Vt=class n{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new B(D.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new B(D.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return X(this._lat,e._lat)||X(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:n._jsonSchemaVersion}}static fromJSON(e){if(Nr(e,n._jsonSchema))return new n(e.latitude,e.longitude)}};Vt._jsonSchemaVersion="firestore/geoPoint/1.0",Vt._jsonSchema={type:ye("string",Vt._jsonSchemaVersion),latitude:ye("number"),longitude:ye("number")};var Mt=class n{constructor(e){this._values=(e||[]).map((t=>t))}toArray(){return this._values.map((e=>e))}isEqual(e){return(function(s,r){if(s.length!==r.length)return!1;for(let i=0;i<s.length;++i)if(s[i]!==r[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:n._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Nr(e,n._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every((t=>typeof t=="number")))return new n(e.vectorValues);throw new B(D.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}};Mt._jsonSchemaVersion="firestore/vectorValue/1.0",Mt._jsonSchema={type:ye("string",Mt._jsonSchemaVersion),vectorValues:ye("object")};var HI=/^__.*__$/,Eu=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return this.fieldMask!==null?new at(e,this.data,this.fieldMask,t,this.fieldTransforms):new En(e,this.data,t,this.fieldTransforms)}},Vo=class{constructor(e,t,s){this.data=e,this.fieldMask=t,this.fieldTransforms=s}toMutation(e,t){return new at(e,this.data,this.fieldMask,t,this.fieldTransforms)}};function Ng(n){switch(n){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw G(40011,{Ec:n})}}var Iu=class n{constructor(e,t,s,r,i,o){this.settings=e,this.databaseId=t,this.serializer=s,this.ignoreUndefinedProperties=r,i===void 0&&this.Ac(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ec(){return this.settings.Ec}Rc(e){return new n(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Vc(e){var t;let s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.fc(e),r}gc(e){var t;let s=(t=this.path)===null||t===void 0?void 0:t.child(e),r=this.Rc({path:s,mc:!1});return r.Ac(),r}yc(e){return this.Rc({path:void 0,mc:!0})}wc(e){return Fo(e,this.settings.methodName,this.settings.Sc||!1,this.path,this.settings.bc)}contains(e){return this.fieldMask.find((t=>e.isPrefixOf(t)))!==void 0||this.fieldTransforms.find((t=>e.isPrefixOf(t.field)))!==void 0}Ac(){if(this.path)for(let e=0;e<this.path.length;e++)this.fc(this.path.get(e))}fc(e){if(e.length===0)throw this.wc("Document fields must not be empty");if(Ng(this.Ec)&&HI.test(e))throw this.wc('Document fields cannot begin and end with "__"')}},Tu=class{constructor(e,t,s){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=s||Ko(e)}Dc(e,t,s,r=!1){return new Iu({Ec:e,methodName:t,bc:s,path:Fe.emptyPath(),mc:!1,Sc:r},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}};function Ju(n){let e=n._freezeSettings(),t=Ko(n._databaseId);return new Tu(n._databaseId,!!e.ignoreUndefinedProperties,t)}function WI(n,e,t,s,r,i={}){let o=n.Dc(i.merge||i.mergeFields?2:0,e,t,r);Yu("Data must be an object, but it was:",o,s);let c=Dg(s,o),l,u;if(i.merge)l=new ze(o.fieldMask),u=o.fieldTransforms;else if(i.mergeFields){let h=[];for(let y of i.mergeFields){let m=Au(e,y,t);if(!o.contains(m))throw new B(D.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);$g(h,m)||h.push(m)}l=new ze(h),u=o.fieldTransforms.filter((y=>l.covers(y.field)))}else l=null,u=o.fieldTransforms;return new Eu(new Me(c),l,u)}var Mo=class n extends kr{_toFieldTransform(e){if(e.Ec!==2)throw e.Ec===1?e.wc(`${this._methodName}() can only appear at the top level of your update data`):e.wc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof n}};function GI(n,e,t,s){let r=n.Dc(1,e,t);Yu("Data must be an object, but it was:",r,s);let i=[],o=Me.empty();qt(s,((l,u)=>{let h=Xu(e,l,t);u=Qe(u);let y=r.gc(h);if(u instanceof Mo)i.push(h);else{let m=Vr(u,y);m!=null&&(i.push(h),o.set(h,m))}}));let c=new ze(i);return new Vo(o,c,r.fieldTransforms)}function KI(n,e,t,s,r,i){let o=n.Dc(1,e,t),c=[Au(e,s,t)],l=[r];if(i.length%2!=0)throw new B(D.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)c.push(Au(e,i[m])),l.push(i[m+1]);let u=[],h=Me.empty();for(let m=c.length-1;m>=0;--m)if(!$g(u,c[m])){let v=c[m],w=l[m];w=Qe(w);let A=o.gc(v);if(w instanceof Mo)u.push(v);else{let T=Vr(w,A);T!=null&&(u.push(v),h.set(v,T))}}let y=new ze(u);return new Vo(h,y,o.fieldTransforms)}function QI(n,e,t,s=!1){return Vr(t,n.Dc(s?4:3,e))}function Vr(n,e){if(Og(n=Qe(n)))return Yu("Unsupported field value:",e,n),Dg(n,e);if(n instanceof kr)return(function(s,r){if(!Ng(r.Ec))throw r.wc(`${s._methodName}() can only be used with update() and set()`);if(!r.path)throw r.wc(`${s._methodName}() is not currently supported inside arrays`);let i=s._toFieldTransform(r);i&&r.fieldTransforms.push(i)})(n,e),null;if(n===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),n instanceof Array){if(e.settings.mc&&e.Ec!==4)throw e.wc("Nested arrays are not supported");return(function(s,r){let i=[],o=0;for(let c of s){let l=Vr(c,r.yc(o));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),o++}return{arrayValue:{values:i}}})(n,e)}return(function(s,r){if((s=Qe(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return PE(r.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){let i=_e.fromDate(s);return{timestampValue:Eo(r.serializer,i)}}if(s instanceof _e){let i=new _e(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Eo(r.serializer,i)}}if(s instanceof Vt)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Lt)return{bytesValue:ig(r.serializer,s._byteString)};if(s instanceof Ie){let i=r.databaseId,o=s.firestore._databaseId;if(!o.isEqual(i))throw r.wc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Bu(s.firestore._databaseId||r.databaseId,s._key.path)}}if(s instanceof Mt)return(function(o,c){return{mapValue:{fields:{[Du]:{stringValue:Ou},[es]:{arrayValue:{values:o.toArray().map((u=>{if(typeof u!="number")throw c.wc("VectorValues must only contain numeric values.");return Fu(c.serializer,u)}))}}}}}})(s,r);throw r.wc(`Unsupported field value: ${zo(s)}`)})(n,e)}function Dg(n,e){let t={};return Pm(n)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):qt(n,((s,r)=>{let i=Vr(r,e.Vc(s));i!=null&&(t[s]=i)})),{mapValue:{fields:t}}}function Og(n){return!(typeof n!="object"||n===null||n instanceof Array||n instanceof Date||n instanceof _e||n instanceof Vt||n instanceof Lt||n instanceof Ie||n instanceof kr||n instanceof Mt)}function Yu(n,e,t){if(!Og(t)||!gm(t)){let s=zo(t);throw s==="an object"?e.wc(n+" a custom object"):e.wc(n+" "+s)}}function Au(n,e,t){if((e=Qe(e))instanceof fs)return e._internalPath;if(typeof e=="string")return Xu(n,e);throw Fo("Field path arguments must be of type string or ",n,!1,void 0,t)}var JI=new RegExp("[~\\*/\\[\\]]");function Xu(n,e,t){if(e.search(JI)>=0)throw Fo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,n,!1,void 0,t);try{return new fs(...e.split("."))._internalPath}catch{throw Fo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,n,!1,void 0,t)}}function Fo(n,e,t,s,r){let i=s&&!s.isEmpty(),o=r!==void 0,c=`Function ${e}() called with invalid data`;t&&(c+=" (via `toFirestore()`)"),c+=". ";let l="";return(i||o)&&(l+=" (found",i&&(l+=` in field ${s}`),o&&(l+=` in document ${r}`),l+=")"),new B(D.INVALID_ARGUMENT,c+n+l)}function $g(n,e){return n.some((t=>t.isEqual(e)))}var Bo=class{constructor(e,t,s,r,i){this._firestore=e,this._userDataWriter=t,this._key=s,this._document=r,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Ie(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){let e=new Su(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){let t=this._document.data.field(Zu("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Su=class extends Bo{data(){return super.data()}};function Zu(n,e){return typeof e=="string"?Xu(n,e):e instanceof fs?e._internalPath:e._delegate._internalPath}function YI(n){if(n.limitType==="L"&&n.explicitOrderBy.length===0)throw new B(D.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}var Pr=class{},xu=class extends Pr{};function ed(n,e,...t){let s=[];e instanceof Pr&&s.push(e),s=s.concat(t),(function(i){let o=i.filter((l=>l instanceof Cu)).length,c=i.filter((l=>l instanceof Uo)).length;if(o>1||o>0&&c>0)throw new B(D.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")})(s);for(let r of s)n=r._apply(n);return n}var Uo=class n extends xu{constructor(e,t,s){super(),this._field=e,this._op=t,this._value=s,this.type="where"}static _create(e,t,s){return new n(e,t,s)}_apply(e){let t=this._parse(e);return Lg(e._query,t),new hs(e.firestore,e.converter,fl(e._query,t))}_parse(e){let t=Ju(e.firestore);return(function(i,o,c,l,u,h,y){let m;if(u.isKeyField()){if(h==="array-contains"||h==="array-contains-any")throw new B(D.INVALID_ARGUMENT,`Invalid Query. You can't perform '${h}' queries on documentId().`);if(h==="in"||h==="not-in"){hm(y,h);let w=[];for(let A of y)w.push(dm(l,i,A));m={arrayValue:{values:w}}}else m=dm(l,i,y)}else h!=="in"&&h!=="not-in"&&h!=="array-contains-any"||hm(y,h),m=QI(c,o,y,h==="in"||h==="not-in");return ge.create(u,h,m)})(e._query,"where",t,e.firestore._databaseId,this._field,this._op,this._value)}};function td(n,e,t){let s=e,r=Zu("where",n);return Uo._create(r,s,t)}var Cu=class n extends Pr{constructor(e,t){super(),this.type=e,this._queryConstraints=t}static _create(e,t){return new n(e,t)}_parse(e){let t=this._queryConstraints.map((s=>s._parse(e))).filter((s=>s.getFilters().length>0));return t.length===1?t[0]:Ye.create(t,this._getOperator())}_apply(e){let t=this._parse(e);return t.getFilters().length===0?e:((function(r,i){let o=r,c=i.getFlattenedFilters();for(let l of c)Lg(o,l),o=fl(o,l)})(e._query,t),new hs(e.firestore,e.converter,fl(e._query,t)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}};function dm(n,e,t){if(typeof(t=Qe(t))=="string"){if(t==="")throw new B(D.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Hm(e)&&t.indexOf("/")!==-1)throw new B(D.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${t}' contains a '/' character.`);let s=e.path.child(ue.fromString(t));if(!H.isDocumentKey(s))throw new B(D.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${s}' is not because it has an odd number of segments (${s.length}).`);return Pp(n,new H(s))}if(t instanceof Ie)return Pp(n,t._key);throw new B(D.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${zo(t)}.`)}function hm(n,e){if(!Array.isArray(n)||n.length===0)throw new B(D.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function Lg(n,e){let t=(function(r,i){for(let o of r)for(let c of o.getFlattenedFilters())if(i.indexOf(c.op)>=0)return c.op;return null})(n.filters,(function(r){switch(r){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}})(e.op));if(t!==null)throw t===e.op?new B(D.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new B(D.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${t.toString()}' filters.`)}var Ru=class{convertValue(e,t="none"){switch(Bt(e)){case 0:return null;case 1:return e.booleanValue;case 2:return le(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,t);case 5:return e.stringValue;case 6:return this.convertBytes(wt(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,t);case 11:return this.convertObject(e.mapValue,t);case 10:return this.convertVectorValue(e.mapValue);default:throw G(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){let s={};return qt(e,((r,i)=>{s[r]=this.convertValue(i,t)})),s}convertVectorValue(e){var t,s,r;let i=(r=(s=(t=e.fields)===null||t===void 0?void 0:t[es].arrayValue)===null||s===void 0?void 0:s.values)===null||r===void 0?void 0:r.map((o=>le(o.doubleValue)));return new Mt(i)}convertGeoPoint(e){return new Vt(le(e.latitude),le(e.longitude))}convertArray(e,t){return(e.values||[]).map((s=>this.convertValue(s,t)))}convertServerTimestamp(e,t){switch(t){case"previous":let s=Ho(e);return s==null?null:this.convertValue(s,t);case"estimate":return this.convertTimestamp(Er(e));default:return null}}convertTimestamp(e){let t=bt(e);return new _e(t.seconds,t.nanos)}convertDocumentKey(e,t){let s=ue.fromString(e);re(dg(s),9688,{name:e});let r=new go(s.get(1),s.get(3)),i=new H(s.popFirst(5));return r.isEqual(t)||vt(`Document ${i} contains a document reference within a different database (${r.projectId}/${r.database}) which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}};function XI(n,e,t){let s;return s=n?t&&(t.merge||t.mergeFields)?n.toFirestore(e,t):n.toFirestore(e):e,s}var mn=class{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}},gn=class n extends Bo{constructor(e,t,s,r,i,o){super(e,t,s,r,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){let t=new Jn(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){let s=this._document.data.field(Zu("DocumentSnapshot.get",e));if(s!==null)return this._userDataWriter.convertValue(s,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new B(D.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e=this._document,t={};return t.type=n._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}};gn._jsonSchemaVersion="firestore/documentSnapshot/1.0",gn._jsonSchema={type:ye("string",gn._jsonSchemaVersion),bundleSource:ye("string","DocumentSnapshot"),bundleName:ye("string"),bundle:ye("string")};var Jn=class extends gn{data(e={}){return super.data(e)}},Yn=class n{constructor(e,t,s,r){this._firestore=e,this._userDataWriter=t,this._snapshot=r,this.metadata=new mn(r.hasPendingWrites,r.fromCache),this.query=s}get docs(){let e=[];return this.forEach((t=>e.push(t))),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach((s=>{e.call(t,new Jn(this._firestore,this._userDataWriter,s.key,s,new mn(this._snapshot.mutatedKeys.has(s.key),this._snapshot.fromCache),this.query.converter))}))}docChanges(e={}){let t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new B(D.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(r,i){if(r._snapshot.oldDocs.isEmpty()){let o=0;return r._snapshot.docChanges.map((c=>{let l=new Jn(r._firestore,r._userDataWriter,c.doc.key,c.doc,new mn(r._snapshot.mutatedKeys.has(c.doc.key),r._snapshot.fromCache),r.query.converter);return c.doc,{type:"added",doc:l,oldIndex:-1,newIndex:o++}}))}{let o=r._snapshot.oldDocs;return r._snapshot.docChanges.filter((c=>i||c.type!==3)).map((c=>{let l=new Jn(r._firestore,r._userDataWriter,c.doc.key,c.doc,new mn(r._snapshot.mutatedKeys.has(c.doc.key),r._snapshot.fromCache),r.query.converter),u=-1,h=-1;return c.type!==0&&(u=o.indexOf(c.doc.key),o=o.delete(c.doc.key)),c.type!==1&&(o=o.add(c.doc),h=o.indexOf(c.doc.key)),{type:ZI(c.type),doc:l,oldIndex:u,newIndex:h}}))}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new B(D.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");let e={};e.type=n._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=vr.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;let t=[],s=[],r=[];return this.docs.forEach((i=>{i._document!==null&&(t.push(i._document),s.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),r.push(i.ref.path))})),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}};function ZI(n){switch(n){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return G(61501,{type:n})}}Yn._jsonSchemaVersion="firestore/querySnapshot/1.0",Yn._jsonSchema={type:ye("string",Yn._jsonSchemaVersion),bundleSource:ye("string","QuerySnapshot"),bundleName:ye("string"),bundle:ye("string")};var jo=class extends Ru{constructor(e){super(),this.firestore=e}convertBytes(e){return new Lt(e)}convertReference(e){let t=this.convertDocumentKey(e,this.firestore._databaseId);return new Ie(this.firestore,null,t)}};function Vg(n,e,t,...s){n=Ot(n,Ie);let r=Ot(n.firestore,zt),i=Ju(r),o;return o=typeof(e=Qe(e))=="string"||e instanceof fs?KI(i,"updateDoc",n._key,e,t,s):GI(i,"updateDoc",n._key,e),id(r,[o.toMutation(n._key,_t.exists(!0))])}function nd(n){return id(Ot(n.firestore,zt),[new Tr(n._key,_t.none())])}function sd(n,e){let t=Ot(n.firestore,zt),s=Lr(n),r=XI(n.converter,e);return id(t,[WI(Ju(n.firestore),"addDoc",s._key,r,n.converter!==null,{}).toMutation(s._key,_t.exists(!1))]).then((()=>s))}function rd(n,...e){var t,s,r;n=Qe(n);let i={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||um(e[o])||(i=e[o++]);let c={includeMetadataChanges:i.includeMetadataChanges,source:i.source};if(um(e[o])){let y=e[o];e[o]=(t=y.next)===null||t===void 0?void 0:t.bind(y),e[o+1]=(s=y.error)===null||s===void 0?void 0:s.bind(y),e[o+2]=(r=y.complete)===null||r===void 0?void 0:r.bind(y)}let l,u,h;if(n instanceof Ie)u=Ot(n.firestore,zt),h=Mu(n._key.path),l={next:y=>{e[o]&&e[o](e0(u,n,y))},error:e[o+1],complete:e[o+2]};else{let y=Ot(n,hs);u=Ot(y.firestore,zt),h=y._query;let m=new jo(u);l={next:v=>{e[o]&&e[o](new Yn(u,m,y,v))},error:e[o+1],complete:e[o+2]},YI(n._query)}return(function(m,v,w,A){let T=new bu(A),k=new fu(v,T,w);return m.asyncQueue.enqueueAndForget((async()=>TI(await im(m),k))),()=>{T.Ou(),m.asyncQueue.enqueueAndForget((async()=>AI(await im(m),k)))}})(Pg(u),h,c,l)}function id(n,e){return(function(s,r){let i=new yt;return s.asyncQueue.enqueueAndForget((async()=>DI(await jI(s),r,i))),i.promise})(Pg(n),e)}function e0(n,e,t){let s=t.docs.get(e._key),r=new jo(n);return new gn(n,r,e._key,s,new mn(t.hasPendingWrites,t.fromCache),e.converter)}(function(e,t=!0){(function(r){ps=r})(Pt),kt(new Zi("firestore",((s,{instanceIdentifier:r,options:i})=>{let o=s.getProvider("app").getImmediate(),c=new zt(new Gc(s.getProvider("auth-internal")),new Jc(o,s.getProvider("app-check-internal")),(function(u,h){if(!Object.prototype.hasOwnProperty.apply(u.options,["projectId"]))throw new B(D.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new go(u.options.projectId,h)})(o,r),o);return i=Object.assign({useFetchStreams:t},i),c._setSettings(i),c}),"PUBLIC").setMultipleInstances(!0)),Ge(vp,bp,e),Ge(vp,bp,"esm2017")})();var od={apiKey:"AIzaSyA4xqPpLmVWDmozxSEiXi8CRpNlQW_c4PQ",appId:"1:639999146694:web:6017805d70549227c5f5c7",authDomain:"inner-tube-94flp.firebaseapp.com",messagingSenderId:"639999146694",projectId:"inner-tube-94flp",projectNumber:"639999146694",storageBucket:"inner-tube-94flp.firebasestorage.app",version:"2",firestoreDatabaseId:"quant-terminal-db"};function Mg(){let n=new URL(window.location.href);return n.hostname==="127.0.0.1"?(n.hostname="localhost",window.location.replace(n.toString()),!0):!1}var Fg=Wa(od),An=kg(Fg,od.firestoreDatabaseId),Tt=Pc(Fg),Sn={CREATE:"create",UPDATE:"update",DELETE:"delete",LIST:"list",GET:"get",WRITE:"write"};function xn(n,e,t){let s=Tt.currentUser,r={error:n instanceof Error?n.message:String(n),operationType:e,path:t,authInfo:{userId:s?.uid||null,email:s?.email||null,emailVerified:s?.emailVerified??null,isAnonymous:s?.isAnonymous??null,tenantId:s?.tenantId||null,providerInfo:s?.providerData?.map(i=>({providerId:i.providerId,email:i.email}))||[]}};throw console.error("Firestore Error: ",JSON.stringify(r)),new Error(JSON.stringify(r))}async function Bg(){let n=new ln;return n.setCustomParameters({prompt:"select_account"}),kc(Tt,n)}async function Ug(){return xc(Tt)}function jg(n){return Sc(Tt,n)}async function ad(){let n=Tt.currentUser;return n?{Authorization:`Bearer ${await n.getIdToken()}`}:{}}function zg(){try{return window.self!==window.top}catch{return!0}}function qg(n){let e=n?.code||"";return["auth/popup-blocked","auth/popup-closed-by-user","auth/cancelled-popup-request","auth/unauthorized-domain"].includes(e)}function Hg(n,e,t){let s=ed($r(An,"watchlist"),td("ownerId","==",n));return rd(s,r=>{let i=r.docs.map(o=>({id:o.id,...o.data()})).sort((o,c)=>String(c.updatedAt||"").localeCompare(String(o.updatedAt||"")));e(i)},r=>{try{xn(r,Sn.LIST,"watchlist")}catch(i){t?.(i)}})}function Wg(n,e,t){let s=ed($r(An,"notes"),td("ownerId","==",n));return rd(s,r=>{let i=r.docs.map(o=>({id:o.id,...o.data()})).sort((o,c)=>String(c.tradeDate||"").localeCompare(String(o.tradeDate||""))||String(c.updatedAt||"").localeCompare(String(o.updatedAt||"")));e(i)},r=>{try{xn(r,Sn.LIST,"notes")}catch(i){t?.(i)}})}async function _s(n){let e=Tt.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),s={ownerId:e.uid,code:String(n.code||"").trim().slice(0,20),name:String(n.name||"").trim().slice(0,60),sector:String(n.sector||"").trim().slice(0,60),entryPlan:String(n.entryPlan||"").trim().slice(0,300),stopLoss:String(n.stopLoss||"").trim().slice(0,200),positionPlan:String(n.positionPlan||"").trim().slice(0,80),status:["watching","holding","exited","skipped"].includes(n.status)?n.status:"watching",note:String(n.note||"").trim().slice(0,600),createdAt:t,updatedAt:t};try{return await sd($r(An,"watchlist"),s)}catch(r){xn(r,Sn.CREATE,"watchlist")}}async function cd(n,e){let t=new Date().toISOString(),s={...e.sector!==void 0?{sector:String(e.sector).trim().slice(0,60)}:{},...e.entryPlan!==void 0?{entryPlan:String(e.entryPlan).trim().slice(0,300)}:{},...e.stopLoss!==void 0?{stopLoss:String(e.stopLoss).trim().slice(0,200)}:{},...e.positionPlan!==void 0?{positionPlan:String(e.positionPlan).trim().slice(0,80)}:{},...e.status!==void 0&&["watching","holding","exited","skipped"].includes(e.status)?{status:e.status}:{},...e.note!==void 0?{note:String(e.note).trim().slice(0,600)}:{},updatedAt:t};try{return await Vg(Lr(An,"watchlist",n),s)}catch(r){xn(r,Sn.UPDATE,`watchlist/${n}`)}}async function Gg(n){try{return await nd(Lr(An,"watchlist",n))}catch(e){xn(e,Sn.DELETE,`watchlist/${n}`)}}async function Kg(n){let e=Tt.currentUser;if(!e)throw new Error("AUTH_REQUIRED");let t=new Date().toISOString(),s=Math.min(100,Math.max(0,Math.round(Number(n.moodScore)||50))),r={ownerId:e.uid,tradeDate:String(n.tradeDate||"").trim().slice(0,10),title:String(n.title||"").trim().slice(0,120),content:String(n.content||"").trim().slice(0,3e3),discipline:["followed","partial","violated"].includes(n.discipline)?n.discipline:"followed",moodScore:s,createdAt:t,updatedAt:t};try{return await sd($r(An,"notes"),r)}catch(i){xn(i,Sn.CREATE,"notes")}}async function Qg(n){try{return await nd(Lr(An,"notes",n))}catch(e){xn(e,Sn.DELETE,`notes/${n}`)}}if(Mg())throw new Error("Redirecting to localhost for authentication");var g={tab:"intraday",intradaySub:"sectors",accountSub:"focus",snapshot:null,latestSnapshot:null,fupanla:null,fupanSub:"tianti",fupanDdMode:"zb",fupanMarketMode:"tianti",fupanHighlightMode:"highlights",fupanPoolMode:"zb",clsFundDays:"d1",clsFeedFilter:"all",clsFeedQuery:"",sectorRadar:null,sectorRadarLoading:!1,sectorRankMode:"fused",selectedZtPlateCode:"",ztPlateStocksCache:{},ztPlateStocksLoading:!1,fupanLhbMode:"matrix",fupanLhbCat:"all",lhbStockSort:{col:"net_amt",dir:"desc"},lhbRangeDays:5,lhbRangeData:null,lhbRangeLoading:!1,lhbRangeSort:"days",historyLhbData:null,historyPoolsData:null,lhbModal:{code:null,date:null,data:null,loading:!1},lhbChartMode:"kline",lhbTlineCache:{},plateModal:{code:null,name:"",data:null,loading:!1},selectedLhbStock:null,fupanDrawdownSort:"dd",fupanThemeFilter:null,fupanReasonQuery:"",selectedFupanStock:null,activeHistoryDate:null,selectedLadderStock:null,selectedFocusCode:null,confirmDeleteKey:null,confirmDeleteTimer:null,user:null,profile:null,proData:null,watchlist:[],notes:[],unsubWatchlist:null,unsubNotes:null,calc:{name:"\u8363\u8054\u79D1\u6280",close:12.6,ret10:90.91,ret30:85.29,limitPct:10},charts:{},theme:localStorage.getItem("qt_theme")||"dark"},Yo={watching:{label:"\u89C2\u5BDF\u4E2D",cls:"badge-accent"},holding:{label:"\u5DF2\u4ECB\u5165",cls:"badge-up"},exited:{label:"\u5DF2\u6B62\u76C8/\u51FA",cls:"badge-down"},skipped:{label:"\u5DF2\u653E\u5F03",cls:"badge-neutral"}},hd={followed:{label:"\u4E25\u683C\u9075\u5B88",cls:"badge-down"},partial:{label:"\u57FA\u672C\u9075\u5B88",cls:"badge-warn"},violated:{label:"\u8FDD\u80CC\u7EAA\u5F8B",cls:"badge-up"}},Fr={free:{label:"\u4F53\u9A8C\u7248",cls:"badge-neutral"},standard:{label:"\u6807\u51C6\u4F1A\u5458",cls:"badge-accent"},vip:{label:"VIP \u4F1A\u5458",cls:"badge-up"}};function p(n){return String(n??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function j(n,e=2800){let t=document.getElementById("toast");t&&(t.textContent=n,t.classList.remove("hidden"),clearTimeout(j._timer),j._timer=setTimeout(()=>t.classList.add("hidden"),e))}function Jg(n){let e=document.getElementById("popup-fallback-banner"),t=document.getElementById("popup-fallback-text"),s=document.getElementById("open-browser-link");!e||!s||(n&&t&&(t.textContent=n),s.href=window.location.href,e.classList.remove("hidden"))}function n0(){document.getElementById("popup-fallback-banner")?.classList.add("hidden")}function Yg(n){g.theme=n==="light"?"light":"dark",document.documentElement.setAttribute("data-theme",g.theme),localStorage.setItem("qt_theme",g.theme);let e=document.getElementById("theme-toggle");e&&(e.textContent=g.theme==="dark"?"\u2600":"\u263E");let t=document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",g.theme==="dark"?"#09090b":"#f4f4f5"),ra()}function Y(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()}function Ht(n){if(g.charts[n]){try{g.charts[n].dispose()}catch{}delete g.charts[n]}}function zr(n){if(!n)return"--:--";let e=new Date(Number(n)*1e3);return Number.isNaN(e.getTime())?"--:--":e.toLocaleTimeString("zh-CN",{hour:"2-digit",minute:"2-digit",hour12:!1,timeZone:"Asia/Shanghai"})}function ly(n,e){return n==="danger"?`<span class="badge badge-up">${p(e||"\u6781\u5EA6\u5371\u9669")}</span>`:n==="warn"||n==="warning"?`<span class="badge badge-warn">${p(e||"\u8B66\u6212\u9632\u65AD\u677F")}</span>`:`<span class="badge badge-down">${p(e||"\u5B89\u5168\u57AB\u5145\u88D5")}</span>`}async function Is(){zg()&&Jg("\u68C0\u6D4B\u5230\u5904\u4E8E\u5185\u5D4C\u9884\u89C8\u7A97\u53E3\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002");try{return await Bg(),n0(),j("\u5DF2\u767B\u5F55 Google \u8D26\u53F7"),!0}catch(n){if(console.warn("Google \u767B\u5F55\u5F02\u5E38:",n),qg(n)){let t=(n?.code||"")==="auth/unauthorized-domain"?"\u5F53\u524D\u57DF\u540D\u767B\u5F55\u6388\u6743\u6B63\u5728\u751F\u6548\u4E2D\uFF08\u7EA6\u9700 1 \u5206\u949F\uFF09\uFF0C\u8BF7\u5237\u65B0\u540E\u91CD\u8BD5\u6216\u5728\u72EC\u7ACB\u6D4F\u89C8\u5668\u7A97\u53E3\u6253\u5F00\u3002":"\u767B\u5F55\u5F39\u7A97\u88AB\u62E6\u622A\u6216\u5DF2\u5173\u95ED\uFF0C\u8BF7\u70B9\u51FB\u53F3\u4FA7\u94FE\u63A5\u5728\u6D4F\u89C8\u5668\u4E2D\u6253\u5F00\u5B8C\u6210 Google \u767B\u5F55\u3002";Jg(t),j(t,4200)}else j(`\u767B\u5F55\u5931\u8D25\uFF1A${n?.message||"\u8BF7\u7A0D\u540E\u91CD\u8BD5"}`,3500);return!1}}async function Pn(){return Tt.currentUser?!0:Is()}function fd(){let n=document.getElementById("auth-btn");if(n)if(g.user){let e=Fr[g.profile?.tier||"free"]||Fr.free,t=(g.user.displayName||g.user.email||"\u5DF2\u767B\u5F55").slice(0,8);n.classList.add("signed-in"),n.textContent=`${t} \xB7 ${e.label}`}else n.classList.remove("signed-in"),n.textContent="Google \u767B\u5F55"}function uy(n){return n==="github-pages"?"\u6700\u65B0\u5B9E\u65F6\u6E90":n==="cloud"?"\u4E91\u7AEF\u540C\u6B65":"\u5185\u7F6E\u57FA\u51C6"}function s0(){let n=document.getElementById("history-mode-banner"),e=document.getElementById("history-mode-text");!n||!e||(g.activeHistoryDate?(e.textContent=`\u6B63\u5728\u56DE\u770B\u5386\u53F2\u4EA4\u6613\u65E5 ${g.activeHistoryDate}\uFF08\u590D\u76D8\u65F6\u5149\u673A\u6A21\u5F0F\uFF0C\u89C2\u5BDF\u6C60\u4E0E\u7B14\u8BB0\u4ECD\u4E3A\u60A8\u5F53\u524D\u8D26\u6237\u6570\u636E\uFF09`,n.classList.remove("hidden")):n.classList.add("hidden"))}function r0(n){let e=Number(n)||0;return e<=0?"--":e>=1e8?`${(e/1e8).toFixed(2)}\u4EBF`:`${Math.round(e/1e4)}\u4E07`}function Xg(n){let e=n?.mood||{},t=Array.isArray(e.tianti_stocks)?e.tianti_stocks:[],s=new Map;t.forEach(o=>{let c=o.plate_name||o.sector||"\u5176\u4ED6";s.has(c)||s.set(c,{name:c,count:0,amount_yi:0,codes:[]});let l=s.get(c);l.count+=1,l.codes.push(String(o.code||""))});let r=[...s.values()].sort((o,c)=>c.count-o.count).slice(0,6),i=new Map;return r.forEach((o,c)=>o.codes.forEach(l=>i.set(l,{name:o.name,idx:c}))),{source:g.activeHistoryDate?"history-snapshot":"bundle-fallback",date:n?.meta?.report_date||"",market_stats:{up_count:Number(e.up_count)||0,down_count:Number(e.down_count)||0,zt_count:Number(e.zt_count)||t.length,dt_count:Number(e.dt_count)||0,broken_ratio:Number(e.broken_ratio)||0,yesterday_zt_perf:Number(e.yesterday_zt_perf)||0},theme_summary:r,ladder_stocks:t.map(o=>{let c=String(o.code||""),l=i.get(c),u=!!o.is_first_board;return{code:c,symbol:o.symbol||c,name:o.name||"",height:Number(o.height)||1,time_sec:Number(o.first_limit_time)||0,time_label:u?"\u4E00\u5B57":zr(o.first_limit_time),is_one_word:u,plate_name:o.plate_name||o.sector||"",theme_name:l?.name||o.plate_name||"\u5176\u4ED6",theme_idx:l?l.idx:5,float_yi:r0(o.float_market_val),order_yi:"--",limit_reason:o.limit_reason||""}}),plate_reasons:[],panmian_highlights:(e.panmian_events||[]).map(o=>({time_sec:Number(o.time_sec)||0,time_label:zr(o.time_sec),tag_name:o.tag_name||"\u5F02\u52A8",tag_type:Number(o.tag_type)||1,plate_name:o.plate_name||"",detail:o.detail||"",stocks:o.stocks||[]})),abnormal:n?.dingpan_lite?.abnormal||null,dist_bins:e.distribution_bins||{}}}function pd(){return g.activeHistoryDate?{...Xg(g.snapshot),lhb:g.historyLhbData||null,pools:g.historyPoolsData||null}:g.fupanla?{...g.fupanla,abnormal:g.fupanla.abnormal||g.snapshot?.dingpan_lite?.abnormal||null,dist_bins:g.fupanla.dist_bins||g.snapshot?.mood?.distribution_bins||{}}:Xg(g.snapshot)}function na(n,e=!1){g.snapshot=n,g.selectedLadderStock=null,g.selectedFupanStock=null;let t=n.meta||{},s=document.getElementById("header-date");if(s){let o=e?"\u5386\u53F2\u56DE\u653E":uy(n.source),c=!e&&t.stale_warning?` \xB7 \u6EDE\u540E${t.stale_days}\u5929`:"";s.textContent=`${t.report_date||"--"} \u2192 ${t.target_date||"--"} \xB7 ${o}${c}`}let r=n.strategy?.abnormal_radar||[];if(r.length>0){let o=r[0];g.calc={name:o.name||"\u793A\u4F8B\u6807\u7684",close:Number(o.latest_close)||10,ret10:Number(o.ret10)||0,ret30:Number(o.ret30)||0,limitPct:o.is_20cm?20:10}}let i=n.focus||[];i.length>0&&!i.some(o=>o.code===g.selectedFocusCode)&&(g.selectedFocusCode=i[0].code),s0()}function Rn(){$e(),de(),ws(),Wt(),Ts(),As(),Es(),ra()}var dy="qt_cache_snapshot_v1",hy="qt_cache_fupanla_v1";function fy(n,e){try{localStorage.setItem(n,JSON.stringify({savedAt:Date.now(),data:e}))}catch{}}function Zg(n){try{let e=localStorage.getItem(n);if(!e)return null;let t=JSON.parse(e);return!t||!t.data||typeof t.data!="object"||Date.now()-(Number(t.savedAt)||0)>7*86400*1e3?null:t.data}catch{return null}}async function md(){let n=await fetch("/api/snapshot");if(!n.ok)throw new Error("\u5FEB\u7167\u52A0\u8F7D\u5931\u8D25");let e=await n.json();g.latestSnapshot=e,g.activeHistoryDate=null,fy(dy,e),na(e,!1),e.meta?.stale_warning&&j(`\u63D0\u793A\uFF1A\u5F53\u524D\u5FEB\u7167\u57FA\u51C6\u65E5\u4E3A ${e.meta.report_date}\uFF08\u8DDD\u4ECA ${e.meta.stale_days} \u5929\uFF09\uFF0C\u53EF\u524D\u5F80\u300C\u60C5\u7EEA\u8D26\u6237\u300D\u68C0\u67E5\u66F4\u65B0`,4500)}async function Hr(n=!1){try{let t=await fetch(n?"/api/fupanla?force=1":"/api/fupanla");if(!t.ok)throw new Error(`HTTP ${t.status}`);let s=await t.json();g.fupanla=s,fy(hy,s)}catch(e){console.warn("\u83B7\u53D6 /api/fupanla \u5931\u8D25\uFF0C\u4FDD\u7559\u73B0\u6709\u7F13\u5B58/\u5FEB\u7167\u56DE\u9000:",e?.message||e),g.fupanla||(g.fupanla=null)}}async function ey(n=5){let e=g.activeHistoryDate||g.fupanla?.lhb?.date||g.fupanla?.date||"";g.lhbRangeDays=n,g.lhbRangeLoading=!0,g.tab==="fupan"&&g.fupanSub==="lhb"&&g.fupanLhbMode==="range"&&de();try{let t=e?`?days=${n}&end=${encodeURIComponent(e)}`:`?days=${n}`,s=await fetch(`/api/lhb/range${t}`),r=await s.json();g.lhbRangeData=s.ok?r:null}catch{g.lhbRangeData=null}finally{g.lhbRangeLoading=!1,g.tab==="fupan"&&g.fupanSub==="lhb"&&g.fupanLhbMode==="range"&&de()}}async function kn(n=!1){g.sectorRadarLoading=!0,g.tab==="intraday"&&g.intradaySub==="sectors"&&$e();try{let e=await fetch(n?"/api/sector-radar?force=1":"/api/sector-radar"),t=await e.json();if(e.ok&&t?.available){g.sectorRadar=t;let s=t.cls_up_num?.[0]?.cls_code||"";!g.selectedZtPlateCode&&s&&(g.selectedZtPlateCode=s,gd(s))}}catch(e){console.warn("\u83B7\u53D6\u53CC\u6E90\u677F\u5757\u4E3B\u7EBF\u96F7\u8FBE\u5931\u8D25:",e?.message||e)}finally{g.sectorRadarLoading=!1,g.tab==="intraday"&&g.intradaySub==="sectors"&&$e()}}async function gd(n){let e=String(n||"").trim();if(e){if(g.selectedZtPlateCode=e,g.ztPlateStocksCache[e]){g.tab==="intraday"&&g.intradaySub==="sectors"&&$e();return}g.ztPlateStocksLoading=!0,g.tab==="intraday"&&g.intradaySub==="sectors"&&$e();try{let t=await fetch(`/api/cls/plate-up/${encodeURIComponent(e)}`),s=await t.json();t.ok&&(g.ztPlateStocksCache[e]=Array.isArray(s.stocks)?s.stocks:[])}catch{g.ztPlateStocksCache[e]=[]}finally{g.ztPlateStocksLoading=!1,g.tab==="intraday"&&g.intradaySub==="sectors"&&$e()}}}async function Cn(n){let e=String(n||"").trim(),t=g.latestSnapshot?.meta?.report_date||"";if(!e||e===t){py();return}j(`\u6B63\u5728\u52A0\u8F7D ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C...`,2e3);try{let[s,r]=await Promise.all([fetch(`/api/snapshot/${encodeURIComponent(e)}`),fetch(`/api/lhb/by-date?date=${encodeURIComponent(e)}`).catch(()=>null)]),i=await s.json();if(!s.ok){j(i.error||`\u672A\u627E\u5230 ${e} \u7684\u5386\u53F2\u5F52\u6863`,3500);return}if(g.activeHistoryDate=e,g.lhbRangeData=null,r&&r.ok){let o=await r.json().catch(()=>null);g.historyLhbData=o?.lhb||null,g.historyPoolsData=o?.pools||null}else g.historyLhbData=null,g.historyPoolsData=null;na(i,!0),Rn(),j(`\u5DF2\u5207\u6362\u81F3 ${e} \u590D\u76D8\u4E0E\u9F99\u864E\u699C`,2500)}catch{j("\u52A0\u8F7D\u5386\u53F2\u5FEB\u7167\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}}function py(){g.latestSnapshot&&(g.activeHistoryDate=null,g.historyLhbData=null,g.historyPoolsData=null,g.lhbRangeData=null,na(g.latestSnapshot,!1),Rn(),j(`\u5DF2\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5 ${g.latestSnapshot.meta?.report_date||""}`,2200))}async function my(){if(!g.user){g.profile=null,g.proData=null,fd();return}try{let n=await ad(),[e,t]=await Promise.all([fetch("/api/membership",{headers:n}),fetch("/api/strategy/pro",{headers:n})]);e.ok&&(g.profile=await e.json()),t.ok&&(g.proData=await t.json())}catch(n){console.warn("\u83B7\u53D6\u8D26\u6237\u4E0E\u8FDB\u9636\u9884\u6848\u5931\u8D25:",n)}fd(),Wt(),As()}function i0(){g.unsubWatchlist?.(),g.unsubNotes?.(),g.unsubWatchlist=null,g.unsubNotes=null,g.watchlist=[],g.notes=[]}function o0(n){i0(),n&&(g.unsubWatchlist=Hg(n.uid,e=>{g.watchlist=e,g.tab==="account"&&g.accountSub==="focus"&&Ed()},e=>{j("\u89C2\u5BDF\u6C60\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}),g.unsubNotes=Wg(n.uid,e=>{g.notes=e,g.tab==="account"&&g.accountSub==="notes"&&Cy()},e=>{j("\u590D\u76D8\u7B14\u8BB0\u540C\u6B65\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u6743\u9650",3500),console.error(e)}))}function gy(n,e,t){let s=String(e||"").replace(/^(sh|sz|bj)/i,"").padStart(6,"0");for(let r of n.plate_reasons||[])for(let i of r.stocks||[])if(s&&i.code===s||t&&i.name===t)return{...i,group_plate:r.plate_name||""};return null}function a0(n){return n==="kaipanla-live"?{text:"\u5F00\u76D8\u5566\u76F4\u8FDE",cls:"badge-up"}:n==="history-snapshot"?{text:"\u5386\u53F2\u56DE\u653E",cls:"badge-accent"}:{text:"\u5FEB\u7167\u56DE\u9000",cls:"badge-neutral"}}function c0(n){if(!n||!n.available)return"";let e=[],t=new Set,s=(u,h)=>{(u||[]).forEach(y=>{let m=`${y.code}|${y.rule_short}`;t.has(m)||(t.add(m),e.push({...y,_label:h}))})};if(s(n.tomorrow_triggers,"\u660E\u65E5\u9884\u8B66"),s(n.today_triggers,"\u4ECA\u65E5\u89E6\u7EBF"),!e.length)return"";let r=e[0],i=Number(r.required_change_pct),o=Number.isFinite(i)?`${i>=0?"+":""}${i.toFixed(2)}%`:"--",c=Number(r.trigger_price)>0?`${Number(r.trigger_price).toFixed(2)}\u5143`:"--";return`
    <div class="fp-abn-strip">
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px">
        <span class="badge badge-up">${n.source==="kaipanla-live"?"\u5F00\u76D8\u5566\u5B9E\u65F6\u5F02\u52A8":"\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8"}</span>
        <strong>${p(r.name)}</strong>
        <span class="muted mono">${p(r.rule_short||"")} \xB7 \u504F\u79BB${Number(r.deviation_pct||0).toFixed(1)}%</span>
        <span>\u518D\u6DA8 <strong class="up mono">${o}</strong>\uFF08<span class="mono">${c}</span>\uFF09\u89E6\u7EBF${e.length>1?` \xB7 \u5171 ${e.length} \u53EA`:""}</span>
      </div>
      <button type="button" class="btn btn-sm" id="fp-goto-abnormal">\u67E5\u770B\u8FDB\u5EA6\u6761 \u2192</button>
    </div>`}function yd(n,e=!1){let t=Array.isArray(n)?n:[];return t.length?e?`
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
    </div>`:""}function l0(n){let e=Array.isArray(n)?n:[];return e.length?`
    <div class="cls-index-strip" aria-label="\u516D\u5927\u4E3B\u8981\u6307\u6570\u5B9E\u65F6\u62A5\u4EF7">
      ${e.map(t=>{let s=Number(t.change_pct)>0?"up":Number(t.change_pct)<0?"down":"muted";return`
            <div class="cls-idx-card">
              <span class="cls-idx-name">${p(t.name)}</span>
              <span class="cls-idx-px mono ${s}">${Number(t.last_px||0).toFixed(2)}</span>
              <span class="cls-idx-chg mono ${s}">${p(t.change_str||"--")}</span>
            </div>`}).join("")}
    </div>`:""}function u0(n,e=""){let t=n?.emotion?.limit_board,s=n?.limit_perf;if((!t||!Array.isArray(t.tiers)||!t.tiers.length)&&!s)return"";let r=t?.tiers||[],i=t?.counts||[],o=t?.rates||[];return`
    <div class="fp-promote-bar">
      <div style="display:flex;flex-direction:column;gap:5px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge badge-up">\u8D22\u8054\u793E\u5B9E\u65F6\u664B\u7EA7\u7387</span>
          ${e?`<span class="dim" style="font-size:10.5px">\u4E0B\u65B9\u5929\u68AF\u4E3A\u5F00\u76D8\u5566 ${p(e)} \u5F52\u6863</span>`:""}
        </div>
        ${r.length?`<div class="fp-promote-tiers">
                ${r.map((c,l)=>{let u=i[l]??"0",h=o[l]&&o[l]!=="\u8FDE\u677F\u7387"?o[l]:"";return`<span class="fp-promote-chip"><strong>${p(c)}</strong><b class="up mono">${p(u)}</b>${h?`<span class="mono muted">${p(h)}</span>`:""}</span>`}).join("")}
              </div>`:""}
      </div>
      ${s?`<div style="display:flex;flex-wrap:wrap;gap:10px;font-size:11.5px;align-items:center">
              <span>\u6DA8\u505C <strong class="up mono">${p(s.limit_up_num||"--")}</strong><span class="dim mono"> / \u6628${p(s.limit_up_num_yd||"--")}</span></span>
              <span>\u5C01\u677F <strong class="up mono">${p(s.up_ratio||"--")}</strong><span class="dim mono"> / \u6628${p(s.up_ratio_yd||"--")}</span></span>
              <span>\u8FDE\u677F <strong class="mono" style="color:var(--accent)">${p(s.continuous_limit_rate||"--")}</strong><span class="dim mono"> / \u6628${p(s.continuous_limit_rate_yd||"--")}</span></span>
            </div>`:""}
    </div>`}function yy(n){let e=n.cls||{};if(!e.available)return`
      <div class="fp-empty-card">
        <strong>\u98CE\u53E3\u4E0E\u8D44\u91D1\u70ED\u529B\u56FE \xB7 \u6682\u65E0\u8D22\u8054\u793E\u5B9E\u65F6\u6570\u636E</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">
          \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u4E0B\u4E0D\u5C55\u793A\u76D8\u4E2D\u5B9E\u65F6\u4E3B\u7EBF\u98CE\u53E3\u4E0E\u8D44\u91D1\u6D41\uFF1B\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u5373\u53EF\u83B7\u53D6\u3002
        </p>
      </div>`;let t=e.mainline||{},s=Array.isArray(t.chances)?t.chances:[],r=Array.isArray(t.winds)?t.winds:[],i=t.styles||null,o=g.clsFundDays==="d5"?"d5":"d1",c=e.fund_heat?.[o]||{inflow:[],outflow:[]},l=Array.isArray(c.inflow)?c.inflow:[],u=Array.isArray(c.outflow)?c.outflow:[],h=Math.max(1,...l.map(T=>Math.abs(Number(T.inflow_num)||0))),y=Math.max(1,...u.map(T=>Math.abs(Number(T.inflow_num)||0))),m=`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u677F\u5757\u8D44\u91D1\u70ED\u529B\u56FE</div>
          <span class="badge badge-accent">\u70B9\u51FB\u677F\u5757\u770B\u6210\u5206\u80A1</span>
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="chip ${o==="d1"?"active":""}" data-cls-fdays="d1">\u4ECA\u65E5</button>
          <button type="button" class="chip ${o==="d5"?"active":""}" data-cls-fdays="d5">5\u65E5</button>
        </div>
      </div>
      <div class="cls-fund-grid">
        <div class="cls-fund-col">
          <div class="cls-fund-hdr"><span class="up">\u4E3B\u529B\u51C0\u6D41\u5165 Top ${l.length}</span><span class="dim mono" style="font-weight:500">\u6DA8\u8DCC / \u51C0\u989D</span></div>
          ${l.length?l.map(T=>{let k=Math.min(100,Math.round(Math.abs(Number(T.inflow_num)||0)/h*100));return`
                  <div class="cls-fund-row cls-plate-clickable" data-plate-code="${p(T.plate_code)}" data-plate-name="${p(T.plate_name)}" title="\u70B9\u51FB\u67E5\u770B ${p(T.plate_name)} \u6210\u5206\u80A1">
                    <div class="cls-fund-bar inflow" style="width:${k}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p(T.plate_name)}</strong>
                    <span class="mono ${Number(T.change_num)>=0?"up":"down"}" style="text-align:right">${p(T.change_str||"--")}</span>
                    <span class="mono up" style="text-align:right;font-weight:700">${p(T.inflow_str||"--")}</span>
                  </div>`}).join(""):'<div class="muted" style="padding:12px;font-size:12px">\u6682\u65E0\u51C0\u6D41\u5165\u6570\u636E</div>'}
        </div>
        <div class="cls-fund-col">
          <div class="cls-fund-hdr"><span class="down">\u4E3B\u529B\u51C0\u6D41\u51FA Top ${u.length}</span><span class="dim mono" style="font-weight:500">\u6DA8\u8DCC / \u51C0\u989D</span></div>
          ${u.length?u.map(T=>{let k=Math.min(100,Math.round(Math.abs(Number(T.inflow_num)||0)/y*100));return`
                  <div class="cls-fund-row cls-plate-clickable" data-plate-code="${p(T.plate_code)}" data-plate-name="${p(T.plate_name)}" title="\u70B9\u51FB\u67E5\u770B ${p(T.plate_name)} \u6210\u5206\u80A1">
                    <div class="cls-fund-bar outflow" style="width:${k}%"></div>
                    <strong style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p(T.plate_name)}</strong>
                    <span class="mono ${Number(T.change_num)>=0?"up":"down"}" style="text-align:right">${p(T.change_str||"--")}</span>
                    <span class="mono down" style="text-align:right;font-weight:700">${p(T.inflow_str||"--")}</span>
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
      ${s.map(T=>`
        <div class="cls-wind-card" style="margin-bottom:8px;border-left:3px solid var(--up)">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
            <strong style="font-size:14px">${p(T.title)}</strong>
            <div style="display:flex;gap:5px">
              ${T.hot?`<span class="badge badge-up mono">\u70ED\u5EA6 ${p(T.hot)}</span>`:""}
              ${T.continued?`<span class="badge badge-warn mono">\u6301\u7EED ${p(T.continued)}</span>`:""}
            </div>
          </div>
          ${T.desc?`<div class="muted" style="font-size:12px;line-height:1.5">${p(T.desc)}</div>`:""}
          ${(T.plates||[]).map(k=>`
            <div style="padding-top:6px;border-top:1px solid var(--border-subtle);display:flex;flex-direction:column;gap:5px">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;font-size:12px">
                <div>
                  <button type="button" class="btn btn-sm" style="padding:2px 7px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${p(k.plate_code)}" data-plate-name="${p(k.plate_name)}">${p(k.plate_name)} \u2192</button>
                  ${k.rise_count?`<span class="badge badge-up mono" style="margin-left:5px">${p(k.rise_count)}\u6DA8\u505C</span>`:""}
                  ${k.rise_range!==null?`<span class="mono ${Number(k.rise_range)>=0?"up":"down"}" style="margin-left:5px;font-weight:700">${Number(k.rise_range)>=0?"+":""}${Number(k.rise_range).toFixed(2)}%</span>`:""}
                </div>
                ${k.reason?`<span class="dim" style="font-size:11px">${p(k.reason)}</span>`:""}
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:6px">
                ${(k.faucets||[]).map(O=>`
                  <button type="button" class="stock-pill" data-jump-name="${p(O.name)}" data-jump-code="${p(O.symbol||O.code)}">
                    <span>${p(O.name)}</span>
                    ${O.rise_range!==null?`<span class="mono ${Number(O.rise_range)>=0?"up":"down"}" style="font-size:10px;margin-left:3px">${Number(O.rise_range)>=0?"+":""}${Number(O.rise_range).toFixed(1)}%</span>`:""}
                    ${O.reason?`<span class="stock-pill-plate">${p(O.reason)}</span>`:""}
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
        ${r.map(T=>`
          <div class="cls-wind-card">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:6px">
              ${T.plate_code?`<button type="button" class="btn btn-sm" style="padding:2px 7px;font-size:12.5px;font-weight:700;color:var(--accent)" data-plate-code="${p(T.plate_code)}" data-plate-name="${p(T.title)}">${p(T.title)} \u2192</button>`:`<strong style="font-size:13px">${p(T.title)}</strong>`}
              ${T.hot?`<span class="badge badge-up mono">\u70ED\u5EA6 ${p(T.hot)}</span>`:""}
            </div>
            ${T.interpret?`<div class="muted" style="font-size:11.5px;line-height:1.45">${p(T.interpret)}</div>`:""}
            ${Array.isArray(T.faucets)&&T.faucets.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:2px">
                    ${T.faucets.map(k=>`
                      <button type="button" class="stock-pill" data-jump-name="${p(k.name)}" data-jump-code="${p(k.symbol||k.code)}">
                        <span>${p(k.name)}</span>
                        ${k.rise_range!==null?`<span class="mono ${Number(k.rise_range)>=0?"up":"down"}" style="font-size:10px;margin-left:3px">${Number(k.rise_range)>=0?"+":""}${Number(k.rise_range).toFixed(1)}%</span>`:""}
                      </button>`).join("")}
                  </div>`:""}
          </div>`).join("")}
      </div>
    </div>`:"",A=i?`
    <div class="panel" style="padding:10px 12px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:4px">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge badge-neutral">\u5E02\u573A\u98CE\u683C</span>
          <strong style="font-size:13px">${p(i.title||i.index_name)}</strong>
          ${i.index_name?`<span class="mono dim" style="font-size:11px">${p(i.index_name)} 30\u65E5</span>`:""}
          ${i.index_change30?`<span class="mono ${String(i.index_change30).startsWith("-")?"down":"up"}" style="font-weight:700;font-size:12px">${p(i.index_change30)}</span>`:""}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:5px">
          ${(i.stacks||[]).map(T=>`
            <button type="button" class="stock-pill" data-jump-name="${p(T.name)}" data-jump-code="${p(T.symbol||T.code)}">
              ${p(T.name)} <span class="mono ${String(T.rise_range).startsWith("-")?"down":"up"}" style="font-size:10px">${p(T.rise_range)}</span>
            </button>`).join("")}
        </div>
      </div>
      ${i.interpret?`<div class="muted" style="font-size:11.5px;line-height:1.45">${p(i.interpret)}</div>`:""}
    </div>`:"";return`${v}${w}${A}${m}${yd(e.us_quotes,!1)}`}function _d(){if(!window.echarts)return;let n=document.getElementById("chart-sector-scatter"),e=g.sectorRadar;if(!n||!e||!Array.isArray(e.fused_ranking)||!e.fused_ranking.length)return;Ht("sectorScatter");let t=window.echarts.init(n);g.charts.sectorScatter=t;let s=Y("--text-muted")||"#a1a1aa",r=Y("--border")||"#27272a",i=Y("--border-subtle")||"rgba(255,255,255,0.06)",o=Y("--surface")||"#18181b",c=Y("--text")||"#f4f4f5",l=e.fused_ranking.filter(h=>h.change_pct!==null&&h.net_yi!==null).slice(0,22),u=Math.max(100,...l.map(h=>Number(h.kpl_strength)||0));t.setOption({animation:!1,tooltip:{trigger:"item",backgroundColor:o,borderColor:r,textStyle:{color:c,fontSize:11},formatter:h=>{let y=h.data?.raw;if(!y)return"";let m=`${y.change_pct>=0?"+":""}${y.change_pct.toFixed(2)}%`,v=`${y.net_yi>=0?"+":""}${y.net_yi.toFixed(2)}\u4EBF`,w=y.kpl_strength>0?`<div>\u5F00\u76D8\u5566\u5F3A\u5EA6\uFF1A<b>${y.kpl_strength}</b></div>`:"",A=y.zt_count>0?`<div>\u6DA8\u505C\u5BB6\u6570\uFF1A<b>${y.zt_count}</b></div>`:"",T=y.leader?.name?`<div>\u98CE\u5411\u6807\uFF1A${p(y.leader.name)}</div>`:"";return`<div style="font-family:monospace"><div><b>${p(y.name)}</b>\uFF08\u7EFC\u5408 ${y.score} \u5206\uFF09</div><div>\u6DA8\u5E45\uFF1A<b>${m}</b> | \u4E3B\u529B\uFF1A<b>${v}</b></div>${w}${A}${T}</div>`}},grid:{left:48,right:20,top:24,bottom:32},xAxis:{type:"value",name:"\u6DA8\u5E45%",nameLocation:"end",nameTextStyle:{color:s,fontSize:10},axisLabel:{color:s,fontSize:10},splitLine:{lineStyle:{color:i}},axisLine:{lineStyle:{color:r}}},yAxis:{type:"value",name:"\u51C0\u989D(\u4EBF)",nameTextStyle:{color:s,fontSize:10},axisLabel:{color:s,fontSize:10},splitLine:{lineStyle:{color:i}},axisLine:{lineStyle:{color:r}}},series:[{type:"scatter",symbolSize:(h,y)=>{let m=y?.data?.raw||{};return m.kpl_strength>0?Math.max(14,Math.min(36,12+m.kpl_strength/u*24)):Math.max(12,Math.min(26,12+(m.zt_count||0)*1.6))},label:{show:!0,position:"top",color:c,fontSize:10,formatter:h=>String(h.data?.raw?.name||"").slice(0,5)},labelLayout:{hideOverlap:!0},data:l.map(h=>({value:[h.change_pct,h.net_yi],raw:h,itemStyle:{color:h.is_resonant&&h.net_yi>=0?"rgba(244,63,94,0.82)":h.net_yi>=0?"rgba(245,158,11,0.78)":"rgba(16,185,129,0.75)",borderColor:h.is_resonant?"#fff":"transparent",borderWidth:h.is_resonant?1.2:0}})),markLine:{symbol:"none",silent:!0,lineStyle:{color:s,type:"dashed",width:1,opacity:.6},label:{show:!1},data:[{xAxis:0},{yAxis:0}]}}]}),t.on("click",h=>{let y=h?.data?.raw;y&&(y.cls_code?wd(y.cls_code,y.name):j(`\u300C${y.name}\u300D\u4E3A\u5F00\u76D8\u5566\u72EC\u6709\u6307\u6570\uFF0C\u6682\u4E0D\u652F\u6301\u8D22\u8054\u793E\u6210\u5206\u80A1\u4E0B\u94BB`,2500))})}function _y(){if(g.sectorRadarLoading&&!g.sectorRadar)return'<div class="fp-empty-card"><div class="spinner" style="margin:0 auto 10px"></div><strong>\u6B63\u5728\u878D\u5408\u5F00\u76D8\u5566\u5F3A\u5EA6\u4E0E\u8D22\u8054\u793E\u677F\u5757\u6570\u636E...</strong></div>';let n=g.sectorRadar;if(!n||!n.available)return`
      <div class="fp-empty-card">
        <strong>\u677F\u5757\u4E3B\u7EBF\u4E0E\u98CE\u5411\u6807 \xB7 \u6682\u65E0\u6570\u636E</strong>
        <p class="muted" style="margin-top:6px;font-size:12px">\u70B9\u51FB\u4E0B\u65B9\u6309\u94AE\u62C9\u53D6\u5F00\u76D8\u5566\u5F3A\u5EA6\u699C\u4E0E\u8D22\u8054\u793E\u5B9E\u65F6\u677F\u5757\u5168\u666F\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="sec-refresh-btn" style="margin-top:10px">\u52A0\u8F7D\u53CC\u6E90\u677F\u5757\u6570\u636E</button>
      </div>`;let e=g.sectorRankMode||"fused",t=Array.isArray(n.bellwethers)?n.bellwethers:[],s=Array.isArray(n.cls_up_num)?n.cls_up_num:[],r=g.selectedZtPlateCode||s[0]?.cls_code||"",i=g.ztPlateStocksCache[r]||[],o=t.length?`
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
        ${t.map(m=>{let v=m.change_pct,w=v!=null&&Number.isFinite(Number(v));return`
            <div class="sec-bw-card" data-bw-code="${p(m.code)}" data-bw-name="${p(m.name)}">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:4px">
                <span class="badge ${p(m.role_cls||"badge-neutral")}" style="font-size:9.5px;padding:1px 5px">${p(m.role)}</span>
                ${w?`<span class="mono ${Number(v)>=0?"up":"down"}" style="font-size:11.5px;font-weight:800">${Number(v)>=0?"+":""}${Number(v).toFixed(1)}%</span>`:'<span class="dim" style="font-size:10px">--</span>'}
              </div>
              <div style="display:flex;align-items:baseline;justify-content:space-between;gap:4px">
                <strong style="font-size:13px">${p(m.name)}</strong>
                <span class="mono dim" style="font-size:10px">${p(m.code)}</span>
              </div>
              <div style="font-size:10.5px;color:var(--accent);overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p(m.plate_name||"")}</div>
              <div class="dim" style="font-size:10px;line-height:1.3;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${p(m.reason||"")}</div>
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
    </div>`,l="",u="";if(e==="kpl")u='<th>#</th><th>\u677F\u5757\uFF08\u5F00\u76D8\u5566\uFF09</th><th style="text-align:right">\u5F3A\u5EA6</th><th style="text-align:right">\u6DA8\u5E45</th><th style="text-align:right">\u4E3B\u529B\u51C0\u989D</th><th style="text-align:right">\u6210\u4EA4\u989D</th><th style="text-align:right">\u91CF\u6BD4</th>',l=(n.kpl_ranking||[]).map(m=>`
      <tr>
        <td class="mono dim">${m.rank}</td>
        <td><strong>${p(m.name)}</strong></td>
        <td class="mono up" style="text-align:right"><strong>${m.strength}</strong></td>
        <td class="mono ${m.change_pct>=0?"up":"down"}" style="text-align:right;font-weight:700">${m.change_pct>=0?"+":""}${m.change_pct.toFixed(2)}%</td>
        <td class="mono ${m.net_yi>=0?"up":"down"}" style="text-align:right">${m.net_yi>=0?"+":""}${m.net_yi.toFixed(2)}\u4EBF</td>
        <td class="mono muted" style="text-align:right">${m.amount_yi.toFixed(0)}\u4EBF</td>
        <td class="mono muted" style="text-align:right">${m.vol_ratio.toFixed(2)}</td>
      </tr>`).join("");else if(e==="concept"||e==="industry"){let m=e==="industry"?n.cls_industries||[]:n.cls_concepts||[];u='<th>#</th><th>\u677F\u5757\uFF08\u70B9\u51FB\u4E0B\u94BB\uFF09</th><th style="text-align:right">\u6DA8\u5E45</th><th style="text-align:right">\u4E3B\u529B\u51C0\u989D</th><th style="text-align:center">\u6DA8:\u8DCC</th><th style="text-align:center">\u6DA8\u505C</th><th>\u9886\u6DA8\u98CE\u5411\u6807</th>',l=m.map(v=>`
      <tr>
        <td class="mono dim">${v.rank}</td>
        <td><button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${p(v.cls_code)}" data-plate-name="${p(v.name)}">${p(v.name)} \u2192</button></td>
        <td class="mono ${v.change_pct>=0?"up":"down"}" style="text-align:right;font-weight:700">${v.change_pct>=0?"+":""}${v.change_pct.toFixed(2)}%</td>
        <td class="mono ${v.net_yi>=0?"up":"down"}" style="text-align:right">${v.net_yi>=0?"+":""}${v.net_yi.toFixed(2)}\u4EBF</td>
        <td class="mono muted" style="text-align:center;font-size:11px"><span class="up">${v.up_count}</span>:<span class="down">${v.down_count}</span></td>
        <td class="mono up" style="text-align:center;font-weight:700">${v.zt_count}</td>
        <td>${v.leader?`<button type="button" class="stock-pill" data-bw-code="${p(v.leader.code)}" data-bw-name="${p(v.leader.name)}">${p(v.leader.name)} <span class="mono ${v.leader.change_pct>=0?"up":"down"}" style="font-size:10px">${v.leader.change_pct>=0?"+":""}${v.leader.change_pct.toFixed(1)}%</span></button>`:"--"}</td>
      </tr>`).join("")}else u='<th>#</th><th>\u677F\u5757 / \u5171\u632F\u6807\u7B7E</th><th style="text-align:left">\u4E3B\u7EBF\u5206</th><th style="text-align:right">\u5F3A\u5EA6</th><th style="text-align:right">\u6DA8\u5E45</th><th style="text-align:right">\u4E3B\u529B\u51C0\u989D</th><th style="text-align:center">\u6DA8\u505C</th><th>\u9886\u6DA8\u98CE\u5411\u6807</th>',l=(n.fused_ranking||[]).map((m,v)=>`
      <tr>
        <td class="mono dim">${v+1}</td>
        <td style="min-width:130px">
          <div>
            ${m.cls_code?`<button type="button" class="btn btn-sm" style="padding:1px 6px;font-size:12px;color:var(--accent);font-weight:700" data-plate-code="${p(m.cls_code)}" data-plate-name="${p(m.name)}">${p(m.name)} \u2192</button>`:`<strong>${p(m.name)}</strong>`}
          </div>
          ${m.tags?.length?`<div style="display:flex;gap:3px;flex-wrap:wrap;margin-top:3px">${m.tags.map(w=>`<span class="badge ${p(w.cls)}" style="font-size:9px;padding:1px 4px">${p(w.label)}</span>`).join("")}</div>`:""}
        </td>
        <td>
          <div class="sec-score-bar">
            <span class="sec-score-track"><span class="sec-score-fill" style="width:${m.score}%"></span></span>
            <strong class="mono">${m.score}</strong>
          </div>
        </td>
        <td class="mono muted" style="text-align:right">${m.kpl_strength>0?m.kpl_strength:"--"}</td>
        <td class="mono ${m.change_pct>=0?"up":"down"}" style="text-align:right;font-weight:700">${m.change_pct>=0?"+":""}${m.change_pct.toFixed(2)}%</td>
        <td class="mono ${m.net_yi>=0?"up":"down"}" style="text-align:right">${m.net_yi!==0?`${m.net_yi>=0?"+":""}${m.net_yi.toFixed(2)}\u4EBF`:"--"}</td>
        <td class="mono up" style="text-align:center;font-weight:700">${m.zt_count>0?m.zt_count:"--"}</td>
        <td>${m.leader?`<button type="button" class="stock-pill" data-bw-code="${p(m.leader.code)}" data-bw-name="${p(m.leader.name)}">${p(m.leader.name)}</button>`:"--"}</td>
      </tr>`).join("");let h=`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u53CC\u6E90\u5171\u632F\u4E3B\u7EBF\u8BC4\u5206\u699C</div>
          <span class="badge badge-warn">\u5F00\u76D8\u5566\u5F3A\u5EA6 \xD7 \u8D22\u8054\u793E\u8D44\u91D1/\u5BBD\u5EA6</span>
        </div>
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          ${[["fused","\u7EFC\u5408\u5171\u632F"],["kpl","\u5F00\u76D8\u5566\u5F3A\u5EA6"],["concept","\u8D22\u8054\u793E\u6982\u5FF5"],["industry","\u884C\u4E1A\u4E3B\u7EBF"]].map(([m,v])=>`<button type="button" class="chip ${e===m?"active":""}" data-sec-rmode="${m}">${v}</button>`).join("")}
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr>${u}</tr></thead>
          <tbody>${l}</tbody>
        </table>
      </div>
    </div>`,y=s.length?`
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
          ${s.slice(0,16).map(m=>`
            <button type="button" class="sec-zt-pitem ${m.cls_code===r?"active":""}" data-zt-pcode="${p(m.cls_code)}">
              <span>${p(m.name)}</span>
              <span class="badge badge-up mono" style="font-size:10px">${m.up_num}\u5BB6</span>
            </button>`).join("")}
        </div>
        <div class="sec-zt-right">
          ${g.ztPlateStocksLoading&&!i.length?'<div class="muted" style="padding:40px 0;text-align:center;font-size:12px">\u6B63\u5728\u52A0\u8F7D\u6DA8\u505C\u660E\u7EC6...</div>':i.length?`
                <div style="display:flex;flex-wrap:wrap;gap:6px">
                  ${i.map(m=>`
                    <button type="button" class="stock-pill" data-bw-code="${p(m.code)}" data-bw-name="${p(m.name)}" style="padding:5px 9px">
                      <strong>${p(m.name)}</strong>
                      <span class="mono ${m.change_num>=0?"up":"down"}" style="margin-left:4px;font-size:11px;font-weight:700">${p(m.change)}</span>
                    </button>`).join("")}
                </div>`:'<div class="muted" style="padding:40px 0;text-align:center;font-size:12px">\u70B9\u51FB\u5DE6\u4FA7\u677F\u5757\u67E5\u770B\u5B9E\u65F6\u6DA8\u505C/\u5927\u6DA8\u660E\u7EC6</div>'}
        </div>
      </div>
    </div>`:"";return`${o}${c}${h}${y}`}function ty(n){let e=g.fupanMarketMode,t="";if(e==="sectors")return`${t}${_y()}`;if(e==="cls")return`${t}${yy(n)}`;if(e==="lhb"){let k=n.lhb||{},O=Array.isArray(k.items)?[...k.items]:[],V=Array.isArray(k.seat_matrix)?k.seat_matrix:[],F=k.stock_seats||{},K=g.fupanLhbMode||"matrix",W=g.fupanLhbCat||"all";if(!k.available||!O.length&&!V.length)return`
        ${t}
        <div class="fp-empty-card">
          <strong>\u9F99\u864E\u699C\u52A8\u5411 \xB7 \u6682\u65E0\u5F53\u65E5\u699C\u5355\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6216\u76D8\u540E\u699C\u5355\u5C1A\u672A\u53D1\u5E03\u65F6\u6682\u4E0D\u5C55\u793A\uFF0C\u56DE\u5230\u6700\u65B0\u6536\u76D8\u540E\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u3002
          </p>
        </div>`;let S=L=>{let Z=Number(L)||0,q=Math.abs(Z),qe=Z<0?"-":"";if(q>=1e8)return`${qe}${(q/1e8).toFixed(2)}\u4EBF`;if(q>=1e4){let He=q/1e4;return`${qe}${He>=100?Math.round(He):He.toFixed(1)}\u4E07`}return`${qe}${Math.round(q)}\u5143`},b={inst:{text:"\u673A\u6784",cls:"lhb-cat-inst"},north:{text:"\u5317\u5411",cls:"lhb-cat-north"},youzi:{text:"\u6E38\u8D44",cls:"lhb-cat-youzi"},foreign:{text:"\u5916\u8D44",cls:"lhb-cat-foreign"},quant:{text:"\u91CF\u5316",cls:"lhb-cat-quant"},retail:{text:"\u6563\u6237",cls:"lhb-cat-retail"}},E=V.filter(L=>W==="all"?!0:W==="inst"?L.category==="inst"||L.category==="north":W==="quant"?L.category==="quant"||L.category==="foreign":L.category===W),x=g.selectedLhbStock,C=x?O.find(L=>L.code===x):null,P=x?F[x]:null,I=x?`
        <div id="lhb-stock-drawer" class="panel" style="border-left:3px solid var(--accent)">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:15px">${p(C?.name||x)}</strong>
              <span class="mono dim" style="margin-left:6px">${p(C?.symbol||x)}</span>
              ${C?.is_3day?'<span class="lhb-tag-3d" style="margin-left:5px;padding:1px 4px">3\u65E5</span>':""}
              ${C?`<span class="mono ${C.change_pct>=0?"up":"down"}" style="margin-left:8px;font-weight:700">${C.change_pct>=0?"+":""}${C.change_pct.toFixed(2)}%</span>`:""}
            </div>
            <button type="button" class="icon-btn" id="lhb-close-drawer" aria-label="\u5173\u95ED\u5E2D\u4F4D\u8BE6\u60C5">\u2715</button>
          </div>
          ${C?.reason?`<div class="item-desc" style="margin-top:4px">${p(C.reason)}</div>`:""}
          ${(C?.seat_tags||[]).length?`<div class="lhb-seat-row-tags" style="margin-top:6px">
                  ${C.seat_tags.map(L=>`<span class="lhb-cat-badge ${b[L.category]?.cls||"lhb-cat-quant"}">${p(L.label)}</span>`).join("")}
                </div>`:""}
          <div class="grid-2" style="margin-top:10px">
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="up">\u4E70\u5165\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(P?.buy||[]).slice(0,5).map(L=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${L.tag?`<span class="lhb-cat-badge ${b[L.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${p(L.tag)}</span>`:""}
                    <span class="muted">${p(L.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono up" style="white-space:nowrap">${S(L.buy_amt)}</strong>
                </div>`).join("")||'<div class="dim" style="font-size:11px">\u6682\u65E0\u660E\u7EC6</div>'}
            </div>
            <div class="mini-card">
              <div class="item-desc" style="margin-bottom:6px"><strong class="down">\u5356\u51FA\u524D\u4E94\u5E2D\u4F4D</strong></div>
              ${(P?.sell||[]).slice(0,5).map(L=>`
                <div style="display:flex;justify-content:space-between;gap:8px;padding:4px 0;border-bottom:1px solid var(--border-subtle);font-size:11px">
                  <div style="min-width:0">
                    ${L.tag?`<span class="lhb-cat-badge ${b[L.category]?.cls||"lhb-cat-quant"}" style="margin-right:4px">${p(L.tag)}</span>`:""}
                    <span class="muted">${p(L.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</span>
                  </div>
                  <strong class="mono down" style="white-space:nowrap">-${S(L.sell_amt)}</strong>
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
            <span class="badge badge-accent">${g.activeHistoryDate?"\u5386\u53F2\u56DE\u653E":"\u5F53\u65E5\u4E0A\u699C"} ${O.length} \u53EA \xB7 ${p(k.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            <button type="button" class="chip ${K==="matrix"?"active":""}" data-fp-lhb="matrix">\u5E2D\u4F4D\u77E9\u9635</button>
            <button type="button" class="chip ${K==="stocks"?"active":""}" data-fp-lhb="stocks">\u80A1\u7968</button>
            <button type="button" class="chip ${K==="dept"?"active":""}" data-fp-lhb="dept">\u8425\u4E1A\u90E8</button>
            <button type="button" class="chip ${K==="range"?"active":""}" data-fp-lhb="range">\u533A\u95F4\u699C</button>
          </div>
        </div>
        ${K==="matrix"?`<div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:2px">
                ${[["all",`\u5168\u90E8(${V.length})`],["inst","\u673A\u6784/\u5317\u5411"],["youzi","\u4E00\u7EBF\u6E38\u8D44"],["quant","\u5916\u8D44/\u91CF\u5316"],["retail","\u6563\u6237\u5E2D\u4F4D"]].map(([L,Z])=>`<button type="button" class="btn btn-sm ${W===L?"btn-primary":""}" style="padding:3px 9px;font-size:11px;white-space:nowrap" data-fp-lhbcat="${L}">${Z}</button>`).join("")}
              </div>`:K==="range"?`<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
                  ${[3,5,10].map(L=>`<button type="button" class="btn btn-sm ${g.lhbRangeDays===L?"btn-primary":""}" style="padding:3px 10px;font-size:11px" data-lhb-rdays="${L}">\u8FD1${L}\u65E5</button>`).join("")}
                  <span class="dim" style="font-size:11px;margin-left:4px">\u6392\u5E8F\uFF1A</span>
                  <button type="button" class="btn btn-sm ${g.lhbRangeSort==="days"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="days">\u6309\u4E0A\u699C\u5929\u6570</button>
                  <button type="button" class="btn btn-sm ${g.lhbRangeSort==="net"?"btn-primary":""}" style="padding:3px 9px;font-size:11px" data-lhb-rsort="net">\u6309\u533A\u95F4\u51C0\u4E70</button>
                </div>`:""}
        <div class="dim" style="font-size:10px;margin-top:6px">
          \u6E38\u8D44\u6807\u7B7E\u6309\u8FD1\u4E00\u5E74\u516C\u5F00\u62A5\u9053\u6574\u7406\uFF08\u5DF2\u9002\u914D\u56FD\u6CF0\u6D77\u901A\u66F4\u540D\uFF09\uFF1B\u70B9\u51FB\u4EFB\u610F\u80A1\u7968\u5F39\u51FA <strong>65\u65E5 K \u7EBF\u7EA2\u300C\u699C\u300D\u6253\u70B9 + \u4E70\u5356\u8425\u4E1A\u90E8\u53CC\u884C\u91D1\u989D</strong> \u8BE6\u60C5\u3002
        </div>
      </div>`;if(K==="matrix")return`
        ${t}
        ${Te}
        <div class="lhb-matrix">
          ${E.map(L=>{let Z=b[L.category]||b.quant;return`
                <div class="lhb-row">
                  <div class="lhb-seat-col" title="${p(L.tag_note||"")}">
                    <div class="lhb-seat-sticky">
                      <span class="lhb-cat-badge ${Z.cls}">${Z.text}</span>
                      <div class="lhb-seat-name">${p(L.label)}</div>
                      ${L.buy_total>0?`<div class="lhb-seat-stat mono up">\u4E70: ${S(L.buy_total)}</div>`:""}
                      ${L.sell_total<0?`<div class="lhb-seat-stat mono down">\u5356: ${S(L.sell_total)}</div>`:""}
                    </div>
                  </div>
                  <div class="lhb-stocks-grid">
                    ${(L.stocks||[]).map(q=>`
                      <button type="button" class="lhb-stock-cell" data-lhb-open="${p(q.code)}">
                        <span class="lhb-sname-wrap">
                          <span class="lhb-sname">${p(q.name)}</span>
                          ${q.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </span>
                        <span class="lhb-amt mono ${q.amount>=0?"up":"down"}">(${S(q.amount)})</span>
                      </button>`).join("")}
                  </div>
                </div>`}).join("")}
        </div>`;if(K==="range"){if(g.lhbRangeLoading)return`${t}${Te}<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u805A\u5408\u8FD1 ${g.lhbRangeDays} \u65E5\u9F99\u864E\u699C\u4E0A\u699C\u9891\u6B21...</p></div>`;let L=g.lhbRangeData,Z=Array.isArray(L?.items)?[...L.items]:[];return Z.length?(Z.sort((q,qe)=>g.lhbRangeSort==="net"?qe.net_total-q.net_total:qe.days_count-q.days_count||qe.net_total-q.net_total),`
        ${t}
        ${Te}
        <div class="panel">
          <div class="panel-header" style="flex-wrap:wrap">
            <div class="panel-title">\u8FD1 ${p(L.days)} \u65E5\u53CD\u590D\u4E0A\u699C\u62B1\u56E2\u699C</div>
            <span class="panel-sub mono">${p(L.start_date)} ~ ${p(L.end_date)}</span>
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
                  <tr class="clickable" data-lhb-open="${p(q.code)}" data-lhb-date="${p(q.latest_date)}">
                    <td>
                      <div class="lhb-sname-wrap">
                        <strong>${p(q.name)}</strong>
                        ${q.has_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                      </div>
                      <div class="mono dim" style="font-size:10px">${p(q.code)} \xB7 \u6700\u8FD1 ${p(String(q.latest_date).slice(5))}</div>
                    </td>
                    <td style="text-align:center"><span class="badge ${q.days_count>=3?"badge-up":"badge-warn"} mono">${p(q.days_count)}\u5929</span></td>
                    <td class="mono ${q.net_total>=0?"up":"down"}" style="text-align:right"><strong>${q.net_total>=0?"+":""}${S(q.net_total)}</strong></td>
                    <td class="mono muted" style="text-align:right">${(q.buy_total/1e8).toFixed(2)}/${(q.sell_total/1e8).toFixed(2)}</td>
                    <td class="mono ${q.latest_pct>=0?"up":"down"}" style="text-align:right">${q.latest_pct>=0?"+":""}${q.latest_pct.toFixed(2)}%</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>
        </div>`):`${t}${Te}<div class="fp-empty-card">\u6682\u65E0\u533A\u95F4\u9F99\u864E\u699C\u6570\u636E</div>`}if(K==="dept"){let L=Array.isArray(k.dept_ranking)?k.dept_ranking:[];return`
        ${t}
        ${Te}
        <div class="panel">
          <div class="panel-header">
            <div class="panel-title">\u6D3B\u8DC3\u8425\u4E1A\u90E8\u6392\u884C</div>
            <span class="panel-sub mono">Top ${L.length}\uFF08\u6309\u603B\u6210\u4EA4\u989D\uFF09</span>
          </div>
          ${L.map(Z=>`
            <div class="list-item">
              <div class="item-top" style="flex-wrap:wrap;gap:6px">
                <div style="min-width:0;display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  ${Z.tag?`<span class="lhb-cat-badge ${b[Z.category]?.cls||"lhb-cat-quant"}">${p(Z.tag)}</span>`:""}
                  <strong style="font-size:12px">${p(Z.name.replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""))}</strong>
                </div>
                <div class="mono" style="font-size:11px;display:flex;gap:8px;white-space:nowrap">
                  <span class="up">\u4E70 ${S(Z.buy_total)}</span>
                  <span class="down">\u5356 ${S(Z.sell_total)}</span>
                  <strong class="${Z.net_total>=0?"up":"down"}">\u51C0 ${Z.net_total>=0?"+":""}${S(Z.net_total)}</strong>
                </div>
              </div>
              <div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                ${(Z.stocks||[]).map(q=>`
                  <button type="button" class="stock-pill" data-lhb-open="${p(q.code)}">
                    <span>${p(q.name)}</span>
                    ${q.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                    <span class="mono ${q.net_amt>=0?"up":"down"}" style="font-size:10px">${q.net_amt>=0?"+":""}${S(q.net_amt)}</span>
                  </button>`).join("")}
              </div>
            </div>`).join("")}
        </div>`}let Ne=g.lhbStockSort||{col:"net_amt",dir:"desc"},Dn=(L,Z)=>Number(L[Z])||0,Gt=[...O].sort((L,Z)=>Ne.dir==="asc"?Dn(L,Ne.col)-Dn(Z,Ne.col):Dn(Z,Ne.col)-Dn(L,Ne.col)),Be=L=>Ne.col===L?Ne.dir==="asc"?" \u25B2":" \u25BC":" \u2195",Xe=L=>Ne.col===L?"active":"",lt=L=>Ne.col===L?"lhb-sort-col-active":"";return`
      ${t}
      ${Te}
      <div class="panel">
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>\u80A1\u7968 / \u884C\u4E1A / \u5E2D\u4F4D</th>
                <th class="lhb-sort-th ${Xe("change_pct")}" data-lhb-sort="change_pct" style="text-align:right">\u6DA8\u5E45${Be("change_pct")}</th>
                <th class="lhb-sort-th ${Xe("net_amt")}" data-lhb-sort="net_amt" style="text-align:right">\u51C0\u4E70\u5165${Be("net_amt")}</th>
                <th class="lhb-sort-th ${Xe("turnover_pct")}" data-lhb-sort="turnover_pct" style="text-align:right">\u6362\u624B${Be("turnover_pct")}</th>
                <th class="lhb-sort-th ${Xe("accum_amount")}" data-lhb-sort="accum_amount" style="text-align:right">\u6210\u4EA4\u989D${Be("accum_amount")}</th>
                <th class="lhb-sort-th ${Xe("free_cap")}" data-lhb-sort="free_cap" style="text-align:right">\u6D41\u901A\u5E02\u503C${Be("free_cap")}</th>
                <th class="lhb-sort-th ${Xe("total_cap")}" data-lhb-sort="total_cap" style="text-align:right">\u603B\u5E02\u503C${Be("total_cap")}</th>
              </tr>
            </thead>
            <tbody>
              ${Gt.map(L=>{let Z=`${L.net_amt>=0?"+":""}${S(L.net_amt)}`,q=L.accum_amount>0?S(L.accum_amount):"--",qe=L.free_cap>0?S(L.free_cap):"--",He=L.total_cap>0?S(L.total_cap):"--";return`
                    <tr class="clickable" data-lhb-open="${p(L.code)}">
                      <td>
                        <div class="lhb-sname-wrap">
                          <strong>${p(L.name)}</strong>
                          ${L.is_3day?'<span class="lhb-tag-3d">3\u65E5</span>':""}
                        </div>
                        <div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;font-size:10px">
                          <span class="mono dim">${p(L.code)}</span>
                          ${L.industry?`<span style="color:var(--accent)">${p(L.industry)}</span>`:""}
                        </div>
                        ${(L.seat_tags||[]).length?`<div class="lhb-seat-row-tags">
                                ${L.seat_tags.map(Wr=>`<span class="lhb-cat-badge ${b[Wr.category]?.cls||"lhb-cat-quant"}">${p(Wr.label)}</span>`).join("")}
                              </div>`:""}
                      </td>
                      <td class="mono ${lt("change_pct")} ${L.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${L.change_pct>=0?"+":""}${L.change_pct.toFixed(2)}%</strong></td>
                      <td class="mono ${lt("net_amt")} ${L.net_amt>=0?"up":"down"}" style="text-align:right"><strong>${Z}</strong></td>
                      <td class="mono ${lt("turnover_pct")} muted" style="text-align:right">${L.turnover_pct>0?`${L.turnover_pct.toFixed(1)}%`:"--"}</td>
                      <td class="mono ${lt("accum_amount")}" style="text-align:right">${q}</td>
                      <td class="mono ${lt("free_cap")} muted" style="text-align:right">${qe}</td>
                      <td class="mono ${lt("total_cap")} muted" style="text-align:right">${He}</td>
                    </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>`}let s=Array.isArray(n.theme_summary)?n.theme_summary.slice(0,6):[],r=Array.isArray(n.ladder_stocks)?n.ladder_stocks:[],i=g.fupanThemeFilter,o=s.length?`
      <div class="fp-theme-grid">
        ${s.map((k,O)=>{let V=i===k.name,F=Number(k.amount_yi)||0,K=F>0?`\u6210\u4EA4\u989D${Math.floor(F)}\u4EBF`:"\u70B9\u51FB\u7B5B\u9009\u9AD8\u4EAE";return`
              <button type="button" class="fp-theme-card ${V?"active":""}" data-fp-theme="${p(k.name)}">
                <div class="fp-theme-name tc-${O%6}">${p(k.name)}(${p(k.count)})</div>
                <div class="fp-theme-amt mono">${K}</div>
              </button>`}).join("")}
      </div>
      ${i?`<div style="display:flex;align-items:center;justify-content:space-between;font-size:12px;padding:0 2px">
               <span class="muted">\u5DF2\u7B5B\u9009\u9AD8\u4EAE\u9898\u6750\uFF1A<strong class="up">${p(i)}</strong></span>
               <button type="button" class="btn btn-sm" id="fp-clear-theme">\u6E05\u9664\u7B5B\u9009</button>
             </div>`:""}`:"",c=new Map;r.forEach(k=>{let O=Math.max(1,Number(k.height)||1);c.has(O)||c.set(O,[]),c.get(O).push(k)});let l=[...c.keys()].sort((k,O)=>O-k);l.forEach(k=>{c.get(k).sort((O,V)=>O.is_one_word!==V.is_one_word?O.is_one_word?-1:1:(Number(O.time_sec)||0)-(Number(V.time_sec)||0))});let u=l.length?`
      <div class="fp-matrix">
        ${l.map(k=>{let O=k===1?"\u9996\u677F":`${k}\u677F`,V=c.get(k);return`
              <div class="fp-row">
                <div class="fp-row-label mono">${O}</div>
                <div class="fp-row-cells">
                  ${V.map(F=>{let K=g.selectedFupanStock===F.code,W=!i||F.theme_name===i||F.plate_name===i,S=`tc-${Math.min(5,Math.max(0,Number(F.theme_idx??5)))}`;return`
                        <button type="button" class="fp-cell ${K?"selected":""} ${W?"":"dimmed"}" data-fp-stock="${p(F.code)}">
                          <span class="fp-time mono ${F.is_one_word?"oneword":""}">${p(F.time_label||"--:--")}</span>
                          <span class="fp-sname">${p(F.name)}</span>
                          <span class="fp-splate ${S}">${p(F.plate_name||F.theme_name||"")}</span>
                        </button>`}).join("")}
                </div>
              </div>`}).join("")}
      </div>`:'<div class="fp-empty-card">\u6682\u65E0\u6DA8\u505C\u5929\u68AF\u6570\u636E</div>',h=r.find(k=>k.code===g.selectedFupanStock),y=h?gy(n,h.code,h.name):null,m=Array.isArray(g.snapshot?.focus)?g.snapshot.focus:[],v=h?m.find(k=>k.name===h.name||k.code===h.symbol||String(k.code||"").endsWith(h.code)):null,w=h?`
      <div id="fp-stock-drawer" class="panel" style="border-left:3px solid var(--up)">
        <div class="item-top" style="flex-wrap:wrap">
          <div>
            <strong style="font-size:15px">${p(h.name)}</strong>
            <span class="mono dim" style="margin-left:6px">${p(h.symbol||h.code)}</span>
            <span class="badge badge-up mono" style="margin-left:6px">${p(y?.height_desc||(h.height===1?"\u9996\u677F":`${h.height}\u677F`))}</span>
            <span class="badge badge-neutral" style="margin-left:4px">${p(h.plate_name||h.theme_name||"")}</span>
          </div>
          <button type="button" class="icon-btn" id="fp-close-drawer" aria-label="\u5173\u95ED\u8BE6\u60C5">\u2715</button>
        </div>
        <div class="sub-facts">
          <span class="sub-fact-pill mono">\u5C01\u677F\uFF1A${p(h.time_label||"--:--")}</span>
          <span class="sub-fact-pill mono">\u5B9E\u9645\u6D41\u901A\uFF1A${p(y?.float_yi||h.float_yi||"--")}</span>
          <span class="sub-fact-pill mono">\u5C01\u5355\uFF1A${p(y?.order_yi||h.order_yi||"--")}</span>
          ${y?`<span class="sub-fact-pill">\u5F00\u677F\uFF1A${p(y.opened||"--")}</span>`:""}
          ${y?.turnover_pct?`<span class="sub-fact-pill mono">\u6362\u624B\uFF1A${y.turnover_pct.toFixed(1)}%</span>`:""}
        </div>
        <div class="fp-reason-body">${p(y?.reason_text||h.limit_reason||"\u6682\u65E0\u8BE6\u7EC6\u6DA8\u505C\u903B\u8F91\u8BF4\u660E\uFF0C\u53EF\u5207\u6362\u81F3\u300C\u6DA8\u505C\u539F\u56E0\u300D\u6216\u70B9\u51FB\u4E0B\u65B9\u67E5\u770B K \u7EBF")}</div>
        <div class="drawer-actions">
          <button type="button" class="btn btn-sm" id="fp-open-kline">${v?"\u770B\u65E5 K \u7EBF \u2192":"\u9884\u586B\u89C2\u5BDF\u6C60 \u2192"}</button>
          <button type="button" class="btn btn-primary btn-sm" id="fp-add-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
        </div>
      </div>`:"",A=Array.isArray(g.snapshot?.history)&&g.snapshot.history.length?`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div class="panel-title">\u8FD1 30 \u65E5\u6700\u9AD8\u8FDE\u677F\u9AD8\u5EA6\u6298\u7EBF\u56FE</div>
          <span class="panel-sub">\u6298\u7EBF=\u5386\u53F2\u6700\u9AD8\u677F\u53E3\u5F84 \xB7 \u67F1\u72B6=\u6DA8\u505C\u5BB6\u6570\uFF08\u6781\u503C\u5DF2\u622A\u9876\uFF09\xB7 \u70B9\u51FB\u65E5\u671F\u56DE\u6EAF</span>
        </div>
        <div id="chart-height-fp" class="chart-box" style="height:210px"></div>
      </div>`:"",T=g.activeHistoryDate?"":u0(n.cls,n.date);return`${t}${T}${o}${u}${w}${A}`}var vd={midday:{label:"\u5348\u8BC4",cls:"badge-up",key:!0},close:{label:"\u6536\u8BC4",cls:"badge-up",key:!0},comment:{label:"\u5FEB\u8BC4",cls:"badge-accent",key:!0},turnover:{label:"\u91CF\u80FD",cls:"badge-warn",key:!1},fund:{label:"\u4E3B\u529B\u76D1\u63A7",cls:"badge-warn",key:!1},limit:{label:"\u6DA8\u505C\u8FFD\u8E2A",cls:"badge-up",key:!1}};function vy(n){let e=Array.isArray(n.cls?.telegraph)?n.cls.telegraph:[],t=Array.isArray(n.cls?.watch_telegraph)?n.cls.watch_telegraph:[],s=Array.isArray(n.panmian_highlights)?n.panmian_highlights:[],r=new Map;[...t,...e].forEach(o=>{let c=String(o.id||`${o.time_sec}|${o.title}`),l=r.get(c);l?(l.is_red=l.is_red||o.is_red,l.is_watch=l.is_watch||o.is_watch,!l.watch_type&&o.watch_type&&(l.watch_type=o.watch_type),(o.brief||"").length>(l.brief||"").length&&(l.brief=o.brief)):r.set(c,{...o})});let i=[];return r.forEach(o=>{let c=vd[o.watch_type]||null,l=!!(o.is_watch||Array.isArray(o.categories)&&o.categories.includes("watch")||c),u=c?c.label:o.is_red?"\u52A0\u7EA2\u5FEB\u8BAF":l?"\u770B\u76D8":"\u8D22\u8054\u793E",h=c?c.cls:o.is_red?"badge-up":l?"badge-accent":"badge-neutral";i.push({id:o.id||"",origin:"cls",is_red:!!o.is_red,is_watch:l,watch_type:o.watch_type||"",is_key_recap:!!c?.key,time_sec:Number(o.time_sec)||0,time_label:o.time_label||zr(o.time_sec),badge:u,badge_cls:h,title:o.title||"",body:o.brief||"",plates:(o.plates||[]).map(y=>y.name).filter(Boolean),stocks:(o.stocks||[]).map(y=>({name:y.name,code:y.symbol||y.code}))})}),s.forEach(o=>{let c=(Array.isArray(o.stocks)?o.stocks:[]).slice(0,6).map(l=>({name:Array.isArray(l)?l[1]:l?.name||l?.Name||"",code:Array.isArray(l)?l[0]:l?.code||l?.Code||""})).filter(l=>l.name);i.push({origin:"kpl",is_red:Number(o.tag_type)===2,is_watch:!1,watch_type:"",is_key_recap:!1,time_sec:Number(o.time_sec)||0,time_label:o.time_label||zr(o.time_sec),badge:o.tag_name||"\u76D8\u9762\u5F02\u52A8",badge_cls:Number(o.tag_type)===2?"badge-warn":"badge-neutral",title:o.plate_name||"",body:o.detail||"",plates:o.plate_name?[o.plate_name]:[],stocks:c})}),i.sort((o,c)=>(c.time_sec||0)-(o.time_sec||0)),i}function qr(n){let e=g.clsFeedFilter||"all",t=String(g.clsFeedQuery||"").trim().toLowerCase(),s=vy(n),r=s.filter(i=>!(e==="watch"&&!i.is_watch||e==="red"&&!i.is_red||e==="cls"&&i.origin!=="cls"||e==="kpl"&&i.origin!=="kpl"||t&&![i.title,i.body,...i.plates,...i.stocks.map(c=>`${c.name} ${c.code}`)].join(" ").toLowerCase().includes(t)));return{total:s.length,filtered:r}}function ea(n,e){return e<n?`${e} / ${n} \u6761`:`${n} \u6761`}function ta(n,e=null){let t=e||qr(n).filtered;return t.length?t.slice(0,100).map(s=>`
    <div class="list-item ${s.is_red&&s.origin==="cls"?"cls-red-item":s.is_watch&&s.origin==="cls"?"cls-watch-item":""}">
      <div class="item-top" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="mono dim">${p(s.time_label||"--:--")}</span>
          <span class="badge ${s.badge_cls}">${p(s.badge)}</span>
          ${s.is_watch&&s.is_red&&s.watch_type?'<span class="badge badge-up" style="font-size:9.5px">\u52A0\u7EA2</span>':""}
          ${s.title?`<strong style="font-size:12.5px;${(s.is_red||s.is_key_recap)&&s.origin==="cls"?"color:var(--up)":""}">${p(s.title)}</strong>`:""}
        </div>
        ${s.plates.length&&s.origin==="cls"?`<div style="display:flex;gap:4px;flex-wrap:wrap">${s.plates.slice(0,2).map(r=>`<span class="badge badge-neutral" style="font-size:10px">${p(r)}</span>`).join("")}</div>`:""}
      </div>
      ${s.body&&s.body!==s.title?`<div class="item-desc" style="margin-top:4px">${p(s.body)}</div>`:""}
      ${s.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
              ${s.stocks.slice(0,6).map(r=>`<button type="button" class="stock-pill" data-jump-name="${p(r.name)}" data-jump-code="${p(r.code)}">${p(r.name)}</button>`).join("")}
            </div>`:""}
    </div>`).join(""):'<div class="fp-empty-card" style="margin:8px 0">\u672A\u5339\u914D\u5230\u76F8\u5173\u7535\u62A5\u6216\u76D8\u9762\u5F02\u52A8\uFF08\u53EF\u6E05\u7A7A\u5173\u952E\u8BCD\u6216\u5207\u6362\u7B5B\u9009\uFF09</div>'}function d0(n){let e=g.fupanHighlightMode,t=n.pools||{},s=(t.zb_count||0)+(t.dt_count||0),r=(n.cls?.telegraph?.length||0)+(n.panmian_highlights?.length||0),i=`
    <div class="fp-radios">
      <button type="button" class="fp-radio ${e==="pools"?"active":""}" data-fp-hmode="pools">
        <span>${e==="pools"?"\u25CF":"\u25CB"}</span> \u70B8\u677F/\u8DCC\u505C${s>0?`<span class="mono muted" style="font-size:10px;margin-left:3px">${s}</span>`:""}
      </button>
      <button type="button" class="fp-radio ${e==="drawdown"?"active":""}" data-fp-hmode="drawdown">
        <span>${e==="drawdown"?"\u25CF":"\u25CB"}</span> \u5927\u5E45\u56DE\u64A4
      </button>
    </div>`;if(e==="feed"){let c=g.clsFeedFilter||"all",{total:l,filtered:u}=qr(n);return`
      ${i}
      ${yd(n.cls?.us_quotes,!0)}
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">\u8D22\u8054\u793E\u7535\u62A5 \xD7 \u5F00\u76D8\u5566\u5F02\u52A8 \u878D\u5408\u76F4\u64AD\u6D41</div>
            <span class="badge badge-up">\u52A0\u7EA2\u50AC\u5316 + \u4E2A\u80A1\u53CD\u67E5</span>
          </div>
          <span class="panel-sub mono" id="cls-feed-count">${ea(l,u.length)}</span>
        </div>
        <div class="cls-filter-bar">
          <div style="display:flex;gap:5px;flex-wrap:wrap">
            ${[["all","\u5168\u90E8"],["red","\u4EC5\u52A0\u7EA2"],["cls","\u8D22\u8054\u793E\u5FEB\u8BAF"],["kpl","\u76D8\u9762\u5F02\u52A8"]].map(([h,y])=>`<button type="button" class="chip ${c===h?"active":""}" data-cls-ffilter="${h}">${y}</button>`).join("")}
          </div>
          <input id="cls-feed-search" class="input cls-search-input" type="search" value="${p(g.clsFeedQuery||"")}" placeholder="\u641C\u4E2A\u80A1/\u677F\u5757/\u5173\u952E\u8BCD\u53CD\u67E5\u50AC\u5316..." />
        </div>
        <div id="cls-feed-list">${ta(n,u)}</div>
      </div>`}if(e==="pools"){let c=g.fupanPoolMode==="dt"?"dt":"zb",l=Array.isArray(t.zb)?t.zb:[],u=Array.isArray(t.dt)?t.dt:[],h=Number(t.zb_count??l.length)||0,y=Number(t.dt_count??u.length)||0;if(!t.available&&!l.length&&!u.length)return`
        ${i}
        <div class="fp-empty-card">
          <strong>\u70B8\u677F/\u8DCC\u505C\u6C60 \xB7 \u6682\u65E0\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5F53\u524D\u65E5\u671F\u6682\u672A\u8FD4\u56DE\u4E1C\u8D22\u70B8\u677F\u6216\u8DCC\u505C\u6C60\u6570\u636E\uFF0C\u53EF\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5237\u65B0\u91CD\u8BD5\u3002
          </p>
        </div>`;let m=`
      <div class="panel">
        <div class="panel-header" style="flex-wrap:wrap">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <div class="panel-title">${c==="zb"?"\u4ECA\u65E5\u70B8\u677F\u6C60\uFF08\u89E6\u677F\u672A\u5C01\uFF09":"\u4ECA\u65E5\u8DCC\u505C\u6C60\uFF08\u6309\u5C01\u5355\u964D\u5E8F\uFF09"}</div>
            <span class="badge ${c==="zb"?"badge-warn":"badge-down"}">\u4E1C\u8D22\u76F4\u8FDE ${p(t.date||n.date||"")}</span>
          </div>
          <div style="display:flex;gap:6px">
            <button type="button" class="chip ${c==="zb"?"active":""}" data-fp-pool="zb">\u70B8\u677F\u6C60 (${h})</button>
            <button type="button" class="chip ${c==="dt"?"active":""}" data-fp-pool="dt">\u8DCC\u505C\u6C60 (${y})</button>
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
                  <tr class="clickable" data-jump-name="${p(v.name)}" data-jump-code="${p(v.symbol||v.code)}">
                    <td>
                      <strong>${p(v.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${p(v.code)}</span>
                        ${v.plate?` \xB7 <span style="color:var(--accent)">${p(v.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(v.price||0).toFixed(2)}</div>
                      <div class="${v.change_pct>=0?"up":"down"}" style="font-weight:700">${v.change_pct>=0?"+":""}${Number(v.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono muted" style="text-align:center">${p(v.first_time||"--:--")}</td>
                    <td style="text-align:center;font-size:11px">
                      <span class="badge badge-warn mono">${p(v.open_count||0)}\u6B21</span>
                      ${v.zt_stat?`<div class="dim mono" style="margin-top:2px;font-size:10px">${p(v.zt_stat)}</div>`:""}
                    </td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(v.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(v.turnover_pct||0).toFixed(1)}%</div>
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
                ${u.map(v=>`
                  <tr class="clickable" data-jump-name="${p(v.name)}" data-jump-code="${p(v.symbol||v.code)}">
                    <td>
                      <strong>${p(v.name)}</strong>
                      <div style="font-size:10px" class="dim">
                        <span class="mono">${p(v.code)}</span>
                        ${v.plate?` \xB7 <span style="color:var(--accent)">${p(v.plate)}</span>`:""}
                      </div>
                    </td>
                    <td class="mono" style="text-align:right">
                      <div>${Number(v.price||0).toFixed(2)}</div>
                      <div class="down" style="font-weight:700">${Number(v.change_pct||0).toFixed(2)}%</div>
                    </td>
                    <td class="mono" style="text-align:center;font-size:11px">
                      <div class="muted">${p(v.last_time||"--:--")}</div>
                      <div class="down" style="font-size:10px">${Number(v.days||1)>1?`\u8FDE\u8DCC${v.days}\u5929`:"\u9996\u677F\u8DCC\u505C"}</div>
                    </td>
                    <td class="mono down" style="text-align:right"><strong>${Number(v.fund_wan||0).toLocaleString("zh-CN")}</strong></td>
                    <td class="mono muted" style="text-align:center">${p(v.open_count||0)}</td>
                    <td class="mono" style="text-align:right;font-size:11px">
                      <div>${Number(v.amount_yi||0).toFixed(2)}\u4EBF</div>
                      <div class="dim">${Number(v.turnover_pct||0).toFixed(1)}%</div>
                    </td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:'<div class="fp-empty-card">\u5F53\u65E5\u6682\u65E0\u8DCC\u505C\u4E2A\u80A1</div>'}
      </div>`;return`${i}${m}`}if(e==="drawdown"){let c=n.drawdown||{},l=Array.isArray(c.items)?[...c.items]:[],u=g.fupanDrawdownSort||"dd",h=l.sort((y,m)=>u==="pct"?y.change_pct-m.change_pct:y.max_drawdown_pct-m.max_drawdown_pct);return!c.available||!h.length?`
        ${i}
        <div class="fp-empty-card">
          <strong>\u5927\u5E45\u56DE\u64A4 \xB7 \u6682\u65E0\u5F53\u65E5\u5B9E\u7B97\u6570\u636E</strong>
          <p class="muted" style="margin-top:6px;font-size:12px">
            \u5386\u53F2\u56DE\u653E\u6A21\u5F0F\u6682\u4E0D\u56DE\u7B97\u76D8\u4E2D\u6700\u9AD8\u4EF7\u56DE\u64A4\uFF1B\u56DE\u5230\u6700\u65B0\u4EA4\u6613\u65E5\u5E76\u70B9\u51FB\u53F3\u4E0A\u89D2 \u21BB \u5373\u53EF\u5B9E\u65F6\u8BA1\u7B97\u6628\u65E5\u6DA8\u505C + \u4ECA\u65E5\u70B8\u677F\u80A1\u7684\u6700\u5927\u56DE\u64A4\u3002
          </p>
        </div>`:`
      ${i}
      <div class="alert-bar amber" style="font-size:12px">
        <strong>(${h.length}\u4E2A)</strong> \u7EDF\u8BA1\u53E3\u5F84\uFF1A\u6628\u65E5\u6DA8\u505C(${p(c.prev_date||"")}) + \u4ECA\u65E5\u70B8\u677F\u80A1\uFF08\u5171 ${p(c.pool_count||h.length)} \u53EA\uFF09\uFF0C\u6309 <strong>(\u6536\u76D8\u4EF7 / \u5F53\u65E5\u6700\u9AD8\u4EF7 - 1)</strong> \u5B9E\u65F6\u8BA1\u7B97\uFF08\u4E0E\u5F00\u76D8\u5566\u516C\u5F0F\u4E00\u81F4\uFF09\u3002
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
              ${h.map(y=>`
                <tr class="clickable" data-jump-name="${p(y.name)}" data-jump-code="${p(y.symbol||y.code)}">
                  <td><strong>${p(y.name)}</strong><div class="mono dim" style="font-size:10px">${p(y.code)}</div></td>
                  <td class="mono ${y.change_pct>=0?"up":"down"}" style="text-align:right"><strong>${y.change_pct>=0?"+":""}${y.change_pct.toFixed(2)}%</strong></td>
                  <td class="mono down" style="text-align:right"><strong>${y.max_drawdown_pct.toFixed(2)}%</strong></td>
                  <td style="font-size:11px">
                    <span style="color:var(--accent)">${p(y.plate||"--")}</span>
                    <div class="dim">${p(y.source_tag||"")}</div>
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>`}let o=Array.isArray(n.panmian_highlights)?n.panmian_highlights:[];return o.length?`
    ${i}
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u76D8\u9762\u4EAE\u70B9\u65F6\u95F4\u7EBF</div>
        <span class="panel-sub mono">${o.length} \u6761</span>
      </div>
      ${o.map(c=>`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <span class="mono dim">${p(c.time_label||zr(c.time_sec))}</span>
              <span class="badge ${c.tag_type===2?"badge-up":"badge-neutral"}" style="margin-left:6px">${p(c.tag_name||"\u5F02\u52A8")}</span>
              ${c.plate_name?`<strong style="margin-left:6px;font-size:12px">${p(c.plate_name)}</strong>`:""}
            </div>
          </div>
          <div class="item-desc">${p(c.detail||"")}</div>
          ${Array.isArray(c.stocks)&&c.stocks.length?`<div style="display:flex;flex-wrap:wrap;gap:5px;margin-top:6px">
                  ${c.stocks.slice(0,6).map(l=>{let u=Array.isArray(l)?l[1]:l?.name||l?.Name||"",h=Array.isArray(l)?l[0]:l?.code||l?.Code||"";return u?`<button type="button" class="stock-pill" data-jump-name="${p(u)}" data-jump-code="${p(h)}">${p(u)}</button>`:""}).join("")}
                </div>`:""}
        </div>`).join("")}
    </div>`:`${i}<div class="fp-empty-card">\u6682\u65E0\u76D8\u9762\u4EAE\u70B9\u65F6\u95F4\u7EBF\u6570\u636E</div>`}function h0(n){let e=n.market_stats||{},t=n.dist_bins||{},s=Number(t.up_num)||Number(e.zt_count)||0,r=Number(t.down_num)||Number(e.dt_count)||0,i=Number(e.yesterday_zt_perf||0),o=String(g.fupanReasonQuery||"").trim().toLowerCase(),c=Array.isArray(n.plate_reasons)?n.plate_reasons:[],l=c.map(u=>{if(!o)return u;let h=String(u.plate_name||"").toLowerCase().includes(o),y=(u.stocks||[]).filter(m=>h||String(m.name||"").toLowerCase().includes(o)||String(m.code||"").toLowerCase().includes(o)||String(m.plate_tag||"").toLowerCase().includes(o)||String(m.reason_text||"").toLowerCase().includes(o));return{...u,stocks:y}}).filter(u=>(u.stocks||[]).length>0);return`
    <div style="display:flex;gap:8px;align-items:center">
      <input id="fp-reason-search" class="input" type="search" placeholder="\u8BF7\u8F93\u5165\u677F\u5757/\u4E2A\u80A1/\u6DA8\u505C\u5173\u952E\u5B57\uFF08\u5982 \u91CF\u5B50 / \u6052\u5B9D / \u673A\u5668\u4EBA\uFF09" value="${p(g.fupanReasonQuery)}" />
      ${g.fupanReasonQuery?'<button type="button" class="btn btn-sm" id="fp-reason-clear">\u6E05\u7A7A</button>':""}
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
      ${by(l,c.length>0,o)}
    </div>`}function by(n,e,t){return e?n.length?n.map(s=>`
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
      </div>`}function bs(n){n?.querySelectorAll("[data-jump-name]").forEach(e=>{e.addEventListener("click",()=>Nn(e.getAttribute("data-jump-name"),e.getAttribute("data-jump-code")||""))})}function $e(){let n=document.getElementById("intraday-shell"),e=document.getElementById("tab-strategy");if(!n||!g.snapshot&&!g.fupanla)return;let t=pd(),s=t.market_stats||{},r=g.intradaySub||"sectors",i=t.cls?.emotion||null,o=String(t.cls?.commentary||"").trim(),c=!!(i&&(i.up_count>0||i.down_count>0)),l=c?i.limit_up_count:s.zt_count??0,u=c?i.limit_down_count:s.dt_count??0,h=c?i.up_count:s.up_count??0,y=c?i.down_count:s.down_count??0,m=Number(s.yesterday_zt_perf||0),v=i?`
        ${i.turnover_str?`<span class="dim">|</span><span>\u91CF\u80FD <strong class="mono">${p(i.turnover_str)}</strong>${i.turnover_change_str?`<span class="mono ${String(i.turnover_change_str).startsWith("-")?"down":"up"}" style="font-size:11px;margin-left:2px">(${p(i.turnover_change_str)})</span>`:""}</span>`:""}
        ${i.preview_energy_str?`<span class="dim">|</span><span>\u9884\u6D4B <strong class="mono">${p(i.preview_energy_str)}</strong></span>`:""}
        ${i.up_ratio_str?`<span class="dim">|</span><span>\u5C01\u677F <strong class="mono up">${p(i.up_ratio_str)}</strong></span>`:""}
        ${i.market_degree?`<span class="dim">|</span><span>\u6E29\u5EA6 <strong class="mono ${Number(i.market_degree)>=50?"up":"down"}">${p(i.market_degree)}</strong></span>`:""}`:"",w=o?`
    <div class="cls-commentary-bar">
      <span class="badge badge-accent" style="flex-shrink:0">\u8D22\u8054\u793E\u76D8\u8BC4</span>
      <span class="cls-c-txt">${p(o)}</span>
    </div>`:"",A=r==="cls"?yy(t):r==="abnormal"?"":_y();n.innerHTML=`
    ${l0(t.cls?.indices)}
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        <span class="badge ${c?"badge-up":"badge-neutral"}" style="font-size:10px;padding:1px 5px">${c?"\u5B9E\u65F6\u76D8\u4E2D":"\u76D8\u9762\u5FEB\u7167"}</span>
        <span>\u6DA8\u505C<b class="up mono">${p(l)}</b></span>
        <span class="dim">/</span>
        <span>\u8DCC\u505C<b class="down mono">${p(u)}</b></span>
        <span class="dim">|</span>
        <span>\u6DA8\u8DCC <strong class="up mono">${p(h)}</strong>:<strong class="down mono">${p(y)}</strong></span>
        ${c&&i.yesterday_perf_str?`<span class="dim">|</span><span>\u6628\u677F <strong class="mono ${String(i.yesterday_perf_str).startsWith("-")?"down":"up"}">${p(i.yesterday_perf_str)}</strong></span>`:`<span class="dim">|</span><span>\u6628\u677F <strong class="mono ${m>=0?"up":"down"}">${m>=0?"+":""}${m.toFixed(2)}%</strong></span>`}
        ${v}
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="intraday-refresh-btn" title="\u5237\u65B0\u5B9E\u65F6\u76D8\u9762\u4E0E\u677F\u5757\u4E3B\u7EBF">\u21BB \u5237\u65B0\u5B9E\u65F6</button>
      </div>
    </div>

    ${w}
    ${c0(t.abnormal)}

    <div class="fp-subtabs" role="tablist" aria-label="\u76D8\u4E2D\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${r==="sectors"?"active":""}" data-id-sub="sectors">\u4E3B\u7EBF\u98CE\u5411\u6807</button>
      <button type="button" class="fp-subtab ${r==="cls"?"active":""}" data-id-sub="cls">\u8D44\u91D1\u98CE\u53E3</button>
      <button type="button" class="fp-subtab ${r==="abnormal"?"active":""}" data-id-sub="abnormal">\u5B9E\u65F6\u5F02\u52A8</button>
    </div>

    ${A}
  `,e&&e.classList.toggle("hidden",r!=="abnormal"),document.getElementById("fp-goto-abnormal")?.addEventListener("click",()=>{g.intradaySub="abnormal",$e(),Wt()}),document.getElementById("intraday-refresh-btn")?.addEventListener("click",async T=>{let k=T.currentTarget;k.disabled=!0,k.textContent="\u5237\u65B0\u4E2D\u2026";try{g.ztPlateStocksCache={},await Promise.all([Hr(!0),kn(!0)]),$e(),j("\u5DF2\u5237\u65B0\u6700\u65B0\u76D8\u4E2D\u6570\u636E\u4E0E\u677F\u5757\u4E3B\u7EBF")}catch{j("\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{k.disabled=!1,k.textContent="\u21BB \u5237\u65B0\u5B9E\u65F6"}}),n.querySelectorAll("[data-id-sub]").forEach(T=>{T.addEventListener("click",()=>{let k=T.getAttribute("data-id-sub")||"sectors";if(g.intradaySub=k,k==="sectors"&&!g.sectorRadar&&!g.sectorRadarLoading){kn();return}$e(),k==="abnormal"&&Wt()})}),document.getElementById("sec-refresh-btn")?.addEventListener("click",()=>{g.ztPlateStocksCache={},kn(!0)}),n.querySelectorAll("[data-sec-rmode]").forEach(T=>{T.addEventListener("click",()=>{g.sectorRankMode=T.getAttribute("data-sec-rmode")||"fused",$e()})}),n.querySelectorAll("[data-zt-pcode]").forEach(T=>{T.addEventListener("click",()=>{let k=T.getAttribute("data-zt-pcode");k&&gd(k)})}),n.querySelectorAll("[data-cls-fdays]").forEach(T=>{T.addEventListener("click",()=>{g.clsFundDays=T.getAttribute("data-cls-fdays")==="d5"?"d5":"d1",$e()})}),n.querySelectorAll("[data-plate-code]").forEach(T=>{T.addEventListener("click",()=>{let k=T.getAttribute("data-plate-code")||"",O=T.getAttribute("data-plate-name")||k;k&&wd(k,O)})}),n.querySelectorAll("[data-bw-code]").forEach(T=>{T.addEventListener("click",()=>{let k=T.getAttribute("data-bw-code");k&&At(k,"","tline1")})}),n.querySelectorAll("[data-open-cls-art]").forEach(T=>{T.addEventListener("click",()=>{let k=T.getAttribute("data-open-cls-art"),O=T.getAttribute("data-cls-art-title")||"\u8D22\u8054\u793E\u76D8\u8BC4\u5168\u6587";k&&wy(k,O)})}),bs(n),g.tab==="intraday"&&r==="sectors"&&g.sectorRadar?.available&&setTimeout(()=>_d(),30)}async function bd(n,e="\u5DF2\u590D\u5236\u6458\u8981"){let t=String(n||"").trim();if(t)try{if(navigator.clipboard&&window.isSecureContext)await navigator.clipboard.writeText(t);else{let s=document.createElement("textarea");s.value=t,s.style.position="fixed",s.style.left="-9999px",document.body.appendChild(s),s.select(),document.execCommand("copy"),s.remove()}j(e)}catch{j("\u590D\u5236\u5931\u8D25\uFF0C\u8BF7\u624B\u52A8\u9009\u4E2D\u590D\u5236",2600)}}function f0(n){if(!n)return;let e=document.getElementById("plate-drill-modal"),t=document.getElementById("plate-modal-title"),s=document.getElementById("plate-modal-sub"),r=document.getElementById("plate-modal-body");if(!e||!r)return;let i=vd[n.watch_type]||{label:"\u770B\u76D8",cls:"badge-accent"};t&&(t.textContent=n.title||"\u770B\u76D8\u901F\u8BC4"),s&&(s.className=`badge ${i.cls}`,s.textContent=`${i.label} \xB7 ${n.date_label||""} ${n.time_label||""}`.trim()),r.innerHTML=`
    <div class="cls-article-body">
      <p>${p(n.brief||n.title||"\u6682\u65E0\u6B63\u6587")}</p>
    </div>
    <div style="display:flex;justify-content:flex-end;gap:8px">
      <button type="button" class="btn btn-sm" id="watch-recap-copy-btn">\u590D\u5236\u8981\u70B9</button>
    </div>`,document.getElementById("watch-recap-copy-btn")?.addEventListener("click",()=>{bd(`\u3010${n.time_label||""} ${n.title||""}\u3011
${n.brief||""}`,"\u5DF2\u590D\u5236\u770B\u76D8\u8981\u70B9")}),e.classList.remove("hidden")}async function wy(n,e="\u8D22\u8054\u793E\u76D8\u8BC4\u5168\u6587"){let t=String(n||"").trim();if(!t)return;let s=document.getElementById("plate-drill-modal"),r=document.getElementById("plate-modal-title"),i=document.getElementById("plate-modal-sub"),o=document.getElementById("plate-modal-body");if(!(!s||!o)){r&&(r.textContent=e),i&&(i.className="badge badge-accent",i.textContent="\u8D22\u8054\u793E\u539F\u6587\u52A0\u8F7D\u4E2D..."),o.innerHTML='<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u6293\u53D6\u8D22\u8054\u793E\u5348\u62A5/\u6536\u8BC4\u5168\u6587...</p></div>',s.classList.remove("hidden");try{let c=await fetch(`/api/cls/article/${encodeURIComponent(t)}`);if(!c.ok)throw new Error(`HTTP ${c.status}`);let l=await c.json();if(!l.available||!Array.isArray(l.paragraphs)||!l.paragraphs.length)throw new Error("\u539F\u6587\u6682\u4E0D\u53EF\u7528");r&&(r.textContent=l.title||e),i&&(i.className="badge badge-up",i.textContent=`${l.type||"\u76D8\u8BC4"} \xB7 ${l.date_label||""} ${l.time_label||""}`.trim());let u=l.paragraphs.map(h=>`<p class="${/^(一|二|三|四|五|六|七|八)、|【[^】]{2,18}】$/.test(h.trim())?"cls-art-heading":""}">${p(h)}</p>`).join("");o.innerHTML=`
      <div class="cls-article-body">${u}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:4px">
        <a href="${p(l.source_url||`https://www.cls.cn/detail/${t}`)}" target="_blank" rel="noopener noreferrer" class="dim" style="font-size:11.5px;text-decoration:underline">\u6253\u5F00\u8D22\u8054\u793E\u539F\u7F51\u9875 \u2197</a>
        <button type="button" class="btn btn-sm" id="cls-art-copy-btn">\u590D\u5236\u5168\u6587</button>
      </div>`,document.getElementById("cls-art-copy-btn")?.addEventListener("click",()=>{bd(`${l.title||""}

${l.paragraphs.join(`
`)}`,"\u5DF2\u590D\u5236\u76D8\u8BC4\u5168\u6587")})}catch(c){i&&(i.className="badge badge-neutral",i.textContent="\u6293\u53D6\u964D\u7EA7"),o.innerHTML=`
      <div class="fp-empty-card">
        <strong>\u6682\u65F6\u65E0\u6CD5\u76F4\u63A5\u62C9\u53D6\u8BE5\u7BC7\u5168\u6587</strong>
        <p class="dim" style="margin:6px 0">${p(c?.message||"\u7F51\u7EDC\u6CE2\u52A8")}</p>
        <a href="https://www.cls.cn/detail/${encodeURIComponent(t)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">\u524D\u5F80\u8D22\u8054\u793E\u67E5\u770B\u539F\u6587 \u2197</a>
      </div>`}}}function ny(n){if(!n)return"";let e=n.status==="official"?"official":n.status==="synthesized"?"synthesized":"",t=n.status==="official"?"badge-up":n.status==="synthesized"?"badge-accent":"badge-neutral",s=(Array.isArray(n.bullets)?n.bullets:[]).map(r=>`<li><strong>${p(r.label)}\uFF1A</strong>${p(r.text)}</li>`).join("");return`
    <div class="cls-summary-card ${e}">
      <div class="cls-summary-hdr">
        <div class="cls-summary-title">
          <span>${p(n.title)}</span>
          <span class="mono dim" style="font-weight:400;font-size:11px">${p(n.time_label||"")}</span>
        </div>
        <span class="badge ${t}" style="font-size:10px">${p(n.source_label||"")}</span>
      </div>
      <div class="cls-summary-headline">${p(n.headline||"")}</div>
      ${n.summary?`<div class="cls-summary-official">${p(n.summary)}</div>`:""}
      ${n.limit_note?`<div class="cls-summary-limit">${p(n.limit_note)}</div>`:""}
      ${s?`<ul class="cls-summary-bullets">${s}</ul>`:""}
      <div class="cls-summary-foot">
        ${n.article_id?`<button type="button" class="btn btn-sm" data-open-cls-art="${p(n.article_id)}" data-cls-art-title="${p(n.headline||n.title)}">\u9605\u8BFB\u5168\u6587 \u2192</button>`:""}
        <button type="button" class="btn btn-sm" data-copy-summary="${p(n.slot)}">\u590D\u5236\u6458\u8981</button>
      </div>
    </div>`}function p0(n){let e=n?.session_summaries,t=e?.official_commentary||(n?.commentary?{title:n.commentary,article_id:n.commentary_article_id||"",type:n.commentary_type||"\u76D8\u8BC4"}:null),s=Array.isArray(e?.watch_recaps)?e.watch_recaps:[],r=t?.title?`<div class="cls-commentary-bar" style="margin-bottom:0">
        <span class="badge badge-up" style="flex-shrink:0">\u8D22\u8054\u793E${p(t.type||"\u76D8\u8BC4")}</span>
        <span class="cls-c-txt">${p(t.title)}</span>
        ${t.article_id?`<button type="button" class="btn btn-sm" style="flex-shrink:0" data-open-cls-art="${p(t.article_id)}" data-cls-art-title="${p(t.title)}">\u5168\u6587 \u2192</button>`:""}
      </div>`:"",i=e?.midday_card||e?.close_card?`<div class="cls-summary-grid">
        ${ny(e.midday_card)}
        ${ny(e.close_card)}
      </div>`:"",o=s.length?`<div class="cls-recap-timeline" aria-label="\u76D8\u4E2D\u770B\u76D8\u5FEB\u8BC4\u65F6\u95F4\u8F74">
        ${s.map((c,l)=>{let u=vd[c.watch_type]||{label:"\u770B\u76D8",cls:"badge-accent",key:!1};return`<button type="button" class="cls-recap-chip ${u.key?"is-key":""}" data-watch-recap-idx="${l}" title="${p(c.title)}">
              <div class="cls-recap-chip-top">
                <span class="mono dim">${p(c.time_label||"--:--")}</span>
                <span class="badge ${u.cls}" style="font-size:9.5px;padding:1px 5px">${p(u.label)}</span>
              </div>
              <div class="cls-recap-chip-txt">${p(c.title)}</div>
            </button>`}).join("")}
      </div>`:"";return!r&&!i&&!o?"":`<div class="cls-session-hub">${r}${i}${o}</div>`}function ws(){let n=document.getElementById("tab-news");if(!n)return;let e=pd(),t=g.clsFeedFilter||"all",r=vy(e).filter(l=>l.is_watch).length,{total:i,filtered:o}=qr(e),c=Array.isArray(e.cls?.session_summaries?.watch_recaps)?e.cls.session_summaries.watch_recaps:[];n.innerHTML=`
    ${yd(e.cls?.us_quotes,!0)}
    ${p0(e.cls)}
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <div class="panel-title">\u8D22\u8054\u793E\u7535\u62A5\uFF08\u542B\u770B\u76D8\uFF09\xD7 \u5F00\u76D8\u5566\u5F02\u52A8</div>
          <span class="badge badge-up">\u5348\u8BC4 / \u6536\u8BC4 / \u52A0\u7EA2</span>
        </div>
        <div style="display:flex;align-items:center;gap:8px">
          <span class="panel-sub mono" id="cls-feed-count">${ea(i,o.length)}</span>
          <button type="button" class="btn btn-sm" id="news-refresh-btn" title="\u5237\u65B0\u6700\u65B0\u7535\u62A5">\u21BB</button>
        </div>
      </div>
      <div class="cls-filter-bar">
        <div style="display:flex;gap:5px;flex-wrap:wrap">
          ${[["all","\u5168\u90E8"],["watch",r>0?`\u770B\u76D8 ${r}`:"\u770B\u76D8"],["red","\u4EC5\u52A0\u7EA2"],["cls","\u8D22\u8054\u793E\u5FEB\u8BAF"],["kpl","\u76D8\u9762\u5F02\u52A8"]].map(([l,u])=>`<button type="button" class="chip ${t===l?"active":""}" data-news-filter="${l}">${u}</button>`).join("")}
        </div>
        <input id="cls-feed-search" class="input cls-search-input" type="search" value="${p(g.clsFeedQuery||"")}" placeholder="\u641C\u4E2A\u80A1/\u677F\u5757/\u5348\u8BC4/\u5FEB\u8BC4\u53CD\u67E5..." />
      </div>
      <div id="cls-feed-list">${ta(e,o)}</div>
    </div>
  `,n.querySelectorAll("[data-open-cls-art]").forEach(l=>{l.addEventListener("click",()=>{let u=l.getAttribute("data-open-cls-art"),h=l.getAttribute("data-cls-art-title")||"\u8D22\u8054\u793E\u76D8\u8BC4\u5168\u6587";u&&wy(u,h)})}),n.querySelectorAll("[data-copy-summary]").forEach(l=>{l.addEventListener("click",()=>{let h=l.getAttribute("data-copy-summary")==="midday"?e.cls?.session_summaries?.midday_card:e.cls?.session_summaries?.close_card;h?.copy_text&&bd(h.copy_text,`\u5DF2\u590D\u5236${h.title}`)})}),n.querySelectorAll("[data-watch-recap-idx]").forEach(l=>{l.addEventListener("click",()=>{let u=Number(l.getAttribute("data-watch-recap-idx"));Number.isFinite(u)&&c[u]&&f0(c[u])})}),document.getElementById("news-refresh-btn")?.addEventListener("click",async l=>{let u=l.currentTarget;u.disabled=!0;try{await Hr(!0),ws(),j("\u5DF2\u5237\u65B0\u6700\u65B0\u770B\u76D8\u4E0E\u7535\u62A5\u5FEB\u8BAF")}catch{j("\u7535\u62A5\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{u.disabled=!1}}),n.querySelectorAll("[data-news-filter]").forEach(l=>{l.addEventListener("click",()=>{g.clsFeedFilter=l.getAttribute("data-news-filter")||"all",ws()})}),document.getElementById("cls-feed-search")?.addEventListener("input",l=>{g.clsFeedQuery=l.target.value||"";let u=qr(e),h=document.getElementById("cls-feed-count");h&&(h.textContent=ea(u.total,u.filtered.length));let y=document.getElementById("cls-feed-list");y&&(y.innerHTML=ta(e,u.filtered),bs(y))}),bs(n)}function m0(){let n=g.snapshot?.meta||{},e=g.snapshot?.mood||{},t=g.snapshot?.strategy||{},s=t.headline_scope||null,r=e.color_tag||"amber";return`
    ${s?`
      <div class="anchor-strip">
        <div class="anchor-left">
          <span class="badge badge-accent">\u4ECA\u65E5\u951A\u70B9</span>
          <strong>${p(s.label||"\u7B49\u5F85\u786E\u8BA4")}</strong>
          <span class="muted">\u5EFA\u8BAE\u4ED3\u4F4D\uFF1A<strong class="mono">${p(s.position||t.recommended_position||"--")}</strong></span>
        </div>
        <div class="anchor-links">
          ${(s.names||[]).map(i=>`<button type="button" class="stock-pill" data-jump-name="${p(i)}">${p(i)} <span class="stock-pill-plate">\u770BK\u7EBF \u2192</span></button>`).join("")}
        </div>
      </div>`:""}

    <div class="hero-grid">
      <div class="panel mood-hero">
        <div class="degree-ring ${p(r)}">
          <div class="degree-val mono ${r==="rose"?"up":r==="emerald"?"down":"warn"}">${p(e.degree??"--")}</div>
          <div class="degree-unit">\u60C5\u7EEA\u5EA6</div>
        </div>
        <div class="mood-meta">
          <div class="mood-status">${p(e.status_text||"\u76D8\u540E\u590D\u76D8")}</div>
          <div>
            <span class="badge ${r==="rose"?"badge-up":r==="emerald"?"badge-down":"badge-warn"}">
              ${r==="rose"?"\u987A\u52BF\u8FDB\u653B":r==="emerald"?"\u51B0\u70B9\u9632\u5B88":"\u5206\u6B67\u8BD5\u9519"}
            </span>
          </div>
          <div class="mood-pos">\u5EFA\u8BAE\u4ED3\u4F4D\uFF1A<strong>${p(t.recommended_position||"\u63A7\u4ED3\u89C2\u5BDF")}</strong></div>
        </div>
      </div>

      <div class="panel">
        <div class="kpi-grid">
          <div class="kpi-cell">
            <div class="kpi-label">\u4E24\u5E02\u6210\u4EA4</div>
            <div class="kpi-value mono">${p(e.turnover||"--")}</div>
            <div class="kpi-sub mono">${p(e.turnover_change||"")}</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">\u6DA8\u505C / \u8DCC\u505C</div>
            <div class="kpi-value mono"><span class="up">${p(e.zt_count??0)}</span> / <span class="down">${p(e.dt_count??0)}</span></div>
            <div class="kpi-sub mono">\u70B8\u677F\u7387 ${p(e.broken_ratio??0)}%</div>
          </div>
          <div class="kpi-cell">
            <div class="kpi-label">\u4E0A\u6DA8 / \u4E0B\u8DCC</div>
            <div class="kpi-value mono"><span class="up">${p(e.up_count??0)}</span>/<span class="down">${p(e.down_count??0)}</span></div>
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
            ${(g.snapshot?.history||[]).map(i=>`<option value="${p(i.date)}" ${i.date===(n.report_date||"")?"selected":""}>${p(i.date)} (${p(i.degree)}\u5206)</option>`).join("")}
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
  `}function Es(){let n=document.getElementById("account-subtabs"),e=document.getElementById("tab-focus"),t=document.getElementById("tab-notes");if(!n)return;let s=g.accountSub||"focus";n.innerHTML=`
    <div class="fp-subtabs" role="tablist" aria-label="\u6211\u7684\u5B50\u89C6\u56FE">
      <button type="button" class="fp-subtab ${s==="focus"?"active":""}" data-acct-sub="focus">\u81EA\u9009K\u7EBF</button>
      <button type="button" class="fp-subtab ${s==="notes"?"active":""}" data-acct-sub="notes">\u590D\u76D8\u7B14\u8BB0</button>
      <button type="button" class="fp-subtab ${s==="profile"?"active":""}" data-acct-sub="profile">\u8D26\u6237\u8BBE\u7F6E</button>
    </div>
  `,e&&e.classList.toggle("hidden",s!=="focus"),t&&t.classList.toggle("hidden",s==="focus"),n.querySelectorAll("[data-acct-sub]").forEach(r=>{r.addEventListener("click",()=>{g.accountSub=r.getAttribute("data-acct-sub")||"focus",Es(),As(),g.accountSub==="focus"&&(Ts(),setTimeout(()=>sa(),40))})})}function de(){let n=document.getElementById("tab-fupan");if(!n||!g.snapshot&&!g.fupanla)return;let e=pd(),t=e.market_stats||{},s=a0(e.source),r=["tianti","lhb","reasons","drawdown","mood"].includes(g.fupanSub)?g.fupanSub:"tianti";g.fupanSub=r;let i=Number(t.yesterday_zt_perf||0),o=g.activeHistoryDate||e.date||g.snapshot?.meta?.report_date||"--",c=(g.snapshot?.history||[]).map(w=>String(w.date||"").trim()).filter(Boolean);o&&o!=="--"&&!c.includes(o)&&c.push(o);let l=[...new Set(c)].sort((w,A)=>w<A?1:w>A?-1:0),u=l.indexOf(o),h=u>=0&&u+1<l.length?l[u+1]:"",y=u>0?l[u-1]:"",m="";r==="tianti"?(g.fupanMarketMode="tianti",m=ty(e)):r==="lhb"?(g.fupanMarketMode="lhb",m=ty(e)):r==="reasons"?m=h0(e):r==="drawdown"?(g.fupanHighlightMode!=="drawdown"&&g.fupanHighlightMode!=="pools"&&(g.fupanHighlightMode="pools"),m=d0(e)):m=m0(),n.innerHTML=`
    <div class="fp-stats-bar">
      <div class="fp-kpi-inline">
        <span class="badge ${s.cls}">${s.text}</span>
        <span>\u6DA8\u505C<b class="up mono">${p(t.zt_count??0)}</b></span>
        <span class="dim">/</span>
        <span>\u8DCC\u505C<b class="down mono">${p(t.dt_count??0)}</b></span>
        <span class="dim">|</span>
        <span>\u6DA8\u8DCC <strong class="up mono">${p(t.up_count??0)}</strong>:<strong class="down mono">${p(t.down_count??0)}</strong></span>
        <span class="dim">|</span>
        <span>\u6628\u677F <strong class="mono ${i>=0?"up":"down"}">${i>=0?"+":""}${i.toFixed(2)}%</strong></span>
        <span class="dim">|</span>
        <span>\u7834\u677F <strong class="mono up">${Number(t.broken_ratio||0).toFixed(1)}%</strong></span>
      </div>
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <div class="fp-date-switcher" style="display:inline-flex;align-items:center;gap:4px">
          <button type="button" class="btn btn-sm" id="fp-date-prev" ${h?"":"disabled"} title="${h?`\u4E0A\u4E00\u4EA4\u6613\u65E5 ${h}`:"\u5DF2\u662F\u8BB0\u5F55\u6700\u65E9\u65E5\u671F"}" style="padding:2px 6px">\u25C0</button>
          <select id="fp-date-select" class="select mono" aria-label="\u5207\u6362\u590D\u76D8\u4EA4\u6613\u65E5" style="height:26px;padding:0 6px;font-size:12px;width:auto;min-width:108px">
            ${l.length?l.map(w=>`<option value="${p(w)}" ${w===o?"selected":""}>${p(w)}</option>`).join(""):`<option value="${p(o)}" selected>${p(o)}</option>`}
          </select>
          <button type="button" class="btn btn-sm" id="fp-date-next" ${y?"":"disabled"} title="${y?`\u4E0B\u4E00\u4EA4\u6613\u65E5 ${y}`:"\u5DF2\u662F\u6700\u65B0\u4EA4\u6613\u65E5"}" style="padding:2px 6px">\u25B6</button>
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

    ${m}
  `,document.getElementById("history-date-select")?.addEventListener("change",w=>{Cn(w.target.value)}),r==="mood"&&g.tab==="fupan"&&setTimeout(()=>{Ey(),Ur("chart-height-notes","heightNotes")},30),r==="tianti"&&g.tab==="fupan"&&setTimeout(()=>Ur("chart-height-fp","heightFp"),30),document.getElementById("fp-goto-abnormal")?.addEventListener("click",()=>{g.intradaySub="abnormal",ct("intraday")}),document.getElementById("fp-date-prev")?.addEventListener("click",()=>{h&&Cn(h)}),document.getElementById("fp-date-next")?.addEventListener("click",()=>{y&&Cn(y)}),document.getElementById("fp-date-select")?.addEventListener("change",w=>{let A=w.target.value;A&&Cn(A)}),document.getElementById("fp-refresh-btn")?.addEventListener("click",async w=>{let A=w.currentTarget;A.disabled=!0,A.textContent="\u2026";try{g.lhbRangeData=null,await Promise.all([md(),Hr(!0)]),Rn(),j("\u5DF2\u5237\u65B0\u590D\u76D8\u5566\u6700\u65B0\u76D8\u9762")}catch{j("\u5237\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3e3)}finally{A.disabled=!1,A.textContent="\u21BB"}}),n.querySelectorAll("[data-fp-sub]").forEach(w=>{w.addEventListener("click",()=>{g.fupanSub=w.getAttribute("data-fp-sub"),de()})}),n.querySelectorAll("[data-fp-mmode]").forEach(w=>{w.addEventListener("click",()=>{let A=w.getAttribute("data-fp-mmode");if(g.fupanMarketMode=A,g.selectedFupanStock=null,A==="sectors"&&!g.sectorRadar&&!g.sectorRadarLoading){kn();return}de()})}),document.getElementById("sec-refresh-btn")?.addEventListener("click",()=>{g.ztPlateStocksCache={},kn(!0)}),n.querySelectorAll("[data-sec-rmode]").forEach(w=>{w.addEventListener("click",()=>{g.sectorRankMode=w.getAttribute("data-sec-rmode")||"fused",de()})}),n.querySelectorAll("[data-zt-pcode]").forEach(w=>{w.addEventListener("click",()=>{let A=w.getAttribute("data-zt-pcode");A&&gd(A)})}),n.querySelectorAll("[data-bw-code]").forEach(w=>{w.addEventListener("click",()=>{let A=w.getAttribute("data-bw-code");A&&At(A,"","tline1")})}),r==="market"&&g.fupanMarketMode==="sectors"&&g.sectorRadar?.available&&setTimeout(()=>_d(),30),n.querySelectorAll("[data-fp-hmode]").forEach(w=>{w.addEventListener("click",()=>{g.fupanHighlightMode=w.getAttribute("data-fp-hmode"),de()})}),n.querySelectorAll("[data-fp-pool]").forEach(w=>{w.addEventListener("click",()=>{g.fupanPoolMode=w.getAttribute("data-fp-pool")==="dt"?"dt":"zb",de()})}),n.querySelectorAll("[data-cls-fdays]").forEach(w=>{w.addEventListener("click",()=>{g.clsFundDays=w.getAttribute("data-cls-fdays")==="d5"?"d5":"d1",de()})}),n.querySelectorAll("[data-plate-code]").forEach(w=>{w.addEventListener("click",()=>{let A=w.getAttribute("data-plate-code")||"",T=w.getAttribute("data-plate-name")||A;A&&wd(A,T)})}),n.querySelectorAll("[data-cls-ffilter]").forEach(w=>{w.addEventListener("click",()=>{g.clsFeedFilter=w.getAttribute("data-cls-ffilter")||"all",de()})}),document.getElementById("cls-feed-search")?.addEventListener("input",w=>{g.clsFeedQuery=w.target.value||"";let{total:A,filtered:T}=qr(e),k=document.getElementById("cls-feed-count");k&&(k.textContent=ea(A,T.length));let O=document.getElementById("cls-feed-list");O&&(O.innerHTML=ta(e,T),bs(O))}),n.querySelectorAll("[data-fp-lhb]").forEach(w=>{w.addEventListener("click",()=>{let A=w.getAttribute("data-fp-lhb");if(g.fupanLhbMode=A,g.selectedLhbStock=null,A==="range"&&!g.lhbRangeData&&!g.lhbRangeLoading){ey(g.lhbRangeDays||5);return}de()})}),n.querySelectorAll("[data-lhb-rdays]").forEach(w=>{w.addEventListener("click",()=>{let A=Number(w.getAttribute("data-lhb-rdays"))||5;ey(A)})}),n.querySelectorAll("[data-lhb-rsort]").forEach(w=>{w.addEventListener("click",()=>{g.lhbRangeSort=w.getAttribute("data-lhb-rsort")==="net"?"net":"days",de()})}),n.querySelectorAll("[data-fp-lhbcat]").forEach(w=>{w.addEventListener("click",()=>{g.fupanLhbCat=w.getAttribute("data-fp-lhbcat"),de()})}),n.querySelectorAll("[data-lhb-sort]").forEach(w=>{w.addEventListener("click",()=>{let A=w.getAttribute("data-lhb-sort"),T=g.lhbStockSort||{col:"net_amt",dir:"desc"},k=T.col===A&&T.dir==="desc"?"asc":"desc";g.lhbStockSort={col:A,dir:k},de()})}),n.querySelectorAll("[data-lhb-open]").forEach(w=>{w.addEventListener("click",()=>{let A=w.getAttribute("data-lhb-open"),T=w.getAttribute("data-lhb-date")||e.lhb?.date||e.date||"";A&&At(A,T)})}),n.querySelectorAll("[data-fp-ddsort]").forEach(w=>{w.addEventListener("click",()=>{g.fupanDrawdownSort=w.getAttribute("data-fp-ddsort"),de()})}),n.querySelectorAll("[data-fp-theme]").forEach(w=>{w.addEventListener("click",()=>{let A=w.getAttribute("data-fp-theme");g.fupanThemeFilter=g.fupanThemeFilter===A?null:A,de()})}),document.getElementById("fp-clear-theme")?.addEventListener("click",()=>{g.fupanThemeFilter=null,de()}),n.querySelectorAll("[data-fp-stock]").forEach(w=>{w.addEventListener("click",()=>{let A=w.getAttribute("data-fp-stock"),T=g.selectedFupanStock===A?null:A;g.selectedFupanStock=T,de(),T&&setTimeout(()=>{document.getElementById("fp-stock-drawer")?.scrollIntoView({behavior:"smooth",block:"nearest"})},40)})}),document.getElementById("fp-close-drawer")?.addEventListener("click",()=>{g.selectedFupanStock=null,de()}),document.getElementById("fp-open-kline")?.addEventListener("click",()=>{let w=(e.ladder_stocks||[]).find(A=>A.code===g.selectedFupanStock);w&&Nn(w.name,w.symbol||w.code)}),document.getElementById("fp-add-wl")?.addEventListener("click",async()=>{let w=(e.ladder_stocks||[]).find(T=>T.code===g.selectedFupanStock);if(!w||!await Pn())return;let A=gy(e,w.code,w.name);try{await _s({code:w.symbol||w.code,name:w.name,sector:w.plate_name||w.theme_name||"",entryPlan:`${w.height===1?"\u9996\u677F":`${w.height}\u677F`}\u68AF\u961F\u89C2\u5BDF\uFF0C\u6838\u9A8C\u5206\u65F6\u627F\u63A5\u4E0E\u5C01\u5355\u8D28\u91CF`,stopLoss:"\u8DCC\u7834\u6628\u65E5\u6DA8\u505C\u6536\u76D8\u4EF7\u9632\u5B88",positionPlan:"\u5F85\u5B9A",status:"watching",note:String(A?.reason_text||w.limit_reason||"").slice(0,180)}),j(`\u5DF2\u5C06 ${w.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}});let v=document.getElementById("fp-reason-search");v&&v.addEventListener("input",w=>{g.fupanReasonQuery=w.target.value;let A=String(g.fupanReasonQuery||"").trim().toLowerCase(),T=Array.isArray(e.plate_reasons)?e.plate_reasons:[],k=T.map(V=>{if(!A)return V;let F=String(V.plate_name||"").toLowerCase().includes(A),K=(V.stocks||[]).filter(W=>F||String(W.name||"").toLowerCase().includes(A)||String(W.code||"").toLowerCase().includes(A)||String(W.plate_tag||"").toLowerCase().includes(A)||String(W.reason_text||"").toLowerCase().includes(A));return{...V,stocks:K}}).filter(V=>(V.stocks||[]).length>0),O=document.getElementById("fp-reasons-list");O&&(O.innerHTML=by(k,T.length>0,A),bs(O))}),document.getElementById("fp-reason-clear")?.addEventListener("click",()=>{g.fupanReasonQuery="",de()}),bs(n),g.tab==="fupan"&&g.fupanSub==="tianti"&&setTimeout(()=>Ur("chart-height-fp","heightFp"),20)}function vs(n){return((Number(n)||0)/1e4).toFixed(2)}function ld(n){let e=Number(n)||0,t=Math.abs(e),s=e<0?"-":"";return t>=1e8?`${s}${(t/1e8).toFixed(2)}\u4EBF`:t>=1e4?`${s}${(t/1e4).toFixed(2)}\u4E07`:`${s}${Math.round(t)}\u5143`}function ud(n,e){return n.map((t,s)=>{if(s<e-1)return null;let r=0;for(let i=s-e+1;i<=s;i+=1)r+=n[i].close;return Number((r/e).toFixed(2))})}function g0(n){if(!window.echarts)return;let e=document.getElementById("chart-lhb-kline");if(!e)return;let t=Array.isArray(n?.klines)?n.klines:[];if(!t.length)return;Ht("lhbKline");let s=window.echarts.init(e);g.charts.lhbKline=s;let r=Y("--text-muted"),i=Y("--border"),o=Y("--up"),c=Y("--down"),l=Y("--warn"),u=Y("--accent"),h=t.map(A=>A.date),y=new Map(h.map((A,T)=>[A,T])),m=t.map(A=>[A.open,A.close,A.low,A.high]),v=n.date||"",w=(n.lhb_history||[]).filter(A=>y.has(A.date)).map(A=>{let T=y.get(A.date),k=A.date===v;return{name:A.date,value:"\u699C",coord:[T,t[T].high],symbol:"circle",symbolSize:k?22:17,symbolOffset:[0,-12],itemStyle:{color:k?"#e11d48":"rgba(244, 63, 94, 0.85)",borderColor:k?"#fff":"rgba(255,255,255,0.6)",borderWidth:k?1.5:.8},label:{show:!0,color:"#fff",fontSize:k?10:9,fontWeight:700,formatter:"\u699C"}}});s.setOption({animation:!1,grid:{left:42,right:12,top:30,bottom:26},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:Y("--surface-3"),borderColor:i,textStyle:{color:Y("--text"),fontSize:11}},xAxis:{type:"category",data:h.map(A=>A.slice(5)),axisLabel:{color:r,fontSize:9},axisLine:{lineStyle:{color:i}}},yAxis:{scale:!0,axisLabel:{color:r,fontSize:9},splitLine:{lineStyle:{color:i,type:"dashed",opacity:.4}}},series:[{name:"\u65E5K",type:"candlestick",data:m,itemStyle:{color:o,color0:c,borderColor:o,borderColor0:c},markPoint:{data:w},markArea:v&&y.has(v)?{silent:!0,itemStyle:{color:"rgba(244, 63, 94, 0.12)"},data:[[{xAxis:y.get(v)},{xAxis:y.get(v)}]]}:void 0},{name:"MA5",type:"line",data:ud(t,5),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:l}},{name:"MA10",type:"line",data:ud(t,10),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:u}},{name:"MA20",type:"line",data:ud(t,20),smooth:!0,showSymbol:!1,lineStyle:{width:1,color:"#a78bfa"}}]}),s.on("click",A=>{A.componentType==="markPoint"&&A.name&&At(n.code,A.name)})}function Xo(){let n=document.getElementById("lhb-modal-body"),e=document.getElementById("lhb-modal-title"),t=document.getElementById("lhb-modal-code");if(!n)return;let{code:s,loading:r,data:i}=g.lhbModal;if(e&&(e.textContent=i?.name||s||"--"),t&&(t.textContent=i?.symbol||s||"--"),r){n.innerHTML='<div class="loading-state" style="padding:28px 0"><div class="spinner"></div><p>\u6B63\u5728\u62C9\u53D6 65 \u65E5 K \u7EBF\u4E0E\u5E2D\u4F4D\u660E\u7EC6...</p></div>';return}if(!i){n.innerHTML='<div class="fp-empty-card">\u6682\u672A\u83B7\u53D6\u5230\u8BE5\u80A1\u9F99\u864E\u699C\u8BE6\u60C5</div>';return}let o=i.active||{},c=Array.isArray(i.lhb_history)?i.lhb_history:[],l=c.findIndex(k=>k.date===i.date),u=l>=0&&l+1<c.length?c[l+1].date:"",h=l>0?c[l-1].date:"",y={inst:"lhb-cat-inst",north:"lhb-cat-north",youzi:"lhb-cat-youzi",foreign:"lhb-cat-foreign",quant:"lhb-cat-quant",retail:"lhb-cat-retail"},m=(k,O)=>!k||!k.length?'<div class="dim" style="padding:10px;font-size:12px;text-align:center">\u6682\u65E0\u5E2D\u4F4D\u660E\u7EC6</div>':k.map(V=>{let F=String(V.name||"").replace("\u8BC1\u5238\u80A1\u4EFD\u6709\u9650\u516C\u53F8","").replace("\u6709\u9650\u8D23\u4EFB\u516C\u53F8","").replace("\u8BC1\u5238\u8425\u4E1A\u90E8",""),K=O==="buy"?`<span class="up mono"><strong>${vs(V.buy_amt)}</strong></span>`:`<span class="down mono"><strong>${vs(V.sell_amt)}</strong></span>`,W=O==="buy"?V.sell_amt>0?`<span class="down mono">${vs(V.sell_amt)}</span>`:'<span class="dim mono">0.00</span>':V.buy_amt>0?`<span class="up mono">${vs(V.buy_amt)}</span>`:'<span class="dim mono">0.00</span>';return`
          <div class="lhb-seat-line">
            <div style="min-width:0;display:flex;align-items:center;gap:5px;flex-wrap:wrap">
              ${V.tag?`<span class="lhb-cat-badge ${y[V.category]||"lhb-cat-quant"}">${p(V.tag)}</span>`:""}
              <span style="line-height:1.3">${p(F)}</span>
            </div>
            <div class="lhb-seat-amounts">${K}${W}</div>
          </div>`}).join(""),v=Number(o.change_pct||0),w=Number(i.net_total||0),A=g.lhbChartMode||"kline",T=String(i.up_reason||"").trim();n.innerHTML=`
    <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap">
      <div style="display:flex;gap:5px">
        <button type="button" class="chip ${A==="kline"?"active":""}" data-lhb-cmode="kline">\u65E5K (65\u65E5)</button>
        <button type="button" class="chip ${A==="tline1"?"active":""}" data-lhb-cmode="tline1">\u5F53\u65E5\u5206\u65F6</button>
        <button type="button" class="chip ${A==="tline5"?"active":""}" data-lhb-cmode="tline5">5\u65E5\u5206\u65F6</button>
      </div>
      <span class="dim mono" style="font-size:10.5px">${A==="kline"?"\u524D\u590D\u6743 \xB7 \u7EA2\u300C\u699C\u300D\u53EF\u70B9":A==="tline1"?"\u817E\u8BAF\u5206\u949F + \u5747\u4EF7\u7EBF":"\u8D22\u8054\u793E 5 \u65E5\u5206\u65F6"}</span>
    </div>
    <div id="chart-lhb-kline" style="width:100%;height:205px"></div>

    <div class="lhb-date-nav">
      <div style="display:flex;align-items:center;gap:8px;font-size:13px">
        <span class="muted">\u6536\u76D8</span>
        <strong class="mono ${v>=0?"up":"down"}">${Number(o.close||0).toFixed(2)}</strong>
        <strong class="mono ${v>=0?"up":"down"}">${v>=0?"+":""}${v.toFixed(2)}%</strong>
      </div>
      <div style="display:flex;align-items:center;gap:6px">
        <button type="button" class="btn btn-sm" id="lhb-date-older" ${u?"":"disabled"} style="padding:2px 8px" title="\u4E0A\u4E00\u4E0A\u699C\u65E5">\u25C0</button>
        <select id="lhb-date-select" class="select date-picker-select mono" style="padding:3px 6px;font-size:11px">
          ${c.map(k=>`<option value="${p(k.date)}" ${k.date===i.date?"selected":""}>${p(k.date)}${k.is_3day?" (3\u65E5)":""}</option>`).join("")}
        </select>
        <button type="button" class="btn btn-sm" id="lhb-date-newer" ${h?"":"disabled"} style="padding:2px 8px" title="\u4E0B\u4E00\u4E0A\u699C\u65E5">\u25B6</button>
      </div>
    </div>

    <div class="lhb-kpi-strip">
      <div><span class="muted">\u6D41\u901A\u5E02\u503C</span> <strong class="mono">${o.free_cap?ld(o.free_cap):"--"}</strong></div>
      <div><span class="muted">\u6362\u624B\u7387</span> <strong class="mono">${o.turnover_pct?`${o.turnover_pct.toFixed(2)}%`:"--"}</strong></div>
      <div><span class="muted">\u4ECA\u65E5\u51C0\u4E70</span> <strong class="mono ${w>=0?"up":"down"}">${w>=0?"+":""}${ld(w)}</strong></div>
      <div><span class="muted">\u6210\u4EA4\u989D</span> <strong class="mono">${o.accum_amount?ld(o.accum_amount):"--"}</strong></div>
    </div>

    ${T?`<div class="lhb-reason-box"><strong>\u6838\u5FC3\u903B\u8F91\uFF1A</strong>${p(T)}</div>`:""}
    ${o.reason?`<div class="dim" style="font-size:11px;padding:0 2px">\u4E0A\u699C\u7406\u7531\uFF1A<span style="color:var(--text-muted)">${p(o.reason)}</span>\uFF08\u5171 ${c.length} \u6B21\u4E0A\u699C \xB7 \u53EF\u70B9 K \u7EBF\u4E0A\u7EA2\u300C\u699C\u300D\u5207\u6362\u65E5\u671F\uFF09</div>`:""}

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u4E70\u5165\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u4E70\u4E0B\u5356</span>
      </div>
      ${m(i.seats?.buy,"buy")}
      <div class="lhb-seat-footer">
        <span class="muted">\u4E70\u5165\u603B\u8BA1</span>
        <span class="up mono">${vs(i.buy_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="lhb-seat-table">
      <div class="lhb-seat-tbl-hdr">
        <span>\u5356\u51FA\u8425\u4E1A\u90E8\uFF08Top 5\uFF09</span>
        <span>\u91D1\u989D(\u4E07) \xB7 \u4E0A\u5356\u4E0B\u4E70</span>
      </div>
      ${m(i.seats?.sell,"sell")}
      <div class="lhb-seat-footer">
        <span class="muted">\u5356\u51FA\u603B\u8BA1</span>
        <span class="down mono">${vs(i.sell_total)} \u4E07\u5143</span>
      </div>
    </div>

    <div class="drawer-actions" style="justify-content:flex-end">
      <button type="button" class="btn btn-sm" id="lhb-modal-kline">\u770B\u5B8C\u6574 K \u7EBF\u5206\u6790 \u2192</button>
      <button type="button" class="btn btn-primary btn-sm" id="lhb-modal-wl">+ \u52A0\u5165\u89C2\u5BDF\u6C60</button>
    </div>
  `,n.querySelectorAll("[data-lhb-cmode]").forEach(k=>{k.addEventListener("click",()=>{let O=k.getAttribute("data-lhb-cmode")||"kline";g.lhbChartMode=O,Xo()})}),document.getElementById("lhb-date-older")?.addEventListener("click",()=>{u&&At(i.code,u)}),document.getElementById("lhb-date-newer")?.addEventListener("click",()=>{h&&At(i.code,h)}),document.getElementById("lhb-date-select")?.addEventListener("change",k=>{k.target.value&&At(i.code,k.target.value)}),document.getElementById("lhb-modal-kline")?.addEventListener("click",()=>{Zo(),Nn(i.name,i.symbol)}),document.getElementById("lhb-modal-wl")?.addEventListener("click",async()=>{if(!await Pn())return;let k=[...new Set([...i.seats?.buy||[],...i.seats?.sell||[]].map(O=>O.tag).filter(Boolean))];try{await _s({code:i.symbol||i.code,name:i.name,sector:k.length?`\u9F99\u864E\u699C:${k.slice(0,3).join("/")}`:"\u9F99\u864E\u699C",entryPlan:"\u6838\u9A8C\u6B21\u65E5\u6EA2\u4EF7\u4E0E\u673A\u6784/\u6E38\u8D44\u627F\u63A5\u529B\u5EA6",stopLoss:`\u8DCC\u7834\u9F99\u864E\u699C\u5F53\u65E5\u6536\u76D8\u4EF7 ${Number(o.close||0).toFixed(2)} \u5143\u9632\u5B88`,positionPlan:"\u5F85\u5B9A",status:"watching",note:String(T||o.reason||"").slice(0,180)}),j(`\u5DF2\u5C06 ${i.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}}),setTimeout(A==="kline"?()=>g0(i):()=>y0(i.code,A==="tline5"?5:1),30)}async function y0(n,e=1){let t=document.getElementById("chart-lhb-kline");if(!t||!window.echarts)return;let s=`${n}|${e}`,r=g.lhbTlineCache[s];if(!r){t.innerHTML=`<div class="muted" style="padding:70px 0;text-align:center;font-size:12px">\u6B63\u5728\u52A0\u8F7D${e===5?" 5 \u65E5":"\u5F53\u65E5"}\u5206\u65F6...</div>`;try{let A=await fetch(`/api/stock/tline?code=${encodeURIComponent(n)}&days=${e}`);r=await A.json(),A.ok&&r?.available&&(g.lhbTlineCache[s]=r)}catch{r=null}}let i=document.getElementById("chart-lhb-kline");if(!i||g.lhbChartMode==="kline")return;if(!r||!r.available||!Array.isArray(r.points)||!r.points.length){i.innerHTML=`<div class="muted" style="padding:70px 0;text-align:center;font-size:12px">\u6682\u65E0${e===5?" 5 \u65E5":"\u5F53\u65E5"}\u5206\u65F6\u6570\u636E</div>`;return}r.up_reason&&g.lhbModal.data&&!g.lhbModal.data.up_reason&&g.lhbModal.code===n&&(g.lhbModal.data.up_reason=r.up_reason),i.innerHTML="";let o={surface:Y("--surface")||"#18181b",border:Y("--border")||"#27272a",text:Y("--text")||"#f4f4f5",muted:Y("--text-muted")||"#a1a1aa",split:Y("--border-subtle")||"rgba(255,255,255,0.06)"};Ht("lhbKline");let c=window.echarts.init(i);g.charts.lhbKline=c;let l=r.points.map(A=>A.time),u=r.points.map(A=>A.price),h=r.points.map(A=>A.av_px),y=r.points.map((A,T)=>{let k=T>0?r.points[T-1].price:r.preclose||A.price;return{value:A.vol,itemStyle:{color:A.price>=k?"rgba(244,63,94,0.6)":"rgba(16,185,129,0.6)"}}}),m=Number(r.preclose)||u[0]||0,v=u[u.length-1]??m,w=v>=m?"#f43f5e":"#10b981";c.setOption({animation:!1,tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:o.surface,borderColor:o.border,textStyle:{color:o.text,fontSize:11},formatter:A=>{let T=A?.[0];if(!T)return"";let k=T.dataIndex,O=r.points[k],V=m>0?((O.price-m)/m*100).toFixed(2):"0.00";return`<div style="font-family:monospace"><div>${p(O.time)}</div><div>\u4EF7\u683C\uFF1A<b>${O.price.toFixed(2)}</b> (${Number(V)>=0?"+":""}${V}%)</div><div>\u5747\u4EF7\uFF1A${O.av_px.toFixed(2)}</div></div>`}},axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:50,right:14,top:12,bottom:68},{left:50,right:14,top:"71%",bottom:22}],xAxis:[{type:"category",data:l,boundaryGap:!1,axisLine:{lineStyle:{color:o.border}},axisLabel:{show:!1},axisTick:{show:!1}},{type:"category",gridIndex:1,data:l,boundaryGap:!1,axisLine:{lineStyle:{color:o.border}},axisLabel:{color:o.muted,fontSize:9,interval:Math.max(0,Math.floor(l.length/4))},axisTick:{show:!1}}],yAxis:[{scale:!0,axisLabel:{color:o.muted,fontSize:10,formatter:A=>Number(A).toFixed(2)},splitLine:{lineStyle:{color:o.split}}},{gridIndex:1,axisLabel:{show:!1},axisLine:{show:!1},splitLine:{show:!1}}],series:[{name:"\u5206\u65F6",type:"line",data:u,symbol:"none",lineStyle:{color:w,width:1.8},areaStyle:{color:v>=m?"rgba(244,63,94,0.12)":"rgba(16,185,129,0.12)"},markLine:m>0?{symbol:"none",silent:!0,label:{color:o.muted,fontSize:9,formatter:`\u6628\u6536 ${m.toFixed(2)}`},lineStyle:{color:o.muted,type:"dashed",width:1},data:[{yAxis:m}]}:void 0},{name:"\u5747\u4EF7",type:"line",data:h,symbol:"none",lineStyle:{color:"#f59e0b",width:1.2,type:"dashed"}},{name:"\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:y,barMaxWidth:4}]})}async function At(n,e="",t="kline"){let s=document.getElementById("lhb-detail-modal");if(!s)return;let r=String(n||"").replace(/^(sh|sz|bj)/i,"").trim();if(r){g.lhbChartMode=t||"kline",s.classList.remove("hidden"),g.lhbModal={code:r,date:e,data:g.lhbModal.code===r?g.lhbModal.data:null,loading:!0},Xo();try{let i=e?`?date=${encodeURIComponent(e)}`:"",o=await fetch(`/api/lhb/stock/${encodeURIComponent(r)}${i}`),c=await o.json();if(!o.ok)throw new Error(c.error||"\u52A0\u8F7D\u5931\u8D25");g.lhbModal={code:r,date:c.date,data:c,loading:!1},Xo()}catch(i){g.lhbModal={code:r,date:e,data:null,loading:!1},Xo(),j(i?.message||"\u83B7\u53D6\u5355\u80A1\u9F99\u864E\u699C\u8BE6\u60C5\u5931\u8D25",3e3)}}}function Zo(){document.getElementById("lhb-detail-modal")?.classList.add("hidden"),Ht("lhbKline")}function dd(){let n=document.getElementById("plate-modal-title"),e=document.getElementById("plate-modal-sub"),t=document.getElementById("plate-modal-body");if(!t)return;let s=g.plateModal||{};if(n&&(n.textContent=s.name||s.code||"\u677F\u5757\u8BE6\u60C5"),e&&(e.textContent=s.data?.total?`\u6210\u5206\u80A1 ${s.data.total} \u53EA`:"\u8D22\u8054\u793E\u6210\u5206\u80A1"),s.loading){t.innerHTML='<div class="muted" style="padding:36px 0;text-align:center;font-size:13px">\u6B63\u5728\u52A0\u8F7D\u677F\u5757\u6210\u5206\u80A1\u4E0E\u4EBA\u6C14\u9F99\u5934...</div>';return}let r=s.data;if(!r||!r.available){t.innerHTML='<div class="fp-empty-card">\u6682\u65E0\u8BE5\u677F\u5757\u6210\u5206\u80A1\u6570\u636E\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5</div>';return}let i=Array.isArray(r.popular)&&r.popular.length?`
      <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
        <span class="badge badge-up">\u4EBA\u6C14\u9F99\u5934</span>
        ${r.popular.map(o=>`
          <button type="button" class="stock-pill" data-pm-tline="${p(o.code)}" data-pm-name="${p(o.name)}">
            ${p(o.name)} <span class="mono ${String(o.change).startsWith("-")?"down":"up"}" style="font-size:10px">${p(o.change||"")}</span>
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
          ${(r.stocks||[]).map(o=>`
            <tr>
              <td style="min-width:170px">
                <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap">
                  <strong>${p(o.name)}</strong>
                  <span class="mono dim" style="font-size:10px">${p(o.code)}</span>
                  ${o.is_core?'<span class="badge badge-warn" style="font-size:9px;padding:1px 4px">\u6838\u5FC3</span>':""}
                </div>
                ${o.assoc_desc?`<div class="dim" style="font-size:10.5px;line-height:1.35;margin-top:2px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${p(o.assoc_desc)}</div>`:""}
              </td>
              <td class="mono" style="text-align:right">${p(o.last_px)}</td>
              <td class="mono ${o.change_num>=0?"up":"down"}" style="text-align:right;font-weight:700">${p(o.change)}</td>
              <td class="mono muted" style="text-align:right;font-size:11px">${p(o.float_cap||"--")}</td>
              <td style="text-align:center;white-space:nowrap">
                <button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:10.5px" data-pm-tline="${p(o.code)}" data-pm-name="${p(o.name)}">\u5206\u65F6</button>
                <button type="button" class="btn btn-sm" style="padding:2px 6px;font-size:10.5px" data-pm-kline="${p(o.name)}" data-pm-symbol="${p(o.symbol||o.code)}">K\u7EBF</button>
              </td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>
  `,t.querySelectorAll("[data-pm-tline]").forEach(o=>{o.addEventListener("click",()=>{let c=o.getAttribute("data-pm-tline");c&&(Br(),At(c,"","tline1"))})}),t.querySelectorAll("[data-pm-kline]").forEach(o=>{o.addEventListener("click",()=>{let c=o.getAttribute("data-pm-kline")||"",l=o.getAttribute("data-pm-symbol")||"";Br(),Nn(c,l)})})}async function wd(n,e=""){let t=document.getElementById("plate-drill-modal");if(!(!t||!n)){t.classList.remove("hidden"),g.plateModal={code:n,name:e||n,data:null,loading:!0},dd();try{let s=await fetch(`/api/cls/plate/${encodeURIComponent(n)}?name=${encodeURIComponent(e||"")}`),r=await s.json();if(!s.ok)throw new Error(r.error||"\u52A0\u8F7D\u5931\u8D25");g.plateModal={code:n,name:e||r.plate_name||n,data:r,loading:!1},dd()}catch(s){g.plateModal={code:n,name:e||n,data:null,loading:!1},dd(),j(s?.message||"\u677F\u5757\u6210\u5206\u80A1\u52A0\u8F7D\u5931\u8D25",3e3)}}}function Br(){document.getElementById("plate-drill-modal")?.classList.add("hidden")}function sy(n){let e=g.fupanla?.lhb?.items||[];if(!e.length||!g.lhbModal.code)return;let t=e.findIndex(r=>r.code===g.lhbModal.code),s=t<0?0:(t+n+e.length)%e.length;At(e[s].code,g.fupanla?.lhb?.date||"")}function ry(n){let e=String(n??"").match(/(\d+)/);return e?Number(e[1]):0}function Ur(n,e){if(!window.echarts||!g.snapshot)return;let t=document.getElementById(n);if(!t)return;let s=[...g.snapshot.history||[]].reverse();if(!s.length)return;Ht(e);let r=window.echarts.init(t);g.charts[e]=r;let i=Y("--text-muted"),o=Y("--border"),c=Y("--up"),l=Y("--accent"),u=s.map(v=>Number(v.zt_count)||0),h=u.filter(v=>v>0&&v<=300),y=h.length?Math.max(...h):120,m=Math.max(100,Math.ceil(y*1.25/20)*20);r.setOption({animation:!1,grid:{left:32,right:38,top:24,bottom:26},legend:{top:0,textStyle:{color:i,fontSize:10},data:["\u6700\u9AD8\u8FDE\u677F","\u6DA8\u505C\u5BB6\u6570"]},tooltip:{trigger:"axis",backgroundColor:Y("--surface-3"),borderColor:o,textStyle:{color:Y("--text"),fontSize:12},formatter:v=>{let w=v?.[0]?.dataIndex??0,A=s[w];if(!A)return"";let T=ry(A.max_height),k=Number(A.zt_count)||0,O=k>m?' <span style="color:#f59e0b">\uFF08\u4E0A\u6E38\u6781\u503C\uFF0C\u67F1\u9AD8\u5DF2\u622A\u9876\uFF09</span>':"";return`
          <div style="font-weight:700;margin-bottom:2px">${p(A.date)}</div>
          <div>\u6700\u9AD8\u8FDE\u677F\uFF1A<strong style="color:${c}">${T}\u677F</strong>${A.top_stock?`\uFF08${p(A.top_stock)}\uFF09`:""}</div>
          <div>\u6DA8\u505C\u5BB6\u6570\uFF1A<strong>${k}</strong> \u5BB6${O} \xB7 \u8DCC\u505C ${p(A.dt_count??0)} \u5BB6</div>
          <div>\u60C5\u7EEA\u5EA6\uFF1A${p(A.degree??"--")} \u5206\uFF08${p(A.status||"")}\uFF09</div>`}},xAxis:{type:"category",data:s.map(v=>String(v.date||"").slice(5)),axisLabel:{color:i,fontSize:10},axisLine:{lineStyle:{color:o}}},yAxis:[{type:"value",name:"\u677F",nameTextStyle:{color:i,fontSize:10},minInterval:1,axisLabel:{color:i,fontSize:10,formatter:"{value}"},splitLine:{lineStyle:{color:o,type:"dashed",opacity:.45}}},{type:"value",name:"\u5BB6",max:m,nameTextStyle:{color:i,fontSize:10},axisLabel:{color:i,fontSize:10},splitLine:{show:!1}}],series:[{name:"\u6DA8\u505C\u5BB6\u6570",type:"bar",yAxisIndex:1,barMaxWidth:12,data:u.map(v=>({value:Math.min(v,m),itemStyle:{color:v>m?"#f59e0b":l,opacity:v>m?.55:.3,borderRadius:[2,2,0,0]}}))},{name:"\u6700\u9AD8\u8FDE\u677F",type:"line",yAxisIndex:0,smooth:!1,symbol:"circle",symbolSize:6,lineStyle:{color:c,width:2.2},itemStyle:{color:c},label:{show:!0,position:"top",color:c,fontSize:9,formatter:v=>v.value>0?`${v.value}`:""},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(244, 63, 94, 0.22)"},{offset:1,color:"rgba(244, 63, 94, 0.02)"}])},data:s.map(v=>ry(v.max_height))}]}),r.on("click",v=>{let w=s[v.dataIndex];w&&w.date&&Cn(w.date)})}function Nn(n,e=""){let s=(Array.isArray(g.snapshot?.focus)?g.snapshot.focus:[]).find(r=>e&&r.code===e||n&&r.name===n);s?(g.selectedFocusCode=s.code,g.accountSub="focus",Es(),Ts(),ct("account"),j(`\u5DF2\u5B9A\u4F4D ${s.name} \u65E5 K \u7EBF`)):(g.accountSub="focus",Es(),ct("account"),setTimeout(()=>{let r=document.getElementById("wl-code"),i=document.getElementById("wl-name");r&&e&&(r.value=e),i&&n&&(i.value=n)},60),j(`${n||e} \u6682\u672A\u542B K \u7EBF\u5FEB\u7167\uFF0C\u5DF2\u4E3A\u4F60\u9884\u586B\u81F3\u65B0\u589E\u89C2\u5BDF\u6C60\u8868\u5355`,3500))}function Ey(){if(!window.echarts||!g.snapshot)return;let n=Y("--text-muted"),e=Y("--border"),t=Y("--up"),s=Y("--down"),r=Y("--warn"),i=document.getElementById("chart-history");if(i){Ht("history");let c=[...g.snapshot.history||[]].reverse(),l=window.echarts.init(i);g.charts.history=l,l.setOption({animation:!1,grid:{left:32,right:14,top:18,bottom:26},tooltip:{trigger:"axis",backgroundColor:Y("--surface-3"),borderColor:e,textStyle:{color:Y("--text"),fontSize:12}},xAxis:{type:"category",data:c.map(u=>String(u.date||"").slice(5)),axisLabel:{color:n,fontSize:10},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",min:0,max:100,axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{name:"\u60C5\u7EEA\u5EA6",type:"line",smooth:!0,symbolSize:5,data:c.map(u=>Number(u.degree)||0),lineStyle:{color:r,width:2},itemStyle:{color:r},areaStyle:{color:new window.echarts.graphic.LinearGradient(0,0,0,1,[{offset:0,color:"rgba(245, 158, 11, 0.28)"},{offset:1,color:"rgba(245, 158, 11, 0.02)"}])},markLine:{silent:!0,symbol:"none",label:{show:!1},data:[{yAxis:80,lineStyle:{color:t,type:"dashed",width:1}},{yAxis:25,lineStyle:{color:s,type:"dashed",width:1}}]}}]}),l.on("click",u=>{let h=c[u.dataIndex];h&&h.date&&Cn(h.date)})}let o=document.getElementById("chart-dist");if(o){Ht("dist");let c=g.snapshot.mood?.distribution_bins||{},l=["\u8DCC\u505C","<-8","-8~-6","-6~-4","-4~-2","-2~0","\u5E73","0~2","2~4","4~6","6~8",">8","\u6DA8\u505C"],u=[c.down_num||0,c.down_10||0,c.down_8||0,c.down_6||0,c.down_4||0,c.down_2||0,c.flat_num||0,c.up_2||0,c.up_4||0,c.up_6||0,c.up_8||0,c.up_10||0,c.up_num||0],h=window.echarts.init(o);g.charts.dist=h,h.setOption({animation:!1,grid:{left:36,right:12,top:18,bottom:28},tooltip:{trigger:"axis",backgroundColor:Y("--surface-3"),borderColor:e,textStyle:{color:Y("--text"),fontSize:12}},xAxis:{type:"category",data:l,axisLabel:{color:n,fontSize:9,interval:0,rotate:28},axisLine:{lineStyle:{color:e}}},yAxis:{type:"value",axisLabel:{color:n,fontSize:10},splitLine:{lineStyle:{color:e,type:"dashed",opacity:.5}}},series:[{type:"bar",data:u.map((y,m)=>({value:y,itemStyle:{color:m<6?s:m===6?n:t,borderRadius:[3,3,0,0]}}))}]})}}function _0(){let n=g.fupanla?.abnormal||g.snapshot?.dingpan_lite?.abnormal||null;if(!n||!n.available)return`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8\u89E6\u7EBF\u8FDB\u5EA6\u6761</div>
          <span class="badge badge-neutral">\u6682\u65E0\u76F4\u8FDE\u6570\u636E</span>
        </div>
        <div class="muted" style="font-size:12px">\u5F53\u524D\u4EA4\u6613\u65E5\u5FEB\u7167\u6682\u672A\u9644\u5E26\u4E25\u91CD\u5F02\u52A8\u504F\u79BB\u503C\u5217\u8868\uFF0C\u53EF\u4F7F\u7528\u4E0B\u65B9\u901F\u7B97\u5668\u6D4B\u7B97\u3002</div>
      </div>`;let e=new Set,t=[],s=(r,i)=>{(r||[]).forEach(o=>{let c=`${o.code}|${o.rule_short}|${o.window_days}`;e.has(c)||(e.add(c),t.push({...o,_badge:i}))})};return s(n.tomorrow_triggers,"\u660E\u65E5\u9884\u8B66"),s(n.today_triggers,"\u4ECA\u65E5\u89E6\u7EBF"),s(n.hot_deviation,"\u9AD8\u504F\u79BB"),s(n.zdjk_list,"\u91CD\u70B9\u76D1\u63A7"),t.length?`
    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">\u5F00\u76D8\u5566\u5B98\u65B9\u4E25\u91CD\u5F02\u52A8\u89E6\u7EBF\u8FDB\u5EA6\u6761</div>
        <span class="panel-sub mono">\u57FA\u51C6 ${p(n.date||"--")} \xB7 \u5171 ${p(t.length)} \u6761</span>
      </div>
      <div class="grid-2">
        ${t.map(r=>{let i=String(r.rule_short||""),o=i.includes("200")?200:100,c=Math.max(0,Number(r.deviation_pct)||0),l=Math.min(100,c/o*100),u=l>=90||r.is_triggered?"danger":l>=75?"warn":"",h=Number(r.required_change_pct),y=Number.isFinite(h)?`${h>=0?"+":""}${h.toFixed(2)}%`:"--",m=Number(r.trigger_price)>0?`${Number(r.trigger_price).toFixed(2)}\u5143`:"--";return`
              <div class="mini-card clickable" data-jump-name="${p(r.name)}" data-jump-code="${p(r.symbol||r.code)}" style="cursor:pointer">
                <div class="item-top" style="flex-wrap:wrap">
                  <div>
                    <strong>${p(r.name)}</strong>
                    <span class="mono dim" style="margin-left:5px">${p(r.code)}</span>
                    ${r.tag?`<span class="badge badge-neutral" style="margin-left:5px">${p(r.tag)}</span>`:""}
                  </div>
                  <span class="badge ${u==="danger"?"badge-up":u==="warn"?"badge-warn":"badge-down"}">${p(r._badge)}</span>
                </div>
                <div class="item-desc mono" style="margin-top:6px;display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap">
                  <span>${p(i||`${o}%\u89C4\u5219`)}\uFF08\u7B2C${p(r.window_days||"--")}\u65E5\uFF09</span>
                  <strong class="${u==="danger"?"up":u==="warn"?"warn":"down"}">${c.toFixed(2)}% / ${o}%</strong>
                </div>
                <div class="abn-bar-track">
                  <div class="abn-bar-fill ${u}" style="width:${l.toFixed(1)}%"></div>
                </div>
                <div class="item-desc" style="margin-top:6px">
                  \u89E6\u7EBF\u6DA8\u5E45\uFF1A<strong class="up mono">${y}</strong> \xB7 \u89E6\u7EBF\u4EF7\uFF1A<strong class="mono">${m}</strong>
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
      </div>`}function v0(){let e=(g.snapshot?.crowding||{}).monitor_tracks||{},t=g.snapshot?.strategy?.crowding_monitor_plan||null,s=e.sectors_ranked||[],r=e.space_dragons||[],i=e.trend_cores||[],o=e.broken_recovery||[],c=e.speculative_bonds||[],l=t&&t.headline?`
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
                ${t.stock_rows.map(h=>`
                  <tr class="clickable" data-jump-name="${p(h.name)}" data-jump-code="${p(h.code||"")}">
                    <td><strong>${p(h.name)}</strong> <span class="mono dim">${p(h.code||"")}</span></td>
                    <td><span class="badge badge-neutral">${p(h.sector||"")}</span></td>
                    <td style="font-size:12px">${p(h.verdict||"")}</td>
                    <td style="font-size:12px" class="muted">${p(h.trigger||"")}</td>
                  </tr>`).join("")}
              </tbody>
            </table>
          </div>`:""}
        ${(t.opp_scenarios||[]).length?`
          <div class="grid-2" style="margin-top:10px">
            ${t.opp_scenarios.map(h=>`
              <div class="mini-card">
                <div class="item-top">
                  <strong>${p(h.title)}</strong>
                  <span class="badge badge-accent">${p(h.action||"")}</span>
                </div>
                <div class="item-desc">\u89E6\u53D1\uFF1A${p(h.trigger||"")}</div>
                ${h.invalid?`<div class="item-desc down">\u5931\u6548\uFF1A${p(h.invalid)}</div>`:""}
              </div>`).join("")}
          </div>`:""}
      </div>`:"",u=r.length||i.length||o.length||c.length||s.length?`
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
                ${s.slice(0,8).map(h=>`
                  <tr>
                    <td><strong>${p(h.name)}</strong></td>
                    <td><span class="badge ${String(h.sector_type||"").includes("\u4E3B\u5347")?"badge-up":"badge-warn"}">${p(h.sector_type||"--")}</span></td>
                    <td class="mono">${p(h.count??0)} / ${p(h.continuation_count??0)}</td>
                    <td class="mono">${p(h.max_height??0)}\u677F</td>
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
                <div class="mini-card clickable" data-jump-name="${p(h.name)}" data-jump-code="${p(h.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${p(h.name)} <span class="mono dim">${p(h.limit_streak||"")}\u677F</span></strong>
                    <span class="mono ${Number(h.r1)>=0?"up":"down"}">${Number(h.r1)>=0?"+":""}${Number(h.r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${p(h.sector||"")} \xB7 \u6210\u4EA4 ${Number(h.amount_yi||0).toFixed(2)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${i.length?`
          <details class="details-toggle">
            <summary>\u5BB9\u91CF\u4E2D\u519B\u6838\u5FC3\uFF08${i.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${i.slice(0,6).map(h=>`
                <div class="mini-card clickable" data-jump-name="${p(h.name)}" data-jump-code="${p(h.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${p(h.name)}</strong>
                    <span class="mono ${Number(h.r1)>=0?"up":"down"}">${Number(h.r1)>=0?"+":""}${Number(h.r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${p(h.sector||"")} \xB7 5\u65E5 ${Number(h.r5||0).toFixed(1)}% \xB7 \u6210\u4EA4 ${Number(h.amount_yi||0).toFixed(2)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
        ${o.length?`
          <details class="details-toggle">
            <summary>\u65AD\u677F\u6838\u5FC3\u89C2\u5BDF\uFF08${o.length} \u53EA\uFF09</summary>
            <div class="faucet-grid">
              ${o.slice(0,6).map(h=>`
                <div class="mini-card clickable" data-jump-name="${p(h.name)}" data-jump-code="${p(h.code||"")}" style="cursor:pointer">
                  <div class="item-top">
                    <strong>${p(h.name)}</strong>
                    <span class="badge badge-neutral">${p(h.stage||"\u5F85\u9A8C")}</span>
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
                    <strong>${p(h.name)} <span class="mono dim">${p(h.code||"")}</span></strong>
                    <span class="mono ${Number(h.bond_r1)>=0?"up":"down"}">${Number(h.bond_r1)>=0?"+":""}${Number(h.bond_r1||0).toFixed(2)}%</span>
                  </div>
                  <div class="item-desc">${p(h.stock_name||"")} \xB7 \u6EA2\u4EF7 ${Number(h.premium_pct||0).toFixed(1)}% \xB7 \u6210\u4EA4 ${Number(h.amount_yi||0).toFixed(1)}\u4EBF</div>
                </div>`).join("")}
            </div>
          </details>`:""}
      </div>`:"";return l+u}function b0(n){let e=n.limitPct/100,t=Math.max(.01,Number(n.close)||10),s=Number(n.ret10)||0,r=Number(n.ret30)||0,i=t/(1+s/100),o=t/(1+r/100),c=[];for(let l=1;l<=3;l+=1){let u=t*Math.pow(1+e,l),h=(u/i-1)*100,y=(u/o-1)*100,m=100-h,v=200-y,w="safe",A="\u5B89\u5168\u57AB\u5145\u88D5";m<=0||v<=0?(w="danger",A="\u89E6\u53D1\u4E25\u91CD\u5F02\u52A8\u7EA2\u7EBF"):(m<15||v<25)&&(w="warn",A="\u903C\u8FD1\u7EA2\u7EBF\xB7\u9632\u4E3B\u52A8\u65AD\u677F"),c.push({n:l,simPx:u,simRet10:h,simRet30:y,safety10:m,safety30:v,level:w,label:A})}return c}function iy(){return b0(g.calc).map(e=>`
    <div class="calc-card ${e.level}">
      <div class="item-top">
        <strong class="mono">+${e.n} \u677F</strong>
        <span class="mono ${e.level==="danger"?"up":e.level==="warn"?"warn":"down"}">${e.simPx.toFixed(2)}\u5143</span>
      </div>
      <div class="item-desc mono">10\u65E5 ${e.simRet10>=0?"+":""}${e.simRet10.toFixed(1)}% (\u4F59${e.safety10.toFixed(1)}%)</div>
      <div class="item-desc mono">30\u65E5 ${e.simRet30>=0?"+":""}${e.simRet30.toFixed(1)}% (\u4F59${e.safety30.toFixed(1)}%)</div>
      <div style="margin-top:6px"><span class="badge ${e.level==="danger"?"badge-up":e.level==="warn"?"badge-warn":"badge-down"}">${e.label}</span></div>
    </div>`).join("")}function w0(n){let e=n.pro_counts||{};if(!g.user)return`
      <div class="locked-box">
        <strong>\u767B\u5F55\u540E\u89E3\u9501\u5B8C\u6574\u4E09\u6218\u6CD5\u4F5C\u6218\u5BA4</strong>
        <p class="muted" style="font-size:12px">\u5305\u542B ${p(e.stockTargets||0)} \u7EC4\u80A1\u7968\u6838\u5FC3\u4E70\u70B9/\u6B62\u635F\u9884\u6848\u3001${p(e.cbTargets||0)} \u53EA\u53EF\u8F6C\u503A T+0 \u5957\u5229\u6C60\u4E0E\u6668\u4F1A\u4F5C\u6218\u5361\u7247\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="pro-signin-btn">\u4F7F\u7528 Google \u8D26\u53F7\u767B\u5F55\u89E3\u9501</button>
      </div>`;let t=g.proData;if(!t)return'<div class="muted" style="font-size:12px;padding:8px 0">\u6B63\u5728\u6838\u9A8C\u4F1A\u5458\u6743\u9650...</div>';if(!t.unlocked){let o=t.previewStockTargets?.[0];return`
      ${o?`
        <div class="mini-card" style="margin-bottom:10px">
          <div class="item-top">
            <strong>\u3010\u793A\u4F8B\u9884\u89C8\u3011${p(o.role)} \xB7 ${p(o.name)}</strong>
            <span class="badge badge-neutral">\u4F53\u9A8C\u7248\u4EC5\u5F00\u653E1\u6761</span>
          </div>
          <div class="item-desc">${p(o.metric||"")}</div>
        </div>`:""}
      <div class="locked-box">
        <strong>\u5347\u7EA7\u6807\u51C6/VIP \u89E3\u9501\u5168\u90E8 ${p(e.stockTargets||0)} \u7EC4\u6218\u6CD5 + \u8F6C\u503A T+0 + \u6668\u4F1A\u4F5C\u6218\u5361</strong>
        <p class="muted" style="font-size:12px">\u5F53\u524D\u8D26\u6237\u7B49\u7EA7\uFF1A\u4F53\u9A8C\u7248\uFF08free\uFF09\u3002\u8BF7\u524D\u5F80\u300C\u590D\u76D8\u8D26\u6237\u300D\u9875\u9762\u8F93\u5165\u6FC0\u6D3B\u7801\u5347\u7EA7\uFF0C\u5B9E\u65F6\u751F\u6548\u3002</p>
        <button type="button" class="btn btn-primary btn-sm" id="go-redeem-btn">\u53BB\u8F93\u5165\u6FC0\u6D3B\u7801\u5347\u7EA7</button>
      </div>`}let s=(t.baotuan_stock_targets||[]).map(o=>`
    <div class="mini-card" style="margin-bottom:8px">
      <div class="item-top">
        <strong>${p(o.role)} \xB7 ${p(o.name)}</strong>
        <span class="badge badge-up">${p(o.sector||"")}</span>
      </div>
      <div class="item-desc">${p(o.metric||"")}</div>
      ${(o.stock_details||[]).map(c=>`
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
        ${t.baotuan_cb_targets.map(o=>`
          <div class="mini-card">
            <div class="item-top">
              <strong>${p(o.bond_name)} <span class="mono dim">${p(o.bond_code)}</span></strong>
              <span class="badge badge-up">${p(o.pos||"T+0")}</span>
            </div>
            <div class="item-desc">${p(o.stock_name)} \xB7 ${p(o.stock_pct)}</div>
            <div class="item-desc mono">${p(o.bond_metrics)}</div>
            <div class="item-desc"><span class="up"><strong>\u6267\u884C\uFF1A</strong></span>${p(o.action)}</div>
            <div class="item-desc"><span class="down"><strong>\u6B62\u635F\uFF1A</strong></span>${p(o.stop)}</div>
          </div>`).join("")}
      </div>
    </div>`:t.vipUnlocked?"":'<div class="alert-bar amber" style="margin-top:10px">\u5F53\u524D\u4E3A\u6807\u51C6\u4F1A\u5458\uFF0C\u5347\u7EA7 <strong>VIP \u4F1A\u5458</strong> \u53EF\u8FDB\u4E00\u6B65\u89E3\u9501\u53EF\u8F6C\u503A T+0 \u6C60\u4E0E\u6668\u4F1A\u4F5C\u6218\u5361\u7247\u3002</div>',i=t.vipUnlocked&&t.morning_card?`
    <div style="margin-top:12px">
      <h4 style="font-size:13px;margin-bottom:8px">VIP \xB7 \u6668\u4F1A\u64CD\u76D8\u4F5C\u6218\u5361\u7247</h4>
      <pre class="morning-pre mono">${p(t.morning_card)}</pre>
    </div>`:"";return s+r+i}function Wt(){let n=document.getElementById("tab-strategy");if(!n||!g.snapshot)return;let e=g.snapshot.strategy||{},t=e.conditional_execution_plan||null,s=e.adaptive_tactics_plan||null,r=e.abnormal_radar||[],i=e.iron_rules||[],o=e.action_timeline||e.checklist||[],c=e.scenarios||[],l=e.avoid_list||[];n.innerHTML=`
    ${_0()}

    <div class="panel">
      <div class="panel-header" style="flex-wrap:wrap">
        <div class="panel-title">${p(e.title||"\u660E\u65E5\u5B9E\u6218\u63A8\u6F14")}</div>
        <span class="badge badge-warn">\u4ED3\u4F4D ${p(e.recommended_position||"--")}</span>
      </div>
      ${e.melt_text?`<div class="alert-bar">${p(e.melt_text)}</div>`:""}
      ${i.length?`<details class="details-toggle">
               <summary>\u5C55\u5F00\u98CE\u63A7\u94C1\u5F8B\u6458\u8981\uFF08${i.length} \u6761\uFF09</summary>
               <div style="margin-top:6px">
                 ${i.map(u=>`
                   <div class="list-item">
                     <strong style="font-size:13px">${p(u.tag)}</strong>
                     <div class="item-desc">${p(u.sub||u.detail||"")}</div>
                   </div>`).join("")}
               </div>
             </details>`:""}
    </div>

    ${v0()}

    ${t&&Array.isArray(t.rows)&&t.rows.length?`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">${p(t.title||"\u660E\u65E5\u6761\u4EF6\u6267\u884C\u8BA1\u5212\u4E0E\u951A\u5B9A\u6807\u7684")}</div>
          <span class="badge badge-up">${p(t.position_summary||"")}</span>
        </div>
        <div class="grid-2">
          ${t.rows.map(u=>`
            <div class="mini-card">
              <div class="item-top">
                <div>
                  <span class="badge ${u.role_tone==="attack"?"badge-up":"badge-accent"}">${p(u.marker||"\u89C2\u5BDF")}</span>
                  <strong style="margin-left:6px">${p(u.name)}</strong>
                  <span class="mono dim">${p(u.code||"")}</span>
                </div>
                <span class="mono muted" style="font-size:11px">${p(u.meta||"")}</span>
              </div>
              <div class="item-desc" style="margin-top:6px"><strong class="up">\u6267\u884C\uFF1A</strong>${p(u.action||"")}</div>
              <div class="item-desc"><strong>\u89E6\u53D1\uFF1A</strong>${p(u.trigger||"")}</div>
              <div class="item-desc"><strong class="down">\u5931\u6548\uFF1A</strong>${p(u.invalid||"")}</div>
              ${Array.isArray(u.catalyst_news)&&u.catalyst_news.length?`<div class="item-desc"><span class="badge badge-neutral">\u7535\u62A5</span> ${p(u.catalyst_news[0].title)}</div>`:""}
              <div class="drawer-actions">
                <button type="button" class="btn btn-sm" data-jump-name="${p(u.name)}" data-jump-code="${p(u.code||"")}">\u770B K \u7EBF \u2192</button>
                <button type="button" class="btn btn-primary btn-sm" data-cep-add="${p(u.code||"")}">+ \u89C2\u5BDF\u6C60</button>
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
          ${s.cards.map(u=>`
            <div class="tactic-card ${p(u.tone||"")}">
              <div class="item-top">
                <strong style="font-size:13px">${p(u.name)}</strong>
                <span class="badge ${u.badge_tone==="purple"?"badge-purple":u.badge_tone==="gold"?"badge-warn":"badge-neutral"}">${p(u.badge||"")}</span>
              </div>
              ${(u.bullets||[]).map(h=>`
                <div class="item-desc" style="margin-top:6px">
                  <strong>${p(h.label||"")}\uFF1A</strong>${p(h.text||"")}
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
                      <td><strong>${p(u.tactic)}</strong></td>
                      <td>${p(u.targets)}</td>
                      <td><span class="badge badge-neutral">${p(u.state)}</span></td>
                      <td class="muted">${p(u.action)}</td>
                      <td class="down">${p(u.stop)}</td>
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
            ${r.map((u,h)=>`
              <tr class="clickable" data-radar-idx="${h}">
                <td><strong>${p(u.name)}</strong> <span class="mono dim">${p(u.code)}</span></td>
                <td>${p(u.sector||"--")}</td>
                <td class="mono">${Number(u.latest_close||0).toFixed(2)}</td>
                <td class="mono up">+${Number(u.ret10||0).toFixed(1)}%</td>
                <td class="mono">${Number(u.ret30||0).toFixed(1)}%</td>
                <td>${ly(u.risk_level,u.risk_text)}</td>
              </tr>`).join("")}
          </tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E25\u91CD\u5F02\u52A8\u6DA8\u5E45\u901F\u7B97\u5668</div>
        <span class="panel-sub" id="calc-target-label">\u5F53\u524D\uFF1A${p(g.calc.name)}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label for="calc-close">\u6700\u65B0\u6536\u76D8\u4EF7 (\u5143)</label>
          <input id="calc-close" class="input mono" type="number" step="0.01" value="${p(g.calc.close)}" />
        </div>
        <div class="field">
          <label for="calc-ret10">\u5F53\u524D 10 \u65E5\u6DA8\u5E45 (%)</label>
          <input id="calc-ret10" class="input mono" type="number" step="0.1" value="${p(g.calc.ret10)}" />
        </div>
        <div class="field">
          <label for="calc-ret30">\u5F53\u524D 30 \u65E5\u6DA8\u5E45 (%)</label>
          <input id="calc-ret30" class="input mono" type="number" step="0.1" value="${p(g.calc.ret30)}" />
        </div>
        <div class="field">
          <label for="calc-limit">\u6DA8\u505C\u677F\u5E45\u5EA6</label>
          <select id="calc-limit" class="select">
            <option value="10" ${g.calc.limitPct===10?"selected":""}>\u4E3B\u677F (+10%)</option>
            <option value="20" ${g.calc.limitPct===20?"selected":""}>\u521B\u4E1A / \u79D1\u521B (+20%)</option>
          </select>
        </div>
      </div>
      <div id="calc-results" class="calc-results">${iy()}</div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u4E09\u6218\u6CD5\u9884\u6848\u4F5C\u6218\u5BA4</div>
        <span class="badge ${g.proData?.vipUnlocked?"badge-up":g.proData?.unlocked?"badge-accent":"badge-neutral"}">
          ${g.proData?.vipUnlocked?"VIP \u5DF2\u89E3\u9501":g.proData?.unlocked?"\u6807\u51C6\u5DF2\u89E3\u9501":"\u6743\u9650\u5206\u5C42"}
        </span>
      </div>
      ${w0(e)}
    </div>

    <div class="grid-2">
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u660E\u65E5\u4E09\u60C5\u666F\u63A8\u6F14</div>
        </div>
        ${c.map(u=>`
          <div class="list-item">
            <div class="item-top">
              <strong>${p(u.name)}</strong>
              <span class="badge ${u.color==="rose"?"badge-up":u.color==="emerald"?"badge-down":"badge-warn"}">${p(u.pos||"")}</span>
            </div>
            <div class="item-desc">${p(u.premise||"")}</div>
          </div>`).join("")}
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u7ADE\u4EF7\u4E0E\u76D8\u4E2D\u884C\u52A8\u68C0\u67E5\u8868</div>
        </div>
        ${o.map(u=>`
          <div class="list-item">
            <strong class="mono" style="font-size:12px">${p(u.time)}</strong>
            <div class="item-desc">${p(u.focus)}</div>
            <div class="item-desc"><span class="up">\u901A\u8FC7\uFF1A</span>${p(u.pass_cond||"")}</div>
            <div class="item-desc"><span class="down">\u653E\u5F03\uFF1A</span>${p(u.fail_cond||"")}</div>
          </div>`).join("")}
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u907F\u5751\u4E0E\u65AD\u677F\u8B66\u793A\u6E05\u5355</div>
        <span class="panel-sub">${l.length} \u53EA</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        ${l.slice(0,12).map(u=>`<span class="badge badge-down" style="white-space:normal;text-align:left;line-height:1.4">${p(u)}</span>`).join("")}
      </div>
    </div>
  `,n.querySelectorAll("[data-radar-idx]").forEach(u=>{u.addEventListener("click",()=>{let h=r[Number(u.getAttribute("data-radar-idx"))];h&&(g.calc={name:h.name,close:Number(h.latest_close)||10,ret10:Number(h.ret10)||0,ret30:Number(h.ret30)||0,limitPct:h.is_20cm?20:10},Wt(),j(`\u5DF2\u5C06 ${h.name} \u586B\u5165\u901F\u7B97\u5668`))})}),["calc-close","calc-ret10","calc-ret30","calc-limit"].forEach(u=>{let h=document.getElementById(u);h&&h.addEventListener("input",()=>{g.calc.close=Number(document.getElementById("calc-close")?.value)||0,g.calc.ret10=Number(document.getElementById("calc-ret10")?.value)||0,g.calc.ret30=Number(document.getElementById("calc-ret30")?.value)||0,g.calc.limitPct=Number(document.getElementById("calc-limit")?.value)||10;let y=document.getElementById("calc-results");y&&(y.innerHTML=iy())})}),document.getElementById("pro-signin-btn")?.addEventListener("click",Is),document.getElementById("go-redeem-btn")?.addEventListener("click",()=>{g.accountSub="profile",Es(),As(),ct("account")}),n.querySelectorAll("[data-jump-name]").forEach(u=>{u.addEventListener("click",()=>Nn(u.getAttribute("data-jump-name"),u.getAttribute("data-jump-code")||""))}),n.querySelectorAll("[data-cep-add]").forEach(u=>{u.addEventListener("click",async()=>{let h=u.getAttribute("data-cep-add"),y=(t?.rows||[]).find(m=>m.code===h);if(y&&await Pn())try{await _s({code:y.code,name:y.name,sector:y.plate_name||y.sector||"",entryPlan:y.trigger||y.action||"",stopLoss:y.invalid||"",positionPlan:t.position_summary||"\u5F85\u5B9A",status:"watching",note:`${y.marker||""} \xB7 ${y.action||""}`.slice(0,180)}),j(`\u5DF2\u5C06 ${y.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u52A0\u5165\u5931\u8D25\uFF0C\u8BF7\u786E\u8BA4\u767B\u5F55\u72B6\u6001",3500)}})})}function Iy(n,e){return g.confirmDeleteKey===n?(clearTimeout(g.confirmDeleteTimer),g.confirmDeleteKey=null,!0):(g.confirmDeleteKey=n,clearTimeout(g.confirmDeleteTimer),e(),g.confirmDeleteTimer=setTimeout(()=>{g.confirmDeleteKey===n&&(g.confirmDeleteKey=null,e())},3e3),!1)}function E0(n){let e=document.getElementById("wl-edit-modal");!e||!n||(document.getElementById("wl-edit-title").textContent=`\u7F16\u8F91 \xB7 ${n.name} (${n.code})`,document.getElementById("wl-edit-id").value=n.id,document.getElementById("wl-edit-sector").value=n.sector||"",document.getElementById("wl-edit-pos").value=n.positionPlan||"",document.getElementById("wl-edit-status").value=n.status||"watching",document.getElementById("wl-edit-entry").value=n.entryPlan||"",document.getElementById("wl-edit-stop").value=n.stopLoss||"",document.getElementById("wl-edit-note").value=n.note||"",e.classList.remove("hidden"))}function Mr(){document.getElementById("wl-edit-modal")?.classList.add("hidden")}function Ty(){return g.user?g.watchlist.length?g.watchlist.map(n=>{let e=Yo[n.status]||Yo.watching,t=g.confirmDeleteKey===`wl:${n.id}`;return`
        <div class="list-item">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong>${p(n.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${p(n.code)}</span>
              ${n.sector?`<span class="badge badge-neutral" style="margin-left:6px">${p(n.sector)}</span>`:""}
            </div>
            <div style="display:flex;align-items:center;gap:6px">
              <select class="select" style="width:auto;padding:3px 6px;font-size:11px" data-wl-status="${p(n.id)}">
                ${Object.entries(Yo).map(([s,r])=>`<option value="${s}" ${n.status===s?"selected":""}>${r.label}</option>`).join("")}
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
      </div>`}function Ay(){document.getElementById("wl-signin-btn")?.addEventListener("click",Is),document.querySelectorAll("[data-wl-edit]").forEach(n=>{n.addEventListener("click",()=>{let e=n.getAttribute("data-wl-edit"),t=g.watchlist.find(s=>s.id===e);t&&E0(t)})}),document.querySelectorAll("[data-wl-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-wl-del");if(e){if(!Iy(`wl:${e}`,Ed)){j("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u79FB\u9664",2800);return}try{await Gg(e),j("\u5DF2\u4ECE\u89C2\u5BDF\u6C60\u79FB\u9664")}catch{j("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})}),document.querySelectorAll("[data-wl-status]").forEach(n=>{n.addEventListener("change",async()=>{let e=n.getAttribute("data-wl-status");try{await cd(e,{status:n.value}),j("\u72B6\u6001\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{j("\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}})})}function Ed(){let n=document.getElementById("wl-list-container");n&&(n.innerHTML=Ty(),Ay(),sa())}function Ts(){let n=document.getElementById("tab-focus");if(!n||!g.snapshot)return;let e=g.snapshot.focus||[],t=e.find(s=>s.code===g.selectedFocusCode)||e[0];n.innerHTML=`
    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">\u91CD\u70B9\u89C2\u5BDF\u6C60\u4E0E\u65E5 K \u7EBF\u7ED3\u6784</div>
        <span class="panel-sub">${e.length} \u53EA\u6838\u5FC3\u6807\u7684</span>
      </div>
      <div class="chip-strip">
        ${e.map(s=>{let r=Number(s.height),i=String(s.pool_type||"").match(/(\d+)\s*板/),o=r>0?`${r}\u677F`:i?`${i[1]}\u677F`:"\u89C2\u5BDF";return`
          <button type="button" class="chip ${t&&s.code===t.code?"active":""}" data-focus-code="${p(s.code)}">
            ${p(s.name)} \xB7 ${p(o)}
          </button>`}).join("")}
      </div>
      ${t?`
        <div style="margin-top:12px">
          <div class="item-top" style="flex-wrap:wrap">
            <div>
              <strong style="font-size:16px">${p(t.name)}</strong>
              <span class="mono dim" style="margin-left:6px">${p(t.code)}</span>
              <span class="badge badge-neutral" style="margin-left:6px">${p(t.sector_label||t.sector||"")}</span>
              ${t.abnormal?ly(t.abnormal.risk_level,t.abnormal.risk_text):""}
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
          <span class="panel-sub mono">${g.watchlist.length} \u53EA</span>
        </div>
        <div id="wl-list-container">${Ty()}</div>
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
  `,n.querySelectorAll("[data-focus-code]").forEach(s=>{s.addEventListener("click",()=>{g.selectedFocusCode=s.getAttribute("data-focus-code"),Ts(),sa()})}),document.getElementById("quick-add-wl")?.addEventListener("click",async()=>{if(t&&await Pn())try{await _s({code:t.code,name:t.name,sector:t.sector_label||t.sector||"",entryPlan:t.entry_rule||"",stopLoss:t.defense_rule||"",positionPlan:"\u5F85\u5B9A",status:"watching",note:`\u5F02\u52A8\u53C2\u8003\uFF1A${t.abnormal?.risk_text||"--"}`}),j(`\u5DF2\u5C06 ${t.name} \u52A0\u5165\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u6DFB\u52A0\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u4EE3\u7801\u683C\u5F0F\u6216\u767B\u5F55\u72B6\u6001",3500)}}),document.getElementById("wl-form")?.addEventListener("submit",async s=>{if(s.preventDefault(),!await Pn())return;let r=document.getElementById("wl-code").value.trim(),i=document.getElementById("wl-name").value.trim();if(!/^[a-zA-Z0-9.]+$/.test(r)){j("\u4EE3\u7801\u53EA\u80FD\u5305\u542B\u5B57\u6BCD\u3001\u6570\u5B57\u6216\u5C0F\u6570\u70B9");return}try{await _s({code:r,name:i,sector:document.getElementById("wl-sector").value,positionPlan:document.getElementById("wl-pos").value,entryPlan:document.getElementById("wl-entry").value,stopLoss:document.getElementById("wl-stop").value,note:document.getElementById("wl-note").value,status:"watching"}),s.target.reset(),j(`\u5DF2\u4FDD\u5B58 ${i} \u81F3\u4E91\u7AEF\u89C2\u5BDF\u6C60`)}catch{j("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),Ay()}function oy(n){let e=String(n||"").match(/([0-9]+(?:\.[0-9]{1,3})?)/);if(!e)return null;let t=Number(e[1]);return Number.isFinite(t)&&t>0?t:null}function sa(){if(!window.echarts||!g.snapshot)return;let n=document.getElementById("chart-kline");if(!n)return;let e=g.snapshot.focus||[],t=e.find(F=>F.code===g.selectedFocusCode)||e[0];if(!t||!Array.isArray(t.candles)||!t.candles.length)return;Ht("kline");let s=window.echarts.init(n);g.charts.kline=s;let r=Y("--text-muted"),i=Y("--border"),o=Y("--up"),c=Y("--down"),l=Y("--warn"),u=Y("--accent"),h=t.candles.map(F=>String(F.time||"").slice(5)),y=t.candles.map(F=>[F.open,F.close,F.low,F.high]),m=t.candles.map(F=>({value:F.volume||0,itemStyle:{color:F.close>=F.open?o:c,opacity:.55}})),v=new Map((t.ema5||[]).map(F=>[F.time,F.value])),w=new Map((t.ema20||[]).map(F=>[F.time,F.value])),A=t.candles.map(F=>v.get(F.time)??null),T=t.candles.map(F=>w.get(F.time)??null),k=String(t.code||"").toLowerCase(),O=(g.watchlist||[]).find(F=>{let K=String(F.code||"").toLowerCase();return K&&(K===k||k.endsWith(K)||K.endsWith(k))}),V=[];if(O){let F=oy(O.entryPlan),K=oy(O.stopLoss),W=Number(t.latest_close)||0;F&&(!W||F>W*.4&&F<W*2.2)&&V.push({yAxis:F,name:"\u4E70\u5165\u53C2\u8003",lineStyle:{color:o,type:"dashed",width:1.5},label:{formatter:`\u4E70\u70B9 ${F}`,color:o,fontSize:10}}),K&&(!W||K>W*.4&&K<W*2.2)&&V.push({yAxis:K,name:"\u6B62\u635F\u53C2\u8003",lineStyle:{color:c,type:"dashed",width:1.5},label:{formatter:`\u6B62\u635F ${K}`,color:c,fontSize:10}})}s.setOption({animation:!1,legend:{top:0,textStyle:{color:r,fontSize:11},data:["K\u7EBF","EMA5","EMA20"]},tooltip:{trigger:"axis",axisPointer:{type:"cross"},backgroundColor:Y("--surface-3"),borderColor:i,textStyle:{color:Y("--text"),fontSize:11}},axisPointer:{link:[{xAxisIndex:"all"}]},grid:[{left:42,right:12,top:28,height:"58%"},{left:42,right:12,top:"74%",height:"18%"}],xAxis:[{type:"category",data:h,axisLabel:{show:!1},axisLine:{lineStyle:{color:i}}},{type:"category",gridIndex:1,data:h,axisLabel:{color:r,fontSize:10},axisLine:{lineStyle:{color:i}}}],yAxis:[{scale:!0,axisLabel:{color:r,fontSize:10},splitLine:{lineStyle:{color:i,type:"dashed",opacity:.4}}},{scale:!0,gridIndex:1,splitNumber:2,axisLabel:{show:!1},splitLine:{show:!1}}],dataZoom:[{type:"inside",xAxisIndex:[0,1],start:20,end:100}],series:[{name:"K\u7EBF",type:"candlestick",data:y,itemStyle:{color:o,color0:c,borderColor:o,borderColor0:c},markLine:V.length?{silent:!0,symbol:"none",data:V}:void 0},{name:"EMA5",type:"line",data:A,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:l}},{name:"EMA20",type:"line",data:T,smooth:!0,showSymbol:!1,lineStyle:{width:1.5,color:u}},{name:"\u6210\u4EA4\u91CF",type:"bar",xAxisIndex:1,yAxisIndex:1,data:m}]})}function Sy(){return g.user?g.notes.length?g.notes.map(n=>{let e=hd[n.discipline]||hd.followed,t=g.confirmDeleteKey===`note:${n.id}`;return`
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
      </div>`}function xy(){document.getElementById("notes-signin-btn")?.addEventListener("click",Is),document.querySelectorAll("[data-note-del]").forEach(n=>{n.addEventListener("click",async()=>{let e=n.getAttribute("data-note-del");if(e){if(!Iy(`note:${e}`,Cy)){j("\u518D\u70B9\u4E00\u6B21\u300C\u786E\u8BA4\u5220?\u300D\u5373\u53EF\u5220\u9664\u7B14\u8BB0",2800);return}try{await Qg(e),j("\u590D\u76D8\u8BB0\u5F55\u5DF2\u5220\u9664")}catch{j("\u5220\u9664\u5931\u8D25\uFF0C\u8BF7\u91CD\u8BD5")}}})})}function Cy(){let n=document.getElementById("notes-list-container");n&&(n.innerHTML=Sy(),xy())}function As(){let n=document.getElementById("tab-notes");if(!n)return;let e=g.snapshot?.meta||{},t=e.report_date||new Date().toISOString().slice(0,10),s=Fr[g.profile?.tier||"free"]||Fr.free,r=g.profile?.expiresAt?g.profile.expiresAt.slice(0,10):"\u957F\u671F\u4F53\u9A8C",i=g.accountSub==="profile",o=`
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">\u8D26\u6237\u4E0E\u4F1A\u5458\u6743\u76CA</div>
          <span class="badge ${s.cls}">${s.label}</span>
        </div>
        ${g.user?`
          <div class="item-top" style="margin-bottom:10px">
            <div>
              <strong>${p(g.user.displayName||"Google \u7528\u6237")}</strong>
              <div class="item-desc mono">${p(g.user.email||"")}</div>
              <div class="item-desc">\u6743\u76CA\u5230\u671F\uFF1A${p(r)}</div>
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
            \u57FA\u51C6\uFF1A<span class="mono">${p(e.report_date||"--")}</span> \u2192 <span class="mono">${p(e.target_date||"--")}</span> \xB7 \u6765\u6E90\uFF1A${uy(g.snapshot?.source)}
            ${e.updated_at?`<br />\u66F4\u65B0\u65F6\u95F4\uFF1A<span class="mono">${p(e.updated_at)}</span>`:""}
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
            <input id="note-date" class="input mono" type="date" required value="${p(t)}" />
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
        <span class="panel-sub mono">${g.notes.length} \u7BC7</span>
      </div>
      <div id="notes-list-container">${Sy()}</div>
    </div>`;n.innerHTML=i?o:c,document.getElementById("acct-signin-btn")?.addEventListener("click",Is),document.getElementById("logout-btn")?.addEventListener("click",async()=>{await Ug(),j("\u5DF2\u9000\u51FA\u767B\u5F55")}),document.getElementById("export-json-btn")?.addEventListener("click",()=>{if(!g.watchlist.length&&!g.notes.length){j("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let l={exportedAt:new Date().toISOString(),account:g.user?.email||"",reportDate:e.report_date||"",watchlist:g.watchlist,notes:g.notes};ay(`\u91CF\u5316\u7EC8\u7AEF\u5907\u4EFD_${e.report_date||"latest"}.json`,JSON.stringify(l,null,2),"application/json;charset=utf-8"),j("\u5DF2\u5BFC\u51FA JSON \u5907\u4EFD\u6587\u4EF6")}),document.getElementById("export-md-btn")?.addEventListener("click",()=>{if(!g.watchlist.length&&!g.notes.length){j("\u6682\u65E0\u53EF\u5BFC\u51FA\u7684\u89C2\u5BDF\u6C60\u6216\u590D\u76D8\u7B14\u8BB0\uFF08\u8BF7\u5148\u767B\u5F55\u540C\u6B65\uFF09");return}let l=[`# \u91CF\u5316\u6295\u7814\u4E2A\u4EBA\u590D\u76D8\u5907\u4EFD\uFF08${e.report_date||""}\uFF09`,"",`> \u5BFC\u51FA\u65F6\u95F4\uFF1A${new Date().toLocaleString("zh-CN")}`,"",`## \u4E00\u3001\u4E2A\u4EBA\u89C2\u5BDF\u6C60\uFF08${g.watchlist.length} \u53EA\uFF09`,"",...g.watchlist.map(u=>`- **${u.name} (${u.code})** [${(Yo[u.status]||{}).label||u.status}] \u677F\u5757\uFF1A${u.sector||"--"} | \u4ED3\u4F4D\uFF1A${u.positionPlan||"--"}
  - \u4E70\u5165\u89E6\u53D1\uFF1A${u.entryPlan||"--"}
  - \u786C\u6027\u6B62\u635F\uFF1A${u.stopLoss||"--"}
  - \u5907\u6CE8\uFF1A${u.note||"--"}`),"",`## \u4E8C\u3001\u6BCF\u65E5\u590D\u76D8\u7B14\u8BB0\uFF08${g.notes.length} \u7BC7\uFF09`,"",...g.notes.map(u=>`### ${u.tradeDate} \xB7 ${u.title}\uFF08${(hd[u.discipline]||{}).label||u.discipline} \xB7 \u60C5\u7EEA ${u.moodScore}\u5206\uFF09

${u.content}
`)];ay(`\u91CF\u5316\u590D\u76D8\u5F52\u6863_${e.report_date||"latest"}.md`,l.join(`
`),"text/markdown;charset=utf-8"),j("\u5DF2\u5BFC\u51FA Markdown \u590D\u76D8\u5F52\u6863")}),document.getElementById("history-date-select")?.addEventListener("change",l=>{Cn(l.target.value)}),n.querySelectorAll("[data-jump-name]").forEach(l=>{l.addEventListener("click",()=>Nn(l.getAttribute("data-jump-name")))}),document.getElementById("refresh-snapshot-btn")?.addEventListener("click",async l=>{let u=l.currentTarget;u.disabled=!0,u.textContent="\u68C0\u67E5\u4E2D...";try{let h=await fetch("/api/snapshot/refresh",{method:"POST"}),y=await h.json();if(!h.ok){j(y.error||"\u68C0\u67E5\u66F4\u65B0\u5931\u8D25",3500);return}g.lhbRangeData=null,await Promise.all([md(),Hr(!0)]),Rn(),j(y.updated?`\u5DF2\u540C\u6B65\u6700\u65B0\u6570\u636E\uFF1A${y.reportDate}\uFF08${y.updatedAt||""}\uFF09`:`\u5F53\u524D\u5DF2\u662F\u6700\u65B0\u6570\u636E\uFF1A${y.reportDate}\uFF08${y.updatedAt||""}\uFF09`,3500)}catch{j("\u68C0\u67E5\u66F4\u65B0\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",3500)}finally{u.disabled=!1,u.textContent="\u68C0\u67E5\u6700\u65B0\u6570\u636E"}}),document.getElementById("note-mood")?.addEventListener("input",l=>{let u=document.getElementById("note-mood-val");u&&(u.textContent=l.target.value)}),document.getElementById("redeem-form")?.addEventListener("submit",async l=>{if(l.preventDefault(),!await Pn())return;let u=document.getElementById("redeem-input").value.trim();try{let h={"Content-Type":"application/json",...await ad()},y=await fetch("/api/redeem",{method:"POST",headers:h,body:JSON.stringify({code:u})}),m=await y.json();if(!y.ok){j(m.error||"\u5151\u6362\u5931\u8D25",3500);return}g.profile=m.profile,j(`\u5151\u6362\u6210\u529F\uFF01\u5F53\u524D\u7B49\u7EA7\uFF1A${Fr[m.profile.tier]?.label||m.profile.tier}`,3500),await my()}catch{j("\u7F51\u7EDC\u5F02\u5E38\uFF0C\u5151\u6362\u5931\u8D25",3500)}}),document.getElementById("note-form")?.addEventListener("submit",async l=>{if(l.preventDefault(),!!await Pn())try{await Kg({tradeDate:document.getElementById("note-date").value,discipline:document.getElementById("note-disc").value,title:document.getElementById("note-title").value,moodScore:Number(document.getElementById("note-mood").value),content:document.getElementById("note-content").value}),l.target.reset(),document.getElementById("note-date").value=t,document.getElementById("note-mood").value="60",document.getElementById("note-mood-val").textContent="60",j("\u590D\u76D8\u7B14\u8BB0\u5DF2\u540C\u6B65\u4E91\u7AEF")}catch{j("\u4FDD\u5B58\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),xy()}function ay(n,e,t){let s=new Blob([e],{type:t}),r=URL.createObjectURL(s),i=document.createElement("a");i.href=r,i.download=n,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function ra(){g.tab==="intraday"&&g.intradaySub==="sectors"&&g.sectorRadar?.available&&_d(),g.tab==="fupan"&&g.fupanSub==="tianti"&&Ur("chart-height-fp","heightFp"),g.tab==="fupan"&&g.fupanSub==="mood"&&(Ey(),Ur("chart-height-notes","heightNotes")),g.tab==="account"&&g.accountSub==="focus"&&sa()}function ct(n){g.tab=n,document.querySelectorAll(".tab-panel").forEach(e=>e.classList.add("hidden")),document.getElementById(`tab-${n}`)?.classList.remove("hidden"),document.querySelectorAll("[data-tab]").forEach(e=>{e.classList.toggle("active",e.getAttribute("data-tab")===n)}),n==="intraday"?($e(),g.intradaySub==="sectors"&&!g.sectorRadar&&!g.sectorRadarLoading?kn():g.intradaySub==="abnormal"&&Wt()):n==="fupan"?de():n==="news"?ws():n==="account"&&(Es(),g.accountSub==="focus"?Ts():As()),setTimeout(ra,40)}function I0(){let n=new Map,e=(i,o,c,l,u={})=>{let h=String(i||"").trim(),y=String(o||"").trim();if(!h&&!y)return;let m=h||y;n.has(m)||n.set(m,{name:h||y,code:y,sector:c||"",tags:new Set,radar:null,hasKline:!1});let v=n.get(m);!v.code&&y&&(v.code=y),!v.sector&&c&&(v.sector=c),l&&v.tags.add(l),u.radar&&(v.radar=u.radar),u.hasKline&&(v.hasKline=!0)},t=g.snapshot||{},s=g.fupanla||{};(t.focus||[]).forEach(i=>e(i.name,i.code,i.sector_label||i.sector,"\u542BK\u7EBF",{hasKline:!0})),(s.ladder_stocks||t.mood?.tianti_stocks||[]).forEach(i=>e(i.name,i.symbol||i.code,i.plate_name||i.theme_name||i.sector,`${i.height||1}\u677F\u68AF\u961F`)),(s.drawdown?.items||[]).forEach(i=>e(i.name,i.symbol||i.code,i.plate,`\u56DE\u64A4${i.max_drawdown_pct}%`)),(s.lhb?.items||[]).forEach(i=>e(i.name,i.symbol||i.code,"",i.net_amt>=0?"\u9F99\u864E\u51C0\u4E70":"\u9F99\u864E\u51C0\u5356")),(t.strategy?.abnormal_radar||[]).forEach(i=>e(i.name,i.code,i.sector,i.risk_level==="danger"?"\u5F02\u52A8\u5371\u9669":i.risk_level==="warning"?"\u5F02\u52A8\u8B66\u6212":"\u5F02\u52A8\u96F7\u8FBE",{radar:i})),(t.strategy?.conditional_execution_plan?.rows||[]).forEach(i=>e(i.name,i.code,i.plate_name||i.sector,i.marker?`\u6267\u884C:${i.marker}`:"\u6761\u4EF6\u8BA1\u5212"));let r=t.crowding?.monitor_tracks||{};return(r.space_dragons||[]).forEach(i=>e(i.name,i.code,i.sector,"\u7A7A\u95F4\u9F99")),(r.trend_cores||[]).forEach(i=>e(i.name,i.code,i.sector,"\u5BB9\u91CF\u4E2D\u519B")),(r.broken_recovery||[]).forEach(i=>e(i.name,i.code,i.sector,"\u65AD\u677F\u6838\u5FC3")),(g.watchlist||[]).forEach(i=>e(i.name,i.code,i.sector,"\u6211\u7684\u89C2\u5BDF\u6C60")),[...n.values()].map(i=>({...i,tags:[...i.tags]}))}function Ry(n=""){let e=document.getElementById("search-results");if(!e)return;let t=String(n||"").trim().toLowerCase(),s=I0(),r=t?s.filter(i=>i.name.toLowerCase().includes(t)||i.code.toLowerCase().includes(t)||i.sector.toLowerCase().includes(t)||i.tags.some(o=>o.toLowerCase().includes(t))):s.slice(0,12);if(!r.length){e.innerHTML=`<div class="muted" style="padding:14px;text-align:center;font-size:12px">\u672A\u627E\u5230\u5339\u914D\u300C${p(n)}\u300D\u7684\u6807\u7684</div>`;return}e.innerHTML=r.slice(0,24).map((i,o)=>`
    <div class="search-item">
      <div class="item-top" style="flex-wrap:wrap">
        <div>
          <strong>${p(i.name)}</strong>
          <span class="mono dim" style="margin-left:6px">${p(i.code)}</span>
          ${i.sector?`<span class="muted" style="margin-left:6px;font-size:11px">${p(i.sector)}</span>`:""}
        </div>
        <div style="display:flex;gap:6px">
          <button type="button" class="btn btn-sm" data-sr-kline="${o}">${i.hasKline?"\u770BK\u7EBF":"\u53BB\u89C2\u5BDF\u6C60"}</button>
          ${i.radar?`<button type="button" class="btn btn-primary btn-sm" data-sr-calc="${o}">\u586B\u901F\u7B97\u5668</button>`:""}
        </div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:4px">
        ${i.tags.map(c=>`<span class="badge ${c.includes("\u5371\u9669")?"badge-up":c.includes("\u89C2\u5BDF\u6C60")?"badge-accent":c.includes("\u8B66\u6212")?"badge-warn":"badge-neutral"}">${p(c)}</span>`).join("")}
      </div>
    </div>`).join(""),e.querySelectorAll("[data-sr-kline]").forEach(i=>{i.addEventListener("click",()=>{let o=r[Number(i.getAttribute("data-sr-kline"))];jr(),o&&Nn(o.name,o.code)})}),e.querySelectorAll("[data-sr-calc]").forEach(i=>{i.addEventListener("click",()=>{let o=r[Number(i.getAttribute("data-sr-calc"))];if(jr(),o?.radar){let c=o.radar;g.calc={name:c.name,close:Number(c.latest_close)||10,ret10:Number(c.ret10)||0,ret30:Number(c.ret30)||0,limitPct:c.is_20cm?20:10},Wt(),g.intradaySub="abnormal",ct("intraday"),j(`\u5DF2\u5C06 ${c.name} \u586B\u5165\u901F\u7B97\u5668`)}})})}function cy(){let n=document.getElementById("search-modal"),e=document.getElementById("search-input");!n||!e||(n.classList.remove("hidden"),e.value="",Ry(""),setTimeout(()=>e.focus(),40))}function jr(){document.getElementById("search-modal")?.classList.add("hidden")}async function T0(){Yg(g.theme),"serviceWorker"in navigator&&navigator.serviceWorker.register("/sw.js").catch(()=>{}),document.getElementById("theme-toggle")?.addEventListener("click",()=>{Yg(g.theme==="dark"?"light":"dark")}),document.getElementById("search-open-btn")?.addEventListener("click",cy),document.getElementById("search-close-btn")?.addEventListener("click",jr),document.getElementById("search-modal")?.addEventListener("click",o=>{o.target.id==="search-modal"&&jr()}),document.getElementById("search-input")?.addEventListener("input",o=>{Ry(o.target.value)}),document.getElementById("wl-edit-close-btn")?.addEventListener("click",Mr),document.getElementById("wl-edit-cancel-btn")?.addEventListener("click",Mr),document.getElementById("wl-edit-modal")?.addEventListener("click",o=>{o.target.id==="wl-edit-modal"&&Mr()}),document.getElementById("wl-edit-form")?.addEventListener("submit",async o=>{o.preventDefault();let c=document.getElementById("wl-edit-id").value;if(c)try{await cd(c,{sector:document.getElementById("wl-edit-sector").value,positionPlan:document.getElementById("wl-edit-pos").value,status:document.getElementById("wl-edit-status").value,entryPlan:document.getElementById("wl-edit-entry").value,stopLoss:document.getElementById("wl-edit-stop").value,note:document.getElementById("wl-edit-note").value}),Mr(),j("\u89C2\u5BDF\u6C60\u9884\u6848\u5DF2\u66F4\u65B0\u5E76\u540C\u6B65\u4E91\u7AEF")}catch{j("\u4FDD\u5B58\u4FEE\u6539\u5931\u8D25\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u683C\u5F0F",3500)}}),document.getElementById("back-to-latest-btn")?.addEventListener("click",py),document.getElementById("lhb-modal-close")?.addEventListener("click",Zo),document.getElementById("lhb-modal-prev")?.addEventListener("click",()=>sy(-1)),document.getElementById("lhb-modal-next")?.addEventListener("click",()=>sy(1)),document.getElementById("lhb-detail-modal")?.addEventListener("click",o=>{o.target.id==="lhb-detail-modal"&&Zo()}),document.getElementById("plate-modal-close")?.addEventListener("click",Br),document.getElementById("plate-drill-modal")?.addEventListener("click",o=>{o.target.id==="plate-drill-modal"&&Br()}),document.addEventListener("keydown",o=>{(o.metaKey||o.ctrlKey)&&o.key.toLowerCase()==="k"?(o.preventDefault(),cy()):o.key==="Escape"&&(jr(),Mr(),Zo(),Br())}),document.getElementById("auth-btn")?.addEventListener("click",async()=>{g.user?(g.accountSub="profile",ct("account")):await Is()}),document.querySelectorAll("[data-tab]").forEach(o=>{o.addEventListener("click",()=>ct(o.getAttribute("data-tab")))}),window.addEventListener("resize",()=>{Object.values(g.charts).forEach(o=>{try{o.resize()}catch{}})}),jg(async o=>{g.user=o||null,o0(g.user),fd(),await my(),g.tab==="account"&&g.accountSub==="focus"&&Ed()});let n=Zg(dy),e=Zg(hy),t=!1;(n||e)&&(e&&(g.fupanla=e),n&&(g.latestSnapshot=n,na(n,!1)),document.getElementById("loading-view")?.classList.add("hidden"),Rn(),ct("intraday"),t=!0);let s=kn().catch(()=>{}),r=md().then(()=>{t?g.activeHistoryDate||(Wt(),Ts(),As(),g.tab==="intraday"&&$e(),g.tab==="fupan"&&de(),g.tab==="news"&&ws(),ra()):(document.getElementById("loading-view")?.classList.add("hidden"),Rn(),ct("intraday"),t=!0)}).catch(o=>{if(!t){let c=document.getElementById("loading-view");c&&(c.innerHTML=`<p class="up">\u52A0\u8F7D\u884C\u60C5\u5FEB\u7167\u5931\u8D25\uFF1A${p(o?.message||"\u8BF7\u7A0D\u540E\u5237\u65B0")}</p>`)}}),i=Hr().then(()=>{g.fupanla&&(t?g.activeHistoryDate||(g.tab==="intraday"?$e():g.tab==="fupan"&&document.activeElement?.id!=="fp-reason-search"?de():g.tab==="news"&&document.activeElement?.id!=="cls-feed-search"&&ws()):(document.getElementById("loading-view")?.classList.add("hidden"),Rn(),ct("intraday"),t=!0))}).catch(()=>{});t||await Promise.race([r,i,s])}window.addEventListener("DOMContentLoaded",T0);
/*! Bundled license information:

@firebase/util/dist/postinstall.mjs:
@firebase/util/dist/postinstall.mjs:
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
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/logger/dist/esm/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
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
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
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
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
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

@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/util/dist/index.esm2017.js:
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

@firebase/util/dist/index.esm2017.js:
@firebase/component/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/app/dist/esm/index.esm2017.js:
@firebase/util/dist/index.esm2017.js:
@firebase/component/dist/esm/index.esm2017.js:
@firebase/component/dist/esm/index.esm2017.js:
@firebase/component/dist/esm/index.esm2017.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/auth/dist/esm2017/index-35c79a8a.js:
@firebase/util/dist/index.esm2017.js:
@firebase/component/dist/esm/index.esm2017.js:
@firebase/component/dist/esm/index.esm2017.js:
@firebase/component/dist/esm/index.esm2017.js:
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
@firebase/util/dist/index.esm2017.js:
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
@firebase/util/dist/index.esm2017.js:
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

@firebase/util/dist/index.esm2017.js:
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

@firebase/util/dist/index.esm2017.js:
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
